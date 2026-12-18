# PROMPT FINAL — REPLIKA Threadline Digital

Bangun ulang website Threadline Digital (https://threadlinedigital.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Threadline Digital

- URL: https://threadlinedigital.example
- Jenis situs: company profile / landing page — connected vehicle data (B2B SaaS)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Threadline Digital
- URL: https://threadlinedigital.example
- Jenis situs: company profile / landing page — connected vehicle data (B2B SaaS)
- Tanggal observasi: 26 Nov 2026 ~21:59–22:14 +03; homepage dibuka, di-reload sekali, di-scroll section demi section (PageDown); kelima path standar dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Judul halaman: "Threadline Digital | Turn Connected Vehicle Data Into Decisions"

## §2. PETA SITUS

Homepage satu halaman panjang; /pricing, /about, /blog, /careers termuat; /contact 404.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| Pricing | /pricing | Termuat (judul "Threadline Digital Pricing | Connected Vehicle Data Plans") |
| About | /about | Termuat (judul "About Threadline Digital | Connected Vehicle Data Company") |
| Blog | /blog | Termuat (judul "Threadline Digital Blog | Fleet & Connected Vehicle Trends") |
| Contact | /contact | 404 (judul "Not Found", H1 "404", H2 "Wrong turn") |
| Careers | /careers | Termuat (judul "Careers at Threadline Digital | Join the Team") |

- Tidak ada redirect yang teramati di kelima path standar.
- Banner CookieYes "We value your privacy" ("Customize" / "Accept All") terlihat dan tidak diterima di setiap halaman.
- Tidak ada sign-in, pembelian, atau pengisian/pengiriman form.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Oranye terang | #FF5A1F | Hero, tombol, footer |
| Kuning terang | #FFD60A | Bar pengumuman |
| Off-white/beige hangat pucat | #FAF6EF | Latar halaman |
| Taupe/beige hangat | #E8DFD2 | Pita "How Threadline Digital Works" |
| Cokelat gelap/hampir hitam | #2B2118 | CTA akhir |
| Putih | #FFFFFF | Kartu/panel, header |
| Hitam | #1A1A1A | Teks |

## §4. TIPOGRAFI

- Sans-serif bersih di seluruhnya; heading display sangat besar dan ringan (terutama "Connect." / "Understand." / "Act." yang tipis dan heading careers di tengah), label eyebrow uppercase kecil ("HOW Threadline Digital WORKS", "WHY Threadline Digital", "ABOUT US", "CAREERS"), teks isi regular kecil.
- Nama font tidak terverifikasi dari halaman; tidak ada kode hex warna yang ditampilkan — hex adalah perkiraan visual.

## §5. LAYOUT UMUM

- Terpusat, lebar, whitespace lega; header sticky; hero lebar penuh yang besar dan foto testimonial full-bleed; statistik dalam baris tiga kolom; platform dan "Who we serve" sebagai baris tab/accordion dengan gambar di kiri; "What's new" sebagai tiga kartu; FAQ sebagai daftar tertutup; footer sebagai daftar tautan multi-kolom di atas oranye.
- Tidak ada video autoplay yang teramati.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah): bar pengumuman kuning "New research: 78% of fleets now use OEM telematics. Read the report →" (X tidak diklik); header putih sticky (logo oranye "Threadline Digital", nav "Solutions"/"Products"/"OEM Connectivity"/"Resources"/"Company", tombol oranye "Book a Demo"); hero panel oranye (H1 "Turn vehicle intelligence into action", subheading "Threadline Digital turns raw vehicle signals into confident decisions for fleets, dealers, and lenders.", tombol "Book a Demo", visual pickup putih + kartu dashboard + kartu webinar "Thursday, December 10" / "Live Webinar: Scaling Connected Fleets Without Hardware"); logo strip "Partnering with the world's leading automakers" (Stellantis, Ford, General Motors, Toyota, Mercedes-Benz, BMW); eyebrow "THE SHIFT AWAY FROM AFTERMARKET TRACKING HARDWARE", H2 "Skip telematics devices. Connect directly to OEM-certified data and exclusive insights without extra hardware.", sub-baris "The infrastructure powering every decision", statistik "25+ Automotive brands", "500K+ Connected vehicles daily", "250B+ Vehicle signals processed monthly"; "How Threadline Digital Works" ("Connect." / "Understand." / "Act.", langkah 01 "Start at the source", 02 "Cut through the noise", 03 "Act with confidence"); "Proven results across the mobility ecosystem" (FLEET MANAGEMENT COMPANY 5x ROI; LENDERS 68% pengurangan waktu recovery; FORTUNE 100 TELECOM COMPANY 15,000+ kendaraan migrasi); testimonial full-bleed ("WHAT PEOPLE SAY ABOUT WORKING WITH US", kutipan Chris Adams, Senior Vice President, Discount Tire); Platform (H2 "Turn scattered signals into clear priorities", empat produk: OEM Connectivity, Fuse AI, Fleet Management Portal, APIs and Data Access); "Who we serve" (accordion: Commercial Fleets terbuka, Rental Fleets, Fleet Management Companies, Dealerships, Lenders, OEMs); "WHY Threadline Digital" (tiga kolom: "OEM is in our DNA", "Action-ready intelligence", "Flexible by design"); "What's new" (tiga kartu: 18 November 2026, 14 November 2026, 29 October 2026); FAQ (tujuh pertanyaan tertutup); final CTA gelap (H2 "See what connected vehicles can do", tombol "Book a Demo", kartu "Low Utilization" dan "Unsafe Speeding"); footer oranye (SOLUTIONS, PRODUCTS, RESOURCES, LEARN MORE, COMPANY; wordmark "Threadline Digital" besar; "The connected vehicle intelligence company."; "© 2026 Threadline Digital. All rights reserved.").
/pricing: H1 "Pricing built around you"; "What shapes your price" (Fleet size and vehicle mix; Solutions and capabilities; How you consume it); "Included in every plan" (No hardware; Live in hours and days; Coverage scales with you; Support from day one); form "Request Pricing" (First Name*, Last Name*, Email*, Company Name*, tipe organisasi, Country*, Comments, checkbox persetujuan) — tidak diisi/dikirim.
/about: "ABOUT US / From dashboards to decisions"; "CARS STARTED TALKING. WE LEARNED TO LISTEN."; "A SAFER, SMARTER, MORE PRODUCTIVE ROAD AHEAD"; "Our leadership" (7 orang); "WHY Threadline Digital / Engineered for enterprise trust" ("Built OEM-first" — "We work directly with 12+ global automakers…"; "Security & privacy built-in" ISO 27001 dan SOC 2 Type 1; "Neutral by design"); "Our values" (6 nilai); CTA "Ready to see Threadline Digital in action?" ("Book a Demo" / "See Open Roles").
/blog: H1 "The Threadline Digital blog"; carousel unggulan 2 slide ("1 / 2", "Previous slide" disabled, "Next slide" tersedia); filter All/Company News/Product Updates/Vehicle Intelligence/Fleet Management + Search; sembilan artikel (Apr–Okt 2026); pagination halaman "1" saja, "Next Page" disabled.
/contact: 404 — H1 "404", H2 "Wrong turn", "This link may be out of date or the page may have moved. Let's get you back on track.", tombol "Back to home"; nama aksesibel tautan homepage ditampilkan sebagai "Go to hamepage" (ejaan sebagaimana teramati).
/careers: "CAREERS / The future of mobility is built here"; tombol "See Open Positions"; strip foto tim; "Big problems, elite peers, massive impact"; "Our values" (enam yang sama); "Benefits" (7); "Open positions" (iframe Rippling ATS — lowongan tidak terverifikasi); FAQ (4 pertanyaan, jawaban terlihat di teks).

## §7. PER SECTION

- Hero: H1 di teks halaman "Turn vehicle intelligence into action" (render visual besarnya tidak tercatat jelas — terpotong di screenshot setelah scroll; subheading terlihat).
- "How Threadline Digital Works": kartu langkah 01 menampilkan "Assign Safety Coaching", "RECENT TRIPS 6", "Repeated Seatbelt Violation", "Save $320 Over 3 Months", "ABOVE AVERAGE 58%", "Excessive Idling"; visual langkah 03: pria dengan tablet di samping mobil, kartu "Vehicle Status" tekanan ban "FL 40.0 psi", "FR 18.3 psi" (di-highlight oranye), "RL 39.2 psi", "RR 40.4 psi", "Vehicle Location 42.26587, -83.74874", "Go to Map View". Paragraf langkah 02–03 terpotong/tidak terbaca penuh.
- Testimonial: foto full-bleed van putih melaju di jalan kota saat matahari terbenam.
- "Who we serve": gambar wanita berpakaian high-visibility dengan tablet di samping van putih.
- CTA akhir: kartu "Low Utilization — 3 MI DRIVEN IN 30 DAYS — View Rebalancing Options"; "Unsafe Speeding — 81 MPH Current Speed, 55 MPH Max Speed Zone".

## §8. KOMPONEN & INTERAKSI

- Header sticky; bar pengumuman dan banner cookie fixed.
- Section "How Threadline Digital Works" di-pin sementara langkah berubah saat PageDown.
- Accordion "Who we serve" (Commercial Fleets terbuka, sisanya tertutup).
- Carousel unggulan blog (2 slide, "Previous slide" disabled, "Next slide" tersedia) — tidak diklik; autoplay tidak teramati.
- FAQ homepage tujuh pertanyaan tertutup — jawaban tidak dibuka.
- Form "Request Pricing" — tidak diisi/dikirim.
- Iframe lowongan careers (Rippling ATS) — isi tidak terverifikasi.

## §9. ALUR

- Homepage → /pricing (penawaran kustom, tanpa angka) → /about → /blog → /careers.
- /contact → 404 "Wrong turn" → tombol "Back to home".
- Dropdown nav, "Learn more", "Read More", "Book a Demo", filter blog, FAQ, "See Open Positions", "Learn More" pimpinan, tautan footer, kontrol cookie — tidak diklik/diuji.

## §10. RESPONSIF

- Layout mobile/tablet tidak terverifikasi (desktop saja).
- Replika memakai layout responsif dasar.

## §11. YANG TIDAK ADA

- Tidak ada harga plan, langganan atau produk di mana pun. /pricing tidak punya angka sama sekali — harga berdasarkan penawaran kustom ("You only pay for the active assets in your connected fleet."). Satu-satunya angka moneter yang terlihat ada di homepage, di dalam kartu dashboard, bukan harga: "Save $320 Over 3 Months".
- Tidak ada page loader yang terlihat jelas, tidak ada video autoplay, tidak ada pop-up.
- Tidak ada email, telepon atau alamat kontak yang ditampilkan di halaman mana pun yang diamati.

## §12. YANG BELUM PASTI

- Nama font, nilai hex warna, dan ukuran tipe persis tidak terverifikasi (perkiraan visual).
- INKONSISTENSI ASLI (dicatat, tidak diselesaikan): homepage/pricing menyebut "25+ automotive brands", sementara About menyebut "12+ global automakers" — keduanya dikutip persis seperti ditampilkan.
- Paragraf yang terpotong: langkah 02–03 "How Threadline Digital Works", deskripsi tab platform, paragraf kolom "Why Threadline Digital", deskripsi accordion "Who we serve", paragraf CTA akhir.
- Pemeriksaan gambar browser berulang kali melaporkan gambar HTML sebagai "loading or decoding failed" di screenshot awal, meskipun truk, van, kartu tekanan ban dan foto tim terlihat ter-render di screenshot yang diterima — dicatat sebagai perbedaan pemeriksaan browser, bukan kegagalan situs.
- Durasi/timing apa pun tidak ditiming; apakah carousel blog autoplay tidak terverifikasi.

Documented: 3 movement(s). Not observed: 19 movement(s).

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Section "How Threadline Digital Works" di-pin; langkah Connect. / Understand. / Act. berubah saat PageDown | Scroll | Urutan scroll-pinned: langkah 01–03 berubah saat halaman di-PageDown — di replika diganti reveal section + grid tiga langkah | tidak tercatat | V |
| 2 | Header sticky | Scroll | Header putih tetap di atas saat scroll | 0.4s (nav_layout, CSS) | V |
| 3 | Bar pengumuman + banner cookie fixed | Page load | Bar pengumuman kuning dan banner CookieYes tetap fixed di atas/bawah | tidak tercatat | V |
| 4 | Dropdown nav (Solutions, Products, Resources, Company) | Klik | Dropdown nav mana pun tidak dibuka | tidak tercatat | B |
| 5 | Tautan "Learn more" platform | Klik | Tautan "Learn more" mana pun tidak diklik/diuji | tidak tercatat | B |
| 6 | Tautan "Read More" kartu What's new | Klik | Tautan "Read More" mana pun tidak diklik/diuji | tidak tercatat | B |
| 7 | Tautan "Book a Demo" | Klik | Tautan "Book a Demo" mana pun tidak diklik/diuji | tidak tercatat | B |
| 8 | Tautan bar pengumuman / tombol X | Klik | Tautan bar pengumuman atau X-nya tidak diklik | 0.3s (close_banner, CSS) | B |
| 9 | Carousel unggulan blog "Next slide" | Klik | "Next slide" tidak diklik; autoplay tidak teramati | 0.3s (swiper_nav-bullet/btn, CSS); geser slide diatur JS, tidak ada di CSS | B |
| 10 | Filter/search/pagination blog | Klik | Filter, search dan pagination blog tidak dipakai/diuji | tidak tercatat | B |
| 11 | Jawaban FAQ homepage | Klik | Tujuh pertanyaan FAQ tidak dibuka | 0.2s (accordion-faq_content, CSS) | B |
| 12 | Tombol "See Open Positions" | Klik | Tombol tidak diklik | tidak tercatat | B |
| 13 | Daftar lowongan iframe careers | Page load | Daftar lowongan adalah iframe Rippling ATS — tidak ada peran, lokasi, gaji atau jumlah yang terverifikasi | tidak tercatat | B |
| 14 | "Learn More" pimpinan | Klik | "Learn More" pimpinan mana pun tidak diklik | tidak tercatat | B |
| 15 | Tautan footer | Klik | Tautan footer mana pun tidak diklik/diuji (termasuk Privacy & Legal dan tautan sosial — hanya ikon LinkedIn yang terlihat) | tidak tercatat | B |
| 16 | Kontrol cookie "Customize" / "Accept All" | Klik | Kontrol cookie tidak diklik; banner tidak diterima/ditolak | tidak tercatat | B |
| 17 | Efek hover / animasi masuk / fade | Hover | Efek hover, animasi masuk/fade tidak diuji atau ditiming | 0.3s (a, color, CSS); tombol 0.2s; line-hover 0.4s | B |
| 18 | Autoplay carousel blog | Page load | Autoplay carousel tidak teramati/diuji | tidak tercatat | B |
| 19 | Durasi animasi | Page load | Durasi/timing apa pun tidak ditiming | tidak tercatat | B |
| 20 | Page loader | Page load | TIDAK ADA page loader yang terlihat jelas saat load maupun reload tunggal | tidak tercatat | X |
| 21 | Video autoplay | Page load | TIDAK ADA video autoplay yang teramati; visual adalah gambar/foto statis dan grafik kartu dashboard | autoplay + muted + loop + playsInline (terverifikasi di HTML mentah — 1 elemen <video>); durasi klip tidak tercatat | X |
| 22 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 16 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- **Sumber:** https://threadlinedigital.example — diperiksa 27 Nov 2026. Homepage 322.379 byte (HTTP 200). CSS 1 file: Webflow shared `motorq123.webflow.shared.f3e1ce023.min.css` — 243.680 karakter. File mentah hanya di `/tmp/motorq-cek`, dihapus setelah selesai.
- **Font:** Manrope (primary + secondary: `Manrope, Arial, sans-serif`; woff2 Manrope-Regular/Bold/Medium via CDN Webflow, `@font-face` di CSS). H1: `<h1 class="heading-group">`, font-size `var(--_typography---h1--size)` = 3.5rem (56px) desktop / 2.375rem (38px) mobile.
- **Warna token:** oranye merek `--_color-palette---orange` #f59958; abu terang #fafafa, #f3f3f3.
- **Elemen utama:** `.nav_layout` (transition all .4s); accordion FAQ (`.accordion-faq_content` all .2s); accordion "Who we serve" (`.accordion-h-swiper-item` width .5s ease; `.tab-link-accordion_icon` transform .3s); slider dots (`.w-slider-dot` background-color .1s); nav bullet/tombol carousel (`.swiper_nav-bullet`, `.swiper_nav-btn` .3s); `.close_banner` all .3s; `.modal` .3s; `.btn` .2s; `a` color .3s; `.line-hover` all .4s; spin .8s linear infinite.
- **Durasi & easing:**

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Nav layout | 0.4s | (all) | `.nav_layout { transition: all .4s }` |
| Close banner | 0.3s | (all) | `.close_banner { transition: all .3s }` |
| Accordion FAQ | 0.2s | (all) | `.accordion-faq_content { transition: all .2s }` |
| Accordion "Who we serve" | 0.5s | ease | `.accordion-h-swiper-item { transition: width .5s ease }` |
| Slider dot | 0.1s | (background-color) | `.w-slider-dot { transition: background-color .1s }` |
| Nav bullet/tombol carousel | 0.3s | (border, background) | `.swiper_nav-bullet`, `.swiper_nav-btn` |
| Modal | 0.3s | (all) | `.modal { transition: all .3s }` |
| Tombol | 0.2s | (all) | `.btn { transition: all .2s }` |
| Tautan | 0.3s | (color) | `a { transition: color .3s }` |
| Line hover | 0.4s | (all) | `.line-hover { transition: all .4s }` |
| Spin | 0.8s | linear infinite | `animation: spin .8s linear infinite` |
| Tab accordion icon | 0.3s | (transform) | `.tab-link-accordion_icon { transition: transform .3s }` |
| TOC accordion icon | 0.2s | (all) | `.toc_accordion-icon { transition: all .2s }` |

- **Layout & mobile:** breakpoint max-width 479/767/991, min-width 768; radius 1rem (8×), 100% (7×), 3.125rem (6×).
- **Yang BELUM TERAMATI:** dropdown nav (w-dropdown display-only, tanpa transition); header sticky sendiri (tidak ada durasi; `.nav_layout` .4s adalah transisi container nav); section "How Threadline Digital Works" di-pin (scroll-driven, tanpa durasi CSS); autoplay carousel blog (tidak ada nilai di CSS); banner CookieYes (bukan di CSS ini — style CookieYes di-inject script pihak ketiga).
- **TEMUAN — BERTENTANGAN DENGAN OBSERVASI BROWSER (perlu verifikasi ulang, Status/Perilaku baris 21 TIDAK diubah sepihak):** HTML mentah berisi 1 elemen `<video id="97856ef3-...-video" autoplay="" loop="" muted="" playsinline="" ...>` — observasi browser batch 62 mencatat "TIDAK ADA video autoplay yang teramati; visual adalah gambar/foto statis". Atribut video terverifikasi di HTML mentah dan dicatat di §8A baris 21 (kolom Durasi/Easing saja); durasi klip tidak tercatat.
