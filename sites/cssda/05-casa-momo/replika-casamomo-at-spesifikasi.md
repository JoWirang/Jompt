# SPESIFIKASI REPLIKA — Rivulet Ceramics Co
# URL: https://rivuletceramicsco.example
# JENIS SITUS: Company profile / landing page dengan booking (apartemen butik di Graz, Austria)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/cssda-research-2026-11-22.md bagian 5 (observasi Fase 1)
# dan ~/workspace/replika-website/cssda-fase-0-batch1-2026-11-22.md bagian 05 (Fase 0).
# Spesifikasi ini didasarkan HANYA pada kedua berkas itu. Yang tidak ada di catatan
# ditulis di §12 (YANG BELUM PASTI) — JANGAN dikarang.

---

## 1. IDENTITAS
- Nama situs: Rivulet Ceramics Co
- URL: https://rivuletceramicsco.example
- JENIS SITUS: Company profile / landing page dengan booking — apartemen butik di Graz, Austria. Bukan toko online, bukan blog, bukan portofolio, bukan SaaS.
- Award: CSS Design Awards Website of the Day 17 Nov 2026; UI 8.33, UX 8.32, Innovation 8.33, judge 8.33; kategori Real Estate; tag Animated, Minimal, Typographic. Oleh Lucas Roßmann, Austria.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page). Tidak ada login, paywall, atau langganan.
- Halaman utama (ditiru dulu): Homepage — https://rivuletceramicsco.example
- Halaman 2: Apartments — https://rivuletceramicsco.example (terverifikasi — mencantumkan 9 apartemen).
- Halaman 3–11: halaman detail apartemen, ditaut dari kartu listing — Boutique 1–4, Loft 1–3, Garden 1, Urban 1 (total 9). URL detail tiap apartemen TIDAK diverifikasi satu per satu.
- Halaman lain yang ada sebagai item nav atas: About, Contact, dan Book Now — URL-nya TIDAK diverifikasi satu per satu.
- Footer: Imprint, Terms, Privacy (URL tidak diverifikasi satu per satu).
- Hierarki: homepage halaman primer; Apartments halaman daftar; halaman detail apartemen halaman anak dari Apartments/kartu listing. Urutan replikasi: Home, lalu Apartments, lalu satu halaman detail apartemen.
- Sifat konten: konten STATIS dengan panel pencarian ketersediaan DINAMIS (ketersediaan dicek lewat panel tanggal/tamu dalam halaman). Tidak ada harga live yang terlihat.
- Bahasa: Inggris saja, tidak ada pengalih bahasa. Tema terang, tanpa toggle gelap/terang. Video: film pendek hero (lihat §7.2) — tidak ada video lain, audio, peta, atau 3D yang diamati. (Catatan konflik: berkas Fase 0 menulis "tanpa video, audio, peta, atau 3D yang diamati" — padahal berkas research mencatat hero adalah film pendek; spesifikasi ini mengikuti research: ada film hero, tidak ada video/audio/peta/3D lain yang diamati. Lihat §12.)

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: cream terang ~#F5EFE3–#F3EDE0 (perkiraan) — tema terang.
- Band hijau-zaitun gelap di bawah hero: hijau-zaitun gelap ~#2E2B1E–#33301F (perkiraan).
- Teks utama: hijau-zaitun gelap/hitam ~#23211A–#1E1D16 (perkiraan).
- Teks sekunder: abu hangat / cokelat-abu ~#7A7668 (perkiraan).
- Aksen: cream ~#F5EFE3 (perkiraan) — dipakai pada teks "Rivulet Ceramics Co" di hero dan tombol "Book Now ↗".
- Fotografi: tone kayu hangat (cokelat kayu, cream, hijau-zaitun) dalam foto apartemen dan film hero.
- Header: pill nav gelap transparan (gelap tembus pandang di atas film hero).

## 4. TIPOGRAFI
- Dua keluarga font:
  1. Display: serif elegan, kontras tinggi, letterspacing lebar, berat regular–medium (teramati). Dipakai untuk "Rivulet Ceramics Co" di hero (huruf kapital semua, sangat besar, cream). Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai serif elegan yang mirip.
  2. Body: sans kecil bersih, berat regular (teramati). Dipakai untuk teks isi, label, menu, dan tombol.
- Tidak ada nama font yang dipublikasikan — jangan karang nama font.
- Radius sudut: membulat/lembut pada komponen (pill nav, tombol "Book Now" membulat). Radius persis kartu dan gambar tidak terekam — lihat §12.
- Bayangan: tidak ada bayangan kasar yang teramati — hangat, tenang, minimal.

## 5. LAYOUT UMUM
- Layout di bawah hero (DOM + scroll): intro, grid apartemen, cerita host, CTA, Philosophy, Recent Reviews, Locations, footer — berurutan dari atas ke bawah (lihat §6).
- Header: satu baris, pill nav gelap transparan — logo kiri, menu tengah, tombol CTA kanan. Perilaku header saat scroll tidak terekam — lihat §12.
- Lebar maksimum container, padding sisi, dan jarak antar-section persis tidak terekam — lihat §12.
- Komponen lembut/membulat (pill nav, tombol Book Now membulat) tanpa bayangan kasar — hangat, tenang, minimal.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header (pill nav, fixed/transparan — posisi persis saat scroll tidak terekam)
2. Hero — film pendek + "Rivulet Ceramics Co" + band hijau-zaitun gelap
3. Intro — "Between quiet minimalism and warm coziness"
4. Grid apartemen — 9 listing
5. Cerita host — "Hi, I'm Moritz"
6. CTA — "Book Your Stay"
7. Philosophy — bernomor 1 Design / 2 Warmth / 3 Vintage
8. Recent Reviews — 6 ulasan + statistik
9. Locations — old town Graz
10. Footer — Menu / Socials / Contact
Halaman Apartments (/apartments): mencantumkan 9 apartemen (urutan section persis di halaman ini tidak terekam — lihat §12).
Halaman detail apartemen (satu halaman, contoh Boutique N°1): isi halaman tidak terekam — lihat §12; hanya nama, ukuran, dan jumlah tamu yang diketahui dari kartu listing.

## 7. PER SECTION
### 7.1 Header / navigasi
- Bentuk: pill nav gelap transparan.
- Kiri: logo "Rivulet Ceramics Co".
- Tengah: menu, berurutan: "APARTMENTS" / "ABOUT" / "CONTACT".
- Kanan: tombol membulat cream "Book Now ↗".
- Tidak ada di header: tidak ada elemen lain yang terekam (pencarian, bahasa, keranjang, hamburger — tidak ada yang tercatat; lihat §12).
- Perilaku saat scroll (fixed? menyusut? hilang?) tidak terekam — lihat §12.

### 7.2 Hero
- Film pendek yang dimulai sebagai frame nyaris-hitam lalu diputar (mobil biru vintage, sepasang kekasih) — kegelapan awal adalah pembuka film, bukan kegagalan.
- Di atas film, teks "Rivulet Ceramics Co" serif elegan cream kontras tinggi (letterspacing lebar) berada di atas band hijau-zaitun gelap.
- Tombol di hero: tidak ada tombol yang terekam di hero selain tombol "Book Now ↗" di header — lihat §12.
- Teks lain di hero (sub-teks, tanggal, statistik): tidak ada yang terekam — lihat §12.
- Loader/preloader: tidak ada yang terekam — lihat §12.

### 7.3 Intro
- Teks (verbatim): "Between quiet minimalism and warm coziness"
- Teks isi lain di section ini tidak terekam — lihat §12.

### 7.4 Grid apartemen (9 listing)
- Pola kartu (satu pola, berlaku untuk kesembilan kartu): foto apartemen, nama apartemen, ukuran (m²) dan jumlah tamu, tag "Free Parking" di sebagian besar kartu, CTA "Book Now ↗" di tiap kartu.
- Isi tiap kartu (verbatim — nama, ukuran, tamu):
  1. Boutique N°1 — 60m² / 3
  2. Boutique N°2 — 45m² / 3
  3. Boutique N°3 — 120m² / 6
  4. Boutique N°4 — 45m² / 4
  5. Loft N°1 — 45m² / 4
  6. Loft N°2 — 60m² / 4
  7. Loft N°3 — 80m² / 5
  8. Garden N°1 — 40m² / 3
  9. Urban N°1 — 40m² / 2
- Tag "Free Parking": ada di sebagian besar kartu — kartu mana saja yang membawa tag ini TIDAK terekam satu per satu; jangan dikarang (lihat §12).
- Format persis ukuran/tamu di kartu (mis. pemisah antara ukuran dan tamu, ikon, atau kata "guests") tidak terekam — lihat §12.
- Foto tiap apartemen: isinya tidak dideskripsikan satu per satu dalam catatan — lihat §12.
- Jumlah kolom grid tidak terekam — lihat §12.

### 7.5 Cerita host
- Judul (verbatim): "Hi, I'm Moritz"
- Bentuk: blok teks kata-per-kata, yaitu copy scroll-reveal (teks muncul kata demi kata saat scroll).
- Isi teks cerita host TIDAK terekam verbatim — lihat §12.

### 7.6 CTA — "Book Your Stay"
- Teks (verbatim): "Book Your Stay"
- Teks isi, tombol, dan tautan di section ini tidak terekam — lihat §12.

### 7.7 Philosophy
- Penomoran: 1 Design / 2 Warmth / 3 Vintage.
- Teks (verbatim): "A little vintage, a little soul"
- Deskripsi di bawah tiap nomor (Design, Warmth, Vintage) tidak terekam — lihat §12.
- Hubungan persis antara frasa "A little vintage, a little soul" dan ketiga nomor (judul section? deskripsi nomor 3?) tidak terekam — lihat §12.

### 7.8 Recent Reviews
- Judul (verbatim): "Recent Reviews"
- Jumlah ulasan: 6 ulasan.
- Statistik (verbatim): 1221 verified reviews, 9.8/10 di Booking.com, 4.91 di Airbnb.
- Isi tiap ulasan (teks, nama pengulas, tanggal, skor per ulasan) TIDAK terekam — lihat §12.
- Format persis tampilan statistik tidak terekam — lihat §12.

### 7.9 Locations
- Section Locations (old town Graz).
- Judul persis, teks isi, dan daftar lokasi TIDAK terekam — lihat §12.
- Tidak ada peta yang diamati di section ini.

### 7.10 Footer
- Kolom: Menu / Socials / Contact.
- Kontak (verbatim): hello@rivuletceramicsco.example, +43 664 1999605.
- Baris copyright (verbatim): "© 2026 Rivulet Ceramics Co"
- Kredit (verbatim): "Made by Nexene"
- Tautan legal footer: Imprint, Terms, Privacy.
- Isi tiap kolom (tautan Menu apa saja, akun Socials apa saja, alamat Contact selain email/telepon) tidak terekam satu per satu — lihat §12.
- Href mailto:/tel: untuk email dan telepon tidak terekam — lihat §12.

### 7.11 Halaman Apartments (/apartments)
- Mencantumkan 9 apartemen (sama seperti §7.4).
- Judul halaman, teks intro, dan urutan section di halaman ini tidak terekam — lihat §12.

### 7.12 Halaman detail apartemen (contoh: Boutique N°1)
- Diketahui dari kartu listing: nama "Boutique N°1", ukuran 60m², tamu 3.
- Deskripsi, foto, fasilitas, harga, dan panel booking halaman detail TIDAK terekam — lihat §12.

## 8. KOMPONEN & INTERAKSI
- Film hero: diputar (film pendek); frame awal nyaris-hitam adalah pembuka film. Kontrol video (play/pause/mute) tidak terekam — lihat §12.
- Cerita host "Hi, I'm Moritz": teks kata-per-kata (scroll-reveal) — teks muncul kata demi kata saat scroll ke dalam viewport. Teks akhirnya adalah teks normal yang bisa dibaca (bukan scramble).
- Panel pencarian ketersediaan: ketersediaan dicek lewat panel tanggal/tamu dalam halaman (dinamis). Field, label, placeholder, dan perilaku panel persisnya tidak terekam — lihat §12.
- Kartu apartemen: tiap kartu menaut ke halaman detail apartemen; tiap kartu punya CTA "Book Now ↗".
- Animasi lain (hover, animasi masuk section, animasi angka) tidak terekam — lihat §12.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 5 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Preloader "Rivulet Ceramics Co" | load | Layar near-black dengan serif krem raksasa "Rivulet Ceramics Co"; "Rivulet Ceramics Co" terang dan "Rivulet Ceramics Co" lebih redup (tampilan fade-in bertahap); halaman utama terlihat setelah tunggu 6 detik (waktu load persis tidak tercatat) | tidak tercatat | Terverifikasi (inspeksi 23 Nov) |
| 2 | Film hero diputar | auto | Film pendek hero main saat diam — frame berubah selama 5 detik (mobil vintage biru / pria berbaju gelap → tampilan lebih dekat atap mobil, pria berbaju putih, wanita terlihat lewat jendela); berlabel "Short film of a Rivulet Ceramics Co designer apartment: warm interiors, vintage furniture and natural light"; riset: frame awal nyaris-hitam adalah pembuka film | tidak tercatat | Terverifikasi (inspeksi 23 Nov; riset) |
| 3 | Brightening kata-per-kata kalimat intro | scroll | Kalimat intro "Between quiet minimalism and warm coziness a space emerges where you can arrive, breathe and let go." menjadi terang kata per kata saat scroll — kata atas krem terang, kata bawah makin redup/abu | tidak tercatat | Terverifikasi (inspeksi 23 Nov) |
| 4 | Hover kartu apartemen — pill "Apartment Details ↗" | hover | Hover kartu "Boutique N°2" menampilkan pill hitam "Apartment Details ↗" di kursor di atas gambar | tidak tercatat | Terverifikasi (inspeksi 23 Nov) |
| 5 | Panel pencarian ketersediaan | klik | Ketersediaan dicek lewat panel tanggal/tamu dalam halaman (dinamis); field, label, placeholder, dan perilaku panel persisnya tidak terekam | tidak tercatat | Terverifikasi (sumber: Fase 0; tidak teramati ulang di sesi 23 Nov) |
| 6 | Teks kata-per-kata "Hi, I'm Moritz" (scroll-reveal cerita host) | scroll | Klaim lama: teks cerita host muncul kata demi kata saat scroll — TIDAK terverifikasi di observasi: brightening kata-per-kata yang teramati live ada pada kalimat intro (baris 3), bukan pada cerita host; perilaku animasi cerita host tidak teramati di sesi 23 Nov | tidak tercatat | TIDAK terverifikasi di observasi — brightening kata-per-kata teramati pada kalimat intro, bukan pada cerita host; perlu observasi ulang: amati apakah cerita host punya reveal kata-per-kata |
| 7 | Kontrol film hero (play/pause/mute) | klik | Kontrol video tidak teramati di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: catat kontrol play/pause/mute film hero |
| 8 | Transisi halaman detail apartemen (klik kartu) | klik | Klik kartu apartemen tidak dites di sesi ini, jadi transisi ke halaman detail tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik kartu apartemen dan catat transisi ke halaman detail |
| 9 | Perilaku klik "Book Now" / "Book Your Stay" | klik | "Book Now" / "Book Your Stay" tidak diklik di sesi ini (booking) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Book Now" / "Book Your Stay" dan catat tujuannya |
| 10 | Auto-advance "Recent Reviews" | auto | Section "Recent Reviews" ada di data halaman (6 ulasan, 5.00/5, "1,221 Verified reviews", "9.8 / 10 Booking.com", "4.91 Airbnb.com", pengulas Jiyeon, Gary, Abishek, Monika, Heike) tetapi tidak tercapai secara visual di sesi ini, jadi apakah ulasan auto-advance tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll ke "Recent Reviews" dan amati apakah ulasan berganti otomatis |
| 11 | Animasi masuk section (selain brightening intro) | scroll | Tidak ada animasi masuk section lain yang teramati di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll dan catat apakah section muncul bertahap |
| 12 | Animasi angka (statistik ulasan) | load | Tidak ada animasi angka yang teramati di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: cek apakah ada angka yang menghitung naik (mis. statistik ulasan) |
- State komponen: loading/empty/error/hover/aktif/nonaktif tidak terekam — lihat §12.
- Filter/sort/pencarian selain panel ketersediaan, pagination, "load more", infinite scroll: tidak ada yang terekam — lihat §12.
## 9. ALUR (jika ada)
- Alur booking: ketersediaan dicek lewat panel tanggal/tamu dalam halaman. Langkah-langkah persis (pilih tanggal → pilih tamu → hasil → booking) tidak terekam — lihat §12.
- Tidak ada alur keranjang/checkout yang terekam. Tidak ada transaksi yang diselesaikan saat observasi.
- Navigasi: klik kartu apartemen → halaman detail; klik "Book Now ↗" → (tujuan tidak terekam — lihat §12); klik menu → halaman terkait.

## 10. RESPONSIF
- Ukuran layar observasi (desktop/tablet/mobile) tidak terekam dalam catatan — perilaku per ukuran layar BELUM TERVERIFIKASI. Jangan asumsikan layout mobile dari layout desktop.
- Menu hamburger di mobile: tidak terekam — lihat §12.

## 11. YANG TIDAK ADA
- Tidak ada harga live yang terlihat.
- Tidak ada toggle gelap/terang.
- Tidak ada pengalih bahasa (Inggris saja).
- Tidak ada video (selain film hero), audio, peta, atau 3D yang diamati.
- Tidak ada login/paywall.
- Tidak ada popup, banner cookie, atau newsletter yang terekam dalam catatan.
- Tidak ada form kontak yang terekam dalam catatan.
- (Catatan: daftar ini hanya mencakup yang dinyatakan tidak ada/tidak diamati dalam berkas sumber; hal lain yang tidak disebut di berkas sumber masuk §12, bukan ke sini.)

## 12. YANG BELUM PASTI
- URL About, Contact, dan Book Now — tidak diverifikasi satu per satu (hanya item nav atas).
- URL halaman detail tiap apartemen (Boutique 1–4, Loft 1–3, Garden 1, Urban 1) — tidak diverifikasi satu per satu.
- URL footer Imprint, Terms, Privacy — tidak diverifikasi satu per satu.
- Isi teks cerita host "Hi, I'm Moritz" — tidak terekam verbatim.
- Deskripsi Philosophy di bawah nomor 1 Design / 2 Warmth / 3 Vintage — tidak terekam; hubungan persis frasa "A little vintage, a little soul" dengan ketiga nomor tidak terekam.
- Isi 6 ulasan di "Recent Reviews" (teks, nama, tanggal, skor per ulasan) — tidak terekam; format persis tampilan statistik (1221 verified reviews, 9.8/10 Booking.com, 4.91 Airbnb) tidak terekam.
- Judul persis, teks isi, dan daftar di section Locations (old town Graz) — tidak terekam.
- Teks isi intro selain "Between quiet minimalism and warm coziness" — tidak terekam.
- Teks isi, tombol, dan tautan di CTA "Book Your Stay" — tidak terekam.
- Isi tiap kolom footer (tautan Menu, akun Socials, alamat Contact) — tidak terekam satu per satu; href mailto:/tel: tidak terekam.
- Kartu mana saja yang membawa tag "Free Parking" — hanya diketahui "di sebagian besar" kartu; penugasan per kartu tidak terekam.
- Format persis ukuran/tamu di kartu (pemisah, ikon, kata "guests") — tidak terekam.
- Foto tiap apartemen — isinya tidak dideskripsikan satu per satu dalam catatan.
- Jumlah kolom grid apartemen — tidak terekam.
- Judul halaman, teks intro, dan urutan section halaman /apartments — tidak terekam.
- Isi halaman detail apartemen (deskripsi, foto, fasilitas, harga, panel booking) — tidak terekam.
- Field, label, placeholder, dan perilaku panel pencarian ketersediaan (tanggal/tamu) — tidak terekam; langkah alur booking persis — tidak terekam; tujuan tautan "Book Now ↗" — tidak terekam.
- Loader/preloader — tidak ada yang terekam (tidak dinyatakan ada maupun tidak ada).
- Teks lain di hero (sub-teks, tanggal, statistik) dan tombol di hero — tidak terekam.
- Kontrol film hero (play/pause/mute) — tidak terekam.
- Perilaku header saat scroll; elemen header lain (pencarian, bahasa, keranjang, hamburger) — tidak terekam.
- Radius sudut persis kartu/gambar; lebar maksimum container; padding sisi; jarak antar-section — tidak terekam.
- Animasi hover/masuk section/angka; state loading/empty/error/hover/aktif/nonaktif — tidak terekam.
- Ukuran layar observasi; layout tablet/mobile; menu hamburger mobile — belum terverifikasi.
- Konflik catatan Fase 0 vs research: Fase 0 menulis "tanpa video, audio, peta, atau 3D yang diamati", sementara research mencatat hero adalah film pendek. Spesifikasi ini mengikuti research (ada film hero; tidak ada video/audio/peta/3D lain yang diamati).
- Konflik observasi 23 Nov (§8A baris 6): brightening kata-per-kata teramati live pada kalimat intro, BUKAN pada cerita host "Hi, I'm Moritz" — klaim lama bahwa cerita host adalah scroll-reveal kata-per-kata TIDAK terverifikasi di observasi; perilaku animasi cerita host perlu observasi ulang.
- Kalimat intro lengkap terverifikasi live 23 Nov: "Between quiet minimalism and warm coziness a space emerges where you can arrive, breathe and let go." — spesifikasi lama hanya mencatat "Between quiet minimalism and warm coziness".
- Preloader terverifikasi live 23 Nov: serif krem raksasa "Rivulet Ceramics Co" di near-black, "Rivulet Ceramics Co" terang, "Rivulet Ceramics Co" lebih redup — spesifikasi lama menulis loader "tidak ada yang terekam".
- Grid apartemen live adalah grid gambar dua kolom (teramati 23 Nov) — spesifikasi lama menulis jumlah kolom tidak terekam; replika memakai grid 3 kolom (lihat laporan item 20).
- Statistik ulasan live: "1,221 Verified reviews" (dengan koma), "9.8 / 10 Booking.com", "4.91 Airbnb.com", skor keseluruhan 5.00/5, 6 ulasan dengan pengulas Jiyeon, Gary, Abishek, Monika, Heike (hanya 5 nama tercatat di data halaman) — spesifikasi lama menulis "1221 verified reviews" dan "9.8/10" tanpa koma/spasi dan tanpa skor 5.00/5.
- Hover pill hitam "Apartment Details ↗" di kursor terverifikasi live 23 Nov (pada kartu "Boutique N°2") — spesifikasi lama tidak mencatat animasi hover apa pun.
- "Book Now" / "Book Your Stay" dan klik kartu apartemen tidak diklik di sesi 23 Nov — transisi halaman detail dan tujuan booking tetap belum teramati.
- "Recent Reviews" tidak tercapai secara visual di sesi 23 Nov — apakah ulasan auto-advance belum teramati; section ini ADA di data halaman, bukan tidak ada.
- Tidak ada menu, carousel, accordion, atau modal yang teramati di sesi 23 Nov — "tidak teramati" berarti tidak terlihat di sesi ini, bukan berarti tidak ada.
- Foto/film berhak cipta: foto apartemen dan film hero tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (gradien/foto pengganti) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Halaman di balik login/paywall: tidak ada.
- Konten dinamis: panel ketersediaan adalah dinamis di situs asli; di replika, bangun sebagai panel statis dengan field tanggal/tamu sesuai yang teramati (panel ada; label persisnya tidak terekam) dan catat di laporan verifikasi bahwa nilainya adalah snapshot/placeholder, bukan live.
