# Spesifikasi — Northbound One (batch 234, #1167)

Situs: https://northboundone.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (DIBLOKIR — halaman challenge).

## §1 Ringkasan
- Homepage: bot check pemuatan pertama ("Robot Challenge Screen", "Checking the site connection security", hilang dengan sendirinya, tanpa klik; tab kembali ke homepage). Tidak ada sign-in wall.
- Dialog cookie "Privacy Preference" (H3 "Privacy Preference") di homepage pada pemuatan pertama dan setelah reload, menutupi ~28–30% bawah viewport, meredupkan halaman; tombol "Accept all", "Save", "Accept only essential cookies", "Individual Privacy Preferences", "Cookie Details" + tautan "Privacy Policy"; checkbox "Essentials" (dicentang, dinonaktifkan), "Statistics", "Marketing", "Third party". TIDAK ditutup.
- Header: "MENU", "LANGUAGES", logo "Northbound One" di tengah, "BOOK NOW" kanan atas.
- Hero: gambar selebar layar dengan "BLUE" besar dan "THE INFINITE" di atasnya (terbaca "THE INFINITE BLUE"); gambar hero berubah antar pengamatan tanpa klik — tebing pantai, lengkung teras, koki di dapur (slideshow berputar; durasi tidak diklaim).
- H1: TIDAK ADA. Tidak ada heading level-1 di listing homepage mana pun yang terverifikasi. Teks hero "THE INFINITE BLUE" adalah teks biasa, bukan heading, SEEN di viewport atas.
- H2 "A HAVEN OF SERENITY ON THE AMALFI COAST" (listing-only, di bawah hero). Tiga H2 lain di listing memiliki teks kosong (@e5 setelah salinan taman sebelum "JUNIOR SUITE"; @northboundone setelah "MARINELLA PRIVATE BEACH"; @northboundone sebelum logo footer / area "INSTAGRAM") — teksnya tidak dapat dibaca dan TIDAK dibangun.
- Judul bagian lain muncul sebagai teks biasa / tautan, bukan heading: "LOCATION", "OUR STORY", "MEDITERRANEAN-STYLE GARDENS and SCENIC TERRACES", "MARINELLA PRIVATE BEACH", "INSTAGRAM", "A JOURNEY THROUGH THE FLAVOURS OF THE AMALFI COAST" (SEEN, samar, di kaki area media hitam besar).
- TANPA harga di mana pun; TANPA testimoni. Nama kamar/layanan: "JUNIOR SUITE" (karusel Next/Previous slide) dan "MARINELLA PRIVATE BEACH"; footer mencantumkan 9 nama kamar + tempat makan "ALICI" dan "AQVA RESTAURANT SEASIDE LUNCH AT THE BEACH CLUB".
- Footer: "Via Giovanni Augustariccio, 33", "Amalfi", "84011 SA", "ITALY", "Ph. +39 089 831148", "Fax +39 081 980242", "hello@northboundone.example", "CIN IT065006A13AWFMFVG", "© 2026 Northbound One - all rights reserved", "Marinella SPA - P.IVA 08781691210"; lencana "Relais & Châteaux", "Virtuoso", "1 Michelin 2026 Star".
- 0 video di listing; 0 iframe di listing. Pengguliran bekerja (17 aksi scroll ke footer); Home bekerja. Tidak ada gerakan horizontal (lebar 1919 px).
- /pricing /about /blog /careers: halaman error Chrome HTTP 404 (bukan konten situs). /contact redirect ke /contacts/ REAL (H1 "CONTACTS").

## §2 Struktur halaman
- `index.html` — homepage (TANPA H1; dialog cookie + header + hero "THE INFINITE BLUE" + H2 haven + LOCATION + OUR STORY + gardens + JUNIOR SUITE + MARINELLA PRIVATE BEACH + flavours + INSTAGRAM + footer 9 kamar; TANPA harga/testimoni).
- `pricing.html` — halaman error Chrome (H1 "This northboundone.example page can't be found" + "HTTP ERROR 404" + tombol "Reload").
- `about.html` — halaman error Chrome yang sama.
- `blog.html` — halaman error Chrome yang sama.
- `contact.html` — REAL, redirect ke /contacts/ (H1 "CONTACTS" + H2 "Northbound One" + alamat/telepon/email + "PRESS INQUIRIES" + "HOW TO REACH Northbound One" + formulir "send a message").
- `careers.html` — halaman error Chrome yang sama.
- `style.css` — gaya (krem/putih, teks gelap; warna tidak terukur — terminal diblokir).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Dialog cookie "Privacy Preference": muncul setelah jeda setelah pemuatan/reload, meredupkan halaman; menutupi ~28–30% bawah viewport; footer bawah tertutup di viewport saat dialog tampil. TIDAK ditutup.
- Header: "MENU", "LANGUAGES", logo "Northbound One" tengah, "BOOK NOW" kanan atas.
- Hero: "THE INFINITE BLUE" (teks biasa, bukan heading) SEEN; slideshow berganti adegan (tebing pantai, lengkung teras, koki di dapur) tanpa klik; fade-in saat reload (hero pucat/kusam segera setelah reload, lalu tajam dan lebih gelap).
- H2 "A HAVEN OF SERENITY ON THE AMALFI COAST" (listing-only, di bawah hero).
- "LOCATION" (teks biasa): ringkasan (hotel menghadap desa nelayan Conca dei Marini, beberapa menit dari Amalfi, hotel mewah bintang lima; bertengger 90 meter di atas laut dengan 31 kamar layanan penuh).
- "OUR STORY" (teks biasa): ringkasan (bagian ini hanya terbaca dari listing; sebagian konten tidak terverifikasi visual).
- "MEDITERRANEAN-STYLE GARDENS and SCENIC TERRACES" (teks biasa): ringkasan (taman bergaya Mediterania dan teras pemandangan menghubungkan kamar dan fasilitas ke laut).
- "JUNIOR SUITE" (karusel, tombol "Next slide" / "Previous slide", tidak digunakan) + "MARINELLA PRIVATE BEACH" (teks biasa).
- "A JOURNEY THROUGH THE FLAVOURS OF THE AMALFI COAST" (teks biasa, SEEN samar di kaki area media hitam besar) + "ALICI" + "AQVA RESTAURANT SEASIDE LUNCH AT THE BEACH CLUB".
- "INSTAGRAM" (teks biasa).
- Area kosong: persegi abu-abu kosong besar di area taman/lokasi; area hitam besar di bagian makan/rasa; gambar "pending" saat pengambilan sampel (1–4 sekaligus, termasuk gambar tinggi di bawah lipatan).
- Varian setelah reload: hero pucat/memudar, navigasi header dan banner privasi tidak terlihat; beberapa detik kemudian hero tajam/gelap, header terlihat, banner privasi kembali di bawah. Konten sebaliknya sama.
- Footer: 9 nama kamar (Classic Rooms courtyard view; Superior Room; Deluxe Room Sea View & balcony; Junior Suite Sea view; Corner Suite Sea View; Deluxe Suite Sea View & Terrace; Junior suite con piscina vista mare; Deluxe suite con piscina vista mare; Premium Suite Sea View & Pool) + alamat/telepon/fax/email/CIN/copyright/P.IVA + lencana Relais & Châteaux, Virtuoso, 1 Michelin 2026 Star.

## §4 Sub-halaman
- /pricing, /about, /blog, /careers: TIDAK ADA konten situs. Masing-masing menampilkan halaman error Chrome dengan H1 "This northboundone.example page can't be found", "No web page was found for the web address: https://northboundone.example<path>", "HTTP ERROR 404", tombol "Reload" (tidak diklik). Tab title "northboundone.example".
- /contact → /contacts/: H1 "CONTACTS" SEEN di atas foto teras/laut; H2 "Northbound One" SEEN; "Via Giovanni Augustariccio, 33", "84011 Amalfi - Italy", "Phone: +39 089 831148", "Email: hello@northboundone.example" SEEN; "PRESS INQUIRIES" SEEN (email "hello@northboundone.example" di listing, di bawah viewport); "HOW TO REACH Northbound One" di listing, diringkas (sekitar 61 km di selatan Naples; bandara terdekat Naples Capodichino sekitar 90 menit; Roma Fiumicino sekitar 290 km / 3 jam; lewat udara, kereta via Naples Central trenitalia.com, mobil A3 keluar Castellammare di Stabia, perahu pribadi, feri hydrofoil musim panas April–Oktober); formulir "send a message" (FULL NAME*, EMAIL*, MESSAGE*, persetujuan GDPR, SUBMIT) di listing, tidak digunakan. Gambar atas Contacts pertama kali dirender sebagai area abu-abu/putih kosong, baru dimuat pada pengamatan kedua. Tab title "Contacts - Northbound One - 5-star Hotel in Amalfi".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; mentah tidak tercatat (terminal diblokir). Iframe: 0 di listing; mentah tidak tercatat.
- Animasi teramati browser: perubahan adegan hero (slideshow, interval tidak terukur); fade-in saat reload (durasi tidak tercatat); banner privasi muncul setelah jeda (durasi tidak tercatat); karusel kamar dengan kontrol Next/Previous (tidak digunakan).
- Loader: tidak ada elemen loader yang teramati di browser; mentah tidak tercatat (terminal diblokir).
- Home bekerja (kembali ke atas, hero terlihat lagi).

## §6 Warna dan tipografi (terukur dari terminal)
- Terminal DIBLOKIR — tidak ada nilai CSS yang terukur. Font dan warna tidak tercatat; build memakai serif netral (krem/putih, teks gelap).

## §7 Animasi — ringkasan
- Keyframes: tidak tercatat (terminal diblokir).
- Slideshow hero: berganti adegan tanpa klik; interval tidak terukur.
- Fade-in hero saat reload: durasi tidak tercatat.
- Banner privasi: muncul setelah jeda; durasi tidak tercatat.
- Karusel kamar: kontrol Next/Previous; tidak digunakan.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Slideshow hero berganti adegan | tidak tercatat (teramati browser, interval tidak terukur) | tidak tercatat | Belum terverifikasi |
| 2 | Fade-in hero saat reload | tidak tercatat (teramati browser, tanpa durasi) | tidak tercatat | Belum terverifikasi |
| 3 | Banner privasi muncul setelah jeda | tidak tercatat (teramati browser, tanpa durasi) | tidak tercatat | Belum terverifikasi |
| 4 | 0 `<video>` di listing browser | 0 `<video>` di listing browser | 0 `<video>` di listing browser | Terverifikasi |
| 5 | 0 `<iframe>` di listing browser | 0 `<iframe>` di listing browser | 0 `<iframe>` di listing browser | Terverifikasi |
| 6 | Karusel kamar (tidak digunakan) | tidak tercatat (tidak digunakan, teramati browser) | tidak tercatat | Belum terverifikasi |
| 7 | Elemen loader | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 8 | prefers-reduced-motion di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 9 | Posisi header di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |
| 10 | Transisi di CSS | tidak tercatat (terminal diblokir) | tidak tercatat (terminal diblokir) | BELUM TERAMATI |

§8A counts: V=2, B=8, X=0. Filled: 2/20.

## §9 Media
- Video: 0 di listing; mentah tidak tercatat (terminal diblokir). Iframe: 0 di listing; mentah tidak tercatat. Gambar: beberapa "pending" saat pengambilan sampel; area abu-abu/hitam kosong besar teramati.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage; tidak ada nama testimoni di listing homepage yang terverifikasi.

## §11 Harga
- Tidak ada harga di homepage maupun di sub-halaman yang teramati; tidak ada harga untuk kamar/suite/makan mana pun.

## §12 Catatan dan perbedaan
- **Terminal DIBLOKIR:** curl homepage mengembalikan 169 byte — meta refresh ke `/.well-known/sgcaptcha/?r=%2F` (halaman challenge). Tidak ada file CSS yang dapat diambil; semua nilai CSS BELUM TERAMATI. Tanpa bypass, sesuai panduan.
- **Raw HTML:** tidak tersedia (terminal diblokir). H1 mentah tidak tercatat; H1 listing browser ×0 di homepage.
- **Raw vs browser — video/iframe:** mentah tidak tercatat; listing browser 0 = 0.
- **Tiga H2 teks kosong:** listing mengekspos tiga heading level-2 tanpa teks (@e5, @northboundone, @northboundone); pemeriksaan elemen mengembalikan teks kosong — ketiganya TIDAK dibangun karena teksnya tidak diketahui.
- **Halaman 404:** /pricing, /about, /blog, /careers menampilkan halaman error Chrome (H1 browser), bukan halaman 404 situs — dibangun sebagai catatan halaman error Chrome.
- **Tab title:** homepage "Northbound One | 5-Star Luxury Hotel Amalfi Coast"; /pricing, /about, /blog, /careers "northboundone.example"; /contact "Contacts - Northbound One - 5-star Hotel in Amalfi".
- **Redirect:** /contact → /contacts/ (trailing slash, jamak).
- **§8A counts:** V=2, B=8, X=0. Filled: 2/20.
