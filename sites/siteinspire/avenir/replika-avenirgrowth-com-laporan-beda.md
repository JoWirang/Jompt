# Laporan Beda — Monolith Atelier West (gabungan No. 496)

Perbandingan antara situs asli (laporan inspeksi batch 60) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load fade-in hero headline + garis konsentris | Headline dan garis muncul (fade-in) setelah halaman awalnya gradien gelap kosong | Fade-in CSS 1s (stand-in) | Tidak — durasi asli "tidak tercatat"; nilai stand-in diungkap di §11 |
| 2 | Homepage | Scroll reveal tile portofolio + baris tim | Muncul saat masuk viewport | Reveal via IntersectionObserver, 0.6s (stand-in) | Tidak — durasi asli "tidak tercatat"; nilai stand-in diungkap di §11 |
| 3 | Homepage | Hover tile portofolio | Tile putih → navy/slate gelap, logo putih (perubahan warna, tanpa gerakan) | Ganti warna instan saat hover, tanpa transisi | Tidak — gerakan tidak teramati; nilai terminal .5s/.4s/.2s tidak dipakai |
| 4 | Homepage | Hover baris tim | Panah kanan gelap → biru pucat (perubahan warna, tanpa gerakan) | Ganti warna panah instan saat hover | Tidak — gerakan tidak teramati; nilai terminal .3s/.6s tidak dipakai |
| 5 | Homepage | Jam footer | Jam live "NEW YORK — 6:29:29 PM" (tangkapan saat observasi) | Jam JavaScript sungguhan zona New York, berdetak tiap detik | Tidak — angka mengikuti waktu saat ini, bukan beku di 6:29:29 PM |
| 6 | Homepage | Disclaimer footer | Diawali "PAST PERFORMANCE MAY NOT BE INDICATIVE OF FUTURE RESULTS.", sisanya terlalu kecil untuk dibaca | Hanya kalimat awal yang dikutip | Tidak — sisa teks tidak teramati |
| 7 | Homepage | Overlay CONTACT US | Tidak pernah dibuka; isinya tidak teramati | Tombol "CONTACT US" tidak membuka overlay | Tidak — isi tidak teramati |
| 8 | Homepage | Garis konsentris hero + footer | Garis lengkung konsentris tipis di kanan hero dan di panel footer biru | Garis dekoratif berupa lingkaran border | Tidak — aset asli tidak tersedia |
| 9 | Homepage | Logo perusahaan di tile | Logo asli tiap perusahaan | Nama perusahaan sebagai teks | Tidak — logo asli tidak tersedia |
| 10 | Homepage | Deskripsi singkat tile | Contoh "AI FOR CODE", "CORPORATE CARD MANAGEMENT", "GENERATIVE AI AGENTS FOR HEALTHCARE" (tidak dilekatkan ke perusahaan tertentu) | Tidak dilekatkan ke tile mana pun di build homepage | Tidak — perlekatan tidak teramati |
| 11 | /portfolio | Grid portofolio | Grid yang sama; "Crusoe — INFRASTRUCTURE POWERING NEXT GEN AI", "dandy — DIGITAL DENTAL LAB", "shop my — SHOPMY.US/HOME (EXTERNAL)", "databricks — DATA INTELLIGENCE PLATFORM" | Keempat deskripsi dilekatkan sesuai laporan; tile lain hanya nama | Tidak |
| 12 | Semua | Cookie modal / age gate | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Logo perusahaan asli: diganti teks nama perusahaan; tidak ada logo asli di build.
- Garis konsentris: digambar sebagai lingkaran border dekoratif, bukan aset asli.
- Teks lengkap disclaimer footer: tidak teramati (terlalu kecil di screenshot); hanya kalimat awal yang dikutip.
- Isi overlay "CONTACT US": tidak teramati (tidak pernah dibuka); tombol tidak membuka overlay.
- Durasi fade-in load dan reveal scroll: asli "tidak tercatat"; build memakai nilai stand-in (load 1s, reveal 0.6s) yang diungkap di §11. Nilai GSAP terminal (intro logo 1.2s/0.6s/1s, scramble 0.6s, canvas 1.5s/2.5s) tidak dipetakan ke baris §8A karena baris teramati menggabungkan headline + garis dan nilai itu milik komponen yang tidak teramati terpisah.
