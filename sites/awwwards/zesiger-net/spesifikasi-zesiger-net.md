# SPESIFIKASI REPLIKA — nightrunone.example

- URL: https://nightrunone.example
- Jenis situs: Company profile / web development satu orang (Swiss) — single-page app: start screen split (panel + dunia mini 3D) + browse mode overlay 6 section
- Tanggal observasi: 27 Nov 2026 (03:45–03:51 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, ditelusuri via “Browse without driving”; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: nightrunone.example
- URL: https://nightrunone.example
- Jenis situs: Company profile / web development satu orang (Swiss) — SPA satu halaman dengan dunia 3D yang bisa dikendarai + mode browse
- Tanggal observasi: 27 Nov 2026 (03:45–03:51 +03), viewport desktop 1919×998

## §2. PETA SITUS

SINGLE-PAGE APP. Situs menyajikan single-page app yang sama untuk setiap path; section sebenarnya adalah anchor #home / #projects / #services / #about / #contact / #data-centre. TIDAK ADA halaman terpisah.

| Halaman / section | URL | Status observasi |
|---|---|---|
| Start screen | / | Termuat (panel kiri + dunia 3D kanan) |
| Home | /#home | Termuat (browse mode) |
| Projects | /#projects | Termuat (browse mode) |
| Services | /#services | Termuat (browse mode) |
| About | /#about | Termuat (browse mode) |
| Contact | /#contact | Termuat (browse mode) |
| Data centre | /#data-centre | Termuat (browse mode, latar navy gelap) |
| Pricing | /pricing | Memuat start screen yang IDENTIK (SPA) — tidak ada halaman pricing |
| About (path) | /about | Memuat start screen yang IDENTIK — TIDAK redirect ke #about |
| Blog | /blog | Memuat start screen yang IDENTIK — tidak ada listing blog |
| Contact (path) | /contact | Memuat start screen yang IDENTIK — TIDAK redirect ke #contact |
| Careers | /careers | Memuat start screen yang IDENTIK — tidak ada konten careers |

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Panel kiri, latar browse mode |
| Navy gelap | #14264A | Heading, latar section Data centre |
| Biru terang | #2563EB | Tombol, tautan, garis bawah nav aktif |
| Abu-abu | #6B7280 | Body copy |
| Hijau rumput | #7CB342 | Dunia 3D (rumput) |
| Biru sungai | #4A90D9 | Dunia 3D (sungai/danau) |
| Abu-abu jalan | #9AA0A6 | Dunia 3D (jalan) |
| Mint pucat | #D8F3DC | Tab vertikal “W. / Honors” |

## §4. TIPOGRAFI

- Heading sans-serif geometris tebal dan rapat; body copy sans-serif reguler yang lebih kecil.

## §5. LAYOUT UMUM

- Start screen: split screen — panel putih kiri (sekitar sepertiga lebar) + dunia 3D kanan.
- Browse mode: overlay/dialog full-width dengan nav atas dan footer.
- Section Data centre terbalik (latar navy sangat gelap, teks putih).

## §6. URUTAN SECTION PER HALAMAN

Start screen: logo + switch bahasa → panel hero (heading, sub-copy, 2 tombol, baris loading, 3 kolom instruksi, footer panel) + dunia 3D (5 label tempat) + tab “W. / Honors”.
Browse mode (per section): nav atas → konten section → tautan “Next: … →” + “Copy link” + tombol “See it in the 3D world” → footer.

## §7. PER SECTION

### Start screen — panel kiri
- Logo “nightrunone.example” kiri atas; switch bahasa “Deutsch / English” kanan atas (English terpilih).
- Heading: “Websites and web apps, made in Switzerland.”
- Sub-copy: “Drive through the world of nightrunone.example, from the projects to the data centre in the hill.”
- Tombol: solid biru terang “Start driving” (dengan chip tombol “Enter”) dan outline putih “Browse without driving”.
- Baris loading: progress bar + ikon mobil biru kecil (“Setting up the site…” 8% → “All set. Enjoy the drive!” 95% → 100%).
- Tiga kolom instruksi: “Drive — W A S D or arrow keys”, “Follow the route — The arrow at the top shows the way”, “Stop in the circle — Enter opens the place”.
- Footer panel: “Legal notice”, “Privacy”, dan “Rendered live in your browser.”
- Tab vertikal mint pucat di tepi kanan: “W. / Honors” (tautan “Awwwards Honorable Mention”).

### Start screen — dunia 3D (kanan)
- Rumput hijau, jalan dan bundaran abu-abu, sungai/danau biru dengan dermaga, rel kereta di tepi kanan, pepohonan, rumah dengan panel surya, tempat parkir dan mobil-mobil kecil. Mobil biru dan mobil merah terlihat di jalan.
- Lima label tempat bernomor, masing-masing di atas pad pemberhentian melingkar: “1 GALLERY Projects”, “2 STUDIO Services”, “3 HEADQUARTERS About nightrunone.example”, “4 PAVILION Contact”, “5 BUNKER Data centre”.

### Browse mode — nav & footer
- Nav atas: logo, “Home, Projects, Services, About, Contact, Data centre” (section saat ini digarisbawahi biru), tombol biru “Explore the 3D world” dan tombol “× Close (Escape)”.
- Footer: “© nightrunone.example · Brookmatt, Switzerland”, switch bahasa (Deutsch / English), dan “Legal notice / Privacy / Terms / Refunds”.
- Setiap section berakhir dengan tautan besar “Next: … →”, tautan “Copy link” dan tombol “See it in the 3D world”.

### #home
- Heading: “Hello — this is nightrunone.example.”
- Copy intro (diringkas): bisnis pengembangan web satu orang di Swiss yang membangun website dan web app yang cepat, andal dan “don’t just work — they tell a story”.
- Section “What makes this site different” (situs disajikan sebagai dunia yang bisa dikendarai), lalu lima building block bernomor: “1 Gallery — Projects”, “2 Studio — Services”, “3 Headquarters — About”, “4 Pavilion — Contact”, “5 Bunker — Data centre”.
- Strip: “Awards: Honourable Mention — Awwwards, for this website.”, dengan “All roads start at home.” sebagai baris penutup.

### #projects
- Heading: “Projects”, sub-heading: “Three projects: two live, one in the archive.”
- (1) “Roamview.example” — “Web app” — “Open any website, from anywhere.” — tool yang memuat website apa pun melalui proxy sehingga bisa dilihat dari lokasi berbeda, dibangun untuk mengatasi masalah situs terblokir/geo; tombol “Visit Roamview.example”.
- (2) “DomainWarden.example” — “Web app” — “Every domain’s security, at a glance.” — memeriksa DNS, mail dan setup keamanan sebuah domain, memberi skor dan langkah berikutnya; tombol “Visit DomainWarden.example”.
- (3) “IPscope.example” — “Tool” — “Archived” — “Look up any IP address.” — menampilkan IP, lokasi dan provider pengunjung, kemudian diarsipkan karena browser dan VPN membuatnya kurang berguna; tombol “Read the post-mortem”.

### #services
- Heading: “Services”, sub-heading: “From the first idea to the final detail.”
- Tiga baris: “Websites with character” (situs khas, cepat, aksesibel yang dibangun bersama klien, dari sketsa pertama hingga launch); “Web apps with substance” (tool/dashboard dengan UI bersih yang membuat data kompleks jadi sederhana); “Support that thinks ahead” (perawatan berkelanjutan setelah launch — monitoring, update dan perbaikan “before you notice something is wrong”).
- “How a project works”: empat langkah — “1 Understand” (panggilan 15 menit untuk mempelajari yang dibutuhkan), “2 Design” (sketsa/layout dalam kontak dekat), “3 Build” (dibangun dan dites di perangkat nyata), “4 Evolve” (diluncurkan, diukur dan ditingkatkan).

### #about
- Heading: “About nightrunone.example”, sub-heading: “Swiss roots, a clear idea: quality before speed.”
- Intro (diringkas): satu orang, berbasis di Brookmatt, Swiss, yang mendirikan bisnis dan membangun website/web app, dan yang juga menjalankan Roamview.example dan DomainWarden.example.
- Tiga heading lanjutan TANPA body copy yang terlihat di bawahnya dalam tampilan observasi: “The story”, “Swiss roots” dan “Quality before speed”.
- Caption potret: “Felix Brandt — Founder & developer”, dengan “nightrunone.example — Brookmatt, Switzerland” sebagai lokasi.
- “Next: Contact”.

### #contact
- Heading: “Contact”, sub-heading: “Every project starts with a conversation.”
- Copy pendek: “Write to us — or simply book a free call and tell us about your project.”
- Form (tidak diisi): field “Name”, “Email”, “Tell us about your project”, select “Budget” dengan placeholder “Select your budget”, dan tombol “Send message”; catatan “No spam, no newsletter. We reply within one working day.”
- Kotak “Prefer to talk?”: “Book a free call” (30 menit, dengan kalender) dan email “hello@nightrunone.example”.
- Heading FAQ (tidak dibuka, jawaban TIDAK dibaca): “How quickly do I get a reply?”, “What does a project cost?”, “Do you also handle hosting?”, “I only need a small change — is that possible?”, “Do you work with agencies?”

### #data-centre (latar navy gelap, teks putih)
- Heading: “The network behind nightrunone.example”.
- Intro: “25 servers in eight data centres on three continents serve 400,000 customers a month, from every country in the world.”
- Angka kunci: “25 Servers worldwide”, “400,000 Customers a month”, “8 Data centres”, “Every country — Customers all over the world”.
- Peta dunia bertitik (“Each dot is a data centre, each line a link between two of them.”) dan daftar “Locations”: Europe — 5 data centres — Brookmatt, Frankfurt, Nuremberg, Gravelines, Helsinki; North America — 2 — Beauharnois, Salt Lake City; Asia — 1 — Singapore.
- Baris penutup: “Down in the bunker, every data centre has its own block of server racks, with its code and city on the roof.” “Next: Home” menutup loop.

## §8. KOMPONEN & INTERAKSI

- Loader progress bar + ikon mobil berjalan (8% → 95% → 100%, durasi tidak tercatat).
- Dunia 3D live-rendered (mobil berpindah posisi antar tampilan) — replika memakai peta/diagram bergaya + panel berlabel, BUKAN dunia 3D sungguhan.
- Browse mode: overlay full-width; nav + tautan “Next” mengganti section; tombol “× Close (Escape)” menutup overlay kembali ke start screen.
- Mode “Start driving” TIDAK dimulai — tidak dibangun; tombol “Start driving” di replika menampilkan catatan bahwa mode driving tidak terverifikasi.
- Tidak ada carousel, tidak ada video.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader progress bar + ikon mobil | Page load | Progress bar di bawah panel kiri: “Setting up the site…” 8% dengan ikon mobil biru kecil yang berjalan di sepanjang bar; setelah reload “All set. Enjoy the drive!” 95% lalu 100% | Bar: background 0.8s ease delay 0.7s (isi scaleX digerakkan JS); ikon mobil car-idle 0.3s ease-in-out infinite alternate; judul intro naik 0.9s cubic-bezier(.16,1,.3,1) stagger 70ms (CSS) | Terverifikasi |
| 2 | Dunia 3D live-rendered | Page load | Scene 3D di-render live — mobil di posisi yang sedikit berbeda antar tampilan | Marker dunia: post-bob 0.9s ease-in-out infinite, post-hop 1.2s ease-in-out infinite, post-fall 0.7s cubic-bezier(0.3,0,0.4,1) forwards (CSS); dunia 3D sendiri WebGL/JS, tanpa durasi di CSS | Terverifikasi |
| 3 | Perubahan section browse mode | Klik tautan Next / nav | Section berganti via tautan “Next” dan nav browse mode | Panel masuk 0.45s cubic-bezier(0.2,0.9,0.25,1); sheet 440ms; fade jawaban 200ms (CSS) | Terverifikasi |
| 4 | Mode Start driving | Klik “Start driving” | Mode “Start driving” TIDAK dimulai — tidak ada driving yang dilakukan | Panel intro keluar 0.7s cubic-bezier(0.7,0,0.2,1) delay 0.35s; mobil car-hop 0.5s cubic-bezier(0.3,0.9,0.4,1.4) delay 0.45s (CSS); mode driving tidak dijalankan live | BELUM terverifikasi |
| 5 | Video autoplay | Page load | TIDAK ADA video yang terlihat diputar | 0 <video> di HTML mentah | TIDAK ada |
| 6 | Efek hover | Hover | Hover tidak dites saat observasi | Hover 400ms (--dur-hover); tint 160ms; translate 280ms cubic-bezier(0.2,0.9,0.25,1) (CSS) | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 2 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
## §9. ALUR

- Start screen → “Browse without driving” → overlay browse mode → nav / tautan “Next” antar section → “× Close (Escape)” kembali ke start screen.
- Form contact (tidak diisi): Name → Email → Tell us about your project → Budget (select) → Send message.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati; tampilan mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada harga, mata uang atau biaya di mana pun; tidak ada halaman pricing/about/blog/contact/careers terpisah (SPA — semua path memuat start screen yang identik); tidak ada dialog cookie; tidak ada video atau carousel; tidak ada mode driving yang terverifikasi.

## §12. YANG BELUM PASTI

- Mode “Start driving” (driving 3D) TIDAK dimulai dan TIDAK teramati — jangan karang perilaku driving.
- Jawaban FAQ contact TIDAK dibuka — jangan karang jawabannya.
- Tiga heading About (“The story”, “Swiss roots”, “Quality before speed”) tidak menampilkan body copy dalam tampilan observasi — jangan karang isinya.
- Tautan eksternal (Roamview.example, DomainWarden.example, post-mortem IPscope.example), “Book a free call”, “Explore the 3D world” / “See it in the 3D world”, “Copy link”, tautan badge Awwwards, dan tautan Legal notice / Privacy / Terms / Refunds tidak dibuka.
- Switch bahasa Deutsch tidak dipakai; versi Jerman tidak terverifikasi — replika hanya EN.
- Pemeriksaan gambar browser sesekali menandai gambar logo kecil kiri atas sebagai tidak tersedia/gagal di-decode, meskipun logo “nightrunone.example” terlihat jelas di screenshot — replika memakai teks logo.
