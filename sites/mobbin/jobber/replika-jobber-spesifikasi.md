# SPESIFIKASI REPLIKA — SignalOps 57 (signalops57.example — layar LANDING PAGE, Mobbin 21)
# URL layar Mobbin: https://signalops57.example
# URL situs live: https://signalops57.example
# JENIS SITUS: Company profile / landing page (SaaS marketing/landing site — home service business software)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live site + Mobbin detail page).
# Fase 0: 22 Nov 2026, 21:20–21:22 WIB (browser, capture Mobbin 1440×900)
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL dari capture Mobbin,
# bukan nilai dari stylesheet SignalOps 57. Tidak ada hex atau nama font yang dipublikasikan
# SignalOps 57 di halaman ini. Tidak ada hex/nama font dari analisis pihak ketiga yang dipakai.
# Sumber: ~/workspace/handoff-tole-98-sites/mobbin/21-jobber/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/mobbin-fase-0-batch3-2026-11-22.md (Fase 0, bagian SignalOps 57).
# PENTING — KONFLIK SUMBER: catatan Fase 1 Tole mendeskripsikan LIVE HOMEPAGE signalops57.example
# saat ini (headline "Run a stronger service business", email input + "Start Free Trial",
# rating 4.8/4.5, carousel pemilik usaha, stats band, blok AI, footer telepon), sedangkan
# Fase 0 mendeskripsikan CAPTURE MOBBIN layar landing page SignalOps 57 yang berbeda
# (headline "The only tool your business needs to succeed", tombol "Get started",
# rating "4.6/5 (1,400+ reviews)", strip trusted-by logo). Keduanya sama-sama "landing
# page SignalOps 57" tapi ISINYA BERBEDA — kemungkinan varian/versi halaman yang berbeda atau
# halaman berubah antara crawl Mobbin (6 Nov 2026) dan fetch live Tole (22 Nov 2026).
# Spesifikasi dan build ini mengikuti FASE 0 (capture Mobbin yang menjadi target replika).
# Semua isi Tole yang tidak ada di capture Fase 0 dicatat di section 12 dan TIDAK dibangun.
# CATATAN OVERLAP: ini layar LANDING PAGE SignalOps 57 — BERBEDA dengan mobbin/17-jobber Agot
# (layar dashboard SignalOps 57). BUKAN duplikat.

---

## 1. IDENTITAS
- Nama situs: SignalOps 57
- URL situs live: https://signalops57.example
- URL layar yang direplikasi (Mobbin): https://signalops57.example
- JENIS SITUS: Company profile / landing page — landing page SaaS SignalOps 57 untuk bisnis home-service (lawn care, plumbing, cleaning, HVAC, dan sejenisnya): quoting, scheduling, invoicing, dan payments dalam satu platform.
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:22 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text fetch live homepage 22 Nov 2026 plus halaman detail Mobbin (bukan screenshot visual yang dirender); Fase 0 dari pembukaan capture Mobbin di browser (1440×900, desktop landscape).
- Target replika pada pass ini: SATU layar desktop 1440×900 landscape — bagian landing page yang terlihat di capture Mobbin saja.

## 2. PETA SITUS
- Arsitektur: situs live SignalOps 57 adalah BANYAK HALAMAN (multi-page), tetapi yang direplikasi pada pass ini HANYA SATU LAYAR landing page sesuai capture Mobbin — bukan seluruh situs dan bukan homepage live secara penuh.
- Halaman utama yang direplikasi: landing page SignalOps 57 (capture Mobbin, 1440×900).
- Nav atas (terverifikasi di Fase 0, capture Mobbin): Products, Pricing, Resources, [Log in], Get started. URL tiap item nav TIDAK tercatat — lihat section 12.
- Halaman lain di situs live (per catatan Tole, TIDAK terverifikasi di capture Fase 0 dan TIDAK dibangun pada pass ini): halaman-halaman produk/fitur, pricing, dan halaman di balik login ("Log in" / trial signup). Isinya tidak tercatat di capture.
- Halaman login/paywall: "Log in" mengarah ke aplikasi yang di-gate — dicatat saja, tidak dimasuki, tidak dibangun.
- Sifat konten: konten marketing STATIS seperti yang terlihat di capture (teks, foto, strip logo). Tidak ada live data (harga live, stok, feed) yang teramati di capture. Tidak ada video, audio, peta, atau embed 3D yang teramati di capture. Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa di header. Tema: terang (latar putih); tidak ditemukan toggle gelap/terang di capture.

## 3. PALET WARNA (semua hex = PERKIRAAN VISUAL dari capture Mobbin, bukan nilai stylesheet)
- Canvas: putih — perkiraan #ffffff.
- Teks utama/headline: hitam/near-black — perkiraan #111111–#1a1a1a.
- Aksen utama: dark teal / hijau-hitam — perkiraan #0d3b36 (dipakai untuk eyebrow small caps, tombol utama "Get started", dan tautan "or book a demo").
- Bintang rating: emas — perkiraan #f5b301 / #e8a317.
- Teks sekunder/body: abu gelap — perkiraan #4a4a4a.
- Foto: bernuansa biru (foto besar pekerja dengan toolbox biru) dan bernuansa hijau (foto kecil pria dan wanita di dalam van).
- Tidak ada warna aksen lain yang teramati di capture. Tidak ada gradien yang teramati di chrome halaman (gradien hanya di dalam foto stand-in replika — lihat laporan verifikasi).

## 4. TIPOGRAFI
- Headline hero: SERIF, hitam, besar — "The only tool your business needs to succeed". Nama font serif TIDAK tercatat / tidak dipublikasikan — jangan karang nama font. Berat font: seperti teramati (bold display serif); jangan dibuat extra-bold.
- Eyebrow/label kecil: small caps, dark teal — "HOME SERVICE BUSINESS SOFTWARE".
- Body/sub-copy dan teks section: sans-serif, regular — nama font TIDAK tercatat.
- Heading section: "Simplify your day-to-day operations" — sans-serif seperti teramati; berat seperti teramati (medium/bold), jangan ditebak lebih berat.
- Label strip trusted-by: small caps — "TRUSTED BY HOME SERVICE BUSINESSES OF ALL SIZES".
- Logo trusted-by: wordmark teks tiap brand (bukan gambar logo yang dideskripsikan rinci) — lihat section 7.4.
- Radius sudut: tombol "Get started" membulat (rounded) seperti teramati; nilai radius persis tidak tercatat. Bayangan: tidak ada bayangan yang teramati di chrome. Divider: tidak ada garis pemisah yang teramati di bagian yang terlihat.

## 5. LAYOUT UMUM
- Latar putih, satu kolom terpusat (centred single column), teks hero rata tengah seperti teramati di capture.
- Urutan vertikal: header/nav → hero (eyebrow, headline, sub-copy, CTA, "No credit card required", rating bintang) → strip trusted-by → foto besar → section "Simplify your day-to-day operations" → foto-foto kecil.
- Lebar maksimum container, padding sisi, dan jarak antar-section persis TIDAK tercatat — replika memakai pendekatan yang wajar untuk viewport 1440×900 (container ±1200px) dan menandainya sebagai pendekatan di laporan verifikasi.
- Tidak ada sidebar. Tidak ada dekorasi/hiasan lain yang teramati di bagian yang terlihat.

## 6. URUTAN SECTION PER HALAMAN
Landing page (atas ke bawah, sesuai capture Mobbin Fase 0):
1. Header / nav (logo "SignalOps 57", Products, Pricing, Resources, [Log in], Get started)
2. Hero — eyebrow + headline serif + sub-copy + CTA "Get started" / "or book a demo" + "No credit card required" + rating bintang "4.6/5 (1,400+ reviews)"
3. Trusted-by strip — label + 10 nama brand
4. Foto besar — pekerja dengan toolbox biru
5. Section "Simplify your day-to-day operations" — heading + sub-copy "Scheduling, quoting, invoicing, and payments in one place."
6. Foto kecil bernuansa hijau — pria dan wanita di dalam van
7. Foto ketiga di bawahnya — TERPOTONG di bawah capture; isi dan apa pun di bawahnya TIDAK terlihat (lihat section 12). TIDAK dibangun.

## 7. PER SECTION
### 7.1 Header / nav
- Kiri: logo teks "SignalOps 57".
- Tengah/kanan: tautan "Products", "Pricing", "Resources", lalu "[Log in]" dan tombol "Get started" (dark teal).
- Dropdown/mega-menu: TIDAK tercatat di capture — jangan dibangun.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang di header.

### 7.2 Hero
- Eyebrow (small caps, dark teal, verbatim): "HOME SERVICE BUSINESS SOFTWARE"
- Headline (serif hitam besar, verbatim): "The only tool your business needs to succeed"
- Sub-copy (verbatim): "Join 250,000+ businesses that use SignalOps 57 to quote, schedule, invoice, and get paid — faster."
- CTA: tombol dark-teal "Get started" dan teks/tautan "or book a demo" di sampingnya.
- Baris di bawah CTA (verbatim): "No credit card required"
- Rating: 5 bintang emas + teks (verbatim): "4.6/5 (1,400+ reviews)"
- TIDAK ADA di hero capture ini: field input email dan tombol "Start Free Trial" — itu milik versi live yang dideskripsikan Tole (lihat section 12), BUKAN capture ini. Jangan ditambahkan.

### 7.3 Trusted-by strip
- Label (small caps, verbatim): "TRUSTED BY HOME SERVICE BUSINESSES OF ALL SIZES"
- Logo/wordmark (verbatim, urutan seperti tercantum di Fase 0): "Aire Serv", "Mister Sparky", "Molly Maid", "Benjamin Franklin Plumbing", "Mosquito Authority", "TWO MEN AND A TRUCK", "Mr. Handyman", "Rainbow Restoration", "Rooter-Man", "Mr. Electric"
- Bentuk tiap logo (gambar vs teks wordmark) TIDAK tercatat rinci — replika menampilkan nama brand sebagai wordmark teks dengan gaya huruf yang berbeda-beda secukupnya (lihat laporan verifikasi).

### 7.4 Foto besar
- Foto besar pekerja (service professional) dengan toolbox biru — posisi: di bawah strip trusted-by, lebar penuh area konten.
- Foto berhak cipta: tidak disalin mentah — replika memakai stand-in (blok gradien biru dengan deskripsi foto) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Caption: TIDAK ada caption yang tercatat — jangan dibuat.

### 7.5 Section "Simplify your day-to-day operations"
- Heading (verbatim): "Simplify your day-to-day operations"
- Sub-copy (verbatim): "Scheduling, quoting, invoicing, and payments in one place."
- Tidak ada teks, tombol, atau kartu lain yang tercatat di section ini di capture.

### 7.6 Foto kecil (bernuansa hijau)
- Foto kecil bernuansa hijau: pria dan wanita di dalam van.
- Foto berhak cipta: stand-in seperti section 7.4.
- Caption: TIDAK ada — jangan dibuat.

### 7.7 Foto ketiga dan bagian bawah (TERPOTONG — tidak dibangun)
- Foto ketiga di bawah foto van terlihat sebagian di tepi bawah capture, lalu capture terpotong.
- Isi foto ketiga, section apa pun di bawahnya, dan footer TIDAK TERLIHAT — tidak dibangun, tidak dikarang. Lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Tombol: "Get started" (nav dan hero, dark teal, rounded); "or book a demo" (teks/tautan di samping tombol hero).
- Tautan nav: "Products", "Pricing", "Resources", "[Log in]" — perilaku klik/dropdown TIDAK tercatat; di replika tampil sebagai tautan statis (href "#") tanpa dropdown yang berfungsi, karena dropdown tidak teramati.
- Rating bintang: 5 bintang emas statis + teks "4.6/5 (1,400+ reviews)" — bukan komponen interaktif yang teramati.
- Strip logo: baris statis nama brand — bukan carousel yang teramati (tidak ada panah/dot/animasi yang tercatat).
- Foto: gambar statis.
- Animasi/hover/scroll: TIDAK tercatat di capture — jangan dibangun animasi apa pun yang tidak teramati (tidak ada count-up, fade-in, carousel loop, atau hover lift yang terverifikasi di capture ini).

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 8 gerakan/elemen.
Klaim Tole yang tidak terverifikasi: 6 gerakan.

Catatan batas: layar ini adalah SATU capture statis Mobbin (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Owner photo strip infinite loop | auto | Strip foto pemilik bergulir sebagai loop tak berujung yang pelan | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Stat numbers count-up | scroll | Angka stat menghitung naik saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Testimonial cards fade-in | scroll | Kartu testimoni muncul dengan fade saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | AI cards lift | hover | Kartu AI terangkat sedikit saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Email input green ring + tombol hover darken | hover | Input email mendapat ring hijau saat fokus; tombol "Start Free Trial" menggelap halus saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Scroll-triggered section reveals | scroll | Section muncul saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Teks scramble/glitch saat load | load | Tidak ada teks scramble/glitch yang teramati di layar ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 8 | Loader/preloader saat layar dimuat | load | Tidak ada loader yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati layar saat pertama dimuat di browser |
- State komponen (kosong/loading/error/aktif/nonaktif): TIDAK tercatat.
- Filter/sort/search, pagination, "load more", infinite scroll: tidak ada yang tercatat di layar ini.
- Loader/preloader: tidak disebutkan di kedua sumber untuk layar ini — tidak terverifikasi apakah ada; jangan asumsikan.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di bagian layar yang terlihat di capture.
- Satu-satunya alur yang teramati: navigasi — klik tautan nav → halaman terkait (URL tidak tercatat); klik "Get started" → alur trial/signup (tidak dimasuki saat observasi); klik "or book a demo" → alur demo (tidak dimasuki).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.
- CATATAN: alur email-first trial ("Start Free Trial") yang dideskripsikan Tole adalah versi live, BUKAN capture ini — lihat section 12.

## 10. RESPONSIF
- Diamati hanya di DESKTOP 1440×900 (capture Mobbin, landscape). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika memakai fallback responsif dasar (media query: nav merapat, kolom ditumpuk di bawah 900px) — layout ini ASUMSI, bukan hasil observasi, dan dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada field input email dan tidak ada tombol "Start Free Trial" di hero capture ini (itu versi live Tole — lihat section 12).
- Tidak ada rating "4.8 / 13,861 App Store reviews" atau "4.5 / 4,883 Google Play Reviews" di capture ini (itu versi live Tole).
- Tidak ada carousel foto pemilik usaha, stats band, blok AI, section industri, closing CTA, atau footer di bagian capture yang terlihat.
- Tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, atau newsletter di bagian yang terlihat.
- Tidak ada video, audio, peta, penampil 3D, atau embed di bagian yang terlihat.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada footer yang terlihat (terpotong di bawah capture).
- Catatan format lama Tole (bagian "IMPROVEMENT RECOMMENDATIONS" / "ROBUSTNESS" di generation prompt-nya) merekomendasikan MENAMBAH/MEMPERBAIKI elemen (mis. menampilkan tiap owner sekali + loop CSS, server-rendered nav/footer, menyatakan panjang trial, menambah screenshot produk di hero, menambah contoh AI) — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menerapkan rekomendasi tersebut. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER (paling penting): catatan Tole (text fetch live signalops57.example, 22 Nov 2026) mendeskripsikan homepage live yang ISINYA BERBEDA dari capture Mobbin Fase 0:
  - Hero live Tole: headline "Run a stronger service business" + subhead "From first quote to final payment, SignalOps 57 keeps your work, team, and revenue moving forward from one powerful platform." + email input + "Start Free Trial" + rating "4.8" / "13,861 App Store reviews" dan "4.5" / "4,883 Google Play Reviews".
  - Hero capture Fase 0: headline "The only tool your business needs to succeed" + sub-copy "Join 250,000+ businesses that use SignalOps 57 to quote, schedule, invoice, and get paid — faster." + tombol "Get started" + "or book a demo" + "No credit card required" + "4.6/5 (1,400+ reviews)".
  - Build mengikuti FASE 0. Kemungkinan penyebab: varian A/B, halaman berubah antara crawl Mobbin (6 Nov 2026) dan fetch live (22 Nov 2026), atau capture Mobbin adalah varian landing page berbeda. Perlu cek ulang live untuk memastikan.
- ISI TOLE YANG TIDAK DIBANGUN (hanya ada di versi live Tole, tidak di capture Fase 0 — jangan dikarang ke dalam replika ini):
  - Owner photo carousel: Victor Sanchez — Primero TX Landscaping; Neil Atzinger — Atzinger Gardens; Stephen Jobe — Jobe & Sons Plumbing; Mary Anne Bowcott — Westcom Plumbing and Gas; Clover Hubbard — Love Green Clean; Adrian Garcia — Reliable Kitchen Services; Erica Krupin — Kroopin's Poopin Scoopin; Jessica Bannister — Cam Cool Refrigeration; Jesse Jurkowski — Montreal Contractors.
  - "The all-in-one system for high-performing service pros" + screenshot "A quote in the SignalOps 57 app" + "Help the right customers find you" — "Marketing tools to help you stand out, attract the right customers, and keep your schedule full." — "Learn more".
  - Stats/testimonial: "92 million+ Jobs completed by Jobber-powered businesses" + "I went from 20 customers to now 60 customers. And a lot of my paperwork is electronic, so I don't have to worry about keeping a lot of files." — Stacy Flanagan, SEF The Lawn Surgeon.
  - Trust band: "Join over 400,000 service pros who trust SignalOps 57" + "92 million+ Jobs completed by Jobber-powered businesses" / "100K+ Businesses that use SignalOps 57" / "12 hours+ Saved on average per week" / "44% Revenue growth on average in first year using SignalOps 57" + "No credit card required."
  - AI block: "AI built for blue collar businesses" — "Made for the field" / "Adapts to your style" / "Shows up when it matters" beserta copy lengkapnya (lihat prompt.md Tole).
  - Industries: "Proud partner to service pros in over 50 industries." + "SignalOps 57 has taken a lot of stress off my shoulders. I can invoice from my cell phone. I'm not tied to my office." — Mitchell Gordy, MITHGO Outdoor Services.
  - Closing: "You've got this, and we've got your back." — "Your work is essential to our homes, businesses, and communities—so we're all in on providing the technology, knowledge, and support to make sure you win." — "No credit card required".
  - Footer (versi live Tole): "Our business is helping yours succeed." — "Call us toll free: 1-888-721-1115".
  - Angka-angka Tole (400,000 pros; 92 million+ jobs; 100K+ businesses; 12 hours+; 44%) TIDAK dipakai di replika ini karena tidak ada di capture Fase 0.
- BAWAH CAPTURE TERPOTONG: foto ketiga di bawah foto van dan apa pun di bawahnya (section lanjutan, CTA penutup, footer) TIDAK TERLIHAT di capture Mobbin 1440×900 — tidak dibangun, tidak dikarang. Perlu observasi ulang capture/scroll lebih jauh.
- OVERLAP: layar ini adalah LANDING PAGE SignalOps 57 — berbeda dengan mobbin/17-jobber Agot (layar dashboard SignalOps 57). BUKAN duplikat; keduanya direplikasi terpisah.
- Judul halaman (title tag), URL tiap item nav, perilaku header saat scroll, dropdown nav, hover state, animasi: TIDAK tercatat di kedua sumber untuk layar capture ini.
- Bentuk persis tiap logo trusted-by (gambar vs wordmark), posisi/ukuran foto, lebar container, padding, dan jarak antar-section persis: TIDAK tercatat rinci — replika memakai pendekatan wajar dan menandainya di laporan verifikasi.
- Semua nilai hex: PERKIRAAN VISUAL dari capture Mobbin, bukan nilai stylesheet. Nama font: tidak dipublikasikan SignalOps 57 — tidak ada nama font yang dikarang.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login/paywall: aplikasi SignalOps 57 di balik login — isi tidak teramati, tidak dibangun.
- Konten dinamis: tidak ada live data yang teramati di capture; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta: foto pekerja/toolbox biru dan foto van tidak bisa disalin mentah — replika memakai stand-in gradien dan mencatatnya sebagai perbedaan di laporan verifikasi.
