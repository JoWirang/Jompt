# SPESIFIKASI REPLIKA — Tessa Mercer Group (tessamercergroup.example)
# URL: https://tessamercergroup.example (REDIRECT ke https://tessamercergroup.example — lihat §1 dan §2)
# JENIS SITUS: Portofolio — personal portfolio creative producer (Anton Rozenblum, founder studio Tessa Mercer Group)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site). Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser)
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Tidak ada hex atau nama font yang dipublikasikan oleh galeri, live site, atau analisis pihak ketiga
# untuk situs ini — tidak ada nilai "third-party reported" yang dipakai di sini.
# Sumber: ~/workspace/handoff-tole-98-sites/lapa-ninja/16-portal/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/lapa-fase-0-batch2-2026-11-22.md §6 (Fase 0).
# PENTING: entri galeri Lapa Ninja mengkurasi situs AGENSI CG "Tessa Mercer Group" (Maret 2025), tapi live site
# sudah berubah total sejak itu. Spesifikasi ini mengikuti LIVE SITE SAAT INI (22 Nov 2026) —
# halaman personal produser Anton Rozenblum — BUKAN situs agensi era galeri. Perbedaan
# galeri-vs-saat-ini dicatat di section 12. Generation prompt format lama Tole membangun ulang
# situs agensi era galeri; aturan Moy MENANG atas prompt itu — replika ini TIDAK membangun
# situs agensi era galeri (lihat §12).

---

## 1. IDENTITAS
- Nama situs: Tessa Mercer Group
- URL penugasan: https://tessamercergroup.example
- URL kanonis replika: tessamercergroup.example (sesuai penugasan), DENGAN CATATAN REDIRECT: domain ini
  REDIRECT ke https://tessamercergroup.example (terverifikasi di Fase 0, browser, 22 Nov 2026). Konten yang
  diamati adalah konten di alamat tujuan redirect (tessamercergroup.example).
- JENIS SITUS: Portofolio — personal portfolio creative producer Anton Rozenblum, founder studio Tessa Mercer Group.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:26 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (versi bahasa Rusia
  yang ter-fetch) + deskripsi galeri Lapa Ninja; Fase 0 dari pembukaan homepage di browser
  (versi bahasa Inggris aktif).
- KONFLIK BAHASA ANTAR SUMBER (lihat §12): Tole me-fetch halaman berbahasa Rusia dan menyatakan
  "halaman ini berbahasa Rusia tanpa language switch yang teramati"; Fase 0 (browser) mengamati
  toggle bahasa RU / EN dengan EN AKTIF. Build mengikuti Fase 0 (observasi browser live, paling
  baru): situs berbahasa Inggris aktif dengan toggle RU / EN.

## 2. PETA SITUS
- Arsitektur: SATU HALAMAN (single-page). Domain tessamercergroup.example redirect ke https://tessamercergroup.example
  tanpa halaman anak terpisah; semua konten berupa section di satu halaman.
- Urutan section (Fase 0): Hero → About → Services → Why work direct → Work (carousel, 10 proyek)
  → Clients → Project Roadmap (6 langkah) → Contacts → footer satu baris.
- "START A PROJECT" meng-scroll ke contacts (section Contacts).
- Tanpa login/paywall.
- Halaman legal terpisah: tidak tercatat — lihat section 12.
- Sifat konten: sebagian besar konten STATIS, dengan video showreel (tombol "PLAY SHOWREEL") dan
  video proyek. Tidak ada peta, audio, atau 3D yang teramati. Bahasa: toggle RU / EN (EN aktif).
  Tema: GELAP (near-black, tipe putih, aksen kuning), tanpa toggle gelap/terang.
- Galeri Lapa Ninja: https://tessamercergroup.example — diterbitkan 2025-03-14 (Lapa Inspiration #13).
  Deskripsi galeri (situs agensi era Maret 2025, BUKAN live site saat ini): "We're Tessa Mercer Group, a CG agency
  blending visual effects, animation, and motion design. We create stunning visuals for brands,
  agencies, and artists."

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet)
- Latar: near-black, bukan hitam murni — perkiraan visual #0b0b0b.
- Teks utama: putih / near-white — perkiraan visual #f2f2f2.
- Teks sekunder: abu terang — perkiraan visual #a8a8a8.
- Aksen: kuning — perkiraan visual #ffd400 — dipakai hemat (aksen situs; pemakaian persis di elemen
  mana saja TIDAK tercatat rinci — lihat section 12).
- Garis pemisah: abu sangat gelap — perkiraan visual #1e1e1e.
- Tidak ada hex lain yang dipublikasikan atau dilaporkan pihak ketiga untuk situs ini.
- Warna lain muncul hampir hanya di dalam still/video proyek (showreel dan karya) — konten visual
  karya adalah sumber warna halaman.

## 4. TIPOGRAFI
- Sans-serif modern yang tebal/berani untuk display (karakter studio motion/CG) — nama font TIDAK
  dipublikasikan oleh galeri maupun live site, dan tidak ada analisis pihak ketiga yang melaporkannya.
  Replika memakai tumpukan sans-serif sistem generik (bold) sebagai pilihan rekonstruksi, BUKAN
  sebagai fakta terverifikasi; jangan karang nama font.
- Headline hero "ANTON ROZENBLUM": huruf kapital semua, besar, tebal.
- Judul section: huruf kapital semua (mis. "COMMERCIALS AND BRAND FILMS" di Services).
- Body: kalimat normal (campuran huruf besar/kecil), mis. subhead hero dan paragraf About.
- Berat font: tebal untuk headline/judul (teramati); berat persis (angka weight) tidak tercatat —
  jangan dikarang.
- Radius sudut: tidak tercatat; bayangan: tidak tercatat; garis pemisah: tipis (perkiraan visual).

## 5. LAYOUT UMUM
- Satu halaman panjang, latar gelap, teks terang, dengan blok foto/video karya sebagai visual utama.
- Header di atas (komposisi persis tidak tercatat — lihat §12): nama, navigasi section, toggle
  bahasa RU / EN (EN aktif), tombol "START A PROJECT".
- Section demi section dari atas ke bawah sesuai §6; Work berupa carousel horizontal.
- Footer satu baris (tanpa kolom footer).

## 6. URUTAN SECTION PER HALAMAN
Homepage tunggal (atas ke bawah):
1. Header (nama, nav section, toggle RU / EN, "START A PROJECT")
2. Hero — H1 "ANTON ROZENBLUM" + subhead + "PLAY SHOWREEL"
3. About
4. Services (5 item)
5. Why work direct
6. Work — carousel, 10 proyek
7. Clients — "80+ CLIENTS"
8. Project Roadmap — 6 langkah
9. Contacts — "TELEGRAM @tessamercergroup", "EMAIL hello@tessamercergroup.example"
10. Footer — satu baris: "© Anton Rozenblum, 2026 · creative producer"

## 7. PER SECTION
### 7.1 Header
- Komposisi header TIDAK tercatat rinci di kedua sumber (label nav, posisi logo, perilaku saat
  scroll). Yang terverifikasi: ada toggle bahasa RU / EN (EN aktif, per Fase 0) dan tombol
  "START A PROJECT" yang meng-scroll ke contacts. Label nav di replika memakai nama section
  dari Fase 0 (About, Services, Work, Clients, Contacts) — itu pendekatan, bukan hasil observasi;
  lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, toggle gelap/terang.

### 7.2 Hero
- H1 (verbatim, Fase 0): "ANTON ROZENBLUM"
- Subhead (verbatim, Fase 0): "Creative producer with a CG studio behind me and dozens of senior specialists across every craft in my contacts. Full-cycle video with the best art directors and AI artists."
- Tombol: "PLAY SHOWREEL" (Fase 0). Video showreel TIDAK terputar di Fase 0 — pemutaran tidak
  terverifikasi; tombol dibangun sebagai elemen statis + penanda (lihat §8 dan §12).
- Versi Rusia yang ter-fetch Tole (teks asli yang sama, sebelum toggle EN): header
  "Антон Розенблюм — креативный продюсер" / "АНТОН РОЗЕНБЛЮМ"; intro: "Креативный продюсер
  со студией графики за спиной и десятками сеньор-специалистов разных профилей в списке контактов.
  Делаю видео под ключ с лучшими арт-дирами и AI-артистами."
- Blok foto portrait Anton: teramati oleh Tole sebagai "portrait photo block" (isi/framing tidak
  tercatat rinci); di replika diganti stand-in gradien dan dicatat sebagai perbedaan.

### 7.3 About
- Paragraf 1 (verbatim, Fase 0 — versi EN): "Hi! I'm Anton. I've been producing video for over ten years and founded Tessa Mercer Group studio. We make advertising, CG and AI content for brands. Right now you can hire me as a creative/executive producer for your project!"
- Paragraf 2–3 HANYA tercatat dalam versi Rusia (Tole fetch, verbatim):
  - "Моя работа — превращать задачу бизнеса в ролик: придумать, собрать правильную команду, посчитать честную смету и довести до результата, за который не стыдно. Люблю сложные задачи и новые форматы: первым тащу в производство инструменты, которые индустрия ещё осторожно щупает."
  - "Проектно сотрудничал с лидерами видеоиндустрии — Spot, Cult, Trehmer. Среди клиентов-агентств — RedKeds, GG, Didenok Team, Setters, Mosaic и многие другие. Три года жил и работал в Лос-Анджелесе: делал рекламу для Levi's, Macy's, Rivian."
- Versi EN paragraf 2–3 TIDAK tercatat di Fase 0. Di replika, paragraf 2–3 ditampilkan dengan teks
  Rusia verbatim seperti tercatat Tole (bukan terjemahan karangan) — lihat §12; ini celah bahasa
  yang harus ditutup dengan observasi ulang versi EN.
- Versi Rusia paragraf 1 (Tole): "Привет! Я Антон. Я продюсирую видео больше десяти лет, основал студию Tessa Mercer Group — мы делаем рекламу, CG и AI-контент для брендов. Сейчас меня можно нанять как креативного/исполнительного продюсера на проект!"

### 7.4 Services
- Pengantar (HANYA tercatat dalam versi Rusia, Tole): "Формат не имеет значения: если это видео — я знаю, как это сделать." Versi EN pengantar ini TIDAK tercatat di Fase 0.
- 5 item (verbatim, Fase 0 — versi EN, urutan seperti tercantum):
  1. "COMMERCIALS AND BRAND FILMS"
  2. "AI VIDEO AND GENERATIVE CONTENT"
  3. "CG, VFX AND 3D"
  4. "VERTICAL FORMATS AND SOCIAL"
  5. "SPECIAL PROJECTS AND EVERYTHING THAT ISN'T ON THIS LIST"
- Bentuk komponen (Tole): service link-list dengan panah "→" di tiap item:
  "Реклама и брендовые ролики →" / "AI-видео и генеративный контент →" / "CG, VFX и 3D →" /
  "Вертикальные форматы и соцсети →" / "Спецпроекты и всё, чего нет в этом списке →".
  Di replika tiap item ditampilkan sebagai satu baris dengan panah "→" di ujungnya.
- Tidak ada deskripsi tambahan per layanan yang tercatat; jangan ditambahkan.

### 7.5 Why work direct
- Judul section (Fase 0): "Why work direct" — pertanyaan lengkapnya menurut Tole (versi Rusia):
  "Зачем работать со мной напрямую, а не со студией?" ("Why work with me directly, not a studio?").
  Wording EN lengkap TIDAK tercatat di Fase 0.
- Isi HANYA tercatat dalam versi Rusia (Tole, verbatim):
  - "Вы платите только за тех, кто нужен вашему проекту."
  - "Потому что клиенту не всегда нужны мощности и прайс целого продакшна. В 2026 году меня не перестаёт удивлять, какие качественные ролики способна делать команда из 3–5 сеньор-специалистов."
  - "Моя задача — привести в проект лучших исполнителей под конкретную задачу: кто-то хорошо снимает рилсы, а кто-то круто рендерит банковские карты. Я собираю команду исходя из задач проекта, а не из того, кто из сотрудников сейчас свободен и «простаивает»."
- Di replika, isi section ini ditampilkan dengan teks Rusia verbatim seperti tercatat Tole (bukan
  terjemahan karangan) — lihat §12.

### 7.6 Work — carousel, 10 proyek
- 10 proyek (verbatim, Fase 0, urutan seperti tercantum):
  1. "Showreel"
  2. "VTB Privilege"
  3. "Levi's"
  4. "Perekrestok Select"
  5. "[M] Kitchen"
  6. "Magnit Delivery"
  7. "Post Script"
  8. "Sber Prime"
  9. "Liga Stavok"
  10. "Sber Skazka"
- KONFLIK JUMLAH (lihat §12): Tole mencatat counter "01 / 09" — sembilan karya, judul tidak ada di
  text layer fetch-nya. Fase 0 mencatat 10 proyek termasuk "Showreel". Build mengikuti Fase 0:
  10 kartu, counter "01 / 10".
- Tiap proyek berupa video (Fase 0: "video proyek"); video tidak terputar/diverifikasi di Fase 0 —
  di replika tiap kartu memakai stand-in gradien/SVG, dicatat sebagai perbedaan.
- Judul proyek, klien, tahun, atau deskripsi per proyek TIDAK tercatat di kedua sumber — jangan dikarang.
- Perilaku carousel: panah "→" terverifikasi 23 Nov 2026 (batch 34) — klik memajukan counter
  "01 / 10" ke "02 / 10" dan mengganti slide utama. Drag/auto/dot TIDAK tercatat — lihat §8 dan §12.

### 7.7 Clients
- Teks (verbatim, Fase 0): "80+ CLIENTS"
- Heading section menurut Tole (versi Rusia): "С кем я работал" ("Who I have worked with").
  Nama-nama klien TIDAK ada di text layer fetch Tole dan TIDAK tercatat di Fase 0 — jangan dikarang.
  Di replika hanya teks "80+ CLIENTS" yang ditampilkan, plus deretan ubin stand-in tanpa nama
  sebagai pengganti logo (dicatat sebagai perbedaan).
- Tanpa testimonial/quote (Fase 0).

### 7.8 Project Roadmap — 6 langkah
- Judul section (Fase 0): "Project Roadmap". Judul Rusia (Tole): "Роадмэп проекта".
- 6 langkah HANYA tercatat dalam versi Rusia (Tole, verbatim):
  - "[01] Бриф — Рассказываете задачу словами или документом"
  - "[02] Креатив — Заходы, концепции, сценарии"
  - "[03] Согласование — Утверждаем креатив, смету и тайминг"
  - "[04] Продакшн — Съёмка, 3D, AI-видео"
  - "[05] Пост-продакшн — Монтаж, цвет, звук"
  - "[06] Завершение — Финальные правки, документы, отгрузка исходников"
- Wording EN keenam langkah TIDAK tercatat di Fase 0. Di replika, keenam langkah ditampilkan dengan
  teks Rusia verbatim seperti tercatat Tole (bukan terjemahan karangan) — lihat §12.

### 7.9 Contacts
- Kontak (verbatim, Fase 0):
  - "TELEGRAM @tessamercergroup"
  - "EMAIL hello@tessamercergroup.example"
- "START A PROJECT" (di header) meng-scroll ke section ini.
- Detail kontak TIDAK ada di text layer fetch Tole — kontak di atas berasal dari Fase 0 (browser).
- Tidak ada form kontak yang tercatat; jangan ditambahkan.

### 7.10 Footer
- Satu baris, tanpa kolom (Fase 0): "© Anton Rozenblum, 2026 · creative producer"
- Kontak footer: "TELEGRAM @tessamercergroup" dan "EMAIL hello@tessamercergroup.example" (Fase 0).
- Tidak ada tautan legal / kolom footer yang tercatat.

## 8. KOMPONEN & INTERAKSI
- Toggle bahasa RU / EN: EN aktif (Fase 0). Di replika toggle dibangun sebagai label statis
  ("RU / EN", EN aktif) — TIDAK dibangun konten RU terpisah; jangan karang konten RU untuk toggle.
- Tombol "PLAY SHOWREEL": elemen statis + penanda video (video tidak terputar di Fase 0; sumber
  video tidak tercatat). Jangan dibangun sebagai pemutar video yang berfungsi.
- Tombol "START A PROJECT": anchor yang meng-scroll ke Contacts (#contacts). Satu-satunya
  perilaku navigasi yang terverifikasi.
- Services: link-list, semua 5 baris tampil sekaligus dengan panah "→" (Tole) — BUKAN accordion.
- Work carousel: 10 kartu dalam strip horizontal yang bisa di-scroll; counter "01 / 10".
  Panah "→" terverifikasi 23 Nov 2026 (batch 34): klik memajukan counter dan mengganti slide.
  Kontrol lain (drag/dot/autoplay) TIDAK tercatat — replika memakai scroll horizontal native;
  jangan tambah tombol yang tidak terobservasi.
- Roadmap: 6 langkah bernomor "[01]"–"[06]", tampil sekaligus — BUKAN accordion, BUKAN timeline
  scroll-pinned (tidak ada bukti perilaku itu).
- Video proyek: tidak terputar di Fase 0; di replika hanya stand-in visual.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 9 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Preloader "[ ] 90%" | load | Layar hitam dengan tanda kuning "[ ] 90%" di tengah; hero bisa dipakai setelah tunggu 5 detik; durasi load persis tidak tercatat; tidak ada logo atau counter selain tanda 90% | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 34) |
| 2 | Tanpa gerakan kontinu saat rest | auto | Dua screenshot 5 detik di hero identik — tidak ada video autoplay, marquee, drift, counter, atau rotasi saat rest | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 34) |
| 3 | Header hitam pinned saat scroll | scroll | Bar header hitam tetap pinned saat scroll | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 34) |
| 4 | Reveal section saat scroll | scroll | Section About / Services / Work muncul saat scroll; tanpa scroll-jacking dan tanpa parallax yang jelas | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 34) |
| 5 | Nama hero raksasa blur di tepi atas saat scroll | scroll | Nama hero raksasa blur di tepi atas saat scroll | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 34) |
| 6 | Hover baris service → kuning + panah kanan | hover | Baris service ("COMMERCIALS, SHOWS AND FEATURES") berubah kuning dan panah kanan muncul | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 34) |
| 7 | Hover "START A PROJECT" tanpa perubahan terlihat | hover | Tidak ada perubahan terlihat saat hover | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 34) |
| 8 | Carousel Work maju via panah "→" | klik | Klik "→" memajukan counter "01 / 10" ke "02 / 10" dan mengganti slide utama dari "ADORABLE" (Levi's) ke "VTB PRIVILEGE" | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 34) |
| 9 | Carousel Work bergeser (scroll horizontal) | drag | Strip 10 kartu proyek bisa di-scroll horizontal; counter "01 / 10" mengikuti kartu terdekat | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 10 | Showreel terputar (PLAY SHOWREEL) | klik | Showreel terputar saat tombol diklik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tombol play tidak diklik (aturan audio); video tidak terputar di Fase 0; sumber video tidak tercatat |
| 11 | Video proyek terputar (tombol play proyek) | klik | Video proyek terputar saat tombol play diklik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: tombol play proyek tidak diklik (aturan audio) |
| 12 | Destinasi "START A PROJECT" | klik | Klik "START A PROJECT" membuka / meng-scroll ke tujuannya | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: destinasi tidak diamati 23 Nov 2026 (Fase 0 mencatat scroll ke Contacts, belum terverifikasi ulang) |
| 13 | Crossfade stills showreel / play muted | klik | Stills showreel berganti dengan crossfade atau terputar muted | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim untuk versi agensi era galeri, bukan situs live saat ini) |
| 14 | Hover scale stills proyek + caption fade-in | hover | Stills proyek membesar sedikit dan caption memudar masuk saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim untuk versi agensi era galeri, bukan situs live saat ini) |
| 15 | Grain / light sweep di hero | auto | Butir grain atau sapuan cahaya halus di hero | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim untuk versi agensi era galeri, bukan situs live saat ini; observasi 23 Nov: tidak ada gerakan kontinu saat rest) |
- State komponen: empty/loading/error/hover/aktif sistematis TIDAK tercatat di kedua sumber.
- Loader/preloader: terverifikasi 23 Nov 2026 (batch 34): layar hitam dengan tanda kuning
  "[ ] 90%" di tengah; durasi load persis tidak tercatat.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian/pembelian. Satu-satunya alur: navigasi —
  klik tautan nav → section terkait; klik "START A PROJECT" → scroll ke Contacts;
  klik "PLAY SHOWREEL" → (perilaku video tidak terverifikasi — tombol statis di replika).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM
  TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika memakai fallback responsif dasar (kolom menumpuk di layar sempit) — itu ASUMSI, bukan
  hasil observasi; dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada halaman anak / halaman terpisah (satu halaman; hanya redirect domain).
- Tidak ada login/paywall.
- Tidak ada form kontak, kolom pencarian, keranjang, checkout, popup, modal, banner cookie,
  atau newsletter yang teramati.
- Tidak ada toggle gelap/terang (tema gelap saja).
- Tidak ada testimonial/quote.
- Tidak ada kolom footer — footer hanya satu baris.
- Tidak ada nama klien individual yang tercatat (hanya "80+ CLIENTS").
- Tidak ada judul/deskripsi/tahun per proyek Work yang tercatat.
- TIDAK ADA situs agensi CG era galeri di live URL saat ini — kalimat galeri "We're Tessa Mercer Group, a CG
  agency blending visual effects, animation, and motion design. We create stunning visuals for
  brands, agencies, and artists." adalah deskripsi galeri Maret 2025, BUKAN copy live site, dan
  TIDAK dibangun di replika ini. Generation prompt format lama Tole yang membangun ulang situs
  agensi itu (hero showreel agensi, grid Selected Work generik, tiga service VFX/animation/motion
  design, copy rekonstruksi) SENGAJA tidak diikuti — aturan Moy: tiru live site apa adanya.
  Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- REDIRECT: tessamercergroup.example redirect ke tessamercergroup.example (Fase 0). Apakah redirect ini permanen,
  dan apakah ada konten tessamercergroup.example lama yang masih bisa diakses, tidak tercatat.
- OBSERVASI 23 NOV 2026 (batch 34, cloud browser): tessamercergroup.example TETAP redirect ke
  tessamercergroup.example — tidak ada branding Tessa Mercer Group di live site; semua perilaku yang terobservasi
  adalah perilaku situs tessamercergroup.example / Anton Rozenblum, bukan situs Tessa Mercer Group asli.
- KONFLIK LABEL SERVICE (23 Nov 2026): baris service live berbunyi "COMMERCIALS, SHOWS AND
  FEATURES", berbeda dengan "COMMERCIALS AND BRAND FILMS" yang dicatat Fase 0 — wording
  mungkin berubah atau berbeda antar versi; perlu cek ulang.
- KONFLIK JUMLAH WORK TERKONFIRMASI (23 Nov 2026): observasi membaca counter "01 / 10" dan
  klik panah "→" memajukannya ke "02 / 10" — mendukung Fase 0 (10 proyek), bukan Tole ("01 / 09").
- Footer dan section roadmap di bawah Work BELUM teramati 23 Nov 2026.
- KONFLIK BAHASA: Tole (text fetch) menyatakan halaman berbahasa Rusia dan "tidak ada language
  switch yang teramati"; Fase 0 (browser) mengamati toggle RU / EN dengan EN aktif. Build
  mengikuti Fase 0. Kemungkinan: Tole me-fetch versi default RU (atau versi RU di URL yang sama),
  sementara browser Fase 0 menampilkan versi EN. Perlu cek ulang live: URL/parameter versi EN
  vs RU, dan label toggle persisnya.
- CELAH BAHASA (dampak terbesar): wording EN untuk pengantar Services, isi Why work direct,
  paragraf About 2–3, dan keenam langkah Project Roadmap TIDAK tercatat di Fase 0 — hanya versi
  Rusia-nya yang tercatat (Tole). Di replika, bagian-bagian itu memakai teks Rusia verbatim dari
  Tole di bawah judul section EN — campuran bahasa ini adalah celah yang diketahui, BUKAN keadaan
  situs asli (yang dalam mode EN mestinya berbahasa Inggris penuh). Perlu observasi ulang versi EN
  dan ganti teks Rusia itu dengan wording EN verbatim.
- KONFLIK JUMLAH WORK: Tole mencatat counter "01 / 09" (sembilan karya, judul tidak ada di text
  layer); Fase 0 mencatat 10 proyek termasuk "Showreel". Build mengikuti Fase 0 (10 kartu,
  counter "01 / 10"). Kemungkinan: Showreel dihitung terpisah dari 9 karya di satu versi, atau
  jumlah karya berubah antara fetch Tole dan browser Fase 0. Perlu cek ulang live.
- GALERI vs LIVE: entri Lapa Ninja (2025-03-14) mengkurasi situs agensi CG "Tessa Mercer Group"; live site
  22 Nov 2026 adalah halaman personal produser Anton Rozenblum yang menyatakan ia pendiri studio
  Tessa Mercer Group. Domain tampaknya di-repurpose dari situs agensi ke halaman personal founder. Situs
  agensi asli (homepage, showreel, daftar proyek, navigasi, kontak agensi) TIDAK bisa diverifikasi
  live; pencarian web Tole untuk agensi Tessa Mercer Group asli tidak mengembalikan hasil yang bisa dipakai.
  Spesifikasi dan build mengikuti live site saat ini; detail agensi era galeri tidak dibangun.
- Header: komposisi persis (label nav, posisi elemen, perilaku saat scroll), judul halaman
  (title tag), dan label toggle bahasa persis TIDAK tercatat di kedua sumber. Label nav di replika
  (About, Services, Work, Clients, Contacts) mengikuti nama section Fase 0 dan merupakan pendekatan.
- Hero: framing/isi blok foto portrait, posisi tombol "PLAY SHOWREEL", dan apakah ada elemen hero
  lain (label kecil, statistik) TIDAK tercatat rinci.
- Video: showreel dan video proyek tidak terputar di Fase 0; durasi, poster, kontrol player, dan
  perilaku klik "PLAY SHOWREEL" TIDAK terverifikasi.
- Aksen kuning: elemen mana saja yang memakai aksen kuning TIDAK tercatat rinci.
- Clients: nama/logo klien individual TIDAK tercatat di kedua sumber.
- Work: judul per proyek hanya nama (tanpa klien/tahun/deskripsi); kontrol carousel persis TIDAK
  tercatat; urutan 10 proyek mengikuti urutan tercantum Fase 0 (urutan visual di carousel belum
  diverifikasi terhadap urutan tampil).
- Footer: tidak ada tautan legal/kolom yang tercatat; apakah footer memuat hal lain selain satu
  baris + kontak TIDAK tercatat.
- Loader/preloader: terverifikasi 23 Nov 2026 (batch 34): layar hitam dengan tanda kuning
  "[ ] 90%" di tengah; durasi load persis tidak tercatat.
- Layout tablet/mobile: belum terverifikasi.
- Semua nilai hex: perkiraan visual, bukan dari stylesheet. Tidak ada nama font yang
  dipublikasikan; tidak ada nilai third-party reported untuk situs ini.
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot
  observasi 22 Nov 2026.
- Foto/video berhak cipta: showreel, video proyek, dan foto portrait tidak bisa disalin mentah —
  replika memakai stand-in gradien/SVG, dicatat sebagai perbedaan di laporan verifikasi.
