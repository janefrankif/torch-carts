import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { PRODUCTS } from '@/lib/products';

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json(
        { success: false, error: 'Please enter what flavor or effect you are looking for.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Fallback recommendation if API key isn't present
      const match = PRODUCTS.find((p) => p.badge === 'BEST SELLER') || PRODUCTS[0];
      return NextResponse.json({
        success: true,
        recommendationText: `Based on your request "${prompt}", we highly recommend our flagship ${match.name}! It features ${match.strainFlavor} with ${match.capacity} of pure live resin potency.`,
        recommendedProductIds: [match.id, PRODUCTS[1].id],
      });
    }

    const ai = new GoogleGenAI({ apiKey });

    const catalogSummary = PRODUCTS.map(
      (p) => `ID: ${p.id} | Name: ${p.name} | Category: ${p.categoryName} | Strain: ${p.strain} | Flavor: ${p.strainFlavor} | Capacity: ${p.capacity} | Price: $${p.price} | Highlights: ${p.description}`
    ).join('\n');

    const systemPrompt = `
You are the official Torch Carts AI Strain & Product Advisor.
You help customers select the ideal vape cart, disposable, gummy, concentrate, or battery based on their desired vibe, strain type (Sativa for energy/daytime, Indica for deep sleep/relax, Hybrid for balance), flavor preference, or potency level.

Strict constraint: Torch Carts NEVER sells drinks or beverages. NEVER suggest drinks.

Available Catalog:
${catalogSummary}

Customer Input: "${prompt}"

Provide a friendly, concise, expert 2-3 paragraph response recommending 1-2 exact products from the catalog. Mention their strain profile, flavor notes, capacity, and why it matches their request. At the very end of your response, output a JSON tag containing the matched product IDs like this:
[RECOMMENDED_IDS: ["torch-haymaker-3-5g-sour-diesel", "torch-nitro-5g-watermelon-zkittlez"]]
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: systemPrompt,
    });

    const fullText = response.text || '';

    // Extract JSON IDs tag if present
    let recommendedProductIds: string[] = [];
    const idMatch = fullText.match(/\[RECOMMENDED_IDS:\s*(\[.*?\])\]/);
    if (idMatch && idMatch[1]) {
      try {
        recommendedProductIds = JSON.parse(idMatch[1]);
      } catch (e) {
        console.error('Error parsing recommended IDs', e);
      }
    }

    // Clean text without the raw tag
    const recommendationText = fullText.replace(/\[RECOMMENDED_IDS:.*?\]/g, '').trim();

    return NextResponse.json({
      success: true,
      recommendationText,
      recommendedProductIds: recommendedProductIds.length ? recommendedProductIds : [PRODUCTS[0].id],
    });
  } catch (error: any) {
    console.error('[Gemini API Error]', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to generate recommendation.' },
      { status: 500 }
    );
  }
}
