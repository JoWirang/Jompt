# Prompt Final — L'Aia e il Bramble Labs 966 (batch 219, #1095)

Replika website https://bramblelabs966.example (L'Aia e il Bramble Labs 966 — farmhouse, Valle d'Itria). Semua copy ditulis dari laporan inspeksi visual batch 219 bagian #1095; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage versi EN (redirect live ke /en/): header + hero + intro + galeri + "How to find us" + "Book a tour" + footer + dialog cookie.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 template Italia yang sama (H1 "Errore 404" + "Siamo spiacenti, la pagina che stai cercando non esiste." + "Torna in Homepage").

## Struktur homepage
- Header: logo "L'Aia e il Bramble Labs 966"; nav "Story", "Gallery", "Where we are", "Contacts", "Book a tour"; bahasa "IT" / "EN".
- Hero: panel foto farmhouse/haystack; "Welcome to"; H1 "L'aia e il Bramble Labs 966" (huruf kecil "aia" apa adanya); "From an old farmhouse, a place to fall in love with the land."; "Discover more".
- Intro DIRINGKAS (bukan dikutip): farmhouse 1960-an dipulihkan setelah 20 tahun terbengkalai, dengan menghormati karakter pedesaan, tempat alam/keheningan/memori/sambut.
- H2 "Photo gallery"; panel foto; "See all photos".
- H2 "How to find us"; ringkasan lokasi Contrada Barbagiulo, Cisternino, Valle d'Itria, rute via Martina Franca / Cisternino / Locorotondo; "Discover the routes"; panel placeholder embed "Click to accept marketing cookies and enable this content".
- H2 "Book a tour"; ringkasan kunjungan gratis, hanya dengan reservasi, hari Sabtu; "For information and reservations:"; "Choose the date and let us know how many people you are" listing-only (teks biasa + catatan); "Check Availability"; "We respond within a few days."
- "See you soon!"; footer: hello@bramblelabs966.example; "Contrada Barbagiulo, 45 - 72014 Cisternino BR"; "+39 389 053 3036"; "Privacy policy", "Cookie policy", "Credits"; "© L'Aia e il Bramble Labs 966".
- Dialog cookie kiri bawah (TIDAK ditutup): "Manage consent" / "Gestisci Consenso", "Accetta", "Nega", "Preferenze", "Cookie Policy" / "Privacy Policy".

## Struktur 404
- Nav Italia "Storia", "Galleria", "Dove siamo", "Contatti", "Prenota una visita"; H1 "Errore 404"; "Siamo spiacenti, la pagina che stai cercando non esiste."; "Torna in Homepage"; footer 404 "© L'Aia e il Bramble Labs 966 / Contrada Barbagiulo, 45 - 72014 Cisternino BR - / Privacy policy / Cookie policy / Credits" (tanpa email/telepon); dialog cookie yang sama.

## Gaya
- Latar krem hangat; teks cokelat gelap; aksen cokelat.
- Font: 'Inter', 'Instrument Serif', "mfg".

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b219-base` tepat 1× di style.css.
- H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabs966.example — dicek terminal 29 Nov 2026, homepage 139.593 byte, CSS eksternal 4 file (base 22.469 byte, main 73.885 byte, custom 61.682 byte, fonts 1.672 byte — total 159.710 karakter).
- Font: 'Inter', 'Instrument Serif', "mfg".
- Durasi & easing: 10 keyframes (anim1, fade-out, growIcon, header-image-animation, left_right, popit, popit_less, underline, underline-double, underline-double2); growIcon .7s ease-in-out infinite; underline 1s .5s forwards ease-out; underline-double 1s .5s forwards ease-out; underline-double2 1s .5s forwards ease-out; header-image-animation linear forwards dengan animation-timeline:view() (scroll-driven, durasi mengikuti scroll); transisi background .2s linear (5×), all .2s ease-in-out (3×), transform .3s ease-in-out (2×), opacity .4s (2×), padding .2s ease-in-out (2×), opacity 1.25s ease-in-out, transform .6s; position:fixed 6× (.top-nav, .fixed, #ContactBox), sticky 2× (.sticky, #secondary).
- Layout & mobile: `prefers-reduced-motion: reduce` TIDAK ADA.
- Yang BELUM TERAMATI: durasi keyframes anim1/left_right/popit/popit_less/fade-out (hanya kelas opacity:0 + keyframes, dipicu JS, tanpa durasi di CSS).
- Raw: H1 ×1 ("Discover the history of the threshing floor and the haystack of the Valle d’Itria" — BERBEDA dari browser; build mengikuti browser, dicatat di §12 spesifikasi); H2 ×4 (sama dengan browser); 0 tag `<video>`; 1 `<iframe>` (src "about:blank" — placeholder consent-gated, dibangun sebagai panel); 11 `<img>`.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | growIcon | 0,7 detik | ease-in-out | Terverifikasi |
| 2 | underline | 1 detik | ease-out | Terverifikasi |
| 3 | underline-double | 1 detik | ease-out | Terverifikasi |
| 4 | header-image-animation (scroll-driven) | scroll-driven (animation-timeline:view()) | linear | Terverifikasi |
| 5 | Transisi background | 0,2 detik | linear | Terverifikasi |
| 6 | Transisi opacity | 1,25 detik | ease-in-out | Terverifikasi |
| 7 | position:fixed .top-nav / #ContactBox | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 8 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 9 | Keyframes anim1/left_right/popit tanpa durasi di CSS | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 18/20.
