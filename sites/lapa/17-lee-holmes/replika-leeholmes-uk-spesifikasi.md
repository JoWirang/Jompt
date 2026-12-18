# SPESIFIKASI REPLIKA — Camille Laurent Nine
# URL: https://camillelaurentnine.example
# JENIS SITUS: Portfolio (desainer UI/UX freelance untuk fashion & music brands)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/lapa-research-2-2026-11-22.md (section 7,
# observasi live 22 Nov 2026 — SATU-SATUNYA sumber fakta observasi) dan
# ~/workspace/replika-website/lapa-fase-0-batch2-2026-11-22.md (section 7,
# Fase 0: jenis situs, peta situs, sifat konten).

---

## 1. IDENTITAS
- Nama situs: Camille Laurent Nine
- URL: https://camillelaurentnine.example
- JENIS SITUS: Portfolio — desainer UI/UX freelance untuk fashion & music brands (clothing brands). Satu homepage panjang yang mempresentasikan jasa desain + build website, aplikasi, dan internal tools untuk clothing brands, dengan galeri karya (case study), proses, layanan, testimoni, tentang, FAQ, dan kontak.
- Gallery: https://camillelaurentnine.example — Categories Design, Portfolio, Software. Colors: White, Black. Typeface listed: neutral grotesque. No Collection listed on the detail page. Published: 2026. Gallery tabs: Home, OG Image.
- Deskripsi Gallery (verbatim): "Designer with 8+ years of experience. I design websites, apps and internal tools for independent fashion and music brands, and can build them too."
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: SATU homepage panjang secara efektif, dengan section Work, Services, About, Testimonials, FAQ, Contact. Menu atas (Home, Work, Services, About) dan footer mengulang tautan yang sama, dan TIDAK TERVERIFIKASI di Fase 0 apakah itu halaman terpisah atau anchor dalam halaman. Replika ini membangunnya sebagai SATU halaman dengan anchor in-page (lihat §12).
- Halaman utama (ditiru dulu): Homepage — https://camillelaurentnine.example — semua section dicapai lewat anchor in-page.
- Case study yang disebut di Fase 0 sebagai case study di halaman: Volt Next, Rota (Health Service), Skyline (Roxie), Tourly, Marlow Bank, Barrow Bank. Nama-nama ini tercatat di Fase 0, tetapi TIDAK ada detailnya (judul, deskripsi, gambar) di research file — lihat §12. Dua kartu case yang detailnya tercatat di research file adalah NIGHT SHIFT CLOTHING dan WELLSPRING (lihat §7.4).
- Tidak ada login/paywall.
- Sifat konten: sebagian besar STATIS (teks dan angka tetap). Ada showreel dan dua video case study — tampilan browser melaporkan "Unable to play media" (keberadaan konten terkonfirmasi, pemutaran tidak terverifikasi). Tanpa audio, peta, atau 3D. Inggris saja; mode terang saja; tanpa toggle dark mode.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: putih ~#FFFFFF (perkiraan)
- Teks utama: hitam ~#000000–#111111 (perkiraan)
- Tombol pill: hitam ~#000000 (perkiraan) dengan teks putih
- Teks sekunder: abu-abu (perkiraan, tidak ada hex tercatat)
- Latar: tanda plus/cross samar abu-abu muda ~#E5E5E5–#EEEEEE (perkiraan) tersebar di background
- Dialog cookie: hitam ~#000000 (perkiraan) dengan teks putih
- Tidak ada warna aksen lain yang terverifikasi live. Tidak ada hex codes yang tercatat di research file — semua hex di atas adalah perkiraan visual.

## 4. TIPOGRAFI
- Display headline: huge, tall, condensed serif-style display headline (teramati live), huruf kapital semua, berat tidak dicatat secara pasti — jangan ditebak; pakai condensed serif yang mirip dengan berat sedang.
- Nav dan label: small uppercase sans-serif.
- Body copy: regular sans-serif.
- Wordmark "Camille Laurent Nine": ornate serif.
- Typeface menurut Gallery: neutral grotesque. Nama font ini TIDAK terverifikasi live — research file mencatat "No font name invented" untuk tipografi yang teramati live. Jangan klaim neutral grotesque sebagai font yang terverifikasi di situs live; pakai pendekatan sistem yang mirip (lihat §12).
- Radius sudut: tombol berbentuk pill (membulat penuh). Radius elemen lain tidak tercatat.
- Bayangan: tidak tercatat.
- Garis pemisah: area showreel berupa persegi panjang ber-border (lihat §7.2).

## 5. LAYOUT UMUM
- Satu halaman panjang, latar putih, teks hitam.
- Header: satu baris di atas — wordmark kiri, badge ketersediaan di tengah, menu tengah, tombol pill kanan.
- Tanda plus/cross samar abu-abu muda tersebar di background halaman.
- Jarak antar-section, lebar maksimum, dan padding sisi tidak tercatat secara angka — bangun mengikuti proporsi yang teramati (lebar penuh dengan margin sisi yang longgar, section dipisah spasi besar).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header / navigasi atas (fixed — perilaku saat scroll tidak tercatat; lihat §12)
2. Hero — label, headline, subcopy, tombol "Book a call with Cam →", "(SCROLL)", badge "DESIGNER & DEVELOPER — 9+ YEARS EXPERIENCE", area showreel ber-border kosong (kanan-bawah)
3. "CLIENTS" — "1 — 2" — logo Night Shift Clothing, "+ NIGHT SHIFT CLOTHING +", potret Camille Laurent Nine, video showreel "Camille Laurent Nine showreel"
4. "(WORK)" — "Send email →", kartu case NIGHT SHIFT CLOTHING dan WELLSPRING
5. "(PROCESS)" — 4 langkah yang bisa diklik, lalu "Sound good?" + "Book a call →"
6. "(SERVICES)" — 3 blok layanan + gambar/video Night Shift Product Management app
7. "(TESTIMONIALS)" — potret Rory Vale, "Night Shift Clothing", tombol "Previous testimonial" / "Next testimonial"
8. "(ABOUT)" — "(EST. 2017)", "Hey, I'm Camille Laurent Nine…", "Mr. Camille Laurent Nine (Cam)", dua paragraf terpotong
9. "(FAQ)" — "Got more questions?", "Book a call with Cam →", 8 pertanyaan (pertama expanded)
10. "(CONTACT)" — "Outgrown your setup? Let's talk (CONTACT)" + footer
11. Dialog cookie kanan-bawah (tetap tampil): "This website uses Cookies" + tombol "Accept"

## 7. PER SECTION
### 7.1 Header / navigasi atas
- Kiri: wordmark "Camille Laurent Nine" (ornate serif).
- Tengah: "◆ (AVAILABLE FOR NEW PROJECTS)".
- Menu tengah: "WORK", "SERVICES", "ABOUT" (urutan ini seperti tercatat di research file; Fase 0 menyebut menu atas "Home, Work, Services, About" — "Home" tidak tercatat sebagai item menu di research file; lihat §12).
- Kanan: pill hitam "Start a project →".
- Tidak ada: ikon pencarian, keranjang, pengalih bahasa, hamburger (di desktop yang teramati).

### 7.2 Hero
- Label (rata kanan di capture): "UI/UX DESIGN FOR CLOTHING BRANDS".
- Headline (huge, tall, condensed serif-style, kapital semua): "Websites and apps that just feel right." (live 23 Nov 2026, batch 17; headline lama "WEBSITES AND APPS FOR CLOTHING BRANDS THAT HAVE OUTGROWN THEIR SETUP" — lihat §12).
- Subcopy (verbatim): "I design and build custom shops, and the tools behind them, for clothing brands. One person from first call to launch, so what you sign off is what goes live."
- Tombol: pill hitam "Book a call with Cam →".
- Bawah hero: "(SCROLL)".
- Badge tengah: "DESIGNER & DEVELOPER — 9+ YEARS EXPERIENCE".
- Area showreel kanan-bawah: persegi panjang ber-border KOSONG di capture — bangun sebagai placeholder ber-border, lihat §12.
- TIDAK ADA tombol lain di hero.

### 7.3 "CLIENTS"
- Judul section: "CLIENTS".
- Penomoran: "1 — 2".
- Isi: logo Night Shift Clothing, "+ NIGHT SHIFT CLOTHING +", dan potret Camille Laurent Nine.
- Video "Camille Laurent Nine showreel" ada di page data (tidak bisa diputar — "Unable to play media").
- Teks lain di section ini tidak tercatat.

### 7.4 "(WORK)"
- Judul section: "(WORK)".
- Tautan di section: "Send email →".
- Kartu case 1: "NIGHT SHIFT CLOTHING" — deskripsi (verbatim, TERPOTONG apa adanya): "Every product used to go from concept to release inside one spreadsheet. That was fine for product m…" — dengan gambar interface aplikasi product-management.
- Kartu case 2: "WELLSPRING" — deskripsi (verbatim, TERPOTONG apa adanya): "Website design for a charity selling merch and art to fund clean water, energy and food for indigeno…".
- Tidak ada kartu case lain yang deskripsinya tercatat di research file.

### 7.5 "(PROCESS)"
- Judul section: "(PROCESS)".
- 4 langkah yang bisa diklik (verbatim, masing-masing TERPOTONG apa adanya):
  1. "1 We'll talk through your brand, your customers and what's not working. Then I'll send a quote and boo…"
  2. "2 Design is the core of what I do. I'll research, map out the user flows and design the screens, then…"
  3. "3 If you want me to build it, I will, so nothing gets lost in translation. If you've already got a dev…"
  4. "4 Whoever builds it, I'll check it against the design before launch and stick around afterwards so y…"
- Setelah langkah ke-4: "Sound good?" dan tombol "Book a call →".
- Perilaku klik tiap langkah (apa yang berubah saat diklik) tidak tercatat — lihat §12.

### 7.6 "(SERVICES)"
- Judul section: "(SERVICES)".
- Blok 1: "WEBSITES AND STOREFRONTS" — deskripsi (verbatim, TERPOTONG apa adanya): "Shop and site design built around your brand rather than a theme you've had to bend to fit, with you…"
- Blok 2: "APPS AND PRODUCT DESIGN" — deskripsi (verbatim, lengkap seperti tercatat): "User flows, screens and design systems for apps that people actually find easy to use."
- Blok 3: "THE TOOLS BEHIND THE SCENES" — deskripsi (verbatim, TERPOTONG apa adanya): "Sampling, approvals, release calendars and internal tools your team uses every day, redesigned so th…"
- Section ini menyertakan gambar/video aplikasi Night Shift Product Management (tidak bisa diputar — "Unable to play media").

### 7.7 "(TESTIMONIALS)"
- Judul section: "(TESTIMONIALS)".
- Isi: potret Rory Vale, "Night Shift Clothing", dengan tombol "Previous testimonial" dan "Next testimonial".
- ISI KUTIPAN TESTIMONI TIDAK TERCATAT di research file — jangan dikarang. Replika menampilkan nama dan perusahaan saja, tanpa kutipan (lihat §12).

### 7.8 "(ABOUT)"
- Judul section: "(ABOUT)".
- Label: "(EST. 2017)".
- Teks (verbatim): "Hey, I'm Camille Laurent Nine, a designer with 9+ years of experience."
- Label/nama: "Mr. Camille Laurent Nine (Cam)".
- Paragraf 1 (verbatim, TERPOTONG apa adanya): "I got into alternative fashion around 2010 through a metalcore band, then found Night Shift, and I…"
- Paragraf 2 (verbatim, TERPOTONG apa adanya): "In my spare time I go to gigs and festivals, watch films, play video games, get tattooed (I'm still…"
- PENTING — KONFLIK ANGKA PENGALAMAN: Gallery menulis "8+ years" ("Designer with 8+ years of experience"), halaman live menulis "9+ years" (badge hero "DESIGNER & DEVELOPER — 9+ YEARS EXPERIENCE" dan About "a designer with 9+ years of experience"). Spesifikasi ini mengikuti LIVE: 9+ years di mana-mana. Konflik dicatat di §12.

### 7.9 "(FAQ)"
- Judul section: "(FAQ)".
- Subjudul: "Got more questions?"
- Tombol: "Book a call with Cam →".
- 8 pertanyaan; yang pertama expanded, 7 lainnya collapsed. Jawaban awal singkat untuk yang collapsed TERCATAT di research file dan disalin apa adanya (termasuk yang terpotong):
  1. (expanded) "How long does a project take?" — "Design projects usually take around 3+ weeks, and design and build is 6+ weeks. The exact timeline d…" (TERPOTONG apa adanya)
  2. (collapsed) "Do you build it too, or just design?" — "Both. I can design and build it, or design it and work alongside your developer…"
  3. (collapsed) "Do you use Shopfront?" — "Most clothing brands I work with are on Shopfront, so yes…"
  4. (collapsed) "How involved will I be in the process?" — "Very. You'll review and sign off the design before anything gets built…"
  5. (collapsed) "What do I need to provide?" — "Your brand assets (logo, fonts, colours) and a few references…"
  6. (collapsed) "How does payment work?" — "A 50% deposit is required upfront before any work begins. For design and build, 25% is due when the…"
  7. (collapsed) "Do you provide ongoing support?" — "Yes. Every project includes one week of free support after launch or handover…"
  8. (collapsed) "Do you work with clients outside the UK?" — "Yes, I'm happy to work with clients from anywhere…"
- Syarat pembayaran (dari FAQ + ringkasan research file): deposit 50% di muka, 25% di tahap berikut (kalimat tidak lengkap di capture), 1 minggu dukungan gratis setelah launch/handover.
- Harga: TIDAK ADA daftar harga tetap — harga per proyek ("I'll send a quote").

### 7.10 "(CONTACT)" + Footer
- Judul section: "(CONTACT) Outgrown your setup? Let's talk (CONTACT)".
- Footer, kolom "(NAVIGATION)": Home, Work, About, Services, Testimonials.
- Footer, kolom "(SOCIALS)": YouTube, Instagram, LinkedIn, X/Twitter, TikTok.
- Footer, kolom "(LET'S CHAT)": Book a call, Send email, WhatsApp.
- Baris bawah: "©2026 Camille Laurent Nine", "Back to top".
- Dialog cookie kanan-bawah: "This website uses Cookies" dengan tombol "Accept".
- Alamat email/telepon/alamat fisik TIDAK tercatat di research file — jangan dikarang.

## 8. KOMPONEN & INTERAKSI
- Nav dengan badge ketersediaan "◆ (AVAILABLE FOR NEW PROJECTS)".
- Headline raksasa (condensed serif).
- Area showreel: persegi panjang ber-border kosong di capture; video showreel ada di page data tapi "Unable to play media" — pemutaran tidak terverifikasi.
- Client strip: "CLIENTS" dengan penomoran "1 — 2".
- Kartu case kerja (WORK): 2 kartu dengan deskripsi terpotong.
- Process: 4 langkah yang bisa diklik (perilaku klik tidak tercatat — lihat §12).
- 3 blok layanan.
- Testimonial: tombol "Previous testimonial" / "Next testimonial" (isi kutipan tidak tercatat; perilaku pergantian tidak bisa diverifikasi tanpa isi — lihat §12).
- FAQ accordion: item pertama expanded, sisanya collapsed; item bisa dibuka/ditutup (klik).
- Footer kontak dengan 3 kolom tautan.
- Dialog cookie kanan-bawah dengan tombol "Accept".
- Animasi/interaksi yang benar-benar teramati: headline tampak pixelated/blurred pada baris bawahnya di capture pertama, konsisten dengan efek load-in; FAQ bisa dibuka (item pertama expanded); tombol Prev/Next testimoni ada. Video showreel dan case study terdaftar sebagai "Unable to play media" di page data, jadi tidak ada pemutaran video yang terverifikasi.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Pola piksel/cross melayang | kontinu | Bentuk plus/cross piksel samar melayang di seluruh halaman; sampling piksel 4,35% / 0,74% / 3,27% titik berubah per interval 2,5 detik, alias gerakan intermiten | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 17) |
| 2 | Headline hero pixelated/dissolving saat load | load | Tidak ada preloader yang teramati; capture pertama sudah menampilkan headline hero ("Websites and apps that just feel right." dengan "Design." / "Build." / "Ship." / "THEIR SETUP") yang tampak pixelated/dissolving; efek pixelasi bertahan di baris headline bawah dan pada gambar di capture berikutnya | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 17) |
| 3 | Transisi scroll interstitial logo "Camille Laurent Nine" | scroll | Scroll satu halaman mendarat di layar putih yang sebagian besar kosong dengan logo raksasa "Camille Laurent Nine" di tengah, antara hero dan Work | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 17) |
| 4 | Preview hover work "Night Shift" | hover | Hover link work "Night Shift" memunculkan preview berpiksel besar dari antarmuka aplikasi Night Shift di atas setengah kiri layar | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 17) |
| 5 | Carousel testimoni "Next" | klik | Klik "Next" memajukan kutipan ke Tess Marlow, Founder of Brightfield Minds ("It's hard to articulate how fantastic my experience was working with Cam...") | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 17) |
| 6 | FAQ accordion + gambar mengambang "Collaboration" | klik | Klik "How long does it typically take to build a website?" mengembangkan jawaban ("Typically, we can ship a website in just 2 weeks..."), mengubah + menjadi −, dan gambar mengambang "Collaboration" dengan tombol "Close" muncul | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 17) |
| 7 | Pemutaran showreel | auto | Gambar poster showreel berubah antar capture (kolase oranye/biru, lalu gambar hoodie), mengindikasikan gerakan, tapi playback tidak terkonfirmasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: putar showreel, catat isi, kontrol, dan apakah video atau gambar bergerak |
| 8 | Video Work (Night Shift, DAHLIA JEANS, W1TTY, Zebra) | auto | Semua video Work menampilkan "Unable to play media." — video tidak main di browser ini; isi dan pemutaran tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: putar keempat video Work di browser lain, catat isi dan kontrolnya |
| 9 | Perilaku klik Process 4 langkah | klik | 4 langkah bisa diklik menurut riset 22 Nov, tetapi perilaku klik tiap langkah tidak tercatat dan tidak dites di batch 17 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap langkah Process, catat apa yang berubah |
| 10 | Fade-in / parallax intro | scroll | Teks intro sangat besar ("We're a design studio helping brands win...", dengan DESIGN / BUILD / SHIP sebagai glyph outline raksasa) teramati, tetapi tidak ada fade-in atau parallax yang terisolasi di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll perlahan di area intro, catat fade-in/parallax bila ada |
- State: loading state tidak tercatat; empty/no-data, error, dan disabled state tidak ada di situs ini sejauh yang teramati.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini.
- Satu-satunya alur: navigasi anchor (menu → section dalam homepage; footer → section yang sama / tautan eksternal sosial); tombol "Book a call" / "Start a project" (tujuan tautan tidak tercatat — lihat §12); tombol "Accept" pada dialog cookie.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran viewport observasi tidak tercatat secara angka di research file — layout tablet/mobile BELUM TERVERIFIKASI. Jangan asumsikan layout mobile dari layout desktop. Replika memakai fallback responsif dasar dan mencatatnya sebagai asumsi di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada daftar harga tetap (harga per proyek, "I'll send a quote").
- Tidak ada form apa pun (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada popup/modal lain selain dialog cookie; tidak ada newsletter, langganan, akun/login, keranjang, checkout.
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search; tidak ada peta, penampil 3D, atau embed sosial yang terverifikasi; tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada tombol CTA lain selain yang tercatat di §7 ("Start a project →", "Book a call with Cam →", "Book a call →", "Send email →").

## 12. YANG BELUM PASTI
- KONFLIK ANGKA PENGALAMAN: Gallery menulis "8+ years", halaman live menulis "9+ years" (badge hero "DESIGNER & DEVELOPER — 9+ YEARS EXPERIENCE" dan About "a designer with 9+ years of experience"). Spesifikasi ini mengikuti LIVE (9+). Perlu dicek ulang di situs asli bila Gallery diperbarui.
- KONFLIK HEADLINE HERO — observasi live 23 Nov 2026 (batch 17): headline hero live "Websites and apps that just feel right." (dengan "Design." / "Build." / "Ship." / "THEIR SETUP"), BUKAN "WEBSITES AND APPS FOR CLOTHING BRANDS THAT HAVE OUTGROWN THEIR SETUP" seperti di §7.2 lama. Keputusan 23 Nov (aturan live-wins): §7.2 + prompt + build diperbaiki mengikuti live; teks lama mungkin berasal dari pembacaan Fase 0 yang salah atau section lain — jangan pakai sebagai headline hero.
- Menu atas: research file mencatat item menu "WORK", "SERVICES", "ABOUT" (tanpa "Home"); Fase 0 menyebut menu atas "(Home, Work, Services, About)". Apakah "Home" adalah item menu terpisah atau hanya tautan logo/footer — TIDAK TERVERIFIKASI. Replika membangun menu sebagai anchor in-page (Home → atas halaman, Work → #work, Services → #services, About → #about) dan mencatat asumsi ini.
- Arsitektur halaman: Fase 0 TIDAK memverifikasi apakah Work/Services/About/Testimonials adalah halaman terpisah atau anchor dalam homepage. Replika membangun SATU homepage panjang dengan anchor; bila ternyata halaman terpisah, perlu observasi ulang dan build ulang per halaman.
- Area showreel kanan-bawah hero: persegi panjang ber-border KOSONG di capture; video "Camille Laurent Nine showreel" ada di page data tapi "Unable to play media". Isi visual showreel tidak terverifikasi — replika memakai placeholder ber-border kosong.
- Deskripsi case NIGHT SHIFT CLOTHING dan WELLSPRING TERPOTONG di page data ("…") — disalin apa adanya, JANGAN dilengkapi. Kelanjutan kalimat tidak diketahui.
- 4 langkah PROCESS masing-masing TERPOTONG ("…") — disalin apa adanya, JANGAN dilengkapi. Perilaku klik tiap langkah tidak tercatat (apa yang berubah saat diklik) — replika menampilkannya sebagai langkah yang bisa diklik tanpa perubahan konten yang dikarang.
- Deskripsi layanan pertama ("WEBSITES AND STOREFRONTS") dan ketiga ("THE TOOLS BEHIND THE SCENES") TERPOTONG ("…") — disalin apa adanya.
- Isi kutipan testimoni TIDAK TERCATAT — replika tidak menampilkan kutipan apa pun. Jumlah total testimoni tidak tercatat, jadi perilaku tombol "Previous testimonial" / "Next testimonial" tidak bisa diverifikasi.
- Jawaban FAQ pertama TERPOTONG ("The exact timeline d…") — disalin apa adanya. Kalimat syarat pembayaran 25% tidak lengkap ("25% is due when the…") — tonggak pastinya tidak diketahui.
- Case study Volt Next, Rota (Health Service), Skyline (Roxie), Tourly, Marlow Bank, Barrow Bank (Fase 0) — nama saja yang tercatat; tidak ada judul, deskripsi, atau gambar di research file. Replika TIDAK membuat kartu untuk keenamnya — perlu observasi ulang bila harus ditampilkan.
- Tujuan tautan tombol "Book a call with Cam →", "Start a project →", "Book a call →", "Send email →", dan tautan footer (sosial, "Book a call", "Send email", "WhatsApp") — href tidak tercatat di research file. Replika memakai href "#" untuk tautan yang tujuannya tidak terverifikasi.
- Perilaku header saat scroll (fixed/menyusut/hilang) tidak tercatat.
- Layout tablet/mobile belum terverifikasi.
- Font: Gallery mencantumkan neutral grotesque, tetapi nama font TIDAK terverifikasi live ("No font name invented" di research file). Replika memakai pendekatan sistem (condensed serif untuk headline, sans-serif untuk isi).
- Foto/gambar berhak cipta (potret Camille Laurent Nine, potret Rory Vale, logo Night Shift Clothing, gambar interface aplikasi product-management, gambar/video Night Shift Product Management app): tidak bisa disalin mentah — replika memakai pengganti paling mirip (placeholder berlabel sesuai deskripsi) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: tidak ada harga live/stok/feed yang terverifikasi; video showreel dan case study tidak bisa diputar saat observasi — nilainya adalah snapshot saat observasi 22 Nov 2026.
- Temuan baru 23 Nov 2026 (observasi live batch 17, lihat §8A): (a) FAQ — pertanyaan yang diklik live adalah "How long does it typically take to build a website?" dengan jawaban "Typically, we can ship a website in just 2 weeks...", BERBEDA dari daftar §7.9 (pertanyaan pertama "How long does a project take?", jawaban 3+ minggu / 6+ minggu) — perlu observasi ulang untuk memastikan apakah ini item FAQ yang berbeda atau wording/jawaban berubah; klik FAQ juga memunculkan gambar mengambang "Collaboration" dengan tombol "Close", yang tidak tercatat di riset 22 Nov. (b) Testimoni — klik "Next" live memajukan kutipan ke Tess Marlow, Founder of Brightfield Minds, sehingga klaim §7.7 "ISI KUTIPAN TESTIMONI TIDAK TERCATAT" sudah tidak berlaku penuh; jumlah total testimoni masih tidak tercatat. (c) Showreel — gambar poster berubah antar capture (kolase oranye/biru, lalu hoodie), sehingga area showreel tidak kosong seperti di capture 22 Nov (§7.2); playback tetap belum terkonfirmasi. (d) Tidak ada preloader yang teramati di batch 17.
