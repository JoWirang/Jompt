# Spesifikasi — Solstice Works 41 (batch 221, #1102)

Situs: solsticeworks41.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: header (Solstice Works 41 + nav Product/Docs/Deploy/Learn/Blog/FAQ + "Sign in" + "Deploy Solstice Works 41"); hero H1 "Know what happens after you hit send." + subheading "Open-source email observability for CMR Mail" + ringkasan (track deliveries, bounces, complaints, opens real-time; satu dashboard self-hosted); baris avatar CodeHub + "Star Solstice Works 41 on CodeHub" + "⭐ 946"; "Deploy Solstice Works 41 — it's free and open source"; "Solstice Works 41 is open source under the AGPLv3 license."; screenshot dashboard (panel gelap: "Emails", "Bounce rate 3.0%", "Bounce rate 1.1%", "Delivery rate 96.9%", "All domains", kolom Email/Status/Subject/Domain/Sent, panel "AI Assistant"); bagian "Up and running in production at" (LaunchRoll, Venture Jobs, MakerLog, Roomify AI); "Two ways to run Solstice Works 41" (Self-host / Hosted); fitur; pricing 4 paket (Free $0, Starter $12/mo, Pro $49/mo, Growth $99/mo); FAQ 10 pertanyaan (jawaban diringkas, ditandai "(Ringkasan.)"); "Deploy in five minutes"; footer (Product/Docs/Deploy/Learn + "© 2026 Solstice Works 41. All rights reserved." + "Built by Noor Valen").
- /pricing, /about, /blog, /contact, /careers: semuanya 404 web framework polos putih TANPA heading sama sekali ("404" watermark + "Not Found" merah + dua baris copy).
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah.

## §2 Struktur halaman
- `index.html` — homepage (header + hero + dashboard + produksi + dua cara + fitur + pricing + FAQ + deploy + footer).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 web framework identik, TANPA `<h1>`.
- `style.css`, `script.js` — gaya + tanpa animasi JS.

## §3 Homepage
- Header: wordmark "Solstice Works 41"; nav "Product", "Docs", "Deploy", "Learn", "Blog", "FAQ"; "Sign in"; tombol "Deploy Solstice Works 41".
- Hero: H1 "Know what happens after you hit send."; subheading "Open-source email observability for CMR Mail"; ringkasan (track deliveries, bounces, complaints and opens in real time; satu dashboard self-hosted); baris avatar CodeHub (panel berlabel); "Star Solstice Works 41 on CodeHub" + "⭐ 946"; "Deploy Solstice Works 41 — it's free and open source"; "Solstice Works 41 is open source under the AGPLv3 license.".
- Dashboard (panel gelap): "Emails"; "Bounce rate 3.0%"; "Bounce rate 1.1%"; "Delivery rate 96.9%"; "All domains"; tabel kolom "Email", "Status", "Subject", "Domain", "Sent"; panel "AI Assistant".
- "Up and running in production at": H2 "Up and running in production at"; label "RUNNING IN PRODUCTION AT"; daftar LaunchRoll, Venture Jobs, MakerLog, Roomify AI.
- "Two ways to run Solstice Works 41": H2 "Two ways to run Solstice Works 41"; H3 "Self-host, or" + ringkasan (satu perintah, ~5 menit, gratis selamanya; data di infrastruktur sendiri; butuh server + sedikit setup) + "One command. Five minutes. Yours forever." + "Self-host free forever." + "Deploy your own"; H3 "Hosted on solsticeworks41.example" + ringkasan (dihosting tim Solstice Works 41, live ~2 menit, tanpa server, mulai $12/bln, tier gratis) + "Solstice Works 41, hosted by us. Live in 2 minutes." + "Cloud starts at $12/mo." + "Start free"; "Run one command. Your own Solstice Works 41 is live in 5 minutes."; "Solstice Works 41 tracks every event from CMR Mail and turns it into a searchable dashboard you actually use.".
- Fitur: H2 "Everything you need to see what's happening with your email"; daftar label fitur (Real-time delivery tracking; Bounce & complaint monitoring; Full message inspection; Live event stream; AI-powered debugging; Open source & self-hosted; Every email. Every event.; Search by anything; Filter by domain, status, or recipient; AI debugging assistant; Open source and self-hosted); H2 "Debug every delivery like it's production. Because it is.".
- Pricing: H2 "You shouldn't pay more per email just to see if they landed" + ringkasan; paket Free $0 (Up to 1,000 emails/mo; 1 project; 30-day retention), Starter $12/mo (Up to 10,000 emails/mo; 3 projects; 90-day retention), Pro $49/mo (Up to 50,000 emails/mo; 10 projects; 1-year retention), Growth $99/mo (Up to 250,000 emails/mo; Unlimited projects; 2-year retention).
- FAQ: H2 "Frequently asked questions"; 10 pertanyaan (H3) dengan jawaban ringkasan "(Ringkasan.)": "How much does Solstice Works 41 cost?" (gratis self-host AGPLv3, paket cloud berbayar); "Can I switch between self-hosting and Solstice Works 41 Cloud?" (bisa berpindah); "Do I need to know Ruby to use Solstice Works 41?" (tidak perlu); "How do I set up Solstice Works 41 to track my emails?" (lewat konfigurasi event CMR); "Does Solstice Works 41 need access to my email content?" (tidak, hanya data event CMR); "Why not just use CloudMeter or CMR metrics?" (metrik CloudMeter/CMR kurang detail); "What database does Solstice Works 41 use?" (Pgsql); "Can I use Solstice Works 41 in production?" (disajikan siap produksi); "Can AI agents use Solstice Works 41?" (ya, lewat API/akses gaya MCP); "What events can I track?" (delivery, bounce, complaint, open, dan terkait).
- Deploy: H2 "Deploy in five minutes"; "Run one command. Solstice Works 41 deploys in minutes, no matter how you run it.".
- Footer: H3 "Product" (Features, Pricing, Changelog, About); H3 "Docs" (Getting started, Configuration, Solstice Works 41 Cloud, Solstice Works 41 AI); H3 "Deploy" (Deploy on Railyard, Deploy on Rendr, Deploy on Flyhost, Deploy with Containers, API Reference); H3 "Learn" (Blog, MCP Server, FAQ, CodeHub, Contact); "© 2026 Solstice Works 41. All rights reserved."; "Built by Noor Valen".

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: 404 web framework polos putih identik — TANPA heading (tanpa `<h1>`); watermark "404"; "Not Found" (merah); "The page you were looking for doesn't exist."; "You may have mistyped the address or the page may have moved. If you're the application owner check the logs for more information."; TANPA link, navigasi, atau footer.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar mentah: 17 `<img>` (avatar + gambar dashboard — listing browser 29 gambar).
- Animasi terukur (terminal): TIDAK ADA @solsticeworks41 di CSS; TIDAK ADA deklarasi animation; TIDAK ADA kelas durasi; transisi default 0.15s cubic-bezier(.4,0,.2,1) (transition-property: color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, transform, translate, scale, rotate); TIDAK ADA elemen loader/spinner di HTML mentah; position fixed/sticky 1× di CSS.
- Diskrepansi image-check browser (sebagian gambar dilaporkan unavailable padahal terlihat) — dicatat di §12 saja, BUKAN kegagalan terkonfirmasi.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: system-ui sans (var(--default-font-family)); var(--font-sans) / var(--font-mono) — font sistem utility-CSS.
- Warna: latar terang #fafaf7; panel dashboard gelap; tombol gelap.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

## §7 Animasi — ringkasan
- Keyframes: TIDAK ADA. Deklarasi animation: TIDAK ADA.
- Transisi default: 0.15s cubic-bezier(.4,0,.2,1) (color/background/border/outline/text-decoration/fill/stroke + transform/translate/scale/rotate).
- Loader: TIDAK ADA di HTML mentah. Halaman statis; tidak ada animasi lain yang teramati.
- Pilihan replika (dicatat, bukan nilai situs): FAQ memakai `<details>` bawaan browser; tidak ada durasi karangan.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi default | 0,15 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 2 | Transisi color/background/border | 0,15 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 3 | Transisi transform/translate/scale/rotate | 0,15 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 4 | Header position:fixed (terverifikasi di CSS) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 5 | Tidak ada @solsticeworks41 di CSS | tidak ada @solsticeworks41 di CSS | tidak ada @solsticeworks41 di CSS | Terverifikasi |
| 6 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 7 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | Tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | Terverifikasi |
| 10 | 17 `<img>` di HTML mentah | 17 `<img>` di HTML mentah | 17 `<img>` di HTML mentah | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di HTML mentah; 0 di listing. Iframe: 0 di HTML mentah; 0 di listing. Gambar mentah: 17 `<img>`.

## §10 Testimoni
- Tidak ada testimoni. Tidak ada nama testimoni.

## §11 Harga
- Paket cloud: Free $0, Starter $12/mo, Pro $49/mo, Growth $99/mo (tier volume email/proyek/retensi di §3).

## §12 Catatan dan perbedaan
- **Raw heading sama dengan browser:** H1 ×1 ("Know what happens after you hit send."), H2 ×7, H3 ×16 — cocok dengan listing browser.
- **Diskrepansi image-check:** sebagian gambar dilaporkan unavailable padahal terlihat — dicatat di sini saja, BUKAN kegagalan terkonfirmasi.
- **Raw HTML (terminal):** H1 ×1; H2 ×7; H3 ×16; 0 tag `<video>`; 0 `<iframe>`; 17 `<img>`; CSS 2 file (application.css 491 karakter — hanya komentar manifest; utility.css 37.480 karakter; total 37.973 karakter); homepage 44.685 byte.
- **Tab title:** homepage "Solstice Works 41 - Open-source email observability for CMR Mail"; 5 sub-halaman "The page you were looking for doesn't exist (404 Not found)".
- **§8A counts:** V=10, B=0, X=0. Filled: 16/20.
