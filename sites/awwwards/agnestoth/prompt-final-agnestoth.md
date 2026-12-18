Bangun ulang website Cedar & Linen Digital agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau “memperbaiki” apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Cedar & Linen Digital

- URL: https://cedarlinendigital.example
- Jenis situs: Tas bordir mewah handmade (e-commerce / brand), Budapest
- Tanggal observasi: 27 Nov 2026 (sekitar 04:50–04:59 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, lalu di-scroll dari atas ke bawah section demi section; kelima path dibuka di tab terpisah dan masing-masing di-retry sekali dengan reload — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Cedar & Linen Digital (Cedar & Linen Digital)
- URL: https://cedarlinendigital.example
- Jenis situs: Tas bordir mewah handmade, Budapest (brand / e-commerce tanpa harga yang terlihat)
- Tanggal observasi: 27 Nov 2026 (sekitar 04:50–04:59 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage scrolling panjang. /pricing, /about, /blog, /careers 404 bermerek yang sama. /contact 404 BERBEDA tanpa merek (contact-404.html).

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| Pricing | /pricing | 404 bermerek (“Page not found”) |
| About | /about | 404 bermerek (identik) |
| Blog | /blog | 404 bermerek (identik) |
| Careers | /careers | 404 bermerek (identik) |
| Contact | /contact | 404 BERBEDA tanpa merek (“Something went wrong.”) |

- Header (putih di atas halaman, teks gelap): nav kiri “BESPOKE ATELIER”, “OUR WORLD”, “THE ARTIST”, “SHOP”; logo monogram di tengah di atas “Cedar & Linen Digital”; kanan “LOG IN”, “CART (0)”, pemilih mata uang “US dollar” (situs menampilkan literal “USD” — ditulis deskriptif di build per keputusan Jo 26 Nov 2026; literal dicatat di §12 + laporan beda), dan tombol outline “ENQUIRE”. Tautan “SKIP TO CONTENT” ada di struktur halaman. Saat scroll ke bawah header menghilang; saat scroll ke atas header muncul kembali dengan latar putih.
- TIDAK ADA dialog cookie yang muncul di homepage atau di kelima path.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hijau hutan gelap | #1E3327 | Hero, latar gelap |
| Putih | #FFFFFF | Latar utama, header |
| Hijau mint / sage pucat | #DCE8DC | Newsletter + footer |
| Hitam | #111111 | Teks |
| Emas | #B08D3E | Aksen dalam fotografi / hardware |
| Cream / merah-koral | #F2E6D8 / #C25B4A | Aksen dalam fotografi |

## §4. TIPOGRAFI

- Heading/kutipan: serif elegan kontras tinggi yang besar.
- Navigasi/label/tombol: sans-serif uppercase kecil.
- Body: sans-serif reguler.

## §5. LAYOUT UMUM

- Hero full-width dan foto full-bleed bergantian dengan section putih dan teks berpusat; grid produk enam kolom.

## §6. URUTAN SECTION PER HALAMAN

Homepage: Header → Hero → Intro/kutipan → 2 kartu (Handbags / Accessories) → “The Poppy Collection” (6 produk) → Bespoke atelier (“A piece made only for you.”) → “THE Cedar & Linen Digital WOMAN” → “Born in Budapest” → Colour-swatch viewer (“Crafted, Not Manufactured”) → “The Thermal Collection” (6 produk) → “Sustainability” → “Three Worlds, One Brand” → “Since 1780” → “@cedarlinendigital.atelier” → “Trusted by the finest houses.” → Newsletter + Footer → Badge “Széchenyi 2020” (fixed kanan bawah).
404 bermerek: header normal → “404” kecil → “Page not found” → “CONTINUE SHOPPING” → newsletter/footer lengkap.
404 contact: halaman error server polos tanpa merek.

## §7. PER SECTION

### Header
- Putih, teks gelap; nav kiri BESPOKE ATELIER / OUR WORLD / THE ARTIST / SHOP (TIDAK diklik); logo monogram di tengah di atas “Cedar & Linen Digital”; kanan “LOG IN” + “CART (0)” + pemilih mata uang “US dollar” (literal situs: “USD” — TIDAK digunakan, ditulis deskriptif di build) + tombol outline “ENQUIRE”.
- Header bersembunyi saat scroll ke bawah dan muncul kembali saat scroll ke atas (replika pakai JS sederhana).

### Hero (full-width hijau hutan gelap)
- Baris kecil “Cedar & Linen Digital • est. Budapest” dan heading serif besar “House of Luxurious Embroidery” di kiri bawah.
- TIDAK ADA foto atau video hero yang terlihat setelah reload — hero polos hijau gelap dengan heading. Saat load pertama sekali gambar tengah yang blur dan tidak jelas sempat terlihat di area hero; gambar itu hilang setelah reload. Replika: hero polos hijau gelap + catatan di §12. TIDAK ADA loader.

### Intro / kutipan (putih)
- Paragraf serif besar, diringkas — setiap karya handmade lebih dari sekadar tas tangan, harta satu-satunya dan heirloom sakral, dijahit untuk mereka yang mencari “Summum Bonum”, kebaikan tertinggi dalam seni dan hidup — diatribusikan “— AGNES TOTH, ARTIST & FOUNDER”.

### Dua kartu berdampingan
- “Handbags” (“Handcrafted unique pieces stitched into a singular handbag that belongs entirely to you.”) — kartu kiri: tas tangan cream/ivory dengan hardware emas di kursi merah (panel berlabel).
- “Accessories” (“Embroidered pieces stitched into a unique wallet that belongs entirely to you.”) — kartu kanan: dompet/tas kecil bordir hitam yang dipegang tangan (panel berlabel).
- Masing-masing dengan tautan “View More” (TIDAK diklik).

### “The Poppy Collection” + tautan “Discover” (TIDAK diklik)
- Grid enam produk, semuanya berlabel “Embroidered Handbag | Poppy Collection”, TIDAK ADA harga yang ditampilkan: “Peach & Cream”, “Nature's Delight”, “Gold & Copper”, “Ultramarine Blue”, “Red Coral”, “Pink & Green”.
- Setiap kartu menampilkan tampilan depan dan gambar detail tas bordir (panel berlabel).

### “A piece made only for you.” — bespoke atelier
- Atelier menerima sejumlah terbatas komisi bespoke setiap tahun.
- Empat langkah: “I Consultation — Private conversation about your vision, lifestyle and desires”; “II Concept — Agnes develops motifs, palette and form unique to you”; “III Creation — Embroidered for you entirely in the Budapest atelier”; “IV Delivery — Presented in a handcrafted wooden case with velvet dustbag”.
- Tautan/tombol: “BEGIN A COMMISSION” (TIDAK diklik).
- Di sampingnya, foto besar tas bordir emas/hijau di atas kulit hijau gelap, di kartu putih (panel berlabel).

### “THE Cedar & Linen Digital WOMAN” / “The finest things are quiet. For the few who notice.”
- Foto full-width wanita berbaju hijau memegang tas bordir bunga, duduk di kursi merah (panel berlabel).

### “Born in Budapest” / “Where the city's beauty becomes wearable.”
- Copy diringkas: motif diambil dari golden age Budapest, ornamen Art Nouveau dan thermal palaces; tautan “Discover our Collection” (TIDAK diklik).
- Gambar besar di kiri section ini tetap kosong putih / pending selama sesi ini — replika tampilkan panel berlabel kosong + catatan.

### Colour-swatch viewer
- Tombol “Nature's Delight”, “The Gold & Copper”, “Peach & Cream”, “Ultramarine Blue”, “Pine Green & Gold”, “Gold & Ochre”, dengan “A Closer Look” dan heading “Crafted, Not Manufactured”.
- Enam swatch melingkar kecil terlihat, yang dipilih berlabel “Peach & Cream”.
- Statistik: “831,302 DELIBERATE STITCHES”, “One PIECE PER EDITION”, “100% ALL-OVER EMBROIDERED”, dan tombol “VIEW PRODUCT” (TIDAK diklik).
- Gambar produk utama besar di viewer ini tetap kosong abu-abu pucat sepanjang sesi ini, sementara thumbnail swatch dilaporkan masih loading; foto di samping menampilkan empat wanita di interior hangat (panel berlabel) — replika tampilkan panel berlabel kosong + catatan. Ini kesenjangan render paling mencolok yang terlihat.

### “The Thermal Collection” + tautan “Discover” (TIDAK diklik)
- Grid enam produk, semuanya “Embroidered Handbag | Thermal Collection”, TIDAK ADA harga yang ditampilkan: “Silver Sage Green”, “Olive Yellow”, “Lavender Blue”, “Gold & Pink”, “Rose Pink”, “Light Jade Green”.

### “Sustainability” / “Beautiful by principle, not by accident.”
- Copy diringkas: setiap karya cruelty-free, dibuat tanpa kulit hewan, menggunakan apple leather berperforma tinggi dan benang daur ulang, small-batch, dibuat di Budapest.
- Empat poin: “Apple leather — No animal products. High-performance bio-material.”; “Recycled threads — Artisanal threads from recycled sources.”; “Small-batch — Never mass produced. One atelier. One artist.”; “Budapest made — Every stitch placed in our own studio.”
- Tautan: “LEARN MORE” (TIDAK diklik).

### “Three Worlds, One Brand”
- Copy diringkas: setiap karya masuk ke salah satu dari tiga koleksi, masing-masing dengan jiwanya sendiri, diambil dari kota.
- Tiga kartu: “Poppy — Wild blooms rendered in fine thread. The fragile beauty of the flower, made to last a lifetime.” (“Explore Poppy”); “Thermal — Named for the great baths of Budapest. Mineral greens and golden-age blues, drawn from water and stone.” (“Explore Thermal”); “Woven — The craft made visible. Interlacing threads that echo six generations of the hand.” (“Explore Woven”, diilustrasikan dengan detail bordir tas “Mint & Ivory”) — TIDAK diklik.

### “Since 1780” / “Six generations of unbroken craft.”
- Latar foto gelap, paragraf diringkas: garis keturunan dimulai di pedesaan Hungaria; selama enam generasi para wanita keluarga menjadi penjaga weaving, spinning dan embroidery, dan Cedar & Linen Digital adalah kelanjutan hidupnya.
- Timeline: “1780 First generation”, “1867 Third generation”, “2017 Agnes Toth”.
- Tautan: “Discover our Heritage” (TIDAK diklik).

### “@cedarlinendigital.atelier” + tautan bergaris bawah “Follow on Instagram” (TIDAK diklik)
- Tile gambar Instagram di bawahnya (lima atau lebih) tidak termuat selama sesi ini: area tetap kosong putih, dengan gambar dilaporkan pending — replika tampilkan tile kosong berlabel + catatan.

### “Trusted by the finest houses.”
- Copy diringkas: karya Cedar & Linen Digital telah dibawa oleh tamu di beberapa destinasi hospitality terkemuka dunia.
- Logo bernama di halaman: “Four Seasons”, “Anantara Hotels & Resorts”, “Párisi Udvar Hotel Budapest” — tetapi gambar logo ini juga tetap kosong/pending selama sesi ini dan tidak ter-render secara visible — replika tulis nama saja sebagai teks, jangan klaim logo asli, + catatan.

### Newsletter + footer (latar hijau mint/sage pucat)
- Heading “Be the first to know when a new piece exists.”, field email “Your Email Address”, tombol “SUBSCRIBE” yang di-grey dan checkbox “I am a human” yang tidak dicentang (tidak diisi, tidak dicentang, tidak dikirim).
- Kolom footer: “Collections — All Handbags, Wallets & Purses, Bespoke Atelier”; “The House — About & Heritage, The Artist, Sustainability, Széchenyi 2020”; “Bespoke — Private Appointments, Customer Care, FAQ, Email Us, hello@cedarlinendigital.example”; “The Showroom — Lanchid street 13., 1013 Budapest, Open: Wed – Sun 10am – 5pm, Mon – Tue: Closed”.
- Bar bawah: “© 2026 Cedar & Linen Digital. All rights reserved.”, “Privacy Policy”, “Terms & Conditions”, logo Cedar & Linen Digital di tengah, “Made to matter by Designatives”. Tautan footer TIDAK diklik.
- Badge pendanaan EU “Széchenyi 2020” melingkar yang fixed berada di kanan bawah homepage, dengan kontrol “Infoblokk elrejtése” (sembunyikan blok info); dibiarkan tidak disentuh — replika tampilkan badge + kontrol non-fungsional.

### 404 bermerek (404.html — template yang sama untuk /pricing /about /blog /careers)
- “404” kecil, heading serif besar “Page not found”, tombol gelap “CONTINUE SHOPPING” (TIDAK diklik), lalu header normal dan newsletter/footer lengkap. Sama setelah retry.

### 404 contact (contact-404.html — BERBEDA, tanpa merek)
- Halaman error server polos tanpa merek (judul “404 Not Found”, tanpa header, footer atau branding situs), dengan segitiga peringatan kuning dan teks “Something went wrong.”, “What happened? 404 Not Found”, “What can I do? • Return to the previous page.” Sama setelah retry.
- Kontak hanya tersedia lewat email footer hello@cedarlinendigital.example di homepage/halaman 404.

## §8. KOMPONEN & INTERAKSI

- Header hide/show saat scroll (JS sederhana: sembunyi saat scroll ke bawah, muncul saat scroll ke atas).
- Colour-swatch viewer: 6 tombol + 6 swatch melingkar; yang dipilih “Peach & Cream” — interaksi tidak diuji; replika pakai JS sederhana untuk mengganti swatch terpilih.
- Section reveal saat scroll (CSS; durasi tidak tercatat).
- Newsletter: field email + tombol “SUBSCRIBE” di-grey + checkbox “I am a human” tidak dicentang — tidak diisi/dikirim.
- Badge “Széchenyi 2020” fixed + kontrol “Infoblokk elrejtése” non-fungsional.
- Tidak ada loader, tidak ada video, tidak ada gerakan carousel.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header hide/show saat scroll | Scroll | Header menghilang saat scroll ke bawah dan muncul kembali saat scroll ke atas (terlihat berulang kali) | tidak tercatat | Terverifikasi |
| 2 | Loader | Page load | TIDAK ADA layar loader yang terlihat di kedua load | tidak tercatat | TIDAK ada |
| 3 | Section reveal saat scroll | Scroll ke tampilan | Section muncul saat di-scroll ke tampilan (gambar hero blur saat load pertama mengisyaratkan efek reveal, tapi durasi tidak ditiming) | fadeIn / slideIn 0.6s (--duration-extra-long, --ease-out-slow) | BELUM terverifikasi |
| 4 | Video | Page load | TIDAK ADA video yang terlihat | video hero autoplay + muted + loop + playsInline terverifikasi (HD-1080p mp4); total 12 <video> di HTML mentah; durasi klip tidak tercatat | TIDAK ada |
| 5 | Carousel | Page load | TIDAK ADA gerakan carousel yang terlihat | tidak tercatat | TIDAK ada |
| 6 | Colour-swatch viewer | Klik swatch | Enam tombol swatch + 6 swatch melingkar; yang dipilih “Peach & Cream” — interaksi TIDAK diuji/diklik | ganti swatch: opacity video 0.45s cubic-bezier(.22,1,.36,1); skala swatch 0.14s; spin loader 1.8s (agnes-spin) | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 1 gerakan. Belum teramati: 2 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cedarlinendigital.example — dicek terminal 27 Nov 2026, homepage 211.794 byte, CSS 7 file, total 224.272 karakter (+ 13.391 karakter blok <style> inline).
- Font: FreightBig Pro (serif) + Jost (sans) + Assistant; woff2 FreightBigPro-Book/BookItalic/Light/LightItalic, jost-latin/latin-ext/italic, assistant_n4/n7.
- Warna token: --agnes-cream #f4eee4, --agnes-ink #2e3937, --agnes-muted #707c7a, --agnes-hairline rgba(46,57,55,.22); container --agnes-container 168rem (1680px), gutter 7rem (2.4rem ≤1024px).
- Prompt box / elemen utama: H1 .agnes-hero__heading clamp(4.4rem, 7vw, 10rem) FreightBig Pro 300; container 1680px; breakpoint max-width 749/989/1024px, min-width 750/990/1025px.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Reveal scroll (fadeIn/slideIn) | 0.6s (--duration-extra-long) | --ease-out-slow | base.css |
  | Reveal (token --agnes-reveal-duration, pemakaian tidak terkonfirmasi) | 0.9s | cubic-bezier(.22,1,.36,1) (--agnes-ease) | agnes-tokens.css |
  | Transisi default | 0.2s (--duration-default) | ease | base.css |
  | Transisi pendek / sedang / panjang | 0.1s / 0.3s / 0.5s | ease | base.css |
  | Video spinner (ganti swatch) | 0.45s | cubic-bezier(.22,1,.36,1) | styles.css |
  | Skala swatch | 0.14s | cubic-bezier(.22,1,.36,1) | styles.css |
  | Loader spinner | 1.8s (agnes-spin) | linear | styles.css |
  | Spinner video | 0.8s linear infinite (agnes-spinner-spin) | linear | styles.css |
  | Marquee Instagram | 45s (default --ig-duration) linear infinite | linear | styles.css |
  | Ambient | 30s linear infinite (animateAmbient) | linear | styles.css |
  | Video hero | autoplay + muted + loop + playsInline (HD-1080p mp4) | — | homepage.html |
- Layout & mobile: container 1680px, gutter 7rem desktop / 2.4rem ≤1024px; H1 clamp(4.4rem,7vw,10rem) desktop, varian breakpoint min(7.2rem,19vw) dan 8rem; breakpoint 749/990/1024px.
- Yang BELUM TERAMATI: durasi header hide/show saat scroll (JS, tanpa durasi di CSS); durasi klip video (durasi tidak ada di code); loader halaman (tidak ada loader — status TIDAK ada).
- TEMUAN: HTML mentah berisi 12 elemen <video> — video hero autoplay + muted + loop + playsInline (HD-1080p mp4), video promo koleksi, dan 6 video colour-swatch viewer — BERBEDA dari observasi browser batch 77 yang mencatat tidak ada foto atau video hero yang terlihat setelah reload (hero polos hijau gelap) dan tidak ada loader/video. Status §8A baris 4 TIDAK diubah (tetap "TIDAK ada"); perlu verifikasi ulang apakah video hero harus direplikasi.

## §9. ALUR

- Tidak ada alur form/keranjang/checkout yang diselesaikan. Newsletter tidak diisi atau dikirim; pemilih mata uang tidak digunakan.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Perilaku tablet/mobile BELUM terverifikasi — jangan ditebak.

## §11. YANG TIDAK ADA

- Tidak ada harga di mana pun (hanya “831,302” jahitan, “100%”, “One” piece per edition, “1780 / 1867 / 2017”, “Six generations”, jam buka “10am – 5pm”); tidak ada dialog cookie; tidak ada loader; tidak ada video; tidak ada carousel.

## §12. YANG BELUM PASTI

- Pemilih mata uang situs menampilkan literal “USD” — per keputusan Jo 26 Nov 2026, literal ditulis deskriptif “US dollar” di build; literal dicatat di sini dan di laporan beda.
- Gambar hero yang blur saat load pertama lalu hilang setelah reload — replika hero polos hijau gelap + catatan.
- Apakah gambar kosong/pending (gambar utama “Crafted, Not Manufactured”, gambar “Born in Budapest”, tile Instagram, logo “Trusted”) akan termuat dengan menunggu lebih lama atau kunjungan berikutnya TIDAK terverifikasi.
- Scrolling kadang tidak konsisten (langkah scroll-down kadang mendarat kembali di section sebelumnya) — footer juga dicapai dengan tombol End.
- Tujuan sebenarnya tautan footer/header (termasuk “About & Heritage”, “The Artist”) TIDAK diverifikasi — tautan tidak diklik.
- Durasi animasi TIDAK tercatat.
