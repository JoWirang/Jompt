Bangun ulang website Papertrail Press agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Papertrail Press

- URL: https://papertrailpress.example
- Jenis situs: Company profile / agensi web design & digital marketing (Houston) — satu halaman panjang scroll-driven + /about, /blog, /contact termuat
- Tanggal observasi: 27 Nov 2026 (02:56–03:00 +03); homepage dibuka, di-reload sekali, di-scroll section demi section, dan kelima path dibuka langsung di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Papertrail Press ("Papertrail Press")
- URL: https://papertrailpress.example
- Jenis situs: Company profile / agensi web design & digital marketing, Houston (diberi nama dari kode area asli Houston, 713)
- Tanggal observasi: 27 Nov 2026 (02:56–03:00 +03), viewport desktop 1919×998
- Judul halaman: homepage "Houston Web Design Experts | Papertrail Press"; /about "Award-winning Digital Agency | Papertrail Press"; /blog "Houston Web Design Experts | Papertrail Press"; /contact "Contact | Speak to Web Design Experts"; /pricing dan /careers halaman error Apache polos

## §2. PETA SITUS

Homepage satu halaman panjang scroll-driven + /about, /blog (trailing slash), /contact termuat; /pricing dan /careers 404 Apache polos yang identik.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| Pricing | /pricing | 404 Apache polos |
| About | /about | Termuat |
| Blog | /blog/ | Termuat (trailing slash) |
| Contact | /contact | Termuat |
| Careers | /careers | 404 Apache polos (identik dengan /pricing) |

- Tidak ada dialog cookie yang muncul di halaman mana pun.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar utama, teks di atas hitam |
| Hitam | #000000 | Teks, section full-screen, kartu, footer |
| Abu-abu muda pucat | #EFEFEF | Panel services, tombol pill |
| Abu-abu | #888888 | Copy sekunder, tag, kata "average." di hero |

- Warna aksen hanya muncul di dalam foto dan satu grafis light-streak warna-warni kecil di footer.

## §4. TIPOGRAFI

- Sans-serif tebal besar untuk headline, body dan tombol; serif italic untuk kata penekanan ("average.", "stand out", "Average is expensive") dan untuk kutipan klien.
- Logo adalah tanda tangan tulisan tangan, bukan typeface.
- Nama font dan nilai hex tidak terlihat di halaman, jadi tidak ada yang diberikan.

## §5. LAYOUT UMUM

- Layout lapang dan minimal: headline sangat besar terpusat atau rata kiri, ruang putih besar, garis tipis, kartu hitam membulat, tombol pill dengan panah lingkaran hitam, dan logo tanda tangan yang dipakai hitam di atas putih dan putih di atas hitam.
- Header tetap terlihat saat scrolling, berubah menjadi hitam-di-atas-putih di atas section gelap (logo/teks putih di atas section work hitam).

## §6. URUTAN SECTION PER HALAMAN

- Homepage: loader tanda tangan → hero putih → Work (3 kartu proyek pinned full-screen hitam) → Services (panel abu-abu pucat, 2 kolom) → "Average is expensive" (field foto) → Business-first sequence (hitam, full-screen) → "We're a good fit if…" (3 kartu hitam) → FAQ "Before you ask." (5 pertanyaan ter-collapse) → footer hitam.
- /about/: hero skyline Houston + "Est. 2012" → foto street-level parallax → "Named after Houston's original area code, 713." → kolom foto persegi + baris scrolling → "CLOSE TO THE WORK" → "SELECTIVE BY DESIGN." → footer.
- /blog/: grid dua kolom kartu blog (27 postingan total dari teks halaman; hanya 4 kartu pertama terlihat di layar pertama) → footer.
- /contact/: citra luar angkasa full-screen → heading "The right work starts here" → form minimal.
- Halaman 404 Apache (×2): halaman error polos putih tanpa header/footer.

## §7. PER SECTION

### Loader

- Saat load pertama dan lagi setelah reload, layar putih polos dengan tanda tangan "Papertrail Press" hitam tulisan tangan yang menggambar dirinya sendiri di tengah sebelum homepage muncul. Durasi: tidak tercatat.

### Header / nav

- Header putih; kiri, logo "Papertrail Press" gaya tanda tangan tulisan tangan berwarna hitam; kanan, "Services", "Work", "About", "Contact" dengan lingkaran hitam berisi panah diagonal putih.
- Header tetap terlihat saat scrolling, berubah menjadi hitam-di-atas-putih di atas section gelap (logo/teks putih di atas section work hitam).

### Hero

- Headline sans-serif hitam sangat besar "A weak website makes a strong company look average." — "average." dalam serif italic abu-abu muda.
- Sub-copy: "We close the gap between the company you are and the company people see online."
- Dua call to action: "View Our Work" bergaris bawah dan pill abu-abu pucat "Book a Discovery Call" dengan lingkaran panah hitam.
- Baris kecil kiri bawah: "150+ Websites Launched · Established 2012".
- Hero adalah layar putih polos tanpa foto.

### Work — tiga kartu proyek pinned full-screen (hitam)

- Masing-masing kartu: kutipan serif italic besar, kolase foto, tautan "Visit Live Site" dan tag abu-abu kecil.
- "Mr Reward" — foto seseorang di meja kayu dengan tablet dan kopi, mock-up telepon oranye/kuning dan interior restoran; kutipan "They built something that just works — and looks beautiful doing it."; kanan atas "620 businesses onboarded"; tag "Product Strategy", "UX/UI", "Web Design", "Development".
- "Just Falafel" — foto hidangan falafel dan pria makan di counter; kutipan "Bold, simple, and built to sell."; stat besar "400% increase in online orders" (nilai akhir yang terlihat di screenshot — lihat §12); tag "UX/UI", "Web Design", "Development".
- "Aquila Engineering" — foto platform lepas pantai, peralatan industri dan pekerja berhelm; copy "An offshore drilling technology company redesigned to make complex systems clear, credible, and modern."; kutipan "They made a complex business easy to understand without making it feel simple. Clients can now see the depth of Aquila's capabilities, clearly."; stat "54% lower bounce rate after redesign" (nilai akhir yang terlihat); tag "Motion Design", "UX/UI", "Web Design", "Development".
- Tidak ada heading section "Work" terpisah yang terlihat di screenshot.

### Services (panel abu-abu pucat, 2 kolom)

- Heading "Everything your business needs to stand out and grow." dengan "stand out" dalam serif italic, label "SERVICES".
- Kolom "Design & Development" — Website Strategy, UX/UI Design, Website Design, Copywriting, Web Development, E-Commerce, Web & Mobile Applications, Brand Identity.
- Kolom "Digital Marketing" — Marketing Strategy, Search Engine Optimization, Paid Search, Paid Social, Landing Pages, Conversion Optimization, Remarketing, Analytics & Tracking.
- Di bawahnya, area putih dengan garis vertikal tipis dan gambar persegi kecil.

### "Average is expensive"

- Heading serif italic besar "Average is expensive" dengan baris "When your website makes your business look smaller, buyers hesitate."
- Di atas latar putih dengan foto tersebar — tangan dalam slime biru, wajah chrome iridescent, asap oranye/teal, mural bunga, lanskap pegunungan, abstrak ungu/emas dan seseorang di tangga.
- Dua frame putih ber-outline di section ini tidak menunjukkan gambar (gambar gagal render — lihat §8).

### Business-first sequence (hitam, full-screen, teks terungkap baris demi baris)

- "We start with the business." / "Before we think about layouts, animations, or colors, we get clear on what makes your company valuable — and what buyers need to understand before they'll choose you." / "Clarity before creativity." / "Strategy before screens." / "Business before design."

### "We're a good fit if…"

- Tiga kartu hitam membulat yang bergeser horizontal, masing-masing dengan foto dan heading: "You care how your company is perceived." (pria berjalan melewati jendela toko berlampu pink dengan manekin); "You choose clarity and credibility over trends." (dinding beton dengan celah cahaya); "You see your website as a business asset." (bangunan segitiga di malam hari).
- Heading besar berada di belakang kartu dan sebagian tersembunyi oleh kartu di screenshot.

### FAQ — "Before you ask."

- Lima pertanyaan ter-collapse, masing-masing dengan ikon "+"; tidak ada jawaban yang terlihat di screenshot.
- Pertanyaan: "What is a typical project investment?", "How long does a project take?", "Do you redesign existing websites or only build new ones?", "What's included in the engagement?", "What happens during the discovery call?"
- Jawaban hanya dari teks halaman (tidak di-expand saat observasi — belum terverifikasi visual): investment "Engagements vary by scope, from pre-engineered websites to custom design, development, and marketing…", durasi "Most projects take 6–10 weeks, while larger or more complex builds may span several months.", redesign "Both. We'll preserve what works and rethink what doesn't.", included "Strategy, UX, design, development, launch, and the thinking required to connect them.", discovery call "We discuss the business, the opportunity, and whether we're the right fit to solve it."

### Footer (hitam)

- Kiri atas tautan "Design & Development", "Digital Marketing", "Work", "About", "Insights"; kanan atas "(713) 489-6979" dan "hello@papertrailpress.example".
- Tengah, besar "Bring us the ambition." dengan grafis light-streak warna-warni kecil di belakang "the", sub-line "We'll make sure your website lives up to it." dan pill putih "Book a Discovery Call" dengan lingkaran panah hitam.
- Baris bawah "© 2026 Papertrail Press. All Rights Reserved." kiri, logo tanda tangan "Papertrail Press" putih tengah, dan ikon Instagram kanan bawah.

### /about/

- Foto full-screen skyline Houston saat senja dengan overlay grid putih dan "Est. 2012" terpusat; beberapa ikon broken-image kecil terlihat di atas hero.
- Scroll ke bawah: foto Houston street-level parallax, lalu heading "Named after Houston's original area code, 713." dengan "A close team. High standards. No room for average." dan "Made to be remembered. We do not create work that blends in. One clear idea, carried through every detail." (yang terakhir sebagai baris scrolling lebar di atas kolom vertikal foto persegi kecil — gambar garis turquoise, huruf logam, wajah neon oranye, wireframe ungu, tangan di atas kain gelap, simpul kuning, prisma kaca, kipas oranye, kubus biru, cahaya bentuk Y, gambar iridescent pink).
- Heading lebih lanjut di teks halaman: "CLOSE TO THE WORK", "The people leading the work stay involved from the first conversation through launch.", "SELECTIVE BY DESIGN.", "Uncompromising.", "Decisive.", "Focused.", plus gambar "Slide 1/2/3" dan baris "We work with companies that value quality, move decisively, and refuse to settle. We take on fewer engagements…" dan "We design and build bespoke digital experiences for forward-thinking brands across the globe."
- Footer hitam yang sama seperti homepage.

### /blog/

- Grid dua kolom kartu blog di atas putih, masing-masing foto/ilustrasi dengan judul di bawahnya.
- Layar pertama: "The 2025 Guide to Digital Marketing Services" (kartu hitam dengan "2025 Digital Marketing Services Guide"), "Custom Private Equity Firm Site with a Houston Web Design Firm" (gedung apartemen modern), "Your Startup's Secret Growth Weapon: Houston Web Design Experts" (pola cahaya abstrak emas), "Houston's Top Mobile App Developers | Avoid These Mistakes" (ilustrasi pria di atas skuter di sekitar lubang jalan).
- Teks halaman mencantumkan 27 postingan total, termasuk "How to Choose the Right App Development Company for Your Startup", "9 Steps to Building an Effective SEO Strategy in 2023", "Good UX Design: The Key to an Effective Business Website", "Boost Website Success: Key Metrics to Elevate SEO & Engagement", "Houston Web Design Solutions: Custom vs. Template Websites", "Why Hiring a Professional Web Design Company is a Smart Investment for Small Businesses", "Find Your Web Design Dream Team: How to Make the Right Choice", "Start Your Website on the Right Foot: A Quick SEO Checklist", "6 Keys to Increasing Your Website Conversion Rate", "5 Most common SEO mistakes and how to fix them", "Guide to choosing the right SEO agency in Houston", "Upgrade your website: 5 obsolete things you should eliminate immediately", "Mobile optimization: Why it's necessary to increase your conversions", "Backlinks: Why they are important and how you can get them", "Web design and SEO guide", "Everything you need to know about Google My Business Statistics in 2022", "How to promote your Blog: 5 strategies to spread your content", "Videos: Why is it so important to include them on your landing page?", "Top 6 SEO Ranking Factors to Increase Web Traffic in 2022", "5 Examples Of The Best Real Estate Websites", "Top 5 Web Designers in Houston", "14 Intelligent Questions To Ask When Partnering with A Web Design Company", "5 Examples Of The Best Optometrist Websites", "How much does it cost to create an app?" dan "12 Tips for The Best Optometry Website | The Ultimate Guide".
- Footer hitam yang sama. Tidak ada tanggal atau nama penulis yang terlihat di kartu di layar pertama.

### /contact/

- Citra luar angkasa full-screen (jendela cupola stasiun luar angkasa melihat Bumi di atas, horizon Bumi dan starfield di bawah) dengan header putih di atasnya.
- Setelah scrolling, heading "The right work starts here" muncul di atas starfield, dengan form minimal: field "Name*", "Email*", "Phone*" dan "Project details (scope, budget, timeline)*" (hanya garis bawah tipis) dan tombol pill putih "Send Inquiry" dengan lingkaran panah hitam.
- Form tidak diisi atau dikirim. Tidak ada nomor telepon atau alamat email yang terlihat di bagian yang dilihat dari halaman ini.

### Halaman 404 Apache (×2: /pricing, /careers)

- Halaman error Apache polos tanpa styling, teks serif hitam di atas putih: "Not Found", "The requested URL was not found on this server.", "Apache/2.4.29 (Ubuntu) Server at papertrailpress.example Port 443". Tidak ada header situs, navigasi atau konten pricing.

## §8. KOMPONEN & INTERAKSI

- Loader tanda tangan "Papertrail Press" menggambar diri di tengah layar putih (terlihat saat load pertama dan reload).
- Animasi scroll-driven di seluruh homepage: section pin di tempat sementara konten berubah — kartu work, field foto "Average is expensive" dan sequence teks business-first hitam masing-masing maju saat di-scroll; kartu "We're a good fit if…" dan kolom gambar About bergeser horizontal/vertikal dengan scrolling.
- Baris business-first hitam muncul dengan reveal blur-to-sharp (satu baris masih blur di tengah scroll di screenshot).
- Stat menghitung: persentase Just Falafel dan Aquila terlihat berubah saat scroll masuk ke tampilan (lihat §12).
- Parallax: hero skyline About dan foto jalan bergerak dengan kecepatan berbeda dari halaman saat scrolling; latar Bumi/starfield Contact bergeser saat form scroll masuk ke tampilan.
- FAQ: 5 pertanyaan ter-collapse dengan ikon "+"; jawaban tidak di-expand (hanya dari teks halaman).
- Tidak ada video autoplay yang terlihat di halaman mana pun; visual full-screen adalah foto/gambar. Tidak ada auto-advance carousel yang teramati. Efek hover tidak dites (tidak ada elemen yang di-hover).
- Beberapa gambar gagal render selama scroll: frame putih kosong ber-outline muncul di section "Average is expensive" dan di kolase Just Falafel, dan browser melaporkan banyak gambar sebagai "loading or decoding failed" di homepage dan di /about (termasuk ikon broken-image kecil di atas hero About).

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader tanda tangan menggambar diri | Page load | Layar putih polos dengan tanda tangan Papertrail Press hitam tulisan tangan yang menggambar dirinya sendiri di tengah sebelum homepage muncul — terlihat saat load pertama dan reload | stroke-dashoffset 0.2–1s linear forwards, delay 0.3–1.3s (total ~2.3s) | Terverifikasi |
| 2 | Scroll-pinned kartu work | Scroll | Section pin di tempat sementara konten berubah saat di-scroll — tiga kartu proyek full-screen hitam maju satu per satu | tidak tercatat | Terverifikasi |
| 3 | Scroll-pinned field foto Average is expensive | Scroll | Field foto maju saat di-scroll (section pin sementara konten berubah) | tidak tercatat | Terverifikasi |
| 4 | Business-first blur-to-sharp reveal | Scroll | Baris business-first hitam muncul dengan reveal blur-to-sharp — satu baris masih blur di tengah scroll di screenshot | tidak tercatat | Terverifikasi |
| 5 | Kartu good fit geser horizontal | Scroll | Tiga kartu hitam membulat bergeser horizontal dengan scrolling; heading besar di belakang kartu sebagian tersembunyi | tidak tercatat | Terverifikasi |
| 6 | Kolom gambar About geser vertikal | Scroll | Kolom gambar About bergeser vertikal dengan scrolling | tidak tercatat | Terverifikasi |
| 7 | Count-up stat 400 persen dan 54 persen | Scroll masuk viewport | Persentase Just Falafel dan Aquila terlihat berubah saat scroll masuk ke tampilan; nilai akhir yang terlihat di screenshot 400 persen dan 54 persen | tidak tercatat | Terverifikasi |
| 8 | Parallax hero dan foto jalan About | Scroll | Hero skyline About dan foto jalan bergerak dengan kecepatan berbeda dari halaman saat scrolling | tidak tercatat | Terverifikasi |
| 9 | Parallax latar luar angkasa Contact | Scroll | Latar Bumi dan starfield Contact bergeser saat form scroll masuk ke tampilan | tidak tercatat | Terverifikasi |
| 10 | Video autoplay | Page load | TIDAK ADA video autoplay yang terlihat di halaman mana pun; visual full-screen adalah foto/gambar | autoplay + muted + loop + playsInline terverifikasi di HTML mentah (hero video, src JS: 7d.mp4 desktop / 7m.mp4 mobile); durasi klip tidak tercatat | TIDAK ada |
| 11 | Carousel auto-advance | Otomatis | TIDAK ADA auto-advance carousel yang teramati | tidak tercatat | TIDAK ada |
| 12 | Efek hover | Hover | Hover tidak dites saat observasi (tidak ada elemen yang di-hover) | 300ms ease-in-out / 500ms ease-out (transisi umum tautan) | BELUM terverifikasi |
| 13 | Accordion FAQ expand | Klik | Lima pertanyaan ter-collapse dengan ikon plus; jawaban tidak di-expand — wording jawaban hanya dari teks halaman | 400ms ease (max-height + padding; ikon 300ms ease-in-out) | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 9 gerakan. Belum teramati: 2 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://papertrailpress.example — dicek terminal 27 Nov 2026, homepage 54.213 byte, CSS 2 file, total 56,164 karakter (common-header.css 30.801, new-home.css 20.835; ditambah 2 blok <style> inline 4,528 karakter).
- Font: Maison Neue (body/headline) + Apparel It (serif italic penekanan); tidak ada file woff2 di HTML mentah.
- Warna token: #ffffff (30×), #000000 (24×), #1D1D1B (teks), #f7f7f7 (panel), #C7C7C7 (kata "average."), #a3a3a3.
- Prompt box / elemen utama: tidak ada form prompt; elemen utama hero adalah H1 .tl-banner-headline "A weak website makes a strong company look average." (clamp(2.5rem, 6.6vw, 6.18rem), mix-blend-mode difference) di atas video hero + canvas motion-trail.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Loader tanda tangan (strokeOffset, stroke-dashoffset) | 0.2–1s per goresan, delay 0.3–1.3s (total ~2.3s) | linear forwards | new-home.css |
  | Hero banner reveal (.motion-trail-hero, opacity/transform) | 700ms / 1200ms | ease / cubic-bezier(0.22, 1, 0.36, 1) | new-home.css |
  | FAQ accordion (.tl-faq-answer, max-height + padding) | 400ms | ease | new-home.css |
  | Ikon FAQ (.faq-expand-icon, rotate) | 300ms | ease-in-out | new-home.css |
  | Hover tautan (umum) | 300ms / 500ms | ease-in-out / ease-out | new-home.css |
  | Garis bawah tautan footer | 300ms / 500ms | cubic-bezier(0.23, 1, 0.320, 1) | new-home.css |
  | Menu mobile (.m-site-menu__link) | 900ms | cubic-bezier(0.16, 1, 0.3, 1) (--ease-out), stagger per item | common-header.css |
  | Video hero (#home-hero-video) | autoplay + muted + loop + playsInline | (src diisi JS: 7d.mp4 desktop / 7m.mp4 mobile, CDN DigitalOcean) | HTML mentah |
- Layout & mobile: breakpoint max-width 767px/768px (HP) dan min-width 769px; H1 clamp(2.5rem, 6.6vw, 6.18rem) desktop, 3rem/2.25rem/2.2rem di breakpoint kecil; `prefers-reduced-motion: reduce` ada (4 aturan).
- Yang BELUM TERAMATI: 1 elemen `<video>` ADA di HTML mentah (hero video autoplay + muted + loop + playsInline, src diisi JS) — BERBEDA dari observasi browser yang mencatat tidak ada video autoplay; durasi klip tidak tercatat; durasi scroll-pinned sections, count-up stat, dan parallax tidak ada di CSS (GSAP/JS-driven); tidak ada carousel auto-advance di CSS.

## §9. ALUR

- Form kontak: Name → Email → Phone → Project details (scope, budget, timeline) → "Send Inquiry". Form tidak diisi atau dikirim saat observasi.
- FAQ: klik pertanyaan untuk expand jawaban (jawaban tidak di-expand saat observasi).

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Tampilan mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada harga, jumlah mata uang atau daftar harga di mana pun. /pricing adalah 404 dan pertanyaan FAQ "What is a typical project investment?" tidak memberikan angka di teks halamannya.
- Tidak ada dialog cookie yang muncul di halaman mana pun.
- Tidak ada tanggal atau nama penulis di kartu blog layar pertama.
- Tidak ada video autoplay atau carousel yang auto-advance.

## §12. YANG BELUM PASTI

- DISKREPANSI STAT COUNT-UP (direplikasi apa adanya): saat stat Just Falafel dan Aquila sedang scroll masuk ke tampilan, teks halaman pada saat itu berbunyi "154%" dan "19%" masing-masing, sementara screenshot menunjukkan "400%" dan (kemudian) "54%". Angka-angka itu terlihat menghitung/beranimasi saat scroll, jadi nilai screenshot adalah yang benar-benar terlihat saat diam (Aquila menetap di 54% baik di teks maupun screenshot; Just Falafel hanya tertangkap di 400% di screenshot). Replika memakai count-up JS ke 400% (Just Falafel) dan 54% (Aquila).
- Jawaban FAQ hanya dari teks halaman (tidak di-expand) — belum terverifikasi visual.
- Daftar blog lengkap di luar layar pertama (27 judul) hanya dari teks halaman; paragraf About lengkap dan wording "Slide 1/2/3" hanya dari teks halaman; tautan footer "A Houston web design company" ada di teks halaman tapi tidak terlihat di screenshot footer.
- Section work hanya dilihat sebagai tiga kartu proyek pinned; heading intro "Work" terpisah atau proyek tambahan apa pun tidak terlihat.
- Halaman /blog dan /about tidak di-scroll sampai footernya secara penuh, dan footer /contact tidak dilihat.
- Tidak ada tampilan mobile yang diperiksa — desktop saja, 1919×998.
- Nama font, nilai warna persis, dan perilaku mobile tidak terverifikasi.
