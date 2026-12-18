# Laporan Beda — Atelier Nord Digital (gabungan No. 734)

Perbandingan antara situs asli (laporan inspeksi batch 107) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Jam UK live (§8A r1) | Jam live berubah nilai — "[05 58]." lalu "[05:59]." lalu "[06:00]."; titik dua berkedip | Dibangun sebagai jam JS asli zona UK (Europe/London) dengan titik dua berkedip 1 detik step-start infinite (terukur terminal, FILL §8A) | Tidak — §8A r1 Terverifikasi, nilai 1 detik adalah kedip titik dua |
| 2 | Homepage | Scroll reveal (§8A r2) | Kolom mengembang, kalimat tengah muncul baris per baris, kartu proyek bergeser posisi | Reveal saat scroll dengan transisi stand-in 0,6 detik (§11); mekanisme word-mask translateY terpetakan di terminal, durasi tidak tercatat | Tidak — §8A r2 Terverifikasi, durasi tetap "tidak tercatat"; 0,6 detik adalah stand-in, bukan fill |
| 3 | Homepage | Layar loading 0%–80% (§8A r3) | Persentase loading, lalu halaman utama setelah sekitar 10 detik di setiap load | Tidak ada loading screen yang dibangun (preseden 606/608/616) | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover "SCHEDULE CALL" (§8A r4) | Border persegi tipis terang muncul, tanpa gerakan | Border swap saat hover (outline dashed abu-abu → solid putih), tanpa gerakan/transisi | Tidak — §8A r4 BELUM |
| 5 | Homepage | Lima kolom atas | "INTRO" / "POSITION" / "RECOGNITION" / "BRANDS" / "CONNECT" beserta isi masing-masing kolom | Dibangun apa adanya | Tidak |
| 6 | Homepage | Pernyataan tengah | "I founded Code Resolution®, an engineering-led studio for WordPress, web apps and AI agents. I work directly and for agencies²⁰." / "I lead the engineering and the launches, with a studio collective on design. Built for press and polish." / "I'm rooted in England, close to the legendary home of Robin Hood" / "I'm a devoted father of two and a husband. I ride a Triumph" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Strip proyek | 18 nama proyek: "288 Brooklyn" sampai "It's Better Live" | Dibangun apa adanya sebagai label statis tanpa tautan (§11 — klik kartu ditolak saat observasi) | Tidak |
| 8 | Homepage | Toggle "Projects ① Awards ②" | Toggle beralih ke view Awards; hover toggle tidak ada perubahan yang jelas terlihat | Toggle beralih antara strip proyek dan view Awards; hover tanpa perubahan | Tidak |
| 9 | Awards view | Halaman kedua (view) | "Awards ②" / "Exit awards view" / "VIEW SITE" / "RETURN KEY [ENTER]" / "SPECIAL KUDOS AWARD" / "Margate House Films" / 6 baris award | Dibangun apa adanya sebagai view di file yang sama; "Exit awards view" kembali ke strip proyek | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Layar loading "0%"–"80%" — TIDAK dibangun (preseden 606/608/616) — hanya dicatat di §12 spec dan §8A r3 (BELUM).
- Situs eksternal proyek-proyek di strip bawah — klik kartu proyek ditolak saat observasi (tidak terlihat/tertutup), jadi tidak ada yang dibuka; kartu dibangun sebagai label statis tanpa tautan (§11).
- Tidak ada cookie banner, pop-up, atau modal di situs ini.
