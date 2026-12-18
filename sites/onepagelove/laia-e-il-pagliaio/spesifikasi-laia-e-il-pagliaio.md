# Spesifikasi — L'Aia e il Bramble Labs 966 (batch 219, #1095)

Situs: https://bramblelabs966.example (homepage redirect ke https://bramblelabs966.example — dibangun versi EN). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage EN: header (logo "L'Aia e il Bramble Labs 966", nav "Story", "Gallery", "Where we are", "Contacts", "Book a tour", bahasa "IT" / "EN"); hero foto farmhouse/haystack + "Welcome to" + H1 "L'aia e il Bramble Labs 966" (huruf kecil "aia") + "From an old farmhouse, a place to fall in love with the land." + "Discover more"; intro (ringkasan); H2 "Photo gallery" + "See all photos"; H2 "How to find us" + "Discover the routes" + placeholder embed; H2 "Book a tour" + "For information and reservations:" + "Check Availability" + "We respond within a few days."; "See you soon!"; footer email/alamat/telepon. Dialog cookie kiri bawah di semua halaman (TIDAK ditutup).
- TANPA H3; TANPA harga; TANPA testimoni.
- Semua 5 sub-halaman 404 template Italia (TANPA redirect ke /en/): H1 "Errore 404" + "Siamo spiacenti, la pagina che stai cercando non esiste." + "Torna in Homepage"; nav Italia; footer 404 tanpa email/telepon.
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing (embed consent-gated placeholder → panel). Gambar mentah: 11 `<img>`.

## §2 Struktur halaman
- `index.html` — homepage (versi EN).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 Italia yang sama.
- `style.css`, `script.js` — gaya + dialog cookie lokal (Accetta/Nega menyembunyikan dialog di halaman ini saja).

## §3 Homepage
- Header: logo/nama "L'Aia e il Bramble Labs 966"; nav "Story", "Gallery", "Where we are", "Contacts", "Book a tour"; bahasa "IT" / "EN".
- Hero: foto besar farmhouse/haystack (panel berlabel); "Welcome to" di atas H1; H1 "L'aia e il Bramble Labs 966" (SEEN, huruf kecil "aia" apa adanya); "From an old farmhouse, a place to fall in love with the land."; tombol "Discover more".
- Intro DIRINGKAS: kisah first-person restorasi farmhouse di Itria Valley — farmhouse 1960-an dipulihkan setelah 20 tahun terbengkalai, dibangun kembali dengan menghormati karakter pedesaannya, disajikan sebagai tempat alam, keheningan, memori, dan sambutan.
- H2 "Photo gallery" (SEEN); foto galeri (panel berlabel); "See all photos".
- H2 "How to find us" (SEEN); ringkasan: lokasi di Contrada Barbagiulo, Cisternino, Valle d'Itria, beberapa menit dari jalan Cisternino–Martina Franca, rute via Martina Franca / Cisternino / Locorotondo dan rambu jalan lokal; "Discover the routes"; placeholder embed "Click to accept marketing cookies and enable this content" (panel, di area "How to find us").
- H2 "Book a tour" (SEEN); ringkasan: kunjungan gratis dan hanya dengan reservasi, hari Sabtu, pengunjung diminta menghubungi situs untuk memesan; "For information and reservations:"; "Choose the date and let us know how many people you are" listing-only (teks biasa + catatan); tombol "Check Availability"; "We respond within a few days."
- "See you soon!" (area footer).
- Footer: hello@bramblelabs966.example; "Contrada Barbagiulo, 45 - 72014 Cisternino BR"; "+39 389 053 3036"; "Privacy policy", "Cookie policy", "Credits"; "© L'Aia e il Bramble Labs 966".
- Dialog cookie kiri bawah di semua halaman (TIDAK ditutup): "Manage consent" / "Gestisci Consenso", "Accetta", "Nega", "Preferenze", "Cookie Policy" / "Privacy Policy".

## §4 Sub-halaman
- Semua 5 sub-halaman 404 template Italia (TANPA redirect ke /en/): header/nav Italia "Storia", "Galleria", "Dove siamo", "Contatti", "Prenota una visita"; H1 "Errore 404" (SEEN, level 1); "Siamo spiacenti, la pagina che stai cercando non esiste."; "Torna in Homepage"; dialog cookie yang sama; footer 404 "© L'Aia e il Bramble Labs 966 / Contrada Barbagiulo, 45 - 72014 Cisternino BR - / Privacy policy / Cookie policy / Credits" (tanpa email/telepon). Tab title: "Pagina non trovata – L'Aia e il Bramble Labs 966".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing (1 iframe mentah src "about:blank" — placeholder consent-gated, dibangun sebagai panel); 1 iframe di HTML mentah (about:blank). Gambar mentah: 11 `<img>` (dibangun sebagai panel berlabel).
- 10 keyframes di CSS: anim1, fade-out, growIcon, header-image-animation, left_right, popit, popit_less, underline, underline-double, underline-double2. Animasi terukur: growIcon .7s ease-in-out infinite; underline 1s .5s forwards ease-out; underline-double 1s .5s forwards ease-out; underline-double2 1s .5s forwards ease-out; header-image-animation linear forwards (scroll-driven, animation-timeline:view()). Transisi: background .2s linear (5×), all .2s ease-in-out (3×), transform .3s ease-in-out (2×), opacity .4s (2×), padding .2s ease-in-out (2×), opacity 1.25s ease-in-out, transform .6s. position:fixed 6× (.top-nav, .fixed, #ContactBox), sticky 2× (.sticky, #secondary). Tanpa elemen loader di HTML mentah ("loader" hanya di string JS booking: "loader_message").
- Diskrepansi image-check browser (8 gambar sempat dilaporkan unavailable padahal terlihat) — dicatat di §12 saja, BUKAN kegagalan terkonfirmasi.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: 'Inter', 'Instrument Serif', "mfg".
- Warna: latar krem hangat; teks cokelat gelap; aksen cokelat.
- `prefers-reduced-motion: reduce` TIDAK ADA.

## §7 Animasi — ringkasan
- Keyframes (10): anim1, fade-out, growIcon, header-image-animation, left_right, popit, popit_less, underline, underline-double, underline-double2.
- Terukur: growIcon .7s ease-in-out infinite; underline 1s .5s forwards ease-out; underline-double 1s .5s forwards ease-out; underline-double2 1s .5s forwards ease-out; header-image-animation linear forwards dengan animation-timeline:view() (scroll-driven, durasi mengikuti scroll).
- Tanpa durasi di CSS (hanya kelas opacity:0 + keyframes, dipicu JS): anim1, left_right, popit, popit_less, fade-out.
- Transisi: background .2s linear; opacity 1.25s ease-in-out; transform .3s/.6s ease-in-out; all .2s ease-in-out.
- Tidak ada gerakan/animasi yang teramati di screenshot statis; hero dan foto galeri tampak statis.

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

## §9 Media
- Video: 0 di HTML mentah; 0 di listing. Iframe: 1 di HTML mentah (src "about:blank" — placeholder consent-gated, panel berlabel); 0 di listing. Gambar mentah: 11 `<img>` (panel berlabel).

## §10 Testimoni
- Tidak ada testimoni; tidak ada nama testimoni.

## §11 Harga
- Tidak ada harga; tidak ada produk.

## §12 Catatan dan perbedaan
- **Raw H1 berbeda dari browser:** H1 mentah "Discover the history of the threshing floor and the haystack of the Valle d’Itria" — build mengikuti browser (H1 "L'aia e il Bramble Labs 966", yang di HTML mentah adalah H2). Menunggu verifikasi Moy.
- **Raw H2 sama dengan browser** ("L’aia e il Bramble Labs 966", "Photo gallery", "How to find us", "Book a tour").
- **Diskrepansi image-check:** 8 gambar sempat dilaporkan unavailable di dua tampilan scroll (dan 1 di atas setelah reload) padahal terlihat di screenshot — dicatat di sini saja, BUKAN kegagalan terkonfirmasi.
- **Raw HTML (terminal):** H1 ×1 (berbeda dari browser, lihat di atas); H2 ×4 (sama dengan browser); 0 tag `<video>`; 1 `<iframe>` (src "about:blank"); 11 `<img>`; CSS eksternal 4 file (base 22.469 byte, main 73.885 byte, custom 61.682 byte, fonts 1.672 byte — total 159.710 karakter).
- **Redirect:** https://bramblelabs966.example → https://bramblelabs966.example (homepage); sub-halaman TIDAK redirect ke /en/.
- **Tab title:** homepage "L'Aia e il Bramble Labs 966"; 404 "Pagina non trovata – L'Aia e il Bramble Labs 966".
- **§8A counts:** V=9, B=1, X=0. Filled: 18/20.
