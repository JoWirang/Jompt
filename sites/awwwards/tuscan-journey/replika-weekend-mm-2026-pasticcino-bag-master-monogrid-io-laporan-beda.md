# Laporan Beda — Solstice Works Co (solsticeworksco.example)

- **Nomor gabungan:** 215 (DPS #15, Awwwards)
- **URL:** https://solsticeworksco.example (redirect ke /en/)
- **Sumber:** laporan inspeksi batch 03 DPS (observasi ulang live browser Env 2, 27 Nov 2026, 08:10–08:23 Makkah). Di Env 1 situs mentok di loading ("Loading assets... 0%"); di Env 2 situs TERBUKA penuh — laporan ini memakai Env 2.

## Perbedaan yang disengaja

1. **Loader dipercepat** — situs asli butuh 45 detik sampai intro terlihat di Env 2 (di Env 1 loading tidak selesai sama sekali). Build menampilkan layar hijau zaitun solid dengan status "Loading experience" selama sekitar 3 detik lalu masuk ke layar intro. Loader Env 1 yang berbeda (kata "loading" besar bergoyang + jalur petak bergerak + "Loading assets... 0%") dicatat di spesifikasi §12 dan tidak dipakai, karena spesifikasi memakai Env 2.
2. **Ilustrasi gerbong kereta dan Chapter 01** — situs asli memakai ilustrasi bergaya buku cerita (gerbong kereta, tirai, jendela Solstice Works Co, lemari kayu, alat tenun, lukisan, tas Pasticcino). Build memakai blok warna dan bentuk CSS (tirai garis, jendela dengan lanskap bergulir, lemari, alat tenun, lukisan, tas) tanpa gambar asli; teks dan susunan sama.
3. **Adegan intro** — situs asli memutar video intro dengan lanskap bergulir dan motion blur, lalu maju sendiri setelah sekitar 10 detik (perkiraan pengamatan). Build memakai lanskap bergulir berbasis CSS dengan efek blur dan maju otomatis setelah 10 detik; "SKIP INTRO >" juga tersedia.
4. **Dialog registrasi** — situs asli menampilkan form registrasi (tidak diisi; dilewati dengan "SKIP >"). Build menampilkan field sebagai label tampilan statis saja (bukan form yang berfungsi); "Receive now!" disabled; "SKIP >" lanjut ke Chapter 01.
5. **Kartu kain** — hanya kartu 01 "MASACCIO" yang teramati di laporan. Build menampilkan kartu MASACCIO dengan panah kiri/kanan yang bersifat presentasional; kartu 02–06 tidak dikarang.

## Yang tidak dibuat

- Chapter 02 ("The Marble Quarry") dan Chapter 03 ("Crafting in San Miniato") terkunci di situs asli — isinya tidak diobservasi dan tidak dikarang; di build keduanya tampil sebagai kartu terkunci dengan stiker "locked chapter".
- Tombol "Swap photos", kontrol suara ("Disable sound", "Play audio", "Pause audio"), "CC", pause dan replay bersifat presentasional; perilakunya tidak diuji di laporan dan suara tidak pernah dinyalakan.
- Kalimat yang terpotong di tampilan tool (teks privasi registrasi, dua kalimat panel FONDAZIONE LISIO) disalin sampai titik potong dan ditandai [terpotong di tampilan tool].
- Tidak ada foto, video, atau aset eksternal — semua visual dibuat dengan CSS/JS.

## Animasi

- Terverifikasi dan diimplementasikan: lanskap Solstice Works Co bergulir dengan motion blur di jendela kereta; intro maju sendiri (sekitar 10 detik, perkiraan pengamatan); "EXPLORE >" zoom/pan ke rak kain; panel informasi menggeser masuk dari tepi kiri; menu membuka tiga kartu chapter bertumpuk miring; subtitle muncul baris demi baris.
- Belum teramati (tidak diimplementasikan sebagai animasi): gerakan loader Env 2; efek hover "Start now"; perilaku suara.
- Semua durasi "tidak tercatat" — sesuai laporan. Perkiraan "sekitar 10 detik" dicatat di teks deskripsi animasi, bukan di sel durasi §8A.

## Kontradiksi internal

Dipertahankan apa adanya di spek, prompt, dan build: "A Solstice Works Co, three stops" / "Explore every chapter" vs Chapter 02 dan 03 terkunci; "Activate sound for a better experience." vs tombol "Disable sound" dan status audio yang kontradiktif; "Disable subtitles" aktif sementara subtitle masih tampil; merek "Weekend Max Mara" / "Pasticcino Bag World Tour" vs gambar logo berlabel "Max Mara".
