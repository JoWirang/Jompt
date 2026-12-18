# SPESIFIKASI REPLIKA — SyncHarbor Two
# URL: https://syncharbortwo.example
# JENIS SITUS: Company profile / landing page (perusahaan investasi: robotika & AI di industri legacy) — pada dasarnya SATU halaman panjang + satu halaman terpisah (Blog)
# Tanggal observasi: 22 Nov 2026 (Fase 1: research file awwwards-research-3-2026-11-22.md, bagian "## 8. SyncHarbor Two (SyncHarbor Two Capital) — 31 Oct 2026"; Fase 0: awwards-fase-0-batch3-2026-11-22.md, bagian "## 8. SyncHarbor Two", 22 Nov 2026, 18:47–19:00 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: satu-satunya sumber fakta adalah kedua file di atas. Tidak ada observasi tambahan.

---

## 1. IDENTITAS
- Nama situs: SyncHarbor Two (SyncHarbor Two Capital) — situs menamai dirinya "SyncHarbor Two Capital".
- URL: https://syncharbortwo.example (URL staging Webflow, seperti ditautkan Awwwards — bukan domain kustom).
- JENIS SITUS: Company profile / landing page (perusahaan investasi: robotika & AI di industri legacy). Bukan toko, bukan blog (meski ada halaman Blog terpisah), bukan portofolio, bukan SaaS.
- Judul halaman: tidak tercatat di research file — lihat section 12.
- Tanggal observasi: 22 Nov 2026. SOTD 31 Oct 2026, 7.28/10; DEV AWARD 7.27/10.
- SOTD breakdown (Design / Usability / Creativity / Content): 7.41 / 7.19 / 7.13 / 7.36.
- DEV breakdown (Semantics/SEO, Animations/Transitions, Accessibility, WPO, Responsive Design, Markup/Meta-data): 6.60 / 7.60 / 6.60 / 7.40 / 7.80 / 7.40.
- Creator: broadlab.example PRO, Gustaw Lenart.
- Deskripsi Awwwards: "SyncHarbor Two deploys physical automation into legacy industries. We created strategy, branding, and web design for them."
- Teknologi & alat (menurut Awwwards): GSAP, Three.js, Webflow.
- Kategori (Awwwards): Business & Corporate, Technology, Animation, Parallax, Microinteractions, Footer Design.
- Elemen yang disorot Awwwards: Hero, Illustration, Overview, Ditter (Illustration), Scroll, Mobile.

## 2. PETA SITUS
- Arsitektur: pada dasarnya SATU HALAMAN PANJANG + SATU HALAMAN TERPISAH (Blog). Tidak ada login/paywall.
- Halaman utama (ditiru dulu): Homepage — https://syncharbortwo.example — hero/manifesto + investments + team + contact. Item nav berupa anchor dalam homepage:
  - INVESTMENTS → #investments (daftar portfolio)
  - TEAM → #teams
  - CONTACT → #contact (form)
  - BLOG → /blog (halaman terpisah, bukan anchor)
- Halaman 2: Blog — https://syncharbortwo.example — indeks Blog, dengan halaman child post blog di bawahnya. Isi halaman Blog TIDAK terobservasi (tidak dibuka di sesi observasi) — lihat section 12.
- Baris investasi berupa tautan placeholder "#" — tidak mengarah ke halaman detail investasi.
- Hierarki: homepage halaman primer; Blog halaman sekunder. Urutan replikasi: homepage, lalu indeks Blog.
- Tautan eksternal (terverifikasi dari research file): NEXTCYCLE.EXAMPLE (ditampilkan sebagai teks tautan investasi 01), KNEADWELL.EXAMPLE (investasi 02), tautan LinkedIn tiap anggota tim (teks "(LinkedIn)" — URL profil tidak tercatat), hello@syncharbortwo.example (email).
- Sifat konten: sebagian besar STATIS. Elemen dinamis yang dicatat Fase 0: baris jam/tanggal live dan grafis "M" wireframe bergaya 3D yang berputar di hero — namun research file Fase 1 tidak mencatat detail jam/tanggal itu (format, posisi, zona waktu) — lihat section 12. Tidak ada harga live, stok, feed, atau data API. Tidak ada video, audio, peta, atau embed. Bahasa: Inggris saja, tidak ada pengalih bahasa. Desain terang saja, tidak ada toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Latar: putih #FFFFFF dan abu-biru pucat #E9EDEF (dua warna palet yang dipublikasikan Awwwards; #E9EDEF adalah warna latar abu-biru pucat yang teramati di situs live).
- Teks utama dan line art: hitam (perkiraan ~#000000–#111111).
- Logo "M": hitam/biru/abu kecil (perkiraan — detail warna logo tidak dipecah lebih lanjut di research file).
- Blok aksen: magenta/burgundy gelap (perkiraan ~#7A1E3C–#8E244D — PERKIRAAN VISUAL, bukan nilai dari stylesheet) — dipakai pada blok "Join the revolution" di kanan bawah hero.
- Tidak ada warna aksen lain yang teramati di homepage.

## 4. TIPOGRAFI
- Tiga gaya huruf yang teramati (tidak ada nama font yang dipublikasikan atau dinyatakan — jangan karang nama font):
  1. Display serif: serif besar elegan — dipakai untuk headline manifesto. Berat tidak dinyatakan secara pasti di research file (dicatat sebagai serif besar elegan; jangan ditebak beratnya).
  2. Sans-serif geometris mirip stencil: dipakai untuk wordmark "SyncHarbor Two" dan "M" wireframe.
  3. Sans-serif kecil polos uppercase: dipakai untuk navigasi, label, dan body.
- Alignment: tidak dicatat secara eksplisit per elemen di research file, kecuali hero terbagi dua kolom (kiri "M" wireframe, kanan manifesto) — lihat §7.2.
- Radius sudut: tidak dicatat di research file — lihat section 12. (Nav digambarkan sebagai "tombol berkotak"; pil "PE DISCIPLINE" / "VC UPSIDE" digambarkan sebagai "pil tertaut" — bentuk persis sudutnya tidak terukur.)
- Bayangan: tidak dicatat di research file — lihat section 12.
- Garis pemisah: tidak dicatat secara spesifik di research file — lihat section 12.

## 5. LAYOUT UMUM
- Satu halaman panjang; hero TERBAGI (split) dua kolom: kolom kiri berisi "M" wireframe/line-art 3D besar dengan indeks investasi di kakinya; kolom kanan berisi manifesto.
- Header: satu baris — wordmark "SyncHarbor Two" di kiri, nav di kanan. Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK terverifikasi — lihat section 12.
- Lebar maksimum, padding sisi, jarak antar-section: tidak tercatat di research file — lihat section 12.
- Tidak ada container sempit yang dideskripsikan; tidak ada garis pemisah yang dideskripsikan secara spesifik.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header (wordmark "SyncHarbor Two" kiri; nav "INVESTMENTS / TEAM / CONTACT / BLOG" kanan, tombol berkotak; tautan "Join the revolution" juga ada di atas — area header di DOM)
2. Hero — split: kolom kiri "M" wireframe + indeks investasi; kolom kanan "MANIFESTO" + headline + dua pil + blok magenta "Join the revolution" kanan bawah
3. Investments — 01 NEXTCYCLE RECOVERY, 02 KNEADWELL, 03 THE NON-FICTION REVOLUTION
4. Team — kalimat pembuka + 6 anggota tim
5. Contact/footer — kalimat ajakan + form + "PRIVACY POLICY" + "hello@syncharbortwo.example"
Halaman Blog (/blog): urutan section TIDAK terobservasi — lihat section 12.

## 7. PER SECTION
### 7.1 Header
- Kiri: wordmark "SyncHarbor Two" (sans-serif geometris mirip stencil).
- Kanan: nav, berurutan, huruf kapital semua, tombol berkotak: "INVESTMENTS" / "TEAM" / "CONTACT" / "BLOG".
- Sebuah tautan "Join the revolution" juga ada di atas (area header di DOM) — posisi persisnya di header tidak dicatat lebih lanjut di research file.
- Angka kecil "100" muncul di atas teks halaman — posisi dan fungsinya tidak dicatat lebih lanjut di research file (lihat section 12).
- Tidak ada: ikon pencarian, pengalih bahasa, hamburger, keranjang, atau elemen header lain yang tercatat.
- Logo: "M" kecil hitam/biru/abu (bentuk logo kecil; wordmark "SyncHarbor Two" adalah teks di header).
- Perilaku saat scroll: TIDAK terverifikasi.

### 7.2 Hero (split, dua kolom)
- Kolom kiri: "M" wireframe/line-art 3D besar (grafis "M" wireframe bergaya 3D yang berputar, menurut Fase 0). Di kaki kolom kiri, indeks investasi:
  - "INVESTMENTS"
  - "01 NEXTCYCLE RECOVERY"
  - "02 KNEADWELL"
  - "03 THE NON-FICTION REVOLUTION"
- Kolom kanan:
  - Label "MANIFESTO" (dengan ikon chip).
  - Headline (serif besar elegan), verbatim:
    - "Robotics will knock over the global economy. SyncHarbor Two deploys physical automation into legacy industries"
  - Dua pil tertaut: "PE DISCIPLINE" dan "VC UPSIDE".
  - Blok magenta/burgundy gelap di kanan bawah: "Join the revolution".
- TIDAK ADA tombol lain yang tercatat di hero. Tidak ada sub-teks lain yang tercatat di hero.
- CATATAN KONFLIK (lihat juga section 12): di screenshot, headline terbaca "The non-fiction revolution." di thumbnail Awwwards; di situs live, headline manifesto adalah kalimat robotics di atas. Spesifikasi ini mengikuti situs live.

### 7.3 Investments — 01 NEXTCYCLE RECOVERY
- Judul: "NEXTCYCLE RECOVERY"
- Tautan: "NEXTCYCLE.EXAMPLE"
- Kategori: "WASTE MANAGEMENT / ROBOTICS & AI"
- Teks isi, verbatim: "NEXTCYCLE RECOVERY. SyncHarbor Two Capital's NEXTCYCLE RECOVERY uses AI and robotics to boost recycling. In eight months, automation raised recovery by 25%, cut manual work, halved Millbrook plant staff, and Verdant Haul saves $1M monthly with real-time data. Read more."
- Stat, verbatim (label + angka):
  - "INCREASE IN MATERIAL RECOVERY RATE 25%"
  - "HEADCOUNT REDUCTION 52%"
  - "AUTOMATED SORTATION 76%"
- Baris investasi berupa tautan placeholder "#" — "Read more" tidak mengarah ke halaman detail yang terverifikasi.

### 7.4 Investments — 02 KNEADWELL
- Judul: "KNEADWELL"
- Tautan: "KNEADWELL.EXAMPLE"
- Kategori: "HEALTHCARE / DEEPTECH"
- Teks isi, verbatim: "KNEADWELL. KNEADWELL is a Port Ellery-based startup that developed the world's first AI-automated massage platform using 3D body mapping. It scales high-end wellness by digitizing human touch, removing the labor constraints of traditional therapy. Read more."
- Stat, verbatim (label + angka):
  - "MASSAGES DELIVERED 25,000+"
  - "MONTHLY PARTNER REVENUE $16K"
  - "GUEST SATISFACTION RATE 92%"
  - "ESTIMATED AUDIENCE REACH 478M"
  - "SOCIAL MEDIA SENTIMENT POSITIVE"
- PENTING: tampilan teks juga mengulang "AUTOMATED SORTATION 76%" di bawah KNEADWELL; angka itu milik NEXTCYCLE RECOVERY dalam layout dan diperlakukan sebagai duplikasi tampilan teks, BUKAN stat KNEADWELL — JANGAN masukkan ke KNEADWELL.

### 7.5 Investments — 03 THE NON-FICTION REVOLUTION
- Judul: "THE NON-FICTION REVOLUTION"
- Kategori: "VENTURE CAPITAL / ROBOTICS / SyncHarbor Two"
- Teks isi, verbatim: "The non-fiction revolution. SyncHarbor Two buys and builds operationally complex businesses in fragmented industries, deploying automation and physical AI to drive growth and harden operations. Built for venture-scale returns with private equity risk profiles."
- Pilar, verbatim:
  - "PHYSICAL AUTOMATION"
  - "INDUSTRIAL SCALE"
  - "OPERATIONAL BUSINESSES"
  - "GROWTH"
  - "ASSET LONGEVITY"
  - "PROVEN"
- Tidak ada stat angka untuk investasi 03 di research file. Tidak ada tautan domain yang tercatat untuk investasi 03.

### 7.6 Team
- Kalimat pembuka, verbatim: "The edge isn't the thesis. It's the people executing it."
- Pola tiap anggota: nama + peran + "(LinkedIn)" + bio satu-dua kalimat + tag (huruf kapital semua).
- 1. ROWAN MACKLIN, FOUNDING PARTNER (LinkedIn): "First investor in Orbitlane (unicorn in ~2 years). Joined Rydr in 2010 as third employee and scaled engineering to 5000+." Tag: ANGEL INVESTOR, 100+ TRANSACTIONS, ORBITLANE FIRST INVESTOR, RYDR FOUNDING ENGINEER, RACEFOIL CO-OWNER, SOLSTICE VENTURES PARTNER.
- 2. MILES SWANSON, FOUNDING PARTNER (LinkedIn): "Co-founded Rydr's Self-Driving Vehicles Group. Led acquisition of robotics teams and robotaxi strategy. Led Applied Math & engineering across carpooling and routing." Tag: ANGEL INVESTOR, 100+ TRANSACTIONS, SOLSTICE GROUP MANAGING PARTNER, SYNAPTA TECHNICAL STAFF MEMBER, RYDR ENGINEER, SOLSTICE VENTURES PARTNER.
- 3. GIDEON WALSH, MANAGING PARTNER, PE (LinkedIn): "Managing Partner at SyncHarbor Two Capital. 20 years in investing and finance. Former CDO at Tamsin & Dorr Partners with 400+ acquisitions." Tag: TAMSIN & DORR PARTNERS PRIVATE EQUITY, CLIFFSIDE CAPITAL PARTNERS CONSOLIDATION, KVR TRANSACTION SERVICES, UNIVERSITY OF NORTHMERE EDUCATION, 400+ ACQUISITIONS, STRATEGIC GROWTH.
- 4. DEV CORTEZ, PARTNER, OPERATIONS, ROBOTICS, AI (LinkedIn): "Partner at SyncHarbor Two Capital focused on AI, startups, and M&A. Co-founded multiple AI companies. Former CPO at Pylon's AI division and EIR at Alder Institute for AI." Tag: PYLON AI OPERATIONS, AIA RESEARCH OPERATIONS, PROXIMA AI ROBOTICS, GRAPHITE MANUFACTURING, STANMORE UNIVERSITY EDUCATION.
- 5. CASEY KELLAND, PRINCIPAL PRIVATE EQUITY (LinkedIn): "Principal at SyncHarbor Two Capital leading Finance & Operations. 10+ years in investing and capital markets. Former Director at Relay Automation and Waybill." Tag: SOLSTICE GROUP COO, RELAY AUTOMATION FINANCE DIRECTOR, WAYBILL DEVELOPMENT DIRECTOR, CK CAPITAL PARTNERS PRIVATE EQUITY ASSOCIATE, RVD CAPITAL MARKETS ANALYST.
- 6. MARTIN GOLDING, FOUNDING ADVISOR (LinkedIn): "Founder & CEO of GridSpire Capital ($1.5B+ AUM). Former Harrow Lyle executive and systems engineer in energy industry." Tag: GRIDSPIRE CAPITAL CO-FOUNDER & CEO, HARROW LYLE VICE PRESIDENT, SORREL & LIND SYSTEMS ENGINEER, HUDSON GATE SCHOOL MBA GRADUATE, UNIVERSITY OF VALMARIN B.S. SYSTEMS ENGINEERING.
- Foto anggota tim: tidak dideskripsikan di research file (ada/tidaknya foto tidak tercatat) — lihat section 12.

### 7.7 Contact / footer
- Kalimat ajakan, verbatim: "Invest with us, share an opportunity, or make an inquiry."
- Form kontak — field, berurutan: "NAME*" / "EMAIL*" / "MESSAGE" / tombol "Send message". Form tidak diisi dan tidak dikirim saat observasi. Placeholder tiap field TIDAK tercatat di research file — lihat section 12.
- Tautan/teks lain: "PRIVACY POLICY", "hello@syncharbortwo.example".
- Baris copyright, alamat, nomor telepon, tautan sosial media di footer: TIDAK tercatat di research file — lihat section 12.

### 7.8 Halaman Blog (/blog)
- TIDAK terobservasi. Halaman Blog tidak dibuka di sesi observasi. Judul post, tanggal, author, ringkasan, dan isi post TIDAK tercatat. JANGAN dikarang.

## 8. KOMPONEN & INTERAKSI
- Nav berkotak: "INVESTMENTS" / "TEAM" / "CONTACT" adalah anchor in-page (#investments / #teams / #contact); "BLOG" menuju /blog. Perilaku klik anchor (scroll) tidak diuji secara eksplisit di sesi ini — diasumsikan anchor standar; lihat section 12.
- "M" wireframe: grafis line-art 3D yang berputar di hero (menurut Fase 0); rotasi spesifiknya tidak terverifikasi frame demi frame di sesi Fase 1.
- Pil "PE DISCIPLINE" dan "VC UPSIDE": pil tertaut — tujuan tautannya TIDAK tercatat di research file.
- Blok "Join the revolution": tampil sebagai blok magenta di kanan bawah hero DAN sebagai tautan di atas (area header di DOM) — tujuan tautannya TIDAK tercatat.
- Kartu investasi: baris investasi berupa tautan placeholder "#" — tidak ada navigasi ke halaman detail.
- Kartu tim: tautan "(LinkedIn)" per anggota — URL profil tidak tercatat.
- Form kontak: field NAME* / EMAIL* / MESSAGE + tombol "Send message" — tidak diisi/dikirim; perilaku submit, pesan error, dan pesan sukses TIDAK terverifikasi.
- Animasi: halaman dideskripsikan Awwwards sebagai parallax/microinteraction-driven, tapi tidak ada parallax yang digerakkan scroll yang terverifikasi spesifik di sesi ini selain rendering layout. Tidak ada animasi count-up, scramble, accordion, carousel, filter, atau pagination yang terverifikasi.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 7 gerakan. Belum teramati: 9 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Preloader wordmark "SyncHarbor Two" + counter | load | Preloader berupa wordmark "SyncHarbor Two" raksasa terpotong dengan counter di kiri bawah; screenshot pertama menunjukkan "65", 5 detik kemudian terbaca "100" dan hero sepenuhnya ter-reveal | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 2 | Reveal hero setelah preloader | load | Hero ("Robotics will knock over the global economy.") ter-reveal penuh saat counter preloader mencapai "100" | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 3 | "M" wireframe 3D berputar di hero | auto | Klaim Fase 0: grafis line-art 3D "M" berputar di hero. Observasi live 23 Nov: logo "M" 3D putih berada di orientasi identik di screenshot berjarak 5 detik — tidak terlihat berputar saat rest | tidak tercatat | TIDAK terverifikasi di observasi (sumber: observasi live 23 Nov 2026) |
| 4 | Jam/tanggal live di hero | waktu | Fase 0 mencatat baris jam/tanggal live di hero; format, posisi, zona waktu, dan apakah berdetak tidak tercatat di riset Fase 1, dan tidak terkonfirmasi ulang di observasi 23 Nov 2026 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: periksa apakah baris jam/tanggal live ada di hero, format dan posisinya, dan apakah berdetak |
| 5 | Daftar investasi kiri pinned saat scroll | scroll | Daftar investasi kiri (01 NEXTCYCLE RECOVERY / 02 KNEADWELL / 03 THE NON-FICTION REVOLUTION) pinned sementara kolom kanan scroll melewati foto besar dan statistik, lalu ke section tim ("The edge isn't the thesis. It's the people executing it.") | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 6 | Ganti panel investasi saat klik item daftar | klik | Klik "02 KNEADWELL" mengganti panel kanan seketika ke "KNEADWELL" ("25,000+ Massages Delivered", "$16k Monthly Partner Revenue", "92% Guest Satisfaction Rate") dan item list menjadi bold/underline | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 7 | Hover "M" 3D: kursor kotak hitam, tanpa rotasi | hover | Hover "M" 3D tidak menyebabkan perubahan rotasi; kursor menjadi penanda kotak hitam kecil | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 8 | Nav "INVESTMENTS" state aktif | hover | Nav "INVESTMENTS" hitam/putih secara default (state aktif), tanpa perubahan hover yang berbeda yang teramati | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 9 | Gambar KNEADWELL tidak autoplay | load | Gambar KNEADWELL membawa tombol play (oktagon biru muda dengan ▷|) tetapi video TIDAK autoplay — gambar diam saat rest | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026) |
| 10 | Klik tombol play video KNEADWELL | klik | Tombol play pada gambar KNEADWELL tidak diuji saat observasi 23 Nov 2026 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tombol play dan amati apakah video memutar |
| 11 | Klik nav TEAM / CONTACT / BLOG | klik | Klik nav TEAM / CONTACT / BLOG tidak diuji saat observasi 23 Nov 2026 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap nav dan amati navigasi/scroll yang terjadi |
| 12 | Submit form kontak | klik | Submit form kontak tidak diuji saat observasi 23 Nov 2026 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: isi dan kirim form, amati pesan sukses/error |
| 13 | Parallax scroll | scroll | Awwwards mendeskripsikan halaman sebagai parallax-driven; tidak ada parallax yang digerakkan scroll yang terverifikasi spesifik di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll halaman dan amati efek parallax per section |
| 14 | Count-up stat investasi | scroll | Tidak ada count-up stat investasi yang terverifikasi; semua stat investasi tampil statis di tampilan akhir | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll ke stat investasi dan amati apakah angka menghitung naik |
| 15 | Teks scramble/glitch | scroll | Tidak ada scramble/glitch yang teramati di situs ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: periksa apakah ada teks scramble/glitch saat scroll |
| 16 | Carousel / filter / pagination / accordion | klik | Tidak ada carousel, filter, pagination, atau accordion yang terverifikasi di situs ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: periksa apakah ada carousel, filter, pagination, atau accordion |
- State komponen: loading state (loader) TIDAK tercatat di research file; empty/no-data state, error state, disabled state, hover state — TIDAK terverifikasi.
- Angka: semua stat investasi tampil statis di tampilan akhir (tidak ada count-up yang terverifikasi).
## 9. ALUR (jika ada)
- Tidak ada alur keranjang/checkout/pencarian di situs ini.
- Satu-satunya alur: navigasi anchor (menu → section homepage; BLOG → /blog) dan form kontak (NAME* / EMAIL* / MESSAGE → "Send message") — alur form TIDAK diselesaikan (tidak dikirim) saat observasi, jadi langkah setelah submit TIDAK terverifikasi.

## 10. RESPONSIF
- Ukuran viewport observasi TIDAK tercatat di research file (Fase 1 maupun Fase 0 tidak menyebut ukuran layar). Awwwards menyorot elemen "Mobile", tapi layout tablet dan mobile BELUM TERVERIFIKASI — tidak ada viewport tablet/mobile yang tercatat di sesi ini. Jangan asumsikan layout mobile dari layout desktop.

## 11. YANG TIDAK ADA
- Tidak ada jumlah investasi, ukuran dana, atau harga di homepage (angka $1M saving bulanan, $16K revenue partner bulanan, dan $1.5B+ AUM di atas adalah angka perusahaan yang dikutip di copy, bukan harga).
- Tidak ada loader/preloader yang tercatat di research file.
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat.
- Tidak ada newsletter signup yang tercatat.
- Tidak ada akun/login, keranjang, checkout, atau harga jual.
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat.
- Tidak ada filter/sort/search yang tercatat.
- Tidak ada video player, audio, peta, penampil 3D interaktif (selain grafis "M" wireframe), atau embed sosial yang tercatat.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada tombol "back to top" yang tercatat.
- Tidak ada halaman detail investasi (baris investasi hanya tautan placeholder "#").

## 12. YANG BELUM PASTI
- Halaman BLOG (/blog) tidak dibuka — judul post, tanggal, author, ringkasan, isi post, dan layout indeks Blog tidak diketahui. JANGAN dikarang; halaman Blog di replika hanya kerangka indeks yang ditandai belum terverifikasi.
- Form kontak tidak dikirim — perilaku submit, pesan error/sukses, dan placeholder tiap field tidak diketahui.
- Fase 0 menyebut "baris jam/tanggal live" di hero — research file Fase 1 tidak mencatat detail jam/tanggal itu (format, posisi, zona waktu, apakah berdetak). JANGAN karang formatnya. Angka kecil "100" yang muncul di atas teks halaman juga tidak dijelaskan posisinya/fungsinya di research file.
- Headline hero: thumbnail Awwwards menampilkan "The non-fiction revolution." sedangkan situs live menampilkan "Robotics will knock over the global economy. SyncHarbor Two deploys physical automation into legacy industries". Spesifikasi ini mengikuti situs live; perbedaan ini dicatat, bukan diselesaikan.
- Judul halaman (title tag), meta, dan favicon: tidak tercatat di research file.
- Perilaku header saat scroll (fixed/menyusut/hilang), lebar maksimum, padding sisi, jarak antar-section, radius sudut, bayangan, dan garis pemisah: tidak tercatat di research file.
- Tujuan tautan pil "PE DISCIPLINE" / "VC UPSIDE" dan tautan/blok "Join the revolution": tidak tercatat.
- URL profil LinkedIn tiap anggota tim: tidak tercatat (hanya teks "(LinkedIn)").
- Ada/tidaknya foto anggota tim dan foto/ilustrasi investasi: tidak dideskripsikan di research file.
- Tujuan tautan "PRIVACY POLICY" (URL halaman legal): tidak tercatat; tidak ada halaman legal yang dibuka.
- Baris copyright, alamat, nomor telepon, dan tautan sosial di footer (bila ada): tidak tercatat.
- Layout tablet/mobile: belum terverifikasi (Awwwards menyorot "Mobile", tapi tidak ada observasi viewport mobile di sesi ini).
- Parallax/microinteraction spesifik (selain rendering layout): tidak terverifikasi spesifik di sesi ini.
- Elemen "Ditter (Illustration)" yang disorot Awwwards: tidak dijelaskan di research file — tidak diketahui apa itu di halaman.
- Konten dinamis: baris jam/tanggal live (Fase 0) — di replika, bangun sebagai jam live generik HANYA bila sesuai catatan Fase 0, dan catat di laporan verifikasi bahwa format/posisinya tidak terverifikasi dari Fase 1.
- Foto/ilustrasi berhak cipta: grafis "M" wireframe dan ilustrasi lain tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (line-art "M" yang digambar ulang) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Revisi 23 Nov 2026 (observasi live): panel KNEADWELL mengulang "AUTOMATED SORTATION 76%" — stat yang sama dengan NEXTCYCLE RECOVERY (tampak data copy-paste); gambar KNEADWELL membawa tombol play (oktagon biru muda dengan ▷|) tetapi video TIDAK autoplay — gambar diam saat rest; klik tombol play belum diuji. Klaim Fase 0 bahwa "M" wireframe berputar TIDAK terverifikasi di observasi live 23 Nov (logo "M" diam di screenshot berjarak 5 detik, hover tidak mengubah rotasi) — lihat §8A baris 3.
