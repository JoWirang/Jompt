# Laporan Beda — Ridgeline 92 (gabungan No. 436)

Perbandingan antara situs asli (laporan inspeksi batch 48) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Pill "Book a meeting" | Krem pucat di hero gelap, biru terang di latar krem; perubahan instan tanpa fade/slide yang tertangkap | Header pill berganti krem → biru secara instan saat scroll melewati hero (tanpa transisi) | Tidak — perubahan warna instan, bukan animasi |
| 2 | Homepage | Nama klien "Trusted by…" | "Brønnøysundregistrene" di satu screenshot, area yang sama kosong krem di screenshot berikutnya (rotasi/fading) | Rotasi JS antara "Brønnøysundregistrene" dan area kosong (interval placeholder) | Tidak — durasi asli "tidak tercatat" |
| 3 | Homepage | Hover footer "Book a meeting" | Teks tombol tampak biru saat hover, dengan isian krem; observasi satu frame | Tidak ada perubahan hover | Tidak — tidak terkonfirmasi sebagai transisi animasi |
| 4 | Homepage | Klik "About" | Lompat instan ke bagian About (anchor) | Anchor link biasa, tanpa smooth scroll | Tidak |
| 5 | Homepage | Reload | Browser mengembalikan posisi scroll di footer; tidak ada animasi entrance | Tidak ada animasi entrance | Tidak |
| 6 | Homepage | Paragraf About | Ujung kata tertutup banner cookie: "expe[rtise…]", "proble[ms…]", "th[e]…" | Hanya karakter yang terbaca yang ditampilkan ("expe", "proble", "th"); kata tidak dilengkapi | Tidak — teks yang tertutup tidak boleh dilengkapi |
| 7 | Homepage | Nama klien | "Brønnøysundregistre[ne — terpotong / covered by cookie banner]" di satu tampilan; nama lengkap "Brønnøysundregistrene" terbaca di screenshot lain | Rotasi memakai nama lengkap "Brønnøysundregistrene" sesuai §8A.2 | Tidak |
| 8 | Homepage | Banner cookie | Ada di kanan bawah setiap screenshot: "We collect cookies to analyse our website traffic and performance; we never collect any personal data." / "No thanks" / "That's okay" | TIDAK ada di build; teks hanya di §12 spesifikasi | Tidak — banner tidak pernah direplika di build |
| 9 | Homepage | Bagian "WORK WITH US" | Heading tidak terbaca; viewport tampil sebagai krem kosong | Viewport krem kosong tanpa teks; heading tidak ada di build | Tidak — teks tidak pernah terbaca |
| 10 | Homepage | Layanan tertutup | "Artificial Intelligence +", "Front-End +", "Back-End", "Data Architecture" terlihat; deskripsinya tidak terlihat | Hanya judul yang ditampilkan; tidak ada deskripsi yang dikarang | Tidak — deskripsi tidak pernah terlihat |
| 11 | Homepage | Foto About / Services / Clients | Foto tangan di atas figur robot biru; profil kepala halftone biru; kubus 3D abu-abu di latar hitam | Placeholder berlabel "[GAMBAR] …" | Tidak — foto asli tidak tersedia |
| 12 | Homepage | Footer | Kata latar serif besar blur "People Mad…" / "Ridgeline 92"; tidak ada copyright yang terbaca | Kata latar besar dengan blur, teks "People Mad…" / "Ridgeline 92"; tidak ada copyright | Tidak |
| 13 | Semua | Loading screen, counter | Tidak ada yang terlihat | Tidak direplika | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto About, Services, dan Our Clients: diganti placeholder berlabel; foto asli tidak tersedia.
- Banner cookie: teksnya hanya ada di §12 spesifikasi; tidak direplika di build sesuai aturan.
- Teks yang tertutup banner cookie tidak dilengkapi; hanya karakter yang terbaca yang ditampilkan di build.
- Nama klien selain "Brønnøysundregistrene" tidak pernah terbaca; rotasi di build hanya bergantian antara nama itu dan area kosong.
- Interval rotasi nama klien di build adalah placeholder implementasi (durasi asli "tidak tercatat").
- Heading "WORK WITH US" tidak pernah terbaca; bagian itu tampil sebagai viewport krem kosong di build.
