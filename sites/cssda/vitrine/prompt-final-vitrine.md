# Prompt Final — Meridian Studio 91 (batch 250, #1246)

Situs: https://meridianstudio91.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://meridianstudio91.example → https://meridianstudio91.example (redirect ke host www). Judul tab: "Meridian Studio 91 — Kept under glass."
- TIDAK ada banner cookie, modal, pop-up, sign-in wall, bot check, atau CAPTCHA.
- Header menempel saat scroll ("Meridian Studio 91", "Home / Components / About / Contact", "13 ★", "GitHub", "Sponsor") + tombol back-to-top bundar fixed kanan bawah mulai seksi "Made here". Scrolling 13 langkah ~0,7 layar ke footer. Home bekerja; reload mengembalikan beranda yang identik, tanpa varian.
- H1: "Kept under glass." — SEEN. Heading utama: 8 H2 + 11 H3 (4 H3 karya koleksi listing-only).
- Sub-copy (diringkas): showcase pribadi kecil komponen web buatan tangan, disimpan "under glass" seperti benda di lemari; beberapa karya yang dipoles daripada library besar; tanpa tracking; workshop rumah kecil; "Made in the workshop."
- Produk: empat karya koleksi "Bloom Edge", "Silk Field", "Murmur Rows", "Orbit Rings" — tanpa harga. Harga demo ("Starter $19/mo", "Pro $49/mo", "Enterprise Custom", "$49.99/mo" untuk "Agent Composer") adalah konten demo, bukan harga Meridian Studio 91.
- Tidak ada testimoni Meridian Studio 91. 8 nama demo "Lumen UI" (Alex Rivera, Jordan Lee, Casey Morgan, Morgan Reed, Sam Ellis, Avery Stone, Noor Haddad, Theo Brandt) — nama saja, teks kutipan tidak terverifikasi.
- Footer: "© 2026 Meridian Studio 91. MIT licensed.", "Made by ham7a311."; tidak ada alamat pos, telepon, atau email.
- Video/iframe listing: 0 video, 0 iframe. Gambar HTML: 5 mentah; 1 hero decoded di listing.
- Area demo/preview besar ter-render sebagai persegi kosong solid — dibangun sebagai panel placeholder berlabel.
- /pricing /blog /careers: 404 Next.js putih polos (H1 "404" + H2 "This page could not be found."), tanpa header/footer. /about: H1 "A small, deliberate collection." (oleh Hamza; 13 components; tanpa tracking; lisensi MIT). /contact: H1 "Write to me directly." + email "hello@meridianstudio91.example" + form Name/Email/Message + "Send message" + "No newsletters. No tracking. Just a reply."

## Struktur halaman
- `index.html` — beranda (header sticky + hero "Kept under glass." + pill kategori + 4 karya koleksi + seksi The shelf / Browse the glass / A closer look / The workshop / Made here / Keep Meridian Studio 91 growing + panel demo berlabel + footer + tombol back-to-top fixed; 0 video, 0 iframe).
- `pricing.html` — halaman 404 Next.js putih polos (H1 "404" + H2 "This page could not be found.").
- `about.html` — H1 "A small, deliberate collection." (showcase pribadi oleh Hamza; 13 components; tanpa tracking; lisensi MIT).
- `blog.html` — halaman 404 Next.js putih polos, identik dengan /pricing (H1 "404").
- `contact.html` — H1 "Write to me directly." + email "hello@meridianstudio91.example" + form Name/Email/Message + "Send message" + "No newsletters. No tracking. Just a reply."
- `careers.html` — halaman 404 Next.js putih polos, identik dengan /pricing (H1 "404").
- `style.css` — gaya (header sticky; panel demo; panel catatan).
- `script.js` — catatan (tombol back-to-top).

## Homepage
- Header sticky + hero "Kept under glass." + tombol "Browse the components" / "Read the story" + panel gambar maskot + pill kategori ("All", "Scroll", "Hover", "Hero", "Cards", "Canvas", "Interactive", "Layout", "Buttons", "Motion", "Nav") + H2 "The collection." dengan 4 H3 karya + H2 "The shelf" / H3 "Inside each piece" + H2 "Browse the glass" / H3 "A tiny cabinet of web curiosities" + panel demo + H2 "A closer look" / H3 "How it holds together" + panel demo + H2 "The workshop" / H3 "The pieces in this pass" + panel demo + catatan nama demo "Lumen UI" + H2 "Made here" / H3 "One desk, three lamps, one shelf" + H2 "Keep Meridian Studio 91 growing" / H3 "Every star, sponsor, and kind word keeps the shelf lit." + footer H2 "Made in the workshop.".
- Tidak ada harga Meridian Studio 91, testimoni Meridian Studio 91, atau detail kontak. 0 video, 0 iframe.

## Sub-halaman
- /pricing, /blog, /careers: masing-masing halaman 404 Next.js putih polos (H1 "404" + H2 "This page could not be found."). Tidak ada header, footer, navigasi, atau konten lain.
- /about: H1 "A small, deliberate collection." + ringkasan (showcase pribadi oleh Hamza; rak kaca untuk komponen web; bukan framework; kerja kecil yang disengaja; "13 components"; tanpa tracking; lisensi MIT).
- /contact: H1 "Write to me directly." + email "hello@meridianstudio91.example" + "I read every message myself." + form (Name, Email, Message, "Send message") + "No newsletters. No tracking. Just a reply."

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar: 5 `<img>` mentah (listing 1 hero decoded).
- Gerakan: tidak ada gerakan yang dapat dikonfirmasi dari screenshot diam; tepi blur kartu "Murmur Rows" konsisten dengan marquee tetapi gerakannya tidak terverifikasi.
- Loading: area demo/preview besar ter-render sebagai persegi kosong solid; tidak ada pesan error.

## Warna dan tipografi (terukur dari terminal)
- Font: "Geist" (sans, utama) + "Geist Mono" (mono); font demo di CSS: Archivo, DM Mono, Hanken Grotesk, IBM Plex Mono, Instrument Serif, Inter, JetBrains Mono, Newsreader.
- Warna: latar krem/ivory (teramati); hex di CSS: #f0f6fc, #ffffff, #ff7b72, #ffa657 (palet demo).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header sticky (header sticky top-0) | tidak berlaku (position:sticky, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Animasi rise-in .7s (hero + 14 pemakaian) | 0,7 detik (animation:rise-in .7s var(--ease-gallery) both, terverifikasi di CSS) | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 3 | Animasi vitrine-pane-in 1.1s | 1,1 detik (animation:vitrine-pane-in 1.1s var(--ease-gallery) .15s both, terverifikasi di CSS) | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 4 | Animasi vitrine-pane-float 8s infinite | 8 detik (animation:vitrine-pane-float 8s ease-in-out 1.3s infinite, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 5 | Animasi palette-in .26s | 0,26 detik (animation:palette-in .26s var(--ease-gallery), terverifikasi di CSS) | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 6 | Animasi fade-in .2s | 0,2 detik (animation:fade-in .2s, terverifikasi di CSS) | ease (nilai default CSS) | Terverifikasi |
| 7 | Animasi pulse 2s infinite (--animate-pulse) | 2 detik (animation:var(--animate-pulse) = pulse 2s cubic-bezier(.4,0,.6,1) infinite, terverifikasi di CSS) | cubic-bezier(.4,0,.6,1) | Terverifikasi |
| 8 | Marquee "Murmur Rows" bergerak horizontal | tidak tercatat (gerakan marquee tidak terverifikasi dari screenshot diam, durasi tidak ada di CSS) | tidak tercatat | Belum terverifikasi |
| 9 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 10 | prefers-reduced-motion di CSS | ADA (4 penyebutan di CSS) | tidak berlaku (aturan motion terkurangi ada) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudio91.example — dicek terminal 29 Nov 2026, homepage 162.299 byte, CSS 3 file (185.203 karakter; 1e0330683ba4892d.css 165.944 byte + a5a4970011e413c0.css 5.688 byte + cdf6b0375ed2c916.css 13.568 byte) + 0 blok inline `<style>`.
- Font: "Geist" + "Geist Mono"; font demo: Archivo, DM Mono, Hanken Grotesk, IBM Plex Mono, Instrument Serif, Inter, JetBrains Mono, Newsreader.
- Warna token: latar krem/ivory (teramati); hex di CSS: #f0f6fc, #ffffff, #ff7b72, #ffa657 (palet demo).
- Elemen utama: header `sticky top-0 z-50` dengan `transition-[background-color,border-color,backdrop-filter] duration-300`; tombol back-to-top `position:fixed` (aria-label "Back to top"); menu mobile `position:fixed inset-x-0 bottom-0 top-14` (hidden); `--ease-gallery: cubic-bezier(.16,1,.3,1)`; `--animate-pulse: pulse 2s cubic-bezier(.4,0,.6,1) infinite`; H1 mentah ×1 ("Kept under glass." — terbelah `<br/>` + `<em>`); H2 mentah ×5; H3 mentah ×54; video mentah 0; iframe mentah 0; img mentah 5; literal "USD" ×0; harga demo dan nama testimoni demo TIDAK ada di HTML mentah (konten demo di-render JS).
- Durasi & easing: rise-in .7s cubic-bezier(.16,1,.3,1) both (dipakai ×14); vitrine-pane-in 1.1s cubic-bezier(.16,1,.3,1) .15s both; vitrine-pane-float 8s ease-in-out 1.3s infinite; palette-in .26s cubic-bezier(.16,1,.3,1); fade-in .2s; pulse 2s cubic-bezier(.4,0,.6,1) infinite; transisi stroke-dashoffset .42s cubic-bezier(.16,1,.3,1) 80ms; duration classes 150/200/300/500/700; keyframes 6 (fade-in, palette-in, pulse, rise-in, vitrine-pane-float, vitrine-pane-in).
- Yang BELUM TERAMATI: durasi marquee "Murmur Rows" (tidak ada di CSS, gerakan tidak terverifikasi dari screenshot diam); durasi animasi lain yang tidak ada di CSS yang diambil.
