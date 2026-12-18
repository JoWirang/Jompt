Bangun ulang website BeaconStack One (beaconstackone.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — BeaconStack One

- URL: https://beaconstackone.example (termuat sebagai https://beaconstackone.example)
- Jenis situs: Company profile / landing page SaaS B2B — electronics supply chain infrastructure
- Tanggal observasi: 27 Nov 2026 (08:04–08:07 +03 / 05:04–05:07 UTC), viewport desktop 1919×998; homepage discroll penuh lalu direload sekali; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: BeaconStack One
- URL: https://beaconstackone.example — termuat sebagai https://beaconstackone.example
- Jenis situs: Company profile / landing page SaaS B2B — "Electronics Supply Chain Infrastructure"
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (08:04–08:07 +03 / 05:04–05:07 UTC), viewport desktop 1919×998

## §2. PETA SITUS

| Halaman | URL diminta | URL akhir | Status observasi |
|---|---|---|---|
| Homepage | / | https://beaconstackone.example | Termuat |
| Pricing | /pricing | https://beaconstackone.example | REDIRECT ke /products — TIDAK ADA pricing.html |
| About | /about | https://beaconstackone.example | REDIRECT ke /solutions — TIDAK ADA about.html |
| Blog | /blog | https://beaconstackone.example | REDIRECT ke /resources — TIDAK ADA blog.html |
| Contact | /contact | https://beaconstackone.example | REDIRECT ke anchor homepage + dialog "Get Started" terbuka otomatis — TIDAK ADA halaman kontak mandiri |
| Careers | /careers | https://beaconstackone.example | REDIRECT KE LUAR DOMAIN (BeaconStack One) — BUKAN halaman BeaconStack One; TIDAK ADA careers.html |

- TIDAK ADA satu pun dari kelima path yang 404.
- /careers adalah halaman BeaconStack One (jobs board eksternal), bukan halaman BeaconStack One — replika TIDAK membangun careers.html; dicatat di sini dan di laporan beda.

## §3. DESAIN GLOBAL

- Latar putih; teks hitam; aksen biru terang (panel footer "Our Solutions", bidang awal load) dan hijau terang (tombol "Get Started").
- Header: pill hitam (logo) + pill navigasi tengah + tombol pill hijau terang.
- Tipografi sans-serif; H1 besar; label kecil mono untuk eyebrow.
- Banner cookie putih di bawah viewport di semua halaman.
- TIDAK ADA teks "Loading…" yang terlihat.

## §4. HEADER / NAVIGASI

- Kiri atas pill hitam dengan logo gaya asterisk BeaconStack One dan "BeaconStack One". Pill navigasi tengah: "Products", "Solutions", "Platform", "Resources", "Login". Kanan atas tombol pill hijau terang: "Get Started". Tautan "Skip to content" ada di konten halaman.
- Header tetap terlihat di atas screenshot setelah scroll beberapa layar di homepage dan di /products, /solutions dan /resources, jadi tampak sticky/fixed; dinilai dari screenshot saja, bukan dari kode, dan TIDAK ADA CSS yang diperiksa.

## §5. LOADER / KEADAAN AWAL

- TIDAK ADA teks "Loading…" yang terlihat. DOM setiap halaman BeaconStack One berisi elemen berlabel "Page processing progress" (progressbar).
- Di load pertama homepage, empat screenshot pertama adalah bidang biru terang solid tanpa teks, logo, atau gambar yang terlihat, meski teks halaman sudah ada di konten halaman. Setelah scroll, konten normal muncul di screenshot. Di tab /contact, latar hero adalah foto gudang dengan overlay gelap. Dari screenshot diam TIDAK bisa diverifikasi apakah bidang biru awal itu loader, animasi hero, atau delay render, dan TIDAK ditiming.

## §6. HOMEPAGE — URUTAN SECTION

1. Hero. 2. Trusted-by (logo). 3. Procure-to-ship (tiga kartu). 4. Perbandingan fitur ("80% faster"). 5. Results (empat slide). 6. Case studies (tiga). 7. Closing trust. 8. Footer (Discover / Social / Our Solutions / Get Started with Us + tautan legal + copyright).

### Hero
- H1 "From BOM to Build." H2 "Electronics Supply Chain Infrastructure." Baris berputar terlihat sebagai "Get to the Good Parts" (juga terlihat di panel footer, lihat di bawah). Subheadline: "Built for manufacturers that can't risk component shortages, compliance gaps, or production delays." Tombol: "Start Free". Baris pendukung: "AI-powered component intelligence, procurement execution, and ITAR-registered warehousing and kitting." (Kata terakhir terpotong sebagai "kittin" di satu tampilan konten halaman; kata lengkap "kitting" diberikan di tampilan teks.)

### Trusted-by
- H2 "Trusted by leaders to deliver their most mission-critical hardware on time, every time." Nama logo, masing-masing terdaftar dua kali di konten halaman: Snap Inc, Amazon Robotics, NEROS, Standard Bots, Advanced Assembly, Rainmaker, AIGEN, AnySignal, AdvancedPCB, Farcast, Nautilus Defense, Stoke, Reliable Robotics. TIDAK ADA gerakan baris logo ini yang terverifikasi dari screenshot diam.

### Procure-to-ship
- H2 "BeaconStack One handles procure-to-ship with full transparency so your team can keep building." Tiga kartu, masing-masing dengan tautan "Learn More":
  1. "Electronics Procurement and Purchasing" — "One cart. Every supplier. Done in minutes."
  2. "Compliance and Traceability" — "Supplier and inventory data built for critical industries."
  3. "Warehousing and Kitting" — "Industry's fastest component kitting with warehousing and real-time stock visibility".
- Di bawah kartu: "Fewer procurement tasks" dan "More than 40% time savings", dengan tombol "Previous feature" dan "Next feature" (TIDAK diklik).

### Perbandingan fitur
- Perbandingan terlihat di screenshot: "80% faster (2 days)" melawan "Traditional procurement cycle (14 days)".

### Results
- H2 "Results that keep engineering moving and growth on track." Tautan: "Book a Demo". Empat slide hasil, dengan tombol slide "Navigate to slide 0" sampai "Navigate to slide 3" (TIDAK diklik):
  1. "More than 40% time savings in procurement tasks" — "Reclaim your team's bandwidth from admin grunt work. Redeploy that time to actually solving problems instead of shuffling paperwork."
  2. "80% Faster BOM Procurement" — "Cut your procurement timeline from months to days. When your competition is still waiting on quotes, you're already building."
  3. "10x scale without new procurement hires" — "Grow your output without growing your headcount. Handle 10x the volume with the team you have—because automation scales, people don't."
  4. "85% Reduction in Production Delays" — "Eliminate the line stoppages that kill schedules and evaporate margins. When components show up on time, every time, production runs like it's supposed to."

### Case studies
- Heading "How Companies Improve Operations with BeaconStack One".
  1. "01 — Stoke — How Stoke Space Streamlined Logistics with BeaconStack One" — "SOLUTIONS: Electronics Procurement and Purchasing; Warehousing and Kitting" — "Discover how Stoke Space supported its rapid production cycles with BeaconStack One's unified logistics platform." Tautan: "Learn More".
  2. "02 — Neros — How Neros Technologies Scaled their Hardware Operations by 10X" — "SOLUTIONS: Electronics Procurement and Purchasing; Compliance and Traceability; Warehousing and Kitting" — "Discover how Neros accelerated their time to market with BeaconStack One's logistics platform and expert customer support." Tautan: "Learn More".
  3. "03 — Salient — How Salient Motion Reduced their Production Cycles to 3 Weeks with BeaconStack One" — "SOLUTIONS: Compliance and Traceability; Warehousing and Kitting" — "Discover how Salient Motion used BeaconStack One to streamline component procurement and bolster productivity." Tautan: "Learn More".

### Closing trust
- H2 "The world's most innovative hardware teams trust BeaconStack One to keep building without delays." Tombol/tautan: "Book Demo".

### Footer (berurutan)
- "Discover BeaconStack One" — Home, Products, Solutions, Compliance & Traceability, Platform, Product Tours, Resources, Product Comparisons, Knowledge Base, Release Notes, Careers, FAQs, Login.
- "Social" — LinkedIn, Youtube, Podcast, Newsletter.
- "Our Solutions" — Electronics Procurement and Purchasing, Compliance and Traceability, Warehousing and Kitting, dengan tombol "Show solution: Electronics Procurement and Purchasing", "Show solution: Compliance and Traceability", "Show solution: Warehousing and Kitting" (TIDAK diklik) dan baris "One cart. Every supplier. Done in minutes."
- "Get Started with Us" — H2 "Let's solve your supply chain challenges together." Tombol/tautan: "Get Started".
- Tautan legal: Terms of Use, Privacy Policy, Bug Bounty, Customer Agreement, Supplier Terms. Baris copyright: "© 2026 All rights reserved. BeaconStack One". TIDAK ADA alamat email, nomor telepon, atau alamat pos yang terlihat di footer mana pun.
- Animasi yang benar-benar teramati: panel "Our Solutions" di footer berubah otomatis tanpa klik. Panel biru terang di kanan menampilkan, di screenshot berurutan: "Get to the Good Parts.", "Keep lines running.", "De-risk schedules.", "Reclaim engineering time." dan "Materials arrive on time."; item yang di-highlight di daftar solusi kiri dan dot progres juga berubah. Durasi TIDAK diukur atau ditebak.
- Reload: homepage direload sekali. Termuat lagi dengan judul, header, konten, dan banner cookie yang sama; browser mengembalikan posisi scroll ke area footer, bukan ke atas, dan header kembali terlihat di atas screenshot.

## §7. BANNER COOKIE — ADA DI HOMEPAGE DAN /products, /solutions, /resources, /#contact

- Banner putih di bawah viewport di setiap halaman BeaconStack One yang diamati, dengan ikon cookie. TIDAK diklik, ditutup, atau dijawab.
- Heading: "Your data. Your decision."
- Teks isi persis: "We and third parties use cookies, pixels, and similar technologies to collect personal identifiers (e.g., IP addresses, device IDs) and network activity information (including clicks and screen recordings). These technologies enable site functionality, fraud prevention, analytics, personalization, and targeted advertising. Some of this activity may constitute a "sale" or "share" under U.S. state privacy laws. To opt out, click "Decline." Your opt-out applies across devices we can associate with you; otherwise, opt out separately on each device and browser."
- Baris kedua: "For retention periods and more information, see our" diikuti tautan "Privacy Policy ↗".
- Kontrol terlihat: "Manage Cookies", "Decline", "Allow All", dan kontrol "Dismiss Banner" (×). TIDAK ADA pilihan yang dibuat, jadi banner tetap terlihat sepanjang observasi dan menutupi strip bawah footer di screenshot, termasuk sebagian tautan legal dan baris copyright.

## §8. SUBPAGE

### /pricing → /products — TERMUAT (redirect)
- Diminta https://beaconstackone.example URL akhir https://beaconstackone.example judul browser "Products | BeaconStack One". TIDAK ADA 404. H1: "Choose a Plan that Fits Your Build Cadence". Subheadline: "Start with pay-as-you-go pricing—no contracts, no upfront costs. Scale up with procurement automation and fulfillment as your needs grow." Di bawah heading ada foto tangan bekerja dengan komponen/alat kecil di meja (tang, gunting, scanner Zebra terlihat). Tiga blok bernomor:
  1. "01 — BeaconStack One PAY AS YOU GO — An Extension of Your Procurement Team" — "Free to start with the BeaconStack One platform. Pay only for the parts you buy and the services you use." "WHAT'S INCLUDED:" akses platform BeaconStack One dengan pengguna tanpa batas; Multi-supplier quoting and sourcing; akses ke jaringan supplier BeaconStack One yang sudah divetting; visibilitas inventaris real-time di seluruh supply chain; manajemen dan pelacakan purchase order; integrasi dasar (impor/ekspor CSV); riset part dan dukungan teknis; eksekusi procurement standar (7.5% service fee on managed orders). "WHO IS THIS FOR:" "Growing hardware teams that need procurement execution without upfront costs or long-term commitment". Tombol: "Get Started".
  2. "02 — BeaconStack One ENTERPRISE — Procurement that Scales with Your Production" — "Built for high-velocity manufacturing operations." "EVERYTHING IN GROWTH, PLUS:" diskon harga berbasis volume; onboarding dan manajemen supplier white-glove; procurement specialist khusus untuk akun; integrasi ERP/PLM kustom (SAP, Oracle, Arena, dll.); program strategic sourcing dan cost-down; analitik dan pelaporan supply chain lanjutan; akses prioritas ke komponen yang dialokasikan dan sulit ditemukan; alur approval dan kontrol spending kustom; jaminan SLA untuk turnaround quote dan fulfilment order; quarterly business review dan perencanaan optimasi. "WHO IS THIS FOR:" "Established manufacturers with complex BOMs, high part volumes, or specific compliance and integration requirements." Tombol: "Get Started". Catatan: heading berbunyi "EVERYTHING IN GROWTH, PLUS:" meski TIDAK ADA plan di halaman ini yang berlabel "Growth" — itulah yang ditampilkan halaman.
  3. "03 — ELECTRONICS INVENTORY MANAGEMENT — Managed Services for Your Stockroom" — "We handle the logistics so you can focus on building." "MANAGED SERVICES INCLUDE:" gudang ITAR-registered yang aman dengan kepatuhan SOC 2 dan dokumentasi audit lengkap; manajemen inventaris fisik di gudang yang dioperasikan BeaconStack One; mitigasi risiko pemalsuan dan autentikasi part; penyimpanan MSD (Moisture Sensitive Device) dan suhu terkontrol; layanan kitting dan sub-assembly; pengiriman just-in-time ke lini produksi; optimasi dan peramalan inventaris; pelacakan lot dan traceability untuk compliance; pemantauan keusangan dan rekomendasi substitusi proaktif. "Perfect for: Companies that want to eliminate warehousing costs, reduce carrying costs, and free up capital tied up in inventory." Tombol: "Get Started".
- Lalu gambar berlabel "Product dashboards", lalu section FAQ: H1 "Frequently Asked Questions", H3 "Here are some of the most frequently asked questions on BeaconStack One", dengan "If you have any further questions, please contact us." dan 13 pertanyaan collapsed (TIDAK diklik, jawaban TIDAK terlihat): "What does BeaconStack One do?", "Who is BeaconStack One built for?", "Does BeaconStack One physically handle parts?", "How do I get started?", "Will BeaconStack One scale with my company?", "I'm already a BeaconStack One customer and need more help. Where should I go?", "Can I use BeaconStack One for non-electronic parts?", "What types of customers use BeaconStack One?", "Can BeaconStack One help me find parts that are in stock?", "How much does BeaconStack One cost?", "Is BeaconStack One ITAR compliant?", "How is BeaconStack One different from an ERP?", "What tools does BeaconStack One integrate with?". Harga: TIDAK ADA harga $, harga bulanan, atau jumlah dolar lain yang ditampilkan di halaman ini; satu-satunya angka seperti harga adalah "7.5% service fee on managed orders". Footer dan banner cookie yang sama seperti homepage, dengan heading penutup "The world's most innovative hardware teams trust BeaconStack One to keep building without delays." dan "Book Demo" sebelum footer.

### /about → /solutions — TERMUAT (redirect; TIDAK ADA halaman /about)
- Diminta https://beaconstackone.example URL akhir https://beaconstackone.example judul browser "BeaconStack One Solutions | BeaconStack One". TIDAK ADA 404, dan TIDAK ADA heading "About" yang terlihat. Eyebrow/pill: "Parts show up." H1: "Get Parts on Time with Less Chaos". Tombol: "Talk to a Specialist". Lalu heading trusted-by dan logo yang sama seperti homepage. Jump link: "Jump To Electronics Procurement and Purchasing", "Jump To Compliance and Traceability", "Jump To Warehousing and Kitting". Tiga section bernomor:
  1. "Electronics Procurement and Purchasing" — "One cart. Every supplier. Done in minutes." — "Deploy a full procurement operation without building one from scratch. We handle supplier management, compliance vetting, and logistics chaos—you get components when and where you need them. No overhead, no drama." Bullet: One cart, one PO across all your component suppliers; Built-in approvals—no more Slack chasing; Every quote, invoice, and receipt auto-captured for audits; Best price + fastest ship time across 1,000+ suppliers; Expand your supplier bench without the vetting headache. Tautan: "Learn More".
  2. "Compliance and Traceability" — "Supplier and inventory data built for critical industries." — "Audit-proof documentation isn't a nice-to-have when you're building in regulated industries. Every s…" (terpotong di tampilan konten halaman; akhir lengkap TIDAK terverifikasi). Bullet: Export compliance built in: COO, HTS, and ECCN auto-tracked; Real-time supplier pricing, stock levels, and reliability scores; SOC 2, ITAR-registered, GovCloud-ready—defense and aerospace approved; Complete audit trail from order to delivery with related certificates and documents; ESD-safe storage with climate controls for component integrity. Tautan: "Learn More".
  3. "Warehousing and Kitting" — "Industry's fastest component kitting with warehousing and real-time stock visibility" — "Warehoused inventory that's ready to move when production calls for it. No scavenger hunts, no "let…" (terpotong di tampilan konten halaman; akhir lengkap TIDAK terverifikasi). Bullet: High-mix kitting for for all scales of builds, prototype through production; BOM to kit in one click with full digital tracking; Live inventory dashboard—see your stock in real-time, anytime; State-of-the-art security + ESD-safe, climate-controlled warehouse storage; Professional receiving with MSL management, anti-counterfeit inspection, and compliance checks; Full chain of custody from supplier to your production line; 1-day kitting available from bi-coastal warehouse locations. Tautan: "Learn More".
- Screenshot dashboard produk (order "BOM_V1.0", status Requested / Approved / Credit Review / In Progress / Shipped / Received, "Managed by BeaconStack One", opsi Shipping "Store at BeaconStack One" dan "Kit & Ship") muncul di bawah hero di screenshot berikutnya; di screenshot pertama area itu gelap/kosong. Durasi atau jenis animasi TIDAK terverifikasi. Footer, banner cookie, dan heading trust penutup sama seperti homepage.

### /blog → /resources — TERMUAT (redirect)
- Diminta https://beaconstackone.example URL akhir https://beaconstackone.example judul browser "BeaconStack One Resources | BeaconStack One". TIDAK ADA 404. H1: "Case Studies & Articles". Subheadline: "See how teams hit build dates and get the playbooks to do it." Case study featured: "Stoke — How Stoke Space Streamlined Logistics with BeaconStack One" dengan foto besar seseorang di dalam struktur mirip mesin roket logam besar, dan tautan "Learn more". Filter terlihat (TIDAK diklik): "Filter by All", "Filter by Case Studies", "Filter by Articles". Artikel terdaftar di halaman 1 (12 item), masing-masing dengan kutipan pendek (kutipan terpotong di konten halaman; akhir kutipan lengkap TIDAK terverifikasi): "From Our Engineers: BeaconStack One Release Notes" — "Every update to BeaconStack One, straight from the team that built it."; "Best Supplyframe Alternatives for Electronic Component Sourcing and Procurement"; "DDTC Registration Explained"; "Beyond Octopart: Why Part Search Isn't Enough Once You're Buying at Production Volume"; "Counterfeit Component Detection - Methods That Actually Work"; "When 10 Days Turns Into 2.5 Months: What Actually Happens When a Critical Part Runs Short"; "SiliconExpert Alternatives: Why Electronics Manufacturers are Adding Procurement Execution to Component Data"; "Certificate of Compliance (CoC) vs. Certificate of Conformance in Electronics Manufacturing"; "BeaconStack One vs. Supplyframe: What Changed for Electronics Buyers After the Siemens Acquisition"; "Understanding J-STD-020"; "FAR Flow-Down Clauses: How to Determine What Applies to Your Suppliers"; "What ANSI/ESD S20.20 Actually Requires". Pagination: "Page 1 of 15" dengan tautan "Go to previous page" dan "Go to next page" (TIDAK diklik). Footer, banner cookie, dan heading trust penutup sama seperti homepage.

### /contact → /#contact — TERMUAT (redirect ke anchor homepage, dialog kontak terbuka otomatis)
- Diminta https://beaconstackone.example URL akhir https://beaconstackone.example judul browser "Electronics Supply Chain Infrastructure | BeaconStack One". TIDAK ADA 404 dan TIDAK ADA halaman kontak mandiri yang terlihat. Homepage termuat di balik overlay yang diredupkan dengan dialog "Get Started". Heading dialog: "Get Started". Teks dialog: "If costly procurement cycles, manual administrative drag, or missed production deadlines are bleeding your team—let's fix it. We've solved this before." Lalu: "Cost? Pay-as-you-go means you're only spending when we're actually delivering value. No upfront SaaS commitments, no locked-in contracts—just scale up as your needs grow." Catatan: "* These fields are required to submit the form." Field (semua kosong, TIDAK diisi): FIRST NAME* (placeholder "Enter your first name"), LAST NAME* ("Enter your last name"), EMAIL* ("hello@beaconstackone.example"), COMPANY* ("Enter your company name"), TITLE* ("Enter your job title"), PHONE ("Enter your phone number"), COMMENTS ("Enter your comments here"), HOW DID YOU HEAR ABOUT US?* (dropdown "Select one"; opsi terdaftar di konten halaman: Linkedin, Google Search, Reddit, Industry Event, Referred by a Friend). Teks persetujuan: "By clicking the submit button, I consent to receiving communications from BeaconStack One. We'll use your information to respond to your inquiry. By providing a telephone number and submitting this form you are consenting to be contacted by SMS text message. Message & data rates may apply. Message frequency may vary. Reply Help for more information. You can reply STOP to opt-out of further messaging. See our Privacy Policy for details on how we protect your data." Tombol: "Send message". Kontrol: "Close contact dialog". Banner cookie juga terlihat di bawah dialog ini. TIDAK ADA alamat email, nomor telepon, atau alamat pos yang terlihat di halaman ini.

### /careers → BeaconStack One — TERMUAT (redirect ke jobs board eksternal)
- Diminta https://beaconstackone.example URL akhir https://beaconstackone.example judul browser "BeaconStack One". TIDAK ADA 404. Ini halaman BeaconStack One, BUKAN halaman BeaconStack One: logo BeaconStack One hijau di atas, dropdown filter "LOCATION TYPE", "LOCATION", "TEAM", "WORK TYPE" (TIDAK diklik). Dua lowongan terdaftar, masing-masing dengan tombol "APPLY" (TIDAK diklik):
  1. LOGISTICS — "Electronic Component Buyers" — "REMOTE — FULL-TIME UNITED STATES".
  2. SALES — "Senior Account Executive" — "REMOTE — FULL-TIME UNITED STATES".
- Footer: tautan "BeaconStack One Home Page", lalu: "We may use artificial intelligence (AI) tools to support parts of the hiring process, such as reviewing applications, analyzing resumes, or assessing responses and identifying potential inconsistencies or verification signals in application materials based on available information. These tools assist our recruitment team but do not replace human judgment. Final hiring decisions are ultimately made by humans. If you would like more information about how your data is processed, please contact us." Lalu "Jobs powered by" (nama provider terpotong di tampilan; TIDAK terverifikasi). TIDAK ADA footer BeaconStack One, banner cookie, atau angka gaji yang terlihat di halaman ini, dan TIDAK ADA jumlah $ yang ditampilkan.

## §9. KOMPONEN & INTERAKSI

- Header sticky/fixed (dinilai dari screenshot).
- Panel footer "Our Solutions" berubah otomatis (5 baris bergilir).
- Baris berputar hero ("Get to the Good Parts" dkk.) — baris yang sama dengan panel footer.
- Slide Results: tombol "Navigate to slide 0"–"3" TIDAK diklik.
- Tombol "Previous feature" / "Next feature" di procure-to-ship TIDAK diklik.
- FAQ /products: 13 pertanyaan collapsed — jawaban TIDAK terlihat.
- Filter /resources: TIDAK diklik. Pagination "Page 1 of 15": TIDAK diklik.
- Dialog "Get Started" (/contact): terbuka otomatis saat URL #contact; field TIDAK diisi.
- Banner cookie: TIDAK diklik/ditutup.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Panel footer "Our Solutions" berubah otomatis | Otomatis | Panel biru kanan berganti tanpa klik: "Get to the Good Parts.", "Keep lines running.", "De-risk schedules.", "Reclaim engineering time.", "Materials arrive on time."; item highlight dan dot progres ikut berubah | Tidak ditiming | Terverifikasi |
| 2 | Header sticky / fixed | Scroll | Header tetap terlihat di atas screenshot setelah scroll beberapa layar di homepage dan di /products, /solutions, /resources | Tidak ditiming | Terverifikasi |
| 3 | Banner cookie tetap di bawah viewport | Scroll | Banner putih tetap di bawah viewport di setiap halaman BeaconStack One yang diamati dan menutupi strip bawah footer | Tidak ditiming | Terverifikasi |
| 4 | Progressbar "Page processing progress" di DOM | Load | Elemen berlabel "Page processing progress" (progressbar) ada di DOM setiap halaman BeaconStack One | indikator 400ms cubic-bezier(.85,0,.15,1) (duration-400, ease-circ-in-out) | Terverifikasi |
| 5 | Bidang biru solid di awal load homepage | Load | Empat screenshot pertama adalah bidang biru terang solid tanpa teks/logo/gambar, meski teks halaman sudah ada di konten — apakah ini loader, animasi hero, atau delay render TIDAK bisa diverifikasi | video hero data-can-autoplay="false" (tidak autoplay default); <main> mulai opacity:0; hero scale(1.1) | BELUM terverifikasi |
| 6 | Baris logo trusted-by bergerak | Otomatis | Nama logo terduplikasi di konten halaman (menandakan strip scroll), tapi TIDAK ADA gerakan yang terverifikasi di screenshot diam | marquee speed 50 (react-fast-marquee, payload RSC); durasi satu putaran tergantung lebar strip | BELUM terverifikasi |
| 7 | Slide hasil (Results) berganti | Klik / otomatis | Tombol "Navigate to slide 0"–"Navigate to slide 3" TIDAK diklik; pergantian slide TIDAK teramati | Tidak ditiming | BELUM terverifikasi |
| 8 | Teks loader "Loading…" | Load | Tidak ada teks "Loading…" yang terlihat | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 3 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconstackone.example — dicek terminal 27 Nov 2026, homepage 247.408 byte, CSS 2 file, total 138.241 karakter (chunk-aacf.css 137.047 + chunk-e540.css 1.200).
- Font: Antique Legacy (display serif, --font-antique-legacy) + Inter (--font-inter). File woff2: antique_legacy_light/thin, inter_latin_wght_normal.
- Warna token: #183028 (11x, hijau gelap), #e8e8e8, #38d059 (hijau terang), #d6f1db, #59a986, #11231d, #fe4b25 (oranye-merah).
- Prompt box / elemen utama: tidak ada form prompt. H1 .t-h-1 48px/1.1 desktop, 32px <768px, 24px <640px, inline style awal opacity:0 + translateY(100%) (masuk via JS); header sticky top-0, inline style awal translateY(-100%).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  | Progressbar "Page processing progress" | 400ms | cubic-bezier(.85,0,.15,1) (ease-circ-in-out) | duration-400, chunk-aacf.css |
  | Marquee logo trusted-by | speed 50 (react-fast-marquee) | — | payload RSC (speed:50); durasi satu putaran tergantung lebar strip |
  | Accordion (FAQ /products) | 0.2 detik | ease-out | accordion-down/up, chunk-aacf.css |
  | Enter / exit (Radix) | 0.15 detik | ease | enter/exit, chunk-aacf.css |
  | Noise | 3 detik | steps(5,end) infinite | noise, chunk-aacf.css |
  | Transisi default situs | 150ms | (default) | --default-transition-duration:.15s, chunk-aacf.css |
  | Duration classes | 100/150/200/300/400/500/800ms | — | chunk-aacf.css |
  | Video hero | loop + playsInline + preload auto + muted, data-can-autoplay="false" (tidak autoplay default) | — | 1 <video> (Sanity CDN mp4), homepage.html |
- Layout & mobile: container lebar penuh (w-[calc(100%-var(--s-contain)*2)]); H1 48px desktop / 32px <768px / 24px <640px; breakpoint min-width 640/768/1024/1280/1536px (40/48/64/80/96rem); prefers-reduced-motion ada (1 aturan reduce).
- Yang BELUM TERAMATI: interval auto-change panel footer "Our Solutions" (JS-driven, tidak ada di HTML/CSS); durasi slide-down header (inline translateY(-100%), tanpa durasi di CSS); durasi fade-in <main> (mulai opacity:0, tanpa transisi di CSS); durasi ganti slide Results (tidak ada di CSS); durasi banner cookie Enzuzo (skrip eksternal, bukan CSS situs); durasi loader (tidak ada teks "Loading…" — progressbar 400ms di atas adalah indikator progres halaman, bukan loader layar).

## §10. ALUR

- Dialog "Get Started": FIRST NAME* → LAST NAME* → EMAIL* → COMPANY* → TITLE* → PHONE → COMMENTS → HOW DID YOU HEAR ABOUT US?* → "Send message". TIDAK diuji sampai submit.

## §11. RESPONSIF

- Hanya viewport desktop 1919×998 yang diamati. Perilaku tablet/mobile BELUM terverifikasi.

## §12. YANG TIDAK ADA

- TIDAK ADA halaman pricing/about/blog/contact/careers mandiri (semuanya redirect).
- TIDAK ADA halaman careers BeaconStack One (/careers adalah BeaconStack One eksternal).
- TIDAK ADA harga $ di halaman mana pun; satu-satunya angka seperti harga adalah "7.5% service fee on managed orders".
- TIDAK ADA alamat email, telepon, atau pos di header, footer, atau dialog kontak.
- TIDAK ADA teks "Loading…".

## §13. YANG BELUM PASTI

- Sebab dan sifat pasti screenshot biru solid pertama di homepage, dan apakah ada animasi loader atau transisi berwaktu; TIDAK ADA durasi yang diamati atau ditebak untuk animasi apa pun.
- Apakah baris logo trusted-by bergerak (terduplikasi di konten halaman, menandakan strip scroll, tapi TIDAK ADA gerakan yang terverifikasi di screenshot diam).
- Teks lengkap beberapa paragraf yang terpotong di tampilan konten halaman: akhir baris pendukung hero, intro /solutions untuk Compliance and Traceability dan Warehousing and Kitting, dan kutipan artikel di /resources. Di mana akhir terpotong terlihat, ditandai sebagai terpotong di atas.
- Jawaban 13 pertanyaan FAQ collapsed di /products, isi menu, accordion, slide carousel, filter, halaman pagination, panel preferensi cookie, atau opsi form kontak apa pun di luar yang terdaftar di atas, dan apa pun di balik kontrol yang TIDAK diklik (sesuai tugas, TIDAK ADA yang diklik).
- Strip bawah footer BeaconStack One di screenshot, yang tertutup banner cookie; baris copyright "© 2026 All rights reserved. BeaconStack One" dan tautan legal dikonfirmasi dari teks halaman, tapi layout di layar di paling bawah sebagian tertutup.
- Detail kontak email, telepon, atau pos untuk BeaconStack One: TIDAK ADA yang terlihat di header, footer, atau dialog kontak selama observasi.
- TIDAK ADA harga dalam $ yang terlihat di halaman mana pun; satu-satunya angka seperti harga adalah "7.5% service fee on managed orders" di /products. TIDAK ADA label "USD" yang terlihat atau dipakai.
- Anomali teks halaman: heading plan Enterprise berbunyi "EVERYTHING IN GROWTH, PLUS:" meski TIDAK ADA plan berlabel "Growth" di halaman — direplikasi apa adanya.
- Typo halaman: "High-mix kitting for for all scales of builds" (kata "for" ganda) di /solutions — direplikasi apa adanya.
