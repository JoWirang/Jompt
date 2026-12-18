# Spesifikasi — Clearway 38 (batch 240, #1197)

Situs: https://clearway38.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://clearway38.example (tanpa redirect); judul "Unlimited Custom & Personalized AI Videos Generator | Clearway 38".
- Tidak ada panel pemblokir di halaman mana pun: tidak ada banner cookie, modal, pop-up, dinding sign-in, maupun pemeriksaan bot.
- Tombol chat Intercom berupa lingkaran ungu di kanan bawah — TERLIHAT di hampir setiap tangkapan layar sejak awal hingga footer, juga di /pricing dan /about.
- Header (logo Clearway 38, menu Why Clearway 38 / How it works / Reviews / Pricing / FAQ, tombol "TRY FOR FREE" dan "Sign In") TERLIHAT di bagian atas dan beberapa langkah gulir pertama, lalu tidak lagi terlihat selama sisa guliran dan tidak muncul kembali.
- H1 berputar/berketik: "Make AI Videos for" diikuti kata yang berubah-ubah ("market / sales / marketing / support" di listing). Tidak ada satu teks H1 statis yang dapat dikutip utuh.
- Harga paket: Personal $39/mo/workspace, Starter $99/mo/workspace ("Most popular"), Professional $299/mo/workspace, Enterprise "Let's Talk" (tanpa harga angka).
- Footer: "hello@clearway38.example"; tidak ada nomor telepon atau alamat pos.
- 0 video dan 0 iframe di listing halaman; 12 video, 0 iframe di HTML mentah.
- /pricing → /pricing/ (tanpa H1); /about → /about/ (H1 "Clearway 38, who?"); /blog, /contact, /careers halaman error XML 404 polos (H1 "404 Not Found").

## §2 Struktur halaman
- `index.html` — homepage (header tidak fixed + hero kucing + H1 berputar + bagian ungu pinned + "Trusted by 13000+ companies" + "How Clearway 38 works" + "Why use Clearway 38?" + grid fitur + "Integrations" + "Pricing plans" + testimoni + FAQ + penutup + footer + tombol Intercom).
- `pricing.html` — /pricing/ (TIDAK ADA H1; judul utama "Pricing plans" H2; empat paket yang sama).
- `about.html` — /about/ (H1 "Clearway 38, who?" SEEN; tombol "Scroll down"; nama tim listing-only di bawah lipatan).
- `blog.html` — halaman error XML 404 (H1 "404 Not Found" SEEN; "Code: NoSuchKey"; "Key: blog").
- `contact.html` — halaman error XML 404 (H1 "404 Not Found" SEEN; "Code: NoSuchKey"; "Key: contact").
- `careers.html` — halaman error XML 404 (H1 "404 Not Found" SEEN; "Code: NoSuchKey"; "Key: careers").
- `style.css` — gaya (ungu #8330c2, biru #00b2ff; Montserrat; token terukur dari terminal).
- `script.js` — catatan + tombol Intercom tidak dibuka.

## §3 Homepage
- Atas (TERLIHAT): header seperti di atas; hero berlatar putih dengan kucing putih memakai topi penyihir ungu di dalam lingkaran, tombol "TRY FOR FREE" ungu dan tombol "Play video".
- H1 — TERLIHAT sebagian, dengan kata yang berputar/berketik: "Make AI Videos for" diikuti kata yang berubah-ubah (tertangkap "mark_", "sa…", dan dalam daftar halaman kata-katanya "market / sales / marketing / support"). Di HTML mentah: `<h1>Make AI Videos for <span id="typed"></span><div id="typed-strings"><p>sales</p><p>marketing</p><p>support</p></div></h1>` (Typed.js, typeSpeed 60, loop, kursor "_").
- Sub-copy (diringkas): generator video AI tak terbatas dengan wajah, suara, dan gerakan pengguna sendiri, untuk pemasaran/penjualan/dukungan.
- Heading dalam urutan halaman: H1 "Make AI Videos for …"; H2 "Clone yourself", "Unlimited HD videos", "Supports multiple languages" (TERLIHAT); H2 "Trusted by 13000+ companies" (TERLIHAT); H2 "How Clearway 38 works" (TERLIHAT); H3 "1. Train video AI", "2. Write or paste your script", "3. Generate AI video in minutes" (TERLIHAT); H2 "Why use Clearway 38?" (TERLIHAT); H3 "Personalized AI videos in your own face, voice & gestures", "Increase engagement on campaigns", "Improve support and user education" (TERLIHAT); H2 "Use Clearway 38 to generate AI videos in your own personality" (TERLIHAT); H3 grid fitur: "Clone your face & voice", "Clone gestures", "Screen recordings made easy", "Dynamic AI videos", "Video variables", "Video dubbing", "Custom branded video pages", "Custom video player themes", "Designed to be secure and safe" (TERLIHAT); H2 "Integrations" (hanya-listing — logo-logonya TERLIHAT); H2 "Pricing plans" (TERLIHAT); H3 "Personal", "Starter", "Professional", "Enterprise" (TERLIHAT); H2 "Frequently Asked Questions" (TERLIHAT); H2 "Don't record your videos" dan "Generate them using Clearway 38." (TERLIHAT); kolom footer "Product", "Company", "Legal", "Resources" (H3, TERLIHAT).
- Paket: Personal $39/mo/workspace (250 Dynamic AI videos/mo, uji coba gratis 7 hari), Starter $99/mo/workspace (750 Dynamic AI videos/mo, "Most popular"), Professional $299/mo/workspace (3.000 Dynamic AI videos/mo), Enterprise "Let's Talk" (tanpa harga angka — dinyatakan eksplisit).
- Logo integrasi (TERLIHAT): Apollo.io, Salesloft, instantly, lemlist, HighLevel, Close, dll.
- Footer: "hello@clearway38.example" (TERLIHAT di baris bawah footer, bersama "Privacy Policy" dan "Terms"); tidak ada nomor telepon atau alamat pos.

## §4 Sub-halaman
- /pricing: H1 — tidak ada dalam listing (judul utama yang TERLIHAT adalah "Pricing plans" level 2); empat paket yang sama seperti di beranda dengan kucing maskot dalam lingkaran lavender; Personal $39, Starter $99, Professional $299, Enterprise "Let's Talk"; uji coba gratis 7 hari; Starter ditandai "Most popular". Judul "Pricing — Clearway 38".
- /about: H1 TERLIHAT "Clearway 38, who?" (level 1); Clearway 38 membuat video yang dipersonalisasi dalam skala besar dengan wajah/suara/gerakan pengguna sendiri, ditujukan untuk tim penjualan, pemasaran, dan dukungan; ada tombol melingkar "Scroll down". Nama-nama tim (Kanad, Markus, Amarpreet, Spencer, Jeshurun, Chatar) hanya ada dalam listing di bawah lipatan. Judul "About us — Clearway 38".
- /blog: H1 TERLIHAT "404 Not Found" (level 1) pada halaman error XML polos; tidak ada konten blog. Teks error persis: "Code: NoSuchKey", "Message: The specified key does not exist.", "Key: blog". Judul "404 Not Found".
- /contact: H1 TERLIHAT "404 Not Found" (level 1) pada halaman error XML polos; tidak ada formulir atau detail kontak. "Key: contact". Judul "404 Not Found".
- /careers: H1 TERLIHAT "404 Not Found" (level 1) pada halaman error XML polos; tidak ada daftar lowongan. "Key: careers". Judul "404 Not Found".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 12 di HTML mentah (semua autoplay muted loop playsinline): hero/1.new.mp4, advantage/2.mp4, advantage/char.mp4, advantage/6.mp4, satu video tanpa src, feature/1.mp4, feature/2.mp4, feature/3.mp4, explore/1.mp4, pricing/1.mp4, faq/1.mp4, outro/1.mp4. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 32 `<img>` di HTML mentah.
- Animasi teramati browser: kata H1 berputar/berketik dan berganti; panel ungu hero dan panel "Why use Clearway 38?" bergeser horizontal mengikuti guliran; pil-pil mengambang di bagian "Trusted by" ("Fantastic", "Whoa", "Awesome!", dll.) berpindah posisi antar tangkapan layar; kartu testimoni bergeser horizontal; gerak tangan perempuan dalam panel oval "Personalized AI videos" berubah antar tangkapan layar; pria yang menari dalam panel oval oranye berubah pose; logo integrasi bergeser dalam strip marquee. Tidak ada durasi yang diukur dari browser.
- Kegagalan: saat pertama dimuat, area hero di bawah header tampak putih kosong lalu konten muncul sesaat kemudian; tombol hero "TRY FOR FREE" sempat tampak tanpa label; foto pemberi testimoni tidak pernah tampak (kartu hanya menampilkan teks, dan pada satu langkah kartu tampak putih kosong); gambar langkah 1 "How Clearway 38 works" hanya tampak sebagai strip tipis horizontal dan panel langkah 2 sebagian besar kosong; tombol Home ditekan satu kali tidak mengembalikan viewport ke atas (masih di footer); hanya reload yang berhasil kembali ke atas.
- Varian setelah reload: tata letak dan konten sama; kata H1 yang tertangkap berbeda ("for sal_") dan tombol hero serta tombol Intercom belum tampak sesaat setelah reload.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: ungu #8330c2 (15× di CSS); biru #00b2ff; ungu #933bd7; latar #fafafa, #faf9f6; hijau muda #c9ffc5; lavender #ccbaff.
- Font: Montserrat, sans-serif.

## §7 Animasi — ringkasan
- Keyframes di CSS (7): hero-video-loader, plyr-fade-in, plyr-popup, plyr-progress, pt-faq-item-show, pt-program-item, pt-review-item.
- Durasi terukur: hero-video-loader 3s infinite linear (spinner putar 0→360°); plyr-fade-in .3s ease; plyr-popup .2s ease; plyr-progress 1s linear infinite; pt-faq-item-show .7s backwards; pt-program-item .6s; pt-review-item .8s.
- Transisi terukur: all .3s ease (tersering); all .2s ease; background .3s; background-color .25s, color .25s; height .35s cubic-bezier(.4,0,.2,1), width .35s cubic-bezier(.4,0,.2,1); opacity .2s .4s linear, transform .7s .4s cubic-bezier(.16,1,.3,1); cubic-bezier(.16,1,.3,1) 9× di CSS.
- Typed.js di HTML mentah: typeSpeed 60, loop true, showCursor true, cursorChar "_".
- prefers-reduced-motion: TIDAK ADA (0 penyebutan di CSS).
- CSS situs memuat `.pt-navbar{position:fixed;top:20px;left:0;right:0;z-index:100}` — tetapi browser mengamati header ikut ter-scroll dan tidak muncul kembali (konflik, lihat §12).
- Tidak ada GSAP/ScrollTrigger di HTML mentah; mekanisme pinned horizontal tidak terverifikasi dari CSS.
- Tombol Intercom: widget di-inject via JS (app_id p51fzfug); tidak ada elemen Intercom di HTML mentah.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | H1 berputar/berketik (Typed.js) | 60 ms per karakter (typeSpeed: 60, terverifikasi di HTML mentah) | tidak tercatat | Terverifikasi |
| 2 | Header (navigasi) ikut ter-scroll | tidak tercatat (konflik: .pt-navbar position:fixed di CSS, tetapi browser mengamati header ikut ter-scroll dan tidak muncul kembali) | tidak tercatat | Belum terverifikasi |
| 3 | Dua bagian pinned horizontal ("Clone yourself" + "Why use Clearway 38?") | terikat posisi scroll (tidak ada durasi waktu) | tidak berlaku (terikat posisi scroll) | Terverifikasi |
| 4 | 12 `<video>` di HTML mentah (semua autoplay muted loop playsinline) | video autoplay muted loop (terverifikasi di HTML mentah) | tidak berlaku (video diputar otomatis) | Terverifikasi |
| 5 | Loader video hero (hero-video-loader) | 3 detik (hero-video-loader 3s infinite linear, terverifikasi di CSS) | linear | Terverifikasi |
| 6 | Kartu testimoni (pt-review-item) | 0,8 detik (pt-review-item .8s, terverifikasi di CSS) | ease (default CSS, tanpa timing-function di shorthand) | Terverifikasi |
| 7 | Item FAQ (pt-faq-item-show) | 0,7 detik (pt-faq-item-show .7s backwards, terverifikasi di CSS) | ease (default CSS, tanpa timing-function di shorthand) | Terverifikasi |
| 8 | Transisi umum (tersering di CSS) | 0,3 detik (transition: all .3s ease, terverifikasi di CSS) | ease | Terverifikasi |
| 9 | Strip logo integrasi bergeser (marquee) | tidak tercatat (tidak ada aturan marquee di CSS; gerakan teramati tanpa durasi) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan prefers-reduced-motion di CSS) | tidak berlaku | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 15/20.

## §9 Media
- Video: 0 di listing; 12 di HTML mentah (semua autoplay muted loop playsinline). Iframe: 0 di listing; 0 di HTML mentah. Gambar: 32 `<img>` di HTML mentah.
- Foto pemberi testimoni tidak pernah tampak termuat; gambar langkah 1 dan 2 "How Clearway 38 works" tampak kosong/hanya strip; pemutar video hero tidak terverifikasi (tombol "Play video" tidak diklik).

## §10 Testimoni
- Nama testimoni saja (teks kutipan tidak dikutip): Luca Matarazzo, Mike Kaszuk, Terry Husayn (ketiganya TERLIHAT di carousel), dan Jadon Moerdyk (hanya-listing).

## §11 Harga
- Paket: Personal $39/mo/workspace (250 Dynamic AI videos/mo, uji coba gratis 7 hari), Starter $99/mo/workspace (750 Dynamic AI videos/mo, "Most popular"), Professional $299/mo/workspace (3.000 Dynamic AI videos/mo), Enterprise "Let's Talk" (tanpa harga angka). Harga dengan simbol "$" ditulis apa adanya; tidak ada literal "USD" di situs ini.

## §12 Perbedaan dan catatan
- H1 mentah ×1: `Make AI Videos for <span id="typed"></span><div id="typed-strings"><p>sales</p><p>marketing</p><p>support</p></div>` — listing browser menggabungkan kata-kata sebagai "market / sales / marketing / support".
- Raw vs browser — video: 12 `<video>` di HTML mentah (semua autoplay muted loop playsinline) vs 0 di listing browser — dibangun sebagai panel video berlabel di hero, bukan elemen `<video>`.
- Raw vs browser — header: CSS situs memuat `.pt-navbar{position:fixed}` tetapi browser mengamati header ikut ter-scroll dan tidak muncul kembali; build mengikuti observasi browser (header tidak fixed), konflik dicatat di sini menunggu Moy.
- Raw vs browser — "Most popular" dan "Trusted by 13000+ companies" SEEN di browser tetapi tidak ada di HTML mentah (di-render JS); keduanya tetap dibangun mengikuti observasi browser.
- Tekan Home satu kali tidak mengembalikan viewport ke atas (masih di footer); hanya reload yang berhasil.
- RequestId halaman error XML berubah tiap kunjungan — tidak dibangun, tidak masuk SPOT.
- Tidak ada literal "USD" di situs ini.
