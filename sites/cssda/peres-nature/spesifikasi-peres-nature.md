# Spesifikasi — Pères Vespera Prime (batch 233, #1161)

Situs: https://vesperaprime.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: banner cookie putih kiri bawah "Nous respectons votre vie privée." + "Personnaliser" / "Tout rejeter" / "Accepter tout", tidak pernah ditutup, menutupi sebagian konten kiri bawah. Header wordmark "LES PÈRES Vespera Prime" + nav "ÉPICERIE", "TRAITEUR", "RESTAURATION", "CARRIÈRES", "PANIERS-CADEAUX" + pil "Circulaire" + tombol hijau "Commande en ligne".
- Hero: H1 SEEN "Votre marché frais maison" + salinan pengantar + dua tombol "DÉCOUVRIR NOS PRODUITS" dan "VOIR LA CIRCULAIRE"; foto makanan/pasar di kanan.
- H2 "LES PÈRES Vespera Prime" SEEN; H2 "C'est le Vendredi fou!" SEEN (promosi Black Friday — diskon kartu hadiah, hanya Jumat 27 November); H2 "Le Petit Café Saint-Aubin" SEEN + "Menu du jour" bertanggal "27 Novembre" + H3 "SOUPE" / "MENU PRINCIPAL" / "SALADE REPAS/TARTARE" / "WRAPS".
- H2 "Un regard sur votre épicerie" SEEN; H2 "Nos services, faits maison." SEEN + 7 H3 layanan tanpa harga (Mets préparés, Café-bistro, Traiteur, Charcuterie, Boulangerie, Produits fins, Paniers-cadeaux); H2 "Parce qu'on l'a fait. Et qu'on le fait encore." SEEN.
- H2 "Le blogue" SEEN + 3 H3 artikel; H2 "Visitez-nous" SEEN; H2 "INFOLETTRE" SEEN; footer H2 "LES PÈRES Vespera Prime".
- TANPA testimoni. Hanya dua harga di homepage (item menu): "Saumon pesto, riz et légumes du moment" 18,99$ dan "Pâtes poulet, sauce crémeuse à l'ail et aux herbes" 16,25$.
- Footer: dua lokasi (Sainte-Claire + Saint-Aubin) dengan telepon dan jam, TANPA email di homepage; "© Les Pères Vespera Prime - © 2026 Tous droits réservés".
- 0 video di listing; 0 iframe di listing. Tangkapan pertama setelah reload putih kosong (keterlambatan pemuatan sementara, bukan kegagalan permanen).
- /pricing /about /careers 404 yang sama (H1 "ERROR 404"); /blog redirect ke /blogue/ REAL (H1 "Le blogue de Les Pères Vespera Prime", 12 artikel); /contact redirect ke /contact/ REAL (H1 "Nous joindre" + email hello@vesperaprime.example).

## §2 Struktur halaman
- `index.html` — homepage (banner cookie + header + hero H1 SEEN + Black Friday + menu du jour + 7 layanan + blog + kunjungi + newsletter + footer dua lokasi; TANPA testimoni; hanya 2 harga).
- `pricing.html` — 404 (H1 "ERROR 404" + promo careers + blok newsletter).
- `about.html` — 404 yang sama.
- `blog.html` — REAL, redirect ke /blogue/ (H1 "Le blogue de Les Pères Vespera Prime" + filter + 12 artikel).
- `contact.html` — REAL, redirect ke /contact/ (H1 "Nous joindre" + email/telepon/alamat + "Prendre un rendez-vous" + formulir "Écrivez-nous").
- `careers.html` — 404 yang sama (+ catatan navigasi mengeja bagian itu "CARRIÈRES").
- `style.css` — gaya (putih/krem, hijau tema #154734, aksen krem #EFE4CE).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Banner cookie: putih, kiri bawah, tetap; judul "Nous respectons votre vie privée."; tombol "Personnaliser" / "Tout rejeter" / "Accepter tout". Tidak pernah ditutup.
- Header: wordmark "LES PÈRES Vespera Prime"; nav ÉPICERIE, TRAITEUR, RESTAURATION, CARRIÈRES, PANIERS-CADEAUX; pil "Circulaire"; tombol hijau "Commande en ligne". Header position:absolute di CSS (`.header--container`).
- Hero: H1 "Votre marché frais maison" SEEN + ringkasan (pasar keluarga lokal segar di wilayah la Vallée — toko kelontong, kafe-bistro, katering, hidangan siap saji buatan sendiri) + tombol "DÉCOUVRIR NOS PRODUITS" dan "VOIR LA CIRCULAIRE".
- H2 "LES PÈRES Vespera Prime" SEEN + ringkasan (pasar segar lokal keluarga).
- H2 "C'est le Vendredi fou!" SEEN + ringkasan (promosi Black Friday — diskon kartu hadiah, hanya Jumat 27 November).
- H2 "Le Petit Café Saint-Aubin" SEEN + "Menu du jour" ("27 Novembre") + H3 "SOUPE" / "MENU PRINCIPAL" / "SALADE REPAS/TARTARE" / "WRAPS" + item "Crème de courge rôtie, miel et noix de pin" (tanpa harga), "Saumon pesto, riz et légumes du moment" 18,99$, "Pâtes poulet, sauce crémeuse à l'ail et aux herbes" 16,25$, "Tarte au bleu et cheddar" (tanpa harga).
- H2 "Un regard sur votre épicerie" SEEN + ringkasan (pandangan ke toko).
- H2 "Nos services, faits maison." SEEN + 7 H3 layanan tanpa harga: "Mets préparés", "Café-bistro", "Traiteur", "Charcuterie", "Boulangerie", "Produits fins", "Paniers-cadeaux".
- H2 "Parce qu'on l'a fait. Et qu'on le fait encore." SEEN + ringkasan (dibuat sendiri, dulu dan sekarang).
- H2 "Le blogue" SEEN + 3 H3 artikel: "La saison des pommes : de la pomme à la tarte!", "Faites vos propres paniers gourmands", "Cuisiner avec les légumes d'automne".
- H2 "Visitez-nous" SEEN + dua lokasi (Sainte-Claire, Saint-Aubin).
- H2 "INFOLETTRE" SEEN + blok newsletter.
- Footer: H2 "LES PÈRES Vespera Prime"; "Sainte-Claire (Québec)", "100, boul. Exemple Nord", "A1A 1A1", "Tél. : 418 555-0101"; "Saint-Aubin (Québec)", "200, 1re Avenue", "B2B 2B2", "Tél. : 418 555-0102", "Téléc. : 418 555-0103"; jam kedua lokasi "Lundi au mercredi: 8 h à 19 h", "Jeudi et vendredi: 8 h à 20 h", "Samedi et dimanche: 8 h à 18 h"; "© Les Pères Vespera Prime - © 2026 Tous droits réservés". TANPA email di footer homepage.

## §4 Sub-halaman
- /pricing: 404 — H1 "ERROR 404" SEEN; di bawah error ada promo careers ("CARRIÈRES", "Faites partie d'une équipe dynamique et passionnée") + blok newsletter. Tab title "Page not found - Les Pères Vespera Prime".
- /about: 404 yang sama. Tab title sama.
- /blog: redirect ke /blogue/ — H1 "Le blogue de Les Pères Vespera Prime" SEEN; salinan pengantar diringkas (ikuti berita, tren, dan resep toko); filter "Tout", "Recettes", "Nouvelles", "Trucs et astuces"; 12 artikel terdaftar, tiga pertama "Cuisiner avec les légumes d'automne", "La saison des pommes : de la pomme à la tarte!", "Faites vos propres paniers gourmands". Tab title "Blogue - Les Pères Vespera Prime".
- /contact: redirect ke /contact/ — H1 "Nous joindre" SEEN; salinan diringkas (hubungi dengan pertanyaan/komentar tentang produk atau layanan, lengkapi formulir); email "hello@vesperaprime.example", telepon "(418) 555-0101", alamat "100, boul. Exemple Nord, Sainte-Claire, QC A1A 1A1", tautan "Prendre un rendez-vous", formulir "Écrivez-nous" (tidak diisi). Tab title "Contact - Les Pères Vespera Prime".
- /careers: 404 yang sama. Tab title sama dengan /pricing. Navigasi situs mengeja bagian itu "CARRIÈRES".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; mentah 0. Iframe: 0 di listing; mentah 1 (form plugin AJAX tersembunyi, display:none, about:blank — bukan konten).
- Animasi teramati browser: heading menganimasikan masuk saat load/scroll dengan huruf yang muncul berjarak/bertahap (listing merendernya berjarak huruf, mis. "V o t r e m a r c h é f r a i s m a i s o n"); screenshot di tengah animasi menunjukkan huruf tumpang tindih/terpotong, terutama H1 contact dan heading newsletter. Tidak ada autoplay video, gerakan karusel, atau gerakan lain. Durasi animasi huruf tidak diukur dari browser — dari terminal: fade heading 0,8 detik.
- Loader: tidak ada elemen loader di HTML mentah (0 kemunculan "loader").
- Tangkapan pertama setelah reload dan setelah membuka /blog putih kosong (masih memuat); dibaca ulang lalu tampil penuh — keterlambatan sementara.
- Home bekerja (kembali ke atas, H1 terlihat lagi).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: a geometric sans (body) + a grotesque / a condensed grotesque + a display serif (display) — `font-family:"a geometric sans", sans-serif`, `font-family:a grotesque`, `font-family:a display serif` di theme-style.css.
- Warna token: hijau tema `#154734` (63×, terbanyak); krem `#EFE4CE` (45×); teks coklat gelap `#3f3733` (43×); `#574e49`.
- `prefers-reduced-motion`: tidak ada di CSS (0 aturan).

## §7 Animasi — ringkasan
- Keyframes: `a` (marquee, 20 detik), `b` (rotasi SVG, 30 detik), `c` (1 detik), `formLoader` (1,1 detik), `spin` (1 detik), `swiper-preloader-spin` (1 detik).
- Marquee: `.marquee-inner-box{animation:a 20s linear infinite}`.
- Rotasi SVG: `.swiper-cards--svg-holder svg`, `.subpage--header--svg-holder svg`, `.telephone-rotating-text` — `animation:b 30s linear infinite`.
- Animasi masuk heading: `.fade-anim-default{transition:opacity .8s cubic-bezier(.7,0,.3,1)}` (H1 memakai class `reveal-text anim-title`, data-delay 400).
- Transisi tersering: `all .4s cubic-bezier(.4,0,.2,1)` (46×).
- Header: `.header--container{position:absolute;left:0;right:0;...;z-index:300}` — bukan fixed/sticky.
- Loader: tidak ada elemen loader di HTML mentah.
- Banner cookie: cookie plugin (script `client_data/.../script.js`); posisi fixed tidak terverifikasi di CSS yang diunduh (script cookie plugin tidak mengandung `position:fixed`) — banner tetap dibangun fixed di bawah seperti teramati browser.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Marquee (keyframe a) | 20 detik | linear | Terverifikasi |
| 2 | SVG berputar (keyframe b) | 30 detik | linear | Terverifikasi |
| 3 | Animasi masuk heading (.fade-anim-default) | 0,8 detik | cubic-bezier(.7,0,.3,1) | Terverifikasi |
| 4 | Transisi umum | 0,4 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 5 | Loader formulir (formLoader) | 1,1 detik | linear | Terverifikasi |
| 6 | Spinner swiper (swiper-preloader-spin) | 1 detik | linear | Terverifikasi |
| 7 | Elemen loader | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 8 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 9 | 1 `<iframe>` di HTML mentah | 1 `<iframe>` di HTML mentah | 1 `<iframe>` di HTML mentah | Terverifikasi |
| 10 | Header position:absolute (terverifikasi di CSS) | position:absolute | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di listing; mentah 0. Iframe: 0 di listing; mentah 1 (form plugin AJAX tersembunyi — bukan konten). Gambar mentah: tidak dihitung.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage; tidak ada nama testimoni (pencarian "témoignage" tidak mengembalikan teks).

## §11 Harga
- Hanya dua harga di homepage, keduanya item menu: "Saumon pesto, riz et légumes du moment" 18,99$; "Pâtes poulet, sauce crémeuse à l'ail et aux herbes" 16,25$. Ketujuh layanan tanpa harga; sebagian besar item menu tanpa harga.

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage mentah 134.598 byte; H1 mentah ×1 — "Votre marché frais maison" (class `reveal-text anim-title`, data-delay 400), sama dengan H1 listing browser. CSS 6 file, total 302.354 karakter (theme-style.css 182.304 byte yang terbesar).
- **Raw vs browser — video/iframe:** video 0 = 0; iframe mentah 1 vs listing 0 — iframe mentah adalah form plugin AJAX tersembunyi (`display:none`, `about:blank`, `gform_ajax_frame_4`), bukan konten, jadi tidak dibangun sebagai iframe konten.
- **Varian:** listing merender heading berjarak huruf ("V o t r e m a r c h é f r a i s m a i s o n", "E R R O R 4 0 4") karena animasi huruf bertahap — teks sebenarnya normal ("Votre marché frais maison", "ERROR 404"); build memakai teks normal. Tangkapan pertama setelah reload dan setelah membuka /blog putih kosong (masih memuat), lalu tampil penuh.
- **Tab title:** homepage "Épicerie - restaurant - traiteur | Les Pères Vespera Prime"; /pricing, /about, /careers "Page not found - Les Pères Vespera Prime"; /blog "Blogue - Les Pères Vespera Prime"; /contact "Contact - Les Pères Vespera Prime".
- **Redirect:** /blog → /blogue/; /contact → /contact/ (trailing slash).
- **§8A counts:** V=10, B=0, X=0. Filled: 18/20.
