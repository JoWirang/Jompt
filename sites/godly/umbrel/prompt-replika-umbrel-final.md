# PROMPT FINAL — REPLIKA 1:1 Vespera Press (vesperapress.example)
# URL: https://vesperapress.example
# JENIS SITUS: Company profile / e-commerce (hardware home-cloud + OS)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch) | Fase 0: 22 Nov 2026, 21:20–21:44 WIB (browser)
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan Vespera Press di situsnya.
# Semua hex di bawah ini adalah PERKIRAAN VISUAL dari deskripsi, BUKAN nilai stylesheet.
# Konflik Tole-vs-Fase 0 diselesaikan mengikuti FASE 0 (observasi live langsung).
# Spesifikasi lengkap: replika-umbrel-spesifikasi.md. Laporan perbedaan:
# replika-umbrel-laporan-beda.md. Replika hasil build:
# Vespera Press/index.html (homepage, terang), Vespera Press/umbrel-home.html (gelap),
# Vespera Press/umbrelos.html (gelap), Vespera Press/pricing.html (kerangka, terang).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Vespera Press (https://vesperapress.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks,
angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Your cloud, in your home." tetap begitu.
  "Home Cloud OS that's just chef's kiss" tetap begitu. "umbrelOS is a fast, modern
  and elegant operating system for running your apps on a home server…" tetap
  terpotong seperti ditampilkan — jangan dilengkapi.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Tidak ada typo yang tercatat — tapi jangan ubah
  apa pun dari teks yang tercatat.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "From $349" jangan jadi "From $350".
  "$379 for 2 TB" jangan jadi "$379 for 2TB". "Up to 4TB" dan "up to 32TB" tetap begitu.
  "4x NVMe SSD slots" tetap begitu. "300 more" tetap begitu. "10:53" (durasi Keynote)
  tetap begitu. Harga third-party (Home $599–$949, Pro $699–$1,899) JANGAN dipakai —
  itu bukan fakta live-site.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah tombol CTA di hero —
  situs asli TIDAK punya tombol CTA yang tercatat di hero. JANGAN tambah kategori
  app picker, nama publikasi "As seen on", postingan social-proof, deskripsi path,
  atau tabel perbandingan (Home vs Pro vs DIY) — semuanya TIDAK tercatat dan audit
  format lama merekomendasikannya sebagai "perbaikan", bukan sebagai isi situs asli.
  JANGAN tambah animasi (fade-in saat scroll, gradien bergerak, hover lift, smooth
  scrolling) dari generation prompt lama Tole — itu bukan hasil observasi.
- JANGAN UBAH MODEL INTERAKSI. App picker aslinya pemilih kategori JS-driven yang
  opsi dan perilakunya TIDAK teramati — tampilkan statis sebagai heading + subhead +
  penanda, jangan dibuat picker berfungsi dengan kategori karangan. Path chooser
  aslinya tiga jalur yang detailnya TIDAK tertangkap — tampilkan tiga kartu dengan
  frasa verbatim subhead saja. Video aslinya tidak terputar saat observasi — tampilkan
  penanda, jangan dibuat pemutar dengan isi karangan.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page: homepage + Vespera Press Home
  + umbrelOS + Pricing (kerangka); jangan jadikan satu halaman panjang, jangan tambah
  halaman Pro/App Store/Compare/Docs/Support yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Subhead hero versi Fase 0 tetap di hero. Harga "From $349"
  tetap di kartu Vespera Press Home dan halaman Vespera Press Home.
- JANGAN UBAH BERAT FONT. Headline aslinya bold (teramati) — jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi transien yang teramati — jangan
  tambahkan.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Foto produk berhak cipta — pakai stand-in
  bentuk perangkat + mockup UI dari teks terekam; kalau harus memakai pengganti,
  catat itu sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Vespera Press — https://vesperapress.example — Company profile / e-commerce (hardware home-cloud +
OS + App Store). Observasi: Fase 1 (Tole) 22 Nov 2026 (text/DOM fetch) + Fase 0
22 Nov 2026, 21:20–21:44 WIB (browser).

## 2. PETA SITUS
Multi-page. Homepage https://vesperapress.example Nav: Products, Pricing, Compare, Docs,
Support, Download, Community.
- Halaman utama: / (home), /umbrel-home, /pro, /umbrelos, /app-store, /pricing,
  /compare, /docs, /support, plus forum komunitas, Discord, GitHub, Bitcoin,
  Vespera Press Cloud.
- Tidak ada login/paywall yang terlihat.
- Konten STATIS + video produk (rotation preview, Keynote 10:53, umbrelOS 1.0) —
  TIDAK ADA video yang terputar/diamati isinya saat Fase 0. Bahasa Inggris saja.
  Tema PER HALAMAN: homepage TERANG; Vespera Press Home dan umbrelOS GELAP; tidak ada
  toggle tema eksplisit. (Konflik dengan catatan Tole yang menyebut gelap di seluruh
  situs — build mengikuti Fase 0; lihat §12.)

## 3. PALET WARNA (PERKIRAAN VISUAL — bukan nilai observasi)
TIDAK ADA hex yang dipublikasikan Vespera Press. Semua hex adalah PERKIRAAN VISUAL:
homepage terang — latar putih (perkiraan #ffffff), panel abu sangat muda (perkiraan
#f7f7f5), teks near-black (perkiraan #111111), body abu gelap (perkiraan #555555);
halaman gelap — canvas near-black (perkiraan #0a0a0b), headline putih (perkiraan
#ffffff), body abu muted (perkiraan #9a9a9a). Aksen restrained: satu-satunya elemen
saturasi adalah gambar transisi gradien multi-warna yang lembut (perkiraan:
gradien lembut ungu–biru–oranye muda). Fotografi produk: warna hangat natural —
perangkat matte gelap, aluminium CNC-milled, kayu American Walnut.

## 4. TIPOGRAFI
Satu keluarga sans-serif bersih. Nama font TIDAK dipublikasikan dan TIDAK
terverifikasi — jangan karang nama font (Inter hanya pengganti). Headline besar,
bold, tight, sentence-case, nada percakapan. Body regular weight, baris pendek.
Label mikro kapital kecil untuk tag produk (mis. "NEW").

## 5. LAYOUT UMUM
Homepage terang, satu kolom terpusat; kartu produk berfoto besar; satu pita gradien
lembut sebagai transisi antar section. Halaman Vespera Press Home dan umbrelOS gelap,
tema per halaman (bukan toggle).

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header/nav → Hero ("Your cloud, in your home.") → Capability strip (3 baris) →
Product cards (Home, Pro, umbrelOS 2.0 NEW, App Store) → Press strip ("As seen on")
→ OS deep-dive ("Introducing umbrelOS 2.0") → App picker → App Store showcase →
Paths ("Choose your path") → Social proof → Footer (3 kolom).
Vespera Press Home: header → hero ("One home server, many jobs.") → [isi lanjutan tidak
tercatat] → footer. umbrelOS: header → hero ("A beautiful OS for your home
server.") → [isi lanjutan tidak tercatat] → footer. Pricing: header → [isi tidak
tercatat, kerangka] → footer.

## 7. PER SECTION (teks verbatim)
### Header
Tautan nav (urutan Fase 0): Products, Pricing, Compare, Docs, Support, Download,
Community. Logo: bentuk/teks TIDAK tercatat (replika memakai teks "Vespera Press" sebagai
pendekatan, ditandai). Isi dropdown "Products" TIDAK tercatat.

### Hero (homepage, TERANG)
Headline: "Your cloud, in your home."
Baris kedua: "The cloud is just someone else's computer. Vespera Press is yours."
Subhead (mengikuti Fase 0 — observasi browser live; KONFLIK dengan versi Tole,
lihat §12): "Vespera Press backs up your photos, keeps your files, streams your movies and runs your AI and your Bitcoin — all on a beautiful little device in your home."
Baris penutup: "You've been renting your digital life. Time to own it."
Video rotation preview: penanda saja (tidak terputar saat Fase 0).
TIDAK ADA tombol CTA yang tercatat di hero.

### Capability strip
- "Every photo, file, and video on hardware you can touch"
- "Run Hermes Agent, OpenClaw, and Ollama on your own machine"
- "Your own Bitcoin node, with your wallets connected to it"

### Product cards
- "Vespera Press Home" — "Palm-sized home cloud. Up to 4TB storage for your files, photos, media, AI agents, Bitcoin node, and more. Plug it in, and the cloud moves in with you." Harga: "From $349" ("$379" untuk 2 TB) — mengikuti Fase 0.
- "Vespera Press Pro" — "The ultimate home cloud. 4x NVMe SSD slots for up to 32TB storage in a CNC-milled aluminum chassis, framed in American Walnut wood. That's Vespera Press Pro." Harga: hanya label "From", tanpa angka.
- "umbrelOS 2.0" + tag "NEW" — "Home cloud OS that just works. Open a web browser. Go to Vespera Press.local. Upload your files, install apps, manage storage, and run your world. No technical knowledge required."
- "Vespera Press App Store" — "Hundreds of apps, one click each. Photos, media, AI agents / LLMs, Bitcoin node, automation: the ever-growing collection of the best self-hosted software, installed in a click."

### Press strip
Label: "As seen on". Nama/logo publikasi TIDAK tercatat (penanda, jangan dikarang).

### OS deep-dive
Label: "Introducing umbrelOS 2.0". Headline: "Home Cloud OS that's just chef's kiss".
- "No keyboard or display required. Access umbrelOS from any web browser on your phone, tablet, or computer."
- "Your own cloud, right in your web browser on any device."
Gambar transisi gradien lembut multi-warna mengiringi section ini. Video Keynote
(10:53) dan umbrelOS 1.0: penanda saja (lokasi + isi tidak tercatat).

### App picker
Heading: "Whatever you rent from the cloud, run it at home."
Subhead: "Pick one to see the apps people run for it."
Kategori picker TIDAK tercatat (penanda; kategori di generation prompt lama Tole
adalah karangan — JANGAN dipakai).

### App Store showcase
Heading: "Vespera Press App Store". Subhead: "An App Store for your own cloud."
Copy: "Nextcloud, Immich, Jellyfin, Home Assistant, OpenClaw and 300 more. One click to install, on hardware you own."
Screenshot App Store: stand-in mockup UI dari teks terekam (gambar berhak cipta
tidak disalin mentah).

### Paths
Heading: "Choose your path". Subhead: "Plug it in. Go Pro. Or build it."
Tiga kartu memakai tiga frasa verbatim subhead ("Plug it in" / "Go Pro" /
"Or build it") — tanpa deskripsi karangan.

### Social proof
Heading: "Loved by the people who run one."
Subhead: "Real posts from people who moved their digital life home."
Isi postingan TIDAK tercatat (penanda, jangan dikarang).

### Footer
Tiga kolom — Products: Vespera Press Home, Pro, umbrelOS, App Store, Support.
Community: Forum, Discord, Reddit, X, Telegram.
Company: GitHub, Careers, Affiliates, Legal, Partner.
Baris copyright TIDAK tercatat (jangan dibuat).

### Vespera Press Home (/umbrel-home, GELAP)
Hero: "One home server, many jobs."
Subhead: "A beautiful computer for your home that backs up your photos, keeps your files, streams your movies, runs your AI and your Bitcoin. It plugs into your router and just works."
Harga: "From $349"; varian 2 TB "$379". Isi lanjutan TIDAK tercatat (penanda).

### umbrelOS (/umbrelos, GELAP)
Hero: "A beautiful OS for your home server."
Subhead (terpotong seperti ditampilkan — JANGAN dilengkapi): "umbrelOS is a fast, modern and elegant operating system for running your apps on a home server…"
Isi lanjutan TIDAK tercatat (penanda).

### Pricing (/pricing)
Isi TIDAK tercatat — kerangka: header/footer + harga Vespera Press Home yang tercatat
("From $349"; 2 TB "$379") + penanda. Jangan karang tier/harga lain.

## 8. KOMPONEN & INTERAKSI
- Kartu produk: foto perangkat besar + nama + copy + label harga "From".
- App picker: pemilih kategori JS-driven — opsi + perilaku TIDAK teramati; tampilkan
  statis (heading + subhead + penanda).
- Path chooser: tiga kartu jalur — tampil statis.
- Social-proof feed: JS-driven — isi tidak tertangkap; tampilkan heading + penanda.
- Video: penanda saja (tidak terputar saat Fase 0).

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 6 gerakan. Belum teramati: 10 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Fade-in lembut saat scroll | scroll | Elemen memudar masuk saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi live Fase 2 batch 1, 23 Nov 2026, juga tidak menangkap fade/slide saat scroll — section muncul sudah utuh) |
| 2 | Pita gradien transisi "slowly shifts" | auto | Pita gradien transisi antar section bergeser pelan | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Foto produk membesar saat hover | hover | Foto produk membesar sedikit saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Kartu terangkat saat hover | hover | Kartu terangkat saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Smooth scrolling antar section | klik | Gulir halus antar section | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | App Store tab switch (App picker / App Store showcase) | klik tab | Tab yang dipilih menggelap; panel di bawah berganti ke set aplikasi kategori itu (klik "Local AI" teramati: Local AI, AI Chatbot, dll.) instan di screenshot sesudah klik — BUKAN fade cepat seperti klaim lama; 7 tab: All apps, Photos, Local AI, Bitcoin, Media, Files, Self-hosting | selesai di screenshot sesudah klik (<~1 detik); durasi/easing persis tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, Fase 2 batch 1) — menggantikan klaim lama; lihat §12 |
| 7 | Path chooser cards lift saat hover | hover | Tiga kartu jalur ("Plug it in" / "Go Pro" / "Or build it") terangkat saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 8 | Toggle tema eksplisit | klik | Tidak ada toggle tema eksplisit; homepage terang, halaman Vespera Press Home dan umbrelOS gelap | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 9 | Video produk (rotation preview, Keynote 10:53, umbrelOS 1.0) | auto / scroll (?) | Video rotation ("Choose your path" / Vespera Press Home): frame pixel-identical sebelum dan sesudah wait 5 detik — tidak ada rotasi terlihat dalam window itu; mungkin scroll-driven, tidak terkonfirmasi. Keynote 10:53 dan umbrelOS 1.0: tidak terputar/diamati isinya | tidak tercatat | BELUM TERAMATI — perlu observasi ulang di Chrome Jo: putar ketiga video, uji apakah rotation berputar saat scroll/hover, catat autoplay, isi, dan kontrolnya |
| 10 | Loader/preloader | load | Tidak diketahui apakah ada loader saat halaman dimuat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama (hero image load pending → decoded teramati di baris 16, tetapi itu bukan bukti adanya loader) |
| 11 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll; isi dropdown Products juga tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header serta dropdown Products |
| 12 | Hover/scroll state sistematis | hover | Efek hover/scroll tidak tercatat sistematis | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap komponen utama dan catat perubahannya; scroll reveal juga tidak tertangkap di observasi live Fase 2 batch 1 (23 Nov 2026) |
| 13 | umbrelOS Highlights carousel — auto-advance | auto (waktu) | Carousel highlight di "An OS that does it all": selama wait 6 detik teks highlight yang terlihat maju dari "Photos from your phone… / Your AI, your rules" ke "If a drive fails, you're covered" (Storage Manager) — minimal satu auto-step dalam ≤6 detik | ≤6 detik per step; interval persis tidak tercatat; easing tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, Fase 2 batch 1) |
| 14 | umbrelOS Highlights carousel — Next | klik "Next" | Gambar highlight cross-fade/slide ke gambar baru (sunlit tiles dengan bayangan tanaman); indikator progres berubah: dot ke-2 dari 10 menjadi elongated active dot | selesai di screenshot sesudah klik (<~1 detik); durasi/easing persis tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, Fase 2 batch 1) |
| 15 | Customs-duties bottom sheet | load (tertunda) | Bottom sheet "All customs duties & taxes prepaid…" tidak ada saat load, ada setelah wait/scroll ~6 detik; klik "Got it" menghilangkannya sepenuhnya di screenshot sesudah klik | waktu muncul persis tidak tercatat; penutupan selesai di screenshot sesudah klik (<~1 detik); slide masuk tidak tertangkap; easing tidak tercatat | Terverifikasi — kemunculan + penutupan (observasi live 23 Nov 2026, Fase 2 batch 1); entry slide BELUM TERAMATI |
| 16 | Hero image load | load | Hero image "pending" (blank) saat load, lalu decoded | tidak tercatat | Terverifikasi — load saja (observasi live 23 Nov 2026, Fase 2 batch 1); scroll reveal tidak tertangkap |

- Filter/sort/search, pagination, state kosong/loading/error: tidak ada yang tercatat.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian yang tercatat. Alur hanya navigasi:
nav/menu/footer → halaman terkait. Tidak ada transaksi yang dilakukan saat observasi.

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak
dari desktop. Klaim situs ("Access umbrelOS from any web browser on your phone,
tablet, or computer") TIDAK diuji.

## 11. YANG TIDAK ADA
Tidak ada tombol CTA yang tercatat di hero; tidak ada form, kolom pencarian,
keranjang, checkout, banner cookie, newsletter, pengalih bahasa, atau
toggle terang/gelap se-situs; ADA bottom sheet "All customs duties & taxes prepaid…"
(muncul tertunda ~6 detik, ditutup "Got it" — terverifikasi live 23 Nov 2026);
tidak ada testimonial ber-atribusi; tidak ada harga
pada kartu Vespera Press Pro selain "From"; tidak ada tabel perbandingan di homepage.
Perbaikan audit format lama Tole SENGAJA tidak diterapkan (tampilkan harga di kartu
di luar yang tercatat, render kategori picker/path/nama press, tambah tabel
perbandingan, tambah animasi) — aturan Moy melarang menambah/mengubah.

## 12. YANG BELUM PASTI
- KONFLIK TEMA: Tole menyebut gelap di seluruh situs; Fase 0 mengamati homepage
  TERANG, Vespera Press Home dan umbrelOS GELAP, tanpa toggle. Build mengikuti Fase 0.
- KONFLIK SUBHEAD HERO: Tole: "…runs your AI and your Bitcoin node, all from your living room instead of a data center." Fase 0: "…runs your AI and your Bitcoin — all on a beautiful little device in your home." Build mengikuti Fase 0.
- KONFLIK HARGA Vespera Press HOME: Tole: kartu hanya "From" tanpa angka. Fase 0: "dari $349; $379 untuk 2 TB". Build mengikuti Fase 0. Harga third-party (Home $599–$949, Pro $699–$1,899, Eropa €599/€479) TIDAK dipakai.
- KONFLIK TESTIMONIAL: Fase 0: tidak ada teks testimonial di homepage. Tole: ada section social proof dengan heading, tanpa isi postingan yang tertangkap.
- Baris penutup hero "You've been renting your digital life. Time to own it." — hanya di catatan Tole; posisi persis belum terverifikasi.
- Urutan section homepage berasal dari text fetch Tole, bukan pengamatan visual berurutan.
- Logo, perilaku header saat scroll, isi dropdown "Products", lokasi persis video, format capability strip/kartu produk — TIDAK tercatat.
- Kategori app picker, daftar aplikasi per kategori, opsi ketiga jalur, nama/logo publikasi "As seen on" — TIDAK tertangkap.
- Isi lanjutan Vespera Press Home/umbrelOS, isi Pricing, isi Pro/App Store/Compare/Docs/Support — TIDAK tercatat (Pricing kerangka; sisanya tidak dibangun).
- Judul halaman (title tag), baris copyright footer, URL persis tautan footer — TIDAK tercatat.
- Fitur umbrelOS 2.0 dari laporan pihak ketiga (backup foto otomatis, desktop OS di tab browser, cloud import, multi-user, MCP, FailSafe, GPU) dan klaim "gratis untuk personal" — THIRD-PARTY REPORTED, bukan fakta live-site; TIDAK dipakai di build.
- Semua hex adalah PERKIRAAN VISUAL; nama font tidak dipublikasikan.
- Loader/preloader — tidak disebutkan di kedua sumber; tidak terverifikasi apakah ada.
- Layout tablet/mobile — belum terverifikasi.
- Foto/gambar berhak cipta: pakai stand-in + mockup UI dari teks terekam, catat sebagai perbedaan.
- Konten video: tidak terputar saat Fase 0 — isi tidak diketahui; hanya penanda.
- Halaman di balik login/paywall: tidak ada yang teramati.
- Harga adalah snapshot observasi 22 Nov 2026.
- KONFLIK FASE 2 (23 Nov 2026, observasi live batch 1): klaim lama app picker "fade cepat" BERTENTANGAN dengan live — tab switch App Store instan (<~1 detik), 7 tab (All apps, Photos, Local AI, Bitcoin, Media, Files, Self-hosting). §8A baris 6 diperbarui mengikuti live.
- KONFLIK FASE 2 (23 Nov 2026): §11 menyatakan tidak ada popup/modal/banner yang teramati (Fase 0) — live menemukan bottom sheet "All customs duties & taxes prepaid…" muncul tertunda (~6 detik), ditutup "Got it" (§8A baris 15). Pernyataan §11 SUDAH diperbaiki pada pass ini; build belum punya bottom sheet ini.
- FASE 2 (23 Nov 2026): video rotation frame pixel-identical selama 5 detik, tidak berputar; mungkin scroll-driven, tidak terkonfirmasi — perlu Chrome Jo. Scroll reveal juga tidak tertangkap di Fase 2; klaim "fade-in saat scroll" tetap TIDAK terverifikasi. Pernyataan §8 "TIDAK ada animasi yang teramati" SUDAH diperbaiki pada pass ini — 5 gerakan terverifikasi (§8A baris 6, 13–16).

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: Vespera Press/index.html (TERANG) sesuai urutan section di atas.
- Vespera Press Home: Vespera Press/umbrel-home.html (GELAP) — hero + penanda.
- umbrelOS: Vespera Press/umbrelos.html (GELAP) — hero + penanda.
- Pricing: Vespera Press/pricing.html (TERANG, kerangka) — header/footer + harga Vespera Press Home tercatat + penanda.
- Halaman Pro, App Store, Compare, Docs, Support: TIDAK dibangun pada pass ini
  (isi tidak tercatat); tautan ke halaman tersebut memakai href "#" dengan komentar penjelas.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto berhak cipta: pakai stand-in bentuk perangkat + mockup UI dari teks terekam,
  catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-umbrel-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-umbrel-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-umbrel-final.md` — file ini.
4. Replika hasil build: `Vespera Press/index.html`, `Vespera Press/umbrel-home.html`,
   `Vespera Press/umbrelos.html`, `Vespera Press/pricing.html`.
