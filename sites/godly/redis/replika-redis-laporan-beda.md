# Laporan Beda — Module Nine North (replika vs asli)

- **URL asli:** https://moduleninenorth.example
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, viewport 1919 × 998)
- **Tanggal replika:** Kamis 26 Nov 2026

## Ringkasan

Replika dibangun dari laporan observasi batch 35. Semua teks yang tercatat di laporan disalin verbatim ke build, termasuk typo spasi hilang ("hosted byYandex", "forAmway") dan deskripsi SberMarket yang berakhir di koma. Perbedaan yang tercatat di bawah ini adalah perbedaan yang disengaja karena keterbatasan replika (gambar asli tidak bisa dipakai ulang, animasi hanya didekati) atau karena laporan tidak mencatat detailnya.

## Perbedaan yang disengaja / diketahui

1. **Foto/gambar asli diganti placeholder.** Foto cover case (kartu "Y&Y" putih dengan pixel-art hijau/kuning; kartu "YANDEX CUP" hitam dengan tikus batu dan blok piksel hijau/biru; kartu pale-grey dengan pendaki berjaket merah dan "самокат" merah), foto tim (lingkaran), dan bentuk daun hijau di tepi hero diganti panel/placeholder deskriptif berwarna dengan label "[photo]". Foto asli tidak bisa dipakai ulang.
2. **"Agency" di hero.** Di situs asli, kata "Agency" terpotong di bawah viewport saat pertama load. Di build, "Agency" tampil penuh di bawah lobak (hero 100vh, konten muat di viewport). Ini perbedaan tampilan, bukan teks.
3. **Radish / lobak digambar ulang dengan CSS.** Logo lobak putih di loader dan header, serta lobak merah besar di hero dan footer, digambar ulang sebagai bentuk CSS (bukan gambar asli). Bentuk dan warnanya didekati: putih (loader/header), merah dengan daun hijau gelap (hero/footer).
4. **Efek hover tidak tercatat.** Efek hover pada tombol/nav di laporan tidak tercatat, jadi di build tidak ada efek hover khusus.
5. **Nama anggota tim tidak dirender.** Di situs asli nama tim tidak terlihat di screenshot; di build hanya lingkaran placeholder foto tanpa nama (tidak ada nama yang di-invent).
6. **Dua layanan tambahan tidak dirender.** "3D and Motion" dan "AI-powered design" hanya judul di data halaman (penempatan tidak terverifikasi di layar) — hanya dicatat di spek §12, tidak ada di build.
7. **"Get in touch" vs "Get intouch".** Di layar tombol tampil "Get in touch"; di build dipakai bentuk yang terlihat di layar. Varian data halaman "Get intouch" hanya dicatat di spek §12.
8. **Email.** Di layar email tampil "hello@moduleninenorth.example"; di build dipakai bentuk itu. Varian data halaman ("hello@moduleninenorth .agency", "hello@moduleninenorth. agency") hanya dicatat di spek §12.
9. **Banner cookie.** Di situs asli banner cookie menutupi judul kartu "Young & Yandex" di halaman Cases dan tetap di layar saat scroll; di build banner cookie fixed kiri bawah di kedua view (perilaku sama), tombol "Accept" data-dead (tidak diklik saat observasi).
10. **Animasi didekati, bukan diukur.** Loader hitam lalu hero fade in; hero scale/parallax saat scroll (wordmark membesar, lobak bergerak); kartu case sticky/stacked menumpuk saat scroll — semuanya direplikasi dengan CSS/JS, tapi durasi/easing tidak tercatat di laporan ("tidak tercatat"), jadi nilai yang dipakai di build adalah pendekatan, bukan pengukuran asli.

## Yang TIDAK ada di replika (sesuai laporan)

- Tidak ada harga di situs asli, jadi tidak ada harga di replika.
- Tidak ada form, keranjang, atau checkout.
- Tidak ada popup selain banner cookie.

## Yang TIDAK diverifikasi

- Efek klik semua tombol dan link (lihat spek §8A baris 5–19).
- Perilaku responsif tablet/mobile (observasi hanya satu ukuran desktop).
- Teks data halaman yang penempatannya tidak terverifikasi di layar (lihat spek §12).
