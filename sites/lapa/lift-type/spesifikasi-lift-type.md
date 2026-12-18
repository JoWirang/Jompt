# SPESIFIKASI REPLIKA — Solstice Works 45 (#788, Lapa, batch 158)

## 1. IDENTITAS
- Situs: Solstice Works 45 — https://solsticeworks45.example
- Nomor: #788 (fase 2 Lapa)
- Folder: `lapa/lift-type/`
- Judul tab homepage: "Solstice Works 45 — A french digital type foundry"

## 2. RINGKASAN
Solstice Works 45 adalah foundry tipografi digital Prancis (Shopify). Homepage: TIDAK ADA H1 di halaman mana pun — headline besar adalah display text, bukan H1. Grid 18 typeface, masing-masing "From €60". /pricing, /about, /blog, /careers 404 bermerek; /contact 404 TIDAK bermerek (halaman error polos berbeda). TIDAK ADA cookie dialog, TIDAK ADA video/iframe.

## 3. STRUKTUR NAVIGASI
- Header/menu: "Solstice Works 45", "Typefaces", "Custom", "In use", "About", "License", "All fonts".

## 4. WARNA & TIPOGRAFI
- Warna (terminal): #fff, #000, #f6efe4 (krem), #ffd624 (kuning), #9ca3af, #444, #888, #dedede, #DFDFDF, #ECECEC, #ccc, #1A1A1A, #1d1d1d, #666, #007aff.
- Font (terminal): "Dwight", "DwightCondensed" (sans-serif/serif fallback).
- Ukuran teks tersering (terminal): 30px (5×), 16px (4×), 22px (4×), 60px (4×), 100px (3×), 195px (3×), 10px, 12px, 18px, 20px, 40px, 1.875rem, 1.25rem, 6.25rem. Breakpoint: 640 / 768 / 1024 / 1280 / 1536 / 2000 px. prefers-reduced-motion: 1 aturan.
- Transisi/durasi (terminal): duration-200/300/500 ada di CSS; transition-duration .15s (5×), .2s, .3s, .5s, 0s; easing tersering ease (8×), lalu ease-out (2×), ease-in-out (2×), cubic-bezier(.17,.67,.37,1.12), (.25,.4,.55,1.6), (.25,0,0,1).
- Grid (terminal): grid-cols-1/2, md:grid-cols-2/3/4, lg:grid-cols-2, xl:grid-cols-3. Max-w: 250px, 400px, full.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: display text "Solstice Works 45© IS A FRENCH DIGITAL TYPE FOUNDRY" (BUKAN H1); intro "We design & sell retail and custom typefaces with a french touch."
2. "FONTS INDEX" (H3): grid 18 typeface, masing-masing "From €60" — "Ace", "Aerobik", "Baste", "Dwight", "Ginka", "Gustavo", "Kaio", "Melun", "Mint Display", "Mint Grotesk", "Ocalie", "Parade", "Plage", "Raïm", "Sans Plomb", "Spinelo", "Tartuffo", "Vroum Gti".
3. "Gustavo" (H2): "From chunky display to a more text oriented cut, Gustavo is a friendly grotesque full of surprises." Tombol "Get Gustavo" dan "Try it".
4. "CUSTOM FONTS" (H2): "Want your own font?", "Let's talk about it →".
5. "IN USE" (H2): contoh "A very french trip", "La cuisine de Marie", "Tasty stuff - Ginka", "Parade - Le Club", "The new way to travel - Dwight", "Vroom - A retro-futurist ride".
6. Newsletter "Solstice Works 45'S NEWSLETTER": field "Your email", "S'inscrire" / "Subscribe", "I accept the privacy policy".
7. Footer "GENERAL" (H3) + "LET'S TALK!" (H3): "© Solstice Works 45 2025", "Terms of sales", "Privacy policy", "hello@solsticeworks45.example", link "Instagram", "Twitter / X", "Behance", "Facebook", "Twitch".

## 6. HARGA & STATISTIK
- Harga: "From €60" untuk masing-masing dari 18 typeface. TIDAK ADA harga lain. TIDAK ADA statistik. Kode mata uang: euro (€) ditulis apa adanya.

## 7. DETAIL HOMEPAGE
- H1: TIDAK ADA di halaman mana pun. H2: "Gustavo", "CUSTOM FONTS", "IN USE". H3: "FONTS INDEX", "GENERAL", "LET'S TALK!".
- Loading: hero area besar di bawah header blank putih saat load pertama; browser melaporkan 1 gambar pending (1904 × 839 px) dengan loading belum selesai saat sampling. Setelah reload, headline hero terlihat dan image check melaporkan 1 decoded, 0 pending. Saat scroll, 1 gambar pending (208 × 0 px) berulang kali dilaporkan di dekat bawah viewport di section tengah/bawah; 0 gambar unavailable di seluruh scroll. Di footer, check melaporkan gambar ter-decode dan 0 pending.
- Swiper: 415 hit "swiper" di HTML mentah; konfigurasi carousel ".home-listing .swiper": loop true, effect fade + crossFade, speed 100ms, autoplay delay 100ms, disableOnInteraction false.
- Animasi: TIDAK ADA video, autoplay, gerakan carousel, atau animasi/gerakan jelas lain yang teramati. Konten hanya muncul saat halaman di-scroll. Satu-satunya perubahan tampilan adalah hero blank saat load pertama dan terlihat setelah reload; apakah itu loading atau efek entrance tidak dapat dipastikan dari observasi saja.
- Cookie dialog: TIDAK ADA di halaman mana pun. Video/iframe: TIDAK ADA yang teramati.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Swiper autoplay | autoplay delay 100ms, speed 100ms, loop, fade + crossFade (konfigurasi Swiper di HTML mentah) | fade (crossFade) | terverifikasi |
| 2 | Swiper preloader spin | 1s linear infinite (animation: swiper-preloader-spin di CSS) | linear | terverifikasi |
| 3 | Spinner Shopify (platform) | 1s linear infinite (animation: spin di CSS) | linear | terverifikasi |
| 4 | Shopify dash / rotator (platform) | 1.4s ease-in-out infinite (shopify-dash); 1.4s linear infinite (shopify-rotator) | ease-in-out / linear | terverifikasi |
| 5 | Skeleton loading Shopify (platform) | 4s ease infinite (acceleratedCheckoutLoadingSkeleton; var --shopify-accelerated-checkout-skeleton-animation-duration, 4s) | ease | terverifikasi |
| 6 | Duration classes | duration-200/300/500 ada di CSS | ease (tersering di CSS, 8×) | terverifikasi |
| 7 | Gambar hero pending | 1 gambar pending 1904 × 839 px di load pertama; setelah reload 1 decoded, 0 pending (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Loader | 25 hit "loader" di HTML mentah (skrip modul Shopify); tidak ada elemen loader teramati di browser | tidak tercatat | terverifikasi |
| 9 | Video | 0 &lt;video&gt; di HTML mentah | tidak tercatat | terverifikasi |
| 10 | Cookie | 8 hit "cookie" di HTML mentah (skrip Shopify, document.cookie); tidak ada dialog cookie teramati di browser | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Grid typeface (18 kartu, masing-masing "From €60").
- Carousel Swiper (loop, fade, autoplay 100ms) — dibangun sebagai panel berlabel + daftar slide, tanpa autoplay sungguhan.
- Newsletter (field email + "S'inscrire" / "Subscribe" + "I accept the privacy policy") — form TIDAK diisi; dibangun sebagai tampilan saja.
- TIDAK ADA cookie dialog, TIDAK ADA video.

## 9. SUBPAGE
- /pricing — 404 bermerek. TIDAK ADA H1/H2. Copy: "Page not found (404).", tombol "Back to home", ilustrasi kecil huruf "L" terbalik berlengan dan berwajah (dibangun sebagai panel berlabel). Header normal dan footer/newsletter tetap ada. BUKAN halaman pricing.
- /about — 404 identik dengan /pricing. TIDAK ADA H1/H2.
- /blog — 404 identik dengan /pricing dan /about. TIDAK ADA H1/H2.
- /contact — 404 TIDAK BERMEREK, berbeda dari tiga 404 lainnya. TIDAK ADA H1/H2. Copy: "Something went wrong.", "What happened?", "404 Not Found", "What can I do?", "Return to the previous page." TIDAK ADA header, navigasi, newsletter, atau footer Solstice Works 45. BUKAN halaman contact.
- /careers — 404 identik dengan /pricing, /about, /blog. TIDAK ADA H1/H2.

## 10. FOOTER
- Lihat §5 butir 7.

## 11. ALUR PENGGUNA
- Hero → Fonts Index → Gustavo → Custom Fonts → In Use → Newsletter → footer. Semua 5 sub-halaman → 404 (4 bermerek, 1 tidak bermerek).

## 12. YANG BELUM PASTI
- 0 H1 di HTML mentah; 0 H1 di observasi browser — konsisten. TIDAK ADA H1 yang dibangun di halaman mana pun.
- 0 &lt;video&gt; / 0 &lt;iframe&gt; di HTML mentah. "cookie" 8× dan "loader" 25× semuanya di skrip Shopify — TIDAK ADA dialog cookie atau elemen loader yang terlihat.
- Marquee: hanya variabel utilitas Tailwind (--marqueeSizeMobile/Tablet/Desktop) di CSS; TIDAK ADA animasi marquee dan TIDAK ADA marquee yang teramati di browser.
- H1 counts: 0/0/0/0/0/0 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 16.
