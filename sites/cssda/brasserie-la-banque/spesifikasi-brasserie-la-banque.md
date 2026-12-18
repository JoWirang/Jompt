# Spesifikasi — Velora 33 (batch 231, #1155)

Situs: https://velora33.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 — OK (parsial).

## §1 Ringkasan
- Homepage: TIDAK ada panel pemblokir apa pun. Header hijau gelap: logo script "La Velora 33" + "Velora 33"; nav "HOURS & LOCATION", "BAR VAUTÉ", "GALLERY", "MENUS", "ABOUT", "EVENTS AND PRIVATE DINING" + tombol emas "RESERVATIONS".
- Hero: foto ruang makan + H1 SEEN "Historic Charleston's neighborhood Velora 33" + tombol krem "RESERVE".
- H1 kedua "Home" listing-only (dibangun sekali sebagai H1 di dalam panel catatan listing-only, bukan H1 terlihat).
- H3 kutipan pers SEEN: "THE 22 BEST PLACES TO GO IN 2022" (Conde Nast Traveler), "THE NEW SOUTHERN RESTAURANTS TO KNOW" (Elle Decor) — nama saja, teks kutipan TIDAK dikutip.
- H2 SEEN: "Our Menus", "About", "Bar Vauté", "Private Events", "Inspired by a classic French Velora 33 with an innovative raw bar".
- TANPA harga di mana pun. 2 nama testimoni saja (Conde Nast Traveler, Elle Decor).
- Footer TANPA email/telepon/alamat (hanya "Facebook", "Instagram", tautan "Charleston Private Dining & Events"/"Gift Cards"/"Press"/"Careers"/"Contact"/"Privacy"/"Accessibility", tombol "Email Signup", "Served with love by The Indigo Road", "powered by BentoBox").
- 0 video, 0 iframe di listing; mentah 1 iframe (GTM noscript tersembunyi). TIDAK ada gerakan.
- /pricing + /about 404 dengan auto-redirect ~3 detik ke homepage; /blog + /careers redirect LANGSUNG ke homepage tanpa halaman perantara; /contact REAL.

## §2 Struktur halaman
- `index.html` — homepage (header hijau gelap + hero foto + H1 SEEN + panel H1 "Home" listing-only + H3 kutipan pers + 5 H2 + footer; 2 H1).
- `pricing.html` — 404 dengan auto-redirect ~3 detik (H1 "Page Not Found" + teks + hitung mundur 3/2/1 + panel catatan redirect).
- `about.html` — 404 yang sama.
- `blog.html` — redirect langsung ke homepage: konten homepage + panel catatan redirect (2 H1).
- `contact.html` — REAL (H1 "Contact Us" SEEN + formulir Name/Phone/Email/Your Message + "Send" + "This site is protected by reCAPTCHA.").
- `careers.html` — redirect langsung ke homepage: konten homepage + panel catatan redirect (2 H1).
- `style.css` — gaya (putih, header/footer hijau gelap, tombol emas/krem).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Header: logo "La Velora 33" + "Velora 33"; nav HOURS & LOCATION/BAR VAUTÉ/GALLERY/MENUS/ABOUT/EVENTS AND PRIVATE DINING; tombol "RESERVATIONS".
- Hero: panel foto ruang makan; H1 "Historic Charleston's neighborhood Velora 33" SEEN; tombol "RESERVE".
- Panel catatan listing-only dengan H1 "Home".
- H3 "THE 22 BEST PLACES TO GO IN 2022" SEEN (Conde Nast Traveler); H3 "THE NEW SOUTHERN RESTAURANTS TO KNOW" SEEN (Elle Decor); panel catatan "quote text not verified".
- H2 "Our Menus" SEEN + ringkasan (mengundang pengunjung melihat apa lagi yang disajikan, menyebut steak frites) + tombol "Our Menu"; H2 "About" SEEN + ringkasan (restoran Prancis lingkungan di downtown Charleston bersejarah, SC) + tombol "Our Story"; H2 "Bar Vauté" SEEN + ringkasan (bar larut malam untuk camilan dan koktail buatan, untuk warga lokal dan pengunjung) + tombol "Learn More"; H2 "Private Events" SEEN + ringkasan (acara khusus kecil dan besar, hingga 90 orang, di venue lantai atas) + tombol "More Information"; H2 "Inspired by a classic French Velora 33 with an innovative raw bar" SEEN + ringkasan (diakhiri perpisahan singkat bahasa Prancis dan "See you soon.").
- Footer: "Facebook", "Instagram"; tautan; "Email Signup"; "Served with love by The Indigo Road"; "powered by BentoBox"; TANPA email/telepon/alamat.

## §4 Sub-halaman
- /pricing: 404 — H1 "Page Not Found"; teks "The page you were looking for was not found. You will be redirected to the homepage in 3 seconds..."; hitung mundur terlihat 2 detik lalu 1 detik. Tab title "Page Not Found".
- /about: 404 yang sama. Tab title "Page Not Found".
- /blog: redirect LANGSUNG ke homepage — konten homepage + panel catatan redirect. Tab title "Velora 33 | Classic French Velora 33 in Historic Downtown Charleston, SC".
- /contact: REAL — H1 "Contact Us" SEEN, di atas foto meja ruang makan; formulir kontak dengan kolom wajib "Name", "Phone", "Email", "Your Message" + tombol "Send"; "This site is protected by reCAPTCHA."; TANPA email/telepon/alamat di atas. Tab title "Contact | Velora 33 in Charleston, SC".
- /careers: redirect LANGSUNG ke homepage — konten homepage + panel catatan redirect. Tab title "Velora 33 | Classic French Velora 33 in Historic Downtown Charleston, SC".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 1 di HTML mentah (GTM noscript tersembunyi).
- Animasi teramati browser: TIDAK ada gerakan. Transisi terukur di CSS (lihat §8A).
- Loader: tidak ada elemen loader di HTML mentah (hanya string status JS + loading="eager").
- Header: posisi fixed hanya di aturan library/kondisional (`.site-header-desktop[data-header-sticky]{position:fixed;top:0}`) — tidak terverifikasi aktif di browser.

## §6 Warna dan tipografi (terukur dari terminal)
- Homepage 49.249 byte (49.244 karakter); raw H1 ×2 ("Home" + "Historic Charleston's neighborhood Velora 33" — cocok dengan listing); 0 video; 1 iframe (GTM noscript tersembunyi, 0 di listing); 3 img.
- CSS: Font Awesome CDN 102.217 byte + main getbento SCSS 202.497 byte.
- Font: Tenor Sans + Italiana + Helvetica Neue.
- Animasi: rotate 0.8s cubic-bezier(0.45, 0.05, 0.55, 0.95); fa-spin 1s steps(8); fa-spin 2s linear.
- Keyframes: fa-spin, rotate.
- Transisi: .2s/.3s/.8s/1s/1.3s ease; .8s cubic-bezier(0.19, 1, 0.22, 1); opacity .2s ease-in-out / .3s ease-in / .5s linear.
- `prefers-reduced-motion`: 0 aturan di CSS.
- Easing tersering: ease; cubic-bezier(0.45, 0.05, 0.55, 0.95); cubic-bezier(0.19, 1, 0.22, 1); steps(8); linear.

## §7 Animasi — ringkasan
- Keyframes: fa-spin, rotate.
- Durasi terukur: rotate 0.8s; fa-spin 1s steps(8); fa-spin 2s linear; transisi .8s ease-in-out; .8s cubic-bezier(0.19, 1, 0.22, 1); 1.3s ease.
- Loader: tidak ada elemen loader di HTML mentah.
- Header: posisi fixed hanya kondisional, tidak terverifikasi aktif.
- `prefers-reduced-motion`: tidak ada aturan di CSS.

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

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 1 di HTML mentah (GTM noscript tersembunyi). Gambar: 3 di HTML mentah.

## §10 Testimoni
- 2 nama testimoni saja (Conde Nast Traveler, Elle Decor) — teks kutipan TIDAK dikutip; panel catatan "quote text not verified".

## §11 Harga
- TANPA harga di mana pun di situs.

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage 49.249 byte; raw H1 ×2 ("Home" + "Historic Charleston's neighborhood Velora 33") — cocok dengan listing; 0 video; 1 iframe (GTM noscript tersembunyi, 0 di listing); 3 img. CSS: Font Awesome CDN 102.217 byte + main getbento SCSS 202.497 byte. Font: Tenor Sans + Italiana + Helvetica Neue. Keyframes: fa-spin, rotate. `prefers-reduced-motion`: 0 aturan.
- **Raw vs browser — video/iframe:** video 0 = 0; iframe 1 mentah (GTM noscript tersembunyi) vs 0 listing.
- **H1 "Home":** listing-only; dibangun sekali sebagai H1 di dalam panel catatan listing-only (index/blog/careers masing-masing 2 H1), bukan H1 terlihat.
- **Header:** aturan `position:fixed` hanya kondisional (`[data-header-sticky]`), tidak terverifikasi aktif di browser — tidak dihitung sebagai header tetap.
- **Tab title:** homepage, /blog, /careers "Velora 33 | Classic French Velora 33 in Historic Downtown Charleston, SC"; /pricing, /about "Page Not Found"; /contact "Contact | Velora 33 in Charleston, SC".
- **Redirect:** /pricing + /about 404 dengan auto-redirect ~3 detik ke homepage; /blog + /careers redirect langsung ke homepage.
- **§8A counts:** V=10, B=0, X=0. Filled: 18/20.
