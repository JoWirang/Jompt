# Spesifikasi Replika 1:1 — Forma Lab Works

- **URL:** https://formalabworks.example
- **Nomor gabungan:** 253 (DPS batch 11, Awwwards)
- **Tanggal observasi:** 27 Nov 2026, 15:16–16:05 +03 (local time), Env 1 (live browser, homepage dimuat dua kali)
- **Sumber:** laporan inspeksi DPS batch 11 (laporan-inspeksi-batch-11-dps.md) — bagian SITE 3

## 1. IDENTITAS

- **Nama situs:** Forma Lab Works
- **Judul browser:** "Forma Lab Works"
- **Jenis situs:** Showcase portofolio agensi — satu canvas Forma Lab Works yang di-pin, menampilkan 9 proyek satu per satu lewat kristal kaca yang berputar
- **Bahasa:** Inggris
- **Tanggal observasi:** 27 Nov 2026, 15:16–16:05 +03 (local time)
- **Catatan load:** situs SANGAT lambat di lingkungan observasi. Load pertama: layar preloader hitam dengan logo "Forma Lab Works" gaya pixel di kiri bawah dan "0%" di kiri bawah, stuck di 0% selama 20+ detik. Setelah reload, persentase maju: 16%, lalu 25%, lalu 40% (setelah 30 detik tambahan), dan homepage tercapai setelah total sekitar 110 detik. Load yang lambat ini adalah perilaku lingkungan observasi — dicatat apa adanya, bukan cacat situs.
- **Tidak ada cookie banner, tidak ada login gate, tidak ada age gate.** Ada sound toggle di top bar — tidak ada audio yang direplika di build (tidak ada tag audio). Ada contact form di halaman case-study — form tidak diisi saat observasi.

## 2. PETA SITUS

- Homepage: https://formalabworks.example — satu canvas Forma Lab Works yang di-pin: top bar, hero (dua state), 9 proyek satu per satu, footer.
- Halaman kedua — case study: https://formalabworks.example (dibuka di tab baru dari tombol "VIEW CASE STUDY"), judul "Coinvault & Coast Sails Digital Activation". Halaman ini memakai navigasi dan footer yang berbeda dari homepage showcase.
- Tidak ada halaman lain yang dibuka saat observasi.

## 3. PALET WARNA

- Latar homepage hitam; teks putih; starfield (langit berbintang) di latar hero.
- Kristal kaca berwarna abu-abu dan putih.
- Tombol "VIEW CASE STUDY" biru; pil mengambang nama proyek biru; pil tag putih dengan teks hitam.
- Halaman case study: latar abu-abu biru pucat, teks hitam.
- Warna dideskripsikan dengan kata-kata saja; tidak ada kode hex yang dipublikasikan (described, no hex published).
- Logo "Forma Lab Works" gaya pixel/blocky; tulisan tangan (script) "Showcase"; label kecil gaya mesin tik (mono); heading sans tebal condensed.

## 4. TIPOGRAFI

- Logo: huruf gaya pixel/blocky.
- Kata "Showcase": tulisan tangan (script).
- Label kecil: gaya mesin tik (mono).
- Heading: sans tebal condensed, huruf besar.
- Tidak ada nama font yang dipublikasikan (tidak tercatat); di build dipakai keluarga generik (sans-serif / serif / monospace) sesuai peran.

## 5. LAYOUT UMUM

- Homepage adalah SATU canvas Forma Lab Works yang di-pin (pinned): hero tetap di tempat sementara scroll memajukan statement hero lalu proyek-proyek.
- Top bar di atas: logo pixel "Forma Lab Works" + "Showcase" tulisan tangan di kiri; nav "Agency", "Labs", "Storytelling"; sound toggle; tombol putih "Send email" dengan panah di kanan.
- Hero hitam dengan starfield; gugusan kubus/bola kaca di tengah.
- Sembilan proyek tampil satu per satu; tiap proyek: gambar/teksnya dibiaskan lewat kristal kaca yang berputar, tombol "VIEW CASE STUDY", paragraf "Info" dengan pil-pil tag; pil biru berisi nama proyek melayang di atas kristal selama transisi.
- Footer di bawah: "WITH US IT HAPPENS." / "hello@formalabworks.example", tautan sosial "X", "INSTAGRAM", "LINKEDIN".
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.

## 6. URUTAN SECTION PER HALAMAN

### Homepage

1. Top bar (logo "Forma Lab Works" + "Showcase", nav "Agency" / "Labs" / "Storytelling", sound toggle, tombol "Send email")
2. Hero — state pertama: "We craft interactive websites that make brands impossible to ignore. Let's make your brand impossible to ignore." / tombol "GET STARTED" dengan panah pixel
3. Hero — state kedua (setelah scroll): "STEP INTO THE YEAR" / "Forma Lab Works 2025." / "WE TURNED EVERY SCREEN INTO A STORY" / "WEB 3D, MOTION & INTERACTIVE EXPERIENCES" + label kecil yang sebagian tersembunyi di balik kristal: "Forma Lab Works WEBSITES", "DIGITAL STORYTEL…" [cut off], "WEB EXPERI…" [cut off]
4. Proyek 1–9, satu per satu (lihat §7.3)
5. Footer: "WITH US IT HAPPENS." / "hello@formalabworks.example" / "X", "INSTAGRAM", "LINKEDIN"

### Halaman kedua — case study Coinvault & Coast Sails (https://formalabworks.example)

1. Nav: "WORK", "AI TRANSFORMATION", "OUR STORY", "LABS", "INSIGHTS", "CONNECT"
2. Heading: "COINVAULT & COAST SAILS DIGITAL ACTIVATION"
3. "CLIENT — Coinvault"
4. "DELIVERABLES — Digital activation experience for Coinvault and Coast Sails"
5. "VISIT WEBSITE →"
6. "INVOLVEMENT — UI/UX Design, Front-end Development, Back-end Development"
7. "RESULTS — …" (teks lengkap di §7.4)
8. "MORE INFO ⊕"
9. Heading-headings: "BRINGING THE ENERGY OF GAME NIGHT INTO FANS' HANDS", "MAKING ON-CHAIN MINTING EFFORTLESS", "VIDEO-LED, FAN-FIRST EXPERIENCE", "A WIN, ON AND OFF THE COURT"
10. "MORE PROJECTS": "Bastion Website", "Cloudforge OEHU Website Redesign", "Cloudforge Agentcore 360Platform"
11. Blok kontak: "LET'S TALK ABOUT YOU, YOUR COMPANY, YOUR PRODUCT, AND YOUR GOALS." / "WITH US IT HAPPENS." / "WE WOULD LOVE TO HEAR FROM YOU." + form (tidak diisi)
12. Footer case page: "Let's grab some coffee." / "We are based in Los Angeles but often come to San Francisco ☕" / "hello@formalabworks.example" / "Work", "Our story", "Insights", "Connect", "Privacy policy", "Linknet", "Instagram", "Drafted", "X", "HOME"

## 7. PER SECTION

### 7.1 Top bar

- Logo pixel "Forma Lab Works" + "Showcase" tulisan tangan di kiri.
- Nav: "Agency", "Labs", "Storytelling".
- Sound toggle (ikon suara) — tidak ada audio yang diputar; toggle ini dicatat di §12 sebagai kontrol yang bunyinya tidak direplika.
- Tombol putih "Send email" dengan panah.
- Catatan lingkungan: di beberapa capture, browser melaporkan 4 gambar header (logo, ikon suara, panah send-email) sebagai "unavailable / loading or decoding failed", meskipun logo tetap tampil secara visual.

### 7.2 Hero (canvas Forma Lab Works, hitam, starfield, kristal kaca di tengah)

- State pertama (saat load): "We craft interactive websites that make brands impossible to ignore. Let's make your brand impossible to ignore." / tombol "GET STARTED" dengan panah pixel.
- State kedua (setelah scroll): "STEP INTO THE YEAR" / "Forma Lab Works 2025." / "WE TURNED EVERY SCREEN INTO A STORY" / "WEB 3D, MOTION & INTERACTIVE EXPERIENCES".
- Label kecil yang sebagian tersembunyi di balik kristal: "Forma Lab Works WEBSITES", "DIGITAL STORYTEL…" [cut off], "WEB EXPERI…" [cut off] — teks terpotong, JANGAN dilengkapi.
- Gugusan kubus/bola kaca di tengah hero berputar pelan terus-menerus (lihat §8A No. 2).
- Klik "GET STARTED" langsung melompat ke proyek pertama (Coinvault x Bay Hawks); lompatannya instan dalam capture (lihat §8A No. 5).

### 7.3 Sembilan proyek (satu per satu, lewat kristal kaca)

- Tiap proyek: gambar/teksnya dibiaskan lewat kristal kaca yang berputar, tombol "VIEW CASE STUDY", paragraf "Info" dengan pil-pil tag.
- Pil biru berisi nama proyek melayang di atas kristal selama transisi antar proyek.
- Tombol "VIEW CASE STUDY" proyek aktif berwarna biru; tombol proyek lain abu-abu gelap.
- Tautan tiap proyek terbaca "VIEW CASE STUDY VIEW CASE STUDY" (duplikat di page data) — tulis apa adanya di spec; di build, tautan ditulis sekali "VIEW CASE STUDY" (duplikasi page data dicatat di §12).
- Daftar proyek, verbatim dari page data:

1. "Coinvault x Bay Hawks" — "A mobile-first collectible experience built for game-day energy, blending motion, storytelling, and seamless on-chain minting for fans." Tags: Sports, Brand activation, 3D, On-chain.
2. "Cloudforge Agentcore 360 platform" — "An interactive storytelling experience that translates complex ai and platform capabilities into a clear, engaging visual journey." Tags: AI, Enterprise, B2B, Product marketing.
3. "Mode Business | Rivalry Lab x Gen Z interactive report" — "An editorial-style digital experience built to present gen z insights in a way that feels visual, dynamic, and easy to explore." Tags: Editorial, Interactive, Storytelling, Data-driven, Brand experience.
4. "AMX AI Factory interactive event experience" — "A stylized 3D world that showcases AMX's data center and ai infrastructure through Forma Lab Works storytelling and product-driven scenes." Tags: Enterprise tech, Event experience, 3D, Storytelling, Product visualization.
5. "Coinvault x Coast Sails collectible" — "A fast, high-impact digital experience designed for live momentum, where fans could mint and collect in a smooth mobile flow." Tags: Sports, Web3, Collectible, Brand activation, Mobile.
6. "Forma Lab Works ValenTime Forma Lab Works storytelling" — "A playful seasonal microsite where visitors create and share custom hearts through an expressive, interactive visual experience." Tags: Microsite, 3D, Seasonal campaign, Interactive, Storytelling.
7. "Dentara Vision product launch page" — "A premium product launch page for dentara's first intraoral scanner, built to create a first-scroll wow moment while driving demo requests and supporting the broader campaign rollout." Tags: Healthtech, Product launch, Landing page, 3d product visualization.
8. "Verdant Wellness 3D body systems experience" — "An Forma Lab Works summit experience that turns complex lab testing into guided exploration — from body overview to system-level insights and test deep dives with videos and case examples." Tags: Healthtech, Event experience, 3D, Forma Lab Works, Data visualization.
9. "Jada Dennis website" — "A personal storytelling platform designed to introduce a new voice at the intersection of health, technology, and future-focused ideas." Tags: Storytelling, Forma Lab Works website, Editorial experience, Interactive.

- Ejaan huruf kecil "ai", "gen z", "dentara's", "3d product visualization" di deskripsi proyek vs tag yang memakai huruf besar "AI", "3D" — tulis apa adanya di kedua sisi (lihat §12).

### 7.4 Halaman kedua — case study Coinvault & Coast Sails

- Judul: "Coinvault & Coast Sails Digital Activation".
- Nav: "WORK", "AI TRANSFORMATION", "OUR STORY", "LABS", "INSIGHTS", "CONNECT".
- Heading: "COINVAULT & COAST SAILS DIGITAL ACTIVATION".
- "CLIENT — Coinvault".
- "DELIVERABLES — Digital activation experience for Coinvault and Coast Sails".
- "VISIT WEBSITE →".
- "INVOLVEMENT — UI/UX Design, Front-end Development, Back-end Development".
- "RESULTS — For one night only, fans attending the Coast Sails game were invited to mint a free digital collectible, powered by Coinvault and built by Forma Lab Works. The experience was designed to be fast, mobile-first, and deeply integrated with the rhythm of the game itself. As the tension on the court built toward a dramatic last-second victory, fans were simultaneously able to claim a unique on-chain NFT. It was not just as a keepsake, but as a ticket to real-world perks, including exclusive jerseys and the chance to meet a star player during the game. Users experienced Web3 in real-time, which was brought to life in the heart of the arena." (catatan: "It was not just as a keepsake" seperti tertulis).
- "MORE INFO ⊕".
- Headings: "BRINGING THE ENERGY OF GAME NIGHT INTO FANS' HANDS", "MAKING ON-CHAIN MINTING EFFORTLESS", "VIDEO-LED, FAN-FIRST EXPERIENCE" ("Unlike our Bay Hawks project (which was built in 3D), this one was centered around high-quality video."), "A WIN, ON AND OFF THE COURT".
- "MORE PROJECTS": "Bastion Website — Website Design And Development", "Cloudforge OEHU Website Redesign — Website Redesign For Cloudforge's Office Of Ethical & Humane Use", "Cloudforge Agentcore 360Platform — Interactive 3D Platform, Visualizing The Unified Cloudforge Platform Ecosystem."
- Blok kontak: "LET'S TALK ABOUT YOU, YOUR COMPANY, YOUR PRODUCT, AND YOUR GOALS." / "WITH US IT HAPPENS." / "WE WOULD LOVE TO HEAR FROM YOU.", field "Your name", "Your email", "Your project is about", "PROJECT BUDGET (USD)", opsi radio "50K–100K", "100K–300K", "300K+", tombol "SEND", "THANK YOU" (form tidak diisi saat observasi).
- Footer case page: "Let's grab some coffee." / "We are based in Los Angeles but often come to San Francisco ☕" / "hello@formalabworks.example" / "Work", "Our story", "Insights", "Connect", "Privacy policy", "Linknet", "Instagram", "Drafted", "X", "HOME".

### 7.5 Footer homepage

- "WITH US IT HAPPENS."
- "hello@formalabworks.example"
- Tautan sosial: "X", "INSTAGRAM", "LINKEDIN".

## 8. KOMPONEN & INTERAKSI

- Preloader: layar hitam, logo "Forma Lab Works" gaya pixel di kiri bawah, persentase "0%" di kiri bawah; persentase menghitung naik (0% → 16% → 25% → 40% → 100%) selama sekitar 110 detik di dua load; load pertama stuck di 0% selama 20+ detik (lihat §8A No. 1).
- Kristal kaca hero: berputar pelan terus-menerus dengan sendirinya (autoplay/looping); posisinya berbeda antar capture (lihat §8A No. 2).
- Scroll: hero di-pin — beberapa halaman scroll hanya memajukan statement hero dan kristal, sebelum proyek-proyek dimulai; tiap proyek butuh beberapa halaman scroll untuk dilewati; gambar/teks proyek merefraksi dan berubah di dalam kristal saat scroll; scroll-linked (lihat §8A No. 3).
- Transisi proyek: pil biru berisi nama proyek melayang di atas kristal saat scene berganti; tombol "VIEW CASE STUDY" proyek aktif biru, yang lain abu-abu gelap (lihat §8A No. 4).
- Tombol "GET STARTED": klik melompat langsung ke proyek pertama (Coinvault x Bay Hawks); lompatan instan dalam capture, tanpa gerakan (lihat §8A No. 5).
- Hover "Agency" (2×): kata berubah biru dan mendapat underline; tautan nav lain tetap putih (lihat §8A No. 6).
- Sound toggle ada di top bar — tidak ada audio yang direplika di build.
- Tidak ada autoplay video yang teramati. Tidak ada cookie banner.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Preloader: persentase menghitung 0% → 16% → 25% → 40% → 100% selama sekitar 110 detik di dua load; load pertama stuck di 0% selama 20+ detik | Page load / layar penuh, logo "Forma Lab Works" pixel kiri bawah | Terverifikasi | tidak tercatat |
| 2 | Kristal kaca hero berputar pelan terus-menerus dengan sendirinya (autoplay/looping); posisi berbeda antar capture | Otomatis, hero, tengah canvas | Terverifikasi | tidak tercatat |
| 3 | Hero di-pin: scroll memajukan statement hero dan kristal; tiap proyek butuh beberapa halaman scroll; gambar/teks proyek merefraksi dan berubah di dalam kristal saat scroll | Scroll, hero + proyek | Terverifikasi | tidak tercatat |
| 4 | Transisi proyek: pil biru nama proyek melayang di atas kristal saat scene berganti; tombol "VIEW CASE STUDY" proyek aktif biru, yang lain abu-abu gelap | Scroll, antar proyek | Terverifikasi | tidak tercatat |
| 5 | Klik "GET STARTED" melompat ke proyek pertama (Coinvault x Bay Hawks); lompatan instan dalam capture, tanpa gerakan | Klik, tombol "GET STARTED" di hero | BELUM TERAMATI | tidak tercatat |
| 6 | Hover "Agency": kata berubah biru dan mendapat underline; tautan nav lain tetap putih | Hover, nav atas | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 4 gerakan. Belum teramati: 2 gerakan/elemen.

## 9. ALUR

- Load → preloader hitam ("Forma Lab Works" pixel + persentase menghitung 0% → 100%, ~110 detik) → hero state pertama ("We craft interactive websites that make brands impossible to ignore. Let's make your brand impossible to ignore." + "GET STARTED") → scroll memajukan statement hero ("STEP INTO THE YEAR" / "Forma Lab Works 2025." / "WE TURNED EVERY SCREEN INTO A STORY" / "WEB 3D, MOTION & INTERACTIVE EXPERIENCES") → 9 proyek satu per satu lewat kristal → footer ("WITH US IT HAPPENS." / "hello@formalabworks.example").
- Klik "GET STARTED" melompat langsung ke proyek pertama (Coinvault x Bay Hawks).
- Klik "VIEW CASE STUDY" membuka halaman case study di tab baru (Coinvault & Coast Sails).
- Reload: preloader muncul lagi (persentase maju 16% → 25% → 40%).
- Semua tombol di build inert kecuali: preloader menghitung, kristal berputar, scroll memajukan statement/proyek, pil transisi proyek. Tombol "VIEW CASE STUDY" membuka view case study dalam file yang sama.

## 10. RESPONSIF

- Hanya satu ukuran desktop yang diobservasi (viewport 1919 × 998); tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada cookie banner yang terlihat pada kedua load.
- Tidak ada login gate dan tidak ada age gate.
- Tidak ada autoplay video yang teramati.
- Tidak ada audio yang diputar di build (tidak ada tag audio, tidak ada autoplay suara) — sound toggle hanya dicatat di §12.
- Tidak ada form yang diisi, login, atau pembelian yang diselesaikan saat observasi.
- Tidak ada carousel atau marquee yang teramati.

## 12. YANG BELUM PASTI

- Preloader sangat lambat (~110 detik sampai homepage; stuck 0% 20+ detik di load pertama) — perilaku di lingkungan observasi; durasi persis tidak dapat diukur sebagai satu angka (progres disampling pada interval).
- Gambar header (logo, ikon suara, panah send-email) dilaporkan browser sebagai "unavailable / loading or decoding failed" di beberapa capture, meskipun logo tetap tampil secara visual — masalah lingkungan observasi, bukan situs.
- Sound toggle di top bar: bunyinya tidak direplika di build; toggle tampil sebagai kontrol statis (lihat §8).
- Kontradiksi (dicatat apa adanya di kedua sisi, tidak didamaikan):
  - Nama proyek pertama di page data dieja "Сoinvault x Bay Hawks" (huruf pertama tampil sebagai С bergaya Cyrillic) sementara tampilan visual dan proyek kelima tertulis "Coinvault" (C Latin).
  - Gambar logo di halaman case study membawa alt text "studio logo" (×3) padahal situsnya Forma Lab Works.
  - Pil transisi mengambang tertulis "Verdant Wellness3D body systems experience" (tanpa spasi di "Wellness3D").
  - Huruf kecil "ai", "gen z", "dentara's", "3d product visualization" di deskripsi proyek vs tag huruf besar "AI", "3D".
  - Tautan tiap proyek terbaca "VIEW CASE STUDY VIEW CASE STUDY" (duplikat di page data).
- Label kecil hero yang sebagian tersembunyi di balik kristal terpotong ("DIGITAL STORYTEL…" [cut off], "WEB EXPERI…" [cut off]) — lanjutannya tidak tercatat, jangan dilengkapi.
- Contact form di halaman case study tidak diisi saat observasi; field dan opsi radio dicatat dari tampilannya saja.
- Durasi animasi: tidak ada yang terukur dalam milidetik; semua sel durasi "tidak tercatat".
