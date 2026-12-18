# SPESIFIKASI REPLIKA — Henrik Solberg 14 (henriksolberg14.example)
# URL: henriksolberg14.example
# JENIS SITUS: Portofolio (studio branding, ilustrasi & sign-painting Riverton)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site + halaman galeri
# the gallery). Fase 0: 22 Nov 2026, 21:20–21:27 WIB (browser, batch the gallery 23–30).
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL untuk keperluan build,
# BUKAN nilai dari stylesheet dan BUKAN nilai yang dipublikasikan — tidak ada hex yang
# dipublikasikan untuk situs ini (catatan Tole: "no hex codes are published for this site").
# Nama typeface "Trace Grotesk" berasal dari halaman galeri the gallery (third-party
# reported), BUKAN dari situs itu sendiri dan BUKAN dari observasi visual — ditandai di
# tiap tempat muncul.
# Sumber: ~/workspace/handoff-tole-98-sites/one-page-love/28-scout-graphics/prompt.md
# (catatan Fase 1 Tole) dan
# ~/workspace/replika-website-tole/onepagelove-fase-0-batch-2026-11-22.md (Fase 0, bagian 6).
# PENTING: entri galeri the gallery mengkurasi situs ini (Published 16 Oct 2026, Updated
# 18 Oct 2026), tapi spesifikasi ini mengikuti LIVE SITE SAAT INI (22 Nov 2026).
# KONFLIK Tole-vs-Fase 0 dicatat di section 12; build mengikuti FASE 0 (observasi live
# di browser, paling baru).

---

## 1. IDENTITAS
- Nama situs: Henrik Solberg 14 (nama bisnis: Henrik Solberg 14 & Sign Co.)
- URL: henriksolberg14.example
- JENIS SITUS: Portofolio — studio branding, ilustrasi & sign-painting berbasis di Riverton. Maker: Elias Varenne (per catatan Tole). Dibangun/didesain dengan a design tool (per galeri the gallery).
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:27 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (111 baris; klaim visual diambil dari deskripsi galeri the gallery dan caption gambar di live fetch, bukan dari inspeksi visual langsung) ditambah halaman galeri the gallery; Fase 0 dari pembukaan live site di browser.

## 2. PETA SITUS
- Arsitektur: PADA DASARNYA SATU HALAMAN + halaman case study + halaman Rates. Bukan satu halaman murni, bukan situs multi-halaman besar.
- Homepage: henriksolberg14.example — portfolio studio; hero berupa gambar, tanpa H1 teks.
- Tanpa nav atas; nav bawah (Work, Info, Services, Contact) berupa anchor in-page ke section homepage yang sama.
- Header berisi toggle bahasa EN/FR (Inggris dan Prancis).
- Halaman anak:
  - Rates: henriksolberg14.example — H1 "Rates & services".
  - Case study: henriksolberg14.example (Kaleo Café & Glaces).
  - Case study lain yang TERCATAT NAMANYA SAJA (URL pola /case-studies/{slug}): grand-lodge, invest-north, wildflower-shop, sunset-bowl, community-aid, sport-hub, mont-alpin, hardware-co, harbour-myth. Isi kesembilan halaman itu TIDAK tercatat — tidak dibangun pada pass ini (lihat section 12).
- Halaman login/paywall: TIDAK ADA. Tanpa halaman login; tanpa paywall.
- Urutan replikasi (per Fase 0): homepage, Rates (/rates), lalu halaman case-study (Kaleo dulu). Pada pass ini yang dibangun: homepage (index.html) + Rates (rates.html) + case study Kaleo (kaleo.html). Sembilan case study lain tidak dibangun.
- Sifat konten: SEPENUHNYA STATIS, dipimpin gambar; tidak ada video, audio, peta, atau 3D yang teramati. Tidak ada data live (harga di halaman Rates adalah harga tercetak, snapshot observasi 22 Nov 2026). Bahasa: Inggris dan Prancis (toggle EN/FR di header). Tema: krem/off-white terang; TANPA toggle gelap/terang.
- Dialog signup newsletter ("Join the mailing list") bisa muncul menutupi homepage; dialog itu ditutup di Fase 0, tidak ada yang dikirim.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai terverifikasi)
- Canvas: warm off-white / krem terang — perkiraan visual untuk build: #f6f1e6 (PERKIRAAN, bukan nilai stylesheet; tidak ada hex yang dipublikasikan untuk situs ini).
- Teks utama: hitam / near-black — perkiraan visual untuk build: #1a1a18 (PERKIRAAN).
- Beige: tone beige lembut sebagai warna sekunder/aksen latar — perkiraan visual untuk build: #ddd2b8 (PERKIRAAN).
- Tidak ada warna aksen saturasi lain yang tercatat; tidak ada gradien yang tercatat.
- Warna-warna lain hanya muncul di dalam foto proyek (cat, jendela, kaos, kemasan) — bukan warna chrome situs.

## 4. TIPOGRAFI
- Typeface yang dipublikasikan galeri the gallery untuk situs ini: Trace Grotesk — THIRD-PARTY REPORTED (dari the gallery, bukan dari situs itu sendiri, bukan dari observasi visual). Di build dipakai sebagai nama pertama font stack dengan fallback grotesque sistem.
- Signature-style lettering (huruf tangan) dipakai sebagai aksen hand-drawn di samping grotesque (per catatan Tole, dari deskripsi galeri).
- Heading pendek dan polos ("Our process", "Who we work with", "Services", "Get in touch"); baris manifesto adalah tipe paling ekspresif di halaman.
- Berat font: TIDAK tercatat rinci di kedua sumber — jangan menebak berat; di build dipakai regular/medium grotesque standar, bukan extra-bold.
- Radius sudut: tidak tercatat. Bayangan: tidak tercatat. Garis pemisah: tidak tercatat rinci.

## 5. LAYOUT UMUM
- Satu kolom vertikal, whitespace lega, dipimpin gambar (foto proyek adalah isi utama halaman).
- Hero full-bleed (gambar memenuhi lebar).
- Portfolio berupa collage foto yang ekspresif (bukan grid kaku) — susunan persis collage TIDAK tercatat rinci (lihat section 12).
- Blok teks pendek (Philosophy, Our process, Who we work with) dengan ilustrasi garis kecil sebagai aksen.
- Tanpa kolom footer; blok kontak di bawah; nav bawah (Work, Info, Services, Contact).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; penempatan relatif bagian yang hanya ada di satu sumber dicatat di section 12:
1. Header (toggle EN/FR saja; tanpa menu nav atas)
2. Hero — gambar full-bleed tanda "Henrik Solberg 14" yang dilukis tangan (TANPA H1 teks, TANPA teks hero)
3. Intro — paragraf pengantar (verbatim, Fase 0)
4. Portfolio collage — 17 foto proyek (per Tole)
5. Manifesto — satu baris (per Tole)
6. Case study — Kaleo Café & Glaces (per Fase 0 + Tole)
7. Philosophy — heading "Philosophy" + copy (per Tole)
8. Our process — heading "Our process" + copy (per Tole)
9. Who we work with — heading "Who we work with" + copy (per Tole)
10. Services — heading "Services" + daftar layanan (per Fase 0) + tautan rates (per Tole)
11. Get in touch / kontak — heading "Get in touch" (per Tole) + blok kontak (Fase 0 + Tole)
12. Nav bawah (Work, Info, Services, Contact) + "© 2026 Henrik Solberg 14"
13. Dialog newsletter "Join the mailing list" (bisa muncul menutupi homepage; ditutup di Fase 0)

Halaman Rates (/rates):
1. Header (toggle EN/FR)
2. H1 "Rates & services" + subhead
3. Daftar harga: Branding, Illustration, Sign Painting, Hourly rate
4. Nav bawah + "© 2026 Henrik Solberg 14"

Halaman case study Kaleo (/case-studies/kaleo):
1. Header (toggle EN/FR)
2. Judul "Kaleo Café & Glaces — Visual identity & sign painting"
3. Meta: Client, What we did
4. Overview (awal paragraf tercatat)
5. Foto proyek (storefront + ilustrasi jendela, per Tole)
6. Nav bawah + "© 2026 Henrik Solberg 14"

## 7. PER SECTION
### 7.1 Header
- Berisi toggle bahasa EN/FR (EN aktif). Posisi persis toggle di header TIDAK tercatat rinci — lihat section 12.
- TIDAK ADA menu nav atas, TIDAK ADA logo teks di header yang tercatat, TIDAK ADA tombol CTA, kolom pencarian, ikon keranjang/akun di header.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.

### 7.2 Hero (homepage)
- Hero (terverifikasi observasi live 23 Nov 2026): kolase tiga kolom (key tag kiri atas, Kaleo kiri, Twin Pines tengah, Reverie tengah, mural kanan) + masthead "Henrik Solberg 14" + subhead "RIVERTON-BASED DESIGN STUDIO" + tombol "Let's chat".
- Catatan Fase 0 (22 Nov 2026) yang berbeda: hero sebagai gambar full-bleed tanda "Henrik Solberg 14" yang dilukis tangan, tanpa teks — kemungkinan merekam state load yang berbeda; lihat §12.
- KONFLIK (lihat section 12): catatan Tole (text fetch) mencatat hero berisi statement "Henrik Solberg 14 & Sign Co. is an independent design studio creating hand-crafted visuals for brands in hospitality, wellness and boutique retail." plus CTA "Ready to bring your brand to life?" dengan tautan "↳ Let's talk", dan ilustrasi garis shopfront. Fase 0 (browser live) mengamati hero sebagai gambar full-bleed TANPA teks. Observasi live Fase 2 (23 Nov 2026, paling baru) mencatat hero penuh menampilkan kolase tiga kolom + masthead "Henrik Solberg 14" + subhead "RIVERTON-BASED DESIGN STUDIO" + tombol "Let's chat" — ini yang dipakai sebagai catatan resmi; catatan Fase 0 kemungkinan merekam state load yang berbeda. Build mengikuti Fase 0: hero gambar saja, tanpa teks, tanpa CTA (menjadi kandidat perbaikan build). Statement dan CTA Tole dicatat di section 12, tidak dibangun.

### 7.3 Intro (homepage)
- Paragraf pengantar (verbatim, Fase 0):
  "We are a Riverton-based branding, illustration and sign painting studio. We make bold, playful visuals for brands that want to stand out — with a focus on traditional craft and quality over everything."

### 7.4 Portfolio collage (homepage)
- 17 foto proyek dalam collage ekspresif (per Tole). Subjek yang tercatat (16 bernama + 1 tanpa nama — lihat section 12):
  1. Hand-painted Kaleo coffee and ice cream illustration on a café window
  2. Twin Pines Lakeside Resort logo and wordmark
  3. Twin Pines Lakeside Resort motel-style key tag
  4. Hand-painted Reverie lettering on a café window
  5. Reverie logotype painted on a mirrored wall
  6. Studio Le Lynx identity with a leaping tiger illustration
  7. Hand-lettered address number 122 on a transom
  8. Feather restaurant doors with name and opening hours
  9. Gentlewood circular lockup: "Gentle for you, kind to the planet"
  10. Gentlewood Rosehip Ritual Cream jar and lid
  11. Unfolded Gentlewood Restorative Facial Oil carton
  12. Kaleo Café & Glaces storefront with hand-painted window Henrik Solberg 14
  13. Hostal Sol T-shirt with pink jaguar and palm illustration
  14. Gentlewood Fine Botanicals logo suite
  15. Mellow Brasserie A-frame sign with gnome illustrations
  16. Mellow Brasserie Bière Froide A-frame sign
  17. (satu foto ke-17 TIDAK bernama di catatan Tole — lihat section 12)
- TIDAK ADA nama proyek/caption yang terlihat di bawah foto dalam fetch Tole (pengunjung tidak bisa tahu proyek mana tanpa klik).
- Susunan/posisi tiap foto dalam collage TIDAK tercatat rinci — lihat section 12.
- Foto-foto lain yang tercatat di fetch (21 gambar total): line drawing of a shopfront with painted signage (ilustrasi hero per Tole — KONFLIK dengan Fase 0, lihat 7.2), Kaleo storefront day photo, dan ilustrasi garis kecil (bow, canoe, gardener).

### 7.5 Manifesto (homepage)
- Satu baris (verbatim, per Tole):
  "We combine design rationale with human artistry to create signs that have character and longevity."

### 7.6 Case study — Kaleo Café & Glaces (homepage)
- Judul (verbatim, Fase 0): "Kaleo Café & Glaces"
- Deskripsi (verbatim, Fase 0): "A playful visual identity and a full hand-painted storefront for a new Riverton café and ice cream shop."
- Tautan (verbatim, Fase 0): "READ ABOUT IT" — mengarah ke /case-studies/kaleo.
- KONFLIK (lihat section 12): catatan Tole mencatat baris case study "Case study — Helping Kaleo Café & Glaces develop a brand that feels artisanal and human." dengan tautan "↳ Read about it" (huruf kecil, dengan panah) dan foto "Kaleo storefront day photo". Build mengikuti Fase 0 (deskripsi + "READ ABOUT IT" huruf kapital). Baris Tole dicatat di section 12.
- Foto: Kaleo storefront day photo (per Tole).

### 7.7 Philosophy (homepage)
- Heading (verbatim): "Philosophy"
- Copy (verbatim, per Tole):
  "Henrik Solberg 14 is guided by two main principles: that good design is straightforward and that the best designs feel human. We believe every element should have a reason for being there, favouring clarity over complexity and ideas over decoration. Tactile methods of production, such as hand-lettering, drawing and painting, are inseparable from our process. Working by hand leaves evidence of the maker in the work that give it character, create a stronger emotional connection, and ultimately make it more memorable."
- Ilustrasi garis kecil sebagai aksen (bow, canoe, gardener — per Tole).

### 7.8 Our process (homepage)
- Heading (verbatim): "Our process"
- Copy (verbatim, per Tole):
  "We work collaboratively, keeping you involved without burdening you with the nitty-gritty. We begin by understanding your needs, defining the problem and establishing clear goals, then use these as the foundation for our creative decisions. We handle all painting in-house, carrying the work from concept to completion and ensuring the character of the design is preserved along the way."

### 7.9 Who we work with (homepage)
- Heading (verbatim): "Who we work with"
- Copy (verbatim, per Tole):
  "We work with businesses with a strong sense of place, where signage and the physical environment are central to the brand experience. We tend to work with clients in industries related to the outdoors, hospitality, recreation and wellness. We take particular pride in partnering with brands that value environmental sustainability and foster community."

### 7.10 Services (homepage)
- Heading (verbatim): "Services"
- Daftar layanan (per Fase 0): Branding, Illustration, Sign Painting.
- Tautan (verbatim, per Tole): "Click here to see our rates →" — mengarah ke /rates.
- KONFLIK (lihat section 12): catatan Tole (text fetch) mencatat daftar 7 layanan: "Logo design", "Visual identity design", "Illustration", "Hand lettering", "Custom signage", "Window & sign painting", "Murals & large-scale signs". Fase 0 mencatat layanan tercantum: Branding, Illustration, Sign Painting. Build mengikuti Fase 0 (3 nama). Daftar 7 item Tole dicatat di section 12, tidak dibangun.

### 7.11 Get in touch / kontak (homepage)
- Heading (verbatim, per Tole): "Get in touch"
- Baris-baris kontak (sintesis kedua sumber — komposisi/urutan persis blok ini TIDAK terverifikasi sebagai satu layout, lihat section 12):
  - "Tell us about your project." (per Tole)
  - "Have a project in mind? Email us at hello@henriksolberg14.example" (per Fase 0)
  - "Or say hello" (per Tole)
  - "Business: Henrik Solberg 14 & Sign Co." (per Tole)
  - "Phone: +1-000-000-0000" (per Tole)
  - "We are based in Riverton. We work with clients across North America and beyond." (per Fase 0)
- Email hello@henriksolberg14.example TERKONFIRMASI di Fase 0 (browser) — ini menyelesaikan masalah email yang termasked ("[email protected]") di fetch Tole.
- Baris copyright (verbatim, Fase 0): "© 2026 Henrik Solberg 14"
- TIDAK ADA kolom footer. TIDAK ADA testimonial/quote.
- Formulir kontak: galeri the gallery mencantumkan "Contact Form" sebagai fitur, tapi TIDAK TERVERIFIKASI di fetch Tole dan TIDAK disebutkan di Fase 0 — keberadaan dan field-nya tidak tercatat; TIDAK dibangun (lihat section 12).

### 7.12 Nav bawah (semua halaman)
- Tautan (verbatim, Fase 0, urutan seperti tercantum): Work, Info, Services, Contact.
- Berupa anchor in-page di homepage (Work → portfolio, Info → info/philosophy, Services → services, Contact → kontak). Pemetaan anchor persis TIDAK tercatat rinci — lihat section 12.
- Di halaman anak (Rates, Kaleo), tautan yang sama mengarah kembali ke anchor homepage.

### 7.13 Dialog newsletter
- Judul dialog (verbatim, Fase 0): "Join the mailing list"
- Dialog BISA MUNCUL menutupi homepage; di Fase 0 dialog itu ditutup, tidak ada yang dikirim.
- Isi/field dialog di luar judul TIDAK tercatat — lihat section 12.
- TIDAK ADA pengiriman apa pun dari dialog ini selama observasi.

### 7.14 Halaman Rates (/rates)
- H1 (verbatim, Fase 0): "Rates & services"
- Subhead (verbatim, Fase 0): "Here's a look at what we charge and how we like to work."
- Harga (verbatim, Fase 0 — snapshot 22 Nov 2026):
  - Branding from $6,000
  - Illustration from $1,000
  - Sign Painting from $2,000
  - Hourly rate $125/h
- Teks/penjelasan tambahan di halaman Rates TIDAK tercatat — lihat section 12.

### 7.15 Halaman case study Kaleo (/case-studies/kaleo)
- Judul (verbatim, Fase 0): "Kaleo Café & Glaces — Visual identity & sign painting"
- Client (verbatim, Fase 0): Kaleo Café & Glaces
- What we did (verbatim, Fase 0): Visual identity, Illustration, Signage
- Overview — awal paragraf (verbatim, Fase 0):
  "The most memorable brands communicate their values beyond visual identity through the physical space they inhabit. With Kaleo, we were faced with the challenge of bringing an inviting, artisanal, human character into their very modern space."
- Kelanjutan overview, gambar-gambar lain, dan section lain di halaman Kaleo TIDAK tercatat — lihat section 12.
- Foto yang tercatat terkait Kaleo (per Tole): hand-painted Kaleo coffee and ice cream illustration on a café window; Kaleo Café & Glaces storefront with hand-painted window Henrik Solberg 14; Kaleo storefront day photo.

### 7.16 Halaman case study lain (tidak dibangun)
- grand-lodge, invest-north, wildflower-shop, sunset-bowl, community-aid, sport-hub, mont-alpin, hardware-co, harbour-myth — hanya nama/slug tercatat di Fase 0. Isi TIDAK tercatat; halaman tidak dibangun pada pass ini.

## 8. KOMPONEN & INTERAKSI
- Toggle bahasa EN/FR di header (EN aktif). Perilaku klik FR (apakah konten berubah ke Prancis) TIDAK teramati — di replika toggle ditampilkan dengan EN aktif; konten Prancis TIDAK tercatat dan TIDAK dibangun (lihat section 12).
- Nav bawah: anchor in-page (Work, Info, Services, Contact) — klik menggulir ke section homepage; bukan navigasi antar-halaman.
- Tautan "Click here to see our rates →" → halaman Rates.
- Tautan "READ ABOUT IT" → halaman case study Kaleo.
- Dialog "Join the mailing list": bisa muncul menutupi homepage; di replika ditampilkan sebagai dialog tertutup (keadaan setelah Fase 0 menutupnya), dengan tombol tutup; TIDAK ADA pengiriman.
- TIDAK ADA carousel, accordion, tab, filter/sort, pagination, "load more", atau infinite scroll yang tercatat.
- Animasi (terverifikasi observasi live 23 Nov 2026, §8A): load reveal — kolase naik dari tepi bawah pada ketinggian bertangga; scroll parallax — tiga kolom bergerak dengan kecepatan berbeda (tanpa fade-in; tile hanya translate ke atas); hover pada gambar work dan nav: TIDAK ADA perubahan. Animasi yang tercantum di generation prompt Tole (collage fade/slide-in on scroll dengan stagger, tilt on hover, shopfront line drawing "draws itself in" on load, manifesto reveal word-by-word, ilustrasi garis "drift very slowly") adalah REKOMENDASI/INVENSI format audit lama, BUKAN hasil observasi — TIDAK dibangun (lihat laporan verifikasi). Garis paintbrush: statis di semua tampilan (apakah menggambar sendiri saat scroll belum terkonfirmasi — perlu observasi ulang).

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 6 gerakan. Belum teramati: 12 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Dialog newsletter muncul | auto | Dialog "Join the mailing list" muncul menutupi homepage; momen/pemicu munculnya tidak tercatat; dialog ditutup di Fase 0 tanpa pengiriman | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 2 | Nav bawah anchor — gulir ke section | klik | Klik Work / Info / Services / Contact menggulir halaman ke section homepage terkait; pemetaan anchor persis tidak tercatat | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 3 | Load reveal — kolase naik dari tepi bawah | load / reload | Pada first paint halaman polos cream dengan 5 persegi berwarna (gambar work, belum ter-decode) naik dari tepi bawah pada ketinggian bertangga — tile hijau gelap kiri paling tinggi, tile pucat paling pendek. Pada tampilan berikutnya hero penuh sudah di tempat: kolase tiga kolom (key tag kiri atas, Kaleo kiri, Twin Pines tengah, Reverie tengah, mural kanan), masthead "Henrik Solberg 14", subhead "RIVERTON-BASED DESIGN STUDIO", tombol "Let's chat" | Selesai dalam beberapa detik; durasi persis tidak diukur; easing tidak tercatat (perlu DevTools di Chrome Jo) | Terverifikasi (sumber: observasi live 23 Nov 2026, Fase 2 batch 2) |
| 4 | Scroll parallax — tiga kolom collage | scroll | Tiga kolom bergerak dengan kecepatan berbeda dan berada pada offset vertikal berbeda saat scroll: pada 0.5 halaman tile Kaleo kiri setengah keluar layar atas sementara Twin Pines/key-tag lebih rendah; pada ~1.2 halaman kolase sebagian besar sudah keluar, menyisakan gap cream kosong besar di atas teks "Henrik Solberg 14 is a Riverton-based design studio…" dan garis paintbrush gambar tangan di belakangnya. Tidak ada fade-in — tile hanya translate ke atas dengan kecepatan berbeda | Kontinu mengikuti scroll; tanpa durasi tetap; easing tidak tercatat (perlu DevTools di Chrome Jo) | Terverifikasi (sumber: observasi live 23 Nov 2026, Fase 2 batch 2) |
| 5 | Scroll reveal gambar case-study | scroll ke "A NEW LANDMARK FOR THE NORTHLAND MARKET" | Gambar besar Twin Pines (Deux-Pins) tiba sudah di tempat saat di-scroll ke sana; tidak ada fade/slide yang tertangkap di tengah jalan | tidak tercatat (tiba sudah di tempat) | BELUM TERAMATI — tidak tertangkap mid-flight di observasi 23 Nov 2026; perlu observasi ulang dengan scroll pelan / perekaman |
| 6 | Hover gambar work (orange key tag) | hover | Tidak ada perubahan terlihat: gambar tidak zoom, crop, swap, atau menampilkan caption/overlay; hanya cursor menjadi pointer | — | Terverifikasi — tidak ada gerakan (sumber: observasi live 23 Nov 2026, Fase 2 batch 2) |
| 7 | Hover nav (INFO / WORK / CONTACT) | hover | Tidak ada perubahan terlihat selain pointer; semua link nav sudah underlined di semua tampilan, jadi tidak ada perubahan underline/warna hover yang bisa dibedakan | — | Terverifikasi — tidak ada gerakan (sumber: observasi live 23 Nov 2026, Fase 2 batch 2) |
| 8 | Tilt foto collage saat hover | hover | Foto collage miring lembut saat kursor di atasnya | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; BERTENTANGAN dengan observasi hover 23 Nov 2026: key tag oranye tidak berubah sama sekali saat di-hover) |
| 9 | Shopfront line drawing menggambar diri saat load | load | Ilustrasi garis shopfront menggambar diri saat halaman dimuat | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 10 | Garis paintbrush menggambar diri saat scroll | scroll | Garis paintbrush gambar tangan menggambar dirinya sendiri saat scroll | tidak tercatat | BELUM TERAMATI — statis di semua tampilan observasi 23 Nov 2026, belum terkonfirmasi; perlu observasi ulang |
| 11 | Gambar hero bergerak saat mouse-move | mouse-move | Gambar hero bergeser/parallax mengikuti gerakan mouse | tidak tercatat | BELUM TERAMATI — posisi identik antara dua tampilan atas halaman di observasi 23 Nov 2026, belum terkonfirmasi; perlu observasi ulang |
| 12 | Manifesto reveal kata per kata saat scroll | scroll | Baris manifesto "We combine design rationale with human artistry to create signs that have character and longevity." muncul kata demi kata saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 13 | Ilustrasi garis drift sangat pelan | auto | Ilustrasi garis kecil (bow, canoe, gardener) bergeser sangat pelan terus-menerus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 14 | Heading section fade-in saat scroll | scroll | Heading section muncul dengan fade-in saat digulir | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 15 | Toggle EN/FR — konten berubah ke Prancis | klik | Klik FR mengganti seluruh konten ke bahasa Prancis | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik toggle FR, catat apakah konten berubah ke Prancis |
| 16 | Pemicu munculnya dialog newsletter | auto | Dialog "Join the mailing list" muncul pada momen tertentu | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: catat kapan dialog muncul (saat load, setelah jeda, atau saat scroll) |
| 17 | Perilaku header saat scroll | scroll | Header tetap, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: gulir halaman, catat perilaku header |
| 18 | Loader/preloader | load | Loader tampil sebelum konten | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang halaman 2× dari frame pertama, catat apakah ada loader |

- State komponen: empty/no-data state, loading state, error state, hover state sistematis — TIDAK tercatat di kedua sumber.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian. Satu-satunya alur: navigasi — klik anchor nav bawah → section homepage; klik "Click here to see our rates →" → halaman Rates; klik "READ ABOUT IT" → case study Kaleo; klik EN/FR → (perilaku tidak teramati).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi (dialog newsletter ditutup tanpa mengirim).

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Catatan Tole (TIDAK terverifikasi): halaman galeri the gallery menampilkan mobile hero preview image, yang menunjukkan layout mobile ada, tapi render-nya tidak diverifikasi. Collage ekspresif adalah elemen paling berisiko di layar kecil.
- Di replika dipakai fallback responsif dasar (collage menumpuk satu kolom di layar sempit) — ini ASUMSI, bukan hasil observasi; dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- ADA masthead "Henrik Solberg 14" + subhead "RIVERTON-BASED DESIGN STUDIO" di hero (terverifikasi live 23 Nov 2026); TIDAK ADA H1 teks lain di homepage.
- TIDAK ADA nav atas / menu nav atas.
- TIDAK ADA kolom footer; TIDAK ADA testimonial/quote.
- TIDAK ADA video, audio, peta, penampil 3D, atau embed di situs ini.
- TIDAK ADA toggle gelap/terang.
- ADA tombol "Let's chat" di hero (terverifikasi live 23 Nov 2026; build mengikuti Fase 0 dan belum memilikinya). CTA Tole ("Ready to bring your brand to life?" / "↳ Let's talk") adalah instruksi format audit lama yang bertentangan dengan observasi live; TIDAK dibangun.
- TIDAK ADA form kontak yang terverifikasi (galeri mencantumkan "Contact Form" tapi fetch tidak memverifikasinya; TIDAK dibangun).
- TIDAK ADA kolom pencarian, keranjang, checkout, popup lain, atau banner cookie yang teramati.
- TIDAK ADA halaman login/paywall.
- Sembilan case study (grand-lodge, invest-north, wildflower-shop, sunset-bowl, community-aid, sport-hub, mont-alpin, hardware-co, harbour-myth) TIDAK dibangun pada pass ini (isi tidak tercatat).
- Konten Prancis (versi FR dari toggle bahasa) TIDAK dibangun (teks Prancis tidak tercatat).

## 12. YANG BELUM PASTI
- KONFLIK ANIMASI COLLAGE (Fase 2, observasi live 23 Nov 2026): klaim lama Tole "collage fade/slide-in + stagger saat scroll" dan "tilt foto collage saat hover" BERTENTANGAN dengan observasi live — yang teramati adalah load reveal kolase naik bertangga + scroll parallax tiga kolom TANPA fade-in (tile hanya translate ke atas dengan kecepatan berbeda), dan hover pada key tag oranye tanpa perubahan apa pun. Klaim fade/slide-in dan tilt TIDAK terverifikasi dan tidak dibangun. Durasi/stagger/easing load reveal tidak tercatat (perlu DevTools di Chrome Jo).
- KONFLIK HERO — MASTHEAD/SUBHEAD/CTA (diselesaikan per observasi live Fase 2, 23 Nov 2026): observasi live (paling baru) mencatat hero penuh menampilkan masthead "Henrik Solberg 14", subhead "RIVERTON-BASED DESIGN STUDIO", dan tombol "Let's chat" — ini yang dipakai sebagai catatan resmi; Fase 0 (22 Nov 2026) mencatat hero sebagai gambar full-bleed TANPA teks, kemungkinan merekam state load yang berbeda. Build tetap mengikuti Fase 0 (hero gambar saja) dan menjadi kandidat perbaikan build (tambah masthead/subhead/tombol sesuai Fase 2).
- KONFLIK HERO (Critical): Tole (text fetch) mencatat hero berisi statement "Henrik Solberg 14 & Sign Co. is an independent design studio creating hand-crafted visuals for brands in hospitality, wellness and boutique retail." + CTA "Ready to bring your brand to life?" / tautan "↳ Let's talk" + ilustrasi garis shopfront. Fase 0 (browser live, 22 Nov 21:20–21:27 WIB) mengamati hero sebagai gambar full-bleed tanda "Henrik Solberg 14" yang dilukis tangan, TANPA H1 teks. Build mengikuti Fase 0. Kemungkinan: statement/CTA Tole berasal dari bagian lain halaman atau dari versi fetch yang berbeda; perlu observasi ulang live dengan screenshot hero.
- KONFLIK LAYANAN: Tole mencatat 7 layanan ("Logo design", "Visual identity design", "Illustration", "Hand lettering", "Custom signage", "Window & sign painting", "Murals & large-scale signs"); Fase 0 mencatat layanan tercantum: Branding, Illustration, Sign Painting. Build mengikuti Fase 0 (3 nama). Kemungkinan: 7 item adalah rincian di bawah 3 kategori, atau daftar homepage berbeda dari kategori Rates; perlu cek ulang live.
- KONFLIK CASE STUDY KALEO: Tole mencatat baris "Case study — Helping Kaleo Café & Glaces develop a brand that feels artisanal and human." + tautan "↳ Read about it"; Fase 0 mencatat judul "Kaleo Café & Glaces" + deskripsi "A playful visual identity and a full hand-painted storefront for a new Riverton café and ice cream shop." + tautan "READ ABOUT IT" (huruf kapital). Build mengikuti Fase 0. Kemungkinan keduanya ada di halaman (label section + deskripsi kartu); perlu cek ulang live.
- KONFLIK/AMBIGUITAS ILUSTRASI HERO: Tole mencatat "line drawing of a shopfront with painted signage" sebagai ilustrasi hero; Fase 0 mencatat tanda "Henrik Solberg 14" yang dilukis tangan sebagai gambar hero full-bleed. Mungkin keduanya menggambarkan gambar yang sama dari sudut berbeda, atau dua elemen berbeda; perlu cek ulang live.
- Foto collage ke-17 TIDAK bernama di catatan Tole (16 subjek bernama dari 17 foto; 21 gambar total di fetch). Subjek foto ke-17 tidak diketahui.
- Susunan/posisi tiap foto dalam collage, ukuran tiap tile, dan urutan foto TIDAK tercatat — collage di replika adalah pendekatan (grid variatif), bukan hasil observasi.
- Komposisi dan urutan persis blok kontak ("Get in touch") TIDAK terverifikasi sebagai satu layout — teks-teksnya berasal dari dua sumber (Fase 0 + Tole) dan digabung mengikuti urutan yang masuk akal; perlu cek ulang live.
- Keberadaan formulir kontak TIDAK terverifikasi (galeri the gallery mencantumkan "Contact Form" sebagai fitur; fetch Tole tidak menemukan field-nya; Fase 0 tidak menyebutkannya). Field, label, dan perilaku form tidak diketahui.
- Dialog "Join the mailing list": pemicu/momen munculnya, isi di luar judul, dan field-nya TIDAK tercatat. Di replika dialog ditampilkan tertutup (keadaan setelah Fase 0 menutupnya).
- Perilaku toggle EN/FR TIDAK teramati (apakah FR mengganti seluruh konten ke Prancis; teks Prancis TIDAK tercatat sama sekali).
- Posisi persis toggle EN/FR di header, perilaku header saat scroll, dan penempatan nav bawah (fixed di viewport vs statis di bawah halaman) TIDAK tercatat — di replika nav bawah dibuat fixed di bawah viewport sebagai pendekatan; perlu cek ulang live.
- Pemetaan anchor nav bawah (Work/Info/Services/Contact → section mana persisnya) TIDAK tercatat — pemetaan di replika (Work → portfolio, Info → intro, Services → services, Contact → kontak) adalah pendekatan.
- Urutan relatif section homepage (mis. manifesto vs case study vs philosophy) mengikuti urutan tercantum di catatan Tole; urutan itu TIDAK dikonfirmasi oleh Fase 0 (Fase 0 tidak mencatat urutan section).
- Isi halaman Rates di luar H1, subhead, dan 4 harga TIDAK tercatat (teks penjelas, urutan, layout).
- Kelanjutan overview halaman Kaleo, gambar-gambar lain, dan section lain di halaman Kaleo TIDAK tercatat — hanya awal overview yang dibangun.
- Isi kesembilan case study lain (grand-lodge, invest-north, wildflower-shop, sunset-bowl, community-aid, sport-hub, mont-alpin, hardware-co, harbour-myth) TIDAK tercatat — halaman tidak dibangun.
- Judul halaman (title tag), loader/preloader (tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada), favicon, dan meta TIDAK tercatat.
- Layout tablet/mobile BELUM TERVERIFIKASI. Perilaku hover, animasi scroll, dan state komponen TIDAK tercatat.
- Semua nilai hex di section 3 adalah PERKIRAAN VISUAL untuk build, bukan nilai stylesheet; tidak ada hex yang dipublikasikan untuk situs ini.
- Nama typeface "Trace Grotesk" adalah THIRD-PARTY REPORTED (the gallery), bukan dari situs itu sendiri; berat/ukuran font tidak tercatat.
- Foto/gambar berhak cipta: tidak bisa disalin mentah — replika memakai stand-in (gambar hero "Henrik Solberg 14" generik, blok placeholder collage, ilustrasi garis sederhana) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: tidak ada live data yang teramati; harga Rates adalah snapshot observasi 22 Nov 2026.
