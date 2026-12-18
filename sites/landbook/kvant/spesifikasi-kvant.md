# SPESIFIKASI REPLIKA — SignalOps Digital

- URL: https://signalopsdigital.example
- JENIS SITUS: Situs perusahaan Slovakia — produsen proyektor laser & sistem laser (BUKAN situs SaaS)
- Tanggal observasi: 27 Nov 2026 (12:27 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: SignalOps Digital
- URL: https://signalopsdigital.example (redirect ke https://signalopsdigital.example)
- Judul tab homepage: "SignalOps Digital"
- Bahasa: Inggris (dengan opsi bahasa Slovakia "Slovenčina").
- Jenis: situs perusahaan — produsen laser show projectors, sistem laser, dan layanan terkait. CATATAN: ini BUKAN situs SaaS.

## §2. PETA SITUS

- / (homepage — final URL /en/home/).
- /pricing — redirect ke homepage yang sama.
- /about — redirect ke homepage yang sama.
- /blog — redirect ke homepage yang sama.
- /contact — redirect ke homepage yang sama.
- /careers — redirect ke homepage yang sama.
- Semua 5 path redirect ke homepage yang sama — TIDAK ADA halaman pricing/blog/careers sendiri, jangan dibangun.

## §3. PALET WARNA

- Merah untuk tile pertama "LASERS PROJECTORS" (perkiraan #C8102E).
- Biru gelap untuk panggung di banner hero (perkiraan #0B1E3A).
- Latar putih; teks hitam/abu; footer abu gelap/hitam.
- Semua hex di atas adalah perkiraan visual, bukan nilai dari stylesheet.

## §4. TIPOGRAFI

- H1 TIDAK ADA di situs ini (heading terdekat H3) — JANGAN bangun <h1>.
- Tagline sebagai teks biasa, bukan heading.
- Teks isi regular.

## §5. LAYOUT UMUM

- Header putih TIDAK sticky: logo kiri, nav kanan, bendera Slovakia "Slovenčina".
- Hero banner gambar penuh tanpa headline/tombol.
- Grid 12 tile area operasional (3 baris × 4).
- Section "Upcoming events", "About Us", "News", "Contacts", footer abu gelap/hitam.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah):
1. Header putih TIDAK sticky: kiri logo "SignalOps Digital"; nav "Home", "Company Profile", "Certificates", "Supported Projects", "Exhibitions", "News", "Contacts", "Intranet"; bendera Slovakia + "Slovenčina".
2. Hero banner: TANPA headline dan TANPA tombol. Load pertama GAGAL render — area putih kosong + path file sebagai teks. Setelah reload render: foto 2 unit proyektor laser abu/hitam + panggung biru gelap dengan sinar laser biru dan penampil berkostum bercahaya. Banner kemungkinan berotasi; rotasi tanpa reload TIDAK teramati.
3. Tagline (teks biasa, BUKAN heading): "SignalOps Digital – „We turn thoughts and dreams into reality"". (Tanda kutip khas „ … " dipertahankan.)
4. Grid 12 tile area operasional (3 baris × 4), TANPA deskripsi, harga, atau tombol: "LASERS PROJECTORS" (tile pertama, merah terisi, teks putih), "LASER SHOWS", "MULTIMEDIA SHOWS", "PRODUCTS AND SERVICES", "ARCHITECTURAL LIGHTING", "DRY ICE EFFECTS", "HOLOGRAPHIC PROJECTION", "WATER SCREENS", "LASER SECURITY", "LASER SAFETY", "LASER TRAINING", "RENTAL AND SALES".
5. "Upcoming events" — KOSONG: tidak ada acara yang tercantum — dibangun heading + area kosong + anotasi.
6. "About Us": "Established in 1995", "more than 80% of our production is exported", "more than 50 countries" (angka persis seperti tertulis).
7. "News" — SATU item: "MUSE AWARDS 2024" (excerpt terpotong — tidak dilengkapi).
8. "Contacts" — 4 blok perusahaan dengan peta (iframe) masing-masing:
   - SignalOps Digital spol. s r.o. — "FMFI UK, Mlynská dolina", "842 48 Bratislava", "Slovakia,Europe", tel "+421 6541 1344", email hello@signalopsdigital.example, web signalopsdigital.example.
   - SignalOps Digital Lasers s.r.o. — "Odborárska 23", "831 04 Bratislava", "Slovakia,Europe", tel "+421 6541 1355", email hello@signalopsdigital.example.
   - Visionsystems s.r.o. — "Odborárska 21", "831 04 Bratislava", "Slovakia,Europe", tel "+421 2 6029 7887", email hello@signalopsdigital.example.
   - Škola.sk s.r.o. — "Odborárska 21", "831 02 Bratislava", "Slovakia,Europe", tel "+421 918 632 016", email hello@signalopsdigital.example.
9. Footer abu gelap/hitam: "© 2022 SignalOps Digital spol. s r.o.", dua kolom tautan: OPERATIONAL AREAS (12 area) dan ABOUT US (Company Profile, Certificates, Supported Projects, Exhibitions, News, Contacts). Tel footer SignalOps Digital spol. s r.o.: "+421 2 6541 1344" — BERBEDA dengan blok Contacts "+421 6541 1344" (tulis keduanya apa adanya + anotasi).

Dialog cookie: kartu putih kanan-bawah BERBAHASA SLOVAKIA. Teks: "Vážime si Vaše súkromie", tombol "Nastavenia cookies" / "Prijať všetky". Kemunculannya TIDAK konsisten antar load/tab: ada di load pertama + /about, tidak ada setelah reload + tab lain.

## §7. PER SECTION

Detail per section ada di §6 di atas. Tidak ada harga di situs ini. Angka yang ada: "more than 80%" (ekspor), "more than 50 countries", didirikan 1995.

## §8. KOMPONEN & INTERAKSI

- Header putih TIDAK sticky.
- Hero banner: render gagal pada load pertama, render setelah reload; kemungkinan rotasi (tidak teramati tanpa reload).
- Dialog cookie berbahasa Slovakia — muncul tidak konsisten antar load/tab; tidak diinteraksi.
- TIDAK ADA loader; TIDAK ADA pop-up/modal lain; TIDAK ADA announcement bar.
- Tautan nav: semua path redirect ke homepage yang sama.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header tidak sticky | Scroll | Header putih hilang saat scroll — tidak tetap di atas viewport | header tanpa transisi di CSS | Terverifikasi |
| 2 | Banner hero berganti antar load | Load | Load pertama: area putih kosong + path file sebagai teks; setelah reload: foto 2 unit proyektor laser + panggung biru | 13 gambar banner (b1–b13), hanya b1 tampil, sisanya display:none; rotasi digerakkan JS (jquery.cycle), interval tidak ada di HTML/CSS mentah | Terverifikasi |
| 3 | Dialog cookie berbahasa Slovakia muncul | Load | Kartu putih kanan-bawah "Vážime si Vaše súkromie" muncul di load pertama + /about, tidak ada setelah reload + tab lain | dialog cookie diinjeksikan JS (CookieYes); tidak ada elemen cookie di HTML mentah | Terverifikasi |
| 4 | Rotasi banner tanpa reload | Load | Banner kemungkinan berotasi, tetapi rotasi tanpa reload TIDAK teramati | 13 gambar banner (b1–b13), hanya b1 tampil, sisanya display:none; rotasi digerakkan JS (jquery.cycle), interval tidak ada di HTML/CSS mentah | BELUM terverifikasi |
| 5 | Animasi scroll / fade-in | Scroll | Animasi saat scroll tidak teramati secara terpisah | tidak ada animasi scroll di CSS; kartu tile hanya transisi hover all 300ms linear | BELUM terverifikasi |
| 6 | Loader / splash screen | Load | Tidak ada loader, spinner, atau layar loading yang terlihat | tidak ada elemen loader di HTML mentah | TIDAK ada |
| 7 | Pop-up / modal lain | Load / Scroll | Tidak ada pop-up/modal selain dialog cookie | tidak ada elemen dialog/modal di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 2 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §9. ALUR

- Tidak ada form, trial, atau alur interaktif lain di homepage.

## §10. RESPONSIF

- Hanya viewport desktop ~1920×1000 yang diobservasi. Perilaku tablet/mobile belum terverifikasi.

## §11. YANG TIDAK ADA

- TIDAK ADA H1 di situs ini.
- Tidak ada loader, pop-up/modal selain dialog cookie, announcement bar.
- Tidak ada harga.
- Tidak ada halaman /pricing, /blog, /careers sendiri (semua redirect ke homepage).
- Tidak ada acara di "Upcoming events".

## §12. YANG BELUM PASTI

- Perbedaan nomor telepon SignalOps Digital spol. s r.o.: blok Contacts "+421 6541 1344" vs footer "+421 2 6541 1344" — tulis keduanya apa adanya + anotasi perbedaan.
- Rotasi banner hero tanpa reload TIDAK teramati — hanya perubahan antar load.
- Excerpt "MUSE AWARDS 2024" terpotong — tidak dilengkapi.
- Situs ini situs perusahaan Slovakia (bukan SaaS) — final URL signalopsdigital.example
- Kemunculan dialog cookie tidak konsisten antar load/tab.
