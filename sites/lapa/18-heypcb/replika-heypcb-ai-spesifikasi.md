# SPESIFIKASI REPLIKA — MetricFlow Two
# URL: https://metricflowtwo.example
# JENIS SITUS: SaaS/dashboard (AI PCB designer), dengan Store (elemen e-commerce)
# Tanggal observasi: 22 Nov 2026 (Gallery research 16:27–16:35 WIB; Fase 0 19:06–19:08 WIB, Environment 2)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: lapa-research-2-2026-11-22.md (section "## 8. MetricFlow Two" — satu-satunya sumber
# fakta observasi live) dan lapa-fase-0-batch2-2026-11-22.md (section "## 8. MetricFlow Two").

---

## 1. IDENTITAS
- Nama situs: MetricFlow Two (MetricFlow Two)
- URL: https://metricflowtwo.example
- JENIS SITUS: SaaS/dashboard — AI PCB designer (mendeskripsikan board dalam bahasa
  sederhana, MetricFlow Two merancang schematic, layout, dan fab files sebagai file BoardCAD asli
  yang disimpan pengguna), dengan Store (elemen e-commerce). Bukan toko murni, bukan
  blog, bukan portofolio.
- Deskripsi the gallery: "AI PCB design tool: describe a board in plain language and
  MetricFlow Two designs the schematic, layout, and fab files as real BoardCAD files you keep."
- the gallery: Categories Artificial Intelligence, Software, Development Tools, SaaS.
  Color: Black. Typeface listed: neutral grotesque sans. Collection: Sans-Serif. Published: 2026.
  Gallery tabs: Home, OG Image.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page).
- Halaman utama (ditiru dulu): Homepage — https://metricflowtwo.example
- Halaman lain yang terverifikasi namanya (dari menu atas dan footer):
  - Dashboard / Editor — aplikasi, di balik login (lihat di bawah).
  - Circuit World — dicapai dari menu atas ("Circuit World") dan footer ("Circuit World").
  - Store — dicapai dari menu atas ("Store").
  - Pricing — dicapai dari menu atas ("Pricing") dan footer ("Pricing"); isi harga
    tampil di homepage (lihat §7.5) dan halaman Pricing direplikasi dari isi tersebut.
  - Blog — dicapai dari footer ("Blog").
- Footer juga menautkan: Multiplayer, Comment, Contact, Privacy, Terms.
- Hirarki: Home → Dashboard/Editor (aplikasi) / Circuit World / Store / Pricing / Blog.
- Urutan replikasi: Homepage, lalu Pricing, lalu Circuit World.
- Halaman di balik login/paywall: Dashboard/Editor dan fitur akun — Login, Register,
  dan klaim username ("Claim username metricflowtwo.example"). Isi Editor dan aplikasi
  TIDAK dibangun; hanya tampilan luarnya (menu + section klaim username di homepage).
- Sifat konten: DINAMIS — alat desain AI, multiplayer, komunitas Circuit World.
  Enclosure 3D disebut sebagai fitur ("Enclosures and 3D product design"). Tidak ada
  video, audio, atau peta di homepage. MULTI-BAHASA: Inggris, Jepang, Cina (Beta),
  Thai (Beta), Spanyol (Beta), Rusia (Beta) via pemilih kanan-atas. Mode terang saja;
  tanpa toggle dark mode.
- Catatan Fase 0: headline hero tampil dengan glyph terdistorsi/acak dalam capture
  ini, walau teks DOM bisa dibaca (lihat §12).

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: putih ~#FFFFFF (perkiraan), dengan dot grid abu muda sangat samar
  ~#E5E5E5 (perkiraan) di seluruh halaman.
- Teks utama: hitam ~#111111 (perkiraan).
- Teks isi/body copy: abu ~#666666 (perkiraan).
- Tombol: hitam ~#111111 (perkiraan) dengan teks putih ~#FFFFFF; tombol sekunder
  putih dengan border abu.
- Kartu prompt: putih ~#FFFFFF, sudut membulat, bayangan halus.
- Badge challenge: merah terang ~#E5484D (perkiraan) dengan teks putih.
- Label "RECOMMENDED": hitam (teks putih) — posisi di atas kartu Pro.
- Garis/divider: abu muda ~#E5E5E5 (perkiraan).
- Tidak ada warna aksen lain yang terverifikasi di homepage.

## 4. TIPOGRAFI
- Headline hero: serif SANGAT BESAR, BOLD (teramati), dengan kata "real." dalam
  serif MIRING (italic). Nama serif tidak dipublikasikan — jangan karang nama font;
  pakai serif bold + italic yang mirip.
- Isi dan nav: sans-serif REGULAR (teramati). the gallery mencantumkan typeface:
  neutral grotesque sans. Pakai neutral grotesque sans (atau sans-serif sistem yang mirip) untuk body/nav.
- Label kecil: sans-serif/monospaced-style kecil HURUF KAPITAL SEMUA ("FIG. 01 ·
  TWIN-ENGINE JET", "GET STARTED FOR FREE").
- Berat font: headline bold (teramati); body regular; jangan dibuat extra-bold.
- Radius sudut: kartu prompt membulat (teramati); tombol pill membulat penuh
  ("Start building →", tombol nav hitam). Tidak ada pengukuran radius persis.
- Bayangan: kartu prompt berbayang halus (teramati); kartu pricing — bayangan tidak
  dicatat secara terpisah.

## 5. LAYOUT UMUM
- Halaman putih dengan dot grid abu muda samar; konten terpusat (centered), lebar
  konten tidak diukur persis.
- Header: satu baris — kiri "Dashboard", "Circuit World"; TENGAH logo kotak hitam +
  "MetricFlow Two"; kanan "Store", "Pricing", ikon globe + pemilih bahasa "English".
- Hero terpusat (centered): headline, subcopy, area figure, caption "FIG. 01 ·
  TWIN-ENGINE JET", 6 carousel dots.
- Badge merah miring di kanan-atas area hero.
- Kartu prompt putih membulat berbayang, terpusat, di bawah hero.
- Section pricing: 4 kartu berdampingan (desktop).
- Section "Build the future." dan klaim username terpusat.
- Footer: kolom "Site" dan "Legal" + tagline "Schematic to fab files, in a
  workspace you keep." — posisi persis tiap elemen footer tidak dicatat (lihat §12).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header (satu baris: Dashboard, Circuit World | logo MetricFlow Two | Store, Pricing, pemilih bahasa)
2. Hero — badge merah miring kanan-atas; headline "Build something real."; subcopy;
   area figure (board/jet — kosong putih saat capture); caption "FIG. 01 ·
   TWIN-ENGINE JET"; 6 carousel dots (dot pertama terisi hitam)
3. Prompt card — textbox "Describe your board"; "+ Blank board" kiri; pill hitam
   "Start building →" kanan; di bawah: "Import a project — BoardCAD · Layora · Hawk ·
   QuickEDA" dengan tombol "Folder" dan ".zip or single file"
4. "GET STARTED FOR FREE" (di bawah kartu prompt)
5. Challenge banner (link) — "Join the MetricFlow Two Hardware Challenge: $2,000 in
   prizes, entries close November 30, 2026 · 11:59 PM PT."
6. Pricing — "Build your hardware today." + 4 kartu (Starter / Pro / Max / Ultra) +
   "Need more for your team?" — link "Enterprise"
7. "Build the future." — "The boards you design here leave the screen. They fly,
   drive, and launch."
8. Klaim username — "Your name on MetricFlow Two" — "metricflowtwo.example" + textbox +
   tombol "Claim" (disabled saat capture karena kosong)
9. Footer — "Site" (Editor, Circuit World, Pricing, Multiplayer, Comment, Blog,
   Contact); "Schematic to fab files, in a workspace you keep."; "Legal"
   (Privacy, Terms)

Halaman Pricing: header + section pricing (isi sama dengan §7.5) + footer.
Halaman Circuit World: header + judul halaman "Circuit World" + footer.
(Isi body halaman Pricing dan Circuit World di luar yang tercatat di atas TIDAK
teramati — lihat §12.)

## 7. PER SECTION
### 7.1 Loader
- TIDAK ADA loader yang teramati/dicatat di observasi ini. Jangan membangun loader.

### 7.2 Header (satu baris, semua halaman)
- Kiri: "Dashboard", "Circuit World" (teks nav, sans-serif regular).
- Tengah: logo — kotak hitam + teks "MetricFlow Two".
- Kanan: "Store", "Pricing", ikon globe + pemilih bahasa "English".
- Pemilih bahasa — opsi persis: English, 日本語, 简体中文 · Beta, ไทย · Beta,
  Español · Beta, Русский · Beta. Homepage tetap Bahasa Inggris; JANGAN bangun
  terjemahan penuh.
- Tidak ada: tombol login/register yang teramati di header, ikon pencarian,
  keranjang, hamburger (desktop), jam live.

### 7.3 Hero
- Badge merah miring, kanan-atas area hero, dua baris: "HARDWARE CHALLENGE $2,000"
  / "CLOSES NOV 30".
- Headline (serif sangat besar, bold; "real." serif miring), verbatim:
  "Build something real."
- Subcopy (verbatim): "From idea to hardware. Schematic, board, case and firmware,
  all in one place."
- Area visual hero: area board/jet ANTARA subcopy dan caption "FIG. 01 ·
  TWIN-ENGINE JET" — KOSONG PUTIH saat capture; gambar tidak render. Bangun
  sebagai placeholder figure (lihat §12).
- Caption, terpusat, di bawah area figure (verbatim): "FIG. 01 · TWIN-ENGINE JET"
- Carousel dots: 6 dot, dot pertama terisi hitam, sisanya kosong/abu. Rotasi
  carousel TERVERIFIKASI 23 Nov 2026 (maju otomatis; interval tidak tercatat — lihat §8A).
- Tombol: TIDAK ADA tombol CTA di hero selain yang ada di prompt card (§7.4).

### 7.4 Prompt card
- Kartu putih, sudut membulat, berbayang.
- Textbox dengan placeholder (verbatim): "Describe your board"
- Kiri bawah kartu: "+ Blank board"
- Kanan bawah kartu: pill hitam (verbatim): "Start building →"
- Di bawah dalam kartu: "Import a project — BoardCAD · Layora · Hawk · QuickEDA"
  dengan tombol "Folder" dan ".zip or single file".
- Di bawah kartu, label kecil huruf kapital (verbatim): "GET STARTED FOR FREE"

### 7.5 Challenge banner (link)
- Banner berupa tautan, teks verbatim: "Join the MetricFlow Two Hardware Challenge:
  $2,000 in prizes, entries close November 30, 2026 · 11:59 PM PT."
- Tujuan tautan tidak tercatat — bangun sebagai tautan "#" (tautan mati, seperti
  pola pilot untuk tautan yang tujuannya tidak terverifikasi).

### 7.6 Pricing (di homepage; juga isi halaman Pricing)
- Heading (verbatim): "Build your hardware today."
- Subcopy (verbatim): "Pick a plan, switch anytime, cancel whenever."
- Empat kartu, berdampingan (desktop). Semua "Billed monthly". Isi verbatim:
  - Starter: "Build an MVP or a demo." — "$20 /mo" — "Billed monthly". Isi:
    "$20 of AI work a month, refilled weekly", "Unlimited projects and downloads",
    "Multiplayer: invite up to 5 people to each board", "Low and High effort",
    "Enclosures and 3D product design", "Firmware and scripts in the Code tab".
    Tombol: "Get Starter".
  - Pro — label "RECOMMENDED": "For a steady stream of boards." — "$60 /mo" —
    "Billed monthly". Isi: "Everything in Starter, plus: $60 of AI work a month,
    refilled weekly", "Multiplayer: invite up to 10 people to each board",
    "Adds Max effort", "Adds a Python sandbox: Inky runs exact calculations".
    Penawaran: "A free Ember dev board, shipped to you — Until Nov 30, 2026."
    Tombol: "Get Pro".
  - Max: "For teams shipping multiple products." — "$200 /mo" — "Billed monthly".
    Isi: "Everything in Pro, plus: $200 of AI work a month, refilled weekly",
    "Multiplayer: invite up to 20 people to each board", "Adds Ultra effort",
    "More work in one message before it pauses". Penawaran: "Choose a free Red
    Eyes, Obelisk, or Cinder dev board, shipped to you — Until Nov 30, 2026."
    Tombol: "Get Max".
  - Ultra: "For all-day building, every day." — "$500 /mo" — "Billed monthly".
    Isi: "Everything in Max, plus: $500 of AI work a month, refilled weekly",
    "More work in one message before it pauses". Tombol: "Get Ultra".
- Di bawah kartu (verbatim): "Need more for your team?" — tautan "Enterprise".

### 7.7 "Build the future."
- Heading (verbatim): "Build the future."
- Teks (verbatim): "The boards you design here leave the screen. They fly, drive,
  and launch."

### 7.8 Klaim username
- Heading (verbatim): "Your name on MetricFlow Two"
- Baris klaim: prefix "metricflowtwo.example" + textbox (placeholder/petunjuk verbatim:
  "Lowercase letters, numbers and hyphens.") + tombol "Claim".
- State teramati: tombol "Claim" DISABLED saat capture karena textbox kosong.
- Section ini adalah SATU-SATUNYA bagian fitur akun yang dibangun — halaman klaim
  username TIDAK dibangun sebagai halaman terpisah; Editor/Dashboard dan fitur akun
  lain di balik login (lihat §2 dan §12).

### 7.9 Footer
- Kolom "Site" — tautan berurutan: Editor, Circuit World, Pricing, Multiplayer,
  Comment, Blog, Contact.
- Tagline (verbatim): "Schematic to fab files, in a workspace you keep."
- Kolom "Legal" — tautan: Privacy, Terms.
- TIDAK ADA baris copyright, alamat email, nomor telepon, atau tautan sosial yang
  tercatat di footer. Jangan menambahkannya.

## 8. KOMPONEN & INTERAKSI
- Pemilih bahasa: daftar 6 opsi (lihat §7.2). Perilaku saat memilih bahasa lain
  TIDAK terverifikasi; homepage replika tetap Bahasa Inggris, pemilih hanya
  menampilkan opsi.
- Prompt card: textbox "Describe your board" (input teks bebas); "+ Blank board"
  (tombol); pill "Start building →" (tombol); tombol "Folder" dan ".zip or single
  file" (import). Alur setelah klik TIDAK terverifikasi (Editor di balik login) —
  tombol di replika tidak menavigasi ke mana pun.
- Carousel figure: 6 dots, dot pertama terisi hitam. Rotasi TIDAK terverifikasi —
  di replika dots statis (tidak ada rotasi otomatis, tidak ada handler klik yang
  diverifikasi).
- Klaim username: tombol "Claim" disabled saat textbox kosong (teramati). Di
  replika: disabled saat kosong, aktif saat ada isi — sesuai model yang teramati.
  Alur setelah klaim TIDAK terverifikasi (di balik login).
- Badge challenge: statis, miring, merah — bukan tombol (tidak tercatat sebagai
  tautan); banner challenge adalah tautan (§7.5).
- Animasi: carousel hero maju otomatis dan section pipeline ter-pinned
  (terverifikasi 23 Nov 2026, batch 17) — lihat §8A.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 7 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Headline hero melengkung/terdistorsi saat load | load | Headline "Build something real." tampak melengkung/terdistorsi di capture pertama, lalu bersih dan tajam (serif) di observasi berikutnya; durasi animasi load tidak tercatat | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 17) |
| 2 | Carousel hero contoh build maju otomatis | auto | Carousel FIG. 01 desktop arm, FIG. 02 handheld console, FIG. 03 desktop arm/motor driver, FIG. 04 wideband software radio; teks prompt di kotak berubah per slide ("An autopilot for a twin-engine jet", "A handheld console for my own games", "A motor driver for my desktop robot arm", "A wideband software radio..."); indikator titik; sampling piksel 0,21% / 3,21% / 0,24% per interval 2,5 detik; interval 3,21% berisi pergantian slide; satu kali maju terlihat dalam jendela 7,5 detik; interval maju persis tidak tercatat | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 17) |
| 3 | Section pipeline "How one sentence becomes hardware" ter-pinned saat scroll | scroll | Bar prompt menempel di atas sementara stage maju mengikuti scroll: 01 Schematic (daftar parts, tab sheet MCU / Baseband / RF, "Export Gerbers"), 02 PCB (toggle layer, "Export PCB files", "Run DRC"), 03 CAD (model board, "DRAG TO TURN"), Firmware (terminal), Result Hardware (render handheld console, slider CLOSED–APART di 100); garis bawah progres terisi di bawah stage aktif dan stage selesai mendapat ✓ | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 17) |
| 4 | Terminal Firmware mengetik perintah shell | scroll (stage Firmware) | Terminal menampilkan perintah shell yang diketik saat stage Firmware aktif | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 17) |
| 5 | Kartu Circuit World mengipas/menyebar saat scroll | scroll | Kartu tiba sebagai tumpukan tumpang-tindih yang mengipas dan menyebar saat scroll | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 17) |
| 6 | Klik stage "02 PCB" mengganti stage | klik | Stage berganti, gambar dan statistik tertukar, garis bawah progres terisi ke 02 dan 01 tercetak ✓ | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 17) |
| 7 | Tombol Claim disabled | klik | Tombol "Claim" disabled saat textbox kosong (teramati); aktif saat ada isi | tidak tercatat | Terverifikasi (sumber: riset) |
| 8 | Counter "20,700+" berdetak | auto | Counter tidak terlihat berdetak di sesi ini; tidak terlihat berdetak bukan bukti tidak ada | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati counter lebih lama, catat apakah angka berubah dan seberapa cepat |
| 9 | Hover kartu Circuit World | hover | Hover tidak bisa dites — percobaan ditolak sebagai "covered" karena kartu saling tumpang-tindih di kipas | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover kartu saat sudah menyebar/tidak tumpang-tindih, catat perubahan visual |
| 10 | Drag model board CAD ("DRAG TO TURN") | drag | Petunjuk "DRAG TO TURN" terlihat di stage 03 CAD; drag belum dites | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: drag model board, catat apakah model berputar dan bagaimana |
| 11 | Slider CLOSED–APART Result Hardware | drag | Slider terlihat di posisi 100 pada render handheld console; geser slider belum dites | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: geser slider, catat perubahan render (closed vs apart) |
| 12 | Perilaku pemilih bahasa | klik | Daftar 6 opsi bahasa ada; perilaku saat memilih bahasa lain tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: pilih bahasa lain, catat apakah konten berubah |
| 13 | Alur setelah klik "Start building" / "Build it" | klik | Kotak prompt "Build it" dan nav "Get Started" tidak di-submit di sesi ini; alur setelah klik tidak terverifikasi; Editor di balik login | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Start building", catat tujuan dan alurnya |
Catatan 23 Nov: tidak ada preloader yang teramati; tidak ada video dan tidak ada marquee yang teramati di sesi ini.
- Headline hero: tampil TERDISTORSI (glyph acak) saat capture Fase 0 — apakah itu
  animasi scramble transien atau glitch render TIDAK terverifikasi (lihat §12).
  Teks final yang dipakai adalah teks DOM dari research file: "Build something
  real." — JANGAN membekukan glyph acak sebagai teks.
- State komponen: loading state — tidak teramati; empty state — textbox klaim
  kosong → tombol Claim disabled (teramati); error state — tidak teramati; hover
  state — tidak diverifikasi sistematis; active/selected state — dot carousel
  pertama terisi hitam (teramati). Filter/sort/search: tidak ada di homepage.
  Pagination/load more/infinite scroll: tidak ada di homepage.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout yang terverifikasi di homepage.
- Alur yang tercatat hanya sebagai elemen (tanpa langkah lanjutan yang terverifikasi):
  (1) ketik deskripsi board → "Start building →" (Editor, di balik login);
  (2) import proyek — "Folder" / ".zip or single file" (BoardCAD · Layora · Hawk ·
  QuickEDA); (3) klaim username — ketik nama → "Claim" (di balik login).
- Tidak ada transaksi yang diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (viewport tidak dicatat persis di research file).
  Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile
  dari layout desktop. Replika memakai fallback responsif dasar (kartu pricing
  menumpuk di layar sempit) dan itu ASUMSI, bukan hasil observasi.

## 11. YANG TIDAK ADA
- Tidak ada loader yang teramati.
- Tidak ada form kontak, kotak pencarian, signup newsletter, atau popup di homepage.
- Tidak ada banner cookie yang teramati.
- Tidak ada tombol login/register yang teramati di header.
- Tidak ada baris copyright, alamat, telepon, atau sosial media di footer.
- Tidak ada pagination, "load more", atau infinite scroll di homepage; tidak ada
  filter/sort; tidak ada video player, audio, peta, atau embed di homepage.
- Tidak ada toggle gelap/terang; tidak ada keranjang/checkout yang teramati di
  homepage (Store adalah halaman terpisah yang isinya tidak teramati).
- Tidak ada testimoni, logo strip, atau FAQ yang tercatat di homepage.

## 12. YANG BELUM PASTI
- KONFLIK HEADLINE HERO: headline tampil TERDISTORSI (glyph acak) saat capture
  Fase 0, walau teks DOM bisa dibaca. Research file menulis teks DOM: "Build
  something real." (dengan "real." miring serif). Spesifikasi ini memakai teks
  DOM tersebut. Apakah distorsi itu animasi scramble transien (yang akhirnya
  menjadi teks normal) atau glitch render TIDAK terverifikasi — perlu dicek ulang
  di situs asli. Jangan pernah membekukan glyph acak sebagai teks final.
- AREA VISUAL HERO KOSONG: area board/jet antara subcopy dan caption "FIG. 01 ·
  TWIN-ENGINE JET" KOSONG putih saat capture — gambar tidak render. Isi gambar
  aslinya (board/jet seperti apa, framing, warna) TIDAK terverifikasi; replika
  memakai placeholder figure dan mencatatnya sebagai perbedaan.
- ROTASI CAROUSEL: 6 dots dengan dot pertama terisi hitam; tidak ada perubahan
  yang teramati antar capture. Apakah carousel berotasi otomatis, apakah dots bisa
  diklik, dan apa isi figure 02–06 TIDAK terverifikasi.
- KONFLIK CAROUSEL — DIBANTAH 23 Nov 2026 (batch 17): carousel hero TERVERIFIKASI
  maju otomatis (FIG. 01–04, teks prompt berubah per slide, indikator titik;
  interval maju persis tidak tercatat). Klaim pass 22 Nov bahwa tidak ada
  perubahan carousel antar capture dan dots statis di replika sudah tidak berlaku.
- KONFLIK HEADLINE — DIBANTAH 23 Nov 2026 (batch 17): distorsi headline
  TERVERIFIKASI sebagai animasi load transien (melengkung/terdistorsi di capture
  pertama, lalu bersih dan tajam); durasi animasi load tidak tercatat.
- SECTION BARU 23 Nov 2026 (batch 17): section "How one sentence becomes hardware"
  (pipeline ter-pinned 5 stage: Schematic, PCB, CAD, Firmware, Result Hardware),
  kartu Circuit World di homepage, serta section "Pricing that stays out of your
  way" dan "Frequently asked questions" teramati di homepage — tidak ada di urutan
  section §6 / §11 pass 22 Nov (yang menyatakan tidak ada FAQ di homepage). Isi
  detail section-section ini di luar animasi belum didokumentasi verbatim; perlu
  observasi ulang sebelum dibangun.
- KONFLIK BADGE 23 Nov 2026 (batch 17): badge merah miring berbunyi "This is a
  $2,000 value. Free." — berbeda dari badge 22 Nov "HARDWARE CHALLENGE $2,000" /
  "CLOSES NOV 30"; apakah ada dua badge atau wording berubah belum terverifikasi.
- HALAMAN PRICING: isi harga di halaman Pricing direplikasi dari section pricing
  homepage (satu-satunya sumber). Apakah halaman Pricing live identik dengan
  section homepage (heading, urutan, elemen tambahan) TIDAK terverifikasi.
- HALAMAN CIRCUIT WORLD: isi body halaman ini TIDAK teramati sama sekali (hanya
  namanya di menu/footer). Replika hanya membangun shell (header + judul halaman
  + footer). Perlu observasi ulang untuk isi aslinya.
- HALAMAN STORE dan BLOG: nama dan cara pencapaiannya terverifikasi, isinya TIDAK
  teramati; TIDAK dibangun di pass ini.
- DASHBOARD/EDITOR dan fitur akun (Login, Register, klaim username): di balik
  login — isi TIDAK bisa direplikasi; hanya tampilan luar (menu + section klaim
  di homepage) yang dibangun.
- Tujuan tautan challenge banner, "Enterprise", dan tautan footer (Editor,
  Multiplayer, Comment, Blog, Contact, Privacy, Terms): slug/URL TIDAK
  terverifikasi — di replika memakai "#".
- Slug URL halaman Pricing dan Circuit World TIDAK terverifikasi (hanya nama dan
  cara pencapaiannya); file replika memakai pricing.html dan circuit-world.html.
- Posisi persis elemen footer (tagline vs kolom Site/Legal) TIDAK dicatat;
  layout footer replika adalah pendekatan.
- Perilaku pemilih bahasa saat opsi non-Inggris dipilih TIDAK terverifikasi;
  terjemahan TIDAK dibangun.
- Alur setelah "Start building →", import ("Folder" / ".zip or single file"),
  dan "Claim" TIDAK terverifikasi (Editor/akun di balik login).
- Layout tablet/mobile BELUM TERVERIFIKASI.
- Foto/gambar berhak cipta: figure hero tidak render di capture dan tidak bisa
  disalin mentah — replika memakai placeholder dan mencatatnya sebagai perbedaan
  di laporan verifikasi.
- Hex adalah perkiraan visual; tidak ada nilai dari stylesheet.
