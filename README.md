# Chameleon website

Next.js (App Router) + TypeScript, dengan GSAP, Lenis, dan Three.js / React Three Fiber.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run typecheck
```

## Struktur

| Folder | Isi |
|---|---|
| `src/app` | Halaman dan URL |
| `src/content` | Semua data: project, artikel, studio, lowongan, kontak, partner |
| `src/components/blocks` | Blok tampilan yang dipakai ulang |
| `src/components/chrome` | Header, menu, transisi halaman, kursor, smooth scroll |
| `src/components/motion` | Animasi judul dan fade saat scroll |
| `src/components/three` | Hero 3D dan `SceneCanvas` untuk scene React Three Fiber baru |
| `src/lib/hero3d` | Mesin logo 3D (WebGL2) |
| `src/styles/globals.css` | Warna, font, dan semua gaya |

## Mengganti isi

- **Foto project:** simpan di `public/images`, lalu isi `image: '/images/nama.jpg'` di `src/content/projects.ts`.
- **Logo partner:** simpan di `public/images/partners`, lalu isi `logo` di `src/content/company.ts`.
- **Email dan telepon:** `src/content/site.ts`.
- **Alamat website untuk SEO:** salin `.env.example` menjadi `.env.local` dan ubah `NEXT_PUBLIC_SITE_URL`.

## Menambah scene 3D

Panggil komponen yang memakai `SceneCanvas` lewat `next/dynamic` dengan `ssr: false`, supaya Three.js hanya dimuat di halaman yang membutuhkannya. ScrollTrigger sudah tersinkron dengan Lenis di `SmoothScroll.tsx`.
# chameleoncompro
