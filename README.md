# İş Emri Uygulaması (Next.js)

Next.js öğrenirken yaptığım basit uygulama: ekrandan iş emri ekleme, listeleme ve yapay zekâ ile not yazdırma.

## Sayfalar

- `/is-emirleri`: iş emri ekleme ve listeleme
- `/api/is-emirleri`: GET ve POST destekleyen API
- `/api/not`: ürün adına göre Gemini ile kısa not üretir
- `/oee`: OEE hesaplayıcı
- `/hakkinda`: örnek sayfa

Veriler sunucu belleğinde tutulur, sunucu kapanınca silinir.

## Çalıştırma

Proje kökünde `.env.local` dosyası açıp `GEMINI_API_KEY=anahtarınız` yazın.

```
npm install
npm run dev
```

## Kullanılanlar

Next.js (App Router), React, Gemini API (`@google/genai`)
