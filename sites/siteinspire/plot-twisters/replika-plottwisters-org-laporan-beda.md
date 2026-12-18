# Laporan Beda — PulsePlay Works (gabungan No. 890)

Perbandingan antara situs asli (laporan inspeksi batch 138) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "PulsePlay Works" + "Personal storytelling as play.", nav "Home / Case Studies ⌄ / Prototype / About / Bibliography ↗", ikon sosial | Dibangun apa adanya; ikon sosial sebagai placeholder teks | Tidak |
| 2 | Homepage | Banner | "We are Grand Prize Winners of IDEO and Riot Games' Designing for Digital Thriving Challenge! ↗" (mint) | Dibangun sebagai teks banner; link eksternal tidak dinavigasikan | Tidak — link eksternal didokumentasikan, tidak dibangun |
| 3 | Homepage | Ilustrasi hero | Ilustrasi gambar tangan warna-warni (globe, buku terbuka, kaca pembesar, burung, pita banner, buku merah, amplop); load 1 hanya strip di atas + area krem kosong besar, reload tampil penuh | Dibangun penuh sebagai placeholder berlabel "[GAMBAR] Ilustrasi hero gambar tangan — globe, buku terbuka, kaca pembesar, burung, pita banner, buku merah, amplop" sejak load pertama | Tidak — strip load 1 adalah waktu muat, bukan animasi (§11) |
| 4 | Homepage | Intro + riset | Heading, intro kolektif, "We are in the research and development phase.", paragraf riset, 8 bullet topik, paragraf metode, paragraf sejarah, "See our public research database!" | Dibangun verbatim; "See our public research database!" sebagai teks (link eksternal tidak dinavigasikan) | Tidak |
| 5 | Homepage | Dropdown Case Studies | Hover membuka 4 item (Community Journey, Storytelling Cards, The EMPOWERhood, PulsePlay Works Twister Worksheets); muncul instan, tanpa slide/fade | Dibangun murni CSS hover (display none → block), tanpa transisi | Tidak — §8A r1 BELUM, instant, dikonfirmasi kode |
| 6 | Homepage | Partners | Section kuning mustard "Good times with our / Project Partners", 4 kartu (EMPOWER Lab, Honest Majority, OREL, Oxford Internet Institute) + link "Visit ... ↗" | Dibangun verbatim; link "Visit ..." sebagai teks (eksternal, tidak dinavigasikan) | Tidak |
| 7 | Homepage | Footer | "Interested in collaborating?", "Let's keep in touch!", kolom email "Your email address" (kosong) + tombol biru "Subscribe for updates!", "© PulsePlay Works, 2018–2024. Our work is licensed under a Creative Commons BY-ND 4.0 License ↗. Contact us." | Dibangun apa adanya; hanya label form, tanpa pengiriman | Tidak |
| 8 | Halaman kedua | About | Banner biru "ABOUT US", heading "A community of curious and thoughtful people passionate about self-reflection.", 3 paragraf, heading "OUR TEAM" di bawah | Dibangun sebagai view dalam file yang sama (top view): banner + heading + 3 paragraf + "OUR TEAM" | Tidak — isi tim tidak tertangkap |
| 9 | — | Cookie/privasi | Tidak ada teks cookie/privasi terlihat | Tidak ada yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Dropdown Case Studies (§8A baris 1, BELUM): muncul instan — dibangun tanpa transisi/animasi, sesuai observasi dan konfirmasi kode terminal (`.dropdown:hover .dropdown-content{display:block}`, nol transition/animation pada dropdown). Nilai `.4s`/`.5s`/`.25s` di CSS milik elemen lain (ikon sosial, logo, hamburger, nav reveal), bukan kandidat untuk r1.
- Ilustrasi hero: foto/ilustrasi asli tidak tersedia — build memakai placeholder berlabel; strip load 1 tidak direplika (waktu muat).
- Link eksternal tidak dibangun sebagai navigasi: banner challenge, "Bibliography ↗", "See our public research database!", keempat link "Visit ..." partner, "Creative Commons BY-ND 4.0 License ↗".
- About: isi di bawah heading "OUR TEAM" tidak tertangkap di screenshot — tidak dibangun, tidak dikarang.
- Tidak ada stand-in berdurasi di build; durasi §8A "tidak tercatat".
- Warna build memakai warna bernama umum saja (beige, mintcream, goldenrod, steelblue) sebagai aproksimasi — nilai hex terukur hanya ada di section INSPEKSI TERMINAL.
- Tidak ada video, slideshow, jam, carousel, atau gerak lain di situs ini.
