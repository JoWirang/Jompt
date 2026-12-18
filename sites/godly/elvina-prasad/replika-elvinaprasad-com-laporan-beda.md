# Laporan Beda — Kestrel Studio Plus (gabungan No. 1073)

Perbandingan antara situs asli (laporan inspeksi batch 175) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Logo "ep", "MENU" | Dibangun apa adanya; "MENU" membuka overlay menu | Tidak |
| 2 | Homepage | Hero entrance | Kata-kata "Human / centred / designs" naik dan menetap saat load; pada load 2 "centred" terpotong dan "designs" hilang di screenshot pertama, hero penuh di screenshot berikutnya dalam satu load (§8A r1, Terverifikasi) | Dibangun dengan entrance 1,5 detik (gerak/rotasi, outQuint) + opacity 0,8 detik (easeIn), delay stagger 400/1000/1600 ms (fill terminal, total ≈3,1 detik) | Tidak |
| 3 | Homepage | Hero pinned + parallax | Hero dipin selama 3 scroll penuh; latar berubah hitam ke putih, kata-kata dan gambar bergerak menjauh (§8A r2, BELUM — scroll-position-determined) | Dibangun sebagai hero pinned (sticky selama 3 viewport) dengan kata-kata dan foto yang bergeser mengikuti scroll; §8A r2 tetap BELUM | Tidak — §8A r2 BELUM |
| 4 | Homepage | Kursor kustom | Pointer putih kecil berbentuk lingkaran mengikuti kursor (teramati di laporan bagian (b); TIDAK ada baris §8A) | Dibangun sebagai titik putih kecil yang mengikuti kursor + §11, TANPA baris §8A | Tidak |
| 5 | Homepage | "KEEP SCROLLING" | Hadir di sebagian besar screenshot, samar di reload final (§8A r3, BELUM) | Dibangun statis sebagai teks + panah di bawah hero (§8A r3 BELUM) | Tidak — §8A r3 BELUM |
| 6 | Homepage | Foto | "DOG THERAPY" (dua kali di dalam foto), fragmen "ality", "Dive", "dules" (terpotong di tepi foto) | Dibangun sebagai placeholder gambar berlabel dengan fragmen teks terpotong apa adanya | Tidak |
| 7 | Homepage | WORLD MENTAL HEALTH WEEK | "WORLD MENTAL HEALTH WEEK", "WEEK", "HEALTH" (sebagian terpotong) | Dibangun apa adanya | Tidak |
| 8 | Homepage | nataLink | "nataLink", "A surrogacy connection system" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Pernyataan | "Motivated by", "empathy.", "Devoted", "to", "creativity.", "GET TO KNOW ME →" — TIDAK ada paragraf body di bawah heading | Dibangun apa adanya: hanya heading besar + link, dengan ruang hitam kosong yang besar | Tidak |
| 10 | Homepage | Selected | "Selected", "Some opportunities and projects that I'm proud of!", "SEE ALL", "Projects", "PHARE", "WMHW", "YOUME", "CLUE" | Dibangun apa adanya di atas putih | Tidak |
| 11 | Homepage | CTA | "Have an idea?", "MAKE MAGIC WITH ME →" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Menu overlay | "HOME", "WORK", "ABOUT", "CONTACT" | Dibangun sebagai overlay menu; "ABOUT" beralih ke view About, "HOME" kembali ke homepage | Tidak |
| 13 | Homepage | Footer | "©2022 Kestrel Studio Plus - All Rights Reserved", teks pengakuan tanah adat yang panjang | Dibangun apa adanya | Tidak |
| 14 | Homepage | Hover "MENU" / logo "ep" | Tidak ada perubahan tertangkap (§8A r4/r5, BELUM); hanya pointer lingkaran putih kecil terlihat di atas "MENU" | Dibangun statis, tanpa perubahan hover (§8A r4/r5 BELUM); pointer kustom tetap mengikuti kursor | Tidak — §8A r4/r5 BELUM |
| 15 | About | Halaman kedua | "ep", "MENU", "Designer &", "Proud dog mom" (baris kedua, samar dan terpotong di tepi bawah) | Dibangun sebagai view terpisah di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto asli (termasuk foto "DOG THERAPY") — dibangun sebagai placeholder gambar berlabel, bukan foto asli.
- Entrance hero (§8A r1, Terverifikasi): gerak/rotasi 1,5 detik outQuint + opacity 0,8 detik easeIn, delay stagger 400/1000/1600 ms (total ≈3,1 detik) terukur dari inspeksi terminal (Webflow IX a-63); build memakai nilai yang sama.
- Parallax hero pinned (§8A r2, BELUM): scroll-position-determined — build memakai hero sticky + pergeseran mengikuti scroll, tanpa durasi terjadwal.
- Kursor kustom: teramati tapi tanpa baris §8A — dibangun sebagai titik putih kecil mengikuti kursor + §11.
- Fade "KEEP SCROLLING" (§8A r3, BELUM), hover "MENU" (§8A r4, BELUM), hover logo "ep" (§8A r5, BELUM): tanpa transisi tertangkap — build statis.
- Tidak ada teks cookie/privasi yang terlihat di screenshot Kestrel Studio Plus mana pun.
- Tidak ada stand-in di build situs ini.
