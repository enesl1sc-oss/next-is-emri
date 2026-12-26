import { GoogleGenAI } from '@google/genai';

export async function POST(request) {
  const gelen = await request.json();                  // ekrandan gelen ürün adı

  if (!gelen.urun) {
    return Response.json({ hata: 'ürün gerekli' }, { status: 400 });
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY }); // gizli anahtar

    const cevap = await ai.interactions.create({
      model: 'gemini-3.8-flash',                       // hangi yapay zekâ modeli
      input: `"${gelen.urun}" ürünü için tek cümlelik Türkçe kalite kontrol uyarısı yaz.`, // prompt
    });

    return Response.json({ not: cevap.output_text });
  } catch (hata) {
    console.error(hata);                               // ayrıntı terminale yazılır
    return Response.json({ hata: 'yapay zekâ cevap vermedi' }, { status: 500 });
  }
}
