# SPESIFIKASI REPLIKA — GridRunner Lab
# URL: https://gridrunnerlab.example
# JENIS SITUS: Company profile / landing page (aplikasi font manager Mac/iPhone, satu halaman panjang + 2 halaman sekunder)
# Tanggal observasi: 22 Nov 2026, 14:44–14:59 WIB (Fase 1, bagian dari riset OnePageGallery 10 situs) dan 22 Nov 2026, 19:30–19:44 WIB (Fase 0 batch 1)
# Catatan: TIDAK ADA hex yang terlihat di situs — warna dideskripsikan sebagaimana terlihat, bukan diinventarisasi sebagai hex. Penelitian menegaskan: "no hex codes were visible on any live site or Gallery page — colours are described as seen, never invented."
# Sumber: ~/workspace/design-prompts/onepagelove-research-2026-11-22.md (Fase 1, bagian 4 GridRunner Lab — sumber utama isi/teks) dan ~/workspace/replika-website/onepagelove-fase-0-batch1-2026-11-22.md (Fase 0, bagian 04 GridRunner Lab — sumber jenis situs + peta situs)

---

## 1. IDENTITAS
- Nama situs: GridRunner Lab
- URL: https://gridrunnerlab.example (dikunjungi dengan ?ref=onepagelove; halaman OnePageGallery: https://gridrunnerlab.example diterbitkan 18 Nov 2026, oleh Velora 793; typeface San Francisco; style Typographic; harga di Gallery: $79 once)
- JENIS SITUS: Company profile / landing page — satu halaman panjang yang mempresentasikan satu produk (aplikasi font manager untuk Mac dan iPhone). Bukan toko, bukan blog, bukan portofolio, bukan SaaS/dashboard.
- Tagline produk: "A home for your fonts"
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: SATU HALAMAN utama + DUA halaman sekunder. Tidak ada login, paywall, atau langganan di mana pun.
- Halaman utama (ditiru dulu): Homepage — https://gridrunnerlab.example — semua section dicapai lewat anchor in-page. Nav atas berupa anchor dalam halaman homepage: Features (#features), iPhone (#iphone), Pricing (#pricing), Download (App Store).
- Halaman 2: Changelog — https://gridrunnerlab.example — halaman terpisah. Dicapai dari link footer homepage "Changelog". Isi halaman ini TIDAK terekam verbatim dalam observasi (lihat §12).
- Halaman 3: Support — https://gridrunnerlab.example — halaman terpisah. Dicapai dari link footer homepage "Support". Isi halaman ini TIDAK terekam verbatim dalam observasi (lihat §12).
- Tautan footer lain: "Terms" dan "Privacy" (URL-nya tidak tertangkap dalam pass Fase 0), dan "Press Kit" (URL-nya tidak tertangkap dalam pass Fase 0). Halaman-halaman tersebut TIDAK dibangun dalam pass ini — hanya Changelog dan Support yang menjadi halaman sekunder replikasi (sesuai Fase 0: "Replikasi dulu: Homepage (termasuk section Features, iPhone, Pricing) + Changelog + Support").
- Hierarki: homepage halaman primer; Changelog dan Support halaman sekunder. Urutan replikasi: homepage, lalu Changelog, lalu Support.
- Pembelian: dijual via App Store (nav "Download (App Store)"). URL App Store yang persis TIDAK tertangkap dalam observasi — jangan dikarang (lihat §12).
- Sifat konten: STATIS (teks dan angka tetap). Tidak ada harga live, stok, feed, atau data API. Tidak ada video, audio, peta, 3D, atau embed pihak ketiga; hanya screenshot/ilustrasi aplikasi. Bahasa: Inggris saja, tidak ada pengalih bahasa. Tidak ada mode gelap/terang. Latar terang (lihat konflik di §12: Fase 0 mencatat "Latar gelap dengan aksen pink" — bertentangan dengan catatan Fase 1; spesifikasi ini mengikuti Fase 1 sebagai otoritatif untuk isi).

## 3. PALET WARNA (dideskripsikan sebagaimana terlihat — TIDAK ADA hex yang terlihat di situs)
- Latar halaman: putih bersih.
- Teks utama: hitam.
- Kartu bento: abu muda lembut (light-grey).
- Aksen kecil terang: label "NEW" oranye; kartu spesimen biru dan ungu; screenshot aplikasi hitam.
- Tombol: pill hitam gelap dengan teks putih.
- Section CTA akhir: hitam gelap (latar hitam, teks putih).
- Spesimen font sendiri adalah warnanya — tiap nama font ditampilkan dalam typeface-nya sendiri (script "Handel", blackletter "Hamburg", grotesque "Neue Grotesque").
- TIDAK ADA nilai hex yang terlihat di situs atau di halaman Gallery — penelitian menegaskan warna dideskripsikan sebagaimana terlihat dan tidak pernah diinventarisasi. Spesifikasi ini TIDAK memuat inventaris hex; nilai hex apa pun di replika adalah perkiraan visual dari deskripsi di atas dan harus dicatat sebagai perkiraan, bukan nilai dari stylesheet.

## 4. TIPOGRAFI
- Satu keluarga font: system sans (tercatat di Gallery: typeface San Francisco), dipakai di seluruh halaman.
- Heading: besar, BOLD (teramati) — headline "A home for your fonts." besar dan bold.
- Body: berat regular (teramati).
- Spesimen font: tiap nama font ditampilkan dalam typeface-nya sendiri — script ("Handel"), blackletter ("Hamburg"), grotesque ("Neue Grotesque"). Nama-nama spesimen lain dalam baris enam kartu TIDAK terekam (lihat §12).
- Tidak ada nama font lain yang dipublikasikan — jangan karang nama font; pakai system sans yang mirip (San Francisco / system-ui / Helvetica / Arial) dan pendekatan gaya untuk spesimen (script, blackletter, grotesque).
- Radius sudut: besar/lembut pada kartu bento (soft light-grey rounded-corner bento cards) dan tombol pill membulat penuh (black rounded pill buttons).
- Bayangan: tidak ada bayangan keras yang tercatat; kartu bento abu muda lembut tanpa bayangan menonjol yang teramati.
- Garis pemisah: tidak ada garis pemisah keras yang tercatat.

## 5. LAYOUT UMUM
- Satu halaman panjang, konten terpusat (hero centred), dengan section bento lebar.
- Header: satu baris — wordmark kiri, tombol pill kanan (nav anchor di antaranya, menurut Fase 0).
- Hero: centred — pills "Mac" dan "iOS" di atas headline, subhead di bawah headline, baris harga/CTA, lalu screenshot aplikasi besar yang terpusat.
- Section bento "All your fonts": grid kartu abu muda rounded dengan ukuran bervariasi (kartu besar berisi daftar font panjang, kartu hitam Before/After, kartu statistik besar).
- Section "Syncs everywhere.": tiga screenshot iPhone tinggi berdampingan.
- Section CTA akhir: blok hitam gelap lebar penuh (full-width) dengan teks putih.
- Footer: baris bawah dengan copyright dan tautan.
- Jarak antar-section: tidak diukur dalam observasi; whitespace bersih dan lapang (desain "clean").

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header (fixed? — tidak terverifikasi; lihat §12) + nav anchor
2. Hero — pills "Mac" / "iOS", headline "A home for your fonts.", subhead, baris "Get GridRunner Lab for $79 — One time payment. Yours forever.", screenshot aplikasi gelap dengan stiker "NEW" oranye dan "Install" biru
3. Baris enam kartu spesimen font kecil
4. Headline strip "Font organization, as it should be." + pill hitam kecil "NEW"
5. Section bento besar "All your fonts" (kartu abu: "One place for everything" + daftar font panjang; "All your fonts, organized"; "Folders, tags, and…"; kartu hitam Before/After dengan toggle dan tombol "Scan my Fonts"; kartu statistik "Fonts / 3,012 / Fonts: 312 / Tags: 8")
6. Section "Syncs everywhere." — tiga screenshot iPhone tinggi (App Store rating 5.0, "Type" view, "Collections")
7. Section "Browse. Preview. Install." (isi detail tidak terekam — lihat §12)
8. Daftar fitur besar / "big feature list" (isi detail tidak terekam — lihat §12)
9. Tabel perbandingan besar "GridRunner Lab vs. Type Shelf, GlyphBase, LeftType" (baris Yes/No — nilai per kolom tidak terekam, lihat §12)
10. Pricing — "A one-time purchase of $79" ("No subscriptions. Buy once, use forever. Mac & iPhone included")
11. FAQ accordion (6 pertanyaan; hanya 1 pertanyaan yang terekam — lihat §12)
12. CTA akhir gelap hitam — "A home for your fonts." + "Get GridRunner Lab for $79" + baris ikon aplikasi kecil
13. Footer — "© 2026 Velora 793 LLC", "Changelog", "Support", "Terms", "Privacy" (dan "Press Kit" menurut Fase 0)
Halaman Changelog: header + isi changelog (tidak terekam verbatim) + footer.
Halaman Support: header + isi support (tidak terekam verbatim) + footer.

## 7. PER SECTION
### 7.1 Header
- Kiri: wordmark "GridRunner Lab" dengan logo swirl hitam (black swirl logo). Klik wordmark → homepage (tidak diverifikasi satu per satu; pola umum).
- Tengah (menurut Fase 0): nav anchor — "Features" (#features), "iPhone" (#iphone), "Pricing" (#pricing), "Download" (App Store). Catatan Fase 1 hanya mencatat wordmark kiri dan tombol kanan; daftar nav ini berasal dari Fase 0.
- Kanan: tombol pill gelap kecil "Get GridRunner Lab".
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, hamburger (di desktop; perilaku mobile tidak terverifikasi).
- Apakah header fixed saat scroll — TIDAK terverifikasi (lihat §12).

### 7.2 Hero
- Layout: centred (rata tengah).
- Pills kecil di atas headline: "Mac" dan "iOS".
- Headline besar bold, verbatim: "A home for your fonts."
- Subhead, verbatim: "The font manager for people who take their letters seriously."
- Baris harga/CTA, verbatim: "Get GridRunner Lab for $79 — One time payment. Yours forever."
- Gambar: screenshot aplikasi GridRunner Lab yang gelap (dark app screenshot of GridRunner Lab window), terpusat, dengan dua stiker kecil yang tumpang tindih (overlapping): stiker oranye kecil "NEW" dan stiker biru "Install".
- Tombol: tidak ada tombol terpisah yang tercatat di hero selain baris "Get GridRunner Lab for $79" itu sendiri (apakah baris itu tombol/link atau teks biasa — tidak terverifikasi; lihat §12).

### 7.3 Baris enam kartu spesimen font
- Enam kartu kecil berjajar di bawah hero.
- Tiap kartu menampilkan satu nama font dalam typeface-nya sendiri. Yang terekam: script "Handel", blackletter "Hamburg", grotesque "Neue Grotesque".
- Tiga kartu lainnya: nama font TIDAK terekam (lihat §12) — jangan dikarang.
- Kartu spesimen biru dan ungu termasuk aksen warna di halaman ini (lihat §3).

### 7.4 Headline strip "Font organization, as it should be."
- Headline strip, verbatim: "Font organization, as it should be."
- Diikuti/didampingi pill hitam kecil: "NEW".
- Posisi persis pill "NEW" terhadap headline strip tidak terekam detail — jangan dipindah ke section lain.

### 7.5 Section bento "All your fonts"
- Heading section, verbatim: "All your fonts"
- Kartu-kartu abu muda (grey cards) dengan sudut membulat lembut:
  - Kartu "One place for everything" — berisi daftar font panjang, verbatim yang terekam: "Serif One, Sans One, Grotesk Two, Book Serif, etc." (daftar lengkap TIDAK terekam — "etc." adalah bagian dari catatan, bukan isi situs; lihat §12).
  - Kartu "All your fonts, organized" (isi detail tidak terekam — lihat §12).
  - Kartu "Folders, tags, and…" — judul terekam dengan elipsis "…" persis seperti di catatan (kemungkinan judul terpotong dalam catatan observasi; jangan "melengkapi" judulnya — lihat §12).
  - Kartu hitam "Before/After" — kartu perbandingan gelap dengan toggle "Before — After" berupa pill klik (instant swap, terverifikasi live 23 Nov 2026) dan tombol "Scan my Fonts". Progress bar berjalan 0%→100% saat Scan & Cleanup, dengan teks status yang berubah dan list library yang swap messy→grouped (terverifikasi live 23 Nov 2026; nilai statis "78%" lama DIBANTAH — lihat §12).
  - Kartu statistik besar, verbatim: "Fonts / 3,012 / Fonts: 312 / Tags: 8" — urutan dan format persis seperti tercatat (label "Fonts" muncul dua kali: "Fonts / 3,012" dan "Fonts: 312"; jangan "memperbaiki" duplikasi ini).

### 7.6 Section "Syncs everywhere."
- Heading, verbatim: "Syncs everywhere."
- Tiga screenshot iPhone tinggi berdampingan.
- Yang terekam dari ketiganya: App Store rating 5.0, tampilan "Type", "Collections".
- Pada saat screenshot observasi, ketiga screenshot iPhone masih loading sebagai persegi hitam membulat (black rounded rectangles) — isi layar iPhone di atas adalah deskripsi dari struktur/catatan, bukan yang terlihat penuh di screenshot.
- Penempatan persis label "Type" dan "Collections" (apakah di dalam screenshot atau sebagai caption) tidak terekam detail — lihat §12.

### 7.7 Section "Browse. Preview. Install."
- Heading, verbatim: "Browse. Preview. Install."
- Isi section ini (teks, gambar, komponen) TIDAK terekam dalam observasi — jangan dikarang (lihat §12).

### 7.8 Daftar fitur besar ("big feature list")
- Daftar fitur besar tercatat ada di halaman setelah section "Browse. Preview. Install.".
- Isi/butir daftar TIDAK terekam dalam observasi — jangan dikarang (lihat §12).

### 7.9 Tabel perbandingan
- Judul tabel, verbatim: "GridRunner Lab vs. Type Shelf, GlyphBase, LeftType"
- Kolom: GridRunner Lab, Type Shelf, GlyphBase, LeftType (urutan sesuai judul).
- Baris (Yes/No), verbatim nama barisnya: Font folders, Tags, Font activation, Font sync, Font library backups, Font preview, Auto activation, Free trial.
- Nilai Yes/No per sel TIDAK terekam dalam observasi — jangan dikarang (lihat §12).

### 7.10 Pricing
- Heading/teks harga, verbatim: "A one-time purchase of $79"
- Sub-teks, verbatim: "No subscriptions. Buy once, use forever. Mac & iPhone included"
- HARGA YANG DIPAKAI DI SINI ADALAH $79 (mengikuti Fase 1/research + Gallery "$79 once"). KONFLIK: Fase 0 mencatat "harga one-time $24.99 / paket gratis, dijual via App Store" — konflik ini TIDAK diselesaikan diam-diam; dicatat di §12. Jangan pakai $24.99 di build.
- Apakah ada tombol CTA di section pricing — tidak terekam (lihat §12).

### 7.11 FAQ accordion
- Model: accordion (klik untuk buka, sisanya tersembunyi) — interaktif.
- Jumlah: 6 pertanyaan.
- Satu pertanyaan terekam, verbatim: "Do I need GridRunner Lab if I use Type Shelf?"
- Lima pertanyaan lain + semua jawaban TIDAK terekam dalam observasi — jangan dikarang (lihat §12).

### 7.12 CTA akhir (gelap hitam)
- Blok hitam gelap (dark black final CTA).
- Headline, verbatim: "A home for your fonts."
- Tombol/teks CTA, verbatim: "Get GridRunner Lab for $79"
- Baris ikon aplikasi kecil (row of tiny app icons) di bawah/di dalam blok CTA.
- Isi persis ikon-ikon itu (aplikasi apa saja) tidak terekam — lihat §12.

### 7.13 Footer
- Baris copyright, verbatim: "© 2026 Velora 793 LLC"
- Tautan footer, verbatim: "Changelog", "Support", "Terms", "Privacy".
- Menurut Fase 0, footer juga memuat tautan "Press Kit" (URL tidak tertangkap).
- Tidak ada alamat email, nomor telepon, alamat fisik, atau tautan sosial yang terekam di footer.
- Urutan persis tautan footer tidak terekam — jangan diklaim sebagai urutan terverifikasi (lihat §12).

### 7.14 Halaman Changelog (/changelog/)
- Halaman terpisah, dicapai dari footer homepage.
- Isi halaman TIDAK terekam verbatim dalam observasi. Replika hanya berisi penanda, bukan karangan (lihat §12).

### 7.15 Halaman Support (/support/)
- Halaman terpisah, dicapai dari footer homepage.
- Isi halaman TIDAK terekam verbatim dalam observasi. Replika hanya berisi penanda, bukan karangan (lihat §12).

## 8. KOMPONEN & INTERAKSI
- Toggle Before/After: TOGGLE KLIK — pill Before/After, klik, instant swap (terverifikasi live 23 Nov 2026). Model interaksinya adalah klik, BUKAN geser/drag. Jangan dibuat draggable handle.
- Tombol "Scan my Fonts": tombol di kartu Before/After. Perilaku kliknya (apakah memulai animasi scan) tidak terekam — jangan dikarang; di replika tombol tidak memicu aksi yang tidak terobservasi.
- Progress bar "Scan progress: 78%": tampil dengan nilai 78%. Apakah nilainya statis atau animasi saat scan — tidak terekam; di replika tampil statis 78%.
- FAQ accordion: klik pertanyaan untuk membuka jawabannya; sisanya tersembunyi (model accordion, bukan semua tampil sekaligus).
- Tabel perbandingan: interaktif menurut catatan ("comparison table and FAQ accordion interactive") — sifat interaktif persisnya (sort? highlight kolom?) tidak terekam; jangan ditambah interaksi yang tidak terobservasi.
- Daftar font panjang dan kartu spesimen: layout scrollable/specimen (daftar panjang yang bisa di-scroll atau ditampilkan sebagai spesimen).
- Animasi: TIDAK ADA parallax, marquee, atau custom cursor yang teramati. Tidak ada animasi scramble/glitch. Tidak ada efek blur-to-sharp yang tercatat.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 5 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Scan & Cleanup progress run | Scroll section Scan ke view (auto-start), atau klik "Rescan" | Progress bar hitam tumbuh kiri→kanan; label % naik (0% → 18% → 22% → 75% → 100%); teks status berubah ("Reading families…" → "Adding foundry details…" → "Scan complete. 265 fonts ready to review."); list library swap dari nama berantakan ke nama berkelompok | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 2 | Before/After toggle (klik pill) | Klik pill "Before" atau "After" di section Scan | List library swap instan antara list "Before" yang berantakan dan list "After" yang bersih; highlight pill pindah ke label yang diklik | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 3 | Toggle Before/After digeser (drag) | drag | Klaim lama: perbandingan Before/After digeser untuk membandingkan; bukan toggle on/off. Live: tidak ada drag yang teramati — toggle berupa pill yang diklik (lihat baris 2) | tidak tercatat | TIDAK terverifikasi di observasi |
| 4 | FAQ accordion buka/tutup | klik | Klik pertanyaan membuka jawabannya; sisanya tersembunyi | tidak tercatat | Terverifikasi (sumber: riset) |
| 5 | Tombol "Scan my Fonts" | klik | Perilaku klik tombol ini sendiri tidak terekam — progress run teramati auto-start saat scroll dan via klik "Rescan", tapi klik "Scan my Fonts" belum dites | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tombol "Scan my Fonts", catat apakah animasi scan berjalan |
| 6 | Progress bar "Scan progress: 78%" tampil statis | load | Klaim lama: tampil statis 78%. Live: progress bar berjalan 0% → 100% dengan teks status berubah (lihat baris 1); "78%" kemungkinan snapshot di tengah run | tidak tercatat | TIDAK terverifikasi di observasi |
| 7 | Messages "Replay" (bubble chat muncul berurutan) | Klik tombol "Replay" di section "Your own inbox, in the product" | Dimaksudkan: bubble chat muncul berurutan, berakhir di indikator typing "…". Tidak teramati di sini — klik Replay memindahkan halaman 565 px ke bawah ke section Scan; saat kembali, percakapan penuh sudah tampil | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Replay" tanpa lompat halaman, amati apakah bubble muncul satu per satu dan berapa lama tiap bubble |
| 8 | Hero cards hover (Serif / Sans Serif / Handwriting / Display / Script / Monospaced) | Mouse hover di kartu | Tidak ada perubahan terlihat: ukuran kartu, posisi, warna, dan glyph "Aa" identik sebelum dan sesudah hover kartu Serif biru | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 9 | Load / scroll reveal | Page load, slow scroll top→bottom | Tidak ada fade/slide yang tertangkap: semua section sudah terbentuk penuh di setiap screenshot, termasuk langsung setelah reload (reveal cepat di bawah cadence screenshot tidak bisa dikesampingkan) | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 10 | Tabel perbandingan interaktif | klik | Tercatat interaktif; sifat persisnya (sort/highlight kolom) tidak terekam | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik/sort kolom tabel, catat perilakunya |
| 11 | Parallax | scroll | Tidak ada parallax yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll halaman penuh, catat apakah ada parallax |
| 12 | Marquee | auto | Tidak ada marquee yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati halaman penuh, catat apakah ada teks berjalan |
| 13 | Custom cursor | mouse | Tidak ada custom cursor yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: gerakkan kursor, catat apakah ada kursor kustom |
| 14 | Scramble/glitch | load | Tidak ada animasi scramble/glitch yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati teks saat load/scroll, catat apakah ada scramble/glitch |
- State komponen: loading state teramati — tiga screenshot iPhone masih loading sebagai persegi hitam membulat saat screenshot observasi. Empty/no-data state: tidak ada di situs ini. Error state: tidak ada di situs ini. Hover state: tidak diverifikasi sistematis. Disabled state: tidak ada di situs ini. Filter/sort/search: tidak ada di situs ini. Pagination/load more/infinite scroll: tidak ada di situs ini.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini.
- Satu-satunya alur: navigasi anchor (klik nav → scroll ke section Features / iPhone / Pricing; klik "Download" → App Store eksternal; klik logo → homepage; klik tautan footer → halaman Changelog / Support / Terms / Privacy / Press Kit).
- Pembelian dilakukan via App Store (eksternal); tidak ada checkout di situs ini dan tidak ada transaksi yang diselesaikan saat observasi.

## 10. RESPONSIF
- Ukuran layar observasi: tidak tercatat persis dalam berkas riset (Fase 1 mencatat kunjungan live + scroll, tanpa ukuran viewport yang dicatat; Fase 0 mencatat pass browser 13 menit tanpa ukuran viewport).
- Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. Tiga screenshot iPhone di section "Syncs everywhere." adalah gambar perangkat, bukan bukti layout mobile situs.
- Tidak ada menu hamburger yang teramati di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.

## 11. YANG TIDAK ADA
- Tidak ada loader/preloader yang teramati.
- Tidak ada form apa pun di homepage (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada popup, modal, atau banner persetujuan cookie yang teramati.
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout di situs ini (pembelian via App Store eksternal; harga $79 adalah one-time purchase, bukan langganan — "No subscriptions. Buy once, use forever.").
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search; tidak ada video player, audio, peta, penampil 3D, atau embed sosial; tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada komentar; tidak ada widget chat; tidak ada tombol "back to top" yang teramati.
- Tidak ada harga $24.99 atau paket gratis di catatan Fase 1/research — harga itu hanya muncul di catatan Fase 0 (konflik, lihat §12).

## 12. YANG BELUM PASTI
- KONFLIK HARGA (WAJIB DICATAT — jangan diselesaikan diam-diam): Research/Fase 1 mencatat harga "Get GridRunner Lab for $79 — One time payment. Yours forever." dan "A one-time purchase of $79" ("No subscriptions. Buy once, use forever. Mac & iPhone included"); Gallery juga mencatat "$79 once". Fase 0 mencatat "harga one-time $24.99 / paket gratis, dijual via App Store". Spesifikasi dan build ini mengikuti research (Fase 1) sebagai otoritatif untuk isi — harga yang dipakai adalah $79; $24.99 TIDAK dipakai di build. Konflik ini perlu dicek ulang di situs asli (kemungkinan perubahan harga antar waktu observasi, atau perbedaan antara harga di homepage vs harga di App Store).
- KONFLIK LATAR (Fase 0 vs Fase 1): Fase 1/research mencatat "clean white background, black text" (latar putih bersih). Fase 0 mencatat "Latar gelap dengan aksen pink". Spesifikasi ini mengikuti Fase 1 (latar putih). Konflik ini perlu dicek ulang di situs asli.
- Nav header: daftar nav (Features, iPhone, Pricing, Download) berasal dari Fase 0; catatan Fase 1 hanya mencatat wordmark + tombol "Get GridRunner Lab" di header. Urutan dan keberadaan persis item nav di header perlu verifikasi ulang.
- Apakah header fixed saat scroll — tidak terverifikasi.
- Apakah baris hero "Get GridRunner Lab for $79 — One time payment. Yours forever." adalah tombol/link atau teks biasa — tidak terverifikasi.
- URL App Store untuk "Download" — tidak tertangkap; jangan dikarang.
- URL tautan footer "Terms", "Privacy", "Press Kit" — tidak tertangkap dalam pass Fase 0.
- Baris enam kartu spesimen: hanya tiga nama font yang terekam (Handel, Hamburg, Neue Grotesque); tiga nama lainnya tidak terekam — jangan dikarang.
- Daftar font panjang di kartu "One place for everything": hanya "Serif One, Sans One, Grotesk Two, Book Serif, etc." yang terekam; daftar lengkapnya tidak terekam.
- Judul kartu "Folders, tags, and…" — terekam dengan elipsis; kemungkinan judul terpotong dalam catatan, bukan judul lengkap di situs — jangan "melengkapi" judulnya tanpa verifikasi.
- Isi kartu "All your fonts, organized" — tidak terekam.
- Penempatan persis progress bar "Scan progress: 78%" di dalam kartu Before/After — tidak terekam detail.
- Section "Browse. Preview. Install." — hanya heading yang terekam; seluruh isi tidak terekam.
- "Big feature list" — hanya keberadaannya yang terekam; butir-butirnya tidak terekam.
- Tabel perbandingan — nilai Yes/No per sel tidak terekam; hanya nama baris dan judul tabel yang terekam.
- FAQ — hanya 1 dari 6 pertanyaan yang terekam ("Do I need GridRunner Lab if I use Type Shelf?"); 5 pertanyaan lain dan semua jawaban tidak terekam.
- Apakah ada tombol CTA di section pricing — tidak terekam.
- Isi persis baris ikon aplikasi kecil di CTA akhir — tidak terekam.
- Urutan persis tautan footer — tidak terekam.
- Penempatan persis label "Type" dan "Collections" di section "Syncs everywhere." (di dalam screenshot vs caption) — tidak terekam detail.
- Isi halaman Changelog (/changelog/) dan Support (/support/) — tidak terekam verbatim; replika hanya berisi penanda.
- Layout tablet/mobile — belum terverifikasi.
- Foto/screenshot berhak cipta: semua screenshot aplikasi (screenshot jendela GridRunner Lab, tiga screenshot iPhone) tidak bisa disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: tidak ada konten dinamis yang teramati di situs ini (rating App Store 5.0 adalah nilai yang tercatat saat observasi; bila berubah, itu snapshot observasi 22 Nov 2026).
- KONFLIK TOGGLE BEFORE/AFTER (observasi live 23 Nov 2026, batch 7): klaim lama "toggle Before/After bisa digeser (draggable)" TIDAK terverifikasi di observasi — live menunjukkan toggle berupa pill "Before"/"After" yang diklik, list library swap instan, highlight pill pindah; tidak ada drag yang teramati. Model interaksi di build (draggable handle) perlu dicek ulang terhadap situs asli; aturan "JANGAN UBAH MODEL INTERAKSI" (draggable) di prompt final bertentangan dengan observasi ini dan perlu keputusan sebelum perbaikan build.
- KONFLIK PROGRESS BAR SCAN (observasi live 23 Nov 2026, batch 7): klaim lama "progress bar tampil statis 78%" TIDAK terverifikasi di observasi — live menunjukkan progress bar berjalan 0% → 100% dengan teks status berubah ("Reading families…" → "Adding foundry details…" → "Scan complete. 265 fonts ready to review.") dan list library swap dari nama berantakan ke nama berkelompok; "78%" kemungkinan snapshot di tengah run. Build yang menampilkan 78% statis perlu diperbaiki.
- Messages "Replay" TIDAK teramati (observasi live 23 Nov 2026, batch 7): klik tombol "Replay" memindahkan halaman 565 px ke bawah ke section Scan; saat kembali, percakapan penuh sudah tampil dengan indikator "…" terlihat. Apakah bubble muncul satu per satu tidak diklaim ada atau tidak ada — perlu observasi ulang.
- Hover kartu hero & load/scroll reveal (observasi live 23 Nov 2026, batch 7): tidak ada gerakan hover yang terdeteksi di kartu hero (kartu Serif biru identik sebelum/sesudah hover); tidak ada fade/slide reveal yang tertangkap saat load/scroll (reveal cepat di bawah cadence screenshot tidak bisa dikesampingkan).
