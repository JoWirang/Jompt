# Spesifikasi Replika — Vectora Co (#96)

- **URL:** https://vectoraco.example
- **JENIS SITUS:** Company profile / studio multi-halaman (digital studio & branding)
- **Tanggal observasi:** 26 Nov 2026, 07:37–07:45 UTC (observasi visual live Agot; desktop, viewport 1919×998)
- **Catatan:** hex adalah perkiraan visual.
- **Sumber:** laporan inspeksi visual batch 20 (`inspeksi-visual-batch20-2026-11-26.md`), bagian Vectora Co. Tidak ada pembukaan situs asli, tidak ada fetch web, tidak ada karangan. Yang tidak terverifikasi ditulis "tidak tercatat".

## 1. IDENTITAS

- **Nama situs:** Vectora Co (vectoraco.example)
- **URL:** https://vectoraco.example
- **Judul homepage:** "vectoraco.example | We make cool shit that performs."
- **JENIS SITUS:** Company profile / studio multi-halaman — digital studio & branding powerhouse
- **Tanggal observasi:** 26 Nov 2026
- **Sifat konten:** sebagian besar statis; konten dinamis yang teramati: jumlah "Online" live (berubah 4–7), nama klien pada heading "Trusted by [klien]" yang berubah, kursor pengunjung lain yang muncul, dan timer berjalan pada halaman 404. Bahasa: Inggris. Mode gelap/terang: ada toggle "HUMAN / MACHINE" (perilakunya tidak tercatat — tidak diklik).
- **Harga:** TIDAK ADA angka uang sama sekali di situs. Tidak ada halaman pricing, tidak ada matriks harga, tidak ada gaji, fee, atau contoh harga di halaman mana pun yang dibuka. Pencarian teks "$" di homepage tidak menghasilkan apa pun. Jangan karang harga.

## 2. PETA SITUS

Situs BANYAK HALAMAN.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://vectoraco.example | logo / Home |
| Services | https://vectoraco.example | header "Services" (juga tujuan redirect /about) |
| Showcase | https://vectoraco.example | header "Showcase (26)" |
| People | https://vectoraco.example | header "People" (juga tujuan redirect /careers) |
| Blog | https://vectoraco.example | header "Blog (30)" |
| Lab | https://vectoraco.example | header "Lab" |
| Contact | https://vectoraco.example | tombol "Contact Us" / footer |
| 404 kustom | dipakai untuk /pricing (dan URL yang tidak ada) | URL langsung (tidak ada tautan Pricing di header/footer) |
| Vectora Co Ventures | https://vectoraco.example (eksternal, terbuka di tab baru) | footer "Ventures (opens in a new tab)", Services "Get More Info →" |

- **TIDAK ADA halaman pricing:** /pricing = 404 kustom. JANGAN buat pricing.html.
- **TIDAK ADA halaman /about terpisah:** /about redirect ke /services. JANGAN buat about.html.
- **TIDAK ADA halaman /careers terpisah:** /careers redirect ke /people. JANGAN buat careers.html.
- **Halaman case-study individual tidak dibuka:** hanya indeks Showcase yang dicek. JANGAN buat halaman case individual karangan — kartu proyek di replika menaut ke "#" berlabel.
- **Artikel Blog individual tidak dibuka; profil People individual tidak dibuka; link "SOURCE" Lab tidak dibuka.** Di replika, tautan-tautan itu memakai "#" berlabel.
- **Situs Ventures tidak dibuka:** hanya href-nya yang terverifikasi (https://vectoraco.example). Di replika, tautan itu memakai href asli dengan label "(opens in a new tab)".
- **Halaman utama yang direplika:** index (homepage), services, showcase, people, blog, lab, contact, not-found.

## 3. PALET WARNA

Hex adalah perkiraan visual.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam (latar utama) | #000000 | latar viewport saat load dan latar utama situs (teramati: viewport tampak hitam) |
| Hitam pekat (scene malam) | #0A0A0A | latar scene ruang 3D malam (perkiraan visual) |
| Putih / teks utama | #FFFFFF | teks utama, judul |
| Abu-abu teks sekunder | #9CA3AF | teks sekunder, meta (perkiraan visual) |
| Abu-abu garis | #2A2A2A | garis pemisah, border (perkiraan visual) |
| Abu-abu muda (panel placeholder) | #1A1A1A | panel placeholder foto/scene 3D (pilihan build gelap, bukan warna asli) |
| Merah (indikator REC / Online) | #FF0000 | titik "● REC" di 404 dan titik "● Online" (perkiraan visual) |
| Hijau (indikator online) | #22C55E | titik "● Online" — warna persis tidak tercatat; dipakai hijau sebagai pilihan build |

- Tema keseluruhan: gelap/hitam, teks putih — situs studio dengan scene 3D ruang malam layar penuh.
- Warna aksen persis tidak tercatat — tidak tercatat.

## 4. TIPOGRAFI

- **Font:** sans-serif grotesque (nama font persis tidak tercatat — tidak tercatat).
- **Berat:** judul hero sangat besar, tebal (teramati); isi regular; label kecil regular–medium. Jangan dibuat extra-bold di luar yang teramati.
- **H1 homepage:** "A digital studio & branding powerhouse making cool shit that performs" — kata "making cool shit that performs" ditampilkan sangat besar (teramati di screenshot).
- **H1 Services:** "Services"
- **H1 Showcase:** "Showcase"
- **H1 People:** "People"
- **H1 Blog:** "Blog"
- **H1 Lab:** "Lab" (di judul halaman; halaman hampir tanpa teks HTML)
- **H1 Contact:** "Contact us"
- **H1 404:** "ERROR - 404"
- **Alignment:** umumnya rata kiri; hero rata kiri (teramati).

## 5. LAYOUT UMUM

- Layout full-bleed untuk scene 3D layar penuh; konten teks dalam container (lebar maksimum persis tidak tercatat — tidak tercatat).
- Header satu baris: logo kiri, menu tengah, tombol "Turn music on" dan "Contact Us" kanan, indikator "● Online (5)".
- Toggle tetap di bawah: "HUMAN / MACHINE".
- Footer: grafis besar "BSMNT.26", kolom tautan, blok newsletter, deret sosial, baris copyright.
- Garis pemisah tipis antar-section (nilai persis tidak tercatat).
- Layout mobile/tablet tidak terverifikasi (hanya desktop).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (index.html)
1. Header/nav (logo "Vectora Co.", Home, Services, Showcase (26), People, Blog (30), Lab, tombol "Turn music on", tombol "Contact Us", "● Online (5)", tooltip "Press [/] to chat") + toggle tetap bawah "HUMAN / MACHINE"
2. Hero — H1 + subtext (tanpa tombol CTA hero) di atas scene ruang 3D layar penuh
3. "Trusted by" — heading "Trusted by Together.ai" (nama klien berubah) + grid 40 logo
4. "Featured Projects" — 4 kartu + tombol "View more" di tiap kartu + tombol "View all Projects"
5. Capabilities — heading "We're here to create the extraordinary." + subheading + 4 kolom
6. Contact — heading "Let's make an impact together." + link hello@vectoraco.example
7. Footer — grafis "BSMNT.26", tautan, newsletter, sosial, copyright

### Services (services.html)
1. Header/nav + toggle "HUMAN / MACHINE"
2. H1 "Services" + intro + scene ruang 3D (ruang tamu malam, orang di sofa)
3. Empat kolom layanan (sama seperti Capabilities homepage)
4. Kutipan Guillermo Rauch (CEO Vercel)
5. Awards — "x32" (32 entri)
6. Vectora Co Ventures — "Get More Info →"
7. Footer

### Showcase (showcase.html)
1. Header/nav + toggle "HUMAN / MACHINE"
2. H1 "Showcase" + "26" + toggle Grid/Rows (Grid terpilih) + filter kategori
3. Scene rak 3D di atas grid
4. Grid 26 proyek
5. Footer

### People (people.html)
1. Header/nav + toggle "HUMAN / MACHINE"
2. H1 "People" + intro + scene kantor wireframe putih
3. Nilai (3 nilai)
4. "The Crew — 38" — Management (11), Design (18), Development (9)
5. "Join the Crew" + "Open Positions" (2 terbuka, 9 closed)
6. Footer

### Blog (blog.html)
1. Header/nav + toggle "HUMAN / MACHINE"
2. H1 "Blog" + "30" + kategori + scene ruang tamu (orang membaca "Vectora Co Chronicles" dan seekor pug)
3. Daftar postingan (terbaru dulu)
4. Footer

### Lab (lab.html)
1. Header/nav + toggle "HUMAN / MACHINE"
2. Scene mesin arcade 3D (canvas) dengan daftar item di layar mesin
3. Footer

### Contact (contact.html)
1. Header/nav + toggle "HUMAN / MACHINE"
2. H1 "Contact us" + form (Name, Company, Email required, Budget optional, Message required, tombol "Submit Message ↗")
3. hello@vectoraco.example + sosial
4. Footer

### 404 (not-found.html)
1. Header/nav + toggle "HUMAN / MACHINE"
2. "ERROR - 404", "SECURITY CAM 4870", "● REC", timer berjalan, tombol "GO BACK HOME"
3. Footer

## 7. PER SECTION

### 7.1 Header / nav (semua halaman)

- Logo: "Vectora Co." (kiri).
- Menu (urutan persis): "Home", "Services", "Showcase (26)", "People", "Blog (30)", "Lab".
- Tombol: "Turn music on" (audio, bukan video; tidak diklik saat observasi), "Contact Us".
- Indikator: "● Online (5)" — jumlah berubah live (4, 5, 6, 7 teramati).
- Tooltip: "Press [/] to chat" (chat tidak dibuka saat observasi).
- Toggle tetap di bawah: "HUMAN / MACHINE" (mode "MACHINE" tidak tercatat — tidak diklik).
- Overlay contact site-wide ada di DOM setiap halaman: "CONTACT US / CLOSE / SEND MESSAGE →" (tidak dibuka — tidak ada tombol "Contact Us" yang diklik saat observasi).

### 7.2 Hero homepage

- H1: "A digital studio & branding powerhouse making cool shit that performs" (kata "making cool shit that performs" ditampilkan sangat besar).
- Subtext, verbatim: "We partner with the world’s most ambitious startups, scale-ups and brands to unlock their true potential and growth through the convergence of creativity, design, and technology."
- TIDAK ada tombol CTA hero yang teramati.
- Hero adalah scene ruang 3D layar penuh: orang di sofa, laptop, poster, tanaman, jendela malam. Citra bergerak di situs adalah canvas/3D, bukan elemen video.

### 7.3 Trusted by (homepage)

- Heading terbaca "Trusted by Together.ai" di tampilan yang tertangkap — nama klien berubah (nama klien lain tidak tercatat satu per satu; yang terverifikasi sebagai nama yang tampil adalah "Together.ai").
- Grid 40 logo (nama-nama berikut terverifikasi sebagai isi grid): SpaceX AI, X, Vercel, Next.js, Linear, Cursor, Scale, World Labs, Eleven Labs, Mintlify, Harvey, Baseten, Together.ai, Black Forest Labs, Profound, Rox, Factory, Until Labs, Modal, Xbow, Krea, Apollo GraphQL, Cal.com, Speakeasy, Graphite, Spiral, Native, Base, Flox, MrBeast, Daylight, EDGLRD, KidSuper, USAvionix, Serval, Latent, General Catalyst, Accel, Greylock, a16z Infra.
- Tile logo ter-highlight saat hover (teramati).

### 7.4 Featured Projects (homepage)

Empat kartu, masing-masing dengan tombol "View more". Judul dan deskripsi verbatim:

1. "Vercel: A Partnership That Keeps Scaling" — "Partnering with Vercel since 2020, we’ve crafted countless touchpoints — from flagship websites to marketing campaigns — shaping the world’s fastest-growing cloud platform."
2. "Next.js Conf: Raising the Bar, Again" — "Two years after the last in-person event, we brought back the conf experience that every Next.js developer has been waiting for."
3. "Cursor: AI-Powered Growth" — "From homepage to brand system, we partnered with Cursor to reimagine their entire digital experience and brand identity."
4. "Scale AI: A Partnership Built for Growth" — "From landing pages to a full website overhaul, we craft digital experiences that support Scale AI's mission to accelerate AI development."

Lalu tombol "View all Projects" (tujuan tidak dibuka saat observasi).

### 7.5 Capabilities (homepage dan Services)

- Heading: "We're here to create the extraordinary."
- Subheading: "No shortcuts, just bold, precision-engineered work that elevates the game & leaves a mark."
- Empat kolom (teks + tag verbatim):

1. "Websites & Features" — "From pre-launch landing pages to complete website redesigns, we create next-generation digital experiences that capture attention and inspire action." Tag: Product Strategy, UX/UI Design, Engineering, 3D & Motion Design.
2. "Visual Branding" — "From lean identities for early startups to comprehensive brand platforms for industry leaders, we craft scalable brand systems that are impossible to ignore." Tag: Visual Identity, Branding Systems.
3. "IRL Experience Design" — "From annual summits to local meetups, we design unforgettable in-real-life events, creating moments that engage audiences and build brand love." Tag: Space Design, Keynote Design, Digital & Interactive.
4. "Marketing Execution" — "From brand to product marketing, we collaborate with marketing teams to create assets that drive awareness, demand, and conversions." Tag: Omni-channel Campaign Content, Growth Experiments, Sales Materials.

### 7.6 Contact (section homepage)

- Heading: "Let's make an impact together."
- Link: "hello@vectoraco.example".
- Tidak ada alamat pos atau nomor telepon yang terlihat.

### 7.7 Footer (semua halaman)

- Grafis besar: "BSMNT.26".
- Tautan: Home, Services, Showcase (26), People, Blog (30), Lab, "Ventures (opens in a new tab)" (href https://vectoraco.example), "Contact Us".
- Teks newsletter, verbatim: "Ready to tap into the Vectora Co vibe? Sign up for our newsletter and stay plugged into all the cool stuff we’re cooking up."
- Field email: "Enter your Email". Tombol: "Roll Me In" (disabled sampai email diisi — tidak diisi saat observasi).
- Sosial: X (Twitter), Instagram, GitHub, LinkedIn.
- Copyright: "© vectoraco.example LLC 2026 all rights reserved".
- Tidak ada alamat pos atau nomor telepon.

### 7.8 Services (services.html)

- H1: "Services".
- Intro, verbatim: "We craft digital experiences and brands that inspire action, turn heads, and bring communities together for companies that move fast, think big, and expect results. From early-stage disruptors to multi-billion-dollar category leaders, we create digital ecosystems that captivate, convert, and scale."
- Scene 3D: ruang tamu malam dengan orang di sofa.
- Empat kolom layanan yang sama seperti §7.5.
- Kutipan, verbatim: "“Vectora Co has shipped some of the fastest and most sophisticated frontend experiences on the web.” — Guillermo Rauch - @rauchg, CEO at Vercel".
- Section "Awards" berjudul "x32" — 32 entri tercantum. Dua contoh yang terverifikasi: "Awwwards Developer Award — USAvionix — September 9, 2026" dan "Awwwards Site of the Day — vectoraco.example 2025 — April 25, 2025". 30 entri lainnya tidak tercatat satu per satu.
- "Vectora Co Ventures — An early-stage venture studio incubating and investing in disruptive companies at their earliest stages. Get More Info →" (tujuan tidak dibuka).

### 7.9 Showcase (showcase.html)

- H1: "Showcase". Angka: "26".
- Toggle Grid/Rows — Grid terpilih (teramati).
- Filter kategori: "Websites & Features", "Marketing Execution", "Visual Branding", "IRL Experience Design".
- Di atas grid ada scene rak 3D.
- Grid mencantumkan semua 26 proyek (judul persis):
  1. Vercel: A Partnership That Keeps Scaling
  2. Next.js Conf: Raising the Bar, Again
  3. Cursor: AI-Powered Growth
  4. Scale AI: A Partnership Built for Growth
  5. ElevenLabs: Visual rebrand for the voice of AI
  6. MrBeast: Built to Handle the Beast
  7. World Labs: A New Dimension of AI
  8. Profound: Fueling Growth Together
  9. Harvey: From Seed to Series D
  10. Daylight: Simplicity in Motion
  11. Mintlify: Documentation, Reimagined
  12. Until Labs: A Healthcare-First Rebrand
  13. Vercel Ship: A Home for Innovation
  14. Factory: Precision in the Age of Autonomy
  15. Baseten: When Brand Meets Business
  16. Geist: Strengthening Vercel’s Visual Identity
  17. Black Forest Labs: Raising the Bar for Visual AI
  18. EDGLRD: Where Chaos Shapes Icons
  19. Speakeasy: On-Site, On-Point, Built to Scale
  20. Rox: Designed to Drive Growth
  21. Apollo: A Brand Built for Liftoff
  22. KidSuper: Breaking the Norm
  23. Vectora Co Chronicles: The Internet Needs You
  24. Cal.com: Time Well Spent
  25. Trunk.io: Rolling Out a New Standard
  26. Ranboo: One Merch Drop at a Time
- Kategori per proyek tidak tercatat — filter di replika hanya mengganti status aktif tombol (lihat §8).
- Halaman case-study individual tidak dibuka.

### 7.10 People (people.html)

- H1: "People".
- Intro, verbatim: "We’re creating a space where creatives truly belong. Where arts and crafts are part of everyday life, and where enthusiasts can create without limits. By merging content and technology, we’re pushing the boundaries of what’s possible to shape the future of the web."
- Scene 3D: kantor wireframe putih.
- Nilai: "Fueled by Passion", "Push Together as a Team", "Improve by 1% Every Day".
- "The Crew — 38", dikelompokkan: Management (11 orang, termasuk "Facundo Santana — Co-Founder" dan "Jose Rago — Co-Founder"), Design (18), Development (9). Nama anggota lain tidak tercatat — tidak dibuka profil individual.
- "Join the Crew" — teks, verbatim: "If you're passionate enough to help shape one of the best creative studios in the world, and you never settle when faced with new challenges, you might just belong here…"
- "Open Positions" (Role / Type / Location). 11 peran tercantum; hanya 2 terbuka dengan "Apply Now":
  - "Visual Designer — Design — Argentina (Remote)" (terbuka)
  - "Frontend Developer — Development — Remote" (terbuka)
  - 9 lainnya bertanda "(closed)": Brand Strategist, Creative Director, Integrated Producer, Marketing Manager, 3D Designer, Art Director, Motion Designer, Sr. Brand Designer, Creative Developer.
- Tidak ada gaji yang ditampilkan untuk peran mana pun.

### 7.11 Blog (blog.html)

- H1: "Blog". Angka: "30".
- Kategori: 3D, Case Study, Design, Development, Laboratory, Typeface.
- Scene 3D: ruang tamu dengan orang membaca "Vectora Co Chronicles" dan seekor pug.
- Postingan terbaru (judul, kategori, tanggal — verbatim):
  1. "Building a brand with no fluff (real thoughts included)" — Case Study — November 25, 2026
  2. "From Experiment to Framework: The Road to xmcp v1" — Development — August 25, 2026
  3. "The Making of Shader Lab" — Development / Laboratory — May 1, 2026
- Postingan lama yang terverifikasi:
  4. "Rox: Rebuilding the Digital Presence of a Top-100 AI Company" — November 26, 2025
  5. "Serving Millions of Users on the New MrBeast Storefront" — October 21, 2022
- 25 postingan lainnya tidak tercatat satu per satu (total 30). Artikel individual tidak dibuka.

### 7.12 Lab (lab.html)

- H1 "Lab" di judul halaman; halaman adalah scene mesin arcade 3D yang di-render di canvas, hampir tanpa teks HTML.
- Yang terlihat di layar mesin (di-render canvas, bukan HTML), masing-masing dengan "SOURCE":
  - "3D WIREFRAME REVEAL"
  - "BUNKER SCENE"
  - "CAMERA RAIL"
  - "CARPENTER SCENE"
  - "CD REFLECTIONS"
  - "CIRCULAR FOG SHADER"
  - "COLLISION LIGHTNING"
  - Plus satu baris lagi yang sebagian terlihat (teks tidak terbaca) dan logo "b.".
- Link "SOURCE" tidak dibuka saat observasi.

### 7.13 Contact (contact.html)

- Judul halaman: "Contact Us | vectoraco.example". H1: "Contact us".
- ADA form, tidak diisi/dikirim saat observasi. Field (urutan teramati): "Name", "Company", "Email" (required), "Budget (optional)", "Message" (required). Tombol: "Submit Message ↗".
- Overlay contact site-wide memakai teks yang sama: "CONTACT US / CLOSE / SEND MESSAGE →".
- Ditampilkan juga: "hello@vectoraco.example" dan X, Instagram, GitHub, LinkedIn.
- Tidak ada alamat atau nomor telepon.

### 7.14 404 kustom (not-found.html)

- Dipakai untuk /pricing dan URL yang tidak ada.
- Teks: "ERROR - 404", "SECURITY CAM 4870", "● REC", timer berjalan (mis. "00:04:39:42"), tombol "GO BACK HOME".
- Tidak ada plan, harga, mata uang, atau toggle apa pun di halaman ini.

### 7.15 Harga / mata uang

- TIDAK ADA harga, simbol mata uang, dan kode mata uang di homepage, Services, Showcase, People, Blog, Lab, Contact, atau halaman 404.
- Angka non-uang yang benar-benar terlihat: "x32" (Awards), "38" (crew), "26" (Showcase), "30" (Blog), "Online (4–7)" (jumlah pengunjung live), "ERROR - 404 / SECURITY CAM 4870" dengan timer berjalan, "Top-100 AI Company" (judul blog), "Improve by 1% Every Day" (nilai), "multi-billion-dollar" (intro Services, tanpa angka), "BSMNT.26" (grafis footer, penanda tahun, bukan harga), dan tanggal award/blog.
- Field "Budget (optional)" di Contact adalah field teks bebas kosong — bukan harga.
- Jangan tulis angka uang, simbol mata uang, atau kode mata uang di build mana pun.

## 8. KOMPONEN & INTERAKSI

- Toggle "HUMAN / MACHINE": tetap di bawah; mode "MACHINE" tidak tercatat (tidak diklik). Di replika tombol mengganti label dan tema visual saja.
- Tombol "Turn music on": audio, bukan video; tidak diklik saat observasi. Di replika tombol mengganti label menjadi "Turn music off" saat diklik (tidak ada audio asli).
- Tooltip "Press [/] to chat": chat tidak dibuka saat observasi. Di replika tombol chat tidak membuka apa pun selain catatan.
- Overlay "Contact Us": ada di DOM setiap halaman ("CONTACT US / CLOSE / SEND MESSAGE →"); tidak dibuka saat observasi. Di replika overlay bisa dibuka dari tombol "Contact Us" dan ditutup dengan "CLOSE".
- Toggle Grid/Rows di Showcase: Grid terpilih (teramati). Di replika toggle mengganti tampilan grid/baris.
- Filter kategori Showcase: opsi "Websites & Features", "Marketing Execution", "Visual Branding", "IRL Experience Design". Kategori per proyek tidak tercatat, jadi di replika filter hanya mengganti status aktif tombol (lihat laporan beda).
- "View more" di tiap kartu Featured Projects dan "View all Projects": tujuan tidak dibuka; replika "#" berlabel.
- "Get More Info →" (Vectora Co Ventures): tujuan tidak dibuka; replika memakai href https://vectoraco.example (hanya href yang terverifikasi).
- Link "SOURCE" Lab, judul Blog, kartu Showcase individual, profil People: tidak dibuka; replika "#" berlabel.
- Newsletter footer: field "Enter your Email", tombol "Roll Me In" disabled sampai email diisi (tidak diisi saat observasi). Di replika tombol aktif setelah email diisi, dan pengiriman hanya menampilkan catatan (tidak ada pengiriman sungguhan).
- Form Contact: tidak diisi/dikirim saat observasi. Di replika form memvalidasi field required dan menampilkan catatan bahwa form tidak dikirim (replika saja).
- Loader: TIDAK ada loader bernama — jangan buat preloader bernama. Yang teramati: viewport hitam dulu kecuali header + toggle "HUMAN / MACHINE", lalu scene 3D ter-render setelah jeda singkat.
- Cookie banner / pop-up / modal saat load: TIDAK ada — jangan buat.
- Video: TIDAK ada elemen video di halaman mana pun yang dibuka; citra bergerak adalah canvas/3D. Di replika TIDAK BOLEH ada tag video — scene diganti panel berlabel.
- Jumlah "Online" live berubah (4–7) dan kursor pengunjung lain muncul (mis. bendera 🇦🇪) — keduanya teramati live.
- Tidak ada marquee, carousel, counter animasi (selain jumlah Online live dan timer 404), atau kata berputar yang teramati.
- Efek hover/scroll lain yang tidak diuji: tidak tercatat.

### §8A: Animasi / gerakan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Scene ruang 3D interaktif layar penuh (homepage, Services, People, Blog, Showcase) | Scroll halaman | Kamera/scene berubah saat halaman di-scroll; Services menampilkan ruang tamu malam dengan orang di sofa, People menampilkan kantor wireframe putih, Blog menampilkan ruang tamu dengan orang membaca "Vectora Co Chronicles" dan seekor pug | tidak tercatat | V |
| 2 | Scene mesin arcade 3D Lab (canvas) | Load halaman | Mesin arcade 3D di-render di canvas dengan daftar item di layar mesin, masing-masing dengan "SOURCE" | tidak tercatat | V |
| 3 | Heading "Trusted by [klien]" — nama klien berubah | Otomatis / interval | Nama klien pada heading berubah (teramati: "Trusted by Together.ai") | tidak tercatat | V |
| 4 | Tile logo "Trusted by" ter-highlight saat hover | Hover pada tile logo | Tile logo ter-highlight saat hover | tidak tercatat | V |
| 5 | Jumlah "Online" live berubah | Otomatis / live | Jumlah pengunjung live berubah (4, 5, 6, 7 teramati) | tidak tercatat | V |
| 6 | Kursor pengunjung lain muncul di halaman | Otomatis / live | Kursor pengunjung lain dengan bendera muncul di atas halaman (mis. bendera 🇦🇪) | tidak tercatat | V |
| 7 | Timer halaman 404 berjalan + indikator "● REC" | Load halaman 404 | Timer berjalan (mis. "00:04:39:42") dan indikator "● REC" tampil | tidak tercatat | V |
| 8 | Scene 3D ter-render setelah viewport hitam saat load pertama | Load halaman | Viewport tampak hitam kecuali header dan toggle "HUMAN / MACHINE", lalu scene 3D layar penuh ter-render setelah jeda singkat | tidak tercatat | V |
| 9 | Mode "MACHINE" (toggle "HUMAN / MACHINE") | Klik toggle "HUMAN / MACHINE" | Perilaku mode "MACHINE" tidak tercatat — toggle tidak diklik saat observasi | 1.4s steps(32,end) (machine-reveal) + 0.18s steps(3,end) (machine-flicker) | B |
| 10 | Tombol "Turn music on" | Klik tombol "Turn music on" | Perilaku audio tidak tercatat — tombol tidak diklik saat observasi | tidak tercatat | B |
| 11 | Chat "Press [/] to chat" | Tekan [/] / klik tooltip chat | Chat tidak dibuka saat observasi | tidak tercatat | B |
| 12 | Overlay "Contact Us" site-wide | Klik tombol "Contact Us" | Overlay "CONTACT US / CLOSE / SEND MESSAGE →" tidak dibuka saat observasi | tidak tercatat | B |
| 13 | Pengiriman form newsletter ("Roll Me In") / form Contact ("Submit Message ↗") | Isi dan kirim form | Form tidak diisi/dikirim saat observasi | tidak tercatat | B |
| 14 | Tujuan "View all Projects" | Klik "View all Projects" | Tujuan tidak dibuka saat observasi | tidak tercatat | B |
| 15 | Tujuan "Get More Info →" (Vectora Co Ventures) | Klik "Get More Info →" | Tujuan tidak dibuka saat observasi (hanya href https://vectoraco.example yang terverifikasi) | tidak tercatat | B |
| 16 | Link "SOURCE" Lab | Klik "SOURCE" | Link tidak dibuka saat observasi | tidak tercatat | B |
| 17 | Halaman proyek Showcase individual / artikel Blog / profil People | Klik kartu / judul / profil | Halaman tidak dibuka saat observasi | tidak tercatat | B |
| 18 | Efek hover / efek scroll lain | Hover / scroll | Tidak diuji saat observasi di luar tile logo "Trusted by" | tidak tercatat | B |
| 19 | Durasi animasi dan durasi loader persis | Load / scroll halaman | Durasi animasi dan durasi jeda render scene 3D tidak diukur saat observasi | tidak tercatat | B |
| 20 | Loader / preloader bernama | Load halaman | Tidak ada teks loader, logo, atau indikator progress yang teramati | tidak tercatat | X |
| 21 | Elemen video | Load halaman | Tidak ada elemen video yang tercantum di struktur halaman mana pun yang dibuka; citra bergerak adalah canvas/3D | tidak tercatat | X |
| 22 | Cookie banner / pop-up / modal saat load | Load halaman | Tidak ada cookie banner yang muncul di halaman mana pun yang dibuka, dan kata "cookie" tidak muncul di teks homepage; tidak ada pop-up atau modal yang muncul saat load | tidak tercatat | X |
| 23 | Marquee / carousel / kata berputar / counter animasi | Scroll / load halaman | Tidak ada marquee, carousel, kata berputar, atau counter animasi yang terverifikasi (selain jumlah Online live dan timer 404) | tidak tercatat | X |

Terdokumentasi: 8 gerakan. Belum teramati: 15 gerakan/elemen.

## 9. ALUR

- **Jelajah situs:** header/footer → Homepage / Services / Showcase / People / Blog / Lab / Contact / 404 untuk /pricing.
- **Redirect:** /about → /services; /careers → /people.
- **Contact:** klik "Contact Us" → overlay "CONTACT US / CLOSE / SEND MESSAGE →" (tidak dibuka saat observasi); halaman /contact → form (Name, Company, Email required, Budget optional, Message required) → "Submit Message ↗" (tidak dikirim saat observasi).
- **Newsletter:** footer → isi "Enter your Email" → tombol "Roll Me In" aktif → klik (tidak dilakukan saat observasi).
- **Showcase:** toggle Grid/Rows → ganti tampilan; filter kategori → saring grid (kategori per proyek tidak tercatat).
- **404:** URL tidak ada (mis. /pricing) → "ERROR - 404" → "GO BACK HOME" → homepage.
- Tidak ada alur keranjang/checkout/pembelian atau sign-in.

## 10. RESPONSIF

- Observasi hanya desktop (viewport 1919×998). Layout mobile/tablet TIDAK terverifikasi — jangan ditebak.
- Replika memakai layout responsif dasar (kolom menumpuk di layar sempit) sebagai pilihan build, bukan sebagai fakta teramati.

## 11. YANG TIDAK ADA

- Tidak ada halaman pricing (TIDAK ADA harga di situs mana pun); /pricing = 404 kustom.
- Tidak ada halaman /about terpisah (/about redirect ke /services); tidak ada halaman /careers terpisah (/careers redirect ke /people).
- Tidak ada tombol CTA hero.
- Tidak ada alamat pos atau nomor telepon di halaman mana pun.
- Tidak ada loader/preloader bernama.
- Tidak ada banner cookie/consent, pop-up, atau modal saat load.
- Tidak ada elemen video.
- Tidak ada marquee, carousel, kata berputar, atau counter animasi (selain jumlah Online live dan timer 404).
- Tidak ada sign-in.
- Tidak ada angka uang, simbol mata uang, atau kode mata uang di halaman mana pun.

## 12. YANG BELUM PASTI & ANOMALI

### Anomali (terverifikasi saat observasi — dicatat jujur)
- TIDAK ada halaman pricing (/pricing = 404 kustom dengan "SECURITY CAM 4870", "● REC", dan timer berjalan).
- /about redirect ke /services; /careers redirect ke /people.
- TIDAK ada cookie banner/pop-up/modal saat load; TIDAK ada loader bernama (viewport hitam dulu, lalu scene 3D ter-render — durasi tidak tercatat).
- TIDAK ada elemen video di halaman mana pun; citra bergerak adalah canvas/3D (scene ruang dan mesin arcade Lab).
- Jumlah "Online" live berubah (4–7) dan kursor pengunjung lain muncul (mis. bendera 🇦🇪).
- Heading "Trusted by [klien]" berubah nama (teramati: "Trusted by Together.ai").
- Footer grafis besar "BSMNT.26"; tombol newsletter "Roll Me In" disabled sampai email diisi.
- Hanya 2 dari 11 peran di People yang terbuka ("Visual Designer" dan "Frontend Developer"); 9 bertanda "(closed)". Tidak ada gaji.
- Awards Services "x32" — hanya 2 dari 32 entri yang terverifikasi satu per satu.

### Yang belum pasti
- Layout mobile/tablet.
- Mode situs "MACHINE" dan tombol "Turn music on" (tidak diklik).
- Chat "Press [/] to chat" (tidak dibuka).
- Overlay "Contact Us" (tidak dibuka; isinya hanya dibaca dari DOM halaman).
- Form newsletter dan form Contact (tidak diisi/dikirim).
- Halaman proyek Showcase individual, artikel Blog, profil People, dan link "SOURCE" Lab (tidak dibuka).
- Situs Ventures di https://vectoraco.example (hanya href-nya yang terverifikasi, isinya tidak dibuka).
- Tujuan "View all Projects" dan "Get More Info →".
- Durasi loader/preloader persis, durasi animasi, dan perilaku video/audio apa pun.
- Nama klien lain pada heading "Trusted by [klien]" di luar "Together.ai"; urutan dan interval pergantian nama.
- 30 entri Awards lainnya; 25 postingan Blog lainnya; nama 36 anggota Crew lainnya.
- Warna aksen dan nama font persis (hex adalah perkiraan visual).
