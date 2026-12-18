# Spesifikasi — Solstice Works 17 (batch 215, #1073)

Situs: https://solsticeworks17.example — portofolio product designer. Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: header "Solstice Works 17" / "Detail Nerd", jam live "SUN 10:23 MYT", ikon tema sun/moon; H1 "Product designer who turns complex problems into simple interfaces that scale"; ilustrasi pixel-art; tombol Email / LinkedIn / Resume; 5 proyek (Airbase, DBS, Workato, Hide.me, Bookya) dengan peran dan tahun; H2 "Freelance & side projects"; footer H2 "Get in touch", "© 2026 Kuala Lumpur, Malaysia".
- Semua 5 sub-halaman (/pricing, /about, /blog, /contact, /careers) Vercel 404 yang sama: H1 "This page doesn’t exist".
- Tanpa telepon. Email hello@solsticeworks17.example listing-only (footer hanya menampilkan tombol "Email").

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 Vercel yang sama.
- `style.css`, `script.js` — gaya + jam live MYT + toggle tema.

## §3 Homepage
- Header: "Solstice Works 17" / "Detail Nerd"; jam live (nilai waktu spesifik TIDAK dibangun — jam di build menampilkan waktu saat ini zona MYT); ikon tema sun/moon (toggle).
- H1 "Product designer who turns complex problems into simple interfaces that scale".
- Ilustrasi pixel-art (pria di meja, monitor, rak buku, tanaman, anjing) — panel berlabel.
- Tombol "Email", "LinkedIn", "Resume".
- H2 "Airbase" — ringkasan: spend-management, navigasi terpadu, design system baru. (Tidak ada peran yang dicatat laporan untuk Airbase.)
- H2 "DBS" — "Principal Product Designer, DBS Bank, 2022 — 2023"; ringkasan: "DBS Connect", component library.
- H2 "Workato" — "Principal Product Designer, Workato, 2019 — 2022"; ringkasan: recipe-creation flow.
- H2 "Hide.me" — "Principal Product Designer, Hide.me, 2017 — 2019"; ringkasan: brand identity + design system, VPN.
- H2 "Bookya" — "Product Designer, Bookya, 2012 — 2014"; ringkasan: booking/voucher flows.
- "View project" di tiap proyek; "View all projects".
- H2 "Freelance & side projects".
- Footer H2 "Get in touch"; "© 2026 Kuala Lumpur, Malaysia".
- Gambar lambat load (placeholder abu-abu dulu lalu terisi) — dicatat di §12; panel proyek dibangun sebagai panel berlabel.

## §4 Sub-halaman
- Semua 5 sub-halaman Vercel 404 yang sama: H1 "This page doesn’t exist"; "It may have been moved, removed, or never existed."; "Go back"; "404 NOT_FOUND"; link footer "VIEW DOCUMENTATION" / "COPY DEBUG PROMPT". Request ID per kunjungan TIDAK dibangun (hanya §12).

## §5 Media dan animasi — ringkasan
- 0 video, 0 iframe di listing homepage. Gambar: 0 unavailable, lambat load (placeholder abu-abu dulu lalu terisi).
- Tidak ada gerakan/animasi yang terverifikasi dari still. Jam header live (perubahannya tidak teramati).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: Public Sans. CSS 1 file (36.479 byte) + 2 blok `<style>` inline; total 36.912 karakter.
- Breakpoint CSS: 40 / 48 / 64 / 80 / 96rem. `prefers-reduced-motion` ada (2 aturan).

## §7 Animasi — ringkasan
- Keyframes: vt-wipe saja (--theme-wipe-duration: 1s).
- Transisi: default .15s; opacity/transform .15s ease-out; opacity/transform 1.2s cubic-bezier(.16, 1, .3, 1); kelas duration-200 / duration-300 (1× masing-masing).
- Easing: ease (7×), ease-out (6×), cubic-bezier(.16, 1, .3, 1) (3×).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi default (--default-transition-duration) | 0,15 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 2 | Reveal (opacity / transform 1.2s) | 1,2 detik | cubic-bezier(.16, 1, .3, 1) | Terverifikasi |
| 3 | Theme wipe (vt-wipe, var --theme-wipe-duration) | 1 detik | tidak dinyatakan | Terverifikasi |
| 4 | Kelas duration-200 / duration-300 | 0,2 / 0,3 detik | tidak dinyatakan | Terverifikasi |
| 5 | Transisi opacity / transform .15s | 0,15 detik | ease-out | Terverifikasi |
| 6 | Hanya 1 @solsticeworks17 di CSS (vt-wipe) | Hanya 1 @solsticeworks17 di CSS | Hanya 1 @solsticeworks17 di CSS | Terverifikasi |
| 7 | 6 <video> di HTML mentah (0 di listing browser) | 6 <video> di HTML mentah | 6 <video> di HTML mentah | Terverifikasi |
| 8 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 9 | Jam live header (perubahan tidak teramati) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Tidak ada gerakan teramati di browser (halaman statis) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=8, B=2, X=0. Filled: 14/20.

## §9 Media
- Video: 6 di HTML mentah (listing browser 0) — dibangun sebagai panel berlabel, BUKAN video. Iframe: 0. Gambar mentah: 80 `<img>`.
- Ilustrasi pixel-art dan gambar proyek dibangun sebagai panel berlabel (tanpa `<img>`).

## §10 Responsif
- Breakpoint 40 / 48 / 64 / 80 / 96rem di CSS. Hero 2 kolom desktop, 1 kolom ≤800px.

## §11 Catatan teknis
- Terminal OK (Astro): homepage 63.616 byte; CSS 1 file (/_astro/index.B2o-LYYA.css, 36.479 byte) + 2 blok inline, total 36.912 karakter. 0 literal "USD" di HTML mentah.
- H1 mentah == H1 browser. H2 mentah: 7; H3 mentah: 0 — cocok dengan browser.

## §12 Perbedaan dan yang menunggu Moy
- **Jam live:** nilai "SUN 10:23 MYT" adalah data live — tidak dibangun sebagai nilai statis; build menampilkan jam saat ini zona MYT via JS.
- **Gambar lambat load:** placeholder abu-abu dulu lalu terisi — dibangun sebagai panel berlabel; tidak ada animasi load yang direplikasi.
- **Request ID Vercel per kunjungan** pada halaman 404 tidak dibangun (hanya dicatat di sini).
- **6 video mentah vs 0 di listing browser** — dibangun sebagai panel berlabel.
- **Email hello@solsticeworks17.example listing-only** (footer hanya menampilkan tombol "Email") — tombol Email memakai mailto.
- Tanpa telepon — tidak dibangun.
