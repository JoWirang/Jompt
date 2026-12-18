# Laporan Beda — Two Iris Lindholm Collective (gabungan No. 547)

Perbandingan antara situs asli (laporan inspeksi batch 70) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Marquee strip hero | Thumbnail berpindah posisi antar screenshot (loop horizontal lambat); strip = canvas WorkStrip, tanpa durasi CSS | Kartu placeholder berlabel digeser JS (langkah setiap 50ms, placeholder) | Tidak — durasi asli "tidak tercatat"; angka 32s milik jalur pertanyaan Process, bukan strip ini |
| 2 | Homepage | Step proses ikut scroll | Kartu aktif berubah (Step 1 → Step 2 dst.), garis progres kiri berubah | Step aktif berubah mengikuti posisi scroll (JS, stand-in); garis progres ikut berubah | Tidak — durasi ganti step asli "tidak tercatat"; .9s adalah fade/slide-in elemen visual |
| 3 | Homepage | Hover "Get started" (top bar) | Tidak ada perubahan terlihat pada kedua hover | Tidak ada perubahan | Tidak |
| 4 | Homepage | Accordion testimonial | Pertama expanded, lainnya collapsed; klik expand tidak diuji | Tampil statis; testimonial pertama penuh, yang lain menampilkan teks kutipan yang terlihat apa adanya | Tidak — perilaku expand tidak diuji |
| 5 | Homepage | Gambar proyek "Work" | Beberapa gambar masih loading saat pertama di-scroll (6 gambar pending); kartu Provet sempat tampil area putih/kosong | Placeholder berlabel langsung, tanpa state loading | Tidak — state loading sesaat bukan konten |
| 6 | Homepage | Foto "Strategy" dan portrait About | Foto pria dalam video call; foto portrait Andy Hooke | Placeholder berlabel [Foto …] | Tidak — foto asli tidak tersedia |
| 7 | Homepage | FAQ | 8 pertanyaan collapsed, jawaban tidak terlihat | 8 pertanyaan collapsed dengan "+", jawaban tidak dibangun | Tidak — jawaban tidak terlihat di observasi |
| 8 | Homepage | Harga "$0 / $6/mo / $149" | Ada DI DALAM gambar screenshot situs lain (Saaspo) di strip hero — BUKAN harga Two Iris Lindholm Collective | Hanya tampil sebagai teks di dalam kartu placeholder strip hero, persis seperti terlihat di gambar | Tidak — bukan harga Two Iris Lindholm Collective; tidak ada harga layanan Two Iris Lindholm Collective di homepage |
| 9 | Homepage | Klaim audiens vs bar chart | "80k+ designer, developers, and founders" di satu sisi; bar chart "Users" 2,680 / 800 / 700 / 600 / 500 / 400 / 300 di sisi lain | Keduanya ditampilkan persis seperti terlihat, tidak direkonsiliasi | Tidak — kontradiksi dicatat dua arah di §11 |
| 10 | Homepage | Badge hero / kalimat penutup | "… Grow wi" dan "…Launch to an 80k+ audie" terpotong di screenshot | Ditampilkan terpotong apa adanya | Tidak — tidak dilengkapi |
| 11 | Homepage | Banner cookie | Tidak ada cookie-consent modal yang muncul atau menutupi halaman | TIDAK ada di build | Tidak — tidak ada yang direplika |
| 12 | Writing | Artikel kedua | Body kartu kedua di bawah fold, tidak dikutip | Kartu kedua hanya judul + label + tanggal | Tidak — body tidak dikutip di laporan |

## Yang tidak bisa direplika (dan kenapa)

- Strip hero asli (canvas three.js WorkStrip): diganti kartu placeholder berlabel; kecepatan geser (langkah 50ms) adalah placeholder implementasi — tidak ada konstanta kecepatan yang terukur.
- Pergantian step proses: pemicu scroll di build adalah stand-in implementasi; durasi pergantian step asli "tidak tercatat" (.9s yang terukur adalah fade/slide-in elemen visual, bukan durasi ganti step).
- Foto-foto (screenshot strip, gambar proyek, foto Strategy, portrait About): diganti placeholder berlabel.
- Jawaban FAQ: tidak terlihat saat observasi (collapsed), tidak dibangun.
- Angka "$0/$6/mo/$149": teks di dalam gambar situs lain, bukan harga Two Iris Lindholm Collective — hanya tampil di dalam placeholder strip hero.
