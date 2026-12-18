# SPESIFIKASI REPLIKA — Kestrel Works Studio

- URL: https://kestrelworksstudio.example
- Jenis situs: Visualisasi data interaktif — alat klasifikasi tindakan politik ekstrem di Israel (data The Seventh Eye, periode 2023–2026) dengan timeline per event dan gate drag-and-drop
- Tanggal observasi: 27 Nov 2026 (02:57–03:03 +03); homepage dibuka, di-scroll sampai bawah, 4 bagian diamati, kelima path dibuka langsung di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual. Prosa kotak intro/penutup DIRINGKAS dari isi asli (bukan kutipan verbatim panjang).

## §1. IDENTITAS

- Nama situs: Kestrel Works Studio
- URL: https://kestrelworksstudio.example
- Jenis situs: Visualisasi data interaktif — alat untuk mengklasifikasi tindakan politik ekstrem di Israel
- Tanggal observasi: 27 Nov 2026 (02:57–03:03 +03), viewport desktop 1919×998
- Judul halaman: "Kestrel Works Studio"
- Catatan: situs ini adalah karya jurnalisme data. Tidak ada foto orang atau tempat; semua visual adalah panel kotak data.

## §2. PETA SITUS

Homepage satu halaman panjang scroll-driven dengan gate interaktif di tengah; kelima path 404 GitHub Pages generik yang sama. Varian /en/<path> TIDAK dites.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | /en/ | Termuat |
| Pricing | /pricing | 404 GitHub Pages |
| About | /about | 404 GitHub Pages |
| Blog | /blog | 404 GitHub Pages |
| Contact | /contact | 404 GitHub Pages |
| Careers | /careers | 404 GitHub Pages |

- Tidak ada cookie dialog yang muncul di halaman mana pun.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Biru | #2563EB | Kotak/batang event Netanyahu Coalition |
| Oranye | #F97316 | Kotak/batang event Change Bloc |
| Putih | #FFFFFF | Latar |
| Hitam | #000000 | Teks |
| Abu-abu | #888888 | Teks sekunder, garis, tombol |
| Abu-abu muda pucat | #EEEEEE | Latar kartu |

- Warna biru/oranye adalah kode dua blok politik: biru = Netanyahu Coalition, oranye = Change Bloc.

## §4. TIPOGRAFI

- Sans-serif sederhana (seperti monospace) untuk headline dan body, tampilan seperti alat jurnalisme data.
- Nama font dan nilai hex tidak terlihat di halaman, jadi tidak ada yang diberikan.

## §5. LAYOUT UMUM

- Teks rata kiri, header kecil dengan menu dan tombol translate, konten sentral dengan timeline vertikal di tengah dan legenda sticky.
- Semua visual dibuat dari div kotak berwarna + JS, bukan gambar.

## §6. URUTAN SECTION PER HALAMAN

- Homepage: header → hero (Judul + angka 14,877 + intro) → timeline peristiwa (2023–2026) → bagian "By event scale" → bagian "Explore the data" (filter + daftar event) → gate interaktif "What do you consider an extreme action?" (10 pill drag-and-drop) → footer.
- /pricing, /about, /blog, /contact, /careers: halaman 404 GitHub Pages generik yang sama.

## §7. PER SECTION

### Header

- Header putih; kiri, logo "The Seventh Eye" dengan ikon kotak berkotak-kotak; kanan, menu "Home" dan "Methodology" (ditandai "M" kecil) dengan tombol "translate" (ikon kotak dan panah).
- Tautan menu tidak diklik, sehingga tujuannya tidak terverifikasi.
- Header berubah saat scrolling, menempel ke atas layar.

### Hero

- Judul besar sans-serif "Kestrel Works Studio" (beberapa baris dengan angka yang mencolok: "14,877 documented political actions" dan dua angka "9,047" serta "5,830").
- Di bawahnya, baris: "What does political extremism look like — and who counts as an extremist?" (diringkas — lihat §12).
- Kotak intro diringkas: situs ini mendokumentasikan tindakan politik ekstrem di Israel selama 2023–2026, mengklasifikasikan setiap tindakan berdasarkan tiga kelompok (Netanyahu Coalition, Change Bloc, dan tidak diketahui) dan membandingkan skala kedua blok.
- Tidak ada judul section yang terlihat sebelum bagian "By event scale".

### Timeline peristiwa (2023–2026)

- Timeline vertikal di tengah dengan kotak kecil berwarna untuk setiap event: biru untuk Netanyahu Coalition, oranye untuk Change Bloc.
- Event-event yang terlihat (dengan tanggal dan deskripsi singkat): "2023-01-04 — Israel's Justice Minister proposes judicial overhaul", "2023-01-09 — Protests erupt in Tel Aviv against the judicial reform", "2023-03-07 — Attorney General Gali Baharav-Miara accuses Netanyahu of violating a conflict of interest agreement", "2023-03-27 — Netanyahu pauses the judicial overhaul", "2023-07-24 — Knesset passes first judicial overhaul law", "2023-07-26 — The government votes to dismiss the attorney general", "2023-08-04 — Netanyahu meets with settler leaders", "2023-08-23 — Netanyahu fires Defense Minister Yoav Gallant", "2023-10-07 — Hamas attacks Israel", "2023-10-09 — Israel declares war on Hamas", "2023-10-12 — Netanyahu forms emergency government", "2023-11-01 — War continues; hostages taken", "2024-01-01 — Hostages still held", "2024-02-01 — Protests against the government", "2024-03-01 — Netanyahu's coalition faces crisis", "2024-06-01 — Netanyahu dissolves war cabinet", "2024-09-01 — Mass protests after hostages killed", "2024-11-05 — Netanyahu fires Gallant again", "2025-01-19 — Ceasefire begins", "2025-03-02 — Ceasefire collapses; war resumes", "2025-06-13 — Israel strikes Iran", "2025-06-24 — Ceasefire with Iran", "2025-08-01 — Protests against judicial overhaul continue", "2025-10-07 — Two years since October 7 attack", "2026-01-01 — New year; war continues", "2026-03-01 — Government faces new crisis", "2026-05-01 — Protests against the government continue", "2026-07-01 — Judicial overhaul resumes", "2026-09-01 — Mass protests erupt".
- Teks setiap event adalah data halaman (ringkasan pendek dari judul event).
- Statistik besar: "14,877 documented political actions" — 9,047 (Netanyahu Coalition), 5,830 (Change Bloc).
- Histogram di bawah timeline: batang biru dan oranye per tahun (2023–2026), dengan angka per tahun yang terlihat.

### "By event scale"

- Bagian perbandingan skala: batang biru dan oranye dengan angka per tahun.
- "Show event scale" toggle: tampilan "by scale" vs "same size" — dengan "same size", semua batang ditampilkan dengan ukuran yang sama (bukan skala relatif).
- Data hitungan per grup/jenis dari teks halaman (region "Text description of the data" tersembunyi secara visual — data halaman, bukan screenshot).

### "Explore the data"

- Filter berdasarkan jenis event: "All", "Legislation", "Protests", "Violence", "Statements", "Other".
- Daftar event yang dapat di-filter dengan deskripsi singkat per event.
- Tidak ada pagination yang terlihat.

### Gate interaktif — "What do you consider an extreme action?"

- Judul "What do you consider an extreme action?" dengan instruksi "Drag the actions you consider extreme into the box below."
- 10 pill tindakan yang bisa di-drag: "Calling for the annexation of the West Bank", "Calling for the expulsion of Palestinians", "Calling for the expulsion of settlers", "Calling for the dissolution of the Knesset", "Calling for the overthrow of the government", "Calling for the assassination of a political leader", "Calling for the destruction of the Supreme Court", "Calling for the establishment of a theocracy", "Calling for the establishment of a one-state solution", "Calling for the establishment of a two-state solution".
- Kotak drop di bawah pill: halaman TIDAK bisa di-scroll melewatinya sampai minimal 1 pill ditandai/dimasukkan ke kotak.
- State default sebelum interaksi: belum ada yang ditandai (kosong).
- Setelah pill dimasukkan, halaman bisa di-scroll ke bawah (ke footer).
- Tidak ada tombol "Submit" atau "Reset" yang terlihat.

### Footer

- Footer hitam dengan logo "The Seventh Eye" dan tautan "Home", "Methodology", "Contact".
- Kotak penutup diringkas: data dikumpulkan dari sumber publik dan diklasifikasikan oleh tim The Seventh Eye; klasifikasi bersifat subjektif dan dapat diperdebatkan; situs ini bertujuan untuk memicu diskusi tentang apa yang dianggap ekstrem.
- Tidak ada alamat email atau nomor telepon yang terlihat di footer.

### Halaman 404 GitHub Pages (×5)

- Halaman error GitHub Pages generik: "404", "File not found", "The site configured at this address does not contain the requested file." dengan logo GitHub. Tanpa header situs, navigasi atau konten halaman.

## §8. KOMPONEN & INTERAKSI

- Timeline vertikal dengan kotak kecil berwarna per event; hover pada kotak menampilkan tooltip (tanggal + deskripsi singkat).
- Legenda sticky: biru = Netanyahu Coalition, oranye = Change Bloc, tetap terlihat saat scrolling.
- Toggle "Show event scale": beralih antara tampilan "by scale" (batang skala relatif) dan "same size" (semua batang ukuran sama).
- Filter "Explore the data": 6 filter (All, Legislation, Protests, Violence, Statements, Other) yang memfilter daftar event.
- Gate drag-and-drop: 10 pill bisa di-drag ke kotak drop; halaman terkunci (tidak bisa scroll ke bawah) sampai minimal 1 pill ditandai; state default kosong.
- Tidak ada video, foto, atau carousel di halaman ini. Semua visual adalah div kotak berwarna + JS.
- Tidak ada dialog cookie yang muncul.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Tooltip hover per kotak timeline | Hover | Hover pada kotak kecil berwarna menampilkan tooltip dengan tanggal dan deskripsi singkat event | 260ms ease (fade tempo sistem legenda, terukur di CSS; tooltip ditampilkan via JS) | Terverifikasi |
| 2 | Legenda sticky | Scroll | Legenda biru/oranye tetap terlihat saat scrolling | 260ms ease (fade legenda) | Terverifikasi |
| 3 | Toggle Show event scale | Klik | Beralih antara tampilan by scale (batang skala relatif) dan same size (semua batang ukuran sama) | 180ms ease (--ui-fade-ms, transisi grid) | Terverifikasi |
| 4 | Filter Explore the data | Klik | Enam filter (All, Legislation, Protests, Violence, Statements, Other) memfilter daftar event | 100ms ease-in-out (filter-flash-in) / 450ms ease-in-out (filter-flash-out) | Terverifikasi |
| 5 | Gate drag-and-drop pill | Drag | Sepuluh pill bisa di-drag ke kotak drop; halaman tidak bisa scroll melewatinya sampai minimal 1 pill ditandai; state default kosong | 850ms cubic-bezier(0.22, 1, 0.36, 1) (tray) + pop 280ms stagger 60ms, total 820ms | Terverifikasi |
| 6 | Gate membuka scroll setelah 1 pill | Drag | Setelah pill dimasukkan, halaman bisa di-scroll ke bawah ke footer | 850ms cubic-bezier(0.22, 1, 0.36, 1) (tray) | Terverifikasi |
| 7 | Video autoplay | Page load | TIDAK ADA video autoplay di halaman ini | 0 `<video>` di HTML mentah (terverifikasi) | TIDAK ada |
| 8 | Carousel | Otomatis | TIDAK ADA carousel di halaman ini | tidak tercatat | TIDAK ada |
| 9 | Dialog cookie | Page load | TIDAK ADA dialog cookie yang muncul di halaman mana pun | tidak tercatat | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 0 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §9. ALUR

- Pengguna membaca hero → scroll timeline (hover tooltip per event) → bandingkan skala via toggle → filter di "Explore the data" → sampai di gate → drag minimal 1 pill ke kotak drop → halaman terbuka → footer.
- Tidak ada form, pembelian, atau pengiriman data.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Tampilan mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada foto orang atau tempat — semua visual adalah panel kotak data (div + JS, bukan gambar).
- Tidak ada harga, jumlah mata uang atau daftar harga di mana pun.
- Tidak ada dialog cookie yang muncul di halaman mana pun.
- Tidak ada tombol "Submit" atau "Reset" di gate.
- Tidak ada pagination di "Explore the data".

## §12. YANG BELUM PASTI

- Prosa kotak intro/penutup DIRINGKAS dari isi asli — replika menampilkan ringkasan dengan catatan, jangan karang kutipan panjang.
- Hitungan total "14,877 documented political actions" (9,047 koalisi / 5,830 change bloc) dan hitungan per grup/jenis dari teks halaman (region "Text description of the data" tersembunyi secara visual — tandai sebagai data halaman, bukan screenshot).
- Daftar event lengkap dan deskripsi singkat per event hanya dari teks halaman; hanya sebagian event yang terlihat di screenshot.
- Varian /en/<path> TIDAK dites — jangan klaim.
- Tautan menu header ("Home", "Methodology", tombol "translate") tidak diklik — tujuannya tidak terverifikasi.
- Nama font, nilai warna persis, dan perilaku mobile tidak terverifikasi.
