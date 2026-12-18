# Laporan Beda — Kestrel Studio One

- **URL:** https://kestrelstudioone.example
- **JENIS SITUS:** Portofolio personal — front-end engineer freelance (banyak halaman: homepage + About)
- **Tanggal observasi:** Jumat 28 Nov 2026 ~00:28–00:35 +03 (live browser, load 2×, scroll penuh, desktop 1919×998, Environment 1)
- **Hasil:** Build meniru homepage + halaman About sebagai view kedua, dalam satu file. Semua teks diambil verbatim Inggris dari laporan observasi.

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **Homepage direplika dengan area putih kosong apa adanya** — di situs asli viewport pertama di bawah header menampilkan halaman putih kosong pada kedua load, dan daftar work baru terlihat setelah scroll jauh ke bawah. Di build area kosong setinggi viewport dipertahankan sebelum daftar work; tidak "diperbaiki" menjadi hero normal. §8A baris 1 BELUM (animasi vs late loading tidak bisa dibedakan).
2. **Hanya 3 baris work yang dirender** — "2018" / "Marlo Fenwick v2" / "Website", "2015" / "Marlo Fenwick v1" / "Website", "2023" / "Webgl playground" / "Playground". Sisa daftar work tidak tertangkap screenshot dan tidak dikutip dalam laporan — tidak ditambah dari page data.
3. **Jam footer statis, bukan jam live** — "Northmere, 10:33 PM" tampil sama di dua screenshot sekitar satu menit berjauhan; tidak ada tick yang teramati (§8A baris 4 BELUM). Di build dirender sebagai teks statis, bukan jam berjalan.
4. **Thumbnail work dan gambar inline headline About berupa placeholder berlabel** — thumbnail kecil di samping baris work diganti "[GAMBAR] thumbnail"; gambar kecil di dalam headline About ("care", "team", "detail") diganti "[GAMBAR]". Tidak ada gambar yang dikarang.
5. **Video/prototipe About berupa video placeholder** — isi gambar bergeraknya tidak tertangkap sebagai deskripsi still selain label tombol "Pause the video"; di build diganti kotak berlabel "Video placeholder — prototype" dengan tombol "Pause the video" (data-dead).
6. **Heading About "Approach", "Teams & clients", "Open source", "Stack" dirender tanpa body** — heading-nya terlihat di daftar halaman tetapi body-nya tidak terlihat di screenshot; tidak dikarang isinya.
7. **Teks About yang terpotong ditulis apa adanya** — paragraf berakhir "…first as a developer, then as lead front-end developer. I was" [terpotong di tepi screenshot]; tidak dilengkapi.
8. **Tidak ada animasi di build** — §8A 0 Terverifikasi / 4 BELUM. Kandidat durasi dari inspeksi terminal (opacity 0.5s + delay 0.15s, expand baris work 0.7s) tidak dipakai karena tidak terkonfirmasi sebagai animasi reveal daftar work.
9. **Halaman "Works", "Journal", dan "Contact" tidak ada di build** — tidak dibuka saat observasi; link header-nya data-dead. Hanya "About" yang dibuka sebagai view kedua.
10. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); di build hanya dipakai nama warna CSS generik (white, black, teal, grey) dan font generik sans-serif. Teks huruf kapital ditulis langsung kapital, bukan lewat CSS text-transform.
11. **Perilaku tablet/mobile** — tidak teramati; tidak diklaim di build.
12. **Tidak ada popup/banner cookie, tidak ada harga, tidak ada login** — sesuai laporan.

## Tabel verifikasi (format Momoy v2)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Header | "Kestrel Studio One / Front-end engineer", "Works", "Journal", "About", "Contact", ikon tema; breadcrumb "Kestrel Studio One / Selected 2" [terpotong] | Sama | Tidak ada | Low |
| 2 | Homepage | Area kosong | Putih kosong di bawah header pada kedua load, tanpa hero | Sama — area kosong setinggi viewport sebelum daftar work | Tidak ada — direplika apa adanya | Low |
| 3 | Homepage | Daftar work | Hanya 3 baris teramati (2018 Marlo Fenwick v2, 2015 Marlo Fenwick v1, 2023 Webgl playground) + thumbnail kecil | 3 baris yang sama; thumbnail berupa placeholder berlabel | Tidak ada — baris lain tidak tercatat | Low |
| 4 | Homepage | Contact | Paragraf freelance sejak 2013, link "about"/"journal", "hello@kestrelstudioone.example", "Next availability · Dec 2026" | Sama; tombol/link data-dead | Tidak ada | Low |
| 5 | Homepage | Newsletter | "You don't want to miss my next article? subscribe to my newsletter!", tombol "Subscribe" | Sama; tombol data-dead | Tidak ada | Low |
| 6 | Homepage | Footer | "Email", "Github", "Bluesky", "LinkedIn", "Instagram", "RSS", "Legal", "Newsletter", "Login", "Northmere, 10:33 PM", "© Kestrel Studio One 2026" | Sama; jam footer statis | Tidak ada | Low |
| 7 | About | Headline | "I [image] care for your project as my own, join your [image] team and craft every [image] detail true to your vision." ("care", "team", "detail" teal) | Sama; gambar inline berupa placeholder "[GAMBAR]" | Tidak ada — isi gambar tidak tercatat | Low |
| 8 | About | Seksi "About" | Dua paragraf; paragraf kedua berakhir "I was" [terpotong] | Sama, terpotong apa adanya | Tidak ada | Low |
| 9 | About | Heading lanjutan + video | "Approach", "Teams & clients", "Open source", "Stack" (body tidak terlihat); video dengan tombol "Pause the video" | Heading saja tanpa body; video placeholder berlabel + tombol data-dead | Tidak ada — body tidak tercatat | Low |
| 10 | Semua | Animasi | Tidak ada yang terverifikasi | Tidak ada animasi di build | Tidak ada | Low |
| 11 | Semua | Warna / font | Putih/off-white, hitam, aksen teal; tanpa hex / nama font | Nama warna CSS generik + font generik | Tidak ada | Low |
