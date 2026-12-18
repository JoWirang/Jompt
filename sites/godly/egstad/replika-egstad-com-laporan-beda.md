# Laporan Beda — Maren Lind 38 (gabungan No. 1070)

Perbandingan antara situs asli (laporan inspeksi batch 174) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Navigasi | Pill hitam "Maren Lind 38", "WORK", "EMAIL" | Dibangun apa adanya; "WORK" beralih ke view Work, "Maren Lind 38" kembali ke homepage, "EMAIL" dead | Tidak |
| 2 | Homepage | Intro reveal hero | Huruf raksasa "EGS" terpotong → hero penuh dengan navigasi, potret, dan teks intro; mid-transition tertangkap, berulang di 3 load | Dibangun dengan reveal huruf 0,8 detik/huruf + stagger 0,15 detik (total ≈1,55 detik); bio delay 500 ms + durasi 0,5 detik; grid opacity 0,4 detik ease-out; colophon 400 ms + delay 250 ms (§8A r1, Terverifikasi, fill terminal) | Tidak |
| 3 | Homepage | Wordmark "Maren Lind 38" | Huruf sangat besar, sangat tebal, hampir hitam, memenuhi lebar layar | Dibangun apa adanya | Tidak |
| 4 | Homepage | Intro | "Hello world, I'm Jordan Maren Lind 38. I'm a graphic designer and web developer creating expressive and enduring brand identities, websites, apps, typefaces, imagery, and more." + 2 paragraf lanjutan | Dibangun apa adanya | Tidak |
| 5 | Homepage | Tautan sosial | Pill hitam "INSTAGRAM", "ARE.NA", "TWITTER" | Dibangun apa adanya sebagai pill dead | Tidak |
| 6 | Homepage | Grid detail | "DESIGN • This primary font used is called "Metaphor", a variable typeface I drew for ease of readability on screens. The monospaced font is "System85" by Colophon.", "TECHNOLOGY • Nuxt.js, Sanity.io, Netlify, Github, and a S3 bucket (used as a video CDN) are what make this site possible. All code is open-sourced here." | Dibangun apa adanya sebagai copy situs verbatim | Tidak |
| 7 | Homepage | Colophon | "© COPYRIGHT 2010-2026" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Potret bundar | Foto bundar wajah pria menumpuk huruf raksasa; sudut berubah antar screenshot | Dibangun sebagai placeholder potret bundar; memutar otomatis tiap 2,5 detik + saat klik, roll 1,5 detik (§8A r4, Terverifikasi, fill terminal + koreksi pemicu) — BUKAN mouse-follow | Tidak |
| 9 | Homepage | Hover pill WORK | Pill berubah pucat dan ter-highlight | Dibangun statis, tanpa perubahan hover (§8A r2 BELUM — hover colour swap) | Tidak — §8A r2 BELUM |
| 10 | Homepage | Hover pill EMAIL | Pill berubah pucat dan ter-highlight | Dibangun statis, tanpa perubahan hover (§8A r3 BELUM — hover colour swap) | Tidak — §8A r3 BELUM |
| 11 | Homepage | Wordmark saat scroll | Huruf bergeser dan miring saat di-scroll | Dibangun statis, tanpa geser/miring saat scroll (§8A r5 BELUM — scroll-position-determined) | Tidak — §8A r5 BELUM |
| 12 | Work | Halaman Work | "ALL", "#DSGN", "#DEVL", "#TYPE", "#ILLO"; gambar kerja dengan teks "Listen Your Way", "For any room", "One", "For your biggest room", "Play:5", "For any living room", "Beam", "Fo", "Pla"; halaman pertama putih kosong sebelum gambar muncul | Dibangun sebagai view terpisah di file yang sama; gambar sebagai placeholder dengan teks yang terlihat; gambar tampil statis tanpa transisi (§8A r6 BELUM — tanpa mid-transition) | Tidak — §8A r6 BELUM |
| 13 | Homepage | Item kerja | TIDAK ada item kerja di homepage; kerja hanya di halaman Work | Tidak dibangun di homepage | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto potret asli (tekstur wajah) — dibangun sebagai placeholder potret bundar.
- Gambar-gambar kerja asli di halaman Work — dibangun sebagai placeholder gambar dengan teks yang terlihat di screenshot.
- Pelacakan kursor pada potret — tidak ada di kode situs (tidak ada mousemove/pointermove handler); tidak dibangun. Roll portrait di build adalah otomatis tiap 2,5 detik + klik, sesuai koreksi pemicu §8A r4.
- Hover pill WORK/EMAIL (§8A r2/r3, BELUM): hover colour swap — build statis tanpa perubahan hover.
- Geser/miring wordmark saat scroll (§8A r5, BELUM): scroll-position-determined — build statis.
- Kemunculan gambar halaman Work (§8A r6, BELUM): tanpa mid-transition — build statis.
- Pengiriman email sungguhan — tidak dibangun; "EMAIL" hanya tampil.
- Tidak ada teks cookie/privacy yang terlihat di screenshot Maren Lind 38 mana pun.
- Tidak ada stand-in di build situs ini.
