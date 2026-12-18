# Laporan Beda — Fieldnotes Plus (gabungan No. 1078)

Perbandingan antara situs asli (laporan inspeksi batch 176) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Layar pembuka (§8A r1) | Layar hitam, lalu layar biru + bintang putih, lalu hero hijau | TIDAK dibangun — preloader + §11 | Tidak — BELUM (preloader dikecualikan) |
| 2 | Homepage | Poster Koa (§8A r2) | Poster membesar dari kecil di kiri ke besar di tengah saat scroll; latar hijau → foto dinding | Dibangun sebagai poster besar di tengah + foto dinding (statis); tanpa animasi scale saat scroll + §11 | Tidak — BELUM (scroll-driven) |
| 3 | Homepage | Lensa lingkaran (§8A r3) | Lingkaran mengikuti pointer dan membesar/mewarnai gambar di bawahnya | Dibangun sebagai lingkaran outline yang muncul saat hover di atas gambar proyek (statis, tanpa gerak mengikuti pointer) + §11 | Tidak — BELUM (hover reveal) |
| 4 | Homepage | "WE DESIGN" dilingkari (§8A r4) | Lingkaran besar ber-outline putih muncul di sekitar "WE DESIGN" saat hover | Lingkaran outline putih statis saat hover (tanpa gerak/transisi) + §11 | Tidak — BELUM |
| 5 | Homepage | Kata footer berputar (§8A r5) | Kata tengah berubah; tertangkap mid-change "col|" → "cheerful" → "fr" dalam satu load | Dibangun: typewriter 0,05 detik/karakter, kata terminal (colorful, lively, interesting, fresh, innovative, demanding, cheerful), ketik + hapus yoyo; kursor "\|" statis | Tidak — Terverifikasi, nilai terukur |
| 6 | Homepage | Marquee berulang (§8A r6) | "nz Direct Allia…", "A TEAM–TDA TEAM–TDA TE" (teks berulang) | Dibangun sebagai teks berulang statis, tanpa pergeseran + §11 | Tidak — BELUM |
| 7 | Homepage | Kartu cookie | Kartu hitam kecil kiri-bawah ("hey!", "WE USE", "COOKIES", "ACCEPT"); kosong hitam di reload final | TIDAK dibangun; teksnya hanya di §12 spec/prompt; kartu kosong dicatat di §11 | Tidak — kartu cookie tidak pernah dibangun |
| 8 | Homepage | Celah hitam sebelum footer | Celah hitam panjang tanpa teks antara proyek terakhir dan footer | Dibangun apa adanya sebagai section hitam kosong + §11 | Tidak |
| 9 | Homepage | Hero | "Fieldnotes Plus" + "Design Family" + "Koa Spetses Festival" + "CAMPAIGN" + "VIEW" + poster merah (teks Yunani) | Dibangun apa adanya | Tidak |
| 10 | Homepage | "We are a Family" | "We are a Family because" / "ur love for good Design" / "is what binds us." | Dibangun apa adanya ("ur love" sesuai screenshot) | Tidak |
| 11 | Homepage | "WE FOCUS ON" | "NAMING", "BRAND IDENTITY", "ART DIRECTION", "ENVIRONMENTAL DESIGN", "PACKAGING DESIGN", "EDITORIAL DESIGN", "DIGITAL DESIGN", "WEBSITES", "COPYWRITING", "MORE", "…KS", "/ 01" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Proyek /01–/06 | Hellenica + OUR VALUES, Allianz Direct, Athens State Orchestra '23, Wild Souls, TEAM-TDA, Qahwa Roasters + detail masing-masing | Dibangun apa adanya; lingkaran emas zaitun + lingkaran biru "QAHWA ROASTERS" sebagai elemen statis | Tidak |
| 13 | Homepage | Footer | "we say hi" / "to all …" / "projects.", "hello@fieldnotesplus.example", "(+30) 210 32 33 333", "FIND US", "ADDRESS", "Privacy Policy", "Terms of Use", "Cookies Policy" | Dibangun apa adanya; tautan data-dead | Tidak |
| 14 | Homepage | Fragmen terpotong | "…KS", "Hellenic…", "nz Direct Allia…", "…thens State Orchestra ’23", "A TEAM–TDA TEAM–TDA TE", "Roaste" (terpotong di tepi screenshot) | Dibangun apa adanya, tanpa marker; truncation didokumentasi di §11 | Tidak — verbatim |
| 15 | WE ARE | Halaman kedua | "Home is where Family is.", "And Fieldnotes Plus is your", "project’s perfect home.", "Fieldnotes Plus FAMILY RESIDES IN ATHENS AND WE ARE A NEWLY", "SHAPED TEAM THAT OUR COMMON INTEREST FOR GREAT" | Dibangun sebagai view terpisah di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Layar pembuka (§8A r1, BELUM): preloader, dikecualikan §8A — tidak dibangun; build langsung menampilkan hero hijau.
- Poster Koa membesar (§8A r2, BELUM): scroll-driven — dibangun statis sebagai poster besar + foto dinding.
- Lensa lingkaran (§8A r3, BELUM) dan lingkaran "WE DESIGN" (§8A r4, BELUM): hover reveal tanpa gerak tertangkap — hanya circle reveal statis saat hover, tanpa gerak mengikuti pointer dan tanpa transisi.
- Marquee (§8A r6, BELUM): tidak ada pergeseran tertangkap dalam satu viewport — dibangun sebagai teks berulang statis.
- Kartu cookie: tidak pernah dibangun; teksnya hanya di §12. Kartu yang tampil kosong hitam di reload final dicatat di §11.
- Fragmen mid-change "col|" dan "fr": hanya dicatat di §11, tidak dilengkapi katanya dan tidak dibangun sebagai kata.
- Stand-in berangka di build ini: TIDAK ADA (r5 memakai nilai terukur 0,05 detik/karakter).
