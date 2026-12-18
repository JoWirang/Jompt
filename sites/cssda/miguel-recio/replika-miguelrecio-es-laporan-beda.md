# Laporan Beda — Monolith Atelier Plus (spesifikasi vs build)

- **URL:** https://monolithatelierplus.example (tanpa redirect)
- **Tanggal:** 26 Nov 2026
- **Sumber:** replika-miguelrecio-es-spesifikasi.md (ditulis dari laporan inspeksi batch-20) vs index.html (build 1:1, satu file mandiri)
- **Catatan:** spek ditulis langsung dari laporan inspeksi batch-20; tidak ada karangan yang perlu diperbaiki dari draf sebelumnya.

## 1. Yang sama persis (verbatim di spek dan di build)

- Header: logo "Monolith Atelier Plus" (monogram kotak + "Monolith Atelier Plus" / "Monolith Atelier Plus" bertumpuk); menu "WORK", "SERVICES", "TEMPLATES" (chevron dropdown), "AUDIT", "ABOUT", "CONTACT"; pill abu-abu "● AVAILABLE FOR PROJECTS" (titik hijau); toggle dark-mode (ikon matahari/bulan); "EN | ES" (EN aktif); badge Web Honors vertikal hijau "W. Nominee" fixed di tepi kanan; bar bawah sticky (ikon email + tombol merah "BOOK A CALL") muncul saat scroll; link "Skip to content" ada.
- Hero: baris atas "Monolith Atelier Plus" / "Identity & Web Designer" / "Valdera, Northmere" / "Est. 2016" + "©2026"; headline "DESIGN THAT DELIVERS RESULTS." (hitam "DESIGN THAT", merah "DELIVERS RESULTS."); 2 foto (pria tersenyum berkacamata dan berjanggut latar beige kaos hitam; potret pria berambut keriting berjaket hitam); teks kanan foto lengkap; link "EXPLORE MY WORK" dan "BOOK A CALL"; "SCROLL TO EXPLORE"; "SELECTED WORK 2017 — 2026".
- Selected Work: 14 baris lengkap dengan kategori dan tahun (BLEU NOIR 2026 s/d SENSACIONES CLARAS 2020); BLEU NOIR bergaya merah; "VIEW FULL PORTFOLIO".
- Services: "WHAT I DO" + teks terpotong (tidak dilengkapi); 6 layanan lengkap ("01 WEB DESIGN" s/d "06 FOR AGENCIES") dengan teks masing-masing; "WEB DESIGN" terbuka default; "TEMPLATES · FROM $690" / "SKETCHPAD DESIGN" / "NEW SCROLL WALKTHROUGH"; "TEMPLATE SETUP · FROM $690".
- Website Audit: "IS YOUR WEBSITE WORKING FOR YOU, OR JUST SITTING THERE?" + teks lengkap; kartu EXPRESS €490 ("A focused 5-day audit for small business websites." + "BOOK EXPRESS AUDIT") dan FULL €950 ("A complete 15-day audit for websites that need to perform." + "BOOK FULL AUDIT"); kipas halaman contoh laporan dengan harga kecil ("€150", "€250", "€1,950-3,000" dan sejenisnya, tidak sepenuhnya terbaca); banner hitam "Want me to do part of it?" / "Want to go further?" + "BOOK A CALL".
- About (homepage): "ABOUT" + teks lengkap + "MORE ABOUT ME" + foto desainer dengan kucing hitam di bahunya.
- Kind Words: "KIND WORDS" + teks "Fifteen reviews from clients and agency teams, most translated from Spanish. Read them where they were originally published." + "GOOGLE REVIEWS", "LINKEDIN", "FACEBOOK"; kutipan unggulan "THE QUALITY AND INTERACTIVITY OF HIS PROTOTYPES HAVE BEENOUTSTANDING…" (tanpa spasi antara "BEEN" dan "OUTSTANDING" — salin persis) — Álvaro Arenas, TECHNICAL PRODUCT MANAGER AT KINETIC ARTS; 6 kutipan lain lengkap dengan nama dan peran, semuanya tetap terpotong; tombol "SHOW MORE REVIEWS (9)" dan "Leave a review on Google".
- FAQ: "BEFORE YOU ASK" + 6 pertanyaan lengkap; jawaban tertutup, tidak dikarang.
- Trusted by: "KINETIC ARTS", "eMarlo", "Ortica", "RFMX", "MONTEVERO", "stockline.example".
- Footer/CTA: "Let's design incredible work together." + "30-MINUTE CALL · FREE" + "I REPLY WITHIN ONE WORKING DAY" + "BOOK A CALL (OPENS IN A NEW TAB)" + "Copy email address hello@monolithatelierplus.example" + "EMAIL — hello@monolithatelierplus.example" + "CALL ME — Book now" + "SOCIAL — LinkedIn, 949 followers, Behance, Instagram, Dribbble, Facebook, X / Twitter" + "BASED IN — Valdera, Northmere"; site map lengkap (WORK, SERVICES, WEBSITE AUDIT, FRAMEWISE, TEMPLATES, COMPONENTS, TEMPLATE SETUP, WALLPAPERS, ABOUT); awards "DESIGN HONORS 2026 SPECIAL KUDOS · UI · UX · INNOVATION" dan "WEB HONORS 2026 NOMINEE"; newsletter "NEWSLETTER" — "Brand, web and what actually sells. Once a month." + field "Your email" (placeholder "hello@monolithatelierplus.example"), tombol "Subscribe", checkbox "I accept the privacy policy" (form TIDAK diisi); legal "LEGAL NOTICE", "PRIVACY POLICY", "COOKIES POLICY"; tombol "PRESS ALT+G TO SEE THE GRID", "PAUSE MOTION", toggle dark-mode; "© 2026 Monolith Atelier Plus" + wordmark "Monolith Atelier Plus" merah pixel raksasa terpotong di bawah halaman.
- Halaman About (view terpisah): "DESIGNING STORIES YOU CAN NAVIGATE." (baris pertama hitam, baris kedua merah); foto potret + link sosial ("LinkedIn, 949 followers", Behance, Instagram, Dribbble, Facebook, X / Twitter, "Download Resume (PDF, opens in a new tab)", "Monolith Atelier Plus — IDENTITY & WEB DESIGNER"); intro 3 paragraf lengkap; fakta "NATIONALITY — Northmerian", "AGE — 40 years old", "LANGUAGES — Spanish - Native", "English - C1 Advanced Level" + "DOWNLOAD CERTIFICATE (PDF, OPENS IN A NEW TAB)" + gambar tanda tangan; Recognition "[2]" lengkap; Education 8 entri lengkap (termasuk 10 nama kursus CRAFTCLASS dan 3 topik Trazos); Experience 5 entri lengkap dengan deskripsi tetap terpotong; "SHOW MORE EXPERIENCE"; ulangan Kind Words (7 kutipan); ulangan What I Do ("WEB DESIGN" terbuka + 6 poin + gambar website Ortica + "CLIENT · ORTICA"); footer/CTA yang sama.
- Tidak ada cookie banner, popup, atau age gate — tidak ada di build.

## 2. Yang disederhanakan / diwakili di build

- **Foto diganti placeholder teks.** Semua foto (2 foto hero, foto About dengan kucing hitam, foto potret halaman About, gambar website Ortica) tampil sebagai kotak berlabel deskripsi, bukan gambar asli.
- **Headline hero: pemotongan saat load direplika lewat reveal.** Di aslinya headline terpotong di bawah viewport saat load pertama dan terungkap saat scroll; di build, headline memakai animasi reveal (redup + geser) saat masuk viewport/scroll. Efeknya setara secara kasar, bukan replika gerak 1:1.
- **Hover Selected Work.** Di aslinya hover baris menyorot merah + lingkaran mengambang hitam "VIEW CONCEPT" mengikuti kursor; di build, perilaku yang sama direplika dengan JavaScript (lingkaran mengikuti posisi mouse di atas baris). Baris BLEU NOIR sudah merah sejak awal (seperti di satu screenshot observasi).
- **Accordion layanan.** Di aslinya baris layanan mengembang/mengecil (accordion), "WEB DESIGN" terbuka default; di build, klik baris membuka baris itu dan menutup yang lain. Di halaman About, "WEB DESIGN" terbuka dengan 6 poin seperti di laporan.
- **FAQ: pertanyaan tidak bisa dibuka.** Di aslinya jawaban FAQ tertutup dan tidak dibuka saat observasi; di build, pertanyaan tampil sebagai elemen mati (klik tidak melakukan apa-apa) — tidak ada jawaban karangan.
- **Wordmark footer pixel.** Di aslinya wordmark "Monolith Atelier Plus" merah pixel raksasa terpotong di bawah halaman; di build, wordmark memakai gaya monospace besar berwarna merah dengan container overflow tersembunyi sehingga terpotong di bawah — treatment pixel aslinya hanya diwakili secara kasar.
- **Link yang tujuannya belum teramati diberi `data-dead`.** "WORK", "SERVICES", "TEMPLATES", "AUDIT", "CONTACT", "VIEW FULL PORTFOLIO", "BOOK A CALL", "EXPLORE MY WORK", "SHOW MORE REVIEWS (9)", "SHOW MORE EXPERIENCE", "Download Resume", "DOWNLOAD CERTIFICATE", "GOOGLE REVIEWS", "LINKEDIN", "FACEBOOK", "Leave a review on Google", link sosial, site map, toggle dark-mode, "PRESS ALT+G TO SEE THE GRID", "PAUSE MOTION", dan tombol newsletter tidak mengarah ke mana-mana saat diklik — sesuai observasi (tidak ada yang diklik/dibuka/diiisi).
- **Form newsletter tidak terkirim.** Di build, submit form dicegah (form tidak diisi saat observasi).

## 3. Asumsi build yang tidak tercatat di laporan (dicatat, bukan diklaim sebagai fakta asli)

- **Item kontak footer dirender satu baris "LABEL — nilai".** Laporan menyajikan item kontak footer sebagai pasangan "EMAIL — hello@monolithatelierplus.example", "CALL ME — Book now", "SOCIAL — LinkedIn, 949 followers, …", "BASED IN — Valdera, Northmere". Build menampilkannya persis dalam format satu baris itu (bukan label di atas nilai) — mengikuti penyajian laporan.
- **Teks "WEB DESIGN" halaman About vs homepage.** Laporan mencatat teks "WEB DESIGN" di halaman About terpotong ("…and bui…") dan berbeda dari teks homepage. Build menampilkan keduanya terpisah apa adanya (homepage lengkap, About terpotong) — tidak disamakan.
- **Urutan baris Selected Work.** Laporan mendaftar 14 baris berurutan; build menampilkannya dalam urutan yang sama.
- **Logo MONTEVERO dan stockline.example.** Laporan mencatat kedua logo sebagian terpotong di tepi kanan di satu screenshot; build menampilkan keenam logo penuh dalam satu baris (pemotongan tepi tidak direplika).

## 4. Yang BELUM TERAMATI (tidak ada di spek maupun di build)

- Teks Services "WHAT I DO" terpotong — tidak dilengkapi.
- Enam kutipan Kind Words selain kutipan unggulan terpotong — tidak dilengkapi.
- Jawaban 6 pertanyaan FAQ — tidak dikarang.
- Harga kecil di kipas halaman contoh laporan audit — tidak dilengkapi.
- Kelima deskripsi Experience di halaman About terpotong — tidak dilengkapi.
- Teks "WEB DESIGN" di halaman About terpotong — tidak dilengkapi.
- Isi dropdown "TEMPLATES", perilaku toggle dark-mode, tombol "PRESS ALT+G TO SEE THE GRID" dan "PAUSE MOTION" — tidak diklik, tidak ada di build selain sebagai elemen mati.
- Isi di balik "VIEW FULL PORTFOLIO", "BOOK A CALL", "MORE ABOUT ME", "SHOW MORE REVIEWS (9)", "SHOW MORE EXPERIENCE", "Download Resume", "DOWNLOAD CERTIFICATE", "GOOGLE REVIEWS", "LINKEDIN", "FACEBOOK", "Leave a review on Google", link sosial dan site map — tidak dibuka, tidak ada di build selain sebagai link mati.
- 2 gambar footer yang masih loading ("pending") di satu screenshot observasi — tidak direplika sebagai gambar.
- Durasi / easing semua animasi: "tidak tercatat" di spek dan prompt.

## 5. Ringkasan

- Spek dan build cocok pada semua teks verbatim, struktur seksi, 14 baris Selected Work, 6 layanan, 2 kartu audit, 7 kutipan, 6 pertanyaan FAQ, halaman About lengkap (Education 8 entri, Experience 5 entri), footer, dan newsletter.
- Perbedaan yang ada adalah penyederhanaan teknis yang wajar (foto jadi placeholder teks, reveal headline, hover "VIEW CONCEPT" lewat JavaScript, accordion lewat klik, wordmark pixel diwakili monospace, FAQ sebagai elemen mati) dan tiga catatan build yang dicatat jujur di atas (teks "WEB DESIGN" About vs homepage, urutan baris, logo trusted-by penuh).
- Tidak ada konten karangan di spek maupun di build.
