# SPESIFIKASI REPLIKA — OrbitDesk Studio (orbitdeskstudio.example) — layar home/create app
# URL live: https://orbitdeskstudio.example
# Mobbin: https://orbitdeskstudio.example
# JENIS SITUS: SaaS / web app — layar home/create aplikasi web OrbitDesk Studio untuk generasi video/gambar AI
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live site + laporan pihak ketiga).
# Fase 0: 22 Nov 2026, 21:20–21:23 WIB (browser, capture layar Mobbin)
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL dari capture layar,
# bukan nilai dari stylesheet OrbitDesk Studio. Tidak ada hex atau nama font yang dipublikasikan OrbitDesk Studio.
# Sumber: ~/workspace/handoff-tole-98-sites/mobbin/05-runway/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/mobbin-fase-0-batch1-2026-11-22.md (Fase 0).
# PENTING — KONFLIK SUMBER: catatan Tole mendeskripsikan HOMEPAGE MARKETING OrbitDesk Studio
# (gelap, sinematik: "Intelligent tools for scaling content and teams", tiga platform
# Creative/Dev/Robotics, berita, pricing pihak ketiga). Fase 0 meng-capture LAYAR APP
# home/create OrbitDesk Studio (UI abu terang/putih, banner promo GEN45, rel kiri, Collections,
# Models, panel Motion Sketch). Keduanya adalah halaman yang BERBEDA. Spesifikasi dan
# build ini mengikuti FASE 0 (capture visual layar yang ditugaskan), BUKAN homepage
# marketing Tole. Isi homepage Tole TIDAK dibangun di sini. Lihat section 12.

---

## 1. IDENTITAS
- Nama situs: OrbitDesk Studio
- URL live: https://orbitdeskstudio.example (catatan Tole: fetch 22 Nov 2026 mengembalikan homepage
  OrbitDesk Studio; review pihak ketiga menyebut orbitdeskstudio.example kini redirect ke OrbitDesk Studio.com — domain
  kanonis belum terverifikasi di browser; lihat section 12)
- Mobbin: https://orbitdeskstudio.example
- JENIS SITUS: SaaS / web app — layar home/create aplikasi web OrbitDesk Studio (bukan landing page
  marketing). Layar ini adalah halaman utama aplikasi setelah masuk: prompt kreasi,
  koleksi Apps, daftar model, dan panel featured (Motion Sketch).
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:23 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text fetch homepage orbitdeskstudio.example
  (bukan screenshot visual) ditambah laporan pihak ketiga; Fase 0 dari pembukaan layar
  Mobbin di browser (capture desktop landscape).

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (aplikasi web multi-halaman di balik login). Layar yang
  ditiru di pass ini HANYA SATU LAYAR: home/create app (seperti tercapture di Mobbin).
- Halaman lain yang terindikasi dari rel kiri layar ini (label saja — URL dan isi tidak
  tercatat): Tool, App, Chat, Workflow, Live, Assets. Tidak dibangun pada pass ini.
- Halaman di balik login/paywall: seluruh aplikasi OrbitDesk Studio (termasuk layar ini) ada di
  balik akun — isi di balik login tidak teramati selain capture ini; tidak dibangun
  selain layar ini.
- Sifat konten: konten sebagian DINAMIS — jumlah kredit ("246 credits"), daftar model,
  dan koleksi Apps dapat berubah; nilai yang ditampilkan adalah snapshot observasi
  22 Nov 2026. Tidak ada video/audio yang teramati diputar di layar ini (gambar
  featured adalah gambar diam beranotasi, bukan pemutar video). Bahasa: Inggris saja
  seperti yang teramati — tidak ditemukan pemilih bahasa. Tema: terang (abu terang/putih)
  seperti yang teramati di capture; tidak ditemukan toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
- Latar utama: abu sangat terang / putih — perkiraan visual #f5f5f4–#ffffff.
- Panel/kartu: putih — perkiraan visual #ffffff, dengan garis pemisah abu tipis —
  perkiraan visual #e5e5e5.
- Teks utama: hitam/abu sangat gelap — perkiraan visual #111111–#1a1a1a.
- Teks sekunder: abu — perkiraan visual #6b7280.
- Aksen/CTA: biru — perkiraan visual #2563eb (tombol "Get credits", tombol "Try it now",
  dan pil terpilih); dipakai hemat hanya pada CTA dan elemen terpilih.
- Anotasi pada gambar featured: kotak merah — perkiraan visual #ef4444 ("1. crash zoom");
  kotak hijau — perkiraan visual #22c55e ("2. whip pan").
- Gambar featured: langit biru — perkiraan visual #60a5fa–#3b82f6; robot pink besar —
  perkiraan visual #f472b6–#ec4899.
- TIDAK ADA warna lain yang tercatat. Tidak ada hex yang dipublikasikan OrbitDesk Studio — semua
  hex di atas adalah perkiraan visual dan harus diperlakukan begitu.

## 4. TIPOGRAFI
- Satu keluarga sans-serif netral di seluruh layar (grotesque bersih). Nama font TIDAK
  dipublikasikan OrbitDesk Studio dan TIDAK tercatat di kedua sumber — jangan karang nama font;
  replika memakai sistem sans-serif (Inter / system-ui) sebagai pengganti netral.
- Berat font seperti teramati: judul/prompt "What do you want to create?" dan judul
  panel "Introducing Gen-4.5 Image to Video" tampil medium–semibold (teramati); teks
  isi dan label rel tampil regular; "Untitled session" tampil regular–medium. Berat
  persis tidak terukur — jangan dibuat extra-bold.
- Ukuran relatif: judul panel featured paling besar di area tengah; label section
  ("Collections", "Models", "Recently used") kecil, huruf kapital di awal kata
  (sentence case seperti tercatat); teks kartu dan daftar model kecil.
- Alignment: rata kiri di seluruh layar (rel, kolom kiri, panel tengah).
- Radius sudut: kartu dan tombol membulat kecil–sedang (perkiraan visual 8–12 px);
  pil filter membulat penuh. Bayangan: hampir tidak ada — kartu memakai garis tipis,
  bukan bayangan berat.

## 5. LAYOUT UMUM
- Layout aplikasi tiga kolom di dalam viewport desktop landscape 1440×900:
  1. Banner promo di paling atas, selebar viewport.
  2. Rel navigasi kiri yang sempit (ikon + label: Tool, App, Chat, Workflow, Live, Assets).
  3. Kolom kiri (lebar sedang): prompt kreasi, tab Video/Image/Audio, Collections,
     Models, Recently used.
  4. Panel tengah (lebar, mengisi sisa): header sesi ("Untitled session", kredit,
     "Get credits"), panel featured "Introducing Gen-4.5 Image to Video" dengan pil
     filter, dan gambar besar beranotasi "Motion Sketch" + tombol "Try it now".
- Latar abu terang; panel/kartu putih dengan garis pemisah tipis; tidak ada footer
  yang terlihat di layar ini.

## 6. URUTAN SECTION PER HALAMAN
Layar home/create (atas ke bawah, kiri ke kanan):
1. Banner promo atas ("For a limited time, get 15% off…", "Upgrade")
2. Rel kiri (Tool, App, Chat, Workflow, Live, Assets)
3. Kolom kiri:
   a. "What do you want to create?" + kolom input "Describe your creation or search apps"
   b. Tab "Video" / "Image" / "Audio"
   c. "Collections" — "Explore Gen-4.5" + kartu Apps
   d. "Models" — daftar 4 model
   e. "Recently used" (hanya heading yang terlihat)
4. Panel tengah:
   a. Bar sesi: "Untitled session" — "246 credits" — "Get credits"
   b. "Introducing Gen-4.5 Image to Video" + "Explore with new Apps and Presets below."
   c. Pil: "Motion Sketch", "Character Swap", "Camera", "Movement", "Action"
   d. Gambar besar beranotasi ("1. crash zoom", "2. whip pan"), judul "Motion Sketch",
      tombol biru "Try it now"

## 7. PER SECTION
### 7.1 Banner promo atas
- Teks (verbatim): "For a limited time, get 15% off when you upgrade to any paid plan with code GEN45. See terms"
- Tombol/CTA: "Upgrade"
- Catatan: "15% off" dan kode "GEN45" adalah SNAPSHOT promo saat observasi (22 Nov 2026),
  bukan nilai live. Warna latar banner TIDAK tercatat — lihat section 12.

### 7.2 Rel kiri
- Item (urutan verbatim): "Tool", "App", "Chat", "Workflow", "Live", "Assets"
- Item mana yang aktif/terpilih TIDAK tercatat — lihat section 12.
- Tidak ada: logo/wordmark OrbitDesk Studio yang tercatat di rel ini; ikon tiap item tidak
  dideskripsikan di sumber — replika memakai label teks saja (lihat section 12).

### 7.3 Prompt kreasi (kolom kiri)
- Judul (verbatim): "What do you want to create?"
- Kolom input, placeholder (verbatim): "Describe your creation or search apps"
- Tab di bawah input (verbatim, urutan): "Video", "Image", "Audio"
- Tab mana yang terpilih TIDAK tercatat — lihat section 12.

### 7.4 Collections (kolom kiri)
- Heading (verbatim): "Collections"
- Kartu pengantar (verbatim): "Explore Gen-4.5" — "Try our new collection of Gen-4.5 Image to Video Apps."
- Kartu Apps (verbatim, urutan tercantum):
  - "Create Video" / "Image to Video"
  - "Character Swap" / "Replace character"
  - "Motion Sketch" / "Draw motion path"
- Kartu kedua di tepi kanan SEBAGIAN TERPOTONG di capture — lihat section 12.

### 7.5 Models (kolom kiri)
- Heading (verbatim): "Models"
- Daftar (verbatim, urutan):
  - "Gen-4.5" — badge "New" — "Video"
  - "Nano Banana Pro" — "Image"
  - "Veo 3.1" — "Video + Audio"
  - "Nano Banana" — "Image"
- Tidak ada model lain yang tercatat di layar ini.

### 7.6 Recently used (kolom kiri)
- Heading (verbatim): "Recently used"
- Isi/item TIDAK TERLIHAT — terpotong di bawah capture. Tidak dibangun isinya; hanya
  heading yang ditampilkan. Lihat section 12.

### 7.7 Bar sesi (panel tengah, atas)
- Judul sesi (verbatim): "Untitled session"
- Kredit (verbatim): "246 credits" — SNAPSHOT saat observasi (22 Nov 2026), bukan nilai live.
- Tombol biru (verbatim): "Get credits"

### 7.8 Panel featured — Introducing Gen-4.5 Image to Video (panel tengah)
- Judul (verbatim): "Introducing Gen-4.5 Image to Video"
- Sub-teks (verbatim): "Explore with new Apps and Presets below."
- Pil filter (verbatim, urutan): "Motion Sketch", "Character Swap", "Camera", "Movement", "Action"
- Pil mana yang terpilih TIDAK tercatat — lihat section 12.

### 7.9 Gambar besar beranotasi — Motion Sketch (panel tengah)
- Gambar: foto/gambar AI yang menunjukkan dua orang di samping robot pink besar di
  bawah langit biru. Gambar berhak cipta — TIDAK disalin mentah; replika memakai
  stand-in SVG/gradien (langit biru, robot pink, dua figur) dan mencatatnya sebagai
  perbedaan di laporan verifikasi.
- Anotasi pada gambar (verbatim): "1. crash zoom" di dalam/di samping kotak MERAH;
  "2. whip pan" di dalam/di samping kotak HIJAU.
- Judul di bawah/di atas gambar (verbatim): "Motion Sketch"
- Tombol biru (verbatim): "Try it now"

## 8. KOMPONEN & INTERAKSI
- Banner promo: teks + tombol "Upgrade" (perilaku klik tidak teramati).
- Rel kiri: navigasi antar-bagian aplikasi (Tool/App/Chat/Workflow/Live/Assets) — tujuan
  tiap item tidak tercatat; di replika item rel adalah label statis (tidak mengarah ke
  halaman lain yang dibangun).
- Kolom input kreasi: placeholder "Describe your creation or search apps"; perilaku
  submit/pencarian TIDAK teramati — di replika input tampil statis (tidak mengirim).
- Tab Video/Image/Audio: tab filter tipe kreasi; tab terpilih dan perilaku ganti tab
  TIDAK tercatat — di replika tampil statis.
- Kartu Collections/Apps: kartu dengan judul + sub-teks; perilaku klik TIDAK teramati.
- Daftar Models: baris nama model + badge "New" (hanya Gen-4.5) + tipe media
  ("Video", "Image", "Video + Audio"); perilaku klik TIDAK teramati.
- Pil filter (Motion Sketch, Character Swap, Camera, Movement, Action): chip/pil;
  pil terpilih dan perilaku filter TIDAK tercatat — di replika tampil statis.
- Tombol biru "Get credits" dan "Try it now": CTA; tujuan klik tidak teramati.
- Anotasi gambar ("1. crash zoom" kotak merah, "2. whip pan" kotak hijau): label
  statis di atas gambar, bukan elemen interaktif yang teramati.
- Animasi: TIDAK ADA animasi yang tercatat/teramati di layar ini (tidak ada loader,
  scramble, odometer, atau carousel yang tercatat). Jangan tambah animasi.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 9 gerakan/elemen.
Klaim Tole yang tidak terverifikasi: 6 gerakan.

Catatan batas: layar ini adalah SATU capture statis Mobbin (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Autoplay showreel di bawah hero | auto | Showreel bisu autoplay dengan kontrol pause/play dan caption | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Platform cards lift + crossfade preview | hover | Kartu platform terangkat dan gambar preview crossfade saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | News cards reveal saat scroll | scroll | Kartu berita muncul saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Credit calculator update live | klik | Kalkulator kredit mengubah angka saat detik video diubah | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Scroll-triggered section reveals | scroll | Section muncul saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Sticky dark navigation | scroll | Navigasi gelap menempel saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Teks scramble/glitch saat load | load | Tidak ada teks scramble/glitch yang teramati di layar ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 8 | Loader/preloader saat layar dimuat | load | Tidak ada loader yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati layar saat pertama dimuat di browser |
| 9 | Count-up angka kredit ("246 credits") | scroll | Angka "246 credits" tampil statis; tidak ada angka yang teramati menghitung naik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati angka kredit di live site saat halaman dimuat |
- State: empty/loading/error/hover TIDAK tercatat. "Recently used" hanya heading
  (isi terpotong) — state kosong TIDAK terverifikasi, jangan diasumsikan.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang teramati di layar ini.
- Satu-satunya alur yang terindikasi: ketik deskripsi di kolom input → pilih tipe
  (Video/Image/Audio) → pilih App/Model → "Try it now". Langkah-langkah dan hasil
  tiap langkah TIDAK teramati — jangan dibangun sebagai alur yang berfungsi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP LANDSCAPE (capture Mobbin, viewport replika 1440×900).
  Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop.
- Replika dibangun untuk 1440×900; tidak ada layout tablet/mobile yang diobservasi.

## 11. YANG TIDAK ADA
- TIDAK ADA hero marketing, tiga platform (Creative/Dev/Robotics), partner line,
  research band, kartu berita, atau pricing strip di layar ini — semua itu berasal
  dari HOMEPAGE MARKETING di catatan Tole, bukan dari layar yang di-capture Fase 0.
  Replika TIDAK membangunnya. (Generation prompt lama Tole menyuruh membangun homepage
  itu plus MENAMBAH showreel autoplay, pricing strip, kalkulator kredit, dan CTA
  per-kartu — itu instruksi format audit lama, BUKAN layar asli. Aturan Moy melarang
  menambah: replika TIDAK menambahkan satu pun dari itu.)
- Tidak ada footer yang terlihat di layar ini.
- Tidak ada kolom pencarian global, ikon keranjang/akun, pengalih bahasa, atau toggle
  gelap/terang yang tercatat di layar ini.
- Tidak ada form, keranjang, checkout, popup, modal, atau banner cookie yang teramati
  di layar ini.
- Tidak ada pemutar video/audio di layar ini — gambar featured adalah gambar diam
  beranotasi.
- Tidak ada logo/wordmark OrbitDesk Studio yang tercatat di area yang ter-capture.
- Chrome Mobbin (tombol Save/Copy, "See similar", rail layar serupa) BUKAN bagian
  dari layar yang di-capture — JANGAN dibangun.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER (paling penting): catatan Tole = homepage marketing OrbitDesk Studio (gelap,
  "Intelligent tools for scaling content and teams", tiga platform, empat kartu berita,
  pricing pihak ketiga Free $0 / Standard $12 / Pro $28 / Unlimited $76 per user/bulan).
  Fase 0 = layar app home/create (terang, banner GEN45, rel kiri, Collections, Models,
  Motion Sketch). Build mengikuti FASE 0. Isi homepage Tole (termasuk pricing pihak
  ketiga dan klaim "Used by 60m+ creatives around the world", "Try free, cancel anytime")
  TIDAK dibangun di sini dan TIDAK boleh dianggap bagian dari layar ini. Perlu
  diputuskan di level proyek apakah homepage marketing itu layar terpisah yang juga
  harus direplika — di luar tugas layar ini.
- Domain kanonis: orbitdeskstudio.example vs OrbitDesk Studio.com — catatan Tole menyebut review pihak
  ketiga menyatakan orbitdeskstudio.example kini redirect ke OrbitDesk Studio.com; belum terverifikasi di
  browser. URL tercatat tetap orbitdeskstudio.example seperti di sumber.
- Warna latar banner promo: TIDAK tercatat di Fase 0 — replika memakai bar netral
  terang sebagai pendekatan; perlu cek ulang visual.
- Item rel kiri yang aktif/terpilih: TIDAK tercatat. Ikon tiap item rel: tidak
  dideskripsikan — replika memakai label teks saja.
- Tab terpilih di antara Video/Image/Audio: TIDAK tercatat.
- Pil filter terpilih di antara Motion Sketch/Character Swap/Camera/Movement/Action:
  TIDAK tercatat.
- "Recently used": hanya heading yang terlihat; isi/item terpotong di bawah capture —
  jumlah dan isi item TIDAK terverifikasi.
- Kartu Collections kedua di tepi kanan SEBAGIAN TERPOTONG di capture — apakah ada
  kartu keempat atau area scroll horizontal TIDAK terverifikasi.
- Judul halaman (title tag), perilaku header/banner saat scroll: TIDAK tercatat.
- Perilaku klik semua tombol/tautan/tab/pil/kartu di layar ini: TIDAK teramati —
  replika menampilkannya statis.
- Semua nilai hex: perkiraan visual dari capture, bukan nilai stylesheet; nama font
  tidak dipublikasikan OrbitDesk Studio.
- Harga/angka adalah SNAPSHOT observasi 22 Nov 2026: "15% off" + kode "GEN45"
  (promo), "246 credits". Bukan nilai live.
- Gambar featured (dua orang + robot pink besar di bawah langit biru): berhak cipta,
  tidak disalin mentah — replika memakai stand-in SVG/gradien.
- Layout tablet/mobile: belum terverifikasi. Loader/preloader: tidak disebutkan di
  kedua sumber — tidak terverifikasi apakah ada.
- Isi di balik login/paywall: seluruh app OrbitDesk Studio di balik akun — selain capture ini,
  isi tidak teramati dan tidak dibangun.
