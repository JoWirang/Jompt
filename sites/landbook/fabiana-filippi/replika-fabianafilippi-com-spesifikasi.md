# Spesifikasi Replika 1:1 — Rivulet Ceramics Press — https://rivuletceramicspress.example

Gabungan No. 305 (DPS batch 21, Landbook). Diobservasi live 27 Nov 2026. Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Brand). Tidak ada form yang diisi, tidak ada login. Cookie dialog muncul saat reload dan dibiarkan terlihat; dialog memblokir hover SALE / NEW IN / BRAND. Newsletter pop-up ditutup dengan tombol X.

## 1. Identitas

- Nama situs: Rivulet Ceramics Press
- URL: https://rivuletceramicspress.example
- Jenis: toko fashion e-commerce (pakaian wanita, knitwear), satu homepage + halaman kedua Brand.
- Bahasa: Inggris.
- Tidak ada login gate, tidak ada age gate. Cookie dialog ada (kiri bawah, muncul saat reload).

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Putih, abu pucat, cokelat karat (rust-brown), dan cokelat-abu.
- Lettering tipis elegan, kapital berjarak lebar.
- Tidak ada nama font yang dicatat dalam observasi browser; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Announcement bar (berputar, dengan chevron dan X): terlihat sebagai "ENJOY FREE STANDARD SHIPPING AND EXCHANGE" dan "DISCOVER THE NEW COLLECTION" (bergaris bawah) pada tampilan berurutan.
- Header: "Rivulet Ceramics Press" kapital tipis berjarak lebar; nav "SALE" / "NEW IN" / "READY TO WEAR" / "BAGS" / "SHOES" / "ACCESSORIES" / "SHOP BY LOOK" / "THE EDIT" / "BRAND"; ikon search, chat, login, wishlist, dan bag.
- Hover SALE / NEW IN / BRAND 2×: terblokir cookie dialog (dilaporkan "covered"), tidak ada yang teramati.

## 4. Hero

- Wanita ber mantel funnel-neck cokelat-abu dengan latar dinding panel kayu cokelat karat, dengan teks putih besar tipis "SALE" / "Fall Winter 2026".

## 5. Isi homepage

Bagian-bagian berurutan:

- Carousel "SALE (1)" — 40% off, dengan panah previous/next dan "VIEW ALL". Contoh: "Long wool and cashmere double coat $2,055.00 / $3,425.00" / "40%", "Platinum and mohair sweater $687.00 / $1,145.00".
- Carousel "NEW IN (260)" — "Cotton and sequin cardigan $1,145.00", "Amelia wide satin trousers $1,075.00", "Chasseur tweed jacket $2,075.00", "Tweed dress $1,495.00".
- Carousel "GIFT GUIDE (64)" — "Mohair beanie $375.00", "Triangular scarf $525.00" ("2 colors"), "Oversized mohair vest $925.00".
- Carousel "THREAD OF MASTERY (47)" — "Platinum jacquard turtleneck $1,725.00", "Virgin wool herringbone blanket $825.00", "Wide leg cady trousers $1,525.00".
- Dress-finder widget di kaki halaman: "FIND YOUR PERFECT DRESS IN SECONDS" / "What is the main occasion you are purchasing the dress for?" / "Casual wear" / "Office wear" / "Evening wear" / "Party or cocktail" / "0%" / "SKIP →". Widget tidak dipakai saat observasi.
- Tombol "Chat" di kanan bawah (chat widget — hanya §12).

## 6. Footer

- "Step into the world of Rivulet Ceramics Press" / "Sign up to get information about the collections, fashion shows and receive other exclusive updates." / "Your Email".
- "Country: USA" / "Language: EN".
- "CUSTOMER CARE" / "LEGAL AREA" / "STORES" / "PRIVACY POLICY" / "COOKIE POLICY" / "EXCHANGES AND RETURNS" / "SITE MAP".
- "© 2026 Rivulet Ceramics Press S.p.A. con sede legale in Valle Serena (VS), via dei Tessitori n. 12, Zon..." (terpotong seperti yang terlihat).

## 7. Halaman kedua — Brand (https://rivuletceramicspress.example)

- "THE ORIGINS OF AN ITALIAN EXCELLENCE".
- "Rivulet Ceramics Press has never been just a collection, but rather an attitude of care toward the world and a form of protection for its territory. Each garment is a way to celebrate the beauty of everyday life, through fabrics such as linen and cashmere. It is also an invitation to rediscover the value of things "well made," the result of a deep and continuous sensory education. It is a gesture of gratitude toward a land and its people who, since 1985, have offered daily inspiration, expertise, and passion. Rivulet Ceramics Press follows a clear moral compass: no compromises, only essentiality. An aesthetic that combines beauty with utility—and, ultimately, becomes necessary."
- "In the wardrobe as in life."
- Bagian selanjutnya: "THE TERRITORY AS A CREATIVE IDENTITY" (the valley); "FROM THE PAST, THE VALUE OF THE PRESENT" — "In the post-war period, in the valley, almost every family had someone who knew how to knit. That is th..." (terpotong, tidak dilengkapi) / "TOMASO Rivulet Ceramics Press BELLANDI"; "KNITWEAR AS LANGUAGE"; "FALL WINTER 2026 COLLECTION".

## 8. Animasi

- Bar pengumuman berputar (pesan berubah antar tampilan) — gerakan teramati.
- Newsletter pop-up muncul saat scroll ke bawah dan halaman meredup — kemunculan pop-up, bukan animasi yang didokumentasikan.
- Gambar hero dan produk fade/blur in (area kosong, lalu foto) — efek load, bukan animasi yang didokumentasikan.
- Carousel SALE / NEW IN / GIFT GUIDE / THREAD OF MASTERY: panah tidak diklik, pergantian tidak teramati.
- Hover menu nav SALE / NEW IN / BRAND: terblokir cookie dialog, tidak teramati.
- Widget dress-finder ("0%"): tidak dipakai, tidak teramati.
- Tidak ada durasi animasi yang terukur — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Announcement bar rotation ("ENJOY FREE STANDARD SHIPPING AND EXCHANGE" / "DISCOVER THE NEW COLLECTION") | Automatic / chevron controls, top bar | Terverifikasi | tidak tercatat |
| 2 | Newsletter pop-up appears, page dims | Scrolling down the homepage | BELUM TERAMATI (pop-up appearance; pop-up is never replicated in the build) | tidak tercatat |
| 3 | Hero and product images fade/blur in (blank areas, then photographs) | Load / scroll | BELUM TERAMATI (loading effect; photographs appearing from slow load) | tidak tercatat |
| 4 | Product carousels SALE / NEW IN / GIFT GUIDE / THREAD OF MASTERY (previous/next arrows) | Arrow click | BELUM TERAMATI (arrows not clicked; slide change not tested) | tidak tercatat |
| 5 | Header nav SALE / NEW IN / BRAND hover menus | Hover 2x each | BELUM TERAMATI (hover blocked by cookie overlay) | tidak tercatat |
| 6 | Dress-finder widget progress ("0%") | Interaction with the widget | BELUM TERAMATI (widget not used) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 5 animasi.

## 9. Alur

Homepage: bar pengumuman — header — hero "SALE" / "Fall Winter 2026" — carousel "SALE (1)" — "NEW IN (260)" — "GIFT GUIDE (64)" — "THREAD OF MASTERY (47)" — dress-finder widget — footer. Halaman kedua Brand dibuka dari nav "BRAND"; berisi "THE ORIGINS OF AN ITALIAN EXCELLENCE" dan bagian-bagian sejarah merek.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Semua foto diganti placeholder berlabel (bukan foto asli).
- Interval rotasi bar pengumuman di build adalah placeholder implementasi (durasi asli "tidak tercatat").
- Newsletter pop-up, cookie dialog, dan tombol Chat tidak direplika di build.
- Carousel ditampilkan statis (panah tidak diuji saat observasi).
- Teks yang terpotong dalam ekstraksi teks browser tetap terpotong; tidak dilengkapi.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Cookie dialog muncul saat reload (panel putih kiri bawah). Teks dialog verbatim: "We use cookies and similar technologies to help personalise content, tailor and measure ads, and provide a better user experience. By clicking Accept All Cookies or by turning on an option in Manage Consent Preferences, you agree to this use. To update your preferences, or to withdraw consent, please click on Cookie Settings. Read more" / tombol "ACCEPT ALL COOKIES" / "DECLINE ALL" / "COOKIE SETTINGS"; pilihan bahasa "ENGLISH" / "ITALIAN" / "FRENCH" / "GERMAN" / "SPANISH" / "RUSSIAN" / "JAPANESE". Dialog ini TIDAK direplika di build. Dialog meredupkan seluruh halaman menjadi abu-abu dan memblokir hover SALE / NEW IN / BRAND; scrolling tetap bekerja.
- Newsletter pop-up muncul saat scroll ke bawah: "Subscribe to our newsletter" / "Join the world of Rivulet Ceramics Press to receive 10% off your first order and be the first to discover new collections, events, and private offers." — ditutup dengan tombol X. Pop-up ini TIDAK direplika di build.
- Tombol "Chat" di kanan bawah adalah chat widget — tidak direplika di build.
- Footer © line terpotong seperti yang terlihat: "© 2026 Rivulet Ceramics Press S.p.A. con sede legale in Valle Serena (VS), via dei Tessitori n. 12, Zon..." — tidak dilengkapi.
