# Spesifikasi — Lumen Craft 35 (#1016, batch 204)

## §1 Identitas
- Nama: Lumen Craft 35
- URL: https://lumencraft35.example
- Sumber: OnePageLove
- Nomor: #1016
- Batch: 204
- Tanggal observasi visual: 29 Nov 2026
- Tanggal inspeksi terminal: 29 Nov 2026

## §2 Ringkasan
Lumen Craft 35 adalah agen dukungan AI untuk customer success, dibangun di atas Lumen Craft 35. Homepage: header biru gelap, hero biru terang dengan H1 "The smartest AI support agent for customer success", ilustrasi tiga kotak chat bergaris (CUSTOMER / Lumen Craft 35 SUPPORT AGENT / CUSTOMER), seksi "WHAT IS Lumen Craft 35?" / "BUILT ON Lumen Craft 35", setup 3 langkah, fitur, keamanan, 5 paket harga, formulir kontak, footer tanpa kontak. /about dan /careers adalah 404 yang sama ("Ouch! :|" / "Sorry, this page does not exist."); /blog kosong ("No posts found").

## §3 Struktur halaman
- index.html — header + hero + WHAT IS Lumen Craft 35? / BUILT ON Lumen Craft 35 + setup "From URL to live support" + "Support that never clocks out" + "Answers what it knows. Escalates what it doesn’t." + keamanan + harga + kontak + footer + tombol "Open chat".
- pricing.html — H1 "Pricing" + H2 "Pricing plans that scale with your team" + 5 paket yang sama dengan homepage.
- about.html / careers.html — 404 yang sama: H1 "Ouch! :|" + H1 "Sorry, this page does not exist."
- blog.html — H1 "Blog" + H2 "News and updates from the Lumen Craft 35 team" + H3 "No posts found" + teks "No posts found".
- contact.html — H1 "Contact" + H2 "Contact us to get the answers you need" + H3 "Send us a message" + formulir.

## §4 Warna & tipografi
- Latar: putih; header/footer biru gelap #1e3a8a; hero biru terang #2563eb; aksen merah #dc2626 (badge BEST VALUE); abu #f3f4f6; biru muda #eff6ff.
- Font (terukur di CSS mentah): 'Lumen Craft 35 Homepage Inter' (+ fallback), ui-monospace untuk kode.
- H1 45px, 56,25px @lumencraft35-width 768px, weight 600, line-height 1, putih, text-wrap balance.

## §5 Komponen
- Header: logo burung kiri, "Lumen Craft 35" tengah, nav "DOCS" / "GET STARTED" kanan.
- Hero: H1 + "Meet Lumen Craft 35, your AI support agent. Set up in minutes." + tombol putih "TRY FOR FREE" + ilustrasi 3 kotak chat (panel berlabel).
- Setup 3 langkah: "01 CONNECT" / "PASTE YOUR URL" / "https:// yourproduct.com"; "02 LEARN" / "Lumen Craft 35 LEARNS YOUR PRODUCT" / "SITEMAP UP TO DATE"; "03 EMBED" / "ADD Lumen Craft 35 TO YOUR SITE" + tombol "CONNECT URL".
- Fitur: 4 H3 ("UNDERSTAND THE QUESTION" / "RESPOND IN YOUR VOICE" / "ANSWER INSTANTLY" / "ESCALATE SEAMLESSLY") + 6 H3 ("ONE SOURCE OF TRUTH" / "KNOWS ITS LIMITS" / "CONTEXT INCLUDED" / "MAKE IT YOURS" / "FITS YOUR STACK" / "BUILT TO SCALE") — hanya label, teks body kartu tidak dikutip di laporan dan tidak dibangun.
- Keamanan: H2 "Enterprise-grade security & privacy" + 3 H3 ("YOUR DATA STAYS YOURS" / "ENCRYPTED DATA" / "ISO 27001 CERTIFIED").
- Tombol "Open chat" terlipat di kanan bawah setiap halaman (tidak dibuka).

## §6 Konten & copy
- H1: "The smartest AI support agent for customer success" ("AI support agent" miring).
- Label eyebrow (bukan heading): "WHAT IS Lumen Craft 35?", "BUILT ON Lumen Craft 35", "SETUP IN MINUTES", "HOW Lumen Craft 35 WORKS", "FEATURES", "SECURITY", "PRICING", "CONTACT".
- Copy panjang DIRINGKAS: WHAT IS Lumen Craft 35? (Lumen Craft 35 mempelajari produk secara mendalam dari konten yang ada dan memberi jawaban akurat atas pertanyaan kompleks lewat antarmuka yang bisa disesuaikan); BUILT ON Lumen Craft 35 (messaging Lumen Craft 35 production-grade, pengiriman real-time, riwayat penuh, berjalan di help centre/aplikasi/website, serah terima ke tim dengan konteks penuh); pengantar keamanan (dibangun untuk tim yang butuh jawaban akurat tanpa mengorbankan kepercayaan pelanggan).
- Harga: TRIAL "Free" / "no time limit" / "Up to 50 AI responses / month" / "1 seat" / "1 agent"; BASIC "$35" "per month" / "300 AI responses / month" / "2 seats" / "1 agent"; STANDARD "$140" "per month" / "1,400 AI responses / month" / "3 seats" / "3 agents"; GROWTH "BEST VALUE" "$550" "per month" / "6,000 AI responses / month" / "7 seats" / "5 agents"; ENTERPRISE "Let’s talk" / "a plan for your business". Intro harga: "Choose the right plan for your team. All prices in US dollar, per month." + "Choose your plan when you sign up."
- Formulir: "FIRST NAME", "LAST NAME", "EMAIL", "COMPANY (OPTIONAL)", "MESSAGE", "SEND MESSAGE".
- TANPA testimoni. Footer TANPA email/alamat/telepon: hanya "MADE BY Lumen Craft 35" + badge "ISO 27001 CERTIFIED" / "GDPR compliant".

## §7 Media
- 0 video, 0 iframe di listing homepage. 2 gambar mentah (badge sertifikasi) — dibangun sebagai panel teks berlabel.
- 0 elemen `<video>`, 0 `<img>`, 0 inline `<script>` di build.

## §8 Animasi & interaksi
- Animasi diisi dari inspeksi terminal (lihat §8A). Tidak ada gerakan teramati di screenshot diam; durasi tidak diukur dari browser.
- Demo setup beranimasi dalam loop 9 detik di CSS mentah (chat-pop, chat-type, url-type, scan, pulse-travel, arrow-follow, button-press, page-check, page-found, skeleton-shimmer).
- Reload memulihkan posisi scroll di area footer/kontak (perilaku browser, bukan animasi situs).

## §8A
| # | Elemen | Durasi | Easing | Status |
| 1 | Hero line reveal | 360ms | cubic-bezier(0.16, 1, 0.3, 1) | Terverifikasi |
| 2 | Hero message rise | 460ms | cubic-bezier(0.16, 1, 0.3, 1) | Terverifikasi |
| 3 | Caret blink (hero) | 1 detik | steps(1, end) | Terverifikasi |
| 4 | Setup demo loop | 9 detik | linear / ease-in-out / ease-out (per elemen) | Terverifikasi |
| 5 | Setup skeleton shimmer | 2,4 detik | linear | Terverifikasi |
| 6 | Setup status reveal + pulse | 300ms reveal; 1,2 detik pulse | ease-out / ease-in-out | Terverifikasi |
| 7 | Transisi default (tombol/link) | 0,15 detik | ease-out | Terverifikasi |
| 8 | Setup caret | 0,8 detik | steps(1, end) | Terverifikasi |
| 9 | Scroll ke footer | tidak tercatat (durasi tidak diukur) | tidak tercatat | BELUM TERAMATI |
| 10 | Reload memulihkan posisi scroll | tidak tercatat (posisi dipulihkan browser, bukan animasi situs) | tidak tercatat | BELUM TERAMATI |

## §9 Responsif
- Breakpoint CSS mentah: min-width 640px / 768px / 1024px / 1280px; max-width 479px; min-width 1100px / max-width 1099px.
- H1 45px (mobile) / 56,25px @lumencraft35-width 768px.
- Build memakai grid responsif + breakpoint 767px.

## §10 Aksesibilitas / SEO
- Judul tab: "Lumen Craft 35 – AI support for customer success" (homepage); "Pricing"; "Lumen Craft 35" (/about, /careers 404); "Blog"; "Contact".
- Ilustrasi chat dan badge sertifikasi diberi label teks (role="note").
- 0 video/iframe di build; tidak ada konten yang hanya mengandalkan gambar.

## §11 Catatan build
- Marker `b204-base` tepat 1× di style.css. `node --check` lolos untuk script.js.
- H1 per halaman: index 1, pricing 1, about 2, blog 1, contact 1, careers 2.
- Tidak ada token `USD` berdiri sendiri di HTML/CSS/JS build.

## §12 Perbedaan & hal yang belum terverifikasi
- §8A counts: V=8, B=2, X=0; filled 16/20.
- Literal "USD" di situs live: 1× — kalimat intro harga "All prices in USD, per month." Build memakai deskriptif "All prices in US dollar, per month." sesuai keputusan Jo 26 Nov 2026.
- Raw vs browser (menunggu Moy): 1 `<h1>` mentah (teks sama dengan browser, terpecah di beberapa span); 0 `<video>` mentah vs 0 listing; 2 `<img>` mentah; 0 `<iframe>`; harga mentah $35/$140/$550 (sama dengan browser; "Free" dan "Let’s talk" bukan angka dolar).
- /about dan /careers adalah 404 yang sama; /blog kosong ("No posts found").
- Teks body kartu fitur/keamanan tidak dikutip di laporan dan tidak dibangun (hanya label H3).
