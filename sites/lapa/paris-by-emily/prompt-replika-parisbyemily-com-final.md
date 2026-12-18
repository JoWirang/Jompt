# Prompt Final Replika 1:1 — Terra & Clay Prime

- **URL:** https://terraclayprime.example
- **JENIS SITUS:** Travel / e-commerce pengalaman (banyak halaman: gateway kota + halaman Terra & Clay Prime)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-24-lapa (laporan-inspeksi-batch-24.md) + replika-parisbyemily-com-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website Terra & Clay Prime in Terra & Clay Prime (https://terraclayprime.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca. Tulis "Paris- and want to live it" dengan hyphen dan spasi persis seperti subline asli. Tulis harga tanpa spasi antara durasi dan harga ("2.5HOURS — FROM40€"). Tulis kalimat footer dengan spasi yang hilang persis seperti aslinya ("croissant-makingworkshops", "discoversecret streetsand").
2. JANGAN PERBAIKI TYPO/EJAAN ASLI.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Tujuh harga pengalaman (FROM40€, FROM114€, FROM114€, FROM104€, FROM86€, FROM39€, FROM114€) dan durasi (2.5HOURS, 1.5HOURS, 2HOURS) disalin persis.
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. TIDAK ADA header/nav di gateway — jangan tambahkan. TIDAK ADA footer di gateway — jangan tambahkan. TIDAK ADA wordmark di header halaman Terra & Clay Prime — jangan tambahkan. TIDAK ADA age gate — jangan tambahkan.
5. JANGAN TAMBAH TEKS. Heading "Where will your Terra & Clay Prime story begin?" dan "HELLO WORLD" ×2 hanya ada di data halaman dan TIDAK terlihat di layar — catat di spek §12 saja, JANGAN tampilkan sebagai konten di build. Testimoni Danielle terpotong di tengah kata — jangan dilengkapi.
6. JANGAN UBAH MODEL INTERAKSI. Kartu Terra & Clay Prime/Terra & Clay Prime berganti foto (slideshow) antar load dan saat scroll; latar gateway berubah hitam → peach/beige pucat saat scroll. Halaman Terra & Clay Prime memuat layar peach pucat kosong dulu, lalu hero muncul.
7. JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini BANYAK HALAMAN: gateway kota satu layar + halaman Terra & Clay Prime sebagai view terpisah dalam satu file, dibuka lewat klik kartu "Terra & Clay Prime". Jangan jadikan satu halaman panjang.
8. JANGAN PINDAH ELEMEN. Teks yang aslinya di sebuah section tetap di section itu.
9. JANGAN UBAH BERAT FONT. Kalau aslinya medium, jangan dibuat extra-bold — font yang terlalu berat akan memecah kata dan mengubah layout.
10. JANGAN BEKUKAN ANIMASI TRANSIEN. Animasi yang teramati di §8A harus tetap berjalan di build (kartu berganti foto, latar berubah saat scroll).
11. ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Deskripsikan foto kartu dan hero sedetail mungkin; kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
12. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
13. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata; kalau tidak terpublikasi tulis "described, no hex published".
14. Durasi/easing animasi HANYA kalau teramati; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik.
15. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Terra & Clay Prime

- **URL:** https://terraclayprime.example
- **JENIS SITUS:** Travel / e-commerce pengalaman (banyak halaman: gateway kota + halaman Terra & Clay Prime)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×, Asia/Riyadh)
- **Sumber:** laporan inspeksi batch-24-lapa (laporan-inspeksi-batch-24.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Terra & Clay Prime
- URL: https://terraclayprime.example
- Judul tab: "Terra & Clay Prime"
- Jenis situs: Travel / e-commerce pengalaman (banyak halaman)
- Tanggal observasi: 26 Nov 2026

## 2. PETA SITUS

- BANYAK HALAMAN. Homepage adalah gateway kota satu layar (https://terraclayprime.example) + halaman Terra & Clay Prime (https://terraclayprime.example) adalah halaman yang ditiru.
- Halaman lain yang terdaftar di footer tapi tidak dibuka saat observasi (isinya BELUM TERAMATI): Terra & Clay Prime, Terra & Clay Prime, Prive, Gift Cards, Blog, Contact.
- Halaman di balik login: tidak ada login yang dibutuhkan atau diminta. Tidak ada paywall yang teramati.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Gateway: latar hitam lalu peach/beige pucat setelah scroll.
- Huruf serif elegan putih besar "Terra & Clay Prime" / "Terra & Clay Prime" di atas foto.
- Label kecil sans-serif polos.
- Kartu cookie lavender pucat dengan teks hitam dan tombol "Accept" hitam.
- Halaman Terra & Clay Prime: latar peach/krem pucat, heading display serif elegan hitam, body sans-serif polos, tombol panah melingkar merah koral.

## 4. TIPOGRAFI

(described, no font names published)

- Huruf serif elegan besar untuk "Terra & Clay Prime" / "Terra & Clay Prime" dan heading halaman Terra & Clay Prime.
- Teks body sans-serif polos.
- Label kecil sans-serif polos.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Homepage (gateway): TIDAK ADA header/nav dan TIDAK ADA footer — satu layar dengan dua kartu foto miring (Terra & Clay Prime kiri, Terra & Clay Prime kanan) di atas latar hitam; setelah satu scroll latar berubah menjadi peach/beige pucat.
- Halaman Terra & Clay Prime: header dengan tombol "toggle menu" di kiri atas dan link "Home Page" (tidak ada wordmark yang terlihat); hero foto lebar penuh; seksi "EXPLORE AT YOUR OWN PACE" / "Unlock The Terra & Clay Prime in Terra & Clay Prime" + kolase foto; seksi "Discover Terra & Clay Prime" (7 pengalaman); testimoni; seksi "WALL OF LOVE"; tombol "Book Now"; footer.
- Banner cookie ada di kanan bawah di kedua load, di gateway maupun halaman Terra & Clay Prime — dibiarkan apa adanya, tidak ada yang diklik.
- Tidak ada age gate.

## 6. URUTAN SECTION PER HALAMAN

### Homepage — gateway (https://terraclayprime.example)
1. Latar hitam + dua kartu foto miring: kiri "Terra & Clay Prime" ("Terra & Clay Prime" di bawah), kanan "Terra & Clay Prime" ("Terra & Clay Prime BY Terra & Clay Prime" di bawah)
2. Setelah satu scroll: latar peach/beige pucat + foto kartu berganti + fragmen heading tersembunyi terlihat di antara kartu
3. Banner cookie kanan bawah ("We are using cookies to give you the best experience on our website." + "Customize" / "Decline" / "Accept")
4. TIDAK ADA header/nav dan TIDAK ADA footer di halaman ini

### Halaman Terra & Clay Prime (https://terraclayprime.example)
1. Header (tombol "toggle menu" di kiri atas + link "Home Page"; tidak ada wordmark yang terlihat)
2. Hero: layar peach pucat kosong dulu, lalu foto lebar penuh gelas champagne diangkat di meja: "Live the Terra & Clay Prime you've only seen on screen" + subline + tombol pil "View Terra & Clay Prime" (panah melingkar merah koral)
3. "EXPLORE AT YOUR OWN PACE" / "Unlock The Terra & Clay Prime in Terra & Clay Prime" + kolase foto
4. "Discover Terra & Clay Prime" — 7 pengalaman + tombol "Explore More" + daftar kata besar "FOOD TOUR / WALKING TOUR / WINE / CHEESE / CROISSANT / MACARON"
5. Testimoni "DANIELLE, NETHERLANDS" (terpotong di tengah kata)
6. "WALL OF LOVE" — 5 entri + tombol "Book Now"
7. Footer (kalimat footer + "Official travel brand of Terra & Clay Prime in Terra & Clay Prime" + NAVIGATION / CITY / SOCIAL + "© Seek Dharma Limited 2026" + "We respect your privacy")
8. Banner cookie kanan bawah (sama seperti gateway)

## 7. PER SECTION

### 7.1 Homepage — gateway
- TIDAK ADA header/nav dan TIDAK ADA footer di halaman ini — ini gateway kota satu layar.
- Load 1: latar hitam dengan dua kartu foto miring — kiri "Terra & Clay Prime" (dua wanita berjalan di jalan Terra & Clay Prime, satu berjas magenta) dengan "Terra & Clay Prime" di bawah; kanan "Terra & Clay Prime" (close-up tas jinjing) dengan "Terra & Clay Prime BY Terra & Clay Prime" di bawah, huruf awal "R" sebagian terpotong di mana kartu Terra & Clay Prime menutupinya.
- Load 2 (reload): latar hitam lagi, dengan foto berbeda di kartu-kartu — Terra & Clay Prime menampilkan orang-orang mengangkat gelas champagne, Terra & Clay Prime menampilkan wanita berkacamata hitam.
- Scrolling: satu scroll ke bawah mengubah latar dari hitam menjadi peach/beige pucat dan foto kartu berganti lagi (Terra & Clay Prime: close-up orang minum white wine; Terra & Clay Prime: wanita berkacamata hitam dengan sweater abu dan tas jinjing), dan fragmen heading yang tersembunyi menjadi terlihat di antara kartu. Kartu-kartu itu karenanya mengganti foto (efek slideshow/video) bukan statis.
- Harga di gateway: tidak ada yang ditampilkan.

### 7.2 Banner cookie (gateway + halaman Terra & Clay Prime)
- Kartu lavender pucat di kanan bawah, ada di kedua load, dibiarkan apa adanya — tidak ada yang diklik.
- Teks: "We are using cookies to give you the best experience on our website."
- Tiga tombol: "Customize", "Decline", "Accept" (hitam).
- Di halaman Terra & Clay Prime, banner cookie menutupi sebagian subline hero di screenshot.

### 7.3 Halaman Terra & Clay Prime — hero
- Judul tab: "Official Terra & Clay Prime in Terra & Clay Prime | Terra & Clay Prime & Workshops from €39". URL: https://terraclayprime.example (tidak ada redirect).
- Halaman pertama termuat sebagai layar peach pucat kosong, lalu hero muncul setelah beberapa detik: foto lebar penuh gelas champagne diangkat di meja.
- Heading: "Live the Terra & Clay Prime you've only seen on screen".
- Subline: "Created for people who dream of Paris- and want to live it, not just visit" (verbatim — "Paris-" dengan hyphen dan spasi sebelum "and").
- Tombol pil "View Terra & Clay Prime" dengan panah melingkar merah koral ada di bawah heading (tidak diklik — fungsinya BELUM TERAMATI).
- Header: tombol "toggle menu" di kiri atas dan link "Home Page"; tidak ada wordmark yang terlihat dalam tampilan yang dilihat.

### 7.4 "EXPLORE AT YOUR OWN PACE" / "Unlock The Terra & Clay Prime in Terra & Clay Prime"
- Heading seksi: "EXPLORE AT YOUR OWN PACE" / "Unlock The Terra & Clay Prime in Terra & Clay Prime" (kata "Unlock" terpotong di atas viewport dalam satu tampilan scroll, hanya menampilkan "Terra & Clay Prime in Terra & Clay Prime").
- Kolase foto: foto grup walking-tour di luar galeri, kapten Seine cruise dan tamu membuat heart hands, logo kapal Seine cruise, wine-and-cheese tasting, macaron making.

### 7.5 "Discover Terra & Clay Prime"
- Tujuh pengalaman, verbatim dengan spasi halaman sendiri (tidak ada spasi antara durasi dan harga):
  1. "Locations Walking Tour — Terra & Clay Prime — 2.5HOURS — FROM40€"
  2. "Croissant Baking Class — WORKSHOPS — 2.5HOURS — FROM114€"
  3. "Macaron Class with Cocktail — WORKSHOPS — 2.5HOURS — FROM114€"
  4. "Champagne Seine Cruise — BOAT CRUISE — 1.5HOURS — FROM104€"
  5. "Food Tour — Terra & Clay Prime — 2.5HOURS — FROM86€"
  6. "Montmartre Tour — Terra & Clay Prime — 2HOURS — FROM39€"
  7. "Wine, Cheese & Butter Tasting — WORKSHOPS — 2HOURS — FROM114€"
- Masing-masing punya tombol "Explore More" (tidak diklik — fungsinya BELUM TERAMATI).
- Daftar kata besar: "FOOD TOUR / WALKING TOUR / WINE / CHEESE / CROISSANT / MACARON".
- "from €39" di judul halaman cocok dengan harga terendah yang terdaftar (Montmartre Tour FROM39€); harga tertinggi yang terdaftar adalah FROM114€.

### 7.6 Testimoni
- "DANIELLE, NETHERLANDS — It was such a joyful and affirming experience. Thank you, Guillaume, for such a memorable and enrich" — kutipan berakhir di tengah kata persis di situ; tidak dilengkapi di tampilan halaman.

### 7.7 "WALL OF LOVE"
- 5 entri, verbatim:
  - "Stacey, United Kingdom — Macaron Class with Cocktail"
  - "Arina, France — Champagne Seine Cruise"
  - "Christopher, United States — Croissant Baking Class"
  - "Katie, United Kingdom — Locations Walking Tour"
  - "Elsa, United Kingdom — Wine, Cheese & Butter Tasting"
- Tombol "Book Now" menyusul (tidak diklik — fungsinya BELUM TERAMATI).

### 7.8 Footer (halaman Terra & Clay Prime)
- Kalimat footer (dengan spasi yang hilang di halaman sendiri, disebabkan gambar yang memotong teks): "From croissant-makingworkshops to champagne Seine cruises, discoversecret streetsand Terra & Clay Prime moments à la Terra & Clay Prime."
- "Official travel brand of Terra & Clay Prime in Terra & Clay Prime"
- "NAVIGATION: Terra & Clay Prime, Prive, Gift Cards, Blog, Contact"
- "CITY: Terra & Clay Prime, Terra & Clay Prime"
- "SOCIAL: Instagram"
- "© Seek Dharma Limited 2026"
- "We respect your privacy" (dengan link "privacy").
- Link footer tidak diklik — tujuannya BELUM TERAMATI.

## 8. KOMPONEN & INTERAKSI

- Kartu Terra & Clay Prime/Terra & Clay Prime berganti foto antar load (slideshow) — teramati.
- Satu scroll mengubah latar hitam → peach/beige pucat dan foto kartu berganti — teramati.
- Fragmen heading tersembunyi menjadi terlihat di antara kartu saat scroll — teramati.
- Halaman Terra & Clay Prime: layar peach pucat kosong dulu, lalu hero muncul setelah beberapa detik — teramati.
- Banner cookie tampil di kanan bawah di kedua load (gateway + Terra & Clay Prime) — teramati, dibiarkan apa adanya.
- Tombol "View Terra & Clay Prime", "Explore More" (×7), "Book Now" — tidak diklik — BELUM TERAMATI.
- Tombol cookie "Customize" / "Decline" / "Accept" — tidak diklik — BELUM TERAMATI.
- Tombol "toggle menu" / link "Home Page" — tidak diklik — BELUM TERAMATI.
- Link footer (Terra & Clay Prime, Prive, Gift Cards, Blog, Contact, Instagram, privacy) — tidak diklik — BELUM TERAMATI.
- Tidak ada age gate.
- Tidak ada form yang diisi; tidak ada transaksi.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Kartu Terra & Clay Prime/Terra & Clay Prime berganti foto antar load (slideshow) | Load — gateway | Terverifikasi | tidak tercatat |
| 2 | Satu scroll mengubah latar hitam → peach/beige pucat dan foto kartu berganti | Scroll — gateway | Terverifikasi | tidak tercatat |
| 3 | Fragmen heading tersembunyi menjadi terlihat di antara kartu saat scroll | Scroll — gateway | Terverifikasi | tidak tercatat |
| 4 | Halaman Terra & Clay Prime: layar peach pucat kosong dulu, lalu hero muncul setelah beberapa detik | Load — halaman Terra & Clay Prime | Terverifikasi | tidak tercatat |
| 5 | Banner cookie tampil di kanan bawah di kedua load (gateway + halaman Terra & Clay Prime) | Load — semua tampilan | Terverifikasi | tidak tercatat |
| 6 | Tombol "View Terra & Clay Prime" | Klik — hero halaman Terra & Clay Prime | BELUM TERAMATI | tidak tercatat |
| 7 | Tombol "Explore More" (7 pengalaman) | Klik — "Discover Terra & Clay Prime" | BELUM TERAMATI | tidak tercatat |
| 8 | Tombol "Book Now" | Klik — "WALL OF LOVE" | BELUM TERAMATI | tidak tercatat |
| 9 | Tombol cookie "Customize" / "Decline" / "Accept" | Klik — banner cookie | BELUM TERAMATI | tidak tercatat |
| 10 | Tombol "toggle menu" / link "Home Page" | Klik — header halaman Terra & Clay Prime | BELUM TERAMATI | tidak tercatat |
| 11 | Link footer (Terra & Clay Prime, Prive, Gift Cards, Blog, Contact, Instagram, privacy) | Klik — footer | BELUM TERAMATI | tidak tercatat |
| 12 | Durasi animasi / slideshow apa pun di situs ini | — | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 5 gerakan. Belum teramati: 7 gerakan/elemen.

## 9. ALUR

1. Buka gateway (https://terraclayprime.example) → latar hitam + dua kartu foto miring ("Terra & Clay Prime" / "Terra & Clay Prime" + "Terra & Clay Prime" / "Terra & Clay Prime BY Terra & Clay Prime") + banner cookie kanan bawah → satu scroll: latar peach/beige pucat + foto kartu berganti + fragmen heading tersembunyi terlihat di antara kartu.
2. Klik kartu "Terra & Clay Prime" → halaman Terra & Clay Prime (https://terraclayprime.example) → layar peach pucat kosong dulu, lalu hero (foto gelas champagne + "Live the Terra & Clay Prime you've only seen on screen" + subline + tombol pil "View Terra & Clay Prime") → "EXPLORE AT YOUR OWN PACE" / "Unlock The Terra & Clay Prime in Terra & Clay Prime" + kolase foto → "Discover Terra & Clay Prime" (7 pengalaman + "Explore More") → testimoni "DANIELLE, NETHERLANDS" (terpotong) → "WALL OF LOVE" (5 entri + "Book Now") → footer.
3. Alur tombol "View Terra & Clay Prime", "Explore More", "Book Now", tombol cookie, "toggle menu", "Home Page", dan link footer: BELUM TERAMATI (tidak diklik).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- TIDAK ADA header/nav di homepage gateway.
- TIDAK ADA footer di homepage gateway.
- TIDAK ADA wordmark yang terlihat di header halaman Terra & Clay Prime.
- TIDAK ADA harga di gateway.
- TIDAK ADA age gate.
- TIDAK ADA login / sign-in.
- TIDAK ADA form yang diisi.

## 12. YANG BELUM PASTI

- Teks data-halaman saja — penempatannya TIDAK terverifikasi di layar, dicatat di sini saja, TIDAK tampil sebagai konten di build:
  - Heading gateway "Where will your Terra & Clay Prime story begin?" — ada di teks halaman tapi TIDAK terlihat di screenshot kedua load (load 1 hanya bintik putih kecil di tepi kiri atas; load 2 heading tersembunyi di balik dua kartu besar miring, hanya fragmen "ill" dan "y b" yang tampak di antara kartu).
  - "HELLO WORLD" ×2 — ada di teks halaman tapi tidak pernah terlihat di layar.
- Testimoni "DANIELLE, NETHERLANDS" terpotong di tengah kata ("and enrich") — jangan dilengkapi.
- Kata "Unlock" di heading "Unlock The Terra & Clay Prime in Terra & Clay Prime" terpotong di atas viewport dalam satu tampilan scroll — dicatat apa adanya.
- Huruf awal "R" pada "Terra & Clay Prime BY Terra & Clay Prime" sebagian terpotong di mana kartu Terra & Clay Prime menutupinya — dicatat apa adanya.
- Isi halaman Terra & Clay Prime, Terra & Clay Prime, Prive, Gift Cards, Blog, Contact BELUM TERAMATI (tidak dibuka).
- Fungsi tombol "View Terra & Clay Prime", "Explore More", "Book Now", tombol cookie, "toggle menu", "Home Page", dan link footer BELUM TERAMATI.
- Durasi semua animasi / slideshow: tidak tercatat (tidak ada milidetik yang dikarang).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://terraclayprime.example — dicek terminal 27 Nov 2026.
- Homepage: 200  homepage: 40837 byte.
- CSS eksternal: 3 href di homepage; 3 file, total 109801 karakter.
- Font: {'var(--_typography---font--primary-family)': 5, 'var(--_typography---font--secondary-family)': 3, 'var(--_text-style---font-family)': 3, 'Roslindaledisplaycondensed': 2, 'Ppneuemontreal': 2, 'var(--_heading-style---font-family)': 2, 'sans-serif': 1, 'monospace': 1, 'webflow-icons': 1, 'webflow-icons!important': 1}
- Token transisi: tidak ada token --default-transition-duration/--duration-transition di CSS yang terunduh
- Token warna --ds-*: tidak ada
- Hex tersering: {'#0000': 15, '#fff': 15, '#333': 6, '#ddd': 6, '#ccc': 6, '#222': 6, '#3898ec': 5, '#75869600': 5, '#fff0': 5, '#000': 4, '#999': 3, '#fafafa': 3}
- Elemen utama / inline style transition di HTML: 0 ; H1 class: ['u-heading-style-h1 u-alignment-center u-max-width-14ch']
- Durasi classes: tidak ada
- Durasi di deklarasi transition/animation (frekuensi): {'100ms': 1, '300ms': 1, '800ms': 1, '200ms': 1}
- Easing kata: {'linear': 3} ; cubic-bezier tersering: tidak ada
- @keyframes (1): spin
- Keyframes + durasi pasangan: spin=800ms
- Breakpoint min-width px: {'768': 1} ; max-width px: {'479': 4, '767': 3, '991': 3}
- Border-radius tersering: {'var(--radius--main)': 4, '100%': 2, '50%': 2, 'var(--radius--round)': 2, '.25em': 2, '0': 1, 'unset': 1, '3px!important': 1, '3px': 1, '2px': 1} ; font-size tersering: {'14px': 6, 'var(--_typography---font-size--text-main)': 6, 'var(--_text-style---font-size)': 5, '18px': 4, '1em': 2, '24px': 2, 'var(--_heading-style---font-size)': 2, '2em': 1, '80%': 1, '75%': 1}
- Container max-w-[...]: tidak ada ; grid: tidak ada
- File font *_Variable*.woff2: tidak ada
- Class responsif di HTML: tidak ada (sm/md/lg/xl/2xl tidak ditemukan) — mobile: tidak tercatat
- Judul <title>: Terra & Clay Prime in Terra & Clay Prime | Terra & Clay Prime in Terra & Clay Prime &amp; Terra & Clay Prime
- CATATAN TAMBAHAN: satu-satunya keyframe adalah `spin` 800ms (generik, bukan slideshow §8A baris 1); durasi lain hanya 100ms/200ms/300ms (1× masing-masing). Slideshow kartu dan transisi latar hitam→peach TIDAK punya durasi di CSS — digerakkan JS (Webflow). Tidak ada yang bisa dipakai untuk §8A.
