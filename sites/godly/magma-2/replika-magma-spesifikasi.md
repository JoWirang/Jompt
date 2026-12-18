# Spesifikasi Replika — ClearLedger Prime (#93)

- **URL:** https://clearledgerprime.example
- **JENIS SITUS:** SaaS / web app / dashboard (platform menggambar kolaboratif) + multi-halaman marketing
- **Tanggal observasi:** 26 Nov 2026 (observasi visual live the observer; desktop, Environment 1)
- **Catatan:** hex adalah perkiraan visual.
- **Sumber:** laporan inspeksi visual batch 19 (`inspeksi-visual-batch19-2026-11-26.md`), bagian ClearLedger Prime. Tidak ada pembukaan situs asli, tidak ada fetch web, tidak ada karangan. Yang tidak terverifikasi ditulis "tidak tercatat".

## 1. IDENTITAS

- **Nama situs:** ClearLedger Prime
- **URL:** https://clearledgerprime.example
- **Judul homepage:** "Draw, Collaborate & Create with Artists Around the World | ClearLedger Prime"
- **JENIS SITUS:** SaaS / web app / dashboard — platform menggambar kolaboratif real-time untuk artis dan tim; plus halaman marketing (pricing, blog, contact, careers, features, education, draw-together, marketplace)
- **Tanggal observasi:** 26 Nov 2026
- **Sifat konten:** sebagian dinamis — kartu Art Jam live, jumlah member Artspace, galeri publik (jumlah dan status berubah); harga dan batas plan statis seperti teramati. Bahasa: Inggris (footer marketing menawarkan English, 日本語, 한국어, 简体中文, Español). Mode gelap/terang: tidak tercatat.
- **CAVEAT BESAR — homepage yang teramati adalah dashboard saat login:** profil browser sudah dalam keadaan sign-in saat observasi (saya tidak sign-in selama tugas ini). Homepage karenanya tampil sebagai dashboard aplikasi yang sudah login (header app + rail kiri), BUKAN homepage publik saat logout. Replika homepage dibangun dari dashboard yang teramati itu, dengan catatan jujur bahwa homepage publik saat logout belum teramati.

## 2. PETA SITUS

Situs BANYAK HALAMAN.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage (dashboard saat login) | https://clearledgerprime.example | logo / home |
| Pricing | https://clearledgerprime.example | header "Product" / footer "Pricing" |
| Blog | https://clearledgerprime.example | header / footer |
| Contact | https://clearledgerprime.example | footer "Contact Us" |
| Careers | https://clearledgerprime.example | footer "Careers" |
| Features (Overview) | https://clearledgerprime.example | menu Product "Overview" |
| Draw Together | https://clearledgerprime.example | menu Product "Draw Together" / footer |
| Education | https://clearledgerprime.example | header "For Education" |
| Marketplace | https://clearledgerprime.example | header "Marketplace" |
| Error /d/about (BUKAN halaman About) | https://clearledgerprime.example (redirect dari /about) | URL langsung /about |

- **TIDAK ADA halaman About perusahaan:** https://clearledgerprime.example redirect ke https://clearledgerprime.example yang menampilkan error "Oops, there's nothing here" (bukan halaman About). Replika sebagai halaman error itu (`about-error.html`). JANGAN buat halaman About perusahaan karangan.
- **Halaman utama yang direplika:** index (homepage/dashboard), pricing, blog, contact, careers, features, draw-together, education, marketplace, about-error.
- **Halaman yang tidak dibuka / tidak terverifikasi:** Paint Online, Drawing Chat, Netbook Drawing, Compare Apps, Releases (menu Product); halaman menu Community dan Resources (tidak dibuka); postingan blog individual; Help Center, Privacy policy, Terms and Conditions, Community Guidelines, Status Page, Press Kit (link footer); halaman "Sign up" / "Log in" / editor / boards di balik sign-in. Halaman-halaman itu hanya dicatat namanya/URL-nya; isinya tidak tercatat. Di replika, tautan ke halaman yang tidak dibuka menuju placeholder berlabel atau "#" berlabel — jangan buat halaman karangan.
- **Footer marketing** (di /blog, /contact, /careers, /features, /education, /draw-together): kolom Product (Overview, Pricing, Draw Together, Paint Online, Drawing Chat, Netbook Drawing, Compare Apps, Releases), Community (Art Jams, Discover Artspaces, Social Gallery, Events & Contests), Resources (How to Draw, What to Draw, AI Manifesto, API Documentation, Careers), For Studios (Request demo), Pricing (Plans overview), Get started (Sign up, Log in), Support (Help Center, Contact Us, Privacy policy, Terms and Conditions, Community Guidelines, Status Page, Press Kit); bahasa English, 日本語, 한국어, 简体中文, Español. Baris copyright: tidak tercatat — tidak ada baris © yang muncul di teks footer yang diekstrak; jangan tambahkan.

## 3. PALET WARNA

Hex adalah perkiraan visual.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | latar halaman marketing |
| Hitam / teks utama | #111111 | teks utama, judul |
| Abu-abu gelap (dashboard) | #1A1A1D | latar dashboard / kartu gelap homepage |
| Abu-abu gelap (kartu) | #26262B | kartu Art Jam / galeri di dashboard |
| Abu-abu muda (panel) | #F5F5F7 | panel, kartu marketing |
| Abu-abu garis | #E5E5E5 | garis pemisah, border kartu |
| Abu-abu teks sekunder | #6B7280 | teks sekunder, label, meta |
| Ungu / aksen (perkiraan) | #7C3AED | aksen tombol / badge — tidak tercatat persis |
| Merah (LIVE) | #DC2626 | badge "LIVE" pada kartu Art Jam |
| Hijau (online) | #16A34A | indikator online / jumlah online |

- Tema keseluruhan: halaman marketing putih/terang; dashboard homepage gelap. Warna aksen persis tidak tercatat.

## 4. TIPOGRAFI

- **Font:** sans-serif grotesque (nama font persis tidak tercatat — tidak tercatat).
- **Berat:** judul besar medium–bold (teramati); isi regular; label kecil regular–medium. Jangan dibuat extra-bold.
- **H1 homepage (dashboard):** "Draw together" — besar, rata kiri (teramati).
- **H1 Pricing:** "Get more of everything with / Blaze". **H1 Blog:** "ClearLedger Prime's Blog". **H1 Contact:** "How can we help?" **H1 Careers:** "JOIN US / and transform the art world into a vibrant, collaborative community". **H1 Features:** "MAKE ART / with ClearLedger Prime brushes that feel like paint". **H1 Draw Together:** "DRAW TOGETHER / with friends". **H1 Education:** "The collaborative drawing app for schools". **H1 Marketplace:** "Marketplace".
- **Alignment:** umumnya rata kiri; hero Features / Draw Together huruf kapital semua.

## 5. LAYOUT UMUM

- Layout container dengan lebar maksimum (nilai persis tidak tercatat — tidak tercatat), padding sisi, jarak antar-section.
- Homepage dashboard: header app satu baris + rail aplikasi kiri (ikon) + konten utama.
- Halaman marketing: header publik satu baris (logo, menu, "Log in", "Draw") + konten + footer marketing multi-kolom.
- Garis pemisah tipis antar-section; radius sudut kecil–sedang pada kartu (nilai persis tidak tercatat).
- Layout mobile/tablet tidak terverifikasi (hanya desktop).

## 6. URUTAN SECTION PER HALAMAN

### Homepage / dashboard (index.html)
1. Header app: Home/ClearLedger Prime, "Product", "Marketplace", "For Education", "Blog", "Community", "Resources", "Search...", "Help", "Members & Followers", user options; rail kiri dengan ikon aplikasi
2. Hero — H1 "Draw together" + subtext + tombol "Start drawing", "My boards", "For Education"
3. "Draw with others in Art Jams" — kartu live + "View all live jams"
4. "Upcoming Art Jams" — kartu lobby + "Create New Art Jam"
5. "Join in the challenges, remix the work!" — kartu Remix
6. "Discover Artspaces to join" — kartu Artspace + "View all Artspaces", "Create Artspace"
7. "Featured Works"
8. "Discover" — galeri publik
9. Penutup "Made with ClearLedger Prime" — tombol "New board"
10. TIDAK ADA footer konvensional / copyright di homepage (tidak tercatat — jangan tambahkan)

### Pricing (pricing.html)
1. Header publik + H1 "Get more of everything with / Blaze"
2. Harga Blaze: "$9.99 a month" / "or 1,099 Primes." + tombol "Get Blaze" (dua kali)
3. "What's in Blaze" — tiga blok (no ads; larger drawings; shop and earn)
4. "Everything in Blaze" — empat grup (up the limits; more space; go extra; collab more)
5. Penutup "Ready for more?" / "Get Blaze"
6. Footer marketing

### Blog (blog.html)
1. Header publik + H1 "ClearLedger Prime's Blog" + intro
2. Filter: All, Releases, Partnerships, PrimeShoutOut, Contests, ArtEvents, Community, Tips&Tricks, PrimeTalks, ConceptArt, Animation, GameDev, Collaboration
3. Tiga postingan pertama (lihat §7)
4. Footer marketing

### Contact (contact.html)
1. Header publik + H1 "How can we help?"
2. Dua kartu: "Sales — Contact sales" dan "General inquiries — Get in touch" (TIDAK ada form)
3. "Follow us on social media to see great art and the latest news!" + ikon Chatroom, Snapgram, Chirper, Skyline, Facespace, Tubeview, Linkwork
4. Footer marketing + "Try ClearLedger Prime with others for free … Get started"

### Careers (careers.html)
1. Header publik + hero "JOIN US / and transform the art world into a vibrant, collaborative community" + peran unggulan "Startup Data Scientist" + "See All open roles"
2. "Note from founders"
3. "ClearLedger Prime culture", "Vision statement and values", "Benefits", "Meet the team", "Hiring process" (6 langkah)
4. "Job offers": hanya "Startup Data Scientist — Data — Remote / Northmere — FT"
5. "Don't see your role? Apply anyway / Say Hi!"
6. Footer marketing

### Features (features.html)
1. Header publik + hero "MAKE ART / with ClearLedger Prime brushes that feel like paint" + tombol "Start drawing free", "Join an Art Jam"
2. "5M+ artists draw on ClearLedger Prime."
3. Set brush (01 General … 08 Your brushes and creator packs)
4. "Shortcuts worth learning first" (B Brush, N Pixel Pencil, Shift+click straight line, H flip view)
5. "How to start" (5 langkah)
6. "What you can make"
7. "Good to know" ("ClearLedger Prime has no symmetry tool yet."; belum ada layer groups/masks/animation timeline)
8. Batas plan gratis (lihat §7)
9. Footer marketing

### Draw Together (draw-together.html)
1. Header publik + hero "DRAW TOGETHER / with friends" + teks free in browser
2. "Drawing together is free on the Spark plan, and Blaze is an optional paid plan… ClearLedger Prime has no generative AI tools"
3. "Painted together, live" — 4 sesi live (lihat §7)
4. Akun "for people aged 13 and over"
5. Footer marketing

### Education (education.html)
1. Header publik + H1 "The collaborative drawing app for schools" + tombol "Book a demo"
2. "How schools use ClearLedger Prime in the classroom" (4 penggunaan)
3. "Made by students in ClearLedger Prime"
4. "The collaborative drawing app loved by 5M+ artists"
5. Tabel perbandingan ClearLedger Prime vs ClearLedger Prime for EDU
6. "Built for student safety" (COPPA)
7. FAQ (terlipat, tidak dibuka)
8. Satu elemen video "Unable to play media." — replika sebagai panel berlabel (BUKAN tag video)
9. Footer marketing

### Marketplace (marketplace.html)
1. Header publik + heading "Marketplace" + "Want to publish your own brush pack to ClearLedger Prime? Read our guide"
2. Pencarian "Search brushes..."
3. 7 brush pack (lihat §7)
4. Footer marketing

### Error /d/about (about-error.html)
1. Shell editor gambar + "Oops, there's nothing here / It seems that either this document does no longer exist, or you don't have permission to view it." + tombol "Return to dashboard"
2. TIDAK ada konten About perusahaan di halaman ini

## 7. PER SECTION

### 7.1 Homepage — Hero
- H1 (verbatim): "Draw together"
- Subtext (verbatim): "Create on a shared canvas, in real time. ClearLedger Prime is a drawing platform for artists and teams who want to sketch, collaborate, and grow together."
- Tombol/link: "Start drawing", "My boards", "For Education".

### 7.2 Homepage — Art Jams
- Heading: "Draw with others in Art Jams"
- Kartu live (verbatim, contoh): "random composition challenge! LIVE 8 FEATURED Ends in 3d", "Draw my OC Shroom LIVE 2 Ends in 2d"
- Teks: "Collaborate with other artists on one canvas in real time", link "View all live jams".

### 7.3 Homepage — Upcoming Art Jams
- Heading: "Upcoming Art Jams"
- Kartu (verbatim, contoh): "Simon's awesome birthday party 192 LOBBY Starts in 8mo", "Pre-Christmas jam! 🎄 150 Starts in 7d"
- Teks: "Have something in mind? Schedule your own and gather an audience", tombol "Create New Art Jam".

### 7.4 Homepage — Remix / Artspaces
- Heading: "Join in the challenges, remix the work!" (kartu Remix; isi tiap kartu tidak tercatat lengkap).
- Heading: "Discover Artspaces to join"
- Kartu Artspace (verbatim): "diligent students … 9,307 members | 155 Online", "Official ClearLedger Prime Artspace … 8,380 members | 172 Online", "[🎃] BLOCKLANDIAS … 10,723 members | 137 Online"
- Teks: "Your next collab is out there", link "View all Artspaces", tombol "Create Artspace".

### 7.5 Homepage — Featured Works / Discover / Made with ClearLedger Prime
- Heading: "Featured Works" (isi karya tidak tercatat lengkap — panel placeholder berlabel).
- Heading: "Discover" (galeri publik; gambar asli diganti panel placeholder berlabel; kartu galeri menampilkan spinner loading melingkar saat load — busur putih di kartu gelap).
- Penutup (verbatim): "Made with ClearLedger Prime" — "Explore artwork made inside the app, from collaborative jams to solo sketches, all drawn by our community.", tombol "New board".
- Footer: TIDAK ADA footer konvensional dengan kolom link, detail kontak, atau baris copyright yang terlihat di homepage; halaman berakhir di "Made with ClearLedger Prime". Copyright: tidak tercatat.

### 7.6 Pricing
- Judul: "Pricing: Spark and Blaze Plans | ClearLedger Prime"
- Heading (verbatim): "Get more of everything with / Blaze"
- Harga, persis seperti tertulis: "$9.99 a month" / "or 1,099 Primes."
- Tombol: "Get Blaze" (dua kali).
- TIDAK ada toggle bulanan/tahunan yang terlihat. TIDAK ada harga Spark, tabel harga plan gratis, atau matriks perbandingan yang terlihat di halaman ini; "Spark" hanya muncul di judul halaman. TIDAK ada wording free trial yang teramati di halaman ini: tidak tercatat.
- "What's in Blaze" (verbatim, ringkasan): "no ads More screen space — Draw, browse and chat without a single ad, anywhere in ClearLedger Prime."; "larger drawings More layers on 8k canvas — Paint on canvases up to 8192 × 8192 px with up to 200 layers."; "shop and earn Get Primes and do even more — 375 Primes a month to tip artists, buy brush packs and join paid jams."
- "Everything in Blaze": "up the limits — 30 undo steps instead of 15; Up to 200 layers; Unlimited brush presets; Unlimited version history"; "more space — Canvases up to 8192 × 8192 px; 10 GB storage; 500 MB imports; Premium API access"; "go extra — No ads, anywhere in ClearLedger Prime; 375 Primes a month; The Blaze badge next to your name; Change your username weekly"; "collab more — Up to 50 people on a canvas; Up to 5 sessions at once; Video calls and screensharing".
- Penutup: "Ready for more?" / "Get Blaze".

### 7.7 Blog
- Judul: "Blog | ClearLedger Prime". H1: "ClearLedger Prime's Blog".
- Intro (verbatim): "Hey knowledge hunter! Discover the latest content from ClearLedger Prime's creative community, learn about the digital art industry, and make the most of your drawing experience."
- Filter: All, Releases, Partnerships, PrimeShoutOut, Contests, ArtEvents, Community, Tips&Tricks, PrimeTalks, ConceptArt, Animation, GameDev, Collaboration.
- Tiga postingan pertama (verbatim): "ClearLedger Prime: (In)finite Zoom Competition Results — November 25, 2026 · 1 min read"; "ClearLedger Prime Remix Competition - November 2026 — November 16, 2026 · 3 min read"; "Reply to comments - November 2026 — November 9, 2026 · 3 min read".

### 7.8 Contact
- Judul: "Contact Us | ClearLedger Prime". H1: "How can we help?"
- Hanya dua kartu: "Sales — Contact sales" dan "General inquiries — Get in touch".
- TIDAK ada form kontak, alamat email, nomor telepon, atau alamat pos yang terlihat di halaman; kedua tombol tidak diklik.
- Di bawahnya (verbatim): "Follow us on social media to see great art and the latest news!" dengan ikon Chatroom, Snapgram, Chirper, Skyline, Facespace, Tubeview, Linkwork.
- Lalu footer marketing dan "Try ClearLedger Prime with others for free … Get started".

### 7.9 Careers
- Judul: "Careers | ClearLedger Prime". Hero (verbatim): "JOIN US / and transform the art world into a vibrant, collaborative community", peran unggulan "Startup Data Scientist", tombol "See All open roles".
- "Note from founders" (ringkasan): ClearLedger Prime berbasis browser, terinspirasi dari perjalanan Rafe, diluncurkan di Canvas Expo 2020, "Today, over 5 million artists use ClearLedger Prime", bercita-cita menjadi "the shared canvas for Art".
- "Vision statement and values": DREAM BIG; misi "to transform the art world into a vibrant, collaborative community. By 2026, we aim to be the leading platform for art collaboration…", nilai "Aims Big, Passionate, Resourceful, Team First, Customer Obsessed".
- "Benefits" (verbatim, ringkasan): "Competitive Salary & Equity", "Unlimited Vacation", sepenuhnya remote, offsite global/regional, dll. — tanpa jumlah.
- "Meet the team" (nama/lokasi, contoh): Mira — Valmarin, Northmere, Design; Dorian — Eastholm, CEO.
- "Hiring process": 01 Application; 02 Culture Interview, 45 minutes; 03 Technical Interview, 60 minutes; 04 Team Interview, 60 Minutes; 05 ClearLedger Prime Ignite Day, paid day of work; 06 Offer.
- "Job offers": hanya satu peran tercantum — "Startup Data Scientist — Data — Remote / Northmere — FT". TIDAK ada angka gaji yang ditampilkan.
- "Don't see your role? Apply anyway / Say Hi!"

### 7.10 Features
- Judul: "ClearLedger Prime Features: Brushes, Drawing Tools and Art Jams". Hero (verbatim): "MAKE ART / with ClearLedger Prime brushes that feel like paint"; "Pressure-sensitive brushes, real painting tools and layers, on a canvas your friends can join. Free, in your browser." Tombol: "Start drawing free", "Join an Art Jam".
- "5M+ artists draw on ClearLedger Prime."
- Set brush: 01 General … 08 Your brushes and creator packs (nama tiap set di antaranya tidak tercatat lengkap).
- "Shortcuts worth learning first" (verbatim): B Brush, N Pixel Pencil, Shift+click straight line, H flip view.
- "How to start": 1 Create a free account; 2 Open a canvas; 3 Pick a brush; 4 Invite friends, or join a jam; 5 Keep what you made.
- "Good to know" (verbatim): "ClearLedger Prime has no symmetry tool yet."; belum ada layer groups/masks/animation timeline.
- Batas plan gratis yang dinyatakan di sini (verbatim): "Up to 60 layers on the free plan, with 16 blend modes"; "up to 30 artists per canvas on the free plan, 50 on Blaze"; "Save your own brush presets (3 on the free plan, unlimited on Blaze)".

### 7.11 Draw Together
- Judul: "Draw Together with Friends Online – Sketchpal.example is now ClearLedger Prime". Hero (verbatim): "DRAW TOGETHER / with friends"; "Open a canvas, send your friends the link, and paint the same picture at the same time while you talk over voice chat. Free, in your browser."
- "Drawing together is free on the Spark plan, and Blaze is an optional paid plan… ClearLedger Prime has no generative AI tools".
- "Painted together, live" (verbatim): "404 artists · Into The Rabbit Hole; 151 artists · BENTO TRAIN; 120 artists · DOWN UNDAH; 90 artists · Deep Sea Expedition".
- Akun "for people aged 13 and over".

### 7.12 Education
- Judul: "ClearLedger Prime for Education: Drawing App & Classroom Whiteboard". H1: "The collaborative drawing app for schools"; "Real-time drawing and an online whiteboard for your classroom, in a private space made for your students." Tombol: "Book a demo".
- "How schools use ClearLedger Prime in the classroom": Live digital art classes; Online Whiteboard activities; Group projects; Presentations and screen sharing.
- "Made by students in ClearLedger Prime" (karya tidak tercatat lengkap — panel placeholder berlabel).
- "The collaborative drawing app loved by 5M+ artists".
- Tabel perbandingan ClearLedger Prime vs ClearLedger Prime for EDU (verbatim): "Extra payments: In-app purchases / No extra payments"; "Ads Free: Ads in Editor / 100% Ad-Free"; "Customer Support: Only community / Dedicated Support"; "Features: Pay to upgrade / All Blaze features".
- "Built for student safety" (COPPA).
- Item FAQ (terlipat, tidak dibuka — jawaban tidak tercatat).
- Video: satu elemen video di /education saat load pertama, ditampilkan sebagai "Video 'Unable to play media.'" dalam keadaan disabled; tidak ada tombol play, autoplay, atau durasi yang teramati, dan video tidak diputar. Replika sebagai panel berlabel (BUKAN tag `<video>`).

### 7.13 Marketplace
- Heading: "Marketplace"; "Want to publish your own brush pack to ClearLedger Prime? Read our guide"; pencarian "Search brushes...".
- Brush pack yang ditampilkan (7; angka hanya angka + ikon api, tanpa kata mata uang): "Alikewise Poorman's — Free — Alikewise"; "Alikewise KiraKira — 200 — Alikewise"; "Alikewise Duality — 400 — Alikewise"; "55515's Stencils — Free — 55515 (Hiatus)"; "55515's Personal — 444 — 55515 (Hiatus)"; "Orb's Brush Pack — Free — orbit_orb"; "Wynn's Brush Pack — 525 — Wynn".

### 7.14 Error /d/about
- URL: https://clearledgerprime.example (redirect dari https://clearledgerprime.example).
- Shell editor gambar dengan (verbatim): "Oops, there's nothing here / It seems that either this document does no longer exist, or you don't have permission to view it.", tombol "Return to dashboard".
- TIDAK ada konten About perusahaan yang ditemukan di URL itu.

### 7.15 Harga / mata uang di semua halaman yang dibuka
- Pricing: "$9.99 a month" (Blaze); "or 1,099 Primes."; "375 Primes a month". TIDAK ada kode mata uang yang tertulis di situs, jadi tidak ditambahkan di sini. JANGAN tulis "USD" di build manapun.
- Marketplace: "Free" (×3); "200", "400", "444", "525" (angka + ikon api, tidak ada kata mata uang yang terlihat).
- Features / Draw Together / Education: tidak ada angka uang lain; hanya batas plan gratis (60 layers, 30 artists gratis / 50 di Blaze, 3 brush preset gratis). "5M+ artists" / "over 5 million artists" adalah jumlah pengguna, bukan uang.
- Careers: tidak ada angka gaji atau bayaran; hanya kata "Competitive Salary & Equity" dan opsi saham, tanpa jumlah. Tidak ada angka uang lain yang teramati.

## 8. KOMPONEN & INTERAKSI

- Menu Product (dropdown header): Overview, Pricing, Draw Together, Paint Online, Drawing Chat, Netbook Drawing, Compare Apps, Releases. Menu Community dan Resources tidak dibuka: tidak tercatat.
- Filter Blog (14 kategori): tidak diklik saat observasi; di replika hanya status aktif visual.
- Pencarian Marketplace ("Search brushes...") dan pencarian header app ("Search..."): tidak dipakai saat observasi; di replika tidak berfungsi (input berlabel).
- FAQ di /features, /education, /draw-together: disclosure terlipat, tidak dibuka; di replika tampil sebagai judul terlipat dengan jawaban "tidak tercatat".
- Tombol "Contact sales" / "Get in touch" (/contact), "Book a demo" (/education), "Get Blaze" (/pricing), "Start drawing", "Join an Art Jam", "See All open roles", widget chat: tidak diklik; tujuan/form di baliknya tidak tercatat; di replika sebagai tautan/tombol berlabel, tidak berfungsi.
- Widget chat hitam kecil (ikon gelembung chat, tanpa teks) ada di pojok kiri bawah di semua halaman; tidak dibuka.
- Kartu Art Jam, galeri, dan hero Features statis di screenshot yang diambil; gerakan, hover, atau efek scroll apa pun tidak diukur.
- Loader: TIDAK ada preloader bermerek (logo/teks/persentase) yang teramati. Saat load pertama beberapa halaman (/pricing, /blog, /about, /draw-together) sempat menampilkan layar gelap kosong sebentar sebelum konten muncul. Di homepage, kartu galeri menampilkan spinner loading melingkar (busur putih di kartu gelap) dan banyak gambar dilaporkan masih loading. Durasi: tidak tercatat — tidak ada durasi loader yang diukur.
- Video: satu elemen video di /education ("Unable to play media.", disabled, tidak diputar); tidak ada elemen video, tombol play, atau autoplay yang teramati di halaman lain. Durasi: tidak tercatat.
- Cookie banner / pop-up / modal / form: TIDAK ada yang teramati di halaman mana pun yang dibuka: tidak ada banner cookie/consent, tidak ada pop-up, tidak ada modal. Tidak ada form yang terlihat di /contact.
- Foto asli diganti panel placeholder berlabel (foto berhak cipta tidak disalin).

### §8A: Animasi / gerakan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Kartu Art Jam homepage (live) — perubahan status/jumlah | Load halaman / waktu | Kartu statis di screenshot yang diambil; gerakan apa pun tidak diukur | tidak tercatat | B |
| 2 | Grid galeri Discover / Featured Works homepage | Load halaman / scroll | Grid statis di screenshot yang diambil; gerakan apa pun tidak diukur | tidak tercatat | B |
| 3 | Hero Features — tombol shortcut mengambang (B/N/H) dan label kursor (Ari/Mika/Mo) | Load halaman | Statis di screenshot yang diambil; gerakan apa pun tidak diukur | tidak tercatat | B |
| 4 | Layar gelap kosong sebentar saat load pertama (/pricing, /blog, /about, /draw-together) | Load halaman | Layar gelap kosong tampil sebentar sebelum konten muncul; bukan preloader bermerek | tidak tercatat | V |
| 5 | Spinner loading melingkar pada kartu galeri homepage (busur putih di kartu gelap) | Load halaman | Spinner tampil saat gambar kartu masih loading | 0.5s / 1s linear infinite (rotating — dua varian spinner di CSS: 80px = 0.5s, 72px/3.6rem = 1s; varian kartu galeri tidak tercatat) | V |
| 6 | Filter Blog (All, Releases, Partnerships, PrimeShoutOut, Contests, ArtEvents, Community, Tips&Tricks, PrimeTalks, ConceptArt, Animation, GameDev, Collaboration) | Klik filter | Mengubah daftar postingan yang ditampilkan | tidak tercatat | B |
| 7 | Pencarian Marketplace ("Search brushes...") dan pencarian header app ("Search...") | Ketik / kirim pencarian | Mengubah hasil yang ditampilkan | tidak tercatat | B |
| 8 | FAQ disclosure di /features, /education, /draw-together | Klik item FAQ | Membuka/menutup jawaban | tidak tercatat | B |
| 9 | Menu Product dropdown header (Overview, Pricing, Draw Together, Paint Online, Drawing Chat, Netbook Drawing, Compare Apps, Releases) | Klik menu Product | Menu dropdown terbuka menampilkan isi menu | tidak tercatat | B |
| 10 | Efek hover / efek scroll pada kontrol dan kartu | Hover / scroll | Tidak diuji saat observasi | tidak tercatat | B |
| 11 | Widget chat hitam kecil di pojok kiri bawah | Klik ikon gelembung chat | Membuka widget chat | tidak tercatat | B |
| 12 | Marquee / carousel / kata berputar / counter animasi | Scroll / load halaman | Tidak ada marquee, carousel, kata berputar, atau counter animasi yang teramati | tidak tercatat | X |
| 13 | Video autoplay / pemutaran video | Load halaman / klik play | Satu elemen video di /education tampil "Unable to play media." (disabled, tidak diputar); tidak ada autoplay atau tombol play yang teramati | tidak tercatat | X |
| 14 | Cookie banner / pop-up / modal | Load halaman | Tidak ada cookie banner, pop-up, atau modal yang teramati | tidak tercatat | X |

Terdokumentasi: 2 gerakan. Belum teramati: 12 gerakan/elemen.

## 9. ALUR

- **Jelajah situs:** header app (dashboard) / header publik → Homepage / Pricing / Blog / Contact / Careers / Features / Draw Together / Education / Marketplace / error /d/about (via /about).
- **Filter Blog:** klik filter → daftar postingan berubah (tidak diklik saat observasi).
- **Pencarian Marketplace:** ketik → hasil berubah (tidak dipakai saat observasi).
- **FAQ:** klik item → jawaban terbuka (tidak dibuka saat observasi).
- **Tombol "Get Blaze" / "Contact sales" / "Get in touch" / "Book a demo" / "Start drawing" / "See All open roles":** tujuan/form di baliknya tidak tercatat (tidak diklik).
- Tidak ada alur keranjang/checkout/pembelian yang teramati. Tidak ada form yang diisi/dikirim saat observasi.

## 10. RESPONSIF

- Observasi hanya desktop (Environment 1). Layout mobile/tablet TIDAK terverifikasi — jangan ditebak.
- Replika memakai layout responsif dasar (kolom menumpuk di layar sempit) sebagai pilihan build, bukan sebagai fakta teramati.

## 11. YANG TIDAK ADA

- Tidak ada homepage publik saat logout yang teramati (yang teramati adalah dashboard saat login).
- Tidak ada halaman About perusahaan (hanya error /d/about).
- Tidak ada toggle bulanan/tahunan di Pricing; tidak ada harga Spark, tabel harga plan gratis, atau matriks perbandingan di halaman Pricing.
- Tidak ada form di /contact (hanya dua kartu "Contact sales" / "Get in touch").
- Tidak ada footer/copyright di homepage (tidak tercatat — jangan tambahkan).
- Tidak ada baris copyright yang tercatat di footer marketing.
- Tidak ada cookie banner/pop-up/modal di halaman mana pun yang dibuka.
- Tidak ada preloader bermerek.
- Tidak ada elemen `<video>` yang diputar; satu-satunya video (/education) tampil "Unable to play media." dan tidak diputar.
- Tidak ada marquee, carousel, kata berputar, atau counter animasi yang teramati.
- Tidak ada angka gaji di Careers; tidak ada alamat email, nomor telepon, atau alamat pos di /contact.
- Tidak ada kata "USD" di situs (harga hanya "$"); jangan tulis "USD" di build.

## 12. YANG BELUM PASTI

- **CAVEAT BESAR — homepage publik saat logout belum teramati** (profil sudah sign-in; homepage yang teramati adalah dashboard aplikasi login). Replika homepage dibangun dari dashboard yang teramati itu.
- **CAVEAT BESAR — /about redirect ke /d/about yang menampilkan error "Oops, there's nothing here"** (bukan halaman About). Latar belakang perusahaan justru ada di /careers ("Note from founders").
- **Pricing:** hanya Blaze "$9.99 a month" / "or 1,099 Primes." yang teramati; TIDAK ada toggle bulanan/tahunan; harga Spark tidak ada di halaman pricing (plan gratis Spark dijelaskan di /features dan /draw-together).
- **Batas plan gratis:** 60 layers / 30 artist per kanvas / 3 brush preset; Blaze: 200 layers, kanvas 8192×8192, 375 Primes/bulan, 50 orang per kanvas.
- **Satu elemen video di /education "Unable to play media."** (tidak diputar) — replika sebagai panel berlabel.
- **TIDAK ada cookie banner/pop-up/modal; TIDAK ada form di /contact** (hanya dua kartu "Contact sales" / "Get in touch").
- **TIDAK ada footer/copyright di homepage** (tidak tercatat — jangan tambahkan).
- **TIDAK ada animasi yang terverifikasi** (Art Jam cards, galeri, hero Features statis di screenshot).
- Layout mobile/tablet dan perilaku responsif apa pun.
- Halaman About khusus (hanya error /d/about yang ditemukan).
- Tujuan dan form di balik "Contact sales", "Get in touch", "Book a demo", "Get Blaze", "Start drawing", "Join an Art Jam", "See All open roles", dan widget chat — tidak ada yang diklik.
- Menu header Community dan Resources; halaman Paint Online, Drawing Chat, Netbook Drawing, Compare Apps, dan Releases; postingan blog individual; link footer Help Center, Privacy policy, Terms, dan lainnya.
- Postingan blog di luar tiga pertama yang ditampilkan; footer/copyright homepage lengkap (tidak ada footer yang terlihat di homepage).
- Jawaban FAQ, pemutaran/durasi video, durasi loader, dan timing animasi hover/scroll apa pun.
- Apa pun di balik sign-in (boards, editor, pengaturan akun) di luar halaman error /d/about.
- Nama tiap set brush 01–08 di /features (hanya 01 General dan 08 Your brushes and creator packs yang tercatat); isi tiap kartu Remix dan karya Featured Works / "Made by students in ClearLedger Prime" (tidak tercatat lengkap).
- Nama font persis; hex persis; lebar container persis; ukuran font/line-height persis.
