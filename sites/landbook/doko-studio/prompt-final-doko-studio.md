Bangun ulang website Traceline Nine agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Traceline Nine

- URL: https://tracelinenine.example
- Jenis situs: Studio branding, software dan keamanan (Valencia)
- Tanggal observasi: 27 Nov 2026 (06:48–06:56 +03), viewport desktop 1919×998; homepage direload sekali, di-scroll section demi section; /pricing, /about, /blog, /contact dan /careers dibuka langsung di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Traceline Nine
- URL: https://tracelinenine.example
- Jenis situs: Studio branding, software dan keamanan
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (06:48–06:56 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage scrolling panjang. /pricing, /blog dan /careers 404 dengan template yang sama; /about dan /contact termuat (redirect trailing slash).

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (tanpa redirect) |
| Pricing | /pricing | 404, tanpa redirect, URL tetap |
| About | /about/ | Termuat, redirect /about → /about/ (trailing slash) |
| Blog | /blog | 404, tanpa redirect, URL tetap |
| Contact | /contact/ | Termuat, redirect /contact → /contact/ (trailing slash) |
| Careers | /careers | 404, tanpa redirect, URL tetap |

- Header TIDAK terlihat di scroll ke bawah tengah halaman, muncul kembali saat scroll kembali ke atas — konsisten hide-on-scroll-down / show-on-scroll-up; TIDAK terverifikasi sebagai fixed — replika pakai header hide-on-scroll + catatan.
- Pill putih "Let's talk" fixed kanan bawah di homepage dan tetap terlihat saat scrolling (TIDAK diklik).
- Dialog cookie hadir di setiap halaman (kartu putih fixed kiri bawah) — DIBIARKAN tidak disentuh.
- TIDAK ADA loader atau spinner mandiri saat reload homepage — hero muncul langsung. Saat membuka setiap tab baru, transisi pixelated ungu/hitam full-screen singkat menutupi halaman lalu memudar; durasinya TIDAK ditiming.

## §3. DESAIN GLOBAL

- Palet hitam + ungu gelap + aksen lime; gradien hitam-ke-ungu gelap di hero.
- Tipografi condensed kapital raksasa untuk headline; teks putih di atas latar hitam/ungu.
- Kartu pricing hitam; kartu testimoni miring tumpang tindih berwarna (pink, merah, lime, abu-abu, ungu).

## §4. HEADER (HOMEPAGE)

- Bar atas hitam: logo "Traceline Nine" putih tulisan tangan di kiri (teks saja) + nav tengah "Work", "Services + (submenu tertutup)", "Traceline Nine Flex", "About", "Insights", "Contact" + kanan ikon globe + "EN" (bahasa: Español) (TIDAK diklik).
- Header hide-on-scroll-down / show-on-scroll-up; TIDAK terverifikasi sebagai fixed.
- Pill putih "Let's talk" fixed kanan bawah (TIDAK diklik).

## §5. HOMEPAGE

### Hero
- Gradien hitam-ke-ungu gelap. Headline kapital condensed putih raksasa "IDEAS THAT SURVIVE THE REAL WORLD." + ilustrasi anjing berkepala tiga / Cerberus ungu di kanan bawah (panel berlabel).
- Catatan: H1 di accessibility tree berbunyi "BRANDING, SOFTWARE AND SECURITY. ONE TEAM." — baris hero berbeda yang TIDAK terverifikasi sebagai state terlihat terpisah — hero mungkin berputar — replika tampilkan headline yang terlihat + catatan.
- Intro dimulai "There are brand studios, product studios and cybersecurity studios. We're all three. No handovers between suppliers" — sisanya faded/scroll-revealed dan sebagian tertutup — kata-kata persisnya TIDAK terverifikasi — replika tampilkan awal intro + catatan.
- Animasi: teks scroll-revealed memudar kata demi kata (intro hero); durasi TIDAK ditiming.

### Showreel
- Video full-width membulat "Traceline Nine showreel", bermain saat load (frame berubah — panel berlabel + animasi CSS, BUKAN tag video) + kontrol pause di tengah + "Play video" dalam state tertekan (TIDAK diklik).
- Pill vertikal putih sempit di tepi kanan area services/work terlihat tetapi labelnya TIDAK terbaca — JANGAN bangun.

### What we do
- Latar ungu, heading kecil "What we do", pernyataan besar yang dimulai "The…".
- Tiga baris accordion — CRAFT (tertutup), CODE (ter-expand), SHIELD (tertutup). Hanya CODE yang dibangun: "Websites, online shops, web apps and mobile apps. No templates: designed and built for your brand, secure and SEO-ready." + tautan "See Code" (TIDAK diklik) + ilustrasi monyet di laptop (panel berlabel) + laptop pink dengan bunga warna-warni di kanan atas section (panel berlabel).
- Isi CRAFT dan SHIELD TIDAK terlihat karena tertutup dan TIDAK diklik — replika tampilkan baris tertutup + catatan.

### Good-looking work
- Latar hitam, heading "GOOD-LOOKING WORK", subline "And the results.", tautan "See all" (TIDAK diklik).
- 4 case dalam grid 2×2 (panel berlabel): 1/4 PilloSitio — "Before: seven apps to run a venue. Now: bookings, menu, orders, tills and delivery in just one" — statistik "7x1 / apps for one fee" (foto tiga teman di jalanan malam, satu memesan di ponsel); 2/4 Pura Trufa — "Before: every truffle went to wholesalers. Now: a brand of its own and an online shop…" — "+200 / online orders" (foto truffle hitam baru digali di atas sekop di tanah merah Sarrión + badge hover "View" melingkar cokelat saat kursor melewati gambar — replika pakai badge hover + catatan); 3/4 Fons Badal — "Before: a molar in the logo and a hacked website. Now: a brand that sells care and a brand-new website" — "4.9 / on Google My Business" (foto dua dokter gigi merawat pasien); 4/4 Cor de Suro — "Before: a logo and little else. Now: a world of its own, with illustration, a website and social media" — "11 / experiences on one website" (foto pohon gabus yang baru dikuliti di Sierra de Espadán).

### Pricing
- Latar hitam, heading "PRICING", "A project is a fixed scope, price and date. You know what you're getting before we start."
- Toggle "Subscriptions / Projects" dengan Projects tercentang default — tampilan Subscriptions TIDAK terlihat (toggle TIDAK diklik) — replika tampilkan toggle pada Projects + catatan.
- 4 kartu: Branding — "Strategy, visual identity and brand assets." — €3,600 — "Social media: +€600", Brand strategy, Visual identity, Brand assets, tautan "I want my brand", catatan "Security included"; Website — "Bespoke, designed and built in-house." — €4,200 — "Starting price · fixed before we start", Responsive design, "A CMS if it makes sense", "SEO-optimised, always", tautan "I want my website", tombol explainer "What's a CMS?" dan "What's SEO?" (TIDAK diklik); Software — "Web apps, apps and bespoke software." — €6,000 — "Starting price · fixed before we start", Mobile apps and ERPs, Architecture and security, Production and app stores, tautan "I want my app"; MADE TO MEASURE. (kartu hitam, outline putih) — "Small project? Buy the time you need." — "€50/h for design and development", "10h of design or code: €475", "CTO consultancy: €100/h", "Fractional CTO from €900/month", tautan "Tell us what you need" (TIDAK diklik).
- Footnote: "Starting prices, excl. VAT. You get the scope and the price in writing before we start."

### Common questions
- Latar hitam, heading "COMMON QUESTIONS", 8 pertanyaan tertutup (jawaban TIDAK terlihat, TIDAK diklik): "Is it expensive?", "I need to think about it.", "Why do you publish your prices?", "What if I only need a few hours?", "Can I switch plans on Traceline Nine Flex?", "How do I pay for a project?", "Do you build custom software?", "Where are you based?".
- Gambar tangan memegang tablet yang menunjukkan dashboard orders (panel berlabel) + "Still not sure? It'd be odd if you were." + tautan "Put my mind at rest" (TIDAK diklik).

### No smoke
- Latar hitam, heading raksasa "NO SMOKE. JUST FIRE." dengan ilustrasi api di atas pensil di antara "JUST" dan "FIRE." (panel berlabel) + teks "Senior people, public prices and work with real names on it. But don't take our word for it."

### Testimonials
- Latar hitam, heading "HEAR IT FROM THEM.", subline "The ones who already paid", pill lime "Google reviews" kanan atas.
- 8 kartu miring tumpang tindih berwarna (pink, merah, lime, abu-abu, ungu) dengan foto melingkar (panel berlabel): Rafael Siscar, Chairman at Asoc. Jubileres; Carlos López, Illustrator at Mr. Legaz; Ana Fialho, Director at Cor de Suro; Ricardo Sigés, CEO at Sanikey; Juanjo Talaván, CEO at Bingo la Bolera; Vicente Peris, CTO at Onsite Events; Marta Berdún, CEO at Ixeia Cosméticos; Carla Fons, CEO at Clínica Fons Badal.
- Teks kutipan penuh terpotong dan TIDAK sepenuhnya terverifikasi — replika tampilkan nama + peran + kutipan singkat/dirangkas + catatan.

### Blog
- Latar hitam, label "Blog", heading raksasa "TRADE SECRETS.", "See all articles" (TIDAK diklik), carousel horizontal yang keluar dari layar ke kanan (panel berlabel).
- Kartu: "The app wasn't slow because of one thing. It was twenty." 20.11.2026; "Rebranding: when to change your brand (and when it's money down the drain)" 15.11.2026; "We redesigned our website. First, we binned two full designs" 13.11.2026; "How we broke the rules of alarm-company branding" 06.10.2026; plus "Thank you, AI slop: when everything looks the same, only the different gets remembered" 27.09.2026, "A template built your website. It shows." 17.09.2026, "I opened the repo, closed the laptop and made a coffee" 08.09.2026, "Your idea is worth nothing (and neither is ours)" 31.08.2026, "Few, good and hands-on" 21.08.2026, dan item TuClan 12.08.2026.

### Homepage contact
- Gradien biru gelap-ungu, heading "Contact", form kalimat dalam teks putih besar dengan placeholder bracket lime: "Hi, I'm [Your name] and I work at [Your company]. I need [What you need] because [What you want to achieve]. My phone number is [Your phone number] and my email is [Your email]." — wajib: nama, apa yang dibutuhkan, email + checkbox privasi "I accept the privacy policy" + tombol pill lime "Send it, let's go" (replika tampilkan form terlihat saja + tombol non-fungsional + catatan) + "No sales reps, no ticket numbers. A founder reads every message and replies within 24 working hours."

## §6. FOOTER

- Footer hitam, sama di homepage dan sub-page. Kolom: NEWSLETTER — "Stories from real projects, including the ones we'd rather not tell. And tips on branding, software" (terpotong) + field email "Your email" (required) + tombol "Count me in" + checkbox privasi (replika tampilkan form terlihat saja + tombol non-fungsional + catatan); CONTACT — hello@tracelinenine.example, WhatsApp (+34) 621 03 44 47; SOCIALS — Instagram, LinkedIn (TIDAK diklik); STUDIO — Awards & recognition, Valencia studio, Laravel development; LANGUAGE — EN / ES; SITEMAP — Work, Services, Traceline Nine Flex, About, Insights, Contact; LEGAL — Cookie policy, Privacy policy, Public funding, Legal notice (TIDAK diklik).
- "© 2026 Traceline Nine" + wordmark "Traceline Nine" raksasa di paling bawah, sebagian terpotong / sebagian tertutup dialog cookie (teks saja).
- TIDAK ADA alamat pos/jalan — JANGAN karang.

## §7. DIALOG COOKIE

- Dialog cookie (dibiarkan tidak disentuh di setiap halaman, fixed kiri bawah, menutupi konten kiri bawah di posisi scroll berbeda — replika tampilkan dialog + catatan): kartu putih + header "PATIENT LEAFLET · READ CAREFULLY" + heading "COOKIE NOTICE" + teks (diringkas: paparan berkepanjangan dapat mengakibatkan pemesanan proyek brand/website/produk digital; efek samping antara lain detak jantung meningkat dan kejelasan mendadak) + "Technical cookies are always on. Analytics and advertising ones, only if you accept them. Cookie policy." + tombol pill hitam "Accept" + outline "I'd rather self-medicate" + tautan bergaris bawah "Adjust dose" (pengaturan cookie, tertutup) (TIDAK diklik).

## §8. 404 (404.html — template yang sama untuk /pricing + /blog + /careers)

- TANPA redirect, URL tetap. Judul tab "Page not found | Traceline Nine".
- Gradien hitam-ke-ungu + "404" putih raksasa dengan angka 0 diganti ilustrasi UFO (piring ungu/merah, sinar pink mengangkat figur manusia hitam, bintang kecil — panel berlabel) + "ERROR 404" + heading "THIS PAGE GOT ABDUCTED." ("ABDUCTED." berwarna lime) + teks verbatim "Beamed up, never existed, or the link came in crooked. While we investigate, everything down here is still standing." + pill putih "Back to home" dengan smiley (TIDAK diklik) + "Or try these: Work, Traceline Nine Flex, About, Contact" (TIDAK diklik).
- Tombol "Let's talk" kanan bawah TIDAK terlihat di screenshot 404.
- Capture pertama dari tiap 404 adalah overlay transisi ungu solid/washed-out; halaman yang sudah settle dikonfirmasi pada pengamatan ulang — catat di §12.
- Satu-satunya form adalah form newsletter footer.

## §9. ABOUT (about.html — dari /about → /about/)

- Judul "About: a small studio, on purpose | Traceline Nine". Atas hitam + "The studio" + "SMALL ON PURPOSE" raksasa + subline "The best work comes from small, deeply involved teams. That's why there are few of us. And we chose…" + fakta: Valencia (tertaut — TIDAK diklik) dan remote di seluruh dunia, 5 orang dan jaringan kolaborator, Sejak 2022 + strip foto horizontal bertingkat (paella/tim, workshop dengan sticky notes, grup di meja — panel berlabel).
- "Why we exist" — "We like doing things well. Not well ‘for what it is’. Properly well." + "CREATIVITY NO FILLER" raksasa.
- "Our values" (6): (01) Craft in every pixel, (02) Everything under one roof, (03) Total transparency, (04) An honest no, (05) Small on purpose, (06) Proud to sign it.
- "What we don't do, and what we do" (7 baris, termasuk "We don't sell opaque hours", "We don't rotate juniors", "We publish our prices").
- "THE FACES" — 5 orang: Nadia Arioui, Co-founder · Creative director ("If it isn't clear in 3 seconds, we redo it."); Javier Hernández, Co-founder · Technical director ("If it isn't protected, it isn't finished."); Ibon Escalada, Full-stack developer; Marc Gallego, Software engineer; Berta Pérez, Product designer.
- "STEP BY STEP." timeline 2022 (pendirian oleh Javi dan Nadia) hingga 2026 (peluncuran Traceline Nine Flex; No. 1 untuk pengembangan web, software dan aplikasi di Valencia; showcase GSAP dan Astro; validasi INCIBE).
- Penutup "NO BOTS. STRAIGHT TO THE PEOPLE WHO DECIDE." + "Write to Javi and Nadia" / hello@tracelinenine.example (TIDAK diklik).
- TIDAK ADA form kontak utama — hanya form newsletter footer.

## §10. CONTACT (contact.html — dari /contact → /contact/)

- Judul "Contact: tell us about your project | Traceline Nine". Gradien ungu gelap, heading "CONTACT", form kalimat yang lebih panjang dari homepage: "Hi folks, my name is [Your full name] but my friends call me [What they call you] I work at [Your company] as [Your role] We need help with [What you need] because [The reason] You can write to me at [Your email] or call me on [Your phone number]" — wajib: nama lengkap, apa yang dibutuhkan, email + tombol "Post the letter" + checkbox privasi + "No sales reps, no ticket numbers. A founder reads every message and replies within 24 working hours." (replika tampilkan form terlihat saja + tombol non-fungsional + catatan).
- CONTACT DETAILS — Email hello@tracelinenine.example, Instagram @wearedoko, Phone dan WhatsApp (+34) 621 03 44 47, LinkedIn doko-studio, Studio "Valencia, and remote" + "NO BLACK HOLES." / "What happens next" — We read it / We reply in < 24h / Scope in writing + form newsletter footer.

## §11. BLOG / CAREERS

- /blog 404 (template §8) — TIDAK ADA daftar blog di path ini; blog situs dilabeli "Insights" di nav (TIDAK dibuka).
- /careers 404 (template §8) — TIDAK ADA daftar careers atau form aplikasi; hanya form newsletter footer.

## §12. CATATAN & ANOMALI

- H1 accessibility tree ("BRANDING, SOFTWARE AND SECURITY. ONE TEAM.") berbeda dari headline terlihat ("IDEAS THAT SURVIVE THE REAL WORLD.") — hero mungkin berputar; jangan perlakukan salah satu sebagai satu-satunya.
- Sisa kalimat intro hero, isi accordion CRAFT dan SHIELD, jawaban FAQ, harga Subscriptions, kutipan testimoni lengkap, dan label pill vertikal tepi kanan TIDAK terverifikasi.
- Capture pertama tiap 404 adalah overlay transisi ungu solid/washed-out; halaman settle dikonfirmasi pada pengamatan ulang.
- TIDAK ADA loader atau spinner mandiri; durasi transisi pixelated TIDAK ditiming.
- TIDAK ADA alamat pos/jalan di mana pun — JANGAN karang.
- Harga ditulis dengan simbol € saja (tulis "€" saja, bukan kode mata uang tiga huruf).


### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Showreel video bermain saat load (frame berubah) | Load | Frame video berubah; panel berlabel + animasi CSS | Video muted + loop + playsInline terverifikasi di HTML mentah (tanpa autoplay; diputar via JS) | Terverifikasi |
| 2 | Teks intro hero scroll-revealed memudar kata demi kata | Scroll | Kata-kata intro memudar masuk satu per satu | Tidak ditiming | Terverifikasi |
| 3 | Badge hover "View" pada gambar Pura Trufa | Hover | Badge melingkar cokelat muncul di atas gambar | Kursor membesar 0.2s ease-out; label 'View' muncul 0.15s ease-out (delay 0.08s) | Terverifikasi |
| 4 | Transisi pixelated ungu/hitam full-screen saat tab baru dibuka | Buka tab baru | Overlay pixelated menutupi halaman lalu memudar | Overlay memudar 1s ease (failsafe 5s) | Terverifikasi |
| 5 | Header hide-on-scroll-down / show-on-scroll-up | Scroll | Header hilang saat scroll ke bawah, muncul saat scroll ke atas | Sembunyi: opacity 1s cubic-bezier(.55,0,.1,1), transform 0.5s cubic-bezier(.35,0,.1,1) | Terverifikasi |
| 6 | Accordion CRAFT / SHIELD terbuka | Klik | Baris accordion mengembang menampilkan isi | Tidak terverifikasi | BELUM terverifikasi |
| 7 | Jawaban FAQ terbuka | Klik | Jawaban pertanyaan tampil | Panel mengembang 0.5s cubic-bezier(.65,0,.35,1) | BELUM terverifikasi |
| 8 | Toggle Subscriptions menampilkan harga langganan | Klik toggle | Tampilan kartu berubah ke Subscriptions | Kartu masuk 0.9s cubic-bezier(.22,1,.36,1), stagger 0.09/0.18/0.27s; tinggi 0.6s cubic-bezier(.65,0,.35,1) | BELUM terverifikasi |
| 9 | Headline hero berputar (baris H1 alternatif) | Otomatis | Headline berganti baris | Tidak terverifikasi | BELUM terverifikasi |
| 10 | Loader / spinner mandiri saat reload | Load | Tidak ada loader atau spinner | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 4 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://tracelinenine.example — dicek terminal 27 Nov 2026, homepage 219.932 byte, CSS 0 file eksternal (seluruh CSS di 2 blok <style> inline, total 100.263 karakter).
- Font: Monigue (heading, file /fonts/Monigue.woff2) + Hanken Grotesk Variable (sans/detail, file /fonts/HankenGrotesk-VariableFont_wght.woff2).
- Warna token: ungu brand #6130eb, lime #d3ff43, merah #ed4025, rose #f197ea, hitam #000, putih #fff, abu-abu #8c8c8c; latar --color-surface #000.
- Prompt box / elemen utama: tidak ada prompt box; tombol/CTA memakai --cta-duration .3s, --cta-ease cubic-bezier(.34,1.56,.64,1); transisi default --default-transition-duration .15s.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Showreel video | muted + loop + playsInline (tanpa autoplay; diputar via JS) | — | HTML mentah |
  | Badge hover "View" (kursor kustom) | dot membesar 0.2s; label muncul 0.15s (delay 0.08s) | ease-out | inline CSS (.dk-cursor) |
  | Transisi pixelated antar tab | overlay memudar 1s (failsafe 5s) | ease | inline CSS (.page-transition) |
  | Header hide-on-scroll | opacity 1s; transform 0.5s | cubic-bezier(.55,0,.1,1) / cubic-bezier(.35,0,.1,1) | inline CSS (.site-nav[data-hidden]) |
  | Panel FAQ | mengembang 0.5s | cubic-bezier(.65,0,.35,1) | inline CSS (.faq__panel) |
  | Toggle Subscriptions/Projects (kartu plan) | masuk 0.9s, keluar 0.25s, stagger 0.09/0.18/0.27s; tinggi 0.6s | cubic-bezier(.22,1,.36,1) / cubic-bezier(.4,0,1,1) / cubic-bezier(.65,0,.35,1) | inline CSS (.plans__view) |
  | Ikon api "NO SMOKE. JUST FIRE." | 2.4s infinite | ease-in-out | inline CSS (.statement__fire) |
  | Film grain | 0.6s infinite | steps(6,end) | inline CSS |
  | Gradien hero | 12s infinite | — (gradient-shift) | inline CSS |
  | Nav mengambang | 4s infinite | ease-in-out | inline CSS (nav-float) |
  | Tip | 0.18s | ease | inline CSS (tip-in) |
- Layout & mobile: container --shell-max 112rem (1792px); H1 sr-only "Branding, software and security. One team."; headline visual hero clamp(2.5rem,…,5rem) HP / clamp(3.5rem,9.72vw,8.75rem) ≥1024px; breakpoint min-width 640/768/1024px; prefers-reduced-motion ada (9 aturan).
- Yang BELUM TERAMATI: durasi scroll-reveal kata demi kata intro hero (hanya visibility:hidden di CSS, digerakkan JS); durasi pergantian headline hero (tidak ada animasi di CSS); durasi buka/tutup accordion CRAFT/SHIELD (.acc-panel hanya overflow:hidden, tanpa durasi di CSS); durasi loader (tidak ada loader di CSS).
- Temuan: HTML mentah berisi 7 elemen <video> (showreel + 3 video accordion CRAFT/CODE/SHIELD + 3 video hover karya Mentora/Pura Trufa/Fons Badal), semuanya muted + loop + playsInline, TANPA atribut autoplay di mana pun di HTML — BERBEDA dari observasi browser yang mencatat showreel sebagai panel berlabel (bukan <video>) dan tidak mencatat video accordion/hover. Status §8A baris 1 tidak diubah (tetap Terverifikasi); perlu verifikasi ulang apakah video harus direplikasi.
