# Laporan Beda — Static Bloom (No. 236)

Perbandingan antara spesifikasi (`replika-glitchandgrit-com-spesifikasi.md`) dan build (`index.html`). Semua teks di build berasal dari laporan inspeksi; tidak ada konten yang dikarang.

## Perbedaan yang disengaja (didokumentasikan)

1. **Loader dipercepat.** Situs asli menampilkan loader off-white "Static Bloom" sampai homepage siap; di build loader tampil lalu fade setelah sekitar 1,2 detik. Durasi asli tidak tercatat di laporan, jadi percepatan ini hanya penyesuaian build.
2. **Reel diagonal/horizontal disederhanakan.** Situs asli: scroll vertikal menggerakkan panel menyamping dan diagonal dengan judul yang tumpang tindih saat transisi. Build: track 5 panel digeser horizontal oleh progres scroll dengan komponen diagonal kecil (translateY bertambah seiring progres) dan tiap panel sedikit miring bergantian; judul panel berikutnya masuk saat panel sebelumnya bergeser keluar. Arah, urutan, dan isi panel sama dengan aslinya.
3. **Video diganti placeholder statis.** Semua video homepage dilaporkan "Unable to play media." di browser observasi sehingga konten bergeraknya tidak teramati. Tiap panel memakai kotak placeholder berlabel "[Video: tidak dapat diputar — placeholder statis]" plus deskripsi gambar yang teramati di laporan. Tidak ada video yang direka.
4. **Duplikasi wordmark dirender statis.** Kata "Static Bloom" dan "GRIT" di bar bawah dirender dua lapis (lapisan kedua offset sedikit, transparan) karena duplikasi di markup asli bersifat statis dan tanpa gerakan teramati. Tidak ada animasi Static Bloom yang ditambahkan.
5. **Gambar diganti kotak deskripsi.** Tidak ada aset gambar eksternal; tiap panel memakai kotak berlabel dengan deskripsi gambar sesuai laporan (mis. "Bentuk bunga abu-abu di latar hitam").
6. **Tautan "CONTACT US" tidak berfungsi.** Halaman kontak tidak dibuka saat observasi, jadi tautan ini non-fungsional di build (ditandai data-dead). Navigasi "WORK" dan "INFO" berfungsi sebagai pergantian view.
7. **Foto INFO diganti kotak deskripsi.** Foto di bawah heading INFO (tampak depan rumah, pagar tanaman hijau, dua orang) diganti kotak berlabel dengan deskripsi yang sama.

## Yang TIDAK direplika (sesuai §12 spesifikasi)

- Footer homepage — tidak teramati di observasi; tidak ada di build.
- Ujung paragraf INFO yang terpotong — disalin sampai titik potong dengan penanda "[terpotong — sisanya tidak teramati]".
- Efek hover pada "BLOOMS" / "View full project" — tidak ada perubahan terkonfirmasi; tidak ada efek hover yang ditambahkan.

## Yang dipertahankan verbatim

- Semua typo dan kontradiksi: "ceative", "brands voice", "Why Us ?", "Terms of Services", wordmark terduplikasi.
- Semua teks panel, label, tautan, daftar klien dan agensi, serta footer halaman INFO.
- §8A identik antara spesifikasi dan prompt final (2 Terverifikasi / 3 BELUM TERAMATI; semua durasi "tidak tercatat").
