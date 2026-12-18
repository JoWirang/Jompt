# Prompt Final — Northbound Prime (batch 240, #1196)

Situs: https://northboundprime.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://northboundprime.example — tanpa redirect — judul "Northbound Prime: top-rated web development company".
- Banner cookie "We value your privacy" fixed kiri bawah di SEMUA halaman, tidak pernah ditutup, menutupi konten; tombol "Customise", "Reject All", "Accept All"; "Powered by CookieYes".
- Preloader hitam "Northbound Prime® / SINCE 2006" dengan counter % (0→100) di pemuatan pertama, reload, dan setiap navigasi sub-halaman.
- Header fixed: logo Northbound Prime, "SERVICES", "INDUSTRIES", "TECHNOLOGIES", "PROJECTS", "CONTACT US", "Menu".
- H1 "Home" listing-only, TIDAK PERNAH terlihat; judul dominan visual H2 "We Care to Deliver Useful Software" (SEEN). TIDAK ADA harga di mana pun. Footer: "Northbound Prime Sp. z o.o.", "Al. Jerozolimskie 94", "00-807 Warszawa", "Poland", "VAT-ID: PL7010440690". Video/iframe tidak terhitung di listing; 1 video, 0 iframe di HTML mentah.
- /pricing /contact /careers 404 (H1 "Page not Found" — /pricing + /careers listing-only, /contact SEEN); /about → /about-us H1 "About Us" SEEN; /blog → /resources H1 "Resources" SEEN.

## Struktur halaman
- `index.html` — homepage (header fixed + preloader + wordmark "Northbound Prime" + band ungu + H1 "Home" listing-only + "What We Do" + proyek + "Our Tech Stack" + "Core Industries" + "In Numbers" + "Our Achievements" + testimoni + footer ungu + banner cookie).
- `pricing.html` — halaman 404 (H1 "Page not Found" listing-only; tombol "BACK TO HOME PAGE").
- `about.html` — /about-us (H1 "About Us" SEEN; foto empat orang di meja di kantor; "The DNA" / values).
- `blog.html` — /resources (H1 "Resources" SEEN; filter "SECTIONS: ALL ARTICLES", "AUDIENCE", "TAG"; artikel pertama tentang headless Magento).
- `contact.html` — halaman 404 (H1 "Page not Found" SEEN; "Error 404"; tombol "BACK TO HOME PAGE").
- `careers.html` — halaman 404 (H1 "Page not Found" listing-only; tautan "Back to Home page").
- `style.css` — gaya (ungu merek #641aee, kuning merek #d5cc86; Helvetica Now Pro Display + Suisse Intl Mono).
- `script.js` — catatan + banner cookie sengaja tidak ditutup.

## Homepage
- Header fixed + panel preloader berlabel + wordmark "Northbound Prime" hitam besar + band ungu (H2 "We Care to Deliver Useful Software" + "GET IN TOUCH →") + panel foto berlabel (tangan memegang tablet menampilkan X) + "ABOUT Northbound Prime" + pengantar "We're Northbound Prime. We build useful software, modernize systems, and apply AI responsibly for businesses worldwide." + "SCROLL DOWN" + panel video berlabel + "What We Do" (7 layanan) + proyek/studi kasus + klien + "What's Your Next Move?" (dua kali) + "Our Tech Stack" (09) + "Core Industries" (06) + "In Numbers" + "Our Achievements" (08) + "Our Clients Say It Best" (nama testimoni saja + panel catatan "quote text not verified") + footer ungu lengkap + banner cookie fixed kiri bawah.
- Ringkasan: Northbound Prime adalah perusahaan software yang membangun software berguna, memodernisasi sistem lama, dan menerapkan AI secara bertanggung jawab untuk bisnis di seluruh dunia.

## Sub-halaman
- /pricing: H1 "Page not Found" listing-only + "Back to Home page" + panel catatan (area putih kosong).
- /about: H1 "About Us" SEEN + panel foto berlabel + pengantar yang sama + "The DNA" / values.
- /blog: H1 "Resources" SEEN + filter + catatan artikel headless Magento.
- /contact: "Error 404" + band hitam dengan H1 "Page not Found" SEEN + tombol "BACK TO HOME PAGE".
- /careers: H1 "Page not Found" listing-only + "Back to Home page" + panel catatan.

## Media dan animasi — ringkasan
- Video: tidak terhitung di listing; 1 mentah (polcode_main_formatted_71dbd6159b.mp4) — dibangun sebagai panel berlabel. Iframe: tidak terhitung di listing; 0 mentah. Gambar: 265 `<img>` mentah.
- Animasi teramati browser: persentase preloader naik; header/konten memudar masuk setelah preloader 100%; salinan About terdistorsi di tengah animasi; bentuk X 3D kaca di In Numbers berubah posisi antar scroll; kartu Achievements dan testimoni berubah antar scroll (karusel drag). Sembilan langkah scroll pertama seluruhnya hitam.

## Warna dan tipografi (terukur dari terminal)
- Token: ungu merek #641aee, kuning merek #d5cc86, ungu-400 #7a669e, hitam merek #100f10, putih #fff. Font: Helvetica Now Pro Display (fontPrimary) + Suisse Intl Mono (fontMono).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Preloader hitam + counter % (0→100) | tidak tercatat (preloader tidak ada di HTML mentah; durasi penghitungan tidak terukur di browser) | tidak tercatat | Belum terverifikasi |
| 2 | Header tetap di atas (position:fixed) | 0,9 detik (header transition duration 900ms, terverifikasi di HTML mentah) | cubic-bezier(0.16,1,0.3,1) (terverifikasi di HTML mentah) | Terverifikasi |
| 3 | Banner cookie tetap kiri bawah | tidak tercatat (widget CookieYes, tidak ada di HTML mentah; tidak ada aturan position untuk panel di CSS situs) | tidak tercatat | Belum terverifikasi |
| 4 | 1 `<video>` di HTML mentah (polcode_main_formatted_71dbd6159b.mp4) | 0,3 detik (transition-opacity duration-300 pada elemen video, terverifikasi di HTML mentah) | tidak tercatat | Terverifikasi |
| 5 | Marquee logo klien (clientMarquee) | 30 detik (var(--animate-marquee): clientMarquee 30s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 6 | Bentuk X 3D kaca di In Numbers berubah posisi antar scroll | tidak tercatat (gerakan teramati tanpa durasi; tidak ada aturan terukur yang terikat pada elemen ini di CSS) | tidak tercatat | Belum terverifikasi |
| 7 | Karusel Achievements + testimoni (drag horizontal) | tidak tercatat (perubahan antar scroll tanpa interval terukur) | tidak tercatat | Belum terverifikasi |
| 8 | Konten memudar/masuk (scale-in, card-reveal-in, slide-in-up, fade-in-scale) | 1,5 detik / 1,7 detik / 0,6 detik / 0,5 detik (terverifikasi di CSS) | cubic-bezier(.22,.61,.36,1) (var(--ease-out), terverifikasi di CSS) | Terverifikasi |
| 9 | Transisi umum (tersering di CSS) | 0,3 detik (background-color .3s ease-in-out, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 10 | prefers-reduced-motion di CSS | ADA (24 penyebutan di CSS, 18 aturan reduce) | tidak berlaku (animasi hanya saat motion diizinkan) | Terverifikasi |

§8A counts: V=6, B=4, X=0. Filled: 11/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northboundprime.example — dicek terminal 29 Nov 2026, homepage 1.641.417 byte, CSS 3 file, total 221.421 karakter.
- Font: Helvetica Now Pro Display (fontPrimary; woff2 HelveticaNowProDisplayMedium/Regular) + Suisse Intl Mono (fontMono; woff2 SuisseIntlMono_Regular).
- Warna token: --color-brand-purple #641aee; --color-brand-yellow #d5cc86; --color-brand-purple-400 #7a669e; --color-brand-black #100f10; --color-brand-white #fff.
- Elemen utama: header `<header class="fixed inset-x-0 top-0 z-8 h-header w-full transition-[transform,opacity,color] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] …">` + `.fixed{position:fixed}` di CSS; H1 mentah ×1 `<h1 class="sr-only">Home</h1>`; video mentah ×1 polcode_main_formatted_71dbd6159b.mp4 (playsInline, preload metadata, transition-opacity duration-300, opacity-0); iframe mentah 0; img mentah 265.
- Durasi & easing: marquee clientMarquee 30s linear infinite (var(--animate-marquee)); rotation 1s linear infinite; mulShdSpin 1.3s linear infinite; pin-bounce .7s ease-out both; pin-jump 2s ease-in-out infinite; scroll-arrow 2.4s cubic-bezier(.4,0,.2,1) infinite; scale-in 1.5s var(--ease-out); scale-in-soft 1.7s var(--ease-out); card-reveal-in .6s var(--ease-out); slide-in-up .5s var(--ease-out); fade-in-scale .5s var(--ease-out); slideDown/slideUp .45s var(--ease-in-out); shake .5s ease-in; arrow-advance .3s ease-in-out; menu-bar .45s/.55s linear; slot-swap .5s/.85s var(--ease-out); badge .35s/.3s var(--ease-out); collapsible .3s/.4s var(--ease-out); row .45s/.5s var(--ease-out); transisi background-color .3s ease-in-out (tersering), opacity .5s ease-out, transform 1.4s cubic-bezier(.22,1,.36,1); --ease-out: cubic-bezier(.22,.61,.36,1); --ease-in-out: cubic-bezier(.65,.05,.36,1).
- Layout & mobile: breakpoint @northboundprime (min-width:768px) 19×, (min-width:1440px) 7×, (min-width:1366px) 7×, (min-width:1024px) 4×, (min-width:1280px) 3×; radius tersering 2.6rem; prefers-reduced-motion ADA (24 penyebutan, 18 aturan reduce).
- Yang BELUM TERAMATI: banner cookie (widget CookieYes) tidak ada di HTML mentah dan tidak ada aturan position-nya di CSS situs; teks preloader "Northbound Prime®" / "SINCE 2006" tidak ada di HTML mentah (di-render JS); durasi penghitungan counter % preloader tidak terukur.

## GENERATION PROMPT
Bangun replika statis Northbound Prime dari prompt-final ini: 6 halaman HTML + style.css + script.js sesuai struktur di atas. Tulis semua copy dari teks di atas. Jangan mengarang teks testimoni — bangun panel catatan "quote text not verified" dengan nama saja. Jangan membangun `<h1>` visual selain H1 "Home" listing-only (class sr-only) di homepage. Banner cookie fixed kiri bawah dan tidak pernah ditutup. Preloader sebagai panel berlabel, bukan overlay pemblokir. Video sebagai panel berlabel, bukan elemen `<video>`. Marker "b240-base" tepat 1× di style.css. Tanpa `<img>`, tanpa `<video>`, tanpa inline `<script>`.
