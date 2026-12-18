# SPESIFIKASI REPLIKA — Vespera Group
# URL: https://vesperagroup.example
# JENIS SITUS: Lainnya — alat product-finder / kuesioner interaktif (single-page app)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: godly-research-2-2026-11-22.md §5 (observasi live Fase 1) +
# godly-fase-0-batch2-2026-11-22.md §16 (Fase 0).
# Godly/Recent: https://vesperagroup.example

---

## 1. IDENTITAS
- Nama situs: Vespera Group
- URL: https://vesperagroup.example (dibuka di https://vesperagroup.example)
- JENIS SITUS: Lainnya — alat product-finder / kuesioner interaktif. Bukan landing page panjang, bukan toko katalog biasa, bukan blog, bukan portofolio, bukan SaaS/dashboard. Situs ini adalah aplikasi satu layar: satu kanvas berisi puluhan kursi yang melayang, dengan satu tombol untuk memulai kuesioner, lalu kartu pertanyaan di atas kanvas yang sama.
- Judul halaman: tidak tercatat di observasi — lihat section 12.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: EFEKTIF SATU HALAMAN/APLIKASI. URL https://vesperagroup.example redirect ke https://vesperagroup.example — layar sambutan dengan satu tombol "Start questionnaire". Tidak ada menu atau footer yang terlihat di layar sambutan. Tanpa login/paywall.
- Halaman/layar yang ditiru:
  - Layar sambutan — https://vesperagroup.example — kanvas kursi melayang + tombol "Start questionnaire", tautan kembali dan tautan home (teks persis kedua tautan tidak tercatat — lihat section 12).
  - Pertanyaan pertama — /en-en/questionnaire/chairs/questions/sitting-time — kanvas kursi melayang yang sama + kartu pertanyaan "Sitting time" di tengah bawah.
- Hierarki: layar sambutan → pertanyaan pertama ("Sitting time"). Pertanyaan-pertanyaan berikutnya dan layar hasil/rekomendasi TIDAK diamati — hanya dideskripsikan oleh Godly (lihat section 12); jangan dikarang.
- Tautan eksternal: tidak ada yang tercatat di observasi.
- Sifat konten: katalog produk STATIS (kursi-kursi Vespera Group) yang disajikan dinamis lewat kuesioner — filtering TIDAK diuji (Fase 0 saja). Banyak gambar produk kursi (gambar masih loading saat tampilan pertama). Multi-bahasa: switch EN / DE / JP di bawah (Fase 0). Tanpa video/audio/peta/3D atau toggle gelap. Tanpa mode gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Latar kanvas: abu pucat, hampir putih ~#F2F2F2–#F7F7F7 (perkiraan)
- Latar loading awal: putih polos ~#FFFFFF
- Teks utama: hitam ~#000000–#1A1A1A (perkiraan)
- Nama kursi: abu kecil ~#8A8A8A–#9A9A9A (perkiraan)
- Kursi: sebagian besar hitam, abu, dan cokelat yang diredam (muted); SATU kursi merah, SATU kursi oranye, dan SATU kursi hijau sebagai aksen
- Aksen merah: ~#E30613 (perkiraan) — dipakai pada: handle slider dan label "CHOOSE A VALUE" di kartu pertanyaan
- Kartu pertanyaan: latar putih/pucat (tidak tercatat persis warnanya — lihat section 12)
- Dialog cookie: latar tidak tercatat persis — lihat section 12

## 4. TIPOGRAFI
- Satu keluarga font: sans-serif polos yang bersih, ukuran kecil, di seluruh situs (tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai sans-serif sistem yang mirip).
- Nama kursi: huruf sans-serif abu yang sangat kecil.
- Heading pertanyaan "Sitting time": sans-serif hitam yang lebih besar dari teks lainnya.
- Berat font: tidak tercatat berat persisnya (tidak ada "bold" atau "medium" yang teramati) — jangan ditebak; pakai berat regular.
- Label "2H" dan "8H" pada slider: sans-serif kecil.
- Radius sudut: tidak tercatat — lihat section 12.
- Bayangan: tidak tercatat — lihat section 12.
- Garis pemisah: tidak tercatat — lihat section 12.

## 5. LAYOUT UMUM
- Full-bleed, satu viewport penuh, tanpa scroll ke section bawah — seluruh situs adalah satu kanvas yang mengisi layar.
- Header satu baris di atas kanvas: kiri "Vespera Group", tengah "Vespera Group Vespera Group", kanan "EN".
- Kanvas: puluhan kursi kantor dengan ukuran berbeda melayang pada kedalaman berbeda di seluruh kanvas (kursi mesh hitam besar di latar depan, kursi kecil di kejauhan).
- Layar sambutan: tombol "Start questionnaire" di tengah bawah.
- Layar pertanyaan: kartu pertanyaan di tengah bawah, di atas kanvas kursi yang sama; tombol "Show footer links" di kanan bawah.
- Tidak ada menu navigasi, tidak ada footer yang terlihat di kedua layar yang diamati.
- Jarak antar-section: tidak berlaku — situs ini bukan halaman panjang berseksi.

## 6. URUTAN SECTION PER HALAMAN
Layar sambutan (/en-en/questionnaire/chairs), atas ke bawah:
1. Loading awal (layar putih polos + beberapa titik kecil di tengah)
2. Header: "Vespera Group" (kiri atas) / "Vespera Group Vespera Group" (tengah atas) / "EN" (kanan atas)
3. Kanvas kursi melayang (seluruh viewport)
4. Tombol "Start questionnaire" (tengah bawah)
5. Dialog cookie di tengah (muncul di atas kanvas)
6. Switch bahasa EN / DE / JP di bawah (Fase 0)
Layar pertanyaan pertama (/en-en/questionnaire/chairs/questions/sitting-time), atas ke bawah:
1. Header yang sama: "Vespera Group" / "Vespera Group Vespera Group" / "EN"
2. Kanvas kursi melayang yang sama (susunan kursi berbeda dari tampilan pertama)
3. Kartu pertanyaan di tengah bawah: heading "Sitting time", tombol "More info" bertanda "i", panah "Go backward" dan "Go forward", tombol "Choose a value", slider berlabel "2H" sampai "8H"
4. Tombol "Show footer links" di kanan bawah
5. Switch bahasa EN / DE / JP di bawah (Fase 0)

## 7. PER SECTION
### 7.1 Loading awal
- Pada first load, halaman berupa layar putih polos dengan hanya beberapa titik kecil di tengah (loading), selama beberapa detik, lalu kanvas muncul.
- Tidak ada teks loading, persen, logo, atau progress bar yang tercatat di layar ini.
- Kursi-kursi masih loading pada tampilan pertama (gambar kursi belum semuanya tampil).

### 7.2 Header (sama di kedua layar)
- Kiri atas: wordmark "Vespera Group".
- Tengah atas: "Vespera Group Vespera Group".
- Kanan atas: "EN".
- Tidak ada menu, tidak ada tombol CTA lain, tidak ada ikon pencarian/keranjang/akun di header.

### 7.3 Kanvas kursi melayang
- Puluhan kursi kantor dengan ukuran berbeda melayang pada kedalaman berbeda di seluruh kanvas abu pucat hampir putih.
- Kursi mesh hitam besar di latar depan, kursi kecil di kejauhan.
- Kursi berwarna: sebagian besar hitam, abu, cokelat yang diredam; satu kursi merah, satu kursi oranye, satu kursi hijau sebagai aksen.
- Kursi-kursi di belakang kartu pertanyaan adalah tautan (links) — nama-nama kursi yang tercatat (verbatim, sesuai urutan di catatan observasi):
  "Soft Pad Vespera Group EA 219", ".04", "ACX Softknit High", "Grand Executive", "ID Cloud", "HAL Ply Studio", "Soft Pad", "ID Mesh", "Lobby Vespera Group ES 104", "Mynt upholstery four-star", "ACX Mesh", "Mikado Armchair five-star", "ACX Pad", "ID Trim", "Allstar", "HAL Armchair Studio", "Eames PSCC", "Soft Pad Vespera Group EA 231", "Aluminium Vespera Group EA 118", "ACX Light", "Aluminium Vespera Group EA 131", "Aluminium Vespera Group EA 119", "Mikado Side Vespera Group four-star", "Aluminium Vespera Group EA 132", "ID Trim L", "Physix", "AC 5 Work", "Physix Studio", "Aluminium Vespera Group", "ID Air", "ID Soft L", "Eames Plastic Armchair PACC", "Grand Executive Lowback", "AC5 Studio", "Mynt plastic RE five-star", "Direction Pivotant", "ACX Soft", "Mynt Plywood four-star", "Rookie", "ID Soft", "Softshell Vespera Group", dan varian "Eames".
- Tujuan (href) tiap tautan kursi TIDAK tercatat — lihat section 12.
- Susunan kursi berbeda antara tampilan pertama (layar sambutan) dan tampilan pertanyaan — kursi melayang/drift dan duduk pada skala berbeda.

### 7.4 Layar sambutan — tombol "Start questionnaire"
- Satu tombol di tengah bawah: "Start questionnaire".
- Tidak ada teks sambutan lain yang tercatat di catatan Fase 1. Catatan Fase 0 menyebut layar ini berjudul "Welcome to the Vespera Group Vespera Group" dengan satu tombol "Start questionnaire", tautan kembali dan tautan home — teks persis tautan kembali dan tautan home TIDAK tercatat (lihat section 12).
- Tidak ada menu atau footer yang terlihat di layar ini.

### 7.5 Dialog cookie
- Dialog di tengah layar: "We use cookies to improve your experience" dengan tombol "Deny all", "Accept all", "Customize", dan "Show details".
- "Deny all" diklik saat observasi dan dialog tertutup.
- Perilaku tombol "Accept all", "Customize", dan "Show details" TIDAK diuji.

### 7.6 Kartu pertanyaan — "Sitting time"
- Kartu di tengah bawah, di atas kanvas kursi yang sama.
- Heading: "Sitting time".
- Tombol "More info" bertanda "i".
- Panah "Go backward" dan "Go forward".
- Tombol "Choose a value" — labelnya tampil merah ("CHOOSE A VALUE" menurut catatan warna).
- Slider berlabel "2H" sampai "8H" dengan handle slider berwarna merah.
- Slider TIDAK digerakkan dan tidak ada nilai yang dipilih/dikirim saat observasi — jadi perilaku filtering, pertanyaan-pertanyaan berikutnya, dan hasil/rekomendasi TIDAK terverifikasi.
- Isi "More info" TIDAK dibuka saat observasi — lihat section 12.

### 7.7 Tombol "Show footer links"
- Tombol di kanan bawah layar pertanyaan: "Show footer links".
- Isi footer links yang muncul setelah diklik TIDAK tercatat — tombol ini tidak diklik saat observasi (lihat section 12).

### 7.8 Switch bahasa
- Switch EN / DE / JP di bawah (Fase 0). Posisi persisnya di bawah apa TIDAK tercatat rinci — lihat section 12.
- Bahasa aktif saat observasi: EN (tampil "EN" di kanan atas).

## 8. KOMPONEN & INTERAKSI
- Kanvas kursi melayang: kursi drift/melayang dan duduk pada skala berbeda; susunannya berbeda antara first load dan tampilan pertanyaan. Apakah kursi bergerak terus-menerus atau hanya tersusun ulang saat navigasi TIDAK terverifikasi.
- Kursi sebagai tautan: tiap kursi di belakang kartu adalah link (nama kursi tampil sebagai teks tautan); tujuan link tidak tercatat.
- "Start questionnaire": klik menavigasi ke /en-en/questionnaire/chairs/questions/sitting-time (pertanyaan pertama). Ini satu-satunya navigasi yang terverifikasi.
- Slider "2H"–"8H": TIDAK digerakkan saat observasi — rentang, langkah, dan nilai awal TIDAK terverifikasi (hanya label ujung "2H" dan "8H" yang tercatat).
- "Choose a value": TIDAK diklik setelah memilih nilai — perilakunya tidak terverifikasi.
- "Go backward" / "Go forward": TIDAK diklik saat observasi — perilakunya tidak terverifikasi.
- "More info" (tombol "i"): TIDAK diklik — isinya tidak terverifikasi.
- "Show footer links": TIDAK diklik — isi footer links tidak terverifikasi.
- Dialog cookie: "Deny all" menutup dialog (terverifikasi). "Accept all", "Customize", "Show details" tidak diuji.
- Filter/sort/search: TIDAK ada sebagai kontrol terpisah di layar yang diamati — filtering (menurut Godly) terjadi lewat slider kuesioner, tapi tidak terverifikasi.
- Pagination/load more/infinite scroll: tidak ada di situs ini.
- Animasi: kursi melayang/drift (lihat di atas). Tidak ada animasi teks scramble/glitch yang tercatat.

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
- State komponen: loading state teramati (layar putih + titik-titik kecil, lalu kanvas; kursi masih loading di tampilan pertama). Empty/no-data state, error state, disabled state, hover state, active/selected state: tidak ada yang terverifikasi.
## 9. ALUR (jika ada)
- Alur yang terverifikasi hanya dua langkah:
  1. Layar sambutan (/en-en/questionnaire/chairs) — klik "Start questionnaire".
  2. Pertanyaan pertama (/en-en/questionnaire/chairs/questions/sitting-time) — kartu "Sitting time" dengan slider "2H"–"8H" dan tombol "Choose a value".
- Langkah selanjutnya TIDAK terverifikasi: slider tidak digerakkan, tidak ada nilai yang dipilih/dikirim, pertanyaan berikutnya tidak dibuka, hasil/rekomendasi tidak dilihat. Godly mendeskripsikan alat ini sebagai filter katalog lewat slider untuk "height, sitting time, breathability, and padding preferences" — deskripsi itu berasal dari Godly, BUKAN dari observasi live, dan tidak boleh dipakai sebagai fakta alur.
- Tidak ada form yang dikirim, tidak ada transaksi, tidak ada pembelian saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (ukuran viewport tidak tercatat persis di observasi). Layout tablet dan mobile BELUM TERVERIFIKASI — tidak ada viewport tablet/mobile yang tersedia di sesi observasi, dan tidak dilakukan pergantian ukuran perangkat. Jangan asumsikan layout mobile dari layout desktop.

## 11. YANG TIDAK ADA
- Tidak ada menu navigasi di layar sambutan maupun layar pertanyaan.
- Tidak ada footer yang terlihat di kedua layar yang diamati (hanya tombol "Show footer links" di layar pertanyaan; isinya tidak terverifikasi).
- Tidak ada hero, tidak ada section konten panjang, tidak ada pricing, tidak ada form, tidak ada kotak pencarian, tidak ada signup newsletter, tidak ada akun/login, tidak ada keranjang/checkout.
- Tidak ada tombol CTA lain selain "Start questionnaire" di layar sambutan.
- Tidak ada pagination, "load more", atau infinite scroll.
- Tidak ada video player, audio, peta, penampil 3D, atau embed sosial yang teramati.
- Tidak ada toggle gelap/terang.
- Tidak ada hasil/rekomendasi yang tampil di layar yang diamati (hanya layar sambutan + pertanyaan pertama).
- Checklist Fase 0 yang tidak ada: empty/no-data state, error state, disabled state, filter/sort/search terpisah, pagination/load more/infinite scroll — semuanya tidak ada di layar yang diamati.

## 12. YANG BELUM PASTI
- Judul halaman (title tag): tidak tercatat di observasi.
- Heading sambutan "Welcome to the Vespera Group Vespera Group": hanya tercatat di catatan Fase 0, tidak di catatan Fase 1 — bentuk persisnya di layar (ukuran, posisi) tidak tercatat.
- Teks persis tautan kembali dan tautan home di layar sambutan: hanya disebut "tautan kembali dan tautan home" di Fase 0, tanpa teks verbatim.
- Posisi persis switch bahasa EN / DE / JP: Fase 0 hanya mencatat "di bawah" — di bawah elemen apa, dan apakah switch ini tampil di kedua layar, tidak tercatat rinci.
- Warna latar kartu pertanyaan, radius sudut, bayangan, garis pemisah, dan berat font: tidak tercatat di observasi — jangan ditebak.
- Warna latar dan gaya dialog cookie: tidak tercatat rinci.
- Tujuan (href) tiap tautan kursi: tidak tercatat. Apakah klik kursi membuka halaman produk, tidak terverifikasi.
- Slider "Sitting time": nilai awal, langkah (step), dan apakah ada pembacaan nilai saat digeser — tidak terverifikasi (slider tidak digerakkan).
- Perilaku "Choose a value", "Go backward", "Go forward", "More info", dan "Show footer links": tidak ada yang diklik/diuji saat observasi — semuanya belum pasti.
- Isi footer links: tidak tercatat.
- Pertanyaan 2 dan seterusnya (Godly menyebut height, breathability, padding — deskripsi Godly saja, bukan observasi live): TIDAK terverifikasi — jangan dikarang, jangan dibangun.
- Filtering dan layar hasil/rekomendasi: TIDAK terverifikasi — jangan dikarang, jangan dibangun.
- Apakah kursi bergerak terus-menerus atau hanya tersusun ulang saat navigasi: tidak terverifikasi.
- Layout tablet/mobile: belum terverifikasi.
- Konten dinamis: katalog kursi statis; tidak ada harga live, stok, atau feed. Tidak ada data live yang perlu jadi snapshot.
- Foto/gambar berhak cipta: semua foto produk kursi tidak bisa disalin mentah — replika memakai pengganti (siluet kursi sederhana) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- KONFLIK CATATAN: tidak ada konflik faktual antara Fase 0 dan Fase 1 — Fase 0 menambahkan judul sambutan "Welcome to the Vespera Group Vespera Group", tautan kembali/home, dan switch EN / DE / JP yang tidak dirinci di Fase 1. Spesifikasi ini memakai kedua catatan dan menandai detail yang tidak dirinci sebagai belum pasti di atas.
- KONFLIK 23 Nov 2026: observasi live 23 Nov (batch 20) mencatat tombol sambutan "Start" (hitam) dan logo "Vespera Group." di tengah atas, sementara observasi 22 Nov mencatat tombol "Start questionnaire" dan header "Vespera Group" kiri / "Vespera Group Vespera Group" tengah / "EN" kanan — label dan posisi saat ini perlu observasi ulang untuk dipastikan.
