Bangun ulang website Fieldnotes agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau “memperbaiki” apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Fieldnotes

- URL: https://fieldnotes.example
- Jenis situs: Payung premium desain NZ, global — homepage dengan video hero + carousel produk 43 item + banner cookie
- Tanggal observasi: 27 Nov 2026 (04:22–04:30 +03), viewport desktop 1920×1008; homepage dibuka, di-reload sekali, lalu di-scroll ke bawah; kelima path dibuka langsung di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Fieldnotes
- URL: https://fieldnotes.example
- Jenis situs: Payung premium (NZ design), global
- Tanggal observasi: 27 Nov 2026 (04:22–04:30 +03), viewport desktop 1920×1008

## §2. PETA SITUS

Homepage produk payung dengan carousel 43 item. /pricing, /about, /blog, /careers 404 bermerek yang sama (dengan payung merah di orientasi berbeda per halaman). /contact 404 TIDAK bermerek (generik, “Something went wrong.” — dibangun sebagai contact-404.html terpisah).

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| Pricing | /pricing | 404 bermerek |
| About | /about | 404 bermerek |
| Blog | /blog | 404 bermerek |
| Careers | /careers | 404 bermerek |
| Contact | /contact | 404 TIDAK bermerek (generik) |

- Header (ada di semua halaman): kiri “Shop”, “Size Guide”, “Our Design”, “About Us”, “Corporate Gifts”; tengah “Fieldnotes”; kanan “Care & Support”, “Ship to” (bendera US), search, akun, bag. Transparan dengan teks putih di atas hero video → solid putih dengan teks gelap saat scroll.
- Menu utama TIDAK dibuka, jadi tautan tidak diklik.
- Banner cookie (“Cookies, not Fieldnotes”, menutupi sekitar 190 px bagian bawah setiap viewport) di semua halaman, dibiarkan tidak disentuh; footer bagian bawah tertutup banner — baris paling bawah dibaca dari teks halaman saja — replika tampilkan banner dengan tombol non-fungsional.
- Tombol aksesibilitas bundar biru di kanan bawah.
- TIDAK ADA badge Awwwards atau sebutan “#379” yang terlihat di section yang diamati.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar, teks di latar terang |
| Hitam | #111111 | Teks, tombol |
| Merah | #E63946 | Payung merah 404, aksen |
| Kuning | #F5D90A | Pop-up newsletter, umbrella Neo |
| Hijau gelap | #1F3D2B | Foto underside payung, accent |
| Abu-abu pucat | #F2F2F2 | Latar B Hub, panel |
| Biru | #2D6AFF | Tombol aksesibilitas |
| Hijau mint | #C8E6C9 | Aksen carousel |

## §4. TIPOGRAFI

- Heading: sans-serif yang besar dan tebal.
- Harga: sans-serif berat medium.
- Body: sans-serif berat reguler.
- Tombol: pill putih (teks hitam) di atas hero video; hitam di latar terang.

## §5. LAYOUT UMUM

- Homepage: announcement bar, header transparan, hero video full-bleed, intro, carousel produk 43 item, section “Beautiful Fieldnotes, built to last.”, “The Fieldnotes difference”, capsule carousel, press quotes, B Hub, collaboration gallery, footer.
- 404 bermerek: halaman abu-abu pucat dengan headline raksasa “It’s not you, it’s us.” + payung merah besar naik dari bawah dalam orientasi berbeda per halaman.
- 404 generik (/contact): halaman putih polos dengan segitiga kuning + “Something went wrong.”

## §6. URUTAN SECTION PER HALAMAN

Homepage (atas ke bawah): announcement bar → header → hero video → Intro “Designed for today. Made for tomorrow.” → “All Fieldnotes” carousel produk 43 item → “Beautiful Fieldnotes, built to last.” → “The Fieldnotes difference” → Capsule carousel → PRESS QUOTES → B Hub → “Collaboration gallery” → footer.

404 bermerek (atas ke bawah): header → “It’s not you, it’s us.” + tombol “Shop Fieldnotes” + “View archive” + payung merah besar → footer.

404 generik /contact (atas ke bawah): segitiga kuning → “Something went wrong.” → “What happened? 404 Not Found” → “What can I do? • Return to the previous page.”

## §7. PER SECTION

### Announcement bar
- Bar atas dengan pesan yang BERGANTI (3 pesan): “Free shipping over $180 in the U.S*”; “B Hub members get an extended warranty. Learn more”; “Members get 10% off their first order. Join B Hub” (kecepatan rotasi tidak tercatat — replika rotasi sederhana).

### Hero
- Video full-bleed yang bergerak (frame yang tertangkap: payung kuning terlipat di saku mantel / wanita berjalan dengan payung kuning terbuka / orang bermantel hijau dan sepatu bot merah dengan sepeda biru di dinding bata); area hero tampak putih kosong saat pemuatan pertama (media lambat).
- Headline “New. Small. Neo.” + “Our smallest and smartest yet.” / “Fieldnotes Neo.” + pill putih “Shop Neo” (TIDAK diklik).
- Pop-up newsletter kuning setelah scroll pertama: “Sign up for 10% off” + field email + “Subscribe” + “No thanks, I don’t want a discount” — ditutup dengan “Close dialog”, tidak ada yang diisi.
- Video diganti panel berlabel + animasi CSS sederhana, BUKAN tag `<video>`.

### Intro
- “Designed for today. Made for tomorrow.” + “Fieldnotes is a human-centred product design company.” + tautan “About Us” + foto orang bermantel tan memegang payung merah terlipat + 3 kolom: Engineering Excellence / Iconic Design / Built to last.

### “All Fieldnotes” — carousel produk 43 item
- Counter “1 / 43”, 3 kartu terlihat, kontrol Previous/Next TIDAK dioperasikan — replika pakai carousel manual dengan counter.
- Harga NYATA yang terverifikasi per model: Neo $89; Metro $119–$129; Metro UV $129; Classic $129–$144; Classic UV $149; Sport $179; Exec $159; Beach $299; Tempus CARBON $449. Harga ditulis “$” saja, TANPA kode mata uang (seperti di situs).
- Kartu pertama: Latte Metro $124 LIMITED EDITION; Matcha Metro $124 LIMITED EDITION; Strawberry Metro $124 LIMITED EDITION.
- Out of stock (terverifikasi): Classic UV Shadow $149; Courtside Blue Metro $124; Tempus $449.
- Leopard Safari: Classic style, Limited Edition, $144.00, tersedia (terverifikasi lewat data produk teks).
- Daftar lengkap 43 kartu (urutan dari daftar halaman):
  1. Latte Metro $124 LIMITED EDITION
  2. Matcha Metro $124 LIMITED EDITION
  3. Strawberry Metro $124 LIMITED EDITION
  4. Adam Lester Metro $119–$129
  5. Neo $89
  6. Clay Check $119–$129
  7. Classic UV Shadow $149 (Out of Stock)
  8. Classic UV Lilac Haze $149
  9. Metro UV Shadow $129
  10. Metro UV Lilac Haze $129
  11. Sand Beach $299
  12. Sea Beach $299
  13. Sun Beach $299
  14. Metro UV Ace Lime $129
  15. Metro Baseline Blue $119–$129
  16. Metro UV Lawn Green $129
  17. Metro UV Match Mint $129
  18. Espresso Metro $119–$129
  19. Moss Metro $119–$129
  20. Mister Mort Metro $119–$129
  21. Courtside Blue Metro $124 (Out of Stock)
  22. Fairway Green Classic $129–$144
  23. Candy Classic $129–$144
  24. Cocoa Classic $129–$144
  25. Candy Metro $119–$129
  26. Cocoa Metro $119–$129
  27. Serpentine Classic $129–$144
  28. Serpentine Metro $119–$129
  29. Buttercup Classic $129–$144
  30. Peony Classic $129–$144
  31. Buttercup Metro $119–$129
  32. Woodland Camo Metro $119–$129
  33. Woodland Camo Classic $129–$144
  34. Classic UV Coastal Seagrass $149
  35. Classic UV Coastal Spritz $149
  36. Leopard Safari $144 LIMITED EDITION
  37. Tempus $449 CARBON (Out of Stock)
  38. Houndstooth Classic $129–$144
  39. Houndstooth Metro $119–$129
  40. Sport $179
  41. Exec $159
  42. Metro $119–$129
  43. Classic $129–$144
- Tag: “LIMITED EDITION” / “UV PROTECTION” / “CARBON”.

### “Beautiful Fieldnotes, built to last.”
- Gambar garis payung (underside) + foto full-width underside payung hijau gelap.

### “The Fieldnotes difference”
- Tiga hotspot “+” putih pada payung hijau — TIDAK dibuka — replika tampilkan hotspot tanpa konten yang dikarang.

### Capsule carousel
- Tujuh slide: Strawberry Matcha Latte / Adam Lester / Summer of Sport / Clay Check / Mordechai Rubinstein / Houndstooth Candy / UV Range 50+ UPF; slide berubah antar observasi (1 → 6), auto vs scroll-linked TIDAK ditiming.

### PRESS QUOTES
- Carousel quotes yang berotasi otomatis (6 quotes; durasi tidak tercatat): WSJ, WIRED, Marie Claire, GQ, Highsnobiety, Karen Walker — quotes diringkas, hanya fragmen pendek yang dikutip.

### B Hub
- Latar abu-abu pucat: “Extended Warranty” diperluas (garansi standar 2 tahun + 2 tahun tambahan dengan bergabung B Hub); “Repairs and Live Tracking” + “Exclusive Offers” runtuh/abu-abu.

### “Collaboration gallery”
- 12 foto gaya Instagram dalam strip horizontal.

### Footer
- “Made with forever in mind.” + Shop / Support Hub / Follow Us (Instagram, Facebook, YouTube, TikTok, LinkedIn) / Trade Contacts + “Sign up for 10% off” email + “Subscribe” + “Shipping & Returns” / “Terms & Conditions” / “Privacy Policy” / “© 2026 MadeBlunt” / “Site by S/A” — tautan footer TIDAK diklik; bagian bawah footer tertutup banner cookie — baris paling bawah dibaca dari teks halaman saja.

### Halaman 404 bermerek (/pricing, /about, /blog, /careers)
- Halaman abu-abu pucat + headline hitam besar “It’s not you, it’s us.” + “Sorry, the link you followed led you all the way out here. Take one of the shortcuts below to find your way back.” + tombol hitam “Shop Fieldnotes” + “View archive” (TIDAK diklik) + bentuk payung merah besar naik dari bawah dalam orientasi BERBEDA per halaman (bergerak/berotasi atau acak per load, tidak ditiming).
- Tidak ada konten pricing di /pricing; tidak ada konten about di /about; tidak ada listing blog di /blog; tidak ada lowongan di /careers.

### Halaman 404 generik (/contact)
- Halaman putih polos + segitiga kuning peringatan + “Something went wrong.” + “What happened? 404 Not Found” + “What can I do? • Return to the previous page.” — dicoba ulang sekali dengan reload, hasil identik.

## §8. KOMPONEN & INTERAKSI

- Announcement bar rotasi (3 pesan).
- Header transparan → solid saat scroll.
- Hero video (panel berlabel + animasi CSS; BUKAN `<video>`).
- Newsletter pop-up kuning (tombol Close).
- Carousel produk 43 item dengan counter “1 / 43” dan kontrol Previous/Next (manual; tidak dioperasikan).
- Capsule carousel 7 slide (rotasi otomatis sederhana).
- Press quotes carousel rotasi otomatis (6 quotes).
- Hotspot “+” di “The Fieldnotes difference” (tidak dibuka).
- Banner cookie menutupi ~190 px bagian bawah viewport (tombol non-fungsional).
- Menu utama, tautan “Shop Neo”, “Shop Fieldnotes” / “View archive”, tautan footer, dan field email TIDAK diklik/diisi.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Announcement bar rotasi | Page load | Announcement bar berganti pesan (3 pesan); kecepatan rotasi tidak tercatat | tidak tercatat | Terverifikasi |
| 2 | Header transparan → solid saat scroll | Scroll | Header transparan (teks putih) di atas hero video berubah menjadi solid putih teks gelap saat scroll | 500ms ease (`.navbar-main` — main.css) | Terverifikasi |
| 3 | Video hero | Page load | Video full-bleed bergerak; area hero tampak putih kosong saat pemuatan pertama (media lambat) | 0 `<video>` di HTML mentah (video hero dimuat via JS; atribut autoplay/muted/loop tidak terverifikasi; durasi klip tidak tercatat) | Terverifikasi |
| 4 | Newsletter pop-up saat scroll pertama | Scroll pertama | Pop-up kuning muncul setelah scroll pertama; ditutup dengan 'Close dialog', tidak diisi | tidak tercatat | Terverifikasi |
| 5 | Press quotes rotasi otomatis | Page load | Carousel quotes berubah otomatis (6 quotes; durasi tidak tercatat) | 4000ms (autoplay delay, Swiper `.home-testimonials__carousel` — inline JS di HTML) | Terverifikasi |
| 6 | Capsule carousel berubah | Page load / scroll | Slide capsule bergeser (slide 1 ke 6 antar observasi); auto vs scroll-linked tidak ditiming | tidak tercatat | Terverifikasi |
| 7 | Carousel produk 43 item | Klik Previous/Next | Carousel 'All Fieldnotes' 43 item, counter '1 / 43', 3 kartu terlihat; Previous/Next TIDAK dioperasikan | tidak tercatat | BELUM terverifikasi |
| 8 | Hotspot '+' di 'The Fieldnotes difference' | Klik | Tiga hotspot '+' putih di payung hijau tidak dibuka | tidak tercatat | BELUM terverifikasi |
| 9 | Menu utama (Shop, Size Guide, dll) | Klik | Menu utama TIDAK dibuka | tidak tercatat | BELUM terverifikasi |
| 10 | Video hero selesai dimuat | Page load | TIDAK ADA video yang terlihat selesai dimuat dalam video player — hanya frame diam yang tertangkap | tidak tercatat | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 3 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://fieldnotes.example — dicek terminal 27 Nov 2026, homepage 2.223.253 byte, CSS 5 file, total 745.158 karakter (main.css tema 462.472; roadmap-app extension 248.212; swiper-bundle.min.css 18.065; accelerated-checkout-backwards-compat.css 13.812; component-announcement-bar.css 2.597) + 10 blok `<style>` inline 6.814 karakter.
- Font: 'Fieldnotes' (var(--font-blunt)); woff2: blunt-medium.woff2, blunt-semibold.woff2.
- Warna token: charcoal #262525; abu #F1F1F1; garis #CACACA/#EBEBEB; announcement bar #00a3e0 (biru).
- Prompt box / elemen utama: tidak ada form/prompt box; elemen utama: H1 `.home-hero__heading`, navbar `.navbar-main`, carousel Swiper, pop-up.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  |---|---|---|---|
  | Transisi umum (dominan) | 300ms | ease | main.css (74×) |
  | Transisi umum kedua | 500ms | ease | main.css (50×) |
  | Navbar (transform) | 300ms | ease | main.css |
  | Navbar-main (latar/warna header) | 500ms | ease | main.css |
  | Tombol hero (home-hero-button-in) | 1.2s | cubic-bezier(0.16, 1, 0.3, 1), delay 0.2s, both | inline `<style>` |
  | Kolom gambar branded (brandedAnim) | 15s | linear infinite both | main.css |
  | Shimmer | 2s | infinite | main.css |
  | Spin | 1s | linear infinite | main.css |
  | sa-qty-spin | 0.6s | linear infinite | main.css |
  | dot-bounce | 1.4s | ease-in-out infinite | main.css |
  | bundleSelectFadeIn | 0.3s | ease-in-out | main.css |
  | toggleAnim | 2s | ease infinite | main.css |
  | Carousel quotes (Swiper autoplay) | delay 4000ms | — | inline JS di HTML (`.home-testimonials__carousel`) |
  | Galeri kolaborasi (Swiper autoplay) | delay 6000ms, efek fade | — | inline JS di HTML (`.section-collaboration__right`) |
  | Carousel Instagram (Swiper) | speed 5000ms, autoplay delay 1 | — | inline JS di HTML (`.section-instagram__carousel`) |
- Layout & mobile: H1 `.home-hero__heading` 95px desktop / 65px ≤991.98px / 48px ≤767.98px; breakpoint max-width 767.98/991.98/575.98px; radius tersering 50% lalu 8px/5px/20px.
- Yang BELUM TERAMATI: video hero — 0 `<video>` dan 0 referensi .mp4 di HTML mentah (video dimuat via JS; atribut autoplay/muted/loop tidak terverifikasi); interval rotasi announcement bar (item display none/block via JS; `.navbar__announcement` hanya transisi show/hide 500ms); teks pop-up newsletter ("Sign up for 10% off") tidak ada di HTML mentah (diinjeksikan JS); carousel capsule bukan Swiper — tidak ada konfigurasi durasi di HTML/CSS; carousel produk manual (Swiper tanpa autoplay; speed tidak dikonfigurasi); tidak ada aturan hotspot di CSS; prefers-reduced-motion: ada (2 aturan).

## §9. ALUR

- Tidak ada keranjang/checkout yang teramati. Alur: Shop (menu, tidak dibuka), kartu produk carousel, newsletter pop-up.

## §10. RESPONSIF

- Hanya viewport desktop 1920×1008 yang teramati; tampilan mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- TIDAK ADA halaman /pricing, /about, /blog, /careers atau /contact yang termuat (semua 404). Harga checkout tidak dicek. TIDAK ADA tag video di build.

## §12. YANG BELUM PASTI

- Kartu produk di luar beberapa pertama hanya dari daftar halaman (nama dan harga per model terverifikasi, per-warnaan memakai rentang model yang terverifikasi) — tidak di-scroll satu per satu; harga per-colourway memakai rentang model yang terverifikasi (lihat §7).
- Leopard Safari $144.00 (Limited Edition, tersedia) terverifikasi lewat data produk teks, bukan dari kartu carousel visual.
- Video hero tidak pernah terlihat selesai dimuat sebagai video yang diputar — hanya frame diam yang tertangkap; area hero tampak putih kosong saat pemuatan pertama.
- Rotasi announcement bar, capsule carousel, dan press quotes tidak ditiming; payung merah 404 orientasi berbeda per halaman — bergerak/berotasi atau acak per load, tidak ditiming.
- Hotspot “+” di “The Fieldnotes difference” tidak dibuka; menu utama tidak dibuka; tombol “Shop Neo”, “Shop Fieldnotes” / “View archive”, tautan footer, dan field email tidak diklik/diisi; dialog cookie tidak diklik dan dibiarkan tidak disentuh; durasi animasi tidak ditiming (tidak tercatat).
