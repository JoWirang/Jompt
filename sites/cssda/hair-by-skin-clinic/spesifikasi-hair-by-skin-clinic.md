# Spesifikasi — Lumen Wellness (batch 236, #1178)

- Situs: https://lumenwellness.example
- URL akhir homepage: https://lumenwellness.example (tanpa redirect). Judul: "Greffe de Cheveux à Port-Lune | Lumen Wellness By Clarelle | Implants".
- Observasi visual: 29 Nov 2026. Inspeksi terminal: 29 Nov 2026 (OK).

## §1 Panel pemblokir
- TIDAK ada banner cookie, modal, pop-up, sign-in wall, atau bot check yang muncul di homepage atau di sub-halaman mana pun. Tidak ada teks banner untuk dikutip dan tidak ada yang ditutup.
- Bar header gelap (logo Lumen Wellness BY CLARELLE, menu CABINET / LES GREFFES / HAIRFORM / TRAITEMENTS / TARIFS / ACTUALITÉS / CONTACT, nomor telepon 07 00 00 19 00, tombol emas PRENDRE RENDEZ-VOUS) tetap menempel di atas di setiap screenshot saat scrolling.
- Pengguliran dalam langkah ~0,7 layar bekerja sepanjang waktu dan mencapai footer tanpa macet. Menekan Home mengembalikan halaman ke atas.

## §2 URL akhir dan judul tab
- Homepage: https://lumenwellness.example — "Greffe de Cheveux à Port-Lune | Lumen Wellness By Clarelle | Implants".
- /pricing: https://lumenwellness.example — "Page not found - Lumen Wellness By Clarelle" (404, dikonfirmasi di retry).
- /about: https://lumenwellness.example — "Page not found - Lumen Wellness By Clarelle" (404, dikonfirmasi di retry).
- /blog: https://lumenwellness.example — "Page not found - Lumen Wellness By Clarelle" (404, dikonfirmasi di retry).
- /contact: redirect ke https://lumenwellness.example — "Contact Centre Greffe de Cheveux Port-Lune | Lumen Wellness By Clarelle".
- /careers: https://lumenwellness.example — "Page not found - Lumen Wellness By Clarelle" (404, dikonfirmasi di retry).

## §3 Homepage
- Bagian atas: header gelap menempel, lalu foto hero besar seorang pemuda bertelanjang dada berambut keriting gelap berdiri di tepi pantai berbatu. Di atasnya, huruf serif putih besar, "Lumen Wellness By Clarelle", dengan subjudul "Greffe de cheveux à Port-Lune & Vauclair".
- H1 teks persis: "Lumen Wellness By Clarelle" — SEEN (terlihat penuh setelah Home dan pada tampilan kedua setelah reload).
- Ringkasan laporan: klinik menyajikan dirinya sebagai pusat yang didedikasikan hanya untuk transplantasi rambut di Port-Lune dan Vauclair, berspesialisasi mengobati kebotakan di Basse-Marelle, dan menggambarkan kerontokan rambut sebagai masalah umum dan transplantasi sebagai seni / treatment spesialis; tombol EN SAVOIR PLUS bergaris emas mengikuti.
- Heading dalam urutan halaman: H1 "Lumen Wellness By Clarelle" (SEEN); H2 "Greffe de cheveux à Port-Lune & Vauclair" (SEEN); H2 "GREFFE DE CHEVEUX À PORT-LUNE & VAUCLAIR" (SEEN); H2 "Spécialiste de la greffe capillaire" (SEEN); H2 "Un centre dédié uniquement à la greffe de cheveux" (SEEN); "TRAITEMENT DE LA CALVITIE EN BASSE-MARELLE" (SEEN, label kecil di atas "L'art de la greffe de cheveux" — SEEN); "L'HYPERSPÉCIALISATION" (SEEN); "UNE TECHNOLOGIE DE POINTE POUR DES RÉSULTATS NATURELS" (SEEN); "UN MÉDECIN À VOTRE ÉCOUTE" (SEEN) — ketiganya membentuk karusel, dengan paginasi "1 2 3 / 3" dan panah kiri/kanan terlihat; H2 "LES DERNIERS ARTICLES SUR LA GREFFE CAPILLAIRE" (SEEN); H3 "Centre spécialisé dans le traitement de la calvitie à Port-Lune & Vauclair" (SEEN); H4 "Mésothérapie et PRP capillaire à Port-Lune : Des traitements efficaces avant ou après une greffe ?" (SEEN); H4 "Pourquoi je perds mes cheveux ? Différencier l'alopécie saisonnière de l'alopécie androgénétique" (SEEN); H2 "SPÉCIALISTE DE LA GREFFE CAPILLAIRE EN BASSE-MARELLE" (SEEN, di footer); H3 "Lumen Wellness By Clarelle" (SEEN, di footer).
- Produk/layanan: tidak ada yang berharga yang terlihat. Tidak ada kartu produk, harga, atau elemen belanja. Layanan hanya muncul sebagai nama menu/bagian (transplantasi rambut, Hairform, treatment) dan sebagai dua judul artikel di atas, tanpa harga.
- Nama testimoni: tidak ada. Tidak ada bagian testimoni atau nama testimoni yang terlihat. Satu-satunya rating: panel map embed "4.7 stars, 35 reviews", tanpa nama reviewer.
- Footer: "12 BIS RUE DES SAULNIERS, 00170 PORT-LUNE" dan "07 00 00 19 00". Tautan Accueil, Le centre, Greffe capillaire, Hairform, Actualités, Mentions légales, Contact, Venir au centre; di paling bawah "SANTELIA".
- Video/iframe (listing halaman): 0 elemen video terdaftar; 1 iframe, embed map embed.
- Gerakan/animasi: H1 hero fade/slide masuk — di tampilan segera setelah reload H1 belum terlihat, dan terlihat penuh di tampilan berikutnya; foto hero juga muncul setelah jeda pada pemuatan pertama. Ubin map embed dimuat progresif. Tidak ada gerakan karusel otomatis yang teramati selama scroll-through.
- Kegagalan pemuatan: pada pemuatan pertama hero adalah area abu-abu polos tanpa foto dan teks hero besar sebagian terpotong di bawah viewport; setelah Home foto sudah dimuat. Dua gambar artikel terbaru awalnya persegi putih kosong dengan bingkai emas dan dilaporkan masih dimuat (2 gambar pending); gambar itu dimuat kemudian. Area peta awalnya abu-abu dengan spinner loading / indikator "Chargement…" dan hanya sebagian berubin, lalu dimuat penuh dengan pin "Lumen Wellness", "4.7 stars, 35 reviews".
- Varian setelah reload: homepage di-reload di URL dan judul yang sama. Foto hero kali ini langsung dimuat, tetapi H1 tidak terlihat di screenshot segera setelah reload dan muncul di observasi berikutnya. Tidak ada perubahan konten lain.

## §4 Sub-halaman (bagian atas saja)
- /pricing — H1: "Cette page ne semble pas exister." Ringkasan laporan: tautan yang mengarah ke sini tampaknya rusak dan pengunjung diundang mencoba pencarian; kotak pencarian berlabel "Recherche..." ditampilkan. Halaman 404, header/footer dan bagian artikel terbaru yang sama seperti homepage, dicoba ulang satu kali dengan hasil yang sama.
- /about — H1: "Cette page ne semble pas exister." Salinan atas dan layout identik secara substansi dengan /pricing. Halaman 404, dicoba ulang satu kali dengan hasil yang sama.
- /blog — H1: "Cette page ne semble pas exister." Salinan atas dan layout identik secara substansi dengan /pricing. Halaman 404, dicoba ulang satu kali dengan hasil yang sama.
- /contact — redirect ke /contact-greffe-cheveux-port-lune/. H1: "NOUS CONTACTER" — SEEN. Ringkasan laporan: tidak ada paragraf pengantar yang terlihat di atas formulir; bagian atas menampilkan foto hero lalu formulir kontak. Field formulir Nom, Prénom, Tel., E-mail dan Message, dengan tombol Envoyer; judul halaman "Contact Centre Greffe de Cheveux Port-Lune | Lumen Wellness By Clarelle".
- /careers — H1: "Cette page ne semble pas exister." Salinan atas dan layout identik secara substansi dengan /pricing. Halaman 404, dicoba ulang satu kali dengan hasil yang sama.

## §5 Ringkasan kegagalan
- /pricing, /about, /blog, dan /careers tidak dapat diamati sebagai halaman konten nyata karena masing-masing mengembalikan halaman 404 situs, dua kali dalam tiap kasus. Menu situs memakai label Prancis (TARIFS, ACTUALITÉS, CABINET), jadi slug Inggris dalam penugasan tidak sesuai dengan halaman live; padanan Prancisnya tidak dibuka, karena penugasan hanya mengizinkan lima URL langsung yang disebutkan dan tanpa klik.
- Tidak ada harga, produk, atau nama testimoni yang dapat dilaporkan karena tidak ada yang ditampilkan di homepage atau di bagian atas sub-halaman yang diamati.
- Level heading persis dari tiga heading karusel dan dari "TRAITEMENT DE LA CALVITIE EN BASSE-MARELLE" / "L'art de la greffe de cheveux" tidak dapat dinyatakan dengan pasti hanya dari tampilan visual; heading itu terlihat, tetapi levelnya diberikan dari listing halaman sejauh dapat dibaca.
- Tidak ada perilaku banner cookie, modal, atau bot-check yang dapat dilaporkan karena tidak ada yang muncul; ini adalah ketiadaan yang teramati di keenam halaman, bukan kegagalan observasi.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header gelap menempel di atas (teramati browser) | tidak tercatat (tidak ada aturan position khusus header di CSS) | tidak tercatat | Belum terverifikasi |
| 2 | H1 hero fade/slide masuk (tidak terlihat segera setelah reload) | tidak tercatat (durasi fade/slide H1 tidak terukur) | tidak tercatat | Belum terverifikasi |
| 3 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 4 | 2 `<iframe>` di HTML mentah (tag manager noscript tersembunyi, map embed) | 2 `<iframe>` di HTML mentah | 2 `<iframe>` di HTML mentah | Terverifikasi |
| 5 | prefers-reduced-motion di CSS | ADA (2 aturan) di CSS | ADA (2 aturan) di CSS | Terverifikasi |
| 6 | Jumlah @keyframes di CSS | 13 @keyframes di CSS (fadeIn, fadeInUp, fadeInDown, fadeInLeft, spin, fa-spin, dsb.) | 13 @keyframes di CSS (fadeIn, fadeInUp, fadeInDown, fadeInLeft, spin, fa-spin, dsb.) | Terverifikasi |
| 7 | Transisi umum di CSS (Elementor/Astra) | .2s / .3s / .5s (terukur di CSS) | ease-in-out | Terverifikasi |
| 8 | Spinner (spin) | 2s (spin, terukur di CSS) | linear | Terverifikasi |
| 9 | Panel map embed (statis, tanpa gerakan) | tidak ada gerakan teramati (panel map embed statis) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 12/20.

## §12 Catatan lain
- Terminal OK: homepage 182.095 byte, HTTP 200. CSS: 24 file stylesheet berhasil diunduh (total CSS 575.126 karakter termasuk gaya inline 75.446 karakter) — stylesheet memakai tanda kutip tunggal sehingga skrip inspeksi pertama mencatat 0 href; dikoreksi dengan unduhan ulang (bukan bypass).
- H1 mentah ×1: "Lumen Wellness By Clarelle" (dipecah <span> + <br> di HTML mentah). <title> "Greffe de Cheveux à Port-Lune | Lumen Wellness By Clarelle | Implants". Video mentah 0 = 0 di listing browser. Iframe mentah 2 (tag manager noscript tersembunyi + map embed) vs 1 di listing browser — beda mentah-vs-browser dicatat di sini, menunggu keputusan Moy.
- Font (terukur): "a geometric sans", a neutral sans, "a grotesque sans". Warna token: #ffffff (17×), #0274be (9×), #737373, #808285, #3a3a3a, #D4AF37 (emas, 6×), #000820 (6×).
- Keyframes terukur (13): FeedLayout__fake-media-flash-animation, MediaLoading__animation, MediaPopupBoxObject__fade-in, Skeleton__fade-in, StoryLightbox__progress-segment-animation, a, b, eicon-spin, fa-spin, fadeOut, hide-scroll, loadingOpacityAnimation, spin. Animasi terukur: spin 2s linear infinite, fa-spin 1s steps(8) infinite / 2s linear infinite, hide-scroll .3s backwards, loadingOpacityAnimation 1s infinite alternate.
- Transisi terukur: .15s/.2s/.3s/.4s/.5s; opacity .2s/.3s/1s ease-in-out; background .3s, border .3s, border-radius .3s, box-shadow .3s, transform var(--e-transform-transition-duration,.4s).
- Aturan position terverifikasi: .bafg_popup_preview (fixed), .StoryLightbox__root (fixed), .MediaPopupBox__container (fixed), .elementor-fixed (fixed), .mejs-container-fullscreen (fixed). TIDAK ada aturan position khusus header di CSS — header menempel hanya teramati browser (preseden 8peach b229 → R1 = 0).
- prefers-reduced-motion: ADA (2 aturan) di CSS.
- Level heading tiga item karusel dan label "TRAITEMENT DE LA CALVITIE EN BASSE-MARELLE" / "L'art de la greffe de cheveux" diberikan dari listing sejauh dapat dibaca; dibangun sebagai H2/H3 sesuai urutan laporan.
