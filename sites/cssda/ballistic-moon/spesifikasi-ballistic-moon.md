# Spesifikasi — Meridian Studio Collective (batch 245, #1221)

Situs: https://meridianstudiocollective.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://meridianstudiocollective.example — judul "Meridian Studio Collective / Established Game Studio / Uk".
- Tidak ada panel pemblokir yang SEEN (tidak ada banner cookie, modal, pop-up, dinding sign-in, pemeriksaan bot).
- Fixed: bar header atas tetap menempel di atas sepanjang scrolling. Di atas ia berupa overlay transparan yang hanya menampilkan logo "Meridian Studio Collective" SEEN; setelah di-scroll ia menjadi bar hitam solid dengan logo, "ABOUT / GAMES / CAREERS / NEWS" dan ikon Facebook, Instagram, Twitter, dan LinkedIn SEEN.
- Hero: gambar hero gelap full-width menampilkan sosok seperti tengkorak / jam pasir; di tengah dekat bawah, "COMING SOON TO PLAYSTATION 5 AND PC"; tombol "LEARN MORE" kanan bawah; indikator scroll oval kecil kiri bawah. Navigasi header ("ABOUT", "GAMES", "CAREERS", "NEWS" dan ikon sosial) listing-only di paling atas dan baru menjadi SEEN setelah halaman di-scroll dan header berubah hitam solid.
- H1 beranda: NONE — tidak ada H1 di listing halaman dan tidak ada yang SEEN.
- Ringkasan: ABOUT menampilkan Meridian Studio Collective sebagai studio game UK yang berbasis di Woking, Surrey, didirikan oleh developer berpengalaman, fokus pada game sinematik dan membesarkan timnya; GAMES menampilkan Until Dawn yang segera hadir di PlayStation 5 dan PC; CAREERS mengajak orang melihat lowongan; NEWS mencantumkan tiga item Until Dawn bertanggal 2024.
- Heading dalam urutan: H2 "ABOUT" (SEEN); H2 "GAMES" (SEEN); H2 "CAREERS" (SEEN); H2 "NEWS" (SEEN); H2 "JOIN THE CONVERSATION" (SEEN).
- Produk/layanan unggulan: "Until Dawn" (game, di hero dan di GAMES). Tidak ada nama game atau layanan lain yang SEEN. Judul berita SEEN: "Until Dawn coming to PS5 & PC on October 4th", "GDC 2024: The making of Until Dawn", "Until Dawn: A Remake That Sets The Bar For Horror Games".
- Harga: tidak ada — tidak ada harga yang SEEN atau terdaftar di mana pun di beranda.
- Testimoni: tidak ada — tidak ada testimoni dan tidak ada nama testimoni yang diamati di beranda.
- Footer: "Meridian Studio Collective"; "Second Floor, Block B"; "Dukes Court, Duke Street"; "Woking,Surrey"; "GU21 5BH" / "United Kingdom" (ditampilkan di listing sebagai "GU21 5BHUnited Kingdom"); "hello@meridianstudiocollective.example"; "+44 (0)1483948952"; "© 2026 Meridian Studio Collective Ltd. All rights reserved." Navigasi footer SEEN: "ABOUT", "GAMES", "CAREERS", "NEWS" dengan ikon Facebook, Instagram, Twitter, dan LinkedIn.
- Jumlah video dan iframe dari listing halaman: 0 video dan 0 iframe di listing beranda.
- /pricing, /blog, /contact: halaman 404 (judul "Page not found - Meridian Studio Collective", H1 NONE, H2 "Page not found..." listing-only, tidak SEEN). /about dialihkan ke /about/ (H1 "ABOUT" SEEN + H1 kedua "ABOUT THE STUDIO" SEEN). /careers dialihkan ke /careers/ (H1 "CAREERS" SEEN + sub-heading "AT Meridian Studio Collective WE LIKE WORKING WITH PEOPLE THAT ARE OUT OF THIS WORLD" SEEN + H2 "JOIN US AT Meridian Studio Collective" SEEN).

## §2 Struktur halaman
- `index.html` — beranda (header fixed transparan → hitam solid + hero + ABOUT + GAMES + CAREERS + NEWS + JOIN THE CONVERSATION + footer).
- `pricing.html` — halaman 404 (H1 NONE + H2 "Page not found..." listing-only + header + footer + area hitam kosong).
- `about.html` — halaman ABOUT (H1 "ABOUT" SEEN + H1 "ABOUT THE STUDIO" SEEN + ringkasan studio).
- `blog.html` — halaman 404 (sama seperti /pricing).
- `contact.html` — halaman 404 (sama seperti /pricing).
- `careers.html` — halaman CAREERS (H1 "CAREERS" SEEN + sub-heading + H2 "JOIN US AT Meridian Studio Collective" SEEN).
- `style.css` — gaya (header fixed; hero gelap; font Montserrat).
- `script.js` — catatan.

## §3 Homepage
- Atas seperti SEEN: kiri atas logo "Meridian Studio Collective"; gambar hero gelap full-width (sosok seperti tengkorak / jam pasir); di tengah dekat bawah "COMING SOON TO PLAYSTATION 5 AND PC"; tombol "LEARN MORE" kanan bawah; indikator scroll oval kecil kiri bawah.
- H1: NONE.
- Ringkasan: studio game UK di Woking, Surrey, game sinematik, tim berkembang (lihat §1).
- Heading dalam urutan halaman (semua SEEN): H2 "ABOUT"; H2 "GAMES"; H2 "CAREERS"; H2 "NEWS"; H2 "JOIN THE CONVERSATION".
- Produk unggulan: "Until Dawn" (game). Judul berita SEEN: "Until Dawn coming to PS5 & PC on October 4th"; "GDC 2024: The making of Until Dawn"; "Until Dawn: A Remake That Sets The Bar For Horror Games".
- Harga: tidak ada. Testimoni: tidak ada.
- Footer: "Meridian Studio Collective"; "Second Floor, Block B"; "Dukes Court, Duke Street"; "Woking,Surrey"; "GU21 5BH"; "United Kingdom"; "hello@meridianstudiocollective.example"; "+44 (0)1483948952"; "© 2026 Meridian Studio Collective Ltd. All rights reserved."; nav footer "ABOUT", "GAMES", "CAREERS", "NEWS".
- Area kosong: saat scrolling beberapa gambar pending pada saat sampling (4, lalu 7, lalu 7, lalu 4, lalu 3), meskipun gambar-gambar seksi sendiri tampil dengan overlay pink/biru. Di tampilan footer terakhir, blok biru/ungu solid besar di atas "JOIN THE CONVERSATION" tidak menunjukkan konten yang terlihat di screenshot.

## §4 Sub-halaman
- /pricing: H1 NONE. Satu-satunya heading adalah level 2, "Page not found...", listing-only dan tidak SEEN di screenshot. Tidak ada fakta pricing yang dapat diamati; halaman hanya menampilkan header, blok kontak footer, dan bar copyright, dengan area hitam kosong besar di bawah. Sama setelah satu retry.
- /about: dialihkan ke https://meridianstudiocollective.example H1 "ABOUT" SEEN di hero, dan H1 kedua "ABOUT THE STUDIO" SEEN di bawahnya. Fakta kunci di atas, diringkas: studio di Woking, Surrey, UK, dengan tim yang berkembang dan bekerja pada game sinematik; seksi ini mengajak pembaca mempelajari lebih lanjut tentang studio. Judul "About - Meridian Studio Collective".
- /blog: H1 NONE. Satu-satunya heading adalah level 2, "Page not found...", listing-only dan tidak SEEN. Tidak ada fakta blog yang dapat diamati; tata letak seperti /pricing. Sama setelah satu retry.
- /contact: H1 NONE. Satu-satunya heading adalah level 2, "Page not found...", listing-only dan tidak SEEN. Tidak ada formulir kontak atau fakta kontak yang dapat diamati di atas selain detail kontak footer yang sudah dicantumkan di §3; tata letak seperti /pricing. Sama setelah satu retry.
- /careers: dialihkan ke https://meridianstudiocollective.example H1 "CAREERS" SEEN, dengan sub-heading "AT Meridian Studio Collective WE LIKE WORKING WITH PEOPLE THAT ARE OUT OF THIS WORLD" SEEN. Di bawahnya, H2 "JOIN US AT Meridian Studio Collective" SEEN, dengan copy pengantar yang diringkas sebagai: studio game yang berdedikasi menciptakan game sinematik cutting-edge, digerakkan oleh inovasi, mengajak pembaca bergabung. Judul "Careers - Meridian Studio Collective".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 17 `<img>` di HTML mentah.
- Gerakan: tidak ada gerakan yang teramati di browser. Framing hero identik di screenshot sebelum scrolling, setelah Home, dan setelah reload; tidak ada video yang terlihat berputar dan tidak ada durasi animasi yang dinyatakan.
- Loading: gambar pending saat sampling (4, 7, 7, 4, 3); blok biru/ungu solid besar di atas "JOIN THE CONVERSATION" tanpa konten terlihat; area hitam kosong besar di bawah footer halaman 404. Varian reload: tidak ada yang diamati.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: Montserrat (Google Fonts, weights 400/500/700/800) — `font-family: 'Montserrat', sans-serif`.
- Warna token: latar gelap #000; putih #fff; aksen ungu gelap #6b1b45; biru kehijauan #3b8498; abu-abu #d3d3d3; var(--bm-col-1) sampai var(--bm-col-5) untuk pemisah menu.
- Elemen utama: `header { position:fixed; top:0; left:0; right:0; height:85px; z-index:99; background-color:#000; }` (fixed terverifikasi di CSS — cocok dengan browser); `.homepage header { top:-85px; transition:all 150ms ease; }` lalu `top:0px` (header meluncur masuk); `.home_hero { height:calc(var(--vh, 1vh) * 100); position:relative; }`.

## §7 Animasi — ringkasan
- Animasi terukur (CSS): fadeIn 3s ease (.home_hero .bg_vid); wheel 2s infinite (.mouse:before, indikator scroll); bounce 500ms (.home_panel .cta:hover svg).
- Transisi: header all 150ms ease; menu mobile all 300ms ease; overlay panel all 1500ms ease; CTA all 150ms ease; hamburger (hamburgers.min.css) 75ms–.22s dengan cubic-bezier.
- Keyframes: bounce, fadeIn, wheel.
- Easing tersering: ease-out ×32, ease ×26, cubic-bezier(.55,.055,.675,.19) ×20, cubic-bezier(.215,.61,.355,1) ×20 (sebagian besar dari hamburger).
- prefers-reduced-motion: TIDAK ADA (0 penyebutan di CSS).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header tetap di atas (fixed) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Header meluncur masuk (.homepage header) | 0,15 detik (transition:all 150ms ease, terverifikasi di CSS) | ease | Terverifikasi |
| 3 | Hero fade-in (.home_hero .bg_vid) | 3 detik (fadeIn 3s ease, terverifikasi di CSS) | ease | Terverifikasi |
| 4 | Indikator scroll (.mouse:before wheel) | 2 detik (wheel 2s infinite, terverifikasi di CSS) | tidak tercatat | Terverifikasi |
| 5 | Ikon CTA hover (bounce) | 0,5 detik (bounce 500ms, terverifikasi di CSS) | tidak tercatat | Terverifikasi |
| 6 | Overlay panel (.home_panel:after) | 1,5 detik (transition:all 1500ms ease, terverifikasi di CSS) | ease | Terverifikasi |
| 7 | Menu mobile (.mobile_menu) | 0,3 detik (transition:all 300ms ease, terverifikasi di CSS) | ease | Terverifikasi |
| 8 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS) | tidak berlaku (tidak ada aturan motion terkurangi) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 17 `<img>` di HTML mentah.
- Area kosong: gambar pending saat sampling (4, 7, 7, 4, 3); blok biru/ungu solid besar di atas "JOIN THE CONVERSATION" tanpa konten terlihat; area hitam kosong besar di bawah footer halaman 404.

## §10 Testimoni
- Tidak ada testimoni dan tidak ada nama testimoni yang diamati di beranda.

## §11 Harga
- Tidak ada harga yang SEEN atau terdaftar di mana pun di beranda.

## §12 Perbedaan dan catatan
- Raw vs browser — H1: mentah 0, listing 0 — sama (beranda tanpa H1).
- Raw vs browser — video: mentah 0, listing 0 — sama. Namun CSS mendefinisikan `.home_hero .bg_vid video` dengan `animation: fadeIn 3s ease`, sementara tidak ada elemen `.bg_vid` dan tidak ada `<video>` di HTML mentah — animasi fadeIn terukur di CSS tetapi elemennya tidak ada di mentah, menunggu Moy.
- Raw vs browser — iframe: mentah 0, listing 0 — sama.
- Raw vs browser — header: `header { position:fixed; ... }` di CSS — cocok dengan browser (header fixed), build memakai header fixed.
- Blok biru/ungu solid besar di atas "JOIN THE CONVERSATION" tidak menunjukkan konten di screenshot — tidak dibangun sebagai konten, hanya dicatat.
