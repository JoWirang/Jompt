Bangun ulang website ClearLedger 50 agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.
# SPESIFIKASI REPLIKA — ClearLedger 50

- URL: https://clearledger50.example (termbuat sebagai https://clearledger50.example — redirect ke www.)
- JENIS SITUS: Company profile / AI agent platform untuk finance (SaaS)
- Tanggal observasi: 27 Nov 2026 (09:44–09:45 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: ClearLedger 50
- URL: https://clearledger50.example — termuat sebagai https://clearledger50.example (redirect ke www.)
- Judul tab homepage: "ClearLedger 50 | The AI Agent Platform for Finance"
- Bahasa: Inggris seluruhnya. Tidak ada pemilih bahasa.
- Jenis: company profile / SaaS — "The AI agent platform for finance".

## §2. PETA SITUS

- Banyak halaman.
- / (homepage) — termuat.
- /pricing — redirect ke https://clearledger50.example (halaman "Overview" / platform; H1 "The finance AI platform").
- /about — 404 (H1 "404", "Page Not Found", "Oops! The page you're looking for doesn't exist.").
- /blog — redirect ke https://clearledger50.example (halaman "ClearLedger 50 Insights", H1 "ClearLedger 50 Insights").
- /contact — 404 (identik dengan /about, satu 404 bersama).
- /careers — redirect EKSTERNAL ke https://clearledger50.example (halaman karier di Ashby, heading "Open Positions (7)").

## §3. DESAIN GLOBAL

- Latar: putih (#FFFFFF) untuk isi; hitam (#111111 perkiraan) untuk announcement bar, CTA, dan footer; biru muda (#EAF4FF perkiraan) untuk kartu dan aksen; ungu (#6C5CE7 perkiraan) untuk aksen CTA dan tombol.
- Teks: hitam / gelap di atas putih; putih di atas hitam.
- Font: sans-serif grotesque, berat regular–medium; H1 besar; heading section huruf kapital sebagian.
- Layout: konten tengah dengan padding sisi; kartu grid; footer dengan watermark teks raksasa.
- Radius sudut: kecil (8–12 px). Garis pemisah: tipis abu-abu.

## §4. HEADER / NAVIGASI

- Paling atas: announcement bar hitam "ClearLedger 50 Series A — read the announcement" — PINNED (tetap terlihat di atas saat scroll homepage dan subpage).
- Di bawahnya header: logo "ClearLedger 50" + "Solutions" / "Product" / "Company" + tombol "Book a Demo".
- Perilaku saat scroll: header gelap transparan di atas hero berubah menjadi putih teks hitam saat scroll ke bawah.
- TIDAK ADA dialog cookie. TIDAK ADA loader.
- Dropdown menu header TIDAK dibuka saat observasi — isi menu TIDAK terverifikasi.

## §5. HOMEPAGE — HERO

- Visual: judul + teks pengantar, tombol CTA, dan dashboard / mockup produk di bawah teks (tidak ada foto orang).
- H1 persis: "The AI agent platform for finance".
- Teks pengantar (diringkas): membantu tim finance "streamline operations, boost efficiency, and make smarter financial decisions".
- Teks lain: "Watch the video" dengan thumbnail dan durasi "[1:10]" — video TIDAK diputar saat observasi; isi, suara, dan durasi TIDAK terverifikasi. Replikasi memakai panel berlabel, bukan tag video.
- TIDAK ADA harga di hero maupun di halaman mana pun.

## §6. HOMEPAGE — URUTAN SECTION

1. Announcement bar + header (lihat §4).
2. Hero (lihat §5).
3. Logo strip — heading "WORKING WITH 100+ FINANCE DEPARTMENTS"; baris logo bergerak horizontal (marquee, kecepatan TIDAK terukur).
4. Platform / capability — kartu agen:
   - "The ClearLedger 50 Platform" — "Built for the office of the CFO", "ClearLedger 50 gives CFOs and their teams a new way to work — one that automates the manual and elevates the strategic."
   - "Agentic Workflows — Build AI workflows across your entire finance organization, from simple tasks to complex processes."
   - "Agents — Automate routine tasks with AI agents that work alongside your team."
   - "Document Intelligence — Understand and extract data from any document, no matter the format."
   - "Knowledge Graph — Ground every answer in your company's financial data."
   - "Integrations — Connect ClearLedger 50 to your existing systems — ERPs, CRMs, and more."
5. Statistik (lihat §7).
6. Testimoni (lihat §7).
7. Keamanan (lihat §7).
8. CTA — "Move finance forward — Automate the manual. Elevate the strategic." (Teks CTA diringkas dari page text.)
9. Footer (lihat §9).

## §7. HOMEPAGE — DETAIL SECTION

- Logo strip: heading "WORKING WITH 100+ FINANCE DEPARTMENTS". Baris logo bergerak horizontal (marquee, kecepatan TIDAK terukur). Nama-nama logo TIDAK terverifikasi per logo (tidak terbaca per logo di page text yang diamati).
- Statistik (ditulis APA ADANYA):
  - "50% Improved forecast accuracy"
  - "1 Week Saved on average per quarter"
  - "1,000+ AI agents built & deployed"
  - "$260M+ In measurable revenue and savings generated"
  - "86% Reduction in manual finance work"
  - "20+ Average hours saved per user, per month"
- Testimoni (4 orang, nama/peran dari page text):
  - "Jeff Johnson, VP of Finance at Vantage"
  - "Michael Cohen, CFO at Glean"
  - "Judy Lin, VP of Finance at Glean"
  - "John Smith, VP of Finance at ClearLedger 50" (nama dari page text; carousel TIDAK diklik — tidak terverifikasi berapa slide terlihat tanpa klik).
- Keamanan: "SOC 1 Type II", "SOC 2 Type II", "RBAC", "SSO & SAML", "Custom Built Evals", "Full Audit Trails".
- Harga: TIDAK ADA harga di mana pun. FAQ "How much does ClearLedger 50 cost?" TIDAK dibuka — jawabannya TIDAK dibangun. Satu-satunya angka uang adalah statistik "$260M+" dan angka customer stories di /insights ("$70K" dll.) — BUKAN harga.
- Footer: newsletter (kolom email + tombol) + X / LinkedIn, "© 2026 ClearLedger 50. All rights reserved.", watermark raksasa "ClearLedger 50" yang terpotong di bagian bawah.

## §8. SUBPAGE

### /pricing — redirect ke /overview

- URL: https://clearledger50.example redirect ke https://clearledger50.example Judul tab: "ClearLedger 50 | The AI Agent Platform for Finance". H1: "The finance AI platform".
- Isi kunci: kartu agen (sama seperti homepage §6 butir 4), FAQ — hanya jawaban "What is ClearLedger 50?" yang tampil di page text: "ClearLedger 50 is an AI agent platform for finance teams. It helps teams automate manual work, connect their systems, and make smarter decisions with AI agents that understand your company's financial data." Pertanyaan lain ("How much does ClearLedger 50 cost?", "What is an AI agent?", "How does ClearLedger 50 work?", "Is my data safe?", "How do I get started?") TIDAK dibuka — jawabannya TIDAK dibangun.
- Video thumbnail "Watch the video" TIDAK diputar — panel berlabel.
- Di build, /pricing dibangun sebagai overview.html (halaman redirect tujuan), dengan catatan redirect di sini dan di laporan beda.

### /about — 404

- URL: https://clearledger50.example TIDAK ADA redirect, alamat tetap https://clearledger50.example judul tab "404 - Not Found".
- H1: "404". Pesan: "Page Not Found" dan "Oops! The page you're looking for doesn't exist."
- Tombol "Go Home". TIDAK ADA header / footer di halaman 404 ini.
- Di build, halaman ini adalah 404.html.

### /blog — redirect ke /insights

- URL: https://clearledger50.example redirect ke https://clearledger50.example Judul tab: "ClearLedger 50 Insights | ClearLedger 50". H1: "ClearLedger 50 Insights".
- Artikel unggulan: "$12M Series A" dengan kategori "Annoucements" (ejaan di situs asli) — "ClearLedger 50 Raises $12M Series A to Build the AI Agent Platform for Finance".
- Artikel lain dan customer stories (kutipan angka pelanggan APA ADANYA):
  - "How ClearLedger 50 Helps Vantage Save $70K in Annual Costs" — "$70K" / "70,000".
  - "How ClearLedger 50 Helps Glean Save $100K in Annual Costs" — "$100K" / "100,000".
  - "How ClearLedger 50 Helps a Global Retailer Save $1M in Annual Costs" — "$1M" / "1,000,000".
  - "How ClearLedger 50 Helps a Global Consumer Brand Save $500K in Annual Costs" — "$500K" / "500,000".
  - Artikel lain: "The Future of Finance: AI Agents", "Why Finance Teams Need AI Agents", "The CFO's Guide to AI Agents".

### /contact — 404 (identik /about)

- URL: https://clearledger50.example TIDAK ADA redirect, alamat tetap https://clearledger50.example judul tab "404 - Not Found".
- IDENTIK dengan /about: H1 "404", "Page Not Found", "Oops! The page you're looking for doesn't exist.", tombol "Go Home", TANPA header / footer.
- Di build, /contact memakai 404.html yang sama (satu 404 bersama).

### /careers — redirect eksternal ke Ashby

- URL: https://clearledger50.example redirect EKSTERNAL ke https://clearledger50.example (halaman karier di Ashby, BUKAN domain clearledger50.example). Judul tab: "ClearLedger 50 Careers".
- TIDAK ADA H1 di struktur halaman. Heading: "Open Positions (7)".
- Lowongan (semua New York City, Full time, On-site):
  - "AI Deployment Strategist"
  - "Forward Deployed Engineer"
  - "Member of Technical Staff"
  - "Founding Account Executive"
  - "Growth Lead"
  - "GTM Engineer"
  - "Create your own role"
- Footer Ashby: "Powered by Ashby".
- Di build, halaman ini dibangun sebagai careers.html berlabel dengan anotasi redirect eksternal (lihat §12 dan laporan beda).

## §9. FOOTER

- Footer hitam: newsletter (kolom email + tombol), tautan X / LinkedIn, "© 2026 ClearLedger 50. All rights reserved.", dan watermark raksasa "ClearLedger 50" yang terpotong di bagian bawah.
- TIDAK ADA alamat email, nomor telepon, atau alamat pos di footer homepage. TIDAK ADA alamat kantor yang tampil di halaman mana pun yang diamati.

## §10. KOMPONEN & INTERAKSI

- Announcement bar: PINNED, tetap di atas saat scroll.
- Header: gelap transparan → putih teks hitam saat scroll.
- Logo strip: marquee horizontal, kecepatan TIDAK terukur.
- Testimonial carousel: TIDAK diklik.
- FAQ / accordion: hanya "What is ClearLedger 50?" yang terbuka.
- Video thumbnail "Watch the video": TIDAK diputar — panel berlabel.
- Form newsletter footer: TIDAK diisi / dikirim.
- Loader: TIDAK ADA. Dialog cookie: TIDAK ADA.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Logo strip "WORKING WITH 100+ FINANCE DEPARTMENTS" (marquee) | Otomatis | Baris logo bergerak horizontal di bawah hero, kecepatan TIDAK terukur; tidak diklik; nama logo TIDAK terverifikasi per logo | logo-marquee 40s linear infinite (animate-logo-marquee, CSS) | Terverifikasi |
| 2 | Announcement bar hitam "ClearLedger 50 Series A" PINNED | Scroll | Bar hitam tetap terlihat di atas saat scroll homepage dan subpage; header utama berubah dari gelap transparan menjadi putih teks hitam saat scroll | transition-colors 300ms ease-out (announcement link, HTML) | Terverifikasi |
| 3 | Header gelap transparan → putih teks hitam saat scroll | Scroll | Header gelap transparan di atas hero berubah menjadi putih teks hitam saat scroll ke bawah | nav transition-colors 200ms ease-out (HTML) | Terverifikasi |
| 4 | Tombol hero "Watch the video" (thumbnail video) | Klik | Teks "Watch the video" dengan thumbnail dan durasi "[1:10]" ada di page text; video TIDAK diputar — isi, suara, dan durasi TIDAK terverifikasi | 0 <video> di HTML mentah homepage (video hanya di /overview, bukan homepage) | BELUM terverifikasi |
| 5 | Testimonial carousel (4 orang) | Klik | Nama dan peran keempat orang terlihat di page text; carousel TIDAK diklik — tidak terverifikasi berapa slide terlihat tanpa klik | Tidak ditiming | BELUM terverifikasi |
| 6 | FAQ / accordion (hanya "What is ClearLedger 50?" terbuka) | Klik | Hanya jawaban "What is ClearLedger 50?" yang tampil; "How much does ClearLedger 50 cost?" dan jawaban lain TIDAK dibuka | accordion-down/up .2s ease-out (CSS) | BELUM terverifikasi |
| 7 | Navigasi / dropdown header (Product / Solutions / Company) | Klik | Menu header ada di page text; dropdown TIDAK dibuka — isi menu TIDAK terverifikasi | nav transition-colors 200ms ease-out; animasi buka/tutup dropdown TIDAK ada di CSS | BELUM terverifikasi |
| 8 | Form newsletter footer | Isi | Kolom email dan tombol di footer terlihat; TIDAK ADA yang diisi / dikirim, hasil submit TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Loader / splash screen | Load | Tidak ada loader atau pesan "loading" yang terlihat di load pertama maupun reload homepage dan kelima path | Tidak ada | TIDAK ada |
| 10 | Dialog cookie / banner persetujuan | Load | Tidak ada dialog cookie, banner, atau teks cookie di halaman mana pun | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §11. ALUR

- Homepage: tombol "Book a Demo" — TIDAK diklik. "Watch the video" — TIDAK diputar.
- /overview: FAQ — hanya "What is ClearLedger 50?" yang terbuka.
- Footer: newsletter — TIDAK diisi / dikirim.
- TIDAK ADA sign-in atau transaksi.

## §12. YANG BELUM PASTI

- Harga apa pun (termasuk jawaban FAQ "How much does ClearLedger 50 cost?") — TIDAK terverifikasi.
- Nama-nama logo di strip "WORKING WITH 100+ FINANCE DEPARTMENTS" — TIDAK terverifikasi per logo.
- Isi video hero / "Watch the video" — TIDAK diputar.
- Isi dropdown menu header (Product / Solutions / Company) — TIDAK dibuka.
- /careers adalah redirect EKSTERNAL ke Ashby (clearledger50.example) — halaman careers yang dibangun di sini adalah representasi berlabel, bukan halaman domain clearledger50.example.
- Tampilan mobile / tablet TIDAK terverifikasi.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearledger50.example — dicek terminal 27 Nov 2026, homepage 200.613 byte, CSS 1 file, total 59.063 karakter (Next.js d9549b08db6f6415.css).
- Font: Zalando Sans (zalando-sans-latin.woff2) + seasonMix (font-seasonmix, dipakai H1); mono ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas.
- Warna token: --background 0 0% 100% (putih), --foreground 222.2 84% 4.9% (hampir hitam); section gelap --background 222.2 84% 4.9%.
- Prompt box / elemen utama: H1 font-seasonmix text-[44px] HP / md:text-[72px] desktop, leading 0.96; container width min(1200px, calc(100vw - 48px)); header fixed, nav `transition-colors duration-200 ease-out`, announcement bar `transition-colors duration-300 ease-out`.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Logo marquee | 40s | linear infinite | logo-marquee, CSS |
  | FAQ accordion buka/tutup | .2s | ease-out | accordion-down/up, CSS |
  | Fade-up | .18s | ease-out | fade-up, CSS |
  | Header/nav ganti warna saat scroll | 200ms | ease-out | transition-colors duration-200, HTML |
  | Announcement bar | 300ms | ease-out | transition-colors duration-300, HTML |
  | Pulse | 2s | cubic-bezier(.4,0,.6,1) infinite | CSS |
  | Duration classes | 150/200/300/500/700ms | — | CSS |
  | Easing tersering | — | cubic-bezier(.4,0,.2,1) 8×, ease-out 5× | CSS |
- Layout & mobile: breakpoint min-width 640/768/1024/1400px; H1 44px HP / 72px desktop; radius tersering .25rem; font-size tersering 48px, 16px.
- Yang BELUM TERAMATI: durasi auto-advance carousel testimoni (JS); durasi buka/tutup dropdown header (tidak ada animasi di CSS — hanya transition-colors 200ms); 0 `<video>` di HTML mentah homepage (video hanya di /overview, bukan homepage).
