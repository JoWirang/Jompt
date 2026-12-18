# Prompt Final — Solstice Works 47 (#925, SiteInspire)

Replikakan situs Solstice Works 47 (https://solsticeworks47.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab homepage: "Solstice Works 47® Official Site".

## Halaman utama
- Top banner: "Shipping On Us Over $150 & 365-Day Returns". Header: logo "Solstice Works 47", navigasi "MEN", "WOMEN", "MADE IN USA", "THE JOURNAL", search, "OUR STORES", account, cart.
- Hero foto pria bersandar di pagar putih memakai kemeja flanel dan jeans denim (panel foto; alt text seperti spesifikasi). Awalnya tidak tampil — area di bawah header putih kosong.
- H1: "[ SHOP NEW ARRIVALS ]" (dengan tanda kurung siku).
- H2: tidak ada. H3: tidak ada. Label section (teks biasa): "SHOP BEST SELLERS", "[ SHOP MEN'S NEW ARRIVALS ]", "[ SHOP WOMEN'S NEW ARRIVALS ]", "[ SHOP MADE IN USA ]".
- New arrivals: 8 kemeja flannel, masing-masing $128.00 – $178.00 (lihat spesifikasi).
- Best sellers: 15 produk Slub Cotton ($38.00 / $48.00 / $58.00, lihat spesifikasi); "Slub Cotton Long Sleeve Crew in Vintage Black" $58.00 tampil dua kali — bangun keduanya.
- Pop-up sign-up (panel): heading "THE FIRST ONE'S ON US", teks "Sign up for 20% off your first order and be the first to hear about all things Solstice Works 47.", field "Email", tombol "No Thanks". Pop-up mengunci scroll sampai reload.
- Footer: "COME VISIT US", "ABOUT", "CONNECT", "ACCOUNT", "SIGN UP FOR 20% OFF YOUR FIRST ORDER AND BE THE FIRST TO HEAR ABOUT ALL THINGS Solstice Works 47.", "© Solstice Works 47. ALL RIGHTS RESERVED", "2013 -2026", daftar tautan + tombol "PRIVACY" (collapsed). TIDAK ADA email/alamat/telepon di footer.
- Cookie banner TIDAK ADA.
- Harga: ditulis dengan "$" apa adanya. Testimonial: TIDAK ADA.

## Sub-halaman
- /pricing (pricing.html): 404 live. TIDAK ADA heading atau intro; area utama putih kosong antara header dan footer. 0 video, 0 iframe.
- /about (about.html): redirect ke /pages/faq. H1: "FAQ". H2: "ORDERS", "SHIPPING & RETURNS", "RETURNS & EXCHANGES", "GIFT CARDS", "ACCOUNT", "STORES", "QUALITY & GUARANTEES", "PRODUCT CARE", "THE COMPANY". Blok kontak: "hello@solsticeworks47.example", "888-988-5560", "Mon-Fri: 8-5 Pacific", "Sat-Sun: 11-6 Pacific". "FREQUENTLY ASKED QUESTIONS", "Need more help? Contact us below.", field "Search". 0 video, 0 iframe.
- /blog (blog.html): redirect ke /blogs/journal. H1: "The Journal". Featured: "Solstice Works 47 X SIERRA DESIGNS" + intro persis seperti spesifikasi. Filter: All, Collaborations, Interviews, Lookbooks, Stories. 16 item grid (lihat spesifikasi). 0 video, 0 iframe; gambar featured + 3 grid pending (panel putih kosong).
- /contact (contact.html): redirect ke /pages/faq — halaman FAQ yang SAMA seperti /about (H1, H2, blok kontak sama). 0 video, 0 iframe.
- /careers (careers.html): live → /pages/careers. TIDAK ADA H1/H2/H3 di atas. Banner gelap tanpa teks terlihat + intro: "We’re looking for scrappy mavericks, detail junkies and all-around pros who are big on dreams and even bigger on results. Sound familiar? Get in touch with us!" Kata "LOADING" + area putih kosong besar; gambar interior toko pending (panel). 0 video, 0 iframe.

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — video dan gambar sebagai panel berlabel; script eksternal saja.
- JANGAN pernah membuat <h1> di halaman yang tidak ada H1 live-nya (/pricing dan /careers TIDAK ADA H1).
- JANGAN invent testimoni, produk, harga, atau teks apa pun — hanya yang tercatat di observasi.
- Harga ditulis dengan "$" apa adanya; TIDAK ADA token "USD" di HTML/CSS/JS.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticeworks47.example — dicek terminal 28 Nov 2026, homepage 111.809 byte, CSS 2 file, total 626.599 karakter.
- Font: acumin-pro / acumin-pro-condensed, big-caslon-fb, bio-sans, copperplate, proxima-nova-wide.
- Warna token: #333, #fff, #dddad0, #000, #b73e25 (tersering di CSS).
- Durasi & easing: TIDAK ADA @solsticeworks47 dan TIDAK ADA shorthand `animation:` di CSS; transition tersering all 0.2 detik ease-in-out (52×), opacity 0.2 detik ease-in-out (40×), all 0.2 detik linear (8×), transform 0.1 detik linear (6×); easing tersering ease-in-out (133×), ease-out (26×), cubic-bezier(0,.83,.15,.97) (2×).
- Layout & mobile: breakpoint max-width 819px / min-width 820px (utama), 1120px, 1135px; container max-width 1728px / 1350px / 1120px; radius tersering 999px / 9999px.
- Hitungan mentah: 0 `<video>`, 73 `<img>`, 1 `<h1>` ("Shop New Arrivals" — tanpa kurung siku di mentah), 1 `<iframe>` (GTM noscript); literal "USD" 0×.
- Yang BELUM TERAMATI: tidak ada — homepage dan CSS berhasil diambil.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Hero image pending saat load pertama, decode setelah reload | tidak tercatat (gambar pending lalu decode; teramati) | tidak tercatat | Terverifikasi |
| 2 | Pop-up sign-up "THE FIRST ONE'S ON US" muncul + scroll terkunci | scroll terkunci oleh pop-up (teramati) | tidak tercatat | Terverifikasi |
| 3 | 0 video di semua halaman (browser) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 4 | 0 iframe di semua halaman (browser) | 0 iframe di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 5 | 1 <iframe> di HTML mentah (GTM noscript) | 1 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 6 | 4 gambar pending di /blog (featured + 3 grid) | tidak tercatat (4 gambar pending, teramati sekali) | tidak tercatat | Terverifikasi |
| 7 | Gambar /careers pending (interior toko) + "LOADING" | tidak tercatat (1 gambar pending, teramati sekali) | tidak tercatat | Terverifikasi |
| 8 | Transition tersering (CSS) | 0.2 detik (terukur di CSS) | ease-in-out (terukur di CSS) | Terverifikasi |
| 9 | Tidak ada @solsticeworks47 / animasi di CSS | tidak ada @solsticeworks47 di CSS | tidak tercatat | Terverifikasi |
| 10 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 6/20.
