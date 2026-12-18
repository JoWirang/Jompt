# Laporan Beda — Nolan Reyes Lab (gabungan No. 554)

Perbandingan antara situs asli (laporan inspeksi batch 71) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Scroll-driven project sequence | Tiap langkah scroll mengganti kartu proyek + judul latar raksasa (White Glove → Parable → Well → Reframe) | Empat langkah scroll, masing-masing satu kartu besar + judul latar raksasa; langkah aktif mengikuti posisi scroll, tanpa durasi | Tidak — mekanisme scroll-driven, durasi "tidak tercatat" (§8A Terverifikasi) |
| 2 | Homepage | Klik case study | View berganti ke headline/intro case study (navigasi, bukan animasi) | Klik "VIEW CASE STUDY : WHITE GLOVE" membuka view kedua case study | Tidak — navigasi, bukan animasi |
| 3 | Homepage | Hover tombol hero | Di-hover 2×; tidak ada perubahan terlihat yang tertangkap | Hover tidak mengubah apa pun | Tidak — gerakan tidak teramati |
| 4 | Homepage | Klik anchor ABOUT / PROJECTS | Halaman melompat ke section About / proyek | Tautan anchor melompat ke section yang sama (tanpa animasi) | Tidak — lompatan halaman, bukan animasi |
| 5 | Homepage | Hero | "TELL YOUR STORY BEYOND WORDS", "I'm Nolan Reyes Lab, a brand designer and creative developer crafting brands that make people stop, feel, and remember.", "MAKE MY STORY MATTER" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Strip logo klien | "GOOGLE", "WEBFLOW", "MAILCHIMP", "PARABLE"; logo lanjutan terpotong di tepi kanan | Empat logo yang terbaca dibangun; logo yang terpotong tidak dibangun | Tidak — logo lanjutan tidak terbaca |
| 7 | Homepage | Kartu proyek | White Glove, Parable (kartu biru gelap), Well — masing-masing dengan deskripsi; Reframe hanya judul | Tiga kartu pertama dibangun dengan deskripsi; Reframe hanya judul + placeholder kartu, tanpa deskripsi | Tidak — deskripsi Reframe tidak dikutip |
| 8 | Homepage | About | "ABOUT ME", "HELLO, I'M Nolan Reyes Lab — ...", "If you want your story to go beyond words, let's build it together.", foto-foto miring bertumpuk | Dibangun apa adanya; foto memakai placeholder berlabel | Tidak — foto asli adalah aset gambar |
| 9 | Homepage | Testimoni | Dua kutipan; testimoni 1 dengan atribusi "Mike Sweeney, Founding Partner", testimoni 2 tanpa atribusi yang dikutip | Keduanya dibangun; testimoni 2 tanpa atribusi | Tidak — atribusi kedua tidak dikutip |
| 10 | Homepage | Footer | "LET'S TELL YOUR STORY TOGETHER", "Nolan Reyes Lab© 2026. Thanks for stopping by." | Dibangun apa adanya | Tidak |
| 11 | Case study White Glove (internal) | Halaman kedua | "BUILDING TRUST AROUND AUTOMATED INVESTING THROUGH STORYTELLING AND DESIGN.", "CLIENT — White Glove", "SERVICES — 3D, Branding, Web Design, Webflow Development", "LIVE WEBSITE", "AN ESTABLISHED PRODUCT READY FOR A STRONGER PRESENCE", dua paragraf intro | Dibangun sebagai view kedua (klik "VIEW CASE STUDY : WHITE GLOVE"; kembali via tautan kembali) | Tidak — dibangun sebagai view kedua |
| 12 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gambar proyek dan foto About asli: aset gambar; build memakai placeholder berlabel.
- Delapan proyek lain dari total 12: judul maupun deskripsinya tidak dikutip; tidak dibangun.
- Halaman Insights: tidak dibuka; tidak dibangun.
- Logo klien di luar empat yang terbaca: terpotong di tepi kanan dan tidak terbaca; tidak dibangun.
- Teks H1 dari `aria-label` ("You're building something different. Let's make the world see it.") berbeda dari headline visual — hanya dicatat di §11/§12 spesifikasi, tidak masuk build.
- Nilai view-transition `project-media` 0.65s, `hero-word-in` 0.8s, dan `hero-cta-in` 0.6s dari inspeksi terminal bukan durasi §8A (view-transition pergantian media / animasi masuk hero) — hanya tercatat di section INSPEKSI TERMINAL pada prompt final; semua sel Durasi §8A = "tidak tercatat".
