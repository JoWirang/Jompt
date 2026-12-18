# SPESIFIKASI REPLIKA — SynthDrive Two (iOS)
# URL ScreenShelf: https://synthdrivetwo.example
# Situs live (bukan aplikasi): https://synthdrivetwo.example
# JENIS: SATU SCREEN aplikasi iOS — account overview / banking home (BUKAN website)
# Tanggal observasi: 22 Nov 2026 (research 14:44–15:17 WIB; Fase 0 19:31–19:41 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: design-prompts/mobbin-research-2026-11-22.md §1 + replika-website/mobbin-fase-0-batch1-2026-11-22.md §01
# PENTING: yang direplika adalah SATU SCREEN yang ditangkap di ScreenShelf, bukan situs
# synthdrivetwo.example. Situs live synthdrivetwo.example adalah situs korporat Korea, BUKAN aplikasi —
# isinya (navigasi 소개, 서비스, ESG, dst.) BUKAN bagian dari screen ini dan TIDAK direplika.

---

## 1. IDENTITAS
- Nama produk: SynthDrive Two (신스드라이브) — bank internet Korea Selatan
- Screen: Account Overview — home aplikasi iOS yang menampilkan semua akun, pinjaman, dan investasi
- URL ScreenShelf: https://synthdrivetwo.example
- Situs live (korporat, bukan aplikasi): https://synthdrivetwo.example
- JENIS: screen aplikasi iOS — account overview/home. BUKAN website, BUKAN landing page, BUKAN toko, BUKAN blog, BUKAN dashboard web.
- Deskripsi ScreenShelf: "Account cards displaying balances and options for card and transfer actions."
- Tag ScreenShelf: Wallet & Balance, Home, Tab Bar, Top Navigation Bar, Divider, Status Dot, Editing & Updating, Logging In.
- Tanggal observasi: 22 Nov 2026
- Bahasa screen: Korea. Semua teks Korea disalin verbatim — JANGAN diterjemahkan.

## 2. PETA SITUS
- Arsitektur: SATU SCREEN. Bukan situs multi-halaman dan bukan aplikasi multi-screen dalam cakupan tugas ini — yang direplika hanya screen tunggal ini, seperti yang ditangkap ScreenShelf.
- Tidak ada peta situs / sitemap: tidak ada halaman lain yang ditiru. Tautan antar-screen di dalam aplikasi (mis. ke detail akun, ke transfer) tidak teramati karena ScreenShelf tanpa sign-in tidak menyediakan rangkaian "flow" multi-screen — tiap contoh hanyalah satu screen yang terdaftar di bawah tag flow-nya.
- Halaman di balik login: screen ini sendiri adalah tampilan SETELAH login (home akun). Isi di balik login tidak bisa diverifikasi dari luar — yang direplika hanyalah tampilan screen ini seperti yang tertangkap.
- Situs live synthdrivetwo.example (korporat) BUKAN aplikasi dan BUKAN bagian dari replika ini. Untuk konteks saja: situs korporat itu putih/minimal, navigasi Korea hitam (소개, 서비스, ESG, 투자정보, 고객센터, 인재영입), pengalih bahasa 한국어/English, hero video ("나의 첫 번째 AI 은행 신스드라이브"), carousel layanan (Friends Check Card; AI Finance Calculator; Group Account; AI Search; Home Mortgage Loan), kartu info manajemen dan footer "(주)신스드라이브, CEO 홍길동, 0000-0000". TIDAK ADA satu pun dari isi situs korporat itu di screen ini.
- Sifat konten: STATIS dalam arti tampilan screen (teks dan kartu tetap); DINAMIS dalam arti angka adalah saldo/data akun pengguna — saldo yang tampil adalah snapshot saat capture, 22 Nov 2026. Tidak ada video, audio, peta, 3D, atau embed di screen ini (hanya gambar/foto statis — banner kucing kartun). Tidak ada mode gelap/terang yang teramati.

## 3. PALET WARNA (perkiraan visual)
- Latar screen: putih ~#FFFFFF
- Teks utama: hitam/gelap ~#191919–#222222 (perkiraan)
- Teks sekunder: abu sedang ~#8A8A8A (perkiraan)
- Kartu akun utama: mint/hijau muda ~#C8F0DC–#D6F5E3 (perkiraan) — kartu saldo 153,295원
- Kartu 달러박스: oranye/kuning-oranye muda ~#FFE3B3–#FFD9A0 (perkiraan)
- Kartu MMF박스: biru muda ~#D3E6FF–#D6E9FF (perkiraan)
- Aksen kuning SynthDrive Two (khas brand, teramati pada kartu highlight menurut deskripsi ScreenShelf — "bright SynthDrive Two yellow cards highlight balances/transactions"): kuning ~#FEE500 (perkiraan) — dipakai sebagai aksen brand, bukan sebagai warna kartu yang teramati di capture ini
- Tombol transfer: hitam ~#191919 (perkiraan) — tombol "이체" berwarna gelap menurut deskripsi ScreenShelf ("black transfer button")
- Titik status merah pada bel: merah ~#FF3B30 (perkiraan)
- Divider antar baris: garis tipis abu muda ~#E5E5E5 (perkiraan)
- Semua hex di atas adalah PERKIRAAN VISUAL dari thumbnail/deskripsi ScreenShelf — gambar detail ScreenShelf untuk screen ini TIDAK termuat (placeholder abu-abu dengan spinner, tetap kosong setelah 6–8 detik), jadi tidak ada nilai warna yang bisa dibaca dari stylesheet atau dari gambar detail.

## 4. TIPOGRAFI
- Satu keluarga font: sans Korea (gaya sans geometris/bulat khas aplikasi Korea), tanpa nama font yang dipublikasikan — jangan karang nama font; pakai sans sistem yang mirip (system sans / system sans / system-ui).
- Saldo besar "153,295원": sans BOLD, ukuran besar, hitam.
- Label kartu ("달러박스", "MMF박스", "세이프박스", "저금통"): sans medium/bold, ukuran sedang, hitam.
- Angka kecil di kartu ("100,000원", "10,000원", "$ 2달러 +7원 (0.25%)"): sans regular/medium, ukuran lebih kecil.
- Nama pengguna di atas: sans medium/bold; chip "내 계좌": sans kecil di dalam chip.
- Teks banner promo: Korea, ukuran kecil — teks persisnya TIDAK terekam (lihat §12).
- Berat font: bold untuk saldo dan judul kartu, regular/medium untuk teks sekunder — sesuai yang teramati; jangan dibuat extra-bold.
- Radius sudut: kartu membulat BESAR (rounded card, perkiraan radius ~16–24 px) — sesuai gaya kartu aplikasi iOS; bukan sudut tajam.
- Bayangan: kartu memakai bayangan halus/lembut atau tanpa bayangan tegas — tidak terverifikasi persis dari thumbnail (lihat §12).
- Divider: garis pemisah tipis antar baris di dalam daftar akun.

## 5. LAYOUT UMUM
- Format: SATU SCREEN PORTRAIT layar ponsel iOS (format layar ponsel, tanpa frame ponsel). Lebar mengacu pada layar iPhone (status bar menampilkan 9:41).
- Latar putih penuh; konten tersusun vertikal dari atas ke bawah dalam satu kolom.
- Padding sisi: sedang (perkiraan ~16–20 px) — konten kartu tidak menempel ke tepi layar.
- Jarak antar kartu: kecil-sedang (perkiraan ~10–16 px); kartu-kartu bertumpuk vertikal.
- Header atas: status bar iPhone, lalu baris nama pengguna + chip + bel.
- Banner promo berada di bawah header, di atas kartu akun.
- Kartu-kartu akun bertumpuk vertikal di bawah banner.
- Tab bar bawah: ADA menurut tag ScreenShelf ("Tab Bar"), tetapi TERPOTONG di tampilan halaman ScreenShelf — isi dan labelnya tidak terverifikasi (lihat §12). Replika tidak mengarang isi tab bar.
- Tidak ada header website, footer website, atau menu navigasi web — ini screen aplikasi.

## 6. URUTAN SECTION PER SCREEN (atas ke bawah)
1. Status bar iPhone (9:41)
2. Baris atas: nama pengguna (sebagian disamarkan) + chip "내 계좌" + ikon bel dengan titik merah
3. Banner promo bergambar kucing kartun (teks Korea tentang manfaat daur ulang — teks persis tidak terekam)
4. Kartu akun mint: saldo "153,295원" + tombol "카드" dan "이체" + di bawahnya "세이프박스 100,000원" dan "저금통 NEW"
5. Kartu oranye: "달러박스" — "$ 2달러 +7원 (0.25%)"
6. Kartu biru: "MMF박스" — "10,000원"
7. Satu kartu lagi — TERPOTONG di bawah tampilan halaman ScreenShelf (isi tidak terverifikasi)
8. Tab bar bawah — TERPOTONG di tampilan halaman ScreenShelf (isi tidak terverifikasi)

## 7. PER SECTION
### 7.1 Status bar iPhone
- Teks: "9:41" (kiri, format jam iOS). Status bar iPhone standar — indikator sinyal/baterai adalah bagian dari status bar iOS, bukan isi aplikasi; tampilannya mengikuti status bar iPhone.
- Tidak ada teks lain di status bar yang terekam.

### 7.2 Baris atas (Top Nav)
- Nama pengguna: tampil, SEBAGIAN DISAMARKAN (masked) — nama persisnya tidak terekam dan tidak boleh dikarang. Di replika, nama ditampilkan sebagai "•••" (tanda samaran), bukan nama karangan.
- Chip di samping nama: "내 계좌" (verbatim).
- Ikon bel (notifikasi) di kanan dengan TITIK MERAH (status dot) — menandakan ada notifikasi yang belum dibaca. Jumlah notifikasi tidak terekam.
- Tidak ada teks lain di baris ini yang terekam.

### 7.3 Banner promo
- Gambar: kucing kartun (ilustrasi, bukan foto).
- Teks: Korea, tentang manfaat daur ulang — TEKS PERSISNYA TIDAK TEREKAM dalam catatan observasi. Jangan dikarang. Di replika, area teks banner dibiarkan sebagai placeholder bertanda (lihat §12 dan laporan verifikasi).
- Bentuk: banner horizontal di bawah baris atas, di atas kartu akun.

### 7.4 Kartu akun (mint)
- Warna kartu: mint/hijau muda (perkiraan hex §3).
- Saldo utama, verbatim: "153,295원" — angka snapshot 22 Nov 2026.
- Dua tombol di kartu: "카드" (Card) dan "이체" (Transfer). Tombol "이체" berwarna hitam/gelap menurut deskripsi ScreenShelf ("black transfer button").
- Di bawah tombol, verbatim:
  - "세이프박스 100,000원"
  - "저금통 NEW" — "NEW" adalah badge/label yang menempel pada "저금통".
- Catatan batas: apakah "세이프박스" dan "저금통" adalah baris di DALAM kartu mint yang sama atau baris terpisah di bawah kartu tidak sepenuhnya ditentukan dari catatan (Fase 0 menulis "di bawahnya" setelah tombol) — lihat §12. Replika menempatkannya sebagai baris di dalam kartu mint, di bawah tombol.
- Tidak ada teks lain di kartu ini yang terekam.

### 7.5 Kartu 달러박스 (oranye)
- Warna kartu: oranye/kuning-oranye muda (perkiraan hex §3).
- Judul kartu, verbatim: "달러박스"
- Isi, verbatim: "$ 2달러 +7원 (0.25%)" — perhatikan spasi setelah "$" dan format "+7원 (0.25%)" persis seperti terekam; jangan diubah menjadi "$2" atau "2달러" saja.
- Tidak ada tombol atau teks lain di kartu ini yang terekam.

### 7.6 Kartu MMF박스 (biru)
- Warna kartu: biru muda (perkiraan hex §3).
- Judul kartu, verbatim: "MMF박스"
- Isi, verbatim: "10,000원"
- Tidak ada tombol atau teks lain di kartu ini yang terekam.

### 7.7 Kartu berikutnya (terpotong)
- Satu kartu lagi terlihat TERPOTONG di bawah tampilan halaman ScreenShelf — hanya tepi atasnya yang terlihat. Judul, isi, warna, dan angkanya TIDAK terverifikasi. Jangan dikarang. Di replika, hanya tepi atas kartu kosong yang ditampilkan (tanpa teks), sebagai penanda bahwa screen berlanjut.

### 7.8 Tab bar bawah (terpotong)
- ADA menurut tag ScreenShelf ("Tab Bar"), tetapi TERPOTONG di tampilan halaman ScreenShelf. Label, ikon, dan item yang aktif TIDAK terverifikasi. Jangan dikarang. Replika tidak menampilkan tab bar dengan isi karangan.

## 8. KOMPONEN & INTERAKSI
- Daftar akun: SEMUA KARTU TAMPIL SEKALIGUS dalam daftar bertumpuk vertikal — bukan accordion, bukan carousel yang diklik, bukan tab yang menyembunyikan kartu lain.
- Tombol "카드" dan "이체": tombol aksi di dalam kartu akun. Model interaksi aslinya (ke mana tombol itu menavigasi) TIDAK teramati — ScreenShelf hanya menampilkan satu screen statis; tidak ada alur yang bisa diklik. Di replika, tombol tidak menavigasi ke mana pun (tidak ada halaman tujuan yang terverifikasi); jangan membuat halaman tujuan karangan.
- Chip "내 계좌": label/chip di baris atas, di samping nama pengguna. Perilaku kliknya tidak teramati.
- Ikon bel dengan titik merah: indikator notifikasi belum dibaca (status dot). Perilaku kliknya tidak teramati.
- Badge "NEW" pada "저금통": label penanda baru. Tidak ada perilaku yang teramati.
- Banner promo: gambar statis + teks. Perilaku kliknya tidak teramati.
- Animasi: tidak ada animasi yang teramati/dicatat di screen ini (tidak ada scramble/glitch, odometer, atau count-up). Saldo tampil statis sebagai angka akhir.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Teks scramble/glitch | load | Tidak ada teks scramble/glitch yang teramati di screen ini; semua teks tampil utuh sebagai teks akhir | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang screen dan amati apakah ada teks yang berubah-ubah saat load |
| 2 | Count-up / odometer saldo ("153,295원", "100,000원", "$ 2") | load | Saldo tampil langsung sebagai angka akhir statis; tidak ada hitungan naik dari 0 yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka screen dan amati apakah angka saldo berhitung naik |
| 3 | Video / gerak banner promo (kucing kartun) | load | Banner tampil sebagai gambar statis + teks; tidak ada video yang terputar di capture | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati banner di aplikasi live apakah gambarnya bergerak/video |
| 4 | Transisi klik tombol "카드" / "이체" | klik | Tombol tampil statis; tujuan navigasi dan transisi pindah layarnya tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ketuk tombol dan amati layar tujuan + transisinya |
| 5 | Efek scroll daftar akun (mis. header menyusut, kartu masuk) | scroll | Daftar vertikal bisa di-scroll (satu kartu terpotong di bawah menandakan konten berlanjut); perilaku scroll persisnya tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll daftar dan amati perubahan header/kartu |
| 6 | Animasi hover / titik merah bel | hover | Titik merah pada bel tampil statis sebagai penanda notifikasi; tidak ada animasi hover yang teramati (aplikasi iOS, sentuh) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tidak berlaku untuk hover di iOS; amati respons ketuk pada bel |

Batas observasi: sumbernya satu capture statis ScreenShelf (22 Nov 2026) — tidak ada sesi live dari screen ini yang diamati, jadi tidak ada gerak yang bisa diklaim terverifikasi; jangan membangun animasi dari tabel ini.
- Efek scroll: screen ini adalah daftar vertikal yang bisa di-scroll (satu kartu lagi terpotong di bawah, menandakan konten berlanjut ke bawah). Perilaku scroll persisnya (mis. header yang menyusut) tidak teramati.
- State komponen: state kosong (no data), loading, error, hover, dan disabled TIDAK teramati di screen ini. State teramati: saldo terisi, titik merah pada bel (ada notifikasi), badge NEW pada 저금통.
- Filter/sort/search: tidak ada di screen ini. Pagination/load more/infinite scroll: tidak ada yang teramati — daftar berlanjut dengan scroll biasa.
- Teks Korea: JANGAN diterjemahkan. "내 계좌", "카드", "이체", "세이프박스", "저금통", "달러박스", "MMF박스" tetap dalam bahasa Korea.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di screen ini.
- Tidak ada transaksi yang dilakukan saat observasi; tidak ada form yang dikirim.
- Satu-satunya "alur" yang tersirat: tombol "이체" (transfer) dan "카드" (card) di kartu akun — tujuan navigasinya tidak teramati dan tidak direplika.

## 10. RESPONSIF
- Screen ini HANYA teramati sebagai SATU SCREEN PORTRAIT aplikasi iOS (format layar ponsel). Tidak ada tampilan desktop/tablet untuk screen ini — screen aplikasi iOS tidak punya versi desktop.
- Ukuran layar persis (model iPhone) tidak terekam. Replika dibangun dengan lebar portrait ponsel (390 px) sebagai pendekatan format layar ponsel.
- Bagian bawah screen (kartu berikutnya + tab bar) TERPOTONG di tampilan halaman ScreenShelf dan BELUM TERVERIFIKASI — jangan ditebak.

## 11. YANG TIDAK ADA
- Tidak ada form apa pun di screen ini (tidak ada form login, pencarian, atau pengiriman uang di screen ini).
- Tidak ada tombol CTA selain "카드" dan "이체" di kartu akun.
- Tidak ada popup, modal, atau banner persetujuan cookie di screen ini.
- Tidak ada harga jual, keranjang, atau checkout — angka yang tampil adalah saldo/data akun, bukan harga beli.
- Tidak ada pagination, "load more", filter/sort/search, video player, audio, peta, penampil 3D, atau embed di screen ini.
- Tidak ada pengalih bahasa di screen ini (screen berbahasa Korea saja); pengalih bahasa 한국어/English hanya ada di situs korporat synthdrivetwo.example, yang BUKAN bagian dari screen ini.
- Tidak ada navigasi situs korporat (소개, 서비스, ESG, 투자정보, 고객센터, 인재영입) di screen ini — itu isi situs korporat, bukan aplikasi.
- Tidak ada footer website, copyright, atau kontak "(주)신스드라이브, CEO 홍길동, 0000-0000" di screen ini — itu footer situs korporat, bukan aplikasi.
- Tidak ada angka pinjaman/investasi yang terekam di screen ini, meskipun deskripsi produk menyebut aplikasi menampilkan "semua akun, pinjaman, dan investasi" — yang terekam hanya kartu-kartu di §7.

## 12. YANG BELUM PASTI
- Gambar detail ScreenShelf untuk screen ini TIDAK TERMUAT (placeholder abu-abu dengan spinner, tetap kosong setelah 6–8 detik). Catatan desain bersandar pada deskripsi/tag ScreenShelf + grid thumbnail + Fase 0 — bukan pada gambar detail yang terbaca penuh. Semua warna, radius, dan bayangan di spesifikasi ini adalah perkiraan dari sumber itu.
- Teks persis banner promo (Korea, tentang manfaat daur ulang): TIDAK terekam verbatim. Jangan dikarang. Perlu dicek ulang di halaman ScreenShelf.
- Nama pengguna persis: sebagian disamarkan dan tidak terekam. Jangan dikarang.
- Apakah "세이프박스 100,000원" dan "저금통 NEW" adalah baris di dalam kartu mint atau baris terpisah di bawah kartu: tidak sepenuhnya ditentukan dari catatan ("di bawahnya" setelah tombol). Replika memakai penempatan di dalam kartu; perlu verifikasi ulang.
- Isi kartu yang terpotong di bawah tampilan halaman ScreenShelf (satu kartu lagi): judul, isi, warna, angka — TIDAK terverifikasi. Jangan dikarang.
- Tab bar bawah: label, ikon, item aktif — TERPOTONG di tampilan halaman ScreenShelf, TIDAK terverifikasi. Jangan dikarang.
- Perilaku klik tombol "카드" / "이체", chip "내 계좌", dan ikon bel: tidak teramati (ScreenShelf hanya menampilkan satu screen statis; tidak ada flow multi-screen tanpa sign-in).
- Angka-angka adalah SNAPSHOT 22 Nov 2026 (saldo 153,295원; 세이프박스 100,000원; 달러박스 $ 2달러 +7원 (0.25%); MMF박스 10,000원) — bukan data live. Di replika, angka ditampilkan apa adanya sebagai snapshot tanggal observasi.
- Warna kartu persis, radius sudut persis, bayangan kartu, dan padding persis: perkiraan visual dari thumbnail — belum terverifikasi dari gambar detail.
- Jumlah notifikasi pada bel (hanya titik merah yang teramati, tanpa angka): tidak terekam.
- Halaman di balik login: screen ini sendiri adalah tampilan setelah login; isi di balik login lain (detail akun, riwayat transaksi) tidak bisa direplikasi dari observasi ini.
- Foto/gambar berhak cipta: ilustrasi kucing kartun pada banner adalah gambar milik SynthDrive Two — tidak bisa disalin mentah; replika memakai pengganti (siluet/gradien) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Situs korporat synthdrivetwo.example TIDAK sama dengan aplikasi — jangan mencampur isi situs korporat (navigasi, hero video, carousel layanan, footer) ke dalam replika screen ini.
