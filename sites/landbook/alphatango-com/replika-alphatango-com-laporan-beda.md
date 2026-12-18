# Laporan Beda — Margin Journal Group (gabungan No. 1040)

Perbandingan antara situs asli (laporan inspeksi batch 168) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header kecil | "Margin Journal Group" sticky | Dibangun apa adanya, sticky (§8A r6 BELUM, fixed element) | Tidak — §8A r6 BELUM |
| 2 | Homepage | Wordmark raksasa hero | "Margin Journal Group" — ".PHATANGO" terpotong kiri → "Margin Journal Group" penuh antar screenshot satu load, tanpa scroll | Dibangun apa adanya dalam keadaan penuh; geser horizontal memakai stand-in 6 detik per geser (§8A r1 tetap "tidak tercatat") | Tidak — stand-in dinyatakan di §11 |
| 3 | Homepage | Paragraf pengantar hero | "Margin Journal Group IS A DIGITAL EXPERIENCE STUDIO, AN ENGAGED PARTNER FOR YOUR DIGITAL SOLUTIONS. WE RELENTLESSLY CARE ABOUT THE PLANET, OUR CRAFT, AND YOUR BUSINESS. WE MASTER DESIGN AND TECHNOLOGY AND HAVE BIG AGENCY EXPERIENCE WITH SMALL STUDIO CARE." | Dibangun apa adanya | Tidak |
| 4 | Homepage | Navigasi pill bawah | "Home", "Work", "Profile", "Journal" — hover menampilkan cahaya lembut di bawah item | Dibangun apa adanya, tetap di bawah; "Work" beralih ke view Work, "Profile"/"Journal" dead; cahaya hover muncul instan (§8A r3 BELUM) | Tidak — §8A r3 BELUM |
| 5 | Homepage | Kartu LIGHTYEAR | "LIGHTYEAR", "The first solar powered car ever", "DESIGN", "UX" — kartu abu-abu perak terang | Dibangun apa adanya; foto sebagai placeholder berlabel [GAMBAR ...] | Tidak |
| 6 | Homepage | Kartu CONTENTOO | "CONTENTOO", "A Bold Rebrand for a Customer-Centric Content Platform", "BRANDING", "DESIGN", "DEVELOPMENT", "UX" — kartu biru terang, tombol play video di kartu | Dibangun apa adanya; tombol play tampil tapi video tidak diputar (§8A r5 BELUM) | Tidak — §8A r5 BELUM |
| 7 | Homepage | Kartu HALLMARK | "HALLMARK", "US", "A print-on-demand app", "DESIGN", "UX" — kartu ungu dengan mahkota putih; di load 2 sempat tampil kosong ungu, hanya wordmark kecil hijau-limau | Dibangun apa adanya memakai keadaan load pertama (kartu lengkap); beda antar load dicatat di §11 | Tidak |
| 8 | Homepage | Celah hitam | Celah hitam besar antara kartu Hallmark dan footer, tanpa logo klien | Dibangun apa adanya sebagai ruang kosong | Tidak |
| 9 | Homepage | Footer | "WE WORK WITH", "We're open for collaborations, serving clients, agencies, and seamlessly integrating with existing d" (terpotong), "WHERE WE ARE:", "Singel 160 Sous,", "1015AH, Amsterdam", "The Netherlands", "Goudsesingel 66", "3011KD Rotterdam", "The Netherlands", "REACH OUT:", "hello@marginjournalgroup.example", "+31615880254", "Instagram", "-", "Linkedin" | Dibangun apa adanya; fragmen terpotong dibiarkan terpotong | Tidak |
| 10 | Homepage | Layar loading "AT" | Huruf "AT" raksasa putih di hitam saat kembali ke homepage | Tidak dibangun — loader/preloader tidak pernah dibangun (§8A r2 BELUM) | Tidak — §8A r2 BELUM |
| 11 | Homepage | Blur kartu saat scroll | Kartu blur saat transisi scroll | Dibangun tanpa blur; scroll biasa (§8A r4 BELUM, scroll-driven) | Tidak — §8A r4 BELUM |
| 12 | Work | Halaman kedua | "Margin Journal Group" (huruf hitam raksasa di putih), "WE ARE EQUAL PARTS ENGINEERING, CREATIVE AGENCY AND CONSULTANCY. OUR APPROACH DRAWS ON THE BEST ELEMENTS OF EACH TO DELIVER EXCEPTIONAL WORK. WE STRATEGICALLY CONNECT YOUR BRAND AND COMMUNICATIONS TO YOUR PRODUCTS AND SERVICES." | Dibangun sebagai view terpisah di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto/video asli kartu kerja — dibangun sebagai placeholder berlabel [GAMBAR ...]; video Contentoo tidak diputar.
- Layar loading "AT" (§8A r2, BELUM) — loader tidak pernah dibangun.
- Logo klien di celah hitam — tidak ada yang terlihat di screenshot, tidak dibangun.
- Halaman Profile dan Journal — tidak ada teks yang teramati, tidak dibangun.
- Wordmark raksasa (§8A r1, Terverifikasi): mekanisme geser tidak terlacak di inspeksi terminal (0 keyframes/animasi di CSS; konten hero dari Storyblok) — durasi tetap "tidak tercatat". Build memakai stand-in 6 detik per geser untuk animasi geser wordmark; nilai 6 detik ini adalah stand-in, dinyatakan di §11 spec, §11 prompt final, dan di sini.
- Glow pill nav saat hover (§8A r3, BELUM): hover highlight tanpa gerak — build menampilkan cahaya secara instan.
- Blur kartu saat scroll (§8A r4, BELUM): scroll-driven — build tanpa blur.
- Tombol play Contentoo (§8A r5, BELUM): tidak ada video yang terlihat diputar — build hanya menampilkan tombol.
- Sticky header/pill nav (§8A r6, BELUM): fixed element — build memakai posisi sticky/fixed.
- Tidak ada teks cookie/privacy yang terlihat di screenshot Margin Journal Group mana pun.
