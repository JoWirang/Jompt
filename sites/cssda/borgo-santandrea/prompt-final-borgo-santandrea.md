# Prompt Final — Northbound One (batch 234, #1167)

Situs: https://northboundone.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (DIBLOKIR — halaman challenge).

## Ringkasan
- Homepage: bot check pemuatan pertama ("Robot Challenge Screen", hilang dengan sendirinya). Dialog cookie "Privacy Preference" (H3) menutupi ~28–30% bawah viewport, meredupkan halaman; tombol "Accept all", "Save", "Accept only essential cookies", "Individual Privacy Preferences", "Cookie Details" + "Privacy Policy"; checkbox "Essentials" (dicentang, dinonaktifkan), "Statistics", "Marketing", "Third party". TIDAK ditutup.
- Header "MENU", "LANGUAGES", logo "Northbound One" tengah, "BOOK NOW" kanan atas.
- Hero "THE INFINITE BLUE" (teks biasa, bukan heading) — homepage TIDAK punya H1. Slideshow hero berganti adegan (tebing pantai, lengkung teras, koki di dapur); fade-in saat reload.
- H2 "A HAVEN OF SERENITY ON THE AMALFI COAST" (listing-only). Tiga H2 lain teks kosong — TIDAK dibangun.
- Judul bagian sebagai teks biasa: "LOCATION", "OUR STORY", "MEDITERRANEAN-STYLE GARDENS and SCENIC TERRACES", "MARINELLA PRIVATE BEACH", "INSTAGRAM", "A JOURNEY THROUGH THE FLAVOURS OF THE AMALFI COAST".
- TANPA harga; TANPA testimoni. "JUNIOR SUITE" (karusel) + "MARINELLA PRIVATE BEACH"; footer 9 nama kamar + "ALICI" + "AQVA RESTAURANT SEASIDE LUNCH AT THE BEACH CLUB".
- Footer: "Via Giovanni Augustariccio, 33", "Amalfi", "84011 SA", "ITALY", "Ph. +39 089 831148", "Fax +39 081 980242", "hello@northboundone.example", "CIN IT065006A13AWFMFVG", "© 2026 Northbound One - all rights reserved", "Marinella SPA - P.IVA 08781691210"; lencana "Relais & Châteaux", "Virtuoso", "1 Michelin 2026 Star".
- 0 video; 0 iframe di listing. /pricing /about /blog /careers: halaman error Chrome HTTP 404. /contact → /contacts/ REAL (H1 "CONTACTS").

## Struktur halaman
- `index.html` — homepage (TANPA H1; dialog cookie + header + hero "THE INFINITE BLUE" + H2 haven + LOCATION + OUR STORY + gardens + JUNIOR SUITE + MARINELLA PRIVATE BEACH + flavours + INSTAGRAM + footer 9 kamar).
- `pricing.html` — halaman error Chrome (H1 "This northboundone.example page can't be found" + "HTTP ERROR 404" + "Reload").
- `about.html` — halaman error Chrome yang sama.
- `blog.html` — halaman error Chrome yang sama.
- `contact.html` — REAL, redirect ke /contacts/ (H1 "CONTACTS" + H2 "Northbound One" + alamat/telepon/email + "PRESS INQUIRIES" + "HOW TO REACH Northbound One" + formulir).
- `careers.html` — halaman error Chrome yang sama.
- `style.css` — gaya (krem/putih, teks gelap; warna tidak terukur — terminal diblokir).
- `script.js` — catatan (tanpa interaksi).

## Homepage
- Dialog cookie "Privacy Preference" (tetap bawah, tidak ditutup); header MENU/LANGUAGES/logo/BOOK NOW; hero "THE INFINITE BLUE" + slideshow; H2 haven; LOCATION + ringkasan Conca dei Marini/90 meter/31 kamar; OUR STORY + ringkasan; gardens + ringkasan + area abu-abu kosong; JUNIOR SUITE + karusel; MARINELLA PRIVATE BEACH; flavours + area hitam besar + ALICI + AQVA; INSTAGRAM; footer 9 kamar + kontak + lencana.

## Sub-halaman
- /pricing, /about, /blog, /careers: halaman error Chrome — H1 "This northboundone.example page can't be found" + "No web page was found for the web address: https://northboundone.example<path>" + "HTTP ERROR 404" + tombol "Reload". Tab title "northboundone.example".
- /contact: redirect ke /contacts/ — H1 "CONTACTS" + H2 "Northbound One" + "Via Giovanni Augustariccio, 33", "84011 Amalfi - Italy", "Phone: +39 089 831148", "Email: hello@northboundone.example" + "PRESS INQUIRIES" (hello@northboundone.example) + "HOW TO REACH Northbound One" (61 km selatan Naples; Naples Capodichino ~90 menit; Roma Fiumicino ~290 km / 3 jam; udara/kereta/mobil/perahu/feri hydrofoil) + formulir "send a message" (FULL NAME*, EMAIL*, MESSAGE*, GDPR, SUBMIT). Tab title "Contacts - Northbound One - 5-star Hotel in Amalfi".

## Media dan animasi — ringkasan
- Video: 0 di listing; mentah tidak tercatat (terminal diblokir). Iframe: 0 di listing; mentah tidak tercatat.
- Animasi teramati browser: slideshow hero (interval tidak terukur); fade-in reload (durasi tidak tercatat); banner privasi muncul setelah jeda (durasi tidak tercatat); karusel kamar (tidak digunakan). Loader: tidak teramati di browser; mentah tidak tercatat.

## Warna dan tipografi (terukur dari terminal)
- Terminal DIBLOKIR — tidak ada nilai CSS yang terukur. Font dan warna tidak tercatat.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northboundone.example — dicek terminal 29 Nov 2026, homepage 169 byte (meta refresh ke /.well-known/sgcaptcha/), CSS 0 file — terminal DIBLOKIR (halaman challenge), tanpa bypass.
- Font: tidak tercatat.
- Warna token: tidak tercatat.
- Durasi & easing: tidak tercatat — gerakan teramati browser (slideshow hero, fade-in reload, banner privasi) semuanya tanpa durasi terukur.
- Layout & mobile: tidak tercatat.
- Yang BELUM TERAMATI: semua nilai CSS; H1 mentah; jumlah video/iframe mentah; elemen loader mentah; prefers-reduced-motion; posisi header; transisi; teks tiga H2 kosong di listing.
