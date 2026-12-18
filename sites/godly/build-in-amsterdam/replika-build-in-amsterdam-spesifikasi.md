# SPESIFIKASI REPLIKA — Alba Botanicals Co (albabotanicalsco.example)
# URL: https://albabotanicalsco.example
# JENIS SITUS: Portfolio / company profile (agensi e-commerce, Certified Shopify Plus Partner)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site + search-indexed
# content + profil pihak ketiga). Fase 0: 22 Nov 2026, 21:20–21:44 WIB (browser, live)
# Catatan: TIDAK ADA nilai hex atau nama font yang dipublikasikan situs ini atau Godly.
# Semua hex di bawah ini adalah PERKIRAAN VISUAL dan ditandai sebagai perkiraan di tiap
# tempat muncul. Tidak ada nama font yang diklaim.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/20-build-in-amsterdam/prompt.md (catatan
# Fase 1 Tole) dan ~/workspace/replika-website-tole/godly-fase-0-batch2-2026-11-22.md
# (Fase 0, bagian 9).
# PENTING: entri galeri Godly tidak bisa dibuka 22 Nov 2026 (fetch timeout; Godly kini
# redirect ke Recent / recent.design), jadi tidak ada skor atau deskripsi Godly yang diklaim.
# Spesifikasi ini mengikuti LIVE SITE SAAT INI (22 Nov 2026), bukan capture galeri.
# KONFLIK SUMBER: catatan Tole (text/DOM fetch) dan Fase 0 (browser live) berbeda pada
# hero, label menu, dan urutan case — lihat section 12. Build mengikuti FASE 0
# (observasi browser live, paling baru) untuk hal-hal yang konflik.

---

## 1. IDENTITAS
- Nama situs: Alba Botanicals Co (BiA)
- URL: https://albabotanicalsco.example
- JENIS SITUS: Portfolio / company profile — agensi e-commerce / branding; Certified Shopify Plus Partner. Situs marketing/portfolio agensi; toko online yang dibangun agensi ini adalah produk klien, bukan situs ini sendiri.
- Judul halaman (title tag): homepage — tidak tercatat di kedua sumber (lihat section 12). Halaman Work: "Work | Alba Botanicals Co" (terverifikasi Fase 0).
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:44 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live homepage (bukan screenshot visual) ditambah konten terindeks pencarian (halaman case Suitsupply, artikel 10-year anniversary) dan profil Vercel / Storyblok / LBB / newswire; Fase 0 dari pembukaan live site di browser (homepage dan /cases).

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Navigasi utama adalah overlay Menu fullscreen (bukan nav bar dengan tautan terlihat) — lihat section 7.1.
- Menu overlay (terverifikasi Fase 0, browser live): Home, Work, Expertise, About, Contact, Join Us, Knowledge, Legal Notices.
  - Home: https://albabotanicalsco.example
  - Work: https://albabotanicalsco.example — PERHATIAN: /work mengembalikan 404. JANGAN bangun /work.
  - Expertise, About, Contact, Join Us, Knowledge, Legal Notices: label menu terverifikasi; URL tiap halaman TIDAK tercatat di kedua sumber (lihat section 12).
  - KONFLIK: catatan Tole menyebut menu "Explore" dengan lima item — "Our work", "Expertise", "Articles", "About us", "Contact". Build mengikuti Fase 0 (overlay fullscreen dengan delapan label di atas). Kemungkinan "Explore" adalah nama lama/versi lain dari menu yang sama; "Articles" Tole kemungkinan sama dengan "Knowledge" Fase 0 — tidak terverifikasi, lihat section 12.
- Halaman case: pola URL terverifikasi untuk satu case — /case/suitsupply-v2-2026 (Suitsupply). URL case lain TIDAK tercatat.
- Halaman login/paywall: tidak ada yang teramati — tidak ada tautan login di menu atau footer yang tercatat.
- Urutan replikasi (per Fase 0): homepage, Work (/cases), Expertise/About. Pada pass ini yang dibangun: homepage (index.html), Work (cases.html), Expertise (expertise.html — kerangka), About (about.html — kerangka). Contact, Join Us, Knowledge, Legal Notices TIDAK dibangun sebagai halaman pada pass ini (isi tidak tercatat; detail kontak tampil di panel menu overlay — lihat section 7.1). Halaman case individual (mis. Suitsupply) TIDAK dibangun pada pass ini meskipun sebagian isinya tercatat (lihat section 7.6 dan 12).
- Sifat konten: sebagian besar konten marketing/portfolio STATIS. Elemen interaktif yang teramati: tombol video "Play showreel" (tidak terputar saat Fase 0 — lihat section 8), overlay Menu fullscreen, banner persetujuan cookie (ditolak/Deny saat Fase 0). Tidak ada harga live, stok, atau feed dinamis yang teramati. Video: tombol "Play showreel" mengindikasikan video showreel, tetapi tidak ada video yang terlihat diputar saat observasi. Tidak ada audio, peta, atau konten 3D yang teramati. Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa. Tema: terang (putih) — tidak ada toggle gelap/terang yang teramati.

## 3. PALET WARNA (semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet)
- Latar halaman: putih / sangat terang (perkiraan visual #ffffff) — tema terang.
- Teks utama: hitam pekat / near-black (perkiraan visual #111111) untuk judul dan teks isi.
- Teks sekunder/deskripsi: abu-abu muted (perkiraan visual #666666) untuk deskripsi case dan label sekunder.
- Garis pemisah: abu sangat terang (perkiraan visual #e5e5e5) — bila ada.
- Warna pada halaman datang dari imagery case itu sendiri (fashion, eyewear, outdoor, furniture, fotografi), bukan dari warna antarmuka. TIDAK ADA warna aksen merek yang diklaim — jangan tambah warna aksen.
- Tidak ada warna lain yang diklaim; tidak ada gradien yang tercatat.

## 4. TIPOGRAFI
- Satu keluarga sans-serif netral yang bersih di seluruh situs. TIDAK ADA nama font yang dipublikasikan situs ini atau Godly — jangan karang nama font; di replika dipakai system sans stack.
- Hero: satu kalimat pernyataan besar (display besar, huruf kapital semua — lihat section 7.2).
- Judul case: medium weight (teramati), dengan satu baris deskripsi pendek di bawahnya.
- Label section: kecil dan uppercase (mis. "Our work").
- Berat font: jangan ditebak melebihi yang teramati — judul case "medium (teramati)", hero display besar. Jangan dibuat extra-bold.
- Radius sudut: tidak tercatat — jangan diasumsikan membulat; replika memakai sudut tajam (0) sebagai pendekatan netral, lihat section 12. Bayangan: tidak tercatat.

## 5. LAYOUT UMUM
- Full-width / container lebar dengan padding sisi; grid case image-led yang padat.
- Homepage didominasi daftar/grid kerja (34 case), bukan oleh nav — nav tersembunyi di balik overlay Menu.
- Konsistensi: satu format kartu case yang berulang (gambar + judul + satu baris deskripsi); satu bahasa tipografi; antarmuka minimal dan terang di sekitar grid.
- Jarak antar-section dan lebar maksimum persis TIDAK tercatat — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; urutan relatif bagian yang hanya ada di satu sumber dicatat di section 12:
1. Header (wordmark + tombol Menu)
2. Hero — area gambar cases-grid + heading "WE BUILD BRANDS & DIGITAL FLAGSHIP STORES" + subhead + tombol "Play showreel"
3. Statement — "By combining strategy, design and technology, we build digital flagship stores that go beyond logic & redefine conversion." + "We believe buying decisions are driven by emotion." (posisi relatif terhadap hero TIDAK terverifikasi — lihat section 12)
4. Our work — heading "Our work" + grid 34 case
5. (Tidak ada footer konvensional yang tercatat — detail kontak dan tautan ada di panel menu overlay, lihat section 7.1 dan 12)
Halaman Work (/cases): judul halaman "Work | Alba Botanicals Co"; TANPA teks H1 di DOM (terverifikasi Fase 0); daftar case (urutan 4 pertama terverifikasi Fase 0 — lihat section 7.5).
Halaman Expertise: isi TIDAK tercatat kecuali panel menu "10+ YEARS OF BUILDING E-COM SOLUTIONS" (lihat section 7.7).
Halaman About: isi TIDAK tercatat kecuali panel menu "We build brands & digital flagship stores that are driven by emotion & built on logic." (lihat section 7.8).

## 7. PER SECTION
### 7.1 Header / menu overlay
- Header: wordmark "Alba Botanicals Co" (teks; bentuk logo persis — wordmark vs mark — TIDAK tercatat, lihat section 12) + tombol bundar "Menu" fixed di tengah bawah.
- Menu (terverifikasi observasi live 23 Nov 2026): panel hitam slide-up dari bawah — tile HOME / WORK / EXPERTISE / ABOUT / CONTACT / JOIN US / KNOWLEDGE. Catatan Fase 0 (overlay fullscreen 8 tautan + panel) BERTENTANGAN dengan observasi live — lihat §12; isi panel Fase 0 di bawah ini dicatat sebagai arsip Fase 0, bukan bentuk live saat ini.
- Panel di dalam overlay (terverifikasi Fase 0, teks persis):
  - EXPERTISE: "10+ YEARS OF BUILDING E-COM SOLUTIONS"
  - ABOUT: "We build brands & digital flagship stores that are driven by emotion & built on logic."
  - CONTACT: heading "Get in touch"; WRITE US hello@albabotanicalsco.example; CALL US +31 (0)20 223 58 99; VISIT US Herengracht 280, 1016 BX Alba Botanicals Co; FOLLOW US Instagram, Facebook, Twitter, LinkedIn.
  - JOIN US: "We are always on the lookout for new team members"
  - LEGAL NOTICES (label saja; isi tidak tercatat)
  - FOLLOW US: Instagram, LinkedIn (juga tercantum di panel CONTACT dengan Twitter dan Facebook — lihat section 12)
- KONFLIK: catatan Tole menyebut menu "Explore" dengan item "Our work", "Expertise", "Articles", "About us", "Contact" — build mengikuti Fase 0 (delapan label overlay).
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang di header.

### 7.2 Hero (homepage)
- Area gambar: "Cases grid" image area (gambar fashion — isi foto persis tidak terverifikasi dari text fetch; gambar berhak cipta, diganti stand-in di replika).
- Heading (verbatim, mengikuti Fase 0 — observasi browser live): "WE BUILD BRANDS & DIGITAL FLAGSHIP STORES"
- Subhead (verbatim, Fase 0): "We shape the future of commerce by delivering cohesive & captivating omnichannel experiences that connect to convert."
- Tombol video: "Play showreel" — tombol ini TIDAK terputar saat Fase 0; di replika ditampilkan sebagai penanda/tombol non-fungsional (lihat section 8).
- KONFLIK HERO: catatan Tole (text/DOM fetch) menempatkan dua kalimat berikut sebagai hero statement: "By combining strategy, design and technology, we build digital flagship stores that go beyond logic & redefine conversion." dan "We believe buying decisions are driven by emotion." Fase 0 (browser live) mengamati heading hero yang berbeda ("WE BUILD BRANDS & DIGITAL FLAGSHIP STORES" + subhead di atas). Build mengikuti Fase 0 untuk hero; kedua kalimat Tole ditempatkan sebagai section Statement terpisah setelah hero (section 7.3) — posisinya tidak terverifikasi, lihat section 12.
- TIDAK ADA tombol CTA lain di hero yang tercatat.

### 7.3 Statement (homepage)
- Kalimat 1 (verbatim, catatan Tole): "By combining strategy, design and technology, we build digital flagship stores that go beyond logic & redefine conversion."
- Kalimat 2 (verbatim, catatan Tole): "We believe buying decisions are driven by emotion."
- Posisi section ini relatif terhadap hero dan grid "Our work" TIDAK terverifikasi (Tole menempatkannya di hero; Fase 0 mengamati hero yang berbeda) — lihat section 12.

### 7.4 Our work (homepage) — grid 34 case
- Heading (verbatim): "Our work"
- Pola kartu (berulang 34×): area gambar + judul case + satu baris deskripsi. Judul dan deskripsi persis seperti di bawah (verbatim dari text/DOM fetch Tole, 22 Nov 2026):
  1. "Suitsupply — Creative partnership since 2018"
  2. "Vitra — Designing & engineering an immersive gift finder"
  3. "Dr. Martens — Connected commerce experience for a global icon"
  4. "Polaroid — Rebuilding Polaroid's digital flagship with headless Shopify"
  5. "Roger Vivier — Parisian Luxury meets digital elegance"
  6. "Bloom & Wolf — Rebranding, content creation and a scalable e-commerce solution"
  7. "Alpine — Renewed identity, packaging and digital flagship store"
  8. "XBIONIC Terraskin — Launching the first trail running footwear system"
  9. "Just Brands — Three brands, one shopping experience."
  10. "AKRIS — Meticulous redesign & development of a sensual minimalist fashion house"
  11. "Adidas — Design system to unify all digital touchpoints"
  12. "Polaroid I-2 — Shoppable campaign site to launch the premium I–2 camera"
  13. "ARK8 — Digital flagship store for a luxury streetwear brand"
  14. "X-BIONIC — Science-based sportswear"
  15. "KLABU — Building an expressive platform that embodies an unbeatable spirit"
  16. "The Balvenie — A digital journey"
  17. "Ace & Tate — Envisioning the omnichannel future of eyewear"
  18. "Mammut — Moved by mountains"
  19. "Bézier — Envisioning a futurist identity & flagship store for a pioneering type foundry"
  20. "Land of Ride — Unfold the world of adventures"
  21. "Koleksiyon — A digital platform inspired by life"
  22. "Foam Museum — Cultural platform all about photography"
  23. "Rocycle Studios — Kinetic branding & platform"
  24. "Secrid — A better world starts in your pocket"
  25. "Studio Job — Digital art piece for an artist"
  26. "Expedition Baikal — Shoppable expedition"
  27. "Foam Talent 2020 — An exhibition without walls"
  28. "Foam Talent 2021 — A digital exhibition celebrating emotional browsing"
  29. "Stellar development — Developing destinations"
  30. "Powerhouse Company — Giving meaning to space"
  31. "Abel vita odor — Sparking all senses but smell"
  32. "Moooi — Multi-sensory flagship store"
  33. "Vitra — Office chair finder"
  34. "Mollie — Grow your way"
- Catatan: "Vitra" muncul dua kali dengan deskripsi berbeda (no. 2 dan no. 33) — keduanya dipertahankan apa adanya, jangan digabung atau "diperbaiki".
- Isi foto tiap kartu TIDAK terverifikasi (hanya nama file dari text fetch) — gambar diganti stand-in di replika dan dicatat sebagai perbedaan.
- Tidak ada filter/sort/pagination pada grid yang tercatat — jangan ditambahkan (lihat section 11).

### 7.5 Halaman Work (/cases)
- Judul halaman (title tag, terverifikasi Fase 0): "Work | Alba Botanicals Co"
- TANPA teks H1 di DOM (terverifikasi Fase 0).
- Case pertama yang teramati di /cases (Fase 0, urutan seperti ditampilkan):
  - "DR. MARTENS · Connected commerce experience for a global icon"
  - "SUITSUPPLY · Creative partnership since 2018"
  - "VITRA · Designing & engineering an immersive gift finder"
  - "POLAROID · Rebuilding Polaroid's digital flagship with headless Shopify"
- KONFLIK URUTAN: urutan 4 pertama di /cases menurut Fase 0 (Dr. Martens dulu) berbeda dengan urutan daftar homepage menurut Tole (Suitsupply dulu). Build: halaman /cases mengikuti urutan Fase 0 untuk 4 pertama, lalu sisa 30 case mengikuti urutan Tole (tanpa duplikasi). Apakah /cases menampilkan seluruh 34 case atau hanya sebagian — TIDAK terverifikasi (Fase 0 hanya mencatat 4 pertama) — lihat section 12.
- Isi lain halaman /cases (intro, teks tambahan, footer) TIDAK tercatat — lihat section 12.

### 7.6 Halaman case Suitsupply (/case/suitsupply-v2-2026) — TERCATAT, TIDAK DIBANGUN pada pass ini
- Judul halaman: "Suitsupply | Digital Flagship Store & E-Commerce Design — Alba Botanicals Co"
- Label: "Creative Partnership"
- Copy (verbatim):
  - "Suitsupply was founded in 2000 as one of the first omnichannel brands in the world. Since 2018, Alba Botanicals Co, powered by Front Row, has operated as their global creative lead. Through an ongoing partnership with their internal teams, we ensure all touchpoints are constantly aligned with their brand promise: 'Don't just fit in, find your own perfect fit'."
  - "Suitsupply provides a radical personal customer approach and brand experience through its 100+ stores worldwide and digital services. It's our job to bridge the gap between their on and offline touchpoints."
- CTA: "VISIT PLATFORM" dan "GET IN TOUCH".
- Services delivered — Branding: "Digital design systems", "Art direction", "Brand guidelines", "Content production", "UI & UX design", "Multi-sensory design". E-commerce: "Wireframing & prototyping", "Front-end development", "Next-Gen technologies", "User analysis & A/B testing", "Scalable solutions".
- Chapters (verbatim):
  - "DIGITAL REBRANDING — We established a global digital rebranding that turned suitsupply.com into a digital flagship store."
  - "New Content Direction — We established a new content direction for Suitsupply, elevating brand storytelling while defining a more distinctive, ownable presence across channels."
  - "Scalable design system — From platform and CRM to storefront, we built scalable design systems for Suitsupply that connected digital, retail, and content experiences into one unified commerce ecosystem."
  - Custom Made configurator "that works seamlessly across categories, online and in-store — now enhanced with AI-powered garment previews."
- Halaman ini TIDAK dibangun pada pass ini (scope: homepage, /cases, Expertise/About) — isinya dicatat di sini supaya bisa dibangun pada pass berikut.

### 7.7 Halaman Expertise — kerangka
- Satu-satunya teks yang tercatat: panel menu "10+ YEARS OF BUILDING E-COM SOLUTIONS" (Fase 0).
- Isi halaman Expertise TIDAK tercatat — dibangun sebagai kerangka dengan teks panel tersebut + penanda.

### 7.8 Halaman About — kerangka
- Satu-satunya teks yang tercatat: panel menu "We build brands & digital flagship stores that are driven by emotion & built on logic." (Fase 0).
- Isi halaman About TIDAK tercatat — dibangun sebagai kerangka dengan teks panel tersebut + penanda.

### 7.9 Banner cookie
- Banner persetujuan cookie muncul saat Fase 0; persetujuan DITOLAK (Deny). Teks banner TIDAK tercatat.
- Di replika: banner ditampilkan dengan tombol "Deny" dan penanda teks (teks persis tidak tercatat — lihat section 12). Jangan tambah tombol atau teks karangan.

### 7.10 Footer
- TIDAK ADA footer konvensional yang tercatat di kedua sumber (tidak ada kolom footer, baris copyright, atau kredit yang teramati). Detail kontak dan tautan sosial hanya teramati di dalam panel menu overlay (section 7.1).
- Jangan bangun footer karangan — lihat section 11 dan 12.

## 8. KOMPONEN & INTERAKSI
- Menu: tombol bundar oranye fixed di tengah bawah ("Menu"); klik membuka panel hitam yang slide up dari bawah menutupi separuh bawah layar, berisi tile HOME / WORK / EXPERTISE / ABOUT / CONTACT / JOIN US / KNOWLEDGE; tombol berubah biru bertuliskan "Close"; klik Close mengembalikan hero + tombol oranye; di /cases tombol berwarna cokelat/tan (warna beradaptasi dengan section). Terverifikasi observasi live 23 Nov 2026 (§8A baris 5). Catatan Fase 0 (overlay fullscreen 8 tautan + panel) BERTENTANGAN dengan observasi live — lihat §12; build mengikuti Fase 0 dan belum diperbaiki.
- Tombol "Play showreel": teramati sebagai tombol video; TIDAK terputar saat Fase 0 (tidak ada video yang terlihat diputar). Observasi live 23 Nov 2026: kontrol ada di halaman tapi tidak terlihat di tampilan hero mana pun yang dicapai, jadi tidak diklik (§8A baris 7). Di replika ditampilkan sebagai tombol/penanda non-fungsional — JANGAN dibuat memutar video karangan.
- Kartu case: format berulang gambar + judul + deskripsi. Hover state (terverifikasi live 23 Nov 2026, §8A baris 14): TIDAK ADA perubahan saat hover pada tile /cases (gambar tidak zoom/swap/overlay; caption sudah terlihat sebelum hover; hanya pointer berubah). Perilaku klik: di replika kartu ditampilkan sebagai tautan ke halaman case (href "#" untuk case yang halamannya tidak dibangun; Suitsupply memakai href ke halaman case yang belum dibangun — lihat laporan verifikasi).
- Banner cookie: muncul dengan opsi penolakan (Deny) — teks persis tidak tercatat.
- Animasi (terverifikasi observasi live 23 Nov 2026, §8A): load wipe hitam (panel headline putih mengembang/slide kiri ke ~50% lebar), hero slideshow scroll-driven (1 case per scroll step, headline kanan fixed, handover ke /cases setelah sequence selesai), menu panel bawah slide-up. Custom cursor: TIDAK terverifikasi (perlu observasi ulang). Jangan tambahkan animasi di luar yang terverifikasi.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 6 gerakan. Belum teramati: 8 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Case cards zoom gambar + lift saat hover | hover | Kartu case membesarkan gambar sedikit dan terangkat saat hover; hover/klik tidak terverifikasi | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Filter chips animasikan reflow grid | klik | Chip filter menganimasikan penataan ulang grid dengan halus; grid aslinya tanpa filter | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Hero statement reveal saat scroll | scroll | Statement hero muncul saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Featured case chapters reveal satu per satu saat scroll | scroll | Chapter case unggulan muncul satu per satu saat visitor scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Menu panel bawah (tombol bundar) | klik tombol bundar "Menu" (tengah bawah) | Panel hitam slide up dari bawah menutupi separuh bawah layar, dengan tile HOME / WORK / EXPERTISE / ABOUT / CONTACT / JOIN US / KNOWLEDGE; tombol berubah biru bertuliskan "Close"; klik Close mengembalikan hero + tombol oranye; di /cases tombol berwarna cokelat/tan (warna beradaptasi dengan section). Bentuk ini berbeda dari overlay fullscreen 8 tautan + panel yang dicatat Fase 0 — lihat §12 | tidak tercatat (durasi/easing perlu DevTools di Chrome Jo) | Terverifikasi (Fase 2 live 23 Nov 2026; konflik bentuk vs Fase 0, lihat §12) |
| 6 | Toggle gelap/terang | klik | Tidak ada toggle gelap/terang; tema terang (putih) | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 7 | Tombol "Play showreel" | klik | Kontrol ada di halaman tapi tidak terlihat di tampilan hero mana pun yang dicapai, jadi tidak diklik dan gerakannya tidak teramati (Fase 2, 23 Nov 2026); tidak terputar saat Fase 0, video apa yang diputar tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: temukan kontrol "Play showreel" di tampilan hero, klik, catat video yang diputar dan kontrolnya |
| 8 | Custom cursor | mouse | Perilaku custom cursor tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: gerakkan kursor di homepage, catat apakah ada kursor kustom |
| 9 | Load wipe | load | First paint hampir seluruhnya hitam ("BiA. FRONT ROW" kiri atas + strip putih ~10% di tepi kanan); panel headline putih lalu mengembang/slide kiri ke ~50% lebar dan separuh kiri menampilkan kolase Adidas/Y-3 | Selesai dalam beberapa detik; durasi persis tidak diukur; easing tidak tercatat (perlu DevTools di Chrome Jo) | Terverifikasi (Fase 2 live 23 Nov 2026) |
| 10 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header |
| 11 | Hover state kartu case | hover | Hover state kartu case tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover kartu case dan catat perubahannya |
| 12 | Scroll-driven hero slideshow | scroll (tiap scroll step) | Tiap scroll step memajukan kolase kiri ke case berikutnya sementara headline kanan tetap fixed: Adidas/Y-3 → pelari di tangga → kursi Vitra (kartu slider "Your height") → kamera Polaroid I-2 dengan rainbow light beam (kolase lalu pan vertikal di dalam panel) → pegunungan Mammut → close-up jaket Mammut; dark band mengintip di atas/bawah hero antar step; halaman tidak meninggalkan hero sampai sequence selesai | 1 case per scroll step, tanpa durasi waktu; slide berubah per scroll, bukan per jam, sejauh teramati; easing tidak tercatat (perlu DevTools di Chrome Jo) | Terverifikasi (Fase 2 live 23 Nov 2026) |
| 13 | Page transition hero → Work (/cases) | scroll melewati akhir sequence hero | Homepage menyerahkan ke /cases ("Work | Alba Botanicals Co"): masonry grid 4 kolom bertangga (Suitsupply, Roger Vivier, Just Brands, ARK8, Ace & Tate, Koleksiyon, Studio Job banana di atas kuning, Vitra, Bloom & Wolf, Akris, X-Bionic, Mammut, Foam Museum, Expedition Baikal, dll.); tidak ada frame transisi yang tertangkap | tidak tercatat | Terverifikasi (Fase 2 live 23 Nov 2026) |
| 14 | Hover tile /cases (Studio Job banana) | hover | Tidak ada perubahan terlihat: gambar banana kuning tidak zoom, swap, atau mendapat overlay; caption ("STUDIO JOB · Digital art piece for an artist") sudah terlihat di bawah gambar sebelum hover; hanya pointer yang berubah | — | Terverifikasi — tidak ada gerakan (Fase 2 live 23 Nov 2026) |

- State komponen: empty/no-data, loading, error, hover sistematis — TIDAK tercatat. Filter/sort/search, pagination, "load more", infinite scroll — TIDAK tercatat (tidak ada).
- "Cases grid mobile" asset disebut dalam catatan Tole (menandakan ada perlakuan mobile) tetapi rendering-nya TIDAK terverifikasi — lihat section 10.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya alur: navigasi — buka Menu (panel bawah) → pilih halaman; klik kartu case → halaman case; "GET IN TOUCH" → kontak (halaman Contact tidak dibangun pada pass ini).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Satu petunjuk: halaman yang di-fetch Tole mereferensikan asset "Cases grid mobile", yang menandakan ada grid mobile terpisah — rendering-nya tidak terverifikasi.
- Replika memakai fallback responsif dasar (grid menumpuk satu kolom di layar kecil) — ini ASUMSI, bukan hasil observasi; dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada tombol CTA di hero selain "Play showreel" (tidak ada tombol "GET IN TOUCH" atau sejenis di hero yang tercatat).
- Tidak ada services list / daftar layanan di homepage.
- Tidak ada filter chips pada grid case (All / Fashion / Eyewear / dst. — itu rekomendasi audit format lama Tole, BUKAN situs asli).
- Tidak ada section testimoni di homepage (terkonfirmasi Fase 0: "Tidak ada testimonial").
- Tidak ada section Studio/tim di homepage.
- Tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, atau newsletter signup yang teramati.
- Tidak ada footer konvensional (kolom footer / baris copyright) yang tercatat.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada video yang terputar, audio, peta, atau penampil 3D yang teramati.
- Tidak ada halaman /work — URL itu mengembalikan 404; JANGAN dibangun.
- Catatan format lama Tole (bagian "IMPROVEMENT RECOMMENDATIONS" dan "GENERATION PROMPT" di prompt.md-nya) merekomendasikan MENAMBAH: satu services line di bawah hero, filter chips pada grid, featured case Suitsupply di homepage, dan section Studio dengan fakta perusahaan. Itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menambahkan satu pun dari keempat hal itu. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.
- Catatan format lama Tole juga merekomendasikan membangun situs ini sebagai "one single-page site" — SALAH: situs aslinya multi-page (Fase 0). Replika dibangun multi-page.

## 12. YANG BELUM PASTI
- KONFLIK HERO (Tole vs Fase 0): Tole (text/DOM fetch) menempatkan "By combining strategy, design and technology, we build digital flagship stores that go beyond logic & redefine conversion." + "We believe buying decisions are driven by emotion." sebagai hero statement. Fase 0 (browser live) mengamati hero "WE BUILD BRANDS & DIGITAL FLAGSHIP STORES" + subhead "We shape the future of commerce by delivering cohesive & captivating omnichannel experiences that connect to convert." Build mengikuti Fase 0 untuk hero; kedua kalimat Tole ditempatkan sebagai section Statement terpisah — posisi sebenarnya (apakah kedua kalimat itu ada di hero, di bawah hero, atau di section lain) TIDAK terverifikasi; perlu observasi ulang live.
- KONFLIK MENU (Tole vs Fase 0): Tole menyebut menu "Explore" (Our work, Expertise, Articles, About us, Contact); Fase 0 mengamati overlay fullscreen (Home, Work, Expertise, About, Contact, Join Us, Knowledge, Legal Notices). Build mengikuti Fase 0. Apakah "Articles" = "Knowledge", dan apakah menu "Explore" adalah nama lama — tidak terverifikasi.
- KONFLIK MENU — BENTUK (Fase 0 vs Fase 2 live 23 Nov 2026): Fase 0 mengamati overlay Menu fullscreen (8 tautan + panel EXPERTISE / ABOUT / CONTACT / JOIN US / LEGAL NOTICES / FOLLOW US). Fase 2 live mengamati tombol bundar oranye fixed di tengah bawah yang membuka panel hitam slide up dari bawah menutupi separuh bawah layar (tile HOME / WORK / EXPERTISE / ABOUT / CONTACT / JOIN US / KNOWLEDGE); tombol berubah biru bertuliskan "Close"; di halaman /cases tombol berwarna cokelat/tan (warna beradaptasi dengan section). Apakah panel bawah Fase 2 adalah overlay yang sama dalam keadaan berbeda, atau menu berubah sejak Fase 0 — tidak terverifikasi; perlu observasi ulang (klik Menu, amati apakah panel bisa meluas dan apakah panel kontak tampil).
- KONFLIK HERO — STRUKTUR (Fase 2 live 23 Nov 2026): hero live adalah slideshow scroll-driven — kolase kiri maju 1 case per scroll step sementara headline kanan tetap fixed, lalu scroll menyerahkan ke /cases; daftar "Our work" dan kedua kalimat statement Tole tidak pernah dicapai secara visual karena hero mengonsumsi scroll. Posisi kedua kalimat statement ("By combining strategy…" / "We believe buying decisions…") tetap tidak terverifikasi — tidak terlihat di tampilan hero mana pun.
- Durasi/easing load wipe, slide hero, dan menu panel tidak tercatat (perlu DevTools di Chrome Jo). Timing autoplay hero: slide berubah per scroll, bukan per jam, sejauh teramati.
- KONFLIK URUTAN CASE: daftar homepage Tole dimulai Suitsupply, Vitra, Dr. Martens, Polaroid; 4 pertama /cases menurut Fase 0 dimulai Dr. Martens, Suitsupply, Vitra, Polaroid. Build: homepage mengikuti urutan Tole; /cases mengikuti urutan Fase 0 untuk 4 pertama. Apakah /cases menampilkan seluruh 34 case — tidak terverifikasi (Fase 0 hanya mencatat 4 pertama).
- FOLLOW US: panel CONTACT Fase 0 mencantumkan Instagram, Facebook, Twitter, LinkedIn; baris FOLLOW US terpisah hanya mencantumkan Instagram, LinkedIn. Apakah keduanya panel yang sama atau berbeda — tidak terverifikasi; replika menampilkan keduanya seperti tercatat.
- Bentuk logo/wordmark header (wordmark teks vs mark grafis) — tidak tercatat; replika memakai teks "Alba Botanicals Co".
- Judul halaman (title tag) homepage — tidak tercatat.
- URL halaman Expertise, About, Contact, Join Us, Knowledge, Legal Notices — tidak tercatat (hanya label menu).
- Isi halaman Expertise, About, Contact, Join Us, Knowledge, Legal Notices — tidak tercatat (Expertise/About dibangun sebagai kerangka; sisanya tidak dibangun).
- Isi lain halaman /cases selain 4 case pertama (intro, teks tambahan, footer) — tidak tercatat.
- Teks banner cookie persis — tidak tercatat (hanya aksi Deny yang teramati).
- Perilaku header saat scroll; durasi/easing animasi buka/tutup Menu (gerak slide-up panel bawah terverifikasi Fase 2, lihat §8A baris 5); hover state kartu case homepage (hover tile /cases terverifikasi Fase 2: tidak ada gerakan, lihat §8A baris 14); perilaku klik "Play showreel" (video apa yang diputar) — tidak tercatat.
- Isi foto tiap kartu case dan foto hero — tidak terverifikasi (hanya nama file dari text fetch); gambar diganti stand-in.
- Fakta perusahaan dari artikel 10-year anniversary dan profil pihak ketiga (didirikan Tim Weers dan Daan Klaver "in a humble attic"; 10-year anniversary September 2023; "over 140 international awards, including Webbys, Lovies, and Awwwards"; "Four-time consecutive winner of Awwwards' E-Commerce Site of the Year"; "53 team members across 21 nationalities" (2023); Vercel menyebut "30+ passionate builders"; akuisisi Front Row 16 May 2025; ethos "We build. We lead. We care. We never stop.") — berasal dari artikel/profil, BUKAN dari teks homepage; dicatat di sini saja, TIDAK dibangun ke halaman mana pun pada pass ini.
- Halaman case lain selain Suitsupply (33 case) — isi halaman individualnya tidak tercatat; hanya judul + deskripsi satu baris dari daftar kerja.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Semua nilai hex: perkiraan visual, bukan nilai dari stylesheet. Tidak ada nama font yang dipublikasikan.
- Radius sudut, bayangan, lebar maksimum, padding sisi, jarak antar-section — tidak tercatat.
- Layout tablet/mobile: belum terverifikasi (hanya ada petunjuk asset "Cases grid mobile").
- Foto/gambar berhak cipta: tidak bisa disalin mentah — replika memakai stand-in gradien berlabel, dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Detail halaman Godly tidak bisa dibuka 22 Nov 2026 (fetch timeout; Godly redirect ke Recent) — tidak ada skor/deskripsi Godly yang diklaim.
