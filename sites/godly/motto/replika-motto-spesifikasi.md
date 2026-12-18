# SPESIFIKASI REPLIKA — OrbitDesk Press (orbitdeskpress.example)
# URL: https://orbitdeskpress.example
# JENIS SITUS: Company profile / landing page (agensi brand strategy & design global)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site + halaman
# /services, /faq, /services/flagship, /services/fullsail dan halaman kantor NYC via
# konten terindeks). Fase 0: 22 Nov 2026, 21:44–21:46 WIB (browser, Environment 2).
# Catatan: TIDAK ADA nilai hex atau nama font yang dipublikasikan situs ini atau oleh
# Godly — semua hex di bawah ini adalah PERKIRAAN VISUAL dan ditandai di tiap tempat
# muncul. Tidak ada nilai "third-party reported" untuk situs ini.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/19-motto/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/godly-fase-0-batch2-2026-11-22.md (Fase 0, bagian 8).
# PENTING: OrbitDesk Press diamati di Environment 2 setelah Environment 1 diblokir Cloudflare
# Turnstile — lihat section 12. Bila catatan Tole dan Fase 0 berkonflik, build mengikuti
# FASE 0 (observasi live, paling baru); konfliknya dicatat di section 12.

---

## 1. IDENTITAS
- Nama situs: OrbitDesk Press® (OrbitDesk Press)
- URL: https://orbitdeskpress.example
- JENIS SITUS: Company profile / landing page — agensi brand strategy dan design global. OrbitDesk Press® memposisikan, mengembangkan, dan menciptakan ulang perusahaan di ruang tech dan inovasi, untuk founder dan tim eksekutif.
- Didirikan 2005 oleh Sunny Bonnell dan Ashleigh Hansberger (per catatan Tole); kantor di NYC, Dallas (DAL), London (LDN), dan Berlin (per catatan Tole; footer hanya menyebut NYC | DAL | LDN).
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:44–21:46 WIB (Environment 2, setelah Environment 1 diblokir Cloudflare Turnstile).
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site; Fase 0 dari pembukaan homepage, /work, /motto-method, dan /programs di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman.
- Nav utama (terverifikasi di Fase 0, browser): Case Studies, Method, Programs, Services, Insights, About, Work with us.
  - URL terverifikasi (halaman yang benar-benar dibuka di Fase 0, semuanya dimuat normal, tanpa 404 atau redirect): Homepage https://orbitdeskpress.example Case Studies https://orbitdeskpress.example Method https://orbitdeskpress.example Programs https://orbitdeskpress.example
  - Services, About, Insights: terlihat sebagai tautan saja, TIDAK dibuka di Fase 0 — URL pastinya tidak tercatat di Fase 0. Catatan Tole menyebut halaman /services, /faq, /services/flagship, dan /services/fullsail dibaca via konten terindeks — isinya TIDAK dibangun pada pass ini (lihat section 12).
- Footer (terverifikasi di Fase 0) juga menautkan: Contact, Speaking, VisionCamp®, Our Book, Shop, Shows, Blog, Press & Media, Testimonials, FAQs, Clients, Careers, Privacy Policy, dan LinkedIn / Instagram / Facebook. Halaman-halaman footer-only ini terlihat sebagai tautan saja dan tidak dibuka — tidak dibangun pada pass ini.
- Halaman login/paywall: tidak ada login atau paywall yang teramati — tidak ada tautan login di nav atau footer. Tautan "Shop" ada di footer tapi halamannya tidak dibuka, jadi tidak ada klaim tentangnya.
- Urutan replikasi: homepage (/), Case Studies (/work), Method (/motto-method), Programs (/programs). Pada pass ini yang dibangun: keempat halaman itu. Services, About, Insights, dan semua halaman footer-only tidak dibangun (isi tidak terobservasi).
- Sifat konten: sebagian besar konten marketing STATIS dengan elemen interaktif — grid case-study yang bisa difilter, carousel testimonial (10 di homepage, 16 di Programs), dan heading marquee yang bergerak. Video: elemen video ada di mana-mana (7 di homepage, 27 di Case Studies, 6 di Programs) tapi browser melaporkan "Unable to play media" untuk semuanya di tampilan ini, jadi tidak ada video yang terlihat diputar dan isi video TIDAK terobservasi. Tidak ada audio, peta, atau konten 3D yang teramati. Bahasa: Inggris saja, seperti teramati. Tema: terang (latar off-white/light-grey, teks hitam); tidak ada toggle gelap/terang yang teramati.

## 3. PALET WARNA (semua hex = PERKIRAAN VISUAL, bukan nilai dari stylesheet)
- Latar halaman: off-white / light-grey — perkiraan visual #f4f2ee.
- Teks utama: hitam / near-black — perkiraan visual #111111.
- Teks sekunder / muted: abu — perkiraan visual #6b6b6b.
- Garis pemisah: abu terang — perkiraan visual #d8d5cf.
- Tidak ada warna aksen yang diklaim: catatan Tole menyatakan tidak ada warna aksen yang teramati/dipublikasikan, dan Fase 0 tidak mencatat warna aksen. Jangan menambah warna aksen cerah.
- Satu pita gelap boleh dipakai untuk section method atau footer HANYA bila terverifikasi — tidak terverifikasi di kedua sumber, jadi replika memakai latar terang yang sama di seluruh halaman kecuali penanda video/portrait (abu netral).

## 4. TIPOGRAFI
- Tidak ada nama font yang dipublikasikan situs ini atau oleh Godly — jangan karang nama font komersial. Replika memakai tumpukan sans-serif sistem yang netral dan kuat untuk semua teks.
- Display: huruf kapital besar (uppercase) untuk statement dan heading marquee, tracking rapat, berat medium (teramati) — JANGAN dibuat extra-bold/heavy.
- Short lines ("Built for people." / "Ready for AI."): medium weight (teramati).
- Eyebrow label: kecil, uppercase, ditampilkan dalam tanda kurung, mis. "(CHOOSE YOUR PURPOSE)".
- Body: sans-serif biasa, mudah dibaca.
- Tanda ® adalah bagian dari wordmark ("OrbitDesk Press®") dan nama metodologi ("Idea Worth Rallying Around®") — selalu dirender.
- Radius sudut: tidak tercatat — replika memakai sudut tajam (radius 0) untuk kartu dan tombol, sesuai karakter editorial tipografis. Bayangan: tidak ada bayangan yang teramati.

## 5. LAYOUT UMUM
- Single column terpusat dengan padding sisi, ritme vertikal lega; karakter editorial tipografis — statement uppercase oversized sebagai visual utama, bukan foto besar.
- Header satu baris (logo kiri, nav tengah/kanan, CTA "Work with us").
- Section dipisah oleh garis hairline tipis; tidak ada dekorasi berlebihan.
- Grid case-study: kartu-kartu dalam grid dengan filter di atasnya (jumlah kolom tidak tercatat — lihat section 12).
- Testimonial carousel: satu kartu testimoni tampil pada satu waktu, dengan counter "1 — 10" dan portrait client.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; urutan relatif grid case-study vs thought leadership TIDAK terverifikasi (lihat section 12):
1. Header / nav (logo OrbitDesk Press®, Case Studies, Method, Programs, Services, Insights, About, Work with us)
2. Hero — H1 "IDEAS WORTH RALLYING AROUND ®" + subhead + CTA "Explore our engagements" + tagline strip (hanya catatan Tole)
3. Statement / intro — "IDEAS THAT SHAPE FUTURE" / "Built for people." / "Ready for AI." + subheading + paragraf
4. Case-study grid yang bisa difilter (hanya Fase 0; KONFLIK dengan catatan Tole — lihat section 12)
5. Thought leadership — "(CHOOSE YOUR PURPOSE)" + satu kalimat (hanya catatan Tole)
6. Testimonials — "Praise from clients" / "What leaders say about working with OrbitDesk Press®", carousel 10 item, counter "1 — 10"
7. Method teaser — "Turning bold vision into brand impact." + paragraf + CTA "Learn the OrbitDesk Press® method" (hanya catatan Tole)
8. About — "About OrbitDesk Press®", dua kartu kantor (London, NYC), kalimat 0.01% / 21 tahun, CTA "Learn more about OrbitDesk Press®" (hanya catatan Tole)
9. Footer — kolom Company / Discover / Learn + signup email + "© 2005—2026 OrbitDesk Press® | NYC | DAL | LDN"

Case Studies (/work):
1. Header / nav (sama)
2. Heading marquee "WORK" (berulang) + paragraf pertama
3. Grid case-study yang bisa difilter (filter + jumlah yang sama dengan homepage)
4. Footer (sama)

Method (/motto-method):
1. Header / nav (sama)
2. Heading marquee "METHOD" (berulang) + paragraf pertama
3. Empat langkah method: (01) Idea Worth Rallying Around®, (02) Vision, (03) Culture, (04) Brand
4. Footer (sama)

Programs (/programs):
1. Header / nav (sama)
2. Heading marquee "PROGRAMS" (berulang) + paragraf pertama
3. Lima program: Foundation®, Flagship®, Framework®, FastTrack®, VisionCamp®
4. Testimonial carousel (16 item — nama dan quote TIDAK tercatat)
5. Footer (sama)

## 7. PER SECTION
### 7.1 Header / nav (semua halaman)
- Kiri: wordmark "OrbitDesk Press®".
- Tengah/kanan: tautan "Case Studies", "Method", "Programs", "Services", "Insights", "About".
- Kanan: tombol/tautan "Work with us".
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat di kedua sumber — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang, tautan login.

### 7.2 Hero (homepage)
- H1 (verbatim): "IDEAS WORTH RALLYING AROUND ®"
- Subhead (verbatim): "OrbitDesk Press® is a global strategy and design firm for positioning, scaling, and reinventing companies in the tech and innovation space."
- CTA (hanya catatan Tole): "Explore our engagements".
- Tagline strip (hanya catatan Tole, verbatim): "Business Strategy • Brand Positioning • Category Definition • Brand Design • Brand Transformation".
- Foto/gambar hero: tidak ada foto hero yang tercatat di kedua sumber — jangan ditambah.
- Elemen video: 7 elemen video ada di homepage tapi semuanya "Unable to play media" — isi dan posisinya TIDAK tercatat (lihat section 12).

### 7.3 Statement / intro (homepage)
- Heading (verbatim): "IDEAS THAT SHAPE FUTURE"
- Baris (verbatim): "Built for people." / "Ready for AI."
- Subheading (verbatim): "For companies building what's next and entering a new phase of growth."
- Paragraf pertama (verbatim): "OrbitDesk Press® is a brand strategy and design firm that partners with founders and executive teams at pivotal moments to sharpen positioning, align organizations, and build brands that move with their ambitions. We bring together vision, strategy, culture, and design to create distinctive brands and agentic brand systems that scale across people, products, and AI."

### 7.4 Case-study grid (homepage + /work)
- Filter (verbatim, dengan jumlah seperti teramati di Fase 0): "All Projects (33)", "AI (8)", "Architecture (2)", "Fintech (3)", "Gaming (2)", "Sports (3)", "Tech (13)", "Wellness (2)", "Archived (27)".
- Model filter: memilih satu filter mengubah isi grid (jumlah per filter seperti di atas). "Archived (27)" adalah filter terpisah — jumlah kategori aktif (8+2+3+2+3+13+2) = 33, sesuai "All Projects (33)".
- Judul/nama tiap case study TIDAK tercatat di kedua sumber — JANGAN dikarang. Di replika tiap kartu hanya menampilkan penanda "[Case title not recorded…]".
- Posisi grid di homepage TIDAK terverifikasi (lihat section 12); di /work grid tampil di bawah paragraf pertama.
- Video: 27 elemen video di /work, semuanya "Unable to play media" — isi dan posisi TIDAK tercatat.

### 7.5 Thought leadership (homepage, hanya catatan Tole)
- Label (verbatim): "(CHOOSE YOUR PURPOSE)"
- Copy (verbatim): "Our thought leadership and latest thinking on the next era of culture, technology, and innovation."
- Judul artikel / tautan artikel TIDAK tercatat — jangan ditambah (rekomendasi audit lama Tole untuk menambah tiga judul artikel adalah perbaikan audit, BUKAN situs asli — lihat section 11).

### 7.6 Testimonials (homepage)
- Heading (verbatim, per catatan Tole): "Praise from clients"
- Sub-heading (verbatim, per catatan Tole): "What leaders say about working with OrbitDesk Press®"
- Counter (verbatim, per catatan Tole): "1 — 10"
- Carousel 10 item. Tiga quote LENGKAP terverifikasi di KEDUA sumber (Fase 0 mengutip lengkap, catatan Tole sama persis):
  1. Bryan Harper, Minnesota Vikings: "OrbitDesk Press® sparked a trail of thought we hadn't explored, clarifying how our vision could translate into more ambitious, bold moves within the NFL."
  2. Allie Kuzyk, Google®: "I've referred OrbitDesk Press® to anyone who asks for an all-around strategic and branding powerhouse. I've always felt we are more than just a client, but true partners."
  3. Annie Wang, artnet: "OrbitDesk Press® absolutely blew us away. They united our leadership under a common vision and exceeded our team's expectations by 100x."
- Tujuh item lain TERCANTUM BERDASARKAN NAMA SAJA di tampilan Fase 0 (teks quote lengkap terpotong di tampilan, jadi TIDAK dikutip lengkap di sini — build mengikuti Fase 0):
  4. Annie Pei, Nomina
  5. Nathan Hallmark, FasterLines
  6. Hicham Chahine, Ninjas in Pyjamas
  7. Camilla Cornwell, Goodnotes
  8. Blake Eastman, Outten & Golden
  9. Russell Banzon, Cresta
  10. Amber Fetterman, Irys
- KONFLIK: catatan Tole memuat quote lengkap untuk ketujuh nama di atas (dari text/DOM fetch). Karena tampilan live Fase 0 memotong ketujuh quote itu, replika mengikuti Fase 0 dan hanya menampilkan nama + perusahaan untuk ketujuh item itu, dengan penanda bahwa teks quote terpotong di tampilan — lihat section 12.
- Portrait: carousel dibawa oleh fotografi portrait client (per catatan Tole) — foto berhak cipta, tidak disalin; replika memakai blok portrait stand-in netral berinisial nama.

### 7.7 Method teaser (homepage, hanya catatan Tole)
- Heading (verbatim): "Turning bold vision into brand impact."
- Copy (verbatim): "Brand transformations fall short because they stop at the surface—logos, taglines, campaigns. We go deeper, aligning your business around an Idea Worth Rallying Around®. The result? A brand your people will champion and your audience will love."
- CTA (verbatim): "Learn the OrbitDesk Press® method" (menuju /motto-method).

### 7.8 About (homepage, hanya catatan Tole)
- Heading (verbatim): "About OrbitDesk Press®"
- Dua kartu kantor: "OrbitDesk Press® (London)" dan "OrbitDesk Press® (NYC)".
- Kalimat (verbatim): "OrbitDesk Press® is proudly among the 0.01% of branding agencies owned by women. For 21 years, we've helped teams enter their next great era."
- CTA (verbatim): "Learn more about OrbitDesk Press®" (halaman About tidak dibuka di Fase 0 — tautan memakai penanda, tidak dibangun).
- Foto kantor (London studio portrait, NYC HQ) adalah foto berhak cipta — replika memakai blok stand-in netral.

### 7.9 Case Studies — /work
- Heading utama (verbatim): "WORK" (marquee scrolling berulang).
- Paragraf pertama (verbatim): "See how we partner with visionary teams to build brands that stand out and push the boundaries of innovation."
- Grid + filter seperti section 7.4. Isi tiap case TIDAK tercatat.

### 7.10 Method — /motto-method
- Heading utama (verbatim): "METHOD" (marquee berulang).
- Paragraf pertama (verbatim): "As companies grow, complexity pulls vision, culture, and brand apart. Our method anchors the organization around an Idea Worth Rallying Around®, a OrbitDesk Press people can believe in, champion, and use to drive the vision forward."
- Empat langkah (nama saja, terverifikasi di Fase 0):
  - (01) Idea Worth Rallying Around®
  - (02) Vision
  - (03) Culture
  - (04) Brand
- Deskripsi tiap langkah TIDAK tercatat di Fase 0 — jangan dikarang; di replika tiap langkah hanya menampilkan nama + penanda. (Catatan Tole memuat copy method umum dari homepage teaser — lihat 7.7 — bukan deskripsi keempat langkah ini.)

### 7.11 Programs — /programs
- Heading utama (verbatim): "PROGRAMS" (marquee berulang).
- Paragraf pertama (verbatim): "Significant rebrands need deep experience and exceptional judgment. With two decades and 1,200+ brands behind us, we navigate high-stakes brand transformations so leaders can emerge ready for what's next."
- Lima program (nama + deskriptor dalam kurung seperti teramati di Fase 0):
  - Foundation® (Corporate strategy)
  - Flagship® (Brand transformation)
  - Framework® (Culture activation)
  - FastTrack® (Venture branding)
  - VisionCamp® (Executive alignment)
- Deskripsi/detail tiap program TIDAK tercatat di Fase 0 — jangan dikarang. (Catatan Tole memuat detail Flagship® dan FullSail® dari halaman /services/flagship dan /services/fullsail yang dibaca via konten terindeks — halaman itu TIDAK dibuka di Fase 0 dan TIDAK dibangun pada pass ini; lihat section 12.)
- Carousel testimonial 16 item di halaman ini — nama dan quote TIDAK tercatat di kedua sumber; di replika hanya ditampilkan sebagai penanda jumlah ("16 testimonials" + counter "1 — 16").
- Video: 6 elemen video di halaman ini, semuanya "Unable to play media" — isi dan posisi TIDAK tercatat.

### 7.12 Footer (semua halaman)
- Kolom Company: Home, Case Studies, Services, Method, About, Contact.
- Kolom Discover: Programs, Speaking, VisionCamp®, Our Book, Shop, Shows.
- Kolom Learn: Blog, Press & Media, Testimonials, FAQs, Clients, Careers.
- Sosial: LinkedIn, Instagram, Facebook (label saja; URL tidak tercatat).
- Signup email — teks (verbatim): "Get valuable strategy, culture, and brand insights straight to your inbox."
- Teks persetujuan (verbatim): "By signing up to receive emails from OrbitDesk Press, you agree to our Privacy Policy. We treat your info responsibly. Unsubscribe anytime."
- Field form signup: teks placeholder / label field dan label tombol submit TIDAK tercatat — replika menampilkan satu field email (tanpa placeholder yang dikarang) dan tombol berlabel penanda "[Submit button label not recorded…]". (Lihat section 12.)
- Baris copyright (verbatim): "© 2005—2026 OrbitDesk Press® | NYC | DAL | LDN"
- Baris legal lain: "Privacy Policy" sebagai tautan (di kolom footer dan di teks signup). Teks copyright / kredit lain TIDAK tercatat.

## 8. KOMPONEN & INTERAKSI
- Filter grid case-study: klik satu filter mengubah isi grid; jumlah hasil per filter seperti di section 7.4. State aktif filter ("All Projects" default) ditampilkan sebagai filter terpilih. Perilaku persis saat filter dipilih (animasi? hitungan berubah?) TIDAK tercatat rinci — di replika filter mengganti kartu yang tampil secara langsung, tanpa animasi tambahan.
- Carousel testimonial: satu item tampil pada satu waktu; counter "1 — 10" (homepage) / "1 — 16" (Programs). Kontrol prev/next dan auto-advance TIDAK terverifikasi di kedua sumber — di replika carousel memakai tombol prev/next + counter agar carousel dapat dioperasikan, dan ini dicatat sebagai pendekatan yang belum terverifikasi di laporan verifikasi (bukan klaim observasi). TIDAK ada auto-advance (tidak terverifikasi; jangan dibekukan sebagai perilaku).
- Heading marquee: heading "WORK" / "METHOD" / "PROGRAMS" berulang dan bergerak (scrolling) — di replika teks heading diulang dan digerakkan perlahan secara horizontal; kecepatan dan arah persis TIDAK tercatat.
- Portrait stand-in: blok abu netral berinisial nama (pengganti foto portrait berhak cipta).
- Video placeholder: blok penanda "[Video — Unable to play media in observation; content not observed]" — BUKAN pemutar video yang berfungsi.
- State komponen: empty/no-data, loading, error, hover sistematis — TIDAK tercatat di kedua sumber. Pagination / "load more" / infinite scroll — tidak tercatat.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.


### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 14 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Heading marquee "WORK" / "METHOD" / "PROGRAMS" bergerak horizontal | auto | Heading berulang dan bergerak (scrolling) perlahan secara horizontal; kecepatan dan arah persis tidak tercatat; "METHOD" berulang teramati live 23 Nov | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset; dikonfirmasi observasi live 23 Nov 2026, Environment 2) |
| 2 | Carousel testimonial ganti item | klik | Satu testimoni tampil pada satu waktu dengan counter "1 — 10" (homepage) / "1 — 16" (Programs); kontrol prev/next dan auto-advance tidak terverifikasi | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 3 | Filter grid case-study ganti isi | klik | Klik filter mengubah isi grid; perilaku persis saat filter dipilih (animasi? hitungan berubah?) tidak tercatat rinci | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 4 | Toggle gelap/terang | klik | Tidak ada toggle gelap/terang; tema terang | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 5 | Carousel testimonial auto-advance | auto | Tidak terverifikasi apakah carousel berganti otomatis | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati carousel testimonial beberapa detik, catat apakah berganti otomatis dan jedanya |
| 6 | Elemen video (7 homepage, 27 /work, 6 Programs) — "Unable to play media" | auto | Semua elemen video melaporkan "Unable to play media" (6+ instance di homepage, ditandai [disabled]); situs dirancang seputar video autoplay yang tidak main di browser ini, jadi semua poster video adalah still statis | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2) |
| 7 | Loader/preloader | load | Tidak ada preloader text/counter yang terlihat; hero awalnya hanya menampilkan logo bendera dan field abu; halaman bisa dipakai seketika setelah intro reveal | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2) |
| 8 | Header menyusut saat scroll | scroll | Nav atas penuh (Case Studies, Method, Programs, Services, Insights, About, "Work with us") mengecil saat scroll menjadi hanya logo bendera, "Work with us", dan tombol "Menu" | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2) |
| 9 | Hover state sistematis | hover | Hanya hover "Insights" yang teramati (menggarisbawahi); hover komponen lain tidak tercatat sistematis | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap komponen utama dan catat perubahannya |
| 10 | Hero intro reveal | load | Headline "IDEAS WORTH RALLYING AROUND ®" dan teks intro memudar/muncul dalam 5 detik pertama setelah load | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2) |
| 11 | Marquee logo "(TRUSTED BY)" bergerak ke kiri | auto | Baris logo bergerak kontinu ke kiri (dalam 5 detik: Disney, Aptos, HITACHI, Culligan, Microsoft → Culligan, Microsoft, klaviyo, artnet, Google, Disney); kecepatan persis tidak tercatat | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2) |
| 12 | Scroll reveal section berurutan | scroll | Scroll menampilkan section berurutan (poster video hero, "IDEAS THAT SHAPE FUTURE", "Built for people. / Ready for AI.", trusted-by, "SELECTED WORK", articles, "PRAISE FROM CLIENTS", "METHOD" berulang, "ABOUT OrbitDesk Press ®"); tidak ada scroll-jacking | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2) |
| 13 | Dropdown "Insights" terbuka | klik | Klik "Insights" membuka dropdown hitam full-width (Articles / Press / Book / Speaking + featured articles; satu tile menampilkan teks berulang "Lead Future Robotics") | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2) |
| 14 | Dropdown "Insights" tidak menutup dengan Escape | klik / keyboard | Menekan Escape TIDAK menutup dropdown, dan tombol "Insights" lalu tertutup oleh overlay-nya sendiri sehingga tidak bisa diklik lagi — cacat live teramati | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2 — cacat live) |
| 15 | Menu full-screen buka/tutup | klik | Klik "Menu" membuka menu hitam full-screen ("01 CASE STUDIES" … "05 INSIGHTS", About, Contact, Careers, Privacy, Terms, link sosial, kantor NYC / LONDON / DALLAS / DUBAI / SINGAPORE); klik "Close" menutup seketika dan kembali ke posisi scroll | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2) |
| 16 | Hover "Insights" menggarisbawahi | hover | Hover "Insights" menggarisbawahinya (link nav di-underline secara default) | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, Environment 2) |
| 17 | Isi/durasi video autoplay | auto | Isi, durasi, dan autoplay video tidak bisa diamati karena semua video "Unable to play media" di browser ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati video di browser tempat video bisa main, catat isi, durasi, dan autoplay |
| 18 | Panah carousel testimonial ("→" di samping "1— 10") | klik | Perilaku panah next testimonial tidak dites | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik panah "→" dan catat pergantian item + counter |
| 19 | Hover kartu case-study | hover | Perubahan hover pada kartu case-study tidak dites | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover kartu case-study dan catat perubahannya |
| 20 | Newsletter sign-up | — | Sign-up newsletter tidak dicoba (sesuai aturan) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati form signup (tanpa mengirim) dan catat field + label tombol |
## 9. ALUR (jika ada)
- Tidak ada alur keranjang/checkout/pencarian. Satu-satunya alur: navigasi — klik tautan nav/footer → halaman terkait; klik filter grid → grid berubah; klik prev/next carousel → testimoni berganti; isi field email signup (pengiriman form TIDAK dilakukan saat observasi; perilaku setelah submit TIDAK tercatat).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0, Environment 2). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop. Replika memakai fallback responsif dasar (nav menumpuk, grid 1 kolom, kartu menumpuk) dan menandainya sebagai asumsi, bukan hasil observasi.

## 11. YANG TIDAK ADA
- Tidak ada tombol CTA lain di hero selain "Explore our engagements" (catatan Tole).
- Tidak ada pengalih bahasa di header atau footer; tidak ada toggle gelap/terang (terkonfirmasi Fase 0).
- Tidak ada tautan login di nav atau footer; tidak ada halaman di balik login/paywall yang teramati.
- Tidak ada kolom pencarian, keranjang, atau checkout.
- Tidak ada popup, modal, atau banner cookie yang teramati selama kunjungan.
- Tidak ada pemutar video/audio yang berfungsi — elemen video ada tapi "Unable to play media".
- TIDAK DIBANGUN (sengaja, karena tidak ada di situs asli atau tidak terobservasi): selected-work strip tambahan antara testimoni dan method (rekomendasi audit format lama Tole — BUKAN situs asli); tiga judul artikel thought-leadership sebagai tautan (rekomendasi audit lama Tole); kontrol pause carousel dan dot navigation (rekomendasi audit lama Tole — carousel aslinya tidak terverifikasi punya kontrol itu); halaman Services, About, Insights, dan halaman footer-only (hanya terlihat sebagai tautan, tidak dibuka); halaman Shop (tautan ada, isi tidak dibuka).
- Catatan format lama Tole (bagian "IMPROVEMENT RECOMMENDATIONS" dan "GENERATION PROMPT" di prompt.md) merekomendasikan MENAMBAH elemen dan "memperbaiki" carousel/nav — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menerapkan rekomendasi itu. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK TESTIMONI 7 ITEM: catatan Tole (text/DOM fetch) memuat quote lengkap untuk Annie Pei (Nomina), Nathan Hallmark (FasterLines), Hicham Chahine (Ninjas in Pyjamas), Camilla Cornwell (Goodnotes), Blake Eastman (Outten & Golden), Russell Banzon (Cresta), Amber Fetterman (Irys). Fase 0 (tampilan browser live) memotong ketujuh quote itu sehingga hanya nama yang tercantum. Build mengikuti Fase 0 — ketujuh quote itu TIDAK dikutip lengkap di replika. Perlu cek ulang live untuk memastikan teks lengkapnya tampil.
- KONFLIK GRID HOMEPAGE: catatan Tole (§8) menyatakan homepage TIDAK menampilkan grid case-study ("a visitor must go to engagements or work pages to see actual rebrands"). Fase 0 (§c) mendeskripsikan grid case-study yang bisa difilter sebagai bagian dari situs (tanpa posisi halaman yang eksplisit). Build mengikuti Fase 0: grid filter ditampilkan di homepage (setelah statement) dan di /work. Posisi grid di homepage adalah sintesis, bukan hasil observasi posisi.
- KONFLIK NAV: catatan Tole menyatakan text fetch tidak mengekspos daftar label nav lengkap untuk homepage. Fase 0 (browser live) memverifikasi nav: Case Studies, Method, Programs, Services, Insights, About, Work with us. Build mengikuti Fase 0. (Catatan Tole juga menyebut CTA "Talk to OrbitDesk Press®" dan tautan Services/Engagements/Work/FAQ dari halaman terindeks — tidak diverifikasi di Fase 0, tidak dibangun sebagai nav.)
- KONFLIK ARSITEKTUR: generation prompt Tole membangun situs sebagai SATU HALAMAN ("one single-page site"). Fase 0 memverifikasi situs ini BANYAK HALAMAN (homepage + /work + /motto-method + /programs dibuka live). Build mengikuti Fase 0: multi-page.
- KONFLIK LOKASI: catatan Tole menyebut kantor di NYC (Fulton Center, Broadway, Lower Manhattan), London, Berlin, dan Dallas. Footer live (Fase 0) hanya menyebut "NYC | DAL | LDN" (tanpa Berlin). Build mengikuti footer live; Berlin hanya dicatat dari Tole, bukan ditampilkan sebagai lokasi footer.
- KONFLIK ANGKA: catatan Tole menyebut "For 21 years" (About) dan "two decades and 1,200+ brands" (Programs) serta FAQ "more than 1,200 companies across 99 countries". Angka-angka ini berasal dari sumber berbeda (halaman homepage vs Programs vs FAQ terindeks) — masing-masing dikutip di tempatnya sendiri, tidak disatukan.
- Services / About / Insights: hanya terlihat sebagai tautan di Fase 0, tidak dibuka. Catatan Tole memuat isi /services (empat area: Brand Strategy, Brand Culture, Brand Identity, Brand Experience + sektor + engagement Flagship®/FullSail®/FastTrack®), /services/flagship ("Typically completed in 16-24 weeks"), /services/fullsail, /faq ("Founded in 2005, we've partnered with more than 1,200 companies across 99 countries", "between 8-12 experienced teammates"), dan halaman kantor NYC — SEMUA dibaca via konten terindeks, bukan dibuka live di Fase 0. Isi halaman-halaman itu TIDAK dibangun pada pass ini; perlu observasi live langsung sebelum dibangun.
- Program detail: deskripsi tiap program di /programs TIDAK tercatat di Fase 0 (hanya nama + deskriptor dalam kurung). Detail Flagship®/FullSail® di catatan Tole berasal dari halaman /services/*, bukan dari /programs — jangan dipindah ke halaman Programs.
- Method: deskripsi keempat langkah (01–04) TIDAK tercatat — hanya nama langkahnya.
- Case study: judul, klien, dan isi tiap case TIDAK tercatat di kedua sumber (hanya jumlah filter). 33 case tidak bisa dibangun isinya tanpa observasi ulang.
- Testimoni Programs (16 item): nama dan quote TIDAK tercatat di kedua sumber.
- Video: 7 (homepage), 27 (/work), 6 (Programs) elemen video — semuanya "Unable to play media"; isi, durasi, dan posisi TIDAK tercatat.
- Footer: label tombol submit form signup dan placeholder field email TIDAK tercatat. Pengelompokan label ke tiga kolom mengikuti Fase 0 (Company/Discover/Learn); URL tiap tautan footer TIDAK tercatat (tautan memakai href penanda kecuali halaman yang dibangun).
- Sosial footer: hanya label (LinkedIn, Instagram, Facebook); URL tidak tercatat.
- "A branding partner for the visionary, the culture-driven, the bold." + "Work With Us" / "Talk to OrbitDesk Press®" — kalimat penutup ini berasal dari halaman kantor NYC di catatan Tole, BUKAN dari footer yang teramati di Fase 0. Tidak dibangun sebagai footer; perlu verifikasi apakah kalimat itu memang ada di footer.
- "Explore our engagements", tagline strip, thought leadership, method teaser, dan About section homepage — hanya dari catatan Tole (text/DOM fetch), tidak disebut di Fase 0. Dikutip apa adanya dari Tole; posisi relatifnya terhadap grid case-study tidak terverifikasi.
- Jumlah kolom grid, judul halaman (title tag), dan layout tablet/mobile: tidak tercatat — belum terverifikasi. (Perilaku header saat scroll dan loader/preloader terverifikasi live 23 Nov 2026 — lihat §8A.)
- Cloudflare: OrbitDesk Press sempat tidak bisa diamati di Environment 1 (Cloudflare Turnstile memblokir semua percobaan), lalu berhasil diamati di Environment 2 pada 22 Nov 21:44–21:46 WIB — homepage langsung dimuat tanpa bot check. Observasi Fase 0 dilakukan dalam 1 menit; cakupan halaman anak terbatas pada /work, /motto-method, /programs. Observasi ulang animasi 23 Nov 2026 juga dilakukan di Environment 2.
- KONFLIK VIDEO (observasi live 23 Nov 2026, Environment 2): situs dirancang seputar video autoplay, tetapi semua video di halaman melaporkan "Unable to play media" (6+ instance di homepage, ditandai [disabled]) — semua poster video adalah still statis di browser ini; isi dan durasi video tidak bisa diamati tanpa browser tempat video bisa main.
- CACAT LIVE DROPDOWN INSIGHTS (observasi live 23 Nov 2026, Environment 2): menekan Escape TIDAK menutup dropdown Insights, dan tombol "Insights" lalu tertutup oleh overlay-nya sendiri sehingga tidak bisa diklik lagi.
- Foto/gambar berhak cipta: portrait testimonial, foto kantor, dan gambar/video case-study tidak bisa disalin mentah — replika memakai blok stand-in netral dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
