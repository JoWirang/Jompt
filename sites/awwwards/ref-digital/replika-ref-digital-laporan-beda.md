# Laporan Beda — Northbound Plus (No. 262)

- **Sumber:** laporan inspeksi DPS batch 13 (laporan-inspeksi-batch-13-dps.md) — bagian Site 2 (No. 262) — + replika-ref-digital-spesifikasi.md
- **URL:** https://northboundplus.example
- **Tanggal:** 27 Nov 2026

## Yang berbeda dari situs asli (dan kenapa)

1. **Gambar proyek jadi placeholder berlabel.** Gambar area Projects tidak render di screenshot diam saat observasi; di build tiap proyek tampil sebagai placeholder berlabel (mis. "[gambar proyek: KILN]"), bukan gambar asli.
2. **Intro blank dan letter reveal memakai timing placeholder.** Layar beige kosong saat load lalu konten tampil, dan label navigasi terungkap huruf demi huruf ("ABOU" → "ABOUT", dst.) — keduanya sesuai yang teramati. Durasi reveal di build adalah nilai placeholder karena durasi asli "tidak tercatat" (observasi hanya mencatat layar masih blank setelah tunggu 5 detik).
3. **Transisi seksi memakai fade sederhana.** Seksi fade / wipe masuk saat scroll, dengan area hitam di antaranya; garis diagram SERVICES memancar ke titik tengah. Efek wipe persis situs asli tidak dapat direplikasi tanpa nilai timing; build memakai fade sederhana.
4. **Carousel proyek berpindah instan.** Tombol "Previous slide" / "Next slide" memindahkan slide (6 slide: tiga proyek yang sama diulang dua kali), tetapi efek geser slide tidak dibuat karena klik tidak diuji saat observasi (BELUM TERAMATI).
5. **Hover "CONTACT" mengganti warna (state teramati).** Tombol berubah putih-teks-hitam menjadi hitam-teks-putih saat hover, sesuai yang teramati. Ini perubahan state warna, bukan gerakan — status §8A-nya tetap BELUM TERAMATI.
6. **Hover "WORK" tanpa efek; dropdown tidak dibuat.** Saat observasi hover "WORK" tidak menunjukkan perubahan dan dropdown tidak terbuka (BELUM TERAMATI), jadi build tidak menampilkan dropdown.
7. **Video tidak dapat diputar.** Tombol "Play video Northbound Plus vidéo de lancement" tampil sebagai tombol statis; video tidak diputar saat observasi, jadi build tidak memutar apa pun.
8. **Cookie banner TIDAK direplika.** Banner cookie (kiri bawah) hanya didokumentasikan di spesifikasi §12; tidak diterima atau ditolak saat observasi, dan tidak tampil di build.
9. **Tombol "Stop animations" dan ikon aksesibilitas inert.** Keduanya tampil sebagai kontrol statis; efeknya tidak terverifikasi karena tidak diklik saat observasi.
10. **Tombol "hello@northboundplus.example" tidak menyalin email.** Deskripsi aslinya "Copy email to clipboard", tetapi klik tidak diuji saat observasi, jadi tombol di build tidak melakukan apa pun.
11. **Tidak ada copyright line di footer.** Sesuai observasi (tidak ada copyright line yang terlihat di teks footer hasil ekstraksi); build tidak mengarangnya.
12. **Tidak ada audio.** Build tidak memakai tag audio dan tidak ada autoplay suara.

## Yang sama dengan situs asli

- Semua teks homepage dan halaman About disalin verbatim dari laporan, termasuk "long games.Because" (tanpa spasi), "Northbound Plus vidéo de lancement", label footer "A" / "P" / "E", dan kode tim (TJP-0113, TMS-1125, dst.).
- Kontradiksi internal dipertahankan apa adanya: judul browser vs hero; hitungan menu 20 vs "SEE ALL WORK [19]"; carousel mengulang tiga proyek yang sama dua kali.
- Teks yang terpotong di laporan disalin hanya sampai titik potong.
- Urutan seksi, statistik, 8 anggota tim, dan semua label layanan lengkap.
