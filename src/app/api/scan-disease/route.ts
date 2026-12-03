import { NextRequest, NextResponse } from 'next/server';

// Models are tried in order. If one fails (API error, quota, empty response or
// invalid JSON), the next model in the list is used automatically.
const MODELS = [
  'gemini-4-hydrogen',
  'gemini-3.5-flash-lite',
  'gemini-omni-1.2-flash',
];

const PROMPT = `You are an expert agricultural pathologist. Analyze this crop image for diseases, pests, or nutrient deficiencies. Respond ONLY in valid JSON format: { "cropIdentified": "string", "diseaseName": "string or Healthy", "cause": "Fungal|Bacterial|Viral|Pest|Nutrient|Healthy", "confidence": "High|Medium|Low", "description": "string", "organicRemedies": ["string"], "chemicalRemedies": ["string"], "preventionTips": ["string"] }`;

export async function POST(request: NextRequest) {
  try {
    const { imageBase64, mimeType } = await request.json();

    let apiKey = process.env.GEMINI_API_KEY || '';
    apiKey = apiKey.replace(/['"\n\r]/g, '').trim();

    if (!apiKey) {
      return NextResponse.json({ error: 'API Key missing in .env.local' }, { status: 500 });
    }
    if (!imageBase64) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    const payload = {
      contents: [{
        parts: [
          { text: PROMPT },
          { inline_data: { mime_type: mimeType || 'image/jpeg', data: imageBase64 } }
        ]
      }]
    };

    let lastError = 'Analysis failed';
    let lastStatus = 500;
    let quotaExceeded = false;

    // Try each model until one returns a usable diagnosis.
    for (const model of MODELS) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

      try {
        console.log(`📡 Trying ${model}...`);
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          const err = await response.json().catch(() => ({}));
          const message = err.error?.message || `Request failed with status ${response.status}`;
          console.error(`❌ ${model} failed:`, message);

          lastError = message;
          lastStatus = response.status;
          if (response.status === 429 || err.error?.code === 429 || message.toLowerCase().includes('quota')) {
            quotaExceeded = true;
          }
          continue; // fall back to the next model
        }

        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!text) {
          console.error(`❌ ${model} returned no text.`);
          lastError = 'No response text returned from the model.';
          lastStatus = 502;
          continue;
        }

        // Clean up markdown formatting and validate the JSON.
        const cleanText = text.replace(/^```json\n|\n```$/g, '').trim();
        const result = JSON.parse(cleanText);
        console.log(`✅ Diagnosis complete using ${model}`);
        return NextResponse.json({ ...result, model });
      } catch (error: any) {
        console.error(`❌ ${model} error:`, error.message);
        lastError = error.message || 'Analysis failed';
        lastStatus = 502;
        continue; // fall back to the next model
      }
    }

    // All models failed — return a quota-friendly response when relevant.
    if (quotaExceeded) {
      return NextResponse.json({
        error: 'API Quota Exceeded',
        details: 'You have reached the free tier limit for today.',
        fallback: {
          cropIdentified: 'Unknown (Rate Limited)',
          diseaseName: 'Rate Limited',
          cause: 'Healthy',
          confidence: 'Low',
          description: 'The AI service quota has been reached for today. Please try again tomorrow or use a different API key.',
          organicRemedies: ['Wait for quota to reset (usually midnight PT)', 'Check Google AI Studio for limits'],
          chemicalRemedies: [],
          preventionTips: ['Monitor API usage in Google Cloud Console', 'Consider upgrading to a paid tier']
        }
      }, { status: 429 });
    }

    return NextResponse.json({ error: lastError, modelsTried: MODELS }, { status: lastStatus });
  } catch (error: any) {
    console.error('❌ Scan Failed:', error.message);
    return NextResponse.json({ error: error.message || 'Analysis failed' }, { status: 500 });
  }
}
