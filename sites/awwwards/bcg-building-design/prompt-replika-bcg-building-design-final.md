# PROMPT FINAL — REPLIKA Index Weekly One

Bangun ulang website Index Weekly One (https://indexweeklyone.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Index Weekly One

- URL: https://indexweeklyone.example
- Jenis situs: studio desain bangunan residensial, Gold Coast, Australia
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Index Weekly One
- URL: https://indexweeklyone.example
- Jenis situs: studio desain bangunan residensial, Gold Coast, Australia
- Tanggal observasi: 26 Nov 2026 ~22:36–22:42 +03 (jam situs menunjukkan sekitar 05:36–05:42, Gold Coast); homepage dibuka, di-reload sekali, di-scroll dari atas ke bawah — observasi visual live desktop oleh Agot sendiri via browser
- Judul halaman: homepage (judul tab tidak tercatat jelas); /contact berjudul "Contact | Index Weekly One"

## §2. PETA SITUS

Homepage + /contact termuat; /pricing, /about, /blog, /careers semuanya halaman 404 bermerek yang identik. Navigasi situs memakai label "Studio", "Process", "Projects" dan "Project Enquiry" (bukan About / Blog / Careers / Pricing).

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| Contact | /contact | Termuat (judul "Contact | Index Weekly One") |
| Pricing | /pricing | 404 bermerek (judul tab "Not Found") |
| About | /about | 404 bermerek (template yang sama) |
| Blog | /blog | 404 bermerek (template yang sama) |
| Careers | /careers | 404 bermerek (template yang sama) |

- Tidak ada redirect di kasus mana pun — URL yang diketik tetap di address bar.
- Tidak ada dialog cookie yang muncul di titik mana pun; tidak ada yang diterima atau ditolak. Tidak ada form yang terlihat di homepage.
- Data halaman juga memuat heading level-1 "Index Weekly One Designer Gold Coast", yang tidak terlihat sebagai heading yang tampak di screenshot mana pun.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Off-white / krem hangat | #F5EFE4 | Latar sebagian besar situs |
| Cokelat gelap / hampir hitam | #2E2118 | Teks, wordmark, section Featured Works, panel loader |
| Krem foto | #E8DFCE | Panel foto |
| Abu-abu cokelat | #6B5B4A | Label kecil, teks footer |

## §4. TIPOGRAFI

- Huruf sans-serif sangat besar, berat dan rapat untuk wordmark "BCG" dan heading section; sans-serif tebal yang lebih kecil untuk navigasi, teks isi dan tautan; label kecil bergaya uppercase untuk nama section.
- Nama font tidak terverifikasi dari halaman; tidak ada kode hex warna yang ditampilkan — hex adalah perkiraan visual.

## §5. LAYOUT UMUM

- Header fixed; gambar hero full-screen; margin samping lega; citra berskala besar bergantian dengan teks; daftar "Featured Works" sebagai indeks teks dengan satu foto besar yang berubah; footer tiga kolom dengan wordmark "BCG" yang terlalu besar; garis horizontal tipis memisahkan footer.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah): header fixed (logo "BCG®" kiri atas; jam live "05:36:37" saat load pertama dan "Gold Coast, AU" di sampingnya; nav tengah "Studio", "Process", "Projects"; tautan kanan "Project Enquiry"); hero (foto full-bleed rumah coastal putih dengan pintu masuk melengkung dan pintu garasi kayu; headline di bawah layar pertama "Designing beautiful homes that work as well as they look."; tidak ada tombol yang terlihat di hero); "Our Studio" (label "Our Studio" dengan watermark "BCG" raksasa; heading "Every considered home begins with a considered approach to design."; foto area outdoor living tertutup dengan perapian batu di tengah di Aruma Avenue; foto kedua rumah coastal putih dengan area entertaining outdoor dan kolam renang; tautan "Learn More"); "Featured Works" (section cokelat gelap; heading "Featured Works"; enam baris: "01 Keppel — Renovation"; "02 The Breeze House — New Build"; "03 The Kembali — New Build"; "04 Bajo El Sol — New Build"; "05 Aruma — New Build"; "06 Nalu — New Build"; masing-masing dengan tautan "Learn more"; foto besar di tengah berubah mengikuti baris aktif — rumah coastal putih Keppel ditampilkan pertama, pintu masuk bata putih Nalu dengan pintu kayu melengkung ditampilkan kemudian saat scroll; baris tidak aktif abu-abu pudar, baris aktif ditebalkan); "Our Approach" (heading "Thoughtful home design requires everyone working from the same page."; foto ruang tamu terbuka yang terang dengan langit-langit vault putih, skylight dan lantai beton poles; sub-heading "Our Approach"; tautan "Learn More"); "Client Words" (heading "Client Words"; foto interior tangga dan langit/pohon mengapit teks; testimoni 1 dari 2: Ana Sundstrom, "Mallawa" — ringkasan di §7; tautan "View Project"; kontrol "01/02", "Prev", "Next"); footer / blok enquiry (heading "Tell us about your project"; tautan "Enquire about your project here" dengan panah kanan; kolom kiri "Instagram", "Facebook", "Linkedin", "ArchiPro"; tengah telepon "0409 970 841" dan email "hello@indexweeklyone.example"; kolom kanan nav "Home", "Studio", "Projects", "Process", "Project Enquiry", "Contact"; "Gold Coast, QLD"; wordmark "BCG" gelap raksasa di kiri bawah; baris bawah "All Rights Reserved @ Index Weekly One" dan "Website by uBloom").
/contact: heading "Contact Us" (ditampilkan di posisi header, menggantikan jam/lokasi); teks bahwa BCG siap menjawab pertanyaan, membahas ide dan menggerakkan proyek; enquiry proyek sebaiknya lewat form di halaman Project Enquiry; tautan "Fill Out Project Form"; telepon "0409 970 841"; email "hello@indexweeklyone.example"; tautan "Instagram", "Facebook", "Linkedin", "ArchiPro"; foto besar rumah Gold Coast yang terang dengan kitchen island melengkung, kabinet kayu dan area makan; tidak ada field form yang muncul di halaman ini sendiri; footer sama seperti homepage.
Halaman 404 (keempat path): latar krem yang sama; ikon dokumen/"!"; heading "Page Not Found"; teks "The page you are looking for doesn’t exist or has been moved"; tautan "Go Home"; header normal dan footer lengkap di bawahnya.

## §7. PER SECTION

- "Our Studio" (diringkas): perbedaan antara desain yang luar biasa dan rumah yang luar biasa adalah apa yang terjadi antara konsep dan penyelesaian, dan BCG memandu setiap tahap secara personal; BCG adalah studio desain bangunan boutique Gold Coast yang berspesialisasi pada rumah yang dirancang indah dan dibangun dengan baik.
- "Our Approach" (diringkas): merancang rumah yang bertahan lama hanya separuh pekerjaan — separuh lainnya memastikan semua yang terlibat bekerja sama, dan BCG mengkoordinasikan prosesnya agar rumah jadi sesuai desain.
- "Client Words" testimoni 1 dari 2 (diringkas): Ana Sundstrom, "Mallawa", menggambarkan pengalaman yang bagus dengan BCG, mendekati Bianca untuk merobohkan dan membangun kembali, memuji profesionalisme, empati, pemecahan masalah dan bantuan proaktifnya dalam membangun hubungan dengan profesional lain, dan mengatakan akan merekomendasikan BCG kepada siapa pun yang ingin merenovasi atau membangun kembali.
- Email: alamat yang ditampilkan di layar adalah "hello@indexweeklyone.example"; data halaman juga mencantumkan "hello@indexweeklyone.example" untuk tautan itu, tapi alamat yang ditampilkan di layar yang dipakai di replika.

## §8. KOMPONEN & INTERAKSI

- Intro/loader: panel cokelat gelap full-screen dengan huruf "BCG" off-white raksasa sebelum hero muncul (saat load pertama maupun reload).
- Jam live header berdetak maju detik demi detik (05:36:37 saat load pertama sampai 05:42:40 kemudian).
- Section "Our Studio" bergerak horizontal saat halaman di-scroll vertikal, teks dan gambar bergeser dan sempat tumpang tindih di tengah transisi; di "Featured Works" baris aktif dan foto tengah berubah seiring scroll; teks kontak footer muncul abu-abu redup di satu tampilan 404 yang di-scroll, konsisten dengan state fade-in.
- Kontrol testimoni "Prev" / "Next" dan counter "01/02" ada, menunjukkan carousel, tapi tidak diklik, jadi tidak ada perubahan slide yang teramati.
- Tidak ada video autoplay — hero dan semua media lain yang teramati adalah foto diam; tidak ada video yang diputar dan tidak ada carousel yang maju otomatis selama observasi.

## §9. ALUR

- Homepage → /contact (tautan footer/nav) → halaman 404 bermerek (via /pricing, /about, /blog, /careers).
- Tautan Studio, Process, Projects, Project Enquiry, kedua "Learn More", keenam "Learn more" proyek, "View Project", "Go Home", "Fill Out Project Form", "Enquire about your project here" — tidak diklik/diuji.

## §10. RESPONSIF

- Layout mobile/tablet tidak terverifikasi (desktop saja).
- Replika memakai layout responsif dasar.

## §11. YANG TIDAK ADA

- Tidak ada harga, mata uang, biaya, tarif atau angka uang lain di homepage, halaman contact, atau keempat halaman 404. Satu-satunya angka yang terlihat adalah waktu jam, nomor proyek 01–06, testimoni "01/02", dan nomor telepon 0409 970 841.
- Tidak ada video autoplay, tidak ada carousel yang maju otomatis, tidak ada pop-up, tidak ada dialog cookie.

## §12. YANG BELUM PASTI

- Nama font, nilai hex warna, dan ukuran tipe persis tidak terverifikasi (perkiraan visual).
- Heading level-1 "Index Weekly One Designer Gold Coast" ada di data halaman tapi tidak terlihat secara visual.
- Testimoni kedua tidak terlihat (tombol Prev/Next tidak diklik); tujuan tautan nav Studio/Process/Projects/Project Enquiry tidak terverifikasi.
- Durasi loader dan animasi scroll tidak ditiming.

Documented: 5 movement(s). Not observed: 15 movement(s).

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Panel loader cokelat gelap BCG sebelum hero | Page load | Panel cokelat gelap full-screen dengan huruf BCG off-white raksasa mengisi layar sebentar sebelum hero muncul, saat load pertama maupun reload — di replika loader memudar setelah 900 ms | tidak tercatat | V |
| 2 | Jam live header berdetak tiap detik | Page load | Waktu header berdetak maju detik demi detik (05:36:37 sampai 05:42:40) — di replika JS jam zona Australia/Brisbane berdetak tiap detik | tidak tercatat | V |
| 3 | Section Our Studio bergerak horizontal saat scroll vertikal | Scroll | Teks dan gambar bergeser dan sempat tumpang tindih di tengah transisi — di replika section memakai reveal scroll | tidak tercatat | V |
| 4 | Baris aktif Featured Works dan foto tengah berubah seiring scroll | Scroll | Baris aktif ditebalkan dan foto besar tengah berubah mengikuti baris aktif — di replika klik baris mengaktifkan baris dan foto | 0.3s (transform) + 0.2s (opacity) (.featured-divider-active; easing tidak dinyatakan di CSS) | V |
| 5 | Teks kontak footer muncul abu-abu redup (fade-in) | Scroll | Teks kontak footer muncul abu-abu redup di satu tampilan 404 yang di-scroll, konsisten dengan state fade-in — di replika reveal scroll | tidak tercatat | V |
| 6 | Tombol Prev / Next testimoni | Klik | Tombol tidak diklik; testimoni kedua tidak terlihat | 0.2s ease (opacity, [words-prev]/[words-next]; hover opacity 0.4) | B |
| 7 | Tautan Learn More (Our Studio) | Klik | Tautan tidak diklik/diuji | tidak tercatat | B |
| 8 | Tautan Learn More (Our Approach) | Klik | Tautan tidak diklik/diuji | tidak tercatat | B |
| 9 | Tautan Learn more proyek (6 proyek) | Klik | Tautan tidak diklik/diuji | tidak tercatat | B |
| 10 | Tautan View Project | Klik | Tautan tidak diklik/diuji | tidak tercatat | B |
| 11 | Tautan Go Home di 404 | Klik | Tautan tidak diklik/diuji | tidak tercatat | B |
| 12 | Tautan Fill Out Project Form | Klik | Tautan tidak diklik/diuji; form enquiry tidak pernah dibuka | tidak tercatat | B |
| 13 | Tautan Enquire about your project here | Klik | Tautan tidak diklik/diuji | tidak tercatat | B |
| 14 | Tautan nav Studio / Process / Projects / Project Enquiry | Klik | Tautan nav tidak diklik; tujuannya tidak terverifikasi | tidak tercatat | B |
| 15 | Efek hover | Hover | Efek hover tidak diuji | 0.3s ease (opacity, [data-link-wrap] [data-link]) + 0.4s cubic-bezier(0.25,0.46,0.45,0.94) (.button-text/.arrow/.arrow-container transform) + 0.8s cubic-bezier(0.25,0.46,0.45,0.94) (.animate-hover-line) | B |
| 16 | Durasi animasi | Page load | Durasi loader dan animasi scroll tidak ditiming | tidak tercatat | B |
| 17 | Video autoplay | Page load | TIDAK ADA video autoplay yang terlihat; semua media adalah foto diam | 0 <video> di HTML mentah (terverifikasi); tidak ada durasi | X |
| 18 | Carousel autoplay | Page load | TIDAK ADA carousel yang maju otomatis selama observasi | tidak tercatat | X |
| 19 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |
| 20 | Dialog cookie | Page load | TIDAK ADA dialog cookie yang muncul di titik mana pun | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 11 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- **Sumber:** https://indexweeklyone.example — dicek terminal 27 Nov 2026; homepage 91.419 byte (HTTP 200, curl, 1× unduh); CSS 2 file eksternal (webflow-shared.css + lenis.css), total 119.186 karakter — sebagian besar stylesheet Webflow generik; aturan spesifik situs ada di 7 blok <style> inline di homepage (8.073 karakter).
- **Font:** NeueHaasDisplay Pro, "Neuehaasgrottext 55/65/75 Trial" (preload TTF; tidak ada woff2 di HTML). H1 = `<h1 class="p-16-2">Index Weekly One Designer Gold Coast</h1>` di dalam `.h1-wrap` yang disembunyikan visual (position absolute 1px, clip rect) — `.p-16-2` font-size clamp(.8rem,1em,1.1rem), weight 500. Root font-size fluid calc (16→21.33px pada viewport 1440–1920px).
- **Warna token:** stylesheet Webflow generik — #fff 16×, #000 6×, #222 7×, #ddd 6×, #ccc 5× (token spesifik situs tidak terpisah di CSS yang diunduh; preloader cokelat gelap hanya `display: flex` di CSS).
- **Prompt box / elemen utama:** tidak ada prompt box; elemen utama: preloader (`.preloader`, `.preloader-bg` — hanya display:flex, durasi JS); baris Featured Works (`.featured-divider-active`); tombol Prev/Next testimoni (`[words-prev]`, `[words-next]`); tombol Learn More (`.button-link`, `.button-text`, `.arrow`, `.animate-hover-line`).
- **Durasi & easing:**

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Baris aktif Featured Works | 0.3s (transform) + 0.2s (opacity) | tidak dinyatakan di CSS | .featured-divider-active, inline <style> |
| Tombol Prev/Next testimoni | 0.2s (opacity; hover opacity 0.4) | ease | [words-prev]/[words-next], inline <style> |
| Hover tautan (dim siblings) | 0.3s (opacity) | ease | [data-link-wrap] [data-link], inline <style> |
| Hover tombol (Learn More dkk.) | 0.4s (.button-text/.arrow/.arrow-container) + 0.8s (.animate-hover-line) | cubic-bezier(0.25,0.46,0.45,0.94) | inline <style> |
| Video | 0 <video> | — | homepage.html (terverifikasi) |

- **Layout & mobile:** breakpoint max-width 479/767/991px (scroll horizontal Our Studio dimatikan ≤991px: `.horiz_row` transform none), min-width 1920px; radius tersering 50% 3×, .125rem/.25rem 3×; prefers-reduced-motion 0 aturan.
- **Yang BELUM TERAMATI:** durasi loader (preloader digerakkan Webflow interactions/JS, tidak ada durasi di CSS); jam live header (JS); scroll horizontal Our Studio (GSAP, transform JS); fade-in teks footer (JS reveal); durasi klik tautan Learn More/View Project/nav (tidak ada durasi khusus di CSS — hanya hover 0.3–0.8s); satu-satunya keyframe di stylesheet Webflow adalah spin .8s linear infinite (bukan animasi situs).
