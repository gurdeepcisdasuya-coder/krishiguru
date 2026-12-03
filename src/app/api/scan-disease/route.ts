import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

// NVIDIA NIM client (OpenAI-compatible API)
const nvidia = new OpenAI({
  baseURL: 'https://integrate.api.nvidia.com/v1',
  apiKey: process.env.NVIDIA_API_KEY,
});

// Vision-language models tried in order. The 120B VL model gives the most
// detailed image analysis; the 30B "omni" model is a faster fallback.
const NVIDIA_VISION_MODELS = [
  'nvidia/nemotron-3.5-super-vl-120b-a12b',
  'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning',
];

// Last-resort fallback (verified working with the configured Gemini key).
const GEMINI_MODEL = 'gemini-3.5-flash-lite';

const SYSTEM_PROMPT =
  'You are an expert agricultural pathologist. Analyze the provided crop image for diseases, pests, or nutrient deficiencies. You MUST respond ONLY in valid JSON format with this exact structure: { "cropIdentified": "string", "diseaseName": "string or Healthy", "cause": "Fungal|Bacterial|Viral|Pest|Nutrient|Healthy", "confidence": "High|Medium|Low", "description": "string", "organicRemedies": ["string"], "chemicalRemedies": ["string"], "preventionTips": ["string"] }';

function parseResult(text: string) {
  let clean = text.trim();
  clean = clean.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();

  try {
    return JSON.parse(clean);
  } catch {
    // Some models wrap the JSON in extra text — extract the object.
    const start = clean.indexOf('{');
    const end = clean.lastIndexOf('}');
    if (start !== -1 && end > start) {
      return JSON.parse(clean.slice(start, end + 1));
    }
    throw new Error('Model did not return valid JSON');
  }
}

async function tryNvidiaVision(modelName: string, imageUrl: string): Promise<string> {
  console.log(`   → Trying NVIDIA ${modelName}...`);

  const completion = await nvidia.chat.completions.create({
    model: modelName,
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      {
        role: 'user',
        content: [
          { type: 'text', text: 'Analyze this crop image for diseases and provide diagnosis.' },
          { type: 'image_url', image_url: { url: imageUrl } },
        ],
      },
    ],
    temperature: 0.2,
    // These are reasoning models; they need headroom for reasoning tokens
    // before emitting the final JSON answer.
    max_tokens: 4000,
  });

  return completion.choices[0]?.message?.content || '';
}

async function tryGeminiVision(imageBase64: string, mimeType: string): Promise<string> {
  let apiKey = process.env.GEMINI_API_KEY || '';
  apiKey = apiKey.replace(/['"\n\r]/g, '').trim();

  if (!apiKey) {
    throw new Error('GEMINI_API_KEY missing');
  }

  console.log(`   → Trying Gemini ${GEMINI_MODEL}...`);
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: SYSTEM_PROMPT },
            { inline_data: { mime_type: mimeType || 'image/jpeg', data: imageBase64 } },
          ],
        },
      ],
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error?.message || `Gemini request failed with status ${response.status}`);
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error('Gemini returned no text');
  }

  return text;
}

export async function POST(request: NextRequest) {
  try {
    const { imageBase64, mimeType } = await request.json();

    if (!imageBase64) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    const imageUrl = `data:${mimeType || 'image/jpeg'};base64,${imageBase64}`;
    const errors: string[] = [];

    // 1) Try NVIDIA vision models (only if a key is configured).
    if (process.env.NVIDIA_API_KEY) {
      console.log('📡 Starting NVIDIA Vision Analysis...');
      for (const modelName of NVIDIA_VISION_MODELS) {
        try {
          const responseText = await tryNvidiaVision(modelName, imageUrl);
          console.log(`   ✅ Success with NVIDIA ${modelName}!`);
          return NextResponse.json({ ...parseResult(responseText), provider: 'nvidia', model: modelName });
        } catch (err: any) {
          console.error(`   ❌ NVIDIA ${modelName} failed: ${err.message}`);
          errors.push(`nvidia/${modelName}: ${err.message}`);
          if (err.message.includes('401') || err.message.toLowerCase().includes('unauthorized')) {
            return NextResponse.json(
              {
                error: 'Invalid NVIDIA API Key',
                details: 'Please check your NVIDIA_API_KEY in .env.local',
                help: 'Get a new key at: https://build.nvidia.com',
              },
              { status: 401 },
            );
          }
        }
      }
    }

    // 2) Fall back to Gemini vision so the scanner keeps working.
    try {
      const responseText = await tryGeminiVision(imageBase64, mimeType);
      console.log(`   ✅ Success with Gemini ${GEMINI_MODEL}!`);
      return NextResponse.json({ ...parseResult(responseText), provider: 'gemini', model: GEMINI_MODEL });
    } catch (err: any) {
      console.error(`   ❌ Gemini ${GEMINI_MODEL} failed: ${err.message}`);
      errors.push(`gemini/${GEMINI_MODEL}: ${err.message}`);
    }

    return NextResponse.json(
      {
        error: 'All vision models failed',
        details: errors.join(' | '),
        help: 'Check NVIDIA status at https://build.nvidia.com and your GEMINI_API_KEY.',
      },
      { status: 500 },
    );
  } catch (error: any) {
    console.error('❌ Scan Failed:', error);
    return NextResponse.json(
      { error: 'AI analysis failed', details: error.message },
      { status: 500 },
    );
  }
}
