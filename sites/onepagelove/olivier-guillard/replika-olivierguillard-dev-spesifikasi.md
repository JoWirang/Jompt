# Spesifikasi Replika 1:1 — Monolith Atelier 68 — https://monolithatelier68.example

Gabungan No. 566 (DPS #366, batch 74, OnePageLove). Diobservasi live 28 Nov 2026 ~04:37–04:50 Makkah, browser cloud Env 1, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada judul proyek, satu halaman kedua dibuka (kruut.de, eksternal). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Monolith Atelier 68
- URL: https://monolithatelier68.example
- Jenis: situs portofolio desainer & developer web, satu homepage panjang + halaman kedua eksternal (kruut.de).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Header tipis: nama "Monolith Atelier 68" di kiri, "AVAILABLE FROM DEC'26" di kanan.
- Hero raksasa tiga baris: "SED WEB" / "DESIGNER" / "DEVELOPER" (baris pertama terpotong di tepi kiri screenshot).
- Intro: "HI, EARLY BIRD!" + paragraf perkenalan.
- Paragraf 14 tahun pengalaman + mengajar di LISAA Strasbourg.
- Daftar proyek judul serif raksasa, satu judul per baris.
- Daftar awards.
- Marquee "GET IN TOUCH" berulang selebar halaman.
- Tautan kontak + footer (jam live, "LEGALS", "LAST UPDATED: DEC 2025", "© 2025").
- Ikon matahari kecil di kanan bawah.
- Counter tahun ("©" + tahun) di kiri bawah saat load.
- Urutan halaman: header — hero — intro — paragraf 14 tahun — daftar proyek — awards — marquee "GET IN TOUCH" — kontak — footer.

## 3. Warna

- Latar krem pucat hangat; teks hitam.
- Judul hero dan judul proyek serif tipis elegan sangat besar, hitam.
- Label dan isi huruf sans-serif polos kecil kapital, hitam.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Hero dan judul proyek memakai huruf serif tipis elegan sangat besar.
- Label dan paragraf memakai huruf sans-serif polos kecil kapital.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom penuh lebar; hero rata kiri, sangat besar, memenuhi viewport.
- Daftar proyek: satu judul besar per baris, memenuhi lebar.
- Awards: daftar baris kecil.
- Marquee "GET IN TOUCH" selebar halaman.
- Footer: tautan kontak, jam live, "LEGALS", "LAST UPDATED: DEC 2025", "© 2025".

## 6. Komponen

- Header: nama + ketersediaan.
- Counter tahun kiri bawah ("©" + tahun) saat load.
- Daftar proyek (11 judul).
- Daftar awards (6 baris).
- Marquee "GET IN TOUCH".
- Tautan kontak: email + LinkedIn + Unsplash + Instagram.
- Jam footer live + "RESTING UP".
- Tautan "LEGALS" (panel legals, isi tidak teramati).
- Ikon matahari kecil kanan bawah.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header: "Monolith Atelier 68" / "AVAILABLE FROM DEC'26"
- Hero: "SED WEB" / "DESIGNER" / "DEVELOPER"
- "HI, EARLY BIRD!"
- "I'M Monolith Atelier 68, A FRENCH WEB DESIGNER & DEVELOPER CURRENTLY BASED IN BERLIN, GERMANY. FROM CONCEPT TO PRODUCTION, I CREATE SIMPLE AND USER-FRIENDLY SOLUTIONS, PAYING ATTENTION TO CLEAN DESIGN AND MAINTAINABLE CODE."
- "DURING THE PAST 14 YEARS, I'VE GAINED A WEALTH OF KNOWLEDGE AND EXPERTISE BY WORKING ON A WIDE VARIETY OF PROJECTS FOR COMPANIES, AGENCIES AND INDIVIDUALS FROM ALL PARTS OF THE WORLD. BESIDES, I TEACH UX/UI DESIGN AT LISAA STRASBOURG."
- Daftar proyek: "DANCE" / "CANY" / "CORNELSEN CV DIDA" / "KRUUT" / "FOR CRU BRAND CONSULTANCY" / "MEINCOMING OUT" / "OLIVER SCHWARZWALD" / "CRU" / "JOHN WOLF" / "TORII LABS" / "SLANG INTERNATIONAL" / "ATTERWASCH"
- Awards: "MELBOURNE DOC FEST – BEST INTERACTIVE DOC" / "LOVIE AWARDS – GOLD – BEST DOCUMENTARY" / "LEAD AWARDS – GOLD – WEBFEATURE DES JAHRES" / "AWWWARDS – SITE OF THE DAY" / "AWWWARDS – MOBILE SITE OF THE WEEK" / "CSSDA – SITE OF THE DAY (2)"
- Marquee: "GET IN TOUCH"
- Kontak: "hello@monolithatelier68.example" / "LINKEDIN" / "UNSPLASH" / "INSTAGRAM"
- Footer: "02:38: RESTING UP" / "LEGALS" / "LAST UPDATED: DEC 2025" / "© 2025"

## 8. Animasi

- Load: viewport pertama hampir kosong (hanya "©" + tahun kiri bawah); hero muncul hanya setelah scroll/Home; tahun terbaca beda-beda antar capture (1982 / 2007 / 2025 / 1988) — itu nilai counter (lihat §11).
- Scroll: hero + judul proyek bergeser/miring saat lewat.
- Hover 2× pada judul proyek: preview foto proyek muncul di samping kursor, menumpuk judul (untuk KRUUT: tangan menuang botol berlabel "bitter" ke gelas).
- Marquee "GET IN TOUCH": teks berulang, offset bergeser antar capture.
- Jam footer live: 02:38 → 02:39, per menit, tanpa detik.
- Judul tab browser berubah "Welcome back! 😊" setelah kunjungan pertama — chrome browser, bukan konten halaman.
- Tidak ada durasi animasi lain yang terukur dari observasi browser.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing |
| 1 | Load — counter tahun 1980→2025 (nilai counter tertangkap beda antar capture: 1982 / 2007 / 2025 / 1988) | Terverifikasi | 100ms/tick (total ~4,5 detik) |
| 2 | Scroll — hero + judul proyek bergeser/miring saat lewat | Terverifikasi | tidak tercatat |
| 3 | Hover — judul proyek, preview foto proyek muncul di samping kursor | BELUM TERAMATI | tidak tercatat |
| 4 | Marquee "GET IN TOUCH" — offset teks bergeser antar capture | Terverifikasi | tidak tercatat |
| 5 | Jam footer live per menit (02:38→02:39, tanpa detik) | Terverifikasi | tidak tercatat |
| 6 | Judul tab browser "Welcome back!" | BELUM TERAMATI | tidak tercatat |

Terverifikasi: 4 animasi. Belum teramati: 2 animasi.

## 9. Halaman kedua

- KRUUT — EKSTERNAL: https://monolithatelier68.example (situs klien, dibuka dari judul proyek "KRUUT").
- Teks verbatim yang terlihat di halaman kedua:
  - Hero: "GESCHENKE AUS DER NATUR" / "SHOP NOW →"
  - Bilah atas: "1 – 3 TAGE LIEFERZEIT" / "JETZT BLACK FRIDAY DEALS ENTDECKEN ♥" / "MIT BIOLOG:INNEN ENTWICKELT"
  - Nav: "SHOP" / "MISSION" / "MAGAZIN" / "kruut" / "LOGIN" / "CART 0"
  - Pill: "100% BIO-WILDKRÄUTER" / "HERBAL WELLBEING"
  - Strip bawah: "ÜBER 500.000 KUND*INNEN" / "BEKANNT AUS" / "NR. 1 OXYMEL IN DEUTSCHLAND"
  - Foto statis dua orang memegang botol cokelat kecil, tidak ada video yang memutar.
- Halaman kedua ini EKSTERNAL — didokumentasikan saja, TIDAK dibangun di build.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Counter tahun: nilai counter 1980→2025, 100ms/tick (terukur dari inline script, lihat INSPEKSI TERMINAL pada prompt final) — menjelaskan tahun berbeda antar capture (1982/2007/2025/1988): itu nilai counter saat screenshot diambil, bukan empat tahun berbeda. Nilai akhir counter 2025. Dua arah: observasi awal mencatat variasi tahun sebagai "tidak teramati" maknanya; inspeksi terminal membuktikan counter sengaja — keputusan §8A baris 1 dikoreksi menjadi Terverifikasi (28 Nov ~05:15 Makkah).
- Bagian load-blank (viewport kosong → hero muncul) tetap tanpa durasi terukur: kandidat reveal hero (1.2s/1.7s/1.4s/1.5s) tidak dipetakan ke load vs scroll — hanya di section INSPEKSI TERMINAL, tidak dipakai di §8A.
- Marquee homepage "GET IN TOUCH" digerakkan Locomotive Scroll (data-scroll-speed -2/+2), bukan animasi CSS marquee; nilai `marquee 9s` hanya berlaku untuk halaman 404 (`.error404 .h1`) — tidak dipakai.
- Jam footer digerakkan JS (app.min.js); di build memakai jam nyata perangkat, tick per menit, format jam:menit + ": RESTING UP" — nilai yang tampil mengikuti jam perangkat saat dibuka, bukan "02:38" tetap.
- Hover preview foto proyek digerakkan JS (app.min.js); tidak ada aturan `:hover` untuk judul proyek di CSS — tidak dibangun (status BELUM TERAMATI).
- Judul tab "Welcome back! 😊" adalah chrome browser, bukan konten halaman — tidak dibangun.
- Ikon matahari kecil kanan bawah hanya teramati sebagai ikon; perilaku toggle tidak teramati — di build tampil sebagai ikon statis.
- Foto-foto preview proyek memakai placeholder berlabel "[Foto] ..." — bukan foto asli; karena hover tidak dibangun, tidak ada placeholder preview di build.
- "gET IN TOUCH" tertulis begitu di HTML mentah; teks terlihat di screenshot adalah "GET IN TOUCH" — yang dibangun adalah teks terlihat.

## 12. Yang TIDAK direplika / tidak teramati

- Baris pertama hero terpotong di tepi kiri ("SED WEB") — kata lengkap baris pertama tidak teramati dan tidak dilengkapi; di build tampil apa adanya seperti terlihat ("SED WEB").
- Isi panel legals ("LEGALS") tidak teramati — tidak dibangun.
- Judul tab browser "Welcome back! 😊" — chrome browser, bukan konten halaman — tidak dibangun.
- Halaman kedua kruut.de eksternal — didokumentasikan di §9, tidak dibangun.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
