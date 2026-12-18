# Laporan Beda — bramblelabsplus.example (gabungan No. 1151)

Perbandingan antara situs asli (laporan inspeksi batch 191) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero (§8A r1) | Hero dan heading statis di setiap screenshot dalam satu load | Dibangun statis tanpa animasi load + §11 | Tidak — §8A r1 BELUM, durasi "tidak tercatat" |
| 2 | Homepage | Konten muncul saat scroll (§8A r2) | Konten muncul ke view saat scroll; perubahan scroll-driven | Dibangun sebagai halaman panjang dengan scroll normal, tanpa animasi reveal + §11 | Tidak — §8A r2 BELUM, durasi "tidak tercatat" |
| 3 | Homepage | Dropdown "Technical Services" (§8A r3) | Menu muncul instan setelah hover; 10 item layanan tertangkap | Dibangun sebagai dropdown hover dengan 10 item yang sama + §11 | Tidak — §8A r3 BELUM; terminal: transisi 0,1 detik (kandidat, terminal-only, tidak masuk §8A) |
| 4 | Homepage | Hover tombol hero (§8A r4) | State tombol lebih gelap / menyala; perubahan warna saja | Dibangun dengan perubahan warna saat hover, tanpa animasi terlihat + §11 | Tidak — §8A r4 BELUM; terminal: transisi warna 0,1 detik (kandidat, terminal-only) |
| 5 | Homepage | Sticky header (§8A r5) | Bar navigasi tetap di atas saat scroll | Header dibangun tetap di atas saat scroll + §11 | Tidak — §8A r5 BELUM; terminal tidak menemukan mekanisme pinning di file tema (dicatat di §11/§12, bukan diubah sepihak) |
| 6 | Homepage | Hero | "Penetration Testing, Cyber Consultancy, Training." / "Cyber security that works with your business, not against it." / "Technical Services" / "Training Services" | Dibangun verbatim + §11 | Tidak |
| 7 | Homepage | Intro | Empat paragraf, termasuk dua paragraf yang hampir sama ("Our experienced team..." dan "Our team of cyber security consultants...") | Dibangun verbatim, keempatnya + §11 | Tidak |
| 8 | Homepage | "Why bramblelabsplus.example?" | "Our Mission" / "Our Vision" / "Our Team" + tiga paragraf (paragraf pertama dan ketiga identik) | Dibangun verbatim + §11 | Tidak |
| 9 | Homepage | "Recent News" | "Password Cracking 101+1" + deskripsi + "READ MORE"; "Cyber Awareness 101" + deskripsi + "READ MORE" | Dibangun verbatim sebagai dua kartu berita + §11 | Tidak |
| 10 | Homepage | "The Team" / "Accreditations" | Hanya judul, tanpa teks isi lain yang tercatat | Dibangun sebagai judul saja + §11 | Tidak |
| 11 | Homepage | "Testimonials" | "bramblelabsplus.example delivered an outstanding penetration test..." / "Head of IT, Financial Services"; sebagian terpotong di tepi bawah pada satu view | Dibangun verbatim + §11 | Tidak — posisi pastinya tidak sepenuhnya pasti (lihat §12) |
| 12 | Homepage | Call-to-action | "Ready to get started?" / "Let's discuss your security needs." / "+44(0)333 210 1337" / "Speak to us" | Dibangun verbatim + §11 | Tidak |
| 13 | Homepage | Footer | Alamat "bramblelabsplus.example Limited" / "Silvaco Technology Centre" / "Compass Point" / "St Ives" / "Cambridgeshire" / "PE27 5JL"; 12 layanan; "Cookies Policy" / "Privacy Policy"; "© bramblelabsplus.example 2026" / "Company number: 11377040" | Dibangun verbatim + §11 | Tidak |
| 14 | Halaman kedua | About bramblelabsplus.example | "Home → About bramblelabsplus.example" / "About bramblelabsplus.example." / "The people behind the company" / "Learn more about bramblelabsplus.example." / "The Team" / "Accreditations" di atas foto gelap tangan yang saling bergandengan | Dibangun sebagai view kedua dengan teks yang sama + §11 | Tidak |
| 15 | Homepage | Kotak cookie | Kotak hitam kecil di kanan bawah pada setiap view, tidak ditutup | TIDAK dibangun; teksnya hanya di §12 spesifikasi/prompt + §11 | Tidak — cookie tidak pernah dibangun |
| 16 | Homepage | Foto hero / foto berita / foto About | Foto gelap hero, foto besar kartu berita, foto tangan bergandengan di halaman About | Dibangun sebagai placeholder kotak berlabel [GAMBAR] + §11 | Tidak — foto asli tidak tersedia sebagai aset |

## Yang tidak bisa direplika (dan kenapa)

- Semua baris §8A (r1–r5, BELUM): durasi "tidak tercatat" — build statis / tanpa animasi yang terlihat, sesuai observasi.
- Dropdown (r3) dan hover tombol (r4): terminal mengukur transisi 0,1 detik untuk keduanya (kandidat, terminal-only) — terlalu cepat untuk tertangkap di screenshot, konsisten dengan "muncul instan"; nilai ini TIDAK masuk §8A dan tidak dipakai sebagai animasi terlihat di build.
- Sticky header (r5): observasi browser menyebut bar tetap di atas; file tema yang diunduh terminal tidak menunjukkan mekanisme pinning — build mengikuti observasi (header tetap di atas) dan perbedaan ini dicatat di §11/§12.
- Kotak cookie: TIDAK dibangun; teksnya hanya di §12.
- Foto asli tidak tersedia sebagai aset — dibangun sebagai placeholder kotak berlabel [GAMBAR].
- "The Team" dan "Accreditations" di homepage hanya judul tanpa isi — dibangun apa adanya.
- Halaman "Knowledge Base", "Training Courses", dan halaman arahan "Technical Services" tidak dibuka saat observasi — tidak dibangun.
