# Laporan Beda — Fieldnotes Collective (gabungan No. 403)

Perbandingan antara situs asli (laporan inspeksi ulang batch 41 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header + navigasi | "HOME", "SERVICES", "WORKS", "EXPLORATIONS", "BLOG", "CONTACT"; tautan aktif "WORKS" ber-highlight pink | Sama, verbatim; "WORKS" ber-highlight pink; tautan data-dead | Tidak |
| 2 | Homepage | Hero | Gradien ungu-biru dengan karakter ilustrasi mengambang; headline "We help brands set new standards in digital"; paragraf verbatim; tombol "SEE OUR WORKS", "MEET THE TEAM" | Sama, verbatim; karakter ilustrasi berupa bentuk placeholder netral | Tidak |
| 3 | Homepage | Layanan | "What we do" + 6 layanan (Mobile Apps, Web Design & Development, Branding, Product Design, Motion Design, Illustration) beserta deskripsi verbatim | Sama, verbatim | Tidak |
| 4 | Homepage | Klien | "Our clients" + kalimat "Working globally, from small entrepreneurs to large [terpotong] enterprises."; logo BRV, lodgia, Ridely, safehaus, brisk, learnable, anyloop, FLYNT, rodger | Sama; kalimat hanya sampai bagian yang terlihat + penanda [terpotong], tanpa dilengkapi; logo sebagai teks | Tidak |
| 5 | Homepage | Selected Works | "Selected Works", tombol "SEE ALL WORKS"; 3 kartu (Taleling, Snapfeast, Brisk) + subjudul + deskripsi verbatim + "VIEW CASE STUDY" | Sama, verbatim; kartu berupa kartu placeholder berwarna (ungu/pink) tanpa gambar asli | Tidak — lihat "Yang tidak bisa direplika" |
| 6 | Homepage | Ajakan penutup | "Got any ideas to work on?" + tombol "LET’S TALK!" | Sama, verbatim | Tidak |
| 7 | Homepage | Hover nav | Hover "WORKS"/"SERVICES" 2×: tidak ada perubahan terlihat | Hover nav tidak mengubah apa pun | Tidak |
| 8 | Homepage | Scroll | Section tampil di tempat, tanpa gerakan perantara yang tertangkap | Tidak ada animasi scroll | Tidak |
| 9 | Homepage | Cookie banner | Tidak ada banner cookie yang terlihat di screenshot | TIDAK dibangun | Tidak |
| 10 | Works | Testimoni + kartu | "Very impressed with Fieldnotes Collective work process and results." — "Omar Rafi" — "Founder of Artforge"; kartu "Taleling" di bawah | Sama, verbatim (tampilan kedua di file yang sama) | Tidak |
| 11 | Footer | Footer | "TOP APP DEVELOPMENT COMPANY", "Shotboard", "SELECT", "Copyright © 2026 Fieldnotes Studio Ltd." | Sama, verbatim | Tidak |
| 12 | Homepage | Label sosial footer | TIDAK terlihat di screenshot | TIDAK dibangun (tidak dikarang) | Tidak — lihat §12 |

## Yang tidak bisa direplika (dan kenapa)

- Gambar/foto asli (karakter ilustrasi hero, gambar kartu work, logo klien) tidak bisa dipakai di file mandiri — build memakai bentuk/kartu placeholder netral dan teks.
- Kalimat lengkap "Our clients" tidak terlihat di screenshot (terpotong antar tangkapan) — build hanya menampilkan bagian yang terlihat + penanda [terpotong], tanpa melengkapi.
- Teks di dalam gambar ponsel pada mockup Brisk di luar paragraf kartu tidak terlihat di screenshot — tidak dibangun.
- Label tautan sosial di footer tidak terlihat di screenshot — tidak dikarang, tidak dibangun.
- Kontradiksi internal (dicatat dua arah, tidak direkonsiliasi): heading section karya yang terlihat di screenshot adalah "Selected Works", tetapi cek terminal menemukan "Selected Works" 0× di HTML (judul di HTML adalah h2 "Our Latest Works"); tombol yang terlihat adalah "SEE ALL WORKS", tetapi di HTML tertulis "See Other Works"; headline yang terlihat adalah "We help brands set new standards in digital", tetapi tag H1 di HTML adalah "We Are Fieldnotes Collective". Build memakai teks yang terlihat di screenshot di ketiga kasus.
- Klaim observasi pertama yang terbukti salah TIDAK dibangun: "We craft delightful digital products" (headline hero), "START A PROJECT" / "EXPLORE MORE" (tombol hero).
- Nilai terminal (nav-link 250ms, tombol hero 500ms, masonry 700ms, keyframes a–f) adalah terminal-only — tidak ada yang masuk §8A karena efeknya tidak teramati di screenshot; keyframes a–f milik halaman error/modal, bukan homepage.
- Tidak ada banner cookie yang terlihat di screenshot — tidak dibangun.
