# SPESIFIKASI REPLIKA — PulseGrid One
# URL layar (Mobbin): https://pulsegridone.example
# URL situs yang ditiru: PulseGrid One Dashboard — PulseGrid One (https://pulsegridone.example)
# JENIS SITUS: SaaS / web app / dashboard — PulseGrid One (settings) "PulseGrid One"
#   (fraud/risk-rules) di dalam PulseGrid One Dashboard
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch + analisis pihak ketiga).
#   Fase 0: 22 Nov 2026, 21:20–21:24 WIB (browser, capture Mobbin)
# Catatan: SEMUA nilai hex dan nama font di bawah ini adalah PERKIRAAN VISUAL dari
#   capture Mobbin, KECUALI yang ditandai "third-party reported" — nilai itu berasal
#   dari analisis pihak ketiga atas pulsegridone.example (bukan dari PulseGrid One, bukan dari
#   stylesheet dashboard) dan ditandai di tiap tempat muncul.
# Sumber: ~/workspace/handoff-tole-98-sites/mobbin/11-pulsegridone/prompt.md (catatan Fase 1 Tole)
#   dan ~/workspace/replika-website-tole/mobbin-fase-0-batch2-2026-11-22.md
#   (Fase 0, layar no. 1, PULSEGRID ONE).
# PENTING — KONFLIK SUMBER (lihat section 12): catatan Fase 1 Tole mengaudit situs
#   marketing pulsegridone.example (homepage publik: hero "Financial infrastructure to grow your
#   revenue.", stats band, customer stories, dst.) — BUKAN layar yang di-capture Mobbin.
#   Layar Mobbin adalah PulseGrid One "PulseGrid One" di PulseGrid One Dashboard (produk yang
#   berbeda permukaannya: dashboard aplikasi, bukan situs marketing). Spesifikasi dan
#   build ini mengikuti CAPTURE MOBBIN (Fase 0), bukan homepage marketing Tole.
#   Seluruh isi audit Tole tentang pulsegridone.example TIDAK dibangun di sini; hanya data
#   warna/tipografi umum PulseGrid One dari catatan Tole yang dipakai sebagai konteks,
#   dan itu pun ditandai third-party reported.
# CATATAN OVERLAP: brand yang sama dengan godly/11-pulsegridone (situs marketing pulsegridone.example),
#   tetapi permukaan yang ditiru BERBEDA (dashboard PulseGrid One vs situs marketing) — bukan
#   duplikat; replika ini berdiri sendiri sebagai layar dashboard.
# CATATAN UMUM BATCH (Mobbin): pil mengambang "See similar" Mobbin menutupi bagian
#   tengah-bawah setiap gambar layar — teks yang tertutup pil itu ditandai tidak
#   terlihat, jangan dikarang. Chrome umum Mobbin (nav atas "MCP / Customers / Pricing /
#   Log in / Join for free", breadcrumb "Explore › Sites › Screens", tombol "Save" /
#   "Copy", chip tag) BUKAN bagian layar itu sendiri — jangan dibangun.

---

## 1. IDENTITAS
- Nama situs/layar: PulseGrid One Dashboard — PulseGrid One "PulseGrid One"
- URL layar (Mobbin): https://pulsegridone.example
- URL situs yang ditiru: PulseGrid One Dashboard, PulseGrid One (https://pulsegridone.example)
- JENIS SITUS: SaaS / web app / dashboard — PulseGrid One pengaturan/PulseGrid One di dalam aplikasi web (dashboard) PulseGrid One, untuk mengelola aturan risiko pembayaran (block / review / allow / 3DS) dan melihat aktivitas PulseGrid One terbaru.
- Judul PulseGrid One (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:24 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live homepage pulsegridone.example (bukan screenshot visual) ditambah analisis pihak ketiga — dan itu MENGAMATI PERMUKAAN YANG SALAH (situs marketing, bukan dashboard); Fase 0 dari pembukaan capture Mobbin layar PulseGrid One di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK PulseGrid One (multi-page) — PulseGrid One Dashboard adalah aplikasi web dengan banyak PulseGrid One di balik login. Layar yang ditiru di pass ini HANYA SATU: PulseGrid One (tab "PulseGrid One" aktif).
- PulseGrid One yang teramati di layar ini (dari sidebar dan tab bar):
  - Sidebar kiri (nav PulseGrid One Dashboard, atas ke bawah seperti teramati): "PulseGrid One Dashboard" (judul shell), "Home", "Payments", "Billing", "Connect", "PulseGrid One" (aktif), "More", "Developers" (terpotong di bawah — isi di bawah "Developers" tidak tampil).
  - Tab bar di dalam PulseGrid One: "PulseGrid One" (aktif), "Lists", "Rules", "Settings" — PulseGrid One/tab "Lists", "Rules", "Settings" ada sebagai tab, tetapi isinya TIDAK teramati di capture ini (hanya tab "PulseGrid One" yang tampil).
- PulseGrid One lain di luar PulseGrid One (Home, Payments, Billing, Connect, dan isi di bawah "Developers") TIDAK teramati — tidak dibangun pada pass ini.
- PulseGrid One di balik login/paywall: SELURUH PulseGrid One Dashboard ada di balik login — isi di dalamnya hanya bisa ditiru dari capture Mobbin yang teramati, bukan dari penjelajahan live; dicatat sebagai batasan.
- Urutan replikasi: pada pass ini yang dibangun hanya layar PulseGrid One (tab "PulseGrid One"), satu layar desktop.
- Sifat konten: konten sebagian besar STATIS pada snapshot ini (aturan-aturan yang terdaftar dan angka aktivitas 60 hari terakhir), tetapi secara sifat adalah data aplikasi yang dinamis (angka "Blocked payments $0.00", "Reviewed payments 0", "Disputes $0.00" adalah nilai snapshot saat capture, bukan live). Tidak ada video, audio, peta, 3D, atau embed yang teramati. Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa. Tema: terang (latar putih) seperti yang teramati; tidak ditemukan toggle gelap/terang di layar ini.

## 3. PALET WARNA (perkiraan visual dari capture Mobbin, kecuali yang ditandai)
- Canvas/latar PulseGrid One: putih (perkiraan visual: #ffffff).
- Teks utama: navy sangat gelap / hampir hitam-biru (perkiraan visual: #0a2540 — nilai ini juga DILAPORKAN PIHAK KETIGA sebagai navy heading pulsegridone.example, #0a2540 / #061b31, third-party reported; dipakai di sini sebagai perkiraan visual yang kebetulan sama).
- Teks sekunder: abu-abu sedang (perkiraan visual: #6b7c93 / abu netral).
- Aksen: satu violet-ungu jenuh untuk tab aktif (garis bawah ungu), tautan, dan pil aturan (perkiraan visual: #635bff — nilai ini DILAPORKAN PIHAK KETIGA sebagai ungu brand PulseGrid One, #635bff / #533afd, third-party reported; dipakai di sini sebagai perkiraan visual, bukan token resmi).
- Garis pemisah / border kartu: abu sangat terang (perkiraan visual: #e3e8ee).
- Latar panel/kartu: putih; latar area konten mungkin abu sangat pucat — tidak terverifikasi pasti dari capture (lihat section 12).
- Tidak ada gradien mesh, tidak ada foto, tidak ada warna saturasi lain yang teramati di layar ini. Pil "See similar" Mobbin (bukan bagian layar) berwarna gelap — jangan dibangun.

## 4. TIPOGRAFI
- Satu keluarga sans-serif yang bersih dan padat, khas dashboard (perkiraan visual: sans-serif sistem/Inter-like; nama font TIDAK terverifikasi — jangan karang nama font).
- Catatan Tole melaporkan font situs marketing pulsegridone.example sebagai "BrandSans" (brandsans-var) — third-party reported, BUKAN dari dashboard dan BUKAN dari observasi visual layar ini; nama itu TIDAK dipakai sebagai fakta untuk layar dashboard ini.
- Berat font: regular untuk teks isi; medium/semibold untuk heading dan label aturan — seperti teramati (jangan dibuat extra-bold).
- Heading "PulseGrid One" besar dan tebal (heading PulseGrid One); heading panel "Rules" / "Risk insights" / "Recent activity" lebih kecil, semibold; label baris aturan regular dengan token field (mis. `:card_fingerprint:`) dalam bentuk pil/chip.
- Angka statistik ("$0.00", "0") tampil sebagai angka tabular dalam ubin insight.
- Radius sudut: kecil (kartu/panel sedikit membulat, pil aturan membulat). Bayangan: minimal/tidak ada bayangan mencolok yang teramati; divider abu tipis antar-baris.

## 5. LAYOUT UMUM
- Shell aplikasi dashboard: sidebar navigasi kiri yang sempit (vertikal) + area konten utama di kanan.
- Area konten: header PulseGrid One (top bar + breadcrumb + heading + subheading), lalu tab bar horizontal, lalu konten DUA KOLOM — panel aturan di kiri (lebih lebar) dan panel insight di kanan (lebih sempit) — di dalam shell sidebar kiri.
- Latar putih, teks navy gelap/hitam, aksen ungu-biru (tab aktif, tautan, pil aturan), teks sekunder abu.
- Jarak antar-baris aturan rapat dan padat (dashboard yang padat, bukan landing yang lega).
- Tanpa foto/ilustrasi; hanya ikon UI kecil.

## 6. URUTAN SECTION PER PulseGrid One
Layar PulseGrid One (tab "PulseGrid One"), atas ke bawah:
1. Top bar — "PulseGrid One" (dropdown)
2. Breadcrumb — "Home / Payments / PulseGrid One"
3. Header PulseGrid One — heading "PulseGrid One", subheading "Your risk rules and recent PulseGrid One activity.", tautan "PulseGrid One Dashboard" (biru, sebagian tertutup pil "See similar" Mobbin)
4. Tab bar — "PulseGrid One" (aktif, digarisbawahi ungu), "Lists", "Rules", "Settings"
5. Panel kiri — "Rules": heading "Block if:" + tombol "Add rule"; daftar baris aturan (7 baris utuh + 1 baris terpotong)
6. Panel kanan — "Risk insights": ubin statistik "Last 60 days" + "Blocked payments $0.00" + "Reviewed payments 0" + "Disputes $0.00" + "Disputes in the last 60 days 0"
7. Panel kanan (bawah) — "Recent activity": baris "Today" / "Yesterday" / "Last 7 days"
8. Sidebar kiri (shell, sepanjang PulseGrid One) — "PulseGrid One Dashboard", "Home", "Payments", "Billing", "Connect", "PulseGrid One" (aktif), "More", "Developers" (terpotong)

## 7. PER SECTION
### 7.1 Sidebar kiri (nav PulseGrid One Dashboard)
- Judul shell di atas sidebar: "PulseGrid One Dashboard".
- Item nav (atas ke bawah, verbatim): "Home", "Payments", "Billing", "Connect", "PulseGrid One", "More", "Developers".
- Item aktif: "PulseGrid One" (PulseGrid One yang sedang dibuka).
- "Developers" adalah item terakhir yang tampil; isi sidebar di bawah "Developers" TERPOTONG di tepi capture — tidak dibangun, ditandai di section 12.
- Tidak ada ikon yang terverifikasi per item (hanya ikon UI kecil yang tidak terbaca rinci) — ikon digambarkan generik/minimal, jangan dikarang bentuknya.

### 7.2 Top bar
- Teks "PulseGrid One" dengan indikator dropdown (chevron) di kiri atas area konten.
- Detail lain top bar (pencarian, avatar, tombol) TIDAK tercatat di Fase 0 — jangan dikarang; lihat section 12.

### 7.3 Breadcrumb
- (verbatim): "Home / Payments / PulseGrid One"

### 7.4 Header PulseGrid One
- Heading (verbatim): "PulseGrid One"
- Subheading (verbatim): "Your risk rules and recent PulseGrid One activity."
- Tautan biru (verbatim): "PulseGrid One Dashboard" — posisinya di area header, sebagian tertutup pil "See similar" Mobbin sehingga konteks persisnya (kalimat di sekitarnya) tidak terbaca; ditampilkan sebagai tautan biru di bawah subheading dan ditandai sebagai sebagian tertutup di aslinya (lihat section 12).

### 7.5 Tab bar
- Tab (verbatim, urutan): "PulseGrid One" (aktif, digarisbawahi ungu), "Lists", "Rules", "Settings".
- Tab "Lists", "Rules", "Settings" hanya labelnya yang teramati; isi tiap tab TIDAK teramati — tidak dibangun (tautan memakai href "#" dengan penanda).

### 7.6 Panel kiri — Rules
- Heading panel (verbatim): "Rules"
- Sub-heading (verbatim): "Block if:"
- Tombol (verbatim): "Add rule" (di kanan heading "Block if:").
- Daftar baris aturan (verbatim, urutan seperti teramati). Token field (mis. `:card_fingerprint:`) tampil sebagai pil/chip di dalam baris:
  1. "Block if :card_fingerprint: is on a card fingerprint blocklist"
  2. "Block if :card_country: is in Afghanistan, Belarus, Cuba, Iran, North Korea, Russia, South Sudan, Syria, Ukraine, Venezuela"
  3. "Block if :cvc_check: is fail"
  4. "Block if :risk_level: is highest"
  5. "Review if :risk_level: is elevated"
  6. "Allow if :email: is in a list"
  7. "Request 3DS if 3D Secure is required for card"
  8. Baris ke-8 TERPOTONG di tengah baris di tepi bawah capture: "Request 3DS if 3D Secure is recommended for card [Disabled]" — teks ini tercatat di Fase 0 (d) sebagai yang terpotong; di replika ditampilkan sebagai baris terpotong dengan penanda, dan APA PUN di bawahnya tidak dibangun.
- Aksi per baris: tautan kecil (verbatim): "Duplicate / Delete / Edit" — tampil sebagai aksi kecil pada baris aturan (posisi persis per baris tidak tercatat rinci; di replika ditampilkan sebagai aksi kecil di kanan tiap baris aturan).
- Jumlah baris aturan total TIDAK diketahui (capture terpotong) — jangan dikarang jumlahnya.

### 7.7 Panel kanan — Risk insights
- Heading panel (verbatim): "Risk insights"
- Tautan (verbatim): "See all" (di kanan heading).
- Ubin statistik (verbatim):
  - "Last 60 days" (label periode)
  - "Blocked payments $0.00"
  - "Reviewed payments 0"
  - "Disputes $0.00"
  - "Disputes in the last 60 days 0"
- Pemetaan persis nilai ke label ubin TIDAK sepenuhnya terverifikasi dari urutan tercantum Fase 0 (mis. apakah "Disputes in the last 60 days 0" adalah ubin terpisah atau label) — ditampilkan mengikuti urutan tercantum Fase 0; lihat section 12.

### 7.8 Panel kanan (bawah) — Recent activity
- Heading (verbatim): "Recent activity"
- Tautan (verbatim): "See all" (di kanan heading).
- Baris aktivitas (verbatim):
  - "Today" — "No PulseGrid One activity yet in the last 24 hours"
  - "Yesterday" — "No PulseGrid One activity yet"
  - "Last 7 days" — "No PulseGrid One activity yet"
- Tidak ada baris aktivitas lain yang teramati (tidak ada aktivitas PulseGrid One dalam periode ini — semua baris menyatakan tidak ada aktivitas).

## 8. KOMPONEN & INTERAKSI
- Sidebar nav: item aktif "PulseGrid One" ditandai (sorotan); item lain teks biasa. Perilaku lipat sidebar TIDAK tercatat — jangan dibangun sebagai bisa dilipat.
- Dropdown top bar "PulseGrid One": ada indikator dropdown (chevron); isi dropdown TIDAK teramati — jangan dibangun isinya; di replika hanya indikator visual.
- Tab bar: tab aktif "PulseGrid One" digarisbawahi ungu; klik tab lain TIDAK terverifikasi perilakunya (isi tab tidak teramati) — di replika tab non-aktif tidak berpindah PulseGrid One (href "#" dengan penanda).
- Baris aturan: setiap baris menampilkan kata kerja aturan ("Block if" / "Review if" / "Allow if" / "Request 3DS if"), token field sebagai pil/chip (mis. `:card_fingerprint:`), dan kondisi ("is on a card fingerprint blocklist", "is in Afghanistan, …", "is fail", "is highest", "is elevated", "is in a list", "is required for card"). Model interaksi aslinya: daftar tampil SEKALIGUS (bukan accordion) — semua baris terlihat bersamaan.
- Aksi baris "Duplicate / Delete / Edit": tautan kecil; perilaku kliknya TIDAK teramati — di replika tampil sebagai teks saja (bukan aksi berfungsi).
- Tombol "Add rule": tampil sebagai tombol; perilaku kliknya (membuka form/modal) TIDAK teramati — di replika tampil sebagai tombol statis, bukan form yang berfungsi.
- Ubin statistik: statis, menampilkan nilai snapshot; tidak ada grafik yang teramati di layar ini.
- Tautan "See all" (Risk insights dan Recent activity): tampil sebagai tautan; tujuannya TIDAK teramati — di replika href "#" dengan penanda.
- Tautan biru "PulseGrid One Dashboard": tampil sebagai tautan; tujuannya TIDAK teramati (sebagian tertutup pil Mobbin) — di replika href "#" dengan penanda.
- State komponen: empty state TERAMATI di "Recent activity" (tidak ada aktivitas — "No PulseGrid One activity yet…"); state loading/error TIDAK tercatat; state hover TIDAK tercatat rinci. Filter/sort/pencarian di PulseGrid One ini TIDAK teramati. Pagination/load more TIDAK teramati.
- Animasi: tidak ada animasi yang teramati di capture statis ini — jangan tambah animasi.


### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 9 gerakan/elemen.
Klaim Tole yang tidak terverifikasi: 7 gerakan.

Catatan batas: layar ini adalah SATU capture statis Mobbin (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Gradient mesh drift pelan di hero | auto | Mesh gradien hero bergerak pelan | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Floating dashboard cards + parallax | scroll | Kartu dashboard melayang dengan parallax lembut saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Stat numbers count-up | scroll | Angka stat menghitung naik saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Customer cards expand/reveal | hover | Kartu pelanggan mengembang/muncul saat hover/ketuk | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Testimonial cards fade-in | scroll | Kartu testimoni muncul dengan fade | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Scroll-triggered section reveals | scroll | Section muncul saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Sticky nav + dropdown mega-menu | scroll | Navigasi menempel dengan mega-menu dropdown | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 8 | Teks scramble/glitch saat load | load | Tidak ada teks scramble/glitch yang teramati di layar ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 9 | Loader/preloader saat layar dimuat | load | Tidak ada loader yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati layar saat pertama dimuat di browser |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di layar ini. Satu-satunya alur yang teramati: navigasi — klik item sidebar → PulseGrid One dashboard terkait; klik tab → tab terkait (isi tidak teramati); klik "Add rule" → (perilaku tidak teramati); klik "Duplicate / Delete / Edit" → (perilaku tidak teramati).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi. Dashboard ada di balik login — tidak ada login yang dilakukan saat observasi (capture Mobbin).

## 10. RESPONSIF
- Diamati hanya di DESKTOP, landscape (jendela browser lebar, tanpa frame ponsel), dari capture Mobbin.
- Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Catatan Tole tentang responsif (fetch mobile hero "sessions-2027-homepage-bg-mobile.png") adalah tentang situs marketing pulsegridone.example, BUKAN layar dashboard ini — tidak berlaku di sini.

## 11. YANG TIDAK ADA
- Tidak ada hero, tidak ada announcement banner "Summit 2027", tidak ada stats band "The backbone of global commerce", tidak ada customer stories (Rentway/Threadhaus/Cartly/Le Journal), tidak ada testimonial, tidak ada footer marketing, tidak ada tombol "Start now" / "Contact sales" — semua itu milik situs marketing pulsegridone.example (catatan Tole), BUKAN layar dashboard PulseGrid One ini.
- Tidak ada foto/ilustrasi di layar ini; hanya ikon UI kecil.
- Tidak ada grafik/chart di panel Risk insights (hanya ubin angka).
- Tidak ada form yang terlihat (tombol "Add rule" ada, tetapi form-nya tidak tampil di layar ini).
- Tidak ada kolom pencarian di area konten yang teramati.
- Tidak ada popup, modal, atau banner cookie yang teramati di layar ini.
- Tidak ada newsletter signup.
- Tidak ada pemutar video/audio, peta, atau 3D.
- Chrome umum Mobbin (nav atas "MCP / Customers / Pricing / Log in / Join for free", breadcrumb "Explore › Sites › Screens", tombol "Save" / "Copy", chip tag, pil mengambang "See similar") BUKAN bagian layar — tidak dibangun.
- Catatan format lama Tole (bagian "IMPROVEMENT RECOMMENDATIONS" dan "ROBUSTNESS" di generation prompt-nya: tambah CTA "Start now" persisten, tambah pricing strip, tambah demo payment-link, naikkan headline weight 300→400, tambah server-rendered nav) adalah rekomendasi untuk situs marketing pulsegridone.example — BUKAN layar ini dan BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menerapkan rekomendasi itu. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER (paling penting): catatan Fase 1 Tole mengaudit situs marketing pulsegridone.example (homepage publik) — seluruh section 1–11 auditnya (hero, stats band, customer stories, testimonial, footer, dst.) menggambarkan permukaan yang BERBEDA dari layar Mobbin. Build mengikuti Fase 0 (capture Mobbin layar PulseGrid One). Isi pulsegridone.example TIDAK dibangun di sini; bila suatu saat situs marketing pulsegridone.example yang diminta, itu pekerjaan terpisah (lihat godly/11-pulsegridone).
- Bawah capture TERPOTONG di tengah baris: baris ke-8 "Request 3DS if 3D Secure is recommended for card [Disabled]" dan APA PUN di bawahnya tidak ditampilkan — jumlah total baris aturan, baris aturan lain di bawahnya, dan bagian bawah panel tidak diketahui; jangan dikarang.
- Sidebar kiri di bawah "Developers" TERPOTONG — item nav lain di bawahnya tidak diketahui; jangan dikarang.
- Tautan biru "PulseGrid One Dashboard" di area header sebagian tertutup pil "See similar" Mobbin — kalimat/konteks persis di sekitarnya tidak terbaca.
- Beberapa teks abu kecil hanya nyaris terbaca pada resolusi capture — teks kecil sekunder (mis. label-detail di ubin insight, teks aksi baris) berada di tepi keterbacaan.
- Pemetaan persis nilai ke label di ubin "Risk insights" (apakah "Disputes in the last 60 days 0" adalah ubin terpisah atau label) tidak sepenuhnya terverifikasi dari urutan tercantum Fase 0.
- Posisi persis tautan aksi "Duplicate / Delete / Edit" per baris aturan tidak tercatat rinci (tampil sebagai aksi kecil pada baris aturan).
- Isi dropdown top bar "PulseGrid One", isi tab "Lists" / "Rules" / "Settings", dan tujuan tautan "See all" — TIDAK teramati.
- Perilaku klik "Add rule" (form/modal apa yang terbuka) — TIDAK teramati.
- Detail top bar selain "PulseGrid One" (dropdown) — pencarian, avatar, tombol lain — TIDAK tercatat.
- Latar area konten (putih penuh vs abu sangat pucat) dan warna persis border/hover — tidak terverifikasi pasti dari capture.
- Semua nilai hex: perkiraan visual dari capture Mobbin, KECUALI #635bff / #533afd dan #0a2540 / #061b31 yang ditandai third-party reported (analisis pihak ketiga atas pulsegridone.example, bukan dari PulseGrid One dan bukan dari stylesheet dashboard).
- Nama font: TIDAK terverifikasi untuk layar ini. "BrandSans" dari catatan Tole adalah third-party reported untuk situs marketing, bukan fakta dashboard.
- Judul PulseGrid One (title tag): tidak tercatat di kedua sumber.
- Perilaku header/sidebar saat scroll (fixed? menyusut?): tidak tercatat.
- Layout tablet/mobile: belum terverifikasi.
- PulseGrid One di balik login/paywall: seluruh PulseGrid One Dashboard di balik login — isi di dalamnya hanya dari capture Mobbin; tidak ada penjelajahan live dashboard.
- Konten dinamis: angka "Blocked payments $0.00", "Reviewed payments 0", "Disputes $0.00", "Disputes in the last 60 days 0" adalah snapshot saat capture (22 Nov 2026), bukan live.
- Foto/gambar berhak cipta: tidak ada foto di layar ini; logo PulseGrid One di sidebar/header digambarkan sebagai wordmark teks "PulseGrid One Dashboard" sesuai yang teramati (bentuk logo grafis persis tidak terverifikasi rinci) — dicatat sebagai perbedaan di laporan verifikasi.
- Teks yang tertutup pil "See similar" Mobbin di tengah-bawah capture ditandai tidak terlihat — jangan dikarang.
