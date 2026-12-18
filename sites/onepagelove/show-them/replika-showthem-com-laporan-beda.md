# Laporan Beda — Show Craft Cohort Studio (gabungan No. 530)

Perbandingan antara situs asli (laporan inspeksi batch 66) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Nav sticky | Tidak terlihat di screenshot paling atas, muncul sebagai sticky bar setelah scroll | Disembunyikan di atas, muncul sebagai sticky bar setelah scroll melewati hero (kemunculan instan, tanpa transisi) | Tidak — status tetap BELUM TERAMATI; tidak ada durasi terverifikasi |
| 2 | Homepage | Fade seksi/kartu | Seksi dan kartu testimonial memudar masuk saat memasuki viewport | Sama via IntersectionObserver; transisi opacity 600 ms ease — STAND-IN (nilai tidak terukur) | Tidak — stand-in di-disclose di §11 spec dengan nilai aktualnya |
| 3 | Homepage | Hover "Login to your course" | Tidak ada perubahan terlihat | Tidak ada perubahan saat hover; tombol tidak membuka login | Tidak — konsisten dengan observasi |
| 4 | Homepage | Foto load 1 vs load 2 | Foto hero dan potret testimonial blank di load 1, termuat di load 2 | Foto diganti placeholder berlabel "[Foto Rob Hope — …]" dan "[Foto]" | Tidak — pola loading, bukan animasi; tidak ada aset foto asli |
| 5 | Homepage | Durasi chapter | Terlalu kecil dibaca di screenshot, tidak dikutip | Tidak ditampilkan di baris chapter | Tidak — tidak teramati |
| 6 | Homepage | Teks terpotong | Deskripsi fitur instruktur, 2 kutipan testimonial, jawaban FAQ, 2 kutipan akhir terpotong | Fragmen terlihat ditampilkan verbatim, tanpa dilengkapi | Tidak |
| 7 | Homepage | Klik chapter gratis | Hanya meng-scroll ke outline chapter | Sama: klik chapter gratis pertama meng-scroll ke outline | Tidak |
| 8 | Homepage | Klik "Watch Chapter Preview" | Tidak menghasilkan perubahan terlihat; tidak membuka player/modal | Sama: klik tidak menghasilkan perubahan terlihat; tidak ada video player | Tidak |
| 9 | Homepage | Harga | TIDAK ADA harga di mana pun, meski FAQ menyebut pembelian | Tidak ada harga di build | Tidak |
| 10 | Homepage | Ikon fitur instruktur | Ikon persegi kecil, isinya tidak terbaca | Placeholder "[GAMBAR]" | Tidak — isi tidak teramati |
| 11 | Homepage | Poster di belakang foto hero | Poster oranye huruf "a" hitam + lightbox "SHOW Craft Cohort Studio" | Tidak digambar ulang di build | Tidak — hanya dicatat di §11 spec |
| 12 | Semua | Login | Tidak diklik; halaman login tidak diamati | Tombol login tidak membuka apa pun | Tidak — login di luar penugasan |
| 13 | Semua | Cookie / pop-up / chat | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero dan potret testimonial: foto asli tidak tersedia; diganti placeholder berlabel.
- Video player / modal preview: klik preview tidak membuka apa pun yang terlihat di situs asli; tidak dibangun.
- Durasi chapter: terlalu kecil dibaca; tidak ditampilkan.
- Harga: tidak ada di mana pun di situs yang teramati meskipun FAQ menyebut pembelian; tidak ada harga di build.
- Login: tidak diklik saat observasi; halaman login tidak dibangun.
