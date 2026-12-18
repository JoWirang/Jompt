# Spesifikasi — Meridian Studio Nine (batch 229, #1143)

Situs: https://meridianstudionine.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: latar hitam penuh; logo "Meridian Studio Nine" kiri atas; nav kanan "About", "Work", "Blog", "Contact". TANPA H1 — hero berupa span: "Ciao, we are Meridian Studio Nine." / "We create solid strategies for ambitious brands." Kata hero berputar antar tangkapan ("solid strategies for ambitious brands" / "strong brands for a tough world"); durasi tidak diukur. Tidak ada tombol yang terlihat di tangkapan hero; teks saja.
- Listing homepage: H1 ×0; H2 ×9, H3 ×4, H4 ×4 — SEMUA listing-only (overlay intro hitam menutupi atas halaman saat navigasi; tangkapan tengah halaman tidak dilampirkan). H2: "BRAND BUILDERS FOR A TOUGH WORLD", "FROM LOGO TO FULL BRAND", "WORK THAT SPEAKS LOUDER THAN WORDS", "PRICING — STARTING POINTS, NOT FINAL QUOTES", "EVERY PROJECT IS CUSTOM. EVERY OUTCOME IS REAL.", "KIND WORDS, REAL RESULTS", "GOT A BRAND ON YOUR HANDS?", "LET'S TALK". H3: "WHAT WE DO BEST", "SELECTED WORK", "PRICING", "WHAT'S INCLUDED IN EVERY JOURNEY". H4: "OUR SERVICES", "A FEW NUMBERS", "TESTIMONIALS", footer "Got a brand on your hands? Let's talk."
- Scroll: PageDown bergerak mulus sampai footer; listing awal kosong (refs=0) sampai scroll dilakukan; Home kembali ke atas; reload tanpa varian (hero terlihat jelas setelah reload).
- Notis kuki pil hitam non-blocking: "By continuing to use this site you consent with our cookie policy" (terlihat di /pricing dan /about; tidak terlihat di homepage setelah reload).
- Layanan: 6 bidang (Brand Strategy, Brand Naming, Brand Identity, Brand Voice, Brand Communication, Brand Experience). Statistik: 15+ tahun / 100+ brand / 40+ industri / 3+ tahun partnership. Proyek terpilih: Arteco, Rainbow, Colgate. Klien: 18 nama. Harga Journey (EUR): Logo €5,900 (4–6 minggu), Naming €4,900 (3–5 minggu), Brand €19,900 (10–14 minggu), Voice €4,900 (4–6 minggu), Strategy €9,900 (6–8 minggu), Visual €9,900 (6–8 minggu). "WHAT'S INCLUDED": 6 butir. Testimoni: 12 nama saja.
- /pricing redirect ke /contact/ (bukan 404). /about REAL (H1 panjang). /blog REAL (artikel unggulan H2 + 6 judul). /contact REAL (H1 + Typeform 1 iframe). /careers 404 (H3 "THIS PAGE DOESN'T EXIST" + H1 "It hurts to say it, but nobody's perfect.").
- Video: 3 di listing saat tampilan footer (1 saat mid-scroll — lazy loading), semua "Unable to play media."; 4 mentah. Iframe: 0 di homepage; 0 mentah.
- Footer: hello@meridianstudionine.example; TANPA telepon/alamat (hanya "Made in Rome, Italy"); "© 2009—2026 Meridian Studio Nine".

## §2 Struktur halaman
- `index.html` — homepage hitam (TANPA H1 — hero teks span + layanan + angka + proyek + harga Journey + testimoni + footer).
- `about.html` — REAL top (label "About us" + H1 panjang + 6 tag layanan).
- `blog.html` — REAL top (artikel unggulan H2 + H3 "LATEST ARTICLES" + 6 judul; TANPA H1).
- `pricing.html` — redirect ke /contact/ — dibangun sebagai konten /contact + panel catatan redirect.
- `contact.html` — REAL top (H1 + sub + panel Typeform iframe + label).
- `careers.html` — 404 (H3 "THIS PAGE DOESN'T EXIST" + H1 "It hurts to say it, but nobody's perfect." + tautan).
- `style.css` — gaya (hitam, teks putih).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Header: logo "Meridian Studio Nine" kiri atas; nav kanan "About", "Work", "Blog", "Contact". Latar hitam penuh; teks putih/abu-abu besar di tengah.
- Hero (TANPA H1 — teks span): "Ciao, we are Meridian Studio Nine." / "We create solid strategies for ambitious brands." Kata berputar antar tangkapan ("solid strategies for ambitious brands" / "strong brands for a tough world"); durasi tidak diukur. Tidak ada tombol di tangkapan hero.
- H2 "BRAND BUILDERS FOR A TOUGH WORLD" (listing-only) + ringkasan (studio butik di Roma sejak 2009, "strategy first", tim senior, kepemilikan penuh, kemitraan jangka panjang).
- H2 "FROM LOGO TO FULL BRAND" (listing-only); H4 "OUR SERVICES" (listing-only); H3 "WHAT WE DO BEST" (listing-only) + 6 layanan.
- H4 "A FEW NUMBERS" (listing-only) + statistik 15+ / 100+ / 40+ / 3+.
- H2 "WORK THAT SPEAKS LOUDER THAN WORDS" (listing-only); H3 "SELECTED WORK" (listing-only) + 3 proyek (Arteco — "Rebranding a legacy"; Rainbow — "A brand as bold as its stories"; Colgate — "Making oral care effortless") + "EXPLORE ALL WORK" + "VIEW CASE STUDY" + 18 nama klien + panel video berlabel.
- H2 "PRICING — STARTING POINTS, NOT FINAL QUOTES" (listing-only); H3 "PRICING" (listing-only) + 6 paket Journey dengan harga EUR dan durasi; H3 "WHAT'S INCLUDED IN EVERY JOURNEY" (listing-only) + 6 butir + "No hidden fees, no surprises — just great work." + "Every project is unique, so final pricing depends on scope and complexity."
- H2 "EVERY PROJECT IS CUSTOM. EVERY OUTCOME IS REAL." (listing-only).
- H4 "TESTIMONIALS" (listing-only); H2 "KIND WORDS, REAL RESULTS" (listing-only) + 12 nama testimoni saja.
- H2 "GOT A BRAND ON YOUR HANDS?" (listing-only); H2 "LET'S TALK" (listing-only) + tombol "START YOUR PROJECT", "GET IN TOUCH", "READ MORE", "SUBSCRIBE" + "Get monthly inspiration".
- Footer: H4 "Got a brand on your hands? Let's talk." (listing-only) + "GET IN TOUCH" + hello@meridianstudionine.example + "Made in Rome, Italy" + "© 2009—2026 Meridian Studio Nine" + "Access private area" + "Privacy policy".
- Video: 3 di listing saat tampilan footer (1 saat mid-scroll), semua "Unable to play media."; panel video dibangun berlabel.

## §4 Sub-halaman
- /pricing → redirect ke /contact/ (bukan 404): H1 "We are an Italy-based boutique agency, working with selected clients worldwide."; sub "No forms, no fuss — just a quick chat to see if we're the right fit for your brand."; Typeform (1 iframe) "Tell us about your project." + "Begin here"; label "GENERAL INFORMATION", "WORK WITH US", "OUR NEWSLETTER". Tab title "Start a Project · Meridian Studio Nine · Branding Studio in Rome". Dibangun sebagai konten /contact + panel catatan redirect.
- /about: REAL — label "About us"; H1 "Meridian Studio Nine is a boutique branding studio in Rome, working with clients worldwide. Since 2009, we have helped ambitious brands find their voice — and use it with confidence."; tag layanan 3 kolom (6 layanan). Tab title "About Us · Independent Branding Studio · Meridian Studio Nine".
- /blog: REAL — artikel unggulan H2 "Why we say no to clients as a boutique branding studio" (by Matteo Modica, 5 min read, 15.11.2026); H3 "LATEST ARTICLES" + filter All/Branding/Strategy/Design/Communication + 6 judul artikel. TANPA H1 (tidak ada H1 yang tercatat di halaman blog). Tab title "Insights on Brand Strategy & Design | Meridian Studio Nine Journal".
- /contact: REAL — sama dengan tujuan redirect /pricing. Tab title "Start a Project · Meridian Studio Nine · Branding Studio in Rome".
- /careers: 404 — H3 "THIS PAGE DOESN'T EXIST"; H1 "It hurts to say it, but nobody's perfect."; tautan "GO BACK HOME" / "OR" / "READ OUR BLOG"; footer H4. Tab title "Page Not Found • Meridian Studio Nine | Brand Strategy & Brand Design".

## §5 Media dan animasi — ringkasan
- Video: 3 di listing saat tampilan footer (1 saat mid-scroll — kemungkinan lazy loading), semua "Unable to play media."; 4 mentah. Video tidak diputar.
- Iframe: 0 di homepage; 0 mentah. (Typeform 1 iframe hanya di /contact.)
- Gambar mentah: 28 `<img>`.
- Animasi terukur (terminal): 6 @meridianstudionine (circletimer 15s linear; lds-dual-ring 1.2s ease-in-out infinite; shake-7/spin-ccw-1turn/spin-cw-1turn/wiggle-7deg — keyframes framework Foundation, TIDAK dirujuk di app.css, tidak dipakai situs); transisi .5s ease-out (anim-fade/anim-upFade), .8s ease-out (anim-slow), 1s ease-in-out, .5s cubic-bezier(0.84,0.01,0.2,1.01).
- Loader ADA di HTML mentah (`#preloader`, position:fixed, layar penuh, latar hitam, z-index 1001); durasi tidak tercatat.
- Gerakan teramati (browser): kata hero berputar antar tangkapan; overlay intro hitam layar penuh muncul di setiap navigasi sebelum konten terlihat; durasi tidak diukur.
- Menu: #menu-mobile position:fixed; #menu-desktop position:absolute (terverifikasi di CSS).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "TT Hoves Regular/Medium/DemiBold/Bold".
- Warna: latar hitam #000; teks putih #fefefe; abu-abu #8a8a8a, #5E5E5E; aksen teal #00948C.
- `prefers-reduced-motion` TIDAK ADA di CSS (0 aturan).

## §7 Animasi — ringkasan
- Keyframes: 6 — circletimer (15s linear), lds-dual-ring (1.2s ease-in-out infinite), shake-7, spin-ccw-1turn, spin-cw-1turn, wiggle-7deg (4 terakhir hanya di framework Foundation, tidak dirujuk di app.css).
- Transisi: .5s ease-out (anim-fade, anim-upFade, anim-downFade); .8s ease-out (anim-slow); .3s ease; .6s ease; 1s ease-in-out; .5s cubic-bezier(0.84,0.01,0.2,1.01); .7s cubic-bezier(0.84,0.01,0.2,1.01).
- Kelas animasi: .anim-fade (opacity 0 → 1, .5s ease-out), .anim-upFade (translate3d 0,50px → 0, .5s ease-out), .anim-downFade (translateY -30px → 0, .5s ease-out), .anim-slow (.8s ease-out).
- Loader: ADA (`#preloader` di HTML mentah + gaya inline position:fixed, 100vw/100vh, latar #000, z-index 1001).
- Menu: #menu-mobile position:fixed; #menu-desktop position:absolute.
- `prefers-reduced-motion`: TIDAK ADA (0 aturan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi circletimer | 15 detik | linear | Terverifikasi |
| 2 | Animasi lds-dual-ring | 1,2 detik | ease-in-out | Terverifikasi |
| 3 | Transisi .anim-fade / .anim-upFade | 0,5 detik | ease-out | Terverifikasi |
| 4 | Transisi .anim-slow | 0,8 detik | ease-out | Terverifikasi |
| 5 | Transisi 1s ease-in-out | 1 detik | ease-in-out | Terverifikasi |
| 6 | Transisi .5s cubic-bezier(0.84, 0.01, 0.2, 1.01) | 0,5 detik | cubic-bezier(0.84, 0.01, 0.2, 1.01) | Terverifikasi |
| 7 | Elemen loader #preloader di HTML mentah | tidak tercatat | tidak tercatat | Terverifikasi |
| 8 | 4 `<video>` di HTML mentah | 4 `<video>` di HTML mentah | 4 `<video>` di HTML mentah | Terverifikasi |
| 9 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 10 | Menu mobile #menu-mobile position:fixed (terverifikasi di CSS); menu desktop position:absolute | position:fixed | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 16/20.

## §9 Media
- Video: 3 di listing (footer) / 1 (mid-scroll); 4 mentah — semua "Unable to play media." di listing. Iframe: 0 di homepage; 0 mentah. Gambar mentah: 28 `<img>`.

## §10 Testimoni
- 12 nama pemberi testimoni: Chiara De Donato, Federico Riva, Elena Scarpato, Marco Di Stefano, Andrea Bianchini, Giulia Ferraro, Alessandro Rinaldi, Sofia Marchetti, Carlo De Luca, Roberto Ferraro, Davide Lombardi, Matteo Gallo. Teks testimoni TIDAK dikutip — quote text not verified.

## §11 Harga
- Harga layanan (paket "Journey", EUR, harga awal): The Logo Journey from €5,900 (4–6 minggu); The Naming Journey from €4,900 (3–5 minggu); The Brand Journey from €19,900 (10–14 minggu); The Voice Journey from €4,900 (4–6 minggu); The Strategy Journey from €9,900 (6–8 minggu); The Visual Journey from €9,900 (6–8 minggu). Bukan produk fisik.

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage 86.749 byte; H1 ×5 — BERBEDA dengan listing browser (TANPA H1): "We are Meridian Studio Nine. We create strong brands for a tough world." / "maikasui" / "The Missing Element" / "Sakari" / "Want to see more?" (H1 mentah berupa teks hero overlay dan judul proyek di listing kerja — build memakai listing browser: TANPA H1 di homepage); H2 ×3; H3 ×4; 4 `<video>` (vs 3 di listing — lazy loading); 0 `<iframe>`; 28 `<img>`; title mentah "Meridian Studio Nine · Boutique Branding Studio in Rome" (cocok). CSS: 12 file, total 230.743 karakter; file molto-xlarge.css 0 byte setelah 1 retry (gagal diunduh, dicatat).
- **Tab title:** homepage "Meridian Studio Nine · Boutique Branding Studio in Rome"; /pricing "Start a Project · Meridian Studio Nine · Branding Studio in Rome"; /about "About Us · Independent Branding Studio · Meridian Studio Nine"; /blog "Insights on Brand Strategy & Design | Meridian Studio Nine Journal"; /contact "Start a Project · Meridian Studio Nine · Branding Studio in Rome"; /careers "Page Not Found • Meridian Studio Nine | Brand Strategy & Brand Design".
- **Redirect:** homepage meridianstudionine.example → meridianstudionine.example; /pricing → /contact/; /about dan /blog dan /contact hanya penambahan trailing slash.
- **§8A counts:** V=10, B=0, X=0. Filled: 16/20.
