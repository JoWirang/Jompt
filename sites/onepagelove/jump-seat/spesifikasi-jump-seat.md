# Spesifikasi — Ridgeline 90 (batch 225, #1123)

Situs: https://ridgeline90.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: hero navy gelap, logo lime "Ridgeline 90" kiri atas + tombol putih "Download" kanan atas; nav "Home", "How it works", "Why fans love it", "FAQ", "Download"; H1 "First-class seats for less." ("for less." warna lime) + sub-copy + tombol "Download on the App Store", "Get it on Google Play", "See how it works"; rating "4.8 ★★★★★ 12K+ reviews"; kanan foto kursi kabin premium dengan penumpang; strip lime "As featured in" (CNN, Forbes, TIME, The New York Times, TechCrunch, VOGUE).
- H2 (10): "HOW IT WORKS" (listing-only), "Real fans upgrade in real time", "As seen in" (listing-only), "How much is a better Ridgeline 90 worth to you?", "No matter where you fly, there's a better Ridgeline 90.", "What our users say", "The latest from Ridgeline 90", "Why fans love Ridgeline 90", "Frequently asked questions", "Ready to upgrade your next flight?". H3: 3 langkah, 5 heading testimoni (listing-only), 3 artikel blog.
- Harga kursi: Economy $249, Premium Economy $449, Business $849, First $1,249; slider $120/$150/$210/$500; rute NY→LA $149, NY→Miami $99, SF→Tokyo $299, LA→London $199, Chicago→Paris $229, NY→Dubai $349. Statistik: 500K+ travellers, 2,500+ upgrades, 40% savings, "Save up to 70%".
- Testimoni: nama saja Sarah M., James T., Emily R., Michael K., David L. + panel "quote text not verified".
- Footer email: hello@ridgeline90.example. TIDAK ADA nomor telepon dan alamat pos.
- Widget verifikasi Cloudflare ADA di listing ("Verifying..." / "Verification failed") — TIDAK terlihat sebagai panel pemblokir di screenshot dan TIDAK dibangun.
- /pricing, /about, /blog, /contact, /careers: semuanya halaman 404 putih polos yang sama (teks "404" kiri atas, H1 "Page not found", "The page you are looking for doesn't exist or has been moved."), tanpa header/nav/logo; tab title "404 - Page not found".
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah.

## §2 Struktur halaman
- `index.html` — homepage (header + hero + press strip + how it works + live bids + seen in + slider/harga + rute + testimoni + blog + why fans + FAQ + CTA + footer).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 polos (teks "404" + H1 "Page not found" + copy).
- `style.css`, `script.js` — gaya + FAQ toggle.

## §3 Homepage
- Header: logo "Ridgeline 90" (lime); "Home", "How it works", "Why fans love it", "FAQ", "Download"; tombol putih "Download".
- H1 "First-class seats for less." ("for less." warna lime).
- Sub-copy: "Bid on last-minute unsold premium seats and experience luxury travel without the luxury price."; tombol "Download on the App Store", "Get it on Google Play", "See how it works"; rating "4.8 ★★★★★ 12K+ reviews"; kanan foto kursi kabin premium dengan penumpang (panel berlabel).
- Strip lime "As featured in": CNN, Forbes, TIME, The New York Times, TechCrunch, VOGUE.
- H2 "HOW IT WORKS" (listing-only — PageDown melompat melewati section ini) + H3 "Step 1: Book your economy Ridgeline 90", "Step 2: Place a bid on premium seats", "Step 3: Win a premium upgrade"; ringkasan (pesan ekonomi, ajukan tawaran, menangkan upgrade).
- H2 "Real fans upgrade in real time" + label "Live Bids" + ringkasan (feed live-bid dengan rute, jumlah tawaran, aktivitas terbaru); rute + harga upgrade: "New York → Los Angeles $149", "New York → Miami $99", "San Francisco → Tokyo $299", "Los Angeles → London $199", "Chicago → Paris $229", "New York → Dubai $349"; "Explore", "Sign up".
- H2 "As seen in" (listing-only; strip pers "As featured in" SEEN).
- H2 "How much is a better Ridgeline 90 worth to you?" + slider "$120", "$150", "$210", "$500"; harga kursi "Economy $249", "Premium Economy $449", "Business $849", "First $1,249"; statistik "500K+ Happy travellers", "2,500+ Successful upgrades", "40% Average savings"; "Save up to 70% on premium seats".
- H2 "No matter where you fly, there's a better Ridgeline 90." + ringkasan (daftar rute dengan harga upgrade).
- H2 "What our users say" + 5 kartu testimoni (H3 listing-only) — nama saja: Sarah M., James T., Emily R., Michael K., David L. + panel "quote text not verified".
- H2 "The latest from Ridgeline 90" + H3 "Bidding smarter: tips to win premium seats for less", "Why airlines leave premium seats empty — and how you can benefit", "How to upgrade your next flight without breaking the bank" + ringkasan tiap artikel.
- H2 "Why fans love Ridgeline 90" + ringkasan (bidding real-time, akses eksklusif kursi premium, pemesanan mulus).
- H2 "Frequently asked questions" + 6 pertanyaan (jawaban tidak dikutip verbatim — ringkasan topik: legalitas, cakupan maskapai, penerimaan tawaran, pembatalan, tawaran gagal, cara memulai): "Is bidding on Ridgeline 90 upgrades legal?", "Do I need a specific airline to use Ridgeline 90?", "How do I know if my bid was accepted?", "Can I cancel my bid after placing it?", "What happens if my bid is not accepted?", "How do I get started with Ridgeline 90?"; "Subscribe".
- H2 "Ready to upgrade your next flight?" + tombol download.
- Footer: "Ridgeline 90"; tautan "Home", "How it works", "Why fans love it", "FAQ", "Download", "About Us", "Careers", "Contact", "Press", "Privacy Policy", "Terms of Service", "Cookie Policy", "Instagram", "Twitter", "Facebook", "LinkedIn"; email "hello@ridgeline90.example"; "JumpSeat© 2025". TIDAK ADA nomor telepon dan alamat pos.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: halaman 404 putih polos yang sama — tanpa header, navigasi, logo, atau konten situs di bagian atas; teks "404" kiri atas, H1 "Page not found", copy "The page you are looking for doesn't exist or has been moved." Tab title "404 - Page not found" di kelima halaman.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah (widget Cloudflare hanya di listing, bukan iframe). Gambar mentah: 20 `<img>`.
- Animasi terukur (terminal): 1 @ridgeline90 (spin); animation 0,8 detik linear infinite spin; transisi all 0,3 detik / background-color 0,1 detik, color 0,1 detik / opacity 0,35 detik (easing tidak dinyatakan di CSS); GSAP + ScrollTrigger (data-w-id ×42, JS-driven); TIDAK ADA elemen loader di HTML mentah.
- Gerakan teramati (browser): tidak ada gerakan/animasi yang bisa dikonfirmasi dari screenshot; live-bid feed dan bid slider statis di screenshot; durasi tidak dinyatakan.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Nohemi", "Product Sans", Arial/Helvetica.
- Warna: navy #0a1633; lime #c6f135.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

## §7 Animasi — ringkasan
- Keyframes: spin (1).
- Deklarasi animation: 0,8 detik linear infinite spin.
- Transisi: all 0,3 detik; background-color 0,1 detik, color 0,1 detik; opacity 0,35 detik; easing tidak dinyatakan di CSS.
- GSAP + ScrollTrigger ADA di HTML (data-w-id ×42) — animasi JS-driven.
- Loader: TIDAK ADA di HTML mentah.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi spin | 0,8 detik | linear | Terverifikasi |
| 2 | GSAP + ScrollTrigger (data-w-id ×42, JS-driven) | tidak tercatat (GSAP JS-driven) | tidak tercatat (GSAP JS-driven) | Terverifikasi |
| 3 | Transisi default (all) | 0,3 detik | tidak dinyatakan | Terverifikasi |
| 4 | Transisi background-color / color | 0,1 detik | tidak dinyatakan | Terverifikasi |
| 5 | Transisi opacity | 0,35 detik | tidak dinyatakan | Terverifikasi |
| 6 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 7 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | 20 `<img>` di HTML mentah | 20 `<img>` di HTML mentah | 20 `<img>` di HTML mentah | Terverifikasi |
| 10 | Tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 13/20.

## §9 Media
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 20 `<img>`.

## §10 Testimoni
- Nama saja (tanpa teks kutipan): Sarah M., James T., Emily R., Michael K., David L. + panel "quote text not verified". Teks testimoni tidak dikutip.

## §11 Harga
- Kursi: "Economy $249", "Premium Economy $449", "Business $849", "First $1,249". Slider: "$120", "$150", "$210", "$500". Rute: "New York → Los Angeles $149", "New York → Miami $99", "San Francisco → Tokyo $299", "Los Angeles → London $199", "Chicago → Paris $229", "New York → Dubai $349". Ditulis apa adanya dengan simbol "$".

## §12 Catatan dan perbedaan
- **Raw vs browser — H1:** H1 mentah hanya "Don’t just" (satu elemen h1; hero H1 terbelah di beberapa kotak h1-box dengan transform Webflow) — BERBEDA dari H1 browser "First-class seats for less."; "First-class" dan "for less" TIDAK ADA di HTML mentah. Build memakai H1 sesuai browser; menunggu verifikasi Moy.
- **Raw vs browser — heading:** H2 mentah ×9 ("Real fans upgrade", "in real time", "How JumpSeat Works", "Tap to upgrade.", "Move Instantly.", "Why Fans", "Love JumpSeat", "FAQ", "Sign Upto Get on TheUpgrade List") dan H3 mentah ×6 ("Opt In", "Browse upgrade options immediately", "Get alerts when better seats open up", "Premium Ridgeline 90 at a fraction of the price", "Real-time upgrades as the event unfolds", "Make your night unforgettable") — BERBEDA dari heading listing browser. Build memakai heading sesuai browser; menunggu verifikasi Moy.
- **Cloudflare:** widget verifikasi Cloudflare ADA di listing ("Verifying..." / "Verification failed") — tidak terlihat sebagai panel pemblokir dan tidak dibangun, sesuai aturan widget page-data.
- **Raw HTML (terminal):** homepage 45.779 byte (Webflow, last published 25 Sep 2025); H1 ×1; H2 ×9; H3 ×6; 0 `<video>`; 0 `<iframe>`; 20 `<img>`; CSS 1 file (73.798 karakter) + 4 blok `<style>` inline (4.722 karakter); TIDAK ADA elemen loader; GSAP + ScrollTrigger.
- **Tab title:** homepage "Ridgeline 90"; /pricing, /about, /blog, /contact, /careers "404 - Page not found".
- **§8A counts:** V=10, B=0, X=0. Filled: 13/20.
