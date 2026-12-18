# SPESIFIKASI REPLIKA — SynthDrive Lab
# Mobbin: https://synthdrivelab.example
# Live: https://synthdrivelab.example — DIBLOKIR Cloudflare (lihat §12)
# JENIS: SATU SCREEN aplikasi iOS — SynthDrive Lab (BUKAN website; bukan halaman web)
# Tanggal observasi: 22 Nov 2026 (research Fase 1 §6, 16:27–16:37 WIB; Fase 0 §18, 19:31–19:42 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Mobbin tidak mempublikasikan hex atau nama font — tidak ada yang dikarang di sini.
# Sumber: design-prompts/mobbin-research-2-2026-11-22.md §6 dan
# replika-website/mobbin-fase-0-batch2-2026-11-22.md §18.
# Semua teks Bahasa Portugis di bawah ini disalin VERBATIM dari file research —
# jangan diterjemahkan, jangan diperbaiki, jangan diubah huruf besar/kecilnya.

---

## 1. IDENTITAS
- Nama: SynthDrive Lab — iOS App SynthDrive Lab
- Mobbin: https://synthdrivelab.example
- Situs live (aplikasi web): https://synthdrivelab.example — TIDAK BISA DIAKSES (diblokir Cloudflare, lihat §12)
- JENIS: SATU SCREEN aplikasi iOS — SynthDrive Lab aplikasi food delivery Brasil. Ini BUKAN website dan BUKAN halaman web: yang ditiru adalah SATU screen yang ditangkap di Mobbin. Tidak ada URL halaman, tidak ada header/footer web, tidak ada navigasi web.
- Judul Mobbin: "SynthDrive Lab"
- Deskripsi Mobbin (verbatim): "SynthDrive Lab with category icons for restaurants, markets, pharmacies, and a 'moedas' (coins) rewards program."
- Bahasa screen: Bahasa Portugis (Brasil).
- Tanggal observasi: 22 Nov 2026. Angka/harga adalah snapshot 22 Nov 2026.

## 2. PETA SITUS
- Arsitektur: SATU SCREEN. Tidak ada peta situs multi-halaman — screen ini adalah satu tangkapan statis SynthDrive Lab aplikasi iOS. Tidak ada halaman lain yang ditiru dalam tugas ini.
- Screen ini dicapai di aplikasi iOS sebagai SynthDrive Lab setelah aplikasi dibuka (alurnya tidak teramati — capture statis, lihat §9).
- Tidak ada login/paywall yang terlihat di screen ini; apakah ada halaman di balik login tidak bisa ditentukan dari satu capture ini.
- Sifat konten: campuran STATIS (label kategori, tab bar) dan DINAMIS (banner promo dan harga promo — "tudo por R$ 0,99", "R$ 25" — adalah snapshot 22 Nov 2026; harga live tidak bisa diambil karena situs live diblokir).
- Tidak ada video, audio, peta, atau 3D di screen ini. Tidak ada mode gelap/terang yang teramati. Bahasa: Portugis saja di screen ini.

## 3. PALET WARNA (perkiraan visual)
- Latar screen: putih ~#FFFFFF
- Tile kategori: abu-abu pucat ~#F5F5F5 (perkiraan)
- Teks utama: hitam ~#000000–#1A1A1A (perkiraan)
- Merah SynthDrive Lab (aksen): merah terang ~#EA1D2C (perkiraan) — dipakai di SELURUH banner promo (hero dan tile promo kecil) dan pada tautan "Ver mais"; juga pada ikon tile "Farmácias" (kotak merah salib putih) dan tile "Promoções" (tas merah).
- Foto: foto makanan berwarna (burger, sandwich, kentang goreng, flatbread, sushi/udang).
- Warna lain yang teramati pada ikon tile: emas pada "Moedas" (koin emas), hijau pada "Cupons" (tiket hijau).
- Titik carousel: pill gelap (hitam/abu gelap) + dua titik abu.
- Tab bar: latar putih, ikon/teks hitam; tab aktif "Início" hitam.

## 4. TIPOGRAFI
- Label kategori: kecil, BOLD, hitam.
- Display banner: putih, BOLD, SANGAT BESAR pada banner merah — "tudo por R$ 0,99" dan "R$ 25".
- Copy promo: putih, kecil, pada tile merah.
- Label kecil banner hero: "É TUDO PRA MIM" — kecil, putih, di kiri atas banner.
- Heading section: kecil, hitam, di bawah (heading "Farmácias com…").
- Tautan "Ver mais": merah, kecil, di kanan heading section.
- Tidak ada nama font yang dipublikasikan oleh Mobbin — jangan karang nama font; pakai sans-serif sistem yang mirip (grotesque bersih, seperti tampak di capture).
- Radius sudut: tile kategori membulat lembut (perkiraan radius kecil–sedang); banner hero dan tile promo bersudut membulat; tab bar rata. Bayangan: tidak ada bayangan yang teramati dengan jelas.
- Berat font: label kategori bold (teramati); display banner bold sangat besar (teramati); copy promo dan heading section beratnya tidak dicatat lebih detail — jangan dibuat extra-bold.

## 5. LAYOUT UMUM
- SATU screen aplikasi ponsel, layout PORTRAIT (lebar layar ponsel, tanpa frame ponsel).
- Lebar screen: lebar ponsel iOS (perkiraan ~390 px). Tidak ada container web, tidak ada lebar maksimum web.
- Padding sisi: kecil, konsisten di kiri-kanan (perkiraan ~16 px).
- Urutan vertikal: status bar → baris alamat + bel → grid kategori → titik carousel → banner hero (carousel) → baris tile promo → heading section apotek → listing apotek (terpotong) → tab bar bawah (tetap di bawah).
- Tidak ada garis pemisah antar-section yang teramati.

## 6. URUTAN SECTION PER SCREEN (atas ke bawah)
1. Status bar — "9:41"
2. Baris atas — alamat pengiriman (diburamkan/di-grey-out) + chevron, ikon bel di kanan
3. Grid kategori — 4 kolom × 2 baris (8 tile)
4. Titik carousel (pill gelap + dua titik)
5. Banner hero merah (carousel) — "É TUDO PRA MIM" / "tudo por R$ 0,99" / badge "SynthDrive Lab já!" + banner kedua terpotong di tepi kanan
6. Baris tile promo merah kecil — 3 tile terbaca + tile keempat terpotong
7. Heading section — "Farmácias com…" + tautan "Ver mais"
8. Listing apotek — terpotong di bawah
9. Tab bar bawah — "Início" / "Busca" / "Pedidos" / "Perfil"

## 7. PER SECTION
### 7.1 Status bar
- Teks: "9:41" (kiri). Isi sisi kanan status bar (sinyal/Wi-Fi/baterai) tidak dicatat dalam research — jangan dikarang; lihat §12.

### 7.2 Baris atas (alamat + bel)
- Baris alamat pengiriman: teks alamat DIBURAMKAN/DI-GREY-OUT di capture sehingga tidak bisa dibaca — JANGAN dikarang. Diikuti chevron (tanda panah bawah) yang menandakan alamat bisa dipilih/diubah.
- Kanan: ikon bel (notifikasi). Tidak ada angka/lencana pada bel yang teramati.
- Tidak ada: kolom pencarian, logo SynthDrive Lab, tombol lain di baris ini.

### 7.3 Grid kategori (4 × 2)
- Delapan tile, tiap tile latar abu-abu pucat dengan ikon FOTO di atas label kecil bold hitam. Urutan (kiri ke kanan, baris atas lalu baris bawah):
  - Baris 1: "Restaurantes" (foto burger) / "Mercados" (foto tas belanja) / "Farmácias" (kotak merah salib putih) / "Moedas" (koin emas)
  - Baris 2: "Promoções" (tas merah) / "Bebidas" (botol) / "Cupons" (tiket hijau) / "Gourmet" (piring sushi/udang)
- Teks label disalin verbatim persis seperti di atas (huruf awal kapital, sisanya kecil).

### 7.4 Titik carousel
- Di bawah grid kategori: satu pill gelap (titik aktif, memanjang) + dua titik kecil. Menandakan carousel (banner hero di bawahnya bisa digeser).

### 7.5 Banner hero merah (carousel)
- Banner merah besar, bersudut membulat:
  - Kiri atas, kecil: "É TUDO PRA MIM"
  - Foto: dua flatbread isi (foto makanan)
  - Display type putih SANGAT BESAR: "tudo por R$ 0,99"
  - Badge: "SynthDrive Lab já!"
- Banner merah KEDUA terpotong di tepi kanan — hanya sebagian kecil yang terlihat; isinya tidak terbaca. JANGAN dikarang.
- Harga "R$ 0,99" dan "R$ 25" (lihat §7.6) adalah snapshot 22 Nov 2026.

### 7.6 Baris tile promo merah kecil
- Baris horizontal tile merah kecil (carousel — tile keempat terpotong di tepi kanan):
  1. "almoço no precinho por até R$ 25" (foto piring)
  2. "entrega grátis aqui" (foto burger dan minuman)
  3. "vem que aqui tem promoções" (foto flatbread)
  4. Tile keempat terpotong — hanya terbaca "cu… até R$…" — copy lengkapnya TIDAK TERBACA. JANGAN dikarang.
- Teks pada tile: putih, kecil, di atas latar merah.

### 7.7 Heading section apotek
- Heading kecil hitam (kiri): "Farmácias com…" — teks terpotong di capture (tiga titik adalah bagian dari yang terlihat, bukan tambahan).
- Kanan: tautan merah "Ver mais".

### 7.8 Listing apotek
- Listing apotek di bawah heading — TERPOTONG di tepi bawah capture; isinya tidak terbaca. JANGAN dikarang. Yang diketahui hanya: ada listing apotek di bawah heading "Farmácias com…".

### 7.9 Tab bar bawah
- Empat item, latar putih, dari kiri ke kanan:
  - "Início" (ikon rumah) — AKTIF, hitam
  - "Busca" (ikon kaca pembesar)
  - "Pedidos" (ikon struk)
  - "Perfil" (ikon orang)
- Tidak ada tombol aksi mengambang (FAB) yang teramati.

## 8. KOMPONEN & INTERAKSI
- Pemilih alamat: baris alamat + chevron (menandakan bisa diketuk untuk memilih alamat) — tujuan/isi pemilihnya tidak teramati (capture statis).
- Ikon bel: notifikasi — isi/keadaan notifikasi tidak teramati.
- Tile kategori (8): tiap tile adalah pintasan kategori — tujuan tiap tile tidak teramati (capture statis; tidak ada interaksi yang diverifikasi).
- Carousel banner hero: titik carousel (pill gelap + dua titik) menandakan banner bisa digeser; banner kedua terpotong di kanan. Gerakan/animasi carousel TIDAK teramati (capture statis Mobbin) — jangan buat animasi otomatis yang tidak teramati.
- Baris tile promo: carousel horizontal (tile keempat terpotong). Animasi TIDAK teramati.
- Tautan "Ver mais": tautan ke daftar apotek lengkap — tujuannya tidak teramati.
- Tab bar: 4 item; "Início" aktif (hitam). Perilaku ketuk tiap tab tidak teramati (capture statis).
- Animasi/interaksi: TIDAK ADA yang teramati — semua screen Mobbin adalah screenshot statis; tidak ada motion, hover, atau transisi yang terverifikasi. Replika dibangun statis.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Teks scramble/glitch | load | Tidak ada teks scramble/glitch yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang SynthDrive Lab dan amati teks saat load |
| 2 | Count-up harga ("R$ 0,99", "R$ 25") | load | Harga tampil sebagai teks statis; tidak ada hitungan naik yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka SynthDrive Lab dan amati apakah harga berhitung naik |
| 3 | Pergantian slide carousel banner hero | auto | Titik carousel (pill gelap + dua titik) tercatat; banner kedua terpotong di kanan; gerak pergantian slide (otomatis atau geser) tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati banner hero apakah slide berpindah otomatis dan seperti apa transisinya |
| 4 | Geser carousel tile promo (horizontal) | drag | Tile promo keempat terpotong di tepi kanan; gerak geser tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: geser deretan tile promo dan amati perpindahannya |
| 5 | Transisi ketuk tile kategori (8 tile) | klik | Delapan tile tampil statis; tujuan tiap tile tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ketuk tiap tile dan amati layar tujuan + transisinya |
| 6 | Animasi hover | hover | Tidak ada animasi hover yang teramati (aplikasi iOS, sentuh) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tidak berlaku untuk hover di iOS; amati respons ketuk pada tile/banner |

Batas observasi: sumbernya satu capture statis Mobbin (22 Nov 2026) — tidak ada sesi live dari screen ini yang diamati, jadi tidak ada gerak yang bisa diklaim terverifikasi; jangan membangun animasi dari tabel ini.
- State komponen: state kosong/loading/error/hover/aktif tidak teramati, kecuali tab "Início" aktif. Jangan karang state lain.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang teramati di screen ini. Screen ini adalah satu tangkapan statis SynthDrive Lab; tidak ada langkah 1 → 2 → 3 yang bisa dicatat.
- Tidak ada transaksi yang bisa diselesaikan dari capture ini; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Hanya SATU ukuran yang teramati: satu screen iOS portrait (capture Mobbin). Tidak ada viewport tablet, desktop, atau ukuran ponsel lain yang teramati.
- Ini BUKAN website, jadi perilaku responsif web tidak berlaku. Ukuran layar lain BELUM TERVERIFIKASI — jangan ditebak.
- Replika dibangun dengan lebar layar ponsel portrait saja.

## 11. YANG TIDAK ADA
- Tidak ada logo SynthDrive Lab yang teramati di screen ini (selain badge "SynthDrive Lab já!" di banner hero).
- Tidak ada kolom pencarian di screen ini.
- Tidak ada tombol CTA terpisah selain tile/banner promo itu sendiri.
- Tidak ada form, keranjang, checkout, harga produk per item, atau ringkasan pesanan.
- Tidak ada popup, modal, atau banner cookie.
- Tidak ada header/footer web, menu navigasi web, atau tautan legal.
- Tidak ada video player, audio, peta, penampil 3D, atau embed.
- Tidak ada pengalih bahasa atau toggle gelap/terang.
- Tidak ada lencana angka pada ikon bel yang teramati.
- Tidak ada tombol aksi mengambang (FAB).
- Tidak ada pagination, "load more", filter, atau sort yang teramati.

## 12. YANG BELUM PASTI
- Alamat pengiriman diburamkan/di-grey-out di capture — isinya tidak bisa dibaca. JANGAN dikarang.
- Banner hero kedua terpotong di tepi kanan — isinya tidak terbaca. JANGAN dikarang.
- Tile promo keempat terpotong — hanya "cu… até R$…" yang terbaca; copy lengkapnya tidak diketahui. JANGAN dikarang.
- Listing apotek di bawah heading "Farmácias com…" terpotong di tepi bawah — isinya tidak terbaca. JANGAN dikarang.
- Isi sisi kanan status bar (sinyal/Wi-Fi/baterai) tidak dicatat dalam research.
- SITUS LIVE DIBLOKIR: synthdrivelab.example mengembalikan halaman blokir Cloudflare — "Sorry, you have been blocked / You are unable to access synthdrivelab.example", Ray ID a5e6eea47f8885bc (tercatat di research). Dicoba reload 2x dengan jeda 30 detik, tetap sama; halaman blokir tidak menawarkan checkbox, puzzle, atau tombol untuk diselesaikan — hanya "Click to reveal" untuk IP pengunjung dan tautan kredit Cloudflare. SynthDrive Lab live TIDAK BISA dimuat/diverifikasi. Replika meniru capture Mobbin SAJA. Perbandingan berdampingan live tidak mungkin dilakukan dari jaringan/browser ini.
- Angka/harga ("R$ 0,99", "R$ 25") adalah snapshot 22 Nov 2026 — catat tanggal snapshot; harga live tidak terverifikasi.
- KONFLIK KECIL ANTAR SUMBER (perlu dicatat, bukan diselesaikan dengan karangan): file Fase 0 §18 menulis "tudo POR R$ 0,99" dan "almoço no precinho POR R$ 25" (POR kapital), sementara file research Fase 1 §6 menulis "tudo por R$ 0,99" dan "almoço no precinho por até R$ 25" (por kecil, dengan "até"). Spesifikasi ini mengikuti file research Fase 1 (sumber primer yang dibaca dari detail Mobbin ukuran penuh). Bila dicek ulang, periksa kapitalisasi "por/POR" dan ada/tidaknya kata "até" pada tile pertama.
- Nama font dan hex tidak dipublikasikan Mobbin — semua hex di §3 adalah perkiraan visual; jangan klaim sebagai nilai stylesheet.
- Foto makanan berhak cipta: foto asli (burger, sandwich, kentang goreng, flatbread, sushi/udang, piring, botol, tas, tiket, koin) tidak bisa disalin mentah — replika memakai stand-in (gradien/siluet) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Perilaku interaksi (ketuk tile, bel, carousel, tab bar) tidak terverifikasi — capture statis; jangan ditebak.
