# SPESIFIKASI REPLIKA — Beacon Labs One

- URL: https://beaconlabsone.example
- JENIS SITUS: Situs perusahaan pertahanan & transportasi — operational intelligence untuk kendaraan/armada (B2B + pemerintah)
- Tanggal observasi: 27 Nov 2026 (12:12–12:16 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Beacon Labs One
- URL: https://beaconlabsone.example (tanpa redirect; final URL https://beaconlabsone.example)
- Judul tab homepage: "Op / Intelligence - Beacon Labs One"
- Bahasa: Inggris.
- Jenis: situs perusahaan teknologi pertahanan — intelijen operasional untuk kendaraan darat, udara, dan laut.

## §2. PETA SITUS

- / (homepage).
- /pricing — 404: H1 "404" di page text, halaman tampil KOSONG abu-abu gelap tanpa header/navigasi/footer dan tanpa teks "404" terlihat; hanya cookie dialog yang terlihat.
- /about — 404, identik dengan /pricing.
- /blog — 404, identik dengan /pricing dan /about.
- /contact — ke-load, final URL /contact/ (trailing slash). H1 "Get In Touch."
- /careers — ke-load, final URL /careers/ (trailing slash). H1 "Careers."

## §3. PALET WARNA

- Oranye terang (perkiraan #FF4D00) untuk panel hero dan band CTA oranye-merah (perkiraan #FF2E00).
- Hitam untuk panel "System Status", footer, dan loader.
- Abu-abu terang untuk kartu berita hero dan halaman /contact + /careers (perkiraan #EDEDED).
- Teks hitam di latar terang; teks putih/abu di latar hitam.
- Semua hex di atas adalah perkiraan visual, bukan nilai dari stylesheet.

## §4. TIPOGRAFI

- H1 sangat besar, tebal, hitam: "Op" di atas "Intelligence", slash "/" besar.
- H2 "Operational Intelligence for Every Vehicle, Every Fleet, Every Mission." di panel oranye.
- Teks kartu solusi/berita huruf kapital semua (uppercase).
- Font mono untuk digit biner "System Status".

## §5. LAYOUT UMUM

- Loader hitam full-screen di awal.
- Header sticky minimal: wordmark kiri, pill "MENU" kanan.
- Hero panel oranye besar + panel hitam "System Status" di kanan.
- Kartu berita hero (3), carousel solusi (4 kartu), grid berita (13 item), band CTA oranye full-bleed, footer hitam dengan wordmark raksasa oranye.
- Cookie dialog fixed kiri bawah di semua halaman.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah):
1. Loader: layar hitam + grafis wireframe radar/crosshair-cube di tengah + "LOADING..." di bawahnya. Load pertama bertahan sekitar 1 menit + 3 langkah scroll; setelah reload hilang dalam 10 detik.
2. Header sticky: wordmark "Beacon Labs One" + tanda chevron/panah di kiri atas; pill "MENU" di kanan atas (state alternatif "CLOSE" di page text). Tidak ada tautan header lain tanpa membuka menu (menu tidak dibuka).
3. Hero: H1 "Op / Intelligence"; H2 "Operational Intelligence for Every Vehicle, Every Fleet, Every Mission."; H3 "Powering actionable insights for America's defense and transportation systems."; tautan "Explore the platform." + panah besar. Panel hitam kanan: "System Status" + daftar bernomor 01–10 (GPS, RADAR, ENGINES, ELECTRICAL, FUEL, ELECTRONIC WARFARE, COUNTERMEASURES, ENVIRONMENTAL, COMMUNICATIONS, FLIGHT DATA LINKS) di atas kolom digit biner (berubah). Latar hero: foto hitam-putih berganti saat scroll (pesawat komersial di atas pegunungan → kapal perang, haluan, "DD" terlihat → kendaraan darat); panel oranye dan huruf H1 scale/bergeser.
4. Tiga kartu berita hero (abu-abu, H2): "Beacon Labs One Secures $99 Million Contract to Further Support Army Next Generation Command and Control" — "FIVE-YEAR CONTRACT EXPANDS Beacon Labs One'S ROLE FROM PROTOTYPING PARTNER TO NGC2 COMPONENT"; "Beacon Labs One Recognized as One of Swift Ledger Most Innovative Companies of 2026" — "NAMED FOR DEFENSE TECH, JOINING LEADERS LIKE SEAWARD, ARDENT, AND TERRAFORGE ON THE LIST."; "Beacon Labs One Launches Advanced RF-Enabled GPS Threat Detection" — "NEXT-GENERATION CAPABILITY DELIVERS EARLY WARNING OF GPS THREATS UP TO 200 NAUTICAL MILES AWAY WITH" (terpotong).
5. "Operational Intelligence Solutions" (carousel, panah kiri/kanan, 4 kartu + tombol "EXPLORE"): "Cyber / EW", "Predictive Maintenance", "Fleet Compliance", "Research" (copy terpotong — lihat §7).
6. Grid berita/insights: 1 featured + 12 item (judul + tanggal + copy di §7).
7. CTA oranye-merah full-bleed: H2 "Ready to harness your Op / Intelligence?" + bentuk "( )" besar bergaris + field email "email_contact-form" + tombol "CONTINUE" (disabled) + teks sukses tersembunyi "Thanks. We'll be in touch shortly." dan "THIS BOX WILL AUTOMATICALLY CLOSE IN5…" (terpotong). Di bawah band: "GET IN TOUCH TO LEARN MORE.", "PHONE" "+1 555 010 0100", "GENERAL INQUIRIES" "hello@beaconlabsone.example", "PRESS" "hello@beaconlabsone.example". Baris sign-up: "SIGN UP FOR UPDATES" + field email + tombol "SUBSCRIBE".
8. Footer (hitam): tautan "Platform"; heading "Solutions" (jumlah "4") — "Cyber/EW", "Predictive Maintenance", "Compliance", "Research"; heading "About" (jumlah "2") — "Company", "Careers", "Insights", "Contact"; "FORGED IN AMERICA. FOR AMERICA." + bendera AS kecil; "Beacon Labs One HQ", "100 EXAMPLE AVENUE,", "SUITE 1", "FAIRVIEW, ST 00000"; wordmark raksasa oranye "Beacon Labs One"; tautan legal "LICENSE AGREEMENT", "PRIVACY POLICY", "TERMS OF USE". Copyright "©2026 Beacon Labs One, INC." ada di page text tetapi tidak terlihat ter-render di screenshot bawah.
- Harga: TIDAK ADA di mana pun. Satu-satunya angka uang adalah kontrak "$99 Million"; satu-satunya jarak "200 NAUTICAL MILES".

/pricing, /about, /blog — 404: halaman abu-abu gelap kosong; hanya cookie dialog terlihat; H1 "404" hanya di page text; tab title kosong.

/contact (/contact/): H1 "Get In Touch." (huruf "T" di "Touch." tertutup cookie dialog). Panel oranye kanan dengan grafis wireframe segitiga/kubus, heading "Ready To Learn More About Beacon Labs One?" + copy "Beacon Labs One ENABLES SMARTER, FASTER DECISIONS THROUGH REAL-TIME DATA ACCESS, CONTEXTUAL INSIGHTS, AND ACTIONABLE ANALYTICS AT THE EDGE FOR COMMERCIAL AVIATION, RAIL, AND DEFENSE." Form "Contact Us": "FIRST NAME *", "LAST NAME *", "COMPANY / AGENCY *", "TITLE", "SUBJECT *" (opsi "Please select a subject", "General Inquiries", "Meeting Request", "Demo Request"), "MESSAGE *", checkbox "I AM A HUMAN", tombol "SUBMIT", teks "THANKS. WE'LL BE IN TOUCH SHORTLY." Footer sama seperti homepage, didahului "Forged in America. For America." dan alamat HQ.

/careers (/careers/): H1 "Careers." (huruf "C" tertutup cookie dialog). Panel oranye kanan, heading "Keeping the world's most critical systems secure." + copy "FORGED IN AMERICA. FOR AMERICA. WE'RE NOT JUST PROTECTING TODAY'S SYSTEMS THAT DEFEND NATIONS AND POWER ECONOMIES - WE'RE BUILDING THE DIGITAL OPERATING SYSTEM FOR TOMORROW'S FLEETS." + "Join us in building solutions that protect America's defense and transportation systems." Section "Values" (3 nilai), 4 kutipan karyawan, "BLO Culture", "BENEFITS AT Beacon Labs One" (5 benefit), "BLO Teams" (4 tim), "Open Roles" (10 lowongan), diakhiri CTA oranye + footer yang sama. Section di bawah hero dibaca dari page text saja (tidak di-scroll visual).

## §7. PER SECTION

### Homepage — kartu solusi (4)
- "Cyber / EW" — "ANALYZE SERIAL BUS TRAFFIC AND RADIO FREQUENCY (RF) DATA TO FLAG THREATS IN NEAR REAL-TIME, EMPOWERING OPERATORS TO TAKE DECISIVE ACTION AND AVOID MISSION COMPROMISE."
- "Predictive Maintenance" — "TRANSFORM SERIAL BUS DATA INTO PROACTIVE MAINTENANCE INSIGHTS TO KEEP OPERATORS SAFE AND FLEETS MISSION-READY."
- "Fleet Compliance" — "PROCESS SECURITY LOG FILES FROM COMMERCIAL AIRCRAFT TO RAPIDLY IDENTIFY SECURITY INCIDENTS AND VERIFY COMPLIANCE WITH AVIATION REGULATIONS."
- "Research" — "SECURE YOUR MOST CRITICAL ASSETS AGAINST ADVANCED PERSISTENT THREATS THROUGH EXPERT-LED SECURITY ASS…" (terpotong).
- Keempat kartu diulang tiga kali di page text (klon carousel); hanya ada empat solusi berbeda.

### Homepage — grid berita (13 item)
- Featured: "Beacon Labs One Secures $99 Million Contract to Further Support Army Next Generation Command and Control", "OCTOBER 15, 2026", "FIVE-YEAR CONTRACT EXPANDS Beacon Labs One'S ROLE FROM PROTOTYPING PARTNER TO NGC2 COMPONENT", tautan "READ MORE", foto kendaraan lapis baja di debu/kabut.
- "Unlocking the Operational Data Layer with Beacon Labs One", "NOVEMBER 18, 2026", "THE DEPARTMENT OF WAR'S WEAPON SYSTEM PLATFORMS OPERATE ACROSS COMPLEX NETWORKS OF INTERCONNECTED SYSTEMS AND THIRD-PARTY COMPONENTS, MAKING CYBERSECURITY A CRITICAL OPERATIONAL REQUIREMENT."
- "Industry Transformation: Frame Frost & Sullivan Sutter Analyst Interview with Dale Brennick", "OCTOBER 23, 2026", "RENA COSTAIN, COMMERCIAL AND PUBLIC SECURITY RESEARCH ANALYST, SAT DOWN WITH DALE BRENNICK, CEO OF Beacon Labs One, TO DISCUSS HOW OPERATIONAL INTELLIGENCE IS REVOLUTIONIZING DEFENSE AND COMMERCIAL TRANSPORTATION."
- "Unlocking Predictive Maintenance for Unsensored Systems", "AUGUST 21, 2026", "BY USING AVAILABLE SENSOR DATA TO DELIVER PREDICTIVE MAINTENANCE INSIGHTS, Beacon Labs One CLOSES THE READINESS GAP FOR THE WORLD'S MOST COMPLEX MACHINES".
- "Beacon Labs One Achieves Commercial Solutions for Classified (CSfC) Listing, Enhancing Data Protection for Defense Operations", "JUNE 30, 2026", "CSFC LISTING BUILDS ON NIAP FOUNDATION TO SUPPORT BROADER RANGE OF CLASSIFIED OPERATIONS".
- "Beacon Labs One Formalizes Executive Leadership Team Following Best Q1 in Company History", "JUNE 23, 2026", "DALE BRENNICK CONFIRMED AS PRESIDENT AND CEO; SENIOR LEADERS ELEVATED TO C-SUITE ROLES; AND OWEN TALLIS JOINS AS CHIEF GROWTH OFFICER."
- "Beacon Labs One and Glyph Technologies Announce Strategic Partnership to Advance Defense Platform Sustainment", "JUNE 17, 2026", "COMBINED CAPABILITIES AIM TO REDUCE UNPLANNED DOWNTIME, ELIMINATE SUSTAINMENT GAPS, IMPROVE OPERATIONAL READINESS".
- "Beacon Labs One and Ridgeline Partner to Deliver Next-Generation Security for Military and Government Vehicles", "MAY 14, 2026", "PARTNERSHIP COMBINES SOFTWARE-DEFINED VEHICLE ARCHITECTURE WITH OPERATIONAL TECHNOLOGY MONITORING TO PROTECT MISSION CRITICAL VEHICLES AGAINST CYBER AND PHYSICAL THREATS."
- "Sam Ortley, From Player to Coach", "MAY 12, 2026", "INSIDE Beacon Labs One: EMPLOYEE SPOTLIGHT".
- "Beacon Labs One Partners with Ardent Systems on Army's Next Generation Command and Control Initiative", "FEBRUARY 23, 2026", "OPERATIONAL INTELLIGENCE PLATFORM INTEGRATES WITH GRIDWEAVE MESH TO DELIVER NEAR REAL-TIME VEHICLE HEALTH INSIGHTS, IMPROVING ARMY COMMAND AND CONTROL DECISION-MAKING."
- "Beacon Labs One Appoints Vantor Defense Executive Dale Brennick as President and Interim CEO", "JANUARY 26, 2026", "COMPANY CO-FOUNDER JONAH PELL REMAINS INVOLVED AS FOUNDER AND BOARD MEMBER".
- "Near-Real-Time Data Powers Faster Fault and Threat Detection", "JANUARY 21, 2026", "AEROWING AND Beacon Labs One JOIN FORCES TO DETECT FAULTS AND INTRUSIONS AT MISSION SPEED."
- "Delivering Early-Warning for GPS Spoofing with Beacon Labs One's RF-Enabled Threat Detection", "JANUARY 16, 2026", "Beacon Labs One BUILT AN RF-BASED DETECTION METHOD TO RAPIDLY IDENTIFY EARLY WARNING INDICATORS OF GPS SPOOFING AND JAMMING."

### /careers — nilai, kutipan, benefit, tim, lowongan
- Nilai: "Mission-First Mindset." — "WE EXIST TO PROTECT THE SERVICEMEMBERS WHO DEFEND OUR NATION AND SECURE THE CRITICAL SYSTEMS THAT KEEP OUR ECONOMY MOVING."; "Relentless Innovation." — "WE'RE MOTIVATED BY THE CHALLENGE OF SOLVING THE TOUGHEST PROBLEMS FACING TRANSPORTATION AND DEFENSE INDUSTRIES."; "Data-Driven Precision" — "WE MAKE DECISIONS ROOTED IN DATA, GIVING OUR TEAM AND STAKEHOLDERS THE MOST INFORMED PERSPECTIVE POSSIBLE WHEN LIVES AND MISSIONS ARE ON THE LINE."
- Kutipan (verbatim, masing-masing diulang 3× di page text sebagai klon carousel): Avery Lund (External Affairs), Harper Vale (Hardware Engineering), Morgan Reyes (Research), Adrian Kosta (Former Managed Services) — teks lengkap di build.
- "BLO Culture" — "Culture at Beacon Labs One." — "WE ARE A GROUP OF DOERS FROM A VARIETY OF BACKGROUNDS ACROSS BOTH PUBLIC AND PRIVATE SECTORS. WE PRIDE OURSELVES ON HIRING LOW-EGO, HIGH-HORSEPOWER INDIVIDUALS." + tautan "See open roles."
- Benefit: "Full Family Health Coverage" / "Medical Coverage" (HSA + kontribusi perusahaan); "Flexible Leave" (unlimited time off + paid holidays); "Parental Leave" (12 minggu berbayar); "Financial Benefits" (401(k) + employer match via Steadfast Funds, pre-tax dan Roth); "Health Benefits" (FitPass credits tiap bulan).
- Tim: "Product Engineering", "Value Engineering", "Go-to-Market", "General & Administrative" (deskripsi lengkap di build).
- Lowongan (10, masing-masing tombol "Apply Now"): "Director of Government Affairs" (HQ), "Electrical Engineer" (HQ), "Electromechanical Engineer" (HQ), "Mechanical Engineer" (HQ), "Revenue Operations Specialist" (REMOTE/HQ), "Senior Procurement & Supply Chain Specialist" (HQ), "Senior Technical Project Manager" (HQ), "Solutions Engineer" (REMOTE/HQ), "Systems Engineer" (REMOTE/HQ), "Test Engineer" (HQ).

## §8. KOMPONEN & INTERAKSI

- Loader hitam full-screen dengan grafis wireframe + "LOADING..."; lambat hilang di load pertama (~1 menit + 3 scroll), cepat setelah reload (dalam 10 detik). Durasi tidak diukur.
- Header sticky: hanya wordmark + pill "MENU" (menu tidak dibuka).
- Hero: foto hitam-putih crossfade/berganti saat scroll; H1 scale/bergeser; panel "System Status" dengan digit biner yang berubah.
- Kartu solusi & berita: fade/slide saat masuk viewport.
- Carousel solusi: panah kiri/kanan (tidak diklik).
- CTA oranye: blur-in dari bawah; field email + tombol "CONTINUE" disabled.
- Cookie dialog: kotak hitam kiri bawah di semua halaman; menutupi sebagian konten.
- Tidak ada announcement bar, pop-up, atau modal.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader hitam “LOADING...” lambat hilang | Load | Layar hitam + grafis wireframe radar/crosshair-cube + “LOADING...”; load pertama bertahan sekitar 1 menit + 3 scroll, setelah reload hilang dalam 10 detik | 1 detik, steps(1) infinite — animasi wireframe SVG loader (keyframe seq 1s, delay 0/−0.25/−0.5/−0.75 detik); loader tanpa transisi keluar di CSS | Terverifikasi |
| 2 | Header sticky (wordmark + pill MENU) | Scroll | Logo Beacon Labs One dan pill “MENU” tetap terlihat di atas di setiap langkah scroll, termasuk di atas grid berita dan footer | Tidak ditiming | Terverifikasi |
| 3 | Foto hero hitam-putih crossfade/berganti saat scroll | Scroll | Latar hero berganti: pesawat komersial di atas pegunungan, lalu kapal perang (haluan, “DD” terlihat), lalu kendaraan darat | Tidak ditiming | Terverifikasi |
| 4 | Tipografi H1 “Op / Intelligence” membesar/bergeser saat scroll | Scroll | Panel oranye dan huruf H1 scale + bergeser posisi saat scroll | Tidak ditiming | Terverifikasi |
| 5 | Kartu solusi & berita fade/slide saat masuk viewport | Scroll | Kartu muncul samar lalu penuh saat masuk viewport; satu langkah scroll area solusi hampir kosong (hanya lingkaran titik + starburst), langkah berikut kartu penuh | tidak ada atribut autoplay di HTML mentah — video hero muted + loop + playsInline, diputar via JS (1 <video>, mp4 hosted) | Terverifikasi |
| 6 | Digit biner “System Status” berubah | Load / Scroll | Kolom digit biner berubah antar pengamatan — bukan teks tetap | tidak ada animasi marquee di CSS — satu-satunya @beaconlabsone di CSS adalah seq (loader) | Terverifikasi |
| 7 | CTA oranye blur-in dari bawah | Scroll | Band CTA oranye blur masuk dari bawah saat di-scroll | Tidak ditiming | Terverifikasi |
| 8 | Cookie dialog hitam kiri bawah persisten | Load | Kotak hitam “Cookie Consent” + tombol ACCEPT ALL / REJECT ALL / MANAGE PREFERENCES; menutupi sebagian konten (huruf “Intelligence”, kartu berita, “T” di “Touch.”, “C” di “Careers.”) | Tidak ditiming | Terverifikasi |
| 9 | Menu navigasi “MENU” | Klik | Tombol MENU TIDAK dibuka — isi menu tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Carousel “Operational Intelligence Solutions” (panah) | Klik | Panah kiri/kanan TIDAK diklik — pergantian kartu tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Link “EXPLORE” / “READ MORE” | Klik | TIDAK diklik — tujuan tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 12 | Form CTA “CONTINUE” / “SUBSCRIBE” / “SUBMIT” | Klik | Tombol TIDAK diklik; form tidak diisi | Tidak ditiming | BELUM terverifikasi |
| 13 | Pop-up / modal | Load / Scroll | Tidak ada pop-up, modal, atau interstitial yang muncul | Tidak ada | TIDAK ada |
| 14 | Announcement bar | Load | Tidak ada announcement bar | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 8 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §9. ALUR

- Tidak ada alur form/checkout yang terverifikasi: tombol "MENU", semua tautan "EXPLORE", "READ MORE", "See open roles.", "Apply Now", tautan footer, tombol "CONTINUE"/"SUBSCRIBE"/"SUBMIT", dan opsi subject form kontak TIDAK diklik; form tidak diisi.
- Navigasi: /pricing, /about, /blog = 404 kosong; /contact dan /careers ke-load (trailing slash).

## §10. RESPONSIF

- Hanya desktop (~1920×1000) yang diobservasi. Perilaku tablet/mobile BELUM terverifikasi.

## §11. YANG TIDAK ADA

- TIDAK ADA halaman pricing/about/blog yang bermuatan (ketiganya 404 kosong).
- TIDAK ADA harga di mana pun.
- TIDAK ADA announcement bar, pop-up, atau modal.
- TIDAK ADA alamat/email/telepon lain di footer selain HQ Fairview, +1 555 010 0100, hello@beaconlabsone.example, hello@beaconlabsone.example.
- TIDAK ADA teks "404" yang terlihat di halaman 404 (hanya di page text).

## §12. YANG BELUM PASTI

- Durasi/easing animasi tidak diukur: loader, crossfade foto hero, scale H1, fade kartu, blur-in CTA.
- Isi menu "MENU" tidak terverifikasi (tidak dibuka).
- Digit biner "System Status" berubah — tidak ada string biner tetap yang dapat dikutip.
- Teks terpotong yang tidak dilengkapi: kartu berita hero RF GPS ("…UP TO 200 NAUTICAL MILES AWAY WITH"), kartu solusi "Research" ("…EXPERT-LED SECURITY ASS…"), teks sukses CTA ("THIS BOX WILL AUTOMATICALLY CLOSE IN5…").
- Baris copyright "©2026 Beacon Labs One, INC." ada di page text tetapi tidak terlihat ter-render di screenshot bawah — posisi/styling persisnya tidak terverifikasi.
- "404" di /pricing, /about, /blog adalah H1 di page text, bukan status HTTP yang ditampilkan browser — halaman tampil kosong abu-abu gelap.
- Section /careers dan /contact di bawah viewport pertama dibaca dari page text saja, tidak di-scroll visual.
- Gambar: 0 HTML images decoded di sebagian besar tampilan homepage (1 di tampilan akhir); nama file/alt text foto hero dan foto berita tidak terverifikasi (satu alt "Insight image").
- Semua kontrol yang tidak diklik dan tujuannya (lihat §9).
