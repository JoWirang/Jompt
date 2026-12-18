# Laporan Beda — Solstice Works 91 (gabungan No. 1076)

Perbandingan antara situs asli (laporan inspeksi batch 176) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero heading (§8A r1) | Samar abu-abu pucat di load 1–2, hitam tebal solid + highlight kuning-hijau di reload final | Dibangun state settle: hitam tebal + highlight kuning-hijau di belakang "Solstice Works 91: A", "FRESH AND", "CALM" + §11 | Tidak — BELUM (beda antar load) |
| 2 | Homepage | Ilustrasi Lottie (§8A r2) | Ilustrasi hero (telepon/beruang) dan latihan; area ilustrasi latihan tampil putih kosong di capture scroll | Area latihan dibangun sebagai placeholder kosong berlabel; hero beruang + telepon sebagai placeholder berlabel + §11 | Tidak — BELUM |
| 3 | Homepage | Hover "About us" (§8A r3) | Underline muncul saat hover | Underline saat hover dibangun (tanpa gerak) + §11 | Tidak — BELUM |
| 4 | Homepage | Hover "DOWNLOAD THE APP" (§8A r4) | Tanpa perubahan warna terlihat | Tanpa efek hover + §11 | Tidak — BELUM |
| 5 | Homepage | Carousel press / latihan / ulasan (§8A r5) | "Vorige slide" / "Volgende slide"; tidak diklik, tidak ada perubahan tertangkap | Tombol prev/next dibangun sebagai konten statis; tidak ada pergantian slide + §11 | Tidak — BELUM (tidak diuji) |
| 6 | Homepage | Header bar (§8A r6) | Tetap di atas saat scroll | Bar atas dibangun statis di atas halaman (tanpa perilaku sticky) + §11 | Tidak — BELUM (sticky dikecualikan) |
| 7 | Homepage | Panel cookie Cookiebot | Panel putih besar fixed di bawah (~1/4 viewport) di semua screenshot, menutupi bawah hero + footer | TIDAK dibangun; teksnya hanya di §12 spec/prompt | Tidak — panel cookie tidak pernah dibangun |
| 8 | Homepage | Footer alamat + email | Tertutup panel cookie di semua screenshot, tidak tertangkap | TIDAK dikutip dan TIDAK dibangun + §11 | Tidak — tidak teramati |
| 9 | Homepage | Logo pers "HOT OFF THE PRESS" | Tujuh gambar logo masih memuat, tidak menampilkan teks | Tujuh placeholder kosong berlabel + §11 | Tidak — belum termuat di observasi |
| 10 | Homepage | Teks isi award | Kecil dan tidak terbaca di screenshot | TIDAK dikutip, TIDAK dibangun + §11 | Tidak — tidak terbaca |
| 11 | Homepage | Fragmen terpotong | "Watching has nev", "I can do thi", "some Solstice Works 91 exer", "refreshing and calming exercis" (terpotong di tepi screenshot) | Dibangun apa adanya, tanpa marker; truncation didokumentasi di §11 | Tidak — verbatim |
| 12 | Homepage | Hero | "Solstice Works 91: A FRESH AND CALM MIND" + "DOWNLOAD THE APP" + "CHOOSE YOUR ANIMAL" di telepon | Dibangun apa adanya | Tidak |
| 13 | Homepage | Section-section | "THE WORLD OF Solstice Works 91", "HOT OFF THE PRESS", "DISCOVER THE EXERCISES", "PEDAGOGIC MEDIA AWARD" / "RECOGNITION", newsletter, "Recensies" (EMMA, MAX, JAX, MILA, PIPPA) | Dibangun apa adanya | Tidak |
| 14 | Homepage | Footer | "DOWNLOAD THE FREE APP", "Solstice Works 91 FOUNDATION" + tautan, "SIGN UP FOR THE NEWSLETTER", "Copyright © 2026 Solstice Works 91.All rights reserved", "Conditions", "Privacy", "Instagram", "Facebook", "Spotify", "youtube" | Dibangun apa adanya; tautan data-dead | Tidak |
| 15 | Discover the app | Halaman kedua | "DISCOVER THE Solstice Works 91 APP", "Solstice Works 91: the free app for kids that teaches them to find calm in a fun way.", "DOWNLOAD FOR APPLE", "DOWNLOAD FOR ANDROID" | Dibangun sebagai view terpisah di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Hero samar → tebal (§8A r1, BELUM): perbedaan hanya antar load — build memakai state settle reload final.
- Ilustrasi Lottie (§8A r2, BELUM): tidak ada perubahan frame tertangkap dalam satu load; area latihan tampil putih kosong — dibangun sebagai placeholder kosong berlabel.
- Hover (r3, r4) dan carousel (r5): BELUM — underline hover hanya statis; tombol tanpa efek hover; carousel tidak berganti slide.
- Header sticky (r6, BELUM): dikecualikan §8A — bar atas dibangun statis.
- Panel cookie Cookiebot: tidak pernah dibangun; teksnya hanya di §12.
- Alamat jalan dan email footer: tidak tertangkap (tertutup panel cookie) — tidak dikutip, tidak dibangun.
- Teks isi award dan teks isi halaman kedua di bawah tombol unduh: tidak terbaca / tertutup panel cookie — tidak dikutip.
- Stand-in berangka di build ini: TIDAK ADA (1076 0/6, semua BELUM).
