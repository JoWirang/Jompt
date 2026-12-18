# PROMPT FINAL — REPLIKA Bramble Labs Collective

Bangun ulang website Bramble Labs Collective (https://bramblelabscollective.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan perbaiki typo asli. Jangan ubah angka/harga/tanggal. Harga menu adalah angka polos tanpa simbol mata uang — JANGAN tambahkan simbol mata uang. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Jangan ubah model interaksi. Foto/gambar berhak cipta diganti placeholder yang paling mirip dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Bramble Labs Collective

- URL: https://bramblelabscollective.example
- Jenis situs: company profile / restoran (restoran Meksiko di Verona/Sommacampagna, Italia)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Bramble Labs Collective
- URL: https://bramblelabscollective.example (redirect ke /en)
- Jenis situs: company profile / restoran (restoran Meksiko di Verona/Sommacampagna, Italia)
- Tanggal observasi: 26 Nov 2026 — observasi visual live desktop oleh Agot sendiri via browser; homepage di-reload dua kali
- Judul halaman: "Bramble Labs Collective - Mexican Restaurant in Verona"

## §2. PETA SITUS

Situs BANYAK HALAMAN: homepage (/en) + /en/menu + /en/la-cucina + /en/prenota + /en/contatti; halaman 404 polos untuk /pricing, /about, /blog, /contact, /careers (setelah redirect ke /en/<slug>).

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | /en | / redirect ke /en |
| Menu | /en/menu | Overlay nav "Menu"; "SEE THE MENU" di homepage |
| The kitchen | /en/la-cucina | Overlay nav "The kitchen"; "DISCOVER THE CUISINE" di homepage |
| Book | /en/prenota | Overlay nav "Book"; "PRENOTA ORA"; "BOOK NOW" |
| Contacts | /en/contatti | Overlay nav "Contacts" |
| Pricing | /en/pricing | /pricing redirect ke /en/pricing → 404 polos ("404" / "This page could not be found."); padanan live terdekat: /en/menu (harga item) |
| About | /en/about | /about redirect ke /en/about → 404 polos yang sama; padanan live terdekat: section homepage "WINNER OF THE 2023 TACO AWARD" dan /en/la-cucina |
| Blog | /en/blog | /blog redirect ke /en/blog → 404 polos yang sama; padanan live terdekat: tidak ada |
| Contact | /en/contact | /contact redirect ke /en/contact → 404 polos yang sama; padanan live: /en/contatti |
| Careers | /en/careers | /careers redirect ke /en/careers → 404 polos yang sama; padanan live terdekat: tidak ada |

Catatan peta situs:

- /en/reservation dan /en/our-location keduanya 404; rute booking sebenarnya adalah /en/prenota.
- Bahasa: ENG / ITA (switch "ITA" tidak diklik/diuji).

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Merah gelap | #7A1F1F | Latar, overlay nav, aksen |
| Merah terang | #C1272D | Tombol "+", aksen |
| Krem | #F5EFE4 | Latar utama |
| Hitam | #1A1A1A | Teks utama |
| Putih | #FFFFFF | Teks di atas merah |

## §4. TIPOGRAFI

- Font script untuk logo "Bramble Labs Collective" (teramati).
- Font sans-serif tebal untuk heading besar (teramati).
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Bar atas: "NOW AVAILABLE:" + "BOOK ONLINE".
- Header: logo script "Bramble Labs Collective", "MENU" + tombol merah "+".
- Overlay nav terbuka sebagai lingkaran merah yang membesar dengan cincin teks melingkar berputar.
- Hero: H1 "Bramble Labs Collective" besar; H2/subtext; "Scroll Down".
- Strip gambar scroll-panel horizontal (8 panel) yang bergerak menyamping saat scroll vertikal.
- Footer: "Bramble Labs Collective" raksasa, logo chilli-sun, kontak, "Bramble Labs Collective DI SIMONE BOROTTO & C. S.A.S. | P.IVA 04846540237".

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://bramblelabscollective.example):

1. Bar atas — "NOW AVAILABLE:" + "BOOK ONLINE".
2. Header — logo script "Bramble Labs Collective", "MENU" + tombol merah "+".
3. Hero — H1 "Bramble Labs Collective"; H2/subtext "Bramble Labs Collective welcomes you: immerse yourself in a unique culinary experience to discover the true [taste of Mexico — teks terpotong di tampilan halaman]"; "Scroll Down".
4. "AUTÈNTICA comida mexicana" — "authentic cuisine" — "DISCOVER THE CUISINE".
5. Strip gambar scroll-panel horizontal (8 panel).
6. "WINNER OF THE 2023 TACO AWARD" — "SEE THE MENU".
7. "Buen Provecho!" — "BOOK NOW".
8. Footer — raksasa "Bramble Labs Collective", logo chilli-sun, ikon Instagram dan Facebook, "T. 045 8961478", "hello@bramblelabscollective.example", "Bramble Labs Collective DI SIMONE BOROTTO & C. S.A.S. | P.IVA 04846540237", "ENG" / "ITA", "COOKIE PREFERENCES |", "PRIVACY POLICY |", "CREDITS". Tidak ada baris tahun copyright yang terlihat di footer.

Overlay nav (dibuka): "Home", "The kitchen" (/en/la-cucina), "Menu" (/en/menu), "Book" (/en/prenota), "Contacts" (/en/contatti), plus "PRENOTA ORA", "TELEPHONE", "045 8961478", "hello@bramblelabscollective.example".

Menu (/en/menu): H1 "Menu"; subtext "Autentica comida mexicana" / "Discover our proposals and don't forget to enhance the flavours of our dishes"; item + harga (lihat §7).

The kitchen (/en/la-cucina): H1 "THE COOKING"; subtext "HOW DO WE BRING THE TRUE TASTE OF MEXICO TO YOUR TABLE?"

Book (/en/prenota): "WE ARE LOOKING FORWARD TO WELCOMING YOU AT Bramble Labs Collective", "PRENOTA ORA", "Notice: We inform our customers that, for organisational reasons, we do not accept bookings through social media channels and Google. Thank you for your cooperation!"

Contacts (/en/contatti): H1 "Bramble Labs Collective"; "Via dell'orsa Maggiore, 1 - 37066 Sommacampagna VR"; "TELEPHONE"; "045 8961478"; "GO TO THE MAP".

Halaman 404 polos: "404" / "This page could not be found." — tanpa tombol atau teks lain, halaman putih polos.

## §7. PER SECTION

- Bar atas: "NOW AVAILABLE:" + "BOOK ONLINE".
- Header: logo script "Bramble Labs Collective", "MENU" + tombol merah "+".
- Hero: H1 "Bramble Labs Collective"; H2/subtext terpotong: "Bramble Labs Collective welcomes you: immerse yourself in a unique culinary experience to discover the true [taste of Mexico — teks terpotong di tampilan halaman]"; "Scroll Down".
- "AUTÈNTICA comida mexicana": "authentic cuisine", "DISCOVER THE CUISINE".
- Strip gambar: 8 panel gambar yang bergerak menyamping saat scroll vertikal.
- "WINNER OF THE 2023 TACO AWARD": "SEE THE MENU".
- "Buen Provecho!": "BOOK NOW".
- Footer: lihat §6.
- Menu — harga item (angka polos, tanpa simbol mata uang): "CHICKEN FINGERS" "7.5"; "CAMARONES COCKTAIL" "13"; "TACOS AL PASTOR" "17.5"; "TACOS DE BÌRRIA" "19.5"; "DISCADA" "42"; "MOLCAJETE MAR Y TIERRA (SURF AND TURF MOLCAJETE)" "59"; "MARGARITA (CHOICE OF FROZEN, SMOOTH, ON THE ROCKS)" "8.5"; "ESPRESSO" "2"; "SPICY TOTOPOS WITH SAUCE" "2". Rentang yang teramati di menu: 2 sampai 59. Item menu lain tidak terverifikasi.
- The kitchen: H1 "THE COOKING"; subtext "HOW DO WE BRING THE TRUE TASTE OF MEXICO TO YOUR TABLE?"
- Book: "WE ARE LOOKING FORWARD TO WELCOMING YOU AT Bramble Labs Collective", "PRENOTA ORA", "Notice: We inform our customers that, for organisational reasons, we do not accept bookings through social media channels and Google. Thank you for your cooperation!" — tidak ada form yang terlihat; halaman booking hanya menampilkan tombol "PRENOTA ORA", yang tidak diklik.
- Contacts: H1 "Bramble Labs Collective"; "Via dell'orsa Maggiore, 1 - 37066 Sommacampagna VR"; "TELEPHONE"; "045 8961478"; "GO TO THE MAP" — tidak ada form kontak dan tidak ada field form yang terlihat.
- Harga: tidak ada plan dan tidak ada simbol mata uang (€/$) yang ditampilkan di teks yang diamati; harga menu adalah angka polos. Tidak ada angka uang lain yang terlihat.
- Loader: tidak ada yang terlihat. Homepage di-reload dua kali; di kedua reload hero langsung muncul tanpa spinner, layar logo, atau indikator progres. Durasi: tidak di-timing / tidak tercatat. Catatan: /en/la-cucina dan /en/prenota pertama ter-render sebagai layar merah gelap solid sebelum kontennya muncul — konsisten dengan fade-in, bukan loader yang berbeda.
- Video: tidak ada video atau video embedded yang terlihat di homepage, /en/menu, /en/la-cucina, /en/prenota, atau /en/contatti. Tidak ada autoplay dan tidak ada durasi. Hanya ada gambar/ilustrasi diam.
- Cookie banner: hadir di setiap halaman, tidak diklik. Heading: "Usiamo cookie!" Teks: "Questo sito web utilizza cookie essenziali per garantirne il corretto funzionamento e cookie di tracciamento per capire come interagisci con esso. Questi ultimi verranno impostati solo previo consenso." Tombol/link: "Accetta tutto", "Rifiuta tutto", "Fammi scegliere." Tidak ada pop-up atau modal lain yang terlihat. Tidak ada form yang terlihat di halaman mana pun yang dibuka.

## §8. KOMPONEN & INTERAKSI

- Scrolling vertikal menggerakkan strip gambar horizontal (8 gambar "scroll panel" bergerak menyamping).
- Overlay navigasi terbuka sebagai lingkaran merah yang membesar dengan cincin teks melingkar berputar ("HOME • LA CUCINA • MENU • PRENOTA • CONTATTI •" berulang).
- Ilustrasi bahan besar (kacang, jeruk nipis, alpukat, churros) bergeser/membesar antar posisi scroll.
- Konten halaman fade in saat load di /en/la-cucina dan /en/prenota (layar merah gelap solid dulu).
- Banner cookie di setiap halaman (tidak diklik).
- Tidak ada carousel, marquee, counter, efek typing, atau animasi hover yang teramati.
- Tidak ada form di halaman mana pun yang dibuka.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Strip gambar horizontal bergerak saat scroll vertikal | Scroll | 8 gambar "scroll panel" bergerak menyamping saat scroll vertikal | tidak tercatat | V |
| 2 | Overlay navigasi lingkaran merah membesar + cincin teks berputar | Klik "MENU" | Overlay terbuka sebagai lingkaran merah yang membesar dengan cincin teks melingkar berputar ("HOME • LA CUCINA • MENU • PRENOTA • CONTATTI •" berulang) | 420ms cubic-bezier(.215,.61,.355,1) (toggle/nav-head, delay 200ms saat buka); lingkaran membesar digambar canvas, durasi tidak ada di CSS | V |
| 3 | Ilustrasi bahan besar bergeser/membesar saat scroll | Scroll | Ilustrasi bahan (kacang, jeruk nipis, alpukat, churros) bergeser/membesar antar posisi scroll | 0.8s step-end infinite (shake, .ill-shape path) / imageShake 0.8s step-end, delay 0.2s (.ill-shape image); gerakan scroll-nya digerakkan JS, durasi tidak ada di CSS | V |
| 4 | Konten fade in saat load (/en/la-cucina dan /en/prenota) | Page load | Halaman pertama ter-render sebagai layar merah gelap solid sebelum konten muncul (fade-in) | tidak tercatat | V |
| 5 | Tombol cookie "Accetta tutto" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 6 | Tombol cookie "Rifiuta tutto" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 7 | Tombol cookie "Fammi scegliere." | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 8 | "BOOK ONLINE" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 9 | "PRENOTA ORA" | Klik | Tombol tidak diklik/diuji; alur booking di baliknya tidak diuji | tidak tercatat | B |
| 10 | "GO TO THE MAP" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 11 | "SEE THE MENU" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 12 | "DISCOVER THE CUISINE" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 13 | "BOOK NOW" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 14 | Link media sosial | Klik | Link tidak diklik/diuji | tidak tercatat | B |
| 15 | "PRIVACY POLICY" | Klik | Link tidak diklik/diuji | tidak tercatat | B |
| 16 | "CREDITS" | Klik | Link tidak diklik/diuji | tidak tercatat | B |
| 17 | Pergantian bahasa "ITA" | Klik | Switch tidak diklik/diuji | tidak tercatat | B |
| 18 | Anchor kategori menu | Klik | Anchor tidak diklik/diuji | tidak tercatat | B |
| 19 | Keberadaan video di luar halaman yang tercantum | Page load | Video di luar halaman yang dibuka tidak terverifikasi | tidak tercatat | B |
| 20 | Akhiran persis H2 homepage | Page load | Teks terpotong di tampilan halaman | tidak tercatat | B |
| 21 | Layout mobile | Resize | Layout tidak terverifikasi | tidak tercatat | B |
| 22 | Loader / preloader | Page load | TIDAK ADA loader yang terlihat di kedua reload homepage | tidak tercatat | X |
| 23 | Video | Page load | TIDAK ADA video yang terlihat di homepage, /en/menu, /en/la-cucina, /en/prenota, /en/contatti | tidak tercatat | X |
| 24 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |
| 25 | Modal | Page load | TIDAK ADA modal yang terlihat | tidak tercatat | X |
| 26 | Carousel | Page load | TIDAK ADA carousel yang teramati | tidak tercatat | X |
| 27 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 28 | Counter animasi | Scroll | TIDAK ADA animasi counter yang teramati | tidak tercatat | X |
| 29 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |

Documented: 4 movement(s). Not observed: 25 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabscollective.example (redirect ke /en) — dicek terminal 27 Nov 2026, homepage 170.708 byte, CSS 1 file (2a-gryzx_p5e9.css, 106.449 karakter), total 106.449 karakter.
- Font: GeistSans (Geist Variable, woff2 Geist_Variable-s.p.03oqkqkevsckn.woff2) + "cubano" (display, --font-cubano; file woff2 tidak ditemukan di CSS/HTML mentah) + Hanken (--font-hanken; file tidak ditemukan).
- Warna token: latar gelap rgb(35 0 0) (#230000, page-loader + hero menu), judul hero rgb(89 52 52) (#593434), tombol/lingkaran nav rgb(255 61 61) (#FF3D3D), badan cookie #e0adad.
- Prompt box / elemen utama: tidak ada form prompt; H1 `<h1 class="hero__title js-title">` — .hero--home .hero__title font-size 22.93vw (HP) / 24vw (≥1024px), line-height .85, warna #593434.
- Durasi & easing: | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  | Toggle / nav-head (buka overlay) | 420ms | cubic-bezier(.215,.61,.355,1) (var(--ease-power4)), delay 200ms saat buka | .nav-head__toggle-open/close, CSS |
  | Nav-head sembunyi saat scroll | 300ms | (all) | .nav-head, CSS |
  | Ilustrasi bahan (shake) | 0.8s | step-end, infinite | .ill-shape path (shake), CSS |
  | Ilustrasi bahan (imageShake) | 0.8s | step-end, delay 0.2s, infinite | .ill-shape image (imageShake), CSS |
  | Hero menu bg flip | 1.6s | step-end (turn, scaleX) | .hero--menu .hero__bg.is-animating, CSS |
  | Modal cookie-consent | 250ms (default) / 350ms (bar) | ease | --cc-modal-transition-duration, CSS |
  | Transisi umum | 150–420ms | ease / var(--ease-power4) | CSS |
- Layout & mobile: breakpoint min-width 640/768/1024/1280/1440/1536px; radius tersering 1.5rem; prefers-reduced-motion ada (1 aturan, hanya cookie-consent).
- Yang BELUM TERAMATI: durasi gerakan strip gambar horizontal (scroll-linked, digerakkan JS, tidak ada di CSS); durasi fade-in konten saat load (.page-loader tanpa transition di CSS); durasi cincin teks melingkar overlay nav (digambar canvas); durasi buka/tutup banner cookie (hanya durasi modal .25s/.35s yang terukur).
- Catatan: tidak ada elemen <video> di HTML mentah (konsisten dengan observasi).

## §9. ALUR

- Melihat menu: homepage → "SEE THE MENU" / overlay "Menu" → /en/menu → item + harga (anchor kategori tidak diklik).
- Booking: homepage → "BOOK NOW" / "BOOK ONLINE" / overlay "Book" → /en/prenota → "PRENOTA ORA" (tidak diklik; alur booking di baliknya tidak diuji).
- Kontak: overlay "Contacts" → /en/contatti → "GO TO THE MAP" (tidak diklik).

## §10. RESPONSIF

- Hanya diamati di desktop. Layout mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada halaman pricing/plans; tidak ada blog; tidak ada halaman careers; tidak ada loader; tidak ada video; tidak ada pop-up atau modal; tidak ada form di halaman mana pun yang dibuka; tidak ada carousel, marquee, counter, atau efek typing.

## §12. YANG BELUM PASTI

- Tombol cookie ("Accetta tutto" / "Rifiuta tutto" / "Fammi scegliere."), "BOOK ONLINE", "PRENOTA ORA", "GO TO THE MAP", "SEE THE MENU", "DISCOVER THE CUISINE", "BOOK NOW", link media sosial, "PRIVACY POLICY", "CREDITS", pergantian bahasa "ITA", anchor kategori menu apa pun, dan alur booking di balik "PRENOTA ORA"; apakah pilihan banner cookie berfungsi; keberadaan video di luar halaman yang tercantum; akhiran persis H2 homepage (terpotong di tampilan halaman); dan halaman apa pun yang tidak tercantum di atas, termasuk halaman blog atau careers di bawah slug lain; item menu selain 9 item yang teramati.
- CATATAN REPLIKA: harga menu adalah angka polos tanpa simbol mata uang — replika angka polos apa adanya, JANGAN tambahkan simbol mata uang. H2 homepage yang terpotong direplika dengan teks yang teramati + tanda terpotong + catatan di §12. Tombol cookie di replika menutup banner — perilaku ini tidak terverifikasi di situs asli.
