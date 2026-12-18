# Spesifikasi — BriefcaseOps One (batch 239, #1195)

Situs: https://briefcaseopsone.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://briefcaseopsone.example (setelah Home/reload: https://briefcaseopsone.example), tanpa redirect; judul "BriefcaseOps One".
- Banner cookie muncul di KEENAM halaman dan tetap menempel di bagian bawah saat scrolling, tidak pernah ditutup. Teks: "The website uses cookies to ensure you get the best experience on our website." Tombol: "READ MORE", "DECLINE", "OK, I AGREE". Banner menutupi jalur bawah layar (termasuk sebagian judul "BriefcaseOps One GROUP", baris logo portofolio, dan area footer).
- TIDAK ADA modal, pop-up, dinding login, atau bot check/CAPTCHA di halaman mana pun.
- Yang tetap menempel saat scrolling di homepage/About/Blog: bar navigasi atas (ABOUT, PORTFOLIO, BECOME INVESTOR, SPACES, UNICORN, BLOG, CREW, APPLY STARTUP), indikator kemajuan kiri ("01", "07", "09"), lencana penghargaan kiri bawah, dan banner cookie. Pada halaman 404, bar navigasi TIDAK terlihat di screenshot (hanya banner cookie, lencana, dan teks 404).
- Scroll bekerja melalui bagian #get-ready → #sigma-software-group → #support → #spacewalk → #apply-startup, setiap langkah melompat ke anchor berikutnya. Scroll kemudian BERHENTI: dua scroll 0,7 lagi di #apply-startup menghasilkan tampilan yang sama, dan footer tidak pernah tercapai secara visual.
- Home BERFUNGSI: kembali ke atas (#get-ready). Reload BERFUNGSI: halaman dimuat ulang ke #get-ready, tetapi melalui layar "LOADING" / kanvas putih kosong dahulu sebelum konten muncul.
- H1 — SEEN (bukan di bagian atas, tetapi setelah scroll ke #sigma-software-group): "BriefcaseOps One is the corporate venture fund of BriefcaseOps One Group, a global IT consulting company. Since 2019, we have been investing in and supporting young technology companies at the early and late seed stage, and growing them into global scale-ups." Di bagian atas hero, H1 ini tidak terlihat — hanya "GET READY" yang terlihat.
- Layanan (listing-only): "Investments", "Mentoring", "Infrastructure", "Networking". Startup portofolio (listing-only): "Orbitan Aerospace", "AiLeadly", "Datrics", "Vexa Robotics", "Lex Nodes", "Pleso", "MedTech". HARGA: tidak ada — secara eksplisit, tidak ada harga di mana pun di homepage atau bagian atas sub-halaman.
- Testimoni: tidak ada testimoni yang terlihat; tidak ada NAMA testimoni. Lencana penghargaan bukan testimoni.
- Detail kontak footer (SEMUA listing-only — footer tidak pernah SEEN): "BriefcaseOps One", "POWERED BY", "© 2002–2026 BriefcaseOps One", "Privacy Policy", "hello@briefcaseopsone.example". Tidak ada nomor telepon atau alamat fisik yang terlihat.
- 0 video, 0 iframe di listing semua tampilan; 9 video, 1 iframe di HTML mentah.
- /pricing, /contact, /careers: 404 (tanpa H1). /about: redirect ke /about/, H1 "ABOUT US" SEEN. /blog: redirect ke /blog/, H1 "BLOG" SEEN.

## §2 Struktur halaman
- `index.html` — homepage (loading screen + nav fixed + indikator kemajuan kiri + lencana penghargaan + banner cookie fixed bawah + #get-ready + #sigma-software-group + #support + #spacewalk + #apply-startup + footer listing-only).
- `pricing.html` — halaman 404 (TIDAK ADA H1; H3 "HOUSTON, WE HAVE A 404 PROBLEM." + "WE'RE LOST IN SPACE" + "GO BACK HOME"; tanpa nav).
- `about.html` — H1 "ABOUT US" + paragraf dana + "$4.1M+" / "25+ portfolio startups" + nama portofolio + catatan tombol ekosistem listing-only.
- `blog.html` — H1 "BLOG" + filter + 2 artikel teratas.
- `contact.html` — halaman 404 (sama seperti /pricing).
- `careers.html` — halaman 404 (sama seperti /pricing).
- `style.css` — gaya (hitam #020000, ungu #9417ff, pink #d952a3, ungu gelap #370066; geometric sans / text serif / rounded sans; token terukur dari terminal).
- `script.js` — catatan + loading memudar setelah ~10 detik + lencana penghargaan berganti.

## §3 Homepage
- Bagian atas seperti yang SEEN: latar luar angkasa hitam, roket ungu/merah muda besar di tengah-kanan, teks "GET READY" (vertikal di tepi kanan), "SCROLL DOWN TO DISCOVER" di bawah tengah, "01" di kiri, dan lencana penghargaan kiri bawah (awalnya "StartupBlink 2026").
- Ringkasan: dana usaha korporat BriefcaseOps One Group yang berinvestasi dan mendukung perusahaan teknologi muda tahap seed awal/akhir sejak 2019 untuk tumbuh menjadi scale-up global; dukungan mencakup investasi, mentoring, infrastruktur, dan jaringan; ada bagian portofolio, program "SPACEWALK", dan ajakan mendaftar sebagai startup atau menjadi investor.
- Heading dalam urutan halaman: H1 paragraf dana — SEEN; H2 "BriefcaseOps One GROUP" — SEEN (sebagian tertutup banner cookie); H2 "HOW WE SUPPORT YOU" — listing-only (di #support hanya close-up roket yang terlihat, tanpa teks ini); H2 "SPACEWALK" — SEEN sebagai label vertikal di tepi kanan; H2 "BECOME AN INVESTOR" — listing-only; H2 "MEET OUR PORTFOLIO" — listing-only; H2 "APPLY YOUR IDEA TO OVERCOME THE GRAVITY ON THE WAY TO unicorn" — SEEN (dengan gambar bulan); H3 "GET READY" — SEEN; H3 "UNICORN" — SEEN (tertulis di pesawat luar angkasa); H3 "Investments", "Mentoring", "Infrastructure", "Networking" — listing-only; H3 nama portofolio — listing-only (baris logo di bawah tidak dapat dibaca dan tertutup banner cookie).
- Gerakan/animasi: roket/pesawat luar angkasa berubah posisi dan skala mengikuti scroll; latar bintang bergerak; lencana penghargaan kiri bawah berganti antar tampilan ("StartupBlink 2026" → "DOU AWARDS 2025" → "EUROPEAN CVC AWARDS 2025" → setelah reload "SITE OF THE DAY 2023 AWWWARDS®"); garis bintang pada halaman 404 berbeda antar screenshot.
- Kegagalan pemuatan: layar hitam "LOADING" pada pemuatan pertama dan kanvas putih kosong sesaat setelah reload, sebelum konten muncul (sekitar 10 detik menunggu diperlukan); 7 gambar "pending" pada pemuatan pertama homepage; footer tidak pernah terisi secara visual.
- Varian setelah reload: layout atas, judul, dan banner cookie sama; URL tetap #get-ready; lencana penghargaan berganti ke "SITE OF THE DAY 2023 AWWWARDS®"; layar pemuatan muncul lagi.

## §4 Sub-halaman
- /pricing (404): tidak ada H1. Dua H3 SEEN: "HOUSTON, WE HAVE A 404 PROBLEM." dan "WE'RE LOST IN SPACE"; tombol "GO BACK HOME" SEEN; latar bintang hitam. Fakta utama: halaman tidak ada. Judul "Page not found - BriefcaseOps One".
- /about: H1 "ABOUT US" SEEN (teks besar); paragraf dana yang sama seperti H1 homepage SEEN sepenuhnya. Fakta utama di atas: "$4.1M+" diinvestasikan dalam "25+ portfolio startups" sejak 2019; nama yang disebut: "Orbitan Aerospace", "Vexa Robotics", "AiLeadly", "Lex Nodes". Tombol ekosistem "UNICORN", "BriefcaseOps One Group", "BriefcaseOps One University", "IDEA" hanya listing-only (di bawah lipatan). Judul "About - BriefcaseOps One".
- /blog: H1 "BLOG" SEEN. Filter SEEN: "All", "Digest", "Event", "Investments", "News", "Space", "StartUp Manual", "UNICORN". Artikel teratas SEEN: "Investing in DeepTech: Navigating the Future of Innovation" (Nov 23, 2026) dan "Why Ukrainian startups are winning the defense tech race" (Nov 5, 2026). Judul "Blog - BriefcaseOps One".
- /contact (404): sama seperti /pricing — tidak ada H1; H3 yang sama SEEN; "GO BACK HOME" SEEN. Judul "Page not found - BriefcaseOps One".
- /careers (404): sama seperti /pricing — tidak ada H1; H3 yang sama SEEN; "GO BACK HOME" SEEN. Judul "Page not found - BriefcaseOps One".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 9 di HTML mentah (satu per section, muted, playsinline, preload auto: id-get-ready, id-get-ready-loop, id-to-the-universe, id-sigma-software-group, id-what-you-get, id-support, id-overcome-the-gravity, id-spacewalk, id-universe). Iframe: 0 di listing; 1 di HTML mentah (tag manager noscript, tidak terlihat). Gambar: 26 `<img>` di HTML mentah; browser: 7 "pending" pada pemuatan pertama homepage.
- Animasi teramati browser: roket berubah posisi/skala mengikuti scroll; latar bintang bergerak; lencana penghargaan berganti; garis bintang 404 berbeda antar screenshot. Tidak ada durasi yang diukur dari browser selain "sekitar 10 detik" untuk layar loading.
- Gambar artikel pertama Blog tampak hitam/kosong (masih "pending" saat tangkapan pertama), begitu juga beberapa gambar About pada pemuatan awal — kemungkinan pemuatan lambat.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: hitam #020000 (30×), #020102, abu-abu #c4c4c4, ungu #9417ff, pink #d952a3, ungu gelap #370066, #6100b4.
- Font: geometric sans, text serif, rounded sans.

## §7 Animasi — ringkasan
- Keyframes di CSS (pilihan yang dipakai): animStar (50s/100s/150s linear infinite), h1Move (3s cubic-bezier(.1,.3,0,1)), heroTitleIn, heroBodyIn, sectionTransition, loading (rotate 360deg), spin1 (.7s cubic-bezier(.1,.3,0,1)), footerMove (1.5s cubic-bezier(.1,.3,0,1)), fadeInUp (1s ease), bgMoonMove (2s cubic-bezier(.1,.3,0,1)), buttonApplyMove (1.5s cubic-bezier(.1,.3,0,1)), buttonCookie (.2s ease-out), badgeApply (.2s ease-out), scrollDownTextMove; plus puluhan keyframes ecosystem-explorer (~1s, cubic-bezier(.61,.02,.3,1)).
- Transisi terukur: all .1s ease-in-out (27×), all .2s ease-in-out (18×), 1s (12×), .3s, all .2s ease-out, .5s all ease, opacity .3s/.4s/.45s ease.
- Easing tersering: ease (344×), linear (171×), cubic-bezier(.1,.3,0,1) (109×), ease-in-out (51×), cubic-bezier(.61,.02,.3,1) (45×).
- prefers-reduced-motion: ADA (2 aturan di CSS).
- .header position:fixed (width 100%); [aria-label=cookieconsent] position:fixed; .scroll-progress position:fixed; .left-side-panel position:fixed; .hero position:fixed; .hero-footer position:fixed; .sticky-footer position:fixed; .awards-badges-slider position:fixed.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Layar "LOADING" hitam + kanvas putih kosong | sekitar 10 detik (teramati browser; sekitar 10 detik menunggu diperlukan sebelum konten muncul) | tidak tercatat | Belum terverifikasi |
| 2 | Header tetap di atas | position:fixed (terverifikasi di CSS: .header{position:fixed}) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | Banner cookie tetap di bawah | position:fixed (terverifikasi di CSS: [aria-label=cookieconsent]{position:fixed}) | tidak berlaku (banner tetap, tanpa gerakan animasi) | Terverifikasi |
| 4 | Roket berubah posisi/skala mengikuti scroll | terikat posisi scroll (teramati browser) | tidak berlaku (terikat posisi scroll) | Terverifikasi |
| 5 | Latar bintang bergerak (animStar) | 50/100/150 detik (animStar 50s/100s/150s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 6 | Lencana penghargaan berganti antar tampilan | tidak tercatat (interval pergantian tidak diketahui) | tidak tercatat | Belum terverifikasi |
| 7 | Animasi H1 (h1Move) | 3 detik (h1Move 3s cubic-bezier(.1,.3,0,1), terverifikasi di CSS) | cubic-bezier(.1,.3,0,1) | Terverifikasi |
| 8 | 9 `<video>` di HTML mentah | 9 video muted playsinline, satu per section (terverifikasi di HTML mentah) | tidak berlaku (video diputar otomatis) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS | ADA (2 aturan prefers-reduced-motion di CSS) | tidak berlaku (animasi hanya saat motion diizinkan) | Terverifikasi |
| 10 | Scroll berhenti di #apply-startup (footer tidak tercapai) | tidak tercatat (perilaku scroll tanpa durasi terukur) | tidak tercatat | Belum terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 15/20.

## §9 Media
- Video: 0 di listing; 9 di HTML mentah (muted, playsinline, satu per section). Iframe: 0 di listing; 1 di HTML mentah (tag manager noscript, tidak terlihat). Gambar: 26 `<img>` di HTML mentah; 7 "pending" pada pemuatan pertama.
- Layar "LOADING" hitam + kanvas putih kosong sesaat setelah reload; footer tidak pernah terisi secara visual.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage; tidak ada nama testimoni dan tidak ada teks testimoni. (Lencana penghargaan bukan testimoni.)

## §11 Harga
- Homepage: tidak ada harga yang ditampilkan di mana pun.
- /pricing, /contact, /careers: halaman 404 — tidak ada pricing, harga, atau paket yang dapat dicatat.

## §12 Catatan dan perbedaan
- **Terminal OK:** homepage 77.134 byte; CSS 3 file, 441.409 karakter (app.min.css 420.661 + swiper-bundle 18.065 + mailin-front 2.681). H1 mentah ×1; video mentah 9; iframe mentah 1; img mentah 26.
- **Raw vs browser — H1:** teks H1 di HTML mentah BERBEDA dari listing browser. Mentah: "BriefcaseOps One is the corporate venture fund of BriefcaseOps One Group, operating as a venture lab. It invests in pre-seed and seed-stage B2B tech startups with a global outlook and helps them scale with engineering capacity, 200+ B2B connections and go-to-market resources." Browser (dipakai di build): "BriefcaseOps One is the corporate venture fund of BriefcaseOps One Group, a global IT consulting company. Since 2019, we have been investing in and supporting young technology companies at the early and late seed stage, and growing them into global scale-ups." — menunggu keputusan tim.
- **Raw vs browser — video:** 9 `<video>` di HTML mentah (muted, playsinline, satu per section) vs 0 di listing browser — dibangun sebagai panel video berlabel, bukan elemen `<video>`.
- **Raw vs browser — iframe:** 1 `<iframe>` di HTML mentah (tag manager noscript, tidak terlihat) vs 0 di listing browser.
- **Judul tab:** homepage "BriefcaseOps One"; /pricing /contact /careers "Page not found - BriefcaseOps One"; /about "About - BriefcaseOps One"; /blog "Blog - BriefcaseOps One".
- **Redirect:** /about redirect ke /about/ (trailing slash); /blog redirect ke /blog/ (trailing slash); tidak ada redirect lain.
- **404 tanpa nav:** bar navigasi tidak terlihat di screenshot halaman 404 — build halaman 404 tanpa nav, mengikuti observasi.
- **§8A counts:** V=7, B=3, X=0. Filled: 15/20.
