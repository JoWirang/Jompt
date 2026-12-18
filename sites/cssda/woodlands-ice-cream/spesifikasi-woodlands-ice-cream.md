# Spesifikasi — Alder Systems 90 (batch 249, #1245)

Situs: https://aldersystems90.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://aldersystems90.example — tidak ada redirect — "Home - Alder Systems 90".
- Panel pemblokir: tidak ada banner cookie, modal, pop-up, sign-in wall, bot check, atau tantangan CAPTCHA yang muncul di titik mana pun. Satu-satunya elemen keamanan adalah lencana reCAPTCHA kecil yang tidak memblokir, fixed di kanan bawah setiap tampilan, dengan teks "protected by reCAPTCHA Privacy - Terms" di listing halaman. Saat scrolling beranda dalam langkah ~0,7 layar, header atas tetap fixed — logo "Alder Systems 90 OF ERBISTOCK • ICE CREAM", navigasi "HOME STORY FLAVOURS BLOG WHOLESALE CONTACT", dan ikon social icons — begitu pula lencana reCAPTCHA. Home bekerja: satu tekanan dari footer mengembalikan halaman ke atas, dengan H1 terlihat lagi. Reload bekerja: reload satu kali mengembalikan tampilan atas yang sama, URL dan judul yang sama, tanpa varian yang terlihat, banner baru, atau konten yang berubah. Satu perbedaan setelah reload ada di listing halaman: pemuatan awal mencantumkan 2 iframe (reCAPTCHA dan "YouTube video player"); listing atas pasca-reload hanya menampilkan iframe reCAPTCHA, tanpa elemen `<video>` di kedua listing.
- H1 (SEEN, terbaca jelas): "Alder Systems 90 of Brackenmoor Ice Cream. Blended together with love to create proper dairy ice cream."
- Semua heading dalam urutan halaman (semua SEEN pada suatu titik saat scrolling; H5-nya kecil): 1. H1 — "Alder Systems 90 of Brackenmoor Ice Cream. Blended together with love to create proper dairy ice cream."; 2. H2 — "Delicious ice cream made on our dairy farm in Brackenmoor, Wendale"; 3. H3 — "1993-2018"; 4. H3 — "Realising the dream"; 5. H5 — "A dairy farm for four generations"; 6. H3 — "Watch our Video"; 7. H3 — "What's your flavour"; 8. H5 — "Choose from 12 heavenly flavours"; 9. H3 — "Get in touch"; 10. H5 — "Speak to our friendly team"; 11. H3 — "Where to buy me"; 12. H5 — "Become a stockist, order ice cream for an event or find a scoop near you"; 13. H3 — "Anniversary flavour"; 14. H3 — "Alder Systems 90 of Brackenmoor Ice Cream. Blended together with love to create proper dairy ice cream." (diulang di seksi farm); 15. H5 — "Our Beautiful Farm"; 16. H3 — "Join our mailing list"; 17. H5 — "Sign up for recipes, new flavours and latest news".
- Sub-copy, DIRINGKAS: cerita farm mengatakan keluarga telah bertani di Fernly Park selama empat generasi; 25 tahun lalu mereka bertekad membuat es krim dari susu sendiri, mengubah lumbung dan membuka parlour; teks menekankan susu dari kawanan sendiri, krim asli, dan bahan lokal. Seksi flavour hanya mengatakan ada 12 heavenly flavours, tanpa rasa individual yang dinamai. Seksi farm mengulangi baris "blended together with love".
- Produk/layanan unggulan dengan nama dan harga persis: tidak ada yang berharga yang ditemukan di mana pun di beranda, dan tidak ada nama produk atau rasa individual yang terdaftar. Item unggulan adalah seksi tile yang dinamai di atas — "Watch our Video", "What's your flavour", "Get in touch", "Where to buy me" dan "Anniversary flavour" — tanpa harga yang ditampilkan.
- NAMA testimoni saja: tidak ada yang ditemukan. Tidak ada seksi testimoni, nama, atau kutipan yang muncul di listing halaman, teks halaman, atau screenshot mana pun saat scrolling ke footer.
- Detail kontak footer: footer memberikan alamat pos saja, dalam string persis "© 2026 Alder Systems 90 of Brackenmoor Ice Cream, Fernly Park Farm, Brackenmoor, Wendale EX1 0AA". Tidak ada nomor telepon atau alamat email yang muncul di footer. Footer juga menampilkan "website designed by" dengan logo Studio Kestrel, dan tautan "Privacy Policy" dan "Sitemap". (Telepon dan email muncul di listing halaman Contact — lihat bagian 4.)
- Jumlah video dan iframe dari listing halaman: 0 elemen `<video>`; 2 iframe saat pertama dimuat — satu "reCAPTCHA" dan satu "YouTube video player" (tile "Watch our Video"). Setelah reload, hanya iframe reCAPTCHA yang terdaftar di atas.
- Gerakan/animasi: foto hero tampak berubah antar tampilan (banyak cone saat pertama dimuat, satu cone setelah scroll pertama dan setelah Home, banyak cone lagi setelah reload), konsisten dengan slideshow hero yang berputar, tetapi tidak ada durasi yang diukur dan tidak ada video yang terlihat diputar. Tidak ada animasi lain yang diamati; tile dan kolase farm statis di screenshot.
- Kegagalan pemuatan / area kosong: di /pricing browser melaporkan 3 gambar tidak tersedia. Di beranda, area tile tengah besar di baris "Watch our Video" / flavour tetap putih kosong selama beberapa langkah scroll, dan band kayu putih tinggi di bawah teks cerita kosong; pemeriksaan gambar beranda selain itu melaporkan gambar decoded, dengan satu gambar dicatat pending sekali pada scroll pertama, sehingga area kosong ini dicatat sebagai yang diamati, bukan kegagalan yang terbukti.

## §2 Struktur halaman
- `index.html` — beranda (header fixed + hero + H1 + cerita farm + 5 tile + seksi farm + mailing list + footer; 0 video, 2 iframe di listing awal).
- `pricing.html` — halaman tanpa H1 (header + band mailing-list + footer; judul tab "Page not found").
- `about.html` — halaman tanpa H1, pola identik dengan /pricing (judul tab "Page not found").
- `blog.html` — halaman Blog (H1 "Read all about our latest news" SEEN + artikel pertama "06 Jan 2021", "Glass...").
- `contact.html` — halaman Contact (H1 "Contact Us" SEEN + formulir + "Find us" + telepon + email).
- `careers.html` — halaman tanpa H1, pola identik dengan /pricing (judul tab "Page not found").
- `style.css` — gaya (header fixed; panel catatan).
- `script.js` — catatan.

## §3 Homepage
- Atas seperti SEEN: header putih fixed dengan logo swirl dan navigasi, di atas foto hero lebar penuh cone es krim; H1 duduk di kiri bawah hero, dengan dua tautan "Read more" di bawahnya. H1 (SEEN, terbaca jelas): "Alder Systems 90 of Brackenmoor Ice Cream. Blended together with love to create proper dairy ice cream."
- Heading dalam urutan halaman: lihat daftar lengkap 17 heading di §1 — semuanya SEEN.
- Sub-copy: lihat ringkasan di §1 (cerita farm empat generasi; susu sendiri, krim asli, bahan lokal; 12 heavenly flavours; pengulangan "blended together with love").
- Produk/layanan: tidak ada yang berharga; tidak ada nama produk atau rasa individual; tile unggulan: "Watch our Video", "What's your flavour", "Get in touch", "Where to buy me", "Anniversary flavour"; tidak ada harga.
- Testimoni: tidak ada.
- Footer: "© 2026 Alder Systems 90 of Brackenmoor Ice Cream, Fernly Park Farm, Brackenmoor, Wendale EX1 0AA"; "website designed by" + logo Studio Kestrel; tautan "Privacy Policy" dan "Sitemap"; tidak ada telepon atau email di footer.
- Varian setelah reload: tidak ada yang terlihat; satu perbedaan di listing: iframe YouTube tidak lagi terdaftar di atas pasca-reload.

## §4 Sub-halaman
- /pricing: tidak ada H1. Viewport atas menampilkan header, lalu langsung band kuning "Join our mailing list" dan footer; tidak ada teks "Page not found" yang terbaca jelas di screenshot atas, meskipun judul tab adalah "Page not found".
- /about: tidak ada H1. Pola identik dengan /pricing — header, lalu band mailing-list dan footer, tanpa teks 404 yang terbaca jelas di atas.
- /blog: H1 (SEEN) "Read all about our latest news", dengan sub-copy "From new recipes to new flavours and updates from around the farm". Daftar artikel ada di listing halaman di bawah viewport atas; artikel pertama yang terdaftar bertanggal "06 Jan 2021" dan berjudul "Glass...".
- /contact: H1 (SEEN) "Contact Us", dengan sub-copy "If you have any questions, or want to know more about our products, please get in touch." Di bawah viewport atas, listing menampilkan formulir kontak ("First name", "Last name", "Phone", "Email Address", "Message", "SEND") dan, di area "Find us", alamat "Fernly Park Farm, Brackenmoor, Wendale, EX1 0AA", telepon "01000 000442" dan email "hello@aldersystems90.example" (listing-only di atas; tidak di-scroll, sesuai instruksi).
- /careers: tidak ada H1. Pola identik dengan /pricing dan /about — header, lalu band mailing-list dan footer, tanpa teks 404 yang terbaca jelas di atas.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 2 di listing awal (reCAPTCHA + YouTube); 1 di HTML mentah (src kosong, id="video" — lihat §12). Gambar: 17 `<img>` di HTML mentah.
- Gerakan: foto hero berubah antar tampilan (slideshow berputar, durasi tidak terukur); tidak ada video yang terlihat diputar; tile dan kolase farm statis di screenshot.
- Loading: /pricing melaporkan 3 gambar tidak tersedia; area tile tengah besar dan band kayu putih di beranda tampak kosong (dicatat sebagai yang diamati, bukan kegagalan yang terbukti); satu gambar dicatat pending sekali pada scroll pertama.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "CondensedDisplay-Regular" / "CondensedDisplay-3D" + "SlabSerif" (sans-serif).
- Warna token: gelap #1F2326 (×35); abu-abu #4A4A4A (×34); pink #E68CB9 (×29); kuning #F8E71C (×17); putih #fff.
- Elemen utama: `header { background:#FFF; z-index:100; position:fixed; top:0; left:0; right:0; padding-top:20px; transition:height 0.3s, padding 0.3s; height:175px }`; `#loader { position:fixed; background-color:#FFF; background-image:url("../img/wooden_panels.jpg"); top:0; left:0; height:100%; width:100%; animation:loading 0.5s linear forwards; z-index:999 }`; breakpoint `@media (max-width: 575.98px)` (×32), 576px (×14), 1199.98px (×12).

## §7 Animasi — ringkasan
- Animasi terukur (CSS): hero_title 0.5s ease-out forwards (.hero .hero-title); loading 0.5s linear forwards (#loader); leaving 0.2s linear forwards (#loader.leaving); fa-spin 1s infinite steps(8) / 2s infinite linear; progress-bar-stripes 1s linear infinite.
- Transisi: header height 0.3s, padding 0.3s; .flavours-details ease 0.7s; transform 0.3s ease-out; opacity 0.8s, transform 0.8s; Bootstrap .15s ease-in-out (banyak).
- Keyframes: 70+ (sebagian besar pustaka animate.css: bounce, fadeIn, slideIn, zoomIn, dsb. + hero_title, leaving, loading khusus situs).
- Easing tersering: ease-in-out ×94; ease-in ×30; ease ×25; cubic-bezier(0.215,0.61,0.355,1) ×24.
- prefers-reduced-motion: ADA (12 penyebutan di CSS, 11× @media screen and (prefers-reduced-motion: reduce)).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header fixed (header position:fixed) | tidak berlaku (position:fixed, top:0, left:0, right:0, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Animasi hero_title 0.5s ease-out forwards (.hero .hero-title) | 0,5 detik (animation:hero_title 0.5s ease-out forwards, terverifikasi di CSS) | ease-out | Terverifikasi |
| 3 | Loader fixed #loader (position:fixed) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 4 | Animasi loading 0.5s linear forwards (#loader) | 0,5 detik (animation:loading 0.5s linear forwards, terverifikasi di CSS) | linear | Terverifikasi |
| 5 | Animasi leaving 0.2s linear forwards (#loader.leaving) | 0,2 detik (animation:leaving 0.2s linear forwards, terverifikasi di CSS) | linear | Terverifikasi |
| 6 | Transisi header height/padding 0.3s (header.shrink) | 0,3 detik (transition:height 0.3s, padding 0.3s, terverifikasi di CSS) | ease (nilai default CSS) | Terverifikasi |
| 7 | Slideshow hero berputar (teramati berubah antar tampilan) | tidak tercatat (foto hero berubah antar tampilan, durasi tidak ada di CSS) | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | 2 `<iframe>` di listing awal (reCAPTCHA + YouTube) | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | ADA (12 penyebutan di CSS, 11× @media screen and (prefers-reduced-motion: reduce)) | tidak berlaku (aturan motion terkurangi ada) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 2 di listing awal; 1 di HTML mentah (src kosong). Gambar: 17 `<img>` di HTML mentah.
- Area kosong: area tile tengah besar dan band kayu putih di beranda tampak kosong (dicatat sebagai yang diamati, bukan kegagalan yang terbukti); /pricing melaporkan 3 gambar tidak tersedia.

## §10 Testimoni
- Tidak ada testimoni yang ditampilkan; tidak ada nama testimoni.

## §11 Harga
- Tidak ada produk berharga; tidak ada harga yang ditampilkan di mana pun.
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- Raw vs browser — H1: mentah ×1 hanya kalimat pertama ("Alder Systems 90 of Brackenmoor Ice Cream", dengan span "of Brackenmoor Ice Cream"), kalimat kedua ("Blended together with love to create proper dairy ice cream.") adalah H3 di HTML mentah; listing melaporkan kalimat lengkap sebagai satu H1 — build mengikuti listing (H1 kalimat lengkap), H1 mentah dicatat di sini menunggu Moy.
- Raw vs browser — iframe: mentah ×1 (`<iframe class="embed-responsive-item" src="" id="video">`, src kosong), listing 2 awal (reCAPTCHA + "YouTube video player") dan 1 pasca-reload (reCAPTCHA saja) — video YouTube dimuat JS dari data-src embed (https://aldersystems90.example tile "Watch our Video"); reCAPTCHA JS-injected; build mengikuti listing (panel iframe berlabel, tanpa elemen video).
- Raw vs browser — heading: mentah H2 ×1, H3 ×9, H5 ×6 — cocok dengan listing (H2 ×1, H3 ×9, H5 ×6).
- Iframe YouTube setelah reload tidak terdaftar di atas pasca-reload — keberadaannya setelah reload tidak dapat dikonfirmasi hanya dari tampilan atas.
