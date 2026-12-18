# Spesifikasi — Clearway Digital (batch 237, #1181)

Situs: https://clearwaydigital.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://clearwaydigital.example — tanpa redirect — judul "Clearway Digital".
- TIDAK ADA banner cookie, modal, pop-up, sign-in wall, atau bot check di keenam halaman mana pun; tidak ada teks cookie yang muncul. Satu-satunya elemen pemblokir layar penuh adalah preloader/layar loading hitam, terlihat di setiap pemuatan pertama, reload, dan navigasi sub-halaman: persentase serif besar di tengah (nilai yang teramati termasuk 30%, 66%, 70%, 83%, 86%, 88%, dan 100%; listing dan screenshot kadang berbeda pada tangkapan yang sama, mis. 30% di listing versus 83% di screenshot) dan, pada pemuatan homepage pertama, grid enam gambar fashion di atas hitam. Preloader menutupi seluruh viewport sampai hilang sendiri, setelah menunggu kira-kira 5–10 detik (pada pemuatan pertama hilang setelah scrolling); tidak butuh klik. Teks "100%" tetap ada di listing halaman setelah halaman visual dimuat. Tombol "Menu" dengan garis hamburger terlihat di kanan atas sepanjang waktu, tetapi tidak dibuka (klik dilarang).
- TIDAK ADA H1 di KEENAM halaman — listing tidak memuat elemen heading sama sekali, dan tidak ada H1 yang terlihat secara visual. Nama besar itu adalah gambar/tautan logo ("Clearway Digital Logo"), bukan heading.
- Header: nama script besar "Clearway Digital" yang sangat besar dan abu-abu pucat di atas (menyusut menjadi logo kecil di kiri atas saat scrolling), tombol "Menu" di kanan atas.
- Hero: tiga gambar berdampingan — sepatu hak tinggi hitam, emas, dan merah dengan clutch emas; seorang wanita memakai kemeja perak mengalir dengan latar gelap; dan seorang wanita memakai kemeja berenda dengan bunga. Di bawah gambar, di kiri, teks intro dan tautan "Contact me for styling advice or to book your introductory consultation now.", dengan elemen kecil melingkar/berputar "Explore my services" di kanan bawah blok itu.
- Ringkasan: Clearway Digital adalah stylist dan konsultan fashion berbasis London yang menawarkan styling, kurasi wardrobe, dan personal shopping; membantu segalanya mulai dari mendefinisikan gaya personal hingga perombakan wardrobe lengkap, busana acara, dan menemukan outfit yang sempurna, bekerja satu-satu secara langsung atau virtual, dan mengundang kontak untuk booking konsultasi pengantar.
- TANPA nama produk/layanan dan TANPA harga di homepage. TANPA testimoni (tidak ada teks dan tidak ada nama testimoni).
- Footer: "Site by", "DashDigital ®", "Stylist & Fashion Consultant", "© Clearway Digital", "hello@clearwaydigital.example", "@clearwaydigital". Tidak ada nomor telepon atau alamat pos di footer.
- 0 video dan 0 iframe di homepage (dan tidak ada yang terdaftar di sub-halaman mana pun).
- /pricing, /blog, dan /careers menampilkan KONTEN HOMEPAGE (tanpa redirect, tanpa error — judul tetap "Clearway Digital"); /about TANPA H1, potret + "Born in Johannesburg and raised in London," (Royal Ballet School, Condé Nast, Burberry, Harrods, Liberty); /contact TANPA H1, "Let's talk styling" + hello@clearwaydigital.example + +44 7810 885546 + "London, UK" + "Instagram" + "LinkedIn"; tarif listing-only DI BAWAH viewport atas (lihat §11).

## §2 Struktur halaman
- `index.html` — homepage (header + nama besar + tiga gambar hero + intro + "Explore my services" + footer; preloader hitam).
- `pricing.html` — konten homepage (judul "Clearway Digital"; tanpa H1; tanpa pricing/harga/paket/layanan).
- `about.html` — tanpa H1; nama script besar + foto potret + "Born in Johannesburg and raised in London," + ringkasan (Royal Ballet School, Condé Nast, Burberry, Harrods, Liberty).
- `blog.html` — konten homepage (judul "Clearway Digital"; tanpa H1; tanpa judul postingan/tanggal/kutipan/daftar).
- `contact.html` — tanpa H1; foto besar + overlay "Let's talk styling" + blok kontak + tarif (listing-only, di bawah viewport atas).
- `careers.html` — konten homepage (judul "Clearway Digital"; tanpa H1; tanpa pekerjaan/lowongan).
- `style.css` — gaya (krem #faf3eb, hitam #000; token terukur dari terminal).
- `script.js` — catatan + preloader memudar setelah jeda.

## §3 Homepage
- Header: logo "Clearway Digital" (script besar, menyusut saat scroll menjadi logo kecil di kiri atas); tombol "Menu" di kanan atas (tidak dibuka).
- Nama besar "Clearway Digital" yang sangat besar dan abu-abu pucat di atas; tiga gambar hero berdampingan (sepatu hak tinggi hitam, emas, merah + clutch emas; wanita berkemeja perak mengalir, latar gelap; wanita berkemeja berenda dengan bunga).
- Teks intro di kiri + tautan "Contact me for styling advice or to book your introductory consultation now."; elemen melingkar/berputar "Explore my services" di kanan bawah blok intro (listing merender teks animasinya sebagai "E x p l o r e E x p l o r e m y  s e r v i c e s m").
- Baris "London-based", "stylist & fashion consultant", dan "Styling, wardrobe curation and personal shopping" adalah teks polos di listing, bukan heading.
- Ringkasan (stylist/konsultan fashion London; styling, kurasi wardrobe, personal shopping; definisi gaya personal sampai perombakan wardrobe lengkap, busana acara, outfit sempurna; satu-satu langsung/virtual; booking konsultasi pengantar).
- Preloader hitam di setiap pemuatan (persentase serif, hilang sendiri ~5–10 detik).
- Footer: "Site by", "DashDigital ®", "Stylist & Fashion Consultant", "© Clearway Digital", "hello@clearwaydigital.example", "@clearwaydigital".

## §4 Sub-halaman
- /pricing: TIDAK ADA H1. Bagian atas persis atas homepage — nama besar yang sama, tiga gambar yang sama, intro yang sama, footer yang sama. Tidak ada pricing, harga, paket, atau nama layanan di atas. Retry memberikan hasil yang sama.
- /about: TIDAK ADA H1. Atas: nama script besar, foto potret Clearway Digital dalam gaun hitam, dan teks yang diawali "Born in Johannesburg and raised in London,". Salinan atas diringkas: berlatih balet termasuk di Royal Ballet School, pindah ke fashion di Condé Nast, stylist in-house di Burberry, Harrods, dan Liberty, pengalaman styling hampir dua dekade.
- /blog: TIDAK ADA H1. Bagian atas persis atas homepage, seperti /pricing. Tidak ada judul postingan blog, tanggal, kutipan, atau daftar di atas. Retry memberikan hasil yang sama.
- /contact: TIDAK ADA H1. Atas: foto besar dengan teks overlay "Let's talk styling" dan, di kanan bawah, blok kontak "hello@clearwaydigital.example", "+44 7810 885546", "London, UK", "Instagram", "LinkedIn". Salinan atas diringkas: undangan untuk menghubungi tentang styling. Tarif muncul di listing DI BAWAH viewport atas (lihat §11).
- /careers: TIDAK ADA H1. Bagian atas persis atas homepage. Tidak ada pekerjaan, lowongan, atau salinan careers di atas. Retry memberikan hasil yang sama.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 39 `<img>` di HTML mentah; browser: 13 terdekod, 0 pending, 0 tidak tersedia di layar loading; 5 terdekod di atas yang dimuat; 3–5 terdekod saat scrolling.
- Animasi teramati browser: persentase preloader naik dan grid enam gambar ditampilkan; saat scrolling, nama besar menyusut dan gambar hero bergerak ke atas dengan laju lebih lambat daripada teks (parallax), dan teks "Explore my services" muncul sebagai elemen kecil melingkar/berputar. Tidak ada durasi yang diukur dari browser.
- Varian setelah reload: identik (preloader hitam yang sama, atas krem yang sama, tiga gambar yang sama, intro yang sama, footer yang sama).

## §6 Warna dan tipografi (terukur dari terminal)
- Warna tersering di CSS inline: #fff (17×), #faf3eb (krem, 15×), #000 (12×), #ede4e1 (7×), #ddd, #222, #c4c4c4.
- Font: "GT Walsheim", Ogg, "Helvetica Neue", Helvetica, sans-serif.
- Preloader: position:fixed, background #000; .pace-progress font Ogg, warna #faf3eb, font-size 6vw. .nav-wrap position:fixed; .menu position:fixed.

## §7 Animasi — ringkasan
- Keyframes: hanya 1 @clearwaydigital di CSS (spin — spinner lightbox Webflow, .8s linear infinite; BUKAN elemen "Explore my services").
- Transisi terukur: top .4s ease-in-out; opacity .2s; opacity 750ms cubic-bezier(.23,1,.32,1); opacity 375ms ease-in-out; opacity 1.5s cubic-bezier(.76,0,.24,1) (fade preloader); transform .3s; background-color .1s / color .1s; transform .3s, opacity .3s.
- Easing tersering: ease-in-out (6×), linear (2×), cubic-bezier(.23,1,.32,1) (2×), cubic-bezier(.76,0,.24,1) (2×).
- prefers-reduced-motion: TIDAK ADA di CSS (0 aturan).
- Parallax + nama menyusut digerakkan scroll (Locomotive Scroll, JS-driven) — durasi tidak tercatat.
- Menu (.menu) position:fixed di CSS; .nav-wrap position:fixed di CSS.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Preloader hitam (persentase serif, hilang sendiri) | ~5–10 detik (teramati browser) | tidak tercatat | Belum terverifikasi |
| 2 | Preloader fade-out (opacity) | 1.5s (terukur di CSS) | cubic-bezier(.76,0,.24,1) | Terverifikasi |
| 3 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 4 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 5 | prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |
| 6 | Jumlah @clearwaydigital di CSS | Hanya 1 @clearwaydigital di CSS (spin) | Hanya 1 @clearwaydigital di CSS (spin) | Terverifikasi |
| 7 | Nav (Menu) tetap di atas | .nav-wrap position:fixed (terverifikasi di CSS) | tidak berlaku (tetap menempel) | Terverifikasi |
| 8 | Transisi umum di CSS | .1s / .2s / .3s / .4s / 375ms / 750ms (terukur di CSS) | ease-in-out | Terverifikasi |
| 9 | Nama besar menyusut + hero parallax saat scroll (Locomotive Scroll, JS-driven) | tidak tercatat (JS-driven) | tidak tercatat | Belum terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 15/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 39 `<img>` di HTML mentah; browser 13 terdekod, 0 pending, 0 tidak tersedia di layar loading.
- Tidak ada gambar rusak yang dilaporkan dan tidak ada area kosong yang tersisa setelah pemuatan, selain preloader hitam itu sendiri.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage; tidak ada nama testimoni dan tidak ada teks testimoni.

## §11 Harga
- Homepage: tidak ada nama produk/layanan dan tidak ada harga di mana pun.
- /contact (listing-only, DI BAWAH viewport atas; dibangun di bagian bawah halaman contact dengan catatan): "Day Rate from £650", "Half Day Rate from £400", "Digital Edit from £275", "Post Consultation Styling Support from £125"; "All consultations are tailored to individual needs and rates vary accordingly."; "N.B. For consultations a 50% deposit is required upon booking and I honour a 48 hour cancellation notice for a full refund. Please note, for first time bookings, consultations must be carried out in person or on FaceTime." (nilai dari HTML mentah halaman contact — lihat §12).

## §12 Catatan dan perbedaan
- **Terminal OK:** homepage 182.236 byte; CSS inline 145.146 karakter dalam 3 blok `<style>` (Webflow, 0 href CSS eksternal); halaman contact 165.965 byte. H1 mentah ×0 (tidak ada elemen heading sama sekali di HTML mentah); video mentah 0; iframe mentah 0; img mentah 39.
- **Raw vs browser — tarif:** laporan observasi menyebut "Day Rate from £650", "1/2 Day Rate from £350" (listing-only di bawah viewport atas). HTML mentah halaman contact memuat "Day Rate from £650", "Half Day Rate from £400", "Digital Edit from £275", "Post Consultation Styling Support from £125" — TIDAK ada "£350" di HTML mentah. Build mengikuti HTML mentah (Half Day Rate from £400); selisih dicatat di sini dan di laporan beda.
- **Raw vs browser — "Let's talk styling":** teks overlay terlihat secara visual di /contact tetapi TIDAK ada di HTML mentah (dirender JS/gambar) — dibangun sebagai teks overlay, dicatat di sini.
- **Raw vs browser — "Explore my services":** teks tidak ada di HTML mentah homepage (dirender JS sebagai teks animasi); listing merendernya sebagai "E x p l o r e E x p l o r e m y  s e r v i c e s m" — dibangun sebagai tautan "Explore my services" dalam elemen melingkar.
- **Menu:** item menu di HTML mentah: Home, Services, Gallery, About, Contact, Testimonials (menu tidak dibuka selama observasi).
- **Preloader:** persentase persis tidak dapat dipastikan (listing vs screenshot kadang berbeda pada tangkapan yang sama).
- **Judul tab:** homepage/pricing/blog/careers "Clearway Digital"; about "About | Clearway Digital"; contact "Contact | Clearway Digital".
- **Redirect:** tidak ada redirect di keenam halaman.
- **§8A counts:** V=8, B=2, X=0. Filled: 15/20.
