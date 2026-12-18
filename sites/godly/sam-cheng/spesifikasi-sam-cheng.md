# SPESIFIKASI REPLIKA — Cinder Press 27

- URL: https://cinderpress27.example (tidak ada redirect yang teramati)
- JENIS SITUS: Portfolio product designer — homepage + /about + 4 sub-halaman 404
- Tanggal observasi: 28 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Cinder Press 27
- URL: https://cinderpress27.example
- Judul tab homepage: "Cinder Press 27 | Product Designer"
- Bahasa: Inggris.
- Jenis: portfolio product designer — hero, satu proyek (Ballotline), pendekatan, ajakan kerja sama, footer; /about ada; /pricing, /blog, /contact, /careers 404.

## §2. PETA SITUS

- / (homepage) — LOADED: header sticky, hero, Work (Ballotline), Approach, "Let's work together.", footer.
- /pricing — 404 (tab "Cinder Press 27 | Product Designer", H1 "404", H2 "This page could not be found.").
- /about — ADA (tab "About | Cinder Press 27", H1 "Hello, I'm Wren!", pill "About me", Experience di bawah).
- /blog — 404, sama seperti /pricing.
- /contact — 404, sama seperti /pricing.
- /careers — 404, sama seperti /pricing.

## §3. PALET WARNA

- Latar halaman: krem (cream).
- Teks utama: #2b2b2b / #262626 (hampir hitam).
- Putih: #fff; latar terang: #fafafa.
- Hijau tua: #306032 (garis tipis di bawah header, header 404).
- Oranye: #FF5D1F; merah: #e40014; biru tua: #0B1D51.
- Font: sans geometris (sans), serif italic (serif), monospace (mono).

## §4. HEADER

- Kiri: "◆ Cinder Press 27". Kanan: "work", "play", "about", lalu tiga ikon "View resume", "LinkedIn", "Email". Garis tipis hijau tua di bawah header. Header tidak punya link pricing, blog, contact, atau careers.
- Sticky: header tampak sticky/fixed di cek pasca-reload — terlihat di atas saat halaman di-scroll ke area footer dan setelah scroll 0,7 layar dari atas. Catatan: di pass pertama header tidak terlihat di screenshot saat scroll ke bawah (mungkin timing render/screenshot; perilaku hide-on-scroll tidak bisa dikesampingkan).
- Tidak ada announcement bar.

## §5. URUTAN SECTION HOMEPAGE

1. Hero — pill "Welcome". H1 persis: "Wren is a product designer building for social good." ("Wren is a " serif italic, "product designer " sans bold, "building for " serif italic, "social good." sans bold — class H1: mb-6 max-w-4xl text-4xl leading-tight tracking-tight md:text-5xl lg:text-6xl). Sub-copy (diringkas): Wren merancang pengalaman berbasis riset dan berpusat pada manusia untuk dunia yang lebih adil dan tangguh, dengan ketertarikan pada makanan, iklim, dan membangun komunitas. Link: "View my work". Gambar hero (alt di halaman): "Mountain landscape" dengan caption "another world is possible", dan "Oranges on a tree" dengan caption "good systems bear fruit" — di screenshot keduanya hanya tampil sebagai kotak persegi panjang bulat ber-outline kosong (tidak ter-render).
2. Work — pill "Work". Hanya satu proyek yang ditampilkan:
   - H2 persis: "Ballotline"
   - Tag: "civic tech", "0→1"
   - Deskripsi (diringkas): aplikasi civic-engagement yang memudahkan identifikasi dan kontak pejabat terpilih.
   - Gambar proyek: foto gunung berkabut dengan mock-up ponsel aplikasi di atasnya. Layar ponsel berubah otomatis (lihat §8A baris 3).
3. Approach — kata "Approach" ditampilkan sebagai label section, bukan H2. Tiga kartu H3:
   - "Start with curiosity" — diringkas: dekati masalah dengan pikiran terbuka, dengarkan dan pelajari sebelum menyimpulkan, pusatkan pengalaman manusia.
   - "Make, test, improve" — diringkas: bereksperimen sering, cari feedback sejak awal, bekerja tidak sempurna di banyak iterasi.
   - "Design as a form of care" — diringkas: merancang bersama komunitas, bukan hanya untuk mereka, karena orang yang paling dekat dengan masalah paling memahaminya.
4. H2 persis: "Let's work together."
   - Copy (diringkas): Wren terbuka untuk peran full-time, kontrak, dan kolaborasi, terutama proyek di persimpangan desain, teknologi, dan dampak sosial, dan mengundang orang-orang seperti itu untuk menghubungi.
   - Link email: "hello@cinderpress27.example".
5. Footer — link email "hello@cinderpress27.example" di kiri; tengah link "email", "resume", "linkedin" dipisah "•"; kanan "© Cinder Press 27, 2026". Tombol "Scroll to top" (ikon panah atas, kanan bawah) muncul setelah scroll.

## §6. HARGA & STATISTIK

- Tidak ada harga di mana pun. Homepage dan /about tidak menampilkan harga, dan /pricing adalah 404, jadi tidak ada pricing, mata uang, atau plan yang teramati.
- Tidak ada statistik angka.

## §7. DETAIL HOMEPAGE

- Hero: pill "Welcome" + H1 + sub-copy + link "View my work" + dua gambar (hanya kotak outline kosong di observasi, dengan caption "another world is possible" dan "good systems bear fruit").
- Proyek Ballotline: H2 "Ballotline", tag "civic tech" dan "0→1", gambar gunung berkabut + mock-up ponsel yang layarnya berubah otomatis (loop): "Legislative activity" (bill "Keep Early Learning Funded Act of 2025", "SECURE Homes Act", "Fair Loans for Growers Act of 2025") → "Your representatives" ("Owen Thatcher", "Marisa Delacorte") → layar profil "Marisa Delacorte" → kembali ke "Legislative activity". Panah kursor hitam kecil juga bergerak di dalam layar ponsel antar observasi. Disajikan sebagai gambar di struktur halaman, BUKAN video.
- Tidak ada video player, kontrol video, atau indikator autoplay/muted/loop di homepage maupun di atas sub-page manapun; tidak ada elemen video di struktur halaman yang diobservasi.
- Tidak ada loader/spinner di halaman manapun. Screenshot homepage pertama hampir kosong (cream) dengan hanya pill "Work" yang terlihat, tanpa spinner.
- Tidak ada cookie dialog atau pop-up di homepage maupun di atas sub-page manapun — tidak ada teks cookie dan tombol pop-up.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Hero & header fade-in saat load | Load | Di load pertama hero dan header tidak terlihat di screenshot — hanya halaman cream kosong dengan pill "Work" — padahal teks ada di halaman. Setelah reload, header, H1, sub-copy, dan link "View my work" terlihat (konsisten dengan fade-in / delayed reveal saat load) | enter .15s ease (terverifikasi di CSS); default transition .15s | Terverifikasi |
| 2 | Gambar termuat progresif | Load | Di pass pertama halaman melaporkan 0 gambar ter-decode dan beberapa pending, dengan placeholder abu/kosong; setelah reload, gambar gunung Ballotline dan mock-up ponsel ter-decode dan terlihat | enter .15s ease (terverifikasi di CSS) | Terverifikasi |
| 3 | Mock-up ponsel Ballotline berganti layar otomatis (loop) | Load | Layar ponsel berubah otomatis tanpa klik: "Legislative activity" → "Your representatives" → profil "Marisa Delacorte" → kembali ke "Legislative activity"; panah kursor hitam kecil bergerak di dalam layar ponsel; berulang, tampak loop | berubah otomatis tanpa klik, tampak berulang (loop) (terverifikasi observasi); durasi per layar tidak tercatat di CSS | Terverifikasi |
| 4 | Tombol "Scroll to top" muncul setelah scroll | Scroll | Tombol panah atas muncul di kanan bawah setelah scroll ke bawah homepage; tidak terlihat di paling atas | tombol muncul setelah scroll (terverifikasi observasi); tanpa nilai durasi di CSS | Terverifikasi |
| 5 | Header 404 fade-in saat load | Load | Di halaman 404, header tampak pucat/pudar di screenshot pertama dan berkekuatan hijau tua penuh di screenshot berikutnya (konsisten dengan fade-in saat load) | enter .15s ease (terverifikasi di CSS) | Terverifikasi |
| 6 | Video | Load | Tidak ada video player, kontrol video, atau indikator autoplay/muted/loop di homepage maupun di atas sub-page manapun; layar ponsel Ballotline disajikan sebagai gambar, bukan video | 0 <video> di HTML mentah | TIDAK ada |
| 7 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog atau pop-up di homepage maupun di atas sub-page manapun; tidak ada teks cookie dan tombol pop-up | 0 "cookie" di HTML mentah | TIDAK ada |
| 8 | Loader / spinner | Load | Tidak ada loader atau spinner di halaman manapun; screenshot pertama hampir kosong (cream) dengan hanya pill "Work" — tanpa spinner | 0 elemen loader/spinner di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 0 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Link "View my work", "work", "play", "about", resume, LinkedIn, email: tidak diklik — tujuan tidak terverifikasi.
- Tombol "Scroll to top": tidak diklik (hanya kemunculannya yang teramati).
- Link /about "my resume" dan "hello@cinderpress27.example": tidak diklik.

## §9. SUBPAGE

- /pricing: 404. Tab "Cinder Press 27 | Product Designer". H1 "404", H2 "This page could not be found.", header normal di atas, area kosong besar di bawah. Tidak ada footer yang terlihat di viewport atas.
- /about: ADA. Tab "About | Cinder Press 27". Pill "About me" dengan emoji tangan melambai. H1 persis: "Hello, I'm Wren!" ("Hello, I'm" italic, "Wren!" bold). Copy (diringkas): jalan Wren ke desain melewati urban farm, konter kafe, dan tim startup, masing-masing memperdalam apresiasi terhadap pengalaman yang dibuat dengan thoughtful dan menyatukan orang; desain digambarkan sebagai alat kuat untuk membayangkan dan mewujudkan masa depan yang lebih layak huni bagi manusia dan planet, dikejar lewat human-centred design, systems thinking, dan equity work. Di luar kerja, Wren membuat (dan makan) es krim, menjelajah alam, dan bermain dengan kucing Pickle. Link di copy atas: "my resume" dan "hello@cinderpress27.example". Gambar di atas tidak ter-render: potret ("Cinder Press 27 in Chinatown holding green grapes on a skewer", kredit "photo by Ines Varga") dan gambar Mexico City yang lebih kecil ("Sunlit living room with garden view in Mexico City", caption "cdmx snapshot") hanya tampil sebagai kotak outline kosong. Link header "about" digarisbawahi di halaman ini. Di tepi bawah viewport atas, section berikutnya baru terlihat: pill "Experience" dan entri pertama "Product Designer • Ballotline", "2025–Present". Sisa section itu tidak diobservasi (halaman tidak di-scroll).
- /blog: 404, sama seperti /pricing.
- /contact: 404, sama seperti /pricing.
- /careers: 404, sama seperti /pricing.

## §10. FOOTER

- Email "hello@cinderpress27.example" di kiri; tengah "email", "resume", "linkedin" dipisah "•"; kanan "© Cinder Press 27, 2026". Tombol "Scroll to top" (panah atas, kanan bawah) muncul setelah scroll.
- Halaman 404: tidak ada footer yang terlihat di viewport atas.

## §11. ALUR (FLOW)

- Homepage: load pertama (halaman cream hampir kosong, hanya pill "Work") → reload → header, H1, sub-copy, "View my work" terlihat → scroll → Work (Ballotline, layar ponsel berubah otomatis) → Approach → "Let's work together." → footer; tombol "Scroll to top" muncul setelah scroll.
- /about: load → pill "About me" + H1 "Hello, I'm Wren!" + copy + gambar (kotak outline kosong) → tepi bawah: pill "Experience" + "Product Designer • Ballotline", "2025–Present".
- /pricing, /blog, /contact, /careers → 404 (H1 "404" + H2 "This page could not be found.").

## §12. YANG BELUM PASTI

- Apakah header sticky di semua kasus: terlihat di atas saat di-scroll ke bawah di cek pasca-reload, tapi tidak terlihat di screenshot pass pertama — mungkin timing render/screenshot, tapi perilaku hide-on-scroll tidak bisa dikesampingkan.
- Apakah gambar hero "Mountain landscape" dan "Oranges on a tree", serta potret /about dan gambar Mexico City, pernah ter-render dengan benar: tetap kotak outline kosong di setiap screenshot, halaman melaporkannya sebagai pending.
- Mekanisme, timing, atau loop persis animasi ponsel Ballotline, dan apakah itu video, GIF, atau frame prototype scripted: tidak ada elemen video atau kontrol yang terlihat, durasi tidak diukur.
- Apa pun di bawah viewport atas /pricing, /about, /blog, /contact, dan /careers, termasuk apakah halaman 404 punya footer dan section Experience, Skills + tools, dan Currently di /about yang lengkap.
- Tujuan link mana pun (termasuk "View my work", "work", "play", "about", resume, LinkedIn, email) — tidak ada yang diklik.
- Apakah cookie dialog, pop-up, loader, atau announcement bar muncul belakangan, di load yang lebih lambat, atau setelah interaksi — tidak ada yang muncul selama observasi.
- H1 counts: 1/1/1/1/1/1. §8A: 5V / 0B / 3X.
