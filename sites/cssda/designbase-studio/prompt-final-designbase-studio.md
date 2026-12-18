# Prompt Final — Axis Collective West (batch 229, #1145)

Situs: https://axiscollectivewest.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: latar gelap; banner ungu "FREE AI-Readiness Check"; logo "Axis Collective West"; nav AI Enablement/Cases/Services/Resources/About + EN/DE + "Book a Call"; lencana "WEBFLOW PREMIUM PARTNER"; H1 "Webflow Development Agency for B2B Websites: development and SEO from one team"; sub-copy; tombol "Book a Call"/"Watch video"; "Google 5.0 · 17 REVIEWS"; panel media gelap kosong di bawah hero.
- "Trusted by fast-growing teams" + 10 nama klien; H2 "Your website isn't broken. It's just nobody's job." + 4 H3 listing-only; H2 "How we've solved it for teams like yours" + 7 H3 kasus SEEN + statistik kasus; H2 "Choose your path. Or let us recommend one." + H3 "Design to Webflow"/"Website Rebuild" + harga; H2 "Built on the right stack. Connected to yours."; H2 "Hear what our customers are saying" + 5 nama + peran; H2 "Ready to turn your website into a growth engine?" + 3 kutipan tanpa nama; H2 "FAQs" + 15 pertanyaan (jawaban tidak teramati); footer sebagai teks (bukan heading "Footer").
- /about REAL (eyebrow + H1 + statistik 8+/20+/2); /blog REAL (eyebrow + H1 "Blog" + 3 artikel); /pricing, /contact, /careers 404 (H1 "Oops, something went wrong."). Video 1 mentah (0 di listing), iframe 0.

## Struktur halaman
- `index.html` — homepage gelap (banner ungu + H1 + panel media kosong + klien + masalah + kasus + layanan + stack + testimoni + FAQ + footer).
- `about.html` — REAL top (eyebrow "ABOUT Axis Collective West" + H1 + sub ringkasan + tombol + statistik).
- `blog.html` — REAL top (eyebrow "LEARN WEBFLOW" + H1 "Blog" + sub ringkasan + pencarian + filter + 3 artikel).
- `pricing.html` — 404 (H1 "Oops, something went wrong." + copy + tautan).
- `contact.html` — 404 yang sama dengan /pricing.
- `careers.html` — 404 yang sama dengan /pricing.
- `style.css` — gaya (gelap, aksen ungu).
- `script.js` — catatan (tanpa interaksi).

## Homepage
- Banner ungu: "FREE AI-Readiness Check". Header: logo "Axis Collective West" kiri; nav "AI Enablement", "Cases", "Services", "Resources", "About"; EN/DE; "Book a Call".
- Hero: lencana "WEBFLOW PREMIUM PARTNER"; H1; sub-copy; tombol "Book a Call" + "Watch video"; "Google 5.0 · 17 REVIEWS"; panel media gelap kosong (panel + catatan).
- "Trusted by fast-growing teams" + 10 nama klien; "SOUNDS FAMILIAR?" + H2 "Your website isn't broken. It's just nobody's job." + 4 H3 listing-only; "OUR WORK" + H2 "How we've solved it for teams like yours" + 7 H3 kasus + statistik kasus + "Discover all cases" + "Full case study" + "Show the old design"; "SERVICES" + H2 "Choose your path. Or let us recommend one." + 2 H3 + harga + tab; "STACK & INTEGRATIONS" + H2 "Built on the right stack. Connected to yours."; "CUSTOMER VOICES" + H2 "Hear what our customers are saying" + 5 nama + peran + karusel Slide 1–7; "START YOUR PROJECT" + H2 "Ready to turn your website into a growth engine?" + catatan 3 kutipan tanpa nama; H2 "FAQs" + 15 pertanyaan (jawaban tidak teramati).
- Footer sebagai teks: "We love making websites." + alamat + email + telepon + "Local Time" 08:16 AM + "© Copyright2026Designbase GmbH".
- Gambar: 2 decoded, 0 pending, 0 unavailable di tangkapan atas.

## Sub-halaman
- /pricing: 404 — H1 "Oops, something went wrong." + "We couldn't find the page you were looking for." + "Need a website? Book a call and we'll figure it out together." + "Go to homepage" / "Book a Call". Tab title "Not Found".
- /about: REAL — eyebrow "ABOUT Axis Collective West" + H1 "We build websites that keep working — for teams that don't have time to babysit them." + sub ringkasan + tombol + statistik 8+/20+/2. Tab title "About Axis Collective West | Webflow Agency for B2B Marketing Teams".
- /blog: REAL — eyebrow "LEARN WEBFLOW" + H1 "Blog" + sub ringkasan + "Search the blog" + filter + 3 artikel dengan tanggal. Tab title "Webflow Blog: Tutorials, Updates & Expert Techniques".
- /contact, /careers: 404 — template sama dengan /pricing (tanpa baris "Need a website?"). Tab title "Not Found".

## Media dan animasi — ringkasan
- Video: 1 mentah (0 di listing — tombol "Watch video" ada, panel media kosong). Iframe: 0. Gambar mentah: 99 `<img>`.
- Animasi terukur (terminal): 11 @axiscollectivewest; marquee 60s linear infinite; marquee-reverse 60s linear infinite; builder-canvas-cycle 13s linear infinite; db-bw-in .28s cubic-bezier(.2,.7,.2,1); team-shuffle .6s ease-in-out; swiper-preloader-spin 1s linear infinite; nav-icon-spin .7s cubic-bezier(.65,0,.35,1); kelas duration-200/300/500/700/1000; --duration-fast .25s; --ease-out cubic-bezier(.22,1,.36,1); loader TIDAK ADA; nav sticky top-0; TIDAK ADA gerakan jelas di browser.

## Warna dan tipografi (terukur dari terminal)
- Font: figtree, plexMono, redaction.
- Warna: latar gelap #161514 / #1b1a18; teks #efedea; aksen ungu #4631e8 / #9e89e8; panel #1f1e1d / #2c2b29.
- `prefers-reduced-motion` ADA di CSS (6 aturan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi marquee | 60 detik | linear | Terverifikasi |
| 2 | Animasi builder-canvas-cycle | 13 detik | linear | Terverifikasi |
| 3 | Animasi team-shuffle | 0,6 detik | ease-in-out | Terverifikasi |
| 4 | Animasi db-bw-in | 0,28 detik | cubic-bezier(.2, .7, .2, 1) | Terverifikasi |
| 5 | Animasi swiper-preloader-spin | 1 detik | linear | Terverifikasi |
| 6 | Animasi nav-icon-spin | 0,7 detik | cubic-bezier(.65, 0, .35, 1) | Terverifikasi |
| 7 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 8 | 1 `<video>` di HTML mentah | 1 `<video>` di HTML mentah | 1 `<video>` di HTML mentah | Terverifikasi |
| 9 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 10 | Nav sticky top-0 (terverifikasi di HTML mentah) | nav sticky | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://axiscollectivewest.example — dicek terminal 29 Nov 2026, homepage 657.361 byte, CSS: 5 chunk Next.js, total 201.071 karakter.
- Font: figtree, plexMono, redaction.
- Warna token: latar gelap #161514 / #1b1a18; teks #efedea; aksen ungu #4631e8 / #9e89e8; panel #1f1e1d / #2c2b29.
- Durasi & easing: marquee 60s linear infinite; marquee-reverse 60s linear infinite; builder-canvas-cycle 13s linear infinite; db-bw-in .28s cubic-bezier(.2,.7,.2,1) both; team-shuffle .6s ease-in-out; swiper-preloader-spin 1s linear infinite; nav-icon-spin .7s cubic-bezier(.65,0,.35,1); nodes-marquee linear infinite (durasi via variabel); tab-in via --animate-tab-in; kelas duration-200/300/500/700/1000; --duration-fast .25s; --ease-out cubic-bezier(.22,1,.36,1); 11 @axiscollectivewest.
- Layout & mobile: nav sticky top-0 (kelas Tailwind di HTML mentah); .stack-card position:sticky top:7rem; menu backdrop fixed inset-0; `prefers-reduced-motion` ADA (6 aturan).
- Raw: H1 ×1; H2 ×8; H3 ×28; 1 `<video>`; 0 `<iframe>`; 99 `<img>`; title mentah "Webflow Development Agency for B2B Websites | High End Premium Partner" (cocok).
- Yang BELUM TERAMATI: durasi nodes-marquee dan tab-in tidak terurai dari variabel; gerakan homepage tidak jelas di tampilan diam; panel media hero kosong di semua tampilan.

## Catatan dan perbedaan
- **Tab title:** homepage "Webflow Development Agency for B2B Websites | High End Premium Partner"; /pricing, /contact, /careers "Not Found"; /about "About Axis Collective West | Webflow Agency for B2B Marketing Teams"; /blog "Webflow Blog: Tutorials, Updates & Expert Techniques".
- **Redirect:** homepage axiscollectivewest.example → axiscollectivewest.example.
