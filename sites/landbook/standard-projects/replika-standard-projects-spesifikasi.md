# Spesifikasi Replika — Elena Vance Craft (#35, Proyek 2145 Template)

- URL: https://elenavancecraft.example
- JENIS SITUS: Portofolio studio desain & brand (company profile / studio portfolio, banyak halaman)
- Tanggal observasi: 26 Nov 2026 (observasi visual live oleh the observer via browser cloud, Environment 1, ~06:59–07:09 +03; desktop 1919×998)
- Sumber kebenaran: `~/workspace/replika-website-270/inspeksi-visual-batch7-2026-11-26.md`, bagian "## 5. Elena Vance Craft" + "Catatan penutup". Text fetch hanya pelengkap; kalau bertentangan, laporan inspeksi menang.
- Catatan: semua nilai hex adalah perkiraan visual, bukan nilai dari stylesheet.

## 1. IDENTITAS

- Nama situs: Elena Vance Craft
- URL: https://elenavancecraft.example
- Jenis situs: studio desain & brand — portofolio / company profile (banyak halaman)
- Tanggal observasi: 26 Nov 2026
- Judul browser homepage: tidak tercatat secara terpisah; judul browser Work: "Work — Brand Identity & Digital Projects | Elena Vance Craft"; About: "About — Brand & Design Studio, Sydney & Melbourne | Elena Vance Craft"; Contact: "Contact — Brand & Design Studio, Sydney & Melbourne | Elena Vance Craft"; case study Weekend: "Weekend Robotics Brand & Website — Elena Vance Craft". Judul browser homepage menampilkan "Sydney & Melbourne" (lihat §12 — alamat Sydney tidak tampil di teks footer yang terlihat).

## 2. PETA SITUS

Situs ini BANYAK HALAMAN. Halaman utama replika: `index.html` (homepage).

- Homepage: https://elenavancecraft.example → `index.html`
- Work: https://elenavancecraft.example → `work.html`
- Case study Weekend Robotics: https://elenavancecraft.example → `weekend-robotics.html`
- About: https://elenavancecraft.example → `about.html`
- Contact: https://elenavancecraft.example → `contact.html`
- News: di-link dari navigasi pill bawah, TIDAK dibuka saat observasi → `news.html` dibangun sebagai placeholder jujur (lihat §12).
- Feed: di-link dari navigasi pill bawah, TIDAK dibuka saat observasi → `feed.html` dibangun sebagai placeholder jujur (lihat §12).

Navigasi antar-halaman: pill abu-abu tembus pandang tetap di tengah bawah viewport, terlihat di setiap halaman: "S.P.", "Work", "About", "News", "Feed", "Contact". "S.P." mengarah ke homepage. Halaman saat ini disorot dengan pill abu-abu lebih gelap.

## 3. PALET WARNA

Perkiraan visual dari screenshot (hex adalah perkiraan visual):
- Latar utama: putih bersih (didominasi putih; di load pertama halaman menampilkan layar putih polos sementara gambar masih loading).
- Teks utama: hitam.
- Navigasi: pill abu-abu tembus pandang; halaman aktif pill abu-abu lebih gelap.
- Tile Work: tile kuning cerah (Weekend Robotics, dengan mark hitam seperti bunga) dan tile hitam bertuliskan "PINPOINT" (putih di atas hitam).
- Hero case study Weekend: kuning (hero kuning Weekend ter-render jelas).
- Tidak ada warna aksen kuat lain yang tercatat; situs tampil netral (putih, hitam, abu-abu) dengan gambar/video proyek berwarna.

## 4. TIPOGRAFI

- Font display/heading: sans-serif (teramati) — heading besar hitam di tengah "Elena Vance Craft"; heading halaman lain kalimat normal.
- Font isi: sans-serif (teramati) untuk teks body dan caption.
- Berat font: tidak tercatat secara pasti — jangan menebak; replika memakai sans-serif regular untuk isi dan medium untuk heading.
- Alignment: heading hero rata tengah; teks body dan caption rata kiri.
- Ukuran relatif: heading hero besar; subtext dan teks intro ukuran sedang; caption feed kecil.
- Typeface yang disebut di case study Weekend (sebagai isi konten, bukan font replika): "Display Grotesk, Text Grotesk".

## 5. LAYOUT UMUM

- Layout full-width dengan konten berpusat; hero heading di tengah halaman.
- TIDAK ada header atas konvensional — satu-satunya navigasi adalah pill bawah yang fixed.
- Feed homepage adalah strip/grid gambar dan video yang panjang, berurutan dari atas ke bawah.
- Padding sisi dan lebar maksimum: tidak tercatat — tidak ditebak.
- Radius sudut: pill navigasi membulat; kartu/tile lain tidak tercatat detail.
- Garis pemisah: tidak tercatat detail.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (`index.html`), atas ke bawah
1. Hero: heading "Elena Vance Craft" + subtext "A strategic brand, experience, and technology studio" (tanpa tombol hero) + area putih besar berisi strip/grid gambar dan video proyek
2. Intro: "Elena Vance Craft is a strategic brand, experience and technology studio. We design intelligent, aesthetic systems for the world's leading brands and products." + link "Read more"
3. Feed (panjang, dengan caption per item) + link "Explore the feed"
4. "We're a specialist team creating end-to-end experiences, online and offline" + link "Read more"
5. "Services" + "Sectors"
6. "Latest work" (3 tile)
7. "News and updates" + link "Read more"
8. CTA penutup: "Tell us about your project." + link "Get in contact"
9. Footer (homepage: "© Elena Vance Craft 2025" — lihat anomali §12)
10. Navigasi pill bawah (fixed, di semua halaman)

### 6.2 Work (`work.html`), atas ke bawah
1. Heading: "A selection of recent projects."
2. Dua tile besar: tile kuning Weekend Robotics + tile hitam "PINPOINT"
3. Daftar proyek (nama proyek, lihat §7.9)
4. CTA penutup: "Tell us about your project." + "Get in contact"
5. Footer ("© Elena Vance Craft 2026")
6. Navigasi pill bawah (fixed)

### 6.3 Case study Weekend Robotics (`weekend-robotics.html`), atas ke bawah
1. Heading: "Weekend" / "Launching a category-defining home robot"
2. "Project information" (fakta kunci, lihat §7.10)
3. Link "↧ Download project images"
4. Footer ("© Elena Vance Craft 2026")
5. Navigasi pill bawah (fixed)

### 6.4 About (`about.html`), atas ke bawah
1. Pembuka (lihat §7.11)
2. "Our approach is casual and conversational"
3. "We have an end-to-end service for high standards and speed" — ① Strategy, ② Brand, ③ Experience, ④ Technology
4. "Our interdisciplinary senior team are hands-on, from day one to launch" (tim)
5. Tile Work: Weekend, MonoStack, Pinpoint, Insight Academy
6. Footer ("© Elena Vance Craft 2026")
7. Navigasi pill bawah (fixed)

### 6.5 Contact (`contact.html`), atas ke bawah
1. Heading: "How to get in touch."
2. "Contact details" (email + alamat)
3. "New business" (Dane Flint, Adrian Vale)
4. "Socials"
5. "Other enquiries"
6. "Want to work with us?" (careers)
7. "We're not currently operating an internship program."
8. Footer ("© Elena Vance Craft 2026")
9. Navigasi pill bawah (fixed)

### 6.6 News (`news.html`) dan Feed (`feed.html`)
- TIDAK dibuka saat observasi; isinya tidak terverifikasi. Dibangun sebagai placeholder jujur dengan navigasi pill + footer, dan catatan bahwa isinya tidak terverifikasi (lihat §12).

## 7. PER SECTION

### 7.1 Homepage — Hero
- Heading hitam di tengah: "Elena Vance Craft"
- Subtext: "A strategic brand, experience, and technology studio"
- TIDAK ada tombol hero.
- Di bawahnya area putih besar berisi strip/grid gambar dan video proyek — di screenshot sebagian besar area ini tetap putih kosong sementara gambar masih loading/pending (lihat §12).
- Video: 24 elemen video di homepage, masing-masing ditampilkan di page tree sebagai Video "Unable to play media." [disabled]. Tidak ada tombol play, kontrol pause, timeline, atau durasi yang terlihat.

### 7.2 Homepage — Intro
- Teks verbatim: "Elena Vance Craft is a strategic brand, experience and technology studio. We design intelligent, aesthetic systems for the world's leading brands and products."
- Link: "Read more" (mengarah ke About — tujuan pastinya tidak tercatat; replika mengarahkannya ke `about.html`).

### 7.3 Homepage — Feed
- Feed gambar/video panjang dengan caption. Caption yang tercatat (verbatim, sesuai laporan):
  - "MonoStack, 2024 — Signage"
  - "RevLoop, 2024 — Conference"
  - "Plannera, 2024 — Website"
  - "Plannera, 2024 — Type specimen"
  - "Airweave with Monogram, 2024 — Logo"
  - "Plannera, 2024 — Made with Plannera"
  - "Ro Bar, 2022 — Packaging"
  - "Pinpoint, 2025 — UI detail"
  - "Weekend with Monogram, 2026 — Interaction / Website / Website detail / Brand / Photography"
  - "ARI with Monogram, 2023 — The Hub signage / Logo / Packaging"
  - "Insight Academy with Monogram, 2025 — Website / Brand"
  - "MonoStack, 2024 — Wordmark detail / Logo animation / Brand poster / Sponsorship"
  - "Pinpoint, 2025 — Interactive showreel / Code system / Stridewear case study / Rendering imagination"
  - "KLM Group, 2021 — Printed material"
  - "Words for Design, 2022 — Wordmark"
  - "Mezzo, 2021 — Wordmark"
  - "Airweave with Monogram, 2024 — Website / Product render"
  - "RevLoop, 2024 — Online brand hub / Brand poster"
- Urutan persis antar item feed tidak tercatat satu per satu; replika memakai urutan seperti tercantum di laporan inspeksi.
- Link: "Explore the feed" (mengarah ke Feed — replika: `feed.html`).
- Setiap item feed di replika tampil sebagai placeholder berlabel (gambar diam berlabel) dengan catatan jujur bahwa video aslinya "Unable to play media." dan gambar banyak yang masih loading/pending saat observasi.

### 7.4 Homepage — "We're a specialist team…"
- Teks verbatim: "We're a specialist team creating end-to-end experiences, online and offline"
- Link: "Read more" (replika: `about.html`).

### 7.5 Homepage — Services dan Sectors
- "Services": "Brand identity", "Brand strategy", "Content design", "Creative consulting", "Design systems", "Development", "Experience design", "Motion design", "and more…".
- "Sectors": "AI and technology", "Arts and culture", "Design and architecture", "eCommerce and retail", "Entertainment", "Financial services", "Fashion and luxury", "Healthcare", "Hospitality and leisure".

### 7.6 Homepage — Latest work
- Tiga tile:
  - "Weekend — Strategy, Brand, Digital, Technology"
  - "MonoStack — Strategy, Brand, Digital"
  - "Pinpoint — Strategy, Brand, Digital, Technology"
- Tile Weekend mengarah ke case study (`weekend-robotics.html`); tujuan tile MonoStack dan Pinpoint tidak tercatat — replika menampilkannya sebagai tile tanpa halaman tujuan terverifikasi (bukan link karangan).

### 7.7 Homepage — News and updates
- Link: "Read more" (replika: `news.html`).
- Item yang tercatat:
  - "the Design Awards awards Elena Vance Craft a Wood Award for our work with Pinpoint." / "Excited to share that our work for Pinpoint won a Wood Award at the Design Awards this year. Thanks to the team"
  - "Weekend Robotics valuation covered by Market Wire" / "Weekend Robotics valued at $1.15bn" / "Weekend Robotics closes its Series B led by Northgate Capital, valuing the company at $1.15 billion. Coverage on Market Wire or see the case study."
  - "Weekend Robotics launch covered by Circuit" / "Circuit goes inside the launch of Mimo, the home robot from Weekend Robotics. Read full case study."
- Catatan: "$1.15bn" / "$1.15 billion" adalah valuasi perusahaan (berita), BUKAN harga. Situs ini TANPA harga.

### 7.8 Homepage — CTA penutup dan footer
- CTA penutup: "Tell us about your project." Link: "Get in contact" (replika: `contact.html`).
- Footer (homepage): "© Elena Vance Craft 2025"; "Studio — Office 3, Level 2, 100 Example Lane, Melbourne VIC 3000"; link "Photogram", "Chirper", "Workline"; "Mail — hello@elenavancecraft.example".
- ANOMALI: halaman Work, About, Weekend, dan Contact menampilkan "© Elena Vance Craft 2026" di footer yang sama — homepage tertulis 2025 saat observasi. Replika membiarkan perbedaan ini apa adanya (lihat §12).

### 7.9 Work (`work.html`)
- Heading: "A selection of recent projects."
- Dua tile besar terlihat di atas screenshot: tile kuning cerah dengan mark Weekend Robotics hitam seperti bunga, dan tile hitam bertuliskan "PINPOINT".
- Proyek tercantum: Weekend, Pinpoint, Allied Resources Inc., MonoStack, Plannera 2.0, Airweave, RevLoop, Insight Academy, Plannera, RE Westvale, RevLoop (Brand), Words for Design, KLM Group, Plannera (Digital), Mezzo, Civic First Aid, Alan Crane Colour.
- Video: 11 elemen video di halaman Work, semuanya "Unable to play media." [disabled] di browser observasi; tidak ada tombol play, kontrol, atau durasi yang terlihat.
- Footer CTA: "Tell us about your project." / "Get in contact". Footer: "© Elena Vance Craft 2026".

### 7.10 Case study Weekend Robotics (`weekend-robotics.html`)
- Heading: "Weekend" / "Launching a category-defining home robot"
- "Project information". Fakta kunci (string verbatim pendek):
  - Client: "Weekend"
  - Year: "2026"
  - Website: "weekend-robotics.example"
  - Sector: "Technology"
  - Disciplines: "Strategy, Brand, Experience, Technology"
  - Ide brand: "Life, made lighter"
  - Dualitas: "Playful Precision"
  - Robot: "Mimo"
  - Pendiri: "Toby Zane and Chen Ko"
  - "Skill Capture Glove"
  - Investor: "Keystone and Resolve"
  - "Series B, led by Northgate Capital at a valuation of over $1.15bn"
  - "waitlist filled within hours"
  - "Over 10,000 job applications"
  - Kolaborator: "Monogram, Pocketframe Pictures"
  - Typeface: "Display Grotesk, Text Grotesk"
- Link: "↧ Download project images" (target unduhan tidak terverifikasi — replika menampilkannya sebagai link dengan catatan jujur).
- Teks case-study menyebut "cinematics of Mimo working autonomously in real homes", "behind-the-scenes footage from the lab" dan "launch film", serta "subtle motion", "highly engineered interactions, transitions and animations" dan "playful micro-interactions" — tapi tidak ada video yang bisa diputar atau durasi yang terlihat di halaman itu.
- Footer: "© Elena Vance Craft 2026".

### 7.11 About (`about.html`)
- Pembuka verbatim: "We design intelligent, aesthetic systems for the world's leading brands and products. With an approach grounded in insight, built on dialogue and delivered with meticulous detail, we create experiences that operate seamlessly online and offline."
- Section: "Our approach is casual and conversational"
- Section: "We have an end-to-end service for high standards and speed" — ① Strategy, ② Brand, ③ Experience, ④ Technology (dengan daftar layanan; contoh daftar Strategy yang tercatat: "Brand architecture, Brand positioning, Brand strategy, Digital strategy, Design principles, Insight development, Naming and nomenclature, Tone of voice"). Daftar lengkap layanan di bawah Brand, Experience, dan Technology TIDAK tercatat di laporan — replika hanya mencantumkan daftar Strategy yang terverifikasi dan menandai ketiga lainnya sebagai tidak tercatat.
- Section: "Our interdisciplinary senior team are hands-on, from day one to launch" — tim:
  - Dane Flint (Creative Director, Partner)
  - Adrian Vale (Creative Director, Partner)
  - Sami Turnbull (Design Director, Developer)
  - Deni Lowe (Senior Designer, Developer)
- Lalu tile Work: Weekend, MonoStack, Pinpoint, Insight Academy.
- Footer: "© Elena Vance Craft 2026".

### 7.12 Contact (`contact.html`)
- Heading: "How to get in touch."
- "Contact details — Email hello@elenavancecraft.example — Address Office 3, Level 2, 100 Example Lane, Melbourne VIC 3000"
- "New business — Dane Flint, Partner and Creative Director, hello@elenavancecraft.example, +61 400 000 101; Adrian Vale, Partner and Creative Director, hello@elenavancecraft.example, +61 400 000 102"
- "Socials — Photogram, Chirper, Workline"
- "Other enquiries — … hello@elenavancecraft.example" (teks lengkap sebelum alamat tidak tercatat — elipsis seperti di laporan)
- "Want to work with us? … please send portfolios to; hello@elenavancecraft.example" (teks lengkap tidak tercatat — elipsis seperti di laporan)
- "We're not currently operating an internship program."
- TIDAK ada form kontak.
- Footer: "© Elena Vance Craft 2026".

### 7.13 News (`news.html`) dan Feed (`feed.html`) — placeholder jujur
- Kedua halaman TIDAK dibuka saat observasi; isinya tidak terverifikasi.
- Replika membangun keduanya sebagai halaman placeholder jujur: judul halaman + catatan "Isi halaman ini tidak terverifikasi — halaman News/Feed tidak dibuka saat observasi 26 Nov 2026." + navigasi pill + footer. Item berita yang sudah tercatat di homepage (§7.7) DITAMPILKAN di `news.html` sebagai ringkasan yang terverifikasi dari homepage, dengan label jelas bahwa itu berasal dari section "News and updates" homepage, bukan dari halaman News itu sendiri.

### 7.14 Harga / mata uang
- TIDAK ada harga layanan, produk, atau toko di halaman mana pun: homepage, Work, Weekend, About, atau Contact.
- Satu-satunya angka uang yang terlihat adalah valuasi perusahaan, bukan harga: "$1.15bn" dan "$1.15 billion" (valuasi Series B Weekend Robotics, dipimpin Northgate Capital), serta "over $1.15bn" di case study. Ditulis apa adanya sebagai teks berita, bukan harga.
- Tidak ada simbol atau kode mata uang lain yang terlihat. TIDAK ada string "USD" di build.

### 7.15 Video
- Homepage: 24 elemen video, masing-masing "Unable to play media." [disabled].
- Work: 11 elemen video, sama.
- Tidak ada tombol play, kontrol pause, timeline, atau durasi yang terlihat untuk video mana pun.
- Replika: TIDAK ada elemen `<video>`; video diganti gambar diam berlabel (placeholder CSS/gradasi) dengan catatan jujur "Video — Unable to play media. (as observed)".

### 7.16 Cookie banner / pop-up / modal / form
- TIDAK ada di kelima halaman yang dikunjungi: tidak ada banner cookie/consent, pop-up, modal, atau form newsletter/signup; tidak ada field form — halaman Contact hanya berisi link email.
- Tidak ada yang diklik, diisi, atau dikirim.

## 8. KOMPONEN & INTERAKSI

- Navigasi pill bawah: fixed di tengah bawah viewport di semua halaman; halaman aktif disorot pill abu-abu lebih gelap; klik berpindah halaman.
- Feed homepage: strip/grid gambar dan video panjang yang berubah saat halaman di-scroll (scroll biasa, bukan carousel yang diklik).
- Gambar hero/feed: load progresif; banyak yang masih loading/pending (putih kosong) saat screenshot diambil.
- Video: elemen video terdaftar di struktur tapi "Unable to play media." [disabled]; tidak ada kontrol yang terlihat.
- Tidak ada carousel, auto-rotation, slider, atau animasi berwaktu yang teramati berjalan; tidak ada kontrol carousel/slider yang terlihat.
- Hover effect: tidak diuji.
- Link "Read more" (intro dan "We're a specialist team…"), "Explore the feed", "Get in contact", "↧ Download project images": tujuan/aksi pastinya tidak tercatat penuh — replika mengarahkan link navigasional ke halaman replika yang sesuai dan menandai "Download project images" sebagai tidak terverifikasi.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Navigasi pill bawah tetap (fixed) saat scrolling | Scroll | Pill "S.P. / Work / About / News / Feed / Contact" tetap di tengah bawah viewport di semua halaman | tidak tercatat | V |
| 2 | Halaman aktif disorot di navigasi pill | Load halaman / navigasi | Halaman saat ini ditandai pill abu-abu lebih gelap | tidak tercatat | V |
| 3 | Gambar hero/feed load progresif | Load halaman | Gambar berubah dari pending/putih kosong menjadi termuat, satu per satu; sebagian besar area hero tetap putih kosong sementara gambar masih loading | 500ms cubic-bezier(.165,.84,.44,1) (opacity + transform, thumbnail grid) | V |
| 4 | Video homepage gagal diputar (24 elemen) | Load halaman | Masing-masing elemen video ditampilkan sebagai Video "Unable to play media." [disabled]; replika menampilkan gambar diam berlabel | 400ms ease-out (transform) + 300ms ease-out (opacity) (.thumb video) | V |
| 5 | Video halaman Work gagal diputar (11 elemen) | Load halaman | Sama seperti homepage: elemen video "Unable to play media." [disabled]; replika menampilkan gambar diam berlabel | 400ms ease-out (transform) + 300ms ease-out (opacity) (.thumb video) | V |
| 6 | Feed homepage bergeser saat scroll | Scroll | Strip/grid feed yang panjang berubah (item-item feed bergantian tampil) saat halaman di-scroll | 500ms cubic-bezier(.165,.84,.44,1) (transform + opacity, thumbnail grid) | V |
| 7 | Video: autoplay / isi video / suara | Load halaman | Apakah video benar-benar autoplay/diputar dengan suara, kontrol, atau durasi di browser normal: tidak terverifikasi — di browser ini setiap elemen video melaporkan "Unable to play media." dan disabled | tidak tercatat | B |
| 8 | Gambar hero/feed saat termuat penuh | Load halaman | Apakah gambar termuat penuh dan seperti apa tampilannya saat bergerak: tidak terverifikasi penuh — beberapa gambar hero masih pending/putih kosong di screenshot | tidak tercatat | B |
| 9 | Efek hover (semua elemen) | Hover | Tidak diuji selama observasi | tidak tercatat | B |
| 10 | Animasi scroll-reveal (timing) | Scroll, saat masuk viewport | Tidak diukur atau dikonfirmasi selama observasi | tidak tercatat | B |
| 11 | Carousel / auto-rotation / slider berwaktu | Otomatis | Tidak ada carousel, auto-rotation, atau slider yang teramati berjalan; apakah ada dan berapa intervalnya: tidak terverifikasi | tidak tercatat | B |
| 12 | "Subtle motion" / micro-interactions di case study Weekend | Tidak tercatat | Teks case study menyebut "subtle motion", "highly engineered interactions, transitions and animations" dan "playful micro-interactions", tapi tidak ada yang teramati berjalan atau terukur | tidak tercatat | B |
| 13 | Isi dan perilaku halaman News | Navigasi ke News | Halaman News tidak dibuka di sesi ini (hanya di-link dari nav), jadi isinya tidak terverifikasi | tidak tercatat | B |
| 14 | Isi dan perilaku halaman Feed | Navigasi ke Feed | Halaman Feed tidak dibuka di sesi ini (hanya di-link dari nav), jadi isinya tidak terverifikasi | tidak tercatat | B |
| 15 | Loader: durasi dan perilaku di load cepat/cached | Load halaman | Tidak ada loader yang terlihat sama sekali; durasi tidak bisa diukur | tidak tercatat | X |
| 16 | Header atas konvensional | — | Tidak ada header atas; navigasi hanya pill abu-abu di tengah bawah viewport | tidak tercatat | X |
| 17 | Tombol hero | — | Tidak ada tombol hero di homepage | tidak tercatat | X |
| 18 | Banner cookie / pop-up / modal | — | Tidak ada banner cookie/consent, pop-up, atau modal di kelima halaman yang dikunjungi | tidak tercatat | X |
| 19 | Form kontak | — | Tidak ada form kontak di halaman Contact (hanya link email) | tidak tercatat | X |
| 20 | Form newsletter / signup | — | Tidak ada form newsletter/signup di halaman mana pun yang dikunjungi | tidak tercatat | X |

Terdokumentasi: 6 gerakan. Belum teramati: 8 gerakan/elemen. Tidak ada di situs: 6 elemen.

## 9. ALUR

- Navigasi: klik item pill bawah ("S.P." / "Work" / "About" / "News" / "Feed" / "Contact") → halaman tujuan. Halaman aktif disorot pill lebih gelap.
- Homepage → "Read more" (intro) → About; "Explore the feed" → Feed; "Read more" (News and updates) → News; "Get in contact" → Contact; tile Weekend → case study Weekend Robotics.
- "↧ Download project images" (case study Weekend): target unduhan tidak terverifikasi — tidak ada alur unduhan yang bisa dicatat.
- Tidak ada alur form, keranjang, checkout, atau sign-in: tidak ada form apa pun di situs yang dikunjungi.

## 10. RESPONSIF

- Observasi hanya desktop (1919×998).
- Layout mobile, layout tablet, dan perilaku responsif apa pun: tidak terverifikasi — tidak ditebak.

## 11. YANG TIDAK ADA

- Loader/preloader (load pertama maupun kedua reload).
- Header atas konvensional.
- Tombol hero.
- Banner cookie/consent, pop-up, modal.
- Form kontak, form newsletter/signup, field form apa pun.
- Harga layanan/produk/toko di halaman mana pun.
- Tombol play, kontrol pause, timeline, atau durasi video di mana pun.
- Alamat Sydney di teks footer yang terlihat (hanya judul browser yang menyebut "Sydney & Melbourne"; footer hanya menampilkan alamat Melbourne).

## 12. YANG BELUM PASTI

- Durasi loader dan perilaku loader persis di load cepat/cached: tidak terverifikasi — tidak ada loader yang terlihat sama sekali, dan tidak ada durasi yang bisa diukur (tidak tercatat).
- Apakah video benar-benar autoplay/diputar dengan suara, kontrol, atau durasi di browser normal: tidak terverifikasi — di browser ini setiap elemen video melaporkan "Unable to play media." dan disabled, jadi playback, autoplay, kontrol, dan durasi tidak bisa dikonfirmasi.
- Apakah gambar di hero/feed homepage termuat penuh dan seperti apa tampilannya saat bergerak: tidak terverifikasi penuh — beberapa gambar hero masih pending/putih kosong di screenshot, dan hanya tile atas Work (kuning Weekend, hitam Pinpoint) dan hero kuning Weekend yang jelas ter-render.
- Layout mobile, tablet, hover state, timing scroll-reveal, timing carousel/auto-rotation: tidak terverifikasi — hanya desktop, durasi tidak tercatat, hover tidak diuji.
- Halaman News dan Feed: tidak dibuka di sesi ini (hanya di-link dari nav), jadi isinya tidak terverifikasi.
- Apa pun di balik sign-in, dan banner cookie yang mungkin muncul di kunjungan/region berbeda: tidak terverifikasi — tidak ada sign-in yang dicoba dan tidak ada banner yang muncul selama kunjungan ini.
- Apakah "© 2025" di homepage versus "© 2026" di tempat lain disengaja: tidak terverifikasi — hanya perbedaan seperti yang terlihat yang dilaporkan. Replika membiarkan perbedaan ini apa adanya (homepage "© Elena Vance Craft 2025", halaman lain "© Elena Vance Craft 2026").
- Urutan persis antar item feed homepage satu per satu: tidak tercatat — replika memakai urutan seperti tercantum di laporan inspeksi.
- Tujuan pasti link "Read more" (intro dan "We're a specialist team…") dan "Explore the feed": tidak tercatat secara eksplisit — replika mengarahkannya ke halaman replika yang sesuai (About / Feed).
- Daftar lengkap layanan di bawah Brand, Experience, dan Technology di halaman About: tidak tercatat — hanya daftar Strategy yang tercatat di laporan.
- Teks lengkap sebelum alamat email di "Other enquiries" dan "Want to work with us?" di halaman Contact: tidak tercatat (elipsis seperti di laporan).
- Target unduhan "↧ Download project images": tidak terverifikasi.
- Warna hex pasti, berat font, ukuran font, lebar container, padding, jarak antar-section: tidak tercatat.
