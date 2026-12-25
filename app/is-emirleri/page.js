'use client';

import { useState } from 'react';

export default function IsEmirleri() {
  const [liste, setListe] = useState([]);
  const [urun, setUrun] = useState('');                // kutudaki yazı

  async function getir() {
    const cevap = await fetch('/api/is-emirleri');
    setListe(await cevap.json());
  }

  async function ekle() {
    const cevap = await fetch('/api/is-emirleri', {
      method: 'POST',
      body: JSON.stringify({ urun: urun })
    });

    if (!cevap.ok) {               // 400 gibi bir hata geldiyse
      alert('Ürün adı yaz');
      return;
    }

    setUrun('');
    getir();
  }

  return (
    <div>
      <h1>İş Emirleri</h1>

      <input value={urun} onChange={(e) => setUrun(e.target.value)} />
      <button onClick={ekle}>Ekle</button>
      <button onClick={getir}>Getir</button>

      <ul>
        {liste.map((is) => (
          <li key={is.id}>{is.urun}</li>
        ))}
      </ul>
    </div>
  );
}
