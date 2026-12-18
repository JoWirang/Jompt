# Spesifikasi — Ridgeline West (batch 230, #1146)

Situs: https://ridgelinewest.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: halaman hitam; wordmark putih "ridgelíne" kiri atas; nav vertikal bertumpuk kanan atas "ABOUT"/"SERVICES"/"PRODUCTS"/"EXPERIENCE"/"CONTACT"; logo "R" kecil kiri bawah; tombol "TAKE THE TOUR" tengah bawah; ikon "Play music" dan "Accessibility settings" kanan bawah; lencana vertikal putih "W. Nominee" di tepi kanan; bola wireframe besar / bentuk WebGL segitiga yang berputar di tengah-kanan, dengan garis cahaya berwarna samar.
- H1 SEEN: "We turn ambitious ideas into scalable digital products through strategy, engineering and research." Sub-copy listing-only: "From AI that writes like you to interfaces controlled by your thoughts."
- Banner cookie ada di setiap halaman, tidak ditutup: "Analytics and marketing cookies stay off unless you allow them." + tautan "Privacy policy" + tombol "Reject all" / "Accept all" / "Customize".
- Scroll sangat bertahap (hero WebGL panjang yang di-pin; beberapa PageDown sebelum bagian konten pertama muncul; teks hero memudar, bola wireframe memperbesar; layanan maju selangkah demi selangkah counter "01 / 08"–"08 / 08"; kartu produk menumpuk dan meluncur; experience bergeser horizontal counter "01 / 07"–"07 / 07"; teks scroll-reveal muncul baris demi baris dari abu-abu ke putih). Setelah footer tercapai, satu PageDown lagi kembali ke hero di atas, seolah tur dimulai ulang.
- Layanan 01–08: "AI & Applied Research", "Product Strategy", "Experience & Visual Design", "Design Engineering", "Web Applications", "Native Apps", "Data, AI & Integration", "Support & Optimisation".
- Produk: "Ridgeline West Studio" (IN DEVELOPMENT, "Manage your studio, from brief to launch."), "Templora.example" (BETA, "From voice to structure, instantly.", FREE), "ScribeSpec" (IN DEVELOPMENT, "Feedback that makes every draft stronger."). TANPA harga di mana pun.
- Experience 7 grup (Finance & Fintech, Media & Entertainment, Research & Education, Healthcare & Life Sciences, E-commerce & Retail, Sports & Leisure, Travel & Hospitality).
- Founder: H3 "Andreas Zoravel" sangat besar, bertumpuk dengan potret; ringkasan: lebih dari satu dekade memimpin tim dan membangun produk di a global software company, a national broadcaster, dan lainnya, 30+ proyek.
- Footer: H2 "Get in touch" listing-only; email raksasa "hello@ridgelinewest.example" + tombol "Copy email"; "TAKE THE TOUR AGAIN"; sosial INSTAGRAM/LINKEDIN/FACEBOOK tanpa handle; "©2026 Ridgeline West"; tautan TERMS/PRIVACY/COOKIES listing-only. TANPA telepon/alamat.
- /pricing, /about, /blog, /careers: 404 yang sama ("404" chrome raksasa + H1 "This page doesn’t exist, or it has moved." + "PAGE NOT FOUND"). /contact redirect ke /#footer (konten footer). Navigasi situs hanya menaut ke About, Services, Products, Experience, Contact (anchor homepage); Pricing, Blog, Careers tidak ditaut dari nav.
- Video 0, iframe 0 di listing; 1 canvas (bola WebGL), 1 gambar HTML terdekod (potret founder). Layar loading hitam singkat "Ridgeline West" + % (terlihat 79, lalu 100) saat pemuatan pertama.

## §2 Struktur halaman
- `index.html` — homepage hitam (hero WebGL + H1 + point of view + 8 layanan + 3 produk + 7 grup experience + founder + footer + banner cookie).
- `pricing.html` — 404 yang sama (H1 "This page doesn’t exist, or it has moved." + "PAGE NOT FOUND" + panel 404).
- `about.html` — 404 yang sama.
- `blog.html` — 404 yang sama.
- `contact.html` — redirect ke /#footer (konten footer + panel catatan redirect; H2 "Get in touch" listing-only).
- `careers.html` — 404 yang sama.
- `style.css` — gaya (hitam, teks putih).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Header: wordmark "ridgelíne"; nav vertikal "ABOUT", "SERVICES", "PRODUCTS", "EXPERIENCE", "CONTACT"; lencana "W. Nominee".
- Hero: panel bola wireframe; H1 "We turn ambitious ideas into scalable digital products through strategy, engineering and research."; sub-copy listing-only "From AI that writes like you to interfaces controlled by your thoughts."; "Scroll the page for me"; tombol "TAKE THE TOUR"; "Play music" · "Accessibility settings".
- H2 "We see the business behind the technology." (label "POINT OF VIEW") + ringkasan (studio melihat bisnis di balik teknologi; kerja tajam dan fokus, bukan skala; produk jelas, berguna, tahan lama).
- H2 "The thinking. The build. The way forward."
- 8 layanan bernomor 01–08 + counter "01 / 08"–"08 / 08"; deskripsi tiap layanan diringkas di laporan, tidak dikutip verbatim.
- H2 "Selected products" (label "SELECTED PRODUCTS") + 3 kartu produk (Ridgeline West Studio IN DEVELOPMENT, Templora.example BETA FREE, ScribeSpec IN DEVELOPMENT) + panel visual placeholder skematis.
- H2 "Experience across industries" (label "EXPERIENCE", counter 01/07) + 7 grup dengan 4 butir tiap grup.
- H2 "From the founder" (label "FROM THE FOUNDER") + panel potret + H3 "Andreas Zoravel" + ringkasan founder.
- Footer: H2 "Get in touch" listing-only; "hello@ridgelinewest.example" + "Copy email"; "TAKE THE TOUR AGAIN"; INSTAGRAM/LINKEDIN/FACEBOOK; TERMS/PRIVACY/COOKIES listing-only; "©2026 Ridgeline West".
- Banner cookie di kanan bawah semua halaman.

## §4 Sub-halaman
- /pricing: 404 — "404" chrome raksasa; H1 "This page doesn’t exist, or it has moved."; label "PAGE NOT FOUND"; "ERROR 404" di listing tetapi tidak jelas terlihat. Tanpa harga/paket/produk. Tab title "Page not found | Ridgeline West".
- /about: 404 yang sama dengan /pricing. Tab title "Page not found | Ridgeline West".
- /blog: 404 yang sama dengan /pricing. Tab title "Page not found | Ridgeline West".
- /contact: redirect ke /#footer — tampilan dibuka di footer: "hello@ridgelinewest.example" raksasa, "Copy email", "TAKE THE TOUR AGAIN", sosial INSTAGRAM/LINKEDIN/FACEBOOK, logo "R" kecil, bola wireframe di bawah email. Tanpa formulir/ telepon/alamat. Tab title "Ridgeline West | Digital Product Strategy & Engineering".
- /careers: 404 yang sama dengan /pricing. Tab title "Page not found | Ridgeline West".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 1 mentah (GTM noscript tersembunyi). Gambar mentah: 4 `<img>`; 1 gambar HTML terdekod di browser (potret founder).
- Animasi terukur (terminal): float 6s var(--ease-in-out) infinite; ticker 9s linear infinite; scroll-arrow-cycle 2.6s var(--ease-in-out) infinite; header-wordmark-language 3s var(--ease-out) both; letter-roll .6s var(--ease-out) both; scroll-buffer / scroll-tail linear both (scroll-driven); transisi opacity .25s–.5s, transform .25s–.9s, scale 1.2s, background-color .2s, color .2s/.3s.
- Loader: elemen `.loading-screen` ADA di HTML mentah; layar loading hitam "Ridgeline West" + % terlihat 79 lalu 100 saat pemuatan pertama; durasi tidak tercatat.
- Bola wireframe terus berputar, berubah bentuk, berubah skala; teks hero memudar dan meluncur saat scrolling; paragraf muncul baris demi baris abu-abu ke putih; H2 "We see the business behind the technology." menunjukkan tepi chromatic-aberration merah/biru saat scrolling; nomor layanan dan dash progres maju; kartu produk meluncur naik dan menumpuk; kolom experience bergeser ke kiri counter 01–07; potret dan nama founder membesar; bola footer naik dari bawah. Durasi gerakan-gerakan ini tidak diukur di browser.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Geometric Sans".
- Warna: latar #121212; teks #FAFAFA; abu-abu #333333 / #CCCCCC; teks redup rgba(250, 250, 250, .55).
- `prefers-reduced-motion`: 0 aturan di CSS.

## §7 Animasi — ringkasan
- Keyframes: float, header-wordmark-language, letter-roll, scroll-arrow-cycle, scroll-buffer, scroll-tail, ticker.
- Durasi terukur: float 6s; ticker 9s; scroll-arrow-cycle 2.6s; header-wordmark-language 3s; letter-roll .6s.
- Transisi: opacity .25s/.3s/.4s/.5s var(--ease-out); transform .25s/.3s/.45s/.7s/.9s var(--ease-out); scale 1.2s var(--ease-out); background-color .2s var(--ease-out); color .2s/.3s var(--ease-out).
- Variabel: --ease-out = cubic-bezier(.22, 1, .36, 1); --ease-in = cubic-bezier(.32, 0, .67, 0); --ease-in-out = cubic-bezier(.76, 0, .24, 1); --dur-fast = .3s; --dur-med = .6s; --dur-slow = 1s; --letter-dur = .6s; --letter-step = 35ms.
- Loader: ADA (`.loading-screen` di HTML mentah); durasi tidak tercatat.
- Hero di-pin: position:sticky top:0 terverifikasi di CSS (5 aturan sticky; 9 aturan fixed — banner cookie, frame, overlay menu, lapisan latar).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi float (bola wireframe) | 6 detik | cubic-bezier(.76, 0, .24, 1) | Terverifikasi |
| 2 | Animasi ticker | 9 detik | linear | Terverifikasi |
| 3 | Animasi scroll-arrow-cycle | 2,6 detik | cubic-bezier(.76, 0, .24, 1) | Terverifikasi |
| 4 | Animasi header-wordmark-language | 3 detik | cubic-bezier(.22, 1, .36, 1) | Terverifikasi |
| 5 | Animasi letter-roll | 0,6 detik | cubic-bezier(.22, 1, .36, 1) | Terverifikasi |
| 6 | Transisi opacity / transform | 0,5 detik | cubic-bezier(.22, 1, .36, 1) | Terverifikasi |
| 7 | Elemen loader .loading-screen di HTML mentah | tidak tercatat | tidak tercatat | Terverifikasi |
| 8 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 9 | Tidak ada `prefers-reduced-motion` di CSS (0 aturan) | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |
| 10 | Hero di-pin position:sticky top:0 (terverifikasi di CSS) | position:sticky | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 1 mentah (GTM noscript). Gambar mentah: 4 `<img>`.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage; tidak ada nama testimoni.

## §11 Harga
- TIDAK ADA harga di homepage dan tidak ada harga di listing halaman.

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage 52.167 byte; H1 ×1 ("Ridgeline West: Digital Product Strategy & Engineering" — visually-hidden, BERBEDA dari H1 listing browser "We turn ambitious ideas into scalable digital products through strategy, engineering and research." — build memakai listing browser); H2 ×5 (listing browser H2 ×6); 0 `<video>`; 1 `<iframe>` (GTM noscript tersembunyi, 0 di listing); 4 `<img>`; title mentah "Ridgeline West | Digital Product Strategy & Engineering" (cocok dengan tab title browser). CSS 1 file (87.305 byte).
- **Raw vs browser — video/iframe:** iframe 0 di listing vs 1 mentah (GTM noscript, tersembunyi).
- **Tab title:** homepage "Ridgeline West | Digital Product Strategy & Engineering"; /pricing, /about, /blog, /careers "Page not found | Ridgeline West"; /contact "Ridgeline West | Digital Product Strategy & Engineering".
- **Redirect:** /contact → /#footer.
- **§8A counts:** V=10, B=0, X=0. Filled: 18/20.
