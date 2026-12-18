# Laporan Beda — Driftless Craft (gabungan No. 635)

Perbandingan antara situs asli (laporan inspeksi batch 87) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero video aerial | Video aerial berputar (frame berubah antar view — tampilan aerial dan posisi lalu lintas berbeda); durasi tidak tercatat | Placeholder video dengan gerak pan/zoom lambat sebagai pendekatan visual; gerak itu BUKAN nilai terukur | Tidak — §8A Terverifikasi, durasi "tidak tercatat"; TIDAK ADA fill terminal (§11) |
| 2 | Homepage | Hover "About Us" | Tidak ada perubahan terlihat | Tanpa perubahan saat hover; klik membuka view About Us | Tidak — §8A BELUM |
| 3 | Homepage | Hover "Properties" | Highlight abu-abu terang di belakang kata "Properties" | Highlight abu-abu saat hover | Tidak — §8A BELUM (perubahan warna, tanpa gerak) |
| 4 | Homepage | Scroll reveal section | Section terungkap berurutan; fade tidak dideskripsikan | Section tampil berurutan tanpa fade yang diklaim | Tidak — §8A BELUM |
| 5 | Homepage | Intro + Discover Properties | "BUILT FOR LONG-TERM RELATIONSHIPS" + paragraf + "Learn more about us >"; "DISCOVER OUR PROPERTIES" (sempat tampil sebagian "DISCOVER OUR" di satu screenshot) | Dibangun apa adanya; heading dibangun lengkap | Tidak |
| 6 | Homepage | Kategori properti | OFFICE / RETAIL / INDUSTRIAL / RESIDENTIAL dengan deskripsi; teks OFFICE/RETAIL/INDUSTRIAL tampil sebagian di akhir ("we can offer ...", "providing ...", "every part of ...") | Dibangun apa adanya; teks tampil sebagian apa adanya | Tidak — teks tampil sebagian sesuai aslinya (§11) |
| 7 | Homepage | Our Difference + CTA + footer | "OUR DIFFERENCE" + paragraf; "Your dedicated real estate partner" + "Contact us >"; footer lengkap (alamat, telepon, email, kolom COMPANY/PROPERTIES, MAILING LIST, copyright) | Dibangun apa adanya | Tidak |
| 8 | Halaman kedua | About Us (/about-us) | Header sama + "Learn more" + "ABOUT US" di atas foto gedung perkantoran kaca | View kedua menampilkan header + "Learn more" + "ABOUT US" + placeholder foto gedung kaca | Tidak — hanya bagian atas yang teramati (§12) |

## Yang tidak bisa direplika (dan kenapa)

- Hero video aerial (§8A baris 1, Terverifikasi): video yang benar-benar berputar, tapi TIDAK ADA fill terminal — elemen `<video muted autoplay loop>` terkonfirmasi di HTML, namun tidak ada durasi video di CSS/HTML; §8A tetap "tidak tercatat". Gerak pan/zoom lambat di build hanya pendekatan visual, bukan nilai terukur.
- Hover "About Us" (§8A baris 2, BELUM, "tidak tercatat"): tanpa perubahan terlihat — build tanpa perubahan hover.
- Hover "Properties" (§8A baris 3, BELUM, "tidak tercatat"): perubahan warna tanpa gerak — build hanya highlight warna, tanpa gerak; kandidat terminal `transition:all 0.4s ease 0s` JANGAN dipetakan.
- Scroll reveal (§8A baris 4, BELUM, "tidak tercatat"): fade tidak dideskripsikan — build tanpa fade yang diklaim; kandidat terminal `fadeIn-up 1s ease both` + `transition:all 1s` JANGAN dipetakan.
- Teks OFFICE/RETAIL/INDUSTRIAL tampil sebagian di akhir — tampilkan apa adanya, JANGAN dilengkapi.
- Isi halaman About Us di bawah bagian atas yang terlihat — tidak teramati — tidak dibangun.
- Isi halaman The Team, Properties, Careers, Self Storage, Contact Us — tidak dibuka — tidak dibangun.
- Video asli tidak bisa dipakai — build memakai placeholder video berlabel.
