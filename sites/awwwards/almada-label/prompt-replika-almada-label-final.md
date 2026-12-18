# PROMPT FINAL — REPLIKA Kopi Senja Plus

Bangun ulang website Kopi Senja Plus agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Kopi Senja Plus

- URL: https://kopisenjaplus.example
- Jenis situs: toko online / e-commerce fashion (knitwear seasonless, Helsinki)
- Tanggal observasi: 26–27 Nov 2026 (23:50–00:05 +03); homepage dibuka, di-reload sekali, dan di-scroll dari atas ke bawah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Kopi Senja Plus
- URL: https://kopisenjaplus.example
- Jenis situs: toko online / e-commerce fashion (seasonless wardrobe)
- Tanggal observasi: 26–27 Nov 2026 (23:50–00:05 +03), viewport desktop 1919×998
- Judul halaman: homepage berjudul "Kopi Senja Plus - A modern take on a seasonless wardrobe"; /pricing, /about, /blog dan /careers berjudul "404 Not Found – Kopi Senja Plus"; /contact berjudul "404 Not Found"

## §2. PETA SITUS

Homepage + SEMUA 5 path 404 (tidak ada yang termuat, tidak ada yang redirect).

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| Pricing | /pricing | 404 bermerek ("404 Page not found") |
| About | /about | 404 bermerek (identik dengan /pricing) |
| Blog | /blog | 404 bermerek (identik dengan /pricing) |
| Contact | /contact | 404 — halaman error server polos TANPA merek (BERBEDA dari keempat 404 lainnya) |
| Careers | /careers | 404 bermerek (identik dengan /pricing) |

- URL tidak berubah di tiap tab.
- Tidak ada dialog cookie yang muncul di titik mana pun; tidak ada form yang diisi atau dikirim, tidak ada yang di-sign-in atau dibeli.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar utama |
| Hitam | #111111 | Teks, pakaian |
| Beige / krem pucat | #F0E9DC | Fotografi, latar hero |
| Champagne | #D9C7A7 | Pakaian (rok satin) |
| Kuning (segitiga peringatan) | #F2C200 | Segitiga peringatan di halaman error /contact |

## §4. TIPOGRAFI

- Wordmark "Kopi Senja Plus" huruf kapital tipis berjarak lebar (sangat besar di footer); script serif miring untuk heading "Occasion Edit", "The Gift Edit" dan "404 Page not found"; tipografi sans-serif kecil polos untuk navigasi, teks isi, tautan dan footer. Tautan umumnya bergaris bawah.
- Nama font dan kode hex tidak terlihat di layar; hex adalah perkiraan visual.

## §5. LAYOUT UMUM

- Layout minimal, lapang dan berbasis grid: header di tengah, hero split full-height, portrait dua kolom, gambar full-width, dan grid produk/detail empat kolom, dengan white space yang lega.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah): header (ada di setiap halaman, sticky: bar pengumuman kecil di tengah paling atas, bergantian antara "Duties included. Free shipping over 400$." dan "Extended holiday returns until January 7" — kedua pesan terlihat di load/tampilan yang berbeda; di bawahnya, kiri: "Shop", "Explore", "Journal"; tengah: wordmark "Kopi Senja Plus"; kanan: "Search", "Wishlist", "Cart"; tidak ada harga, hitungan atau badge yang terlihat di header); hero (carousel split-screen dua slide, berlabel 1/2 dan 2/2; Slide 1: dua foto full-height berdampingan di atas beige pucat — kiri, model bergaun hitam dengan penutup kepala hitam tipis; kanan, model berkemeja lengan panjang krem berkancing dan celana putih; di tengah atas sambungan, dengan serif miring: "Occasion Edit", dengan tautan "Shop now" bergaris bawah di bawahnya; Slide 2 — terlihat sebagai bagian bawah hero saat scroll: kiri, model bermantel bulu putih; kanan, model berkemeja dan celana satin hitam; tidak ada heading atau teks tombol yang terlihat di slide ini); dua foto portrait besar berdampingan (kiri, model bertop krem berleher tinggi; kanan, gambar bergaya galeri model bermantel leopard hitam-putih; di bawahnya, di tengah bawah tiap gambar, tautan bergaris bawah berbunyi "New arrivals" (kiri) dan "Journal" (kanan); tidak ada nama produk, harga atau teks lain yang terlihat di sini); satu foto landscape full-width (pakaian pucat/krem dan kain gelap, close-cropped), yang mengarah ke section berikutnya; tidak ada heading yang terlihat di atasnya, jadi batas section yang tepat tidak berlabel di layar; "The Gift Edit" (heading dengan script miring di ujung kanan baris pertama, dengan tautan "Shop now" bergaris bawah di bawahnya; di bawah/di sekitarnya, grid delapan close-up pakaian flat-lay dalam dua baris × empat — rok satin champagne, sweater V-neck krem, blazer hitam dengan syal putih, blouse krem dengan syal; lalu blouse syal krem, atasan vest putih, kemeja krem, gaun draped putih — bergantian latar pucat dan hitam; tidak ada nama produk atau harga yang terlihat di section ini); footer / mailing list (heading "Join our mailing list", teks "Receive first access to new pieces, exclusive content and weekly inspiration", field "Enter e-mail" dan tombol "SEND" — tidak dipakai; di bawahnya, kiri ke kanan: "Select Language: English", "Select Country: United States / USD", ikon/tautan Instagram, dan "©2026 Kopi Senja Plus"; wordmark "Kopi Senja Plus" yang sangat besar membentang selebar halaman di atas baris bawah; tidak ada teks, statistik, nama atau paragraf homepage lain — halaman hampir seluruhnya fotografis, tanpa teks about, statistik atau harga di homepage itu sendiri).
/pricing, /about, /blog, /careers (template 404 bermerek yang sama): "404 Page not found" miring, "The page you're looking for doesn't exist or has moved.", tautan "Shop Signatures" bergaris bawah, baris "Selection" berisi empat pakaian hitam dengan "View all" (lihat §7), lalu footer standar.
/contact (halaman error server polos, BERBEDA): halaman putih polos dengan segitiga peringatan kuning: "Something went wrong.", "What happened?", "404 Not Found", "What can I do?", tautan bullet "Return to the previous page.", dan switcher bahasa di kanan bawah ("English", "Deutsch", "Français"). Tidak ada header Kopi Senja Plus, navigasi, produk atau footer.

## §7. PER SECTION

- Baris "Selection" di halaman 404 bermerek (/pricing, /about, /blog, /careers): "Funda Jacket, black — 580 $ — Tailored Viscose"; "Bea Crepe Pants, black — 420 $ — Crepe"; "Romy Crepe Top, black — 270 $ — Crepe"; "Margot Long Tailored Blazer, black — 925 $ — Tailored Viscose", dengan label "Back in stock" di blazer. Harga memakai format "580 $" (angka lalu $) sebagaimana terlihat. CATATAN HARGA: situs menampilkan literal "USD" di selector negara footer ("United States / USD") — sesuai keputusan Jo 26 Nov 2026 ~21:20 +03, di BUILD replika ditulis deskriptif "United States / US dollar", dan literal aslinya dicatat di sini (§7) dan di §12. Angka harga tidak diubah.
- Bar pengumuman (semua halaman): "Duties included. Free shipping over 400$." / "Extended holiday returns until January 7".

## §8. KOMPONEN & INTERAKSI

- Bar pengumuman: pesan berubah antar tampilan ("Duties included. Free shipping over 400$." / "Extended holiday returns until January 7"), menunjukkan rotasi, tapi intervalnya tidak ditiming — di replika rotasi JS (interval tidak ditiming).
- Carousel hero berlabel 1/2 dan 2/2; carousel "Selection" di halaman 404 berlabel 1/4 sampai 4/4 dengan tombol "Previous image" / "Next image". Tidak ada autoplay yang ditiming atau terkonfirmasi — slide hero kedua hanya terlihat saat scroll, jadi apakah maju otomatis tidak diketahui.
- Animasi scroll: tidak ada yang ditiming atau teramati secara spesifik; gambar sekadar muncul saat halaman di-scroll.
- Loader: tidak ada yang terlihat saat load pertama maupun reload — homepage muncul langsung di hero.
- Video autoplay: tidak ada yang terlihat; tidak ada video yang tampak di homepage atau halaman 404.
- Tidak ada dialog cookie yang muncul di titik mana pun.

## §9. ALUR

- Tidak ada form yang diisi atau dikirim (mailing-list "Enter e-mail" / "SEND" dibiarkan), tidak ada yang di-sign-in atau dibeli.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Tampilan mobile/responsif tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada harga di homepage itu sendiri.
- Tidak ada teks about, statistik atau harga di homepage; tidak ada loader, video, atau dialog cookie.
- Tidak ada halaman /pricing, /about, /blog, /contact atau /careers yang termuat (semuanya 404).

## §12. YANG BELUM PASTI

- Literal mata uang di situs asli: selector negara footer "United States / USD" — di BUILD replika ditulis deskriptif "United States / US dollar" sesuai keputusan Jo 26 Nov 2026 ~21:20 +03; literal aslinya dicatat di sini dan di laporan beda.
- Halaman /contact tidak di-reload atau dicoba ulang untuk mengecek apakah halaman error yang berbeda itu bersifat sementara — replika membedakan /contact dari keempat 404 bermerek lainnya sebagaimana teramati.
- Batas section yang tepat dari gambar landscape full-width antara portrait "New arrivals"/"Journal" dan grid "The Gift Edit" tidak berlabel di layar.
- Apakah carousel hero maju otomatis, dan timing animasi apa pun, tidak terverifikasi.
- Nama/harga produk di halaman 404 di bawah viewport pertama diambil dari konten halaman, karena baris harga berada di bawah lipatan di screenshot.
- Tautan yang tidak diklik (tujuannya tidak terverifikasi): "Shop", "Explore", "Journal", "Search", "Wishlist", "Cart", "Shop now", "View more", "New arrivals", "Journal", "Shop Signatures", "View all"; selector bahasa/negara footer dan tautan Instagram tidak dibuka.
- Durasi animasi apa pun tidak ditiming.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Rotasi pesan bar pengumuman | Page load | Pesan berubah antar tampilan (dua pesan) — di replika rotasi JS dua pesan | 500ms ease-in-out (slide bar pengumuman, --ann-transition-speed .5s) | V |
| 2 | Carousel hero 1/2–2/2 | Klik | Carousel berlabel 1/2 dan 2/2; slide 2 terlihat saat scroll — di replika carousel JS 2 slide dengan counter | tidak tercatat | V |
| 3 | Carousel "Selection" 404 1/4–4/4 | Klik | Carousel berlabel 1/4 sampai 4/4 dengan tombol Previous/Next — di replika carousel JS 4 item | tidak tercatat | V |
| 4 | Gambar muncul saat scroll | Scroll | Gambar sekadar muncul saat halaman di-scroll — di replika reveal saat masuk viewport | tidak tercatat | V |
| 5 | Auto-advance carousel hero | Page load | Apakah carousel maju otomatis tidak diketahui | tidak tercatat | B |
| 6 | Interval rotasi bar pengumuman | Page load | Interval rotasi tidak ditiming | tidak tercatat | B |
| 7 | Tautan "Shop now" | Klik | Tautan tidak diklik/diuji | tidak tercatat | B |
| 8 | Nav "Shop" / "Explore" / "Journal" | Klik | Tautan tidak diklik/diuji | tidak tercatat | B |
| 9 | "Search" / "Wishlist" / "Cart" | Klik | Tautan tidak diklik/diuji | tidak tercatat | B |
| 10 | Form mailing list ("Enter e-mail" / "SEND") | Submit | Form tidak diisi atau dikirim | tidak tercatat | B |
| 11 | Selector bahasa / negara footer | Klik | Selector tidak dibuka | tidak tercatat | B |
| 12 | "Shop Signatures" / "View all" di 404 | Klik | Tautan tidak diklik/diuji | tidak tercatat | B |
| 13 | Efek hover | Hover | Efek hover tidak diuji | 300ms ease (teks tombol, .ButtonText) | B |
| 14 | Loader | Page load | TIDAK ADA loader yang terlihat saat load pertama maupun reload | tidak tercatat | X |
| 15 | Video autoplay | Page load | TIDAK ADA video yang tampak di homepage atau halaman 404 | video favorites-drawer autoplay + muted + loop + playsInline terverifikasi di HTML mentah (atribut hidden); durasi klip tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 9 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kopisenjaplus.example — dicek terminal 27 Nov 2026, homepage 680.452 byte, CSS 19 file, total 187.088 karakter + 30 blok `<style>` inline 69.435 karakter = 256.523 karakter (Shopify).
- Font: Henry Italic / Henry Regular (heading) + untitled-sans-regular (secondary); woff2 `Henry-Italic.woff2`, `Henry-Regular.woff2`, `untitled-sans-regular.woff2`.
- Warna token: #ffffff, #a6a6a5, #f3f2f2, #88847c, #65b2e8.
- Prompt box / elemen utama: tidak ada form prompt; H1 `<h1 class="VisuallyHidden">Kopi Senja Plus</h1>` — disembunyikan visual (1px, clip), ukuran tidak tercatat di CSS.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Slide bar pengumuman | 500ms | ease-in-out | CSS (`--ann-transition-speed:.5s`) |
  | Navigasi fade-in | 180ms | ease-out | CSS (`navigation-fade-in`) |
  | Slide-in favorites | 450ms | ease | CSS (`favorites-recent-slide-in`) |
  | SlideIn / slideOut (drawer) | 300ms | ease-in | CSS |
  | Skeleton pulse favorites | 1,2s | ease-in-out infinite | CSS |
  | Spin (preloader Swiper) | 1s / 1,2s / 2s | linear infinite | CSS |
  | Shopify dash / rotator | 1,4s | ease-in-out / linear infinite | CSS |
  | ScaleOut | 800ms | ease | CSS |
  | Teks tombol (`.ButtonText`) | 300ms | ease | CSS (`transition:all .3s ease`) |
- Layout & mobile: breakpoint min-width 768px / 1025px / 1440px / 1920px; radius tersering 50% (pill) lalu 4px; `prefers-reduced-motion: reduce` ada (10 aturan).
- Yang BELUM TERAMATI: durasi geser carousel hero dan carousel "Selection" (Swiper — durasi diatur JS inline, tidak ada di CSS); interval rotasi bar pengumuman (JS); durasi reveal gambar saat scroll (keyframe `revolution-*` ada di CSS tanpa deklarasi `animation:` yang terpetakan ke elemen).
- Temuan (dicatat, tidak diubah sepihak): HTML mentah berisi **2 elemen `<video>`** — satu di dalam string JS (`<video crossorigin=anonymous>`) dan satu video drawer favorites (`class="favorites-drawer__video"`, autoplay + muted + loop + playsInline, atribut `hidden`). Observasi browser mencatat "TIDAK ADA video yang tampak" — video drawer itu tersembunyi (hidden), jadi tidak bertentangan langsung, tetapi atribut autoplay-nya terverifikasi. §8A baris 15 diisi atribut ini; status (X) tidak diubah.
