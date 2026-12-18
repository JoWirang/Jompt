# PROMPT FINAL — REPLIKA 1:1 Rivulet Ceramics Co (rivuletceramicsco.example)
# URL: https://rivuletceramicsco.example
# JENIS SITUS: Company profile / landing page dengan booking (apartemen butik di Graz, Austria)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL. Spesifikasi lengkap:
# replika-casamomo-at-spesifikasi.md. Laporan perbedaan:
# replika-casamomo-at-laporan-beda.md. Replika hasil build:
# casamomo-at/index.html (+ apartments.html, boutique-1.html).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Rivulet Ceramics Co (https://rivuletceramicsco.example) agar SAMA PERSIS 1:1 dengan situs aslinya —
tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah,
mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. Teks yang aslinya huruf kapital semua tetap huruf kapital semua.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Situs ini menulis "Boutique N°1" — tulis "Boutique N°1",
  jangan "Boutique No. 1". Ukuran ditulis "60m²" — jangan jadi "60 m2" atau "60 sqm".
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "9.8/10" jangan jadi "9.8". "1221 verified reviews"
  jangan jadi "1,221". "© 2026 Rivulet Ceramics Co" jangan jadi "© 2025".
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi.
- JANGAN UBAH MODEL INTERAKSI. Cerita host "Hi, I'm Moritz" aslinya teks kata-per-kata
  (scroll-reveal) — jangan dibuat teks statis sekaligus, jangan dibuat scramble.
  Kartu apartemen aslinya menaut ke halaman detail — jangan dibuat tanpa tautan.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page: Home + Apartments +
  halaman detail apartemen; jangan jadikan satu halaman panjang, jangan tambah halaman.
- JANGAN PINDAH ELEMEN. Statistik review (1221, 9.8/10, 4.91) aslinya di section
  "Recent Reviews" — tetap di sana, bukan di footer atau di hero.
- JANGAN UBAH BERAT FONT. Serif display aslinya elegan regular–medium — jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Film hero aslinya diputar — jangan diganti gambar diam
  tanpa mencatatnya; teks scroll-reveal harus berakhir menjadi teks normal yang bisa dibaca.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Foto/film asli berhak cipta — gunakan mockup atau gambar generated dengan komposisi, mood warna, dan subjek umum serupa.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI. Isi yang tidak terekam
  ditandai "[…not captured…]", bukan diisi karangan.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Rivulet Ceramics Co — https://rivuletceramicsco.example — Company profile / landing page dengan booking
(apartemen butik di Graz, Austria). CSSDA Website of the Day 17 Nov 2026; UI 8.33,
UX 8.32, Innovation 8.33, judge 8.33; kategori Real Estate; tag Animated, Minimal,
Typographic. Oleh Lucas Roßmann, Austria.

## 2. PETA SITUS
Multi-page. Tidak ada login/paywall/langganan.
- Homepage — https://rivuletceramicsco.example
- Apartments — https://rivuletceramicsco.example (terverifikasi — mencantumkan 9 apartemen)
- Halaman detail apartemen (9): Boutique 1–4, Loft 1–3, Garden 1, Urban 1 — ditaut dari
  kartu listing; URL detail tidak diverifikasi satu per satu.
- About, Contact, dan Book Now adalah item nav atas (URL tidak diverifikasi satu per satu).
- Footer: Imprint, Terms, Privacy (URL tidak diverifikasi satu per satu).
- Konten STATIS dengan panel pencarian ketersediaan DINAMIS (tanggal/tamu dalam halaman).
  Tidak ada harga live yang terlihat. Inggris saja, tema terang, tanpa toggle gelap/terang.
  Video: film pendek hero — tidak ada video lain, audio, peta, atau 3D yang diamati.

## 3. PALET WARNA (perkiraan visual)
Latar cream terang ~#F5EFE3–#F3EDE0; band hijau-zaitun gelap ~#2E2B1E–#33301F; teks utama
hijau-zaitun gelap/hitam ~#23211A–#1E1D16; teks sekunder abu hangat ~#7A7668; aksen cream
~#F5EFE3 (teks "Rivulet Ceramics Co" di hero, tombol "Book Now ↗"); fotografi tone kayu hangat.
Header: pill nav gelap transparan.

## 4. TIPOGRAFI
Dua keluarga: (1) Display serif elegan, kontras tinggi, letterspacing lebar, berat
regular–medium — untuk "Rivulet Ceramics Co" di hero (kapital semua, sangat besar, cream).
(2) Body sans kecil bersih, berat regular — untuk teks isi, label, menu, tombol.
Tidak ada nama font yang dipublikasikan — jangan karang nama font. Radius sudut:
membulat/lembut pada komponen (pill nav, tombol "Book Now" membulat). Tanpa bayangan kasar.

## 5. LAYOUT UMUM
Urutan di bawah hero (DOM + scroll): intro, grid apartemen, cerita host, CTA, Philosophy,
Recent Reviews, Locations, footer. Header satu baris, pill nav gelap transparan — logo
kiri, menu tengah, tombol CTA kanan. Komponen lembut/membulat tanpa bayangan kasar —
hangat, tenang, minimal.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header (pill nav) → Hero (film + "Rivulet Ceramics Co" + band hijau-zaitun gelap) → Intro
("Between quiet minimalism and warm coziness") → Grid apartemen (9 listing) → Cerita host
("Hi, I'm Moritz") → CTA ("Book Your Stay") → Philosophy (1 Design / 2 Warmth / 3 Vintage)
→ Recent Reviews (6 ulasan + statistik) → Locations (old town Graz) → Footer
(Menu / Socials / Contact).

## 7. PER SECTION (teks verbatim)
### Header
Pill nav gelap transparan. Kiri: logo "Rivulet Ceramics Co". Tengah: menu "APARTMENTS" / "ABOUT" /
"CONTACT" (berurutan). Kanan: tombol membulat cream "Book Now ↗".

### Hero
Film pendek yang dimulai sebagai frame nyaris-hitam lalu diputar (mobil biru vintage,
sepasang kekasih) — kegelapan awal adalah pembuka film, bukan kegagalan. Di atas film,
"Rivulet Ceramics Co" serif elegan cream kontras tinggi (letterspacing lebar) berada di atas band
hijau-zaitun gelap.

### Intro
Teks (verbatim): "Between quiet minimalism and warm coziness". Teks isi lain tidak terekam.

### Grid apartemen (9 listing)
Pola kartu: foto apartemen, nama, ukuran (m²) dan jumlah tamu, tag "Free Parking" di
sebagian besar kartu, CTA "Book Now ↗" di tiap kartu. Isi tiap kartu (verbatim):
Boutique N°1 — 60m² / 3; Boutique N°2 — 45m² / 3; Boutique N°3 — 120m² / 6;
Boutique N°4 — 45m² / 4; Loft N°1 — 45m² / 4; Loft N°2 — 60m² / 4;
Loft N°3 — 80m² / 5; Garden N°1 — 40m² / 3; Urban N°1 — 40m² / 2.
Kartu mana saja yang membawa tag "Free Parking" TIDAK terekam satu per satu — jangan dikarang.

### Cerita host
Judul (verbatim): "Hi, I'm Moritz". Bentuk: blok teks kata-per-kata, yaitu copy
scroll-reveal (teks muncul kata demi kata saat scroll). Isi teks cerita TIDAK terekam verbatim.

### CTA
Teks (verbatim): "Book Your Stay". Isi, tombol, dan tautan di section ini tidak terekam.

### Philosophy
Penomoran: 1 Design / 2 Warmth / 3 Vintage. Teks (verbatim): "A little vintage, a little soul".
Deskripsi di bawah tiap nomor tidak terekam.

### Recent Reviews
Judul (verbatim): "Recent Reviews". Jumlah ulasan: 6. Statistik (verbatim): 1221 verified
reviews, 9.8/10 di Booking.com, 4.91 di Airbnb. Isi tiap ulasan TIDAK terekam.

### Locations
Section Locations (old town Graz). Judul persis, teks isi, dan daftar lokasi TIDAK terekam.
Tidak ada peta yang diamati.

### Footer
Kolom: Menu / Socials / Contact. Kontak (verbatim): hello@rivuletceramicsco.example, +43 664 1999605.
Baris copyright (verbatim): "© 2026 Rivulet Ceramics Co". Kredit (verbatim): "Made by Nexene".
Tautan legal footer: Imprint, Terms, Privacy.

### Halaman Apartments (/apartments)
Mencantumkan 9 apartemen (sama seperti grid di atas). Judul halaman, teks intro, dan urutan
section di halaman ini tidak terekam.

### Halaman detail apartemen (contoh: Boutique N°1)
Diketahui dari kartu listing: nama "Boutique N°1", ukuran 60m², tamu 3. Deskripsi, foto,
fasilitas, harga, dan panel booking TIDAK terekam.

## 8. KOMPONEN & INTERAKSI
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
- Kartu apartemen: tiap kartu menaut ke halaman detail apartemen; tiap kartu punya CTA "Book Now ↗".
- State komponen, animasi hover/masuk section, filter/sort, pagination: tidak terekam.

## 9. ALUR
Alur booking: ketersediaan dicek lewat panel tanggal/tamu dalam halaman. Langkah-langkah
persis tidak terekam. Tidak ada alur keranjang/checkout yang terekam. Navigasi: klik kartu
apartemen → halaman detail; klik "Book Now ↗" → (tujuan tidak terekam); klik menu → halaman terkait.

## 10. RESPONSIF
Ukuran layar observasi tidak terekam — perilaku per ukuran layar BELUM TERVERIFIKASI.
Jangan asumsikan layout mobile dari layout desktop.

## 11. YANG TIDAK ADA
Tidak ada harga live yang terlihat; tidak ada toggle gelap/terang; tidak ada pengalih bahasa
(Inggris saja); tidak ada video (selain film hero), audio, peta, atau 3D yang diamati;
tidak ada login/paywall; tidak ada popup, banner cookie, atau newsletter yang terekam;
tidak ada form kontak yang terekam.

## 12. YANG BELUM PASTI
- URL About, Contact, Book Now; URL halaman detail tiap apartemen; URL footer Imprint,
  Terms, Privacy — tidak diverifikasi satu per satu.
- Isi teks cerita host "Hi, I'm Moritz" — tidak terekam verbatim.
- Deskripsi Philosophy di bawah 1 Design / 2 Warmth / 3 Vintage; hubungan persis frasa
  "A little vintage, a little soul" dengan ketiga nomor — tidak terekam.
- Isi 6 ulasan (teks, nama, tanggal, skor per ulasan); format persis tampilan statistik —
  tidak terekam.
- Judul persis, teks isi, dan daftar section Locations — tidak terekam.
- Teks isi intro selain "Between quiet minimalism and warm coziness" — tidak terekam.
- Isi, tombol, dan tautan CTA "Book Your Stay" — tidak terekam.
- Isi tiap kolom footer; href mailto:/tel: — tidak terekam.
- Kartu mana saja yang membawa tag "Free Parking" — hanya diketahui "di sebagian besar" kartu.
- Format persis ukuran/tamu di kartu; foto tiap apartemen; jumlah kolom grid — tidak terekam.
- Judul, intro, dan urutan section halaman /apartments — tidak terekam.
- Isi halaman detail apartemen (deskripsi, foto, fasilitas, harga, panel booking) — tidak terekam.
- Field, label, placeholder, dan perilaku panel ketersediaan; langkah alur booking persis;
  tujuan tautan "Book Now ↗" — tidak terekam.
- Loader/preloader; teks lain dan tombol di hero; kontrol film hero; perilaku header saat
  scroll; elemen header lain; radius sudut persis kartu/gambar; lebar container; padding;
  jarak antar-section; animasi hover/masuk; state komponen; layout tablet/mobile — tidak
  terekam / belum terverifikasi.
- Konflik catatan: berkas Fase 0 menulis "tanpa video, audio, peta, atau 3D yang diamati",
  sementara research mencatat hero adalah film pendek. Prompt ini mengikuti research
  (ada film hero; tidak ada video/audio/peta/3D lain yang diamati).
- Konflik observasi 23 Nov (§8A baris 6): brightening kata-per-kata teramati live pada kalimat
  intro, BUKAN pada cerita host "Hi, I'm Moritz" — klaim lama bahwa cerita host adalah
  scroll-reveal kata-per-kata TIDAK terverifikasi di observasi; perilaku animasi cerita host
  perlu observasi ulang.
- Kalimat intro lengkap terverifikasi live 23 Nov: "Between quiet minimalism and warm coziness
  a space emerges where you can arrive, breathe and let go." — spesifikasi lama hanya mencatat
  "Between quiet minimalism and warm coziness".
- Preloader terverifikasi live 23 Nov: serif krem raksasa "Rivulet Ceramics Co" di near-black, "Rivulet Ceramics Co"
  terang, "Rivulet Ceramics Co" lebih redup — spesifikasi lama menulis loader "tidak ada yang terekam".
- Grid apartemen live adalah grid gambar dua kolom (teramati 23 Nov) — spesifikasi lama menulis
  jumlah kolom tidak terekam; replika memakai grid 3 kolom (lihat laporan item 20).
- Statistik ulasan live: "1,221 Verified reviews" (dengan koma), "9.8 / 10 Booking.com",
  "4.91 Airbnb.com", skor keseluruhan 5.00/5, 6 ulasan dengan pengulas Jiyeon, Gary, Abishek,
  Monika, Heike (hanya 5 nama tercatat di data halaman) — spesifikasi lama menulis "1221
  verified reviews" dan "9.8/10" tanpa koma/spasi dan tanpa skor 5.00/5.
- Hover pill hitam "Apartment Details ↗" di kursor terverifikasi live 23 Nov (pada kartu
  "Boutique N°2") — spesifikasi lama tidak mencatat animasi hover apa pun.
- "Book Now" / "Book Your Stay" dan klik kartu apartemen tidak diklik di sesi 23 Nov —
  transisi halaman detail dan tujuan booking tetap belum teramati.
- "Recent Reviews" tidak tercapai secara visual di sesi 23 Nov — apakah ulasan auto-advance
  belum teramati; section ini ADA di data halaman, bukan tidak ada.
- Tidak ada menu, carousel, accordion, atau modal yang teramati di sesi 23 Nov — "tidak
  teramati" berarti tidak terlihat di sesi ini, bukan berarti tidak ada.
- Foto/film berhak cipta: tidak bisa disalin mentah — pakai pengganti paling mirip dan catat
  sebagai perbedaan.
- Panel ketersediaan adalah dinamis di situs asli; di replika bangun sebagai panel statis
  dan catat bahwa nilainya placeholder, bukan live.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.
- Homepage: index.html — urutan section sesuai §6, header pill nav, hero film (stand-in gradien),
  grid 9 apartemen, cerita host dengan reveal kata-per-kata, CTA, Philosophy, Recent Reviews,
  Locations, footer.
- Halaman Apartments: apartments.html — 9 kartu listing yang sama, header/footer sama.
- Satu halaman detail apartemen: boutique-1.html — "Boutique N°1", "60m² / 3", stand-in foto,
  dan marker "[…not captured…]" untuk deskripsi/fasilitas/panel booking yang tidak terekam.
- Halaman yang isinya tidak terekam hanya berisi marker, bukan teks karangan.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Film hero diganti stand-in (gradien) dan dicatat sebagai perbedaan di laporan verifikasi.
- Tag "Free Parking" TIDAK ditebak penugasannya per kartu — catat sebagai perbedaan.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-casamomo-at-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-casamomo-at-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-casamomo-at-final.md` — file ini.
4. Replika hasil build: `casamomo-at/index.html`, `casamomo-at/apartments.html`, `casamomo-at/boutique-1.html`.
