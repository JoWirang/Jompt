# SPESIFIKASI REPLIKA — Verdant Market Craft
# URL: https://verdantmarketcraft.example
# JENIS SITUS: Portfolio (creative developer & brand engineer) — multi-page
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: award gallery-research-2-2026-11-22.md §10 (observasi live Fase 1, 22 Nov 2026)
# dan award gallery-fase-0-batch2-2026-11-22.md §20 (Fase 0, 22 Nov 2026, 19:17–19:28 WIB).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

## 1. IDENTITAS
- Nama situs: Verdant Market Craft
- URL: https://verdantmarketcraft.example
- Halaman Award Gallery: https://verdantmarketcraft.example
- JENIS SITUS: Portfolio — creative developer & brand engineer. Multi-page: galeri karya ("Selected Work") dengan penampil proyek dua roda yang interaktif, plus halaman About, Lab, Writing, Studio, Contact. Bukan toko, bukan blog, bukan SaaS, bukan company profile.
- Award: Website of the Day 2 Nov 2026; final judge score 8.20; public UI 8.19, UX 8.08, INN 8.32 (13 votes). Designer: Verdant Market Craft, USA. Category: Web design / development. Tags: Animated, Typographic, 3D canvas.
- Award Gallery "About" (teks dari halaman Award Gallery, bukan teks situs live): "My portfolio, built like a print shop. A two-wheel press for projects, a lanyard badge, a typed letter and a lab."
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page). Tidak ada login, paywall, atau langganan.
- Halaman utama (ditiru dulu): Homepage — https://verdantmarketcraft.example — menampilkan "Selected Work" dengan penampil dua roda dan daftar indeks 17 proyek.
- Halaman 2: About — https://verdantmarketcraft.example (URL terverifikasi). Isi halaman ini TIDAK dibuka saat observasi — tidak tercatat, lihat §12.
- Halaman 3: Lab — https://verdantmarketcraft.example (URL terverifikasi). Isi halaman ini TIDAK dibuka saat observasi — tidak tercatat, lihat §12.
- Halaman 4–6: Writing, Studio, Contact — ada di nav header; mengikuti nav yang sama, tapi URL-nya TIDAK diverifikasi satu per satu (Fase 0). Isi masing-masing TIDAK dibuka saat observasi — tidak tercatat, lihat §12.
- Hierarki: homepage halaman primer; About dan Lab halaman sekunder yang ditiru dulu (sebagai penanda, karena isinya tidak tercatat); Writing, Studio, Contact halaman sekunder yang belum ditiru isinya.
- Tautan yang terverifikasi: About → /about; Lab → /lab. Tautan "View project" per proyek ada di homepage, tapi TIDAK ADA halaman detail proyek individual yang dibuka, jadi tujuan "View project" TIDAK terverifikasi.
- Sifat konten: STATIS (portfolio statis dengan showcase proyek interaktif). Tidak ada harga live, stok, feed, atau data API. Tidak ada video, audio, peta, atau 3D yang teramati di homepage (tag "3D canvas" tercantum di Award Gallery, tapi tidak ada elemen 3D yang dideskripsikan dalam observasi live). Bahasa: Inggris saja, tidak ada pengalih bahasa. Toggle mode terang/gelap ADA (tombol Light/Dark di header; Light aktif saat Fase 0).

## 3. PALET WARNA (perkiraan visual)
- Dua tema terverifikasi.
- Tema GELAP (default): latar hampir hitam ~#0A0A0A–#111111 (perkiraan), tipe putih ~#FFFFFF, teks meta abu pucat ~#9A9A9A (perkiraan). Dalam mode gelap, roda wireframe hitam-di-atas-hitam dan sulit dilihat.
- Tema TERANG (setelah toggle Light): kertas abu terang ~#E8E6E1 (perkiraan) dengan tekstur titik halus; persegi grid wireframe hitam ~#111111 (perkiraan); tile proyek cream/putih ~#F5F1E8 (perkiraan) dengan huruf hitam; satu tile proyek hijau mint ~#BFE8CF (perkiraan) dengan ilustrasi warna (orang berjaket oranye, bermeditasi).
- Award Gallery capture (dilabeli sebagai itu, BUKAN observasi live): menunjukkan tampilan kertas terang yang dimaksud, dengan portrait hitam-putih, tombol "MENU", tombol "LAB", dan headline besar "DO YOU REMEMBER YOUR LAST DREAM?". Elemen-elemen dari capture ini TIDAK terlihat di section live yang dikunjungi — jangan jadikan acuan build homepage.

## 4. TIPOGRAFI
- Tiga pemakaian yang teramati:
  1. Display: grotesque sans SANGAT BESAR, BERAT, BOLD (teramati — heavy/bold) untuk "Selected work" dan judul proyek ("Kiln", "Vessa", "Harlow AI").
  2. Mono-style: sans mono-style kecil, rapi, UPPERCASE untuk bar status atas ("UT: 02:42MST", "FPS: 1", "PRESENCE: ON", "Booking: Q1 '27").
  3. Sans kecil: sans kecil untuk pill nav dan meta proyek ("W/KILN 2026", "N°01 / 17").
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai grotesque sans heavy/bold + sans mono-style kecil yang mirip.
- Radius sudut, bayangan, dan garis pemisah: tidak tercatat dalam observasi — lihat §12.

## 5. LAYOUT UMUM
- Homepage, dari atas ke bawah: bar status atas → header → hero (penampil dua roda) → label roda → daftar "Selected work" (indeks dotted-leader 17 proyek).
- Bar status atas: satu baris berisi empat item — "UT: 02:42MST", "FPS: 1" (kemudian 4), "PRESENCE: ON", "Booking: Q1 '27".
- Header: logo "C" dan "Verdant Market Craft, home" kiri atas; pill nav (About, Lab, Writing, Studio, Contact); tombol command-menu "⌘K"; tombol bell ("What's new"); toggle tema Light/Dark.
- Hero: persegi grid wireframe besar (rodanya) dengan tile proyek menumpang di atasnya; kartu tengah menampilkan proyek yang sedang dipilih.
- Tidak tercatat dalam observasi: lebar maksimum/container, padding sisi, jarak antar-section, footer, dan perilaku header saat scroll — lihat §12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Bar status atas — "UT: 02:42MST" / "FPS: 1" / "PRESENCE: ON" / "Booking: Q1 '27"
2. Header — logo "C" + "Verdant Market Craft, home"; pill nav About, Lab, Writing, Studio, Contact; tombol "⌘K"; tombol bell ("What's new"); toggle Light/Dark
3. Hero — penampil "two linked wheels": persegi grid wireframe besar dengan tile proyek, kartu tengah "N°01 / 17 — Kiln — W/KILN 2026 — View project"
4. Label roda — "Selected work, two linked wheels. Drag or scroll to turn, arrow keys browse, the center link opens the project."
5. Daftar "Selected work" — indeks dotted-leader 17 proyek
Halaman About (/about): isi TIDAK tercatat — tidak dibuka saat observasi.
Halaman Lab (/lab): isi TIDAK tercatat — tidak dibuka saat observasi.
Halaman Writing / Studio / Contact: isi TIDAK tercatat — tidak dibuka saat observasi; URL tidak diverifikasi satu per satu.

## 7. PER SECTION
### 7.1 Bar status atas
- Satu baris, teks mono-style kecil, uppercase, rapi. Empat item, verbatim:
  - "UT: 02:42MST"
  - "FPS: 1" (kemudian berubah menjadi 4 saat roda berputar — lihat §8)
  - "PRESENCE: ON"
  - "Booking: Q1 '27"
- Tidak tercatat: urutan posisi kiri-kanan persis keempat item dan apakah jam "UT" berdetak live — nilai "02:42MST" adalah yang teramati saat observasi (lihat §12).

### 7.2 Header
- Kiri atas: logo "C" dan teks "Verdant Market Craft, home".
- Pill nav, berurutan: "About", "Lab", "Writing", "Studio", "Contact". Href terverifikasi: About → /about; Lab → /lab. Writing/Studio/Contact mengikuti nav yang sama tapi URL-nya tidak diverifikasi satu per satu.
- Tombol command-menu: "⌘K" (gaya ⌘K).
- Tombol bell: "What's new" (Fase 0 menyebut ada dialog "What's new"; isi dialog TIDAK tercatat — lihat §12).
- Toggle tema: tombol Light/Dark; Light aktif saat Fase 0. Tema gelap adalah default (lihat §8).
- Tidak tercatat: perilaku header saat scroll, isi command-menu ⌘K, dan apakah ada elemen header lain — lihat §12.

### 7.3 Hero — penampil "two linked wheels"
- Judul besar (display grotesque sangat besar, heavy, bold): "Selected work".
- Penampil: "two linked wheels" press — persegi grid wireframe besar (rodanya) dengan tile proyek menumpang di atasnya.
- Kartu tengah, verbatim: "N°01 / 17" — "Kiln" — "W/KILN 2026" — "View project".
- Tile proyek: cream/putih dengan huruf hitam dalam tema terang; satu tile hijau mint dengan ilustrasi warna (orang berjaket oranye, bermeditasi). Proyek mana yang memakai tile hijau mint TIDAK tercatat (lihat §12).
- Dalam mode gelap, roda wireframe hitam-di-atas-hitam dan sulit dilihat; setelah toggle Light, roda dan tile terlihat.
- Label roda (teks halaman, verbatim): "Selected work, two linked wheels. Drag or scroll to turn, arrow keys browse, the center link opens the project."
- TIDAK ADA yang tercatat selain itu di hero: tidak ada tombol lain, tidak ada teks pengantar lain — jangan ditambah.

### 7.4 Daftar "Selected work" — indeks dotted-leader 17 proyek
- Daftar indeks dengan dotted leader, 17 proyek, dalam urutan ini (nama dan partner seperti tercantum dalam teks halaman):
  1. "Kiln" — "W/KILN" — "2026"
  2. "Harlow AI" — "W/BURLY STUDIO" — "2025"
  3. "Nomi" — "W/MONOLITH" — "2024"
  4. "Vessa" — "W/BONDRA" — "2023"
  5. "Bend" — "W/BURLY STUDIO" — "2025"
  6. "Pursuit" — "W/DEPOT" — "2025"
  7. "Vantix" — "W/SHADOW" — "2024"
  8. "Noir" — "W/PROMPT" — "2024"
  9. "Aria" — "W/CURIO" — "2025"
  10. "Hexa" — "W/HEX" — "2023"
  11. "BLOOM" — "W/PETAL" — "2025"
  12. "Atlas" — "W/ORBIT" — "2024"
  13. "Vibe" — "W/NOISE" — "2023"
  14. "Lume" — "W/GLOW" — "2025"
  15. "Halo" — "W/SAINT" — "2024"
  16. "Echo" — "W/REVERB" — "2023"
  17. "Nora" — "W/ROSE" — "2025"
- Format per baris seperti tercantum dalam teks halaman, contoh: "Kiln — W/KILN — 2026", "Harlow AI — W/BURLY STUDIO — 2025". Perhatikan ejaan: "BLOOM" huruf kapital semua; yang lain kapital di awal kata.
- Setiap proyek di homepage memiliki tautan "View project" (Fase 0); tujuan tautan TIDAK terverifikasi (lihat §12).

### 7.5 Footer
- TIDAK TERCATAT. Tidak ada isi footer yang dicatat dalam observasi — jangan dikarang, jangan ditambah.

### 7.6 Halaman About (/about) dan Lab (/lab)
- Isi TIDAK TERCATAT — kedua halaman tidak dibuka saat observasi. Yang tercatat hanya: URL /about dan /lab terverifikasi, dan keduanya ada di nav header.
- Elemen yang disebut dalam teks Award Gallery "About" — lanyard badge, typed letter (surat ketik), dan elemen "lab" — TIDAK terlihat di section live yang dikunjungi; mereka mungkin ada di halaman About/Lab, tidak dibuka. Jangan dikarang.
- Portrait hitam-putih dan headline "DO YOU REMEMBER YOUR LAST DREAM?" dari Award Gallery capture juga TIDAK terlihat di section live yang dikunjungi; mereka mungkin ada di halaman About/Lab, tidak dibuka. Jangan dikarang.

## 8. KOMPONEN & INTERAKSI
- Bar status live: jam ("UT: 02:42MST"), FPS, presence, booking. FPS berubah dari 1 menjadi 4 saat roda berputar (lihat di bawah).
- Pill nav: About, Lab, Writing, Studio, Contact.
- Tombol command-menu "⌘K": ada di header; isi menu TIDAK tercatat.
- Tombol bell "What's new": ada di header; Fase 0 menyebut ada dialog "What's new"; isi dialog TIDAK tercatat.
- Toggle tema Light/Dark: TERVERIFIKASI BERFUNGSI — mengklik toggle Light mengubah SELURUH situs dari tema hampir hitam ke tema kertas terang dan menampilkan roda wireframe dan tile proyek (dalam mode gelap roda hitam-di-atas-hitam dan sulit dilihat). Tema gelap adalah default; Light aktif saat Fase 0.
- Penampil dua roda: model interaksi ASLI adalah RODA — BUKAN carousel klik, BUKAN daftar statis. Scrolling MEMUTAR roda — terverifikasi: scrolling memindahkan kartu tengah dari "N°01 / 17 — Kiln — W/KILN 2026" ke "N°04 / 17 — Vessa — W/BONDRA 2023" (frame transisi tengah yang blur menampilkan judul tumpang tindih, counter FPS berubah dari 1 ke 4). Teks halaman menyatakan roda juga merespons drag dan arrow key ("Drag or scroll to turn, arrow keys browse, the center link opens the project.").
- Tautan tengah "View project": tautan di kartu tengah membuka proyek — tujuannya TIDAK terverifikasi kecuali PHB (lihat §8A baris 10: PHB membuka https://verdantmarketcraft.example di tab baru, 23 Nov 2026); 16 proyek lainnya belum diklik.
- Daftar indeks dotted: 17 proyek tampil sebagai indeks (lihat §7.4).
- Animasi transien: frame transisi tengah yang blur menampilkan judul tumpang tindih saat kartu tengah berganti — bersifat SEMENTARA saat pergantian; keadaan akhir adalah kartu tengah yang bisa dibaca. Jangan bekukan frame blur sebagai keadaan akhir.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 11 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Toggle tema Light/Dark | klik | Mengklik toggle Light mengubah seluruh situs dari tema hampir hitam ke tema kertas terang dan menampilkan roda wireframe dan tile proyek; dalam mode gelap roda hitam-di-atas-hitam dan sulit dilihat; tema gelap adalah default | tidak tercatat | Terverifikasi (sumber: riset) |
| 2 | Tanpa preloader — load langsung ke roda kolase full-screen | load | Tidak ada teks preloader, logo, atau counter; termuat seketika ke roda kolase full-screen; HUD kiri atas sudah membaca "UT: 10:16MST FPS:: 0 ONLINE:: 76 LCP:: 2.1s PRESENCE:: ON Booking:: 01' 27""; waktu load persis tidak tercatat | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 3 | Scene 3D tengah zoom/pan/drift terus-menerus saat diam | tanpa input (waktu) | Tanpa input apa pun, scene 3D tengah men-zoom/pan di antara screenshot berjarak 5 detik: tampilan kolase Kiln lebar → close-up kaca pembesar, tali hijau, dan kincir angin → scene bergeser dari tengah | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 4 | Kartu roda berpindah posisi terus-menerus saat diam | tanpa input (waktu) | Tanpa input apa pun, kartu-kartu roda berpindah posisi di antara screenshot berjarak 5 detik | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 5 | HUD berdetak: FPS / ONLINE / toast / UT | waktu | FPS:: 0 → 1 dan ONLINE:: 76 → 77 dalam 5 detik saat diam; toast kiri bawah berubah dari "Someone joined 76 online" menjadi "78 online"; selama fase scroll ONLINE naik ke 82 dan UT dari 10:16MST ke 10:17MST | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 6 | Roda dua berputar saat scroll — scroll-jacked penuh | scroll | Halaman tidak scroll vertikal sama sekali; scroll memutar dua roda yang terhubung; satu scroll 0,5 halaman memindahkan proyek tengah dari "N°01/17 Kiln, W/KILN, 2026" ke "N°10 / 17 PHB, W/J.BRAMBLE, 2025"; pill nav tetap pinned di tengah atas | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026 + riset) |
| 7 | Label proyek tengah DOM tertinggal dari tampilan saat roda berputar | scroll | Label DOM proyek tengah membaca "N°10/17" sementara screenshot yang terlihat menunjukkan "N°15 / 17 PHB" — roda masih berputar setelah scroll; ini observasi keadaan putaran, bukan kesalahan situs | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 8 | Frame blur transisi kartu tengah | scroll | Frame transisi tengah yang blur menampilkan judul tumpang tindih saat kartu tengah berganti; bersifat sementara; keadaan akhir adalah kartu tengah yang bisa dibaca | tidak tercatat | Terverifikasi (sumber: riset) |
| 9 | Hover "About" — pill nav latar abu muda | hover | Hover "About" memberi pill nav latar abu muda; tidak ada dropdown | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 10 | Klik "View project" PHB membuka situs eksternal di tab baru | klik | Klik "View project" pada PHB membuka https://verdantmarketcraft.example ("Paper Harbor | Creative Production Studio", halaman lime-green) di tab baru; 2 gambar di sana dilaporkan tidak tersedia/gagal decode; tidak ada halaman proyek internal — link tengah meninggalkan situs | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 11 | FPS counter berubah 1 → 4 saat roda berputar | scroll | Klaim riset: counter FPS di bar status berubah dari 1 menjadi 4 saat roda berputar | tidak tercatat | TIDAK terverifikasi di observasi — live 23 Nov 2026 FPS membaca 0–1 meski gerakan 3D terus-menerus terlihat (saat diam FPS:: 0 → 1); nilai 1 → 4 dari riset tidak terulang |
| 12 | Countdown HUD "Booking:: 01' 27"" menghitung mundur | waktu | Nilai "Booking:: 01' 27"" tidak pernah berubah di semua observasi 23 Nov 2026, sementara ONLINE naik 76 → 77 → 79 → 82 dan hitungan toast naik seiring | tidak tercatat | TIDAK terverifikasi di observasi — formatnya menyerupai countdown (menit'detik) tetapi nilainya statis selama observasi |
| 13 | Jam status "UT" berdetak | waktu | "UT: 10:16MST" tidak berubah dalam interval 5 detik saat diam, lalu menjadi 10:17MST selama fase scroll; nilai jam adalah snapshot yang bergantung waktu | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 14 | Roda merespons drag dan arrow key | drag / arrow key | Teks halaman menyatakan roda juga merespons drag dan arrow key ("Drag or scroll to turn, arrow keys browse, the center link opens the project."); drag dan arrow key tidak diuji live secara terpisah — observasi 23 Nov 2026 hanya memakai scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: drag roda untuk memutar dan tekan arrow key, catat perpindahan kartu tengah |
| 15 | Command-menu ⌘K | klik | Tombol command-menu "⌘K" ada di header; isi menu tidak tercatat; tidak dibuka dalam observasi 23 Nov 2026 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka command-menu dan catat isi serta perilakunya |
| 16 | Dialog "What's new" | klik | Tombol bell "What's new" ada di header; Fase 0 menyebut ada dialog "What's new"; isi dialog tidak tercatat; tidak dibuka dalam observasi 23 Nov 2026 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka dialog dan catat isinya |
| 17 | Hover kartu roda | hover | Hover kartu tidak diisolasi dari drift roda itu sendiri dalam observasi 23 Nov 2026 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover satu kartu roda dan catat perubahan yang terlihat, terpisah dari drift roda |
| 18 | Lanyard badge / surat ketik / elemen lab; halaman About/Lab/Writing/Studio/Contact | load / klik nav | Lanyard badge, surat ketik, dan elemen "lab" dari teks Award Gallery "About" tidak terlihat di section live yang dikunjungi; halaman About/Lab/Writing/Studio/Contact tidak dibuka dalam observasi 23 Nov 2026 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka halaman About/Lab/Writing/Studio/Contact dan catat elemen-elemen itu |
- State komponen: state loading, empty/no-data, error, hover, dan aktif/nonaktif TIDAK tercatat dalam observasi — lihat §12. Filter/sort/search: tidak tercatat. Pagination/load more/infinite scroll: tidak tercatat.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini (tidak ada yang tercatat).
- Satu-satunya alur yang tercatat: navigasi — klik nav → halaman About/Lab/Writing/Studio/Contact; klik toggle tema → seluruh tema berubah; scroll/drag/arrow key pada roda → kartu tengah berganti; klik "View project" di kartu tengah → membuka proyek (tujuan tidak terverifikasi kecuali PHB → https://verdantmarketcraft.example lihat §8A baris 10).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran layar observasi TIDAK tercatat dalam berkas observasi (tidak ada viewport yang dicantumkan untuk situs ini). Layout desktop, tablet, dan mobile BELUM TERVERIFIKASI secara terpisah — jangan ditebak dari satu ukuran layar.
- Tidak ada menu hamburger yang tercatat di observasi; apakah muncul di mobile BELUM TERVERIFIKASI.

## 11. YANG TIDAK ADA
- Tidak ada harga, keranjang, checkout, atau harga jual yang tercatat di situs ini.
- Tidak ada form, popup, banner cookie, newsletter, langganan, akun/login yang tercatat di situs ini.
- Tidak ada video player, audio, peta, penampil 3D, atau embed sosial yang tercatat di homepage yang dikunjungi.
- Tidak ada pengalih bahasa — Inggris saja.
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat.
- Footer: tidak ada isi footer yang tercatat (lihat §7.5) — jangan ditambah.
- Lanyard badge, surat ketik (typed letter), dan elemen "lab" dari teks Award Gallery "About": TIDAK terlihat di section live yang dikunjungi — jangan ditambah ke homepage.
- Portrait hitam-putih dan headline "DO YOU REMEMBER YOUR LAST DREAM?" dari Award Gallery capture: TIDAK terlihat di section live yang dikunjungi — jangan ditambah ke homepage.

## 12. YANG BELUM PASTI
- Isi halaman About (/about): tidak dibuka — tidak tercatat. Jangan dikarang.
- Isi halaman Lab (/lab): tidak dibuka — tidak tercatat. Jangan dikarang.
- Isi halaman Writing, Studio, Contact: tidak dibuka; URL masing-masing tidak diverifikasi satu per satu. Jangan dikarang.
- Tautan tengah "View project": tujuannya TIDAK terverifikasi kecuali PHB (lihat §8A baris 10: PHB membuka https://verdantmarketcraft.example di tab baru, 23 Nov 2026); 16 proyek lainnya belum diklik — jangan dikarang.
- REVISI 23 Nov 2026 (observasi live, cloud browser Environment 1 — laporan inspeksi-animasi-fase2-batch29-2026-11-23.md): KONFLIK — klaim riset FPS berubah 1 → 4 saat roda berputar TIDAK terulang live: FPS membaca 0–1 meski gerakan 3D terus-menerus terlihat (lihat §8A baris 11). KONFLIK — "Booking:: 01' 27"" tidak pernah menghitung mundur di semua observasi, sementara ONLINE naik 76 → 82 (lihat §8A baris 12). HUD live 23 Nov 2026 memakai format berbeda dari snapshot riset 22 Nov: "UT: 10:16MST FPS:: 0 ONLINE:: 76 LCP:: 2.1s PRESENCE:: ON Booking:: 01' 27"" vs "UT: 02:42MST", "FPS: 1", "Booking: Q1 '27" — nilai HUD bergantung waktu/sesi, jangan jadikan nilai tetap. Label DOM proyek tengah tertinggal dari tampilan saat roda berputar (N°10/17 vs terlihat N°15/17) — keadaan putaran, bukan kesalahan situs (lihat §8A baris 7).
- Isi command-menu ⌘K: tidak tercatat. Isi dialog "What's new": tidak tercatat (hanya keberadaan dialog yang disebut Fase 0).
- Lanyard badge, surat ketik, dan elemen "lab" dari teks Award Gallery "About": tidak terlihat di section live yang dikunjungi — mungkin ada di halaman About/Lab, tidak dibuka.
- Portrait hitam-putih dan headline "DO YOU REMEMBER YOUR LAST DREAM?" dari Award Gallery capture: tidak terlihat di section live yang dikunjungi — mungkin ada di halaman About/Lab, tidak dibuka. Capture Award Gallery dilabeli sebagai itu dan bukan observasi live.
- Proyek mana yang memakai tile hijau mint dengan ilustrasi orang berjaket oranye bermeditasi: tidak tercatat.
- KONFLIK CATATAN (perlu dicek ulang di situs asli): Fase 0 menyebut homepage menampilkan "Selected Work" (mis. Kiln, Openstall, The Cellar) — nama "Openstall" dan "The Cellar" TIDAK ada dalam daftar indeks 17 proyek di berkas research (§7.4). Spesifikasi ini mengikuti daftar 17 proyek dari research; "Openstall" dan "The Cellar" tidak ditambahkan ke indeks dan tidak dikarang isinya.
- CATATAN TEMA: research mencatat tema gelap sebagai default; Fase 0 mencatat tombol Light/Dark dengan Light aktif saat itu. Spesifikasi ini mengikuti research (gelap = default); status Light saat Fase 0 mungkin karena toggle sudah ditekan sebelumnya di sesi itu.
- Nilai jam bar status "UT: 02:42MST": nilai yang teramati saat observasi; apakah jam ini berdetak live tidak tercatat. Di replika, jam ditampilkan live dalam format yang sama dan dicatat sebagai snapshot/format observasi di laporan verifikasi.
- Radius sudut, bayangan, garis pemisah, lebar maksimum, padding sisi, jarak antar-section, isi footer, dan perilaku header saat scroll: tidak tercatat dalam observasi — jangan ditebak, jangan diisi dengan asumsi.
- Layout tablet/mobile: belum terverifikasi.
- Foto/gambar berhak cipta: tile proyek memakai ilustrasi/foto asli yang tidak bisa disalin mentah — replika memakai stand-in warna datar sesuai deskripsi dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Tag Award Gallery "3D canvas": tercantum di halaman Award Gallery; tidak ada elemen 3D canvas/3D yang dideskripsikan dalam observasi live homepage — jangan dikarang.
