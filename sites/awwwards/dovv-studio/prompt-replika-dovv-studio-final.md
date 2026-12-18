# PROMPT FINAL — REPLIKA Vectora Prime

Bangun ulang website Vectora Prime agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Vectora Prime

- URL: https://vectoraprime.example
- Jenis situs: company profile / studio Framer web design & development, Córdoba Argentina
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Vectora Prime
- URL: https://vectoraprime.example
- Jenis situs: company profile / studio Framer web design & development
- Tanggal observasi: 26 Nov 2026 ~23:00–23:13 +03 (20:00–20:13 UTC); homepage dibuka, di-reload sekali, lalu di-scroll dari atas ke bawah — observasi visual live desktop oleh Agot sendiri via browser
- Judul halaman: homepage berjudul "Framer Web Design & Development Studio | Vectora Prime"; /pricing berjudul "Framer Website Pricing in USD | Vectora Prime"; /about berjudul "About Dario Volkmann | Vectora Prime"; /blog berjudul "Blog: Framer Guides and Comparisons | Vectora Prime"; /contact dan /careers berjudul "Page not found | Vectora Prime"

## §2. PETA SITUS

Homepage satu halaman panjang + /pricing, /about, /blog yang termuat; /contact dan /careers 404 kustom yang identik.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| Pricing | /pricing | Termuat ("Framer Website Pricing in USD | Vectora Prime") |
| About | /about | Termuat ("About Dario Volkmann | Vectora Prime") |
| Blog | /blog | Termuat ("Blog: Framer Guides and Comparisons | Vectora Prime") |
| Contact | /contact | 404 kustom ("This page peeled off."), tanpa redirect |
| Careers | /careers | 404 kustom (identik dengan /contact) |

- URL tidak berubah di address bar di semua kasus.
- Tidak ada dialog cookie yang terlihat di tampilan yang ditangkap; tidak ada yang di-sign-in, dibeli, diisi atau dikirim.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #0A0A0A | Latar hero, section about |
| Off-white / abu-abu terang | #F2F0EB | Latar section terang, footer CTA |
| Putih | #FFFFFF | Teks di atas hitam, tombol |
| Hijau | #2FBF5A | Pill ketersediaan, titik "Book a call" |
| Oranye / merah | #E86A2A | Latar kartu "AT A GLANCE", bubble "oops!" |
| Pink | #F2A0B5 | Stiker gradien, stiker bintang |
| Biru | #4A8FD7 | Bubble "hey!" |
| Kuning | #F2D832 | Stiker bulan di 404 |

## §4. TIPOGRAFI

- Sangat besar, tebal, condensed, sans-serif uppercase untuk headline (hero, "HI, I'M DARIO", "FRAMER WEBSITE PRICING", "404", "SAY HELLO"), teks isi sans-serif abu-abu yang lebih kecil, dan label uppercase kecil berjarak (mis. "PRICING IN USD", "ABOUT THE STUDIO"). Heading "Blog" muncul dengan gaya serif miring besar di capture-nya.
- Nama font tidak terverifikasi dari halaman; tidak ada kode hex warna yang ditampilkan — hex adalah perkiraan visual.

## §5. LAYOUT UMUM

- Kolom lebar di tengah dengan headline full-width yang sangat besar, grid work dua kolom, baris pricing tiga kartu dan footer multi-kolom; pill navigasi mengambang tetap di tengah bawah dan tab Awwwards "w. Honors" tetap di tepi kanan.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah): header (atas, di atas hitam: logo putih "Vectora Prime" di kiri; kanan atas toggle bahasa "EN" / "ES" dan pill putih "Contact ↗"; tab vertikal hitam kecil "w. / Honors" (Awwwards) fixed di tepi kanan di setiap halaman yang terlihat); hero (latar hitam: pill hijau "Available for new projects" dan "Book a call" dengan titik hijau; H1 "We build sites that move people: Framer web design and development studio"; sub-teks diringkas: studio independen yang merancang dan membangun website Framer yang cepat dan high-converting, dengan AI yang mempercepat proses; tombol putih "Start a project" dan outline "See our work"; di bawahnya "Trusted by" dengan logo: Motum, ENDER, ARQC Estudio, SENSE, Del Viento, Silvina Paz, Coderhouse); Work (tidak ada heading section yang terbaca jelas di tampilan; grid kartu proyek besar — "Terrace", "Oakline", "Ambience", "ARQC" — masing-masing berlabel "UX / UI Design" / "Web Development", diikuti "View All"; kartu adalah tile foto/ilustrasi besar, sebagian besar gelap/netral dengan satu kartu pucat); Testimonials (carousel, latar terang: tombol "Previous testimonial" / "Next testimonial" dan counter yang terlihat sebagai "01/05", "02/05" dan "05/05" di momen berbeda; kiri "15+ Projects shipped, from startups to studios"; kutipan yang terlihat mencakup Christian Patiño, "Founder at Coderhouse" ("Dario turned our vision into a top-tier digital experience…"), Victor McInerney, "Founder at Motum", dan kutipan yang diawali "Amazing experience! Dario took the time to understand the vision and kept me updated in every step…" — atribusi tidak terbaca penuh di tampilan itu); About (section hitam: label "ABOUT THE STUDIO"; teks diringkas: "I'm Dario, the designer and developer behind Vectora Prime…"; poin "Human design, AI assisted process", "A direct line, no handoffs", "15+ projects shipped", "Also building" — "IURA, for law firms"; foto portrait Dario ditampilkan); How it works (latar terang: "01 DISCOVERY — A short call about your goals, plus AI assisted research on your market. You get scope, timeline and [price]"; "02 DESIGN — Structure and visuals in Figma, shaped with your feedback at every step."; "03 FRAMER BUILD — Responsive and animated, with CMS and AI assisted SEO set up so you can edit it yourself."; "04 LAUNCH — Live on your domain, everything handed over, and support after."); Pricing (latar terang: label "PRICING", H2 "Clear plans, no surprises"; tiga kartu — lihat §7); Contact / footer CTA (abu-abu terang: "SAY HELLO" hitam raksasa, "START A PROJECT", "hello@vectoraprime.example", "Book a 15 min call", pill oranye "Replies within 24h", bubble biru "hey!", pill hijau "Open for new projects" dan stiker bintang pink); footer (kolom: "PAGES — HOME / WORK / ABOUT / BLOG / CONTACT"; "SERVICES — Framer developer / AI assisted web design / Framer studio in Argentina / Webflow to Framer / WordPress to Framer / Figma to Framer / Pricing"; "SOCIAL — LINKEDIN / X / INSTAGRAM / CONTRA / FRAMER"; "BASED IN ARGENTINA — 17:07 local time" (saat capture footer; 17:11–17:13 di halaman berikutnya); "ASK AI ABOUT Vectora Prime — Ask ChatGPT / Claude / Gemini / Perplexity about Vectora Prime"; "© 2026 Vectora Prime", "Back to top", "Vectora Prime on Awwwards"; pill mengambang "Quick navigation" (Work / Services / About / Contact, plus "Email hello@vectoraprime.example") ada di tengah bawah saat scroll).
/pricing: H1 "FRAMER WEBSITE PRICING", label "PRICING IN USD", intro "Fixed prices in USD, agreed before we start. Landing pages from $1k, full websites from $2k…"; kartu "AT A GLANCE" hitam miring (latar oranye, stiker oranye/pink "Fixed price") mencantumkan Landing page $1K, Website $2K, Migration $2K, Care plan $600/MO; tombol "Book a free 15 min call" / "See the plans"; lalu tiga plan yang sama seperti homepage, "Builds and migrations" (01 "FIGMA TO FRAMER" from $1k; 02 "WEBFLOW TO FRAMER" from $2k; 03 "WORDPRESS TO FRAMER" from $2k), "What moves the price" (01 UNIQUE LAYOUTS, 02 CMS SIZE, 03 READY CONTENT, 04 MOTION, 05 LANGUAGES, 06 STARTING POINT), FAQ ("QUESTIONS" — item pertama "How much does a Framer website cost?" ditampilkan terbuka) dan "WANT AN EXACT NUMBER?" dengan "Book a free 15 min call" / "See the work".
/about: H1 "HI, I'M DARIO" di atas hitam, dengan stiker gradien pink "Made in Argentina"; tombol "Book a free 15 min call" / "See my work"; section yang terlihat di teks halaman: "MY STORY" (dari Córdoba, Argentina; juga seorang barista), "How I work", "15+ sites shipped", "TOP INDEPENDENT 4.98 on Contra, 13 hires", "ONE PERSON, START TO FINISH", "READY FOR SEARCH AND AI", "TOOLS — Figma · Framer · Webflow · Astro · Cloudflare · Sanity", testimoni, "Vectora Prime LAB" ("46 stickers", "6 days open", "1 shared wall"), "WRITING — Notes from client work" (tiga post tertanggal Nov 25, 2026), FAQ "Working with me" dan "Have a project in mind?".
/blog: H1 "Blog", subtitle "Comparisons, guides, and tutorials on Framer, web design, and templates." Delapan post terdaftar (lihat §7), semua oleh "Dario Volkmann, Vectora Prime". Saat capture, gambar kartu post masih placeholder abu-abu (dilaporkan loading belum selesai) dan heading "Blog" yang besar tumpang tindih dengan subtitlenya, tampaknya di tengah animasi entrance.
/contact dan /careers: "404" hitam raksasa di atas abu-abu terang, dengan stiker "oops!", "Page not found" dan bulan tersenyum kuning, plus "This page peeled off. Let's get you back somewhere useful." dan tautan "Back to home" / "See our work". Footer situs yang sama mengikuti. Catatan: tautan "Contact" di header/footer sendiri tidak diklik, jadi tujuannya tidak diuji dengan klik — hanya URL /contact langsung yang diuji.

## §7. PER SECTION

- Pricing (homepage dan /pricing): "LANDING PAGE — $1k — one time, starting at — A single high converting page for a launch, a product or a campaign." (Design and Framer build; Responsive and animated; Basic SEO setup; 1 round of revisions); "WEBSITE — Most popular — $2k — one time, starting at — A complete site with CMS, ready to grow with your brand." (Up to 6 pages; CMS for blog or projects; AI assisted SEO and analytics; 2 rounds of revisions; 30 days of support); "CARE PLAN — $600 — per month, starting at — Ongoing design and updates after launch, without hiring in house." (New sections and pages; Content and CMS updates; Priority replies; Cancel anytime). Tiap kartu punya tautan "Book a call". Migration $2K (hanya halaman pricing). CATATAN HARGA: situs asli menyatakan harga adalah "Fixed prices in USD" dan memakai label "PRICING IN USD" serta judul "Framer Website Pricing in USD" — sesuai keputusan Jo 26 Nov 2026 ~21:20 +03, di BUILD replika ditulis deskriptif "US dollar" (mis. "PRICING IN US DOLLAR", "Fixed prices in US dollar"), dan literal aslinya dicatat di sini (§7) dan di §12. Angka harga ($1k, $2k, $600) tetap sama persis.
- /blog (8 post): "How Much Does a Framer Website Cost in 2026?" (Guides, 7 mins, Nov 25, 2026); "Migrer de WordPress vers Framer sans perdre votre SEO" (Guides, 9 min, Nov 25, 2026); "Website Migration Checklist for Framer: Keep Your SEO" (Guides, 6 mins, Nov 25, 2026); "Figma to Framer in Under Two Days: The Day30 Build" (Notes, 6 mins, Nov 17, 2026); "Framer vs Webflow in 2026: Which One Should You Build On?" (Comparisons, 8 mins, Nov 17, 2026); "How I Use AI in My Web Design Process (and Where I Don't)" (Notes, 6 mins, Nov 17, 2026); "How to Move a WordPress Site to Framer Without Losing SEO" (Guides, 9 mins, Nov 17, 2026); "Real Estate Framer Templates: A Feature-by-Feature Comparison (2026)" (Comparisons, 12 mins, Jul 31, 2026).

## §8. KOMPONEN & INTERAKSI

- Carousel testimoni ada dengan kontrol Previous/Next dan counter (01/05, 02/05, 05/05 terlihat); apakah maju otomatis tidak teramati.
- Animasi scroll/entrance: heading dan kartu muncul dengan gerakan entrance saat scroll, dan heading "Blog" tertangkap tumpang tindih dengan subtitlenya, tampaknya di tengah animasi; pill navigasi mengambang dan tab Awwwards tepi kanan tetap fixed saat scroll.
- Loader: tidak ada yang terlihat saat load awal maupun reload.
- Tidak ada video yang terlihat di section mana pun.
- Toggle bahasa EN/ES tidak dipakai; tidak ada form yang dibuka atau dikirim.

## §9. ALUR

- Tidak ada form yang terverifikasi (tidak ada form kontak di /contact karena URL itu adalah 404). Tautan "Book a call" / "Book a free 15 min call" tidak diklik/diuji.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Tampilan mobile/responsif tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada harga lain selain yang di §7; tidak ada harga yang terlihat di /about, /blog, /contact atau /careers.
- Tidak ada loader, video, atau dialog cookie.
- Tidak ada form kontak di /contact (URL itu 404); tidak ada halaman careers yang termuat.

## §12. YANG BELUM PASTI

- Literal mata uang di situs asli: judul halaman pricing "Framer Website Pricing in USD", label "PRICING IN USD", teks "Fixed prices in USD" — di BUILD replika ditulis deskriptif "US dollar" sesuai keputusan Jo 26 Nov 2026 ~21:20 +03; literal aslinya dicatat di sini dan di laporan beda.
- Tautan yang tidak diklik (tujuannya tidak diuji dengan klik): semua tautan header/footer/quick-navigation termasuk Contact, Work, Services, About, Blog, semua kartu proyek, "View All", "Start a project", "Book a call"/"Book a free 15 min call", tautan sosial (LinkedIn, X, Instagram, Contra, Framer), "Ask ChatGPT/Claude/Gemini/Perplexity", "Back to top", dan badge Awwwards.
- Paragraf isi yang lebih panjang di homepage (hero, about, kutipan testimoni) dan di /about dan /pricing diringkas, bukan dikutip penuh; hanya atribusi testimoni pertama (Christian Patiño, Victor McInerney) yang terbaca penuh, dan nama testimoni lainnya tidak; jawaban FAQ pricing selain yang pertama tidak dibuka; post blog tidak dibuka.
- Switch bahasa EN/ES tidak dipakai.
- Catatan browser "one image unavailable" di beberapa tampilan (area logo) tidak dikonfirmasi secara visual — logo Vectora Prime tampak di screenshot.
- Durasi animasi/loader apa pun tidak ditiming.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Carousel testimoni (Previous/Next, counter 01/05–05/05) | Klik | Carousel ada; counter terlihat 01/05, 02/05, 05/05 di momen berbeda — di replika carousel JS dengan 5 slide | 400ms (fade slide aktif, transition opacity .4s); garis progres 8 detik linear (interval default --interval:8s) | V |
| 2 | Animasi entrance heading/kartu saat scroll | Scroll | Heading dan kartu muncul dengan gerakan entrance saat scroll — di replika reveal saat masuk viewport | 500ms ease (opacity) + 700ms cubic-bezier(.34,1.56,.64,1) (transform), stagger 100ms per kartu (calc(var(--i)*.1s)) | V |
| 3 | Pill navigasi mengambang fixed di tengah bawah | Scroll | Pill "Quick navigation" tetap di tengah bawah saat scroll — di replika pill fixed | tidak tercatat | V |
| 4 | Tab Awwwards "w. Honors" fixed di tepi kanan | Scroll | Tab tetap di tepi kanan di setiap halaman yang terlihat — di replika tab fixed | tidak tercatat | V |
| 5 | Heading "Blog" tumpang tindih subtitle (tengah animasi entrance) | Page load | Heading "Blog" tertangkap tumpang tindih dengan subtitlenya, tampaknya di tengah animasi — di replika heading tampil normal dengan catatan ini | tidak tercatat | V |
| 6 | Carousel testimoni maju otomatis | Page load | Apakah carousel maju otomatis tidak teramati | 8 detik linear (interval default --interval:8s pada garis progres) | B |
| 7 | Toggle bahasa EN/ES | Klik | Switch bahasa tidak dipakai | tidak tercatat | B |
| 8 | Tombol "Book a call" / "Book a free 15 min call" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 9 | Tombol "Start a project" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 10 | Tombol "See our work" / "View All" | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 11 | Kartu proyek (Terrace, Oakline, Ambience, ARQC) | Klik | Kartu tidak diklik/diuji | tidak tercatat | B |
| 12 | Tautan sosial (LinkedIn, X, Instagram, Contra, Framer) | Klik | Tautan tidak diklik/diuji | tidak tercatat | B |
| 13 | Tautan "Ask ChatGPT/Claude/Gemini/Perplexity" | Klik | Tautan tidak diklik/diuji | tidak tercatat | B |
| 14 | Jawaban FAQ pricing selain yang pertama | Klik | Jawaban tidak dibuka | tidak tercatat | B |
| 15 | Post blog (dibuka) | Klik | Post blog tidak dibuka | tidak tercatat | B |
| 16 | Nama testimoni selain dua pertama | Page load | Hanya atribusi Christian Patiño dan Victor McInerney yang terbaca penuh | tidak tercatat | B |
| 17 | Efek hover | Hover | Efek hover tidak diuji | 700ms cubic-bezier(.34,1.56,.64,1) (transform kartu; hover angkat -8px + rotate; delay stagger var(--i)*100ms) | B |
| 18 | Loader / spinner | Page load | TIDAK ADA loader yang terlihat saat load awal maupun reload | tidak tercatat | X |
| 19 | Video autoplay | Page load | TIDAK ADA video yang terlihat di section mana pun | autoplay+muted+loop+playsInline terverifikasi di HTML mentah (4 video kartu proyek: Terrace, Oakline, Ambience, ARQC); durasi klip tidak tercatat | X |
| 20 | Banner / dialog cookie | Page load | TIDAK ADA dialog cookie yang terlihat di tampilan yang ditangkap | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 12 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://vectoraprime.example — diunduh 27 Nov 2026 via curl (homepage 94.088 byte; CSS 3 file, total 39.368 karakter: /_astro/Layout.bShVstdc.css 24.572 + LogoMarquee.BaoOapFx.css 7.599 + index.CgvFgFNd.css 7.197; + 1 blok <style> inline, 13.462 karakter — gaya kartu proyek + testimoni).

Font: Anton, Archivo, Departure Mono, General Sans, Inter, Inter Display, Switzer. H1: sr-only ("We build sites that move people: Framer web design and development studio"); wordmark raksasa dekoratif (Archivo, 19.5vw, weight 900, stretch 62%).

Warna token: #fff, #000, #ed4a1c, #16c847 (titik hijau).

Prompt box / elemen utama: carousel testimoni — slide aktif transition opacity 0,4 detik; kata .quote transition color 0,5 detik, delay calc(var(--n)*28ms); garis progres fill var(--interval,8s) linear forwards (default 8 detik); entrance kartu proyek — opacity 0,5 detik ease + transform 0,7 detik cubic-bezier(.34,1.56,.64,1), stagger 100ms per kartu (calc(var(--i)*.1s)); hover kartu translateY(-8px) + rotate.

Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Fade slide testimoni aktif | 400ms | (transition opacity .4s) | blok <style> inline (.slide.active) |
| Garis progres testimoni | 8 detik | linear forwards (interval default --interval:8s) | blok <style> inline (animation: fill var(--interval,8s) linear forwards) |
| Entrance kartu proyek | 500ms (opacity) + 700ms (transform) | ease / cubic-bezier(.34,1.56,.64,1), stagger 100ms per kartu | index.CgvFgFNd.css (.cards.armed.in .card) |
| Hover kartu proyek | 700ms | cubic-bezier(.34,1.56,.64,1) (transform; angkat -8px + rotate) | index.CgvFgFNd.css (.card:hover) |
| Marquee logo | 32 detik (desktop) / 24 detik (≤809.98px) | linear infinite | LogoMarquee.BaoOapFx.css (.track; animation-duration 24s di media query) |
| Stiker (pop) | 0,7 detik | cubic-bezier(.34,1.56,.64,1) backwards | Layout.bShVstdc.css (@keyframes pop) |
| Animasi SVG kartu (typing / live / cursor) | 1,4 / 1,6 / 3,2 detik | ease-in-out infinite | index.CgvFgFNd.css (.art .dot / .live / .cursor) |
| Var spring | — | --spring: cubic-bezier(.32,1.25,.5,1) | index.CgvFgFNd.css |

Layout & mobile: container max-width 1200px / 1520px; breakpoint width<=809.98px (14×), <=1199.98px; radius paling sering 100px (9×); prefers-reduced-motion 3 aturan; .quote clamp(52px,4.6vw,72px) Switzer.

Yang BELUM TERAMATI: durasi klip video kartu proyek (atribut autoplay/muted/loop/playsInline terverifikasi, durasi klip tidak ada di HTML); durasi entrance heading Blog; durasi pill navigasi mengambang.

TEMUAN — BERTENTANGAN DENGAN OBSERVASI BROWSER (dicatat, tidak diubah sepihak; perlu keputusan Moy): HTML mentah berisi 4 tag <video> — kartu proyek Terrace, Oakline, Ambience, ARQC — semuanya muted loop playsinline preload="metadata" data-autoplay, mp4 di CDN Sanity. Observasi browser batch 64 mencatat "TIDAK ADA video yang terlihat di section mana pun" (§8A baris 19, status X). Baris 19 §8A diisi dengan atribut terverifikasi di atas; status X TIDAK diubah — Moy yang memutuskan apakah status dan build perlu direvisi.
