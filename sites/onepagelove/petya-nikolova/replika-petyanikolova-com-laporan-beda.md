# Laporan Beda — Atelier Nord Two (gabungan No. 564)

Perbandingan antara situs asli (laporan inspeksi batch 73) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — layar oranye + monogram | Layar oranye solid dengan monogram putih kecil, lalu hero gelap muncul | Tidak dibangun; build langsung menampilkan hero | Tidak — layar loading, bukan gerakan terverifikasi (§8A BELUM TERAMATI) |
| 2 | Homepage | Scroll reveal — "Projects." + gambar proyek | Heading + gambar muncul sebagian dulu (blok oranye menutupi sebagian) lalu penuh saat masuk viewport | Cover oranye menutupi gambar proyek lalu tersingkap saat masuk viewport (cover 0.7s ease-out, gambar opacity 0.6s); dua fase cover (0.7s ease-out + 0.7s ease-in) disederhanakan jadi satu fase tersingkap 0.7s ease-out | Tidak — durasi §8A terukur dipakai; penyederhanaan fase kedua dicatat di sini |
| 3 | Homepage | Hover 2× — kursor jadi hijau | Kursor lingkaran putih jadi hijau di atas "MIX IT UP!"; tidak ada perubahan lain | Kursor pengikut berubah hijau saat di atas tombol "MIX IT UP!", instan tanpa durasi | Tidak — hover state, bukan gerakan (§8A BELUM TERAMATI) |
| 4 | Homepage | Klik "MIX IT UP!" — ganti tema | Instan: blob oranye→pink pucat, tombol ungu→kuning, huruf di atas blob jadi kuning | Klik tombol mengganti tema secara instan tanpa durasi (state toggle); teks tombol jadi hitam di tema alternatif agar terbaca (warna teks tombol tidak teramati) | Tidak — ganti tema instan, bukan animasi (§8A BELUM TERAMATI) |
| 5 | Homepage | Reload — tema oranye kembali | Tema oranye kembali (reset state) | Tidak direplika sebagai keadaan terpisah; tema default build adalah oranye | Tidak — reset state, bukan animasi |
| 6 | Homepage | Custom cursor — lingkaran putih | Lingkaran putih mengikuti pointer sepanjang kunjungan | Lingkaran putih mengikuti pointer dengan durasi follow 0.3s (TweenLite) | Tidak — durasi §8A terukur dipakai |
| 7 | Homepage | Hero "GOOD MORNING, I AM Atelier Nord Two" | Huruf besar tebal, blob oranye di belakang kiri, huruf di atas blob tampak ungu | Dibangun sebagai teks dengan blob oranye statis di belakang kiri | Tidak — blob morph 7s di CSS tidak diimplementasikan karena bukan animasi yang teramati di §8A |
| 8 | Homepage | About | Dua kalimat terpotong di ujung ("...in buildin", "...hospitality, ar") + satu kalimat utuh | Dikutip verbatim sampai huruf terakhir yang terbaca, tanpa dilengkapi | Tidak — teks terpotong tidak dilengkapi (§12) |
| 9 | Homepage | Projects. | Screenshot proyek "saván / LUXURY INSPIRED BY NATURE" dan "Preto / BRAZILIAN STEAKHOUSE" | Dibangun sebagai dua blok proyek dengan placeholder berlabel "[Foto] ..." | Tidak — foto asli adalah aset gambar |
| 10 | Homepage | Testimonials. | "Atelier Nord Two is a delightful developer to work with. She is a dedicated problem solver who has the rare abi" (terpotong) | Dikutip verbatim sampai huruf terakhir yang terbaca, statis tanpa slider otomatis | Tidak — teks terpotong tidak dilengkapi; gerakan slider tidak teramati |
| 11 | Homepage | Skills. / Contact. / footer | "Skills." + 5 skill, "Contact.", "hello@ateliernordtwo.example", "© 2022 \| ateliernordtwo.example" | Dibangun apa adanya | Tidak |
| 12 | Homepage | H1 | Wording H1 tidak terbaca di screenshot | Tidak masuk build | Tidak — H1 tidak teramati (§12) |
| 13 | Homepage | Ikon sosial footer | Tidak terbaca di screenshot | Tidak dibangun | Tidak — tidak teramati (§12) |
| 14 | Homepage | Strip cookie | "This website uses cookies." + tombol oranye "I understand", tidak menutupi halaman, tidak diklik | Tidak ada di build | Tidak — strip cookie tidak pernah dibangun (§12) |
| 15 | Halaman kedua | savian.bio (eksternal) | "saván", "LUXURY INSPIRED BY NATURE", "(1) OVERVIEW" / "(2) OUR STORY" / "(3) LOOKBOOK" / "(4) CONTACT" | Tidak dibangun; hanya didokumentasikan di §9 | Tidak — halaman kedua eksternal |
| 16 | Semua | Cookie / pop-up / chat widget | Hanya strip cookie kecil (lihat baris 14) | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Layar loading oranye: bukan gerakan terverifikasi (§8A BELUM TERAMATI) — build langsung menampilkan hero.
- Warna loader: kontradiksi dua arah — observasi menyebut "oranye", CSS terukur `.page-loader` #ffb5b5 (pink pucat). Keduanya dicatat di §11; build tidak memakai layar loading.
- Sapaan hero: berubah menurut jam di kode JS ("GOOD MORNING" pukul 04:45–04:47 konsisten) — build memakai teks statis sesuai observasi; varian siang/sore ada di kode tetapi tidak teramati.
- Ujung kalimat about dan testimonial yang terpotong: tidak dilengkapi, dikutip sampai huruf terakhir yang terbaca.
- Foto-foto proyek asli: aset gambar; build memakai placeholder berlabel.
- Blob morph 7s di CSS: bukan animasi yang teramati di §8A — blob dibangun statis.
- H1 dan ikon sosial footer: tidak terbaca — tidak masuk build.
