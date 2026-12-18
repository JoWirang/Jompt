# Spesifikasi — Ridgeline Digital (batch 245, #1225)

Situs: https://ridgelinedigital.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK — Webflow).

## §1 Ringkasan
- Homepage: https://ridgelinedigital.example — judul "Ridgeline Digital Global". SEMUA request langsung ke https://ridgelinedigital.example berakhir di versi www; redirect www diamati untuk setiap halaman. Tidak ada redirect lain yang diamati.
- Panel pemblokir SEEN di setiap halaman yang dikunjungi: modal berjudul "Important Information", dengan tombol "I understand". Ia tidak diklik atau ditutup, sesuai instruksi. String persis singkat SEEN di dalamnya termasuk "Important Information" dan "I understand".
- Tidak ada banner cookie yang SEEN. Tidak ada sign-in wall yang SEEN. Tidak ada bot check / CAPTCHA yang SEEN di beranda. Iframe reCAPTCHA dengan "I'm not a robot" hanya muncul di listing halaman /contact; ia tidak SEEN di screenshot.
- Di /contact, panel kedua SEEN di depan modal, berjudul "Important Notice", merujuk peniruan Telegram. String persis singkat SEEN termasuk "Important Notice" dan "Telegram".
- Yang tetap menempel saat scrolling: header atas (blok logo di kiri atas, "Ridgeline Digital Global" di tengah atas, ikon hamburger/menu di kanan atas) dan modal "Important Information" di area kanan bawah / kanan. Modal mempertahankan posisi viewport yang sama di screenshot berurutan sementara konten halaman bergerak di belakangnya.
- Scrolling bekerja: scrolling ke bawah dalam langkah ~0,7 layar bergerak melalui beranda ke footer. Home bekerja: menekan Home satu kali mengembalikan beranda ke atas. Reload bekerja, dengan varian yang dicatat di §3.
- H1: teks persis "Innovation in blockchain technology" — SEEN sebagian di screenshot ("Innovation" dan sebagian baris berikut terlihat; bagian kanan tertutup modal). Ia bukan NONE.
- Sub-copy, DIRINGKAS: Ridgeline Digital Global menampilkan diri sebagai salah satu perusahaan venture-capital pertama di Asia yang fokus hanya pada teknologi blockchain, memberdayakan perusahaan aset digital tahap awal, dengan statistik di bawah.
- Heading dalam urutan halaman (SEEN vs listing-only): H1 "Innovation in blockchain technology" — SEEN sebagian; H2 "Our Thesis" — SEEN; H2 "Our Core Values" — SEEN; H2 "A New Asset Class" (kemunculan pertama) — SEEN; H2 "Investment Approach" — SEEN; H2 "A New Asset Class" (kemunculan kedua, duplikat di listing) — listing-only; H3 "Token 2049 Singapore" — SEEN, sebagai judul video/kartu; H2 "Next Up" — SEEN; H3 "Learn more about our funds" — SEEN.
- Produk/layanan unggulan, nama persis: tidak ada dana bernama dan tidak ada harga yang diamati. Area Investment Approach menamai "Venture", "Incubation", "Partnerships", dan "Digital Asset Funds" — SEEN. Harga: tidak ada — dinyatakan eksplisit: tidak ada harga yang ditampilkan untuk produk/layanan mana pun di beranda.
- NAMA testimoni saja: tidak ada — tidak ada testimoni dan tidak ada nama testimoni yang SEEN atau terdaftar.
- Detail kontak footer, string persis: "With offices in Asia and North America, get in touch with us at Ridgeline Digital Global"; "North America"; "Toronto"; "Cayman Islands" (ditampilkan di listing sebagai "CaymanIslands"); "Asia"; "Hong Kong"; "© 2022 Ridgeline Digital Global"; "Site by off brand." Tidak ada alamat email, nomor telepon, atau alamat jalan yang SEEN atau terdaftar di footer.
- Jumlah video dan iframe dari listing halaman: 0 elemen video dan 0 elemen iframe. Ada carousel video ("1 of 8") dan tautan "Play Video", tetapi tidak ada elemen `<video>` atau `<iframe>` yang terdaftar untuk beranda.
- Gerakan/animasi yang diamati, TANPA menebak durasi: kotak/kubus gradien biru di hero dan area "Our Core Values" muncul di posisi/susunan berbeda di screenshot berurutan; ikon chevron ke bawah ada; area video menunjukkan "1 of 8". Tidak ada durasi yang dinyatakan.
- Kegagalan pemuatan / area kosong: pemuatan awal dan reload sama-sama pertama menunjukkan layar putih kosong dengan kotak/blok gelap kecil di tengah sebelum konten muncul. Tidak ada area kosong persisten lain yang dikonfirmasi; kartu nilai putih di satu screenshot tengah halaman tampak kosong pada saat itu, yang mungkin keadaan animasi/loading.

## §2 Struktur halaman
- `index.html` — beranda (header fixed + hero + statistik + Our Thesis + Our Core Values + A New Asset Class + Investment Approach + carousel video + Next Up + footer + modal "Important Information").
- `pricing.html` — halaman 404 (tanpa H1; H2 "404" SEEN + teks halaman tidak ditemukan).
- `about.html` — H1 "Our Story & Team" listing-only + "Pioneers of blockchain venture capital" + pernyataan misi + H2 "Our Story" + "Our Team" (listing-only).
- `blog.html` — halaman 404 (tanpa H1; H2 "404" SEEN + teks cannot-be-found).
- `contact.html` — H1 "Contact Ridgeline Digital" listing-only + "Let's Talk" + "Connect with us" + formulir "Full name" / "Email address" / "Message" + iframe reCAPTCHA di listing + panel "Important Notice" di depan modal.
- `careers.html` — H1 "Working with Ridgeline Digital Global" SEEN sebagian + copy pengantar + pekerjaan "Investment Analytics | Intern", "Hong Kong or Toronto" listing-only.
- `style.css` — gaya (header fixed; hero putih; gradien biru).
- `script.js` — catatan.

## §3 Homepage
- Atas seperti SEEN: halaman putih, blok logo di kiri atas, "Ridgeline Digital Global" di tengah atas, ikon hamburger/menu di kanan atas. Teks hero besar di kiri, sebagian tertutup di kanan oleh modal "Important Information". Di bawah hero, statistik SEEN di kiri bawah, termasuk "US dollar 250m" (2016), "US dollar 500m" (2019), "US dollar 2.5bn" (2021), dan "US dollar 6.5bn" (2022) — situs menampilkan literal "USD" (lihat §11); pemuatan pertama menunjukkan layar loading putih kosong dengan kotak/blok gelap kecil di tengah sebelum konten muncul.
- H1: "Innovation in blockchain technology" (SEEN sebagian; bagian kanan tertutup modal).
- Ringkasan: salah satu perusahaan venture-capital pertama di Asia yang fokus hanya pada teknologi blockchain, memberdayakan perusahaan aset digital tahap awal (lihat §1).
- Heading dalam urutan halaman (SEEN kecuali dicatat listing-only): H1 "Innovation in blockchain technology"; H2 "Our Thesis"; H2 "Our Core Values"; H2 "A New Asset Class" (kemunculan pertama); H2 "Investment Approach"; H2 "A New Asset Class" (kemunculan kedua, duplikat di listing — listing-only); H3 "Token 2049 Singapore"; H2 "Next Up"; H3 "Learn more about our funds".
- Produk/layanan: "Venture", "Incubation", "Partnerships", "Digital Asset Funds" (SEEN); tidak ada dana bernama, tidak ada harga.
- Carousel video: "1 of 8" + "Token 2049 Singapore" + tautan "Play Video" — 0 video, 0 iframe (dibangun sebagai panel berlabel, BUKAN pemutar video).
- Footer: "With offices in Asia and North America, get in touch with us at Ridgeline Digital Global"; "North America"; "Toronto"; "Cayman Islands"; "Asia"; "Hong Kong"; "© 2022 Ridgeline Digital Global"; "Site by off brand." Tidak ada email/tel/alamat jalan.
- Modal: "Important Information" + "I understand" (SEEN di setiap halaman; tidak pernah ditutup).
- Varian setelah reload: setelah Home (atas dipulihkan) dan satu reload, tampilan pertama lagi layar loading putih kosong; tampilan berikutnya TIDAK menunjukkan atas, tapi menunjukkan halaman di tengah di "Our Core Values", dengan modal "Important Information" terlihat lagi. Posisi scroll karena itu tidak di atas setelah reload, seperti diamati.

## §4 Sub-halaman
- /pricing: tanpa H1. H2 "404" SEEN, dengan teks halaman bahwa halaman yang dicari tidak dapat ditemukan. Tidak ada fakta pricing yang diamati; halaman ini adalah halaman 404, dikonfirmasi pada satu retry.
- /about: H1 "Our Story & Team" — listing-only, tidak SEEN; screenshot atas hanya menunjukkan modal "Important Information" dan ruang putih kosong, dengan halaman di bawahnya tidak terlihat. Fakta kunci di atas listing-only: "Pioneers of blockchain venture capital" dan pernyataan misi tentang mengidentifikasi dan berinvestasi pada perusahaan aset digital dan wirausahawan yang menjanjikan secara global; H2 "Our Story" dan "Our Team" juga listing-only.
- /blog: tanpa H1. H2 "404" SEEN, dengan teks cannot-be-found yang sama seperti /pricing. Tidak ada fakta blog yang diamati; halaman ini adalah halaman 404, dikonfirmasi pada satu retry.
- /contact: H1 "Contact Ridgeline Digital" — listing-only, tidak SEEN; screenshot atas menunjukkan panel "Important Notice" di depan modal "Important Information" yang blur, menutupi halaman. Fakta kunci di atas listing-only: "Let's Talk", "Connect with us", dan kolom formulir "Full name", "Email address", dan "Message", plus iframe reCAPTCHA di listing. Nama kantor di footer listing: Toronto, Hong Kong, dan Cayman Islands.
- /careers: H1 "Working with Ridgeline Digital Global" — SEEN sebagian ("Working with" terlihat dalam huruf besar, sebagian tertutup modal; "Ridgeline Digital Global" tidak terlihat di screenshot). Fakta kunci SEEN di kiri atas: copy pengantar diringkas sebagai bergabung dengan organisasi yang digerakkan tujuan yang mendukung wirausahawan dan perusahaan blockchain dalam perjalanan mereka mengembangkan era Internet berikutnya. Satu entri pekerjaan di listing di bawah heading atas: "Investment Analytics | Intern", "Hong Kong or Toronto" — listing-only.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 1 di HTML mentah (hero-scale autoplay muted loop — lihat §12). Iframe: 0 di listing; 0 di HTML mentah. Gambar: 62 `<img>` di HTML mentah.
- Gerakan: kotak/kubus gradien biru di hero dan area "Our Core Values" muncul di posisi/susunan berbeda di screenshot berurutan; ikon chevron ke bawah ada; area video menunjukkan "1 of 8". Tidak ada durasi yang dinyatakan.
- Loading: pemuatan awal dan reload sama-sama pertama menunjukkan layar putih kosong dengan kotak/blok gelap kecil di tengah sebelum konten muncul.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: Ppneuemontreal (font-family:Ppneuemontreal, sans-serif; fallback Helvetica Neue, Helvetica, Ubuntu, Segoe UI, Verdana, sans-serif).
- Warna token: navy gelap #13263a; biru Webflow #3898ec; putih #fff; hitam #000; abu #ccc / #333 / #ddd.
- Elemen utama: `.nav-wrapper { z-index:100; width:100%; position:fixed; inset:2em 0% auto; }`; `.fp__nav--wrapper.sticky__wrap { max-height:20em; position:sticky; }`.

## §7 Animasi — ringkasan
- Animasi terukur (CSS): spin .8s linear infinite (loader 40px); swiper-preloader-spin 1s infinite linear; keyframes popupMoveIn / popupOpacityIn / popupOpacityOut / popupOut (ada di CSS tanpa shorthand animation yang memakai durasi — durasi tidak tercatat).
- Transisi: all .2s cubic-bezier(0, 0, 0.2, 1); filter .1s cubic-bezier(0, 0, 0.2, 1); all .45s cubic-bezier(.455,.03,.515,.955); height .6s cubic-bezier(.77,0,.175,1); opacity .6s cubic-bezier(.86,0,.07,1); all .6s; all .4s; .3s opacity; background-color .725s.
- Keyframes: popupMoveIn, popupOpacityIn, popupOpacityOut, popupOut, spin, swiper-preloader-spin.
- Easing tersering: linear ×15; cubic-bezier(.77,0,.175,1) ×6; cubic-bezier(.86,0,.07,1) ×3; cubic-bezier(0, 0, 0.2, 1) ×2; ease ×2.
- prefers-reduced-motion: ADA (1 penyebutan di CSS; aturan #popup — opacity 1, transform none, animation none).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Navigasi fixed (.nav-wrapper) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Modal "Important Information" (keyframes popup) | tidak tercatat (keyframes popupMoveIn/popupOpacityIn ada di CSS tanpa nilai durasi; modal tidak pernah ditutup) | tidak tercatat | Belum terverifikasi |
| 3 | Spinner loader (spin .8s linear) | 0,8 detik (spin .8s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 4 | Transisi umum (all .2s) | 0,2 detik (all .2s cubic-bezier(0,0,0.2,1), terverifikasi di CSS) | cubic-bezier(0, 0, 0.2, 1) | Terverifikasi |
| 5 | Kubus gradien biru bergerak | tidak tercatat (kubus gradien biru bergerak antar screenshot; durasi tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 6 | 1 `<video>` di HTML mentah vs 0 di listing | tidak berlaku (video hero-scale autoplay muted loop, terverifikasi di HTML mentah; video tidak terlihat di browser — build mengikuti listing, 0 video) | tidak berlaku (tidak ada video di build) | Terverifikasi |
| 7 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 8 | prefers-reduced-motion di CSS | ADA (1 penyebutan di CSS; aturan #popup — animation none) | tidak berlaku (tidak ada aturan motion terkurangi) | Terverifikasi |
| 9 | Carousel video "1 of 8" | tidak tercatat (carousel "1 of 8" teramati di browser; interval autoplay tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 10 | Transisi height .6s | 0,6 detik (height .6s cubic-bezier(.77,0,.175,1), terverifikasi di CSS) | cubic-bezier(.77, 0, .175, 1) | Terverifikasi |

§8A counts: V=6, B=4, X=0. Filled: 12/20.

## §9 Media
- Video: 0 di listing; 1 di HTML mentah (`<video class="hero-scale" playsinline loop muted autoplay>`, sumber https://ridgelinedigital.example). Iframe: 0 di listing; 0 di HTML mentah. Gambar: 62 `<img>` di HTML mentah.
- Area kosong: layar loading putih kosong dengan kotak/blok gelap kecil di tengah sebelum konten muncul (pemuatan awal dan reload).

## §10 Testimoni
- Tidak ada — tidak ada testimoni dan tidak ada nama testimoni yang SEEN atau terdaftar.

## §11 Harga
- Tidak ada harga yang ditampilkan untuk produk/layanan mana pun di beranda.
- Statistik hero menampilkan literal "USD" di situs ("USD 250m" 2016, "USD 500m" 2019, "USD 2.5bn" 2021, "USD 6.5bn" 2022) — per aturan, dibangun deskriptif sebagai "US dollar 250m" dst. Literal "USD" ×5 di HTML mentah (termasuk "USD250m", "<USD30m", "USD300m").

## §12 Perbedaan dan catatan
- Raw vs browser — video: mentah 1 (hero-scale autoplay muted loop) vs listing 0 — build mengikuti listing (0 video, panel berlabel), menunggu Moy.
- Raw vs browser — H1: mentah ×1 ("Innovationin blockchaintechnology") vs listing ×1 — sama (spasi hilang di mentah karena span).
- Raw vs browser — iframe: mentah 0, listing 0 — sama.
- Literal "USD" ×5 di HTML mentah — build memakai "US dollar" deskriptif per aturan.
- Modal "Important Information" menutupi sebagian hero/H1 beranda dan atas /about, /contact, /careers; panel "Important Notice" (Telegram) di /contact menutupi lebih lanjut — konten di bawahnya listing-only.
- Reload memulihkan posisi tengah halaman ("Our Core Values"), bukan atas; penyebab persis tidak diamati.
- Carousel video di luar item pertama ("Token 2049 Singapore") dan hitungan "1 of 8" tidak dapat dienumerasi secara visual (carousel tidak diklik).
- Semua halaman redirect ke versi www (https://ridgelinedigital.example).
