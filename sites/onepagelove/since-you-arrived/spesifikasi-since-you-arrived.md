# Spesifikasi — Meridian Studio 55 (batch 219, #1091)

Situs: https://meridianstudio55.example (tanpa redirect). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: halaman hitam dengan lima glow vertikal blur (Vol. I–V); setelah scroll pertama, panel krem Vol. III menjadi tajam di tengah: "Meridian Studio 55", "VOL. III", "A SERIES IN FIVE VOLUMES", "SEPTEMBER 2026", "LIVE FROM LONDON", jam live berdetak, "−440", "+1,101", "A NEW VOLUME WILL ARRIVE WHEN THE CITY DOES". Vol. I, II, IV, V hanya sebagai glow blur samping + entri listing (tidak pernah terbaca jelas). TANPA footer, TANPA harga, TANPA testimoni, TANPA email/alamat/telepon.
- LEVEL heading TIDAK DINYATAKAN di mana pun dalam laporan — semua baris display dibangun sebagai teks biasa + panel catatan, H1 count 0 di semua halaman.
- Semua 5 sub-halaman (/pricing, /about, /blog, /contact, /careers) 404 dengan template dua panel yang sama: kiri krem "RECTO · THE PAGE YOU SOUGHT" + "404", kanan hitam "VERSO · THE PAGE THAT WENT MISSING" + "∅", dua kalimat, link "RETURN TO THE FRONT PAGE →", footer "Meridian Studio 55 · VOL. I · APRIL 2026".
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0. Gambar mentah: 0 `<img>`.

## §2 Struktur halaman
- `index.html` — homepage.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 dua panel yang sama.
- `style.css`, `script.js` — gaya + jam live (JS, tick 1 detik, nilai tidak di-hardcode).

## §3 Homepage
- Latar hitam; lima glow vertikal warna blur (blur 14px) di sisi; panel krem Vol. III di tengah (tajam setelah scroll pertama).
- Panel Vol. III (SEEN): "Meridian Studio 55"; "VOL. III"; "A SERIES IN FIVE VOLUMES"; "SEPTEMBER 2026"; "LIVE FROM LONDON"; jam live (JS, tick 1 detik — nilai contoh di laporan "6:30:18 AM" TIDAK di-hardcode); "−440"; "+1,101"; "A NEW VOLUME WILL ARRIVE WHEN THE CITY DOES".
- Vol. I/II/IV/V listing-only (teks biasa + catatan): Vol. I "APRIL 2026", "−0", "+0"; Vol. II "JUNE 2026", "8:00:00 PM", "−1", "+1"; Vol. IV "NOVEMBER 2026", "8:00:00 PM", "−20", "+21", "LIVE FROM LONDON", "A NEW VOLUME WILL ARRIVE WHEN THE CITY DOES"; Vol. V "JANUARY 2027", "8:00:00 PM", "−2", "+2". Lima volume adalah link di listing ke /vol-i … /vol-v (tidak diklik, tidak dibangun sebagai halaman).
- Baris footer listing-only: "VOL. I · APRIL 2026".
- Saat load pertama, area tengah hitam/blur tanpa teks terbaca; panel Vol. III menjadi tajam setelah scroll pertama — dibangun sebagai state tajam + panel catatan.
- Tidak ada paragraf marketing; tidak ada produk/harga; tidak ada testimoni; tidak ada email/alamat/telepon.

## §4 Sub-halaman
- Semua 5 sub-halaman 404 yang sama (template dua panel): kiri krem "RECTO · THE PAGE YOU SOUGHT" + "404"; kanan hitam "VERSO · THE PAGE THAT WENT MISSING" + "∅"; "This page was not here, or no longer is. Perhaps it never was. Either is possible, at this hour."; "Things go missing on the internet. Usually it is a small matter. Occasionally it is the point."; link "RETURN TO THE FRONT PAGE →"; footer "Meridian Studio 55 · VOL. I · APRIL 2026". Level heading tidak dinyatakan — semua dibangun sebagai teks biasa, H1 count 0. Tab title semua halaman 404: "Not Here · Meridian Studio 55".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0. Gambar mentah: 0 `<img>` (glow warna adalah gradien CSS, bukan gambar).
- 8 @meridianstudio55 di CSS inline (caption-in, caption-breathe, grid, v1-toll, v3-era-fade, v4-scan, v5-annunciate, v5-spin); transisi clip-path 0,32s, color 0,25s, opacity 0,55s; position:fixed 3× (#stage, #caption, #veil).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: 'Fraunces', serif + 'JetBrains Mono', monospace.
- Warna: latar hitam; panel krem; teks gelap di panel.
- `prefers-reduced-motion: reduce` ADA di CSS.

## §7 Animasi — ringkasan
- Keyframes (8, semua terukur di CSS inline): caption-in 1.4s ease + caption-breathe 9s ease-in-out 1.4s infinite; grid 14s linear infinite; v1-toll 3.2s ease-out infinite; v3-era-fade 12s linear infinite; v4-scan 3.6s ease-in-out infinite; v5-annunciate 3.8s ease-out infinite; v5-spin 16s linear infinite.
- Transisi: clip-path 0.32s cubic-bezier(0.16, 1, 0.3, 1); color 0.25s; opacity 0.55s ease-in.
- Jam live: setInterval(renderLocalTime, 1000) — tick 1 detik, terverifikasi di browser (berubah tiap detik).
- Blur: blur(14px) pada glow samping.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | caption-in + caption-breathe | 1,4 detik / 9 detik | ease / ease-in-out | Terverifikasi |
| 2 | grid (latar) | 14 detik | linear | Terverifikasi |
| 3 | v1-toll | 3,2 detik | ease-out | Terverifikasi |
| 4 | v3-era-fade | 12 detik | linear | Terverifikasi |
| 5 | v4-scan | 3,6 detik | ease-in-out | Terverifikasi |
| 6 | v5-annunciate | 3,8 detik | ease-out | Terverifikasi |
| 7 | v5-spin | 16 detik | linear | Terverifikasi |
| 8 | Jam live (setInterval 1000 ms) | 1 detik | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 9 | position:fixed #stage / #caption / #veil (3×) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 20/20.

## §9 Media
- Video: 0 di HTML mentah; 0 di listing. Iframe: 0. Gambar mentah: 0 `<img>`.

## §10 Testimoni
- Tidak ada testimoni; tidak ada nama testimoni.

## §11 Harga
- Tidak ada harga; tidak ada produk.

## §12 Catatan dan perbedaan
- **Level heading TIDAK DINYATAKAN di mana pun** — semua teks display dibangun sebagai teks biasa + panel catatan (H1 count 0 di semua halaman). Raw HTML juga tidak mengandung H1/H2/H3 sama sekali (konten di-render JS).
- **Animasi v1/v4/v5 ada di CSS** (v1-toll, v4-scan, v5-annunciate, v5-spin) tetapi panel Vol. I, II, IV, V tidak pernah terbaca jelas di browser — hanya glow blur samping. Durasi §8A diambil dari CSS (terukur), bukan dari pengamatan visual panel tersebut.
- **Jam live:** nilai contoh di laporan ("6:30:18 AM", "6:32:27 AM", "6:34:53 AM") TIDAK di-hardcode; build memakai jam JS berjalan (setInterval 1000 ms, toLocaleTimeString en-US).
- **Raw HTML (terminal):** 0 H1; 0 H2; 0 H3; 0 tag `<video>`; 0 `<iframe>`; 0 `<img>`; teks volume TIDAK ADA di HTML mentah (di-render JS); jam memakai setInterval(renderLocalTime, 1000).
- **Tab title:** homepage "Meridian Studio 55 — A Series"; 404 "Not Here · Meridian Studio 55".
- **§8A counts:** V=10, B=0, X=0. Filled: 20/20.
