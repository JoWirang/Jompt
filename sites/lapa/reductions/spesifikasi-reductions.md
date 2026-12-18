# SPESIFIKASI REPLIKA — Fieldnote Guild Press (#703, Lapa, batch 141)

## 1. IDENTITAS
- Situs: Fieldnote Guild Press — https://fieldnoteguildpress.example
- Nomor: #703 (fase 2 Lapa)
- Folder: `lapa/Fieldnote Guild Press/`
- Bahasa: Belanda (URL Inggris /contact dan /careers berfungsi).
- Judul tab homepage: "Home | Fieldnote Guild Press Creative Technology Academy"
- Meta description (terminal): tidak ada meta description di HTML mentah.

## 2. RINGKASAN
Fieldnote Guild Press adalah Creative Technology Academy (Belanda) yang memberi in-company training AI dan teknologi kreatif, diajar para profesional yang bekerja di lapangan setiap hari. Homepage: hero dengan kata berputar (CONTENT / RESEARCH / DESIGN / TECHNOLOGY), foto film set + badge smiley kuning, 6 kartu training in-company, tim (7 instruktur), testimoni 5 siswa, footer raksasa "Fieldnote Guild Press". Header minimal (logo "R" + tombol "MENU +") yang sticky. /pricing, /about, /blog adalah 404 (screenshot blank beige; konten 404 hanya di page data). /contact dan /careers ADA.

## 3. STRUKTUR NAVIGASI
- Header (minimal, sticky/fixed secara visual): logo "R" hitam kiri atas; tombol pil kanan atas "MENU +". Tetap terlihat di semua posisi scroll homepage (termasuk footer) dan di atas /contact dan /careers.
- Menu yang diperluas TIDAK dibuka (klik tidak diizinkan); isinya tidak bisa diverifikasi secara visual.
- Footer: kolom OPLEIDINGEN, OVER ONS, CONTACT, Follow us.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS Webflow + Swiper): #fafafa, #ff5c00 (oranye), #0b0b0d (hampir hitam), #8f56ff, #ede2de, #cba6d6, #120b2f, #ff8ffc, #e7e7e7. (#3898ec adalah default Webflow.)
- Font (terminal): Druk Medium, Druk Wide Medium, Made Mirage Personal Use, New Spirit, Playzone, Souvenirstd Demi, Suisseintl Regular.
- Ukuran teks tersering (terminal): .875rem, 1rem, 4rem, 3rem, 1.25rem, 1.125rem. Radius tersering: 100rem, 2rem, 50%. Breakpoint: max-width 991px, 767px, 479px; min-width 1440px.

## 5. URUTAN SECTION HOMEPAGE
1. Hero (H1 berputar; tombol "BEKIJK ONS AANBOD", "NEEM CONTACT OP"; foto film set; badge smiley; indikator "Scroll")
2. Foto classroom full-width (tanpa heading)
3. "ONZE INCOMPANY TRAININGEN" (6 kartu training)
4. "LEER VAN ONZE INDUSTRY PROFESSIONALS" (tim, 7 anggota)
5. "DEZE STUDENTEN GINGEN JE VOOR" (testimoni 5 siswa)
6. Footer (wordmark raksasa "Fieldnote Guild Press")

## 6. HARGA & STATISTIK
- 6 kartu training, semua "4 DAGEN | INCOMPANY":
  - "AI VOOR DOCENTEN" — € 1,499 p.p.
  - "AI IN HET ONDERWIJS" — € 1,499 p.p.
  - "AI & MEDIAWIJSHEID" — 1495,- p.p. (ditampilkan TANPA tanda € — apa adanya)
  - "AI VOOR LEIDINGGEVENDEN" — € 1,499 p.p.
  - "AI & DIGITAL DESIGN" — € 1,499 p.p.
  - "AI VIDEO & FOTOGRAFIE" — € 1,499 p.p.
- Tidak ada harga lain di homepage atau di atas sub-halaman.

## 7. DETAIL HOMEPAGE
- Hero: H1 persis: "THOUGHT LEADER OP HET GEBIED VAN" + kata berputar (terlihat "CONTENT", "DESIGN", "CONTENT" lagi di observasi berurutan; animasi berputar melalui "CONTENT", "RESEARCH", "DESIGN", "TECHNOLOGY") + "DÉ CREATIVE TECHNOLOGY ACADEMY".
- Hero copy (ringkasan): masa depan butuh profesional yang bisa bergerak bersamanya, menemukan kembali dirinya, dan berani mengambil perspektif baru; Fieldnote Guild Press membantu orang menemukan dan mengembangkan itu lewat in-company training, yang diberikan para profesional yang bekerja di lapangan setiap hari.
- Tombol hero (persis): "BEKIJK ONS AANBOD" dan "NEEM CONTACT OP".
- Visual hero: foto full-width sebuah film set — orang di sekitar meja, kamera, dan pencahayaan — dengan badge smiley kuning di kanan atas bertuliskan melingkar "CREATIVE TECHNOLOGY ACADEMY". Indikator "Scroll" di bawah hero.
- Setelah reload: reload mengembalikan posisi scroll ke footer; scroll kembali ke atas; hero tidak berubah kecuali kata berputar menunjukkan kata berbeda.
- Foto classroom full-width setelah hero, tanpa heading yang terlihat.
- "ONZE INCOMPANY TRAININGEN" (H2): baris pengantar "Inspirerende incompany trainingen om verder te groeien."; tombol "BEKIJK ALLE TRAININGEN". Kartu (nama — durasi — topik ringkasan — harga — tombol):
  - "AI VOOR DOCENTEN" — "4 DAGEN | INCOMPANY" — menemukan tools AI untuk memperkaya pengajaran — "€ 1,499 p.p." — "BEKIJK TRAINING →"
  - "AI IN HET ONDERWIJS" — "4 DAGEN | INCOMPANY" — AI membuat pendidikan lebih pintar dan personal — "€ 1,499 p.p." — "BEKIJK TRAINING →"
  - "AI & MEDIAWIJSHEID" — "4 DAGEN | INCOMPANY" — memperkuat literasi digital dan media wisdom — "1495,- p.p." — "BEKIJK TRAINING →"
  - "AI VOOR LEIDINGGEVENDEN" — "4 DAGEN | INCOMPANY" — memimpin AI di sekolah/organisasi — "€ 1,499 p.p." — "BEKIJK TRAINING →"
  - "AI & DIGITAL DESIGN" — "4 DAGEN | INCOMPANY" — membawa pekerjaan desain ke level baru dengan AI — "€ 1,499 p.p." — "BEKIJK TRAINING →"
  - "AI VIDEO & FOTOGRAFIE" — "4 DAGEN | INCOMPANY" — menambahkan AI ke fotografi dan video — "€ 1,499 p.p." — "BEKIJK TRAINING →"
- "LEER VAN ONZE INDUSTRY PROFESSIONALS" (H2): copy pengantar (ringkasan): tim terdiri dari para profesional dengan pengalaman praktis, semuanya punya passion terhadap profesinya dan ingin meneruskan pengetahuan ke generasi berikutnya. Anggota (nama — peran; semua "Instructeur"):
  - "THOMAS DE WOLF" — "(IN) CREATOR"
  - "GERT WESSELINK" — "LEAD INSTRUCTEUR"
  - "JAN-WILLEM VAN ENGELEN" — "PHOTOGRAPHY"
  - "JAN-WILLEM VAN DER LEE" — "PHOTOGRAPHY"
  - "JEROEN VAN DER VEER" — "3D"
  - "JEROEN KLOP" — "VIDEO"
  - "KEVIN VAN DER WAAL" — "3D"
- "DEZE STUDENTEN GINGEN JE VOOR" (H2): testimoni siswa, masing-masing tombol "LEES MEER", dan tombol "BEKIJK ALLE STUDENTEN". Siswa (nama — "Student" — topik, BUKAN kutipan verbatim):
  - "EVA LINA KALISVAART" — tentang memulai dengan hobi game-development di sekolah dasar
  - "TIMON VAN DER VEER" — tentang memilih program setelah open day
  - "ELINE JASPERSE" — tentang proyek untuk Studio 100
  - "SJOERD JANSEN" — tentang proses belajar yang bervariasi dengan campuran praktik dan teori yang baik
  - "MAUD VAN DER VOORT" — tentang datang dari hospitality dan belajar sambil bekerja
- Footer: wordmark raksasa "Fieldnote Guild Press" dengan "THE CREATIVE TECHNOLOGY ACADEMY" di bawahnya. Kolom:
  - "OPLEIDINGEN": "AI Voor Docenten", "AI In Het Onderwijs", "AI & Mediawijsheid", "AI Voor Leidinggevenden", "AI & Digital Design", "AI Video & Fotografie"
  - "OVER ONS": "Team", "Nieuws", "Contact", "Budget & Fondsen", "Redfest", "Careers", "FAQ"
  - "CONTACT": "hello@fieldnoteguildpress.example", "+31 6 17 30 15 30", "Frisopark 4", "6711WZ Ede"
  - "Follow us": "INSTAGRAM", "YOUTUBE", "LINKEDIN", "TIKTOK", "PINTEREST"
  - Baris bawah (persis): "2026 © Fieldnote Guild Press | Privacy Statement | Algemene voorwaarden | Part of Redpact | We Cut the Code 🔥"

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 (kata berputar) | tidak tercatat (durasi slide Swiper tidak ada di CSS) | tidak tercatat | BELUM terverifikasi |
| 2 | Loader/spinner | spin .8s linear infinite ada di CSS; 1 penyebutan "loader" di HTML mentah; loader tidak terlihat di browser | linear | BELUM terverifikasi |
| 3 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Baris kartu (training/tim/testimoni geser horizontal) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Tombol/hover | transition all .2s; .3s; .4s cubic-bezier(.165,.84,.44,1) ada di CSS | cubic-bezier(.165,.84,.44,1); cubic-bezier(.645,.045,.355,1) | terverifikasi |
| 6 | Video (raw HTML) | 0 <video> di HTML mentah | tidak tercatat | terverifikasi |
| 7 | Cookie/modal/chatbot | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 8 | Badge smiley (rotasi?) | tidak tercatat (rotasi tidak terverifikasi) | tidak tercatat | BELUM terverifikasi |
| 9 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Halaman 404 (blank beige) | 404 statis (terverifikasi observasi — screenshot blank) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Kata hero berputar melalui "CONTENT", "RESEARCH", "DESIGN", "TECHNOLOGY" (Swiper slider; kata berbeda di tiap observasi).
- Baris kartu training bergeser horizontal ke kiri saat scroll ke bawah, memperlihatkan kartu berikutnya.
- Baris anggota tim bergeser horizontal ke kiri saat scroll, memperlihatkan anggota berikutnya.
- Baris testimoni bergeser horizontal ke kiri saat scroll, memperlihatkan siswa berikutnya.
- Header tetap terlihat di semua posisi scroll.
- Foto hero tampak seperti foto diam di setiap screenshot.

## 9. SUBPAGE
- /pricing — 404. Judul tab "Not Found". Page data: H1 "404", H2 "PAGE NOT FOUND", copy "Het lijkt erop dat je totaal de weg kwijt bent geraakt. Probeer weer op het goede pad te raken vanaf", tautan "TERUG NAAR HOME" — TETAPI screenshot tampak blank beige pucat (tidak ada header, heading, copy, atau tautan yang terlihat). Tidak ada harga.
- /about — 404. Sama seperti /pricing (page data sama; screenshot blank beige, tidak ada yang terlihat).
- /blog — 404. Sama lagi (page data sama; screenshot blank beige, tidak ada yang terlihat).
- /contact — ADA. Eyebrow "CONTACT". H1 persis: "VRAGEN OVER ONZE INCOMPANY TRAININGEN [foto grup inline] OF SPARREN OVER DE MOGELIJKHEDEN?" Copy persis: "Wil je meer informatie ontvangen over onze maatwerktrajecten? Stuur een mailtje naar hello@fieldnoteguildpress.example of vul ons contactformulier hieronder in." Foto ruangan dan awal formulir kontak muncul di bawah atas; formulir tidak diisi/diamati detail. Tidak ada harga di atas.
- /careers — ADA. Eyebrow "READY TO SPICE UP YOUR LIFE?" H1 persis: "JOIN THE TEAM", dengan kolase foto oval inline setelah "THE". Copy (ringkasan): Fieldnote Guild Press berada di bekas kandang kuda di area barak di Ede, digambarkan sebagai clubhouse yang tersembunyi di hutan Veluwe, tempat sekitar 40 profesional bekerja mengoptimalkan dan mengembangkan pendidikan saat ini. Lalu H2 "VACATURES", tombol "REDRUM →", dan copy "Staat jouw droomfunctie er niet tussen? We worden graag omver geblazen! Stuur je CV en motivatiebrief per e-mail naar hello@fieldnoteguildpress.example". Tidak ada harga di atas.

## 10. FOOTER
- Lihat §7. Wordmark raksasa "Fieldnote Guild Press" + "THE CREATIVE TECHNOLOGY ACADEMY"; kolom OPLEIDINGEN / OVER ONS / CONTACT / Follow us; baris bawah persis di §7.

## 11. ALUR PENGGUNA
- Hero → foto classroom → training → tim → testimoni → footer.
- /contact: H1 + copy + foto + formulir (field tidak diamati detail). /careers: H1 + copy + "VACATURES" + kirim CV ke hello@fieldnoteguildpress.example.

## 12. YANG BELUM PASTI
- Apakah latar hero foto diam atau video; tidak ada player/kontrol yang terlihat; framing tampak identik di semua observasi. 0 <video> di HTML mentah.
- Apakah badge smiley kuning berputar; badge ada di hero, tetapi rotasi tidak teramati jelas.
- Apakah teks 404 di /pricing, /about, /blog pernah terlihat; dua screenshot /pricing dan masing-masing satu /about dan /blog hanya menunjukkan blank beige pucat, meskipun page data mencantumkan heading dan copy 404. Di build, konten 404 dibangun dari page data + panel catatan.
- Isi navigasi "MENU +" yang diperluas; tidak dibuka (klik tidak diizinkan).
- Apakah ada cookie banner, pop-up, atau chatbot di code; tidak ada yang terlihat, dan iframe pihak ketiga di page data tidak terkonfirmasi visual.
- Apakah ada loader/spinner saat load; tidak terlihat, hanya gambar yang selesai loading.
- Apakah section fade/slide masuk saat scroll, atau sekadar terungkap oleh scroll.
- Apa pun di bawah atas sub-halaman, termasuk harga atau field formulir kontak; hanya atasnya yang diamati.
- Posisi CSS persis header (sticky vs fixed); hanya terlihat di semua posisi scroll.
- Wording lengkap paragraf homepage yang lebih panjang di luar ringkasan; string pendek (heading, tombol, harga, nama) dikutip persis.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers — halaman 404 punya H1 "404" di page data).
- §8A counts: 10 baris (4V/6B/0X); sel Durasi/Easing terisi: 8.
