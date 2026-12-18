# SPESIFIKASI REPLIKA — Kanso Objects Prime (Kanso Objects Prime Comunica)
# URL: https://kansoobjectsprime.example
# JENIS SITUS: Company profile / landing page (agensi PR boutique Brasil), SATU halaman
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/onepagelove-research-2-2026-11-22.md
#   section "=== 4. Kanso Objects Prime ===" (observasi live Fase 1, 22 Nov 2026) dan
#   ~/workspace/replika-website/onepagelove-fase-0-batch2-2026-11-22.md
#   entri 4 (Fase 0). SELURUH COPY SITUS BERBAHASA PORTUGIS — disalin verbatim,
#   tidak diterjemahkan.

---

## 1. IDENTITAS
- Nama situs: Kanso Objects Prime (Kanso Objects Prime Comunica)
- URL: https://kansoobjectsprime.example
- JENIS SITUS: Company profile / landing page — satu halaman panjang yang mempresentasikan satu agensi PR boutique Brasil (press relations, influencer marketing, branded content, events, data-led strategy). Bukan toko, bukan blog, bukan portofolio, bukan SaaS.
- Judul halaman: tidak tercatat di research file — lihat section 12.
- Tanggal observasi: 22 Nov 2026
- Bahasa: SELURUH COPY BERBAHASA PORTUGIS. Tidak ada versi Inggris yang terverifikasi (lihat section 12 — tombol "EN" tidak diuji).

## 2. PETA SITUS
- Arsitektur: SATU HALAMAN. Tidak ada halaman terpisah. Tidak ada login, paywall, atau langganan.
- Halaman utama (satu-satunya, ditiru): Homepage — https://kansoobjectsprime.example — semua section dicapai lewat anchor in-page saja. Navigasi header (teks persis, berurutan): "A Kanso Objects Prime", "Serviços", "Método", "Clientes", "Contato". Fase 0 mencatat anchor: Sobre #sobre, Serviços, Método, Clientes, dan "Entre em contato" (form kontak di bawah) — href persis tiap anchor TIDAK terverifikasi satu per satu (lihat section 12).
- Tautan eksternal: "Social: Instagram / LinkedIn" (di section kontak) — URL persisnya tidak tercatat di research file (lihat section 12). Footer menambah tautan "Sobre / Serviços / Método / Clientes / Contato / Fale conosco / Políticas / Termos" — URL persisnya tidak tercatat.
- Sifat konten: STATIS (teks tetap). Tidak ada harga live, stok, feed, atau data API. Tidak ada video, audio, peta, 3D, atau embed di homepage. Bahasa Portugis, dengan toggle PT/EN di header (URL EN tidak terverifikasi dari homepage). Tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: putih ~#FFFFFF (perkiraan)
- Warna utama/aksen: royal blue (biru royal) ~#1E3FD8–#2440D8 (perkiraan) — dipakai pada: wordmark raksasa "Kanso Objects Prime", headline section, blok method (latar biru), tombol, dan logo klien di section clients.
- Teks utama: hitam ~#000000–#111111 (perkiraan)
- Teks sekunder: hitam (body copy hitam, sesuai observasi); tidak ada warna teks sekunder yang tercatat terpisah.
- Foto: hitam-putih (monokrom) — foto kampanye, termasuk foto majalah ELLE di hero.
- Blok method: latar biru royal (sama dengan aksen) dengan teks putih.
- Tombol: biru (tombol "Fale conosco" dan tombol form "ENVIAR").
- Tidak ada hex yang diberikan di research file — semua hex di atas adalah PERKIRAAN VISUAL dari deskripsi "royal-blue palette", "white background", "black body text".

## 4. TIPOGRAFI
- Dua keluarga font (menurut One Page Love, detail page https://kansoobjectsprime.example):
  1. Display: serif elegan high-contrast, ukuran raksasa — dipakai untuk "Kanso Objects Prime" dan headline section ("O método Kanso Objects Prime", "Por trás da Kanso Objects Prime", "Vamos conversar?"). One Page Love lists Typeface: Gyst.
  2. Isi/label: sans-serif polos — label kecil uppercase dan navigasi, serta body copy polos. One Page Love lists Typeface: Instrument Sans.
- Berat font: tidak tercatat secara spesifik di research file — display digambarkan "enormous, elegant, high-contrast serif"; jangan karang berat (lihat section 12). Di replika dipakai serif elegan berat regular/medium untuk display dan sans-serif regular untuk isi.
- Radius sudut: tidak tercatat — jangan karang (lihat section 12).
- Bayangan: tidak tercatat.
- Garis pemisah: tidak tercatat secara spesifik.

## 5. LAYOUT UMUM
- Satu halaman panjang, latar putih, layout editorial bergaya majalah (magazine-style layouts, menurut One Page Love).
- Header: satu baris — wordmark "Kanso Objects Prime" kiri, navigasi tengah/kanan, tombol "Fale conosco" kanan, plus pengalih bahasa "EN".
- Hero: wordmark raksasa "Kanso Objects Prime" warna royal blue dengan foto hitam-putih ELLE.
- Jarak antar-section: tidak tercatat secara numerik; yang teramati — saat scroll, screenshot menunjukkan celah putih besar antar section sementara teks ada di data halaman, konsisten dengan animasi scroll-driven reveal yang lag di browser observasi (lihat section 8).
- Lebar maksimum / padding sisi: tidak tercatat — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header (fixed/sticky — perilaku saat scroll tidak terverifikasi, lihat section 12)
2. Hero — wordmark raksasa "Kanso Objects Prime" + foto ELLE + caption + subline
3. Manifesto — "Kanso Objects Prime" (biru) / "Uma agência com método, propósito e história. E nós sabemos comunicar." + 3 paragraf
4. About / founder — "Por trás da Kanso Objects Prime" (termasuk "Fundadora e Diretora Criativa, Fernanda Nogueira", paragraf tim, dan "O que a Kanso Objects Prime faz")
5. Services — 6 layanan bernomor 01–06, masing-masing dengan tautan "SAIBA MAIS"
6. Method — blok biru "O método Kanso Objects Prime" / "Um jeito próprio de fazer comunicação." + 4 kata (Rigor, Estética, Repertório, Relacionamento) + 2 paragraf
7. Clients — "Quem confia na Kanso Objects Prime" + grid logo (27 logo tercatat)
8. Contact — "Vamos conversar?" / "Queremos ouvir a sua história." + detail kontak + form
9. Footer

## 7. PER SECTION
### 7.1 Header
- Kiri: wordmark "Kanso Objects Prime".
- Navigasi, berurutan, teks persis: "A Kanso Objects Prime", "Serviços", "Método", "Clientes", "Contato".
- Pengalih bahasa: "EN" (tombol/switch bahasa).
- Kanan: tombol "Fale conosco".
- TIDAK ADA: ikon pencarian, keranjang, jam live, atau elemen lain yang tercatat.
- Perilaku header saat scroll (fixed? menyusut? hilang?): TIDAK terverifikasi — lihat section 12.
- Href tiap item nav: tidak terverifikasi satu per satu (Fase 0 mencatat Sobre #sobre; sisanya tidak).

### 7.2 Hero
- Wordmark raksasa warna royal blue: "Kanso Objects Prime".
- Foto: foto hitam-putih majalah ELLE — seseorang duduk di atas crates (peti). Foto ini lambat dimuat saat observasi (hero butuh ~8 detik untuk render; halaman awalnya putih kosong).
- Caption, verbatim: "[A PRIMEIRA AGÊNCIA DE RP BOUTIQUE DO BRASIL DESDE 1991]"
- Subline, verbatim: "Comunicação estratégica que une imprensa, conteúdo e influência para marcas que querem ser relevantes."
- Tombol: TIDAK ADA tombol di hero yang tercatat.

### 7.3 Manifesto
- Judul (biru): "Kanso Objects Prime"
- Headline, verbatim: "Uma agência com método, propósito e história. E nós sabemos comunicar."
- Paragraf 1, verbatim: "Desde 1991, construímos e consolidamos reputações a partir de relações de confiança."
- Paragraf 2, verbatim: "Há mais de três décadas, ajudamos marcas a dizer algo que importa. Com inteligência, repertório e criatividade, traduzimos estratégia em histórias que as pessoas realmente querem ouvir — e lembrar."
- Paragraf 3, verbatim: "Cada projeto nasce do nosso jeito de olhar para as pessoas, para as marcas e para o mundo. E cada história é construída com propósito, profundidade e consistência."

### 7.4 About / founder — "Por trás da Kanso Objects Prime"
- Judul, verbatim: "Por trás da Kanso Objects Prime"
- Paragraf, verbatim: "A gente acredita que a boa comunicação não é sobre aparecer, é sobre fazer sentido. Construir reputação exige repertório, estratégia e relacionamento — e é isso que fazemos todos os dias."
- Nama/jabatan, verbatim: "Fundadora e Diretora Criativa, Fernanda Nogueira"
- Paragraf tim, verbatim: "Um time com repertório em comunicação, marketing, moda e cultura, reunido em torno de um objetivo comum: construir reputação com estratégia."
- Paragraf, verbatim: "O mercado precisa de contexto. A Kanso Objects Prime ajuda as marcas a ler o mundo em que estão inseridas, para encontrar o momento e a maneira certa de participar dele."
- Paragraf, verbatim: "O que entregamos vai além de visibilidade. Criamos narrativas que fazem a marca participar da conversa cultural — e ser lembrada."
- Sub-judul, verbatim: "O que a Kanso Objects Prime faz"
- Paragraf, verbatim: "Criamos narrativas que conectam marcas, pessoas e cultura, com estratégia, repertório e relevância."
- Foto tim/founder: ada foto di section ini menurut struktur halaman, tetapi isi/detail fotonya TIDAK tercatat di research file — lihat section 12. Di replika dipakai pengganti (blok gradien/siluet) dan dicatat sebagai perbedaan.

### 7.5 Services — 6 layanan bernomor
- Pola tiap layanan: nomor "0N" + judul + satu kalimat deskripsi + tautan "SAIBA MAIS".
- 01, verbatim: "Assessoria de Imprensa — Construímos a narrativa da sua marca para a mídia."
- 02, verbatim: "Marketing de Influência — Conectamos sua marca a pessoas que movem conversas."
- 03, verbatim: "Branded Content — Histórias que fazem sentido para a marca e para quem as consome."
- 04, verbatim: "Eventos — Criamos encontros que fazem a marca viver na prática."
- 05, verbatim: "Monitoramento e dados — Entendemos o cenário para agir com precisão."
- 06, verbatim: "Consultoria Estratégica — Ajudamos marcas a pensar antes de comunicar."
- Judul section untuk services TIDAK tercatat terpisah di research file (layanan muncul setelah "O que a Kanso Objects Prime faz") — lihat section 12. Tautan "SAIBA MAIS" tidak diuji (tujuan tautannya tidak tercatat).

### 7.6 Method — blok biru "O método Kanso Objects Prime"
- Latar: blok biru royal, teks putih.
- Judul, verbatim: "O método Kanso Objects Prime"
- Sub-judul, verbatim: "Um jeito próprio de fazer comunicação."
- Empat kata, verbatim, berurutan: "Rigor", "Estética", "Repertório", "Relacionamento"
- Paragraf 1, verbatim: "O método Kanso Objects Prime é uma forma única de enxergar o mercado, que combina estratégia, estética e repertório. É um processo contínuo, vivo e sempre em construção."
- Paragraf 2, verbatim: "O método que atravessa toda a nossa prática, com inteligência estratégica e criatividade, gera resultados e fortalece a relação entre marca e audiência."
- Deskripsi tambahan per kata (Rigor/Estética/dll): TIDAK tercatat di research file — hanya keempat kata itu yang tercatat. Jangan karang deskripsi per kata.
- CATATAN KONFLIK (Fase 0 vs Fase 1): Fase 0 menyebut section ini "Método DATA PR". Observasi live Fase 1 (research file) mencatat judul "O método Kanso Objects Prime". Spesifikasi ini mengikuti Fase 1 (observasi live). Lihat section 12.

### 7.7 Clients — "Quem confia na Kanso Objects Prime"
- Judul, verbatim: "Quem confia na Kanso Objects Prime"
- Sub-teks, verbatim: "Algumas das marcas que já confiaram em nosso trabalho."
- Logo grid — 27 logo tercatat, dalam urutan ini, verbatim (termasuk duplikasi "VOGUE"/"Vogue" seperti tercatat): "VOGUE", "ELLE", "Glamour", "Bazaar", "Forbes", "CARAS", "Vogue", "GNT", "MARIE CLAIRE", "Estadão", "Dior", "Pirelli", "BEE", "Brahma", "Chandon", "Eudora", "FARM", "Louis Vuitton", "Moët", "Natura", "O Boticário", "Prada", "Renner", "TikTok", "Vult", "Ybera", "Wella".
- Bentuk logo: research file mencatat "blue client-logo section" — logo ditampilkan sebagai teks/logo di section berlatar biru. Logo asli adalah logo merek (gambar); di replika dipakai teks wordmark sebagai pengganti dan dicatat sebagai perbedaan.
- CATATAN KONFLIK (Fase 0 vs Fase 1): Fase 0 menyebut "carousel gambar klien 15 slide". Observasi live Fase 1 mencatat logo grid (27 logo). Spesifikasi ini mengikuti Fase 1. Lihat section 12.

### 7.8 Contact — "Vamos conversar?"
- Judul, verbatim: "Vamos conversar?"
- Sub-judul, verbatim: "Queremos ouvir a sua história."
- Paragraf, verbatim: "Entre em contato com a nossa equipe e descubra como a Kanso Objects Prime pode ajudar a sua marca a se comunicar com relevância e propósito."
- Paragraf, verbatim: "Não estamos sempre online, mas respondemos rápido."
- Detail kontak, verbatim:
  - "hello@kansoobjectsprime.example"
  - "+55 (11) 99999-9999"
  - "Rua dos Pinheiros, 1000, São Paulo"
  - "Seg — Sex, 9h às 18h"
  - "Social: Instagram / LinkedIn"
- Form (tidak disubmit saat observasi): field "Seu nome", field "Seu e-mail", tombol "ENVIAR". TIDAK ADA field lain yang tercatat (tidak ada field pesan, telepon, atau perusahaan). Placeholder persis = label field seperti tercatat ("Seu nome", "Seu e-mail"). Field wajib / pesan error: tidak tercatat.

### 7.9 Footer
- Teks footer, verbatim:
  - "© 2026 Kanso Objects Prime Comunicação. Todos os direitos reservados."
  - "Contato: hello@kansoobjectsprime.example"
  - "Endereço: Rua dos Pinheiros, 1000, São Paulo"
  - "A Kanso Objects Prime é uma agência boutique de comunicação."
  - Tautan (teks saja, URL tidak tercatat): "Sobre / Serviços / Método / Clientes / Contato / Fale conosco / Políticas / Termos"
  - "Kanso Objects Prime Comunica"
  - "A Kanso Objects Prime é um conceito original de agência boutique de comunicação, fundado em 1991."
- Urutan visual antar baris footer tidak tercatat secara pasti — lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Scroll-driven reveal: scrolling menghasilkan reveal section demi section; di browser observasi, reveal ini lag sehingga screenshot menunjukkan celah putih besar antar section sementara teks sudah ada di data halaman. Model interaksi: SCROLL-DRIVEN REVEAL — jangan ubah menjadi tampil statis tanpa catatan, dan jangan ubah menjadi carousel/accordion.
- Hero lambat render: ~8 detik dari halaman putih kosong sampai wordmark + foto muncul. Ini perilaku loading situs asli, bukan loader khusus — TIDAK ADA layar loader/preloader yang tercatat.
- Tautan "SAIBA MAIS" (6 layanan): tidak diuji — tujuan/perilakunya tidak tercatat.
- Tombol "EN": tidak diuji — tidak ada versi Inggris yang terverifikasi. Di replika tombol ditampilkan apa adanya; TIDAK dibangun versi EN.
- Tombol "Fale conosco": tidak diuji — tujuannya (anchor ke form kontak) tidak terverifikasi; di replika dibuat anchor ke section kontak sebagai pendekatan paling dekat, dan dicatat di laporan beda.
- Form kontak: tidak disubmit — perilaku sukses/error tidak terverifikasi. Di replika form HANYA TAMPIL — tidak ada pengiriman sungguhan.
- Filter/sort/search: tidak ada di situs ini.
- Pagination/load more/infinite scroll: tidak ada di situs ini.
- State: loading state teramati (hero/foto lambat masuk). Empty/no-data, error, disabled state: tidak ada/tidak terverifikasi. Hover state: tidak diverifikasi sistematis.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 4 gerakan. Belum teramati: 10 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Scroll-driven reveal section | scroll | Section terungkap satu per satu saat scroll ("PIONEIRA NO MERCADO DE RP NO BRASIL…", daftar layanan, "MÉTODO DATA PR", carousel klien, form "JUNTE-SE A NÓS", footer "SOB MEDIDA, COMO DEVE SER.") | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 16) |
| 2 | Blank first load | load | Load pertama merender putih kosong total selama 5+ detik dan tetap kosong setelah scroll satu halaman, meskipun seluruh konten ada di DOM; hero baru muncul setelah satu reload | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 16) |
| 3 | Hero lambat render ~8 detik lalu wordmark raksasa + foto ELLE muncul (klaim lama) | load | Klaim lama tidak didukung observasi 23 Nov: load pertama tidak pernah merender tanpa reload; setelah reload hero berupa panel biru gelap dengan tagline biru pucat dan chevron ganda, headline "[A PRIMEIRA AGÊNCIA DE RP BOUTIQUE DO BRASIL DESDE 1991]" tidak terlihat di screenshot mana pun, foto ELLE/wordmark tidak terlihat | tidak tercatat | TIDAK terverifikasi di observasi 23 Nov 2026 |
| 4 | Drift blob blur biru gelap hero | load (kontinu) | Sampel gerakan piksel pada hero tidak bisa jalan (error image_readiness), jadi apakah blob bergeser terus-menerus tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: jalankan pixel-motion sample pada hero, catat apakah blob biru bergerak terus-menerus |
| 5 | Chevron ganda hero | load (kontinu) | Chevron ganda terlihat di bawah hero; tidak ada gerakan (denyut/geser) yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati apakah chevron bergerak/berdenyut |
| 6 | Carousel klien 15 slide — "Next slide" | klik | Klik "Next slide" memajukan carousel secara horizontal; setelah klik terlihat antara lain runway Calvin Klein, Pamela Anderson, "Out of Office", gift guide "Natal chegando", kartu Data PR, dan kartu berlian GAEM | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 16) |
| 7 | Carousel klien auto-advance | auto | Auto-advance tidak teramati dan tidak diukur waktunya | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati apakah carousel maju sendiri, ukur intervalnya |
| 8 | Hover "RELAÇÕES PÚBLICAS" | hover | Tidak ada perubahan terlihat yang bisa dikonfirmasi di sesi ini (screenshot untuk langkah itu tidak terkirim) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover "RELAÇÕES PÚBLICAS" dengan screenshot, catat perubahan |
| 9 | Gerakan kontinu: video, marquee, counter, teks berputar, parallax, section pinned | kontinu / scroll | Tidak ada yang teramati di sesi ini: tidak ada video, marquee, counter, atau teks berputar; tidak ada parallax atau section pinned | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 16 — tidak ada yang teramati) |
| 10 | Tautan "SAIBA MAIS" | klik | Tidak diuji; tujuan/perilakunya tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap "SAIBA MAIS", catat tujuannya |
| 11 | Toggle "EN" | klik | Tidak diuji; versi Inggris tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "EN", catat apakah ada versi Inggris |
| 12 | Tombol "Fale conosco" | klik | Tidak diuji; tujuannya tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tombol, catat tujuannya |
| 13 | Form kontak sukses/error | klik | Form tidak disubmit | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: kirim form, catat perilaku sukses/error |
| 14 | Tombol "BAIXAR MÉTODO" | klik | Tidak diklik saat observasi 23 Nov | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "BAIXAR MÉTODO", catat perilakunya |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya alur: navigasi anchor (menu header → section; "Fale conosco" → diduga ke kontak, tidak terverifikasi) dan pengisian form kontak (tidak disubmit saat observasi; alur setelah submit tidak terverifikasi).
- Tidak ada transaksi yang bisa diselesaikan.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (ukuran viewport tidak tercatat di research file). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. Tidak ada menu hamburger yang teramati di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.

## 11. YANG TIDAK ADA
- Tidak ada layar loader/preloader yang tercatat.
- Tidak ada tombol CTA di hero.
- Tidak ada popup, modal, atau banner persetujuan cookie yang teramati.
- Tidak ada newsletter/signup, langganan, akun/login, keranjang, checkout, atau harga.
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search; tidak ada video player, audio, peta, penampil 3D, atau embed sosial; tidak ada toggle gelap/terang.
- Tidak ada field form selain "Seu nome" dan "Seu e-mail" (tidak ada field pesan/telepon/perusahaan yang tercatat).
- Tidak ada versi Inggris (EN) yang terverifikasi — tombol "EN" ada, isinya tidak.

## 12. YANG BELUM PASTI
- Judul halaman (title tag): tidak tercatat di research file.
- Href persis tiap item navigasi header (hanya Sobre #sobre yang dicatat Fase 0); href "Serviços", "Método", "Clientes", "Contato" tidak terverifikasi satu per satu.
- Perilaku header saat scroll (fixed/sticky/menyusut/hilang): tidak terverifikasi.
- URL persis Instagram/LinkedIn dan tautan footer ("Políticas", "Termos", dll): tidak tercatat.
- Foto di section "Por trás da Kanso Objects Prime" (tim/founder): isi/detailnya tidak tercatat; foto hero ELLE lambat dimuat dan satu gambar masih pending saat sampling; beberapa gambar section lain juga lambat — detail foto tidak lengkap.
- Judul section services yang terpisah: tidak tercatat (layanan muncul setelah "O que a Kanso Objects Prime faz").
- Deskripsi tambahan untuk keempat kata method (Rigor, Estética, Repertório, Relacionamento): tidak tercatat — hanya keempat kata itu.
- Tujuan tautan "SAIBA MAIS" dan tombol "Fale conosco": tidak diuji.
- Toggle "EN": tidak diuji — URL/konten versi Inggris tidak terverifikasi. Jangan bangun versi EN.
- Form: field wajib, placeholder persis di luar label yang tercatat, dan perilaku sukses/error tidak terverifikasi (form tidak disubmit).
- Berat font display dan isi, radius sudut, bayangan, lebar maksimum, padding sisi, dan urutan visual baris footer: tidak tercatat — jangan dikarang.
- Layout tablet/mobile: belum terverifikasi.
- KONFLIK FASE 0 vs FASE 1 (perlu dicek ulang di situs asli): (1) Fase 0 menyebut method "Método DATA PR" — Fase 1 mencatat "O método Kanso Objects Prime"; spesifikasi mengikuti Fase 1. (2) Fase 0 menyebut "carousel gambar klien 15 slide" — Fase 1 mencatat logo grid 27 logo; spesifikasi mengikuti Fase 1.
- KONFLIK BARU — OBSERVASI LIVE 23 NOV 2026 (batch 16): (3) Hero yang teramati setelah reload berupa panel biru gelap + tagline "O VALOR DAS RELAÇÕES, COM A PRECISÃO DOS DADOS. ALIAMOS TECNOLOGIA, CRIATIVIDADE E RELACIONAMENTO HUMANO." + chevron ganda — bukan wordmark raksasa + foto ELLE seperti Fase 1; headline "[A PRIMEIRA AGÊNCIA DE RP BOUTIQUE DO BRASIL DESDE 1991]" ada di DOM tapi tidak terlihat di screenshot mana pun. (4) Carousel klien 15 slide TERKONFIRMASI live (mendukung Fase 0, bukan logo grid 27 logo Fase 1); apakah grid logo juga ada belum dipastikan. (5) Section method teramati berlabel "MÉTODO DATA PR" (mendukung Fase 0, bukan "O método Kanso Objects Prime" Fase 1); daftar layanan live juga berbeda (RELAÇÕES PÚBLICAS / MARKETING DIGITAL / MÉTODO DATA PR; item 1–6: MARKETING DE INFLUÊNCIA, ASSESSORIA DE IMPRENSA, PRODUÇÃO DE MODA, BRANDED CONTENT, MÍDIA, EVENTOS). Situs mungkin sudah berubah sejak observasi 22 Nov — perlu observasi ulang penuh sebelum build diperbaiki.
- Foto berhak cipta: foto ELLE dan foto kampanye hitam-putih tidak bisa disalin mentah — replika memakai pengganti paling mirip (siluet/gradien/warna blok) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Hex: semua hex di section 3 adalah perkiraan visual dari deskripsi warna, bukan nilai dari stylesheet.
