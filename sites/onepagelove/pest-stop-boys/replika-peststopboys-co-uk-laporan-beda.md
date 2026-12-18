# Laporan Beda — Atlas Courses Two Atlas Courses Two (gabungan No. 565)

Perbandingan antara situs asli (laporan inspeksi batch 73) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — layar biru + teks bergulir | Layar biru penuh dengan teks putih miring bergulir; hanya fragmen terbaca ("...ning, this website con...") | Tidak dibangun; build langsung menampilkan homepage | Tidak — layar loading, bukan gerakan terverifikasi (§8A BELUM TERAMATI); wording penuh tidak teramati (§12) |
| 2 | Homepage | Scroll — "We Atlas Courses Two." bergerak + ganti warna | Bukti hanya beda antar load (oranye/"Insects" krem vs biru/"Insects" oranye-kuning), bukan gerakan dalam satu tampilan | Tidak diimplementasikan; bagian "We Atlas Courses Two." statis oranye dengan "Insects" krem (keadaan pass pertama) | Tidak — gerakan tidak terverifikasi dalam satu tampilan (§8A BELUM TERAMATI) |
| 3 | Homepage | Hover 2× — Home / Pests | "Home" jadi salmon-pink; "Pests" jadi salmon-pink dan membuka dropdown ("Insects", "Rodents", "Birds") | Hover mengubah warna tautan jadi salmon (nama warna CSS) dan membuka dropdown, instan tanpa durasi | Tidak — hover state, bukan gerakan (§8A BELUM TERAMATI); "salmon-pink" dirender sebagai salmon (warna bernama CSS) |
| 4 | Homepage | Klik kata "Insects" | "Insects" jadi putih + ikon semut biru + jejak dotted muncul di atas section, tanpa navigasi | Klik mengubah "Insects" jadi putih dan menampilkan ikon semut + jejak dotted, instan tanpa durasi | Tidak — muncul instan, bukan animasi (§8A BELUM TERAMATI) |
| 5 | Homepage | Custom cursor — bug kuning-hijau | Bug kecil kuning-hijau mengikuti pointer | Bug kuning-hijau (bentuk CSS) mengikuti pointer secara instan, tanpa durasi | Tidak — gerakan Terverifikasi tanpa durasi terukur |
| 6 | Homepage | Reload — posisi scroll tengah | Halaman kembali di posisi scroll tengah (bagian Mission) | Tidak direplika; halaman dimuat dari atas | Tidak — scroll restoration, bukan animasi (§8A BELUM TERAMATI) |
| 7 | Homepage | Hero "Atlas Courses Two Atlas Courses Two" | Huruf putih dan biru gelap sangat besar di atas bentuk abstrak warna-warni, bug kecil di atas huruf "o" pada "Atlas Courses Two" | Dibangun dengan bentuk abstrak warna-warni (bentuk CSS) dan bug dekoratif di atas huruf "o"; pembagian warna dirender sebagai "Atlas Courses Two" biru gelap dan sisanya putih (pembagian per kata tidak tercatat di laporan) | Tidak — bentuk dan bug adalah stand-in CSS, bukan gambar asli |
| 8 | Homepage | Our Mission. | "Atlas Courses Two Atlas Courses Two is a new kind of professional Atlas Courses Two control service covering Brighton & Worthing, redesigned for the 21st cent" (akhir tertutup strip cookie) + "Don't worry, the Atlas Courses Two can Atlas Courses Two them." | Dikutip verbatim sampai huruf terakhir yang terbaca, tanpa dilengkapi | Tidak — akhir paragraf tertutup strip cookie (§12) |
| 9 | Homepage | Our Process. / Where do we cover? / Responsible Atlas Courses Two Control | 3 langkah proses, daftar area, "We are members of BPCA and Think Wildlife." + badge BPCA dan THINK WILDLIFE | Dibangun apa adanya; badge sebagai label teks | Tidak |
| 10 | Homepage | Contact Us. / footer | "hello@atlascoursestwo.example", "01273 634 826 Brighton", "01903 641 362 Worthing", "© Atlas Courses Two Atlas Courses Two 2026", "Privacy Policy" | Dibangun apa adanya | Tidak |
| 11 | Homepage | Ikon telepon merah kiri bawah | Ikon telepon merah di kiri bawah | Lingkaran merah polos (stand-in bentuk saja, tanpa glyph) | Tidak — glyph tidak tersedia sebagai aset |
| 12 | Homepage | Baris kredit footer | "Web Design by …" sebagian tertutup strip cookie | Tidak dibangun | Tidak — tertutup strip cookie (§12) |
| 13 | Halaman kedua | Insects (second view) | "Insects Atlas Courses Two Control" putih di atas bentuk abstrak yang sama, navigasi biru yang sama | Dibangun sebagai second view (klik "Insects" di menu Pests; klik "Home" kembali ke homepage); hanya hero + navigasi yang dibangun karena hanya itu yang dikutip dari halaman kedua | Tidak — dibangun sebagai second view |
| 14 | Halaman kedua | Form kontak | Tidak diisi; label field tidak terbaca | Tidak dibangun | Tidak — label tidak teramati (§12) |
| 15 | Semua | Strip cookie | "We use Cookies. Continue or Learn More", biru kecil kanan bawah, tidak diklik | Tidak ada di build | Tidak — strip cookie tidak pernah dibangun (§12) |
| 16 | Semua | Cookie / pop-up / chat widget | Hanya strip cookie kecil (lihat baris 15) | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Layar loading biru + teks bergulir: bukan gerakan terverifikasi; wording penuh teks bergulir tidak teramati (hanya fragmen) — tidak dibangun.
- Perubahan warna "We Atlas Courses Two." saat scroll: bukti hanya beda antar load, bukan gerakan dalam satu tampilan — tidak diimplementasikan; build memakai keadaan pass pertama (oranye / "Insects" krem).
- Reload di posisi scroll tengah: scroll restoration, bukan animasi — tidak direplika.
- Akhir paragraf mission dan baris kredit footer: tertutup strip cookie — tidak dilengkapi dan tidak dibangun.
- Form kontak halaman Insects: label field tidak terbaca — tidak dibangun.
- Inspeksi terminal situs ini diblokir (Cloudflare 403) — tidak ada nilai CSS terukur sama sekali; semua durasi §8A tetap "tidak tercatat".
- Foto/gambar dan ikon asli (bentuk abstrak, bug, semut, telepon): aset gambar; build memakai bentuk CSS sebagai stand-in.
