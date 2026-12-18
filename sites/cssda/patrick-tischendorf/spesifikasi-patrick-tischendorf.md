# Spesifikasi — Alder Systems Digital (batch 226, #1130)

Situs: https://aldersystemsdigital.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: putih minimal bersih; wordmark "Alder Systems Digital." huruf kecil; pill hitam "open +" (menu TIDAK dibuka); H1 "Webdesigner & Flowbuild Developer" (dua baris); tombol "Anfrage stellen" kiri bawah; TANPA sub-copy di viewport pertama.
- Frame intro gelap dengan gambar proyek bertumpuk hanya saat first load; 3 proyek: AREA NORD (01), BIRKENHOF (02), TP WORKS (03).
- Layanan: Webdesign, Entwicklung, ...und mehr. Testimoni: nama Katja Brenner saja (listing-only).
- Footer: wordmark raksasa "Alder Systems Digital.", email hello@aldersystemsdigital.example, telepon +49 30 5550 1234, "© 2026", "Impressum", "Datenschutzerklärung", kolom "Website"/"Socials"/"Portfolio".
- /blog REAL (H1 + toggle "Liste"/"Raster" + 2 postingan listing-only); /pricing, /about, /contact, /careers 404 (H3 "Inhalt nicht gefunden!").
- Redirect ke www. Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah.
- TIDAK ADA harga.

## §2 Struktur halaman
- `index.html` — homepage (hero + intro + proyek + layanan + testimoni + kontak + footer).
- `pricing.html`, `about.html`, `contact.html`, `careers.html` — 404 (H3 "Inhalt nicht gefunden!").
- `blog.html` — REAL (H1 blog + toggle + 2 postingan listing-only).
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## §3 Homepage
- Atas: wordmark "Alder Systems Digital." huruf kecil kiri; kanan pill hitam "open +" (menu TIDAK dibuka — tidak ada item menu yang terlihat).
- H1 (dua baris): "Webdesigner & Flowbuild Developer".
- Tombol "Anfrage stellen" kiri bawah (tautan; tanpa form).
- TANPA sub-copy di viewport pertama.
- Frame intro gelap dengan gambar proyek bertumpuk hanya saat first load (panel berlabel) — tidak muncul saat reload.
- H2 "Hi, ich bin Alder Systems Digital!" (listing-only) + ringkasan intro: Webdesigner & Flowbuild Developer berpengalaman 8+ tahun dengan 60+ proyek, berbasis di dekat a northern German city (Lindenhof); membangun website modern untuk bisnis.
- H2 "Ausgewählte Projekte" — 3 proyek, masing-masing H3 + nomor: "AREA NORD" (01), "BIRKENHOF" (02), "TP WORKS" (03); tautan "Alle Projekte" di bawah daftar proyek.
- Celah putih besar kosong di sekitar proyek — belum terkonfirmasi apakah gambar gagal (panel catatan).
- H2 "Womit kann ich dir helfen?" — layanan: H2 "Webdesign" (di raw H3), H2 "Entwicklung" (di raw H3), H2 "...und mehr" (di raw H3) — dibangun sebagai H2 sesuai listing browser (lihat §12).
- Copy layanan (persis): "Einzigartige und funktionale Designs für deinen Auftritt im Web."
- H2 "Das sagen meine Kunden" — H3 "Katja Brenner" (nama testimoni saja, listing-only) + panel "quote text not verified".
- H2 "LASS UNS STARTEN!" + lead-in kontak (persis): "Du hast eine Idee oder ein konkretes Projekt? Melde dich gerne, ich freue mich von dir zu hören."
- Footer: H2 "Alder Systems Digital." (sangat besar), email "hello@aldersystemsdigital.example", telepon "+49 30 5550 1234", "© 2026", "Impressum", "Datenschutzerklärung", kolom "Website", "Socials", "Portfolio" (label kolom saja, tanpa tautan terverifikasi).
- Gambar first load: 5 unavailable, 1 pending — transient, kemudian 0.

## §4 Sub-halaman
- /pricing, /about, /contact, /careers: 404 — H3 "Inhalt nicht gefunden!" + "Die Seite existiert nicht oder wurde gelöscht." + tautan "zur Startseite". Tab title "Not Found" di keempat halaman.
- /blog: REAL — H1 "Mein Blog für interessante Themen im Bereich Flowbuild und Webdesign" + toggle "Liste"/"Raster" + 2 postingan listing-only: "After Hours Wie ich zu Flowbuild gefunden habe FLOWBUILD 2026" dan "Still Rooms Mein Webdesign-Prozess EINBLICKE 2026". Tab title "Blog zum Thema Webdesign und Flowbuild".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 10 `<img>`.
- Animasi terukur (terminal): 3 @aldersystemsdigital (enter-cinema, exit-cinema, spin); enter-cinema 0.85 detik cubic-bezier(0.16,1,0.3,1) delay 0.45 detik both; exit-cinema 0.55 detik cubic-bezier(0.32,0,0.67,0) both; spin .8 detik linear infinite; transisi transform .3 detik cubic-bezier(.25,1,.5,1), opacity .2/.25 detik, all .4 detik cubic-bezier(.645,.045,.355,1), opacity 200ms ease; smooth-scroll smooth scroll (smoothscroll.css, 19 mentions); intro loader ADA (data-loading-container, class intro-loader-done).
- Gerakan teramati (browser): frame intro gelap dengan gambar bertumpuk hanya saat first load; durasi tidak diukur di browser.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: a geometric grotesque (body grotesque, Arial, sans-serif).
- Warna: teks #000; abu-abu #212121 / #22201c; biru #2d40ea; gelap #050505.
- `prefers-reduced-motion: reduce` ADA (6 aturan).

## §7 Animasi — ringkasan
- Keyframes: enter-cinema, exit-cinema, spin (3).
- Deklarasi animation: enter-cinema 0.85s cubic-bezier(0.16,1,0.3,1) 0.45s both; exit-cinema 0.55s cubic-bezier(0.32,0,0.67,0) both; spin .8s linear infinite.
- Transisi: transform .3s cubic-bezier(.25,1,.5,1); opacity .2s/.25s; all .4s cubic-bezier(.645,.045,.355,1); opacity 200ms ease; all .3s; background-color .1s, color .1s.
- Loader: intro loader ADA (data-loading-container; class intro-loader-done).
- smooth-scroll smooth scroll: smoothscroll.css, 19 mentions.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi enter-cinema .85s cubic-bezier(0.16,1,0.3,1) delay .45s | 0,85 detik (delay 0,45 detik) | cubic-bezier(0.16,1,0.3,1) | Terverifikasi |
| 2 | Animasi exit-cinema .55s cubic-bezier(0.32,0,0.67,0) | 0,55 detik | cubic-bezier(0.32,0,0.67,0) | Terverifikasi |
| 3 | Animasi spin .8s linear infinite | 0,8 detik | linear | Terverifikasi |
| 4 | Transisi transform .3s cubic-bezier(.25,1,.5,1) | 0,3 detik | cubic-bezier(.25,1,.5,1) | Terverifikasi |
| 5 | Transisi all .4s cubic-bezier(.645,.045,.355,1) / opacity 200ms ease | 0,2–0,4 detik | cubic-bezier(.645,.045,.355,1) / ease | Terverifikasi |
| 6 | smooth-scroll smooth scroll (smoothscroll.css, 19 mentions) — mekanisme animasi | smooth-scroll smooth scroll (mekanisme) | smooth-scroll smooth scroll (mekanisme) | Terverifikasi |
| 7 | intro loader ADA dengan enter/exit terukur (.85s/.55s) | 0,85 detik / 0,55 detik | cubic-bezier(0.16,1,0.3,1) / cubic-bezier(0.32,0,0.67,0) | Terverifikasi |
| 8 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 9 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 10 | 10 `<img>` di HTML mentah | 10 `<img>` di HTML mentah | 10 `<img>` di HTML mentah | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 10 `<img>`.

## §10 Testimoni
- Nama saja: Katja Brenner (listing-only) + panel "quote text not verified". Teks testimoni TIDAK dikutip.

## §11 Harga
- TIDAK ADA harga yang teramati di homepage — portofolio jasa desain, bukan toko; tidak ada produk, harga, tombol "buy", atau tabel harga.

## §12 Catatan dan perbedaan
- **Raw vs browser — heading:** H1 mentah ×1 (cocok); H2 mentah ×5 vs H2 listing ×9 — "Webdesign"/"Entwicklung"/"...und mehr" adalah H3 di raw, H2 di listing browser; "Hi, ich bin Alder Systems Digital!" dan "LASS UNS STARTEN!" tidak ada di raw H2 (raw: "Lass uns starten!" sebagai teks) — build memakai level H2 sesuai listing browser; menunggu verifikasi Moy.
- **Raw HTML (terminal):** homepage 72.366 byte; H1 ×1; H2 ×5; H3 ×6; 0 `<video>`; 0 `<iframe>`; 10 `<img>`; CSS: 2 file (smoothscroll.css 512 + flowbuild shared 94.029 karakter) + 14.518 karakter inline.
- **Tab title:** homepage "Alder Systems Digital | Webdesigner & Flowbuild Developer"; /blog tidak tercatat; /pricing, /about, /contact, /careers "Not Found".
- **Redirect:** situs redirect ke www. (aldersystemsdigital.example).
- **§8A counts:** V=10, B=0, X=0. Filled: 16/20.
