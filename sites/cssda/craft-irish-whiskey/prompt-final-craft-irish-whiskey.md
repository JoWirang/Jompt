# Prompt Final — Cinder Works North (batch 250, #1249)

Situs: https://cinderworksnorth.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

**KANDIDAT PENGGANTIAN MENYELURUH** (age gate tidak pernah dilewati, semua konten di bawah hero listing-only, 4 dari 5 sub-halaman 404; nyatakan di spesifikasi + laporan-beda).

## Ringkasan
- Panel Age Verification layar penuh di SETIAP tampilan dan sub-halaman, tidak pernah dilewati, mengunci scroll: heading "Age Verification", "Are you old enough to buy alcohol?", tombol "ACCEPT & ENTER", teks cookie "This site uses cookies to offer you a better experience. I understand that by entering this site I agree to the Privacy Policy, Terms of Use and Cookies Policy".
- Widget LiveChat kanan bawah ("Ashley" / "Welcome to Cinder Works North. Is there a specific Cinder Works North you're interested in?" + "Hide greeting").
- Beranda awalnya layar hitam kosong ~10 detik; panel baru muncul setelah scroll pertama. Tekan Home: "the page did not navigate", tampilan tidak berubah. Footer TIDAK PERNAH tercapai secara visual.
- Beranda TANPA H1. Semua heading lain listing-only; hanya H2 "Age Verification" SEEN.
- Produk (listing-only): Cinder Works North "The Devil's Keep 2023 Edition" POA ABV 46.13% 70CL; "The Taoscán" tanpa harga ABV 48.53% 70CL; "The Brollach" SOLD OUT ABV 46.44% 70CL; "The Emerald Isle" POA ABV 48.5% 70CL "Only 7 bottles remaining"; "The Aodh" POA ABV 45.9% 70CL "Only 88 bottles remaining". Aksesori "The Érimón Glass Set", "The Perfect Serve Cinder Works North Experience Box", "The Obsidian Cinder Works North Stones", "The Obsidian Gemstone Ashtray" — tanpa harga.
- TANPA nama testimoni. Footer listing-only: "PREMIUM RARE Cinder Works North", "PRIVACY POLICY", "RETURNS & REFUND POLICY", "T&CS", "© 2026 THE CRAFT Cinder Works North DISTILLING CO. ALL RIGHTS RESERVED." — TANPA pos/tel/email di footer beranda.
- 0 `<video>`; 3 iframe ("An Introduction to The Cinder Works North Co." embed YouTube dengan tautan "Play", reCAPTCHA, widget LiveChat) — panel berlabel.
- /pricing /blog /careers: 404 (H1 "404 Not Found" listing-only + "Oops! That page can't be found" + H2 "Stay In Touch" + formulir subscribe). /about → /the-team/: 404 yang identik.
- /contact → /contact/: H1 "Contact" listing-only, H3 "SPEAK TO AN EXPERT", Dublin "20 Harcourt Street, Dublin, D02 PF99", hello@cinderworksnorth.example, "+353 (0) 1437 8570"; London "91 Peterborough Road, Parsons Green, SW6 3BU", hello@cinderworksnorth.example, "+44 (0)20 8077 3632"; tautan "SALES", "PARTNERSHIP"; form "ARRANGE A CALL" (Title, First Name, Last Name, Email, Telephone, Country default "United Kingdom", Ideal Date, Ideal Time "00:00 AM", tombol "ARRANGE A CALL"); lalu H2 "Stay In Touch".
- Heading Age Verification SEEN di screenshot sub-halaman tetapi TIDAK ada di listing halaman-halaman itu.

## Struktur halaman
- `index.html` — beranda (panel Age Verification fixed layar penuh + nav listing-only + carousel hero 4 slide listing-only + H2 "Discover the Art of Cinder Works North Excellence" + H2 "Our Whiskeys" (5 Cinder Works North) + H2 "Our Accessories" (4 aksesori) + H2 "Discover The Craft Of Our Luxury Cinder Works North" + 2 panel iframe berlabel + H2 "Stay In Touch" + footer listing-only + widget LiveChat fixed; TANPA H1; 0 video, 3 panel iframe berlabel).
- `pricing.html` — 404 (H1 "404 Not Found" listing-only + "Oops! That page can't be found" + H2 "Stay In Touch" + formulir subscribe + panel Age Verification).
- `about.html` — /the-team/: 404 yang identik (H1 "404 Not Found").
- `blog.html` — 404, identik dengan /pricing (H1 "404 Not Found").
- `contact.html` — H1 "Contact" listing-only + H3 "SPEAK TO AN EXPERT" + Dublin/London + form "ARRANGE A CALL" + H2 "Stay In Touch" + panel Age Verification.
- `careers.html` — 404, identik dengan /pricing (H1 "404 Not Found").
- `style.css` — gaya (panel age gate fixed; widget LiveChat fixed).
- `script.js` — catatan (tombol ACCEPT tidak menavigasi di replika).

## Homepage
- Panel Age Verification fixed layar penuh (H2 "Age Verification" + "Are you old enough to buy alcohol?" + "ACCEPT & ENTER" + teks cookie) + nav listing-only + panel catatan kandidat penggantian + 4 H3 hero (duplikat carousel) + H2 "Discover the Art of Cinder Works North Excellence" + H3 "The Brollach: A Legacy of Distinction" + H2 "Our Whiskeys" dengan 5 H2 Cinder Works North + H2 "Our Accessories" dengan 4 H2 aksesori + H2 "Discover The Craft Of Our Luxury Cinder Works North" + 2 panel iframe berlabel + H2 "Stay In Touch" + form subscribe + footer listing-only + widget LiveChat fixed.
- Beranda TANPA H1. 5 Cinder Works North dengan ABV/ketersediaan; aksesori tanpa harga. Tidak ada testimoni. 0 video, 3 panel iframe berlabel.

## Sub-halaman
- /pricing, /about, /blog, /careers: masing-masing 404 (H1 "404 Not Found" + "Oops! That page can't be found" + H2 "Stay In Touch" + form subscribe + panel Age Verification + widget LiveChat).
- /contact: H1 "Contact" + H3 "SPEAK TO AN EXPERT" + Dublin "20 Harcourt Street, Dublin, D02 PF99", hello@cinderworksnorth.example, "+353 (0) 1437 8570" + London "91 Peterborough Road, Parsons Green, SW6 3BU", hello@cinderworksnorth.example, "+44 (0)20 8077 3632" + "SALES" / "PARTNERSHIP" + form "ARRANGE A CALL" + H2 "Stay In Touch" + panel Age Verification.

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 3 di listing (YouTube + reCAPTCHA + LiveChat); 3 mentah (Vimeo 675491857 + GTM noscript ×2 — komposisi berbeda). Gambar: 27 `<img>` mentah; 4 decoded di listing.
- Gerakan: carousel hero 4 slide, tetapi tidak ada gerakan yang teramati (panel menutupi halaman); tidak ada durasi yang ditebak.
- Loading: layar hitam kosong awal ~10 detik (beranda) / 8 detik (sub-halaman).

## Warna dan tipografi (terukur dari terminal)
- Font: minion-pro (serif), neue-haas-unica (sans-serif).
- Warna: token warna spesifik tidak dicatat dari CSS Typekit (6.198 karakter).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Panel Age Verification fixed layar penuh, mengunci scroll (teramati, tanpa aturan CSS) | tidak tercatat (tetap menutupi halaman — teramati langsung, aturan position panel tidak ada di CSS) | tidak tercatat | Belum terverifikasi |
| 2 | Widget LiveChat fixed kanan bawah (teramati, tanpa aturan CSS) | tidak tercatat (muncul setelah scroll pertama — teramati langsung, aturan position tidak ada di CSS) | tidak tercatat | Belum terverifikasi |
| 3 | Layar hitam kosong awal sebelum konten muncul | ±10 detik (layar hitam kosong awal, teramati langsung) | tidak tercatat | Terverifikasi |
| 4 | Carousel hero 4 slide | tidak tercatat (auto-advance tidak diketahui, tidak ada gerakan teramati — panel menutupi halaman) | tidak tercatat | Belum terverifikasi |
| 5 | Transisi opacity 400ms | 0,4 detik (transition: opacity 400ms, terverifikasi di inline `<style>`) | tidak tercatat | Terverifikasi |
| 6 | Transisi none | tidak berlaku (transition: none!important, terverifikasi di inline `<style>`) | tidak berlaku (tidak ada transisi) | Terverifikasi |
| 7 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 8 | 3 iframe di listing dan 3 di HTML mentah | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 9 | Tidak ada keyframes di CSS | tidak berlaku (tidak ada @cinderworksnorth di CSS maupun inline `<style>`, terverifikasi) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS maupun inline `<style>`) | tidak berlaku (aturan motion terkurangi tidak ada) | Terverifikasi |

§8A counts: V=6, B=4, X=0. Filled: 10/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworksnorth.example — dicek terminal 29 Nov 2026, homepage 158.040 byte, CSS 1 file Typekit (6.198 karakter) + 14 blok inline `<style>` 15.049 karakter.
- Font: minion-pro (serif), neue-haas-unica (sans-serif).
- Elemen utama: H1 mentah ×1 = "Age Verification" (browser listing mengatakan TIDAK ADA H1 di beranda — §12); H2 mentah ×15; H3 mentah ×5; H4 mentah ×0; video mentah 0; iframe mentah 3 (Vimeo player 675491857 + GTM noscript ×2); img mentah 27; literal "USD" ×0.
- Durasi & easing: transisi hanya `transition: none!important` dan `transition: opacity 400ms` (di inline `<style>`); tidak ada keyframes, tidak ada animasi.
- Yang BELUM TERAMATI: aturan position panel Age Verification dan widget LiveChat (tidak ada `position:fixed` di CSS maupun inline `<style>`); durasi auto-advance carousel hero; durasi animasi lain yang tidak ada di CSS yang diambil.
