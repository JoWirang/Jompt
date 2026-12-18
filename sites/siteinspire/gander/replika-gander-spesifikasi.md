# Spesifikasi Replika 1:1 — Oakhaven Studio Nine

- URL: https://oakhavenstudionine.example
- Jenis situs: Agensi kreatif / branding (company profile + portofolio work)
- Tanggal observasi: Kamis, 26 November 2026 (observasi visual live desktop, viewport 1919×998, sekitar 13:14–13:22 +03 / 10:14–10:22 UTC)
- Sumber: `inspeksi-visual-batch30-2026-11-26.md` (section "Oakhaven Studio Nine", baris 63–74)
- Catatan: nilai hex di bawah ini adalah perkiraan visual dari screenshot, bukan nilai dari stylesheet.

## §1 IDENTITAS

- Nama situs: Oakhaven Studio Nine
- URL: https://oakhavenstudionine.example
- Jenis situs: Agensi kreatif/branding pemenang penghargaan (bukan toko produk).
- Judul halaman homepage: "Oakhaven Studio Nine".
- Judul halaman lain yang teramati: "Oakhaven Studio Nine | Contact" (/contact), "Oakhaven Studio Nine | Careers" (/careers), "Oakhaven Studio Nine | Studio" (/studio), "Page not found" (halaman 404).
- Layanan yang ditawarkan: Strategy, Brand Identity, Verbal Identity, Packaging Design, Illustration, Creative Direction, Web Design, Campaigns dan Brand Activations, dalam proses tiga langkah: "01 Strategic Foundation", "02 Brand Metamorphosis", "03 Activation & Launch".
- Didirikan: 2015 (menurut /studio). Berbasis di New York. Four-day week (Senin–Kamis).
- TIDAK ada subscription plan, nama plan, harga, toggle billing, free plan, atau trial di mana pun yang teramati — ini agensi branding, bukan layanan subscription.
- Bahasa situs: Inggris. Tidak ada mode gelap/terang yang teramati.

## §2 PETA SITUS

Situs banyak halaman. Halaman utama yang ditiru: homepage + /work, /studio, /contact, /careers, dan halaman 404 situs.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://oakhavenstudionine.example | — |
| Work | https://oakhavenstudionine.example | Nav "WORK", footer "Work", link "All Work" homepage |
| Studio (padanan About) | https://oakhavenstudionine.example | Nav "STUDIO", footer "Studio", link "Our Studio →" homepage |
| Contact | https://oakhavenstudionine.example | Nav "CONTACT", footer "Contact" |
| Careers | https://oakhavenstudionine.example | Footer "Careers" |
| Halaman 404 situs | /pricing, /about, /blog (URL langsung, semuanya 404) | URL langsung (tanpa redirect, URL tidak berubah) |

- Halaman yang TIDAK ada di situs ini: /pricing, /about, /blog — semuanya mengembalikan halaman 404 situs yang sama (judul browser "Page not found").
- "Skip to content" adalah link pertama di DOM.
- Titik "•" menandai halaman saat ini di nav header.
- Halaman case-study work individual TIDAK direplikasi sebagai halaman (link-nya tidak diklik saat observasi; tujuannya tidak terverifikasi).
- Tidak ada halaman blog yang berdiri sendiri; padanan terdekat adalah carousel press/news homepage dan /work.
- Tidak ada halaman sign-in yang teramati.

## §3 PALET WARNA

Perkiraan visual dari screenshot (bukan nilai stylesheet):

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar utama halaman |
| Peach pucat | #FBE9D8 | Halaman kosong saat pertama ter-paint sebelum konten memudar masuk |
| Hitam | #111111 | Teks utama, footer (bar hitam) |
| Hijau tunas | #7A9B4A | Tunas hijau kecil di tengah atas saat homepage pertama dimuat |
| Abu-abu placeholder | #CCCCCC | Placeholder abu-abu thumbnail Swehl di /work (saat tidak diputar) |
| Hijau gelap / hutan gelap | #1E2B22 | Ilustrasi hutan gelap halaman 404 |
| Abu-abu muda | #F5F5F5 | Latar blok foto pengganti / area netral di replika |

- Tidak ada warna aksen tunggal yang dominan yang terverifikasi dari stylesheet; situs didominasi putih/hitam dengan foto dan video berwarna.
- Foto asli diganti blok berlabel CSS di replika (bukan foto asli); iframe video diganti panel berlabel (bukan video, bukan iframe).

## §4 TIPOGRAFI

- Judul hero: "Oakhaven Studio Nine" dalam huruf raksasa (huruf kapital semua), berat bold (teramati), di atas video hero.
- Font isi: sans-serif bersih, berat regular untuk teks isi, medium–bold (teramati) untuk judul section.
- Tagline hero: "We make brands take flight."; sub-teks: "New York Branding & Design Studio."
- Judul section Services dan heading carousel press/news dirender sebagai gambar (alt: "WHAT WE DO" dan "Latest alt") — di replika ditampilkan sebagai teks heading dengan catatan itu.
- Tidak ada nama font yang terverifikasi dari stylesheet; tidak ada font mono/label khusus yang teramati.

## §5 LAYOUT UMUM

- Full-width dengan container konten; header satu baris (logo kiri atas, nav kanan).
- Hero full-width: huruf "Oakhaven Studio Nine" raksasa di atas video (panel sizzle), tagline di bawahnya, indikator "scroll" di kanan bawah.
- Grid Work multi-kolom di desktop (jumlah kolom persis tidak tercatat).
- Section berurutan dari atas ke bawah, dipisah jarak vertikal.
- Footer: bar hitam.
- Radius sudut: 0 atau sangat kecil (teramati: tampilan minimal).
- Bayangan: tidak ada bayangan yang teramati pada kartu.

## §6 URUTAN SECTION PER HALAMAN

### Homepage (https://oakhavenstudionine.example)
1. Header (logo "goose" kiri atas; "WORK", "STUDIO", "MAKE 🌱 MEADOWS", "CONTACT"; titik "•" menandai halaman saat ini)
2. Hero (H1 "Oakhaven Studio Nine" raksasa di atas video; "We make brands take flight."; "New York Branding & Design Studio."; indikator "scroll" kanan bawah; TIDAK ada tombol CTA hero)
3. Intro ("Welcome to the Ganderverse. …")
4. Grid Work + link "All Work" (7 karya: Stiller's Soda, Yellowbird, Celebrate Brooklyn, Graza, Swehl, Drumroll, Smallhold)
5. Services (heading gambar "what we do", alt "WHAT WE DO"; daftar layanan; link "Our Studio →"; sub-list layanan)
6. Carousel press/news (heading gambar, alt "Latest alt"; 9 item; tombol prev/next)
7. Meadows ("We’ve got plans for the planet.", "Follow along", "@makemeadows")
8. Footer (bar hitam)

### Work (/work)
1. Header (sama; "•" di "WORK")
2. Filter ("All, Environmental, Food & Beverage, Arts & Community, Naming, Web Design, Wellness, Retail, Non-Profit")
3. Daftar klien work (25 nama, lihat §7.5)
4. Footer (sama)

### Studio (/studio)
1. Header (sama; "•" di "STUDIO")
2. Intro studio ("Hi, we’re Oakhaven Studio Nine", "founded in 2015", New York, four-day week)
3. Layanan (Strategy, Brand Identity, Verbal Identity, Packaging Design, Illustration, Creative Direction, Web Design, Campaigns, Brand Activations)
4. Proses tiga langkah ("01 Strategic Foundation", "02 Brand Metamorphosis", "03 Activation & Launch")
5. Penghargaan studio
6. Testimoni (4 nama, lihat §7.6)
7. Footer (sama)

### Contact (/contact)
1. Header (sama; "•" di "CONTACT")
2. Teks sapaan + link email (Project Inquiries, Careers & Internships, Press) — TIDAK ADA form
3. Footer (sama)

### Careers (/careers)
1. Header (sama)
2. "Open Positions:" — "None at this time. Please stay tuned!" + email hello@oakhavenstudionine.example
3. Footer (sama)

### Halaman 404 situs (/pricing, /about, /blog)
1. Header (sama)
2. Ilustrasi hutan gelap + teks "It appears you have strayed from the path." + link "Return home →"
3. Footer (sama)

## §7 PER SECTION

### 7.1 Header (semua halaman)
- Kiri atas: logo (mark "goose" Oakhaven Studio Nine).
- Nav, berurutan: "WORK", "STUDIO", "MAKE 🌱 MEADOWS", "CONTACT".
- Titik "•" menandai halaman saat ini.
- "Skip to content" adalah link pertama di DOM.
- Perilaku header saat scroll: tidak tercatat.
- Link "MAKE 🌱 MEADOWS" tidak diklik saat observasi; tujuannya tidak terverifikasi.

### 7.2 Hero (homepage)
- H1: "Oakhaven Studio Nine" dalam huruf raksasa di atas video.
- Tagline: "We make brands take flight."
- Sub-teks: "New York Branding & Design Studio."
- Indikator "scroll" di kanan bawah.
- TIDAK ada tombol CTA hero yang terlihat.
- Video hero adalah iframe embedded "Oakhaven Studio Nine Sizzle Header" (autoplay; adegan berubah di antara screenshot: pria dengan hot dog, lalu minyak zaitun dituang). TIDAK ada tombol play, kontrol pause, timeline, atau durasi yang terlihat. Di replika, hero memakai panel berlabel, BUKAN elemen video dan BUKAN iframe.

### 7.3 Intro (homepage)
- Teks verbatim: "Welcome to the Ganderverse. We’re a team of earth-based creatives whose purpose is to unstick what’s stuck and make the ordinary extraordinary."

### 7.4 Grid Work (homepage)
- Link: "All Work" (→ /work).
- 7 karya, masing-masing dengan tagline verbatim:

| # | Karya | Tagline |
|---|---|---|
| 1 | Stiller's Soda | "...Coming Soon." |
| 2 | Yellowbird | "Keeping hot sauce weird." |
| 3 | Celebrate Brooklyn | "A festival identity that's all about gathering." |
| 4 | Graza | "The nation’s most iconic olive oil brand." |
| 5 | Swehl | "A fresh solution for modern parenting." |
| 6 | Drumroll | "Because life without donuts is no way to live." |
| 7 | Smallhold | "Inviting fungi fanatics to take a dip." |

- Thumbnail Swehl adalah iframe embedded "GNDR_SWEHL_THUMB1" (juga di /work); di screenshot /work tampil sebagai placeholder abu-abu dan tidak diputar. Di replika, thumbnail Swehl adalah panel berlabel, BUKAN video dan BUKAN iframe.
- Link case-study individual TIDAK diklik saat observasi; di replika tampil sebagai link dengan catatan jujur, bukan halaman karangan.

### 7.5 Work (/work)
- Filter (berurutan): "All", "Environmental", "Food & Beverage", "Arts & Community", "Naming", "Web Design", "Wellness", "Retail", "Non-Profit".
- Klien work (berurutan seperti teramati): Celebrate Brooklyn, The Locavore Guide, Pursuit, Graza, Stiller's Soda, Gotham Greens, Pop Up Grocer, Toom, Folkland, OKO, Mamahuhu, Nothing, Magic Spoon, Yellowbird, Wooden Spoon Herbs, Banza, Smallhold, Coconut Bliss, Swehl, Drumroll, Cure, Immi, Happy Viking, Phil’s Finest, Behave.
- Kategori tiap klien TIDAK teramati; filter di replika menampilkan catatan jujur bila filter selain "All" dipilih.

### 7.6 Services (homepage) dan Studio (/studio)
- Heading Services dirender sebagai gambar, alt: "WHAT WE DO".
- Teks layanan: "Strategy, Identity, Packaging, Photo & Video, Web Design, Brand Activation".
- Link: "Our Studio →" (→ /studio).
- Sub-list layanan (homepage): "Strategy" ("Research, Brand Audit, Consumer Interviews, Archetype Development, Positioning…"), "Identity", "Packaging", "Photo & Video", "Web Design", "Brand Activation".
- Layanan di /studio: Strategy, Brand Identity, Verbal Identity, Packaging Design, Illustration, Creative Direction, Web Design, Campaigns, Brand Activations.
- Proses tiga langkah: "01 Strategic Foundation", "02 Brand Metamorphosis", "03 Activation & Launch".
- Intro /studio: "Hi, we’re Oakhaven Studio Nine", "founded in 2015", New York, four-day week.
- Penghargaan studio: "The Dieline Awards: Best of Sustainability (2025)", "Fast Company’s Most Innovative (2024)", "D&AD: Graphite Pencil (2023)".
- Testimoni di /studio menyebut: Andrew Benin, Co-Founder of Graza; Emily Schildt, Founder of Pop Up Grocer; Lauren Haynes, Founder of Wooden Spoon Herbs; Kevin Lee, Co-Founder of Immi. Isi kutipan testimoni TIDAK tercatat verbatim; satu-satunya wording yang berdekatan dengan uang di testimoni, tanpa jumlah atau mata uang: "we rocked a 9% conversion rate for our first 18 months after go-live", "we doubled our revenue", dan "a multiple six figure revenue launch month".

### 7.7 Carousel press/news (homepage)
- Heading dirender sebagai gambar, alt: "Latest alt".
- 9 item (berurutan seperti teramati):
1. "Green Between: A Community Garden Art Exhibition"
2. "Snaxshot Feature: Stiller's is more than a nostalgic sip"
3. "Oakhaven Studio Nine named one of the most influential design companies of 2024 by Fast Company"
4. "Awards: Yellowbird takes 1st place in The Dieline's Best in Packaging 2024"
5. "Fast Company Feature: Graza is cracking open a new way to refill its iconic bottles"
6. "Pursuit Bash 2024"
7. "Awards: Smallhold wins The Dieline's "Best of Food" award"
8. "Meadows: Companion Planting Guide"
9. "Forbes Feature: Busy Philipps Takes On A Sweet New Role As Investor And Advisor In Behave"
- Tombol prev/next ada; TIDAK diklik saat observasi. Auto-advance: tidak tercatat (carousel tidak terlihat berubah selama observasi).

### 7.8 Meadows (homepage)
- Teks: "We’ve got plans for the planet.", "Follow along", "@makemeadows".
- Link "@makemeadows" dan "Make Meadows" TIDAK diklik saat observasi; tujuannya tidak terverifikasi.

### 7.9 Footer (semua halaman, bar hitam)
- Berurutan: "Work", "Studio", "Make 🌱 Meadows", "Contact", "Careers", "@Oakhaven Studio Nine", "@makemeadows", "© Oakhaven Studio Nine 2026", "Oakhaven Studio Nine is open for biz Monday-Thursday.", "Currently, we are SLEEPING.", "124 9th St, Brooklyn, NY", "NEWSLETTER SIGN UP", "Be the first to know what we had for lunch!", field "Email", "SAY HELLO", "Contact Us", "Careers", "Instagram".
- TIDAK ada nomor telepon yang ditampilkan.
- Form newsletter footer (satu-satunya form di situs): heading "NEWSLETTER SIGN UP", "Be the first to know what we had for lunch!", satu textbox "Email" dan tombol panah (→) tanpa nama. Form TIDAK diisi atau dikirim saat observasi; pengirimannya tidak terverifikasi.

### 7.10 Contact (/contact)
- TIDAK ADA form — /contact tidak memiliki field form sama sekali.
- Teks: "For new business inquiries or just to say hello, drop us a line. We’re around Monday to Thursday—hit us up!"
- Link email: "Project Inquiries: hello@oakhavenstudionine.example", "Careers & Internships: hello@oakhavenstudionine.example", "Press: hello@oakhavenstudionine.example".
- Pengiriman email TIDAK terverifikasi.

### 7.11 Careers (/careers)
- "Open Positions:" — "None at this time. Please stay tuned!"
- "Feel free to email us at hello@oakhavenstudionine.example if no current positions apply to you—we love to connect to talented and interested people. (Just please don’t send large email attachments!)"
- TIDAK ada daftar pekerjaan dan TIDAK ada gaji yang ditampilkan.

### 7.12 Halaman 404 situs (/pricing, /about, /blog)
- Judul browser: "Page not found".
- Tanpa redirect; URL tidak berubah.
- Ilustrasi hutan gelap; alt text gambarnya mendeskripsikan "a dark forest. Eyes open one at a time to reveal the numbers "404"".
- Teks persis: "It appears you have strayed from the path."
- Link: "Return home →".
- Di replika, ilustrasi hutan adalah panel berlabel gelap, bukan gambar asli.

### 7.13 Harga / mata uang
- TIDAK ada harga yang dinyatakan di mana pun yang teramati. TIDAK ada angka uang yang ditemukan; TIDAK ada simbol mata uang yang muncul di teks homepage atau /studio (pencarian "$" tidak menghasilkan apa-apa di keduanya).
- TIDAK ada nama plan, harga, toggle billing, free plan, atau trial di mana pun di homepage, /studio, /work, /contact, atau /careers.
- Padanan terdekat: layanan yang tercantum di /studio plus permintaan quote/proyek lewat email di /contact — "Project Inquiries: hello@oakhavenstudionine.example".

## §8 KOMPONEN & INTERAKSI

- Nav header: link antar-halaman berfungsi (WORK → work.html, STUDIO → studio.html, CONTACT → contact.html); titik "•" menandai halaman saat ini.
- "Skip to content": link pertama di DOM; perilakunya tidak diklik saat observasi.
- Hero: panel sizzle berlabel (pengganti iframe "Oakhaven Studio Nine Sizzle Header"); tidak ada tombol play/pause/timeline/durasi.
- Grid Work: kartu karya tampil sebagai grid; link case-study individual tampil sebagai link dengan catatan jujur (tujuan tidak terverifikasi, tidak diklik).
- Carousel press/news: tombol prev/next mengganti item yang ditampilkan di replika (perilaku manual di replika; perilaku asli tombol tidak diklik dan auto-advance tidak tercatat).
- Filter /work: "All" menampilkan semua 25 klien; filter lain menampilkan catatan jujur karena kategori tiap klien tidak teramati.
- Form newsletter footer: field "Email" + tombol panah (→); pengiriman TIDAK diisi/dikirim saat observasi; di replika submit menampilkan catatan jujur (tidak mengirim ke mana pun).
- TIDAK ada cookie banner, pemberitahuan consent, pop-up, atau modal yang muncul di halaman mana pun yang dikunjungi.
- TIDAK ada form kontak di /contact dan TIDAK ada form sign-in di mana pun yang teramati.
- TIDAK ada elemen video di DOM halaman mana pun yang dikunjungi; yang ada adalah dua iframe embedded (hero dan thumbnail Swehl) — keduanya diganti panel berlabel di replika.
- TIDAK ada loading screen, spinner, progress bar, atau teks "loading" yang terlihat; saat pertama dimuat, halaman pertama kali ter-paint sebagai halaman kosong peach pucat (homepage: hanya tunas hijau kecil di tengah atas), lalu konten memudar masuk.

## §8A TABEL ANIMASI / GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Video sizzle hero autoplay (adegan berubah) | Otomatis | Iframe "Oakhaven Studio Nine Sizzle Header" autoplay/bergerak; adegan berubah di antara screenshot (pria dengan hot dog, lalu minyak zaitun dituang) | tidak tercatat | V |
| 2 | Konten memudar masuk saat load halaman | Load halaman | Halaman pertama ter-paint sebagai halaman kosong peach pucat (homepage: hanya tunas hijau kecil di tengah atas), lalu konten memudar masuk; teramati di homepage, halaman 404, dan /studio | 800ms, delay 400ms (fadeIn, CSS) | V |
| 3 | Ilustrasi hutan 404: mata terbuka satu per satu memperlihatkan "404" | Otomatis / load | Alt text gambar mendeskripsikan mata yang terbuka satu per satu untuk memperlihatkan "404", tapi mata/angka itu tidak jelas terlihat di screenshot diam yang diambil | tidak tercatat | B |
| 4 | Auto-advance carousel press/news | Otomatis / waktu | Carousel tidak terlihat berubah selama observasi; auto-advance tidak tercatat | tidak tercatat | B |
| 5 | Carousel press/news maju manual (tombol prev/next) | Klik | Tombol prev/next ada; tidak diklik saat observasi, jadi perilaku majunya tidak teramati | tidak tercatat | B |
| 6 | Grid Work berubah / berganti | Otomatis / waktu | Grid Work tidak terlihat berubah selama observasi | tidak tercatat | B |
| 7 | Efek hover (kartu work, link, nav) | Hover | Tidak ada efek hover yang diuji atau diukur | 300ms (--transition-short, CSS) | B |
| 8 | Header sticky / menyusut saat scroll | Scroll | Perilaku header saat scroll tidak tercatat | tidak tercatat | B |
| 9 | Scroll reveal section lain | Scroll | Tidak ada efek reveal saat scroll yang terverifikasi di luar fade-in saat load (baris 2) | tidak tercatat | B |
| 10 | Loader / preloader (layar loading, spinner, progress bar, teks "loading") | Load halaman | Tidak ada loading screen, spinner, progress bar, atau teks "loading" yang terlihat | tidak tercatat | X |
| 11 | Marquee / ticker berjalan | Otomatis | Tidak ada marquee atau ticker yang teramati di halaman mana pun | tidak tercatat | X |
| 12 | Animated counter / angka menghitung naik | Scroll | Tidak ada counter atau angka beranimasi yang teramati | tidak tercatat | X |
| 13 | Kontrol video (play, pause, timeline, durasi) | Klik / tampil | Tidak ada tombol play, kontrol pause, timeline, atau durasi yang terlihat di iframe mana pun | tidak tercatat | X |
| 14 | Pemutaran thumbnail Swehl ("GNDR_SWEHL_THUMB1") | Otomatis / klik | Iframe Swehl tampil sebagai placeholder abu-abu di screenshot /work dan tidak diputar; tidak ada kontrol yang diklik | tidak tercatat | B |
| 15 | Umpan balik submit newsletter (animasi / pesan setelah kirim) | Submit form | Form newsletter tidak diisi atau dikirim saat observasi; umpan balik setelah submit tidak teramati | tidak tercatat | B |

Terdokumentasi: 2 gerakan. Belum teramati: 13 gerakan/elemen.

## §9 ALUR

- Tidak ada alur form/keranjang/checkout yang teramati (tidak ada yang diisi, dibeli, atau dikirim).
- Alur yang teramati hanya navigasi baca: homepage → /work / /studio / /contact / /careers (link nav/footer), dan URL langsung → halaman 404 situs.
- Alur kontak: TIDAK ada form; kontak hanya lewat link email (hello@oakhavenstudionine.example, hello@oakhavenstudionine.example, hello@oakhavenstudionine.example).
- Alur newsletter: form footer (field "Email" + tombol panah) — tidak diisi/dikirim; alur setelah submit tidak terverifikasi.
- Alur "Return home": link di halaman 404 (tidak diklik saat observasi).
- Alur carousel prev/next, link case-study, dan link Instagram: tidak diklik; tidak terverifikasi.

## §10 RESPONSIF

- Observasi hanya di viewport desktop 1919×998 (live browser desktop). Layout mobile/tablet TIDAK terverifikasi — jangan ditebak.
- Replika memakai layout responsif generik (grid menyempit di layar kecil) sebagai pendekatan praktis; perilaku responsif asli tidak tercatat.

## §11 YANG TIDAK ADA

- Tidak ada subscription plan / nama plan / harga / toggle billing / free plan / trial.
- Tidak ada harga, fee, gaji, atau syarat billing yang ditampilkan di mana pun yang teramati.
- Tidak ada tombol CTA hero.
- Tidak ada nomor telepon yang ditampilkan.
- Tidak ada form kontak di /contact.
- Tidak ada form sign-in di mana pun yang teramati.
- Tidak ada cookie banner, pemberitahuan consent, pop-up, atau modal.
- Tidak ada elemen video di DOM halaman mana pun yang dikunjungi.
- Tidak ada tombol play, kontrol pause, timeline, atau durasi video yang terlihat.
- Tidak ada loading screen, spinner, progress bar, atau teks "loading".
- Tidak ada marquee, animated counter, atau halaman /pricing, /about, /blog (ketiganya 404).
- Tidak ada halaman blog yang berdiri sendiri.
- Tidak ada daftar pekerjaan dan tidak ada gaji di /careers.
- Tidak ada halaman case-study individual yang direplikasi (link-nya tidak terverifikasi).

## §12 YANG BELUM PASTI

- Layout mobile/tablet.
- Tujuan link case-study work individual, "All Work" (selain /work), "Our Studio" (selain /studio), tombol prev/next carousel, tombol submit newsletter, "Return home", dan link Instagram (@Oakhaven Studio Nine, @makemeadows, Make Meadows) — semuanya tidak diklik.
- Pemutaran video, suara, atau durasi di dalam iframe ("Oakhaven Studio Nine Sizzle Header", "GNDR_SWEHL_THUMB1").
- Apakah animasi mata hutan 404 benar-benar bergerak seperti dideskripsikan alt text-nya (tidak jelas di screenshot diam).
- Apakah cookie banner muncul di kunjungan/region yang berbeda.
- Pengiriman newsletter atau email (tidak diisi/dikirim).
- Isi kutipan testimoni /studio secara verbatim (hanya nama dan peran yang tercatat, plus tiga frasa yang berdekatan dengan uang — lihat §7.6).
- Kategori tiap klien di filter /work.
- Warna hex dan nama font adalah perkiraan visual, bukan nilai dari stylesheet.
- Halaman apa pun di luar homepage, /work, /studio, /contact, /careers, dan halaman 404.
