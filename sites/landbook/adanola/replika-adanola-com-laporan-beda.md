# Laporan Beda — Halden Active (gabungan No. 310)

Perbandingan antara situs asli (laporan inspeksi batch 22) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero slideshow | Slide 1 "NEW IN — MINI & MIDI SKIRTS & SKORTS"; slide 2 "The Signature Collection" setelah klik "Go to slide 2" | Direplika via JS: 2 slide + titik "Go to slide 1" / "Go to slide 2"; pergantian slide seketika (durasi transisi di build adalah placeholder implementasi) | Tidak — durasi asli "tidak tercatat" |
| 2 | Homepage | Mega-menu "SHOP" | Panel putih lebar penuh terbuka seketika saat hover | Direplika via JS: panel muncul saat hover pada "SHOP" (tanpa gerakan slide/fade) | Tidak |
| 3 | Homepage | Pop-up "JOIN THE CLUB" | Muncul pada load pertama, ditutup dengan "Close dialog", tidak muncul lagi setelah reload | TIDAK direplika di build (hanya §12 spesifikasi) | Tidak — pop-up tidak pernah direplika |
| 4 | Homepage | Hover "Ultimate Leggings" | Tidak ada perubahan gambar yang jelas | Tidak ada perubahan (kartu statis) | Tidak |
| 5 | Homepage | Foto hero / produk / koleksi | Foto asli | Placeholder berlabel "[Placeholder image]" | Tidak — foto asli tidak tersedia |
| 6 | Homepage | Scroll reveal | Tidak ada fade/slide yang terlihat | Tidak ada reveal | Tidak |
| 7 | Homepage | Logo pers "As seen in" | Nama-nama pers (beberapa terpotong dalam teks halaman) | Semua nama yang tercatat ditampilkan sebagai teks | Tidak |
| 8 | About Us | Judul | "MEET YOUR EVERYDAY UNIFORM" (di teks halaman "MEET YOUREVERYDAYUNIFORM") | "MEET YOUR EVERYDAY UNIFORM" (bentuk yang terlihat di layar); varian dicatat di §12 | Tidak |
| 9 | Footer | Tautan dan ReviewHub | Lengkap seperti di laporan | Lengkap, verbatim | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Semua foto (hero, produk, koleksi): diganti placeholder berlabel.
- Pop-up newsletter "JOIN THE CLUB": tidak direplika (aturan keras).
- Durasi transisi pergantian slide hero di build adalah placeholder implementasi (durasi asli "tidak tercatat").
- Tidak ada cookie banner yang direplika (tidak ada yang terlihat saat observasi).
