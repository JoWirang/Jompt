# PROMPT FINAL — REPLIKA Lumen Craft Works

Bangun ulang website Lumen Craft Works agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Lumen Craft Works

- URL: https://lumencraftworks.example
- Jenis situs: Company profile / situs satu halaman berbahasa Italia — arena olahraga / event Lumen Craft Works di Lugano, dibuka 2027
- Tanggal observasi: 27 Nov 2026 (00:17–00:27 +03); homepage dimuat dan di-reload sekali (upaya reload pertama mengembalikan error browser; reload kedua berhasil) lalu di-scroll dari atas ke bawah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual. Replika TETAP berbahasa Italia.

## §1. IDENTITAS

- Nama situs: Lumen Craft Works
- URL: https://lumencraftworks.example
- Jenis situs: Company profile / satu halaman (arena olahraga dan event)
- Tanggal observasi: 27 Nov 2026 (00:17–00:27 +03), viewport desktop 1919×998
- Judul halaman: "Il palazzetto dello sport di Lugano — Lumen Craft Works"; kelima path berjudul "404 - Page not found: /pricing" (dan seterusnya per path)

## §2. PETA SITUS

Situs satu halaman berbahasa Italia. Kelima path Inggris yang diminta (/pricing, /about, /blog, /contact, /careers) SEMUANYA mengembalikan halaman 404 kustom situs, tanpa redirect — address bar tetap di URL yang diminta.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage (satu halaman) | / | Termuat |
| Pricing | /pricing | 404 kustom ("NON TROVATO") |
| About | /about | 404 kustom (identik) |
| Blog | /blog | 404 kustom (identik) |
| Contact | /contact | 404 kustom (identik) |
| Careers | /careers | 404 kustom (identik) |

- Ini path Inggris di situs Italia yang navigasi sebenarnya memakai label Italia, jadi 404 menunjukkan path persis itu tidak ada; rute Italia sebenarnya situs itu tidak diuji.
- Tidak ada banner cookie yang terlihat di titik mana pun dan tidak ada yang disentuh.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih / off-white | #FAFAF7 | Latar utama |
| Hitam | #111111 | Teks, tombol hitam solid, "4 0 4" raksasa |
| Merah | #E03131 | Logo "RAIFFEISEN", strip lampu vertikal di foto hero, blok merah solid di section ruang yang bisa berubah |
| Abu-abu | #888888 | Teks sekunder, garis grid |

## §4. TIPOGRAFI

- Tipe display tebal, condensed, uppercase untuk heading dan angka, dengan teks isi sans-serif reguler yang lebih kecil dan label uppercase kecil. Halaman 404 memakai perlakuan yang sama dengan angka yang sangat besar.
- Nama font dan kode hex persis tidak terverifikasi; hex adalah perkiraan visual.

## §5. LAYOUT UMUM

- Layout full-width dan sangat gridded: hero full-bleed, heading display besar yang ter-crop, kartu multi-kolom dan baris stat marquee yang berulang, dengan ruang putih yang lega.
- Latar putih/off-white dengan teks hitam dan garis/rules grid hitam tipis yang membagi section dan kartu; merah adalah satu aksen kuat; tombol hitam solid dengan teks putih.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah): header/nav (kiri atas logo "Lumen Craft Works" dengan mark globe/bola; "RAIFFEISEN" berwarna merah; tautan nav "Il Palazzetto", "Le società residenti", "Organizza un evento", "News", plus "MENU" dan switch bahasa "IT" / "EN" (EN ditampilkan sebagai tombol)); hero (foto full-width interior arena — lapangan kayu, tempat duduk, strip lampu merah — dengan overlay "INAUGURAZIONE SETTEMBRE 2027", "La nuova casa dello sport e degli eventi a Lugano." dan heading besar "BENVENUTI AL Lumen Craft Works"; di bawahnya "IL PALAZZETTO", "Dove sport ed emozioni si incontrano", tautan "Scopri il Lumen Craft Works"; teaser berita hero "NEWS", "20-11-2026", "Lumen Craft Works: Grand Opening dal 9 al 12 settembre 2027", dengan "Scopri di più"); section 3D/peta interaktif (tombol "Trascina per muoverti nello spazio", "Scopri il Palazzetto" dan "Torna alla città — Il Palazzetto e il quartiere sportivo"; tampilan draggablenya sendiri tidak di-drag); "UN NUOVO QUARTIERE PER LUGANO" — "Sport. Eventi. Comunità." (paragraf diringkas: distrik 130'000 m2 yang didedikasikan untuk olahraga, dengan ruang publik dan layanan serta bangunan privat); "UNA NUOVA DESTINAZIONE PER EVENTI" / "Lumen Craft Works" (paragraf diringkas: ruang fleksibel untuk kompetisi olahraga, konser, pertunjukan, acara korporat dan kongres; tautan/tombol "Organizza un evento"; di bawahnya gambar banner promosi lebar "Banner promozionale Lumen Craft Works"); "UNO SPAZIO CHE SI TRASFORMA PER OGNI DISCIPLINA SPORTIVA" (heading sangat besar yang ter-crop dan di-scroll secara horizontal — "SPORTIVA" memenuhi lebar viewport — di atas foto interior arena besar dengan blok merah solid; tidak ada permukaan olahraga individual yang disebutkan dalam teks yang terlihat); "NEWS" (tautan "Leggi tutte >"; tiga kartu — lihat §7); stats marquee 1 (baris berulang: "SPETTATORI PER LO SPORT — 3'000", "SPETTATORI PER EVENTI E CONCERTI — 4'000", "SOCIETÀ SPORTIVE RESIDENTI — 7"); "UN PROGETTO IN EVOLUZIONE" — "NEL CUORE DEL POLO SPORTIVO E DEGLI EVENTI" (foto berlabel Photo 1–4) dan "UN LUOGO DA VIVERE IN UN QUARTIERE IN PIENA TRASFORMAZIONE", tautan "Scopri Il Palazzetto" (Photo 5; paragraf diringkas: pertandingan, konser, pertunjukan, acara korporat, catering dan lainnya, dengan area di sekitar hall yang berkembang sampai akhir 2029); stats marquee 2 (baris berulang: "SUPERFICIE PALESTRA INDOOR — 1'940M²", "GIORNI DI ATTIVITÀ — 365", "APERTURA — 2027"); footer ("Il Palazzetto dello sport di Lugano. Uno spazio dove sport, eventi ed emozioni prendono vita."; kolom "Città di Lugano", "Sport", "Lumen Craft Works"; alamat "Via Giacomo e Filippo Ciani 75, 6900 Lugano"; "t. +41 58 866 72 66"; "hello@lumencraftworks.example"; tautan "Impressum" dan "Privacy policies"; switch bahasa "IT" / "EN"; wordmark besar "Lumen Craft Works").
/pricing, /about, /blog, /contact, /careers: halaman 404 kustom yang sama — "4 0 4" hitam raksasa yang terbelah di grid tipis, heading "NON TROVATO", teks "Torna alla home" dan tombol hitam "Home".

## §7. PER SECTION

- NEWS (tiga kartu): (1) "Lumen Craft Works: GRAND OPENING DAL 9 AL 12 SETTEMBRE 2027", "20-11-2026", "Scopri di più"; (2) "IL Lumen Craft Works PRENDE FORMA: INIZIATA LA POSA DEL GLASSFLOOR NELLA PALESTRA PRINCIPALE", "11-05-2026", "Scopri di più"; (3) "GIORNATA PORTE APERTE", "26-03-2026", "Scopri di più". Pada posisi scroll News, dua gambar kartu tampak sebagai area abu-abu kosong dan pemeriksaan gambar browser melaporkannya tidak tersedia; di section lain foto terlihat — di replika gambar kartu News diganti panel berlabel.
- Stats marquee 1: "SPETTATORI PER LO SPORT — 3'000", "SPETTATORI PER EVENTI E CONCERTI — 4'000", "SOCIETÀ SPORTIVE RESIDENTI — 7".
- Stats marquee 2: "SUPERFICIE PALESTRA INDOOR — 1'940M²", "GIORNI DI ATTIVITÀ — 365", "APERTURA — 2027".
- Harga: TIDAK ADA. Tidak ada mata uang, harga tiket, harga sewa atau biaya yang terlihat di homepage atau path mana pun. Angka yang terlihat hanya kapasitas, luas, hitungan dan tanggal: 3'000, 4'000, 7, 1'940M², 365, 2027, 130'000 m2, dan tanggal 20-11-2026, 11-05-2026, 26-03-2026 dan 9–12 September 2027.

## §8. KOMPONEN & INTERAKSI

- Loader: saat load pertama muncul loader full-screen dengan tampilan digit hitung besar "000" sebelum hero; durasi tidak tercatat. Tidak ditiming saat reload juga.
- Tidak ada video autoplay yang teramati — hero adalah foto diam di screenshot. Tidak ada auto-advance carousel yang teramati.
- Gerakan terkait scroll teramati: heading "UNO SPAZIO CHE SI TRASFORMA…" bergerak/ter-crop secara horizontal saat scroll, section muncul saat memasuki tampilan, dan baris stat berulang sebagai marquee; durasi tidak tercatat.
- Kontrol "Trascina per muoverti nello spazio" mengindikasikan tampilan 3D yang bisa di-drag, tapi tidak di-drag, jadi gerakannya tidak terverifikasi — di replika diganti panel berlabel + tombol, tanpa klaim gerakan yang tidak terverifikasi.
- Tidak ada tautan yang diklik (header/nav, overlay MENU, "Scopri…", "Organizza un evento", "Leggi tutte", kartu berita, footer "Impressum"/"Privacy policies", tautan email/telepon, switch EN, atau tombol "Home" 404).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://lumencraftworks.example — dicek terminal 27 Nov 2026, homepage 150.205 byte, CSS 8 file, total 47.630 karakter.
- Font: "APK Systema Regular" (--font-secondary, display), "APK-Narrative-Regular" (--font-primary, body), "APK-Narrative-Medium"; woff2 APK-Systema-Regular.woff2, APK-Narrative-Regular.woff2, APK-Narrative-Medium.woff2.
- Warna token: --c-black #000; --c-white #fff; --c-red-100 #fb2c36 (aksen merah); --c-blue #2b7fff; --c-green-dark #023911; --c-neutral-200 #f0f0f0; --c-light-1 #e7d3d3.
- Prompt box / elemen utama: tidak ada form/prompt box; H1 .H1 font-size 3.8888888889vw desktop / 9.6vw (≤799px); .DISPLAY 6.6666666667vw / 11.7333333333vw; preloader .app-preloader (fade-out opacity 500ms; counter opacity 350ms).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | preloader fade-out | 500ms | var(--ease-out-cubic) = cubic-bezier(.215,.61,.355,1) | entry CSS |
  | counter preloader | 350ms | var(--ease-in-out-cubic) = cubic-bezier(.645,.045,.355,1) | entry CSS |
  | reveal section | 1,2s (--reveal-duration) | var(--ease-in-out-circ) = cubic-bezier(.785,.135,.15,.86) | entry CSS |
  | overlay MENU | 400ms | var(--ease-out-cubic) | entry CSS (.app-menu-overlay) |
  | skeleton loading media | 1,5s | linear infinite | entry CSS (skeleton-loading) |
  | transisi umum | 150–500ms | var(--ease-out-cubic) / var(--ease-in-out-cubic) | entry/index/3DFront CSS |
  | menu lantai 3D (hover) | 150–200ms | var(--ease-out-cubic) | 3DFront CSS |
- Layout & mobile: grid 12 kolom (--layout-columns-count:12, gap 1.1111111111vw desktop / 4.2666666667vw HP); margin layout 1.1111111111vw / 4.2666666667vw; header 40px / max(35px,2.4305555556vw); breakpoint max-width 799px (dominan), min-width 800px; radius 4px; tidak ada prefers-reduced-motion di CSS.
- Yang BELUM TERAMATI: **2 elemen <video> ADA di HTML mentah** (palaraiffeisen-home-video-1.mp4 dan animazione-campetti-2-2.mp4, keduanya autoplay + muted + loop + playsInline) — BERBEDA dari observasi browser batch 66 yang mencatat tidak ada video autoplay yang terlihat; dicatat di section, perlu verifikasi ulang; status §8A baris 10 (X) tidak diubah; marquee stat tidak punya animasi/durasi di CSS (Marquee.DBqZrG8N.css hanya layout; gerak digerakkan JS) — baris 4 tetap "tidak tercatat"; heading horizontal dan tampilan 3D digerakkan scroll/WebGL (Lenis) tanpa durasi CSS — baris 2 dan 5 tetap "tidak tercatat"; durasi total tampil loader tidak tercatat (counter digerakkan JS).

## §9. ALUR

- Tidak ada form yang diisi atau dikirim dan tidak ada yang terlihat; tidak ada sign-in atau pembelian yang dicoba; dialog cookie tidak diterima maupun ditolak (tidak ada yang terlihat).

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Tampilan mobile/responsif tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada harga, mata uang, harga tiket, harga sewa atau biaya di mana pun.
- Tidak ada video autoplay, tidak ada auto-advance carousel.
- Tidak ada banner cookie yang terlihat.
- Tidak ada halaman /pricing, /about, /blog, /contact atau /careers yang termuat (semuanya 404).
- Tidak ada permukaan olahraga individual yang disebutkan dalam teks yang terlihat di section "UNO SPAZIO CHE SI TRASFORMA…".

## §12. YANG BELUM PASTI

- Tampilan 3D yang bisa di-drag, video/audio apa pun, versi EN, layout mobile, dan rute Italia sebenarnya situs itu tidak dicek.
- Beberapa gambar ditandai browser sebagai tidak tersedia di posisi scroll tertentu (terutama gambar kartu News), jadi pemuatan gambar pada momen itu tidak sepenuhnya terverifikasi.
- Paragraf yang lebih panjang diringkas, tidak dibaca penuh atau dikutip.
- Upaya reload pertama mengembalikan error browser; reload kedua berhasil — dilaporkan sebagaimana teramati.
- Durasi animasi apa pun tidak ditiming.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader full-screen dengan digit hitung besar "000" | Page load | Loader full-screen dengan tampilan digit hitung besar "000" sebelum hero — di replika loader tampil lalu hilang | fade-out preloader 500ms var(--ease-out-cubic); counter 350ms var(--ease-in-out-cubic); durasi total tampil tidak tercatat (counter JS) | V |
| 2 | Heading "UNO SPAZIO CHE SI TRASFORMA…" bergerak/ter-crop horizontal saat scroll | Scroll | Heading sangat besar bergerak/ter-crop secara horizontal saat scroll ("SPORTIVA" memenuhi lebar viewport) — di replika heading bergeser horizontal saat scroll | tidak tercatat | V |
| 3 | Section muncul saat memasuki tampilan (reveal) | Scroll | Section muncul saat memasuki tampilan — di replika reveal saat masuk viewport | 1,2s var(--ease-in-out-circ) (cubic-bezier(.785,.135,.15,.86)) — --reveal-duration | V |
| 4 | Baris stat berulang sebagai marquee | Page load | Dua baris stat berulang sebagai marquee — di replika marquee berjalan dengan animasi CSS | tidak tercatat | V |
| 5 | Tampilan 3D yang bisa di-drag ("Trascina per muoverti nello spazio") | Drag | Kontrol mengindikasikan tampilan 3D yang bisa di-drag; tidak di-drag, gerakannya tidak terverifikasi | tidak tercatat | B |
| 6 | Gambar kartu News dimuat | Scroll | Dua gambar kartu tampak sebagai area abu-abu kosong dan pemeriksaan gambar browser melaporkannya tidak tersedia di posisi scroll News | skeleton-loading 1,5s linear infinite (media overlay) | B |
| 7 | Overlay MENU | Klik | "MENU" di header tidak dibuka | overlay 400ms var(--ease-out-cubic) (cubic-bezier(.215,.61,.355,1)) | B |
| 8 | Switch bahasa EN | Klik | Switch "IT" / "EN" tidak diklik; versi EN tidak dicek | tidak tercatat | B |
| 9 | Tautan "Scopri di più" / "Leggi tutte" / kartu berita | Klik | Tautan tidak diklik | tidak tercatat | B |
| 10 | Video autoplay | Page load | TIDAK ADA video autoplay yang teramati — hero adalah foto diam di screenshot | autoplay + muted + loop + playsInline terverifikasi di HTML mentah (2 video); durasi klip tidak tercatat | X |
| 11 | Auto-advance carousel | Page load | TIDAK ADA auto-advance carousel yang teramati | tidak tercatat | X |
| 12 | Dialog cookie | Page load | TIDAK ADA banner cookie yang terlihat di titik mana pun | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 5 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.
