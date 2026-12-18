Bangun ulang website awake-agency agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — OrbitQuest

- URL: https://orbitquest.example
- Jenis situs: Company profile / landing page demo template agensi (Next.js/Shadcn, Wrappixel) — banyak halaman (sebagian 404)
- Tanggal observasi: 27 Nov 2026 (03:10–03:13 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, di-scroll dari atas ke bawah; kelima path dibuka langsung di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: OrbitQuest ("OrbitQuest")
- URL: https://orbitquest.example
- Jenis situs: Company profile / landing page demo template agensi — banyak halaman (homepage + contact termuat; 4 path 404)
- Tanggal observasi: 27 Nov 2026 (03:10–03:13 +03), viewport desktop 1919×998
- Judul halaman: homepage (judul tidak tercatat di laporan); /contact "Contact | OrbitQuest"; /pricing, /about, /blog, /careers "404 Page | OrbitQuest"

## §2. PETA SITUS

Banyak halaman (demo). Homepage + /contact termuat; /pricing, /about, /blog, /careers 404 dengan template yang sama.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| Pricing | /pricing | 404 |
| About | /about | 404 (identik dengan /pricing) |
| Blog | /blog | 404 (identik dengan /pricing) |
| Contact | /contact | Termuat |
| Careers | /careers | 404 (identik dengan /pricing) |

- Header (sticky): mark logo heksagonal hitam dengan wordmark "OrbitQuest"; nav pill abu-abu pucat "About us", "Services", "Work", "Team", "Pricing", "Awards", "Contact"; tombol outlined "Sign In" dan tombol hitam solid "Sign Up"; ikon bulan (tema). Tidak ada menu hamburger pada lebar ini.
- Nav header/footer masih mencantumkan "Pricing", "About us" dll. sebagai tautan, tetapi path mandiri yang bersesuaian tidak ada di demo ini — nav homepage mungkin mengarah (anchor) ke section homepage, yang tidak dites.
- Footer (sama di homepage, halaman 404 dan halaman contact): logo dan "Empowering businesses with innovative solutions. Let's create something amazing together.", empat ikon sosial (tanpa label di screenshot), tautan "Sitemap" ("Contact us", "About us", "Work", "Services", "Pricing"), tautan "Other Pages" ("Error 404", "Terms & Conditions", "Privacy Policy", "Documentation"), "Contact Details" — "81 Rivington Street London EC2A 3AY", "hello@orbitquest.example", "0105 192 3556", dan "©2026 OrbitQuest. All Rights Reserved".
- Tombol kecil biru/ungu "scroll to top" muncul di kanan bawah saat di-scroll ke bawah.
- Tidak ada dialog cookie yang muncul di halaman mana pun yang dikunjungi.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar halaman |
| Biru pucat | #EAF2FF | Wash gradien kiri |
| Kuning pucat | #FFF7D6 | Wash gradien kanan, kartu Starter, kartu testimoni "FACTS & NUMBERS" |
| Hitam | #111111 | Teks, tombol pill |
| Abu-abu | #777777 | Body copy |
| Abu-abu pucat | #F0F0F0 | Bar nav pill |
| Biru vivid | #2B5CFF | Kartu layanan, latar foto tim, kartu Pro, gradien CTA |
| Oranye | #FF8A3D | Kartu layanan, lengkung foto tim |
| Pink | #FFB6C9 | Kartu layanan |
| Hijau pucat | #D8F5D0 | Kartu layanan |

## §4. TIPOGRAFI

- Sans-serif besar, tebal dan rapat untuk heading, dengan kata atau frasa tunggal dalam serif italic untuk kontras ("thoughtful design", "doesn't exist", "answers", "about us").
- Body copy sans-serif abu-abu yang lebih kecil.
- Sudut membulat besar pada kartu, panel dan tombol.
- Nama font dan nilai warna persis tidak terverifikasi.

## §5. LAYOUT UMUM

- Satu kolom terpusat yang lebar (konten kira-kira 320–1600px) dengan ruang putih besar, sudut membulat besar pada kartu, panel dan tombol, dan hero terpusat.
- Section pricing, layanan, tim dan testimoni memakai kartu-kartu pastel membulat.

## §6. URUTAN SECTION PER HALAMAN

- Homepage: header → hero → logo strip → intro/stats → Services → panel gelap "See Our Work in Action" → Work → Team → Testimonials → Pricing → FAQ → Awards → final CTA → footer.
- /contact: heading "Love to hear from you, Get in touch" → form kontak → blok FAQ (sama dengan homepage) → footer.
- Halaman 404 (×4: /pricing, /about, /blog, /careers): header standar → "404" besar dengan grafik selection-box → heading "Oops! The page you are looking for doesn't exist" → tombol hitam "Back to home" → footer standar.

## §7. PER SECTION

### Homepage — header

- Mark logo heksagonal hitam dengan wordmark "OrbitQuest"; nav pill abu-abu pucat "About us", "Services", "Work", "Team", "Pricing", "Awards", "Contact"; tombol outlined "Sign In" dan tombol hitam solid "Sign Up"; ikon bulan (tema). Toggle tema tidak dipakai — dark mode tidak diperiksa.

### Homepage — hero

- Heading besar terpusat "Building bold brands with thoughtful design" ("thoughtful design" dalam serif italic).
- Sub-copy: "At OrbitQuest, we help small startups tackle the world's biggest challenges with tailored solutions, guiding you from idea to launch and beyond."
- Tombol pill hitam "Get Started" dengan panah.
- Di bawahnya, empat lingkaran avatar ilustrasi yang saling tumpang tindih, baris bintang 4.5 (empat bintang terisi, satu outline) dan "Trusted by 1000+ clients".
- Wash biru pucat lembut di kiri dan wash kuning pucat di kanan halaman.
- Di screenshot pertama sebelum reload, heading hero dan sub-copy belum terlihat (hanya wash gradien dan strip logo yang tampak); keduanya hadir setelah reload — konsisten dengan animasi entrance (fade-in), durasi tidak tercatat.

### Homepage — logo strip

- "Loved by 1000+ big and small brands around the worlds" [sic].
- Mark yang terlihat terbaca sebagai logo placeholder generik "Logoipsum" (berbagai wordmark "Logoipsum" / "logoipsum" dengan simbol kecil). Teks halaman melabeli gambar yang sama Adobe, Figma, Shopify, Dribble dan Webflow, masing-masing diulang tiga kali — branding yang terlihat dan label di baliknya tidak cocok; perlakukan logo sebagai placeholder. Replika memakai mark placeholder "Logoipsum" berulang ×3 — JANGAN klaim brand Adobe/Figma/Shopify/Dribble/Webflow.

### Homepage — intro/stats

- Heading "Crafting exceptional, well experienced & technology driven strategies to drive impactful results with" diikuti satu kata berputar pada satu waktu ("Creativity" / "Innovation" / "Strategy" di teks halaman; "Innovation" adalah kata yang terlihat di screenshot). Pergantian kata tidak teramati.
- Tiga stat besar: "+40 Total Projects Completed", "+15 Years of Experience", "+12 Design Awards".
- Stat terbaca "+0" di tampilan pertama dan "+40", "+15", "+12" setelah di-scroll ke dalam tampilan — angka beranimasi naik saat scroll (count-up). Durasi tidak tercatat.

### Homepage — Services

- Heading "Where innovation meets aesthetics".
- Lima kartu pastel dengan ikon garis kecil dan hanya judul — tidak ada paragraf deskriptif yang terlihat di kartu mana pun: "Brand Strategy" (pink), "Digital Marketing" (kuning), "UI/UX Design" (biru muda), "Analytics & Reporting" (hijau pucat), "Web Development" (oranye).
- Panel gelap di bawahnya: "See Our Work in Action. Start Your Creative Journey with Us!" dengan tombol "Let's Collaborate" dan "Get Started".

### Homepage — Work

- Heading "How we transformed a small business's online presence".
- Empat kartu proyek, masing-masing foto asli atau mock-up layar dengan judul dan dua tag:
  - "FlowBank" — "UX Research", "Interface Design" (foto tangan memegang ponsel yang menampilkan aplikasi banking; layar ponsel itu sendiri menampilkan "$2,101.70" dan "$26,887.09" — angka-angka itu ISI gambar mock-up, BUKAN harga yang dikenakan agensi).
  - "Academy.co" — "Product Design", "Interaction Design" (mock-up dashboard).
  - "Genome" — "Brand identity design", "UX Research" (foto laboratorium).
  - "Hotto" — "Visual Storytelling", "Web & Mobile Design" (foto laptop).

### Homepage — Team

- Heading "Meet the creative minds behind our success".
- Empat foto potret di atas latar solid cerah (bentuk angka-delapan biru, lengkung oranye, oval kuning, bentuk pill biru): "Logan Dang — WordPress Developer", "Ana Belić — Social Media Specialist", "Brian Hanley — Product Designer", "Darko Stanković — UI Designer", masing-masing dengan ikon X dan LinkedIn di bawah.
- Artefak visual: potret keempat (Darko Stanković) menampilkan banding horizontal/bentuk pill biru yang tumpang tindih di atas foto dalam screenshot — replika memakai panel berlabel dengan catatan artefak.

### Homepage — Testimonials

- Heading "What our satisfied customers are saying about us".
- Tiga kartu: kartu foto gelap berlabel "CUSTOMER STORIES" dengan kutipan "OrbitQuest's expertise transformed my vision into success!" — "Ananya Shah", "Founder of Chipsland"; kartu kuning pucat berlabel "FACTS & NUMBERS" dengan "91%" dan "Clients recommend our design services."; kartu terang dengan kutipan "Their creativity and attention to detail transformed our brand completely!" (tidak ada nama yang terlihat di kartu ini) dan kutipan ketiga "OrbitQuest Design Agency brought our ideas to life with exceptional creativity and precision, exceeding…" — "Kabir Shah", "Founder of Chipsland".
- Kartu kedua dan ketiga sebagian memudar/putih-di-atas-terang di screenshot, tampaknya di tengah animasi (fade-in).

### Homepage — Pricing

- Heading "Pick the plan that fits your start-up".
- Dua kartu:
  - "Starter — For companies who need design support. One request at a time" seharga "$2500/month" (kartu kuning) dengan "Design Updates Every 2 Days", "Mid-level Designer", "SEO optimization", "Monthly analytics", "2x Calls Per Month", "License free assets".
  - "Pro — 2x the speed. Great for an MVP, Web App or complex problem" seharga "$3800/month" (kartu biru/ungu) dengan "Design Updates Daily", "Senior-level Designer", "AI Advisory Framework", "Full-service Creative Team", "4x Calls Per Month", "License free assets".
- Masing-masing punya tombol "Let's Collaborate".
- HARGA ASLI: "$2500/month" dan "$3800/month" — harga dalam dolar TANPA kode mata uang; kode mata uang tiga huruf TIDAK tampil di situs, jadi tidak ada penanganan deskriptif yang diperlukan.

### Homepage — FAQ

- Heading "Got questions? We've got answers".
- Enam baris ter-collapse dengan tombol "+", jawaban tidak ditampilkan: "What services does OrbitQuest offer?", "How long does a typical project take?", "How is pricing structured at OrbitQuest?", "Do you offer ongoing support after project completion?", dan "How often will I receive updates on my project?" tercantum DUA KALI — baris duplikat, terlihat baik di homepage maupun halaman contact. Replikasi apa adanya; jawaban tidak terlihat — jangan karang.

### Homepage — Awards

- Heading "Accolades and achievements celebration our design excellence" [sic].
- Tiga baris dengan ikon trofi: "Framer Awards — Celebrated for cutting-edge interaction design and seamless user experiences. 2024"; "Dribbble Awards — Recognized for creative excellence and innovative design solutions 2023"; "awwwards Awards — Honored with the Best Website Design for creativity, usability, and innovation. 2022".

### Homepage — final CTA + footer

- Panel besar membulat dengan gradien biru-ke-kuning: "Innovative solutions for bold brands" dan "Looking to elevate your brand? We craft immersive experiences that captivate, engage, and make your…" (terpotong di screenshot) dengan tombol "Let's Collaborate".
- Footer (lihat §2).

### /contact

- Judul "Contact | OrbitQuest"; "Contact" di-highlight di nav header.
- Heading "Love to hear from you, Get in touch".
- Form kontak ditampilkan (tidak diisi atau dikirim) dengan "Your Name", "Your Email", "What are you interested in?" (dropdown menampilkan "design & branding"), "Project budget" (dropdown menampilkan "Select your budget"), "Message" dengan placeholder "Let tell us know your project about" [sic], dan tombol "Let's Collaborate".
- Opsi dropdown interest/budget tidak dibuka — jangan karang opsinya.
- Di bawahnya ada blok FAQ yang sama (enam baris, termasuk duplikat "How often will I receive updates on my project?") dan footer yang sama.

### Halaman 404 (×4: /pricing, /about, /blog, /careers)

- "404" besar dengan grafik selection-box (handle kotak kecil di sekeliling digit, seperti di design tool), heading "Oops! The page you are looking for doesn't exist" ("doesn't exist" dalam serif italic), tombol hitam "Back to home" (tidak diklik), dan header serta footer standar.

## §8. KOMPONEN & INTERAKSI

- Entrance hero: heading dan sub-copy tidak ada di screenshot pertama, hadir setelah reload — konsisten dengan fade-in.
- Count-up statistik: "+0" → "+40" / "+15" / "+12" saat di-scroll ke dalam tampilan.
- Kata berputar di heading intro ("Creativity" / "Innovation" / "Strategy"); hanya "Innovation" yang terlihat di screenshot — pergantian tidak teramati.
- Scroll-in blur/fade: heading section tiba blur lalu menajam saat memasuki viewport (mis. "innovation" di "Where innovation meets aesthetics", "answers" di heading FAQ, "Get in touch" di halaman contact, area "Let's Collaborate"). Kartu testimoni dan nama "Kabir Shah" sebagian memudar di screenshot, tampaknya di tengah fade-in.
- Logo strip mengulang kelima logo tiga kali — gerakan marquee tidak teramati atau ditiming.
- FAQ accordion: enam baris ter-collapse; jawaban tidak diperluas.
- Toggle tema (bulan) tidak dipakai — dark mode tidak diperiksa, jangan bangun.
- Tombol scroll-to-top muncul di kanan bawah saat di-scroll ke bawah.
- Tidak ada loader/spinner yang terlihat. Tidak ada video autoplay. Tidak ada efek hover yang dites.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Entrance hero fade-in | Page load | Heading hero dan sub-copy tidak ada di screenshot pertama; hadir setelah reload — konsisten dengan fade-in | tidak tercatat | Terverifikasi |
| 2 | Count-up statistik | Scroll | Stat terbaca '+0' di tampilan pertama lalu '+40', '+15', '+12' setelah di-scroll ke dalam tampilan — angka beranimasi naik | tidak tercatat | Terverifikasi |
| 3 | Kata berputar heading intro | Otomatis | Satu kata berputar ('Creativity' / 'Innovation' / 'Strategy' di teks halaman); hanya 'Innovation' yang terlihat di screenshot — pergantian tidak teramati | tidak tercatat | BELUM terverifikasi |
| 4 | Scroll-in blur/fade heading | Scroll | Heading section tiba blur lalu menajam saat memasuki viewport | tidak tercatat | Terverifikasi |
| 5 | Fade-in kartu testimoni | Scroll | Kartu kedua dan ketiga sebagian memudar/putih-di-atas-terang di screenshot, tampaknya di tengah fade-in | tidak tercatat | Terverifikasi |
| 6 | Marquee strip logo | Otomatis | Strip logo mengulang kelima logo tiga kali — gerakan marquee tidak teramati atau ditiming | tidak tercatat | BELUM terverifikasi |
| 7 | Accordion FAQ | Klik '+' | Enam baris ter-collapse; jawaban tidak diperluas — jawaban tidak terlihat | 0.2s ease-out (accordion-down/up) | BELUM terverifikasi |
| 8 | Toggle tema gelap (bulan) | Klik ikon | Toggle tidak dipakai; dark mode tidak diperiksa | tidak tercatat | BELUM terverifikasi |
| 9 | Loader / spinner | Page load | TIDAK ADA loader atau spinner yang terlihat | tidak tercatat | TIDAK ada |
| 10 | Efek hover | Hover | Hover tidak dites saat observasi | tidak tercatat | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 5 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://orbitquest.example — dicek terminal 27 Nov 2026, homepage 107.908 byte, CSS 2 file Next.js, total 105.912 karakter.
- Font: Inter Tight (sans), Instrument Serif (serif italic); woff2 ber-hash.
- Warna token: #fff, #fafafa, #171717, #0a0a0a, #f5f5f5, biru pucat #90c5ff.
- Prompt box / elemen utama: tidak ada prompt box; nav pill abu-abu pucat. H1 "Building bold brands with thoughtful design" — tiap kata span dengan inline style awal opacity-0 + filter blur(10px) (entrance framer-motion; durasi tidak ada di code).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  | Accordion FAQ buka/tutup | 0.2s | ease-out | --animate-accordion-down/up |
  | Transisi umum (utilitas Tailwind) | 0.1s / 0.15s / 0.2s / 0.3s / 0.5s / 0.7s | ease | .duration-* (nilai generik, tidak terpetakan ke elemen spesifik) |
  | Enter/exit | 0.15s (default) | ease | keyframes enter/exit |
  | Spin | — | linear infinite | keyframes spin (--animate-spin) |
- Layout & mobile: breakpoint min-width 425/576/768/992/1024/1280/1440; dark mode: 125 class dark: di HTML (toggle bulan ada, durasi ganti tema tidak tercatat); tidak ada nilai border-radius di CSS yang terambil.
- Yang BELUM TERAMATI: durasi entrance hero (blur/fade), count-up statistik, kata berputar heading intro, scroll-in blur/fade, dan marquee strip logo TIDAK ADA di CSS/HTML — semua digerakkan framer-motion JS (chunk eksternal, tidak diunduh); 0 tag `<video>`; tidak ada loader; strip logo hanya mengulang 5 logo 3× di HTML tanpa animasi marquee di code.

## §9. ALUR

- Form /contact: Your Name → Your Email → What are you interested in? (dropdown) → Project budget (dropdown) → Message → klik "Let's Collaborate". Form tidak diisi atau dikirim saat observasi.
- Tombol "Sign In" / "Sign Up" / "Get Started" tidak diklik — tujuannya tidak terverifikasi.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Tampilan mobile/tablet tidak terverifikasi. Tidak ada menu hamburger pada lebar ini.

## §11. YANG TIDAK ADA

- Tidak ada halaman pricing/about/blog/careers mandiri — keempat path adalah 404; harga Starter/Pro hanya ada di section pricing homepage.
- Tidak ada jawaban FAQ yang terlihat (semua baris ter-collapse).
- Tidak ada opsi dropdown form kontak yang terlihat (dropdown tidak dibuka).
- Tidak ada loader yang terlihat. Tidak ada video autoplay. Tidak ada dialog cookie.
- Tidak ada dark mode yang terverifikasi (toggle tidak dipakai).
- Tidak ada logo brand asli di strip logo — yang terlihat adalah placeholder "Logoipsum".

## §12. YANG BELUM PASTI

- Pergantian kata berputar di heading intro dan gerakan marquee strip logo tidak teramati — hanya satu kata dan mark statis yang terlihat.
- Jawaban FAQ tidak terlihat; opsi dropdown interest/budget form kontak tidak dilihat.
- Beberapa teks heading yang blur di tengah animasi di screenshot dibaca dari teks halaman.
- Nama brand strip logo di teks halaman (Adobe, Figma, Shopify, Dribble, Webflow) bertentangan dengan mark "Logoipsum" placeholder yang terlihat — hanya mark yang terlihat yang dilaporkan sebagai terlihat.
- Tujuan tautan tidak diklik: item nav header, "Sign In"/"Sign Up", tombol "Get Started"/"Let's Collaborate", "Back to home" di halaman 404, tautan footer, ikon sosial, ikon X/LinkedIn tim, baris award, tombol scroll-to-top.
- Nama font, nilai warna persis, dan perilaku mobile tidak terverifikasi.
