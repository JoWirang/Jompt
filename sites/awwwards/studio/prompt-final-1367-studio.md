Bangun ulang website Traceline North agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau “memperbaiki” apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Traceline North

- URL: https://tracelinenorth.example
- Jenis situs: Studio digital — agensi Next.js & Sanity untuk tim SaaS (Prancis/UK/Brasil)
- Tanggal observasi: 27 Nov 2026 (04:58–05:20 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Traceline North
- URL: https://tracelinenorth.example
- Jenis situs: Agensi Next.js & Sanity untuk tim SaaS
- Tanggal observasi: 27 Nov 2026 (04:58–05:20 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage scrolling panjang. /about, /blog, /contact TERMUAT. /pricing dan /careers 404 hitam yang sama.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (tanpa redirect) |
| About | /about | Termuat (“About Traceline North | Next.js & Sanity Agency in France”) |
| Blog | /blog | Termuat (“Sanity, Next.js & AI Content Blog | Traceline North”) |
| Contact | /contact | Termuat (“Contact Traceline North | Next.js & Sanity Agency in Paris, Marseille & London”) |
| Pricing | /pricing | 404 hitam (“Page not Found — Traceline North”) |
| Careers | /careers | 404 hitam (identik dengan /pricing) |

- Dialog cookie hitam membulat fixed kiri bawah SEMUA halaman — dibiarkan tidak disentuh.
- TIDAK ADA harga/angka uang di homepage; satu-satunya angka: nomor telepon, indeks carousel “01 / 02 / 03”, jam live kota, “300 students” dalam testimoni.
- TIDAK ADA loader yang terlihat. Scrollbar horizontal abu-abu di banyak tampilan (overflow lebih lebar dari 1919 px) — replika pakai overflow-x hidden + catatan.

## §3. PALET WARNA

- Hero: cream pucat (#F2EDE3 perkiraan)
- Hitam (#111111), putih (#FFFFFF)
- Oranye-merah cerah untuk tombol, band “TRUSTED BY”, aksen (#E8490F perkiraan)
- Footer oranye (#E8490F perkiraan) dengan teks putih; “Traceline North” raksasa memudar ke oranye di dasarnya

## §4. TIPOGRAFI

- Heading: sans-serif grotesque besar
- Label/waktu/read-time/teks tombol: monospace uppercase kecil (“BOOK A CALL”, “VIEW PROJECT”, “CONTACT US”)

## §5. LAYOUT UMUM

- Lebar, sebagian besar berpusat, section full-bleed; header pill mengambang berpusat; hero foto full-screen; band oranye; section hitam; carousel testimoni putih; daftar focus-area; globe; proyek pinned; CTA hitam; footer oranye.

## §6. URUTAN SECTION PER HALAMAN

- Homepage (index.html): Header pill → hero foto + H1 → H2 → band oranye “TRUSTED BY” → section hitam statement → carousel testimoni → “FOCUS AREAS” → “Building Worldwide” (globe) → Projects (ASR-TEMP, lalu STRAT ÉCLOSIA) → CTA hitam → footer oranye.
- About (about.html): Hero hitam “Traceline North” → paragraf → “OUR PHILOSOPHY” → 3 angka → CTA hitam → footer oranye.
- Blog (blog.html): Atas hitam “Notes from the studio” → post featured → filter → 5 post → “Let's build something great together.” → footer oranye.
- Contact (contact.html): Seluruh halaman oranye cerah → form kiri + “Connect with us” kanan (TIDAK ADA footer situs).
- 404 (404.html): Halaman hitam “Page not Found” + “404” 3D merah + “GO BACK TO HOME” → footer oranye.

## §7. PER SECTION

### Dialog cookie (semua halaman, tidak disentuh)
- Dialog hitam membulat fixed kiri bawah: “We use Google cookies (Analytics and Ads) to measure site traffic and how well our ads work. The site works the same if you decline.”, tautan “Learn more”, tombol “DECLINE” (outline, teks putih) dan “ACCEPT” (putih, teks oranye).
- Menutupi, di posisi scroll berbeda: kiri bawah hero / ekor H1, kiri bawah band oranye “TRUSTED BY”, kiri bawah globe, kiri bawah kartu proyek, kiri bawah “Traceline North” raksasa footer, kiri bawah gambar featured blog, dan sebagian tombol “SUBMIT” halaman Contact.
- Replika tampilkan dengan tombol non-fungsional + catatan.

### Header pill (mengambang berpusat)
- Kiri “Projects” dan “About us”, tengah “Traceline North” (tebal putih/hitam, tergantung latar), kanan “Blog” dan “Contact us”, hamburger (≡) di kanan jauh (TIDAK diklik).
- Latar pill menyesuaikan section di bawahnya: transparan di atas hero pucat, cokelat-merah gelap di atas band oranye, abu-abu di atas section putih/hitam — replika pakai latar yang berubah per section + catatan. TIDAK ADA timing yang diukur.

### Hero
- Foto full-screen cream/beige pucat seseorang dalam siluet profil, memakai kacamata ski oranye/amber besar (panel berlabel). Gambar pinned dan membesar/bergerak saat di-scroll (figur tumbuh dan terpotong oleh header) — replika pakai animasi scale sederhana saat scroll + catatan.
- Di bawahnya, H1 sangat besar: “Your product outgrew its website. We rebuild it on Next.js & Sanity.” Pada tampilan pertama 1919×998 hanya ekor heading yang terlihat di tepi bawah, sebagai “…anity.” — replika tampilkan H1 lengkap + catatan.
- Kanan bawah, paragraf monospace uppercase kecil: “OFFICIAL SANITY PARTNER FOR SAAS FOUNDERS AND PRODUCT TEAMS WHOSE SITE NO LONGER SELLS WHAT THEY’VE BUILT.” dan tombol oranye “BOOK A CALL” (TIDAK diklik).

### H2
- “Every month on a stack that can't keep up costs you leads, speed and your team's time.”

### Band oranye “TRUSTED BY”
- Logo klien berjajar: Santander bank, ASR-TEMP, Stratéclosia / Strat Éclosia, Darty, Wever — teks saja, jangan klaim logo asli.

### Section hitam statement
- Teks putih besar berpusat: “A site that still sells last year's product. A CMS your team avoids. Operations held together with spreadsheets. We fix that with Next.js, Sanity and custom software built to scale.”
- Saat pertama tiba area hitam tampak SEPENUHNYA KOSONG; teks muncul di tampilan berikutnya — reveal dipicu scroll, durasi tidak ditiming — replika pakai reveal sederhana + catatan.

### Carousel testimoni (latar putih)
- “01 / 03”, “02 / 03”, “03 / 03” bergantian + “Trusted by brands worldwide:” + lima logo yang sama.
- Indeks berubah antar tampilan; auto-advance vs scroll-linked TIDAK dapat ditentukan, interval TIDAK ditiming — replika tampilkan 3 slide dengan kontrol manual + catatan.
- Slide:
  - 01/03, Cévrine Bard – Strat Éclosia: “It feels as if their team are an extension of our own. The approach is structured, and the delivery is reliable. We work in a genuine partnership.”
  - 02/03, CEO @ Indemnisation.com: “Great working experience with Leandro, highly recommend!”
  - 03/03, Directeur d'établissement scolaire @ Envol Culture: “We use Formwise to manage over 300 students daily. Traceline North built a reliable, clear platform per…” — sisanya TERPOTONG di tampilan — jangan karang lengkapnya.

### “FOCUS AREAS”
- Enam baris besar dipisahkan garis tipis:
  - “Sanity & Next.js” (SANITY MIGRATIONS, SANITY AI & AGENTS, NEXT.JS FRONTENDS)
  - “Web Platforms” (MARKETING WEBSITES, CUSTOMER PORTALS, ECOMMERCE)
  - “Software Products” (SAAS PLATFORMS, CUSTOM WEB APPLICATIONS, BUSINESS TOOLS)
  - “Enterprise Systems” (INTERNAL TOOLS, INTEGRATIONS, OPERATIONAL PLATFORMS)
  - “Cloud Infrastructure” (SCALABLE ARCHITECTURE, DEPLOYMENT PIPELINES, PLATFORM RELIABILITY)
  - “Mobile Applications” (NATIVE APPS, CROSS-PLATFORM APPLICATIONS, CONNECTED EXPERIENCES)
- “Enterprise Systems” hitam/tebal sementara yang lain abu-abu pucat, dengan gambar pratinjau peach mengambang (pill Prancis “Civile”, “Climatisation”, “Assistant Adm…”, “Ressources Humaines”, “Comptabilité”, ikon mobil) menumpuk atas daftar — konsisten dengan state aktif/hover, meskipun kursor juga berpusat di baris itu — replika tampilkan baris “Enterprise Systems” aktif + gambar pratinjau + catatan; hover vs scroll TIDAK dapat dipisahkan.

### “Building Worldwide”
- Latar putih, heading hitam, sub-baris: “We work with clients across Europe and the Americas, from our bases in France and the UK to teams in Brazil.”
- Globe wireframe besar garis abu-abu/hitam yang BEROTASI saat di-scroll — pertama London (UNITED KINGDOM · 02:05, kemudian 02:20), Paris (FRANCE · 03:05, kemudian 03:20) dan Marseille (FRANCE · 03:05, kemudian 03:20) terlihat; saat scroll lebih lanjut Florianópolis (BRAZIL · 23:05, kemudian 23:20) muncul saat yang lain bergerak keluar — waktu adalah JAM LIVE di halaman saat dilihat — replika pakai globe CSS sederhana + jam JS live (zona Europe/London, Europe/Paris, America/Sao_Paulo) + catatan.

### Projects
- Kartu berbingkai abu-abu gelap ASR-TEMP: screenshot website “Notre Équipe” dengan 5 orang (Abdel — Président, Joao — Directeur Général, Samira — Directrice Administrative, Marie — Directrice Juridique, Patrick — Directeur Opérations) + baris Prancis “Des experts passionnés, engagés à comprendre vos besoins et à vous accompagner à chaque étape.” + “VIEW PROJECT” (TIDAK diklik).
- Foto full-bleed pinned (pria dan wanita dengan tablet di kantor terang, pria botak di tepi kanan — panel berlabel) yang label proyek di atasnya BERUBAH dari “ASR-TEMP — Temporary Staffing Platform & Custom Website” (“We supported ASR Temp in the design and development of a complete digital platform dedicated to temporary work, designed to simplify the daily lives of candidates, clients and recruiters.”, “VIEW PROJECT”) ke “STRAT ÉCLOSIA — Strategy & Brand Consulting” (“We supported Strat Éclosia in the design and development of a bespoke website showcasing its strategy and brand consulting services, a clear, refined and easy-to-manage site.”, “VIEW PROJECT”) — replika pakai foto pinned + teks yang berganti saat scroll + catatan; tombol TIDAK diklik.

### CTA penutup hitam
- “Let's fix what's holding your site back.” + “BOOK A CALL” (TIDAK diklik) + paragraf dimulai “Tell us what your site, portal or content stack can't do today. We'll come back with a clear scope a…” (sisanya TERPOTONG di tampilan — jangan karang lengkapnya).

### Footer oranye
- “Let's design what's next.” + tombol putih “CONTACT US” (TIDAK diklik) + tautan “Projects” / “About us” / “Privacy Policy” / “Legal Notice” / “Get in touch” / “Cookie settings” (TIDAK diklik) + kolom “Services”: “Sanity agency”, “Sanity migration”, “Next.js agency”, “Agence Sanity”, “Agence web Marseille”, “Migration Sanity”.
- Alamat: “Marseille, France — 0763858388 — 11 rue Étienne Henry Gouin, 13011” dan “Paris, France — 0763858388 — 75008” (TIDAK ADA jalan Paris yang ditampilkan).
- “Traceline North” putih raksasa di paling bawah terpotong di tepi kiri/kanan, memudar menjadi oranye di dasarnya.

### /about
- Hero hitam dengan “Traceline North” putih raksasa, paragraf kiri: “We build software, systems, and digital platforms engineered for scale. Robust architecture, clean code, and thoughtful execution come together to create solutions that perform today and evolve with tomorrow.”, teks uppercase kecil kanan: “WE CRAFT PREMIUM WEBSITES, APPS AND SAAS PLATFORMS, PAIRED WITH THE DESIGN AND BRANDING THAT SET AMBITIOUS BUSINESSES APART. WE ALSO BUILD AI AGENTIC SYSTEMS.”
- Di bawah, di atas putih, paragraf berpusat: “At Traceline North, we take building seriously. Every website is thoughtfully developed with performance, scalability, and maintainability in mind. We combine technical excellence with attention to detail to create digital experiences that not only look great but are built to support long-term business growth.”
- “OUR PHILOSOPHY” (“We believe technology should make things simpler, not more complicated…”).
- Tiga angka: “50+ Projects worldwide”, “100% Good reviews”, “24h Support”.
- CTA hitam yang sama + footer oranye. TIDAK ADA anggota tim atau foto tim yang tercantum, JANGAN karang.

### /blog
- Atas hitam, H1 putih “Notes from the studio”, intro abu-abu di kanan: “What we’re building, the tools we use, and what we learn along the way. Thoughts on design, development, and making the web work better.”
- Post featured (gambar abstrak pink/biru — panel berlabel): “FEATURED — 5 MIN READ · OCTOBER 2, 2026 — Jev: AI that makes decisions, not text” oleh Leandro Barbosa, ringkasan tentang TypeSafe AI merilis Jev, model yang mengembalikan keputusan bertipe dengan confidence score alih-alih teks yang digenerasi, tautan “READ THE BREAKDOWN” (TIDAK diklik).
- Tombol filter: “ALL POSTS” (ditekan), “COMMUNITY”, “PRODUCT”, “TECHNOLOGY” (TIDAK diklik).
- Lima post selanjutnya:
  - “Traceline North is now a Sanity agency partner” (COMMUNITY, TECHNOLOGY, 1 MIN READ · SEPTEMBER 25, 2026, Leandro Barbosa, “READ THE ANNOUNCEMENT”)
  - “Agents in the workflow, people at the top” (5 MIN READ · SEPTEMBER 17, 2026, Leandro Barbosa dan Jonathan Henrick, “READ THE WORKFLOW”)
  - “How we use AI in content management at Traceline North” (SANITY-AI, TECHNOLOGY, PRODUCT, 4 MIN READ · SEPTEMBER 17, 2026, Leandro Barbosa, “READ THE APPROACH”)
  - “Sanity’s new features from Everything NYC 2026, explained simply” (COMMUNITY, TECHNOLOGY, 5 MIN READ · SEPTEMBER 14, 2026, Leandro Barbosa, “EXPLORE THE UPDATES”)
  - “Everything *[NYC] 2026” (COMMUNITY, 3 MIN READ · SEPTEMBER 14, 2026, Leandro Barbosa, “READ THE STORY”)
- “Let's build something great together.” / “BOOK A CALL” (TIDAK diklik) + footer oranye.

### /contact
- SELURUH halaman oranye cerah, heading “Let's build something that matters.”
- Form kiri (TIDAK diisi): “Name” (required), “Company Name”, “Company Website”, “Work Email” (required), dropdown “How did you hear about us?”, kotak besar “Tell us about the project” (required), tombol putih “SUBMIT” (sebagian tertutup dialog cookie).
- Kolom kanan, “Connect with us”: Marseille, France — +33 07 63 85 83 88 — 11 rue Étienne Henry Gouin, 13011 Marseille; Paris, France — +33 07 63 85 83 88 (tidak ada jalan yang ditampilkan); London, UK — +33 07 63 85 83 88; dan “hello@tracelinenorth.example”.
- TIDAK ADA footer situs di halaman ini.

### 404 (dipakai /pricing dan /careers)
- Judul “Page not Found — Traceline North”. Halaman hitam, “Page not Found” putih besar dengan “404” 3D merah yang menumpuk “ot”, tombol pill putih “GO BACK TO HOME” (teks monospace oranye, TIDAK diklik), footer oranye yang sama. TIDAK ADA konten pricing/lowongan.

## §8. KOMPONEN & INTERAKSI

- Dialog cookie: tampil di semua halaman, tombol non-fungsional.
- Header pill: latar berubah per section (JS scroll).
- Hero: foto pinned + scale saat scroll (JS).
- Statement hitam: reveal saat scroll (IntersectionObserver).
- Carousel testimoni: kontrol manual Prev/Next (JS); auto-advance tidak dapat ditentukan.
- Focus areas: baris “Enterprise Systems” aktif + gambar pratinjau mengambang.
- Globe: rotasi CSS saat scroll + jam live 3 kota (JS).
- Proyek pinned: label berganti ASR-TEMP → STRAT ÉCLOSIA saat scroll (JS).
- Form kontak: terlihat saja, tombol non-fungsional.

## §9. ALUR

- Load → hero → H2 → band oranye → statement hitam → testimoni → focus areas → globe → proyek → CTA → footer → /about /blog /contact termuat → /pricing /careers = 404 hitam.

## §10. RESPONSIF

- Tidak teramati di luar viewport desktop 1919×998. Replika memakai layout desktop; overflow-x hidden.

## §11. YANG TIDAK ADA

- TIDAK ADA loader, TIDAK ADA video, TIDAK ADA harga, TIDAK ADA anggota tim/foto tim di /about, TIDAK ADA konten pricing/careers (hanya 404), TIDAK ADA footer situs di /contact.

## §12. YANG BELUM PASTI

- Durasi animasi tidak ada yang ditiming. Interval/pemicu carousel testimoni tidak dapat ditentukan. Hover vs scroll untuk baris focus-area aktif tidak dapat dipisahkan.
- H1 lengkap dikonfirmasi dari teks halaman; di screenshot pertama hanya ekor “…anity.” yang terlihat.
- Slide testimoni 03/03 terpotong (“…per…”) — jangan karang lengkapnya. Paragraf CTA terpotong (“…a…”) — jangan karang lengkapnya.
- Scrollbar horizontal abu-abu (overflow lebih lebar dari 1919 px) — replika pakai overflow-x hidden + catatan.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Foto hero pinned + membesar/bergerak saat scroll | Scroll | Gambar hero pinned dan membesar/bergerak saat di-scroll (figur tumbuh dan terpotong oleh header) | tidak tercatat | Terverifikasi |
| 2 | Pill header berubah warna per section | Scroll | Latar pill: transparan di atas hero pucat, cokelat-merah gelap di atas band oranye, abu-abu di atas section putih/hitam | background 0.3s ease + backdrop-filter 0.3s ease; bentuk pill max-width/width/height/padding 0.6s cubic-bezier(.65,0,.35,1) (#header-pill) | Terverifikasi |
| 3 | Teks statement hitam reveal setelah layar hitam kosong | Scroll | Saat pertama tiba area hitam tampak sepenuhnya kosong; teks muncul di tampilan berikutnya — reveal dipicu scroll | tidak tercatat | Terverifikasi |
| 4 | Indeks carousel testimoni berubah | Page load / scroll | Indeks berubah antar tampilan (01, lalu 02, lalu 03, lalu kembali ke 01/02) | interval tidak ditiming | Terverifikasi |
| 5 | Baris focus-area aktif + gambar pratinjau mengambang | Scroll / hover | “Enterprise Systems” hitam/tebal sementara yang lain abu-abu pucat, dengan gambar pratinjau peach mengambang menumpuk atas daftar | 300ms opacity (.focus-content, duration-300) | Terverifikasi |
| 6 | Globe berotasi saat scroll | Scroll | Globe wireframe berotasi saat di-scroll: London/Paris/Marseille terlihat, lalu Florianópolis muncul saat yang lain bergerak keluar; jam kota live | tidak tercatat | Terverifikasi |
| 7 | Label proyek pinned berganti ASR-TEMP ke STRAT ÉCLOSIA | Scroll | Foto full-bleed pinned, teks di atasnya berubah dari “ASR-TEMP — Temporary Staffing Platform & Custom Website” ke “STRAT ÉCLOSIA — Strategy & Brand Consulting” | tidak tercatat | Terverifikasi |
| 8 | Interval auto-advance testimoni | Page load | Tidak dapat ditentukan apakah auto-advances atau scroll-linked; tidak ada interval yang ditiming | tidak tercatat | BELUM terverifikasi |
| 9 | Hover vs scroll untuk baris focus-area aktif | Hover / scroll | Kursor juga berpusat di baris “Enterprise Systems”, jadi hover vs posisi scroll tidak dapat dipisahkan | 300ms opacity (.focus-content, duration-300) | BELUM terverifikasi |
| 10 | Loader | Page load | TIDAK ADA loader yang terlihat di tampilan mana pun yang di-capture di kedua load | tidak tercatat | TIDAK ada |
| 11 | Video autoplay | Page load | TIDAK ADA video yang terlihat diputar terus-menerus | 3 <video> di HTML mentah: 2 video proyek autoplay + muted + loop + playsInline (ASR-TEMP, Strat Éclosia); 1 hero scrub-video muted + playsInline tanpa autoplay (digeser scroll) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 7 gerakan. Belum teramati: 2 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://tracelinenorth.example — dicek terminal 27 Nov 2026, homepage 54.821 byte, CSS 1 file, total 56.262 karakter (agence-sanity.BpX5Mnvp.css) + 2 blok <style> inline 1.392 karakter.
- Font: Geist + Geist Mono (woff2 geist-latin-wght-normal.woff2, geist-mono-latin-wght-normal.woff2) + Satoshi + Instrument Sans + Inter.
- Warna token: --color-primary #f43c00, --color-ink #191919, --color-muted #7a7a7a, --color-black #000, --color-white #fff.
- Prompt box / elemen utama: tidak ada form/prompt box; elemen utama adalah header pill mengambang (#header-pill, max-width 1144px, tinggi 72px, radius 8px) + hero foto full-screen + video scrub hero (#scrub-video).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Header pill (#header-pill) | max-width/width/height/padding 0.6s; background 0.3s; backdrop-filter 0.3s | cubic-bezier(.65,0,.35,1) / ease | agence-sanity.css |
  | Header muncul (#site-header) | transform 0.4s / opacity 0.5s | ease | agence-sanity.css |
  | Tautan header (.header-link) | color 0.3s / opacity 0.2s | ease | agence-sanity.css |
  | Logo header (.header-logo) | filter 0.3s | ease | agence-sanity.css |
  | Menu (.menu-primary-link / .menu-secondary-link) | color 0.5s | ease | agence-sanity.css |
  | Gambar menu (.menu-image img) | transform 0.5s | cubic-bezier(.16,1,.3,1) | agence-sanity.css |
  | Baris focus-area (.focus-content, duration-300) | opacity 300ms | ease (default Tailwind) | agence-sanity.css + HTML |
  | Pulse (--animate-pulse) | 2s cubic-bezier(.4,0,.6,1) infinite | cubic-bezier(.4,0,.6,1) | agence-sanity.css |
  | Kelas durasi Tailwind | duration-200 / 300 / 500 | — | agence-sanity.css |
- Layout & mobile: breakpoint min-width 40rem / 48rem / 64rem / 80rem / 96rem, max-width 767px; H1 #hero-headline font-[Geist] text-[32px] leading 1.04, mix-blend-mode difference (reveal/scale digerakkan JS, will-change transform,opacity); pill menyusut ke max-width 682px + background #00000052 + blur 12px saat scroll.
- Yang BELUM TERAMATI: hero pinned membesar saat scroll (JS, tanpa durasi); reveal teks statement hitam (JS, tanpa rule CSS); interval carousel testimoni (tidak ada autoplay/setInterval di HTML; JS bundle tidak diunduh); globe wireframe (canvas #globe-canvas, 200vh scroll track, scroll-driven JS); label proyek pinned ASR-TEMP → STRAT ÉCLOSIA (scroll-driven JS); loader (tidak ada).
- Temuan penting: HTML mentah berisi 3 tag <video> — 2 video proyek autoplay + muted + loop + playsInline (featured-case-asr-temp.mp4, featured-case-strat-eclosia.mp4) dan 1 hero scrub-video muted + playsInline tanpa autoplay (digeser scroll) — BERBEDA dari observasi browser ("tidak ada video yang terlihat diputar terus-menerus"); status baris 11 TIDAK diubah, perlu verifikasi ulang.
- prefers-reduced-motion: reduce ada (1 aturan).
