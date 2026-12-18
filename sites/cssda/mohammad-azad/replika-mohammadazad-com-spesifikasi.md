# Spesifikasi Replika 1:1 — Orrin Vale — https://orrinvale.example

Gabungan No. 623 (DPS batch 85, CSSDA; DPS #423). Diobservasi live 28 Nov 2026. Homepage: browser cloud Environment 2, 07:13–07:16, dimuat 2× (load awal + reload), di-scroll penuh atas–bawah dan kembali ke atas, hover 2×; capture 1919 × 998 piksel. Halaman kedua (case study Security Maturity Assessment): Environment 1, render normal. Teks HANYA dari screenshot desktop (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada banner cookie di screenshot mana pun. Catatan: di Environment 1 homepage TIDAK ada screenshot desktop yang bisa ditangkap sama sekali (dua tab, reload, tunggu 10 detik, pixel-frame gagal) — karena itu tidak ada teks homepage yang dikutip dari Env 1; homepage di bawah ini dari Env 2.

## 1. Identitas

- Nama situs: Orrin Vale
- URL: https://orrinvale.example
- Jenis: situs portofolio (galeri karya + studi kasus), homepage dua kolom (hero pinned kiri + feed kerja kanan) + halaman kedua studi kasus (internal).
- Bahasa: Inggris (dengan konten Arab RTL di studi kasus).
- Tidak ada login gate atau age gate; tidak ada banner cookie.

## 2. Struktur

- Bar navigasi atas: logo + menu + (tidak ada tombol lain yang teramati).
- Hero kiri (pinned/sticky, sekitar 40% lebar): typewriter peran, tagline, tombol, "Explore", "Featured", baris sosial.
- Feed kanan: tab kerja + 20 kartu proyek + "Explore More Portfolio".
- Strip bawah: "TOOLS & PLATFORMS" dengan logo tools.
- Halaman kedua: studi kasus Security Maturity Assessment (internal).
- Urutan halaman: nav — hero (kiri) + feed kerja (kanan) — strip TOOLS & PLATFORMS.

## 3. Warna

- Background charcoal sangat gelap / hampir hitam; teks utama putih dan teks sekunder abu-abu redup; aksen mint / hijau teal terang untuk "Design for Decisions", underline tab "Work" terpilih, state hover dan layar loading; tombol abu-abu gelap dengan teks putih dan border tipis.
- Halaman kedua: background navy sangat gelap dengan pola heksagon/grid samar; biru terang sebagai aksen (tombol, pil aktif, gradien); merah untuk kolom "before"; abu-abu untuk teks sekunder.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Sans-serif bersih dan tebal untuk hero dan judul kartu; sans-serif reguler lebih kecil untuk body dan label; label kapital kecil abu-abu di kartu.
- H1 halaman kedua sangat besar tebal sans-serif tiga baris; "Security" dan "Maturity" putih, "Assessment" gradien biru.
- Label mono biru kecil di atas H1 halaman kedua.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Layout desktop dua kolom: hero pinned/sticky di kiri (sekitar 40% lebar) dan feed kerja yang di-scroll di kanan.
- "Explore", "Featured" dan link sosial ada di kolom kiri; tab kerja dan 20 kartu proyek mengisi kolom kanan.
- Strip logo "TOOLS & PLATFORMS" menutup halaman.
- Halaman kedua: bar atas, H1 tiga baris kiri + mockup dashboard miring besar kanan, baris stat, kartu maturity kecil, lalu section OVERVIEW, FLOW, SCREENS.

## 6. Komponen

- Navigasi atas: "Orrin Vale", "Work", "Products", "Templates", "Labs", "Awards", "About me"; logo "M" heksagon + teks "Orrin Vale" kiri atas.
- Hero: typewriter peran (lihat §7), "Design for Decisions", tagline, "About Me", "Get In Touch".
- "Explore": "Company & client work 20", "Products 05", "Labs 02".
- "Featured": "Lumenix", "Qalam App", "Tower of Sails".
- Baris sosial: "Shotboard", "Folioline", "Linkfolk", "Framekit", "StyleDuel.example".
- Tab kerja: "Work" (terpilih), "Products", "Templates", "Labs", "Awards".
- Kartu kerja: label, judul, subtitle, tag (20 kartu, lihat §7).
- Akhir daftar: "Explore More Portfolio".
- Strip bawah: "TOOLS & PLATFORMS" (logo: Vectra XD, Framekit, SlideDeck, Vectra Draw, PixelForge, HTML, CSS, Sass/SCSS, npm, Strapkit, Lumenix, Wind CSS, Materio CSS, Angulate, jQuery, JS, Ionix, ShopCart, PressCMS).
- Layar loading saat reload: "PORTFOLIO" dan "LOADING" dengan progress bar.
- Halaman kedua: bar atas logo "M" heksagon putih, "/" lalu ikon shield dan "Security Assessment"; kanan navigasi pil "Overview", "Flow", "Screens", "Scoring", tombol biru "All work".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Navigasi atas: "Orrin Vale" / "Work" / "Products" / "Templates" / "Labs" / "Awards" / "About me"
- Hero typewriter — fragmen yang tertangkap, persis seperti ditampilkan: "A Orrin Vale" dengan kursor vertikal, "A Orrin Vale UX Des|", "A Orrin Vale" / "Design Lead |", "A Orrin Vale UI Devel|" dan "A Orrin Vale UI Orrin Vale |". Frasa lengkap yang tertangkap HANYA "A Orrin Vale Design Lead" dan "A Orrin Vale UI Orrin Vale"; "A Orrin Vale UX Des|" dan "A Orrin Vale UI Devel|" adalah fragmen mid-type — JANGAN dilengkapi.
- Hero: "Design for Decisions" / "I turn complex ideas into intuitive digital experiences, combining thoughtful design, technology, and creativity to build products that solve real problems." / "About Me" / "Get In Touch"
- "Explore": "Company & client work 20" / "Products 05" / "Labs 02"
- "Featured": "Lumenix" / "Qalam App" / "Tower of Sails"
- Baris sosial: "Shotboard" / "Folioline" / "Linkfolk" / "Framekit" / "StyleDuel.example"
- Tab kerja: "Work" (terpilih) / "Products" / "Templates" / "Labs" / "Awards"
- Kartu kerja, verbatim (label / judul / subtitle / tag):
  1. "COMPANY PROJECT · ENTERPRISE WEB APP" / "Security Maturity Assessment" / "3.44 MATURITY, OUT OF 5" di load pertama dan "3.39 MATURITY, OUT OF 5" di load kedua / "Security Maturity Assessment · Case Study" / "Framekit", "UX Lead", "Arabic RTL"
  2. "COMPANY PROJECT · SECURITY RISK & FINDINGS MONITORING" / "Security Risk" / "TOOLS & PLATFORMS Sass npm Strapkit Lumenix windcss Materiocss ANGU..." (terpotong apa adanya) / "Security Risk · Case Study" / "Framekit", "Dashboards", "Arabic RTL"
  3. "COMPANY PROJECT · COMMAND CENTER & INCIDENT RESPONSE" / "iWatch Command Centre" / "iWatch Command Centre · Case Study" / "Framekit", "3D map", "Live video"
  4. "COMPANY PROJECT · VISITOR MANAGEMENT SYSTEM" / "Visitor Monitoring" / "Visitor Monitoring · Case Study" / "Framekit", "Heatmap", "High security"
  5. "COMPANY PROJECT · FACILITY ACCESS & IDENTITY" / "iTrace Facility Access" / "iTrace Facility Access · Case Study" / "Framekit", "Turnstiles", "Enterprise"
  6. "COMPANY PROJECT · CASE MANAGEMENT & RESOLUTION" / "Case Management" / "Case Management · Case Study" / "Framekit", "Arabic RTL", "Enterprise"
  7. "COMPANY PROJECT · HIRING & TALENT ACQUISITION" / "iHire Hiring, Verified" / "iHire Hiring, Verified · Case Study" / "Framekit", "Approvals", "Enterprise"
  8. "COMPANY PROJECT · HIRING & TALENT ACQUISITION" / "Dar Company Workspace" / "Dar Company Workspace · Case Study" / "Framekit", "Page builder", "20+ apps"
  9. "COMPANY PROJECT · TASK & SUPPORT OPERATIONS" / "Projects & Help Desk" / "Projects & Help Desk · Case Study" / "Framekit", "Gantt", "Help Desk"
  10. "COMPANY PROJECT · ASSET TRACKING & MANAGEMENT" / "Assets Management System" / "Assets Management System · Case Study" / "Framekit", "HTML", "SCSS"
  11. "COMPANY PROJECT · CUSTOMER SUPPORT" / "Ticketra Support Platform" / "Ticketra Support Platform · Case Study" / "Framekit", "Ticketing", "SaaS"
  12. "COMPANY PROJECT · AI & DOCUMENT INTELLIGENCE" / "AI Document Chat" / "AI Document Chat · Case Study" / "Framekit", "AI", "Light & dark"
  13. "COMPANY PROJECT · WEATHER & AGRICULTURE" / "Skyward & Kheti Mausam" / "Skyward & Kheti Mausam · Case Study" / "Framekit", "Weather data", "Maps"
  14. "COMPANY PROJECT · WEATHER & AGRICULTURE" / "Kheti Mausam for farmers" / "Kheti Mausam for farmers · Case Study" / "Vectra XD", "Ionix"
  15. "COMPANY PROJECT · HR & WORKFORCE" / "Attendance Management" / "Attendance Management · Case Study" / "Framekit", "Dark & light"
  16. "COMPANY PROJECT · DELIVERY & LOGISTICS" / "Livery for riders" / "Livery for riders · Case Study" / "Framekit", "User tested", "Mobile"
  17. "COMPANY PROJECT · FOOD DELIVERY" / "Food on Wheel" / "Food on Wheel · Case Study" / "Framekit", "Maps", "Light & dark"
  18. "COMPANY PROJECT · FOOD DELIVERY" / "Jaye Home Food" / "Jaye Home Food · Case Study" / "Framekit", "3 apps", "Mobile"
  19. "COMPANY PROJECT · DIGITAL BUSINESS CARDS" / "Cardly Business Cards" / "Cardly Business Cards · Case Study" / "Framekit", "QR Code", "Mobile"
  20. "COMPANY PROJECT · E-COMMERCE & RETAIL" / "Lindora Furniture Store" / "Lindora Furniture Store · Case Study" / "Framekit", "E-commerce", "User research"
- Akhir daftar: "Explore More Portfolio"
- Strip bawah: "TOOLS & PLATFORMS"
- Layar loading reload: "PORTFOLIO" / "LOADING" + progress bar.
- Halaman kedua — H1: "Security / Maturity / Assessment" ("Security" dan "Maturity" putih, "Assessment" gradien biru).
- "◆ COMPANY PROJECT · ENTERPRISE WEB APP" (mono biru kecil, di atas H1).
- "One platform to assess, score and approve the security of 100+ departments, instead of email and Excel."
- Tombol: biru "Explore the screens" dan abu-abu gelap "The scoring engine".
- Baris stat: "UX/UI Lead" / "MY ROLE", "8" / "USER ROLES", "49" / "SCREENS".
- Mockup dashboard miring besar, teks terlihat di dalamnya: "SMA · Auditor dashboard", "Pending Validations 14 4 High Weight", "Campaigns Active 2 out of 17", "Frameworks Managed 3", "Reports Generated 7 3 Published", "Validations Completed Over Time" (grafik garis, Jan–Des), "Validation Queue", "Multi-factor authentication on admin boundaries", "Data backup and recovery tested regularly", "Scoring Distribution" (donat: "Total 100%", "Validated 50%", "Disputed 35%", "Pending 15%"), "Campaign Progress", "Planned vs Actual", "IT Security Assessment - Wave 1", "SLA Tracker & Incident Campaign", "Enterprise Risk Assessment 2026", "72% Completed (34 / 47 controls)".
- Tengah bawah, kartu gelap kecil: "3.42 / MATURITY, OUT OF 5" dengan gauge busur biru.
- Section OVERVIEW: "◆ OVERVIEW" / "From email chains to one source of truth" / heading kartu "THE SHIFT" — kolom kiri, merah: "✉ BEFORE · EMAIL & EXCEL" dengan item dicoret "Files lost in email chains", "Scores worked out by hand", "No one knew who was late", "Whole reports sent back" (masing-masing dengan ✕ merah); kolom kanan, biru: "🛡 AFTER · ONE PLATFORM" dengan "One source of truth", "One scoring engine, used everywhere", "A deadline on every step", "Only flagged items reopen" (masing-masing dengan ✓ biru). Panah putus-putus berjalan antar kolom, dengan titik bercahaya kecil di garisnya.
- Section FLOW: "An assessment moves between the security team and the department." / "Tap a step to see who acts." Diagram garis bergelombang dengan sembilan langkah heksagon: "01 Prepare" (SECURITY TEAM), "02 Answer" (DEPARTMENT, emas), "03 Validate", "04 Report", "05 Review", "06 Approve", "07 Acknowledge", "08 Sign off", "09 Publish" (hijau). Di bawah: "04 Report / Scores lock and the platform drafts the report." dengan pil "◆ AUDITOR"; "Every return is partial / Only flagged items unlock. Everything else stays frozen."; "Two-hop rule / Approvers never reach the SPOC directly. Returns go through the auditor." Juga terlihat di section ini (atas, terpotong): "01 Research / Stakeholders, personas, structure", "02 UX / The 9-step flow, the 6-step wizard", "03 UI design / Design system and 49 screens in Framekit"; kartu stat "8 User roles", "9 Workflow steps", "49 Screens"; "FOUR DOMAINS, ONE SCORE" dengan rantai "CONTROL → FUNCTION → DOMAIN → DEPARTMENT → ORGANISATION", dan "IT Security / Own team and toolkit", "OT Security / Own team and toolkit", "Fraud & Corruption / No "not applicable"", "Physical Security / Own team and toolkit", "50 to 60 controls per assessment, each scored 0 to 5 with its own weight."; "ARABIC FIRST" — heksagon biru dengan aksara Arab, "⇄", "EN" — "Right to left by default, English second. Every screen, report, alert and empty state exists in both."
- Section SCREENS (awal, di tepi bawah, terpotong): mockup browser-chrome berjudul "SMA · Framework library".

## 8. Animasi

- Typewriter hero yang berganti frasa peran dengan kursor berkedip; frasa tidak pernah tertangkap lengkap dalam satu screenshot.
- Angka maturity berubah antar load (3.44, lalu 3.39); halaman case study 3.42.
- Progress bar "PORTFOLIO / LOADING" saat reload.
- Scroll menggerakkan kartu kerja di kanan sementara hero kiri tetap di tempat (pinned/sticky).
- Lazy loading gambar kartu saat scroll: beberapa gambar kartu sempat blank putih (6 gambar pending di satu capture, 2 di capture lain, termasuk gambar "Lindora Furniture Store" di bawah).
- Hover 1 — "Get In Touch": terisi hijau mint terang dengan teks gelap dan bracket sudut putih muncul di sekitar tombol.
- Hover 2 — gambar kartu "Security Maturity Assessment": membesar/zoom sedikit dan judulnya berubah hijau mint.
- Tidak ada timing hover yang diukur. Semua durasi animasi: tidak tercatat — kecuali kursor blink 1 detik infinite di §8A baris 2 (fill terminal).

### 8A. Daftar per-animasi

1. Load — homepage — loader "PORTFOLIO / LOADING" + progress bar — BELUM — tidak tercatat — Progress bar saat reload
2. Typewriter — hero — frasa peran berganti + kursor berkedip — Terverifikasi — kursor blink 1 detik infinite; kecepatan ketik/hapus/jeda tidak tercatat — Frasa lengkap HANYA "A Orrin Vale Design Lead" + "A Orrin Vale UI Orrin Vale"; "A Orrin Vale UX Des|" + "A Orrin Vale UI Devel|" fragmen mid-type; kecepatan ketik/hapus/jeda hanya di JS, tidak ada di CSS
3. Load — kartu kerja — angka maturity berubah antar load (3.44 → 3.39; case study 3.42) — BELUM — tidak tercatat — Ketiganya dicatat apa adanya, jangan direkonsiliasi
4. Scroll — hero — hero pinned saat scroll — BELUM — tidak tercatat — Sticky; kartu kanan bergerak, hero kiri tetap
5. Scroll — kartu kerja — lazy-load gambar (blank putih lalu muncul) — BELUM — tidak tercatat — Gambar sempat blank putih
6. Hover — "Get In Touch" — terisi mint + teks gelap + bracket sudut putih — BELUM — tidak tercatat — Hover state (warna + bracket)
7. Hover — kartu kerja — gambar zoom + judul mint — Terverifikasi — tidak tercatat — Perubahan skala teramati; di CSS tidak ada scale gambar saat hover (zoom yang ada adalah kenburns 9 detik otomatis, bukan hover) — nilai hover tidak terpetakan

Terverifikasi: 2 animasi. BELUM: 5 animasi.

## 9. Halaman kedua

- Security Maturity Assessment case study — internal: https://orrinvale.example
- Bar atas, H1 tiga baris, deskripsi, dua tombol, baris stat, mockup dashboard miring, kartu "3.42 / MATURITY, OUT OF 5".
- Section OVERVIEW, FLOW, SCREENS (teks di §7).
- Halaman kedua ini dibangun di build sebagai view kedua (klik kartu "Security Maturity Assessment"; kembali via "All work" / logo).

## 10. Responsif

- Hanya ukuran desktop yang dicek (capture 1919 × 998 piksel, Env 2). Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Homepage Env 2, halaman kedua Env 1. Di Env 1 homepage tidak bisa ditangkap sebagai screenshot desktop sama sekali — bukan situsnya yang mati (judul halaman "Orrin Vale | Orrin Vale Product Orrin Vale & UI/UX Orrin Vale" termuat; halaman kedua render normal).
- Typewriter: build cycles keempat fragmen persis seperti tertangkap — "A Orrin Vale UX Des|", "A Orrin Vale Design Lead |", "A Orrin Vale UI Devel|", "A Orrin Vale UI Orrin Vale |" — termasuk bentuk parsial; frasa penuhnya tidak pernah tertangkap lengkap, jadi tidak ada frasa lain yang dibangun. STAND-IN (nilai dinyatakan di sini, di prompt, dan di laporan-beda): tiap fragmen tampil 3 detik sebelum berganti; kursor berkedip 1 detik infinite (nilai terukur, bukan stand-in).
- Maturity 3.44 (load 1) / 3.39 (load 2) / 3.42 (case study) — catat ketiganya, jangan direkonsiliasi; build memakai 3.44 untuk kartu homepage dan 3.42 untuk halaman case study, dengan catatan di sini; nilai 3.39 hanya dicatat di sini (§7 dan §8A baris 3).
- Lazy-load: gambar kartu sempat blank putih — build menampilkan gambar sudah termuat (settled), dengan catatan di sini.
- Hover kartu r7: di CSS zoom gambar adalah kenburns 9 detik otomatis pada slide aktif, bukan hover — tetapi observasi browser mencatat zoom + judul mint saat hover; build memakai hover state (zoom + judul mint, tanpa durasi).
- Tidak ada footer text di luar strip TOOLS & PLATFORMS.
- Tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- Teks homepage dari page data / API — laporan Env 1 menegaskan TIDAK ADA teks homepage yang dikutip dari Env 1; semua teks homepage di spesifikasi ini dari screenshot Env 2.
- Frasa typewriter lengkap selain "A Orrin Vale Design Lead" dan "A Orrin Vale UI Orrin Vale" — "A Orrin Vale UX Des|" dan "A Orrin Vale UI Devel|" adalah fragmen mid-type, JANGAN dilengkapi; frasa sumber di HTML (data-wk-typer) hanya dicatat di section INSPEKSI TERMINAL pada prompt final, bukan dibangun sebagai frasa tambahan.
- Kelanjutan teks kartu "Security Risk" setelah "TOOLS & PLATFORMS Sass npm Strapkit Lumenix windcss Materiocss ANGU..." — terpotong apa adanya, tidak dilengkapi.
- Isi section SCREENS di halaman kedua selain mockup "SMA · Framework library" di tepi bawah — terpotong, tidak dibangun.
- Footer di luar strip "TOOLS & PLATFORMS" — tidak ada teks footer yang terlihat.
- Efek hover/tab lain yang tidak teramati di screenshot — tidak dibangun.
