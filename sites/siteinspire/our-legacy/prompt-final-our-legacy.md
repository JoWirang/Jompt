# Prompt Final — Kestrel Works 29 (#932, SiteInspire)

Replikakan situs Kestrel Works 29 (https://kestrelworks29.example) sebagai situs statis 6 halaman: index.html, pricing.html, about.html, blog.html, contact.html, careers.html, plus style.css dan script.js. Judul tab homepage: "Kestrel Works 29 - Official Online Shop".

## Halaman utama
- Header: kontrol icon-only dengan label aksesibel "SKIP TO CONTENT", "Open main menu", "Toggle search", "Open market menu", "Open login dialog", "Open cart menu"; keranjang "0". Wordmark "Kestrel Works 29" di atas (teks visual/logo, bukan heading).
- Empat tile full-width: H1 "MENS" / H2 "New Arrivals"; H1 "WOMENS" / H2 "New Arrivals"; H1 "STORE" / H2 "Locations"; H1 "WORK SHOP" / H2 "Sport Fall 26".
- TIDAK ADA paragraf, strapline, atau copy pengantar lain di homepage. TIDAK ADA nama produk atau harga di homepage.
- Footer: tautan Contact, Shipping & Return, FAQ, Careers, Terms & Conditions, Privacy Policy, Cookie Policy, Cookie Settings; tombol "Newsletter"; wordmark "Kestrel Works 29" yang sangat besar dan terpotong. TIDAK ADA kontak di footer.
- Cookie banner (panel, tidak didismiss): "We use cookies to give you the best user experience. By using our website you agree to our terms." + tombol "Cookie Settings", "ACCEPT", "Decline".

## Sub-halaman
- /pricing (pricing.html): live 404. H1 "404"; H2 "Page not found"; tautan "Return to homepage". Tanpa intro, produk, atau harga.
- /about (about.html): live di /info. H1 "INFO", lalu H1 "EXPLORE MORE". Intro empat paragraf diringkas (lihat spesifikasi), bukan dikutip penuh. "EXPLORE MORE": "ARCADE T-SHIRT" — 300 US dollar (deskriptif; literal "USD" hanya di spesifikasi §12 + laporan beda).
- /blog (blog.html): live 404, bentuk sama seperti /pricing.
- /contact (contact.html): live. H1 "CONTACT", lalu H1 "EXPLORE MORE". Copy persis (lihat spesifikasi): Web Shop hello@kestrelworks29.example; Web Return Address "FAO Kestrel Works 29 c/o Korallen AB Ålandsgatan 10 50441 Borås Sweden"; "Register a return here"; Headoffice "Kestrel Works 29 Östermalmsgatan 26A 114 26 Stockholm Sweden"; Press hello@kestrelworks29.example; tautan "Kestrel Works 29 Tokyo". TIDAK ADA nomor telepon. "EXPLORE MORE": "CYPHER LOAFER" — 550 US dollar (deskriptif).
- /careers (careers.html): live. H1 "OPEN ROLES" DUA KALI (sekali per lokasi); H2 "Stockholm" + 6 peran; H2 "London" + 8 peran (lihat spesifikasi); lalu H1 "EXPLORE MORE". TIDAK ADA paragraf intro. "EXPLORE MORE": "MARY JANE SLIP IN" — 590 US dollar (deskriptif).

## Aturan build
- 0 elemen <video>, 0 elemen <img>, 0 inline <script> — video dan gambar sebagai panel berlabel; script eksternal saja.
- JANGAN pernah membuat <h1> di halaman yang tidak ada H1 live-nya — H1 per halaman: homepage 4, /pricing 1, /about 2, /blog 1, /contact 2, /careers 3.
- JANGAN invent testimoni, produk, harga, atau teks apa pun — hanya yang tercatat di observasi. Tidak ada testimoni di situs ini.
- Harga "EXPLORE MORE" ditulis deskriptif "US dollar"; TIDAK ADA token "USD" di HTML/CSS/JS.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelworks29.example — dicek terminal 28 Nov 2026, homepage 62.668 byte, CSS 1 file, total 17.420 karakter.
- Font: Neue Haas Unica, Arial, sans-serif.
- Warna token: #fff, #ccc, #999, #555, #888, #121110, #000.
- Durasi & easing: TIDAK ADA aturan transition, animation, atau @kestrelworks29 di CSS yang dicek — tidak ada durasi/easing yang terukur di CSS.
- Layout & mobile: breakpoint max-width 500px, max-width 1279px, min-width 1280px; position fixed 2× di CSS.
- Raw HTML: 0 `<video>`, 5 `<img>`, 4 `<h1>` (MENS, WOMENS, STORE, WORK SHOP), 1 `<iframe>` (GTM noscript, hidden); literal "USD" 0×.
- Yang BELUM TERAMATI: tidak ada durasi animasi yang terukur di CSS — semua gerakan "tidak tercatat" dari sisi terminal.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Cookie banner tetap di bawah viewport saat scroll | cookie banner tetap di bawah viewport (teramati) | tidak tercatat | Terverifikasi |
| 2 | 0 video di semua halaman (browser) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 3 | 0 iframe di semua halaman (browser) | 0 iframe di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 4 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | tidak tercatat | Terverifikasi |
| 5 | 5 <img> di HTML mentah | 5 <img> di HTML mentah | tidak tercatat | Terverifikasi |
| 6 | 4 <h1> di HTML mentah | 4 <h1> di HTML mentah | tidak tercatat | Terverifikasi |
| 7 | 1 <iframe> di HTML mentah | 1 <iframe> di HTML mentah | tidak tercatat | Terverifikasi |
| 8 | Tanpa aturan transition di CSS | tanpa aturan transition di CSS | tidak tercatat | Terverifikasi |
| 9 | Tanpa @kestrelworks29 di CSS | tidak ada @kestrelworks29 di CSS | tidak tercatat | Terverifikasi |
| 10 | Tidak ada gerakan/animasi teramati | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 6/20.
