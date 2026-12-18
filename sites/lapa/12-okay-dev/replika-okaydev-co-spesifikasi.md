# SPESIFIKASI REPLIKA — Elena Vance Press
# URL: https://elenavancepress.example
# JENIS SITUS: Community / social (juga direktori/marketplace untuk web dev & desainer kreatif)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: design-prompts/lapa-research-2-2026-11-22.md §2 "Elena Vance Press" (observasi live
# 22 Nov 2026 — SATU-SATUNYA sumber fakta observasi) + replika-website/
# lapa-fase-0-batch2-2026-11-22.md §2 "Elena Vance Press" (jenis situs, peta situs, sifat konten)

---

## 1. IDENTITAS
- Nama situs: Elena Vance Press
- URL: https://elenavancepress.example
- Gallery: https://elenavancepress.example
- JENIS SITUS: Community / social — komunitas untuk creative web developers & designers; juga direktori/marketplace untuk web dev & desainer kreatif (menurut Fase 0). Bukan toko online, bukan blog murni, bukan SaaS/dashboard, bukan portofolio.
- Gallery — Categories: Community, Social Media, Creative. Colors: Green, Purple, Black. Typefaces listed: heavy display sans, geometric sans, mono sans. Collections: Mono, Heavy. Published: 2026. Author listed: Holt & Vane Co. Gallery tabs: Home, Gallery, Directory, Articles, Jobs, Pricing, OG Image.
- Deskripsi (Gallery, verbatim): "A friendly space where creative web developers, designers and studios post work, connect with peers, get feedback and grow their careers."
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page).
- Nav footer/utama (menurut Fase 0): Home, Social, Gallery, Directory, Articles, Jobs, Pricing.
- Sekunder (menurut Fase 0 — TIDAK terverifikasi di research file, lihat §12): About, FAQs, Brand, Contact, Login, Sign up, Newsletter.
- Legal (menurut Fase 0 — TIDAK terverifikasi penuh di research file, lihat §12): Terms, Privacy, Cookies, Refunds, Affiliates. Footer yang teramati di research file hanya mencantumkan "Privacy Policy" dan "Terms of Service" di kolom Legal.
- Hirarki: Home → Social / Gallery / Directory / Articles / Jobs / Pricing.
- Halaman utama yang ditiru dulu (menurut Fase 0): Homepage + Pricing (Free / PRO $9/mo / Lifetime $249 / Business $18/mo, tampil di homepage) + Directory/Gallery.
- Halaman yang dibangun di replika ini: index.html (Homepage), pricing.html (Pricing), directory.html (Directory).
- Halaman di balik login/paywall: Login / Sign up; membership PRO dan Business berbayar. Isi di balik login/paywall TIDAK dibangun — hanya dicatat sebagai batasan (lihat §12).
- Sifat konten: DINAMIS — feed anggota live, galeri, dan direktori (anggota, artikel, pekerjaan). Dua video demo produk di homepage. Tanpa audio, peta, atau 3D. Inggris saja; hijau/putih terang, mode terang saja; tanpa toggle dark mode.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: hijau lime terang ~#C6F135–#D4F542 (perkiraan) dengan grid samar
- Teks utama: hitam ~#000000–#111111 (perkiraan)
- Tombol: hitam ~#000000 (perkiraan) dengan teks putih; tombol sekunder putih
- Nav: pill putih ~#FFFFFF (perkiraan)
- Logo: kuning ~#FFD400–#F5C518 (perkiraan) dan hitam
- Kartu: putih ~#FFFFFF (perkiraan)
- Ikon sosial: kecil, multicolour (warna persis tiap ikon tidak tercatat)
- Gallery mencantumkan warna: Green, Purple, Black. Ungu (Purple) TIDAK teramati di capture live yang dicatat di research file — lihat §12.
- Tidak ada kode hex di research file ("No hex codes") — semua hex di atas adalah perkiraan visual.

## 4. TIPOGRAFI
- Display: sans-serif sangat besar, heavy, tight (rapat), hitam — dipakai untuk headline hero "Elena Vance Press®" dan "YOUR NEXT DEV FRIEND IS ONE POST AWAY."
- Label: sans-serif kecil, huruf kapital semua (uppercase) — dipakai untuk judul section ("WHAT'S NEW?", "FROM THE COMMUNITY", "MAKE IT YOURS", "SEE WHAT'S HAPPENING", "TALK TO US", "PRICING", "WHAT PEOPLE SAY", "FAQ").
- Body: sans-serif regular — dipakai untuk subcopy dan isi kartu.
- Label mono: gaya monospace untuk label kecil di beberapa tempat.
- Typeface menurut Gallery: heavy display sans, geometric sans, mono sans. TIDAK ADA nama font yang dipublikasikan di situs live yang teramati — jangan karang nama font lain; pakai sans-serif heavy + monospace yang mirip.
- Berat font: display heavy (teramati); jangan diubah menjadi extra-bold/black yang memecah kata.
- Radius sudut: besar/membulat — pill nav membulat, tombol membulat, kartu membulat (teramati: "white rounded pill", tombol dan kartu membulat). Nilai radius persis tidak tercatat.
- Bayangan: tidak tercatat; jangan ditambah bayangan berat yang tidak teramati.

## 5. LAYOUT UMUM
- Latar hijau lime terang full-bleed dengan grid samar di seluruh halaman.
- Header: satu pill putih membulat berisi logo "Elena Vance Press®" kuning-hitam. Di hero yang tercapture, TIDAK ADA nav links yang terlihat di samping logo — hanya logo pill.
- Konten homepage tersusun vertikal dari atas ke bawah (lihat §6); kartu-kartu putih di atas latar lime.
- Lebar maksimum container, padding sisi, dan jarak antar-section persis TIDAK tercatat — pakai pendekatan yang paling dekat dengan capture (container lebar dengan padding sisi sedang), dan catat di §12.
- Garis pemisah: tidak tercatat secara spesifik.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header — pill putih berisi logo "Elena Vance Press®" (tanpa nav links yang terlihat)
2. Hero — headline "Elena Vance Press®" + "YOUR NEXT DEV FRIEND IS ONE POST AWAY." + subcopy + 2 tombol
3. Stats row — "10,000+ members", "5,000+ companies", "2,000+ jobs", "500+ articles" + "View directory →" + "Post a job →"
4. "WHAT'S NEW?" — 4 kartu
5. "FROM THE COMMUNITY" — kartu foto/teks (kutipan Milo)
6. "MAKE IT YOURS" — teks + tombol + video (playback tidak terverifikasi)
7. "SEE WHAT'S HAPPENING" — teks + tombol + video (playback tidak terverifikasi)
8. "TALK TO US" — teks + tombol
9. "PRICING" — teks + 4 paket (Free / PRO / Lifetime / Business)
10. "WHAT PEOPLE SAY" — testimonial tabs (5 tab)
11. "FAQ" — 6 pertanyaan (collapsed)
12. Footer — 4 kolom + baris copyright
Halaman Pricing (pricing.html): header + "PRICING" + "Choose the plan that's right for you." + 4 paket yang sama seperti di homepage + footer. (Isi paket sama persis dengan yang tampil di homepage; halaman Pricing terpisah dicapai dari nav/footer "Pricing".)
Halaman Directory (directory.html): header + "Directory" + stats + area listing + footer. (Isi listing TIDAK tercatat di research file — lihat §12; halaman dibangun sebagai shell dengan penanda yang jujur.)

## 7. PER SECTION
### 7.1 Header (semua halaman)
- Satu white rounded pill berisi logo kuning-hitam "Elena Vance Press®".
- Di hero yang tercapture, TIDAK ADA nav links yang terlihat di samping logo. Footer mencantumkan: Home, Social, Gallery, Directory, Articles, Jobs, Pricing.
- TIDAK ADA di header yang teramati: tombol CTA, kolom pencarian, ikon keranjang/akun, jam live, pengalih bahasa.
- Perilaku saat scroll (fixed? menyusut? hilang?): TIDAK tercatat — lihat §12.

### 7.2 Hero
- Headline raksasa, huruf kapital semua: "Elena Vance Press®" (baris 1), lalu "YOUR NEXT DEV FRIEND IS ONE POST AWAY." (baris 2).
- Subcopy (verbatim): "A friendly space where creative web developers, designers and studios post work, connect with peers, get feedback and grow their careers."
- Tombol (2): hitam "Join Elena Vance Press →" dan putih "Browse the gallery ↗".
- Gambar latar hero: MASIH PENDING saat capture — tidak terverifikasi; jangan karang gambar hero.
- TIDAK ADA di hero: stats (stats ada di section terpisah di bawah hero), form, video player.

### 7.3 Stats row
- Empat statistik, verbatim: "10,000+ members", "5,000+ companies", "2,000+ jobs", "500+ articles".
- Dua tautan di baris yang sama: "View directory →" dan "Post a job →".
- Label/kata pengantar untuk stats (misalnya judul section): TIDAK tercatat.

### 7.4 "WHAT'S NEW?" — 4 kartu
- Judul section (verbatim): "WHAT'S NEW?"
- Kartu 1: "Founder of Elena Vance Press shares his insights on the future of web design — New member spotlight"
- Kartu 2: "From beginner to pro: How to build a portfolio that gets you hired"
- Kartu 3: "What's new in web design this week — Fresh new resources"
- Kartu 4: "Elena Vance Press is now on YouTube — Watch our latest video on how to get started with Sitebuilder"
- Gambar tiap kartu, tanggal, dan author tiap kartu: TIDAK tercatat — jangan dikarang.

### 7.5 "FROM THE COMMUNITY" — kartu foto/teks
- Judul section (verbatim): "FROM THE COMMUNITY"
- Kutipan (verbatim): "A great website is one that serves its purpose. It should be easy to use, fast, and beautiful. It's not just about the design, it's about the experience." — Milo, Founder of Elena Vance Press
- Tautan: "Read more →"
- Foto di kartu: ada (photo/text card), isinya TIDAK tercatat detailnya — pakai placeholder dan catat sebagai perbedaan.

### 7.6 "MAKE IT YOURS"
- Judul section (verbatim): "MAKE IT YOURS"
- Teks (verbatim): "Create your own profile, showcase your work, and connect with other developers."
- Tombol: "Create your profile →"
- Video: ADA di page data untuk section ini, tapi playback TIDAK terverifikasi di capture. Bangun sebagai area video placeholder; jangan karang judul/durasi video.

### 7.7 "SEE WHAT'S HAPPENING"
- Judul section (verbatim): "SEE WHAT'S HAPPENING"
- Teks (verbatim): "Stay up to date with the latest trends, resources, and jobs in the web design community."
- Tombol: "Browse the gallery →"
- Video: ADA di page data untuk section ini, tapi playback TIDAK terverifikasi di capture. Bangun sebagai area video placeholder; jangan karang judul/durasi video.

### 7.8 "TALK TO US"
- Judul section (verbatim): "TALK TO US"
- Teks (verbatim): "Have a question? Want to collaborate? We'd love to hear from you."
- Tombol: "Get in touch →"
- TIDAK ADA form kontak di section ini yang tercatat — jangan tambah form.

### 7.9 "PRICING"
- Judul section (verbatim): "PRICING"
- Teks (verbatim): "Choose the plan that's right for you."
- Paket 1 — Free: "$0" — "For individuals just getting started." Includes: Create a profile, Post work, Join the community, Access to resources. Button: "Join for free".
- Paket 2 — PRO: "$9/monthly" — "For professionals who want to stand out." Includes: Everything in Free, Featured profile, Unlimited posts, Priority support, Access to exclusive content. Button: "Go PRO".
- Paket 3 — Lifetime: "$249 one-time" — "For those who want to invest in their career." Includes: Everything in PRO, Lifetime access, No monthly fees, Exclusive badge. Button: "Get Lifetime".
- Di bawah paket: "Looking for a plan for your team or studio? Business plans start at $18/month." Button: "Contact us".
- Urutan paket: Free, PRO, Lifetime, lalu baris Business di bawah. Jangan ubah urutan.
- Harga ditulis persis: "$0", "$9/monthly", "$249 one-time", "$18/month" — jangan diubah menjadi "$9/mo" atau "$249" saja.

### 7.10 "WHAT PEOPLE SAY" — testimonial tabs (5 tab)
- Judul section (verbatim): "WHAT PEOPLE SAY"
- Model: testimonial tabs — 5 tab yang bisa diklik.
- Kutipan 1 (verbatim): "Elena Vance Press has been a game-changer for my career. I've connected with so many talented developers and designers, and I've learned so much from the community." — Sena, Web Developer
- Kutipan 2 (verbatim): "I've been a member of Elena Vance Press for over a year now, and I can't imagine my career without it. The community is so supportive and helpful, and I've learned so much from the members." — Jonah, Web Designer
- Kutipan tab 3, 4, 5: TIDAK tercatat — JANGAN dikarang. Di replika, tab 3–5 ditandai "[Testimonial not captured verbatim — see §12]".

### 7.11 "FAQ" — 6 pertanyaan (collapsed)
- Judul section (verbatim): "FAQ"
- Model: accordion — pertanyaan collapsed, jawaban TIDAK dibuka saat observasi.
- Pertanyaan (verbatim, urutan seperti tercatat):
  1. "What is Elena Vance Press?"
  2. "How do I join Elena Vance Press?"
  3. "Is Elena Vance Press free?"
  4. "What kind of content can I post on Elena Vance Press?"
  5. "How do I get featured on Elena Vance Press?"
  6. "How do I contact Elena Vance Press?"
- Jawaban: TIDAK tercatat — JANGAN dikarang. Di replika, tiap jawaban ditandai "[Answer not captured — FAQ answers were not opened during observation]".

### 7.12 Footer
- Kolom "Navigate": Home, Social, Gallery, Directory, Articles, Jobs, Pricing
- Kolom "Socials": X, Instagram, LinkedIn, YouTube, Discord
- Kolom "Contact": hello@elenavancepress.example, Discord, X, Instagram
- Kolom "Legal": Privacy Policy, Terms of Service
- Baris copyright (verbatim): "© 2026 Elena Vance Press®. All rights reserved."
- Alamat fisik, nomor telepon: TIDAK tercatat — jangan ditambah.

### 7.13 Halaman Pricing (pricing.html)
- Header pill + logo yang sama seperti homepage.
- Judul: "PRICING" + "Choose the plan that's right for you."
- Keempat paket (Free / PRO / Lifetime / Business) dengan isi yang sama persis seperti §7.9.
- Footer yang sama seperti homepage.

### 7.14 Halaman Directory (directory.html)
- Header pill + logo yang sama seperti homepage.
- Judul halaman: "Directory" (label nav).
- Stats yang sama seperti §7.3 ("10,000+ members", "5,000+ companies", "2,000+ jobs", "500+ articles") — satu-satunya angka direktori yang terverifikasi.
- Area listing: ISI LISTING TIDAK TERCATAT di research file (nama anggota, karya, filter, sort — semuanya tidak ada di catatan). Di replika, area listing ditandai "[Directory listing not captured verbatim — see §12]" — jangan karang nama anggota, karya, atau perusahaan.
- Footer yang sama seperti homepage.

## 8. KOMPONEN & INTERAKSI
- Testimonial tabs: TABS yang bisa diklik — klik tab mengganti kutipan yang tampil. BUKAN carousel otomatis, BUKAN semua kutipan tampil sekaligus.
- FAQ accordion: klik pertanyaan untuk membuka jawaban; saat observasi semua collapsed. Jawaban tidak terverifikasi — di replika, jawaban berupa penanda (lihat §7.11).
- Video sections ("MAKE IT YOURS", "SEE WHAT'S HAPPENING"): video ADA di page data, tapi playback TIDAK terverifikasi di capture. Bangun sebagai area video placeholder; jangan karang kontrol/durasi.
- Tombol: "Join Elena Vance Press →", "Browse the gallery ↗", "View directory →", "Post a job →", "Read more →", "Create your profile →", "Browse the gallery →", "Get in touch →", "Join for free", "Go PRO", "Get Lifetime", "Contact us" — semua tautan/tombol mengarah ke halaman yang sesuai di replika (Directory → directory.html, Pricing → pricing.html, Gallery → homepage gallery/WHAT'S NEW? — lihat §12).
- Animasi scroll (revisi 23 Nov 2026): scroll TERBUKTI memicu gerakan — grid galeri miring/perspektif dan teks bawah section ungu fade-in saat masuk tampilan (lihat §8A baris 6–7). Klaim lama "tidak ada animasi scrolling yang terverifikasi bergerak" DIBANTAH oleh observasi live 23 Nov 2026. Jangan tambah animasi scroll di luar yang terverifikasi itu.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 10 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Testimonial tabs | klik | Klik tab mengganti kutipan yang tampil; bukan carousel otomatis, bukan semua kutipan tampil sekaligus | tidak tercatat | Terverifikasi (sumber: riset) |
| 2 | FAQ accordion | klik | Klik pertanyaan untuk membuka jawaban; saat observasi semua collapsed; jawaban tidak terverifikasi | tidak tercatat | Terverifikasi (sumber: riset) |
| 3 | Nav links fade-in saat load | load | Pill nav putih awalnya hanya menunjukkan logo "Elena Vance Press"; link (SOCIAL, GALLERY, DIRECTORY, ARTICLES, JOBS, PRICING, SIGN UP, LOGIN) fade-in dalam ~5 detik | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 4 | Marquee bawah scroll ke kiri | auto (kontinu) | Marquee bawah "DEVELOPERS ✿ STUDIOS ✿ AGENCIES ✿ DESIGNERS ✿ DEVELOPERS ✿ …" scroll ke kiri terus-menerus; teks bergeser ke kiri di tiap screenshot 5 detik; kecepatan tidak tercatat | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 5 | Hero tiles diam saat rest | — (rest) | Tile hero (potret, "AV", "✿", "DICE", "W.I.P.") tidak bergerak dalam 10 detik saat rest; tidak ada preloader; hero termuat seketika | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 6 | Grid galeri miring/perspektif saat scroll | scroll | Scroll menampilkan grid galeri miring/perspektif (tile miring, fade gelap di tepi bawah); tidak ada section pinned atau parallax yang teramati | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 7 | Teks section ungu fade-in saat scroll | scroll | Section ungu "A social feed that doesn't manipulate you." — teks bawahnya tampak semi-transparan/fade-in saat masuk tampilan; timing reveal tidak tercatat | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 8 | Hover "CREATE A PROFILE" | hover | Hover "CREATE A PROFILE" tidak menghasilkan perubahan terlihat (pill ungu, teks putih, tidak berubah) | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026 — tidak ada perubahan terlihat) |
| 9 | Klik "VIEW GALLERY" navigasi ke /gallery | klik | Klik "VIEW GALLERY" bernavigasi seketika ke https://elenavancepress.example tidak ada transisi yang tertangkap | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 10 | Cover galeri loading lambat | load | Saat tiba di /gallery, grid galeri awalnya sebagian besar cover hitam/kosong dengan judul ("3D Portfolio", "Arago"); setelah tunggu 5 detik gambar cover termuat (mis. "CRAFT MEMORABLE EXPERIENCES.", "LOVE TO LOAFER" untuk "Dr. Loafer") — state kosong adalah loading gambar yang lambat, bukan kegagalan | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 11 | Cover video galeri (/gallery) | auto | Cover video galeri diklaim memutar (ada ikon play pada cover), tetapi 3 video di /gallery dilaporkan "Unable to play media." [disabled] dan tidak main di browser ini | tidak tercatat | TIDAK terverifikasi di observasi (23 Nov 2026) — video tidak main di browser ini, bukan "tidak ada video" |
| 12 | Pemutaran video section "MAKE IT YOURS" dan "SEE WHAT'S HAPPENING" (homepage) | auto | Video ada di page data, tapi playback tidak terverifikasi di capture; video galeri di /gallery adalah elemen berbeda (lihat baris 11) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: putar kedua video section homepage, catat isi dan kontrolnya |
| 13 | Filter/sort/search Directory | klik | Filter/sort/search untuk Directory tidak ada yang tercatat; dropdown filter/sort galeri juga tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka Directory dan galeri, catat apakah ada filter/sort/pencarian dan perilakunya |
| 14 | Hover tile galeri | hover | Efek hover pada tile galeri tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tile galeri, catat efeknya |
| 15 | "Load more projects" | klik | "Load more projects" tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: cari dan klik "Load more projects", catat perilakunya |
| 16 | Tujuan "CREATE A PROFILE" / "SIGN UP" | klik | Tujuan "CREATE A PROFILE" / "SIGN UP" tidak diklik / tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "CREATE A PROFILE" dan "SIGN UP", catat halaman tujuannya |
| 17 | Marquee profil bisnis di bawah galeri | auto (kontinu) | Marquee profil bisnis di bawah galeri tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll ke bawah galeri, catat apakah ada marquee profil bisnis dan perilakunya |
- State komponen: loading state TIDAK terverifikasi (hero background image masih pending saat capture). Empty/no-data state: tidak ada di catatan. Error state: tidak ada di catatan. Hover state: tidak diverifikasi sistematis. Filter/sort/search: tidak ada yang tercatat untuk Directory (lihat §12). Pagination/load more/infinite scroll: tidak tercatat.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang tercatat di situs ini.
- Alur yang teramati: klik tombol/tautan → navigasi antar halaman (Home, Directory, Pricing, Gallery) atau ke halaman di balik login/paywall (Login / Sign up — tidak dibangun isinya).
- Alur bergabung (Join): tombol "Join Elena Vance Press →" / "Join for free" mengarah ke Sign up — isi halaman Sign up TIDAK teramati (di balik paywall/login), jangan karang form pendaftarannya.
- Tidak ada transaksi yang diselesaikan saat observasi; jangan kirim pembayaran apa pun.

## 10. RESPONSIF
- Ukuran layar saat observasi: TIDAK tercatat di research file (tidak ada viewport yang disebutkan).
- Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop. Replika memakai fallback responsif dasar (kartu menumpuk di layar sempit) dan mencatatnya sebagai asumsi, bukan hasil observasi.
- Tidak ada menu hamburger yang teramati di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.

## 11. YANG TIDAK ADA
- Tidak ada nav links yang terlihat di hero yang tercapture (hanya logo pill) — jangan karang posisi/daftar nav di header.
- Tidak ada form apa pun yang tercatat di homepage (tidak ada form kontak di "TALK TO US", tidak ada signup newsletter, tidak ada kotak pencarian).
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama observasi.
- Tidak ada jawaban FAQ yang terbuka — hanya pertanyaan yang tercatat.
- Tidak ada kutipan testimonial tab 3–5 yang tercatat.
- Tidak ada gambar hero yang terverifikasi (background masih pending saat capture).
- Tidak ada harga selain yang di §7.9; tidak ada keranjang/checkout.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang (mode terang saja).
- Tidak ada tanggal, alamat, atau nomor telepon di footer selain yang di §7.12.

## 12. YANG BELUM PASTI
- Nav links di header: tidak terlihat di hero saat capture (hanya logo pill). Posisi, urutan, dan tampilan nav di header TIDAK teramati — jangan karang. Footer mencantumkan Home, Social, Gallery, Directory, Articles, Jobs, Pricing.
- Nav sekunder Fase 0 (About, FAQs, Brand, Contact, Login, Sign up, Newsletter) dan legal Fase 0 (Terms, Privacy, Cookies, Refunds, Affiliates): berasal dari file Fase 0, TIDAK terverifikasi di research file. Footer yang teramati hanya mencantumkan Privacy Policy dan Terms of Service di kolom Legal. Di replika, footer memakai daftar yang teramati di research file; item Fase 0 yang belum terverifikasi TIDAK ditambahkan ke footer.
- Warna ungu (Purple) yang dicantumkan Gallery: tidak teramati di capture live yang dicatat — pemakaian ungu di situs live belum pasti.
- Gambar hero: masih pending saat capture — isi/framing gambar hero belum pasti.
- Foto kartu "FROM THE COMMUNITY" dan foto/gambar kartu "WHAT'S NEW?": isi detailnya tidak tercatat.
- Dua video section ("MAKE IT YOURS", "SEE WHAT'S HAPPENING"): ada di page data tapi playback tidak terverifikasi — judul, durasi, dan isi video belum pasti.
- FAQ: jawaban tidak dibuka — isi jawaban belum pasti.
- Testimonial tabs 3–5: kutipan tidak tercatat — isi dan label tab belum pasti.
- Isi halaman Directory (listing anggota/karya, filter, sort, pagination): TIDAK tercatat sama sekali di research file — halaman Directory di replika hanya berisi judul, stats terverifikasi, dan penanda.
- Isi halaman Social, Gallery, Articles, Jobs: TIDAK tercatat di research file — halaman-halaman itu TIDAK dibangun di replika ini (hanya Homepage, Pricing, Directory sesuai penugasan).
- Perilaku header saat scroll, styling hover tautan, lebar container/padding/jarak antar-section persis: tidak tercatat.
- Layout tablet/mobile: belum terverifikasi.
- Konten dinamis: feed anggota, galeri, dan direktori adalah live di situs asli — di replika, nilainya adalah snapshot dari observasi 22 Nov 2026, bukan live.
- Halaman di balik login/paywall (Login / Sign up, membership PRO/Business): isi di dalamnya tidak bisa direplikasi — hanya tampilan luarnya (tombol/tautan menuju ke sana) yang ada di replika.
- Foto/gambar berhak cipta: tidak bisa disalin mentah — replika memakai placeholder berlabel/gradien dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Revisi 23 Nov 2026 (observasi live, Environment 2): klaim lama "tidak ada animasi scrolling yang terverifikasi bergerak" DIBANTAH — scroll menampilkan grid galeri miring/perspektif dan teks section ungu fade-in (lihat §8A baris 6–7). Nav links header kini teramati: awalnya hanya logo "Elena Vance Press", link fade-in dalam ~5 detik. Warna ungu kini teramati (section ungu "A social feed that doesn't manipulate you."). Cover video galeri (/gallery) tidak main di browser ini ("Unable to play media." ×3) meski ada ikon play — dicatat sebagai TIDAK terverifikasi, bukan "tidak ada video". Cover galeri hitam/kosong saat tiba adalah loading gambar yang lambat (termuat setelah ~5 detik), bukan kegagalan.
