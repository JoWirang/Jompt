# Laporan Beda — Forma Lab Nine (gabungan No. 404)

Perbandingan antara situs asli (laporan inspeksi ulang batch 41 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Logo "Forma Lab Nine" di kiri, tombol "menu" di kanan | Sama, verbatim; tombol "menu" membuka overlay | Tidak |
| 2 | Homepage | Hero | Headline "Intelligent digital experiences that build brands & grow businesses."; paragraf verbatim; video still + tombol "Play" | Sama, verbatim; video berupa kotak still placeholder + tombol "Play" (tidak memutar) | Tidak |
| 3 | Homepage | Ambitious designs | "Ambitious designs" + 7 kartu work (Esch Capitale Culturelle, Aalt Stadhaus, Cour grand-ducale, Fräiraim Festival, Craft_3.0, A Colônia Luxemburguesa, Lëtzebuerger Journal); 4 subjudul terlihat, 3 tidak terlihat | Sama; 4 kartu dengan subjudul verbatim, 3 kartu tanpa subjudul; kartu berupa placeholder berwarna | Tidak |
| 4 | Homepage | View all | Tombol "View all" | Sama, verbatim | Tidak |
| 5 | Homepage | Penutup | "Process, partnership & performance" + paragraf verbatim + "We build brands, solutions & connections." (teks tubuh) + "Your company deserves that edge." + "Let’s talk" | Sama, verbatim | Tidak |
| 6 | Homepage | Baris abu-abu raksasa | "[terpotong]uild brands, solutions & [terpotong]" — terpotong di tepi, posisi berbeda antar tangkapan scroll, tanpa gerakan berwaktu terukur | Teks lengkap "We build brands, solutions & connections." ditampilkan statis (tanpa animasi marquee) | Tidak — lihat "Yang tidak bisa direplika" |
| 7 | Homepage | Menu overlay | Klik "menu" → menu hitam layar penuh (Works, Approach, Careers, Contact, EN, FR, hello@formalabnine.example, 1535° Creative Hub Differdange, +352 26 30 28 89), tanpa gerakan perantara tertangkap | Sama, verbatim; muncul seketika saat diklik (tanpa gerakan) | Tidak |
| 8 | Homepage | Load | Bar hitam tipis + halaman putih hampir kosong lalu hero muncul (indikator loading, bukan animasi terverifikasi) | Tidak dibangun sebagai animasi (indikator loading) | Tidak |
| 9 | Homepage | Hover menu | Hover "menu" 2×: tidak ada perubahan terlihat | Hover "menu" tidak mengubah apa pun | Tidak |
| 10 | Homepage | Dialog privasi | "We value your privacy" + "Customise" / "Reject All" / "Accept All", tetap terbuka di kanan bawah | TIDAK dibangun (hanya §12) | Tidak — dialog tidak pernah direplika |
| 11 | Works | Success stories | "Success stories", "Why tell you, when we can show you?", dua gambar work (judul di bawah lipatan → tidak terlihat) | Sama, verbatim (tampilan kedua di file yang sama); dua placeholder gambar tanpa judul | Tidak |
| 12 | Footer | Footer gelap | "Works", "Approach", "Contact", "Privacy Policy", "Cookies", "Instagram", "Facebook", "Twitter" | Sama, verbatim | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Video hero asli tidak bisa dipakai di file mandiri dan pemutarannya TIDAK terverifikasi observasi ulang — build memakai kotak still placeholder + tombol "Play", tanpa klaim memutar.
- Gambar work asli tidak bisa dipakai di file mandiri — build memakai kartu placeholder berwarna.
- Baris abu-abu raksasa penutup: di screenshot hanya terlihat terpotong dan posisinya berbeda antar tangkapan scroll tanpa gerakan berwaktu yang terukur; build menampilkan teks lengkapnya secara statis. Marquee 30 detik linear infinite dari terminal adalah terminal-only — gerakannya tidak terverifikasi di layar dan tidak masuk §8A.
- Indikator loading (bar hitam tipis + halaman putih hampir kosong) bukan animasi terverifikasi — tidak dibangun sebagai animasi.
- Paragraf di bawah "Ambitious designs" dan subjudul Craft_3.0 / A Colônia Luxemburguesa tidak terlihat di screenshot — tidak dibangun.
- Daftar work lengkap di halaman Works tidak terlihat di screenshot — tidak dibangun.
- Dialog privasi tidak pernah direplika di build (teks hanya §12).
- Klaim observasi pertama yang terbukti salah TIDAK dibangun: "We build brands, solutions & connections." sebagai headline hero (itu teks tubuh + marquee), "We are Forma Lab Nine", "Selected work".
- Nilai terminal (marquee 30s linear, global 250ms, link menu overlay 400ms cubic-bezier(.165,.84,.44,1), logo 200ms) adalah terminal-only — tidak ada yang masuk §8A karena efeknya tidak teramati di screenshot; reveal `.appear-block` JS-driven tanpa durasi CSS.
