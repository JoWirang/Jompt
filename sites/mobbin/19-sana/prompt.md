# MetricFlow West

- **URL:** https://metricflowwest.example
- **Gallery:** Mobbin
- **Type:** SaaS / web app — halaman "MetricFlow West" di dalam aplikasi web MetricFlow West
- **Author:** tole
- **Source:** DPS/prompt-library (19-sana)

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang layar
"MetricFlow West" aplikasi MetricFlow West (https://metricflowwest.example)
agar SAMA PERSIS 1:1 dengan layar aslinya — tampilan, teks, angka, warna, layout,
komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Start from a template to create learning experiences in minutes."
  tetap begitu. "Generate a course from a document" dan "Generate a course from a prompt"
  tetap begitu. Label filter yang terpotong tetap terpotong dengan elipsis:
  "Sales & Business devel…" dan "Technology & Engineer…" — jangan dilengkapi.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Nama workspace "Jane's" tetap "Jane's" apa adanya.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. Tidak ada angka/harga/tanggal yang terverifikasi di
  layar ini — jangan tambah.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah konten homepage
  marketing MetricFlow West (hero "The first *truly* AI-native learning platform", "AI at the core",
  pricing Core $13 / Enterprise, FAQ, trust line Workday) — itu BUKAN bagian layar ini,
  meskipun catatan format lama Tole memuatnya. JANGAN tambah dialog konfirmasi
  delete/remove — layar ini BUKAN layar delete, meskipun Mobbin memberi tag
  "Deleting & Removing" dan generation prompt Tole merekomendasikannya. JANGAN tambah
  tombol/CTA/deskripsi di dalam kedua kartu template — isinya tidak terlihat dan tidak
  boleh dikarang. JANGAN tambah chrome Mobbin (nav Mobbin, breadcrumb, "Save"/"Copy",
  pil "See similar").
- JANGAN UBAH MODEL INTERAKSI. Tab filter, kedua field pencarian, dan tombol "+ Create"
  perilakunya TIDAK terverifikasi dari capture statis — tampilkan sebagai tampilan
  statis; jangan dibuat filter/pencarian/modal yang berfungsi bila perilakunya tidak
  teramati. Kartu template tampil statis; jangan dibuat bisa diklik dengan alur yang
  tidak teramati.
- JANGAN UBAH ARSITEKTUR HALAMAN. Satu layar aplikasi tetap satu layar; jangan jadikan
  satu halaman marketing panjang, jangan tambah halaman aplikasi lain (Home, My learning,
  Library, People, Settings) yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Nama workspace "Jane's" tetap di sidebar; field "Search" tetap
  di top bar dan "Search MetricFlow West" tetap di konten utama.
- JANGAN UBAH BERAT FONT. Heading "MetricFlow West" dan wordmark "MetricFlow West AI" tebal sedang/tebal
  seperti teramati — jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi yang teramati dari capture statis —
  jangan tambah animasi.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Layar ini tidak memakai foto — hanya wordmark
  teks dan kartu berwarna; bangun kartu sebagai blok warna (perkiraan visual) dan catat
  sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
  Kedua kartu template memang sebagian besar KOSONG seperti aslinya — jangan diisi.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
MetricFlow West — layar "MetricFlow West" di dalam aplikasi web MetricFlow West (platform pembelajaran / knowledge AI).
URL layar: https://metricflowwest.example
Live site brand https://metricflowwest.example BUKAN target. Observasi: Fase 1 (Tole) 22 Nov 2026 +
Fase 0 22 Nov 2026, 21:20–21:24 WIB (browser, capture Mobbin).

## 2. PETA SITUS
Satu layar di dalam aplikasi web MetricFlow West yang ada di balik login. Yang dibangun: SATU layar
"MetricFlow West" saja. Navigasi yang terlihat (label saja, URL tidak tercatat): top bar (logo
"MetricFlow West", Home, My learning, Library, MetricFlow West (aktif), People; kanan: "Search", "+ Create",
avatar "Jane") dan sidebar kiri ("Jane's", Home, My learning, Library, MetricFlow West, People,
Settings). Halaman aplikasi lain tidak dibangun (isi tidak tercatat); tautan ke halaman
tersebut memakai href "#". Konten STATIS seperti teramati. Bahasa Inggris saja. Tema terang;
tanpa toggle gelap/terang. Tidak ada video/audio/peta/3D di layar ini.

## 3. PALET WARNA (SEMUA hex di bawah ini PERKIRAAN VISUAL dari capture Fase 0 — bukan nilai stylesheet)
Latar putih #FFFFFF; teks utama near-black #111111; teks sekunder abu #6B7280; garis/border
abu sangat terang #E5E7EB; tombol "+ Create" hitam #111111 dengan teks putih; kartu 1 biru
pucat #DCE8F7; kartu 2 lilac pucat #E9E2F7; badge "AI" latar putih transparan (perkiraan
visual). Tidak ada warna aksen saturasi lain. Tidak ada hex dari analisis pihak ketiga.

## 4. TIPOGRAFI
Satu keluarga sans-serif geometris yang bersih (nama font TIDAK dipublikasikan MetricFlow West — jangan
karang nama font; pakai system sans-serif). Heading "MetricFlow West" besar, tebal sedang.
Subheading ukuran body, abu. Wordmark "MetricFlow West AI" di kartu sangat besar, tebal. Label tab dan
sidebar ukuran body kecil–sedang, regular; item aktif ditandai. Badge "AI" kecil.
Radius: kartu membulat sedang; field dan tombol membulat kecil–sedang. Kartu tampak datar
tanpa bayangan kuat. Divider garis abu tipis.

## 5. LAYOUT UMUM
Shell aplikasi web desktop, landscape: top bar di atas, sidebar kiri (~240 px) di bawah
top bar, konten utama di kanan sidebar dengan padding lega. Konten: heading + subheading,
baris tab filter, baris pencarian "Search MetricFlow West", lalu dua kartu template besar
berdampingan (dua kolom sama lebar). Kartu sebagian besar KOSONG — hanya wordmark
"MetricFlow West AI" besar, badge "AI", dan satu baris tagline. Latar putih, teks hitam, whitespace lega.

## 6. URUTAN SECTION (layar MetricFlow West, atas ke bawah)
Top bar aplikasi → Sidebar kiri → Heading "MetricFlow West" + subheading → Baris tab filter →
Baris pencarian "Search MetricFlow West" → Dua kartu template besar berdampingan → (apa pun di
bawah kartu: tidak ditampilkan di capture — tidak dibangun).

## 7. PER SECTION (teks verbatim)
### Top bar
Kiri: logo "MetricFlow West". Tengah: "Home", "My learning", "Library", "MetricFlow West" (aktif), "People".
Kanan: field pencarian placeholder "Search", tombol hitam "+ Create", avatar "Jane"
(lingkaran kecil; foto vs inisial tidak terverifikasi — pendekatan: inisial "J").

### Sidebar kiri
Atas: nama workspace "Jane's" (hanya itu yang tampil; sisanya tidak ditampilkan).
Menu: "Home", "My learning", "Library", "MetricFlow West" (aktif), "People", "Settings".

### Heading utama
"MetricFlow West" — "Start from a template to create learning experiences in minutes."

### Baris tab filter
"All" (aktif), "Onboarding", "Compliance", "Sales & Business devel…",
"Technology & Engineer…", "Leadership", "Product".
(Dua label terpotong dengan elipsis — tulis apa adanya dengan elipsis, jangan dilengkapi.)

### Baris pencarian
Field placeholder: "Search MetricFlow West".

### Kartu template 1 (biru pucat)
Latar biru pucat (perkiraan visual #DCE8F7). Wordmark besar: "MetricFlow West AI". Badge kecil: "AI".
Tagline (sebagian terbaca): "Generate a course from a document". Kartu sebagian besar
KOSONG — deskripsi/tombol lengkapnya (bila ada) tidak terlihat atau terpotong di tepi
bawah; beri penanda, JANGAN dikarang. Tanpa imagery lain.

### Kartu template 2 (lilac pucat)
Latar lilac pucat (perkiraan visual #E9E2F7). Wordmark besar: "MetricFlow West AI". Badge kecil: "AI".
Tagline (sebagian terbaca): "Generate a course from a prompt". Kartu sebagian besar
KOSONG — deskripsi/tombol lengkapnya (bila ada) tidak terlihat atau terpotong di tepi
bawah; beri penanda, JANGAN dikarang. Tanpa imagery lain.

### Area di bawah kedua kartu
TIDAK DITAMPILKAN di capture — jangan dibangun, jangan dikarang.

## 8. KOMPONEN & INTERAKSI
- Top bar nav: tautan teks; "MetricFlow West" aktif di top bar dan sidebar.
- Tombol "+ Create": tombol hitam; aksi saat diklik TIDAK terverifikasi — jangan dibangun
  sebagai alur (tidak ada modal/form).
- Field "Search" (top bar) dan "Search MetricFlow West": input teks; perilaku pencarian TIDAK
  terverifikasi.
- Tab filter: "All" aktif; perilaku klik (filter kartu?) TIDAK terverifikasi — tampilkan
  statis, jangan bangun interaksi filter yang berfungsi.
- Kartu template: statis seperti teramati; apakah bisa diklik TIDAK terverifikasi (bawah
  kartu terpotong) — jangan tambah tombol/CTA di dalam kartu.
- Badge "AI": penanda kecil di dalam kartu. Avatar "Jane": lingkaran kecil di kanan atas.
### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 9 gerakan/elemen.
Klaim Tole yang tidak terverifikasi: 7 gerakan.

Catatan batas: layar ini adalah SATU capture statis Mobbin (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Scroll-triggered section reveals | scroll | Section muncul saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Italic "truly" menganimasi masuk | load | Kata miring "truly" di headline menganimasi masuk dengan penekanan | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Capability blocks fade-in | scroll | Blok kapabilitas muncul dengan fade saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Pricing cards lift | hover | Kartu pricing terangkat saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | FAQ accordion expand/collapse + aria-expanded | klik | Accordion FAQ mengembang/mengempis dengan animasi tinggi | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Video facade swap ke player | klik | Fasad video bertukar ke player saat diklik | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Delete-confirmation dialog scale/fade + focus trap | klik | Dialog konfirmasi hapus membuka dengan scale/fade dan menjebak fokus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 8 | Teks scramble/glitch saat load | load | Tidak ada teks scramble/glitch yang teramati di layar ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 9 | Loader/preloader saat layar dimuat | load | Tidak ada loader yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati layar saat pertama dimuat di browser |
- Pil "See similar" Mobbin menutupi tengah-bawah capture — itu CHROME MOBBIN, bukan bagian
  layar MetricFlow West; teks yang tertutup pil itu tidak terlihat dan TIDAK dibangun.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi: nav/sidebar →
halaman aplikasi terkait (isi tidak tercatat, tidak dibangun); "+ Create" → tujuan tidak
terverifikasi.

## 10. RESPONSIF
Diamati hanya di DESKTOP landscape. Layout tablet/mobile BELUM TERVERIFIKASI — jangan
ditebak dari desktop. Fallback responsif dasar saja (kartu menumpuk di viewport sempit)
dan tandai sebagai asumsi, bukan hasil observasi.

## 11. YANG TIDAK ADA
Tidak ada konten homepage marketing MetricFlow West di layar ini (hero "The first *truly* AI-native
learning platform", "AI at the core. Not just an assistant.", kapabilitas, pricing
"Core — $13 per license, minimum 300 licenses" / "Enterprise — Custom pricing", FAQ,
trust line Workday). Tidak ada dialog delete/remove (meskipun tag Mobbin
"Deleting & Removing" dan generation prompt Tole merekomendasikannya). Tidak ada tombol
CTA/deskripsi lengkap di dalam kedua kartu. Tidak ada chrome Mobbin (nav atas Mobbin,
breadcrumb "Explore › Sites › Screens", tombol "Save"/"Copy", pil "See similar").
Tidak ada video, audio, peta, penampil 3D, embed, pengalih bahasa, toggle gelap/terang,
form, keranjang, checkout, popup, modal, banner cookie, atau newsletter di layar ini.
Tidak ada footer aplikasi yang teramati. Halaman aplikasi lain tidak dibangun.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER: Tole menggambarkan homepage marketing + layar "Deleting & Removing";
  Fase 0 (capture visual) menunjukkan MetricFlow West "MetricFlow West". Build mengikuti Fase 0.
  Kemungkinan penyebab: Tole tidak pernah melihat isi visual layar Mobbin (halaman detail
  Mobbin "carries no screen copy beyond its tags") sehingga auditnya dibangun dari search
  snippets homepage. Perlu cek ulang live bila layar ini dibuka lagi.
- Isi kedua kartu di bawah tagline (deskripsi/tombol bila ada) — tidak terlihat / terpotong;
  jangan dikarang; penanda di replika.
- Apa pun di bawah kedua kartu — tidak ditampilkan di capture.
- Label filter "Sales & Business development" dan "Technology & Engineering" — terpotong
  dengan elipsis; teks lengkap diasumsikan dari konteks tetapi TIDAK terverifikasi terbaca
  penuh; elipsis dipertahankan.
- Nama workspace sidebar — hanya "Jane's" yang tampil.
- Avatar "Jane" — foto vs inisial tidak terverifikasi; replika memakai inisial "J" sebagai
  pendekatan.
- Bentuk penanda aktif tab "All" dan item sidebar "MetricFlow West" — tidak terverifikasi rinci;
  replika memakai teks tebal + garis bawah (tab) dan latar sorot (sidebar) sebagai pendekatan.
- Warna latar badge "AI" — tidak terverifikasi rinci.
- Perilaku tab filter, kedua field pencarian, aksi "+ Create", apakah kartu bisa diklik —
  tidak terverifikasi dari capture statis.
- Teks yang tertutup pil "See similar" Mobbin — tidak terlihat, jangan dikarang.
- Semua hex: PERKIRAAN VISUAL dari capture Fase 0, bukan nilai stylesheet. Tidak ada hex
  atau nama font yang dipublikasikan MetricFlow West.
- Judul halaman (title tag), perilaku header/sidebar saat scroll — tidak tercatat.
- Layout tablet/mobile — belum terverifikasi. Aplikasi di balik login — halaman lain tidak
  teramati, tidak dibangun.
- Foto/gambar berhak cipta: layar ini tidak memakai foto — kartu dibangun sebagai blok
  warna (perkiraan visual), catat sebagai perbedaan.
- Perbandingan berdampingan LIVE belum dilakukan pada pass ini.

---

# INSTRUKSI BUILD
Bangun layar HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk
"menambah-nambah" di luar spesifikasi.
- Satu layar aplikasi: MetricFlow West/index.html (self-contained, inline CSS; JS tidak diperlukan
  karena tidak ada interaksi terverifikasi yang dibangun).
- Halaman aplikasi lain (Home, My learning, Library, People, Settings): TIDAK dibangun
  pada pass ini (isi tidak tercatat); tautan nav ke halaman tersebut memakai href "#"
  dengan komentar penjelas.
- Halaman login: TIDAK dibangun (aplikasi di-gate).
- Teknologi: HTML + CSS (framework bebas). Satu file, self-contained.
- Foto berhak cipta: tidak ada foto di layar ini — kartu dibangun sebagai blok warna
  (perkiraan visual), catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-sana-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-sana-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-sana-final.md` — file ini.
4. Replika hasil build: `MetricFlow West/index.html`.
