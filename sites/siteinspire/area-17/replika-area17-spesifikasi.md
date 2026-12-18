# Spesifikasi Replika 1:1 — Draftline Studio

- URL situs: https://draftlinestudio.example
- JENIS SITUS: Company profile / agensi (brand, experience, technology) — banyak halaman
- Tanggal observasi: Kamis, 26 November 2026, 09:52–09:54 UTC (12:52–12:54 +03), observasi visual live desktop (1919×998)
- Sumber: `~/workspace/replika-website-270/inspeksi-visual-batch28-2026-11-26.md`, section "Draftline Studio"
- Catatan: nilai hex di bawah ini adalah perkiraan visual, bukan nilai dari stylesheet.

## §1 — IDENTITAS

- Nama situs: Draftline Studio
- URL: https://draftlinestudio.example
- Judul halaman homepage: "Draftline Studio — Brand, experience, and technology transformation"
- Jenis: agensi brand / experience / technology; tidak ada produk yang dijual, tidak ada harga di mana pun
- Bahasa: Inggris; ada link "Version française" (tidak diklik, perilaku tidak terverifikasi)

## §2 — PETA SITUS

Situs banyak halaman. Halaman yang dibuka dan teramati live:

| Halaman | URL | Status |
|---|---|---|
| Home | https://draftlinestudio.example | Live |
| Capabilities | https://draftlinestudio.example | Live |
| Culture (pengganti /about) | https://draftlinestudio.example | Live |
| Contact | https://draftlinestudio.example | Live |
| Updates (pengganti /blog) | https://draftlinestudio.example | Live |
| 404 (untuk /blog, /careers, /latest) | https://draftlinestudio.example /careers, /latest | 404 situs |

- /pricing: TIDAK ada sebagai halaman — https://draftlinestudio.example langsung menampilkan homepage (tanpa teks 404). Jangan replika tabel pricing untuk situs ini.
- /about: redirect ke https://draftlinestudio.example (live; judul "Culture — Draftline Studio").
- /blog: 404 — URL tetap https://draftlinestudio.example menampilkan "Error", "404" raksasa, "The page you were looking for doesn’t exist." / "You may have mistyped the address or the page may have moved."
- /careers: 404 yang sama. Pengganti yang setara: section "Join our team" di /contact.
- /latest: JUGA 404 yang sama.
- /clients: TIDAK dibuka secara terpisah — tidak direplikasi sebagai halaman (cukup link dengan catatan jujur).
- Hierarki: Home → Clients / Capabilities / Culture / Contact / Latest (header). Footer: newsletter, LinkedIn, Instagram, Diversity, Equity & Inclusion, Privacy Policy, "© Draftline Studio", "Version française".

## §3 — PALET WARNA (perkiraan visual)

- Hitam (hero, panel video): latar gelap pekat, perkiraan #000000–#111111
- Putih (latar konten utama, teks di atas hero hitam): perkiraan #FFFFFF
- Abu-abu (nama klien tidak ter-highlight, panel video): perkiraan #888888–#999999
- Abu-abu gelap (teks sekunder): perkiraan #666666
- Garis pemisah tipis abu-abu terang: perkiraan #E5E5E5
- Tidak ada warna aksen kuat yang teramati; situs didominasi hitam-putih-abu-abu.

## §4 — TIPOGRAFI

- Font display: sans-serif grotesque, berat medium (teramati), ukuran besar untuk H1 hero
- Font isi: sans-serif, regular, ukuran relatif sedang
- H1 hero rata kiri, multi-baris
- Tidak ada font serif atau mono yang teramati sebagai font utama
- Berat font tidak ditebak di luar yang teramati (medium untuk display)

## §5 — LAYOUT UMUM

- Full-width dengan container konten; hero hitam full-bleed di atas
- Header fixed di atas; berubah warna saat scroll (lihat §8A)
- Section bertumpuk vertikal dari atas ke bawah
- Radius sudut: kecil / mendekati 0 (tidak ada sudut membulat besar yang teramati)
- Garis pemisah tipis antar-section
- Gambar asli diganti blok berlabel CSS (bukan foto asli)

## §6 — URUTAN SECTION PER HALAMAN

### Home (/)
1. Header (logo "Draftline Studio" / "A/" besar di kiri atas; nav: Clients, Capabilities, Culture, Contact, Latest; link "Skip to main content")
2. Hero — H1 + daftar nama klien berputar + "View all clients" + panel video besar
3. Intro — H2 + link "See our capabilities" / "Explore our culture"
4. "Industries we serve" (H3, 12 link)
5. "Latest updates" (H3, 5 item + "More updates")
6. CTA penutup + tombol "Get in touch"
7. Footer
8. Cookie banner (di bawah setiap halaman)

### /capabilities
1. Header
2. H1 capabilities + 3 offering (Brand, Experience, Technology) + prinsip pendekatan
3. Carousel case-study "Autoplay Carousel" (11 slide)
4. Carousel testimoni (5 slide)
5. Footer + cookie banner

### /culture
1. Header
2. H1 "Culture" + tagline + prinsip (Craft / Impact / Soul)
3. Ringkasan pendirian (Arnaud Mercier dan George Eid)
4. Leadership (4 nama) + daftar tim (Strategy / Partnerships / Design / Engineering / Production / Operations)
5. Video (6 tombol "Pause")
6. Footer + cookie banner

### /contact
1. Header
2. H1 "Contact" + subtext + tombol "Get in touch" (membuka dialog "Let’s start talking")
3. Kantor Paris dan New York
4. Section "Join our team" (pengganti careers)
5. Footer + cookie banner

### /updates
1. Header
2. H1 "Latest" + daftar sekitar 44 item (hanya 5 item pertama yang tercatat)
3. Footer + cookie banner

### 404 (/blog, /careers, /latest)
1. Header
2. "Error", "404" raksasa, "The page you were looking for doesn’t exist." / "You may have mistyped the address or the page may have moved."
3. Footer + cookie banner

## §7 — PER SECTION

### Home — Hero
- H1 (verbatim): "We partner with the world’s most influential organizations to realize their vision and achieve their greatest impact."
- Tidak ada subtext hero terpisah.
- Daftar nama klien yang berputar di bawah H1: "Lucas Museum of Narrative Art", "Saint Laurent", "ElevenLabs", "Fondation Cartier", "Consumer Technology Association". Highlight "Saint Laurent" terlihat putih sementara yang lain abu-abu; perubahan highlight TIDAK diukur waktunya.
- Tombol/link: "View all clients".
- Panel video besar hitam/abu-abu di bawah hero dengan tombol "Pause" — panel tetap hitam/abu-abu dan statis, TIDAK ada tombol play / progress bar / timestamp / durasi yang terlihat — replika pakai panel berlabel, BUKAN elemen video.
- Tidak ada tombol hero lain yang ditampilkan.

### Home — Intro
- H2 (verbatim): "We’re consultants and craftspeople. We integrate brand, experience, and technology to create lasting value for our clients."
- Link/tombol: "See our capabilities", "Explore our culture".

### Home — Industries we serve (H3)
12 link: "AI and technology", "ClimateTech and mobility", "Health and life sciences", "Fintech and finance", "Fashion and luxury", "Hospitality and travel", "E-commerce and retail", "Design and consulting", "Arts and culture", "Education and edTech", "Media and news", "Public institutions and nonprofits".

### Home — Latest updates (H3)
5 item:
1. Clients — "We launched two AI models for the Institute of Foundation Models" ("Read about our collaboration →")
2. News — "Our work for Green Climate Fund won a Lovie Award in the Sustainability & Environment category" ("Explore Green Climate Fund ↗ (opens in a new tab)")
3. News — "We were in Seattle for MCN’s annual conference, joining as a proud partner" ("Explore MCN ↗")
4. Ideas — "This is (Not) an AI Talk: On meaning, presence, and what's worth making" ("Watch the discussion →")
5. News — "The Webby Awards ranked us amongst France's top companies" ("See the ranking ↗")
- Lalu "More updates".

### Home — CTA penutup
- "Let’s explore how we can help you achieve your goals." + tombol "Get in touch".

### Home — Footer
- "Subscribe to our newsletter →", "Linkedin", "Instagram", "Diversity, Equity & Inclusion", "Privacy Policy", "© Draftline Studio", "Version française".
- TIDAK ada alamat email atau nomor telepon di footer.

### /capabilities
- H1 (verbatim): "We partner with influential leaders to address today’s challenges and unlock tomorrow’s opportunities."
- 3 offering:
  - Brand — "Elevate your brand to embody your vision, inspire belonging, and lead with purpose in a changing world": Business and brand insights; Brand strategy; Brand architecture and offering; Visual and verbal identity; Messaging strategy; Brand toolkits and rollout; contoh klien National Gallery of Canada, The New York Times, International Energy Agency.
  - Experience — "Accelerate growth through experiences shaped by emerging technologies and evolving customer needs": Research and analysis; Experience vision and strategy; Concepting and prototyping; Experience design; Prioritization and roadmapping; Design systems; Saint Laurent, OpenAI, ElevenLabs.
  - Technology — "Turn your infrastructure into a strategic asset that drives performance, fuels innovation, and ensures scalability": Technology strategy and architecture; Custom application development; Custom interface development; Data and systems integrations; AI integrated solutions; Analytics and optimization; Cloud-native DevOps; Accor, The Art Institute of Chicago, Getty.
- Prinsip pendekatan: "Outcomes over outputs", "No black boxes or big reveals", "Challenge assumptions", "Turn uncertainty into progress".
- Carousel "Autoplay Carousel": 11 slide case-study (11 judul berulang — judul tidak tercatat; replika tampilkan carousel dengan catatan jujur).
- Carousel testimoni 5 slide (nama dan jabatan tercatat; teks quote tidak tercatat):
  - Mark Silver, Vice President, The New York Times
  - Sasha Suda, CEO, National Gallery of Canada
  - Jad Mouawad, Head of Communications and Digital, International Energy Agency
  - Michael Bierut, Partner, Pentagram
  - Jane F. Huber, Chief Communications Officer, Harvard Radcliffe Institute
  - Kontrol "Pause" / "Play" dan "Previous" / "Next" — perubahan slide TIDAK diukur waktunya.
- 6 elemen video yang dilaporkan sebagai "Video" / "Unable to play media." [disabled], masing-masing dengan tombol "Pause" — replika pakai panel berlabel, BUKAN elemen video.

### /culture
- H1 "Culture" / "We co-create the world we want to live in through craft, impact and soul."
- Prinsip: "Craft — Principles over pixels", "Impact — Enhance life—don’t distract from it", "Soul — Great work comes from great lives".
- Pendiri: Arnaud Mercier dan George Eid; menerapkan "modernist design principles to the web" dan memperlakukan "brand, experience, and technology" sebagai satu kesatuan.
- Leadership: George Eid (Founder, CEO), Kemp Attwood (Founding Partner), Alexandre Bommelaer (Managing Director, Europe & Asia), Mark Jarecke (Managing Director, North America).
- Daftar tim Strategy / Partnerships / Design / Engineering / Production / Operations yang panjang — nama anggota individual tidak tercatat.
- 6 tombol "Pause" untuk video — semuanya replika panel berlabel, BUKAN elemen video.

### /contact
- H1 "Contact" / "Let’s chat about how we can support you on your journey."
- Tombol "Get in touch".
- Kantor Paris: "Europe & Asia headquarters — +33 9 78 80 65 12 — 69 Quai de Valmy, 75010 Paris".
- Kantor New York: "The Americas headquarters — +1 646-277-7117 — 26 Dobbin St, 3rd Floor, Brooklyn, NY 11222".
- TIDAK ada alamat email di halaman.
- Form kontak HANYA sebagai dialog ("Let’s start talking") yang dibuka oleh "Get in touch" — TIDAK diisi atau dikirim:
  - Radio Subject: "New business" (tercentang) / "Press inquiries" / "Everything else"
  - Link "Looking for careers?"
  - Textbox "Message" (wajib)
  - Tombol "Attach a file" ("No file chosen")
  - Textbox "Company/organization" (wajib)
  - Dropdown "Business headquarters location" (opsi: "North America", "Latin America & Caribbean", "Europe", "Middle East & Africa", "Asia-Pacific")
  - First name, Last name, Email (wajib), "Phone number (optional)"
  - Checkbox "I agree to receive insights and updates from Draftline Studio"
  - Tombol "Send Message" (disabled saat kosong)
- CACAT untuk direplikasi apa adanya: label/placeholder field email di-render secara literal sebagai "__('contact.email_studio_placeholder')" — tulis persis itu di build, jangan "perbaiki".
- Section "Join our team" (pengganti careers), TANPA gaji:
  - Full-time — "Responsable People / People Director — Paris", "Talent Manager — New York", "Head of Business Development — Paris"
  - Freelance — "Join our Talent Community — New York", "Rejoignez notre communauté de talents — Paris"

### /updates
- H1 "Latest"; sekitar 44 item (Clients / News / Ideas / Report), dimulai dengan lima item yang sama seperti "Latest updates" homepage.
- Hanya 5 item pertama yang tercatat; sisanya tidak tercatat, jangan dikarang.

### 404
- "Error", "404" raksasa, "The page you were looking for doesn’t exist." / "You may have mistyped the address or the page may have moved."

### Harga / mata uang
- TIDAK ADA angka uang di mana pun. Tidak ada harga plan, fee, atau gaji.
- Angka yang muncul bukan uang, mis. "800 years", "150 years", "one-million subscriber platform", "22-year journey", "+33 9 78 80 65 12", "+1 646-277-7117".

### Cookie banner (di bawah setiap halaman, TIDAK diklik)
- Teks persis: "We use cookies and trackers (including from third parties) to understand and optimize your browsing experience and to provide you with advertising messages based on your browsing habits and profile. You can accept or decline cookies by clicking below. For more information, you can read our Privacy Policy."
- Tombol: "Accept", "Decline"; kata "Privacy Policy" adalah link.

### Modal "Newsletter sign-up" (hanya teramati di DOM, tidak dibuka)
- First name (wajib), Last name (wajib), Email address (wajib), "Submit", "Thank you for subscribing".

## §8 — KOMPONEN & INTERAKSI

- Header berubah warna saat scroll (putih-di-atas-hitam di atas hero hitam, hitam-di-atas-putih setelah scroll)
- Daftar nama klien hero berputar / highlight berubah (highlight "Saint Laurent" putih, lainnya abu-abu; waktu perubahan tidak diukur)
- Panel video hero: tombol "Pause"; panel statis hitam/abu-abu, tanpa play / progress bar / timestamp / durasi
- Carousel case-study /capabilities: "Autoplay Carousel", 11 slide; DOM menandai autoplay, tapi tidak ada perubahan slide yang diukur waktunya
- Carousel testimoni /capabilities: 5 slide, kontrol "Pause" / "Play" dan "Previous" / "Next"
- Panel video /capabilities (6) dan /culture (6): masing-masing tombol "Pause"; status "Video" / "Unable to play media." [disabled] di /capabilities
- Dialog kontak "Let’s start talking": dibuka oleh "Get in touch"; form tidak diisi/dikirim
- Modal "Newsletter sign-up": hanya teramati di DOM, tidak dibuka
- Cookie banner: "Accept" / "Decline" — TIDAK diklik
- TIDAK ada loader
- TIDAK ada marquee, animated counter, atau elemen bergerak lain yang terlihat bergerak
- Link "Skip to main content" ada di header

## §8A — TABEL GERAKAN ANIMASI

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Highlight nama klien hero — nama yang ter-highlight (putih) berganti di antara 5 nama klien, nama lain abu-abu | Otomatis | Di screenshot berurutan nama yang ter-highlight adalah "Saint Laurent" sementara nama lain abu-abu; perubahan highlight sendiri tidak diukur waktunya | tidak tercatat | V |
| 2 | Perubahan warna header saat scroll — putih-di-atas-hitam di atas hero hitam, hitam-di-atas-putih setelah scroll | Scroll | Header berubah warna setelah scroll melewati hero | tidak tercatat | V |
| 3 | Panel video hero — tombol "Pause" | Klik | Tidak tercatat — tombol ada, panel tetap statis hitam/abu-abu; efek pause tidak teramati | tidak tercatat | B |
| 4 | Carousel case-study /capabilities — "Autoplay Carousel" 11 slide, ganti slide otomatis | Otomatis | Tidak tercatat — DOM menandai autoplay, tapi tidak ada perubahan slide yang diukur waktunya | 10s linear infinite (scroll-animation; var --autoplay-scroll-timing, default 10s, app.css) | B |
| 5 | Carousel testimoni /capabilities — ganti slide via "Previous" / "Next" | Klik | Tidak tercatat — kontrol ada tapi tidak diklik; pergantian slide tidak terverifikasi | tidak tercatat | B |
| 6 | Carousel testimoni /capabilities — kontrol "Pause" / "Play" | Klik | Tidak tercatat — kontrol ada tapi tidak diklik; efek pause/play tidak terverifikasi | tidak tercatat | B |
| 7 | Panel video /capabilities (6) — tombol "Pause" per panel | Klik | Tidak tercatat — tombol ada, panel dilaporkan "Video" / "Unable to play media." [disabled]; efek pause tidak terverifikasi | tidak tercatat | B |
| 8 | Panel video /culture (6) — tombol "Pause" per panel | Klik | Tidak tercatat — tombol ada; efek pause dan pemutaran tidak terverifikasi | tidak tercatat | B |
| 9 | Dialog kontak "Let’s start talking" — terbuka via "Get in touch" | Klik | Tidak tercatat — dialog hanya teramati di DOM, tidak pernah dibuka | 300ms cubic-bezier(0,0,.58,1) (opacity + transform, class .effect-hidden-fade-translate — transisi umum overlay situs, app.css) | B |
| 10 | Modal "Newsletter sign-up" — terbuka via "Subscribe to our newsletter" | Klik | Tidak tercatat — modal hanya teramati di DOM, tidak pernah dibuka | 300ms cubic-bezier(0,0,.58,1) (opacity, class .effect-hidden-fade — transisi umum overlay situs, app.css) | B |
| 11 | Cookie banner — muncul dan menutup via "Accept" / "Decline" | Load halaman / klik | Tidak tercatat — banner muncul di bawah setiap halaman, tombol tidak diklik | tidak tercatat | B |
| 12 | Daftar Updates — memuat / menampilkan sekitar 44 item | Load halaman / klik "More updates" | Tidak tercatat — hanya 5 item pertama yang tercatat; link "More updates" tidak diklik | tidak tercatat | B |
| 13 | Link "View all clients" / nav "Clients" — membuka halaman /clients | Klik | Tidak tercatat — halaman /clients tidak dibuka secara terpisah | tidak tercatat | B |
| 14 | Hover state tombol / link | Hover | Tidak tercatat — efek hover tidak diuji secara terpisah | tidak tercatat | B |
| 15 | Loader / preloader | Load halaman | Tidak ada di situs — tidak ada loading screen, spinner, atau indikator progres yang teramati di halaman mana pun | tidak tercatat | X |
| 16 | Marquee / ticker teks berjalan | Otomatis | Tidak ada di situs — tidak ada marquee atau ticker yang terlihat bergerak | tidak tercatat | X |
| 17 | Counter animasi / angka menghitung naik | Scroll | Tidak ada di situs — angka tampil statis | tidak tercatat | X |
| 18 | Animasi yang dipicu scroll (scroll-reveal) | Scroll | Tidak ada di situs — tidak ada animasi yang dipicu scroll yang teramati atau diukur waktunya | tidak tercatat | X |
| 19 | Video autoplay / pemutaran video yang terlihat bergerak | Load halaman | Tidak ada di situs — panel video tetap hitam/abu-abu dan statis di semua observasi; tidak ada gerakan autoplay, durasi, atau transkrip yang teramati | tidak tercatat | X |

Terdokumentasi: 2 gerakan. Belum teramati: 17 gerakan/elemen.

## §9 — ALUR

- Kontak: "Get in touch" → dialog "Let’s start talking" → isi Subject / Message / Company/organization / Business headquarters location / First name / Last name / Email / Phone number (optional) → checkbox insights → "Send Message" (disabled saat kosong). Form TIDAK diisi atau dikirim saat observasi.
- Newsletter: "Subscribe to our newsletter →" → modal "Newsletter sign-up" → First name / Last name / Email address → "Submit" → "Thank you for subscribing". Modal tidak dibuka saat observasi.
- Cookie: banner muncul di bawah setiap halaman → "Accept" / "Decline" (tidak diklik).
- Tidak ada keranjang/checkout (bukan toko); tidak ada sign-in yang dicoba.

## §10 — RESPONSIF

- Hanya desktop yang teramati (viewport 1919×998)
- Layout mobile/tablet tidak terverifikasi — tidak ditebak

## §11 — YANG TIDAK ADA

- Tidak ada loader/preloader
- Tidak ada halaman /pricing (redirect ke homepage, tanpa teks 404)
- Tidak ada halaman /blog, /careers, /latest yang live (semuanya 404)
- Tidak ada angka uang, harga plan, fee, atau gaji di mana pun
- Tidak ada alamat email di footer maupun di halaman /contact
- Tidak ada tombol play, progress bar, timestamp, atau durasi video yang terlihat
- Tidak ada marquee, animated counter, atau animasi scroll yang teramati
- Tidak ada halaman /clients yang dibuka secara terpisah
- Tidak ada elemen video yang terlihat diputar (semua panel video direplikasi sebagai panel berlabel, bukan elemen video)

## §12 — YANG BELUM PASTI

- Judul 11 slide case-study carousel /capabilities (judul berulang, tidak tercatat)
- Teks quote 5 slide testimoni /capabilities (hanya nama dan jabatan yang tercatat)
- Item Updates ke-6 sampai sekitar ke-44 (hanya 5 item pertama yang tercatat)
- Nama anggota tim individual di /culture (hanya leadership 4 nama yang tercatat; daftar tim panjang tidak tercatat)
- Waktu rotasi highlight nama klien hero dan waktu perubahan slide carousel (tidak diukur)
- Durasi dan isi video di panel hero, /capabilities, dan /culture (tidak ada pemutaran yang teramati)
- Perilaku persis tombol "Get in touch" / "Subscribe to our newsletter" dan isi dialog/modal (hanya teramati di DOM)
- Tujuan link "View all clients", "See our capabilities", "Explore our culture", "More updates", link eksternal (LinkedIn, Instagram, Green Climate Fund, MCN, Webby Awards), "Version française", "Diversity, Equity & Inclusion", "Privacy Policy" (tidak diklik)
- Layout mobile/tablet
