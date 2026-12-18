# Laporan Beda — Ridgeline 472

- **URL:** https://ridgeline472.example (tidak ada redirect)
- **JENIS SITUS:** Company profile / landing page (Landing startup)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, browser cloud Environment 1)
- **Hasil:** Build meniru homepage + halaman Technology dalam satu file (dua view). Semua teks yang terlihat di laporan diambil verbatim Inggris.

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **Foto hero dan foto tim** — gambar asli tidak tersedia; diganti panel placeholder deskriptif berlabel ("[photo: underside of an aircraft wing and Ridgeline 472 hoses against a pale sky with pink clouds]" / "[photo: The Ridgeline 472 team in a lab]") karena aset gambar asli tidak tersedia.
2. **Hero load pertama** — pada load pertama hero tertangkap sebagai area sebagian besar hitam (hanya header terlihat); pada reload foto + headline terlihat. Di build hero langsung ditampilkan dalam keadaan settled (panel foto + headline tiga baris); dua state dicatat di spesifikasi §12.
3. **Headline hero** — baris headline tampak staggered, konsisten dengan fade/slide-in saat load, tapi gerakan tidak teramati langsung; di build headline ditampilkan statis dalam keadaan settled. Bentuk tanpa spasi ("fuelfromjust", "andrenewableenergy") HANYA artefak ekstraksi — di build dipakai spasi normal seperti di layar.
4. **Menu overlay** — menu full-screen ("MENU") TIDAK dibuka saat observasi; isinya hanya dari teks halaman, jadi tidak dirender di build (hanya dicatat di spesifikasi §12). Tombol "MENU" dibuat data-dead.
5. **Pemetaan seksi putih vs biru-langit pucat** — laporan mencatat seksi putih dan biru-langit pucat, tapi pemetaan per seksi tidak dicatat; di build seksi konten dirender putih kecuali panel foto hero (langit pucat) dan footer hitam.
6. **Diagram teknis** — diagram asli adalah gambar garis putih di atas panel hitam; di build diganti panel hitam dengan label-labelnya sebagai teks (node ber-border + daftar label kecil). Label "pasteurized CO2" dibaca dengan ketidakpastian (sulit dibaca di observasi) — dicatat di spesifikasi §12.
7. **Benefit "03"** — tidak ada heading/body di situs asli; di build hanya nomor "03" yang dirender tanpa teks (sesuai laporan).
8. **Baris "Air as an infinite free feedstock"** — ditampilkan 3× di struktur halaman; di build dirender 3× seperti di struktur.
9. **Navigasi antar-view** — link footer "Technology" (kolom Company) membuka view Technology; wordmark "Ridgeline 472" membuka view homepage. Link "Inside the technology", "INSIDE THE TECHNOLOGY", "HOW IT WORKS", "Read the Article", "OPEN ROLES", "Jet A" / "Diesel", dan link footer lain dibuat data-dead (efek klik BELUM TERAMATI).
10. **Judul tab halaman kedua** — "Technology — Ridgeline 472" tidak masuk build (sesuai aturan).
11. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); tidak ada kode hex yang diinventarisasi. Teks huruf kapital ditulis langsung kapital, bukan lewat CSS text-transform.
12. **"© 2026 Ridgeline 472"** — ditampilkan dengan spasi normal (screenshot); bentuk ekstraksi "©2026Sora Ridgeline 472" dicatat di spesifikasi §7.10.
13. **Halaman "Home", "Products", "Ridgeline 472 Jet SK1224", "Ridgeline 472 Diesel SD0826", "Other Hydrocarbon Products", "Company", "Careers", "NEWS", "CONTACT", "PRIVACY", "TERMS", "About", "News"** — tidak dibuka saat observasi; tidak ada view untuk halaman-halaman itu di build.
14. **Perilaku tablet/mobile** — tidak teramati; tidak diklaim di build.
15. **Tidak ada banner cookie, tidak ada harga bahan bakar, tidak ada login** — sesuai laporan.
