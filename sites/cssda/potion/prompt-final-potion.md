# Prompt Final — Clearway 38 (batch 240, #1197)

Situs: https://clearway38.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://clearway38.example (tanpa redirect); judul "Unlimited Custom & Personalized AI Videos Generator | Clearway 38".
- TIDAK ADA panel pemblokir. Tombol chat Intercom lingkaran ungu fixed kanan bawah. Header TIDAK fixed (ikut ter-scroll).
- Dua bagian pinned horizontal (ungu "Clone yourself / Unlimited HD videos / Supports multiple languages" + "Why use Clearway 38?"). Home GAGAL (tetap di footer); reload berhasil.
- H1 berputar/berketik: "Make AI Videos for" + kata berganti (market/sales/marketing/support) — TIDAK ADA satu teks H1 statis; listing menggabungkan sebagai "Make AI Videos for market sales marketing support".
- Harga paket: Personal $39/mo, Starter $99/mo ("Most popular"), Professional $299/mo, Enterprise "Let's Talk". Nama testimoni: Luca Matarazzo, Mike Kaszuk, Terry Husayn SEEN; Jadon Moerdyk listing-only. Footer: hello@clearway38.example, tanpa tel/alamat. 0 video, 0 iframe di listing; 12 video mentah.
- /pricing → /pricing/ TIDAK ADA H1 (judul utama "Pricing plans" H2); /about → /about/ H1 "Clearway 38, who?" SEEN; /blog /contact /careers halaman error XML 404 polos H1 "404 Not Found" SEEN ("Code: NoSuchKey" — RequestId berubah tiap kunjungan, JANGAN dibangun).

## Struktur halaman
- `index.html` — homepage (header tidak fixed + hero kucing + H1 berputar + bagian ungu pinned + "Trusted by 13000+ companies" + "How Clearway 38 works" + "Why use Clearway 38?" + grid fitur + "Integrations" + "Pricing plans" + testimoni + FAQ + penutup + footer + tombol Intercom).
- `pricing.html` — /pricing/ (TIDAK ADA H1; "Pricing plans" H2; empat paket yang sama).
- `about.html` — /about/ (H1 "Clearway 38, who?" SEEN; tombol "Scroll down"; nama tim listing-only di bawah lipatan).
- `blog.html` — error XML 404 (H1 "404 Not Found"; "Key: blog").
- `contact.html` — error XML 404 (H1 "404 Not Found"; "Key: contact").
- `careers.html` — error XML 404 (H1 "404 Not Found"; "Key: careers").
- `style.css` — gaya (ungu #8330c2, biru #00b2ff; Montserrat).
- `script.js` — catatan + tombol Intercom tidak dibuka.

## Homepage
- Header tidak fixed + hero (kucing putih bertopi penyihir ungu di lingkaran + H1 berputar + "TRY FOR FREE" + "Play video" + panel video berlabel) + bagian ungu pinned ("Clone yourself" / "Unlimited HD videos" / "Supports multiple languages") + "Trusted by 13000+ companies" + pil ("Fantastic", "Whoa", "Awesome!") + "How Clearway 38 works" (3 langkah + panel catatan gambar langkah 1–2) + bagian "Why use Clearway 38?" pinned + grid 9 fitur + "Integrations" (Apollo.io, Salesloft, instantly, lemlist, HighLevel, Close) + "Pricing plans" (4 paket) + "Reviews" (nama testimoni saja + panel catatan "quote text not verified") + "Frequently Asked Questions" + "Don't record your videos / Generate them using Clearway 38." + footer (Product, Company, Legal, Resources; hello@clearway38.example) + tombol Intercom fixed kanan bawah.
- Ringkasan: generator video AI tak terbatas dengan wajah, suara, dan gerakan pengguna sendiri, untuk pemasaran/penjualan/dukungan.

## Sub-halaman
- /pricing: TIDAK ADA H1; H2 "Pricing plans" + 4 paket + uji coba gratis 7 hari.
- /about: H1 "Clearway 38, who?" SEEN + ringkasan + "Scroll down" + panel catatan nama tim (Kanad, Markus, Amarpreet, Spencer, Jeshurun, Chatar).
- /blog /contact /careers: H1 "404 Not Found" SEEN + "Code: NoSuchKey" + "Message: The specified key does not exist." + "Key: blog/contact/careers" + panel catatan.

## Media dan animasi — ringkasan
- Video: 0 di listing; 12 mentah (semua autoplay muted loop playsinline) — dibangun sebagai panel berlabel. Iframe: 0. Gambar: 32 `<img>` mentah.
- Animasi teramati browser: kata H1 berputar/berketik; panel ungu bergeser horizontal mengikuti guliran; pil "Trusted by" berpindah posisi; kartu testimoni bergeser horizontal; gerak tangan perempuan dan pria menari berubah pose; logo integrasi bergeser dalam strip marquee. Foto testimoni tidak pernah tampak; gambar langkah 1–2 kosong/strip.

## Warna dan tipografi (terukur dari terminal)
- Token: ungu #8330c2, biru #00b2ff, ungu #933bd7, latar #fafafa / #faf9f6. Font: Montserrat, sans-serif.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | H1 berputar/berketik (Typed.js) | 60 ms per karakter (typeSpeed: 60, terverifikasi di HTML mentah) | tidak tercatat | Terverifikasi |
| 2 | Header (navigasi) ikut ter-scroll | tidak tercatat (konflik: .pt-navbar position:fixed di CSS, tetapi browser mengamati header ikut ter-scroll dan tidak muncul kembali) | tidak tercatat | Belum terverifikasi |
| 3 | Dua bagian pinned horizontal ("Clone yourself" + "Why use Clearway 38?") | terikat posisi scroll (tidak ada durasi waktu) | tidak berlaku (terikat posisi scroll) | Terverifikasi |
| 4 | 12 `<video>` di HTML mentah (semua autoplay muted loop playsinline) | video autoplay muted loop (terverifikasi di HTML mentah) | tidak berlaku (video diputar otomatis) | Terverifikasi |
| 5 | Loader video hero (hero-video-loader) | 3 detik (hero-video-loader 3s infinite linear, terverifikasi di CSS) | linear | Terverifikasi |
| 6 | Kartu testimoni (pt-review-item) | 0,8 detik (pt-review-item .8s, terverifikasi di CSS) | ease (default CSS, tanpa timing-function di shorthand) | Terverifikasi |
| 7 | Item FAQ (pt-faq-item-show) | 0,7 detik (pt-faq-item-show .7s backwards, terverifikasi di CSS) | ease (default CSS, tanpa timing-function di shorthand) | Terverifikasi |
| 8 | Transisi umum (tersering di CSS) | 0,3 detik (transition: all .3s ease, terverifikasi di CSS) | ease | Terverifikasi |
| 9 | Strip logo integrasi bergeser (marquee) | tidak tercatat (tidak ada aturan marquee di CSS; gerakan teramati tanpa durasi) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan prefers-reduced-motion di CSS) | tidak berlaku | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 15/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearway38.example — dicek terminal 29 Nov 2026, homepage 221.550 byte, CSS 1 file noscript.css (400 byte) + gaya utama inline `<style>` 172.756 karakter.
- Font: Montserrat, sans-serif.
- Warna token: ungu #8330c2 (15×), biru #00b2ff, ungu #933bd7, latar #fafafa / #faf9f6, hijau muda #c9ffc5, lavender #ccbaff.
- Elemen utama: H1 mentah ×1 (`Make AI Videos for <span id="typed"></span><div id="typed-strings"><p>sales</p><p>marketing</p><p>support</p></div>`); Typed.js typeSpeed 60, loop true, cursor "_"; video mentah ×12 (semua autoplay muted loop playsinline); iframe mentah 0; img mentah 32; `.pt-navbar{position:fixed;top:20px;left:0;right:0;z-index:100}`; `.pt-modal_box{display:none;position:fixed…}`; Intercom di-inject via JS (app_id p51fzfug).
- Durasi & easing: hero-video-loader 3s infinite linear; plyr-fade-in .3s ease; plyr-popup .2s ease; plyr-progress 1s linear infinite; pt-faq-item-show .7s backwards; pt-program-item .6s; pt-review-item .8s; transisi all .3s ease (tersering), all .2s ease, background .3s, height/width .35s cubic-bezier(.4,0,.2,1), transform .7s .4s cubic-bezier(.16,1,.3,1); cubic-bezier(.16,1,.3,1) 9×; ease 39×.
- Layout & mobile: breakpoint (min-width:768px), (min-width:1024px), (min-width:1200px), (min-width:1600px); radius tersering 45px (kartu testimoni), 1rem.
- Yang BELUM TERAMATI: prefers-reduced-motion TIDAK ADA di CSS; tidak ada GSAP/ScrollTrigger di HTML mentah (mekanisme pinned horizontal tidak terverifikasi dari CSS); tidak ada aturan marquee di CSS; "Most popular" dan "Trusted by 13000+ companies" tidak ada di HTML mentah (di-render JS).

## GENERATION PROMPT
Bangun replika statis Clearway 38 dari prompt-final ini: 6 halaman HTML + style.css + script.js sesuai struktur di atas. Tulis semua copy dari teks di atas. Jangan mengarang teks testimoni — bangun panel catatan "quote text not verified" dengan nama saja. JANGAN membangun `<h1>` di /pricing (tidak ada H1 live). Video sebagai panel berlabel, bukan elemen `<video>`. Header TIDAK fixed. Marker "b240-base" tepat 1× di style.css. Tanpa `<img>`, tanpa `<video>`, tanpa inline `<script>`.
