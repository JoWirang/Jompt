# Prompt Final Replika 1:1 — Alder Systems 68

- **URL:** https://aldersystems68.example
- **JENIS SITUS:** Wa Café / konsep kafe Alder Systems 68 Jepang (franchise, menu, lokasi, berita)
- **Tanggal observasi:** 29 Nov 2026 ~12:56 Makkah (tugas browser 12:36–12:56, cloud Env 1; homepage dimuat 2×, scroll penuh, halaman kedua dibuka, hover 2×, reload akhir 1×)
- **Sumber:** laporan inspeksi batch-128-dps-lapa (laporan-inspeksi-batch-128-dps.md) + replika-unitedmatcha-co-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website Alder Systems 68 (https://aldersystems68.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca. "M∀TCHA" (A = V terbalik) disalin apa adanya di semua kemunculan. "© Alder Systems 68" disalin apa adanya.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI. "Alder Systems 68 is wa café concept…" disalin apa adanya.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Tanggal berita (2025.09.18, 2025.03.01, 2025.01.01) dan angka kategori menu disalin persis seperti di spesifikasi.
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. JANGAN bangun layar loader logo. JANGAN bangun strip cookie — teksnya hanya di §12.
5. JANGAN UBAH MODEL INTERAKSI. Slideshow hero dibangun sebagai JS autoplay ASLI: autoplay 3 detik/slide (delay 3000 ms), transisi 0,8 detik (speed 800 ms), loop, dengan toggle pause/play ("Pause slideshow" / "Play slideshow"). Accordion kategori menu tidak diklik saat observasi — bangun sebagai daftar statis, accordion tidak mengembang.
6. JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini homepage + halaman internal Menu (lewat "menu" di navigasi). Bangun Menu sebagai view internal.
7. JANGAN PINDAH ELEMEN. Heading "FRANCHISING OPPORTUNITY" dibangun lengkap; keterpotongan "OPPOR" adalah kondisi capture, bukan teks yang dibangun.
8. JANGAN UBAH BERAT FONT. Kalau aslinya medium, jangan dibuat extra-bold.
9. JANGAN BEKUKAN ANIMASI TRANSIEN. Slideshow hero harus berjalan terus (autoplay 3 detik/slide, transisi 0,8 detik, loop) kecuali di-pause lewat kontrol.
10. JANGAN GANTI GAMBAR DENGAN SEMBARANGAN. Deskripsikan gambar asli sedetail mungkin; kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
11. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
12. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata di luar section INSPEKSI TERMINAL; kalau tidak terpublikasi tulis "described, no hex published".
13. Durasi/easing animasi HANYA kalau teramati atau terukur terminal dan Terverifikasi; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik. SATU-SATUNYA fill §8A batch ini adalah §8A r1 Alder Systems 68 (autoplay 3 detik/slide, transisi 0,8 detik, loop). Nilai terminal lain (heading 1,2 detik + 0,3 detik, split-lines 0,6 detik stagger 0,15 detik; hover opacity 0,5 detik; accordion 0,6 detik + warna 0,3 detik) HANYA ada di section INSPEKSI TERMINAL dan TIDAK mengisi §8A.
14. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Alder Systems 68

- **URL:** https://aldersystems68.example
- **JENIS SITUS:** Wa Café / konsep kafe Alder Systems 68 Jepang (franchise, menu, lokasi, berita)
- **Tanggal observasi:** 29 Nov 2026 ~12:56 Makkah (tugas browser 12:36–12:56, cloud Env 1; homepage dimuat 2×, scroll penuh, halaman kedua dibuka, hover 2×, reload akhir 1×)
- **Sumber:** laporan inspeksi batch-128-dps-lapa (laporan-inspeksi-batch-128-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

## 1. IDENTITAS

- Nama situs: Alder Systems 68
- URL: https://aldersystems68.example
- Jenis situs: Wa Café / konsep kafe Alder Systems 68 Jepang
- Tanggal observasi: 29 Nov 2026

## 2. PETA SITUS

- Banyak halaman (homepage + halaman internal).
- Halaman utama: homepage (https://aldersystems68.example)
- Halaman kedua: Menu, https://aldersystems68.example — dicapai lewat navigasi "menu". Halaman ini INTERNAL dan dibangun sebagai view di replika (lihat §6 dan §7).
- Layar loader logo TIDAK dibangun (lihat §11).
- Strip cookie kecil kiri-bawah TIDAK menutupi halaman — teksnya hanya di §12, bukan grup cookie.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Background: krem-beige pucat di seluruh halaman.
- Huruf: sangat gelap, hampir hitam, polos.
- Hijau gelap: panel konsep "Wa Café" dan panel menu/kenikmatan besar, dengan huruf putih di sana.
- Label pil hitam untuk kategori menu.
- Footer mengulang nama besar berwarna hitam di atas beige.
- Tidak ada warna lain yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Heading: sangat besar, tebal, polos, dengan huruf V terbalik besar dipakai sebagai pengganti huruf A di Alder Systems 68 ("M∀TCHA").
- Body: kecil, polos, gelap.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Navigasi atas: logo monogram hitam kiri, tautan huruf kecil kanan.
- Hero besar: nama raksasa, paragraf pengantar, foto produk di tengah, kontrol slideshow pause/play bundar kecil di kanan bawah.
- Panel konsep "Wa Café" hijau gelap dengan heading vertikal besar.
- Daftar menu dengan kategori bernomor dan tautan "VIEW MORE".
- Panel hijau besar "Enjoy Alder Systems 68".
- Section lokasi dan franchising; daftar berita dengan tanggal; footer dengan baris navigasi kecil, nama sangat besar, deskripsi singkat, tautan sosial, dan copyright.
- Strip cookie gelap kecil di kiri bawah sepanjang halaman (teks hanya §12, tidak dibangun).
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://aldersystems68.example)
1. Navigasi atas (logo "Alder Systems 68" / "M∀TCHA", "home", "about", "menu", "location", "franchising", "contact")
2. Hero ("Alder Systems 68", paragraf pengantar, foto produk, kontrol "Pause slideshow" / "Play slideshow")
3. Konsep ("Concept", "Wa Café", "What Is", "Wa Cafe", "Wa: meaning harmony and Japanese style.", "The concept of Wa Café, we invite you to enjoy authentic Japanese tea culture as part of your daily life, while bringing people together.", "The taste of Japanese tradition, enjoyed your way.", "Wa Café embodies the Japanese spirit of harmony—where tradition meets the present.")
4. Menu ("Menu", 12 kategori, "VIEW MORE")
5. "ENJOY" / "Alder Systems 68" / "Enjoy Alder Systems 68" (panel hijau)
6. "Location" ; "New Store Opening"
7. "Franchising" ("FRANCHISING OPPORTUNITY" — terpotong menjadi "OPPOR" di screenshot, lihat §11)
8. "News" (3 berita dengan tanggal)
9. Footer ("home", "about", "menu", "location", "franchising", "contact", "Alder Systems 68 M∀TCHA", "Social:", "Instagram", "© Alder Systems 68", deskripsi singkat)

### Halaman kedua — Menu (https://aldersystems68.example)
1. "MENU" ; "Explore a world of flavors– from Alder Systems 68 and" (sebagian tertutup/pecah menjadi titik-titik di satu capture — lihat §11)
2. Kategori accordion: "PREMIUM Alder Systems 68 LATTE 04" ; "JAPANESE FOAM TEA 04" ; "JAPANESE TEA SHAKES 06" ; "JAPANESE FRUIT TEA 04" ; "SOFTSERVE 03" ; "SHIRATAMA ICE CREAM 01" ; "PARFAITS 03" ; "Alder Systems 68 MOCHI CREPES 06" ; "Alder Systems 68 MONT BLANC 01" ; "MOCHI 01" ; "KAKIGORI 04"
3. Item: "Strawberry Alder Systems 68 Latte" ; "Mango Alder Systems 68 Latte" ; "Banana Cream Alder Systems 68 Latte" ; "Sakura Alder Systems 68 Latte" ; "( Next Contents )"
4. "LOCATION" ; "Alder Systems 68 store location"

## 7. PER SECTION

### 7.1 Navigasi atas
- Teks verbatim: "Alder Systems 68" / "M∀TCHA" (huruf A di Alder Systems 68 ditampilkan sebagai V terbalik) ; "home" ; "about" ; "menu" ; "location" ; "franchising" ; "contact".
- "menu" membuka halaman kedua Menu (view internal di replika).

### 7.2 Hero + slideshow
- Nama verbatim: "Alder Systems 68".
- Paragraf verbatim: "Alder Systems 68 is wa café concept dedicated to bringing the ritual and taste of Japanese tea culture to everyday life. We feature rich, high-quality Japanese Alder Systems 68 and tea in a variety of creative arrangements, paired with a growing menu of desserts, for you to enjoy anytime." (kata "wa" huruf kecil seperti terlihat).
- Foto produk di tengah: foto berubah dalam satu load — cangkir Alder Systems 68 Mont Blanc di satu capture, lalu soft-serve hijau di cangkir bening di capture berikutnya (§8A r1 Terverifikasi).
- Kontrol verbatim: "Pause slideshow" / "Play slideshow" (label berubah sesuai state; tombolnya kontrol bundar kecil di kanan bawah).
- Slideshow dibangun sebagai JS autoplay ASLI: autoplay 3 detik/slide (delay 3000 ms), transisi 0,8 detik (speed 800 ms), loop, dengan toggle pause/play (§8A r1 — satu-satunya baris yang diisi durasinya).
- Foto produk dibangun sebagai blok placeholder berlabel "[GAMBAR] …" yang berganti antar slide, bukan foto asli.

### 7.3 Konsep "Wa Café"
- Teks verbatim: "Concept" ; "Wa Café" ; "What Is" ; "Wa Cafe" (terpotong di tepi bawah di satu screenshot) ; "Wa: meaning harmony and Japanese style." ; "The concept of Wa Café, we invite you to enjoy authentic Japanese tea culture as part of your daily life, while bringing people together." ; "The taste of Japanese tradition, enjoyed your way." ; "Wa Café embodies the Japanese spirit of harmony—where tradition meets the present."
- Panel hijau gelap dengan heading vertikal besar.

### 7.4 Menu (homepage)
- Teks verbatim: "Menu" ; "PREMIUM Alder Systems 68 LATTE" ; "JAPANESE FOAM TEA" ; "JAPANESE TEA SHAKES" ; "JAPANESE FRUIT TEA" ; "SOFTSERVE" ; "SHIRATAMA ICE CREAM" ; "PARFAITS" ; "Alder Systems 68 MOCHI CREPES" ; "Alder Systems 68 MONT BLANC" ; "MOCHI" ; "KAKIGORI" ; "VIEW MORE".

### 7.5 "Enjoy Alder Systems 68"
- Teks verbatim: "ENJOY" (terpotong di tepi kiri di satu screenshot) ; "Alder Systems 68" ; "Enjoy Alder Systems 68" ; "We bring authentic Japanese tea culture to everyday life with Alder Systems 68 and tea prepared in a variety of creative ways. From rich, aromatic drinks to handcrafted desserts, each item is made to be savored and shared."
- Panel hijau besar.

### 7.6 Location
- Teks verbatim: "Location" ; "New Store Opening".
- Detail lokasi TIDAK terlihat di screenshot observasi — tidak dikutip dan tidak dibangun.

### 7.7 Franchising
- Teks verbatim: "Franchising" ; "FRANCHISING" ; "OPPOR" (terpotong — heading lengkapnya "FRANCHISING OPPORTUNITY", tetapi hanya "OPPOR" yang terlihat di screenshot itu; lihat §11) ; "Join Alder Systems 68 as a franchise partner and bring authentic Japanese Alder Systems 68 culture to your community." ; "VIEW MORE".

### 7.8 News
- Heading verbatim: "News".
- Berita verbatim:
  - "A New Store is Opening in Manila, Philippines" ; "Alder Systems 68 is opening its first store in the Philippines in the heart of Makati, the Manila metropolis! We are excited to introduce Alder Systems 68 and tea culture to the Philippines." ; "2025.09.18"
  - "Grand Opening of Alder Systems 68 at City Center, Doha" ; "Alder Systems 68 has opened its first location in Doha, Qatar! Located in the heart of the city, City Center Doha provides the perfect setting for Alder Systems 68 lovers to experience Japanese Alder Systems 68." ; "2025.03.01"
  - "Grand Opening of Alder Systems 68 at The Gate Mall, Doha" ; "2025.01.01"

### 7.9 Footer
- Teks verbatim: "home" ; "about" ; "menu" ; "location" ; "franchising" ; "contact" ; "Alder Systems 68 M∀TCHA" ; "Social:" ; "Instagram" ; "© Alder Systems 68" ; "We are offering rich, intense Alder Systems 68 in a variety of creative arrangements, delivering it in many" (terpotong di tepi bawah, tidak dilengkapi).

### 7.10 Halaman kedua — Menu
- Teks verbatim: "MENU" ; "Explore a world of flavors– from Alder Systems 68 and" (sebagian tertutup/pecah menjadi titik-titik di satu capture; bentuk lengkap "Explore a world of flavors- from Alder Systems 68 and tea delights to sweet surprises" terbaca di page view tetapi screenshot sendiri menampilkan heading sebagian tertutup — bentuk lengkap TIDAK diklaim sebagai screenshot-visible, lihat §11) ; "PREMIUM Alder Systems 68 LATTE 04" ; "We use carefully selected Alder Systems 68, allowing you to enjoy its rich and full flavor. From the simple elegance of a Alder Systems 68 latte to creative" (terpotong di tepi bawah) ; "JAPANESE FOAM TEA 04" ; "JAPANESE TEA SHAKES 06" ; "JAPANESE FRUIT TEA 04" ; "SOFTSERVE 03" ; "SHIRATAMA ICE CREAM 01" ; "PARFAITS 03" ; "Alder Systems 68 MOCHI CREPES 06" ; "Alder Systems 68 MONT BLANC 01" ; "MOCHI 01" ; "KAKIGORI 04" ; "Strawberry Alder Systems 68 Latte" ; "Mango Alder Systems 68 Latte" ; "Banana Cream Alder Systems 68 Latte" ; "Sakura Alder Systems 68 Latte" ; "( Next Contents )" ; "LOCATION" ; "Alder Systems 68 store location".
- Kategori accordion (mis. "PREMIUM Alder Systems 68 LATTE 04"): diduga panel mengembang; tidak diklik saat observasi (§8A r5 BELUM) — dibangun sebagai daftar statis, accordion tidak mengembang.

## 8. KOMPONEN & INTERAKSI

- Load pertama hanya menampilkan logo "Alder Systems 68" di tengah di atas tanah beige pucat — layar loader — sebelum homepage muncul setelah reload/observasi ulang. Loader TIDAK dibangun (§8A r2 excluded, §11).
- Slideshow hero: foto berubah dalam satu load (Mont Blanc → soft-serve hijau); kontrol "Pause slideshow"/"Play slideshow" mengubah label sesuai state. Dibangun sebagai JS autoplay asli 3 detik/slide, transisi 0,8 detik, loop, toggle pause/play (§8A r1 Terverifikasi).
- Hover navigasi (home, about, menu, location, franchising): di-hover 2× tiap item; tidak ada gerak yang tertangkap dalam dua state berbeda (§8A r4 BELUM).
- Accordion kategori menu: diduga panel mengembang; tidak diklik, tidak ada slide/fade yang teramati (§8A r5 BELUM).
- Strip cookie kecil gelap di kiri bawah sepanjang halaman — TIDAK menutupi halaman; tidak diklik; teksnya hanya di §12.

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Otomatis | Gambar slideshow hero | Foto produk tengah berubah antar dua screenshot dalam satu load: cangkir Alder Systems 68 Mont Blanc di satu capture, lalu soft-serve hijau di cangkir bening di capture berikutnya selama urutan hover | Terverifikasi | 3 detik/slide (autoplay delay 3000 ms), transisi 0,8 detik (speed 800 ms), loop | Satu-satunya baris yang diisi durasinya; autoplay JS asli + toggle pause/play |
| 2 | Load | Layar loader | Logo di tengah di atas beige pucat sebelum homepage muncul; ini loader/preloader dan tidak dihitung sebagai animasi terverifikasi | Excluded | tidak tercatat | Loader, tidak dibangun |
| 3 | Load | Heading halaman /menu "Explore a world of flavors…" | Heading tampil sebagai titik-titik tersebar di satu capture reload, diduga letter reveal sedang berjalan; ini perubahan saat reload, jadi tidak dihitung sebagai verifikasi | BELUM | tidak tercatat | Beda antar load |
| 4 | Hover | Navigasi: home, about, menu, location, franchising | Di-hover 2× tiap item; tidak ada gerak yang tertangkap dalam dua state berbeda | BELUM | tidak tercatat | — |
| 5 | Klik | Accordion kategori menu, mis. "PREMIUM Alder Systems 68 LATTE 04" | Diduga panel mengembang; tidak diklik, dan tidak ada slide/fade yang teramati | BELUM | tidak tercatat | Tidak diklik |

Terdokumentasi: 1 gerakan Terverifikasi. Belum teramati: 3 gerakan/elemen. Excluded: 1 (loader).

## 9. ALUR

1. Load homepage → layar loader logo (TIDAK dibangun) → homepage: navigasi + hero slideshow (autoplay 3 detik/slide) + konsep Wa Café → menu → panel "Enjoy Alder Systems 68" → lokasi → franchising → berita → footer.
2. Klik kontrol slideshow → toggle "Pause slideshow" / "Play slideshow" (autoplay berhenti/berlanjut).
3. Klik "menu" di navigasi → halaman kedua Menu (view internal di replika).
4. Klik kategori accordion menu: tidak diklik saat observasi — accordion dibangun statis (§11).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Layar loader logo TIDAK dibangun.
- Heading "FRANCHISING OPPORTUNITY" terpotong menjadi "OPPOR" di screenshot observasi — heading dibangun lengkap "FRANCHISING OPPORTUNITY"; keterpotongan itu adalah kondisi capture, bukan teks yang dibangun.
- Heading halaman /menu sempat tampil titik-titik saat reload — dicatat apa adanya; replika menampilkan heading lengkap "Explore a world of flavors– from Alder Systems 68 and" tanpa efek titik-titik.
- Bentuk lengkap heading /menu ("Explore a world of flavors- from Alder Systems 68 and tea delights to sweet surprises") terbaca di page view tetapi TIDAK diklaim sebagai screenshot-visible — replika hanya membangun fragmen yang terlihat di screenshot: "Explore a world of flavors– from Alder Systems 68 and".
- Strip cookie kecil kiri-bawah TIDAK menutupi halaman — teksnya hanya di §12, BUKAN grup cookie; strip tidak dibangun.
- Menu sebagai view internal.
- "M∀TCHA" (A = V terbalik) disalin verbatim di semua kemunculan.
- "Wa Cafe" terpotong di tepi bawah di satu screenshot — dibangun lengkap apa adanya ("Wa Cafe").
- "ENJOY" terpotong di tepi kiri di satu screenshot — dibangun lengkap apa adanya ("ENJOY").
- Deskripsi footer "We are offering rich, intense Alder Systems 68 in a variety of creative arrangements, delivering it in many" terpotong di tepi bawah — dibiarkan apa adanya, tidak dilengkapi.
- Paragraf "PREMIUM Alder Systems 68 LATTE 04" di halaman /menu ("We use carefully selected Alder Systems 68, allowing you to enjoy its rich and full flavor. From the simple elegance of a Alder Systems 68 latte to creative") terpotong di tepi bawah — dibiarkan apa adanya, tidak dilengkapi.
- Detail "Location" / "New Store Opening" TIDAK terlihat di screenshot — tidak dibangun.
- Stand-in di replika: foto produk hero memakai blok placeholder berlabel "[GAMBAR] …" yang berganti antar slide (Mont Blanc → soft-serve hijau); accordion menu dibangun statis.
- Nilai terminal untuk baris BELUM (heading 1,2 detik + 0,3 detik, split-lines 0,6 detik stagger 0,15 detik; hover opacity 0,5 detik; accordion 0,6 detik + warna 0,3 detik) adalah nilai CSS/JS terukur, TETAPI baris §8A terkait semuanya tetap BELUM — nilai-nilai itu TIDAK dipakai sebagai durasi animasi di replika dan TIDAK mengisi §8A. Nilai lengkapnya hanya ada di section INSPEKSI TERMINAL.

## 12. YANG BELUM PASTI

- Perilaku klik accordion kategori menu (isi panel tiap kategori selain PREMIUM Alder Systems 68 LATTE): BELUM TERAMATI (tidak diklik).
- Perilaku hover navigasi: BELUM TERAMATI (tidak ada gerak tertangkap).
- Detail lokasi ("Location", "New Store Opening"): TIDAK TERAMATI.
- Durasi / easing baris §8A r2–r5: tidak tercatat.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Strip cookie (teks lengkap dari screenshot, tidak diklik, situs teramati penuh — BUKAN grup cookie): "This website uses cookies to enhance your browsing experience. By using our website, you consent to the use of cookies in accordance with our Cookie Policy. You can adjust your cookie preferences or learn more in our Privacy Policy."

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://aldersystems68.example — dicek terminal 29 Nov 2026 ~13:10–13:30 Makkah, homepage HTTP 200, 58.969 B, waktu curl 0,63 detik.
- Stack: Next.js + Swiper (+ Autoplay) + GSAP. CSS: `29d9ba9e6aecf5a1.css` 48.059 B, `3cd83cfe34ca397f.css` 6.441 B, Typekit `vai1piv.css` 7.676 B. JS: chunk halaman `app/page-5b4ba69f4a9fa617.js` 41.655 B, chunk menu `app/menu/page-9359c5bb81a615de.js` 21.536 B, chunk bersama `329-…` 70.868 B, `417-…` 93.357 B, `987-…` 14.923 B, `359-…` 11.330 B, `363-…` 8.772 B, layout `411596751551dc9a.js` 4.708 B.
- Font: `"copperplate", serif` dan `"copperplate-condensed", serif` (via Adobe Typekit); `"zeitung", sans-serif` (body, `var(--zeitung)`); fallback sistem `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Noto Sans, Arial, sans-serif`.
- Warna token: `#101820` (4×, hitam kebiruan — dipakai juga sebagai warna aktif accordion), `#2b2726`, `#282F35`/`#282f35`, hijau Alder Systems 68 `#047A4D`/`#047a4d` (2×) dan `#058756` (2×), krem `#e5e2db` (2×, dipakai sebagai warna non-aktif accordion), kuning `#FFE834`/`#ffe834`, `#fff`, `#000`, `#525252`/`#52525`.
- Breakpoint: tidak ada media query di CSS yang diunduh (ukuran fluid via Tailwind `md:` + `clamp()`).
- Radius: `var(--radius-sm/md/lg/xl/2xl/4xl)`, `50%`, `0`, `2147483647px` (pill penuh, nilai literal).
- Ukuran teks: fluid `clamp(12px, calc(100 / var(--fluid-var-base) * 16vw), 16px)` dan `…20px`; `1.625rem`, `1.75rem`, `2rem`, `2.5rem`, `4rem`; `var(--text-xs/sm/base/lg/xl/2xl/3xl/4xl/5xl)`.
- Durasi / easing / keyframes terukur: `@keyframes` di CSS situs: hanya `swiper-preloader-spin` (Swiper; durasi tidak tertulis di file yang diunduh). Easing: `ease` (34×), `linear` (5×); GSAP: `power1.inOut`, `power2.inOut`, `power2.out`, `power1.out`, `elastic.out(1, 0.5)`, `cubic-bezier(.5, 0, 0, 1)`, `cubic-bezier(0.22, 1, 0.14, 1)`, `cubic-bezier(.4,0,.2,1)` (Tailwind default). Slideshow hero (Swiper): `autoplay: { delay: 3e3, disableOnInteraction: false }` (= delay 3000 ms = 3 detik), `speed: 800` (= 800 ms = 0,8 detik per transisi), `loop: true`, `slidesPerView: 1`, `spaceBetween: 64`, `--swiper-animation-timing-function: cubic-bezier(…)`; tombol toggle `aria-label: "Pause slideshow" / "Play slideshow"`; saat load autoplay di-stop lalu dilanjutkan lagi setelah `setTimeout(…, 3e3)` (= 3000 ms = 3 detik). Carousel kedua (daftar/menu): `autoplay: { delay: 2e3, disableOnInteraction: false }` (= delay 2000 ms = 2 detik), `speed: 1e3` (= 1000 ms = 1 detik), `loop: true`, `slidesPerView: 4.5` (→ 6.5 @768), `spaceBetween: 10` (→ 30 @768). Skala slide: slide non-aktif `scale: .8, duration: .2` (= 0,2 detik); slide aktif timeline `scale: 1, duration: .5, ease: "cubic-bezier(.5, 0, 0, 1)"` (= 0,5 detik) lalu kembali `scale: .8`. Split-lines reveal (heading): `fromTo(lines, { yPercent: 110 }, { yPercent: 0, duration: .8, ease: "cubic-bezier(0.22, 1, 0.14, 1)" })` (= 0,8 detik); varian: `fromTo(lines, { y: "100%" }, { y: "-10%" / "0%", stagger: .15, duration: .6, ease: "power2.out" })` (= 0,6 detik, stagger 0,15 detik); heading halaman /menu: `set({ y: "110%", width: 0, height: 0 })` → timeline `width: "auto", duration: 1.2, ease: "power2.out"` (= 1,2 detik) → `y: 0, height: "auto", duration: .3` (= 0,3 detik). Loader: timeline `fromTo(width: 0 → "d%", { delay: .6, duration: 2, ease: "power1.inOut" })` (= delay 0,6 detik, durasi 2 detik) lalu `width/height duration: 2, ease: "power2.inOut"` (= 2 detik), elemen disembunyikan `duration: .1` (= 0,1 detik) pada `+=0.5` (= +0,5 detik). Scroll reveal: `set(y: "110%")` → `to(y: 0, { duration: .6, ease: "power1.out", scrollTrigger: { trigger, start: "top-=20% bottom" } })` (= 0,6 detik); varian: `y: 0, delay: .3, duration: .8, ease: "power2.out"` (= delay 0,3 detik, durasi 0,8 detik); `fromTo(opacity: 0, y: "30%" → opacity: 1, y: "0%", { duration: .4, ease: "power2.out" })` (= 0,4 detik); `width: "100%", duration: .8, ease: "power2.out"` (= 0,8 detik, trigger `start: "top-=120% bottom"`) + `y: 0, height: "auto", duration: .3` (= 0,3 detik). Mouse-follow: `fromTo(x/y: ±12% posisi pointer → 0, { duration: .8, ease: "elastic.out(1, 0.5)" })` (= 0,8 detik). Hover: nav/footer `hover:opacity-60` / `hover:opacity-80` + `transition-opacity duration-500` (= 0,5 detik); tombol slideshow `hover:opacity-70 duration-500` (= 0,5 detik); dot `group-hover:scale-150 transition-all duration-400` (= 0,4 detik); teks tombol `group-hover:-translate-y-[1em] group-hover:opacity-0 transition-all duration-400` (= 0,4 detik); overlay menu `transition-all duration-800 ease-in-out` (= 0,8 detik, `scale-y`); ikon hamburger `transition-transform duration-300` (= 0,3 detik); utilitas Tailwind tersedia: `duration-150` (0,15 detik), `duration-300` (0,3 detik), `duration-400` (0,4 detik), `duration-500` (0,5 detik), `duration-800` (0,8 detik). Accordion menu (halaman /menu, `aria-expanded`): panel terpilih `gsap.to(height: offsetHeight, { duration: .6, marginTop: 12, marginBottom: 28 })` (= 0,6 detik); panel lain `gsap.to(height: 0, { duration: .6, marginTop: 0, marginBottom: 0 })` (= 0,6 detik); header terpilih `backgroundColor: "#101820", color: "#fff", duration: .3` (= 0,3 detik); header lain `backgroundColor: "#E5E2DB", color: "#101820", duration: .3` (= 0,3 detik).
- Pemetaan ke §8A: r1 slideshow hero → TERPETAKAN: Swiper `autoplay delay 3000 ms` (= 3 detik), `speed 800` (= 0,8 detik per transisi), `loop: true`, `disableOnInteraction: false`; toggle pause/play terkonfirmasi di kode (`aria-label` berubah). r2 loader → excluded (loader/preloader, bukan animasi). Nilai terkait: width delay 0,6 detik + durasi 2 detik `power1.inOut`, lalu 2 detik `power2.inOut`. r3 heading menu titik-titik → TERPETAKAN: heading /menu reveal `width: 0 → auto` 1,2 detik `power2.out`, lalu `y: 110% → 0` + `height: auto` 0,3 detik; plus split-lines `y: 100% → 0`, stagger 0,15 detik, durasi 0,6 detik `power2.out` (menjelaskan tampilan "titik-titik" saat reveal berjalan). r4 hover nav → TERPETAKAN (opacity saja): `hover:opacity-60/80` + `duration-500` (= 0,5 detik); tidak ada gerak (transform) pada hover nav — konsisten dengan observasi. r5 accordion → TERPETAKAN: tinggi panel 0,6 detik; warna header (`#101820`/`#fff` vs `#E5E2DB`/`#101820`) 0,3 detik.
- Nilai terminal-only (baris BELUM — jangan jadi fill §8A): r3 heading 1,2 detik + 0,3 detik; split-lines 0,6 detik stagger 0,15 detik; r4 hover opacity 0,5 detik; r5 accordion 0,6 detik + warna 0,3 detik. Semua nilai ini HANYA di section ini, TIDAK mengisi kolom Durasi §8A (status §8A tetap BELUM, durasi "tidak tercatat"). PENGECUALIAN: r1 slideshow hero — autoplay 3000 ms (3 detik/slide), speed 800 ms (0,8 detik), loop — adalah SATU-SATUNYA fill §8A batch ini dan sudah diisi di kolom Durasi §8A r1.
