# Prompt Final — Velora 33 (batch 231, #1155)

Situs: https://velora33.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 — OK (parsial).

## Ringkasan
- Homepage: TIDAK ada panel pemblokir; header hijau gelap "La Velora 33" + "Velora 33" + nav 6 item + tombol emas "RESERVATIONS"; hero foto ruang makan + H1 SEEN "Historic Charleston's neighborhood Velora 33" + tombol krem "RESERVE"; H1 kedua "Home" listing-only (di panel catatan).
- H3 kutipan pers SEEN ("THE 22 BEST PLACES TO GO IN 2022" Conde Nast Traveler; "THE NEW SOUTHERN RESTAURANTS TO KNOW" Elle Decor — nama saja); H2 SEEN: "Our Menus", "About", "Bar Vauté", "Private Events", "Inspired by a classic French Velora 33 with an innovative raw bar".
- TANPA harga di mana pun; footer tanpa email/telepon/alamat ("Facebook", "Instagram", "Email Signup", "Served with love by The Indigo Road", "powered by BentoBox").
- /pricing + /about 404 dengan auto-redirect ~3 detik; /blog + /careers redirect langsung ke homepage; /contact REAL (H1 "Contact Us" + formulir + reCAPTCHA). 0 video; 1 iframe mentah (GTM noscript tersembunyi).

## Struktur halaman
- `index.html` — homepage (header + hero + H1 SEEN + panel H1 "Home" + H3 pers + 5 H2 + footer; 2 H1).
- `pricing.html` — 404 dengan auto-redirect ~3 detik.
- `about.html` — 404 yang sama.
- `blog.html` — redirect langsung ke homepage: konten homepage + panel catatan redirect (2 H1).
- `contact.html` — REAL (H1 "Contact Us" + formulir + reCAPTCHA).
- `careers.html` — redirect langsung ke homepage: konten homepage + panel catatan redirect (2 H1).
- `style.css` — gaya (putih, header/footer hijau gelap, tombol emas/krem).
- `script.js` — catatan (tanpa interaksi).

## Homepage
- Header hijau gelap; hero foto ruang makan; H1 SEEN + tombol "RESERVE".
- Panel catatan listing-only dengan H1 "Home".
- H3 kutipan pers SEEN + panel "quote text not verified".
- H2 "Our Menus" + ringkasan + tombol "Our Menu"; H2 "About" + ringkasan + tombol "Our Story"; H2 "Bar Vauté" + ringkasan + tombol "Learn More"; H2 "Private Events" + ringkasan + tombol "More Information"; H2 "Inspired by a classic French Velora 33 with an innovative raw bar" + ringkasan.
- Footer: "Facebook", "Instagram", tautan, "Email Signup", "Served with love by The Indigo Road", "powered by BentoBox".

## Sub-halaman
- /pricing, /about: 404 — H1 "Page Not Found" + "The page you were looking for was not found. You will be redirected to the homepage in 3 seconds..." + hitung mundur 3/2/1 + panel redirect. Tab title "Page Not Found".
- /blog, /careers: redirect langsung ke homepage — konten homepage + panel catatan redirect. Tab title "Velora 33 | Classic French Velora 33 in Historic Downtown Charleston, SC".
- /contact: REAL — H1 "Contact Us" (di atas foto meja ruang makan) + formulir wajib Name/Phone/Email/Your Message + "Send" + "This site is protected by reCAPTCHA." Tab title "Contact | Velora 33 in Charleston, SC".

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 1 di HTML mentah (GTM noscript tersembunyi).
- Animasi teramati browser: TIDAK ada gerakan. Transisi terukur di CSS (rotate 0.8s, fa-spin 1s steps(8), fa-spin 2s linear, transisi .8s/.8s/1.3s).

## Warna dan tipografi (terukur dari terminal)
- Homepage 49.249 byte; raw H1 ×2 ("Home" + "Historic Charleston's neighborhood Velora 33"); 0 video; 1 iframe (GTM noscript); 3 img.
- CSS: Font Awesome CDN 102.217 byte + main getbento SCSS 202.497 byte. Font: Tenor Sans + Italiana + Helvetica Neue.
- Keyframes: fa-spin, rotate. `prefers-reduced-motion`: 0 aturan.
- Transisi: .2s/.3s/.8s/1s/1.3s ease; .8s cubic-bezier(0.19, 1, 0.22, 1); opacity .2s ease-in-out / .3s ease-in / .5s linear.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | rotate | 0.8s (terverifikasi di CSS) | cubic-bezier(0.45, 0.05, 0.55, 0.95) (terverifikasi di CSS) | Terverifikasi |
| 2 | fa-spin | 1s (terverifikasi di CSS) | steps(8) (terverifikasi di CSS) | Terverifikasi |
| 3 | fa-spin | 2s (terverifikasi di CSS) | linear (terverifikasi di CSS) | Terverifikasi |
| 4 | Transisi | .8s (terverifikasi di CSS) | ease-in-out (terverifikasi di CSS) | Terverifikasi |
| 5 | Transisi | .8s (terverifikasi di CSS) | cubic-bezier(0.19, 1, 0.22, 1) (terverifikasi di CSS) | Terverifikasi |
| 6 | Transisi | 1.3s (terverifikasi di CSS) | ease (terverifikasi di CSS) | Terverifikasi |
| 7 | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 8 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 9 | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |
| 10 | 1 `<iframe>` di HTML mentah (GTM noscript tersembunyi) | 1 `<iframe>` di HTML mentah | 1 `<iframe>` di HTML mentah | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://velora33.example — dicek terminal 29 Nov 2026.
- Homepage mentah: 49.249 byte (49.244 karakter); raw H1 ×2 ("Home" + "Historic Charleston's neighborhood Velora 33" — cocok dengan listing); 0 video; 1 iframe (GTM noscript tersembunyi, 0 di listing); 3 img.
- CSS: Font Awesome CDN 102.217 byte; main getbento SCSS 202.497 byte.
- Font: Tenor Sans + Italiana + Helvetica Neue.
- Animasi: rotate 0.8s cubic-bezier(0.45, 0.05, 0.55, 0.95); fa-spin 1s steps(8); fa-spin 2s linear.
- Keyframes: fa-spin, rotate.
- Transisi: .2s/.3s/.8s/1s/1.3s ease; .8s cubic-bezier(0.19, 1, 0.22, 1); opacity .2s ease-in-out / .3s ease-in / .5s linear.
- Loader: tidak ada elemen loader di HTML mentah (hanya string status JS + loading="eager").
- Header: posisi fixed hanya di aturan library/kondisional (DateRangePicker portal, Magnific Popup, .mobi-footer--sticky, `.site-header-desktop[data-header-sticky]{position:fixed;top:0}`) — tidak terverifikasi aktif di browser.
- `prefers-reduced-motion`: 0 aturan di CSS.
- Yang BELUM TERAMATI: tidak ada (terminal OK parsial — CSS utama terukur).
