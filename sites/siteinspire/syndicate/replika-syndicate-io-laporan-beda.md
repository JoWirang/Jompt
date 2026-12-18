# Laporan Beda — GridRunner 91

- **URL:** https://gridrunner91.example
- **JENIS SITUS:** Landing infrastruktur blockchain / appchain — homepage satu layar (banyak halaman: homepage + halaman Docs)
- **Tanggal observasi:** Sabtu 28 Nov 2026 (live browser, load 2×, browser cloud Environment 1, desktop)
- **Hasil:** Build meniru homepage satu layar + halaman Docs sebagai view kedua, dalam satu file. Semua teks diambil verbatim Inggris dari laporan observasi.

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **Dropdown "Products" TIDAK dibangun** — hover "Products" dua kali tidak pernah membuka menu apa pun di screenshot (§8A baris 3 BELUM TERAMATI). Di build "Products" hanya tautan data-dead tanpa dropdown.
2. **Rotasi globe + logo mengorbit dibangun per frame, tanpa konstanta durasi** — di situs asli globe bertitik dan logo di sekelilingnya berotasi / bergeser perlahan terus-menerus (§8A baris 2 TERVERIFIKASI, interval tidak tercatat; inspeksi terminal memastikan durasi rotasi TIDAK terukur dari CSS karena globe digerakkan JS `rotation.y += .001` per frame). Di build cincin globe + logo berotasi lewat requestAnimationFrame dengan penambahan sudut yang sama (0.001 radian per frame) — tanpa nilai durasi yang dikarang.
3. **Load pertama blank putih TIDAK direproduksi sebagai animasi** — di situs asli dua screenshot pertama menampilkan halaman putih kosong (hero melukis sangat lambat); reload langsung merender. Blank putih itu adalah loading, BUKAN fade-in (§8A baris 1 BELUM TERAMATI). Di build hero langsung tampil; nilai fade-in .5s (`.animate-fade-in`) DILARANG diisi dan TIDAK dipakai.
4. **Dua logo tanpa nama dirender sebagai placeholder bentuk tanpa teks** — logo kotak-kotak hijau dan logo centang gaya Nike di sekitar globe tidak punya nama; di build keduanya berupa kotak/bentuk kecil tanpa teks.
5. **Posisi awal logo mengorbit tidak tercatat pasti** — posisi logo berubah antar screenshot karena rotasi; di build ke-14 logo ditempatkan merata mengelilingi globe dalam posisi awal yang wajar, lalu cincin berotasi lambat.
6. **Ikon sosial dirender sebagai placeholder bentuk tanpa teks** — ikon Discord, Telegram, X, dan GitHub di footer hanya ikon tanpa teks; di build berupa lingkaran kecil ber-outline dengan label aksesibilitas, tanpa teks terlihat.
7. **Footer view Docs mengikuti homepage** — footer halaman Docs tidak tercatat dalam laporan; di build footer yang sama ("SYND is available:" + exchange + "Privacy" / "Terms" + ikon sosial) dipakai juga di view Docs untuk navigasi kembali.
8. **Judul dokumen memakai nama situs saja** — judul tab homepage dan halaman Docs TIDAK tercatat dalam laporan; di build judul dokumen "GridRunner 91" (homepage) dan "GridRunner 91 Docs" (view Docs).
9. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); situs hampir monokrom hitam-putih; di build hanya dipakai nama warna CSS generik (white, black, green, grey) dan font generik sans-serif. Teks huruf kapital ditulis langsung kapital, bukan lewat CSS text-transform.
10. **Perilaku tablet/mobile** — tidak teramati; tidak diklaim di build.
11. **Tidak ada banner cookie, tidak ada baris copyright** — sesuai laporan; tidak dirender di build.

## Tabel verifikasi (format Momoy v2)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Header | "GridRunner 91", "Products", "Docs", "About", "GridRunner 91 App", "Claim SYND" (dua terakhir pil ber-outline) | Sama | Tidak ada | Low |
| 2 | Homepage | Dropdown "Products" | Hover dua kali: tidak ada menu yang terlihat | TIDAK dibangun; "Products" data-dead | Tidak ada — dropdown tidak pernah terbuka | Low |
| 3 | Homepage | Hero globe | Globe besar bertitik di tengah; logo mengorbit berotasi lambat; posisi logo berbeda antar screenshot | Globe bertitik + 14 logo mengorbit, berotasi lambat per frame (0.001 rad/frame) | Tidak ada — interval tidak tercatat | Low |
| 4 | Homepage | Headline + tombol | "The infrastructure to infinitely scale Ethereum." (frasa pertama tebal, sisanya ringan); tombol hitam "Stake" + "Build" ber-outline | Sama | Tidak ada | Low |
| 5 | Homepage | Footer | "SYND is available:" + Coinbase, Bybit, Kucoin, HTX, Gate, MEXC; "Privacy", "Terms"; ikon sosial tanpa teks; tanpa copyright | Sama; ikon sosial placeholder bentuk tanpa teks; tanpa copyright | Tidak ada | Low |
| 6 | Homepage | Scroll / load | Satu layar, TIDAK scroll; load pertama blank putih total (loading lambat), reload langsung render | Satu layar penuh tanpa scroll; hero langsung tampil (blank putih tidak direproduksi) | Tidak ada — blank putih adalah loading, bukan animasi | Low |
| 7 | Docs | Header + isi | "GridRunner 91 Stack", "Example App", "SYND", "Commons Chain", "gridrunner91.example", "Search ⌘ K"; "Build, deploy, and scale with your own appchain" + intro + 3 kartu dengan "Read more" | Sama | Tidak ada | Low |
| 8 | Semua | Animasi | 1 Terverifikasi / 3 (globe T; load paint-in BELUM; hover BELUM); semua durasi tidak tercatat | Rotasi globe per frame tanpa konstanta durasi; tanpa fade-in load; tanpa dropdown | Tidak ada | Low |
| 9 | Semua | Warna / font | Putih polos, hitam, hampir monokrom; tanpa hex / nama font | Nama warna CSS generik + font generik | Tidak ada | Low |
