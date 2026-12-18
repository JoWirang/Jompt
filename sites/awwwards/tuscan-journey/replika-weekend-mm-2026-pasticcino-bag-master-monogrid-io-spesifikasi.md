# Spesifikasi Replika 1:1 — Solstice Works Co (solsticeworksco.example)

- **Nomor gabungan:** 215 (DPS #15, Awwwards)
- **URL:** https://solsticeworksco.example (redirect ke /en/)
- **Judul tab (intro):** "Intro | Pasticcino Bag World Tour 2026"
- **Sumber:** laporan inspeksi batch 03 DPS, observasi ulang live browser Env 2, 27 Nov 2026, 08:10–08:23 Makkah, viewport desktop. Intro dan Chapter 01 dimuat 2× (load awal + reload). Di Env 1 situs ini mentok di loading ("Loading assets... 0%") setelah dua kali muat; di Env 2 situs TERBUKA penuh — spesifikasi ini memakai observasi Env 2 sebagai dasar.
- **Status:** hidup, dapat diobservasi penuh di Env 2 (intro + dialog registrasi + Chapter 01). Chapter 02 dan 03 terkunci — isinya tidak dapat diobservasi dan tidak dikarang.

## 1. Identitas situs

Solstice Works Co adalah pengalaman interaktif bergaya buku cerita untuk "Pasticcino Bag World Tour 2026" (Weekend Max Mara): perjalanan kereta melewati pedesaan Solstice Works Co dengan tiga chapter. Hanya Chapter 01 ("The Archive of Textiles") yang dapat dijelajahi; Chapter 02 dan 03 terkunci. Pengalaman dimulai dari layar intro berbentuk tiket, lalu adegan intro di gerbong kereta, lalu dialog registrasi (dilewati dengan "SKIP >"), lalu Chapter 01.

## 2. Struktur intro (atas ke bawah)

### 2.1 Loading

- Layar loading hijau zaitun solid tanpa teks terlihat; konten halaman hanya elemen status "Loading experience". Teks "Loading assets... 0%" yang dilaporkan dari Env 1 TIDAK terlihat di Env 2.
- Load 1: intro terlihat setelah tunggu 45 detik. Load 2 (reload): layar loading hijau zaitun yang sama ("Loading experience"); intro terlihat setelah tunggu 45 detik. Kedua load selesai dalam 45 detik (batas atas, bukan angka pasti).

### 2.2 Layar intro

- Latar: gerbong kereta bergambar dengan tirai garis krem-hijau, jendela menampilkan pedesaan Solstice Works Co, koper dan tas Pasticcino garis hijau-putih.
- Tengah, panel bentuk tiket hijau zaitun: "THE" / "Solstice Works Co" / "Solstice Works Co" — "Explore every chapter and receive a special gift." — tombol bentuk tiket krem "Start now".
- Tengah bawah, ikon headphone: "Activate sound for a better experience."
- Kiri bawah, tombol kayu bundar: "Disable sound".

### 2.3 Adegan intro (setelah klik "Start now")

- Kiri atas: "PASTICCINO WEEKEND" × "WORLD TOUR ITALIAN ROOTS".
- Teks tengah bawah: "A Solstice Works Co, three stops. Get ready to discover where the Pasticcino Bag World Tour Italian Roots Solstice Works Co."
- Tengah bawah: "SKIP INTRO >".
- Setelah sekitar 10 detik adegan maju sendiri ke dialog registrasi (perkiraan pengamatan, bukan pengukuran jam).

### 2.4 Dialog registrasi (tidak diisi)

- "BECOME A WEEKENDER!" — "Register now and claim your special gift after completing your Solstice Works Co."
- Field: "Name", "Surname", "email", "Phone (Optional)", "Date of birth (Optional)".
- "Do you want to receive exclusive updates about Max Mara and the Pasticcino Bag World Tour?" — "Yes" / "No".
- Teks persetujuan privasi (terpotong di tampilan tool — disalin sampai titik potong, tidak dilengkapi): "By ticking the box, I agree that Weekend Max Mara, as data controller, processes my personal data for the following purposes: a) To share the activities related to the Pasticcino Bag World Tour Italian Roots and to send me updates on the products featured and related initiatives and to receive Max Mara and Weekend Max Mara communications, including invitations to events and market research. b) To share the activities related to the Pasticcino Bag World Tour Italian Roots and to receive personalised communications tailored to my tastes and preferences based on my profile (if the data I provide allows it)." [terpotong di tampilan tool]
- Tombol: "Receive now!" (disabled) dan "SKIP >". Dipakai "SKIP >" dan tidak ada yang diisi.

## 3. Warna (kata-kata saja, tanpa kode warna)

Hijau zaitun, krem dan cokelat-merah terakota, dengan kontrol kayu hijau gelap dan cokelat keemasan; ilustrasi bergaya buku cerita di seluruh pengalaman; border pola scallop krem dan cokelat; panel tiket hijau zaitun dengan tombol krem.

## 4. Tipografi (kata-kata saja, tanpa nama font)

Huruf sans-serif kapital kecil untuk heading dan tombol; huruf serif miring untuk judul chapter; teks subtitle kecil di kanan bawah adegan chapter.

## 5. Loading

Lihat §2.1. Loader dipercepat secara wajar di build (dicatat di laporan beda) — situs asli membutuhkan 45 detik sampai intro terlihat di Env 2.

## 6. Interaksi

- Hover "Start now" 2×: tidak ada perubahan terlihat pada tombol (BELUM TERAMATI sebagai animasi).
- Klik "Start now": memutar adegan intro di gerbong kereta; adegan maju sendiri setelah sekitar 10 detik (perkiraan pengamatan) atau lewat "SKIP INTRO >".
- Dialog registrasi: tidak diisi; "SKIP >" dipakai untuk lanjut. Tombol "Receive now!" disabled.
- Chapter 01: klik "EXPLORE >" zoom/pan kamera masuk ke rak kain; panel informasi menggeser masuk dari tepi kiri; menu utama terbuka sebagai tiga kartu chapter bertumpuk, sedikit miring, seperti kertas.
- Suara tidak pernah dinyalakan; kontrol suara ("Disable sound", "Play audio", "Pause audio") tidak diuji perilakunya (BELUM TERAMATI).

## 7. Halaman kedua — Chapter 01 (view kedua dalam file yang sama)

Judul tab: "Chapter 01 | Pasticcino Bag World Tour 2026". URL: https://solsticeworksco.example (dicapai dengan melewati registrasi).

- "CHAPTER 01" "THE ARCHIVE OF TEXTILES" — "EXPLORE >".
- Adegan: ruangan bergambar dengan lemari kayu, alat tenun, lukisan lanskap Solstice Works Co dan tas Pasticcino, dibingkai border pola scallop.
- Fragmen subtitle terlihat di kanan bawah (teks muncul baris demi baris): "…della Seta Lisio. Here, since 1906," / "designs do not remain in the archives." / "…the surface. The light changes. The" / "textile comes to life, and tradition".
- Kontrol: tombol menu kanan atas, catatan suara kiri bawah, "CC", kontrol pause dan replay kanan bawah.
- Setelah "EXPLORE >": kartu kain "01 – 06" "MASACCIO" — "The Masaccio velvet draws on the motifs of Renaissance cut velvet, reinterpreting its essential forms in a refined interplay of texture and movement." — "*All fabrics' rights belong to Fondazione Lisio", dengan panah kiri/kanan. Hanya kartu 01 (MASACCIO) yang teramati; kartu 02–06 tidak teramati dan tidak dikarang.
- Panel informasi: "A Solstice Works Co THROUGH THE" / heading "FONDAZIONE LISIO" — "Entering Fondazione Arte della Seta Lisio means stepping into an archive where design takes shape an" [terpotong di tampilan tool]; "For this stop of the Pasticcino Bag World Tour Italian Roots, Weekend Max Mara explored the archive" [terpotong di tampilan tool]; "RENAISSANCE CEILINGS, GEOMETRIC DECORATIONS, MOSAICS AND STAINED-GLASS WINDOWS."; "WEEKEND MAX MARA AND TEAM LISIO"; "TEXTILE ARCHIVE OF FONDAZIONE LISIO" — "Many of the historic designs preserved by the foundation stem from the observation of architecture:"; "TEXTILE INSPIRATION AT FONDAZIONE LISIO, FLORENCE." Tombol: "Swap photos".
- Menu utama: "CHAPTER 01 The Archive of Textiles"; "Chapter 02 — The Marble Quarry — Locked chapter"; "Chapter 03 — Crafting in San Miniato — Locked chapter" (dua terakhir disabled, masing-masing dengan stiker "locked chapter").

## 8. Animasi

Animasi yang teramati: lanskap Solstice Works Co di luar jendela kereta bergulir dengan motion blur (seolah kereta bergerak); intro maju sendiri (teramati setelah sekitar 10 detik — perkiraan pengamatan, bukan pengukuran); klik "EXPLORE >" zoom/pan kamera masuk ke rak kain; panel informasi menggeser masuk dari tepi kiri; menu utama terbuka sebagai tiga kartu chapter bertumpuk, sedikit miring; teks subtitle muncul baris demi baris. Semua durasi tidak tercatat — tiada nilai milisaat yang terukur dari pengamatan visual dan tiada nilai CSS/JS yang disalin dalam laporan.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Lanskap Solstice Works Co di luar jendela kereta bergulir (bukit hijau, pohon cemara, ladang) dengan motion blur, seolah kereta bergerak | Video intro — jendela kereta | Terverifikasi | tidak tercatat |
| 2 | Intro maju sendiri ke dialog registrasi (teramati setelah sekitar 10 detik — perkiraan pengamatan, bukan pengukuran) | Otomatis — intro | Terverifikasi | tidak tercatat |
| 3 | Klik "EXPLORE >" — zoom/pan kamera masuk ke rak kain | Klik — Chapter 01 | Terverifikasi | tidak tercatat |
| 4 | Panel informasi menggeser masuk dari tepi kiri | Klik — Chapter 01 | Terverifikasi | tidak tercatat |
| 5 | Menu utama terbuka sebagai tiga kartu chapter bertumpuk, sedikit miring, seperti kertas | Klik — tombol menu | Terverifikasi | tidak tercatat |
| 6 | Teks subtitle muncul baris demi baris di kanan bawah adegan chapter | Otomatis — Chapter 01 | Terverifikasi | tidak tercatat |
| 7 | Loader Env 2: layar hijau zaitun solid, status "Loading experience" — tidak ada gerakan terkonfirmasi | Load — layar loading | BELUM TERAMATI | tidak tercatat |
| 8 | Hover "Start now" 2× — tidak ada perubahan terlihat pada tombol | Hover — tombol "Start now" | BELUM TERAMATI | tidak tercatat |
| 9 | Suara (tombol "Disable sound", "Play audio", "Pause audio") — tidak pernah dinyalakan/diamati | Intro / Chapter 01 | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 6 gerakan. Belum teramati: 3 gerakan/elemen.

## 9. Responsive

Tidak diverifikasi — hanya satu ukuran desktop yang diobservasi.

## 10. Kontradiksi internal (dicatat apa adanya, tidak didamaikan)

- Intro "A Solstice Works Co, three stops" dan "Explore every chapter", tapi Chapter 02 dan 03 terkunci, jadi hanya Chapter 01 yang benar-benar bisa dijelajahi.
- Intro menampilkan "Activate sound for a better experience." di samping tombol yang sudah berlabel "Disable sound", dan di Chapter 01 kontrol audio menampilkan "Play audio" disabled sementara kontrol "Pause audio" ditampilkan sebagai ditekan — status suara kontradiktif.
- Kontrol "Disable subtitles" ditampilkan sebagai ditekan/aktif sementara subtitle masih tampil di kanan bawah adegan chapter.
- Pengalaman ini bermerek "Weekend Max Mara" / "Pasticcino Bag World Tour" sementara gambar logo berlabel "Max Mara".

## 11. Batasan observasi

- Tidak ada form diisi (dialog registrasi dilewati dengan "SKIP >"), tidak ada login, tidak ada pembelian, dan tidak ada tombol cookie Accept/Allow yang diklik.
- Suara tidak pernah dinyalakan; kontrol suara tidak diuji.
- Chapter 02 dan 03 terkunci — isinya tidak dapat diobservasi.
- Tiada nilai milisaat yang terukur dari pengamatan visual; tiada nilai CSS/JS yang disalin.

## 12. Catatan — teks struktur halaman / belum teramati

- Di Env 1 situs mentok di loading ("Loading assets... 0%", kata "loading" besar bergoyang dan jalur petak atas/bawah bergerak) setelah dua kali muat. Di Env 2 loader berbeda: layar hijau zaitun solid dengan status "Loading experience", tanpa teks "Loading assets... 0%" yang terlihat. Perbedaan ini dicatat apa adanya; spesifikasi memakai observasi Env 2.
- Kartu kain 02–06 di Chapter 01 tidak teramati (hanya kartu 01 "MASACCIO" yang terlihat) — tidak dikarang; panah kiri/kanan di build bersifat presentasional.
- Kalimat yang terpotong di tampilan tool (teks privasi registrasi, dua kalimat panel FONDAZIONE LISIO, dua fragmen subtitle) disalin sampai titik potong dan ditandai [terpotong di tampilan tool].
- Tombol "Swap photos" di panel informasi tidak diuji perilakunya — di build bersifat presentasional.
- Logo "Max Mara" (gambar logo berlabel demikian) dicatat sebagai label gambar, bukan sebagai teks yang direplika.
