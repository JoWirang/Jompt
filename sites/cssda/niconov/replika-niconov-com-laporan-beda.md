# Laporan Beda — Elena Vance Systems (gabungan No. 617)

Perbandingan antara situs asli (laporan inspeksi batch 84) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — hero asterisk | Asterisk biru slow reveal saat load | Asterisk tampil (digambar CSS); tanpa reveal lambat | Tidak — §8A BELUM, "tidak tercatat" |
| 2 | Homepage | Scroll — "IF YOU NEED TO" highlight | Item aktif tampil putih, item lain abu-abu redup | Item aktif putih, lainnya abu-abu redup; item aktif berubah mengikuti scroll dengan color + transform 400ms cubic-bezier(0.4,0,0.2,1) | Tidak — §8A Terverifikasi, nilai terpetakan dipakai |
| 3 | Homepage | Scroll — "HOW IT WORKS" pinned | Kolom kiri pinned sementara kartu di-scroll | Kolom kiri sticky; kartu di-scroll di kanan | Tidak — §8A BELUM, sticky saja |
| 4 | Homepage | Hover — nav pill | Dot biru kecil muncul di kiri label; pill tetap abu-abu pucat, teks hitam | Dot biru muncul saat hover; pill tetap abu-abu pucat, teks hitam; tanpa durasi | Tidak — §8A BELUM |
| 5 | Homepage | Hero | "I HELP YOU BECOME THE OBVIOUS CHOICE — EVEN WHEN COMPETITORS ARE CHEAPER" besar hitam; "Elena Vance Systems" + foto potret bundar; "WEBSITES, POSITIONING AND MARKETING TOOLS FOR COMPLEX PRODUCTS WITH LONG SALES CYCLES"; asterisk biru 3D; tombol "+" biru; nav "SERVICES" / "WORK" / "ABOUT" / "CONTACT"; tombol "TG" biru dan "WA" hijau | Dibangun apa adanya; foto potret sebagai placeholder berlabel; asterisk digambar CSS | Tidak |
| 6 | Homepage | "IF YOU NEED TO" | 5 item verbatim (§7); item pertama putih (aktif), lainnya abu-abu redup; foto laptop di tengah, latar hitam | Dibangun apa adanya; foto laptop sebagai placeholder berlabel | Tidak |
| 7 | Homepage | Statement | "YOU DON'T HAVE TO COORDINATE DIFFERENT TEAMS — I RUN THE WHOLE PROJECT AND TAKE RESPONSIBILITY FOR EVERY STAGE. EACH STEP IS SET UP SO THE RESULT ACTUALLY SERVES YOUR GOAL RATHER THAN JUST GETTING DONE." | Dibangun apa adanya | Tidak |
| 8 | Homepage | HOW IT WORKS — Case 1 | "NPO PROMETEY" / "A COMPANY WITH ITS OWN ENGINEERING OFFICE AND PRODUCTION WAS MISTAKEN FOR A MIDDLEMAN" / "INDUSTRY DIVERSIFIED B2B MULTIPLE SECTORS" / "VIEW CASE STUDY"; foto pekerja menggerinda baja dengan percikan api | Dibangun apa adanya; foto sebagai placeholder berlabel | Tidak |
| 9 | Homepage | HOW IT WORKS — Case 2 | "BRAISON TECHNOLOGY" / "INDUSTRY SAAS B2B" (sebagian terlihat) | Dibangun hanya dua baris itu; sisanya tidak dibangun | Tidak — sisanya tidak teramati (§12) |
| 10 | Homepage | Section biru melengkung | Section biru melengkung/membulat, tanpa teks dikutip | Section biru melengkung tampil tanpa teks | Tidak — tidak ada teks teramati |
| 11 | Homepage | Footer | "TELL ME WHAT YOU WANT TO CHANGE" / "hello@elenavancesystems.example" / "SERVICES" / "WORK" / "ABOUT" / "CONTACT" / "WANT MORE DETAIL? TAKE A LOOK AT MY SERVICES" / "VIEW SERVICES" / "©2026 Elena Vance Systems" / "BASED IN SERBIA" / "TAX ID 113516099" / "PRIVACY POLICY" | Dibangun apa adanya | Tidak |
| 12 | Prometey | Second page | H1 "A COMPANY WITH ITS OWN ENGINEERING OFFICE AND PRODUCTION WAS MISTAKEN FOR A MIDDLEMAN"; "ABOUT THE COMPANY:" + teks perusahaan; "Revenue of over $10M, up 64.8% in three years…"; "INITIAL BRIEF:" / "Update an outdated website."; "THE REAL TASK:" + teks; foto besar chuck mesin bubut | Dibangun sebagai view kedua (klik "VIEW CASE STUDY"); foto sebagai placeholder berlabel | Tidak |
| 13 | Semua | Cookie box | Box kecil kanan bawah: "This website uses cookies, including analytics cookies that show how visitors use the site. Learn more in the Privacy Policy." / "ACCEPT" / "DECLINE" | Tidak ada di build | Tidak — teks cookie hanya §12 |

## Yang tidak bisa direplika (dan kenapa)

- Hero asterisk slow reveal (§8A baris 1, BELUM, "tidak tercatat"): tidak tertangkap dua state; build menampilkan asterisk jadi (CSS) tanpa reveal.
- Highlight "IF YOU NEED TO" (§8A baris 2, Terverifikasi): nilai terpetakan dipakai persis — color + transform 400ms cubic-bezier(0.4,0,0.2,1); deskripsi opacity 0→1 400ms easing sama; gambar transform 400ms easing sama.
- Kolom "HOW IT WORKS" pinned (§8A baris 3, BELUM): sticky saja, tanpa durasi.
- Hover nav pill (§8A baris 4, BELUM): dot biru muncul tanpa gerakan — build hover state tanpa durasi.
- Beberapa foto gagal decode di screenshot — build memakai placeholder berlabel (§11), bukan foto asli.
- Case 2 "BRAISON TECHNOLOGY" hanya sebagian terlihat — sisanya tidak dibangun (§12).
- Teks yang tertutup cookie box di beberapa posisi — tidak dilengkapi (§12).
- Cookie box hanya §12, tidak dibangun.
