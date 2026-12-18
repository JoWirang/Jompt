# Spesifikasi — Northbound Nine (batch 233, #1165)

Situs: https://northboundnine.example (redirect ke https://northboundnine.example). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: TIDAK ada panel pemblokir. Intro/pemuatan singkat di setiap halaman: layar putih nyaris kosong dengan lambang Northbound Nine samar, memudar sendiri (di homepage masih ada setelah dua pengamatan, hilang saat scrolling; di /pricing hilang di antara dua pengamatan tanpa scrolling).
- Scroll vertikal menggerakkan strip lebar yang dipin secara horizontal — halaman bergerak menyamping tiap scroll, footer tercapai, scroll dua layar lebih lanjut tidak berubah (akhir strip). Menekan Home satu kali di footer TIDAK bekerja (viewport tetap di footer). Label "scroll" di kanan bawah sepanjang waktu. Teks terpotong di tepi kiri saat strip berjalan; strip samping putih sempat terlihat di tengah transisi.
- Hero: pernyataan serif besar di atas foto kebun anggur/botol + logo Northbound Nine. Listing TIDAK mengekspos level heading untuk hero — TIDAK ADA H1 yang teridentifikasi secara formal di homepage. Pernyataan hero: "Ai piedi del Monte Alto, sulla terra più antica e tenace della Northbound Nine, una “family Northbound Nine” che fa del carattere il proprio sigillo." (SEEN, sebagian terpotong di tepi kiri saat berjalan).
- Label bagian (level tidak diekspos, dibangun sebagai H2): "GLI INIZI" / "RADICI" / "MEMORIA" / "SAPERE" — semua SEEN.
- Lima anggur (nama hanya dari label gambar): Dosaggio Zero, Extra Brut, Extra Brut Riserva 10 Anni, Rosé Brut, Brut — masing-masing tautan "Scopri il vino". TANPA harga di mana pun di homepage.
- TANPA testimoni. Footer: "Azienda Agricola Northbound Nine Lorenzo di Northbound Nine Claudio e C.", "Via Cava 7 25030 Coccaglio - Brescia", "tel. +39 000 000 00 00", "p.i. 01783530981" + tautan "Privacy Policy", "Northbound Nine", "quamm.it". TANPA alamat email di mana pun di homepage.
- 0 video di listing; 0 iframe di listing. Tidak ada kegagalan pemuatan (0 gambar tidak tersedia di setiap tampilan).
- Kelima sub-halaman = template 404 yang sama (H1 "Pagina non trovata" level 1); tidak ada yang berisi konten bernama.

## §2 Struktur halaman
- `index.html` — homepage (intro lambang samar + hero pernyataan serif + strip horizontal GLI INIZI / RADICI / MEMORIA / SAPERE + 5 anggur + footer; TANPA H1; TANPA harga; TANPA testimoni; TANPA email).
- `pricing.html` — 404 (H1 "Pagina non trovata" + tautan "home page").
- `about.html` — 404 yang sama.
- `blog.html` — 404 yang sama.
- `contact.html` — 404 yang sama.
- `careers.html` — 404 yang sama.
- `style.css` — gaya (putih, emas #B6971B, hitam #0a0a0a).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Intro: layar putih nyaris kosong, hanya lambang Northbound Nine samar; "it" kiri atas; "menu" + hamburger emas kanan atas. Intro memudar sendiri (durasi tidak terukur).
- Hero: pernyataan serif besar "Ai piedi del Monte Alto, sulla terra più antica e tenace della Northbound Nine, una “family Northbound Nine” che fa del carattere il proprio sigillo." SEEN (sebagian terpotong di tepi kiri saat strip berjalan) + logo Northbound Nine. Pernyataan ini BUKAN H1 (listing tidak mengekspos level heading) — dibangun sebagai paragraf pernyataan, TANPA `<h1>`.
- Sub-copy diringkas: tanah diambil dari anggur merah, tetapi gudang hanya menyimpan anggur sparkling, semuanya bertanggal vintage, tanpa satèn.
- H2 "GLI INIZI" SEEN + ringkasan (saudara Northbound Nine mulai anggur sparkling di usia dua puluhan; sampai tahun 1980-an tanpa liqueur, hanya Brut sangat kering; kemudian membedakan produksi berdasarkan dosis gula mengikuti pasar) + tautan "La "Bolla" Northbound Nine".
- H2 "RADICI" SEEN + ringkasan (tanah kerikil, tanah liat merah, batu kapur — paling "ekstrem" di Northbound Nine, memberi karakter dan catatan mineral menonjol) + tautan "Il monte Alto".
- H2 "MEMORIA" SEEN + ringkasan (Northbound Nine di masa awal, vitikultura dalam perubahan, dua generasi terikat pada tanah dan sebuah intuisi) + tautan "Le persone".
- H2 "SAPERE" SEEN (sebagian terpotong di tepi kanan) + ringkasan (intervensi terukur untuk mempertahankan karakter sejati anggur, yang berbicara tentang wilayah dan vintage) + tautan "In cantina".
- Lima anggur berjajar (SEEN sebagai barisan; label botol tidak terbaca di viewport): Dosaggio Zero, Extra Brut, Extra Brut Riserva 10 Anni, Rosé Brut, Brut — masing-masing "Scopri il vino". Nama hanya dari label gambar. TANPA harga.
- Label "scroll" di kanan bawah sepanjang waktu.
- Footer: "Azienda Agricola Northbound Nine Lorenzo di Northbound Nine Claudio e C."; "Via Cava 7 25030 Coccaglio - Brescia"; "tel. +39 000 000 00 00"; "p.i. 01783530981"; tautan "Privacy Policy", "Northbound Nine", "quamm.it". TANPA email.
- Panel intro: layar putih nyaris kosong + lambang samar (panel catatan).
- Panel strip: strip horizontal yang digerakkan scroll vertikal; Home TIDAK bekerja di footer (panel catatan).

## §4 Sub-halaman
- /pricing: 404 — H1 "Pagina non trovata" (SEEN penuh setelah fade); salinan diringkas (halaman yang diminta tidak ada; kembali ke home page lewat tautan emas "home page" atau gunakan menu); logo Northbound Nine di kiri, "it" kiri atas, "menu" + hamburger kanan atas. Tanpa konten pricing. Tab title "Pagina non trovata | Northbound Nine".
- /about: 404 yang sama; H1 SEEN samar di tengah fade. Tanpa konten about. Tab title sama.
- /blog: 404 yang sama; H1 SEEN samar di tengah fade. Tanpa konten blog. Tab title sama.
- /contact: 404 yang sama; H1 SEEN penuh. Tanpa detail kontak atau formulir. Tab title sama.
- /careers: 404 yang sama; H1 SEEN samar di tengah fade. Tanpa konten careers. Tab title sama.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; mentah 0. Iframe: 0 di listing; mentah 0.
- Animasi teramati browser: fade-in intro (watermark lambang memudar, konten memudar dari nyaris tak terlihat ke opasitas penuh di setiap halaman) dan perjalanan horizontal strip yang didorong scroll; durasi tidak diukur/diperkirakan.
- Loader: tidak ada elemen loader di HTML mentah (0 kemunculan "loader" di CSS; intro memakai class `.velina-preload` + `.intro--step01..04`).
- Tiga panel botol (Extra Brut Riserva, Rosé Brut, Brut) tidak terlihat individual di viewport: lompatan scroll sepuluh layar dari panel Dosaggio Zero mendarat langsung di footer; hanya barisan lima botol + listing yang mengonfirmasi mereka.
- Halaman 404 pertama kali ditangkap di tengah fade (teks sangat samar, watermark lambang tumpang tindih); teks masih terbaca; /pricing dan /contact diamati ulang penuh.
- Varian setelah reload: identik dengan pemuatan pertama — kembali ke keadaan intro yang sama (layar putih, lambang samar, bar atas "it"/"menu"); hero tidak terlihat segera setelah reload.
- Home TIDAK bekerja di footer (viewport tetap di footer).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Classic Serif" / "Classic Serif" (serif display) + "Condensed Grotesque" / "Condensed Grotesque" + Neutral Sans, sans-serif.
- Warna token: emas `#B6971B` (8×) / `#A48B50` (7×); hitam `#0a0a0a` (9×); abu-abu `#cacaca` (15×); merah `#c60f13` (7×).
- `prefers-reduced-motion`: tidak ada di CSS (0 aturan).

## §7 Animasi — ringkasan
- Keyframes: dot (1,3 detik), scrolldown (2,2 detik), scrollright (2,2 detik), shake-7, spin-cw-1turn, wiggle-7deg.
- Indikator scroll: `animation:scrolldown 2.2s cubic-bezier(.76,0,.3,1) forwards infinite`; `animation:scrollright 2.2s cubic-bezier(.76,0,.3,1) forwards infinite`; `animation:dot 1.3s infinite` (tanpa easing di shorthand — default ease).
- Intro: `.velina-preload{position:fixed;left:0;top:0;width:100%;height:100%;background-color:#FFF;z-index:99999999999999}`; `.intro--step01,.intro--step02,.intro--step03,.intro--step04{opacity:0}` (+ transform translate3d) — durasi fade TIDAK ada di CSS (JS-driven, script.min.js + barba.js; bukan GSAP/Lenis).
- Transisi tersering: 500 ms (31×), lalu 300 ms (27×), 600 ms, 400 ms; easing tersering ease-in-out (76×).
- Tetap (fixed, terverifikasi di CSS): `#main-menu{position:fixed;...}` (visibility:hidden), `.logolingua{position:fixed;left:25px;top:30px;z-index:100}`, `.hamburger{position:fixed;right:25px;top:30px;z-index:200}`, `.scroll-invite{position:fixed;...;bottom:2rem;right:3rem;transition:opacity 1s}` (label "scroll").
- Strip horizontal: digerakkan scroll (JS, script.min.js) — tidak ada ScrollTrigger/GSAP di HTML; durasi tidak berlaku (terikat posisi scroll).
- Loader: tidak ada elemen loader di HTML mentah.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Indikator scroll (scrolldown) | 2,2 detik | cubic-bezier(.76,0,.3,1) | Terverifikasi |
| 2 | Indikator scroll (scrollright) | 2,2 detik | cubic-bezier(.76,0,.3,1) | Terverifikasi |
| 3 | Dot | 1,3 detik | ease (default CSS) | Terverifikasi |
| 4 | Transisi umum | 500 ms (tersering) | ease-in-out (tersering) | Terverifikasi |
| 5 | Intro fade (velina-preload + intro steps) | tidak tercatat (JS-driven) | tidak tercatat | Belum terverifikasi |
| 6 | Strip horizontal (scroll-driven) | scroll-driven (teramati browser) | tidak berlaku (terikat posisi scroll) | Terverifikasi |
| 7 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | Logo/menu/hamburger position:fixed (terverifikasi di CSS) | position:fixed | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | Tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di listing; mentah 0. Iframe: 0 di listing; mentah 0. Gambar mentah: tidak dihitung.

## §10 Testimoni
- Tidak ada testimoni di homepage; tidak ada nama testimoni.

## §11 Harga
- TANPA harga di mana pun di homepage — tidak ada string harga di listing dan tidak ada yang terlihat.

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage mentah 179.880 byte; H1 mentah ×0 — TIDAK ADA H1 di homepage (listing juga tidak mengekspos level heading untuk hero). CSS 1 file (style.min.css 100.299 byte), total 100.298 karakter.
- **Raw vs browser — video/iframe:** video 0 = 0; iframe 0 = 0.
- **Varian:** pernyataan hero terpotong di tepi kiri saat strip berjalan (hanya terbaca penuh lewat listing); tiga panel botol terlewat visual (lompatan scroll); halaman 404 pertama kali ditangkap di tengah fade.
- **Tab title:** homepage "Vini Northbound Nine DOCG Brut, Rosé, Extrabrut | Northbound Nine"; kelima sub-halaman "Pagina non trovata | Northbound Nine".
- **Redirect:** northboundnine.example → northboundnine.example; sub-halaman tidak redirect ke path berbeda.
- **§8A counts:** V=9, B=1, X=0. Filled: 16/20.
