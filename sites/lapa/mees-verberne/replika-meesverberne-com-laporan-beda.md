# Laporan Beda — Julian Weber Group (gabungan No. 421)

Perbandingan antara situs asli (laporan inspeksi batch 45 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Logo pixel-bird kecil, nav "INDEX / WORK / ABOUT / CONTACT", ikon Instagram dan LinkedIn; "INDEX" aktif dengan garis bawah oranye | Sama, verbatim; "INDEX" aktif dengan garis bawah oranye | Tidak |
| 2 | Homepage | Hero | Headline raksasa "Julian Weber Group" biru navy gelap di atas krem, potret besar di kiri, pill abu-abu kecil di tengah bawah | Sama, verbatim; potret berupa blok placeholder netral berlabel | Tidak |
| 3 | Homepage | Pill hero | Laporan menyebut pill "ALL WORKS"; HTML yang terkonfirmasi berbunyi "All projects" (menuju /work) | "All projects" — sesuai HTML terkonfirmasi; "ALL WORKS" hanya §12 | Tidak |
| 4 | Homepage | Intro | "Creative Developer & Designer" / "Freelance" (berulang) | Sama, verbatim | Tidak |
| 5 | Homepage | Proyek | "PROJECTS", grid dua kolom 23 entri dengan caption verbatim | Sama, 23 entri verbatim; gambar berupa blok placeholder netral berlabel judul | Tidak |
| 6 | Homepage | Tombol proyek | Laporan menulis "ALL PROJECTS"; HTML yang terkonfirmasi berbunyi "All projects" | "All projects" — sesuai HTML terkonfirmasi | Tidak |
| 7 | Homepage | DESIGN | "DESIGN", kredit "Ronald de Groot" (berulang), label "Client" dan "Development", tahun 2019–2026 | Sama, verbatim | Tidak |
| 8 | Homepage | Layanan + klien | Paragraf layanan dan daftar klien ada, tetapi teks/namanya tidak dikutip verbatim dalam laporan | Tidak dibangun (tidak ada teks untuk dikutip) — hanya §12 | Tidak — jangan dikarang |
| 9 | Homepage | Mosaik pixel load/navigasi | Grid kotak pixel krem menutupi layar lalu hilang saat reload dan navigasi ke Work; durasi total tidak tercatat | Overlay mosaik pixel yang menghilang selama 2 detik sebagai stand-in simulasi (nilai asli total transisi tidak tercatat) | Tidak — lihat "Yang tidak bisa direplika" |
| 10 | Homepage | Scroll reveal | Potret + gambar proyek fade/slide in saat masuk viewport | Reveal opacity + transform 600ms ease-out dengan delay berjenjang — nilai TERUKUR dari CSS situs (`.inview`) | Tidak |
| 11 | Homepage | Hover INDEX | Garis bawah oranye muncul; perubahan instan tanpa gerakan terukur | Garis bawah oranye tampil sebagai keadaan aktif "INDEX"; tanpa animasi hover | Tidak |
| 12 | Homepage | Hover pill/baris proyek | Tidak ada perubahan terlihat | Tidak ada perubahan terlihat | Tidak |
| 13 | Homepage | Cookie banner | Tidak ada banner cookie yang teramati | TIDAK dibangun (tidak ada yang teramati) | Tidak |
| 14 | Work | Heading + grid | "WORK", grid proyek featured yang sama, nomor 01–23 ("Movement Emotion Storytelling Intention 01 Mikki Sindhunata", "Createurs d'ambiance 02 De Honneurs", "Discover The world 03 CarChallenge"), tahun arsip 2019–2026 | Sama, verbatim; 3 entri pertama ditampilkan sebagai contoh grid, sisanya tercakup di grid homepage | Tidak |
| 15 | Work | Arsip lengkap | Entri arsip di bawah 23 featured [terpotong] di tampilan teks browser | TIDAK dilengkapi — hanya catatan [terpotong] (§12) | Tidak — jangan dikarang |
| 16 | Footer | CONNECT | "CONNECT", "Ready to take your digital project to the next level? Feel free to reach out to me for inquiries, collaborations, or just to say hello!", tanda tangan serif besar "Julian Weber Group", "Venray", "The Netherlands", "hello@julianwebergroup.example", "+31 6 28839393", "© 2026 Julian Weber Group", "All rights reserved" | Sama, verbatim; footer dibangun sebagai blok gelap (lihat kontradiksi di bawah) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Mosaik pixel saat load/navigasi: durasi total transisi tidak tercatat (nilai 2000ms dari CSS adalah durasi satu siklus blok `blockAnim-*`, bukan durasi total transisi halaman). Build memakai animasi menghilang 2 detik sebagai stand-in simulasi; §8A #1 tetap "tidak tercatat".
- Foto potret dan foto proyek asli tidak bisa dipakai di file mandiri — build memakai blok placeholder netral berlabel judul proyek.
- "De Honneurs" dan "STOER Bikes" tidak ada sebagai teks halaman di HTML statis (hanya di nama file media/URL proyek) — dikutip karena terlihat di layar saat observasi; dicatat di §11.
- Pill hero "ALL WORKS" tidak terkonfirmasi di HTML (kata "WORKS" 0×); build memakai "All projects" yang terkonfirmasi; "ALL WORKS" hanya §12.
- Paragraf layanan, daftar klien, dan entri arsip di bawah 23 featured tidak dikutip verbatim / [terpotong] — tidak dikarang, hanya §12.
- Kontradiksi internal laporan soal footer, dicatat dua arah: §1 laporan menyebut footer "CONNECT" sebagai blok gelap ("dark 'CONNECT' footer block"), sementara §3 laporan menyebut teks footer hitam di atas krem ("black footer text on beige"). Build memakai blok gelap sesuai §1; §7 spesifikasi mengikuti §3. Tidak direkonsiliasi.
- Beberapa gambar proyek dilaporkan belum ter-decode saat first paint (perilaku loading browser, bukan animasi).
- Tidak ada banner cookie yang teramati di situs ini — tidak ada yang dibangun.
