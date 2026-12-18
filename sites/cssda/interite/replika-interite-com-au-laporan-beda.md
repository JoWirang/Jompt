# Laporan Beda — Broadsheet Prime (gabungan No. 941)

Perbandingan antara situs asli (laporan inspeksi batch 149) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Carousel hero | 3 slide ("Exceptional Spaces…", "National Leaders…", "One team…"), headline + gambar + dot aktif berubah antar screenshot, kembali ke slide pertama | Slideshow JS asli, 3 slide, interval 7000 ms/slide, transisi 1 detik, loop, tanpa jeda-hover + §11 | Tidak — §8A r1 Terverifikasi (nilai terminal) |
| 2 | Homepage | Hero putih-kosong | Hero putih-kosong di SEMUA load, render hanya setelah scroll menjauh lalu kembali ke atas | Hero dibangun SETTLED (bukan putih-kosong) + §11 | Tidak — perilaku load, bukan animasi terverifikasi |
| 3 | Homepage | Header sticky | Header tetap di atas saat scroll | Header sticky dibangun hadir | Tidak — §8A r2 BELUM |
| 4 | Homepage | Hover tombol "CONTACT US" / "ABOUT US" | Tidak ada perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A r3 BELUM |
| 5 | Homepage | Hover tile sektor | Tile menggelap dan "Explore →" muncul (instant swap) | Tile gelap + "Explore" dibangun statis | Tidak — §8A r4 BELUM |
| 6 | Homepage | Carousel testimonial | Tanpa perubahan antar screenshot | Kutipan + nama klien dibangun statis | Tidak — §8A r5 BELUM |
| 7 | Homepage | Statistik | Hanya angka akhir terlihat ("35+", "300+", "130,000m²") | Angka dibangun seperti screenshot + §11 | Tidak — §8A r6 BELUM (counter `data-duration="2000"` terminal-only, tidak dipakai) |
| 8 | What We Do | Headline halaman kedua | Terpotong di tepi kanan lalu lengkap, tanpa mid-transition | Headline lengkap dibangun sebagai top view; area video hitam besar tanpa kontrol play terlihat | Tidak — §8A r7 BELUM |
| 9 | Homepage | Intro | "We are national leaders in healthcare design and construction, delivering environments tailored to the needs of pati…" [terpotong] | Dibangun terpotong, tidak dilengkapi | Tidak |
| 10 | Homepage | Our Sectors | "Day Hospitals", "IVF Clinics", "Radiology", "Medical Specialists", "Community Health", "Aged Care", masing-masing "Explore" | Dibangun apa adanya | Tidak |
| 11 | Homepage | Redefining Efficiency | "Redefining Efficiency in Design and Construction." / "Eliminating delays and cost blowouts that often plague traditional projects." | Dibangun apa adanya | Tidak |
| 12 | Homepage | Latest Projects | "Genea Wollongong", "Ramsay Health Care", "Laser Dermatology", "See All" | Dibangun apa adanya (foto diganti blok label placeholder) | Tidak |
| 13 | Homepage | Footer | Tagline, "Stay Informed", "Contact Us", "p. 1800 973 236", "e. hello@broadsheetprime.example", "PO Box 200", "Macarthur Square, NSW 2560", kolom Explore/Sectors/Locations, "© 2026 Broadsheet Prime. All Rights Reserved", "Terms & Conditions", "Privacy Policy" | Dibangun apa adanya | Tidak |
| 14 | What We Do | Halaman kedua | "What We Do", "We deliver exceptional healthcare spaces across Australia, with precision and speed.", area video hitam besar tanpa kontrol play | Dibangun sebagai view kedua di file yang sama (top view) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Hero putih-kosong di semua load (§11): hero di situs asli hanya render setelah scroll menjauh lalu kembali — build memakai hero settled + §11.
- Statistik count-up (§8A r6, BELUM): hanya angka akhir yang terlihat di browser; counter `data-duration="2000"` (2000 ms) ada di kode tapi terminal-only — build memakai angka screenshot ("35+", "300+", "130,000m²") + §11; angka page data BERBEDA, jangan dipakai.
- Area video hitam halaman kedua What We Do: tanpa kontrol play yang terlihat — dibangun sebagai area hitam + §11.
- Teks intro terpotong — ditampilkan terpotong, JANGAN dilengkapi (§12).
- Foto-foto interior klinik — tidak ada aset gambar eksternal di build; area foto diganti blok warna polos dengan label placeholder.
- Tidak ada cookie banner, strip, atau modal di homepage situs ini.
