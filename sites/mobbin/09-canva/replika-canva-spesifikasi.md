# SPESIFIKASI REPLIKA — Traceline Group
# URL (ScreenShelf screen): https://tracelinegroup.example
# URL (live site): https://tracelinegroup.example
# JENIS SITUS: SaaS / web app / dashboard — SATU screen Traceline Group (logged-in) yang ditangkap di ScreenShelf
# Tanggal observasi: 22 Nov 2026 (Fase 0: 22 Nov 2026, 19:31–19:41 WIB; research file: 22 Nov 2026)
# Tanggal snapshot: 22 Nov 2026 — semua tanggal/angka di screen ini adalah snapshot dari capture tanggal tersebut.
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet. Tidak ada hex
# atau nama font yang dipublikasikan di halaman ScreenShelf maupun di situs live — warna dari
# penampilan, tipografi dari gaya yang teramati saja.
# Sumber: ~/workspace/design-prompts/mobbin-research-2026-11-22.md (§7 Traceline Group + "IMPORTANT LIMITS")
# dan ~/workspace/replika-website/mobbin-fase-0-batch1-2026-11-22.md (§09 Traceline Group).

---

## 1. IDENTITAS
- Nama situs: Traceline Group — Traceline Group (Web)
- URL screen ScreenShelf: https://tracelinegroup.example
- URL live site: https://tracelinegroup.example
- JENIS SITUS: SaaS / web app / dashboard — Traceline Group (dashboard) setelah login, SATU screen
  yang ditangkap di ScreenShelf. Bukan halaman marketing logged-out, bukan toko, bukan blog,
  bukan portofolio. Screen ini menampilkan sidebar navigasi kiri + area utama dengan
  banner, tab, pencarian, chip, dan grid template.
- Deskripsi ScreenShelf (verbatim): "'What will you design today?' prompt with tabs to explore design options."
- Tag ScreenShelf: Home, Browse & Discover, Banner, Chip, Card, Side Navigation, Grid List, Browsing Tutorial.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: SATU SCREEN. Yang ditiru adalah satu screen web yang ditangkap di ScreenShelf
  (Traceline Group yang sudah login), BUKAN keseluruhan situs tracelinegroup.example dan BUKAN satu
  halaman panjang. Replika adalah satu file HTML layout desktop landscape untuk screen itu.
- Tidak ada peta situs multi-halaman untuk screen ini: item sidebar (Create, Home, Projects,
  Templates, Brand, Traceline Group AI, Apps) adalah navigasi di dalam aplikasi Traceline Group, tetapi halaman
  tujuan masing-masing TIDAK teramati di capture ini dan TIDAK ditiru — hanya tampilannya
  sebagai item sidebar di screen ini.
- Halaman di balik login: screen ini SENDIRI adalah tampilan setelah login (logged-in
  Traceline Group). Melihat capture di ScreenShelf tidak butuh sign-in ke ScreenShelf; tidak ada tautan ke
  situs brand Traceline Group yang ditampilkan di halaman ScreenShelf.
- Sifat konten: sebagian STATIS (teks navigasi, judul banner, chip, judul template), sebagian
  DINAMIS / snapshot (grid template dan "Recent designs" adalah konten yang berubah mengikuti
  akun dan waktu — nilai yang tercatat di sini adalah snapshot dari capture 22 Nov 2026,
  bukan live). Tidak ada video, audio, peta, atau konten 3D di screen ini (hanya gambar/foto
  statis). Bahasa: Inggris saja di screen ini; tidak ada pengalih bahasa yang teramati.
  Mode gelap/terang: tidak ada toggle yang teramati di screen ini.

## 3. PALET WARNA (perkiraan visual)
- Latar sidebar: putih ~#FFFFFF (perkiraan)
- Latar area utama: abu sangat muda ~#F5F5F5 (perkiraan)
- Banner utama: GRADIEN — ungu vivid di atas, melalui biru, ke teal/turquoise di bawah
  (perkiraan: ungu ~#7D2AE8, biru ~#2E6BFF, teal/turquoise ~#00C4CC). Deskripsi gradien ini
  berasal dari catatan live-site di research file; Fase 0 mencatat banner di screen ini
  sebagai "banner gradien". Perkiraan visual, bukan nilai stylesheet.
- Teks utama: hitam pekat / near-black ~#0D1216 (perkiraan)
- Teks sekunder: abu sedang ~#6B7280 (perkiraan)
- Aksen: ungu Traceline Group ~#8B3DFF (perkiraan) — dipakai secukupnya pada tab yang dipilih.
- Kartu template: gambar/thumbnail berwarna (pengganti, lihat §7.6); kartu tip di sidebar
  berlatar terang dengan border tipis (perkiraan).
- Chip: pill berlatar putih/abu muda dengan border tipis (perkiraan).
- Kolom pencarian: pill putih (perkiraan).
- Radius sudut: membulat — pill/chip membulat penuh, kartu template bersudut membulat
  kecil-menengah (perkiraan, sesuai gaya Traceline Group yang teramati).
- Bayangan: halus/lembut pada kartu (perkiraan); tidak ada bayangan keras.

## 4. TIPOGRAFI
- Satu keluarga sans-serif geometris/bulat (gaya Traceline Group), tanpa nama font yang dipublikasikan —
  jangan karang nama font; pakai sans-serif geometris yang mirip.
- Headline banner "What will you design today?": besar, putih di atas gradien. Berat persis
  headline di screen logged-in ini TIDAK tercatat di Fase 0 (catatan "thin-weight" di research
  file berlaku untuk hero halaman marketing logged-out, BUKAN screen ini — jangan dipindahkan).
- Judul section dan item sidebar: berat medium–bold (teramati, gaya sans biasa).
- Teks isi / label kecil: berat regular (teramati).
- Judul template di kartu: tampil sebagai bagian dari desain poster thumbnail (huruf kapital
  semua pada sebagian kartu, lihat §7.6 — salin persis huruf besar/kecilnya).
- Alignment: rata kiri untuk sidebar dan judul; headline banner rata kiri (posisi sesuai §7.5);
  teks di dalam kartu template mengikuti desain poster masing-masing.
- Tidak ada font mono atau serif yang teramati di screen ini.

## 5. LAYOUT UMUM
- Layout DUA KOLOM: sidebar kiri sempit (navigasi) + area utama lebar di kanan.
- Sidebar: kolom vertikal tetap di kiri, dari atas sampai bawah viewport; berisi item navigasi,
  "Invite people", kartu tip, dan daftar "Recent designs".
- Area utama: banner gradien di atas (lebar penuh area utama), di bawahnya kolom pencarian,
  deretan chip, lalu grid template.
- Lebar maksimum / padding sisi persis: TIDAK tercatat — jangan dikarang; pakai proporsi yang
  paling dekat dengan screen yang teramati (sidebar ~240 px pada viewport desktop 1920 px,
  area utama dengan padding sisi sedang).
- Garis pemisah: garis tipis antar kelompok item di sidebar (perkiraan); tidak ada garis tebal.
- Screen ini adalah SATU viewport desktop landscape — tidak ada scroll panjang multi-section
  seperti landing page; konten di bawah grid template (bila ada) terpotong / tidak teramati.

## 6. URUTAN SECTION PER HALAMAN
Screen ini, atas ke bawah, kiri ke kanan:
1. Sidebar kiri (atas ke bawah):
   1a. Navigasi utama: Create (+), Home, Projects, Templates, Brand, Traceline Group AI, Apps
   1b. "Invite people"
   1c. Kartu tip: "Star designs and folders" dan "Star for your team"
   1d. Recent designs: "Set up your Brand" (dua kali), "Brush up on Social Me…",
       "Craft Presentations", "Learn the basics"
2. Area utama (atas ke bawah):
   2a. Banner gradien: "What will you design today?" + tab Your designs / Templates (dipilih) / Traceline Group AI
   2b. Pencarian: "Search millions of templates"
   2c. Chip: "Boost productivity", "Print Products", "Presentation", "Food", "Social media", "Design Type"
   2d. Grid template (termasuk "SUMMER CAMPS", "Kids summer camp", "SUMMER PARTY 28 JUNE",
       "NOW HIRING", "UPCOMING EVENTS For JUNE", "SPRING SALE", "EVENT 2025")

## 7. PER SECTION
### 7.1 Sidebar — navigasi utama
- Item navigasi, berurutan dari atas ke bawah (teks verbatim):
  - "Create" — dengan tanda "+" (tombol Create, ditandai "+" di Fase 0)
  - "Home"
  - "Projects"
  - "Templates"
  - "Brand"
  - "Traceline Group AI"
  - "Apps"
- Item yang aktif/terpilih di screen ini: TIDAK tercatat secara eksplisit di Fase 0 — jangan
  dikarang; "Home" adalah halaman yang sedang tampil (screen ini adalah Traceline Group), tetapi
  penanda aktif visualnya (warna latar/bold) tidak terverifikasi (lihat §12).
- Ikon tiap item: bentuk ikon persis TIDAK tercatat (detail image ScreenShelf tidak load) — jangan
  dikarang; pakai ikon generik yang paling dekat (lihat §12).

### 7.2 Sidebar — "Invite people"
- Teks verbatim: "Invite people".
- Posisi: di sidebar, di bawah navigasi utama.
- Bentuk persis (tombol / tautan / baris dengan ikon): TIDAK tercatat — jangan dikarang.

### 7.3 Sidebar — kartu tip
- Dua kartu tip, teks judul verbatim:
  - "Star designs and folders"
  - "Star for your team"
- Isi/teks tambahan di dalam kartu (kalau ada): TIDAK tercatat — jangan dikarang; hanya judul
  yang tercatat.
- Urutan kedua kartu: "Star designs and folders" lalu "Star for your team" (sesuai urutan
  pencatatan Fase 0).

### 7.4 Sidebar — Recent designs
- Label section: "Recent designs" (verbatim, sesuai pencatatan Fase 0).
- Daftar desain, berurutan (teks verbatim):
  1. "Set up your Brand"
  2. "Set up your Brand" — judul yang SAMA muncul DUA KALI (bukan salah ketik; jangan digabung
     menjadi satu)
  3. "Brush up on Social Me…" — terpotong dengan elipsis "…" persis seperti tercatat (judul
     lengkapnya tidak teramati; jangan dilengkapi menjadi "Brush up on Social Media" atau
     sejenisnya)
  4. "Craft Presentations"
  5. "Learn the basics"
- Thumbnail tiap item: gambar mini desain masing-masing; isi gambar persis TIDAK tercatat
  (detail image ScreenShelf tidak load) — pakai pengganti (lihat §7.6 dan laporan verifikasi).

### 7.5 Area utama — banner gradien
- Latar: gradien ungu vivid di atas → biru → teal/turquoise di bawah (lihat §3).
- Headline, verbatim: "What will you design today?"
- Tab di dalam/di bawah banner, berurutan (teks verbatim):
  - "Your designs"
  - "Templates" — DIPILIH (tab aktif) di screen ini
  - "Traceline Group AI"
- Tab aktif ditandai sebagai terpilih (gaya penanda persis — underline / pill / bold — TIDAK
  tercatat; lihat §12).
- TIDAK ADA di banner ini: tombol CTA "Start designing", teks sub-headline, atau kartu cookie —
  semua itu milik halaman marketing logged-out (lihat §12), BUKAN screen ini. Jangan ditambahkan.

### 7.6 Area utama — pencarian, chip, grid template
- Kolom pencarian, teks verbatim: "Search millions of templates" (placeholder/teks kolom pencarian).
- Chip (pill), berurutan (teks verbatim):
  - "Boost productivity"
  - "Print Products"
  - "Presentation"
  - "Food"
  - "Social media"
  - "Design Type"
- Grid template — kartu-kartu yang tercatat (judul desain poster, verbatim, huruf besar/kecil
  persis seperti tercatat):
  - "SUMMER CAMPS"
  - "Kids summer camp"
  - "SUMMER PARTY 28 JUNE"
  - "NOW HIRING"
  - "UPCOMING EVENTS For JUNE"
  - "SPRING SALE"
  - "EVENT 2025"
- Urutan kartu di grid: sesuai urutan pencatatan di atas (urutan visual persis per baris/kolom
  TIDAK tercatat — lihat §12).
- Jumlah total kartu di grid: TIDAK tercatat (hanya ketujuh judul di atas yang tercatat;
  mungkin ada kartu lain di luar area yang teramati) — jangan dikarang.
- Gambar thumbnail tiap kartu: desain poster berwarna sesuai judulnya (mis. poster kamp
  musim panas, poster lowongan kerja, poster sale); isi gambar persis TIDAK tercatat karena
  detail image ScreenShelf tidak load — pakai pengganti gradien/siluet yang paling mirip dengan
  judulnya, dan catat sebagai perbedaan di laporan verifikasi.
- Tanggal/angka di kartu adalah SNAPSHOT dari capture 22 Nov 2026: "28 JUNE", "For JUNE",
  "EVENT 2025" — jangan diubah ke tanggal lain.
- Label/kategori tambahan di atas grid (mis. judul section grid seperti "Templates" atau
  "Recommended"): TIDAK tercatat — jangan ditambahkan.

## 8. KOMPONEN & INTERAKSI
- Tab (Your designs / Templates / Traceline Group AI): model tab — satu tab aktif ("Templates").
  Isi tiap tab saat diklik TIDAK teramati (hanya tampilan tab Templates yang tercatat) —
  jangan dikarang; di replika, klik tab hanya memindahkan penanda aktif, tanpa mengganti
  isi grid dengan konten karangan.
- Pencarian ("Search millions of templates"): kolom pencarian; perilaku pencarian saat diketik
  (hasil live/filter) TIDAK teramati — jangan dikarang; di replika kolom berfungsi sebagai
  tampilan saja (mengetik tidak memfilter ke hasil karangan).
- Chip: pill kategori; perilaku klik chip (filter grid atau navigasi) TIDAK teramati — jangan
  dikarang; di replika chip bersifat tampilan (klik tidak mengubah isi).
- Sidebar: navigasi; halaman tujuan tiap item TIDAK teramati di screen ini — item sidebar
  tidak menavigasi ke mana pun di replika satu-screen ini.
- Grid template: grid statis (bukan carousel — tidak ada tombol prev/next yang tercatat);
  pagination / "load more" / infinite scroll TIDAK teramati — jangan ditambahkan.
- Animasi: TIDAK ADA animasi yang teramati/dicatat untuk screen ini (tidak ada loader,
  scramble, count-up, atau animasi melayang yang terverifikasi di screen ini — catatan
  "floating thumbnails" di research file berlaku untuk halaman marketing logged-out, bukan
  screen ini; lihat §12).

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Teks scramble/glitch | load | Tidak ada teks scramble/glitch yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang Traceline Group dan amati teks saat load |
| 2 | Count-up angka | load | Tidak ada angka berhitung yang teramati di screen ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka Traceline Group dan amati apakah ada angka yang berhitung naik |
| 3 | Animasi melayang kolase thumbnail ("floating thumbnails") | load | Kolase thumbnail melayang tercatat di halaman marketing logged-out tracelinegroup.example, tapi hanya frame statis yang teramati — animasi melayang tidak diklaim; screen yang ditiru adalah Traceline Group logged-in, bukan halaman marketing itu | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati halaman marketing tracelinegroup.example dan lihat apakah thumbnail benar bergerak melayang |
| 4 | Transisi tab ("Your designs" / "Templates" / "Traceline Group AI") | klik | Tab "Templates" aktif; isi tiap tab saat diklik tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap tab dan amati perubahan grid + transisinya |
| 5 | Transisi filter chip (kategori template) | klik | Chip tampil statis; perilaku klik (filter grid atau navigasi) tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik chip dan amati perubahan grid |
| 6 | Animasi hover | hover | Hover state tidak diverifikasi sistematis di screen ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: arahkan kursor ke kartu template/chip dan amati perubahan hover |

Batas observasi: sumbernya satu capture statis ScreenShelf (22 Nov 2026) — tidak ada sesi live dari screen ini yang diamati, jadi tidak ada gerak yang bisa diklaim terverifikasi; jangan membangun animasi dari tabel ini.
- State: loading state TIDAK teramati; empty/no-data state TIDAK teramati; error state TIDAK
  teramati; hover state TIDAK diverifikasi sistematis; disabled state TIDAK teramati.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pembayaran di screen ini.
- Satu-satunya alur yang teramati adalah navigasi dalam aplikasi (sidebar → halaman aplikasi;
  tab → tampilan konten; pencarian/chip → penyaringan template) — tetapi halaman tujuan dan
  hasil tiap aksi TIDAK teramati di capture ini, jadi tidak ada alur yang bisa dibangun
  melampaui tampilan satu screen ini. Jangan mengarang alur.

## 10. RESPONSIF
- Diamati HANYA sebagai SATU SCREEN desktop (tangkapan web di ScreenShelf, layout desktop
  landscape). Perilaku tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop.
  Replika dibangun untuk viewport desktop landscape (1920×1280); tidak ada layout
  tablet/mobile yang diklaim.
- Ukuran viewport persis capture TIDAK tercatat.

## 11. YANG TIDAK ADA
- Tidak ada top bar/header aplikasi yang tercatat di screen ini (tidak ada logo Traceline Group,
  tidak ada bel notifikasi, tidak ada avatar pengguna, tidak ada kolom pencarian atas) —
  jangan ditambahkan. (Top bar seperti itu ada di halaman marketing logged-out atau di
  screen lain; di screen ini tidak tercatat — lihat §12.)
- Tidak ada tombol CTA "Start designing" di screen ini (milik halaman marketing logged-out).
- Tidak ada kartu cookie ("But first, cookies") di screen ini (milik halaman marketing logged-out).
- Tidak ada section "Tools to power your best work", "Templates for absolutely anything",
  atau "Unlock Traceline Group's creative ecosystem" di screen ini (milik halaman marketing logged-out).
- Tidak ada footer tujuh kolom di screen ini (milik halaman marketing logged-out).
- Tidak ada form, popup, modal, banner cookie, newsletter, langganan, keranjang, checkout,
  atau harga jual di screen ini.
- Tidak ada pagination, "load more", atau infinite scroll yang teramati.
- Tidak ada video player, audio, peta, penampil 3D, atau embed di screen ini.
- Tidak ada pengalih bahasa atau toggle gelap/terang yang teramati di screen ini.
- Tidak ada tombol "back to top" yang teramati.

## 12. YANG BELUM PASTI
- Detail image ScreenShelf untuk Traceline Group TIDAK LOAD (grey placeholder dengan loading spinner,
  masih blank setelah 6–8 detik — research file, "IMPORTANT LIMITS"). Akibatnya: bentuk ikon
  sidebar, penanda tab aktif, penanda item sidebar aktif, gambar thumbnail template dan
  Recent designs, jumlah kolom grid, urutan visual kartu per baris, padding/jarak persis,
  dan berat font headline banner TIDAK TERVERIFIKASI dari gambar. Semua itu di replika
  memakai pendekatan paling dekat dan dicatat sebagai perbedaan di laporan verifikasi.
- KONFLIK SUMBER — halaman marketing vs screen logged-in: catatan "Design (live site)" di
  research file §7 menggambarkan tracelinegroup.example yang LOGGED-OUT (halaman marketing): nav tengah
  (Design, Product, Plans, Business, Education, Help), "Sign up" / "Log in", headline
  "What will you design today?" dengan subtext dan tombol "Start designing", kolase thumbnail
  melayang, kartu cookie "But first, cookies 🍪", section "Tools to power your best work",
  "Templates for absolutely anything", "Unlock Traceline Group's creative ecosystem", dan footer tujuh
  kolom. Itu BUKAN screen yang ditangkap ScreenShelf. Spesifikasi ini mengikuti screen ScreenShelf
  (logged-in Traceline Group, sesuai Fase 0 dan deskripsi ScreenShelf) dan TIDAK memakai konten halaman
  marketing tersebut — kecuali deskripsi gradien banner (ungu → biru → teal/turquoise), yang
  Fase 0 juga mencatat sebagai "banner gradien" pada screen ini. Jangan mencampur kedua
  tampilan itu.
- Item sidebar yang aktif, gaya penanda tab aktif, bentuk "Invite people" (tombol/tautan),
  isi tambahan kartu tip, thumbnail Recent designs, dan judul section grid — tidak tercatat;
  jangan dikarang.
- "Brush up on Social Me…" — judul lengkapnya tidak teramati; elipsis dipertahankan apa adanya.
- Jumlah total kartu template di grid dan apakah ada kartu di bawah area teramati — tidak tercatat.
- Ukuran viewport persis capture, lebar sidebar persis, dan jumlah kolom grid — tidak tercatat.
- Foto/gambar berhak cipta (thumbnail template, thumbnail Recent designs): tidak bisa disalin
  mentah — replika memakai pengganti gradien/siluet paling mirip dengan judulnya dan mencatatnya
  sebagai perbedaan di laporan verifikasi.
- Tanggal/angka ("28 JUNE", "For JUNE", "EVENT 2025") adalah snapshot capture 22 Nov 2026 —
  di replika tampil apa adanya sebagai snapshot, bukan live.
- Halaman tujuan sidebar (Create, Home, Projects, Templates, Brand, Traceline Group AI, Apps) dan isi
  tab "Your designs" / "Traceline Group AI" — tidak teramati di capture ini; hanya tampilan satu screen
  ini yang direplikasi.
