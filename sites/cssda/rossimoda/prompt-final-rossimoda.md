# Prompt Final — Meridian Studio North (batch 239, #1191)

Situs: https://meridianstudionorth.example Observasi visual 29 Nov 2026 (Environment 2 — Environment 1 diblokir Akamai "Access Denied"); inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://meridianstudionorth.example redirect ke https://meridianstudionorth.example — judul "Meridian Studio North – Venezia 1947" (sama untuk keenam halaman).
- Panel cookie "Informativa" fixed di kanan di semua halaman, TIDAK PERNAH ditutup; tombol "Rifiuta tutto", "Accetta tutto", "Scopri di più"; toggle "Esperienza" off, "Misurazione" off, "Vendita delle mie informazioni personali" on, "Condivisione delle mie informazioni personali" on, "Trattamento delle mie informazioni personali per la pubblicità personalizzata" on.
- H1 "CALZATURE D'AUTORE" SEEN (pemuatan pertama) — H2 kosong (listing-only), H2 "La nostra visione" SEEN, H2 "Passione" SEEN, H6 "Privacy Policy Cookie Policy" di footer SEEN. TANPA produk, TANPA harga, TANPA testimoni. Footer "Meridian Studio North | LVMH Fashion Group", "Via Venezia n.22 - 35010 - Vigonza (Pd) - Italy", "Tel. +39 049 8284211", "Rea : PD - 115821 | CF/PI : 00350530283 | Capitale sociale: € 564.276,25 | COD SDI: SN4CSRI | Pec: hello@meridianstudionorth.example". 0 video, 0 iframe di listing; 1 video mentah.
- /pricing /about /blog /careers redirect ke homepage; /contact redirect ke /contatti/ (Italia), TIDAK ADA H1 — "Meridian Studio North", "Via Venezia, 22 - 35010 Vigonza (PD) - Italy", "Email: hello@meridianstudionorth.example", "Telefono: +39 049 8284211", 1 iframe peta (putih kosong di screenshot).

## Struktur halaman
- `index.html` — homepage (header putih + hero video intro + H1 + panel cookie fixed kanan + "La nostra visione" + "Passione" + footer).
- `pricing.html` — redirect ke homepage di situs asli; homepage + panel catatan.
- `about.html` — redirect ke homepage di situs asli; homepage + panel catatan.
- `blog.html` — redirect ke homepage di situs asli; homepage + panel catatan.
- `contact.html` — /contatti/ (TIDAK ADA H1; "CONTATTI" + peta iframe + nama/alamat/email/telepon + panel cookie).
- `careers.html` — redirect ke homepage di situs asli; homepage + panel catatan.
- `style.css` — gaya (burgundy #820f3a, krem #e9e5db, pink #b96d89; Cinzel + Roboto).
- `script.js` — catatan + panel cookie sengaja tidak ditutup.

## Homepage
- Header putih (IT / EN + HOME bergaris pink + GRUPPO LVMH + AZIENDA + logo Meridian Studio North / VENEZIA 1947 + IL PROCESSO + LAVORA CON NOI + CONTATTI) + hero video intro berlabel + H1 putih + garis pink + panel cookie fixed kanan + foto high-heel berlabel + H2 "La nostra visione" + ringkasan + foto pemotongan kulit berlabel + H2 "Passione" + ringkasan + panel catatan (tanpa produk/harga/testimoni) + footer lengkap.
- Ringkasan: Meridian Studio North adalah passion, perhatian pada detail, dan cinta pada tradisi pembuatan sepatu artisanal yang tak tertandingi; karyanya melestarikan tradisi, know-how, dan semangat artisanal daerahnya.

## Sub-halaman
- /pricing, /about, /blog, /careers: homepage + panel catatan redirect (H1 listing-only pada pemuatan redirect — hero putih kosong).
- /contact: TIDAK ADA H1; "CONTATTI" + panel peta berlabel + alamat/email/telepon di tengah + H6 footer + panel cookie.

## Media dan animasi — ringkasan
- Video: 0 di listing; 1 mentah (intro1.mp4, autoplay loop muted) — dibangun sebagai panel berlabel. Iframe: 0 homepage; 1 di halaman kontak (peta, putih kosong). Gambar: 8 `<img>` mentah.
- Animasi teramati browser: tidak ada gerakan. Hero putih kosong pada pemuatan via redirect.

## Warna dan tipografi (terukur dari terminal)
- Token: burgundy #820f3a, krem #e9e5db, pink #b96d89, abu-abu muda #ededed. Font: Cinzel (H1 2.875rem), Roboto (body 14px/20px).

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudionorth.example — dicek terminal 29 Nov 2026, homepage 39.472 byte, CSS 11 file, total 112.578 karakter (WordPress).
- Font: Cinzel (serif), Roboto (sans). H1 Cinzel 2.875rem.
- Warna token: burgundy #820f3a (32×), krem #e9e5db, pink #b96d89, abu-abu muda #ededed.
- Durasi & easing: keyframes blink, f_fadeG, introAnimation, spin; introAnimation 2s ease (.introTxt: opacity 0→1, top 25%→35%); f_fadeG 1.2s infinite (lingkaran #preloader); transisi all 0.5s (18×), all 0.5s ease (5×), transform 1s cubic-bezier(.455,.03,.515,.955) (2×), all 0.7s, all 1s, all 1.5s ease, all 2s, color .1s ease-in; easing tersering ease; prefers-reduced-motion ADA (1 aturan); #intro position:relative, height calc(100% - 140px); #preloader position:fixed (putih, z-index 1000000); #up position:fixed kanan bawah, transition all 0.5s; panel cookie TIDAK ADA di HTML mentah (widget Cookiebot).
- Layout & mobile: header putih; hero height calc(100% - 140px); .introTxt width 600px, margin-left -300px, left 50%, top 35%.
- Yang BELUM TERAMATI: aturan position panel cookie tidak ada di CSS situs (widget Cookiebot); durasi persis tidak ada untuk panel cookie; H1 mentah ×1; video mentah 1 (intro1.mp4, autoplay loop muted) vs listing 0.
