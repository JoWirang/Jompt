# PROMPT FINAL — REPLIKA Henrik Solberg 82

Bangun ulang website Henrik Solberg 82 (https://henriksolberg82.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Horizontal scroll yang di-pin diganti strip scroll horizontal CSS + JS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Henrik Solberg 82

- URL: https://henriksolberg82.example
- Jenis situs: portofolio satu halaman — full-stack & AI developer
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Henrik Solberg 82
- URL: https://henriksolberg82.example
- Jenis situs: portofolio satu halaman — full-stack & AI developer
- Tanggal observasi: 26 Nov 2026 ~21:29–21:44 +03, viewport 1919×998; homepage di-reload sekali, di-scroll dari atas ke bawah section demi section — observasi visual live desktop oleh Agot sendiri via browser
- Judul halaman: "Henrik Solberg 82 — Full-stack & AI Developer | Henrik Solberg 82"

## §2. PETA SITUS

Situs satu halaman panjang (single-page portfolio). Kelima path standar /pricing, /about, /blog, /contact, /careers semuanya 404 dengan template yang sama; About dan Contact hanya ada sebagai anchor/section homepage, bukan sebagai path.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat — portofolio satu halaman panjang |
| Pricing | /pricing | 404 (judul "404 | Henrik Solberg 82", "ERROR · 404", "SIGNAL LOST", "This page dissolved into the grid.") |
| About | /about | 404 (template 404 yang sama; About hanya anchor/section homepage) |
| Blog | /blog | 404 (template 404 yang sama) |
| Contact | /contact | 404 (template 404 yang sama; Contact hanya section homepage) |
| Careers | /careers | 404 (template 404 yang sama) |

- Tidak ada redirect yang teramati di kelima path standar.
- Overlay loader masih terlihat di screenshot halaman 404 (counter terlihat di 024, 045 dan 100 di tab berbeda), jadi kata-kata 404 diverifikasi dari judul dan struktur halaman.
- Dialog cookie dibiarkan utuh sepanjang observasi (tidak ACCEPT/DECLINE).

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #0A0A0A | Latar utama |
| Off-white / putih | #F2F2F2 | Teks utama |
| Abu-abu redup | #888888 | Teks sekunder |
| Putih (tombol aktif) | #FFFFFF | Tombol "EN" aktif, tombol form |

## §4. TIPOGRAFI

- Display type condensed yang sangat besar dan tinggi untuk "Henrik Solberg 82", heading section, dan "404" halaman 404.
- Type condensed lebih kecil untuk sub-heading.
- Type gaya monospace untuk label, koordinat, loader, header form kontak, dan tombol.
- Font yang disebutkan footer situs: "BIG SHOULDERS DISPLAY, GEIST".
- Tidak ada nilai hex warna yang ditampilkan di halaman yang diamati — hex adalah perkiraan visual.

## §5. LAYOUT UMUM

- Satu halaman panjang: hero setinggi layar penuh, lalu About/Journey bertumpuk, Expertise horizontal-scroll yang di-pin, grid Skills, Experience/Education, Impact, Selected Projects horizontal-scroll, Lab, Contact, lalu footer.
- Garis/border tipis terang, tanda "+" di sudut, dan label bernomor (01–04, #01–#04) di seluruhnya.
- Header fixed hitam dengan nav bernomor.
- Tidak ada video autoplay yang terlihat.

## §6. URUTAN SECTION PER HALAMAN

Homepage (satu halaman panjang, dari atas ke bawah):
1. Loader: layar hitam, "Henrik Solberg 82 — PORTFOLIO", "©2026", langkah terminal ">init renderer", ">load typefaces", ">compile dither shader", ">sync scroll engine", ">ready" (masing-masing "ok"), counter besar 000 sampai 100, "Henrik Solberg 82 — 48.43°N"
2. Header fixed hitam: kiri "Henrik Solberg 82.Henrik Solberg 82"; tengah "CD" dalam kotak; tautan "01 ABOUT", "02 PROJECTS", "03 LAB", "04 CONTACT"; kanan "FR EN — Change language" dengan "EN" sebagai tombol putih aktif; section saat ini digarisbawahi (mis. "04 CONTACT (CURRENT)")
3. Hero: ticker atas "CD SOFTWARE, AI AND WEB — AN IDEA TO SHARE? WRITE"; "Henrik Solberg 82" / "Henrik Solberg 82" sangat besar; "SAGUENAY" / "QUEBEC, CANADA"; "DIGITAL INNOVATION SPECIALIST"; "SOFTWARE • AI • CLOUD • WEB"; "LOCAL TIME" dengan jam live; "[ 00 ] ·CURRENTLY AT GAGNON FRÈRES"; potret halftone/dither di kanan; H1 "BUILDING INTELLIGENCE INTO OPERATIONS"; intro lengkap; tombol/tautan "SEE PROJECTS", "GET IN TOUCH", "SCROLL", "FULL-STACK DEVELOPER & AI ENGINEER—2026"; marquee "Automate, Integrate, Deploy" / "SOFTWARE, AI AND CLOUD SERVING REAL-WORLD OPERATIONS."
4. About: label "ABOUT", H2 "FROM CODE TO OPERATIONS", ringkasan, tabel profil (BASED IN, ROLE, AT, STUDIO, LATELY, FOCUS), tautan "VIEW RESUME" dan "DOWNLOAD RESUME PDF"
5. Journey: "[ JOURNEY ] · INDIAN OCEAN → FJORD", "Journey from Réunion Island to Saguenay: 14,420 km as the crow flies.", "FROM — LA RÉUNION — 21.11°S · 55.53°E", "NOW — Henrik Solberg 82 — 48.43°N · 71.07°W", teks lengkap, gambar peta/rute, counter jarak
6. Expertise: empat kartu bernomor dalam urutan horizontal-scroll yang di-pin: "#01·IA — Agents & applied AI", "#02·OPS — Automation & data", "#03·CLOUD — Cloud & observability", "#04·DESIGN — Crafted interfaces"
7. Skills: heading "SKILLS", "STACK·58", enam grup (DEVELOPMENT 13, AI & DATA 10, ERP & ENTERPRISE SYSTEMS 9, CLOUD & DEVOPS 14, OBSERVABILITY 6, AUTOMATION 6) + daftar "AREAS OF EXPERTISE"
8. Professional Experience: "PROFESSIONAL EXPERIENCE", "PATH" — #1 FEB. 2026 - PRESENT GAGNON FRÈRES, #2 APR. 2025 - PRESENT SYNAPTIA WEB, #3 MAR. - AUG. 2025 CTREQ
9. Education: "EDUCATION" — enam entri (2026 Microsoft Pro Badge GitHub Copilot, 2026 ChatGPT Prompt Engineering DeepLearning.AI × OpenAI, 2025-2026 Applied ML & Data Science Coursera, 2021-2025 Multimedia Integration Techniques Cégep de Jonquière, 2024 Front-End React edX/IBM, 2023 Video Game Design Certificate Cégep de Jonquière)
10. Impact & Results: "IMPACT & RESULTS", "RESULTS", enam item bernomor
11. Selected Projects: label "WORK", H2 "SELECTED PROJECTS", "SCROLL→", empat kartu dalam horizontal scroll dari "ALL PROJECTS·11": Gagnon Frères, Badger, AkiWorkspace, CTREQ; tautan "ALL PROJECTS · 11 VIEW ALL PROJECTS"
12. Lab: label "LAB", H2 "THE SITE, TAKEN APART.", "12COMPONENTS DISSECTED·04EXPERIMENTS", tautan "OPEN THE LAB", "DitherHero WEBGL", "Gray-Scott WEBGL2", "NegativeMode EASTER EGG"
13. Contact: label "CONTACT", H2 "LET'S WORK TOGETHER", tautan besar "hello@henriksolberg82.example ↗"; kolom kiri "Let's Stay in Touch" + EMAIL/TEL/BASE + tombol "GITHUB" dan "LINKEDIN"; kolom kanan form "> NEW_MESSAGE _" (NAME, EMAIL, MESSAGE, counter "0 / 1000 caractères", tombol "SEND MESSAGE →")
14. Footer: "Henrik Solberg 82" besar, "CD", "FULL-STACK & AI DEVELOPER — SAGUENAY, QUÉBEC.", kolom Projects / Social / Légal, "Saguenay — QUEBEC, CANADA — 48.43°N · 71.07°W", "©2026CHRISTEN Henrik Solberg 82.ALL RIGHTS RESERVED", "DESIGN & CODE— Henrik Solberg 82 · BIG SHOULDERS DISPLAY, GEIST · REACT, GSAP, WEBGL", catatan easter-egg "Stars are hidden across the site…" / "0/3STARS FOUND", tombol "Back to top", tombol mengambang "CD ASSISTANT — Open chat", lencana "Awwwards Honorable Mention"
15. Dialog cookie kiri bawah: "✦ COOKIES & PRIVACY — This site uses cookies to improve your experience (Google Analytics, preferences) and track technical errors (Sentry). Your data is protected in accordance with GDPR. privacy policy" dengan "DECLINE" dan "ACCEPT" (tidak diklik)
Halaman 404 (kelima path): "ERROR · 404", "SIGNAL LOST", H1 "404", "This page dissolved into the grid.", "The page you are looking for does not exist or has moved.", tautan "BACK HOME" dan "ALL PROJECTS", "©2026CHRISTEN Henrik Solberg 82", header normal dan dialog cookie.

## §7. PER SECTION

- Loader: layar hitam, "Henrik Solberg 82 — PORTFOLIO", "©2026", langkah terminal ">init renderer", ">load typefaces", ">compile dither shader", ">sync scroll engine", ">ready", masing-masing ditandai "ok", counter besar berjalan 000 sampai 100, dan "Henrik Solberg 82 — 48.43°N". Durasi tidak tercatat.
- Header: fixed hitam; kiri "Henrik Solberg 82.Henrik Solberg 82"; tengah "CD" dalam kotak; tautan "01 ABOUT", "02 PROJECTS", "03 LAB", "04 CONTACT"; kanan "FR EN — Change language" dengan "EN" sebagai tombol putih aktif. Section saat ini digarisbawahi, mis. "04 CONTACT (CURRENT)" di section kontak. Ada tautan "Skip to main content" di struktur halaman.
- Hero: ticker atas "CD SOFTWARE, AI AND WEB — AN IDEA TO SHARE? WRITE"; "Henrik Solberg 82" / "Henrik Solberg 82" sangat besar dan condensed; "SAGUENAY" / "QUEBEC, CANADA"; "DIGITAL INNOVATION SPECIALIST"; "SOFTWARE • AI • CLOUD • WEB"; "LOCAL TIME" dengan jam live terlihat pukul 21:29, lalu 21:30 dan 21:41; "[ 00 ] ·CURRENTLY AT GAGNON FRÈRES"; potret halftone/dither di kanan. H1: "BUILDING INTELLIGENCE INTO OPERATIONS". Intro lengkap: "I build internal software, AI assistants and automations that save teams time, from prototype to cloud deployment. And I care about their interfaces as much as their code." Tombol/tautan: "SEE PROJECTS", "GET IN TOUCH", "SCROLL", dan "FULL-STACK DEVELOPER & AI ENGINEER—2026". Marquee/strip di bawah: "Automate, Integrate, Deploy" / "SOFTWARE, AI AND CLOUD SERVING REAL-WORLD OPERATIONS."
- About: label "ABOUT", H2 "FROM CODE TO OPERATIONS". Ringkasan: digital innovation specialist di Gagnon Frères, mendesain dan membangun software end to end — platform internal, tool di toko dan AI terapan — mencakup pengembangan web modern, infrastruktur cloud dan AI yang diterapkan untuk bisnis, dengan minat pada AI dan agen AI. Tabel profil: "BASED IN — Henrik Solberg 82"; "ROLE — DIGITAL INNOVATION SPECIALIST"; "AT — GAGNON FRÈRES"; "STUDIO — SYNAPTIA WEB"; "LATELY — GITHUB UNIVERSE '26 · SAN FRANCISCO"; "FOCUS — SOFTWARE • AI • CLOUD • WEB". Tautan terlihat (tidak diklik): "VIEW RESUME" dan "DOWNLOAD RESUME PDF". (Isi lengkap paragraf About terpotong di tampilan halaman.)
- Journey: "[ JOURNEY ] · INDIAN OCEAN → FJORD" — "Journey from Réunion Island to Saguenay: 14,420 km as the crow flies." "FROM — LA RÉUNION — 21.11°S · 55.53°E"; "NOW — Henrik Solberg 82 — 48.43°N · 71.07°W". Teks lengkap: "Originally from Réunion Island, now based in Saguenay, Québec. Two ends of the world, one drive: building useful, elegant software." Gambar peta/rute ditampilkan. Counter jarak di layar terlihat menganimasi, di "0 KM" lalu "10,490 KM" saat scroll masuk view, melawan angka final yang dinyatakan 14,420 km.
- Expertise: empat kartu bernomor dalam urutan horizontal-scroll yang di-pin: "#01·IA — Agents & applied AI" (agen percakapan, integrasi RAG dan LLM yang sudah sampai produksi); "#02·OPS — Automation & data" (pipeline Python, n8n dan Power Automate yang menyinkronkan katalog, supplier dan laporan); "#03·CLOUD — Cloud & observability" (Azure, DigitalOcean, Cloudflare dan New Relic); "#04·DESIGN — Crafted interfaces" (pelatihan integrasi multimedia; desain di jantung kode). Setiap kartu punya gambar abstrak besar.
- Skills: heading "SKILLS", "STACK·58". Enam grup: "DEVELOPMENT" (13: REACT, NEXT.JS, TYPESCRIPT, JAVASCRIPT, PYTHON, NODE.JS, PHP, C#, SQL, MYSQL, POSTGRESQL, GRAPHQL, REST API); "AI & DATA" (10: OPENAI API, LANGCHAIN, RAG, VECTOR DATABASES, MACHINE LEARNING, PROMPT ENGINEERING, AI AGENTS, DATA ANALYSIS, EMBEDDINGS, LLM INTEGRATION); "ERP & ENTERPRISE SYSTEMS" (9: MICROSOFT DYNAMICS NAV, POWER APPS, POWER AUTOMATE, POWER BI, ERP INTEGRATION, DATA SYNCHRONIZATION, BUSINESS PROCESS AUTOMATION, MICROSOFT 365, SHAREPOINT); "CLOUD & DEVOPS" (14: MICROSOFT AZURE, AZURE APP SERVICES, AZURE FUNCTIONS, AZURE STORAGE, AZURE AI SERVICES, DIGITALOCEAN, LINUX ADMINISTRATION, NGINX, DOCKER, CI/CD, GITHUB ACTIONS, CLOUDFLARE, DNS MANAGEMENT, SSL/TLS); "OBSERVABILITY" (6: NEW RELIC, SYNTHETIC MONITORING, APM, ALERTING, PERFORMANCE MONITORING, LOG ANALYSIS); "AUTOMATION" (6: N8N, PYTHON AUTOMATION, API INTEGRATION, WORKFLOW AUTOMATION, ETL PIPELINES, SCRIPTING). Daftar "AREAS OF EXPERTISE": "Artificial Intelligence & AI Agents", "Machine Learning & Data Analysis", "Business Process Automation", "SaaS & Internal Applications Development", "Cloud Architecture & DevOps", "Observability, Monitoring & Performance", "Enterprise Digital Transformation".
- Professional Experience: "PROFESSIONAL EXPERIENCE", "PATH": "#1·FEB. 2026 - PRESENT — Digital Innovation Specialist — GAGNON FRÈRES" (inovasi/transformasi digital; aplikasi internal kustom, otomasi Python/n8n/Power Automate, AI generatif/asisten pintar, Power Apps, Power BI & Dynamics NAV, monitoring/alerting/observability); "#2·APR. 2025 - PRESENT — Co-founder & Web Developer — SYNAPTIA WEB" (situs showcase dan e-commerce kustom, integrasi Shopify, optimasi teknis/performa); "#3·MAR. - AUG. 2025 — Full-Stack Developer & DevOps — CTREQ" (redesain lengkap situs CTREQ sebagai developer tunggal; Next.js + WordPress headless, UI/UX Figma, migrasi WP All Import, DevOps cPanel/DigitalOcean). (Deskripsi pengalaman sebagian terpotong di tampilan halaman.)
- Education: "EDUCATION": "2026 — Microsoft Pro Badge: GitHub Copilot (Proficient) — Microsoft"; "2026 — ChatGPT Prompt Engineering for Developers — DeepLearning.AI × OpenAI"; "2025 - 2026 — Applied Machine Learning & Data Science with Python — Coursera, professional certificate"; "2021 - 2025 — Multimedia Integration Techniques — Cégep de Jonquière"; "2024 — Front-End Application Development (React) Training — edX, in partnership with IBM"; "2023 — Video Game Design Certificate — Cégep de Jonquière".
- Impact & Results: "IMPACT & RESULTS", "RESULTS", enam item bernomor: 01 otomasi proses internal yang mengurangi tugas manual di Gagnon Frères; 02 deployment produksi solusi AI (agen, RAG, integrasi OpenAI); 03 implementasi monitoring/observability (New Relic, alerting); 04 redesain lengkap situs CTREQ dengan arsitektur headless Next.js ("<100ms"); 05 pembuatan/peluncuran Synaptia Web; 06 integrasi Power Platform dan Dynamics NAV untuk mendigitalkan proses.
- Selected Projects: label "WORK", H2 "SELECTED PROJECTS", "SCROLL→", "Internal software, applied AI, connected devices and a few websites: a selection designed, built and [shipped]". Empat kartu dalam horizontal scroll, dari "ALL PROJECTS·11": "01/04 — PROFESSIONAL WORK· 2026 — Gagnon Frères - Internal software and AI for a retailer" (tim IT lima orang; teknologi PYTHON, TYPESCRIPT, C/AL; "VIEW DETAILS"); "02/04 — PERSONAL PROJECT· 2026 — Badger - Apps and Badge Studio for the GitHub Universe badge" (lencana GitHub Universe '26, RP2350, layar warna, MicroPython; PYTHON, KOTLIN, JAVASCRIPT; "VIEW DETAILS", "VIEW SITE", "VIEW CODE"); "03/04 — PERSONAL PROJECT· 2026 — AkiWorkspace - Productivity Workspace" (SaaS untuk ide, catatan, tugas dan proyek; TYPESCRIPT, JAVASCRIPT, SQL; "VIEW DETAILS", "VIEW SITE"); "04/04 — CLIENT WORK· 2025 — CTREQ - Quebec Educational Platform" (redesain/penggabungan dua situs WordPress, CTREQ + RIRE, menjadi headless Next.js 13; TYPESCRIPT, NEXT.JS, REACT, GRAPHQL, WORDPRESS; "VIEW DETAILS", "VIEW SITE"). Tautan: "ALL PROJECTS · 11 VIEW ALL PROJECTS".
- Lab: label "LAB", H2 "THE SITE, TAKEN APART.", "12COMPONENTS DISSECTED·04EXPERIMENTS", tautan "OPEN THE LAB", dan tautan "DitherHero WEBGL", "Gray-Scott WEBGL2", "NegativeMode EASTER EGG".
- Contact: label "CONTACT", H2 "LET'S WORK TOGETHER", tautan besar "hello@henriksolberg82.example ↗". Kolom kiri: H3 "Let's Stay in Touch" — "I am always open to new opportunities and collaborations. Feel free to contact me!"; "EMAIL — hello@henriksolberg82.example"; "TEL — +1 (418) 376-2612"; "BASE — Saguenay, Québec, Canada"; tombol "GITHUB" dan "LINKEDIN". Kolom kanan: form berjudul "> NEW_MESSAGE _", field "01 · NAME" ("Your name" / placeholder Prancis "Entrez votre nom complet" di struktur halaman), "02 · EMAIL" ("hello@henriksolberg82.example" / "Entrez votre adresse email"), "03 · MESSAGE" ("Your message..." / "Entrez votre message"), counter "0 / 1000 caractères", dan tombol putih lebar penuh "SEND MESSAGE →". Form tidak diisi atau dikirim.
- Footer: "Henrik Solberg 82" besar, "CD", "FULL-STACK & AI DEVELOPER — SAGUENAY, QUÉBEC.", "I help businesses automate, optimize, and modernize their operations through software development, c[cloud/AI — teks terpotong di tampilan]". Kolom: "Projects" (GAGNON FRÈRES, AKIWORKSPACE, CTREQ, CTREQ BLOG/ARCHIVE, INNOVATIONS NUMÉRIQUES FP); "Social" (GITHUB ↗, LINKEDIN ↗, EMAIL ↗); "Légal" (PRIVACY POLICY, LEGAL NOTICE, tombol "Manage cookies"). "Saguenay — QUEBEC, CANADA — 48.43°N · 71.07°W". "©2026CHRISTEN Henrik Solberg 82.ALL RIGHTS RESERVED". "DESIGN & CODE— Henrik Solberg 82 · BIG SHOULDERS DISPLAY, GEIST · REACT, GSAP, WEBGL". Catatan easter-egg: "Stars are hidden across the site…" / "0/3STARS FOUND", dengan tiga tombol "Hidden star" di struktur halaman. Tombol "Back to top", tombol mengambang "CD ASSISTANT — Open chat" kanan bawah, dan lencana/tautan "Awwwards Honorable Mention" kanan bawah.
- Dialog cookie, kiri bawah sepanjang observasi: "✦ COOKIES & PRIVACY — This site uses cookies to improve your experience (Google Analytics, preferences) and track technical errors (Sentry). Your data is protected in accordance with GDPR. privacy policy" dengan "DECLINE" dan "ACCEPT" — tidak satu pun diklik.
- Halaman 404: "ERROR · 404", "SIGNAL LOST", H1 "404", "This page dissolved into the grid.", "The page you are looking for does not exist or has moved.", tautan "BACK HOME" dan "ALL PROJECTS", "©2026CHRISTEN Henrik Solberg 82", dengan header normal dan dialog cookie.
- Harga/uang: TIDAK ada harga, mata uang, tarif, paket atau informasi pembayaran yang muncul di homepage atau di kelima path. Satu-satunya angka yang terlihat adalah tanggal, hitungan, koordinat dan angka performa (mis. "14,420 km", "STACK·58", "12COMPONENTS", "04EXPERIMENTS", "ALL PROJECTS·11", "<100ms", "0/3STARS FOUND", "0 / 1000 caractères").

## §8. KOMPONEN & INTERAKSI

- Loader counter 000→100 dengan langkah terminal di setiap load halaman (durasi tidak tercatat).
- Jam waktu lokal live di hero (terlihat 21:29 → 21:30 → 21:41).
- Strip ticker/marquee yang bergerak.
- Counter jarak Journey yang menghitung naik saat scroll masuk view (terlihat di 0 KM dan 10,490 KM, melawan 14,420 km yang dinyatakan).
- Horizontal scrolling yang di-pin melalui kartu Expertise dan melalui Selected Projects saat halaman di-scroll ke bawah.
- Konten section yang reveal saat scroll.
- Form kontak dengan counter "0 / 1000 caractères" (tidak diisi/dikirim).
- Tidak ada video autoplay, tidak ada carousel yang maju otomatis, dan tidak ada durasi animasi yang ditiming.
- Efek hover tidak diuji.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Counter loader 000 naik ke 100 dengan langkah terminal | Page load | Layar hitam "Henrik Solberg 82 — PORTFOLIO", langkah ">init renderer", ">load typefaces", ">compile dither shader", ">sync scroll engine", ">ready" (masing-masing "ok"), counter besar 000 sampai 100 — di replika diganti counter JS + langkah terminal | tidak tercatat | V |
| 2 | Jam waktu lokal live di hero | Page load | Jam "LOCAL TIME" terlihat berubah 21:29 → 21:30 → 21:41 — di replika diganti jam live JS | tidak tercatat | V |
| 3 | Strip ticker/marquee bergerak | Page load | Ticker atas "CD SOFTWARE, AI AND WEB — AN IDEA TO SHARE? WRITE" dan strip "Automate, Integrate, Deploy" bergerak — di replika diganti marquee CSS | tidak tercatat | V |
| 4 | Counter jarak Journey menghitung naik saat scroll | Scroll | Counter jarak terlihat di "0 KM" lalu "10,490 KM" saat scroll masuk view, melawan angka final 14,420 km — di replika diganti counter JS yang menghitung naik ke 14,420 | tidak tercatat | V |
| 5 | Horizontal scroll Expertise yang di-pin | Scroll | Empat kartu Expertise (#01 IA, #02 OPS, #03 CLOUD, #04 DESIGN) bergeser horizontal saat halaman di-scroll — di replika diganti strip scroll horizontal | tidak tercatat | V |
| 6 | Horizontal scroll Selected Projects yang di-pin | Scroll | Empat kartu proyek bergeser horizontal saat halaman di-scroll — di replika diganti strip scroll horizontal | tidak tercatat | V |
| 7 | Konten section reveal saat scroll | Scroll | Konten section muncul (reveal) saat scroll masuk viewport | 0.5s cubic-bezier(.16,1,.3,1) (fade-in, .animate-fade-in) / slideUp 0.4s cubic-bezier(.16,1,.3,1) | V |
| 8 | Tautan proyek "VIEW DETAILS" / "VIEW SITE" / "VIEW CODE" | Klik | Tautan proyek mana pun tidak diklik/diuji | 0.9s cubic-bezier(.16,1,.3,1) (clip-path, .pixel-reveal — reveal gambar kartu proyek saat hover) | B |
| 9 | Tautan "ALL PROJECTS · 11" | Klik | Tautan "ALL PROJECTS · 11" tidak diklik/diuji | tidak tercatat | B |
| 10 | "VIEW RESUME" / "DOWNLOAD RESUME PDF" | Klik | Tautan "VIEW RESUME" / "DOWNLOAD RESUME PDF" tidak diklik/diuji | tidak tercatat | B |
| 11 | "OPEN THE LAB", "DitherHero", "Gray-Scott", "NegativeMode" | Klik | Tautan Lab tidak diklik/diuji | 0.9s cubic-bezier(.76,0,.24,1) (negative-reveal, view-transition NegativeMode) | B |
| 12 | Tautan GitHub / LinkedIn / email / sosial | Klik | Tautan GitHub/LinkedIn/email/sosial tidak diklik/diuji | tidak tercatat | B |
| 13 | "PRIVACY POLICY" / "LEGAL NOTICE" / "Manage cookies" | Klik | Tautan legal tidak diklik/diuji | tidak tercatat | B |
| 14 | Switch bahasa "FR" | Klik | Switch bahasa "FR" tidak diklik; hanya versi Inggris yang diamati | tidak tercatat | B |
| 15 | Chat "CD ASSISTANT" | Klik | Tombol "CD ASSISTANT — Open chat" tidak diklik/diuji | 0.7s steps(10) forwards (.chat-reveal) | B |
| 16 | Easter-egg bintang tersembunyi (0/3) | Klik | Easter-egg bintang tersembunyi tidak dicoba (0/3 ditemukan) | 0.7s cubic-bezier(.16,1,.3,1) forwards (.star-pop); durasi .star-life diatur JS, tidak tercatat | B |
| 17 | Form kontak (tidak diisi/dikirim) | Klik | Form kontak tidak diisi/dikirim, jadi tidak ada state konfirmasi atau error yang terlihat | tidak tercatat | B |
| 18 | Cookie ACCEPT / DECLINE | Klik | Tombol cookie ACCEPT/DECLINE tidak diklik | tidak tercatat | B |
| 19 | Video / autoplay | Page load | TIDAK ADA video autoplay yang terlihat | tidak tercatat | X |
| 20 | Carousel maju otomatis | Page load | TIDAK ADA carousel yang maju otomatis yang teramati | tidak tercatat | X |
| 21 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |

Documented: 7 movement(s). Not observed: 14 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Diukur 27 Nov 2026 dari file mentah situs (curl, tanpa bypass).

- **Sumber:** https://henriksolberg82.example — homepage 26.493 byte (HTTP 200) — CSS 1 file: `/assets/index-Dexhx_85.css` (66.946 karakter; dibaca 66.943 karakter) — 1 blok `<style>` inline (3.511 karakter) — 0 tag `<video>` di HTML mentah.
- **Font:** Big Shoulders Display (display), Geist (teks), Geist Mono (mono) — dimuat via Google Fonts.
- **Warna token:** latar #050505 (13×), teks #f2f2ee (14×), #151515, #fff; aksen transparansi #f2f2ee99 / #f2f2ee66 / #f2f2ee40.
- **Elemen utama:** `.animate-fade-in` (reveal fade), `.animate-slideUp` (reveal naik), `.pixel-reveal` (reveal gambar kartu proyek saat hover), `.chat-reveal` (reveal chat), `.star-pop` (bintang easter-egg), `negative-reveal` (view-transition NegativeMode), `.animate-blink` (kursor berkedip).

### Durasi & easing

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Reveal fade (`.animate-fade-in`, keyframe `fade-in`) | 0.5s | cubic-bezier(.16,1,.3,1) | index-Dexhx_85.css |
| Reveal naik (`.animate-slideUp`, keyframe `slideUp`) | 0.4s | cubic-bezier(.16,1,.3,1) | index-Dexhx_85.css |
| Reveal gambar kartu proyek (`.pixel-reveal`, hover) | 0.9s (clip-path) | cubic-bezier(.16,1,.3,1) | index-Dexhx_85.css |
| Reveal chat (`.chat-reveal`) | 0.7s | steps(10) | index-Dexhx_85.css |
| Bintang easter-egg (`.star-pop`) | 0.7s | cubic-bezier(.16,1,.3,1) | index-Dexhx_85.css |
| View-transition NegativeMode (`negative-reveal`) | 0.9s | cubic-bezier(.76,0,.24,1) | index-Dexhx_85.css |
| Kursor berkedip (`.animate-blink`, keyframe `blink`) | 1.1s infinite | steps(2, start) | index-Dexhx_85.css |
| Bounce (`.animate-bounce`, keyframe `bounce`) | 1s infinite | — | index-Dexhx_85.css |
| Ping (`.animate-ping`, keyframe `ping`) | 1s infinite | cubic-bezier(0,0,.2,1) | index-Dexhx_85.css |
| Pulse (`.animate-pulse`, keyframe `pulse`) | 2s infinite | cubic-bezier(.4,0,.6,1) | index-Dexhx_85.css |
| Panel Awwwards (`#awwwards .aw-panel`) | 0.42s (clip-path) | steps(7, end) | inline `<style>` |

- **Layout & mobile:** breakpoint min-width 640/768/1024/1280/1536; container max-width 1536px; H1 `<h1>Building</h1>` tanpa class, di dalam blok `.prerender` (konten pre-render; font-size inherit — Tailwind preflight, tidak ada ukuran eksplisit di CSS); radius 9999px/999px (pill); `prefers-reduced-motion: reduce` 3–4 aturan.
- **Yang BELUM TERAMATI:** tidak ada string "loader", "ticker", "marquee", atau "cookie" di CSS maupun HTML mentah — loader (counter 000→100 + langkah terminal), strip ticker, dan dialog cookie dirender JS (React), durasinya tidak ada di CSS; jam waktu lokal dan counter Journey digerakkan JS; horizontal scroll yang di-pin digerakkan JS (Lenis/GSAP); durasi `.star-life` diatur JS (di CSS hanya animation-name/timing/fill); tidak ada tag `<video>` di HTML mentah (0 tag, konsisten dengan observasi browser).

## §9. ALUR

- Alur tersirat: loader → hero (ticker, jam live) → About → Journey (counter jarak) → Expertise (horizontal scroll) → Skills → Experience → Education → Impact → Selected Projects (horizontal scroll) → Lab → Contact (form) → footer.
- Alur lain: tautan proyek, resume, Lab, sosial, legal, switch bahasa, chat "CD ASSISTANT", easter-egg bintang, form kontak, cookie — tidak diklik/diuji.
- Tidak ada form yang diisi atau dikirim saat observasi.

## §10. RESPONSIF

- Hanya desktop yang diamati (viewport 1919×998). Layout mobile/tablet BELUM TERVERIFIKASI.

## §11. YANG TIDAK ADA

- TIDAK ada harga, mata uang, tarif, paket, atau informasi pembayaran di mana pun.
- TIDAK ada halaman pricing, about, blog, contact, atau careers sebagai path (semua 404); About dan Contact hanya anchor/section homepage.
- TIDAK ada video, autoplay, carousel maju otomatis, atau pop-up yang terverifikasi.

## §12. YANG BELUM PASTI

- Tautan proyek "VIEW DETAILS" / "VIEW SITE" / "VIEW CODE", "ALL PROJECTS · 11", "VIEW RESUME" / "DOWNLOAD RESUME PDF", tautan Lab, tautan sosial, tautan legal, switch bahasa "FR", chat "CD ASSISTANT", easter-egg bintang, dan cookie ACCEPT/DECLINE tidak diklik/diuji.
- Form kontak tidak diisi/dikirim, jadi tidak ada state konfirmasi atau error yang terlihat.
- Beberapa paragraf panjang terpotong di tampilan halaman (terutama isi About, deskripsi pengalaman, dan kalimat intro footer), jadi hanya pembukaan/ringkasannya yang terlihat yang dilaporkan.
- Satu gambar di homepage yang di-reload dilaporkan browser sebagai tidak tersedia di (40, 742), dan dua gambar dilaporkan tidak tersedia di tampilan section kontak berikutnya; tidak ada kegagalan loading lain yang terlihat.
- Layout mobile/responsif, performa, aksesibilitas, dan tujuan tautan eksternal tidak dicek.
- Overlay loader masih terlihat di screenshot halaman 404, jadi kata-kata 404 diverifikasi dari judul dan struktur halaman, bukan dari screenshot yang bersih.

- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
