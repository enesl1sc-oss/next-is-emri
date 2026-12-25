'use client';

import { useState } from 'react';

export default function OeeSayfasi() {
  const [kullanilabilirlik, setKullanilabilirlik] = useState(0);
  const [performans, setPerformans] = useState(0);
  const [kalite, setKalite] = useState(0);

  const oee = (kullanilabilirlik * performans * kalite) / 10000;

  return (
    <div>
      <h1>OEE Hesaplayıcı</h1>

      <p>Kullanılabilirlik (%)</p>
      <input type="number" value={kullanilabilirlik}
        onChange={(e) => setKullanilabilirlik(Number(e.target.value))} />

      <p>Performans (%)</p>
      <input type="number" value={performans}
        onChange={(e) => setPerformans(Number(e.target.value))} />

      <p>Kalite (%)</p>
      <input type="number" value={kalite}
        onChange={(e) => setKalite(Number(e.target.value))} />

      <h2>OEE: %{oee.toFixed(1)}</h2>
    </div>
  );
}
