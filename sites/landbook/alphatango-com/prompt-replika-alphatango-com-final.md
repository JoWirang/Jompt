# Spesifikasi Replika 1:1 — Margin Journal Group — https://marginjournalgroup.example

Gabungan No. 1040 (DPS batch 168, Gelombang 34; Landbook 200-Tambahan-2 #40). Diobservasi live 29 Nov 2026, browser cloud Env 1, desktop, homepage dimuat 2× + scroll penuh + hover 2× + halaman kedua + reload final. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login.

## 1. Identitas

- Nama situs: Margin Journal Group
- URL: https://marginjournalgroup.example
- Jenis: studio digital experience / agensi desain + teknologi.
- Bahasa: Inggris.
- Homepage hitam dengan wordmark raksasa putih dan tiga kartu kerja.

## 2. Struktur

- Header kecil: "Margin Journal Group" (sticky).
- Hero: wordmark raksasa "Margin Journal Group" + paragraf pengantar kapital.
- Navigasi pill bawah (tetap di bawah): "Home", "Work", "Profile", "Journal".
- Kartu kerja: LIGHTYEAR, CONTENTOO, HALLMARK.
- Celah hitam besar antara kartu Hallmark dan footer — tanpa logo klien.
- Footer: "WE WORK WITH", alamat Amsterdam + Rotterdam, kontak.
- Urutan halaman: header — hero wordmark — kartu kerja — celah hitam — footer — pill navigasi bawah.
- Halaman kedua: Work (https://marginjournalgroup.example) — latar putih dengan wordmark raksasa hitam.

## 3. Warna

- Latar halaman hitam dengan huruf kapital putih sangat besar dan teks kapital kecil abu-abu; navigasi pill abu-abu gelap dengan teks putih; kartu Lightyear abu-abu perak terang; kartu Contentoo biru terang dengan huruf putih besar; kartu Hallmark ungu dengan huruf putih dan mahkota putih; wordmark kecil hijau-limau terlihat di kartu Hallmark setelah load kedua; halaman Work putih dengan huruf hitam raksasa.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Huruf kapital sangat besar dan tebal untuk wordmark hero; huruf kapital kecil untuk paragraf pengantar dan teks footer; huruf besar tebal untuk nama kartu kerja.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Hero satu kolom: wordmark raksasa memenuhi lebar, paragraf pengantar di bawahnya.
- Kartu kerja ditumpuk vertikal, masing-masing satu baris penuh lebar dengan tinggi besar.
- Celah hitam besar kosong antara kartu Hallmark dan footer.
- Footer satu kolom: "WE WORK WITH", alamat dua kota, kontak.
- Navigasi pill bawah mengambang tetap di bawah viewport.
- Halaman Work: latar putih, wordmark raksasa hitam di atas, paragraf pengantar di bawahnya.

## 6. Komponen

- Header kecil: "Margin Journal Group" (sticky, tetap terlihat saat scroll).
- Hero: "Margin Journal Group" (wordmark raksasa, terpotong di tepi pada beberapa screenshot), "Margin Journal Group IS A DIGITAL EXPERIENCE STUDIO, AN ENGAGED PARTNER FOR YOUR DIGITAL SOLUTIONS. WE RELENTLESSLY CARE ABOUT THE PLANET, OUR CRAFT, AND YOUR BUSINESS. WE MASTER DESIGN AND TECHNOLOGY AND HAVE BIG AGENCY EXPERIENCE WITH SMALL STUDIO CARE."
- Navigasi pill bawah: "Home", "Work", "Profile", "Journal" — hover menampilkan cahaya lembut di bawah item yang di-hover.
- Kartu LIGHTYEAR: "LIGHTYEAR", "The first solar powered car ever", "DESIGN", "UX".
- Kartu CONTENTOO: "CONTENTOO", "A Bold Rebrand for a Customer-Centric Content Platform", "BRANDING", "DESIGN", "DEVELOPMENT", "UX" — dengan tombol play video di kartu.
- Kartu HALLMARK: "HALLMARK", "US", "A print-on-demand app", "DESIGN", "UX".
- Footer: "WE WORK WITH", "We're open for collaborations, serving clients, agencies, and seamlessly integrating with existing d" (terpotong di tepi screenshot), "WHERE WE ARE:", "Singel 160 Sous,", "1015AH, Amsterdam", "The Netherlands", "Goudsesingel 66", "3011KD Rotterdam", "The Netherlands", "REACH OUT:", "hello@marginjournalgroup.example", "+31615880254", "Instagram", "-", "Linkedin".
- Halaman kedua Work: "Margin Journal Group" (huruf hitam raksasa di putih), "WE ARE EQUAL PARTS ENGINEERING, CREATIVE AGENCY AND CONSULTANCY. OUR APPROACH DRAWS ON THE BEST ELEMENTS OF EACH TO DELIVER EXCEPTIONAL WORK. WE STRATEGICALLY CONNECT YOUR BRAND AND COMMUNICATIONS TO YOUR PRODUCTS AND SERVICES."

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Hero: "Margin Journal Group" / "Margin Journal Group IS A DIGITAL EXPERIENCE STUDIO, AN ENGAGED PARTNER FOR YOUR DIGITAL SOLUTIONS. WE RELENTLESSLY CARE ABOUT THE PLANET, OUR CRAFT, AND YOUR BUSINESS. WE MASTER DESIGN AND TECHNOLOGY AND HAVE BIG AGENCY EXPERIENCE WITH SMALL STUDIO CARE."
- Navigasi pill bawah: "Home" / "Work" / "Profile" / "Journal"
- Kartu kerja: "LIGHTYEAR" / "The first solar powered car ever" / "DESIGN" / "UX" / "CONTENTOO" / "A Bold Rebrand for a Customer-Centric Content Platform" / "BRANDING" / "DESIGN" / "DEVELOPMENT" / "UX" / "HALLMARK" / "US" / "A print-on-demand app" / "DESIGN" / "UX"
- Footer: "WE WORK WITH" / "We're open for collaborations, serving clients, agencies, and seamlessly integrating with existing d" (terpotong di tepi screenshot) / "WHERE WE ARE:" / "Singel 160 Sous," / "1015AH, Amsterdam" / "The Netherlands" / "Goudsesingel 66" / "3011KD Rotterdam" / "The Netherlands" / "REACH OUT:" / "hello@marginjournalgroup.example" / "+31615880254" / "Instagram" / "-" / "Linkedin"
- Halaman kedua Work: "Margin Journal Group" / "WE ARE EQUAL PARTS ENGINEERING, CREATIVE AGENCY AND CONSULTANCY. OUR APPROACH DRAWS ON THE BEST ELEMENTS OF EACH TO DELIVER EXCEPTIONAL WORK. WE STRATEGICALLY CONNECT YOUR BRAND AND COMMUNICATIONS TO YOUR PRODUCTS AND SERVICES."

## 8. Animasi

- Wordmark raksasa bergeser horizontal dalam satu load (Terverifikasi).
- Layar loading "AT", glow pill nav saat hover, blur kartu saat scroll, tombol play Contentoo, dan sticky header/pill nav — semuanya BELUM (lihat §8A).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load | Wordmark raksasa "Margin Journal Group" di hero | Wordmark bergeser horizontal | Terverifikasi | tidak tercatat | ".PHATANGO" terpotong kiri → "Margin Journal Group" penuh antar screenshot satu load, tanpa scroll; mekanisme tidak terlacak di inspeksi terminal |
| 2 | Load / navigasi | Layar loading "AT" (huruf "AT" raksasa putih di hitam, terlihat saat kembali ke homepage) | Layar loading | BELUM | tidak tercatat | Loading indicator; hanya satu keadaan yang tertangkap |
| 3 | Hover | Navigasi pill bawah ("Work", lalu "Journal") | Cahaya lembut muncul di bawah item yang di-hover | BELUM | tidak tercatat | Hover highlight tanpa gerak; cahaya terlihat di bawah tiap item yang di-hover, tanpa gerak antar posisi yang tertangkap |
| 4 | Scroll | Kartu Lightyear / Contentoo / Hallmark | Kartu blur saat transisi scroll | BELUM | tidak tercatat | Scroll-driven |
| 5 | Tidak diketahui | Tombol play video di kartu Contentoo | Tidak ada video yang terlihat diputar | BELUM | tidak tercatat | Tidak ada gerak tertangkap |
| 6 | Scroll | Header kecil "Margin Journal Group" dan navigasi pill bawah | Elemen tetap di tempat | BELUM | tidak tercatat | Sticky / fixed element |

Terverifikasi: 1 animasi. BELUM: 5 animasi.

## 9. Halaman kedua

- Work (https://marginjournalgroup.example): "Margin Journal Group" (huruf hitam raksasa di putih), "WE ARE EQUAL PARTS ENGINEERING, CREATIVE AGENCY AND CONSULTANCY. OUR APPROACH DRAWS ON THE BEST ELEMENTS OF EACH TO DELIVER EXCEPTIONAL WORK. WE STRATEGICALLY CONNECT YOUR BRAND AND COMMUNICATIONS TO YOUR PRODUCTS AND SERVICES."
- Halaman kedua dibangun sebagai view terpisah di file `index.html` yang sama (beralih lewat "Work" di navigasi pill bawah; "Home" kembali ke homepage; "Profile" dan "Journal" dead).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Wordmark raksasa Terverifikasi bergeser horizontal dalam satu load: ".PHATANGO" terpotong kiri → "Margin Journal Group" penuh, tanpa scroll di antaranya.
- Variasi antar load: wordmark juga terpotong kanan saat kembali ke homepage, dan tampil sebagai huruf besar staggered "PHATAN" pada reload final — build memakai keadaan penuh "Margin Journal Group" sebagai keadaan dasar.
- Celah hitam besar antara kartu Hallmark dan footer tidak berisi logo klien apa pun — dibangun apa adanya sebagai ruang kosong.
- Beda antar load: setelah load kedua, kartu Hallmark tampil sebagian besar kosong dan ungu, hanya menunjukkan wordmark kecil hijau-limau "Margin Journal Group" — berbeda dari load pertama yang menampilkan branding dan teks Hallmark. Build memakai keadaan load pertama (kartu lengkap dengan branding dan teks).
- Stand-in di build situs ini: geser horizontal wordmark memakai 6 detik per geser. Nilai 6 detik ini adalah stand-in — durasi asli §8A r1 tetap "tidak tercatat" (mekanisme tidak terlacak di inspeksi terminal) dan stand-in ini hanya berlaku untuk build, dinyatakan di §11 ini, di §11 prompt final, dan di laporan-beda.
- Layar loading "AT" (§8A r2 BELUM) tidak dibangun — loader/preloader tidak pernah dibangun.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Tidak ada teks cookie/privacy yang terlihat di screenshot Margin Journal Group mana pun.
- Layar loading "AT" — tidak dibangun (loader tidak pernah dibangun).
- Foto/video asli kartu kerja — dibangun sebagai placeholder berlabel [GAMBAR ...]; video Contentoo tidak diputar.
- Logo klien di celah hitam — tidak ada yang terlihat di screenshot, tidak dibangun.
- Halaman Profile dan Journal — tidak ada teks yang teramati untuk keduanya, tidak dibangun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 (cara Moy: curl homepage 1× dengan browser user-agent + unduh CSS + bedah python3). Homepage HTTP 200, 37.014 byte. Tidak diblokir.

- CSS: `/_next/static/css/0dd996cef0ab707b.css` (23.343 byte). Keyframes: 0. Deklarasi `animation`: 0. Hanya transisi: `transition-duration .15s / .3s / .5s`, timing `cubic-bezier(.4,0,.2,1)` (4×) dan `cubic-bezier(.785,.135,.15,.86)` (1×), `linear` (1×), `ease-in-out` (1×) — semuanya kelas utilitas Tailwind generik, tidak mengikat ke wordmark.
- Font: `__fontBase` (variabel font Next.js) + fallback ui-sans-serif/system-ui. Warna token: `#000`, `#fff`, `#fef08a` (kuning pucat — satu-satunya aksen; cocok dengan wordmark hijau-limau di kartu Hallmark), `#9ca3af`, `#e5e7eb`. Breakpoint: 345, 768, 1024, 1280, 2600 px. Radius: 20px, 1rem, 10px, 15px, 25px, 30px, 5px, 9999px.
- H1: `<h1 class="hidden">Margin Journal Group</h1>` — teks wordmark raksasa tidak ada di HTML statis (konten Storyblok: `__NEXT_DATA__` ada, "storyblok" 63× di HTML; halaman dirender dari modul Storyblok lewat JS).
- Pencarian mekanisme r1 (wordmark geser horizontal): chunk JS yang diperiksa — `pages/index-….js` (GSAP `set` warna body saja), `993-….js`, `341-….js`, `675-….js`, `217-….js` — tidak ada `marquee`, `xPercent`, `translateX`, `ScrollTrigger`, atau string `Margin Journal Group` di keempat chunk modul itu. Satu-satunya timeline GSAP yang ditemukan ada di chunk 217 dan milik komponen menu-highlight (pill navigasi bawah), bukan hero: `timeline({delay:.3, defaults:{ease:"Power3.easeInOut", duration:.7}})` — `fromTo opacity 0→1`, anak `opacity 0, y:10 → 1, y:0, stagger:.1`. Tidak ada nilai yang mengikat ke wordmark hero.
- CATATAN PEMETAAN §8A:
  - r1 (wordmark raksasa, Terverifikasi) → TIDAK TERPETAKAN dari terminal. Mekanisme geser horizontal tidak terlacak di CSS (0 keyframes/animasi) maupun di chunk JS statis yang diunduh; konten hero berasal dari Storyblok (API/konten dinamis). Status Terverifikasi dari observasi tetap berdiri, tetapi terminal tidak memberi angka — §8A r1 tidak mendapat fill dari inspeksi ini.
  - r2 (layar loading "AT"), r3 (glow pill nav hover), r4 (blur kartu saat scroll), r5 (tombol play Contentoo), r6 (sticky header/pill nav) → terminal-only (transisi .15–.5s generik; timeline GSAP 0.7s milik menu-highlight dicatat terminal-only karena baris r3 BELUM dan tidak ada gerak antar posisi yang tercatat).
