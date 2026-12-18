# Laporan Beda — Margin Works Prime (Margin Works Prime)

- **URL:** https://marginworksprime.example (dialihkan ke https://marginworksprime.example — www)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, viewport 1919 × 998)
- **Hasil:** Build meniru homepage + halaman Projets dalam satu file. Semua teks yang terlihat di laporan diambil verbatim Prancis.

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **Foto hero dan foto proyek** — gambar asli tidak tersedia; diganti panel placeholder deskriptif berlabel ("[photo: curved black-and-white building with palm trees]" / "[photo: warm stone-vaulted interior]" / "[photo]" per proyek) karena aset gambar asli tidak tersedia.
2. **Heading "Projets" (halaman Projets)** — ada di data halaman tapi TIDAK terlihat di screenshot, jadi tidak dirender di build (hanya dicatat di spesifikasi §12).
3. **Daftar Projets** — data halaman berisi 10 proyek × 3 = 30 entri (duplikasi infinite-loop). Di build hanya dirender 10 proyek sekali; duplikasi dicatat di sini, bukan dirender.
4. **Header di atas hero** — header ada di data halaman tapi tidak terlihat di screenshot hero; di build header disembunyikan di atas hero dan muncul setelah scroll melewati hero, di atas latar putih (sesuai observasi).
5. **Wordmark invert** — di situs asli wordmark invert terhadap foto (putih/gelap; biru gelap semi-transparan di foto interior). Di build diimplementasikan dengan mode blend terhadap panel placeholder (slide 1) dan warna biru gelap semi-transparan (slide 2); efek persis terhadap foto asli tidak bisa diverifikasi tanpa foto asli.
6. **Slideshow hero** — crossfade antara 2 panel placeholder (bangunan ↔ interior). Pergantian foto terverifikasi terlihat; inspeksi terminal mengukur siklus 5 detik (5 gambar × 1 detik, fakeGif linear) — interval build diubah dari 6 detik menjadi 1 detik per gambar. Observasi browser hanya melihat 2 foto.
7. **Hover baris mission** — hanya baris "conseil et assistance à la maitrise d’ouvrage" yang teramati menampilkan sketsa garis aula kayu + panah (↗); di build hanya baris itu yang punya efek hover. 7 baris lain tanpa efek hover (BELUM TERAMATI).
8. **Kata pembuka paragraf intro terpotong di atas viewport saat scroll** — dicatat di spesifikasi §12; di build paragraf ditampilkan penuh (tidak ada pemotongan buatan).
9. **Judul tab halaman kedua** — tidak masuk build (sesuai aturan).
10. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); tidak ada kode hex yang diinventarisasi. Teks huruf kapital ditulis langsung kapital, bukan lewat CSS text-transform.
11. **Interaksi** — semua tombol/link yang efek kliknya BELUM TERAMATI dibuat data-dead ("En savoir plus" intro dan À propos, nav "à propos" / "contact", language switcher "fr en es", kartu proyek, link footer, tombol "Submit" newsletter). Nav "projets" dan tombol "voir tous les projets" membuka view Projets.
12. **Tahun footer "© Margin Works Prime 2025"** — dipertahankan verbatim (2025, bukan 2026), sesuai laporan.
13. **Halaman "à propos" dan "contact"** — tidak dibuka saat observasi; tidak ada view untuk keduanya di build.
14. **Perilaku tablet/mobile** — tidak teramati; tidak diklaim di build.
