# Spesifikasi — Solstice Works West (batch 248, #1239)

Situs: https://solsticeworkswest.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://solsticeworkswest.example — judul "Solstice Works West – Luxury Villas & Penthouses in Dune Bay". Tidak ada redirect.
- Banner cookie: ada sejak pertama dimuat sampai akhir, tidak pernah ditutup. Teks persis: "This website uses cookies" / "We use cookies to improve your browsing experience, analyse site traffic and personalise content. By continuing to browse, you consent to our use of cookies." / tombol "Accept" (plus tautan "Privacy Policy"). Ia duduk fixed di bar gelap membulat di tengah bawah, menutupi konten halaman, tetapi tidak memblokir scrolling.
- Tidak ada modal atau pop-up, tidak ada sign-in wall, dan tidak ada bot check/CAPTCHA yang muncul di titik mana pun.
- Yang tetap menempel saat scrolling: header atas ("Menu" kiri, "3D Map" kanan) dan banner cookie. Bagian tengah header berubah setelah scrolling: teks lengkap "THE Solstice Works West" saat pertama dimuat, lalu monogram S terjalin kecil setelah di-scroll (dan tetap monogram setelah Home). Thumbnail "3D OPEN THE MAP" dan panah bawah "Scroll" hanya terlihat di atas.
- Home bekerja: satu tekanan kembali ke atas hero. Reload bekerja: halaman bernavigasi ulang, preloader hitam diputar ulang (counter naik ke "100"), dan atas dipulihkan persis seperti saat pertama dimuat — teks header lengkap "THE Solstice Works West", H1 yang sama, banner cookie tetap ditampilkan. Tidak ada varian lain setelah reload.
- Scrolling: sekitar 122 langkah ~0,7 layar selama ~17 menit. Halaman memakai seksi pinned/scroll-jacked, jadi kemajuannya sangat lambat — carousel horizontal "The three WORLDS" saja menyerap sebagian besar langkah. Footer tidak tercapai secara visual (lihat §5).
- H1 (SEEN, terbaca jelas): "The art OF THE SUBLIME".
- Heading dalam urutan halaman (SEEN = terbaca jelas di screenshot; listing-only = ada di listing halaman tetapi tidak terbaca jelas di screenshot): H1 "The art OF THE SUBLIME" (SEEN); H2 "OF THE RAREST LUXURY HOMES" (SEEN); H2 "SOME CREATIONS MERIT A PLACE ABOVE THE LOFTY ADAGE OF LUXURY" (SEEN sebagian — "SOME CREATIONS MERIT A PLACE" terbaca di atas foto ruang makan, sisanya listing-only); H2 "EVOKING A SENSATION CHASED BY SO MANY, ATTAINED BY SO FEW" (SEEN); H2 "THE THREE WORLDS" (SEEN); H2 "TENETS" (listing-only); H3 "Expansive SPACES" (listing-only); H3 "Iconic ADDRESSES" (listing-only); H3 "Uncompromising FINESSE" (listing-only); H3 "Exclusive AMENITIES" (listing-only); H3 "Exceptional SERVICE" (listing-only); H3 "Extraordinary PRIVACY" (listing-only); H3 "A CUT Above" (listing-only). Copy eyebrow/label termasuk "A HANDPICKED Solstice Works West" dan "THE FEELING THAT CAN ONLY BE CAPTURED BY CALLING IT SUBLIME". Catatan: listing halaman sedikit bervariasi antar tampilan — di beberapa tampilan heading "SOME CREATIONS…" dan "THE THREE WORLDS" tidak ada di listing padahal terlihat di screenshot, yang konsisten dengan heading split-text beranimasi.
- Sub-copy, DIRINGKAS: intro menampilkan koleksi pilihan rumah eksklusif di alamat paling ikonik Dune Bay untuk penikmat fine living; seksi "SOME CREATIONS…" menampilkan koleksi sebagai vila dan penthouse di alamat ikonik; seksi "EVOKING…" membingkai koleksi sebagai sensasi langka; "THE THREE WORLDS" memperkenalkan koleksi di bawah label "1 Solstice Works West"; seksi "TENETS" menetapkan enam tenet (spaces, addresses, finesse, amenities, service, privacy), masing-masing dengan paragraf penjelasan singkat; seksi penutup adalah pernyataan chairman tentang craft Solstice Works West dan backward integration.
- Produk/layanan unggulan: tidak ada properti individual yang dinamai dan tidak ada harga yang muncul di mana pun di beranda (tidak ada angka AED atau mata uang lain di screenshot mana pun atau di listing halaman). Satu-satunya penawaran yang dinamai adalah kategori generik "VILLAS" dan "PENTHOUSES" (di navigasi situs) dan fitur "3D Map". Carousel "The three WORLDS" menampilkan foto vila/penthouse tanpa nama atau harga.
- NAMA testimoni saja: "MR. ARJUN VARMA" — "CHAIRMAN Solstice Works West REALTY". Tidak ada nama testimoni lain yang diamati. (Teks testimoni tidak dikutip, sesuai instruksi.)
- Detail kontak footer: tidak ada yang diamati — tidak ada nomor telepon, alamat email, atau alamat jalan yang muncul di footer. String footer dari listing halaman: "THE Solstice Works West", "Solstice Works West", "© 2026 The Solstice Works West. All Rights Reserved", "Website by Vista Infra Studio", plus tautan navigasi dan sosial ("Instagram", "LinkedIn", "Facebook", "Youtube"). Ini berasal dari listing, bukan terverifikasi screenshot, karena footer tidak tercapai secara visual (§5).
- Jumlah video dan iframe dari listing halaman: 6 elemen video, masing-masing dilaporkan sebagai "Unable to play media."; 0 iframe. Tidak ada video yang diputar atau kontrol video yang terlihat di screenshot mana pun; hero dan seksi ter-render sebagai fotografi diam.
- Gerakan/animasi yang diamati, TANPA menebak durasi: counter preloader naik; huruf H1 hero fading/sliding in; heading fading in baris demi baris saat memasuki tampilan; heading besar sliding in sebagian terpotong di tengah animasi; foto perlahan scaling/zooming saat scrolling; gambar "The three WORLDS" bergerak horizontal ke kiri saat scrolling vertikal berjalan; baris gambar tenet; carousel kutipan dengan paginasi "1—3" dan panah previous/next.
- Kegagalan pemuatan / area kosong: layar preloader hitam saat pertama dimuat dan lagi setelah reload; area putih kosong besar di bawah hero pada langkah scroll pertama sebelum seksi berikutnya fade in; pada satu titik selama scroll "The three WORLDS", browser melaporkan 1 gambar HTML (1919×1919, di atas viewport) sebagai tidak tersedia — pemuatan/decoding gagal — sementara gambar yang terlihat ter-render normal; 6 video dilaporkan "Unable to play media." di listing halaman, yang mungkin mencerminkan penanganan elemen video oleh browser ini, bukan kegagalan situs.

## §2 Struktur halaman
- `index.html` — beranda (preloader hitam + header fixed + hero + "OF THE RAREST LUXURY HOMES" + "SOME CREATIONS…" + "EVOKING…" + "THE THREE WORLDS" + "TENETS" (6 tenet) + "A CUT Above" + testimoni nama saja + banner cookie fixed + footer listing-only).
- `pricing.html` — halaman nginx 404 telanjang (H1 "404 Not Found" + "nginx" di bawah garis horizontal; tanpa header, footer, atau konten situs).
- `about.html` — halaman nginx 404 telanjang, identik dengan /pricing (H1 "404 Not Found" + "nginx").
- `blog.html` — halaman nginx 404 telanjang, identik dengan /pricing (H1 "404 Not Found" + "nginx").
- `contact.html` — halaman nginx 404 telanjang, identik dengan /pricing (H1 "404 Not Found" + "nginx").
- `careers.html` — halaman nginx 404 telanjang, identik dengan /pricing (H1 "404 Not Found" + "nginx").
- `style.css` — gaya (preloader hitam fixed; header sticky fixed; banner cookie fixed; panel video/iframe berlabel).
- `script.js` — catatan.

## §3 Homepage
- Atas seperti SEEN (pertama dimuat, setelah layar preloader hitam dengan monogram tengah dan counter naik "79"–"100" di kanan bawah, berlangsung beberapa detik): foto senja full-bleed vila modern (fasad pucat, kolam, pohon palem). Header: "Menu" kiri, "THE Solstice Works West" tengah, "3D Map" kanan. Kiri bawah: tautan panah bawah "Scroll". Kanan bawah: thumbnail peta 3D abu-abu kecil, "3D OPEN THE MAP". Banner cookie di tengah bawah.
- H1: "The art OF THE SUBLIME" — SEEN.
- Heading dalam urutan halaman: lihat daftar lengkap di §1.
- Sub-copy: lihat ringkasan di §1.
- Produk/layanan: kategori generik "VILLAS" dan "PENTHOUSES" + fitur "3D Map"; tidak ada properti individual yang dinamai; tidak ada harga.
- Testimoni: nama saja — "MR. ARJUN VARMA" — "CHAIRMAN Solstice Works West REALTY" (teks kutipan tidak terverifikasi).
- Footer (listing-only): "THE Solstice Works West", "Solstice Works West", "© 2026 The Solstice Works West. All Rights Reserved", "Website by Vista Infra Studio", tautan "Instagram", "LinkedIn", "Facebook", "Youtube"; tidak ada telepon/email/jalan.
- Varian setelah reload: tidak ada — preloader hitam diputar ulang (counter ke "100"), atas dipulihkan persis seperti saat pertama dimuat.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact dan /careers: kelima sub-halaman adalah halaman server error putih polos yang identik, tanpa header, footer, atau konten situs: H1 "404 Not Found" dan satu kata "nginx" di bawah garis horizontal. Tidak ada H1 atau fakta kunci di luar itu di satu pun di antaranya. Judul tab masing-masing: "404 Not Found".

## §5 Media dan animasi — ringkasan
- Video: 6 di listing (masing-masing "Unable to play media."); 12 di HTML mentah (muted loop, autoplay-plugin — lihat §12). Iframe: 0 di listing; 0 di HTML mentah. Gambar: 105 `<img>` di HTML mentah.
- Gerakan: counter preloader naik; huruf H1 hero fading/sliding in; heading fading in baris demi baris; heading besar sliding in sebagian terpotong di tengah animasi; foto perlahan scaling/zooming saat scrolling; gambar "The three WORLDS" bergerak horizontal ke kiri saat scrolling vertikal berjalan; baris gambar tenet; carousel kutipan "1—3" + panah previous/next.
- Loading: preloader hitam saat pertama dimuat dan lagi setelah reload; area putih kosong besar di bawah hero pada langkah scroll pertama sebelum seksi berikutnya fade in; 1 gambar HTML (1919×1919, di atas viewport) dilaporkan tidak tersedia selama scroll "The three WORLDS" sementara gambar yang terlihat ter-render normal; 6 video "Unable to play media." di listing (mungkin penanganan browser, bukan kegagalan situs).
- Footer beranda tidak tercapai secara visual: meskipun ~122 langkah scroll ~0,7 layar, seksi pinned/scroll-jacked halaman maju sangat lambat dan screenshot terakhir masih menampilkan carousel "The three WORLDS"; seksi Tenets, kutipan "A CUT Above", dan footer tidak terlihat di screenshot. String footer di atas karenanya hanya berasal dari listing halaman.
- Slide testimoni 2–3: hanya nama "MR. ARJUN VARMA" yang muncul di listing halaman, meskipun paginasi terbaca "1—3", sehingga nama lain di slide 2–3 tidak dapat diamati tanpa berinteraksi dengan carousel, yang tidak diizinkan.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Text Sans" (sans) + "Display Serif" (serif) + "Script Sans 24" / "Script Sans 64" (webfont kit, sans).
- Warna token: hitam #1f1e1e; abu-abu #5f5f5f (gradien preloader); putih #fff.
- Elemen utama: `.header--sticky { left:0; position:fixed; top:0; transition-property:background-color,box-shadow; width:100% }`; `.cookie-consent { bottom:calc(env(safe-area-inset-bottom)); left:0; overflow:hidden; position:fixed; right:0; z-index:13 }`; `.preloader { height:100%; left:0; overflow:hidden; position:fixed; top:0; width:100vw; z-index:14 }`; `.preloader__progress-bar { transform:translateX(calc((1 - var(--progress)) * -100%)) }`; `.preloader__logo-gradient { animation:logoGradient 2.6s forwards }`; `.footer__text { animation:footerText 30s linear infinite }`.

## §7 Animasi — ringkasan
- Animasi terukur (CSS): footerText 30s linear infinite (.footer__text); gradient-flow 1.5s linear infinite (.form-footer .btn--arrow:before); logoGradient 2.6s forwards (.preloader__logo-gradient); move-left 1.6s cubic-bezier(.7,0,.3,1) (.animation--move-left--active).
- Transisi: clip-path 1.4s cubic-bezier(.29,.52,.5,1), transform 1.4s cubic-bezier(.29,.52,.5,1); opacity 1s cubic-bezier(.7,0,.3,1); transform .3s, opacity .3s; color .4s cubic-bezier(.7,0,.3,1), border-color .4s cubic-bezier(.7,0,.3,1); transform 1.4s cubic-bezier(.29,.52,.5,1), filter 1.4s cubic-bezier(.29,.52,.5,1).
- Keyframes: 4 (footerText, gradient-flow, logoGradient, move-left).
- Easing tersering: cubic-bezier(.7,0,.3,1) ×32; cubic-bezier(.29,.52,.5,1) ×7; ease-in-out ×3.
- prefers-reduced-motion: TIDAK ADA (0 penyebutan di CSS).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header sticky fixed (.header--sticky) | tidak berlaku (position:fixed, terverifikasi di CSS; header fixed teramati di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Banner cookie fixed (.cookie-consent) | tidak berlaku (position:fixed bottom, terverifikasi di CSS; banner cookie fixed teramati di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | Animasi logoGradient preloader | 2,6 detik (animation:logoGradient 2.6s forwards, terverifikasi di CSS) | ease (nilai default CSS, shorthand tidak menyebut easing) | Terverifikasi |
| 4 | Animasi footerText | 30 detik (animation:footerText 30s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 5 | Animasi move-left | 1,6 detik (animation:move-left 1.6s cubic-bezier(.7,0,.3,1), terverifikasi di CSS) | cubic-bezier(.7,0,.3,1) | Terverifikasi |
| 6 | Animasi gradient-flow | 1,5 detik (animation:gradient-flow 1.5s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 7 | Transisi clip-path/transform 1.4s | 1,4 detik (transition:clip-path 1.4s cubic-bezier(.29,.52,.5,1), transform 1.4s cubic-bezier(.29,.52,.5,1), terverifikasi di CSS) | cubic-bezier(.29,.52,.5,1) | Terverifikasi |
| 8 | Transisi opacity 1s | 1 detik (transition:opacity 1s cubic-bezier(.7,0,.3,1), terverifikasi di CSS) | cubic-bezier(.7,0,.3,1) | Terverifikasi |
| 9 | 12 `<video>` di HTML mentah (muted loop, autoplay plugin) vs 6 di listing | tidak berlaku (12 video muted loop autoplay-plugin, terverifikasi di HTML mentah; 6 elemen di listing "Unable to play media.") | tidak berlaku (tidak ada video terputar di browser) | Terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS) | tidak berlaku (tidak ada aturan motion terkurangi) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 20/20.

## §9 Media
- Video: 6 di listing ("Unable to play media."); 12 di HTML mentah (muted loop, autoplay-plugin). Iframe: 0 di listing; 0 di HTML mentah. Gambar: 105 `<img>` di HTML mentah.
- Area kosong: area putih kosong besar di bawah hero pada langkah scroll pertama sebelum seksi berikutnya fade in; 1 gambar HTML (1919×1919) dilaporkan tidak tersedia selama scroll "The three WORLDS".

## §10 Testimoni
- Nama saja: "MR. ARJUN VARMA" — "CHAIRMAN Solstice Works West REALTY". Teks kutipan tidak terverifikasi dan tidak dikutip. Nama di slide 2–3 carousel ("1—3") tidak dapat diamati.

## §11 Harga
- Tidak ada harga di mana pun; tidak ada properti individual yang dinamai; tidak ada angka AED atau mata uang lain.
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- Raw vs browser — video: mentah 12 (muted, playsinline, loop, data-plugin="videoAutoPlay", data-video-auto-play-inview="false"), listing 6 — video mentah adalah video latar/loop yang hanya 6 di antaranya terhitung di listing; build mengikuti listing (panel berlabel, tidak ada video yang diputar).
- Raw vs browser — H1: mentah ×1 "The art of the sublime" (sentence case), listing ×1 "The art OF THE SUBLIME" (ALL-CAPS, SEEN) — teks sama, kapitalisasi berbeda (CSS text-transform); build mengikuti bentuk SEEN di browser.
- Raw vs browser — iframe: mentah 0, listing 0 — konsisten.
- Listing halaman sedikit bervariasi antar tampilan — di beberapa tampilan heading "SOME CREATIONS…" dan "THE THREE WORLDS" tidak ada di listing padahal terlihat di screenshot, yang konsisten dengan heading split-text beranimasi.
- 6 video dilaporkan "Unable to play media." di listing halaman, yang mungkin mencerminkan penanganan elemen video oleh browser ini, bukan kegagalan situs.
- Footer hanya dari listing halaman (tidak tercapai secara visual); seksi Tenets, kutipan "A CUT Above", dan footer tidak terlihat di screenshot.
