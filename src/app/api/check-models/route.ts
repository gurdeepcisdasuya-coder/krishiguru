import { NextResponse } from 'next/server';

export async function GET() {
  let apiKey = process.env.GEMINI_API_KEY || '';
  apiKey = apiKey.replace(/['"\n\r]/g, '').trim();

  if (!apiKey) {
    return NextResponse.json({ error: 'API Key missing in .env.local' }, { status: 500 });
  }

  try {
    const url = `https://generativelanguage.googleapis.com/v1/models?key=${apiKey}`;
    const response = await fetch(url);
    const data = await response.json();

    console.log('🔍 Available models from API:', JSON.stringify(data, null, 2));

    const models = data.models || [];
    const modelNames = models.map((m: any) => m.name);
    
    return NextResponse.json({
      totalModels: models.length,
      models: modelNames,
      hasGeminiPro: modelNames.some((n: string) => n.includes('gemini-pro') && !n.includes('vision')),
      hasGeminiProVision: modelNames.some((n: string) => n.includes('gemini-pro-vision')),
      hasGemini15Flash: modelNames.some((n: string) => n.includes('gemini-1.5-flash')),
      hasGemini20Flash: modelNames.some((n: string) => n.includes('gemini-2.0-flash')),
      apiKeyStart: apiKey.substring(0, 8) + '...',
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
