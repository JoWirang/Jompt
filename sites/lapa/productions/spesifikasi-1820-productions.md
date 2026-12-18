# SPESIFIKASI REPLIKA — Ridgeline 922 (#775, Lapa, batch 155)

## 1. IDENTITAS
- Situs: Ridgeline 922 — https://ridgeline922.example
- Nomor: #775 (fase 2 Lapa)
- Folder: `lapa/1820-productions/`
- Judul tab homepage: "Ridgeline 922 - Video Production Dallas | Media Company"

## 2. RINGKASAN
Ridgeline 922 adalah perusahaan produksi video di Dallas. Sistem visual hitam-putih-abu-abu, display type condensed besar, menu vertikal kiri tetap (WORK / SERVICES / ABOUT / BTS), wordmark "Ridgeline 922" di tengah atas, tombol "LET'S TALK" dan "MENU" kanan atas. Homepage: hero carousel, statement "WE LISTEN. WE CREATE. WE DELIVER.", intro About, grid karya, layanan 01–05, strip BTS, SHOWREEL, logo klien, footer. /about dan /contact live (halaman hitam); /pricing, /blog, /careers 404 "Page Not Found" identik. TIDAK ADA harga, TIDAK ADA cookie dialog, TIDAK ADA H1 di homepage.

## 3. STRUKTUR NAVIGASI
- Menu vertikal kiri tetap: WORK / SERVICES / ABOUT / BTS.
- Bar atas: wordmark "Ridgeline 922" di tengah; tombol "LET'S TALK" dan "MENU" di kanan atas.
- Footer sama di homepage, About, dan Contact.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS Webflow): #fafafa, #c8c8c8, #0f0f0f, #f7f7f7, #ea384c, #3898ec, #5d6c7b. Sistem hitam-putih-abu-abu.
- Font (terminal): Geist Variable, Geistmono Variable, Suisseintl, Suisseintl Condensed.
- Ukuran teks tersering (terminal): 14px, 18px, 12px, 38px, 32px, 24px. Radius tersering: .13rem, 3px, 50%. Breakpoint Webflow: 479 / 767 / 991px + 768px. prefers-reduced-motion: 0 aturan.

## 5. URUTAN SECTION HOMEPAGE
1. Hero carousel full-screen: gambar proyek besar, nama proyek di kiri bawah, "PLAY REEL" di kiri bawah, counter slide "01 … 03" dan kontrol pause di tengah bawah, "SCROLL TO EXPLORE" di kanan bawah. Proyek yang terlihat: Dave's Killer Bread "Sit Ups", Haggar "Hidden Seams", Veterans Land Board "Don't Ignore …", Doritos.
2. Statement tiga baris "WE LISTEN." "WE CREATE." "WE DELIVER." (H2) di atas imagery proyek full-bleed yang berganti (fotografi dip Doritos terlihat di sini).
3. Intro About, "WE MAKE CREATIVE. SIMPLE." (H2), dengan foto potret dan link "ABOUT US".
4. Grid karya, "OUR WORK IS SO GOOD, IT'S PRACTICALLY ILLEGAL." (H2), tile proyek HAGGAR, DAVE'S KILLER BREAD, DORITOS, VETERANS LAND BOARD, masing-masing dengan kontrol "+", dan kontrol "VIEW PROJECTS".
5. Layanan, "WHAT WE DO" / "OUR APPROACH" (H2), daftar bernomor gaya accordion — 01 STRATEGY, 02 CREATIVE, 03 PRODUCTION, 04 POST-PRODUCTION, 05 DISTRIBUTION — masing-masing dengan kontrol "+" dan deskripsi pendek (deskripsi Strategy merangkum listening untuk memahami brand, audience, dan goals; deskripsi lain TIDAK tercatat).
6. BTS — strip foto behind-the-scenes (operator kamera, clapperboard, kru).
7. SHOWREEL — still besar pria dengan lengan terangkat di kantor, dengan tombol play di tengah dan label "SHOWREEL" / "2025 SHOWREEL".
8. OUR CLIENTS — grid/marquee logo putih-di-hitam: accenture, Adobe, BET, Doritos, Discovery, Edelman, FedEx, GOLDMAN SACHS, HAGGAR, PEPSICO, 7-ELEVEN, Dave's Killer Bread, TOYOTA.
9. Footer CTA dan footer (lihat §10).

## 6. HARGA & STATISTIK
- TIDAK ADA harga, daftar harga, statistik, atau klaim numerik di mana pun. Satu-satunya angka: counter slide hero (01–03), tahun "2025" showreel/footer, dan nomor layanan 01–05.

## 7. DETAIL HOMEPAGE
- H1: TIDAK ADA di struktur halaman (browser dan HTML mentah sama-sama 0 H1).
- H2: "WE LISTEN.", "WE CREATE.", "WE DELIVER.", "WE MAKE CREATIVE. SIMPLE.", "OUR WORK IS SO GOOD, IT'S PRACTICALLY ILLEGAL.", "WHAT WE DO", "OUR APPROACH", "SHOWREEL", "OUR CLIENTS".
- Copy yang dikutip singkat: "WE LISTEN.", "WE CREATE.", "WE DELIVER.", "WE MAKE CREATIVE. SIMPLE.", "OUR WORK IS SO GOOD, IT'S PRACTICALLY ILLEGAL.", "PLAY REEL", "SCROLL TO EXPLORE", "Got a vision? We've got caffeine and emotional availability."
- Animasi/gerakan: hero carousel auto-advance — proyek dan nomor slide berbeda terlihat di berbagai observasi; strip BTS dan logo klien bergerak horizontal; section reveal saat scroll, dengan area hitam besar yang di-pin sehingga progres ke bawah lambat dalam langkah 0,7 layar.
- Video: hero dan showreel berperilaku seperti video (imagery bergerak full-screen, "PLAY REEL", kontrol pause, tombol play di tengah), tetapi TIDAK ADA elemen video atau iframe yang terdaftar di tampilan browser — dicatat sebagai perilaku teramati, bukan elemen terkonfirmasi. HTML mentah MEMILIKI 4 &lt;video&gt; (Vimeo mp4, autoplay, loop, muted, playsinline) — lihat §12; build mengikuti observasi browser (panel berlabel, bukan &lt;video&gt;).
- Iframe: TIDAK ADA iframe di struktur halaman browser; HTML mentah punya 1 iframe GTM noscript (display:none, bukan konten).
- Loader: elemen page_loader_main ADA di HTML mentah (fixed, full-screen, z-index 100, dengan progress bar); browser TIDAK melihat spinner — yang terlihat adalah intro hitam "PRODUCTIONS" singkat di About/Contact.
- Cookie dialog: TIDAK ADA. Loading spinner: TIDAK ADA. Sign-in wall / pop-up: TIDAK ADA.
- Reload: setelah satu reload homepage kembali ke atas, hero slide 01 (Haggar), dengan header, judul, dan URL yang sama, tanpa cookie dialog atau pesan loading.
- Loading/kegagalan homepage: TIDAK ADA gambar gagal, layout rusak, atau error. Di satu posisi scroll area BTS berupa ruang hitam besar dengan hanya heading "BTS" sebelum fotonya muncul di scroll berikutnya — tampak seperti scroll-triggered reveal, bukan kegagalan.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero carousel | hero carousel auto-advance (terverifikasi observasi); 4 <video> di HTML mentah (autoplay, loop, muted, playsinline; Vimeo mp4) | tidak tercatat | terverifikasi |
| 2 | Page loader | elemen page_loader_main ada di HTML mentah (fixed, full-screen, z-index 100); intro hitam "PRODUCTIONS" teramati di browser | tidak tercatat | terverifikasi |
| 3 | Scroll reveal | transition transform 0.3–0.8s var(--quart-out) / var(--spring-1) ada di CSS | var(--quart-out) | terverifikasi |
| 4 | Clip-path reveal | transition clip-path 0.35s var(--quart-out) ada di CSS | var(--quart-out) | terverifikasi |
| 5 | Noise | animation noise-dist 0.8s steps(3) infinite both ada di CSS | steps(3) | terverifikasi |
| 6 | Spin | animation spin 0.75s linear infinite ada di CSS | linear | terverifikasi |
| 7 | Strip BTS / logo klien | strip BTS dan logo bergerak horizontal (terverifikasi observasi); durasi tidak tercatat di CSS | tidak tercatat | BELUM terverifikasi |
| 8 | Tombol/hover | transition opacity 0.2–0.5s var(--quart-out) ada di CSS | var(--quart-out) | terverifikasi |
| 9 | Showreel | showreel dengan tombol play (terverifikasi observasi); video ke-4 di HTML mentah (autoplay, loop, muted) | tidak tercatat | terverifikasi |
| 10 | Iframe | 1 iframe di HTML mentah (GTM noscript, display:none); bukan iframe konten | tidak tercatat | terverifikasi |
| 11 | Cookie dialog | 0 "cookie" di HTML mentah; tidak ada cookie dialog teramati di browser | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Hero carousel: 3 slide (auto-advance tiap 6 detik di build).
- Accordion layanan 01–05 dengan kontrol "+" (deskripsi selain Strategy TIDAK tercatat).
- Showreel: panel berlabel dengan tombol play (bukan video).
- Menu vertikal kiri tetap; wordmark tengah atas.

## 9. SUBPAGE
- /pricing — 404. H1: TIDAK ADA. H2: "Page Not Found". Copy: "The page you are looking for doesn't exist or has been moved". Layout: halaman hitam polos dengan ikon dokumen/tanda seru abu-abu besar di tengah atas heading dan satu baris teks. TIDAK ADA header, navigasi, footer, form, harga, atau link kembali ke situs. Ini 404: tidak ada halaman pricing di URL ini.
- /about — live. H1: "WE MAKE CREATIVE. SIMPLE." H2: "WE'VE GOT THE RECEIPTS TO PROVE IT." dan "BRANDS WHO SWIPED RIGHT." Layout: background hitam dengan display type putih besar di tengah; menu kiri tetap yang sama (ABOUT aktif), logo tengah dan "LET'S TALK" / "MENU" di atas; tanda dekoratif "+" kecil, lingkaran, dan dot; lalu dua kolom body copy di bawah label "ABOUT US", lalu heading awards, lalu marquee logo klien dan footer standar. Copy (dirangkum): perusahaan didirikan 2009 dan tumbuh dari passion project menjadi perusahaan produksi full-service yang berspesialisasi di video dan karya kreatif terkait; nilainya integrity, imagination, dan collaboration; tidak mengejar trofi, tetapi mencatat awards termasuk Emmys, Communication Arts Annual Awards, dan Gold Addy's, dirangkum sebagai "more hardware than we have shelf space for"; dan menawarkan bantuan untuk brand yang sedang membangun brand atau mendobrak pola untuk membuat sesuatu yang bold dan tak terlupakan. Dikutip singkat: "WE MAKE CREATIVE. SIMPLE." dan "BRANDS WHO SWIPED RIGHT." Logo klien di marquee: PepsiCo, 7-Eleven, Accenture, Adobe, BET, Doritos, Discovery, dipisah tanda kurung, dengan logo lain berjalan ke tepi kanan. Animasi/loading: saat pertama dibuka, halaman sebentar hanya menunjukkan kata "PRODUCTIONS" di tengah di atas hitam sebelum heading dan copy fade-in — transisi intro, bukan spinner. TIDAK ADA cookie dialog. Masalah: saat scroll, menu kiri tetap menutupi heading "WE'VE GOT THE RECEIPTS TO PROVE IT.", mengaburkan sebagian di posisi scroll itu; dan section "BRANDS WHO SWIPED RIGHT." awalnya berupa area hitam kosong besar sebelum logonya muncul di scroll berikutnya.
- /blog — 404, identik dengan /pricing. H1: TIDAK ADA. H2: "Page Not Found". Copy sama. Ini 404: tidak ada blog di URL ini.
- /contact — live. H1: "GOT A VISION? WE'VE GOT CAFFEINE AND EMOTIONAL AVAILABILITY." H2: TIDAK ADA di struktur halaman. Layout: halaman hitam; H1 besar rata kiri di atas, dengan menu kiri tetap, logo tengah, dan tombol "LET'S TALK" / "MENU" yang sama. Di bawahnya, label "SEND A MESSAGE" di tengah di atas rule tipis, lalu form kontak: "First name" dan "Last name" berdampingan, "Email" full-width, dan field "Message" tinggi, semua sebagai input teks bergaris bawah, dengan tombol "[SUBMIT FORM]" abu-abu berkurung yang ditampilkan disabled. Di bawah form: "GENERAL INQUIRIES — hello@ridgeline922.example, 972.869.7778" dan "ADDRESS — 400 East Royal Lane, Suite 200, Irving, Texas 75039", diikuti footer standar (baris CTA footer tidak diulang sebagai blok terpisah di sini). TIDAK ADA field form yang diisi, sesuai instruksi observasi. Animasi/loading: saat pertama dibuka, halaman sebentar hanya menunjukkan kata "PRODUCTIONS" di tengah di atas hitam sebelum heading dan form fade-in, seperti di About. TIDAK ADA cookie dialog. Elemen Cloudflare "Verifying…" ada di struktur halaman di kaki halaman ini (dengan link Privacy dan Help), tetapi TIDAK ADA kotak verifikasi atau challenge yang terlihat di layar selama observasi.
- /careers — 404, identik dengan /pricing dan /blog. H1: TIDAK ADA. H2: "Page Not Found". Copy sama. Ini 404: tidak ada halaman careers di URL ini.

## 10. FOOTER
- Heading: "Got a vision? We've got caffeine and emotional availability."; "OUR ADDRESS — 400 East Royal Lane, Suite 200, Irving, Texas 75039"; "GET IN TOUCH — hello@ridgeline922.example, 972.869.7778"; "SOCIALS — INSTAGRAM, LINKEDIN, VIMEO, YOUTUBE, FACEBOOK"; dan "© Ridgeline 922, 2025". Footer yang sama muncul di homepage, About, dan Contact.

## 11. ALUR PENGGUNA
- Hero → statement → intro About → grid karya → layanan → BTS → showreel → klien → footer.
- /pricing, /blog, /careers → 404 identik; /about, /contact → halaman live.

## 12. YANG BELUM PASTI
- Video mentah vs browser: 4 &lt;video&gt; di HTML mentah (Vimeo mp4, autoplay, loop, muted, playsinline) — browser tidak mendaftarkan elemen video di tampilan; build mengikuti browser (panel berlabel, bukan &lt;video&gt;).
- Iframe mentah: 1 iframe GTM noscript (display:none) — bukan iframe konten.
- Loader: elemen page_loader_main ADA di HTML mentah (18 "loader"); browser hanya melihat intro hitam "PRODUCTIONS" singkat.
- CSS balky bundle gagal di-download (404 file-not-found) — tidak dibedah.
- Deskripsi layanan 02–05 TIDAK tercatat di laporan — dibangun sebagai panel catatan.
- Defek layout About: menu kiri menutupi heading "WE'VE GOT THE RECEIPTS TO PROVE IT." di satu posisi scroll — dicatat di laporan-beda.
- 0 &lt;video&gt; teridentifikasi di browser; 0 "cookie" di HTML mentah; 0 H1 di homepage (browser dan HTML mentah sepakat).
- H1 counts: 0/0/1/0/1/0 (index/pricing/about/blog/contact/careers).
- §8A counts: 11 baris (10V/1B/0X); sel Durasi/Easing terisi: 15.
