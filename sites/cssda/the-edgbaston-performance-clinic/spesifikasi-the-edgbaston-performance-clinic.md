# Spesifikasi — Serene Path (batch 241, #1205)

Situs: https://serenepath.example (redirect ke https://serenepath.example). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Beranda: https://serenepath.example (dimasukkan tanpa "www", mendarat dengan "www"); judul "Osteopathy, Massage and Sports Medicine Serene Path Westbridge".
- TIDAK ADA H1 di beranda (tidak ada H1 di listing halaman); teks hero terbesar adalah H2 "Osteopath in Westbridge".
- Header fixed (logo "Serene Path", nav Osteopathy, Sports Injuries, Sports Serene Path, Team, Contact, Blog); tombol back-to-top "^" fixed kanan bawah mulai pertengahan halaman.
- Hero foto gelap sprinter di blok start; panel biru "Book an Appointment" dengan tombol "Book Now"; logo "Our Clients" untuk Team Albion, Ashford Vale FC, dan Westbridge City.
- Layanan: Osteopathy; Massage; Sports Medicine; Sports Psychology & Motivation; Sports Nutrition; Serene Path Coaching. Dinyatakan eksplisit tidak ada harga di homepage — tidak ada harga, "£", atau biaya yang muncul di listing halaman atau di screenshot mana pun.
- TIDAK ADA testimoni.
- Footer: "Useful Links", "The Serene Path Priory Club", "Sir Hollis Road", "Serene Path", "WB1 0ZZ", "© 2026 Serene Path." Tidak ada nomor telepon atau alamat email di footer.
- 0 video, 0 iframe di homepage.

## §2 Struktur halaman
- `index.html` — beranda (header fixed + hero sprinter + H2 "Osteopath in Westbridge" + Book an Appointment + Our Services + Our Clients + bagian penjelasan + Meet The Team + footer + back-to-top). TIDAK ADA H1.
- `pricing.html` — halaman 404 (H1 "404" + H2 "Page Not Found" + tombol "Back Home" + header + footer).
- `about.html` — halaman 404 (sama seperti /pricing).
- `blog.html` — halaman blog (H1 "Our Serene Path Blog" + "News and helpful information" + 3 artikel + header + footer).
- `contact.html` — halaman kontak (H1 "Contact Us" + telepon + alamat + formulir + panel iframe + header + footer).
- `careers.html` — halaman 404 (sama seperti /pricing).
- `style.css` — gaya (putih + biru #3d85c6 / #32d6ff + ungu gelap #2f2361; Humanist Sans + Geometric Sans; token terukur dari terminal).
- `script.js` — catatan + header fixed + back-to-top fixed.

## §3 Homepage
- Atas (SEEN): foto hero gelap berupa sprinter di blok start, dengan logo header dan navigasi di atasnya. Judul hero "Osteopath in Westbridge" SEEN, dengan "Serene Path" SEEN di bawahnya. Di bawah hero, "Serene Path" SEEN lagi, dengan baris miring "Providing leading experts in Human Serene Path." SEEN. Panel biru "Book an Appointment" dengan tombol "Book Now" SEEN di kanan, dan logo "Our Clients" untuk Team Albion, Ashford Vale FC, dan Westbridge City SEEN.
- H1: tidak ada. Tidak ada H1 di listing halaman, sehingga tidak ada teks H1 yang dapat dilaporkan; teks hero terbesar adalah H2.
- Sub-copy (diringkas): klinik menyajikan dirinya sebagai klinik osteopati, sports medicine, dan fisioterapi Westbridge, menjelaskan apa yang dilakukan osteopath, bagaimana osteopati dan pijat dapat membantu performa olahraga dan atlet, apa itu sports medicine dan sports Serene Path, apa itu cedera olahraga, bagaimana corporate sports dapat membantu, dan memperkenalkan timnya.
- Heading dalam urutan halaman: H2 "Osteopath in Westbridge" (SEEN); H3 "Serene Path" (SEEN); H2 "Serene Path" (SEEN); H3 "Providing leading experts in Human Serene Path." (SEEN); H3 "Our Services" (SEEN); H3 "Osteopathy" (SEEN); H3 "Massage" (SEEN); H3 "Sports Medicine" (SEEN); H3 "Sports Psychology & Motivation" (listing-only); H3 "Sports Nutrition" (listing-only); H3 "Serene Path Coaching" (listing-only); H3 "Our Clients" (SEEN); H2 "Osteopathy, Sports Medicine & Physiotherapy in Westbridge" (SEEN); H3 "What do osteopaths do?" (SEEN); H3 "How can osteopathy help with sports Serene Path?" (SEEN); H2 "Osteopathy" (SEEN); H3 "What does osteopathy do for athletes?" (SEEN); H2 "Massage" (SEEN); H3 "How can massage help with sports Serene Path?" (SEEN); H2 "Sports Medicine" (SEEN); H3 "What does Sports Medicine do for athletes?" (SEEN); H2 "Sports Serene Path" (SEEN); H3 "Why is Sports Serene Path important?" (SEEN); H2 "Sports Injuries" (SEEN); H3 "What are Sports Injuries?" (SEEN); H2 "Corporate Sports" (SEEN); H3 "How can Corporate Sports help?" (SEEN); H2 "Meet The Team" (listing-only); H3 "Our team has a range of expertise in Sports Medicine, Physiotherapy, Osteopathy, Nutrition, Strength and Conditioning and more." (listing-only); H3 "The Serene Path Priory Club" (listing-only); H4 "Useful Links" (SEEN di footer); H4 "The Serene Path Priory Club" (SEEN di footer).
- Footer (string persis): "Useful Links"; "The Serene Path Priory Club"; "Sir Hollis Road"; "Serene Path"; "WB1 0ZZ"; "© 2026 Serene Path." Tidak ada nomor telepon atau alamat email di footer.

## §4 Sub-halaman
- /pricing: H1 "404" (SEEN); H2 "Page Not Found" (SEEN). Salinan atas: hanya tombol "Back Home" dan footer standar. Tidak ada konten, fakta, atau harga pricing yang dapat diamati. Judul: "Page not found - Serene Path".
- /about: H1 "404" (SEEN); H2 "Page Not Found" (SEEN). Salinan atas: hanya tombol "Back Home" dan footer standar. Tidak ada konten about yang dapat diamati. Judul: "Page not found - Serene Path".
- /blog: H1 "Our Serene Path Blog" (SEEN); sub-copy "News and helpful information" (SEEN). Fakta kunci di atas: tiga artikel SEEN — "Work Related Injuries" (Injuries, 29th October 2019), "What is Sciatica?" (Education, 29th October 2019), dan "Quadricep Tendonitis" (Education, 29th October 2019). Judul: "Blog - Serene Path".
- /contact (URL akhir /contact-us/): H1 "Contact Us" (SEEN). Salinan atas, diringkas: detail kontak dan formulir kontak. Fakta kunci: telepon "0100 000 0001" (SEEN); alamat "The Serene Path Priory Club", "Sir Hollis Road", "Serene Path", "WB1 0ZZ" (SEEN). Field formulir di listing, SEEN di screenshot, adalah "Name*", "Email", "Telephone*", "Message*", CAPTCHA, dan "Submit" — tidak ada yang diisi. Satu iframe ada di listing halaman (listing-only); isinya tidak SEEN, dan kartu putih di bawah formulir di atas tampak kosong di screenshot. Judul: "Contact us - Serene Path".
- /careers: H1 "404" (SEEN); H2 "Page Not Found" (SEEN). Salinan atas: hanya tombol "Back Home" dan footer standar. Tidak ada konten careers yang dapat diamati. Judul: "Page not found - Serene Path".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing homepage; 0 di HTML mentah homepage. Gambar: 19 `<img>` di HTML mentah.
- Animasi teramati: tidak ada video autoplay atau elemen bergerak yang SEEN; gambar statis di screenshot. Satu-satunya pengamatan terkait gerakan adalah header yang fixed dan tombol back-to-top yang muncul saat scrolling.
- Kegagalan: tidak ada gambar yang pernah dilaporkan tidak tersedia (0 tidak tersedia di setiap tampilan). Tampilan scroll awal melaporkan 1–2 gambar masih pending, tetapi di tampilan berikutnya semua gambar terdekod (0 pending). Anomali visual SEEN berulang di bagian tengah: foto yang sama tampak terbelah/diduplikasi dalam dua salinan bertumpuk dan bergeser (gambar atlet dan sprinter di bagian Osteopathy/Massage dan Sports Medicine). Tidak ada area kosong yang persisten yang SEEN di homepage.
- Varian setelah reload: atas, heading, judul, dan URL identik; 5 gambar terdekod, 0 pending, 0 tidak tersedia; tetap tidak ada banner dan tetap tidak ada H1.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: biru #3d85c6 (38×), biru muda #32d6ff (16×), ungu gelap #2f2361 (14×), merah #ff1053 (18×), merah #ff2323, biru #2AC4EA, latar #f1f7ff, #fff, #000.
- Font: "Humanist Sans" (default) + Geometric Sans 500/600 + Grotesk Sans 400/500 + Rounded Sans 700.

## §7 Animasi — ringkasan
- Keyframes di CSS (37, tema Lumina theme): bounce_in_animation, ctaArrowEnd, ctaArrowLineEnd, ctaArrowLineStart, ctaArrowSVGEnd, ctaArrowSVGStart, ctaArrowStart, ctaArrowStartTeam, ctaArrowTextEnd, ctaArrowTextStart, ctaMinimaLArrow, ctaMinimaLArrowLine, ctaMinimaLArrowOuter, down_arrow_bounce, fadebottom, mouse-scroll-btn-roll-out, mouse-scroll-btn-roll-over, nectarBounceIn, nudgeMouse, portSliderLine, portSliderLine2, pulsate, rightArrowEnd, rightArrowEnd2, rightArrowLineEnd, rightArrowLineStart, rightArrowStart, rightArrowStart2, rightLineEnd, rightLineEnd2, rightLineStart, rightLineStart2, row_bg_zoom_out, spinning_animation, trackBallSlide.
- Durasi terukur: transisi .2s/.3s ease (tersering); .65s cubic-bezier(.05,0.2,.1,1); opacity .65s cubic-bezier(.2,1,.2,1); .7s cubic-bezier(0.2,1,.2,1); transform 1s cubic-bezier(0.2, 0.65, 0.3, 1); transform 1.2s cubic-bezier(0.25, 1, 0.5, 1); 1.25s cubic-bezier(0.3,0.58,0.42,0.9); ctaArrow 0.45s cubic-bezier(0.23, 0.46, 0.4, 1); bounce_in_animation 0.6s ease-in-out; down_arrow_bounce 2.3s infinite; row_bg_zoom_out 2.5s cubic-bezier(0.1,0.55,0.4,1) / 8s cubic-bezier(0.1,0.2,.7,1) forwards.
- prefers-reduced-motion: TIDAK ADA (0 penyebutan di CSS).
- Header: `#header-outer{position:fixed;top:0;left:0;width:100%;z-index:9999;background-color:#fff}`. Back-to-top: `#to-top{position:fixed;right:17px;bottom:0px;transform:translateY(105%)}` + `transition:box-shadow 0.3s cubic-bezier(.55,0,.1,1),background-color 0.1s linear`.
- File CSS tema Lumina theme sempat 403 saat diunduh tanpa Referer; retry 1× dengan Referer + ?ver= berhasil (sesuai aturan maks 1 retry per file).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header tetap di atas (position:fixed) | position:fixed, top:0, z-index:9999 (terverifikasi di CSS; #header-outer) | tidak berlaku (header tetap, tanpa gerakan animasi) | Terverifikasi |
| 2 | Tombol back-to-top "^" fixed kanan bawah | position:fixed, right:17px, bottom:0 (terverifikasi di CSS; #to-top) | tidak berlaku (tombol tetap, tanpa gerakan animasi) | Terverifikasi |
| 3 | 0 `<video>` di HTML mentah | tidak tercatat (hitungan video bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 4 | Transisi umum (tersering di CSS) | 0,2/0,3 detik (tersering di CSS) | ease | Terverifikasi |
| 5 | Elemen muncul (reveal) | 0,65 detik / 0,7 detik (transition .65s cubic-bezier(.05,0.2,.1,1); opacity .7s cubic-bezier(0.2,1,.2,1), terverifikasi di CSS) | cubic-bezier(.05, 0.2, .1, 1) / cubic-bezier(0.2, 1, .2, 1) | Terverifikasi |
| 6 | Zoom latar baris (row_bg_zoom_out) | 2,5 detik / 8 detik (row_bg_zoom_out 2.5s cubic-bezier(0.1,0.55,0.4,1) / 8s cubic-bezier(0.1,0.2,.7,1) forwards, terverifikasi di CSS) | cubic-bezier(0.1, 0.55, 0.4, 1) / cubic-bezier(0.1, 0.2, .7, 1) | Terverifikasi |
| 7 | Panah bawah memantul (down_arrow_bounce) | 2,3 detik (down_arrow_bounce 2.3s infinite, terverifikasi di CSS) | ease (default CSS, tanpa timing-function di shorthand) | Terverifikasi |
| 8 | Elemen masuk memantul (bounce_in_animation) | 0,6 detik (bounce_in_animation .6s ease-in-out, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 9 | prefers-reduced-motion di CSS | tidak ada di CSS (0 penyebutan) | tidak berlaku (tidak ada aturan PRM) | Terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan lain teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing homepage; 0 di HTML mentah homepage; 1 iframe di listing halaman kontak (listing-only). Gambar: 19 `<img>` di HTML mentah.
- Tidak ada gambar yang dilaporkan tidak tersedia; 1–2 gambar masih pending di tampilan scroll awal, lalu semua terdekod.

## §10 Testimoni
- Tidak ada. Tidak ada bagian testimoni dan tidak ada nama testimoni yang SEEN atau muncul di listing halaman, sehingga tidak ada teks testimoni yang dikutip.

## §11 Harga
- Tidak ada harga di homepage — tidak ada harga, "£", atau biaya yang muncul di listing halaman atau di screenshot mana pun. Tidak ada literal "USD" di situs ini.

## §12 Perbedaan dan catatan
- Raw vs browser — H1 mentah 0, cocok dengan observasi browser (beranda TIDAK ADA H1).
- Raw vs browser — iframe mentah homepage 0 vs listing 0 (cocok); 1 iframe hanya ada di listing halaman kontak, isinya tidak terlihat.
- File CSS tema Lumina theme sempat 403 saat diunduh tanpa Referer; retry 1× dengan Referer + ?ver= berhasil (sesuai aturan maks 1 retry per file); tidak ada bypass.
- Tidak ada literal "USD" di situs ini.
