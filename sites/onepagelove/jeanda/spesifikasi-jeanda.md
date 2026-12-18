# Spesifikasi — Ridgeline 62 (batch 219, #1093)

Situs: https://ridgeline62.example (homepage tanpa redirect; /blog redirect ke homepage). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage dua kolom: kolom kiri PINNED/sticky (H1 "Websites, stores, and products built to lead", H2 "6 slots left this month.", tombol "Let’s build yours." / "Book a free call", ikon sosial Instagram/X/LinkedIn/YouTube/WhatsApp) sementara kolom kanan scroll (karusel proyek, proses, ownership, bespoke, stack, support, langkah, pricing, testimoni, FAQ, founder, footer). Garis waktu/cuaca kanan atas "US • 6:47, Foggy" (data live — JS-driven, nilai tidak di-hardcode).
- Banyak heading LISTING-ONLY (teks biasa + catatan): H2 "Work that leads.", H2 "Bespoke design, built for you", H2 "Your stack, connected", H2 "Support that doesn’t disappear", H2 "The founder’s promise", semua H3 proses/bespoke/stack/support.
- Harga SEEN: Website "$1,550 USD" + "VAT included"; E-commerce "$2,050 USD" + "VAT included"; Custom Development "Custom Pricing" / "Contact Sales" — dibangun deskriptif "US dollar".
- Testimoni NAMA SAJA: Josué Jimenez, Ramiro Ochoa Pages, Claudio, Angel. H2 "Frequently asked questions" SEEN — pertanyaan/jawaban tidak ada di laporan, tidak dibangun.
- /blog REDIRECT ke homepage → blog.html = homepage top (H1 count 1). /pricing, /about, /contact, /careers 404 identik: H2 "Page not found" + copy + "Your team" / "Ridgeline 62 Agency" + tombol "Back to home" / "Start your project".
- Video: 0 di listing; 0 di HTML mentah. Iframe: 1 (embed ridgeline62.example). Gambar mentah: 143 `<img>`.

## §2 Struktur halaman
- `index.html` — homepage.
- `blog.html` — homepage top (karena /blog redirect ke homepage).
- `pricing.html`, `about.html`, `contact.html`, `careers.html` — halaman 404 yang sama.
- `style.css`, `script.js` — gaya + jam live (JS, tick 1 menit, nilai tidak di-hardcode).

## §3 Homepage
- Header: wordmark "Ridgeline 62" kiri atas; garis waktu/cuaca kanan atas "US • 6:47, Foggy" (JS-driven; "Foggy" adalah kondisi yang teramati 06:47–06:48, bukan data cuaca live); "Loading weather data..." listing-only — TIDAK dibangun.
- Kolom kiri sticky: H1 "Websites, stores, and products built to lead" (SEEN); H2 "6 slots left this month." (SEEN); "Custom built websites, online stores, and platforms designed to convert visitors into customers." listing-only; tombol "Let’s build yours." / "Book a free call"; ikon sosial Instagram, X, LinkedIn, YouTube, WhatsApp.
- Karusel proyek kanan (panel berlabel, 9 proyek): Cecilia Nathal, Unibetas, LAVVA, Fitnesscorp Ticket, Elevate Life, LEOX, Bionote, Fitnesscorp, Logística; "Scroll" + panah bawah; "See the work" listing-only.
- H2 listing-only "Work that leads." — teks biasa + catatan.
- H2 "Predictable process, zero surprises" (SEEN); H3 listing-only "01 Kickoff — The Blueprint", "02 Design — Design to Sell", "03 Build — Development & QA", "04 Launch — Go Live & Scale" (teks biasa + catatan); ringkasan: proses empat langkah (kickoff/blueprint, design to sell, build/QA, launch/scale) sebagai proses yang dapat diprediksi, dengan progres mingguan, tanpa biaya tersembunyi dan tanpa kejutan; "No hidden fees. No surprises." listing-only.
- H2 "Your product, your ownership" (SEEN); ringkasan: klien memegang kepemilikan penuh atas website, konten, dan kode, tanpa lock-in dan tanpa biaya bulanan.
- H2 listing-only "Bespoke design, built for you" + H3 listing-only "Design & Development", "Copywriting & SEO", "Brand identity", "Support & Optimization" (teks biasa + catatan); ringkasan: desain, pengembangan, copywriting/SEO, identitas merek, dan dukungan dibuat khusus untuk merek klien, bukan berbasis template; "Your vision, designed to lead. Designed to sell." listing-only.
- H2 listing-only "Your stack, connected" + H3 listing-only "Shopify", "Next.js", "React", "Tailwind", "Framer", "Sanity" (teks biasa + catatan); ringkasan: stack yang tertera disajikan sebagai terhubung dan dipilih untuk kecepatan dan pertumbuhan.
- H2 listing-only "Support that doesn’t disappear" + H3 listing-only "01 You message me", "02 We resolve it fast", "03 You keep selling" (teks biasa + catatan); ringkasan: dukungan disajikan sebagai kontak langsung dengan founder, penyelesaian cepat, tidak menghilang setelah peluncuran.
- H2 "From idea to launch in 3 simple steps" (SEEN); H3 SEEN "01 Discovery Call", "02 Kickoff & Design", "03 Build & Launch", "04 Launch Day & Growth"; "See how it works" listing-only.
- H2 "Simple, transparent pricing" (SEEN); H3 SEEN "Website", "E-commerce", "Custom Development"; harga: Website "$1,550 US dollar" + "VAT included"; E-commerce "$2,050 US dollar" + "VAT included"; Custom Development "Custom Pricing" / "Contact Sales"; ringkasan: tiga paket disajikan sederhana dan transparan, opsi custom dengan harga berdasarkan pertanyaan; "Get started" listing-only.
- H2 "What founders say" (SEEN); nama testimoni SAJA: Josué Jimenez, Ramiro Ochoa Pages, Claudio, Angel — panel "quote text not verified", kutipan tidak dibangun.
- H2 "Frequently asked questions" (SEEN); pertanyaan/jawaban TIDAK ada di laporan — tidak dibangun, panel catatan "Answer not recorded"; "Questions? We’ve got answers." dan "Have a question? We’re here to help." listing-only.
- H2 listing-only "The founder’s promise" (teks biasa + catatan); ringkasan: catatan founder menyajikan bisnis sebagai dibangun di sekitar produk klien, dengan agensi memperlakukannya sebagai milik sendiri.
- H2 "Your product is the boss here. Built to lead" (SEEN); "See your business on a screen that sells. Or lose the client who almost chose you."; "Let’s build yours."; embed ridgeline62.example "Book a free call" → panel berlabel (BUKAN iframe asli); "Let’s build your next big thing."; chat bubble hitam kanan bawah (panel).
- Footer: hello@ridgeline62.example; +52 441 112 1395; X, LinkedIn; "Privacy Policy", "Terms & Conditions"; "© 2026 Ridgeline 62 | All rights reserved". TANPA alamat jalan.
- Setelah reload, browser mengembalikan posisi scroll dekat FAQ/founder/footer — dicatat, bukan timing.

## §4 Sub-halaman
- /blog REDIRECT ke https://ridgeline62.example — blog.html = homepage top (H1, "6 slots left this month.", "See your business on a screen that sells. Or lose the client who almost chose you.", kartu proyek Cecilia Nathal).
- /pricing, /about, /contact, /careers 404 identik (template sama): tumpukan proyek (Cecilia Nathal, Elevate Life, Energico, Bionote, LAVVA) di atas, wordmark "Ridgeline 62", garis waktu/cuaca kanan atas, panah kembali, chat bubble hitam kanan bawah; H2 "Page not found" (level DINYATAKAN); "The page you’re looking for is gone, but feel free to head back to the home page or jump straight into starting your project."; "Your team" / "Ridgeline 62 Agency" (tanda tangan script); tombol "Back to home" / "Start your project". H1 count 0 di halaman 404. Tab title: "404 | Ridgeline 62".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 1 (embed ridgeline62.example https://ridgeline62.example — dibangun sebagai panel berlabel, bukan iframe). Gambar mentah: 143 `<img>` (dibangun sebagai panel berlabel).
- Tanpa @ridgeline62 di CSS; transisi transform 0.5s cubic-bezier(0.2,0.8,0.2,1) (10×), background-color/border-color 0.1s ease (7×); position:fixed 3× di CSS, sticky 1× (kolom kiri); tanpa elemen loader di HTML mentah.
- Hasil image-check browser tidak konsisten (0 decoded + 9–12 unavailable di beberapa capture vs 10–15 decoded + 0 unavailable di capture lain) — dicatat di sini, BUKAN kegagalan terkonfirmasi.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: 'Geist' / 'Inter' (sans).
- Warna: latar terang; teks gelap; tombol hitam.
- `prefers-reduced-motion: reduce` TIDAK ADA.

## §7 Animasi — ringkasan
- Keyframes: 0 (tidak ada @ridgeline62 di CSS inline).
- Transisi: transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) (10×); background-color/border-color 0.1s ease (7×).
- Kolom kiri sticky (pinned) sementara kolom kanan scroll; karusel proyek maju saat scroll (durasi tidak diketahui).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi transform | 0,5 detik | cubic-bezier(0.2,0.8,0.2,1) | Terverifikasi |
| 2 | Transisi background-color/border-color | 0,1 detik | ease | Terverifikasi |
| 3 | Kolom kiri sticky (pinned) | position:sticky (terverifikasi di CSS + browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 4 | 1 `<iframe>` ridgeline62.example di HTML mentah | 1 `<iframe>` di HTML mentah | 1 `<iframe>` di HTML mentah | Terverifikasi |
| 5 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 6 | Tanpa @ridgeline62 di CSS | tidak ada @ridgeline62 di CSS | tidak ada @ridgeline62 di CSS | Terverifikasi |
| 7 | Karusel proyek scroll-driven | scroll-driven (durasi tidak diketahui) | tidak tercatat | Terverifikasi |
| 8 | Garis waktu/cuaca live (interval tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | Reload kembali ke posisi scroll (teramati di browser) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 13/20.

## §9 Media
- Video: 0 di HTML mentah; 0 di listing. Iframe: 1 (ridgeline62.example — panel berlabel). Gambar mentah: 143 `<img>` (panel berlabel).

## §10 Testimoni
- Nama testimoni SAJA: Josué Jimenez, Ramiro Ochoa Pages, Claudio, Angel. Teks kutipan tidak terverifikasi — panel "quote text not verified", kutipan tidak dibangun.

## §11 Harga
- Website "$1,550 US dollar" + "VAT included"; E-commerce "$2,050 US dollar" + "VAT included"; Custom Development "Custom Pricing" / "Contact Sales". Literal situs "USD" dicatat di §12 + laporan beda, TIDAK dibangun di HTML (0 token USD standalone di build).

## §12 Catatan dan perbedaan
- **Literal "USD" di situs (2×):** "$1,550 USD" (kartu Website) dan "$2,050 USD" (kartu E-commerce) — dibangun deskriptif "$1,550 US dollar" / "$2,050 US dollar" di HTML; literal dicatat di sini saja.
- **Raw H2 berbeda dari browser (9 H2):** mentah "Framer Experts", "One Page Love", "OP Love", "Bespoke work, never templates" (browser: "Bespoke design, built for you"), "A modern stack, AI-accelerated" (browser: "Your stack, connected"), "Premium support, delivered directly", "Book a free call", "Get your custom proposal", "We build, you grow", "Website", "E-commerce", "Custom Development" — build mengikuti browser. Menunggu verifikasi Moy.
- **Raw H3 mentah:** "$1,550", "USD", "$2,050", "USD", "Custom Pricing", "Home", "Website", "E-commerce" (9 total).
- **FAQ mentah (JSON-LD FAQPage, BUKAN di observasi visual):** pertanyaan "1. How fast do you deliver?", "2. What if I don't like the design?", "3. Why Ridgeline 62 instead of a freelancer or a traditional agency?", "4. Do you use templates or is everything built from scratch?", "5. What happens after the project is delivered?" — jawaban ada di JSON-LD (mis. "Websites ship in 30 days, online stores in 45. For Product Team, we work in monthly sprints…"). TIDAK dibangun di HTML (bukan dari laporan observasi visual) — dicatat di sini saja, menunggu keputusan Moy.
- **Kutipan testimoni mentah di H2 HTML** — TIDAK dibangun verbatim (nama saja + panel "quote text not verified"), per aturan hak cipta.
- **Raw HTML (terminal):** H1 ×1 (sama dengan browser); H2 ×47 (banyak duplikat varian mobile/desktop); H3 ×9; 0 tag `<video>`; 1 `<iframe>` (ridgeline62.example); 143 `<img>`; "weather" TIDAK ADA di HTML mentah, setInterval TIDAK ADA di HTML mentah (garis waktu/cuaca JS-driven di tempat lain).
- **Tab title:** homepage "Ridgeline 62 | Websites, stores, and products built to lead"; 404 "404 | Ridgeline 62"; /blog redirect ke homepage.
- **§8A counts:** V=8, B=2, X=0. Filled: 13/20.
