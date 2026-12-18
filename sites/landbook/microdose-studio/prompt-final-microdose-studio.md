Bangun ulang website Papertrail Works agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Papertrail Works

- URL: https://papertrailworks.example
- Jenis situs: Agensi desain & dev untuk startup (AI-first)
- Tanggal observasi: 27 Nov 2026 (06:36–06:43 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, di-scroll dari atas ke bawah section demi section; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Papertrail Works (papertrailworks.example)
- URL: https://papertrailworks.example
- Jenis situs: Agensi desain & dev untuk startup, AI-first
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (06:36–06:43 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage scrolling panjang. /about dan /contact termuat; /pricing, /blog, /careers 404 dengan template yang sama.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (tanpa redirect) |
| Pricing | /pricing | 404 (template sama) |
| About | /about | Termuat, tanpa redirect |
| Blog | /blog | 404 (template sama) |
| Contact | /contact | Termuat, tanpa redirect (overlay booking full-page) |
| Careers | /careers | 404 (template sama) |

- Loader YA (blob gradien pastel full-screen + "papertrailworks.example") — muncul saat load pertama, reload, dan kembali ke URL; durasi TIDAK ditiming.
- Header/nav hadir di setiap posisi scroll yang teramati (tetap di atas saat scrolling); posisi CSS persis TIDAK terverifikasi (DevTools TIDAK digunakan) — replika pakai header fixed/sticky + catatan.
- Dialog cookie di homepage: TIDAK ADA. Di /about dan /contact: pill abu-abu kanan bawah "We use cookies to improve experience and performance of our website" + tombol "Accept" (dibiarkan, TIDAK di-dismiss).

## §3. DESAIN GLOBAL

- Palet pastel (pink/ungu/oranye) + hitam + aksen biru; latar putih dengan section hitam untuk Services dan gradien pastel untuk MicroLab dan footer.
- Tipografi sans-serif; headline besar hitam; pill abu-abu gelap untuk status; tombol pill biru dan hitam.

## §4. HEADER (HOMEPAGE)

- Kiri logo "papertrailworks.example" ("Papertrail Works" tebal — teks saja) + tengah, dalam pill abu-abu muda: "About us 01", "Case Studies 02", "Services 03", "Labs 04" (TIDAK diklik) + kanan tombol pill biru "Book a call" (TIDAK diklik).
- Header hadir di setiap posisi scroll yang teramati; posisi CSS persis TIDAK terverifikasi — replika pakai header fixed/sticky + catatan.

## §5. HOMEPAGE

### Loader
- Blob gradien pastel full-screen (pink/ungu/oranye) di atas grid samar, dengan "papertrailworks.example" terpusat dalam warna hitam. Muncul saat load pertama, reload, dan kembali ke URL. Durasi TIDAK ditiming.

### Hero
- Pill abu-abu gelap "● Accepting new projects" + eyebrow "Your Design & Dev Partner." + headline "We build AI-first products for startups and enterprises." + subtext "Papertrail Works shapes your ideas, drives your launch, and partners with you for the long haul." dan "We bring clarity and structure to fast-brain founders."
- Logo klien abu-abu samar di kanan (teks saja): HockeyStack, Student Depot, Clam, HSBC, Galactic.
- Strip/marquee horizontal lebar di sepanjang bawah hero dari screenshot app-UI yang diduplikasi (panel berlabel): halaman billing/settings gelap, aplikasi iklim smart-home (dial tembaga, 23.5°), Relate Wise tasks/Gantt/kanban, email composer, grafik trading, Nomos landing/pricing, aplikasi nutrisi, dashboard analytics, HockeyStack mobile, kalender, Clam mobile.
- CATATAN: angka $49 / $299 / $399 / $799 yang terlihat di dalam screenshot billing adalah bagian dari gambar portfolio itu, BUKAN harga Papertrail Works — JANGAN tampilkan sebagai harga Papertrail Works. Situs ini TIDAK ADA harga.

### Manifesto
- Teks besar yang menggelap kata demi kata dari abu-abu menjadi hitam saat di-scroll ke tampilan (diringkas): "We lend looks, feel, and function. Dose after dose, our expertise shapes tomorrow's digital landscape, for brands who refuse to settle for ordinary." / "Every dose of our design is shaped by curiosity, discipline, and pride. Crossing borders and working with over 50 companies across the globe." / "We only take on projects where we can deliver a true dose of excellence, never compromising, never settling for half-measures." / "Every pixel matters."
- Di bawahnya tanda tangan gaya tulisan tangan (panel berlabel) dan "Kamil Bachanek — Co-founder of Papertrail Works" dan "Milo Piróg — Co-founder of Papertrail Works".

### Selected projects
- Heading "Our selected projects." dengan "see all" (TIDAK diklik) + 3 kartu besar:
  - Treat — "Mobile App for Hyper Personalised Nutrition", "Healthcare" (logo Treat di atas close-up atlet berpakaian olahraga gelap — panel berlabel)
  - HockeyStack — "Unifying a Global GTM Analytics Platform from Identity to Product" (jendela browser gelap, kokpit "Today's tasks" — panel berlabel)
  - Student Depot — "A Booking Platform and Brand System for Student Housing" (logo terpusat di atas gradien violet — panel berlabel)
- Blok testimoni "Testimonials": "Papertrail Works works like an extension of our own team. Creative, but just as collaborative: we give them the scope, they give it shape and execute - and it comes back better than we imagined." — "Andreas Nezeritis", "Co-Founder of Blueground" (diringkas).
- Kartu keempat di samping/di bawahnya: bioMérieux — "Designing modern experience for a global diagnostics platform", "Healthcare" (instrumen diagnostik modular putih di showroom terang — panel berlabel).

### MicroLab
- Section gradien pastel + heading "Ready for another dose?" + teks "Visit the MicroLab® to explore more of our recent work" + tombol "Enter the Lab" (TIDAK diklik) + dikelilingi kolase mengambang screenshot UI kecil (panel berlabel).

### Services
- Latar hitam + label "Services" + heading "Capabilities that scale with your vision."
- Teks kiri bergilir melalui 3 item bernomor sementara render 3D glossy (bentuk abstrak merah/gelap dengan cincin oranye, kemudian bentuk biru/merah/ungu — panel berlabel) tetap di kanan dan garis tipis progres scroll berjalan di tepi kanan:
  - "01 Product Strategy" — Market Research, User Personas, Product Roadmap, Competitive Analysis, Feature Prioritization, Business Modeling
  - "02 Product Design" — UI/UX Design, Design Systems, Prototyping, Brand Identity, Interaction Design, User Testing
  - "03 Development" — Frontend Development, Backend Systems, API Integration, Performance Optimization, Quality Assurance, DevOps & Deployment
- Replika pakai section scroll-driven + garis progres + catatan.

### Founders / clients
- 2 foto miring — Kamil Bachanek (pirang, tersenyum, bekerja di laptop) dan Milo Piróg (kaos abu-abu, tersenyum, bekerja di laptop) (panel berlabel) + "Two founders. Ten years." / "Still obsessed with every pixel." / "Papertrail Works grew from a friendship and the belief that good work should feel good to make." (diringkas) dan "Read our story" (TIDAK diklik).
- Dinding logo: "We worked for over 50 companies in the past 10 years." + 2 baris logo abu-abu (teks saja): Titan, Olympic, Asseco, Google, Deloitte, Superhero, Treat, Clam, Facebook, Galactic, Benefit Systems, bioMerieux, HockeyStack, Claritio, Hyundai, Blueground, Michael / Ström, 10Clouds, JPMorgan, Holi, Student Depot, Android, HSBC.

## §6. FOOTER

- Final CTA gradien pastel: heading "Got a project in mind?" + "Let's talk about your project, and how we can bring your vision to life." + pill hitam "Book a free call" (TIDAK diklik) + "25 min intro call to get to know each other. No pressure, just a chill chat".
- Footer: "Explore AI Summary" dengan "Ask Gemini / Perplexity / ChatGPT / Grok / Claude about Papertrail Works" (TIDAK diklik) + "hello@papertrailworks.example" + "Papertrail Works" / "We bring clarity and structure to fast-brain founders" + Dribbble, LinkedIn, Instagram (TIDAK diklik) + "Get in touch", "Privacy Policy", tombol "Cookie settings" + "© 2026 papertrailworks.example. Designed by human, accelerated by AI."
- TIDAK ADA alamat pos yang ditampilkan — JANGAN karang.
- Harga di homepage/situs: TIDAK ADA — JANGAN tampilkan harga. TIDAK ADA section statistik di homepage (lihat About untuk angka).

## §7. ABOUT (about.html — dari /about)

- Judul "About us - Papertrail Works". Heading "A perfectly calibrated dose. Right amount of craft, right amount of code."
- Intro tentang bertemu bertahun-tahun lalu mendesain untuk startup kecil hingga raksasa Fortune 500 dan Papertrail Works lahir dari perjalanan itu, lebih peduli pada taste dan kualitas daripada mencentang kotak (diringkas).
- Strip foto "Studio moments" ("Papertrail Works team" — panel berlabel).
- "Numbers that define us": "34 — Design Awards and Nominations", "100 — Delivered projects", "200m — Users interacted with our designs", "10 — Years working together, studio since 2024".
- "Selected case studies" (4 kartu yang sama seperti homepage: bioMérieux, HockeyStack, Student Depot, Treat).
- Bio founder: "Kamil Bachanek — Designer with 13 years of experience in building digital products for clients worldwide. In the past, supported product teams and design teams for over 50 brands." (X/Twitter, LinkedIn, Dribbble — TIDAK diklik) dan "Milo Piróg — Design Leader with 20 years of experience and a proven track record of managing design teams…" (X/Twitter, LinkedIn, Behance — TIDAK diklik).
- Diakhiri CTA "Got a project in mind?" dan footer yang sama seperti homepage. TIDAK ADA form yang terlihat.
- Dialog cookie: pill abu-abu kanan bawah "We use cookies to improve experience and performance of our website" + tombol "Accept" (dibiarkan; menutupi sudut kanan bawah konten halaman).

## §8. 404 (404.html — template yang sama untuk /pricing, /blog, /careers)

- Judul browser "404 - Page Not Found | Papertrail Works".
- "404" outline raksasa di belakang heading "Zero Dose of Content Found" + teks "This page ghosted us. Took a Papertrail Works of courage and vanished." dan "Head back home before we file a missing page report." + tombol biru "Back to Homepage" (TIDAK diklik) + footer "hello@papertrailworks.example", Dribbble · LinkedIn · Instagram.
- TIDAK ADA konten, TIDAK ADA form. TIDAK ADA banner cookie di halaman 404.

## §9. CONTACT (contact.html — dari /contact)

- Judul "Get in touch - Papertrail Works". Overlay booking full-page: heading "Got a project in mind?" + "Let's talk about your project, and how we can bring your vision to life." + 2 tab "Book a call" (aktif) / "Send message".
- Tampilan aktif: "A 25-minute discovery call with Kamil, on Google Meet. Bring what you are building, and leave with a clear next step. Pick any slot below."
- Widget Cal.com untuk "Kamil Bachanek — Discovery Call with Papertrail Works 👋" + "We help AI and SaaS startups from strategy through launch: product discovery, branding, product design, design systems, websites, SaaS platforms and mobile apps." + "25m" + "Google Meet" + timezone "Asia/Riyadh" + kalender "November 2026" dengan "Mon 30th" terpilih dan slot "12:00pm", "12:30pm", "6:00pm", "6:30pm", "7:00pm", "7:30pm", "8:00pm", "8:30pm" + toggle 12h/24h + "Cal.com" di bawah (replika tampilkan kalender + slot sebagai teks, TIDAK ada booking nyata + catatan).
- TIDAK ADA field form input teks yang terlihat di tampilan Book-a-call ini.
- Tab "Send message" TIDAK diklik, jadi apakah ia berisi form dan field apa yang dimilikinya TIDAK terverifikasi/tidak teramati — replika tampilkan tab "Send message" saja + catatan.
- Dialog cookie: pill abu-abu kanan bawah (sama seperti /about; menutupi tepi bawah halaman).

## §10. ANIMASI & GERAKAN

- Kata manifesto menggelap saat scroll; heading proyek tiba blur lalu menajam; kolase MicroLab dan render 3D Services bergeser dengan scroll; strip UI hero sebagai marquee gambar yang diduplikasi; header tetap terlihat; garis progres scroll tepi kanan.
- Pemicu adalah scroll/load sebagaimana digambarkan. TIDAK ADA durasi yang ditiming.

## §11. FORMULIR

- TIDAK ADA field form input teks yang terlihat di /contact (tampilan Book-a-call). Tab "Send message" TIDAK diklik — isinya TIDAK terverifikasi.

## §12. CATATAN & ANOMALI

- Loader blob pastel muncul di setiap load/reload/kembali ke URL; durasi TIDAK ditiming.
- Angka $49 / $299 / $399 / $799 di strip hero adalah bagian gambar portfolio billing, BUKAN harga Papertrail Works — TIDAK ditampilkan sebagai harga di build mana pun.
- Posisi CSS persis header TIDAK terverifikasi (hanya visibilitas persisten yang teramati).
- Panel "Send message" di /contact dan field form apa pun yang mungkin dimilikinya TIDAK terverifikasi.
- Dialog cookie TIDAK ADA di homepage dan TIDAK ADA di halaman 404; hanya di /about dan /contact (pill abu-abu kanan bawah).
- TIDAK ADA harga di situs ini — JANGAN tampilkan harga.


### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader blob gradien pastel | Load / reload | Blob pink/ungu/oranye full-screen + nama papertrailworks.example lalu hilang | Tidak ditiming | Terverifikasi |
| 2 | Manifesto menggelap kata demi kata saat scroll | Scroll | Teks besar abu-abu menjadi hitam kata demi kata | Tidak ditiming | Terverifikasi |
| 3 | Heading proyek blur lalu menajam | Scroll / load | Heading tiba blur lalu menajam | Tidak ditiming | Terverifikasi |
| 4 | Kolase MicroLab bergeser dengan scroll | Scroll | Screenshot UI kecil mengambang bergeser | Tidak ditiming | Terverifikasi |
| 5 | Render 3D Services bergeser dengan scroll | Scroll | Bentuk abstrak berubah merah/oranye ke biru/merah/ungu | Tidak ditiming | Terverifikasi |
| 6 | Strip UI hero marquee (gambar diduplikasi) | Load otomatis | Marquee horizontal screenshot app-UI | Tidak ditiming | Terverifikasi |
| 7 | Header tetap terlihat saat scroll | Scroll | Header di atas selama scroll | 0.3s (background nav) | Terverifikasi |
| 8 | Garis progres scroll tepi kanan (Services) | Scroll | Garis tipis berjalan di tepi kanan | Tidak ditiming | Terverifikasi |
| 9 | Pill cookie di /about dan /contact | Load halaman | Pill abu-abu kanan bawah muncul | Tidak ada | Terverifikasi |
| 10 | Tab Send message di /contact | Klik tab | Isi panel tidak teramati | Tidak terverifikasi | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 9 gerakan. Belum teramati: 1 gerakan. Tidak ada: 0 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://papertrailworks.example — dicek terminal 27 Nov 2026, homepage 114.996 byte, CSS 1 file, total 147.989 karakter.
- Font: Geist (geist-normal-latin.woff2) + Instrument Serif italic (instrument-serif-italic-latin.woff2); --font-primary Geist, --font-accent Instrument Serif.
- Warna token: #0d0d0d, #5c5c5c, #545454, #e9e9e9, #ebeced, #e8e8ec, #2d4869, #2a0c13; --shimmer-base #7c7c7c, --shimmer-highlight #0d0d0d.
- Prompt box / elemen utama: tidak ada prompt box; nav .nav fixed, height 80px, transition background 0.3s; nav-pill-item background-color 0.2s; H1 .hero-heading 72px desktop / 52px / 40px mobile, line-height 80/64/46px, letter-spacing -4.32px, font Geist 400.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
| Char-in | 0.45s | cubic-bezier(0.333,0.667,0.667,1) both | gt-char-in / svc-char-in 0.45s |
| Drawer Services | 0.5s | cubic-bezier(0.333,1,0.667,1) backwards | svc-drawer-in 0.5s; svc-drawer-slide-in 0.5s cubic-bezier(0.32,0.72,0,1) backwards (dari blur 6px) |
| FAQ AI | 150ms / 300ms / 400ms | ease-out / cubic-bezier(0.23,1,0.32,1) | svc-faq-ai-caret 150ms ease-out; svc-faq-ai-word 300ms; svc-faq-ai-fade 400ms (dari blur 4px) |
| Tier-in | 360ms | cubic-bezier(0.22,1,0.36,1) both | svc-tier-in 360ms |
| Dot pop / ripple | 360ms / 600ms | cubic-bezier(0.33,1,0.68,1) / cubic-bezier(0.22,1,0.36,1) | rt-dot-pop 360ms; rt-dot-ripple 600ms |
| Digit pop | 500ms | cubic-bezier(0.34,1.45,0.64,1), stagger 70ms | t-digit-pop-in var(--digit-dur) 500ms |
| Shimmer | 2000ms | linear infinite | t-shimmer var(--shimmer-dur) 2000ms |
| Nav | 0.3s / 0.2s | background / color | .nav transition background 0.3s; nav-pill-item background-color 0.2s |
| Transisi umum | 0.2s / 0.35s / 0.4s | ease / cubic-bezier(0.43,0.98,0.87,1) / cubic-bezier(0.32,0.72,0,1) | transition color 0.2s; opacity 0.2s/0.6s/1.2s ease; transform 0.35s cubic-bezier(0.43,0.98,0.87,1) |
| Video | 3 <video> di HTML mentah | loop + muted + playsinline, tanpa autoplay | homepage.html (service videos: strategy/design/development.mp4; 1 kemunculan <video> lain hanya di komentar JS, bukan elemen) |
- Layout & mobile: breakpoint max-width 767/1000/1200/1280/1400/1520/1640px; H1 72px desktop / 52px / 40px HP; prefers-reduced-motion: reduce 10 aturan.
- Yang BELUM TERAMATI: durasi loader blob (preloader fixed full-screen, tidak ada transisi keluar di CSS); durasi manifesto menggelap kata demi kata (scroll-driven JS, tidak ada animation-timeline di CSS); durasi marquee strip hero .projects-reel (tidak ada keyframe marquee di CSS); durasi heading proyek blur→tajam (tidak ada durasi spesifik untuk heading proyek di CSS — svc-drawer-in 0.5s dari blur 6px milik drawer Services, bukan heading proyek); durasi garis progres scroll (scroll-driven); durasi tab Send message /contact.
