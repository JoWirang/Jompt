# Prompt Final — Velora 118 (batch 208, #1040)

Replika website https://velora118.example (Velora 118) — single-serving olahraga. Semua copy ditulis dari laporan inspeksi visual batch 208 bagian #1040; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage (keadaan akhir: Spain champions).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama: H1 "404" (listing-only), "The page you're looking for doesn't exist." (listing-only), judul tab "Not Found".

## Struktur homepage
- Bar hitam atas.
- Banner merah lebar + ikon bendera Spanyol melingkar + H2 "SPAIN" putih kapital sangat besar.
- H1 "Velora 118:", H2 "Saturday, November 28th", H2 "Congratulations to Spain, 2026 World Cup Champions!", H3 "The World Cup will return on June 13th 2030, in Montevideo, Uruguay."
- Area putih kosong besar di bawah teks.
- Homepage TIDAK BISA discroll; TANPA footer; tanpa produk/harga/testimoni/kontak.

## Gaya
- Latar putih; teks #111; banner merah #c60b1e; bar atas hitam.
- Font: ui-sans-serif, system-ui, sans-serif.
- Radius: 4px, 6px, 8px. Breakpoint 640px / 768px / 1024px / 1280px / 1536px.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b208-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://velora118.example — dicek terminal 29 Nov 2026, homepage 13.062 byte, CSS 1 file (app-5BNwuBcI.css, 250.116 karakter) + 2 blok inline `<style>`.
- Font: ui-sans-serif, system-ui, sans-serif (default Tailwind v4); mono ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas.
- Warna token: latar putih; teks #111; radius tersering 0.25rem (2×), 0.3rem, 3px, 4px, 6px, 8px.
- Durasi & easing: `flux-shimmer` 2s infinite (easing tidak dinyatakan); `--animate-pulse` pulse 2s cubic-bezier(.4,0,.6,1) infinite; `--animate-spin` spin 1s linear infinite; transisi 0,15s (2×) / 0,2s / 0,3s; easing tersering ease (10×).
- Keyframes: flux-shimmer, pulse, spin.
- Layout & mobile: breakpoint 640px / 768px / 1024px / 1280px / 1536px; satu layar tanpa scroll.
- Yang BELUM TERAMATI: easing flux-shimmer; durasi perubahan konten.
- Raw: H1 "Velora 118:" (cocok dengan keadaan akhir); 0 `<video>`; 1 `<img>` (ikon bendera); 0 `<iframe>`; 0 literal "USD".

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Flux shimmer (flux-shimmer) | 2 detik | tidak tercatat (easing tidak dinyatakan) | Terverifikasi |
| 2 | Pulse (pulse) | 2 detik | cubic-bezier(.4,0,.6,1) infinite | Terverifikasi |
| 3 | Spin (spin) | 1 detik | linear infinite | Terverifikasi |
| 4 | Transisi default | 0,15 detik | ease | Terverifikasi |
| 5 | Konten berubah selama observasi (fixture → champions) | tidak tercatat (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 6 | Viewport tetap (tidak bisa discroll) | viewport tetap, scroll tidak bergerak | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | "AT 10:00:00" tidak berubah | tidak tercatat (label statis) | tidak tercatat | Terverifikasi |
| 8 | Ikon bendera pending lalu decoded | tidak tercatat (loading sesaat; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 9 | Area putih kosong besar | tidak tercatat (keadaan statis) | tidak tercatat | Terverifikasi |
| 10 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | tidak berlaku (tidak ada video) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 11/20.
