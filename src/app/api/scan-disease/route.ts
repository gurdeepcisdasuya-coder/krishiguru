import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

// Groq client (OpenAI-compatible API)
const groq = new OpenAI({
  baseURL: 'https://api.groq.com/openai/v1',
  apiKey: process.env.GROQ_API_KEY,
});

// NOTE: `openai/gpt-oss-120b` (and every other model currently available on
// this Groq key) is text-only and rejects image inputs, so it cannot be used
// for crop-image diagnosis. These are the Groq vision models we try first.
const GROQ_VISION_MODELS = [
  'qwen-2.5-vl-32b',
  'llama-3.2-11b-vision-preview',
];

// Reliable vision fallback (Google Gemini) if no Groq vision model is available.
const GEMINI_MODEL = 'gemini-4-neon';

const SYSTEM_PROMPT =
  'You are an expert agricultural pathologist. Analyze the provided crop image for diseases, pests, or nutrient deficiencies. You MUST respond ONLY in valid JSON format with this exact structure: { "cropIdentified": "string", "diseaseName": "string or Healthy", "cause": "Fungal|Bacterial|Viral|Pest|Nutrient|Healthy", "confidence": "High|Medium|Low", "description": "string", "organicRemedies": ["string"], "chemicalRemedies": ["string"], "preventionTips": ["string"] }';

async function tryGroqVision(modelName: string, imageUrl: string): Promise<string> {
  console.log(`   → Trying Groq ${modelName}...`);

  const completion = await groq.chat.completions.create({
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
    response_format: { type: 'json_object' },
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

function parseResult(text: string) {
  const cleanText = text.replace(/^```json\n|\n```$/g, '').trim();
  return JSON.parse(cleanText);
}

export async function POST(request: NextRequest) {
  try {
    const { imageBase64, mimeType } = await request.json();

    if (!imageBase64) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    const imageUrl = `data:${mimeType || 'image/jpeg'};base64,${imageBase64}`;
    const errors: string[] = [];

    // 1) Try Groq vision models (only if a key is configured).
    if (process.env.GROQ_API_KEY) {
      console.log('📡 Starting Groq Vision Analysis...');
      for (const modelName of GROQ_VISION_MODELS) {
        try {
          const responseText = await tryGroqVision(modelName, imageUrl);
          console.log(`   ✅ Success with Groq ${modelName}!`);
          return NextResponse.json({ ...parseResult(responseText), provider: 'groq', model: modelName });
        } catch (err: any) {
          console.error(`   ❌ Groq ${modelName} failed: ${err.message}`);
          errors.push(`groq/${modelName}: ${err.message}`);
          if (err.message.includes('401') || err.message.includes('Invalid API Key')) {
            return NextResponse.json(
              {
                error: 'Invalid Groq API Key',
                details: 'Please check your GROQ_API_KEY in .env.local',
                help: 'Get a new key at: https://console.groq.com/keys',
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
        help: 'Check Groq status at https://status.groq.com and your GEMINI_API_KEY.',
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
