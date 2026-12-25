let liste = [
  { id: 1, urun: 'bidon' },
  { id: 2, urun: 'kasa' }
];

export function GET() {
  return Response.json(liste);
}

export async function POST(request) {
  const gelen = await request.json();                  // gönderilen veriyi oku

  if (!gelen.urun) {
    return Response.json({ hata: 'ürün gerekli' }, { status: 400 });
  }

  const yeni = { id: liste.length + 1, urun: gelen.urun };
  liste.push(yeni);                                    // listeye ekle

  return Response.json(yeni, { status: 201 });
}
