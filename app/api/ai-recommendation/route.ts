import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { PRODUCTS } from '@/lib/products';

export async function POST(request: Request) {
  try {
    const { effect, format } = await request.json();

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Return smart local match if API key isn't provided
      const matched = PRODUCTS.find((p) => p.capacity.includes(format?.split(' ')[0] || '5G') || p.strain.includes('Sativa')) || PRODUCTS[0];
      return NextResponse.json({
        productId: matched.id,
        note: `Selected ${matched.name} for optimal ${effect || 'relaxation'} and clean terpene profile.`,
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const prompt = `You are an expert budtender at Torch Carts.
User requests:
- Effect: ${effect || 'Relaxation'}
- Preferred Format: ${format || '5G Disposable'}

Available Catalog:
${PRODUCTS.map((p) => `ID: ${p.id} | Name: ${p.name} | Strain: ${p.strain} | Capacity: ${p.capacity} | Strain Flavor: ${p.strainFlavor} | Desc: ${p.description}`).join('\n')}

Select the single best product ID for this user. Respond ONLY with a valid JSON object matching this schema:
{
  "productId": "torch-nitro-5g-watermelon-zkittlez",
  "note": "A concise 1-sentence explanation of why this product matches their requested effect and format."
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const responseText = response.text || '';
    
    try {
      const cleanJson = responseText.replace(/```json|```/g, '').trim();
      const parsed = JSON.parse(cleanJson);
      return NextResponse.json(parsed);
    } catch {
      return NextResponse.json({
        productId: PRODUCTS[0].id,
        note: 'Our top-rated 5G Nitro Liquid Diamond Disposable delivers intense potency and smooth terpene profiles.',
      });
    }
  } catch (error) {
    console.error('AI Recommendation Error:', error);
    return NextResponse.json({
      productId: PRODUCTS[0].id,
      note: 'Formulated for deep relaxation with pure THC-A liquid diamonds.',
    });
  }
}
