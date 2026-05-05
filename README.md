# Gym Programmer

Manuel ve otomatik haftalık gym programı oluşturucu.

Hareketlerini seç, setlerini ayarla, programını kaydet ve PDF olarak indir.

## Özellikler

- **Manuel Program** — 2-6 gün seç, her güne hareket ekle, set/tekrar/dinlenme/not düzenle
- **Otomatik Öneri** — Hedefe, seviyeye ve ekipmana göre hazır program oluştur, sonra düzenle
- **Egzersiz Kütüphanesi** — Kas grubuna göre filtrelenen 25+ hareket
- **Sürükle & Bırak** — Hareketleri gün içinde sırala veya günler arası taşı
- **PDF Çıktı** — Programı kompakt, okunabilir PDF olarak indir
- **Yerel Kayıt** — Programlar `localStorage`'da saklanır

## Teknolojiler

- [Next.js 14](https://nextjs.org/) (App Router)
- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 3](https://tailwindcss.com/)
- [jsPDF](https://github.com/parallax/jsPDF) — PDF oluşturma
- [Lucide React](https://lucide.dev/) — İkonlar
- [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) — Form doğrulama

## Kurulum

```bash
# bağımlılıkları yükle
npm install

# geliştirme sunucusunu başlat
npm run dev
```

Tarayıcıda [http://localhost:3000](http://localhost:3000) adresini aç.

## Derleme

```bash
npm run build
npm start
```

## Proje Yapısı

```
app/
├── page.tsx              # Ana sayfa
├── builder/
│   ├── page.tsx          # Mod seçimi (manuel/otomatik)
│   ├── manual/page.tsx   # Manuel program oluşturucu
│   └── result/page.tsx   # Program önizleme & PDF
└── exercises/page.tsx    # Egzersiz kütüphanesi

components/               # React bileşenleri
lib/                      # Veri, iş mantığı, yardımcılar
types/                    # TypeScript tipleri
```
