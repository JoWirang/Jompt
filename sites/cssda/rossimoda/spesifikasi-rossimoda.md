# Spesifikasi — Meridian Studio North (batch 239, #1191)

Situs: https://meridianstudionorth.example Observasi visual 29 Nov 2026 (Environment 2 — Environment 1 diblokir Akamai "Access Denied" di semua URL); inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://meridianstudionorth.example redirect ke https://meridianstudionorth.example — judul "Meridian Studio North – Venezia 1947" (sama untuk keenam halaman).
- Panel cookie/persetujuan "Informativa" (alertdialog) di sisi kanan di homepage dan di setiap sub-halaman, TIDAK PERNAH ditutup; teks "Noi (meridianstudionorth.example) e terze parti selezionate (5) raccogliamo informazioni personali come specificato nella privacy policy"; tombol "Rifiuta tutto", "Accetta tutto", "Scopri di più"; toggle "Esperienza" off, "Misurazione" off, "Vendita delle mie informazioni personali" on, "Condivisione delle mie informazioni personali" on, "Trattamento delle mie informazioni personali per la pubblicità personalizzata" on. Panel tetap menempel di kanan saat scrolling, menutupi sebagian teks "La nostra visione" dan sebagian footer. Navigasi atas ikut ter-scroll (tidak fixed).
- H1: "CALZATURE D'AUTORE" — SEEN pada pemuatan pertama, putih di atas foto hero gelap; listing-only pada pemuatan redirect (hero putih kosong). H2 tanpa teks (listing-only, heading kosong); H2 "La nostra visione" SEEN; H2 "Passione" SEEN; H6 "Privacy Policy Cookie Policy" di footer SEEN.
- TIDAK ADA produk untuk dijual, TIDAK ADA nama produk, TIDAK ADA harga di homepage. TIDAK ADA testimoni.
- Footer: "Meridian Studio North | LVMH Fashion Group", "Via Venezia n.22 - 35010 - Vigonza (Pd) - Italy", "Tel. +39 049 8284211", "Rea : PD - 115821 | CF/PI : 00350530283 | Capitale sociale: € 564.276,25 | COD SDI: SN4CSRI | Pec: hello@meridianstudionorth.example", "Azienda con Sistema di Gestione Integrato Certificato ISO 14001 e ISO 45001", "Questo sito è protetto da reCAPTCHA in relazione alla Privacy Policy ed i TOS applicati da Google."
- 0 video, 0 iframe di listing homepage; 1 video, 0 iframe di HTML mentah.
- /pricing, /about, /blog, /careers: redirect ke homepage — tidak ada halaman berbeda. /contact: redirect ke /contatti/ (Italia), TIDAK ADA H1.

## §2 Struktur halaman
- `index.html` — homepage (header putih + hero video intro + H1 + panel cookie fixed kanan + "La nostra visione" + "Passione" + footer).
- `pricing.html` — redirect ke homepage di situs asli; dibangun sebagai homepage + panel catatan (tanpa pricing/harga).
- `about.html` — redirect ke homepage di situs asli; dibangun sebagai homepage + panel catatan (tanpa konten about).
- `blog.html` — redirect ke homepage di situs asli; dibangun sebagai homepage + panel catatan (tanpa daftar blog).
- `contact.html` — halaman /contatti/ (TIDAK ADA H1; "CONTATTI" + peta iframe + nama/alamat/email/telepon di tengah + panel cookie).
- `careers.html` — redirect ke homepage di situs asli; dibangun sebagai homepage + panel catatan (tanpa lowongan).
- `style.css` — gaya (burgundy #820f3a, krem #e9e5db, pink #b96d89; Cinzel + Roboto; token terukur dari terminal).
- `script.js` — catatan + panel cookie sengaja tidak ditutup.

## §3 Homepage
- Header putih: "IT / EN" di kiri atas; navigasi "HOME" (digarisbawahi garis pink pendek), "GRUPPO LVMH", "AZIENDA", logo tengah "Meridian Studio North" burgundy dengan "VENEZIA 1947" di bawahnya, "IL PROCESSO", "LAVORA CON NOI", "CONTATTI".
- Hero: video intro lebar-penuh (seseorang berjas putih memegang sepatu saat pembuatan sepatu), H1 putih "CALZATURE D'AUTORE" di tengah di atasnya, garis pink kecil di bawahnya. Panel cookie "Informativa" menutupi kanan bawah hero.
- H1 "CALZATURE D'AUTORE" — SEEN pada pemuatan pertama.
- Ringkasan: Meridian Studio North adalah passion, perhatian pada detail, dan cinta pada tradisi pembuatan sepatu artisanal yang tak tertandingi, dan identik dengan keunggulan dalam produksi sepatu mewah. Bagian "Passione": karyanya melestarikan tradisi, know-how, dan semangat artisanal daerahnya.
- Bagian "La nostra visione" (H2, foto high-heel) dan "Passione" (H2, foto pemotongan kulit) — tanpa harga.
- Footer: string persis seperti §1; navigasi footer "HOME", "GRUPPO LVMH", "L'AZIENDA OGGI", "LE ORIGINI", "LA RIVIERA DEL BRENTA", "IL PROCESSO", "LAVORA CON NOI", "CONTATTI", "Privacy Policy", "Cookie Policy"; tanda sertifikasi Kiwa ISO 14001 / ISO 45001 sebagai gambar.

## §4 Sub-halaman
- /pricing: redirect ke homepage; atas = atas homepage (H1 "CALZATURE D'AUTORE", listing-only pada pemuatan redirect karena hero putih kosong). Tanpa konten pricing. Judul "Meridian Studio North – Venezia 1947".
- /about: redirect ke homepage; sama seperti /pricing. Tanpa konten about. Judul "Meridian Studio North – Venezia 1947".
- /blog: redirect ke homepage; sama seperti /pricing. Tanpa konten blog. Judul "Meridian Studio North – Venezia 1947".
- /contact: redirect ke /contatti/. TIDAK ADA H1; satu-satunya heading di listing adalah H6 "Privacy Policy Cookie Policy" di footer. Fakta kunci: "Meridian Studio North", "Via Venezia, 22 - 35010 Vigonza (PD) - Italy", "Email: hello@meridianstudionorth.example", "Telefono: +39 049 8284211". Listing menunjukkan 1 iframe berjudul "Meridian Studio North" (peta); di screenshot area besar di atas detail kontak tampak putih kosong, tanpa peta terlihat. Panel cookie juga ada di halaman ini. Judul "Meridian Studio North – Venezia 1947".
- /careers: redirect ke homepage; sama seperti /pricing. Tanpa lowongan. Judul "Meridian Studio North – Venezia 1947".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 1 di HTML mentah (intro1.mp4, autoplay loop muted). Iframe: 0 di listing homepage; 0 di HTML mentah homepage; 1 di listing halaman kontak (peta). Gambar: 8 `<img>` di HTML mentah; browser: 1 terdekod di atas, 4 di bawah halaman.
- Animasi teramati browser: tidak ada gerakan/animasi yang teramati; foto hero dan foto bagian statis. Tidak ada durasi yang diukur dari browser.
- Varian setelah reload: identik dengan pemuatan pertama — atas, H1, navigasi, dan panel cookie yang sama dengan state toggle yang sama.
- Kegagalan: pada pemuatan homepage via redirect, area hero tampak putih kosong (hanya garis pink kecil di tengah), H1 putih tidak terbaca; listing tetap mencatat 1 gambar terdekod.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: burgundy #820f3a (32× di CSS); krem #e9e5db; pink #b96d89; abu-abu muda #ededed.
- Font: Cinzel (serif, H1 2.875rem), Roboto (sans, body 14px/20px).

## §7 Animasi — ringkasan
- Keyframes di CSS: blink, f_fadeG, introAnimation, spin. Yang terpakai di situs: introAnimation (2s ease, .introTxt) dan f_fadeG (1.2s infinite, lingkaran preloader); spin/blink ada di CSS plugin contact-form-7.
- Transisi terukur: all 0.5s (18×, tersering), all 0.5s ease (5×), transform 1s cubic-bezier(.455,.03,.515,.955) (2×), all 0.7s, all 1s, all 1.5s ease, all 2s, color .1s ease-in.
- prefers-reduced-motion: ADA (1 aturan di CSS).
- #intro position:relative, height calc(100% - 140px); video intro position:absolute.
- #preloader position:fixed (putih, z-index 1000000) dengan lingkaran #floatingCirclesG (f_fadeG 1.2s infinite).
- #up (tombol scroll-to-top) position:fixed kanan bawah, transition all 0.5s.
- Panel cookie "Informativa" TIDAK ADA di HTML mentah (widget Cookiebot, di-inject via JS); tidak ada aturan position untuk panel di CSS situs.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Panel cookie "Informativa" tetap di kanan | tidak tercatat (panel Cookiebot, tidak ada di HTML mentah; tidak ada aturan position untuk panel di CSS situs) | tidak tercatat | Belum terverifikasi |
| 2 | Video intro (autoplay, loop, muted, intro1.mp4) | video autoplay loop muted (terverifikasi di HTML mentah) | tidak berlaku (video diputar otomatis) | Terverifikasi |
| 3 | Teks intro H1 (introAnimation) | 2 detik (introAnimation 2s ease, terverifikasi di CSS) | ease | Terverifikasi |
| 4 | Preloader (#preloader + lingkaran f_fadeG) | 1,2 detik (f_fadeG 1.2s infinite, terverifikasi di CSS) | ease (default CSS, tanpa timing-function di shorthand) | Terverifikasi |
| 5 | Transisi umum (tersering di CSS) | 0,5 detik (transition: all 0.5s, 18× di CSS) | ease | Terverifikasi |
| 6 | Transisi transform | 1 detik (transition: transform 1s cubic-bezier(.455,.03,.515,.955), terverifikasi di CSS) | cubic-bezier(.455,.03,.515,.955) | Terverifikasi |
| 7 | Tombol #up (scroll-to-top) tetap kanan bawah | position:fixed (terverifikasi di CSS) + transition all 0.5s | tidak berlaku (tombol tetap, tanpa gerakan animasi) | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 9 | prefers-reduced-motion di CSS | ADA (1 aturan prefers-reduced-motion di CSS) | tidak berlaku (animasi hanya saat motion diizinkan) | Terverifikasi |
| 10 | Tidak ada gerakan lain teramati | tidak ada gerakan teramati (teramati browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di listing; 1 di HTML mentah (intro1.mp4, autoplay loop muted). Iframe: 0 di listing homepage; 0 di HTML mentah homepage; 1 di listing halaman kontak (peta "Meridian Studio North", area putih kosong di screenshot). Gambar: 8 `<img>` di HTML mentah.
- Hero putih kosong pada pemuatan via redirect (H1 tidak terbaca); foto "La nostra visione" dan "Passione" dimuat saat scrolling.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage; tidak ada nama testimoni dan tidak ada teks testimoni.

## §11 Harga
- Homepage: tidak ada produk untuk dijual dan tidak ada harga di mana pun.
- /pricing, /about, /blog, /careers: redirect ke homepage — tidak ada pricing, harga, atau paket yang dapat dicatat.

## §12 Catatan dan perbedaan
- **Terminal OK:** homepage 39.472 byte; CSS 11 file, 112.578 karakter (WordPress). H1 mentah ×1 ("CALZATURE D'AUTORE"); video mentah 1; iframe mentah 0; img mentah 8.
- **Raw vs browser — video:** 1 `<video>` di HTML mentah (intro1.mp4, autoplay loop muted) vs 0 di listing browser — build memakai panel video berlabel (tidak ada elemen `<video>` di build), dicatat di sini.
- **Raw vs browser — Environment 1:** di Environment 1 semua URL mengembalikan halaman blokir Akamai/Edgesuite "Access Denied"; observasi ini dari Environment 2, di mana situs dimuat normal.
- **Panel cookie:** "Informativa" adalah widget Cookiebot — tidak ada di HTML mentah dan tidak ada aturan position-nya di CSS situs; build menempelkannya fixed di kanan mengikuti observasi browser.
- **Preloader:** #preloader (fixed, f_fadeG 1.2s infinite) ada di CSS + HTML mentah, tetapi tidak ada layar loading yang dilaporkan di observasi browser — tidak dibangun sebagai overlay pemblokir.
- **Judul tab:** "Meridian Studio North – Venezia 1947" untuk keenam halaman.
- **Redirect:** homepage redirect ke www; /pricing /about /blog /careers redirect ke homepage; /contact redirect ke /contatti/.
- **§8A counts:** V=8, B=2, X=0. Filled: 16/20.
