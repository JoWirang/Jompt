# Laporan Beda — Maren Lind Plus (gabungan No. 793)

Perbandingan antara situs asli (laporan inspeksi batch 119) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Logo + navigasi | Logo geometris abstrak putih kiri atas; navigasi vertikal "Home", "Projects", "About", "Careers" | Logo diganti bentuk geometris sederhana (kotak berputar); navigasi vertikal dibangun; "Home"/"Projects" berpindah view, "About"/"Careers" teks statis (halaman itu tidak dibuka di observasi) | Tidak |
| 2 | Homepage | Hero | "Maren Lind Plus is a brand and user experience innovation company" di atas latar gradient abu; background fade hitam → gradient abu saat load | Dibangun dengan fade-in 0,3 detik, delay 0,3 detik; latar gradient diganti latar hitam polos dengan teks putih | Tidak — §8A r1 Terverifikasi, fill terminal |
| 3 | Homepage | Heading kedua | "combining intensive technology with formal design expertise." abu pucat, muncul saat scroll | Dibangun; muncul dengan fade 0,3 detik (delay 0,3 detik) saat masuk viewport | Tidak — §8A r2 Terverifikasi, fill terminal (fade saja; slide tidak dibangun) |
| 4 | Homepage | Klien | "Select Clients:" + "The New York Times", "Microsoft", "Google", "THE NOBEL PRIZE", "Mount Sinai", "Cartier" | Dibangun sebagai baris teks (bukan logo gambar) | Tidak — logo sebagai teks |
| 5 | Homepage | Selected Projects | "Maren Lind Plus · Selected Projects:" + 6 proyek, judul merah muda salmon + "See Project →" | Dibangun apa adanya; gambar proyek diganti placeholder berlabel dengan deskripsi dari §7; gambar fade 0,5 detik ease saat masuk viewport | Tidak — §8A r2 Terverifikasi (gambar 0,5 detik) |
| 6 | Homepage | Hover | Hover navigasi, judul proyek, "See Project →", "See all projects →", tautan sosial, field email: tanpa perubahan | Tanpa efek hover | Tidak — §8A r3 BELUM |
| 7 | Homepage | Gambar NYT | Gambar termuat telat setelah tampil sebagai panel hampir hitam | Placeholder tampil langsung tanpa delay | Tidak — §8A r4 BELUM (loading) |
| 8 | Homepage | Footer | "See all projects →" besar, textbox "Email Sign Up →" + "Sign up for occasional updates", "© Maren Lind Plus 2026", "Instagram · Twitter" | Dibangun apa adanya; "See all projects →" membuka view Projects; field email kosong (tidak ada yang diketik) | Tidak |
| 9 | Projects | Grid 15 proyek | Grid dua kolom, tiap proyek judul + disiplin + "Go to project →"; "Projects" di navigasi merah muda salmon (aktif); kontrol "a —●— A" kanan atas (tidak di-hover) | Dibangun sebagai view kedua di file yang sama, 15 proyek lengkap dengan disiplinnya; kontrol "a —●— A" teks statis tanpa efek hover | Tidak — §11 |
| 10 | Projects | Hover "Moo" | Tanpa perubahan | Tanpa efek hover | Tidak — §8A r3 BELUM |

## Yang tidak bisa direplika (dan kenapa)

- §8A 2/4 — fill terminal hanya r1 (hero fade 0,3 detik, delay 0,3 detik) dan r2 (heading/section fade 0,3 detik delay 0,3 detik; gambar fade 0,5 detik ease). Nilai terminal lain (gambar 0,5 detik saat muat untuk r4) adalah terminal-only.
- Koreksi terminal: varian slide gM (x -100→0, 1 detik) tidak dipakai di homepage — hanya varian fade Ic yang dipakai; "slide" pada r2 TIDAK terukur dan tidak dibangun sebagai gerakan slide. Class body-transition (background-color 0,25 detik) 0× di homepage, tidak terpakai.
- Gambar proyek asli tidak bisa dipakai — placeholder berlabel.
- Isi halaman About dan Careers tidak dibuka di observasi — tidak dibangun (hanya Projects sebagai halaman kedua).
- Kontrol ukuran teks "a —●— A" tidak di-hover di observasi — teks statis tanpa efek.
