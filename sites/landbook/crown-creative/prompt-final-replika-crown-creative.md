Bangun ulang website Vectora Nine agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header transparan berubah menjadi pill krem sticky saat scroll | Scroll | Header transparan di atas hero berubah menjadi pill bar krem translusen membulat dan tetap terlihat di atas saat scroll; logo berubah dari mark "C" saja menjadi wordmark "Vectora Nine" | Tidak ditiming | Terverifikasi |
| 2 | Hero image berganti tanpa klik | Otomatis | Gambar hero berubah antar pengamatan tanpa klik (bar interior kayu gelap dengan staf di counter → palem dan bangunan modern melengkung); urutan dan timing TIDAK terukur | Tidak ditiming | Terverifikasi |
| 3 | Kartu Latest Work membesar / zoom saat scroll | Scroll | Kartu (mis. Piquette) tampak kecil lalu membesar saat scroll berlanjut; scroll vertikal memajukan kartu-kartu showcase horizontal | Tidak ditiming | Terverifikasi |
| 4 | Services pinned: item aktif berganti + progress line terisi | Scroll | Item aktif (Design → Strategy → Interiors → Digital) tampil putih italic serif, item nonaktif abu-abu; indikator "01 — 04" dan garis progres horizontal terisi dari kiri ke kanan | Tidak ditiming | Terverifikasi |
| 5 | Loader krem saat reload | Load | Layar krem "Vectora Nine" di kiri + "HOSPITALITY OBSESSED" di kanan + gambar tengah (cover buku cokelat "THRESHOLD" / "LYRIC PLAY…") yang lalu menghilang meninggalkan layar krem kosong; durasi TIDAK terukur | Tidak ditiming | Terverifikasi |
| 6 | TRUSTED BY marquee bergerak (logo berulang) | Otomatis | Dua baris logo berulang (ST REGIS, IHG HOTELS & RESORTS, NeueHouse… lalu berulang lagi) — konsisten dengan marquee looping; gerakan dan kecepatan TIDAK terverifikasi dari stills | Tidak ditiming | BELUM terverifikasi |
| 7 | Hamburger menu terbuka | Klik | Ikon hamburger (dua garis horizontal) TIDAK diklik; isi menu TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | "Accessibility Menu" dialog terbuka | Klik | Tombol "Accessibility Menu" (haspopup=dialog) TIDAK diklik; isi dialog TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Hero video autoplay | Otomatis | Hero disebut "photographic/video hero" saat observasi; apakah video atau rotasi gambar TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Carousel / gerakan tile Instagram | Otomatis | Empat tile Instagram tampil sebagai baris; apakah carousel/marquee TIDAK terverifikasi dari stills | Tidak ditiming | BELUM terverifikasi |
| 11 | Dialog cookie / banner persetujuan | Load | Tidak ada dialog cookie, banner, atau teks cookie di screenshot maupun page text di halaman mana pun (satu-satunya teks cookie ada di footer halaman bot-check interstitial, bukan halaman situs) | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vectoranine.example — dicek terminal 27 Nov 2026, homepage TIDAK terdownload (curl empty reply, HTTP 000, exit 52, 2 percobaan — 1 retry yang diizinkan). BELUM TERAMATI — terminal diblokir, nilai CSS tidak bisa diambil.
- Font: tidak tercatat (BELUM TERAMATI)
- Warna token: tidak tercatat (BELUM TERAMATI)
- Prompt box / elemen utama: tidak tercatat (BELUM TERAMATI)
- Durasi & easing: tidak ada nilai terukur — semua baris §8A tetap apa adanya.
- Layout & mobile: tidak tercatat (BELUM TERAMATI)
- Yang BELUM TERAMATI: seluruh nilai CSS — situs memberi empty reply ke curl (konsisten dengan bot-check SG-Captcha yang mencegat load pertama saat observasi browser: https://vectoranine.example). Tanpa bypass.
