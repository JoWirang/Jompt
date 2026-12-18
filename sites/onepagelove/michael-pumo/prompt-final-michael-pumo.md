# Prompt Final — michael-pumo (#1013, batch 203)

Replika website Bramble Labs Lab (https://bramblelabslab.example) — portfolio freelance web designer & frontend developer / design engineer di London. Hero hitam kiri + foto portrait kanan; pill "Open for new projects"; H1 "Crafted experiences, where thoughtful design meets elegant engineering."; jam live UTC berdetak tiap detik; Overview + statistik; 14 proyek; FAQ; testimoni nama saja; seksi "Play"; footer dengan email. Semua 5 sub-halaman adalah 404 yang sama.

## Struktur
- index.html: hero (pill + H1 + jam live + "Find out more" + GitHub/LinkedIn/Resume + panel portrait berlabel), Overview (H2 + ringkasan + statistik "50+ Projects completed" / "9+ Years of experience" / "14 Happy clients" + H3 "Web development"/"Web design"/"Strategy"), Projects (H2 + "See all projects" + 14 kartu proyek + label kategori + "View project" + "Load more projects"), FAQ (H3 "Frequently asked questions" + 5 H4 bernomor + jawaban diringkas), testimoni 3 nama (Matt Bland, Renata Garcia, Paul Fox) + panel "Quote text not verified", Play (H2 + H3 "Typeface"/"Palette"/"Vibes"/"Aussie Mode" + "View the design"), footer ("Let's work together" + hello@bramblelabslab.example + link + "ditta ltd — Company Number 15648076").
- pricing.html / about.html / blog.html / contact.html / careers.html: 404 yang sama — H1 "Our AI overlords can't help you with that request." + paragraf diringkas + link "Get me outta here" (listing-only) + footer.

## Aturan copy
- Tulis semua copy dari laporan inspeksi visual batch 203. Jangan mengarang teks testimoni: testimoni hanya nama + peran.
- Copy panjang diringkas, bukan dikutip penuh. Kutipan verbatim hanya string pendek (headline, tombol, harga, nama, statistik).
- Heading yang hanya dari listing dibangun sebagai heading + panel catatan listing-only.
- Video = panel berlabel; 0 `<video>`, 0 `<img>`, 0 inline `<script>`.
- Footer tanpa alamat/telepon. Tanpa cookie banner. Tanpa harga.
- Tidak ada token `USD` berdiri sendiri di build.

## §8A
| # | Elemen | Durasi | Easing | Status |
| 1 | Rotate angle (rotate-angle) | 5 detik | linear | Terverifikasi |
| 2 | Scrolling marquee (scrolling-aa5a2fad) | 24 detik / 60 detik (var --animation-duration) | linear | Terverifikasi |
| 3 | Default transition | 0,15 detik | cubic-bezier(.4, 0, .2, 1) | Terverifikasi |
| 4 | Opacity fade-in (opacity 1s) | 1 detik | cubic-bezier(.215, .61, .355, 1) (var --ease-outQuart) | Terverifikasi |
| 5 | Opacity fade-out (opacity 0,5s) | 0,5 detik | cubic-bezier(.895, .03, .685, .22) (var --ease-inQuart) | Terverifikasi |
| 6 | Live clock tick | 1 detik per tick (teramati: berdetak tiap detik, 22:39:08 → 22:43 UTC) | tidak ada easing (perubahan teks jam, bukan animasi CSS) | Terverifikasi |
| 7 | Heading fade-in kata demi kata | tidak tercatat (durasi tidak ada di CSS; mekanisme JS) | tidak tercatat | BELUM TERAMATI |
| 8 | Project card fade-in saat scroll | tidak tercatat (durasi tidak diukur) | tidak tercatat | BELUM TERAMATI |
| 9 | Kelas durasi Tailwind | 100–2000 ms (duration-100/200/300/500/1000/1500/2000) | ease (default) | Terverifikasi |
| 10 | Fade-in H1 halaman 404 | tidak tercatat (durasi tidak diukur; H1 tampak sebagian fade-in) | tidak tercatat | BELUM TERAMATI |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: 216.195 byte, HTTP 200. CSS eksternal 2 file, 33.136 karakter (Appearance.B9kjh8ZP.css 45 byte — hanya satu aturan span; entry.PgIe64YI.css 33.136); inline `<style>` 3 blok, 961 karakter.
- Kelas durasi Tailwind: duration-100/200/300/500/1000/1500/2000. Transition-duration: 0.5s (2×), 0.15s, 0.1s, 0.2s, 0.3s, 1s, 1.5s, 2s.
- 2 keyframes: rotate-angle (0% --angle:0deg → to --angle:360deg), scrolling-aa5a2fad (translate(0) → translate(-100%)).
- Animasi terukur: rotate-angle 5s linear infinite; scrolling-aa5a2fad var(--animation-duration) linear infinite, dengan --v25ed15e6: 24s / 60s; transition opacity 1s var(--ease-outQuart); opacity 0.5s var(--ease-inQuart).
- Variabel: --default-transition-duration .15s; --default-transition-timing-function cubic-bezier(.4, 0, .2, 1); --ease-inQuart cubic-bezier(.895, .03, .685, .22); --ease-outExpo cubic-bezier(.19, 1, .22, 1); --ease-outQuart cubic-bezier(.215, .61, .355, 1).
- Font: Saans, Comic Neue (+ fallback). Breakpoint: width>=375px / 480px / 600px / 800px / 1200px / 1440px / 1800px. prefers-reduced-motion: 0 aturan.
- Raw HTML: 1 `<h1>` ("Crafted experiences, designed to be beautiful and built to last."), 0 `<video>`, 15 `<img>`, 0 `<iframe>`, literal "USD" 0×.
