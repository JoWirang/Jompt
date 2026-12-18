# Laporan Beda — Craft Cohort (gabungan No. 581)

Perbandingan antara situs asli (laporan inspeksi batch 77) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Scroll — heading dan kartu section | Fade/slide masuk saat masuk view | Section fade/slide masuk saat masuk view (IntersectionObserver, tanpa durasi terukur) | Tidak — sesuai §8A |
| 2 | Ready-to-Go | Hover kartu | Overlay muncul ("LIVE PREVIEW", "OPEN SITE", "VIEW DETAILS") | Overlay hover menampilkan "LIVE PREVIEW", "OPEN SITE", "VIEW DETAILS"; tanpa durasi | Tidak — sesuai §8A (BELUM, hover reveal); durasi overlay tidak terpetakan di terminal (CSS justru meniadakan overlay putih) |
| 3 | Homepage | Hover tombol "VIEW OUR PROCESS" / "REQUEST A QUOTE" / "BROWSE READY-TO-GO WEBSITES" | Tidak ada perubahan visual yang jelas | Tombol tidak diberi perubahan hover | Tidak — sesuai §8A (BELUM) |
| 4 | Homepage | H1 + hero copy | "WEBSITES THAT LAUNCH YOUR BUSINESS" + copy hero verbatim | Dibangun apa adanya | Tidak |
| 5 | Homepage | Angka "100%" | "SPEED 100%" / "PERFORMANCE 100%" / "VISIBILITY 100%" / "LEADS 100%" — teks statis | Dibangun sebagai teks statis | Tidak |
| 6 | Homepage | Lima kartu fitur | "FAST LAUNCH" / "BUILT TO CONVERT" / "SEO READY" / "ONE-TIME PAYMENT" / "YOU OWN YOUR WEBSITE" + sub-copy | Dibangun apa adanya | Tidak |
| 7 | Homepage | Video "WATCH OUR VIDEO" | Video "0:00 / 1:55", paused, tidak diputar | Frame player paused berlabel "Video placeholder — WATCH OUR VIDEO, 0:00 / 1:55, paused" | Tidak — video paused (§11) |
| 8 | Homepage | Testimoni | Hanya heading "Hear It From Business Owners Like You"; kutipan tidak terlihat | Heading dibangun; kartu testimoni hanya placeholder "[Gambar] Foto pemilik bisnis" | Tidak — kutipan tidak teramati (§12) |
| 9 | Homepage | Blog | Kartu blog ada; teks artikel di luar judul kartu tidak teramati | Kartu blog hanya placeholder "[Gambar] Kartu blog" | Tidak — teks tidak teramati (§12) |
| 10 | Homepage | FAQ | Hanya heading "Have a Question?" / "Find Your Answer"; pertanyaan tidak dikutip | Heading dibangun; tanpa pertanyaan/jawaban | Tidak — tidak teramati (§12) |
| 11 | Homepage | Closing CTA + footer | "Ready to Launch Your Business?" + footer verbatim | Dibangun apa adanya | Tidak |
| 12 | Ready-to-Go | Halaman kedua | H1 "Ready-to-Go Websites Built for Your Trade"; filter; harga "$4,495.00" / "$2,495.00" / "$3,995.00"; "Showing 6 of 164 websites" | Dibangun sebagai view kedua (klik "READY-TO-GO" / "BROWSE READY-TO-GO WEBSITES"); harga dan "Showing 6 of 164 websites" dibangun apa adanya | Tidak — dibangun sebagai view kedua |
| 13 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Durasi animasi: semua baris §8A "tidak tercatat" — tidak ada durasi yang diisi dari terminal (0 TERPETAKAN). Nilai hover kartu 0.28s/0.45s/0.25s terukur di CSS tapi menempel pada gerakan kartu/gambar, bukan pada overlay yang ditanyakan §8A baris 2 — overlay justru ditiadakan CSS (`.dw-project-card::after { display: none !important; }`).
- Video: paused 0:00/1:55 — build hanya frame player paused, bukan video yang diputar.
- Testimoni: kutipan tidak terlihat di screenshot — hanya heading + placeholder gambar.
- Blog: teks artikel di luar judul kartu tidak teramati — hanya placeholder gambar.
- FAQ: pertanyaan dan jawaban tidak dikutip — hanya heading section.
- Tidak ada harga di homepage; harga hanya di halaman kedua.
- Tidak ada video yang main; tidak ada form yang diisi; tidak ada live clock/counter.
