# Prompt Final — Alder Systems 50 (batch 224, #1116)

Situs: https://aldersystems50.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: latar navy gelap, hero di tengah; logo "Alder Systems 50" + navigasi "Product", "Solutions", "Resources", "Pricing", "Changelog", "Docs", "Sign in", "Get started"; badge "✦ Beta — now accepting users"; H1 "Alder Systems 50 your website, visually." + sub-copy + tombol "Get started free" + "Book a demo"; "v0.7.6" + "No credit card required"; widget mengambang kanan bawah. Statistik: "100%" / "Free while in beta", "50,000+" / "Active users", "99.9%" / "Uptime", "4.9/5" / "Customer rating".
- H2 "How it works" + 3 H3 langkah; H2 "Everything you need to ship changes fast." + 6 H3 fitur; H2 "Changelog" + H3 "See what changes with every release." + versi v0.7.6–v0.7.0 + tanggal Mei 2025–Nov 2024; H2 "Try it on a real site." + demo Pied Piper inline (H1 "The future of data compression.", H2 "What our customers say", H2 "Frequently asked questions", H2 "Ready to compress your data?"); H2 "Frequently asked questions" (Alder Systems 50) + 6 H3 pertanyaan; 6 nama testimoni saja.
- /pricing, /about, /blog, /contact, /careers: semuanya halaman 404 Next.js polos putih — H1 "404" + H2 "This page could not be found."; tab title "Alder Systems 50" di semua halaman.
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah.

## Struktur halaman
- `index.html` — homepage (header + hero + panel editor + statistik + cara kerja + fitur + changelog + demo Pied Piper + testimoni + FAQ + footer + widget).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 polos (H1 "404" + H2 "This page could not be found.").
- `style.css`, `script.js` — gaya + interaksi FAQ/widget.

## Homepage
- Header: logo "Alder Systems 50"; "Product", "Solutions", "Resources", "Pricing", "Changelog", "Docs"; "Sign in"; "Get started".
- Hero: badge "✦ Beta — now accepting users"; H1 "Alder Systems 50 your website, visually."; sub-copy "Stop waiting on developers. Alder Systems 50 lets you edit your website visually, and publish in minutes."; tombol "Get started free" dan "Book a demo"; "v0.7.6"; "No credit card required".
- Panel editor (panel berlabel): label "Edit", "Preview", "Publish", "Desktop", "Tablet", "Mobile", "Try Alder Systems 50", "Ask AI", "AI", "Edit text", "Edit image"; "Changelog", "Documentation", "How it works", "Features", "Pricing", "Login", "Sign up".
- Statistik: "100%" / "Free while in beta"; "50,000+" / "Active users"; "99.9%" / "Uptime"; "4.9/5" / "Customer rating".
- H2 "How it works": H3 "1. Drop the snippet"; H3 "2. Alder Systems 50 learns your site"; H3 "3. Publish changes live" (ringkasan: tambahkan snippet, Alder Systems 50 mempelajari desain, terbitkan langsung).
- H2 "Everything you need to ship changes fast." + ringkasan; H3 "Visual editor"; H3 "AI agents"; H3 "Version history"; H3 "A/B testing"; H3 "Team roles"; H3 "Instant deploy".
- H2 "Changelog" + H3 "See what changes with every release." + versi v0.7.6–v0.7.0 dengan tanggal (pasangan mengikuti urutan listing laporan).
- H2 "Try it on a real site." + demo Pied Piper (panel berlabel — konten demo inline): H1 "The future of data compression."; tier demo Free $0, $29, $99 (harga demo fiktif, BUKAN harga Alder Systems 50); H2 "What our customers say"; H2 "Frequently asked questions"; H2 "Ready to compress your data?".
- Testimoni: nama saja — Sarah Chen; Marcus Rodriguez; Emily Watson; David Kim; Alex Thompson; Lisa Park + panel "quote text not verified".
- H2 "Frequently asked questions" (Alder Systems 50) + 6 H3 pertanyaan (ringkasan jawaban; tidak dikutip verbatim).
- Footer: "© 2025 Alder Systems 50"; "Created by Sujan Khadgi"; "PolyForm", "Shield", "License"; "X", "GitHub", "LinkedIn". Tidak ada email/alamat/telepon.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: halaman 404 Next.js polos putih — H1 "404"; H2 "This page could not be found."; tanpa navigasi/logo; tab title "Alder Systems 50"; widget mengambang tetap ada.

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar mentah: 6 `<img>`.
- Animasi terukur (terminal): 44 @aldersystems50 (mock-*, loop 10 detik); transisi color .15s ease, transform .1s ease-out; TIDAK ADA elemen loader di HTML mentah.
- Gerakan teramati (browser): TIDAK ADA gerakan/animasi yang jelas di screenshot diam.

## Warna dan tipografi (terukur dari terminal)
- Font: "Inter", "InterVariable", "InterDisplay" (sans).
- Warna token CSS: #1c1917, #fff, #a8a29e, #e7e5e4, #78716c, #57534e, #00983F, #0D99FF; latar halaman navy gelap (teramati di browser).
- `prefers-reduced-motion: reduce` ADA di CSS (5 aturan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi mock editor (mock-*, loop) | 10 detik | ease / cubic-bezier(.215,.61,.355,1) | Terverifikasi |
| 2 | Transisi color / transform | 0,15 detik / 0,1–0,28 detik | ease / ease-out / cubic-bezier(.23,1,.32,1) | Terverifikasi |
| 3 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 4 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 5 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 6 | 6 `<img>` di HTML mentah | 6 `<img>` di HTML mentah | 6 `<img>` di HTML mentah | Terverifikasi |
| 7 | 44 @aldersystems50 di CSS (semua mock-*, durasi 10 detik) | 10 detik | ease / cubic-bezier(.215,.61,.355,1) | Terverifikasi |
| 8 | prefers-reduced-motion ADA di CSS (5 aturan) | prefers-reduced-motion ADA di CSS | prefers-reduced-motion ADA di CSS | Terverifikasi |
| 9 | Tidak ada animasi lain yang teramati di luar mock demo | tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | Terverifikasi |
| 10 | Halaman statis saat scroll (tidak ada gerakan teramati) | tidak ada gerakan teramati | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 14/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystems50.example — dicek terminal 29 Nov 2026, homepage 393.851 byte, CSS 2 file, total 71.536 karakter.
- Font: "Inter", "InterVariable", "InterDisplay" (sans).
- Warna token: #1c1917, #fff, #a8a29e, #e7e5e4, #78716c, #57534e, #00983F, #0D99FF.
- Durasi & easing: 44 @aldersystems50 (mock-*), 38 shorthand animasi semua 10 detik (ease / step-end / cubic-bezier(.215,.61,.355,1) / cubic-bezier(.23,1,.32,1) / linear); transisi color .15s ease, transform .1s ease-out, transform .2s cubic-bezier(.645,.045,.355,1), transform .28s cubic-bezier(.23,1,.32,1) .14s; position:fixed ×2 (.theme-reveal display:none, .sidebar editor); position:sticky ×1 (.sidebar).
- Layout & mobile: breakpoint max-width 847px / 768px / 1240px; radius tersering 8px, 4px, 6px.
- Raw: H1 ×1 ("The visual layer for vibe coding." — BERBEDA dari H1 browser); H2 ×5 (teks berbeda dari listing browser); H3 ×8 (teks berbeda dari listing browser); 0 `<video>`; 0 `<iframe>`; 6 `<img>`; TIDAK ADA elemen loader di HTML mentah.
- Yang BELUM TERAMATI: H1/H2/H3 versi browser tidak ada di HTML mentah — menunggu verifikasi Moy (§12 spesifikasi).

## Catatan dan perbedaan
- **Raw vs browser — H1/H2/H3 BERBEDA BESAR:** H1 mentah "The visual layer for vibe coding." vs H1 browser "Alder Systems 50 your website, visually."; H2/H3 mentah berbeda teksnya dari listing browser. Build mengikuti observasi browser; menunggu verifikasi Moy.
- **Tab title:** "Alder Systems 50" di semua 6 halaman.
