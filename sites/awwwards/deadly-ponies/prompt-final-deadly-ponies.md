Bangun ulang website Nori Pantry Two agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau “memperbaiki” apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Nori Pantry Two

- URL: https://noripantrytwo.example
- Jenis situs: E-commerce aksesori kulit mewah, Selandia Baru — homepage editorial minimal, TANPA harga produk
- Tanggal observasi: 27 Nov 2026, viewport desktop 1919×998; homepage dimuat, di-reload sekali, lalu di-scroll dari atas ke bawah section demi section; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Nori Pantry Two
- URL: https://noripantrytwo.example
- Jenis situs: E-commerce aksesori kulit mewah (Selandia Baru)
- Tanggal observasi: 27 Nov 2026, viewport desktop 1919×998

## §2. PETA SITUS

Homepage editorial minimal. /contact TERMUAT (redirect ke /pages/contact). /pricing, /about, /blog, /careers 404 yang sama.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| Contact | /contact → /pages/contact | Termuat (redirect) |
| Pricing | /pricing | 404 (“PAGE NOT FOUND”) |
| About | /about | 404 (identik) |
| Blog | /blog | 404 (identik) |
| Careers | /careers | 404 (identik) |

- Popup sambutan putih berpusat saat load pertama: “WELCOME TO Nori Pantry Two”, “Select your location and currency”, “USA – US dollar” (situs asli menampilkan kode mata uang; replika menulis deskriptif per brief), tombol hitam “Confirm location”, tombol outline “Continue shopping”, dan X. BUKAN dialog cookie; ditutup dengan X, lokasi/mata uang TIDAK dipilih. Tombol popup non-fungsional di replika (X menutup).
- Announcement bar pucat di atas header, BEROTASI 2 pesan: “USA: Complimentary DHL Express shipping” ↔ “10% off your first purchase | Sign up” (durasi tidak tercatat).
- Header sticky: “Nori Pantry Two” serif kapital berjarak lebar di kiri; nav tengah “BAGS”, “SHOES”, “ACCESSORIES”, “GIFT SHOP”; kanan “SEARCH”, ikon akun, ikon tas, dan pemilih mata uang (diatur ke mata uang US dollar; opsi AUD, EUR, US dollar, NZD, SGD, GBP — situs asli menampilkan kode tiga huruf; replika menulis deskriptif per brief — lihat §12). Header transparan teks putih di atas hero → bar putih solid teks gelap saat scroll. Tautan header TIDAK diklik; menu, search, akun, tas/keranjang, pemilih mata uang TIDAK dibuka.
- TIDAK ADA dialog cookie yang muncul.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Cream/beige hangat | #F3EDE2 | Latar homepage |
| Putih | #FFFFFF | Latar section, header saat scroll |
| Hitam | #111111 | Teks |
| Burgundy | #7A2436 | Tas aksen |
| Kuning mustard | #D9A441 | Tas aksen |
| Teal | #2E6E6A | Tas aksen |
| Navy | #2A3A5C | Tas aksen |
| Tan | #C9A06A | Tas aksen |
| Abu-abu-hijau pucat | #DCE0D8 | Latar footer |
| Terakota | #B4552D | Latar gambar 404 |

## §4. TIPOGRAFI

- Logo/wordmark: serif berjarak lebar.
- Heading: sans-serif uppercase tipis.
- Nav, label, tautan footer: uppercase gaya monospace kecil.

## §5. LAYOUT UMUM

- Homepage: hero foto full-bleed, lalu section 1 (2 gambar besar + 4 kartu produk hanya gambar), section 2 “RESORT 2026” (2 gambar asimetris), strip 5 kolom, footer abu-abu-hijau pucat.
- /contact: heading “CONTACT” + foto etalase + blok Live Chat/Email/Phone/Wholesale + FAQS + form “SEND US A MESSAGE”.
- 404: “404” + “PAGE NOT FOUND” + daftar “EXPLORE” + gambar besar figurine + header/footer yang sama dengan homepage.

## §6. URUTAN SECTION PER HALAMAN

Homepage (atas ke bawah): announcement bar → header sticky → hero → Section 1 “THE ICON RETURNS” → Section 2 “RESORT 2026” → strip 5 kolom → footer.

/contact (atas ke bawah): header → “CONTACT” + foto etalase → LIVE CHAT / EMAIL / PHONE / WHOLESALE → “FAQS” + “SEE ALL FAQS” + 3 pertanyaan → “SEND US A MESSAGE” + form → footer.

404 (atas ke bawah): header → “404” + “PAGE NOT FOUND” + daftar “EXPLORE” + gambar figurine → footer.

## §7. PER SECTION

### Homepage — hero
- Foto full-bleed beberapa model dengan latar studio beige hangat, masing-masing membawa tas bahu crescent lembut besar berwarna burgundy, cokelat, kuning mustard, putih, biru teal, hitam dan tan; pakaian hitam dan putih (panel berlabel).
- Kiri bawah, dalam sans-serif uppercase tipis: “THE ICON RETURNS”, dengan tautan bergaris bawah “SHOP THE EXCLUSIVE” (tidak diklik). Tidak ada copy hero lain dan tidak ada harga.

### Homepage — Section 1 “THE ICON RETURNS”
- Dua gambar besar berdampingan — di kiri, tiga tas crescent tan, cream dan burgundy di latar pucat; di kanan, close-up tali tas hitam dengan embossing emas “Nori Pantry Two” dan gesper emas besar (panel berlabel).
- Di bawahnya baris empat kartu produk besar hanya gambar yang menampilkan tas crescent yang sama dalam cream, kuning mustard, biru navy dan tan di latar polos.
- TANPA nama produk, TANPA harga, TANPA kontrol “add to bag” di mana pun di section ini (heading produk di struktur halaman KOSONG — jangan karang nama/harga).

### Homepage — Section 2 “RESORT 2026”
- Layout dua gambar asimetris di latar putih — gambar kecil, kiri, tas slouchy burgundy di sofa kuning pucat, dan gambar besar, kanan, model berjongkok berbalut mantel hitam dan sandal thong cokelat membawa tas burgundy besar (panel berlabel).
- TANPA body copy, TANPA harga, TANPA teks call-to-action di section ini.

### Homepage — strip 5 kolom
- “LOYALTY” — “Nori Pantry Two’ tiered loyalty programme with bespoke gifting and early access.” (pouch tan di atas kelapa).
- “TRANSPARENCY” — “A commitment to responsible materials, thoughtful craft, and pieces made to endure.” (gerbera pink di atas kain putih).
- “FIND YOUR LOCAL” — “Our stores provide a serene space to live and breathe the magic that is Nori Pantry Two.” (etalase toko saat senja, “Queenstown, NZ” terlihat di fascia).
- “JOURNAL” — “Discover our Journal - a space for collections, creativity, and inspiration.” (tas slouchy tan).
- “EXPRESS SHIPPING” — “Enjoy complimentary express shipping on all orders, with 14-day exchanges and returns.” (sandal strappy tan dan hitam).
- Setiap kolom dengan gambar (panel berlabel) di atas heading + satu kalimat.

### Footer
- Latar abu-abu-hijau pucat. Kiri: “Sign up for 10% off your first order” dengan field “First name”, “Last name” dan “Email address” dan tombol “SUBSCRIBE” (tidak diisi; non-fungsional di replika).
- Kolom tautan: “CUSTOMER CARE” (Contact, FAQs, Shipping, Returns, Product Care, Loyalty, Book Virtual Styling); “ABOUT” (Store Locator, Our Story, Journal, Transparency, Stockists, Careers, Sitemap); “LEGAL” (Terms of Service, Loyalty Terms, Privacy Policy, Legal Notice, Accessibility); “FOLLOW” (Instagram, TikTok, Facebook, Pinterest).
- Logo “Certified B Corporation”; “© 2026 Nori Pantry Two”; wordmark “Nori Pantry Two” yang sangat besar di bawah. Tautan footer TIDAK diklik.
- Panel “Find in store” (“Loading availability…” + “Please note that stock levels vary throughout the day and availability is subject to change.”) hanya ada di struktur halaman, TIDAK terlihat di layar — dicatat di §12, tidak dibangun sebagai konten terlihat.

### /contact
- Heading “CONTACT”, foto etalase toko (panel berlabel), “LIVE CHAT — Start a chat”, “EMAIL — hello@noripantrytwo.example”, “PHONE — NZ 0800 Nori Pantry Two (0800 332 359)” dan “INT +64 9 376 3469”, “WHOLESALE ENQUIRIES | GLOBAL — hello@noripantrytwo.example”.
- “FAQS” dengan “SEE ALL FAQS” dan tiga pertanyaan (“How do I access my Nori Pantry Two account?”, “How do I redeem a gift voucher, or a discount code?”, “How do I return my online order?”) — jawaban TIDAK dibuka; replika menampilkan pertanyaan saja + anotasi.
- “SEND US A MESSAGE” — “We’re here to assist you with all things Nori Pantry Two. If you have any questions or need expert advice, we’re here to help.” — dengan field First name, Last name, dropdown “Select reason”, Email dan Message dan tombol hitam “SUBMIT”. Form tidak diisi atau dikirim (non-fungsional di replika).

### Halaman 404 (/pricing, /about, /blog, /careers)
- “404” dan heading “PAGE NOT FOUND”, daftar “EXPLORE” (NEW ARRIVALS, FOOTWEAR, CLASSICS), dan gambar besar figurine mirip monyet dari batu lapuk di latar terakota (panel berlabel); header dan footer yang sama dengan homepage.
- Catatan: tautan footer “Careers” ada, tetapi alamat /careers langsung itu sendiri mengembalikan halaman 404.

## §8. KOMPONEN & INTERAKSI

- Popup sambutan (X menutup; tombol non-fungsional).
- Announcement bar berotasi 2 pesan (durasi tidak tercatat).
- Header sticky transparan → putih solid saat scroll.
- Form footer “Sign up for 10% off your first order” dan form “SEND US A MESSAGE” (keduanya terlihat saja, non-fungsional).
- Tautan header/footer, “SHOP THE EXCLUSIVE”, kartu produk, dan tautan sosial TIDAK diklik — tujuan tidak terverifikasi.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Popup sambutan | Page load | Popup putih berpusat “WELCOME TO Nori Pantry Two” saat load pertama; ditutup dengan X, lokasi/mata uang tidak dipilih | tidak tercatat | Terverifikasi |
| 2 | Announcement bar berotasi | Page load | Pesan bergantian (“USA: Complimentary DHL Express shipping” ↔ “10% off your first purchase | Sign up”) | tidak tercatat | Terverifikasi |
| 3 | Header transparan → putih solid | Scroll | Header sticky berubah transparan teks putih di atas hero menjadi bar putih solid teks gelap | 500ms ease (`.header` — main.css) | Terverifikasi |
| 4 | Lazy loading gambar | Scroll | Gambar dimuat progresif saat halaman di-scroll | tidak tercatat | Terverifikasi |
| 5 | Video | Page load | TIDAK ADA video yang terlihat | 0 `<video>` di HTML mentah | TIDAK ada |
| 6 | Carousel | Page load | TIDAK ADA carousel yang terlihat | tidak tercatat | TIDAK ada |
| 7 | Fade / parallax scroll | Scroll | Tidak ada fade, parallax, atau efek scroll lain yang teramati jelas | tidak tercatat | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 0 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://noripantrytwo.example — dicek terminal 27 Nov 2026, homepage 262.091 byte, CSS 10 file, total 377.584 karakter (main.css 310.479; swiper-bundle.min.css 18.065; main_updates.css 16.136; accelerated-checkout-backwards-compat.css 13.812; appointment-drawer.css 9.491; custom.css 5.203; component-announcement-bar.css 2.648; app-embed-block.css 808; journal-page.css 612; custom-announcement-bar.css 330) + 19 blok `<style>` inline 20.437 karakter.
- Font: DLYP (SansText + SerifDisplay); woff2: DLYP-SansText.woff2, DLYP-SerifDisplay.woff2; var --font-deadly: "Nori Pantry Two", sans-serif.
- Warna token: teks #262525; announcement bar #f0efeb; overlay drawer #d2d0d080.
- Prompt box / elemen utama: tidak ada form/prompt box; elemen utama: header `.header`, modal, drawer, popup.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  |---|---|---|---|
  | Transisi umum (dominan) | 500ms | ease | main.css (`transition: all .5s ease`, 37×) |
  | Transisi sekunder | 300ms | ease | main.css (14×) |
  | Header (`.header`, nav, logo, ikon) | 500ms | ease | main.css |
  | Modal / popup | 300ms | ease | main.css |
  | Drawer + overlay | 500ms | ease | main.css |
  | Spinner Swiper (swiper-preloader-spin) | 1s | linear infinite | swiper-bundle.min.css |
  | shopify-dash / shopify-rotator | 1.4s | ease-in-out / linear infinite | main.css (ikon Shopify, bukan elemen situs) |
- Layout & mobile: H1: TIDAK ADA tag `<h1>` di homepage (heading section memakai h2: 30px/22px); breakpoint max-width 767.98/991.98/575.98/1199.98px; radius tersering 50% lalu 5px/8px.
- Yang BELUM TERAMATI: teks popup sambutan ("WELCOME TO Nori Pantry Two") tidak ada di HTML mentah (diinjeksikan JS) — durasi popup tidak terverifikasi; interval rotasi announcement bar (item display none/block via JS, tidak ada durasi di CSS); durasi lazy loading gambar; 0 `<video>` di HTML mentah; prefers-reduced-motion: ada (1 aturan).

## §9. ALUR

- Tidak ada keranjang/checkout yang terverifikasi. Contact lewat Live Chat / email / telepon / form “SEND US A MESSAGE” (form terlihat saja, tidak dikirim).

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati; tampilan mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- TIDAK ADA harga produk di mana pun di homepage. Tidak ada video, carousel, dialog cookie, atau halaman pricing/about/blog/careers yang sebenarnya (keempat path itu 404). Satu-satunya wording terkait uang: “10% off your first order”, “Complimentary DHL Express shipping”, “complimentary express shipping on all orders”, plus pemilih mata uang.

## §12. YANG BELUM PASTI

- Situs asli menampilkan kode mata uang tiga huruf di pemilih mata uang (“USD”, opsi AUD, EUR, USD, NZD, SGD, GBP) dan di popup sambutan (“USA – USD”). Per brief, build TIDAK menulis kode mata uang tiga huruf — replika menulis deskriptif (“US dollar”) dan mencatat literal di sini + laporan beda.
- Panel “Find in store” hanya ada di struktur halaman, TIDAK terlihat di layar selama scrolling — tidak dibangun sebagai konten terlihat.
- Tidak ada tautan header atau footer yang diklik (tujuan BAGS, SHOES, ACCESSORIES, GIFT SHOP, tautan “SHOP THE EXCLUSIVE”, kartu produk, tautan footer dan tautan sosial tidak diperiksa); tidak ada menu, search, akun, tas/keranjang, pemilih mata uang atau panel “Find in store” yang dibuka; tidak ada jawaban FAQ yang dibuka; tidak ada form yang diisi atau dikirim; tidak ada dialog cookie yang muncul, jadi perilaku cookie tidak dites.
