# Spesifikasi Replika — Index Weekly East (indexweeklyeast.example)

## 1. Identitas Situs

- Nama situs: Index Weekly East
- URL: https://indexweeklyeast.example
- Judul halaman: "Index Weekly East"
- Jenis: situs studio desain, homepage satu viewport yang sangat minimal
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (browser Environment 1, homepage dimuat 2x, hover 2x, satu halaman kedua dibuka)
- Nomor gabungan: 329 (DPS batch 26, Godly)

## 2. Struktur Halaman

- Homepage satu viewport, latar putih, tidak bisa di-scroll.
- Huruf "Index Weekly East" raksasa biru-abu pucat terpotong di tepi atas.
- Satu gambar artwork besar di tengah (bisa diklik sebagai tautan; labelnya berubah mengikuti artwork, mis. "Parabolic Sweep", "Kazoo Surf").
- Teks kecil kiri bawah: "DESIGN STUDIO FOR ADVANCED VISUAL TECHNOLOGY".
- Dua kontrol kanan bawah: "PROJECTS" (dengan ikon folder) dan "INFORMATION" (dengan ikon "i" dalam lingkaran).
- Tidak ada bar navigasi terlihat, tidak ada footer, dan tidak ada konten scroll di homepage.

## 3. Warna

- Described, no hex published.
- Latar putih; huruf "Index Weekly East" biru-abu pucat dan hitam; artwork tengah berwarna penuh.

## 4. Tipografi

- Described, no font names published.
- Huruf sans-serif hitam/pucat sangat tebal dan lebar untuk "Index Weekly East"; sans-serif kapital kecil untuk teks sudut.

## 5. Teks dan Konten (Verbatim)

- "Index Weekly East" (raksasa, terpotong di tepi atas)
- "DESIGN STUDIO FOR ADVANCED VISUAL TECHNOLOGY"
- "PROJECTS" (dengan ikon folder)
- "INFORMATION" (dengan ikon "i" dalam lingkaran)
- Label artwork yang tercatat: "Parabolic Sweep", "Kazoo Surf".
- Halaman Projects: "©2025 Index Weekly East".
- Folder halaman Projects (nama + warna seperti terlihat):
  - "OPENAI" (biru terang)
  - "PARTYDAO" (hitam/abu-abu)
  - "UNISWAP" (pink magenta)
  - "SKY" (abu-biru pucat)
  - "XVG" (merah)
  - "SHIELDS" (oranye)
  - "TBPN" (hijau gelap)
- Tidak ada teks lain yang terlihat di homepage.

## 6. Tombol, Tautan, dan Menu

- Artwork tengah bisa diklik sebagai tautan (label berubah mengikuti artwork).
- "PROJECTS" — tautan ke halaman Projects.
- "INFORMATION" — kontrol dengan ikon "i" dalam lingkaran (tidak dibuka saat observasi; isinya tidak terverifikasi).
- Tidak ada cookie banner, pop-up, atau login yang terlihat.

## 7. Gambar dan Media

- Artwork tengah adalah gambar proyek (4 artwork berbeda teramati antar pengamatan: gradien oval vertikal "Parabolic Sweep"; bentuk bintang/bunga simetris berkilau dengan tengah cyan; bentuk lingkaran besar metalik perak/biru dengan globe hijau bertitik; peselancar kartun perak di papan selancar cyan "Kazoo Surf").
- Tidak ada gambar situs yang direplika sebagai aset eksternal; build memakai placeholder netral berlabel untuk keempat artwork.
- Tidak ada video atau audio yang teramati.

## 8. Animasi

### 8A. Tabel Per-Animasi

| No. | Animasi | Pemicu | Status | Durasi / Easing |
|---|---|---|---|---|
| 1 | Artwork hero berganti otomatis antar pengamatan tanpa interaksi: "Parabolic Sweep" (gradien oval vertikal, tengah biru/hijau dengan tepi pink dan kuning), lalu bentuk bintang/bunga simetris berkilau dengan tengah cyan, lalu lingkaran besar metalik perak/biru dengan globe hijau bertitik, lalu peselancar kartun perak "Kazoo Surf" | Load dan waktu berjalan | Terverifikasi | tidak tercatat |
| 2 | Hover logo/artwork tengah | Hover, 2x | BELUM TERAMATI | tidak tercatat |
| 3 | Folder halaman Projects muncul | Load halaman Projects | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 1 (No. 1). Belum teramati: 2 (No. 2 dan No. 3).

Catatan §8A: transisi pergantian artwork sendiri tidak terlihat bergerak dan tidak ada interval yang terukur — durasi baris No. 1 tetap "tidak tercatat" (rotasi via JS React; container artwork kosong di HTML mentah; tidak ada nilai di CSS — lihat section INSPEKSI TERMINAL di prompt). Baris No. 2: tidak ada pembesaran, highlight, atau gerakan terlihat saat hover; perubahan artwork dikaitkan dengan rotasi berwaktu, bukan hover. Baris No. 3: ketujuh folder muncul statis saat load halaman Projects.

## 9. Interaksi dan Perilaku

- Artwork tengah berubah otomatis antar pengamatan tanpa interaksi.
- Klik "PROJECTS" membuka halaman Projects (https://indexweeklyeast.example).
- Hover logo/artwork tengah 2x: tidak ada perubahan terlihat.
- Homepage tidak bisa di-scroll — scroll ke bawah tidak menghasilkan perubahan.
- Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang diterima.

## 10. Responsif

- Tidak terverifikasi: hanya ukuran desktop yang diobservasi.
- Nilai breakpoint CSS terukur ada di section INSPEKSI TERMINAL di prompt (bukan hasil observasi browser).

## 11. Batasan dan Catatan Build

- Build memakai placeholder netral berlabel untuk keempat artwork (bukan gambar asli). Hanya "Parabolic Sweep" dan "Kazoo Surf" yang merupakan label situs yang tercatat; dua artwork tengah lainnya diberi label deskriptif netral ("Star / flower shape", "Metallic circle with globe") karena label situsnya tidak terekam saat observasi — dicatat juga di laporan-beda.
- Rotasi artwork di build berjalan otomatis dengan interval placeholder netral 6 detik (bukan nilai terukur; interval asli tidak tercatat) dan bisa dimajukan dengan klik pada artwork.
- Halaman Projects di-build sebagai tampilan kedua dalam file yang sama: logo "Index Weekly East" hitam di tengah atas, satu baris tengah tujuh ikon folder berwarna, "©2025 Index Weekly East" di tengah bawah.
- "INFORMATION" di build bersifat data-dead: kontrol ini tidak dibuka saat observasi sehingga isinya tidak terverifikasi dan tidak dikarang.
- Teks kapital di build ditulis literal huruf besar, bukan dengan CSS text-transform.
- Build tidak mengandung audio.

## 12. Yang Tidak Terverifikasi / Page-Data Only

- Interval rotasi artwork hero dan durasi transisi pergantiannya: tidak tercatat (tidak ada di CSS; rotasi via JS React).
- Isi "INFORMATION": tidak dibuka saat observasi, tidak terverifikasi, tidak di-build.
- Durasi fade-in load: tidak ada nilai yang terukur, tidak tercatat.
- Label situs untuk artwork kedua (bintang/bunga) dan ketiga (lingkaran metalik/globe): tidak terekam saat observasi; placeholder di build diberi label deskriptif, bukan label situs.
- Tidak ada teks lain yang hanya berasal dari page data yang dimasukkan ke build; seluruh teks build berasal dari teks yang terlihat di layar.
