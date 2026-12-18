# Prompt Final — Bramble Labs 89 (batch 213, #1061)

Replika website https://bramblelabs89.example (Bramble Labs 89 — portfolio developer). Semua copy ditulis dari laporan inspeksi visual batch 213 bagian #1061; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage lengkap: kanvas starfield, H1 "Bramble Labs 89", About, 10 proyek Selected Work, Let's Connect, footer.
- `blog.html` — halaman blog nyata: H1 "Blog", postingan unggulan "Hello, Source" (SEPTEMBER 11, 2026).
- `pricing.html`, `about.html`, `contact.html`, `careers.html` — halaman 404 yang sama: H1 "404: Not found" + "Path: /pricing" (dst per path).

## Struktur homepage
- Latar hitam #05040a; kanvas starfield fixed di belakang konten; mark "JS *" kiri atas; navigasi fixed "ABOUT", "SELECTED WORK 10", "BLOG", "LET'S CONNECT".
- Hero: "ORLANDO, FL · AVAILABLE FOR FREELANCE", H1 "Bramble Labs 89" (dua baris + bintang), "Senior Solutions Architect @ Webflow", "Freelance developer @ nights & weekends.", "01 / HELLO, WORLD" vertikal kiri, "01 — A FEW MILLION PIXELS AND A DREAM" kanan bawah.
- "I build things on the web." sebagai teks biasa + panel catatan (listing-only, bukan H2).
- Ringkasan About: 20+ tahun mendesain dan membangun untuk web, termasuk waktu di Google dan kerja dengan merek-merek besar; kini di Webflow sambil freelance malam dan akhir pekan.
- 10 proyek Selected Work dengan label bernomor ("01 / 10 TED CONFERENCES" dst), H2 judul, baris label CLIENT / TYPE / DELIVERY / ROLE (tanpa nilai — tidak tercatat), panel pratinjau berlabel (gambar latar CSS, bukan img), satu baris ringkasan per proyek (situs konferensi, situs leadership-network, platform komisi, workout tracker, pengalaman Dreamforce, laporan ICM, multiplier/content hub, situs software-delivery, laporan tahunan, situs SDK). "Harness" dan "Beefree SDK" sebagai teks biasa + panel catatan (listing-only). Klien "The Multiplier" tidak ditegaskan — panel catatan.
- Let's Connect: H2 "Let's Connect", "Have a project in mind? Find me on LinkedIn or send a DM on Twitter.", tautan "LinkedIn" dan "/ @bramblelabs89".
- Footer: "Built with Source by Webflow", "© 2026 Bramble Labs 89", "Back to the beginning". Tanpa email/alamat/telepon. Tanpa testimoni.

## Gaya
- Latar #05040a; teks #f2efe9; muted #b5b0ba; aksen #9dc4ff; garis rgba(242,239,233,.22).
- Font: 'Inter', Arial, Helvetica, sans-serif; Georgia serif.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b213-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabs89.example — dicek terminal 29 Nov 2026, homepage 46.414 byte, CSS 1 file (field.css 13.667 byte, 13.668 karakter); 1 blok inline `<style>` (210 karakter, tanpa keyframes/animasi).
- Font: 'Inter', Arial, Helvetica, sans-serif; Georgia, 'Times New Roman', serif.
- Warna token: --bg #05040a; --ink #f2efe9; --muted #b5b0ba; --accent #9dc4ff; --line rgba(242,239,233,.22).
- Durasi & easing: #canvas-holder opacity 240ms ease-out; .cross dan .project-link-icon transform .25s (easing tidak dinyatakan); `prefers-reduced-motion: reduce` ada (transition:none!important); tidak ada @bramblelabs89; tidak ada animation shorthand.
- Keyframes: tidak ada.
- Layout & mobile: breakpoint max-width 760px (4×), max-width 1000px (1×); H1 clamp(90px,11.8vw,190px), line-height .79, letter-spacing -.08em, font-weight 500; navigasi fixed (position:fixed).
- Yang BELUM TERAMATI: durasi gerakan kanvas partikel (JS-driven); durasi pergantian seksi saat scroll; durasi reload mengembalikan posisi footer.
- Raw: 0 `<video>`; 0 `<iframe>`; 0 `<img>`; 0 literal "USD". H1 mentah sama dengan listing.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Kanvas partikel fade-in (#canvas-holder opacity 240ms ease-out) | 0,24 detik | ease-out | Terverifikasi |
| 2 | Ikon tautan proyek (.project-link-icon transform .25s) | 0,25 detik | tidak dinyatakan | Terverifikasi |
| 3 | Tidak ada @bramblelabs89 di CSS | tidak ada @bramblelabs89 di CSS | tidak ada @bramblelabs89 di CSS | Terverifikasi |
| 4 | Kanvas partikel starfield (JS-driven, durasi tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 5 | Pergantian seksi saat scroll (tanpa durasi terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 6 | Reload mengembalikan posisi footer (tanpa durasi terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 7 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 8 | Hover tautan (warna → accent, tanpa aturan transition di CSS) | tanpa aturan transition di CSS | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 9 | Navigasi fixed (position:fixed, terverifikasi di CSS) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 13/20.
