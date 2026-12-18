# Laporan Beda — Mintline (gabungan No. 958)

Perbandingan antara situs asli (laporan inspeksi batch 152) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Ribbon hero | Bentuk/posisi pita berubah antar screenshot berurutan dalam satu load: gelombang tinggi → gelombang rendah lebar → gelombang dengan lekukan tengah-kanan | Dibangun BERGERAK — simulasi bentuk pita berubah, loop 6 detik (terukur dari video hero.mp4) + §11 | Tidak — §8A r1 Terverifikasi, durasi terisi dari terminal |
| 2 | Homepage | Intro ungu + logo diamond | Kedua load dimulai dari layar intro ungu polos hanya dengan logo diamond, sebelum hero muncul | Dibangun sebagai INTRO VIEW (bukan loading spinner) + §11 | Tidak — §8A r2 BELUM |
| 3 | Homepage | Fill warna teks Mission | Paragraf besar berubah dari lilac pucat ke putih/biru saat di-scroll | Dibangun dalam STATE AKHIR (teks penuh putih/biru); fill scroll-driven TIDAK dibangun sebagai animasi + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Statistik | "10+", "500+", "80%+" sudah di nilai akhir saat pertama terlihat | Dibangun SETTLED (10+ / 500+ / 80%+) + §11 | Tidak — §8A r4 BELUM |
| 5 | Homepage | Header sticky | Tetap di atas saat scroll | Dibangun sticky + §11 | Tidak — §8A r5 BELUM |
| 6 | Homepage | Hover "Contact Us" / "Read Our Case Studies ↗" | Tidak ada efek terlihat | Dibangun tanpa efek hover + §11 | Tidak — §8A r6 BELUM |
| 7 | Homepage | Badge "SCROLL DOWN" | Tidak ada rotasi yang teramati berubah antar screenshot | Dibangun STATIS + §11 | Tidak — §8A r7 BELUM |
| 8 | Homepage | Kotak cookie pojok kanan-bawah | Hadir di setiap screenshot homepage dan halaman kedua; teks "We value your privacy" + tombol "Customise", "Reject All", "Accept All" | TIDAK dibangun — teks §12 saja + §11 | Tidak |
| 9 | Homepage | Paragraf Mission | "More than 20 years of combined experience in capital markets." — ujung kanan tertutup kotak cookie | Dibangun hanya teks yang tertangkap — ujung yang tertutup TIDAK dilengkapi + §11 | Tidak |
| 10 | Homepage | Our Case Studies | "Fitpass / Movehub", "Helping a Latin American unicorn successfully list on a major stock exchange" | Dibangun apa adanya | Tidak |
| 11 | Homepage | Our Services | "Story" + "Crafting a compelling and coherent narrative that resonates with investors.", "Transaction", "Insight" | Dibangun apa adanya | Tidak |
| 12 | Homepage | CTA + footer | "Let's build something great together.", "Subscribe", "Enter Your Email", "Get In Touch", "WE WORK WITH SENIOR LEADERS, IN PARTNERSHIP AND IN CONFIDENCE.", "Copyright © 2024 Mintline", "Privacy Policy", "Cookie Policy", "Terms & Conditions", "Web Design Northport" | Dibangun apa adanya | Tidak |
| 13 | /privacy-policy/ | Halaman kedua Privacy Policy | Heading "Privacy Policy", "last updated on 24 May 2018", "Introduction", teks pembuka, "Client", "Subscriber", "Visitor", "Applicant", "Data you provide to us", "Data we collect automatically" | Dibangun sebagai view kedua di file yang sama (top view); ujung kanan yang tertutup kotak cookie TIDAK dilengkapi + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Ribbon (§8A r1, Terverifikasi): bentuk pita yang berubah adalah SIMULASI video dengan loop 6 detik terukur (hero.mp4) — video asli tidak ada di build (tanpa aset eksternal) + §11. Lazy-load 1000 ms setelah DOMContentLoaded adalah jeda muat video, bukan durasi animasi.
- Intro (§8A r2, BELUM): durasi loading asli (loader.json 4,0 detik + fade-out 0,8 detik, terminal-only) TIDAK dibangun sebagai animasi — intro dibangun sebagai view yang dimasuki dengan klik + §11.
- Mission (§8A r3, BELUM): fill warna scroll-driven (GSAP scrub 0,75, stagger 0,1 detik/karakter, terminal-only) TIDAK dibangun sebagai animasi — Mission dibangun dalam state akhir + §11; §8A tetap "tidak tercatat".
- Statistik (§8A r4, BELUM): tidak ada count-up terukur — dibangun settled + §11.
- Badge "SCROLL DOWN" (§8A r7, BELUM): SVG statis 90×90, TIDAK ADA keyframe rotasi (terminal) — dibangun statis + §11.
- Kotak cookie (§12): teks §12 saja, TIDAK dibangun — aturan banner cookie; teks yang tertutup kotak cookie (ujung kanan paragraf Mission + Privacy Policy) TIDAK dilengkapi (§11).
- Section Mission ter-pin saat scroll (§11): scroll bolak-balik menampilkan ulang teks Mission yang sama.
