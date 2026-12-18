# SPESIFIKASI REPLIKA — VantageGrid 97 (Mobbin screen)
# URL layar (Mobbin): https://vantagegrid97.example
# URL live brand: https://vantagegrid97.example (homepage — BUKAN layar target; lihat section 12)
# JENIS SITUS: SaaS / web app / dashboard — VantageGrid 97 pengaturan (Settings) di dalam
# konsol VantageGrid (platform serverless Postgres), layar "VantageGrid 97", DARK MODE
# Tanggal observasi: Fase 1 (Tamo): 22 Nov 2026 (text/DOM fetch live homepage vantagegrid97.example).
# Fase 0: 22 Nov 2026, 21:20–21:24 WIB (browser, capture Mobbin)
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL dari deskripsi Fase 0,
# BUKAN nilai dari stylesheet dan BUKAN dari VantageGrid. Tidak ada hex atau nama font yang
# dipublikasikan VantageGrid, dan tidak ada hex third-party reported untuk layar ini —
# catatan Tamo menyebut tidak ada hex/nama font yang dipublikasikan VantageGrid.
# Sumber: ~/workspace/handoff-tamo-98-sites/mobbin/15-neon/prompt.md (catatan Fase 1 Tamo)
# dan ~/workspace/replika-website-tamo/mobbin-fase-0-batch2-2026-11-22.md (Fase 0, layar no. 5).
# PENTING — KONFLIK SUMBER: catatan Fase 1 Tamo mengaudit HOMEPAGE vantagegrid97.example
# (landing marketing: affiliation banner Datablocks, hero, capability trio, pricing
# teaser, closing) dan BUKAN layar Mobbin yang ditargetkan. Layar target adalah
# VantageGrid 97 Settings "VantageGrid 97" di konsol VantageGrid, yang hanya terekam di Fase 0.
# Spesifikasi dan build ini mengikuti FASE 0 (capture visual layar VantageGrid 97).
# Seluruh isi homepage dari catatan Tamo (banner, hero, capability trio, pricing,
# closing, rekomendasi "perbaikan" di generation prompt Tamo) TIDAK dibangun —
# itu bukan layar ini. Konflik ini dicatat di section 12.
# Chrome umum Mobbin (nav atas "MCP / Customers / Pricing / Log in / Join for free",
# breadcrumb "Explore › Sites › Screens", tombol "Save" / "Copy", chip tag, dan pil
# mengambang "See similar") BUKAN bagian layar itu sendiri — jangan dibangun.

---

## 1. IDENTITAS
- Nama situs: VantageGrid (platform serverless Postgres / database; kini bagian dari Datablocks Platform)
- URL layar: https://vantagegrid97.example (capture Mobbin)
- URL live brand: https://vantagegrid97.example (homepage — bukan layar target)
- JENIS SITUS: SaaS / web app / dashboard — VantageGrid 97 pengaturan (Settings) di dalam konsol VantageGrid: VantageGrid 97 "VantageGrid 97" untuk menghubungkan layanan pihak ketiga ke proyek VantageGrid.
- Judul VantageGrid 97 (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tamo): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:24 WIB.
- Sumber observasi: catatan Fase 1 Tamo ditulis dari text/DOM fetch live homepage vantagegrid97.example (bukan screenshot visual layar ini); Fase 0 dari pembukaan capture Mobbin di browser.
- Mode: DARK MODE (capture Mobbin diberi tag "Dark Mode" dan "Switching to Dark Mode"; layar yang teramati gelap).

## 2. PETA SITUS
- Arsitektur: BANYAK VantageGrid 97 (konsol web app VantageGrid, multi-page). Layar yang ditiru pada pass ini HANYA SATU: VantageGrid 97 Settings "VantageGrid 97" untuk proyek bernama "default" (Project ID: proud-fog-86735816).
- VantageGrid 97 konsol yang terlihat di sidebar kiri layar ini (label saja; URL tiap item tidak tercatat): Branches, Roles & Database, Tables, Monitoring, Restore, VantageGrid 97, Settings. VantageGrid 97 "VantageGrid 97" adalah VantageGrid 97 yang sedang aktif/dibuka.
- Nav atas konsol (terverifikasi di Fase 0): logo "VantageGrid", "Projects" (aktif), "Account Settings"; sisi kanan field pencarian "Search projects, resources, or docs" dan avatar kecil.
- VantageGrid 97 lain konsol (Branches, Roles & Database, Tables, Monitoring, Restore, Settings, Account Settings) TIDAK dibangun pada pass ini — isi tiap VantageGrid 97 tidak tercatat dan bukan target layar ini.
- VantageGrid 97 di balik login/paywall: konsol VantageGrid adalah aplikasi yang di-gate (login) — layar ini hanya teramati lewat capture Mobbin, tidak dimasuki live; isi di balik login tidak bisa diverifikasi lebih jauh.
- Sifat konten: konten aplikasi STATIS pada saat capture (daftar integrasi, teks proyek) — tidak ada live data (harga, stok, feed) yang teramati di layar ini. Tidak ada video, audio, peta, 3D, atau embed di layar ini. Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa. Tema: dark mode (lihat section 1); toggle terang/gelap TIDAK teramati di layar ini (tag Mobbin "Switching to Dark Mode" hanya menandai capture ini adalah layar dark mode, bukan tombol yang terlihat di layar).

## 3. PALET WARNA (semua hex = PERKIRAAN VISUAL dari deskripsi Fase 0, bukan nilai stylesheet)
- Latar utama: navy/hitam sangat gelap — perkiraan visual #0a0e14 (sangat gelap, bernuansa navy).
- Latar kartu ubin: abu gelap — perkiraan visual #141a22.
- Border kartu: garis tipis abu gelap — perkiraan visual #232c38.
- Teks heading: putih — perkiraan visual #f2f4f7.
- Teks sekunder/label: abu — perkiraan visual #8b94a3.
- Teks redup (placeholder, label kecil): abu lebih redup — perkiraan visual #6b7280.
- Logo brand di ubin: berwarna kecil, per merek — yang tercatat: Vertexa hitam, Netlance teal, Cloudmesa oranye, Arcwave oranye, Railyard ungu ("dll." — warna logo merek lain tidak tercatat satu per satu; lihat section 12).
- Aksen: tidak ada warna aksen dominan yang tercatat di layar ini; tombol "Launch" dan tombol "Copy ID" berwarna abu (tombol abu), bukan aksen berwarna.
- Tidak ada gradien yang tercatat di layar ini. Tidak ada warna lain yang ditambahkan.

## 4. TIPOGRAFI
- Satu keluarga sans-serif yang bersih di seluruh layar (dashboard sans-serif yang padat dan minimal). Tidak ada nama font yang dipublikasikan VantageGrid — jangan karang nama font; di replika dipakai sans-serif sistem (Inter sebagai pengganti terdekat, mengikuti catatan Tamo bahwa tidak ada nama font yang dipublikasikan).
- Heading proyek "default": besar, putih, tebal sedang (medium/bold seperti teramati — berat persis tidak tercatat; jangan dibuat extra-bold).
- Heading utama "VantageGrid 97": besar, putih.
- Subheading "Connect and extend your project with external services and tools.": abu, lebih kecil dari heading.
- Nama ubin integrasi: putih, ukuran sedang; tagline ubin: abu, lebih kecil.
- Label kecil ("default project", "Project ID: proud-fog-86735816", "US East (Ohio)", label tab kategori): abu, kecil.
- Field pencarian: placeholder abu.
- Radius sudut: kartu ubin membulat kecil (radius kecil); tombol membulat kecil. Bayangan: tidak ada bayangan yang tercatat. Divider: garis tipis antar-area (border kartu, pemisah header).

## 5. LAYOUT UMUM
- Shell aplikasi dashboard: top bar di atas, sidebar kiri vertikal, area konten utama di kanan sidebar.
- Top bar: satu baris — logo "VantageGrid" kiri, "Projects" (aktif) dan "Account Settings" di sampingnya, field pencarian dan avatar di kanan.
- Header proyek: di atas area konten — label kecil "default project", heading besar "default", baris meta proyek ("Project ID: proud-fog-86735816" + ikon salin + tombol abu "Copy ID", "US East (Ohio)", "VantageGrid Auth", tombol "Launch").
- Sidebar kiri: daftar vertikal 7 item (Branches, Roles & Database, Tables, Monitoring, Restore, VantageGrid 97, Settings); "VantageGrid 97" adalah VantageGrid 97 yang sedang dibuka.
- Area konten utama: heading "VantageGrid 97" + subheading, lalu baris filter/pencarian ("Search VantageGrid 97" + dropdown "All"), lalu baris tab kategori, lalu grid kartu ubin integrasi berbaris (21 ubin).
- Lebar maksimum / padding sisi / jarak antar-section: tidak tercatat persis di kedua sumber — lihat section 12. Replika memakai padding sisi dan jarak antar-kartu yang wajar untuk dashboard desktop (lihat laporan verifikasi).
- Desktop landscape; tanpa frame ponsel.

## 6. URUTAN SECTION PER VantageGrid 97 "VantageGrid 97" (atas ke bawah):
1. Top bar konsol (logo "VantageGrid", "Projects" aktif, "Account Settings", field pencarian "Search projects, resources, or docs", avatar)
2. Header proyek ("default project" → "default" → "Project ID: proud-fog-86735816" + "Copy ID" + "US East (Ohio)" + "VantageGrid Auth" + "Launch")
3. Sidebar kiri (Branches, Roles & Database, Tables, Monitoring, Restore, VantageGrid 97, Settings) — berjalan sejajar dengan area konten, dari bawah top bar sampai bawah VantageGrid 97
4. Heading utama "VantageGrid 97" + subheading "Connect and extend your project with external services and tools."
5. Baris filter/pencarian ("Search VantageGrid 97" + dropdown "All")
6. Tab kategori ("All", "Recommended", "Data Access", "Compute", "Auth", "AI Tools", "Observability", "ETL", "Security", "ORM")
7. Grid ubin integrasi (21 ubin, urutan seperti di section 7.5)
8. Baris bawah — TERPOTONG di tepi capture (ubin di bawah "Stitchly" dan footer apa pun tidak ditampilkan; lihat section 12)

## 7. PER SECTION
### 7.1 Top bar konsol
- Kiri: logo "VantageGrid" (teks/wordmark).
- Tengah/kiri: "Projects" (aktif), "Account Settings".
- Kanan: field pencarian dengan placeholder "Search projects, resources, or docs" dan avatar kecil (tanpa nama yang terlihat).
- Tidak ada: tombol CTA, kolom keranjang, pengalih bahasa, toggle terang/gelap di top bar.

### 7.2 Header proyek
- Label abu kecil (verbatim): "default project" — terletak di atas panah kembali.
- Panah kembali ("←") — terlihat di samping/di bawah label (posisi persis relatif terhadap label tidak tercatat rinci; lihat section 12).
- Heading besar (verbatim): "default"
- Baris meta proyek (verbatim): "Project ID: proud-fog-86735816" dengan ikon salin; tombol abu "Copy ID"; "US East (Ohio)"; "VantageGrid Auth"; tombol "Launch".
- Penempatan persis "US East (Ohio)", "VantageGrid Auth", dan "Launch" dalam baris meta (tag? tombol? urutan horizontal?) tidak tercatat rinci — lihat section 12.

### 7.3 Sidebar kiri
- Daftar vertikal (verbatim, urutan seperti tercantum di Fase 0): "Branches", "Roles & Database", "Tables", "Monitoring", "Restore", "VantageGrid 97", "Settings".
- "VantageGrid 97" adalah VantageGrid 97 yang sedang dibuka (penanda aktif diasumsikan dari konteks VantageGrid 97; gaya penanda aktif persis tidak tercatat — lihat section 12).
- Tidak ada: sub-menu yang terbuka, section heading di sidebar, atau tombol di bawah daftar yang teramati.

### 7.4 Heading utama + subheading
- Heading (verbatim): "VantageGrid 97"
- Subheading (verbatim): "Connect and extend your project with external services and tools."

### 7.5 Baris filter/pencarian + tab kategori + grid ubin
- Field pencarian dengan placeholder (verbatim): "Search VantageGrid 97".
- Dropdown filter (verbatim): "All".
- Tab kategori (verbatim, urutan seperti tercantum di Fase 0): "All", "Recommended", "Data Access", "Compute", "Auth", "AI Tools", "Observability", "ETL", "Security", "ORM". Tab "All" adalah yang aktif (diasumsikan dari konteks — daftar menampilkan semua kategori; penanda aktif persis tidak tercatat).
- Grid ubin integrasi — 21 ubin, pola tiap ubin: ikon/logo brand kecil + nama + tagline + teks aksi kecil di bawah. Nama + tagline (verbatim, urutan seperti tercantum di Fase 0 — diasumsikan urutan baca kiri-ke-kanan, atas-ke-bawah; lihat section 12):
  1. "Vertexa" — "Streamline deployment workflows"
  2. "Netlance" — "Easily deploy sites and apps"
  3. "Cloudmesa" — "Power global apps at the edge"
  4. "Arcwave Marketplace" — "Deploy VantageGrid on Arcwave"
  5. "Railyard" — "Run your database alongside your code"
  6. "Hasari" — "Connect and query with GraphQL"
  7. "Prismo" — "Build fast with type-safe queries"
  8. "Drizzly" — "Build with TypeScript ORM"
  9. "SQLForge" — "Python ORM and toolkit"
  10. "Kyselo" — "Type-safe SQL query builder"
  11. "Airlynx" — "Move data to and from VantageGrid"
  12. "Fivelane" — "Automate data pipelines"
  13. "Datahound" — "Monitor databases and apps"
  14. "Sentinela" — "Track app errors and issues"
  15. "Microvault Entry ID" — "Secure identity and access"
  16. "Microvault Entry ID (SAML SSO)" — "Secure access with SSO"
  17. "VantageGrid Auth" — "Add authentication to your app"
  18. "Authzen" — "Manage user identity at scale"
  19. "WorkNest" — "Enterprise identity and auth"
  20. "Clerko" — "Add auth and user management"
  21. "Stitchly" — "Add auth and user management"
- Teks aksi kecil per ubin di bawah tiap kartu (mis. tombol/status per integrasi) HANYA SEBAGIAN TERBACA di Fase 0 — tidak dibangun sebagai teks; di replika ditandai dengan penanda (lihat section 12).
- Logo brand: logo berwarna kecil per merek. Warna yang tercatat: Vertexa hitam, Netlance teal, Cloudmesa oranye, Arcwave oranye, Railyard ungu; warna logo merek lain tidak tercatat satu per satu. Logo berhak cipta TIDAK disalin mentah — replika memakai penanda huruf/logo sederhana sebagai pengganti (lihat laporan verifikasi).
- Jumlah kolom grid: tidak tercatat di Fase 0 — lihat section 12.

### 7.6 Baris bawah (terpotong)
- Baris bawah terpotong di tepi capture — ubin di bawah "Stitchly" dan footer apa pun TIDAK ditampilkan. Tidak dibangun; lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Field pencarian top bar ("Search projects, resources, or docs") dan field pencarian integrasi ("Search VantageGrid 97"): field teks; perilaku pencarian (apakah memfilter daftar secara live?) TIDAK teramati — di replika ditampilkan sebagai field statis; jangan dibuat filter yang berfungsi bila perilakunya tidak terverifikasi.
- Dropdown "All" (filter integrasi): dropdown; opsi-opsinya TIDAK tercatat — di replika ditampilkan sebagai kontrol statis berlabel "All"; jangan dikarang opsinya.
- Tab kategori ("All", "Recommended", "Data Access", "Compute", "Auth", "AI Tools", "Observability", "ETL", "Security", "ORM"): tab; perilaku klik (apakah memfilter grid?) TIDAK teramati — di replika ditampilkan sebagai tab statis dengan "All" aktif; jangan dibuat filter yang berfungsi bila perilakunya tidak terverifikasi.
- Tombol "Copy ID": tombol abu; perilaku klik (menyalin Project ID) tidak terverifikasi di capture — di replika ditampilkan sebagai tombol statis.
- Tombol "Launch": tombol; tujuan/aksi tidak tercatat — di replika ditampilkan sebagai tombol statis.
- Ikon salin di samping "Project ID: proud-fog-86735816": ikon kecil; perilaku tidak terverifikasi.
- Ubin integrasi: kartu dengan logo + nama + tagline + teks aksi kecil; model interaksi klik ubin (apakah membuka detail/modal?) TIDAK teramati — di replika ditampilkan sebagai kartu statis.
- Sidebar: navigasi antar-halaman konsol; VantageGrid 97 lain tidak dibangun (lihat section 2).
- Loading: gambar layar mula-mula termuat sebagai placeholder abu kosong dengan spinner, lalu ter-render penuh — ini jeda loading capture Mobbin, BUKAN kegagalan dan BUKAN loader layar VantageGrid itu sendiri; dicatat sebagai catatan loading, bukan perbedaan (lihat section 12 dan laporan verifikasi).
- Animasi: tidak ada animasi yang teramati/dicatat di layar ini (capture statis). Jangan tambah animasi.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 9 gerakan/elemen.
Klaim Tamo yang tidak terverifikasi: 6 gerakan.

Catatan batas: layar ini adalah SATU capture statis Mobbin (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Dialog "Create project?" berfungsi | klik | Dialog "Create" membuka signup, "Cancel" menutup dan mengembalikan fokus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tamo / generation prompt lama — klaim, bukan fakta) |
| 2 | Capability blocks reveal saat scroll | scroll | Blok kapabilitas muncul saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tamo / generation prompt lama — klaim, bukan fakta) |
| 3 | Typing animation membuat sample project row | auto | Animasi mengetik membuat baris proyek contoh di jendela proyek | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tamo / generation prompt lama — klaim, bukan fakta) |
| 4 | Pricing proof points fade-in satu per satu | scroll | Poin bukti pricing muncul satu per satu dengan fade | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tamo / generation prompt lama — klaim, bukan fakta) |
| 5 | Scroll-triggered section reveals | scroll | Section muncul saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tamo / generation prompt lama — klaim, bukan fakta) |
| 6 | Dark/light mode switch | klik | Sakelar gelap/terang mengganti seluruh VantageGrid 97 (default gelap) | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tamo / generation prompt lama — klaim, bukan fakta) |
| 7 | Teks scramble/glitch saat load | load | Tidak ada teks scramble/glitch yang teramati di layar ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 8 | Loader layar VantageGrid 97 | load | Tidak ada loader layar VantageGrid yang teramati; spinner yang tercatat di Fase 0 adalah jeda loading gambar capture Mobbin, bukan loader situs | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati layar saat pertama dimuat di live site |
| 9 | Hover animation pada kartu/tombol utama | hover | Tidak ada animasi hover (lift/fade) yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: arahkan kursor ke kartu dan tombol utama di live site dan amati perubahan |
- State komponen: empty/no-data, error, hover, aktif/nonaktif sistematis TIDAK tercatat. Filter/sort/search yang mengubah isi — tidak terverifikasi. Pagination/load more/infinite scroll — tidak ada yang tercatat di layar ini.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di layar ini. Satu-satunya alur: navigasi — klik item sidebar/top bar → VantageGrid 97 konsol terkait (tidak dibangun pada pass ini); klik "Copy ID" → (aksi tidak terverifikasi); klik ubin integrasi → (tujuan tidak terverifikasi).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP landscape (capture Mobbin, jendela browser lebar). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika dibangun untuk desktop landscape sesuai capture; fallback responsif dasar (kolom grid menyempit) adalah ASUMSI, bukan hasil observasi — dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada affiliation banner Datablocks, hero, capability trio, pricing teaser, atau closing di layar ini — itu isi HOMEPAGE vantagegrid97.example dari catatan Tamo, bukan layar VantageGrid 97. Replika TIDAK membangunnya.
- Tidak ada tombol CTA besar / hero CTA di layar ini.
- Tidak ada harga, angka statistik, atau tabel data di layar ini.
- Tidak ada video, audio, peta, penampil 3D, atau embed di layar ini.
- Tidak ada pengalih bahasa; tidak ada toggle terang/gelap yang terlihat di layar ini.
- Tidak ada form, kolom keranjang, checkout, popup, modal, banner cookie, atau newsletter di layar ini.
- Tidak ada footer yang terlihat (baris bawah terpotong di capture).
- Chrome umum Mobbin (nav atas "MCP / Customers / Pricing / Log in / Join for free", breadcrumb "Explore › Sites › Screens", tombol "Save" / "Copy", chip tag, pil mengambang "See similar") BUKAN bagian layar — TIDAK dibangun.
- Catatan format lama Tamo (bagian "ROBUSTNESS" dan "IMPROVEMENT RECOMMENDATIONS" di generation prompt-nya) merekomendasikan MENAMBAH harga inline, menjelaskan "Pondbase", dan membuat dialog "Create project?" berfungsi — itu instruksi untuk HOMEPAGE, bukan layar ini, dan aturan Miro melarang menambah/mengubah. Replika TIDAK menambahkan apa pun dari rekomendasi itu. Penyimpangan sadar dari generation prompt Tamo ini dicatat di laporan verifikasi.
- Catatan Tamo juga menyebut "Create" dan "Cancel" pada dialog "No projects yet. Create project?" — itu dialog di HOMEPAGE, bukan di layar VantageGrid 97; tidak dibangun.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER (paling penting): catatan Fase 1 Tamo mengaudit HOMEPAGE vantagegrid97.example (landing marketing) — affiliation banner "VANTAGEGRID IS PART OF THE DATABLOCKS PLATFORM", hero "The backend for apps and agents, built to scale on Postgres.", capability trio, startup segment "WHERE STARTUPS START" dengan dialog "No projects yet. Create project?", architecture statement "pondbase", pricing teaser "Usage-based pricing" dengan empat proof point dan harga third-party reported (Free $0, Launch $15/month, Scale $701/month), closing "The world's most advanced backend platform." — SEMUA itu bukan layar target. Layar target (Settings "VantageGrid 97", dark mode, 21 ubin) hanya terekam di Fase 0. Build mengikuti FASE 0. Harga-harga dari catatan Tamo (third-party reported, terakhir diperbarui 4 Nov 2026) TIDAK dipakai di layar ini karena layar ini tidak menampilkan harga.
- Jumlah kolom grid ubin integrasi: tidak tercatat di Fase 0 ("grid kartu berbaris"). Replika memakai 3 kolom sebagai pendekatan; perlu verifikasi live.
- Urutan baca 21 ubin: urutan di section 7.5 mengikuti urutan pencantuman Fase 0 (diasumsikan kiri-ke-kanan, atas-ke-bawah); urutan grid persis per baris tidak tercatat.
- Teks aksi kecil per ubin di bawah tiap kartu: hanya sebagian terbaca di Fase 0 — TIDAK dibangun sebagai teks; di replika ditandai "[action text not fully readable]". Jangan dikarang.
- Baris bawah terpotong: ubin di bawah "Stitchly" dan footer apa pun tidak ditampilkan — jumlah total integrasi di luar 21 yang terlihat tidak diketahui; jangan dikarang.
- Penanda aktif sidebar ("VantageGrid 97") dan tab kategori ("All"): diasumsikan aktif dari konteks VantageGrid 97; gaya penanda aktif persis (warna latar, garis, teks tebal) tidak tercatat.
- Posisi persis panah kembali relatif terhadap label "default project" dan heading "default": tidak tercatat rinci.
- Penempatan dan bentuk persis "US East (Ohio)", "VantageGrid Auth", dan "Launch" dalam baris meta proyek (tag? tombol? chip?): tidak tercatat rinci — "Launch" dan "Copy ID" tercatat sebagai tombol abu; "US East (Ohio)" dan "VantageGrid Auth" ditampilkan sebagai tag kecil di replika sebagai pendekatan.
- Warna logo tiap merek: hanya Vertexa (hitam), Netlance (teal), Cloudmesa (oranye), Arcwave (oranye), Railyard (ungu) yang tercatat; warna logo 16 merek lain tidak tercatat satu per satu. Logo berhak cipta tidak disalin mentah — replika memakai penanda huruf sederhana.
- Semua nilai hex: PERKIRAAN VISUAL dari deskripsi Fase 0, bukan nilai stylesheet; tidak ada hex third-party reported untuk layar ini. Nama font tidak dipublikasikan VantageGrid.
- Judul VantageGrid 97 (title tag): tidak tercatat di kedua sumber.
- Perilaku header saat scroll (fixed? menyusut?): tidak tercatat.
- Perilaku pencarian ("Search VantageGrid 97", "Search projects, resources, or docs"), dropdown "All", tab kategori, tombol "Copy ID", tombol "Launch", dan klik ubin integrasi: tidak terverifikasi — ditampilkan statis di replika.
- Pil mengambang "See similar" Mobbin menutupi bagian tengah-bawah setiap gambar layar — teks yang tertutup pil itu ditandai tidak terlihat di Fase 0; jangan dikarang.
- Gambar layar mula-mula placeholder abu kosong dengan spinner lalu ter-render — jeda loading capture Mobbin, bukan loader layar VantageGrid; bukan kegagalan.
- Layout tablet/mobile: belum terverifikasi.
- VantageGrid 97 konsol lain (Branches, Roles & Database, Tables, Monitoring, Restore, Settings, Account Settings): isi tidak tercatat, tidak dibangun pada pass ini.
- Konsol VantageGrid ada di balik login — isi di balik login tidak bisa diverifikasi lebih jauh dari capture ini.
- Foto/gambar berhak cipta: logo brand tidak bisa disalin mentah — replika memakai pengganti huruf sederhana, dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Avatar kanan-atas tidak menampilkan nama — tidak dibangun sebagai nama.
