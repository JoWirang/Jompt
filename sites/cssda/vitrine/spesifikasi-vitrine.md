# Spesifikasi — Meridian Studio 91 (batch 250, #1246)

Situs: https://meridianstudio91.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://meridianstudio91.example → https://meridianstudio91.example (redirect ke host www; tidak ada redirect lain). Judul tab: "Meridian Studio 91 — Kept under glass."
- Panel pemblokir: TIDAK ada banner cookie, modal, pop-up, sign-in wall, bot check, atau CAPTCHA yang muncul di titik mana pun — saat pertama dimuat, selama seluruh scroll ke footer, setelah Home, setelah reload, atau di atas satu pun dari kelima sub-halaman.
- Yang tetap menempel saat scrolling: bar header atas — "Meridian Studio 91", "Home / Components / About / Contact", "13 ★", "GitHub", "Sponsor" — tetap terlihat di atas di setiap screenshot scroll, termasuk di footer. Tombol back-to-top bundar (panah ke atas) juga tampak fixed di kanan bawah mulai sekitar seksi "Made here" dan seterusnya.
- Scrolling mulus dalam langkah ~0,7 layar (13 langkah ke footer). Tidak ada elemen halaman yang memblokir scrolling. Home bekerja: satu tekanan Home mengembalikan halaman ke atas, menampilkan hero yang sama ("Kept under glass.", gambar maskot, "13 components") tanpa navigasi. Reload bekerja: satu reload mengembalikan beranda yang sama, judul tab yang sama, URL yang sama, dan hero yang sama; tidak ada varian setelah reload. Jumlah bintang masih terbaca "13 ★".
- H1: "Kept under glass." — level 1, SEEN (terbaca jelas di screenshot, sebelum dan sesudah reload).
- Semua heading dalam urutan halaman (SEEN = terbaca jelas di screenshot; listing-only = ada di listing halaman tetapi tidak terbaca jelas di screenshot): H1 "Kept under glass." — SEEN; H2 "The collection." — SEEN; H3 "Bloom Edge" — listing-only; H3 "Silk Field" — listing-only; H3 "Murmur Rows" — listing-only; H3 "Orbit Rings" — listing-only; H2 "The shelf" — SEEN; H3 "Inside each piece" — SEEN; H2 "Browse the glass" — SEEN; H3 "A tiny cabinet of web curiosities" — SEEN; H2 "A closer look" — SEEN; H3 "How it holds together" — SEEN; H2 "The workshop" — SEEN; H3 "The pieces in this pass" — SEEN; H2 "Made here" — SEEN; H3 "One desk, three lamps, one shelf" — SEEN; H2 "Keep Meridian Studio 91 growing" — SEEN; H3 "Every star, sponsor, and kind word keeps the shelf lit." — SEEN; H2 "Made in the workshop." (area footer) — listing-only / sebagian terlihat di paling bawah scroll.
- Listing halaman juga berisi heading lebih lanjut di dalam konten demo komponen yang disematkan (misalnya heading demo seperti "Components, kept under glass.", "Your components, showcased beautifully.", "Agent Composer", varian "One desk, three lamps", dan heading pricing/FAQ). Itu adalah konten demo di dalam preview, bukan heading seksi Meridian Studio 91; semuanya listing-only dan urutan persisnya tidak dapat diverifikasi dari screenshot karena area demo ter-render kosong.
- Sub-copy, DIRINGKAS: situs menyajikan dirinya sebagai showcase pribadi yang sengaja kecil dari komponen web buatan tangan, disimpan "under glass" seperti benda di lemari. Ia menekankan beberapa karya yang dipoles daripada library besar, tanpa tracking, tanpa framework demi framework itu sendiri, dan bahwa karya-karya itu dibuat di workshop rumah kecil. Seksi-seksi menjelaskan bagaimana sebuah karya dipilih, ditampilkan, dan dirawat, mengundang browsing, starring di GitHub atau sponsoring, dan ditutup dengan "Made in the workshop."
- Produk/layanan unggulan, nama persis: Meridian Studio 91 tidak menjual apa pun di beranda dan tidak menampilkan produk atau harga Meridian Studio 91. Tidak ada kartu produk dengan harga. Keempat karya koleksi yang dinamai adalah "Bloom Edge", "Silk Field", "Murmur Rows" dan "Orbit Rings" — hanya nama komponen, tanpa harga yang ditampilkan. Harga hanya muncul di dalam konten demo/preview yang disematkan (bukan produk Meridian Studio 91), misalnya "Starter $19/mo", "Pro $49/mo", "Enterprise Custom" dan "$49.99/mo" untuk demo "Agent Composer"; harga-harga itu tidak boleh dibaca sebagai harga Meridian Studio 91.
- NAMA testimoni saja: satu-satunya nama testimoni di beranda ada di dalam demo "Murmur Rows", di mana produk yang dikutip adalah "Lumen UI", bukan Meridian Studio 91: Alex Rivera, Jordan Lee, Casey Morgan, Morgan Reed, Sam Ellis, Avery Stone, Noor Haddad, Theo Brandt (8 nama, listing-only). Tidak ada testimoni Meridian Studio 91 dengan nama yang terlihat di tempat lain. Teks kutipan testimoni tidak terverifikasi.
- Detail kontak footer, string persis: tidak ada di footer. Tidak ada alamat pos, nomor telepon, dan alamat email yang muncul di footer beranda. Footer hanya menampilkan grup tautan ("Components", "Resources" — misalnya "Browse all", "Changelog", "About", "Contact", "Sponsor", "GitHub"), baris "© 2026 Meridian Studio 91. MIT licensed." dan "Made by ham7a311." Satu-satunya alamat email yang ditemukan di situs dalam tugas ini ada di /contact: hello@meridianstudio91.example.
- Jumlah video dan iframe dari listing halaman: 0 video, 0 iframe. Pemeriksaan gambar HTML bervariasi per screenshot (0–3 decoded, 0 pending di akhir, 0 tidak tersedia); gambar maskot hero decoded (1 gambar di atas).
- Gerakan/animasi: tidak ada gerakan yang dapat dikonfirmasi dari screenshot diam. Kartu testimoni "Murmur Rows" memiliki tepi samping yang blur di screenshot, konsisten dengan baris scrolling/marquee, tetapi tidak ada gerakan yang terverifikasi. Tidak ada animasi lain, pemutaran video, atau elemen bergerak yang terlihat.
- Kegagalan pemuatan / area kosong: ya — area demo/preview besar ter-render sebagai persegi kosong solid di screenshot, tanpa konten demo yang terlihat di dalamnya, terutama persegi besar hampir hitam di bawah "Browse the glass", persegi putih besar di bawah "A closer look", dan blok gelap/putih serupa di area workshop, sementara heading dan teks penjelas di bawahnya terbaca. Tidak ada pesan error yang ditampilkan untuk area-area ini. Maskot hero dan semua teks dimuat normal.

## §2 Struktur halaman
- `index.html` — beranda (header sticky + hero "Kept under glass." + pill kategori + 4 karya koleksi + seksi The shelf / Browse the glass / A closer look / The workshop / Made here / Keep Meridian Studio 91 growing + panel demo berlabel + footer "© 2026 Meridian Studio 91. MIT licensed." + tombol back-to-top fixed; 0 video, 0 iframe).
- `pricing.html` — halaman 404 Next.js putih polos (H1 "404" + H2 "This page could not be found."; tanpa header, footer, navigasi, atau konten lain).
- `about.html` — H1 "A small, deliberate collection." (showcase pribadi oleh Hamza; 13 components; tanpa tracking; lisensi MIT).
- `blog.html` — halaman 404 Next.js putih polos, identik dengan /pricing (H1 "404").
- `contact.html` — H1 "Write to me directly." + email "hello@meridianstudio91.example" + form Name/Email/Message + "Send message" + "No newsletters. No tracking. Just a reply."
- `careers.html` — halaman 404 Next.js putih polos, identik dengan /pricing (H1 "404").
- `style.css` — gaya (header sticky; panel demo; panel catatan).
- `script.js` — catatan (tombol back-to-top).

## §3 Homepage
- Atas seperti SEEN: latar krem/ivory, header fixed seperti di atas. Hero, di tengah: small caps "Meridian Studio 91", H1 besar "Kept under glass.", sub-copy menjelaskan bahwa Meridian Studio 91 adalah rak kecil untuk komponen web yang disukai penulis — beberapa hal, disimpan rapi dan dipajang, bukan framework atau toko. Di bawahnya, tombol "Browse the components" dan "Read the story", dan gambar maskot lemari kaca kecil (sosok kaca pucat membulat) di kanan. Baris pill kategori terlihat lebih bawah: "All", "Scroll", "Hover", "Hero", "Cards", "Canvas", "Interactive", "Layout", "Buttons", "Motion", "Nav".
- H1: "Kept under glass." — SEEN.
- Heading dalam urutan halaman: lihat daftar lengkap di §1 (H1 + 8 H2 + 11 H3).
- Sub-copy: lihat ringkasan di §1 (showcase pribadi kecil; komponen buatan tangan; "under glass"; tanpa tracking; workshop rumah kecil; "Made in the workshop.").
- Produk/layanan: empat karya koleksi "Bloom Edge", "Silk Field", "Murmur Rows", "Orbit Rings" — tanpa harga. Harga demo ("Starter $19/mo", "Pro $49/mo", "Enterprise Custom", "$49.99/mo" untuk "Agent Composer") adalah konten demo, bukan harga Meridian Studio 91.
- Testimoni: tidak ada testimoni Meridian Studio 91; 8 nama demo "Lumen UI" (Alex Rivera, Jordan Lee, Casey Morgan, Morgan Reed, Sam Ellis, Avery Stone, Noor Haddad, Theo Brandt) — nama saja, teks kutipan tidak terverifikasi.
- Footer: "© 2026 Meridian Studio 91. MIT licensed.", "Made by ham7a311."; tidak ada alamat pos, telepon, atau email.
- Varian setelah reload: tidak ada.

## §4 Sub-halaman
- /pricing: H1 "404", level 1, SEEN; H2 "This page could not be found.", level 2, SEEN. Halaman 404 Next.js putih polos tanpa header, footer, navigasi, atau konten lain. Tidak ada pricing, paket, atau harga.
- /about: H1 "A small, deliberate collection.", level 1, SEEN. Judul tab "About · Meridian Studio 91". Fakta kunci di atas: Meridian Studio 91 adalah showcase pribadi oleh Hamza, digambarkan sebagai rak kaca untuk komponen web; sub-copy mengatakan situs menyimpan beberapa komponen favorit untuk dipajang, bukan framework, dan menghargai kerja kecil yang disengaja. Teks atas lebih lanjut menyebut "13 components", tanpa tracking, dan lisensi MIT. Tidak ada H1 lain selain yang dikutip.
- /blog: H1 "404", level 1, SEEN; H2 "This page could not be found.", level 2, SEEN. Halaman 404 Next.js putih polos yang identik dengan /pricing dan /careers, tanpa header, footer, atau daftar blog.
- /contact: H1 "Write to me directly.", level 1, SEEN. Judul tab "Contact · Meridian Studio 91". Fakta kunci di atas: email ditampilkan sebagai "hello@meridianstudio91.example" (SEEN, sebagai tautan mail), sub-copy "I read every message myself." Formulir kontak ada di atas dengan field "Name", "Email" dan "Message" dan tombol "Send message" (hanya diamati, tidak diisi atau dikirim). Catatan berbunyi "No newsletters. No tracking. Just a reply."
- /careers: H1 "404", level 1, SEEN; H2 "This page could not be found.", level 2, SEEN. Halaman 404 Next.js putih polos yang identik, tanpa header, footer, atau konten careers.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 5 `<img>` di HTML mentah (listing melaporkan 1 gambar hero decoded di atas).
- Gerakan: tidak ada gerakan yang dapat dikonfirmasi dari screenshot diam; tepi blur kartu "Murmur Rows" konsisten dengan baris scrolling/marquee tetapi gerakannya tidak terverifikasi.
- Loading: area demo/preview besar ter-render sebagai persegi kosong solid (hampir hitam di bawah "Browse the glass", putih besar di bawah "A closer look", blok serupa di area workshop); tidak ada pesan error.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Geist" (sans, utama) + "Geist Mono" (mono); font demo di CSS: Archivo, DM Mono, Hanken Grotesk, IBM Plex Mono, Instrument Serif, Inter, JetBrains Mono, Newsreader.
- Warna token: latar krem/ivory (teramati); hex di CSS: #f0f6fc, #ffffff, #ff7b72, #ffa657 (palet demo).
- Elemen utama: header `sticky top-0 z-50` dengan `transition-[background-color,border-color,backdrop-filter] duration-300`; tombol back-to-top `position:fixed`; `--ease-gallery: cubic-bezier(.16,1,.3,1)`; `--animate-pulse: pulse 2s cubic-bezier(.4,0,.6,1) infinite`.

## §7 Animasi — ringkasan
- Animasi terukur (CSS): rise-in .7s var(--ease-gallery) both (dipakai ×14 di HTML); vitrine-pane-in 1.1s var(--ease-gallery) .15s both; vitrine-pane-float 8s ease-in-out 1.3s infinite; palette-in .26s var(--ease-gallery); fade-in .2s; pulse 2s cubic-bezier(.4,0,.6,1) infinite (--animate-pulse). Keyframes 6: fade-in, palette-in, pulse, rise-in, vitrine-pane-float, vitrine-pane-in.
- Transisi: stroke-dashoffset .42s var(--ease-gallery) 80ms; duration classes 150/200/300/500/700.
- Easing tersering: ease (×45), lalu cubic-bezier(.4,0,.2,1) (×4).
- prefers-reduced-motion: ADA (4 penyebutan di CSS).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header sticky (header sticky top-0) | tidak berlaku (position:sticky, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Animasi rise-in .7s (hero + 14 pemakaian) | 0,7 detik (animation:rise-in .7s var(--ease-gallery) both, terverifikasi di CSS) | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 3 | Animasi vitrine-pane-in 1.1s | 1,1 detik (animation:vitrine-pane-in 1.1s var(--ease-gallery) .15s both, terverifikasi di CSS) | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 4 | Animasi vitrine-pane-float 8s infinite | 8 detik (animation:vitrine-pane-float 8s ease-in-out 1.3s infinite, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 5 | Animasi palette-in .26s | 0,26 detik (animation:palette-in .26s var(--ease-gallery), terverifikasi di CSS) | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 6 | Animasi fade-in .2s | 0,2 detik (animation:fade-in .2s, terverifikasi di CSS) | ease (nilai default CSS) | Terverifikasi |
| 7 | Animasi pulse 2s infinite (--animate-pulse) | 2 detik (animation:var(--animate-pulse) = pulse 2s cubic-bezier(.4,0,.6,1) infinite, terverifikasi di CSS) | cubic-bezier(.4,0,.6,1) | Terverifikasi |
| 8 | Marquee "Murmur Rows" bergerak horizontal | tidak tercatat (gerakan marquee tidak terverifikasi dari screenshot diam, durasi tidak ada di CSS) | tidak tercatat | Belum terverifikasi |
| 9 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 10 | prefers-reduced-motion di CSS | ADA (4 penyebutan di CSS) | tidak berlaku (aturan motion terkurangi ada) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 5 `<img>` di HTML mentah (listing 1 gambar hero decoded).
- Area kosong: area demo/preview besar ter-render sebagai persegi kosong solid di observasi; dibangun sebagai panel placeholder berlabel.

## §10 Testimoni
- Tidak ada testimoni Meridian Studio 91; tidak ada nama testimoni Meridian Studio 91.
- 8 nama di demo "Murmur Rows" mengutip produk "Lumen UI", bukan Meridian Studio 91: Alex Rivera, Jordan Lee, Casey Morgan, Morgan Reed, Sam Ellis, Avery Stone, Noor Haddad, Theo Brandt. Teks kutipan testimoni tidak terverifikasi — dibangun sebagai panel catatan "quote text not verified", tanpa isi kutipan.

## §11 Harga
- Tidak ada harga Meridian Studio 91 yang ditampilkan di mana pun; keempat karya koleksi tanpa harga.
- Harga demo ("Starter $19/mo", "Pro $49/mo", "Enterprise Custom", "$49.99/mo" untuk demo "Agent Composer") adalah konten demo, bukan harga Meridian Studio 91 — dibangun di dalam panel demo berlabel, bukan sebagai harga Meridian Studio 91.
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- Raw vs browser — H1: mentah ×1, listing ×1 — konsisten ("Kept under glass."; mentah terbelah `<br/>` + `<em>`).
- Raw vs browser — H2: mentah ×5, listing ×8 — build mengikuti listing.
- Raw vs browser — H3: mentah ×54, listing H3 utama ×11 + heading demo — heading demo tertanam sebagai data di HTML mentah; build mengikuti urutan listing untuk heading utama, heading demo hanya sebagai panel konten demo berlabel.
- Raw vs browser — video/iframe: mentah 0/0, listing 0/0 — konsisten.
- Raw vs browser — gambar: mentah 5 `<img>`, listing 1 gambar hero decoded — build memakai panel berlabel, tanpa `<img>`.
- Raw vs browser — harga demo dan nama testimoni demo ("Starter $19/mo", "Pro $49/mo", "$49.99/mo", "Lumen UI", 8 nama testimoni) TIDAK ada di HTML mentah (konten demo di-render JS); build mengikuti listing, berlabel sebagai konten demo.
- Raw vs browser — header: browser "fixed", mentah `position:sticky top-0` — build memakai sticky (mentah).
- Area preview demo ter-render sebagai persegi kosong solid di observasi — build memakai panel placeholder berlabel; penyebabnya (kegagalan rendering/canvas atau keterbatasan capture screenshot) tidak dapat ditentukan dari observasi visual.
