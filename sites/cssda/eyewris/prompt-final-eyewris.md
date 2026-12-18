# Prompt Final — Alder Systems Collective (batch 247, #1233)

Situs: https://aldersystemscollective.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://aldersystemscollective.example — judul "Foldable Reading Glasses You Wear on Your Wrist – Alder Systems Collective". Tidak ada redirect.
- TIDAK ada banner cookie, modal layar penuh, sign-in wall, atau bot check/CAPTCHA yang SEEN. Fly-out fixed kanan bawah setelah scroll pertama (dan lagi setelah reload, setelah jeda singkat): dialog "FLYOUT Form", "See Our Spec-tacular Deals", field email "Email Address", "JOIN THE CLUB", kontrol tutup — dibiarkan terbuka.
- Header fixed (announcement bar "FREE SHIPPING WITHIN THE US!", logo "Alder Systems Collective" di tengah, "Shop" / "About", "Log in", "Cart", "MENU") + tombol "Top" fixed kanan bawah di tampilan belakangan.
- DUA H1: "Alder Systems Collective" (logo, SEEN) + "Foldable Reading Glasses You Wear on Your Wrist" (SEEN).
- Hero: kosong putih + spinner titik berputar saat pertama dimuat (beberapa detik), gambar ter-render belakangan; sama setelah reload. Tombol "BUY WOMEN'S" dan "BUY MEN'S".
- Heading lengkap (urutan halaman): H2 "The SHARK TANK SALE Continues!"; H2 "Back in Stock!"; H2 "Check Availability" (×3); H2 "Ultra-Durable"; H2 "Award-Winning"; H2 "Everyday Convenience"; H2 "Secure and Comfortable" (slideshow strip); H2 "Stop Buying Reading Glasses Over and Over Again"; H2 "Our Story"; H2 "As Seen on Shark Tank" (listing-only); H2 "Pinch to Fold: The Only Glasses That Fold This Small"; H2 "Frequently Asked Questions"; H2 "Reviews from the Alder Systems Collective Community"; H2 "Currency" (listing-only, footer); H3 "As Seen On"; H3 "The Benefits of the Alder Systems Collective" (listing-only); 8 pertanyaan FAQ (listing-only): "What Size Should I Choose?", "How Do Alder Systems Collective Work?", "What Are They Made Of?", "What Is the Alder Systems Collective Warranty?", "Will Alder Systems Collective Work with My Prescription?", "How Many Pairs Should I Get?", "Do Alder Systems Collective Really Fold?", "How Do I Care for My Alder Systems Collective?".
- Produk (semua "$59.99" / sale "$29.99" + "Buy Now"): Wanita — "Alder Systems Collective Tortoise (W)", "Alder Systems Collective Black Fade (W)", "Alder Systems Collective Clear (W)", "Alder Systems Collective Black (W)"; Pria — "Alder Systems Collective Black (M)", "Alder Systems Collective Black Fade (M)", "Alder Systems Collective Tortoise (M)", "Alder Systems Collective Clear (M)"; Back in Stock — "Alder Systems Collective Crystal Rose (W)", "Alder Systems Collective Silver (W)", "Alder Systems Collective White (W)", "Alder Systems Collective Bronze (W)".
- Testimoni nama saja — 20 nama pertama (semua "Verified Buyer"): Jennifer B., Jennifer, Robert F., Karen F., Mary B., James R., Donna M., Barbara W., Michael G., Sharon D., Richard C., George B., John A., Joseph H., David S., Patricia A., Edward C., Carol W., Dorothy W., Robert B. (carousel ~490 entri, lihat §12).
- Footer (listing-only): "Join the club", "For special offers and product updates!", "Enter your email", "Subscribe", "Currency", "US dollar $", "Instagram", "Facebook", "Customer Reviews", "Privacy Policy", "Terms and Conditions", "Return and Refund Policy", "Shipping", "Contact Us", "Reviews", "© 2026 Alder Systems Collective -- Times 4, LLC", tanda pembayaran American Express, Apple Pay, Bizum, Diners Club, Discover, Google Pay, Mastercard, PayPal, Satispay, Shop Pay, Visa; tidak ada email/tel/postal.
- Video/iframe listing: 0/0. Tombol "Play" untuk "Our Story" (video on demand, tidak diklik — panel berlabel).
- /pricing /about /blog /careers: halaman 404 (H1 "404 Page Not Found"). /contact: halaman error server polos yang berbeda, TIDAK ada H1.

## Struktur halaman
- `index.html` — beranda (announcement bar + header fixed + hero + produk Wanita + produk Pria + Back in Stock + benefits + Stop Buying + Our Story + Pinch to Fold + FAQ + Reviews + footer listing-only + fly-out + tombol Top).
- `pricing.html` — halaman 404 (H1 "404 Page Not Found" SEEN + "The page you were looking for does not exist." + "Continue shopping").
- `about.html` — halaman 404, identik dengan /pricing (H1 "404 Page Not Found" SEEN).
- `blog.html` — halaman 404, identik dengan /pricing (H1 "404 Page Not Found" SEEN).
- `contact.html` — halaman error server polos yang BERBEDA (TIDAK ada H1 + "Something went wrong." + H3 "What happened?" + H3 "What can I do?" + "Return to the previous page." + tanpa header/footer).
- `careers.html` — halaman 404, identik dengan /pricing (H1 "404 Page Not Found" SEEN).
- `style.css` — gaya (announcement bar; header sticky; fly-out fixed; panel video berlabel).
- `script.js` — catatan.

## Homepage
- Announcement bar + header fixed + hero (H1 kedua + "The SHARK TANK SALE Continues!" + "Back in Stock!" + "BUY WOMEN'S" / "BUY MEN'S" + "Check Availability" + catatan spinner) + produk Wanita (4) + produk Pria (4) + Back in Stock (4) + "Ultra-Durable" + "Award-Winning" + "Everyday Convenience" + "Secure and Comfortable" + "The Benefits of the Alder Systems Collective" + "Stop Buying Reading Glasses Over and Over Again" + "Check Availability" + "Our Story" (panel video) + "As Seen On" + "As Seen on Shark Tank" + "Pinch to Fold: The Only Glasses That Fold This Small" + "Frequently Asked Questions" (8 pertanyaan) + "Reviews from the Alder Systems Collective Community" (20 nama + catatan ~490 entri) + footer listing-only + fly-out + tombol "Top".
- Ringkasan: kacamata baca lipat yang dipakai di pergelangan tangan — dibangun sebagai ringkasan ("Ringkasan laporan: ...").

## Sub-halaman
- /pricing, /about, /blog, /careers: masing-masing halaman 404 (H1 "404 Page Not Found" SEEN + "The page you were looking for does not exist." + "Continue shopping").
- /contact: halaman error server polos yang berbeda (TIDAK ada H1 + "Something went wrong." + H3 "What happened?" + H3 "What can I do?" + "Return to the previous page." + tanpa header/footer).

## Media dan animasi — ringkasan
- Video: 0 di listing; 2 mentah (autoplay muted loop). Iframe: 0 di listing; 1 mentah (YouTube). Gambar: 70 `<img>` mentah.
- Gerakan: spinner titik berputar saat pertama dimuat, setelah reload, dan pada setiap navigasi 404; gambar hero berubah ke slide lain selama scrolling; "Everyday Convenience" / "Secure and Comfortable" slideshow/listbox; testimoni carousel. Tidak ada durasi yang dinyatakan.
- Loading: halaman putih kosong + spinner di tengah saat pertama dimuat, setelah reload, dan pada setiap navigasi 404 — jeda rendering; footer tidak terkonfirmasi secara visual.

## Warna dan tipografi (terukur dari terminal)
- Font: "Nunito Sans" (sans) + "Helvetica" + Arial.
- Warna: hitam #000; putih #fff; aksen teal #3dc0b8.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header sticky JS (.site-header--sticky position:fixed) | tidak berlaku (position:fixed pada .site-header--sticky, terverifikasi di CSS; header fixed teramati di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Preloader spinner 1,2s linear infinite (12 dot) | 1,2 detik (animation:spinner 1.2s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 3 | Hero-animate 4s cubic-bezier(.12,.63,.6,.74) forwards | 4 detik (animation:hero-animate 4s cubic-bezier(.12,.63,.6,.74) forwards, terverifikasi di CSS) | cubic-bezier(.12, .63, .6, .74) | Terverifikasi |
| 4 | Fade-in 2,5s cubic-bezier(.26,.54,.32,1) | 2,5 detik (animation:fade-in 2.5s cubic-bezier(.26,.54,.32,1) 0s forwards, terverifikasi di CSS) | cubic-bezier(.26, .54, .32, 1) | Terverifikasi |
| 5 | Marquee-left 6,6s linear infinite | 6,6 detik (animation:marquee-left 6.6s linear infinite forwards, terverifikasi di CSS) | linear | Terverifikasi |
| 6 | 2 `<video>` di HTML mentah (autoplay muted loop) vs 0 di listing | tidak berlaku (2 video autoplay muted loop playsinline, terverifikasi di HTML mentah) | tidak berlaku (autoplay tanpa easing) | Terverifikasi |
| 7 | Slideshow hero (slide berubah teramati, interval tidak terukur) | tidak tercatat (interval pergantian slide tidak terukur) | tidak tercatat | Belum terverifikasi |
| 8 | Carousel testimoni (teramati, interval tidak terukur) | tidak tercatat (interval carousel tidak terukur) | tidak tercatat | Belum terverifikasi |
| 9 | Fly-out fixed kanan bawah (jeda muncul tidak terukur) | tidak tercatat (jeda muncul fly-out tidak terukur; tidak ada aturan position di CSS yang diambil) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS dan inline) | tidak berlaku (tidak ada aturan motion terkurangi) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 14/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystemscollective.example — dicek terminal 29 Nov 2026, homepage 402.313 byte (Shopify; percobaan pertama halaman interstitial "Verifying your connection..." 7.773 byte, rc=18; retry dengan Referer OK), CSS 33 file (620.849 karakter; tema Shopify + Judge.me + Opinew + preorder) + 30 blok inline `<style>` (23.594 karakter).
- Font: "Nunito Sans" + "Helvetica" + Arial.
- Warna token: hitam #000; putih #fff; aksen teal #3dc0b8.
- Elemen utama: `header.site-header { position:absolute; left:0; top:30px }`; `.site-header--sticky { position:fixed; left:0; right:0; top:0; transform:translate3d(0,-100%,0); z-index:20 }`; `.eyewris-preloader { position:fixed; z-index:9999999999 }` + spinner 12 dot (animation:spinner 1.2s linear infinite, delay 0s s.d. -1.1s); H1 mentah ×2 (sama dengan listing); video mentah 2 (keduanya autoplay muted loop playsinline); iframe mentah 1 (YouTube _Vp8Gk6Cbbk); img mentah 70; literal "USD" ×15 di HTML mentah (konfigurasi Shopify, bukan teks terlihat).
- Durasi & easing: hero-animate 4s cubic-bezier(.12,.63,.6,.74) forwards; hero-animate-out .5s linear; fade-in .5s/.6s ease, 2.5s cubic-bezier(.26,.54,.32,1); fade-in-bg 1.5s; marquee-left 6.6s linear infinite; placeholder-shimmer 1.3s linear infinite; progressBar 1.35s/4.6s linear infinite; pulse-fade .3s/.4s linear infinite; spin 1s linear infinite; shopify-rotator 1.4s linear infinite; shopify-dash 1.4s ease-in-out infinite; scroll_down 1.5s linear .1s infinite; cart-rise-up .35s; rise-up .5s; jdgm-spin 0.8s linear; keyframes 30; easing tersering linear ×80, ease ×45, cubic-bezier(.165,.84,.44,1) ×42.
- Layout & mobile: container max-width 1280px, padding samping 16px.
- Yang BELUM TERAMATI: interval slideshow hero dan carousel testimoni; jeda muncul fly-out; tidak ada prefers-reduced-motion di CSS.
