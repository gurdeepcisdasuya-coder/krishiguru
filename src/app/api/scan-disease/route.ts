import { NextRequest, NextResponse } from 'next/server';

// Using the latest recommended model by Google API
const MODEL_NAME = 'gemini-4-hydrogen';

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

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${apiKey}`;
    
    const prompt = `You are an expert agricultural pathologist. Analyze this crop image for diseases, pests, or nutrient deficiencies. Respond ONLY in valid JSON format: { "cropIdentified": "string", "diseaseName": "string or Healthy", "cause": "Fungal|Bacterial|Viral|Pest|Nutrient|Healthy", "confidence": "High|Medium|Low", "description": "string", "organicRemedies": ["string"], "chemicalRemedies": ["string"], "preventionTips": ["string"] }`;

    const payload = {
      contents: [{
        parts: [
          { text: prompt },
          { inline_data: { mime_type: mimeType || 'image/jpeg', data: imageBase64 } }
        ]
      }]
    };

    console.log(`📡 Sending request to ${MODEL_NAME}...`);
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const err = await response.json();
      console.error('❌ API Error:', err);
      
      // Handle quota exceeded gracefully
      if (err.error?.message?.includes('quota') || err.error?.code === 429) {
        return NextResponse.json({
          error: 'API Quota Exceeded',
          details: 'You have reached the free tier limit for today.',
          fallback: {
            cropIdentified: "Unknown (Rate Limited)",
            diseaseName: "Rate Limited",
            cause: "Healthy",
            confidence: "Low",
            description: "The AI service quota has been reached for today. Please try again tomorrow or use a different API key.",
            organicRemedies: ["Wait for quota to reset (usually midnight PT)", "Check Google AI Studio for limits"],
            chemicalRemedies: [],
            preventionTips: ["Monitor API usage in Google Cloud Console", "Consider upgrading to a paid tier"]
          }
        }, { status: 429 });
      }
      
      throw new Error(err.error?.message || 'Failed to generate content');
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!text) {
      throw new Error('No response text returned from the model.');
    }
    
    // Clean up markdown formatting
    const cleanText = text.replace(/^```json\n|\n```$/g, '').trim();
    return NextResponse.json(JSON.parse(cleanText));

  } catch (error: any) {
    console.error('❌ Scan Failed:', error.message);
    return NextResponse.json({ error: error.message || 'Analysis failed' }, { status: 500 });
  }
}
