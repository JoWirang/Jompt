# Prompt Replika — Broadsheet North

- **URL:** https://broadsheetnorth.example (redirect ke https://broadsheetnorth.example — URL final yang dipakai)
- **JENIS SITUS:** Company profile / landing page studio desain (satu halaman; link "Work" hanya anchor #work ke seksi Project di homepage yang sama)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, browser cloud Environment 1)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.
- **Bahasa situs:** Inggris. Semua teks situs di bawah ini verbatim Inggris, tidak diterjemahkan.
- **Nomor tugas:** #162 (pengganti Round — Round mati, Vercel 503 DEPLOYMENT_PAUSED).

## Ringkasan audit / observasi

- Homepage satu halaman: nav atas → hero 5 tile carousel → pill klien loop → About ("Since 2022") → Services 4 baris (hover mengembang pink) → Project (84 gambar alt "work", 84 link "View on Instagram", tanpa nama proyek) → Testimonial (carousel berputar, kutipan sama di bawah 5 nama berbeda) → CTA "Let's craft your success." → footer (strip "2025 Waxy Web. All rights reserved." berjalan, logo raksasa "Broadsheet North" terpotong).
- Preloader layar penuh hitam-putih: teks "Hold on a second while Waxy gets a little glam makeover! ✨" + angka count-up 1–100 (terlihat 1 → 99).
- Tidak ada harga/angka di homepage; tidak ada banner cookie; tidak ada video; tidak ada fade-in/blur saat scroll yang teramati.
- "Work" di nav BUKAN halaman terpisah (anchor #work); footer menulis tahun 2025 padahal observasi Nov 2026.
- Teks "Copied To Clipboard" muncul di ujung konten halaman (bukan pesan aksi di build; dicatat §12 saja).

## Instruksi build

Bangun ulang Broadsheet North 1:1 dari spesifikasi di bawah, satu file `index.html` self-contained (inline CSS/JS, tanpa aset eksternal, tanpa gambar/preview). Ikuti aturan: salin teks VERBATIM (termasuk typo asli dan tahun "2025" di footer); JANGAN perbaiki typo; JANGAN ubah angka/tanggal; JANGAN tambah section/tombol/form/popup/banner; JANGAN ubah model interaksi (carousel tetap carousel yang bergerak sendiri, baris service mengembang saat hover, testimoni berputar otomatis); JANGAN pakai kode hex warna atau nama font (deskripsi kata-kata saja); durasi animasi yang tidak tercatat = "tidak tercatat"; teks kapital ditulis LITERAL huruf besar, JANGAN pakai CSS `text-transform: uppercase`; foto/gambar diganti placeholder berlabel; link yang efek kliknya BELUM TERAMATI dibuat data-dead. "Work" adalah anchor #work ke seksi Project di halaman yang sama — jangan buat view kedua terpisah.


- **URL:** https://broadsheetnorth.example (redirect ke https://broadsheetnorth.example — URL final yang dipakai)
- **JENIS SITUS:** Company profile / landing page studio desain (satu halaman; link "Work" hanya anchor #work ke seksi Project di homepage yang sama)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, browser cloud Environment 1)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.
- **Bahasa situs:** Inggris. Semua teks situs di bawah ini verbatim Inggris, tidak diterjemahkan.
- **Nomor tugas:** #162 (pengganti Round — Round mati, Vercel 503 DEPLOYMENT_PAUSED).

## 1. IDENTITAS

- **Nama situs:** Broadsheet North
- **URL daftar:** https://broadsheetnorth.example — redirect ke https://broadsheetnorth.example (URL final)
- **Judul tab:** "Broadsheet North"
- **JENIS SITUS:** Company profile / landing page studio desain
- **Tanggal observasi:** Kamis 26 Nov 2026

## 2. PETA SITUS

- **Satu halaman.** Homepage Broadsheet North (https://broadsheetnorth.example) adalah satu-satunya halaman yang ditiru.
- Link "Work" di nav atas BUKAN halaman terpisah: alamatnya https://broadsheetnorth.example — homepage yang sama, dengan anchor ke seksi Project. Setelah dibuka di tab baru, preloader berjalan lagi dan halaman tetap di hero atas, bukan melompat ke seksi Project, jadi anchor tidak berefek setelah preloader di load itu.
- Link footer "Privacy Policy" dan "Terms & Conditions" tidak dibuka saat observasi.
- Tidak ada halaman di balik login / paywall yang dibuka saat observasi.

## 3. PALET WARNA

- Latar putih, teks hitam, dengan pink terang sebagai aksen utama (tanda logo; tombol "Let's Talk" hitam, bukan pink). Tile kerja dan pill klien memakai banyak warna datar cerah: kuning pucat, cokelat karat, peach, biru terang, pink, hijau mint dan oranye. Baris service mengembang menjadi blok pink solid. Kartu testimoni berwarna kuning pucat, cokelat, pink dan hijau. Heading email dan WhatsApp di footer sangat besar dan hitam (described, no hex published).
- Tidak ada warna aksen lain yang tercatat.

## 4. TIPOGRAFI

- Heading sangat besar, tebal dan hitam, mencampur huruf dengan kaki kecil dan huruf tebal polos dalam headline yang sama. Teks body lebih kecil, polos dan abu-abu.
- Berat font: yang teramati — tebal untuk heading, biasa untuk body. Tidak ada nama font yang dicatat.

## 5. LAYOUT UMUM

- Layout satu kolom, container di tengah; nav atas satu baris (logo kiri, link tengah, tombol kanan).
- Urutan homepage: nav atas → hero (5 tile carousel + teks + heading) → "Client" (pill klien di-scroll) → About ("///" + paragraf + "Since 2022") → Services ("The Magic We Deliver", 4 baris) → Project (carousel tile + 84 gambar "work") → Testimonial (kartu awan miring) → Call to action ("Let's craft your success.") → footer (Quick Link / Company / sosial / Email / Whatsapp / strip berjalan / logo raksasa).
- Tidak ada banner cookie di situs ini.

## 6. URUTAN SECTION PER HALAMAN

### Homepage Broadsheet North (https://broadsheetnorth.example)
1. Preloader layar penuh (teks "Hold on a second while Waxy gets a little glam makeover! ✨" + kolom angka 1–100)
2. Nav atas (logo "Broadsheet North" + bintang pink; link "About", "Service", "Work", "More"; tombol "Free Consultation")
3. Hero (5 tile besar membulat + tombol pil hitam "Let's Talk" + teks kecil + heading "Design so good, Your competitors will hate you.")
4. "Client" (deretan pill berwarna yang di-scroll, berulang)
5. About ("///" + paragraf + "Free Consultation" + oval "Since 2022" + stiker)
6. Services ("The Magic We Deliver" — 4 baris: UI/UX Design, Brand Identity, No-Code, Front-End)
7. Project (heading "Project" + kalimat izin + carousel tile + 84 gambar "work" + 84 link "View on Instagram")
8. Testimonial (kartu awan miring berwarna + nama + peran + kutipan; carousel berputar)
9. Call to action ("Let's craft your success." + "Mesmerize your audience. Grow your business." + "Broadsheet North makes it happen." + tombol "Free Consultation")
10. Footer ("Quick Link" / "Company" / sosial 2× / "Email" / "Whatsapp" / gambar garis pria melambaikan tangan / strip "2025 Waxy Web. All rights reserved." / logo raksasa "Broadsheet North")

## 7. PER SECTION

### 7.1 Preloader
- Layar penuh hitam-putih dengan teks "Hold on a second while Waxy gets a little glam makeover! ✨" dan kolom vertikal angka "1" sampai "100" dalam lingkaran. Angka yang disorot bergerak naik mengikuti urutan — terlihat di 1 saat pertama dilihat, di 99 tak lama setelahnya, lalu homepage muncul. Homepage muncul setelah beberapa detik; durasi persis tidak tercatat, tapi menunggu 5 detik di load pertama dan 8 detik di load kedua sudah cukup untuk menyelesaikannya (lihat §8 — angka count-up Terverifikasi).

### 7.2 Nav atas
- Logo "Broadsheet North" dengan tanda bintang pink; link "About", "Service", "Work", "More" dengan panah kecil; tombol "Free Consultation" dengan tombol panah bundar di sampingnya.
- Link "Work" adalah anchor #work ke seksi Project di homepage yang sama (lihat §2).

### 7.3 Hero
- Deretan horizontal lima tile besar membulat, masing-masing warna cerah berbeda (kuning pucat, cokelat karat, peach, biru terang, pink), masing-masing menampilkan laptop dengan desain website di layarnya. Tombol pil hitam "Let's Talk" menumpuk tile tengah, dengan foto bundar kecil seorang pria di sampingnya.
- Teks kecil di bawah tile: "Elevate your brand with bold designs, smart strategies, and real results. At Broadsheet North, we turn ideas into extraordinary realities. Let's create some Waxy together."
- Heading utama: "Design so good, Your competitors will hate you." (Di ekstraksi teks browser ini tampil tanpa spasi sebagai "Designso good, Your competitors willhateyou."; di layar kata-kata berspasi normal — lihat §12.)
- "Let's Talk" juga tampil sebagai tombol slider mengambang di seksi ini.
- Carousel hero bergerak horizontal sendiri (lihat §8).

### 7.4 Clients
- Heading kecil: "Client"
- Deretan pill berwarna yang di-scroll, berulang: "CP Benq", "Designstripe", "BBrainz", "DrawKit", "CP Coin", "plustwo", "Not That Creative", "MODERN MEADOW", "Proenteq", "Moose Immigration", "Genflows Agency", lalu nama yang sama lagi dalam loop.

### 7.5 About
- "///"
- "At Broadsheet North, creativity flows with every cup of coffee, every spark of inspiration, and a little help from the internet's endless ideas. We see design as more than just an aesthetic; it's a journey that makes your audience feel, connect, and stay engaged. We create bold, intuitive designs that help your brand stand out, all while ensuring your users have a smooth and enjoyable experience."
- Link/tombol: "Free Consultation"
- Oval pucat besar berisi kata "Since 2022", dengan gambar kecil mirip stiker bundar di sekelilingnya. Stiker tidak ada teks yang terbaca di konten halaman.

### 7.6 Services
- Heading: "The Magic We Deliver"
- Empat baris:
  - "UI/UX Design" — "Creating stunning, user friendly designs that enhance brands and elevate experiences."
  - "Brand Identity" — "Brand identity shapes logos, colors, and messaging to build trust effortlessly."
  - "No-Code" — "We create powerful, custom solutions fast—no coding required, just results."
  - "Front-End" — "We build fast, responsive, and stunning front-end experiences for every screen."
- Tiap baris punya gambar kecil dan panah bundar. Hover di baris mengembangkannya (lihat §8).

### 7.7 Project
- Heading: "Project"
- "Don’t worry, we’re not gonna share your work publicly without permission."
- Carousel horizontal tile berwarna dengan laptop yang sama gaya dengan hero, dengan pil "Let's Talk" dan foto bundar yang menumpuknya. Halaman berisi 84 gambar, semuanya dengan alt text "work", dan 84 link semuanya berbunyi "View on Instagram". Tidak ada nama proyek, nama klien atau judul yang tampil untuk tile mana pun.
- Tombol mengambang "Let's Talk" yang sama muncul lagi di seksi ini, kali ini dengan foto bundar yang berbeda.

### 7.8 Testimonials
- Heading: "Testimonial"
- Kartu berbentuk awan miring berwarna kuning, cokelat, pink dan hijau, dengan potret kecil, nama, peran dan kutipan. Set kartu yang tampil berubah antar observasi, karena carousel berputar (lihat Kontradiksi di §12). Kutipan yang terlihat, verbatim sejauh tertangkap:
  - "Their designs are not just beautiful but also strategically crafted for engagement and conversions." — "Robert Ouze" — "CEO"
  - "Professional, talented, and truly passionate about what they do. Waxy Web didn’t just build us a sit" (terpotong di capture) — "Adam Torre" — "Art Director"
  - "We were impressed by their ability to take our ideas and refine them into a polished, high-convertin" (terpotong di capture) — "Anne Mehebuba" — "Co Founder"
  - "I’m amazed at how effortlessly they turned our vision into a high-performing website. The team’s cre" (terpotong di capture) — "Steffen Della" — "Managing Director"
  - "Waxy Web transformed our digital presence with a sleek, modern, and highly functional website. Could" (terpotong di capture) — "Burak Ali" — "Director"
  - "They don’t just design websites; they create experiences. Every detail was thoughtfully crafted, and" (terpotong di capture) — "Joshim miah" — "Founder"
  - "From start to finish, the team was professional, responsive, and incredibly talented. The final design was beyond what we envisioned" — kutipan persis ini terlihat di bawah beberapa nama berbeda (lihat §12).
- Nama lain yang terlihat di carousel testimoni berputar di momen berbeda: "Elizabeth NJ" — "CEO"; "Edowardo" — "Manager"; "Emily Park" — "COO"; "Michael Jordan" — "General Manager"; "Addrita Walujo" — "CEO".

### 7.9 Call to action
- Heading: "Let's craft your success." (terekstrak sebagai "Let'scraft" di satu tempat; di layar berspasi normal — lihat §12)
- "Mesmerize your audience. Grow your business."
- "Broadsheet North makes it happen."
- Tombol: "Free Consultation"

### 7.10 Footer
- "Quick Link" — link "Index", "Works", "Testimonial", "Service", "Client"
- "Company" — link "Pitch Deck" (dengan ikon download), "Career", "Privacy Policy", "Terms & Conditions"
- Link sosial, masing-masing tampil 2×: "X", "Behance", "Pinterest", "Instagram", "Linkedin", "Muzli"
- Heading: "Email" — "hello@broadsheetnorth.example"
- Heading: "Whatsapp" — "(+880)1337096796"
- Gambar garis hitam-putih besar seorang pria melambaikan tangan sambil memegang cangkir.
- Strip yang di-scroll berulang: "2025 Waxy Web. All rights reserved." dengan "( © )" di antara pengulangan.
- Logo footer raksasa: tanda bintang pink dan "Broadsheet North" dengan huruf hitam besar, terpotong di tepi bawah layar.

### 7.11 Harga dan angka (ringkasan, semua verbatim)
- Tidak ada harga, jumlah view atau angka lain di mana pun di homepage. Satu-satunya angka adalah "Since 2022", "(+880)1337096796", "84" gambar kerja, dan preloader "1" sampai "100".
- "2025 Waxy Web. All rights reserved." — tahun 2025 seperti tercetak (tanggal observasi 26 November 2026); JANGAN "diperbaiki" ke 2026.

## 8. KOMPONEN & INTERAKSI

- Preloader: angka count-up 1 → 99 → homepage muncul (Terverifikasi, lihat §8A baris 1). Layar preloader itu sendiri adalah layar loading, bukan gerakan konten halaman.
- Carousel Hero dan Project: deretan tile berwarna bergerak horizontal sendiri; tile yang terlihat di tepi kiri berubah antar screenshot tanpa scroll (Terverifikasi, lihat §8A baris 2–3).
- Pill klien: deretan nama klien di-scroll horizontal dalam loop (Terverifikasi, lihat §8A baris 4).
- Strip footer: strip "2025 Waxy Web. All rights reserved." di-scroll horizontal (Terverifikasi, lihat §8A baris 5).
- Hover baris service (UI/UX Design): baris mengembang menjadi blok pink solid lebar penuh, menampilkan teks deskripsi dan panah bundar di kanan. Baris lain tetap menciut dan pucat. Terlihat langsung saat kursor di atas baris itu (Terverifikasi, lihat §8A baris 6).
- Testimoni: kartu berbentuk awan miring pada sudut dan set kartu berubah antar observasi, konsisten dengan carousel yang berputar otomatis; tidak ada kontrol manual yang dipakai (Terverifikasi, lihat §8A baris 7).
- Saat scroll: tidak ada efek fade-in atau blur yang jelas teramati di situs ini; seksi muncul saat dicapai (BELUM TERAMATI, lihat §8A baris 8). Pil "Let's Talk" dengan foto bundar mengikuti area carousel, bukan menempel tetap di layar.
- Tombol "Free Consultation", "Let's Talk", link nav ("About", "Service", "Work", "More"), link "View on Instagram" (84), link footer ("Privacy Policy", "Terms & Conditions", "Pitch Deck", "Career", sosial) — efek klik BELUM TERAMATI; di build dibuat data-dead.
- Tidak ada banner cookie, tidak ada video, dan tidak ada animasi harga atau angka yang terlihat.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Angka preloader menghitung naik 1 → 99 lalu homepage muncul (teks "Hold on a second while Waxy gets a little glam makeover! ✨" + kolom angka 1–100 dalam lingkaran) | Load — layar penuh | Terverifikasi | tidak tercatat |
| 2 | Carousel Hero: deretan 5 tile berwarna bergerak horizontal sendiri; tile di tepi kiri berubah antar screenshot tanpa scroll | Otomatis — hero | Terverifikasi | 70s linear infinite (slide, .inner-slider .slider) |
| 3 | Carousel Project: deretan tile berwarna bergerak horizontal sendiri; tile di tepi kiri berubah antar screenshot tanpa scroll | Otomatis — seksi Project | Terverifikasi | 70s linear infinite (slide, .inner-slider .slider) |
| 4 | Pill klien di-scroll horizontal dalam loop (11 nama berulang) | Otomatis — seksi Client | Terverifikasi | 40s linear infinite (slide, .clients .inner) |
| 5 | Strip footer "2025 Waxy Web. All rights reserved." di-scroll horizontal (dengan "( © )" di antara pengulangan) | Otomatis — footer | Terverifikasi | 40s linear infinite (slide, .footer-top .outer .inner) |
| 6 | Hover baris service (UI/UX Design): baris mengembang menjadi blok pink solid lebar penuh, menampilkan teks deskripsi dan panah bundar di kanan; baris lain tetap menciut dan pucat | Hover — seksi Services | Terverifikasi | 0.3s ease-out (transform, wrapper baris service) + 0.2s (panah + teks deskripsi) |
| 7 | Carousel testimoni berputar otomatis: set kartu berubah antar observasi (set Robert Ouze dkk. ↔ set Elizabeth NJ dkk.) | Otomatis — seksi Testimonial | Terverifikasi | tidak tercatat |
| 8 | Fade-in / blur saat scroll (seksi muncul dengan efek) | Scroll — seluruh halaman | BELUM TERAMATI | tidak tercatat |
| 9 | Tombol "Free Consultation" / "Let's Talk" (klik) | Klik — nav / hero / Project / CTA | BELUM TERAMATI | tidak tercatat |
| 10 | Link nav "About" / "Service" / "Work" / "More" (klik; "Work" = anchor #work) | Klik — nav atas | BELUM TERAMATI | tidak tercatat |
| 11 | Link "View on Instagram" (84 link, klik) | Klik — seksi Project | BELUM TERAMATI | tidak tercatat |
| 12 | Gerakan lain saat load / scroll di luar baris 1–8 | Load / Scroll — homepage | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 7 Terverifikasi, 5 Belum teramati. Durasi terisi dari inspeksi terminal: baris 2–6; baris lain "tidak tercatat".

## 9. ALUR (jika ada)

- Tidak ada alur form / keranjang / checkout / pencarian di situs ini.
- Link "Work" di nav = anchor #work ke seksi Project di homepage yang sama (bukan halaman terpisah); setelah preloader di load itu, anchor tidak melompat ke seksi Project.
- "Free Consultation" dan "Let's Talk" — tujuan/efek klik BELUM TERAMATI (tombol data-dead di build).

## 10. RESPONSIF

- Observasi hanya di satu ukuran desktop (browser cloud Environment 1).
- Perilaku tablet/mobile: BELUM TERAMATI (tidak terverifikasi).

## 11. YANG TIDAK ADA

- Tidak ada banner cookie di situs ini.
- Tidak ada harga, tabel pricing, jumlah view, atau angka lain di homepage.
- Tidak ada nama proyek, nama klien atau judul untuk tile Project mana pun (84 gambar semua alt "work").
- Tidak ada video di situs ini.
- Tidak ada form (newsletter / kontak) di homepage.
- Tidak ada halaman kedua yang terpisah ("Work" hanya anchor).
- Tidak ada efek fade-in / blur saat scroll yang teramati.

## 12. YANG BELUM PASTI

- Efek klik: tombol "Free Consultation", "Let's Talk", link nav, 84 link "View on Instagram", link footer ("Privacy Policy", "Terms & Conditions", "Pitch Deck", "Career", sosial) — semuanya BELUM TERAMATI.
- Artefak ekstraksi (BUKAN typo di layar — di spek ditulis bentuk normal berspasi, jangan direproduksi sebagai typo):
  - "Designso good, Your competitors willhateyou." → bentuk normal: "Design so good, Your competitors will hate you."
  - "Let'scraft" → bentuk normal: "Let's craft your success."
  - Keduanya efek ekstraksi dari animasi kata per kata; di layar kata-kata berspasi normal.
- Kontradiksi (dicatat kedua sisi, tidak direkonsiliasi):
  - Testimoni yang sama, kata per kata, di bawah orang berbeda. Teks lengkapnya, dikonfirmasi lewat pembacaan terarah: "From start to finish, the team was professional, responsive, and incredibly talented. The final design was beyond what we envisioned". Dalam satu capture kutipan identik ini muncul di bawah lima nama berbeda sekaligus: "Elizabeth NJ" — "CEO"; "Edowardo" — "Manager"; "Emily Park" — "COO"; "Michael Jordan" — "General Manager"; "Addrita Walujo" — "CEO". Dalam capture berikutnya muncul di bawah dua nama dalam set yang sama: "Edowardo" — "Manager" dan "Addrita Walujo" — "CEO". Dalam capture lain kutipan yang sama terlihat di bawah "Emily Park" dan di bawah "Addrita Walujo" dalam set kartu berbeda.
  - Daftar testimoni sendiri tidak stabil: di momen berbeda carousel menampilkan, antara lain, "Robert Ouze", "Adam Torre", "Anne Mehebuba", "Burak Ali", "Steffen Della", "Joshim miah" dalam satu set, dan "Elizabeth NJ", "Edowardo", "Emily Park", "Michael Jordan", "Addrita Walujo" dalam set lain, dengan hanya sebagian nama yang tumpang tindih.
  - Tanggal: situs menulis "Since 2022" di seksi About, dan strip footer menulis "2025 Waxy Web. All rights reserved." — tanggal observasi 26 November 2026, jadi tahun footer tertinggal satu tahun dari tahun berjalan. Tidak ada tahun lain di homepage untuk dibandingkan.
- Kutipan testimoni yang terpotong di capture ditulis sampai titik potongnya dan ditandai "(terpotong di capture)"; JANGAN dilengkapi: "Professional, talented, and truly passionate about what they do. Waxy Web didn’t just build us a sit"; "We were impressed by their ability to take our ideas and refine them into a polished, high-convertin"; "I’m amazed at how effortlessly they turned our vision into a high-performing website. The team’s cre"; "Waxy Web transformed our digital presence with a sleek, modern, and highly functional website. Could"; "They don’t just design websites; they create experiences. Every detail was thoughtfully crafted, and".
- Teks "Copied To Clipboard" muncul di ujung konten halaman, seolah ada pesan konfirmasi copy di halaman, meskipun tidak ada yang di-copy. Di build teks ini TIDAK dirender sebagai pesan aksi; hanya dicatat di sini (§12) sebagai teks yang ada di konten halaman.
- Stiker bundar di sekeliling oval "Since 2022": tidak ada teks yang terbaca di konten halaman — di build berupa placeholder berlabel tanpa teks.
- Foto bundar kecil pria di samping tombol "Let's Talk" (hero dan Project — foto berbeda di tiap seksi) dan gambar garis hitam-putih pria melambaikan tangan di footer: di build berupa placeholder berlabel, bukan gambar.
- Kecepatan/laju animasi (carousel hero/project, pill klien, strip footer, carousel testimoni, count-up preloader) tidak tercatat — di build laju adalah pilihan implementasi, dicatat di laporan beda.
- Link footer "Privacy Policy" dan "Terms & Conditions" tidak dibuka saat observasi — isinya BELUM TERAMATI.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

### #162 — Broadsheet North (pengganti Round)

Sumber: https://broadsheetnorth.example — dicek terminal 27 Nov 2026, homepage 51467 byte (HTTP 200), CSS 2 file (2 berhasil), total 81150 karakter.

CSS:
- `https://broadsheetnorth.example` — HTTP 200, 191 byte (OK).
- `https://broadsheetnorth.example` — HTTP 200, 85404 byte (OK).

Font: EditorialLight (6×); HelveticaNeue (2×); "Helvetica Neue" (1×); Helvetica Neue (1×)

Warna token: tidak ada token warna --* yang menonjol.
Hex tersering: #ffade4 (16×), #fff570 (14×), #000 (11×), #ab6349 (9×), #ffa970 (8×), #0088cc (7×)

Elemen utama / inline style: H1 class `desktop`

Durasi & easing:
- Duration classes CSS: —; di HTML: —.
- Animation shorthand (nama + durasi): floating 5s; shake 0.5s; shake 0.5s; spin 2s; spin 2s; slide 70s; scaleUp 0.4s; slide 40s; slide 20s; slide 20s; slide 40s.
- @keyframes: floating, scaleUp, shake, slide, spin.
- Easing tersering: linear (9×); ease-in-out (2×); ease-out (1×).
- Durasi transition: 200ms (9×), 300ms (1×).

Layout & mobile: breakpoint min-width [1919] / max-width [360, 452, 600, 853, 900, 1024, 1080, 1280, 1440, 1472]; border-radius tersering: 50% (9×), 200px (8×), 10.4vw (8×), 24px (6×); font-size tersering: 24px (19×), 16px (12×), 48px (10×), 32px (10×); prefix responsif di HTML: tidak ada (sm/md/lg/xl) — mobile "tidak tercatat".

Pemetaan ke §8A: §8A baris 2 = 70s linear infinite (slide, .hero-section .wrapper .inner-slider .slider); baris 3 = 70s linear infinite (slide, .project-section .wrapper .inner-slider .slider — selektor sama dipakai hero dan project); baris 4 = 40s linear infinite (slide, .client-section .clients .inner); baris 5 = 40s linear infinite (slide, .footer-top .outer .inner — berisi teks "2025 Waxy Web. All rights reserved. ( © )" berulang, diverifikasi di HTML); baris 6 = 0.3s ease-out (transform, .services-container .wrapper) + 0.2s (panah .arrow dan teks deskripsi p saat hover).

Yang BELUM TERAMATI: Preloader 1→99 (baris 1) — angka JS; spin 2s = hover tombol contact, bukan preloader. Testimoni (baris 7) — interval JS, tidak di CSS. Fade/blur scroll (baris 8) tanpa durasi terukur. floating 5s (tombol .slider-contact-btn) dan scaleUp 0.4s (hover zoom gambar kartu) tidak ada baris §8A-nya. Interval build carousel (30ms/langkah) dan testimoni (6000ms) tetap placeholder — situs memakai slide CSS kontinu 70s/40s, bukan timer langkah.

## Catatan verifikasi

- §8A spek↔prompt byte-identik (7 Terverifikasi, 5 Belum teramati; durasi terisi dari inspeksi terminal: baris 2–6; sisanya "tidak tercatat").
- Build diverifikasi: node --check pada JS inline lolos; nol hex / rgba / nama font; nol `text-transform` di build; spot-check verbatim spek vs build.
- Perbedaan yang diketahui (lihat laporan beda): semua gambar/foto adalah placeholder berlabel; laju animasi di build (carousel, pill klien, strip footer, carousel testimoni, count-up preloader) adalah pilihan implementasi; durasi asli carousel hero/project 70s, pill klien 40s, strip footer 40s kini terukur dari CSS (lihat INSPEKSI TERMINAL), sedangkan carousel testimoni dan count-up preloader tetap tidak tercatat; teks "Copied To Clipboard" tidak dirender di build (hanya dicatat §12); logo footer raksasa dirender terpotong di tepi bawah seperti aslinya.
