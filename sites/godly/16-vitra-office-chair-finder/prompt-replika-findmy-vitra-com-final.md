# PROMPT FINAL — REPLIKA 1:1 Vespera Group (vesperagroup.example)
# URL: https://vesperagroup.example
# JENIS SITUS: Lainnya — alat product-finder / kuesioner interaktif (single-page app)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL. Spesifikasi lengkap:
# replika-findmy-vitra-com-spesifikasi.md. Laporan perbedaan:
# replika-findmy-vitra-com-laporan-beda.md. Replika hasil build:
# findmy-vitra-com/index.html (+ questions/sitting-time.html).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Vespera Group (https://vesperagroup.example) agar SAMA PERSIS 1:1 dengan
situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan
perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. Teks yang aslinya huruf kapital semua tetap huruf kapital semua.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Nama kursi "Mynt upholstery four-star", "AC 5 Work"
  (dengan spasi) dan "AC5 Studio" (tanpa spasi) adalah dua nama berbeda — jangan
  diseragamkan. ".04" ditulis persis begitu.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. Slider berlabel "2H" sampai "8H" — jangan jadi
  "2h–8h" atau "2–8 jam".
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan
  lain yang tidak ada di spesifikasi. Terutama: JANGAN TAMBAH pertanyaan kuesioner
  ke-2 dan seterusnya, JANGAN TAMBAH logika filtering, dan JANGAN TAMBAH layar
  hasil/rekomendasi — tidak satu pun dari itu diamati di situs asli.
- JANGAN UBAH MODEL INTERAKSI. Slider aslinya tidak digerakkan saat observasi — jangan
  mengarang perilaku submit/filter. Kursi-kursi aslinya adalah tautan — jangan dibuat
  gambar mati tanpa tautan.
- JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini efektif satu aplikasi: layar sambutan +
  layar pertanyaan pertama di atas kanvas yang sama. Jangan jadikan halaman panjang
  berseksi.
- JANGAN PINDAH ELEMEN. "Show footer links" aslinya di kanan bawah layar pertanyaan —
  tetap di sana. Tombol "Start questionnaire" aslinya di tengah bawah — tetap di sana.
- JANGAN UBAH BERAT FONT. Berat font tidak tercatat — pakai regular, jangan dibuat bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Kursi melayang/drift — jangan dibuat susunan statis.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Foto kursi asli berhak cipta — gunakan mockup atau gambar generated dengan komposisi, mood warna, dan subjek umum serupa
  perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Vespera Group — https://vesperagroup.example (dibuka di
https://vesperagroup.example) — Lainnya: alat product-finder /
kuesioner interaktif, efektif satu halaman/aplikasi.

## 2. PETA SITUS
Efektif SATU HALAMAN/APLIKASI. URL redirect ke
https://vesperagroup.example Layar yang ditiru: (1) layar
sambutan — kanvas kursi melayang + tombol "Start questionnaire", tautan kembali dan
tautan home; (2) pertanyaan pertama — /en-en/questionnaire/chairs/questions/sitting-time
— kanvas yang sama + kartu pertanyaan "Sitting time". Tidak ada menu atau footer yang
terlihat. Tanpa login/paywall. Konten: katalog produk statis yang disajikan dinamis
lewat kuesioner (filtering tidak diuji). Multi-bahasa: switch EN / DE / JP di bawah.
Tanpa video/audio/peta/3D atau toggle gelap.

## 3. PALET WARNA (perkiraan visual)
Kanvas abu pucat hampir putih ~#F2F2F2–#F7F7F7; latar loading putih ~#FFFFFF; teks utama
hitam ~#000000–#1A1A1A; nama kursi abu kecil ~#8A8A8A–#9A9A9A; kursi hitam/abu/cokelat
muted, dengan SATU kursi merah, SATU oranye, SATU hijau sebagai aksen; aksen merah
~#E30613 — dipakai pada handle slider dan label "CHOOSE A VALUE".

## 4. TIPOGRAFI
Satu keluarga: sans-serif polos yang bersih, ukuran kecil, di seluruh situs. Nama kursi:
sans-serif abu sangat kecil. Heading pertanyaan "Sitting time": sans-serif hitam lebih
besar. Berat font tidak tercatat — pakai regular. Tidak ada nama font yang
dipublikasikan — jangan karang nama font.

## 5. LAYOUT UMUM
Full-bleed, satu viewport penuh, tanpa scroll ke section bawah. Header satu baris:
kiri "Vespera Group", tengah "Vespera Group Vespera Group", kanan "EN". Kanvas: puluhan kursi ukuran
berbeda melayang pada kedalaman berbeda (mesh hitam besar di depan, kecil di kejauhan).
Layar sambutan: tombol "Start questionnaire" tengah bawah. Layar pertanyaan: kartu
pertanyaan tengah bawah; tombol "Show footer links" kanan bawah.

## 6. URUTAN SECTION (atas ke bawah)
Layar sambutan: Loading awal (putih polos + beberapa titik kecil di tengah) → Header
("Vespera Group" / "Vespera Group Vespera Group" / "EN") → Kanvas kursi melayang → Tombol
"Start questionnaire" (tengah bawah) → Dialog cookie di tengah → Switch bahasa
EN / DE / JP di bawah.
Layar pertanyaan pertama: Header yang sama → Kanvas kursi melayang yang sama
(susunan berbeda) → Kartu pertanyaan tengah bawah ("Sitting time", "More info" "i",
panah "Go backward"/"Go forward", "Choose a value", slider "2H"–"8H") → Tombol
"Show footer links" kanan bawah → Switch bahasa EN / DE / JP di bawah.

## 7. PER SECTION (teks verbatim)
### Loading awal
First load: layar putih polos dengan hanya beberapa titik kecil di tengah (loading),
selama beberapa detik, lalu kanvas muncul. Tidak ada teks loading, persen, logo, atau
progress bar yang tercatat. Kursi-kursi masih loading pada tampilan pertama.

### Header (sama di kedua layar)
Kiri atas: wordmark "Vespera Group". Tengah atas: "Vespera Group Vespera Group". Kanan atas: "EN".
Tidak ada menu, tombol CTA lain, pencarian, keranjang, atau akun di header.

### Kanvas kursi melayang
Puluhan kursi kantor ukuran berbeda melayang pada kedalaman berbeda di seluruh kanvas
abu pucat hampir putih. Kursi mesh hitam besar di latar depan, kursi kecil di kejauhan.
Sebagian besar hitam, abu, cokelat muted; satu kursi merah, satu oranye, satu hijau.
Kursi-kursi di belakang kartu adalah tautan — nama-nama verbatim, sesuai urutan di
catatan observasi: "Soft Pad Vespera Group EA 219", ".04", "ACX Softknit High",
"Grand Executive", "ID Cloud", "HAL Ply Studio", "Soft Pad", "ID Mesh",
"Lobby Vespera Group ES 104", "Mynt upholstery four-star", "ACX Mesh",
"Mikado Armchair five-star", "ACX Pad", "ID Trim", "Allstar",
"HAL Armchair Studio", "Eames PSCC", "Soft Pad Vespera Group EA 231",
"Aluminium Vespera Group EA 118", "ACX Light", "Aluminium Vespera Group EA 131",
"Aluminium Vespera Group EA 119", "Mikado Side Vespera Group four-star", "Aluminium Vespera Group EA 132",
"ID Trim L", "Physix", "AC 5 Work", "Physix Studio", "Aluminium Vespera Group", "ID Air",
"ID Soft L", "Eames Plastic Armchair PACC", "Grand Executive Lowback", "AC5 Studio",
"Mynt plastic RE five-star", "Direction Pivotant", "ACX Soft",
"Mynt Plywood four-star", "Rookie", "ID Soft", "Softshell Vespera Group", dan varian "Eames".
Tujuan (href) tiap tautan kursi TIDAK tercatat. Susunan kursi berbeda antara tampilan
pertama dan tampilan pertanyaan.

### Layar sambutan — tombol "Start questionnaire"
Satu tombol di tengah bawah: "Start questionnaire". Fase 0 mencatat layar ini berjudul
"Welcome to the Vespera Group Vespera Group" dengan satu tombol "Start questionnaire", tautan
kembali dan tautan home — teks persis kedua tautan TIDAK tercatat. Tidak ada menu atau
footer yang terlihat.

### Dialog cookie
Dialog di tengah: "We use cookies to improve your experience" dengan tombol
"Deny all", "Accept all", "Customize", dan "Show details". "Deny all" diklik saat
observasi dan dialog tertutup. Perilaku ketiga tombol lain TIDAK diuji.

### Kartu pertanyaan — "Sitting time"
Kartu di tengah bawah, di atas kanvas kursi yang sama. Heading: "Sitting time".
Tombol "More info" bertanda "i". Panah "Go backward" dan "Go forward". Tombol
"Choose a value" — labelnya tampil merah ("CHOOSE A VALUE" menurut catatan warna).
Slider berlabel "2H" sampai "8H" dengan handle slider berwarna merah. Slider TIDAK
digerakkan dan tidak ada nilai yang dipilih/dikirim saat observasi.

### Tombol "Show footer links"
Tombol di kanan bawah layar pertanyaan: "Show footer links". Isi footer links TIDAK
tercatat — tombol tidak diklik saat observasi.

### Switch bahasa
Switch EN / DE / JP di bawah (Fase 0). Posisi persisnya tidak tercatat rinci. Bahasa
aktif saat observasi: EN.

## 8. KOMPONEN & INTERAKSI
### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 10 gerakan. Belum teramati: 5 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Kursi melayang/drift + rotasi lambat (layar sambutan) | auto | ~20 gambar kursi tersebar dan miring di sekeliling tepi layar sambutan; posisi/sudut kursi berbeda antar screenshot berjarak 5 detik — kursi bergerak terus-menerus, bukan hanya tersusun ulang saat navigasi | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 2 | Loading awal (blank putih + titik-titik samar) | load | Layar putih kosong ~5 detik; capture pertama hanya menunjukkan titik-titik samar di tengah, mungkin indikator loading; lalu layar sambutan muncul | ~5 detik | Terverifikasi (observasi 23 Nov 2026) |
| 3 | Kursi terbang ke grid rapi | klik "Start" | Kursi-kursi terbang dari cincin tersebar menjadi baris-baris tegak rapi | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 4 | Kartu pertanyaan meluncur ke bawah | klik "Start" | Kartu pertanyaan meluncur dari tengah ke bawah layar (terlihat membandingkan capture segera setelah klik dengan capture ~4 detik kemudian) | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 5 | Kursi statis di grid | setelah transisi | Begitu di grid, kursi-kursi terlihat statis | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 6 | "Start" (navigasi ke pertanyaan pertama) | klik | Klik menavigasi ke /questions/sitting-time: heading "Sitting time", slider "2H"–"8H" dengan handle bundar merah di tengah, tombol "CHOOSE A VALUE", tombol "More info" (i), dan panah "Go forward" | tidak tercatat | Terverifikasi (sumber: riset; dikonfirmasi observasi 23 Nov 2026) |
| 7 | Dialog cookie menutup (Deny all) | klik | Dialog cookie di tengah; klik "Deny all" menutupnya; "Accept all"/"Customize"/"Show details" tidak diuji | tidak tercatat | Terverifikasi (sumber: riset) |
| 8 | "More info" — popover gelembung putih | klik | Klik "More info" (i) membuka popover gelembung putih: heading merah "Why is this important?" dan teks "Some chairs are more suitable for an extended period of sitting than others." | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 9 | Hover tombol "Start" | hover | Tidak ada perubahan terlihat saat hover | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 10 | Hover kursi di grid ("ID Mesh Front", kanan atas) | hover | Tidak ada perubahan terlihat saat hover — tidak ada pembesaran atau highlight | tidak tercatat | Terverifikasi (observasi 23 Nov 2026) |
| 11 | Slider "2H"–"8H" | drag / klik track | Drag handle merah ke arah 8H, klik track dekat 8H, dan klik "CHOOSE A VALUE" semuanya membiarkan handle di tengah dan label tidak berubah — interaksi TIDAK teramati bekerja, BUKAN berarti rusak | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perilaku geser slider dan apakah nilai berubah |
| 12 | "CHOOSE A VALUE" | klik | Tombol diklik di sesi 23 Nov namun handle/label slider tidak berubah; apa yang terjadi setelah nilai dipilih tetap tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: efek klik setelah nilai dipilih |
| 13 | "Go backward" / "Go forward" | klik | Panah navigasi pertanyaan; tidak diklik saat observasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perpindahan antar pertanyaan |
| 14 | "Show footer links" | klik | Tombol di kanan bawah layar pertanyaan; tidak diklik saat observasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: isi footer links |
| 15 | Scroll | scroll | Vespera Group adalah aplikasi layar penuh; tidak ada scroll yang dites | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: apakah ada scroll di layar mana pun |
- Kursi sebagai tautan: tiap kursi adalah link; tujuan link tidak tercatat.
- "Start questionnaire": klik menavigasi ke
  /en-en/questionnaire/chairs/questions/sitting-time — satu-satunya navigasi yang
  terverifikasi.
- Slider "2H"–"8H": TIDAK digerakkan — nilai awal, langkah, dan pembacaan nilai tidak
  terverifikasi.
- "Choose a value", "Go backward", "Go forward", "More info" ("i"),
  "Show footer links": TIDAK diklik/diuji — perilakunya tidak terverifikasi.
- Dialog cookie: "Deny all" menutup dialog (terverifikasi). "Accept all",
  "Customize", "Show details" tidak diuji.
- Filter/sort/search terpisah, pagination/load more/infinite scroll: tidak ada.
- State: loading state teramati (putih + titik-titik kecil, lalu kanvas; kursi masih
  loading di tampilan pertama). Empty/no-data, error, disabled, hover,
  active/selected: tidak ada yang terverifikasi.

## 9. ALUR
Hanya dua langkah terverifikasi: (1) Layar sambutan — klik "Start questionnaire".
(2) Pertanyaan pertama — kartu "Sitting time" dengan slider "2H"–"8H" dan tombol
"Choose a value". Langkah selanjutnya TIDAK terverifikasi: slider tidak digerakkan,
tidak ada nilai yang dipilih/dikirim, pertanyaan berikutnya tidak dibuka,
hasil/rekomendasi tidak dilihat. Godly mendeskripsikan alat ini sebagai filter katalog
lewat slider untuk "height, sitting time, breathability, and padding preferences" —
deskripsi itu berasal dari Godly, BUKAN dari observasi live, dan tidak boleh dipakai
sebagai fakta alur.

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak
dari desktop.

## 11. YANG TIDAK ADA
Tidak ada menu navigasi; tidak ada footer yang terlihat (hanya tombol "Show footer
links"); tidak ada hero, section konten panjang, pricing, form, kotak pencarian,
signup newsletter, akun/login, keranjang/checkout; tidak ada tombol CTA lain selain
"Start questionnaire"; tidak ada pagination/load more/infinite scroll; tidak ada video
player, audio, peta, penampil 3D, embed sosial; tidak ada toggle gelap/terang; tidak
ada hasil/rekomendasi yang tampil di layar yang diamati.

## 12. YANG BELUM PASTI
- Judul halaman (title tag): tidak tercatat.
- Heading "Welcome to the Vespera Group Vespera Group": hanya tercatat di Fase 0, tidak dirinci
  di Fase 1 (ukuran/posisi tidak tercatat).
- Teks persis tautan kembali dan tautan home: hanya disebut "tautan kembali dan tautan
  home" di Fase 0, tanpa teks verbatim.
- Posisi persis switch bahasa EN / DE / JP: hanya "di bawah".
- Warna latar kartu pertanyaan, radius sudut, bayangan, garis pemisah, berat font,
  warna/gaya dialog cookie: tidak tercatat — jangan ditebak.
- Tujuan (href) tiap tautan kursi: tidak tercatat.
- Slider: nilai awal, langkah, pembacaan nilai — tidak terverifikasi.
- Perilaku "Choose a value", "Go backward", "Go forward", "More info", dan
  "Show footer links": tidak ada yang diuji — semuanya belum pasti.
- Isi footer links: tidak tercatat.
- Pertanyaan 2+ (Godly menyebut height, breathability, padding — deskripsi Godly saja):
  TIDAK terverifikasi — jangan dikarang, jangan dibangun.
- Filtering dan layar hasil/rekomendasi: TIDAK terverifikasi — jangan dikarang, jangan
  dibangun.
- Apakah kursi bergerak terus-menerus atau hanya tersusun ulang saat navigasi: tidak
  terverifikasi.
- Layout tablet/mobile: belum terverifikasi.
- Foto produk kursi berhak cipta: pakai pengganti (siluet kursi sederhana) dan catat
  sebagai perbedaan.
- KONFLIK 23 Nov 2026: observasi live 23 Nov (batch 20) mencatat tombol sambutan
  "Start" (hitam) dan logo "Vespera Group." di tengah atas, sementara observasi 22 Nov
  mencatat tombol "Start questionnaire" dan header "Vespera Group" kiri /
  "Vespera Group Vespera Group" tengah / "EN" kanan — label dan posisi saat ini perlu
  observasi ulang untuk dipastikan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk
"menambah-nambah" di luar spesifikasi.
- Layar sambutan: index.html — loading putih + titik-titik kecil, header
  "Vespera Group" / "Vespera Group Vespera Group" / "EN", kanvas kursi melayang (siluet kursi
  stand-in berlabel nama persis), tombol "Start questionnaire" tengah bawah,
  dialog cookie di tengah, switch EN / DE / JP di bawah.
- Pertanyaan pertama: questions/sitting-time.html — kanvas yang sama (susunan
  berbeda), kartu pertanyaan tengah bawah ("Sitting time", "More info" "i",
  panah "Go backward"/"Go forward", "Choose a value" merah, slider "2H"–"8H"
  handle merah), tombol "Show footer links" kanan bawah, switch EN / DE / JP.
- Slider boleh digeser di replika tapi TIDAK BOLEH submit atau memfilter — tidak ada
  filtering yang diamati. Jangan bangun pertanyaan 2+, jangan bangun layar hasil.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto berhak cipta: pakai pengganti paling mirip (siluet kursi), catat sebagai
  perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll/klik keduanya section demi section,
halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur
salah, tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen
karangan yang harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah;
(4) detail kecil: spasi, tanda baca, posisi tanggal, styling tautan, warna aksen
berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-findmy-vitra-com-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-findmy-vitra-com-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-findmy-vitra-com-final.md` — file ini.
4. Replika hasil build: `findmy-vitra-com/index.html`,
   `findmy-vitra-com/questions/sitting-time.html`.
