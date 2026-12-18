# SPESIFIKASI REPLIKA — Northstack Two
# URL: https://northstacktwo.example
# JENIS SITUS: SaaS/dashboard (library / alat riset inspirasi desain)
# Tanggal observasi: 22 Nov 2026 (16:27–16:35 WIB, desktop)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/lapa-research-2-2026-11-22.md
# ("## 1. NORTHSTACK TWO", observasi live 22 Nov 2026) dan
# ~/workspace/replika-website/lapa-fase-0-batch2-2026-11-22.md
# ("## 1. Northstack Two", Fase 0).
# OVERLAP: northstacktwo.example juga tampil sebagai Gallery B #3 — situs ini
# direplikasi di sini sebagai Gallery #11; preseden overlap: tiap galeri
# mendapat prompt replika sendiri dengan catatan overlap di dalamnya
# (seperti Artemii Lebedev).

---

## 1. IDENTITAS
- Nama situs: Northstack Two
- URL: https://northstacktwo.example
- JENIS SITUS: SaaS/dashboard — library / alat riset inspirasi desain (design-inspiration library). Bukan toko, bukan blog, bukan portofolio, bukan company profile biasa.
- the gallery: Categories Design, Software, Productivity, SaaS. Color: Black, White. Typeface listed: geometric sans. Collection: Sans-Serif. Published: 2026. Gallery tabs: Home, MCP, Customers, Pricing, OG Image. Gallery description: "The world's largest mobile & web design reference library. Featuring over 1,200 iOS, Android & Web apps."
- Halaman Gallery: https://northstacktwo.example
- Tanggal observasi: 22 Nov 2026
- OVERLAP: northstacktwo.example juga Gallery B #3.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page). Homepage + halaman produk + halaman Pricing + halaman Explore/Browse.
- Halaman utama (ditiru dulu):
  1. Homepage — https://northstacktwo.example — halaman primer.
  2. Pricing — https://northstacktwo.example — dicapai dari menu atas "Pricing" dan dari tombol "See plans" / "See plans →" di homepage.
  3. Explore/Browse — https://northstacktwo.example — dicapai dari menu atas "Explore" (dan dari footer "Explore"); halaman library/browse aplikasi & flows.
- Halaman lain yang terverifikasi namanya/URL-nya (TIDAK dibangun di pass ini — di luar tiga halaman di atas):
  - Customers — https://northstacktwo.example — dicapai dari menu atas "Customers".
  - MCP — https://northstacktwo.example — dicapai dari menu atas "MCP".
  - Blog, Library, Browse, Browse Flows — nama tercatat di Fase 0; slug/URL masing-masing TIDAK terverifikasi satu per satu (hanya Customers, Pricing, MCP, dan Explore yang URL-nya terverifikasi).
- Footer menambah: Explore (https://northstacktwo.example), Browse Flows, plugin Framekit, ekstensi browser, Help Center, Contact, Terms, Privacy, Cookie Policy, dan Explore by Category / by App / by Industry / by Flow.
- Hierarki: Home → Browse/Library/Explore (produk), Blog, Customers, Pricing, MCP.
- Di balik login/paywall: "Log in" / "Try for free" (Get started) — aplikasi/library Northstack Two itu sendiri gated; hanya tampilan luar yang bisa direplikasi. Tombol "Sign in" dan "Join for free" di header mengarah ke alur akun/berbayar yang tidak bisa direplikasi isinya.
- Sifat konten: DINAMIS — library aplikasi/flow yang bisa dicari live, filter, koleksi. Harga tampil sebagai snapshot saat observasi (lihat §7.8). Tanpa video, audio, peta, atau 3D; ikon aplikasi animasi di headline dan screenshot produk. Bahasa Inggris saja; mode terang saja; tanpa toggle dark mode; ada banner cookie.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: putih ~#FFFFFF (perkiraan)
- Teks utama: hitam ~#000000 (perkiraan)
- Teks isi/body: abu ~#6E6E6E (perkiraan)
- Tombol pill hitam: latar hitam ~#000000, teks putih — dipakai pada "Join for free" (header & hero)
- Tombol pill abu muda: latar abu muda ~#F2F2F2 (perkiraan), teks hitam — dipakai pada "See plans →" dan tombol sekunder
- Panel abu muda: latar abu muda ~#F5F5F5 (perkiraan) — dipakai pada panel library preview
- Ikon brand multicolour kecil di hero: warna-warni (mis. ikon Staynest pink/merah ~#FF5A5F, perkiraan)
- Banner cookie: gelap ~#1A1A1A (perkiraan), teks putih
- Tidak ada hex yang diterbitkan oleh the gallery dan tidak ada yang dikarang — semua hex di atas adalah perkiraan visual dari screenshot.

## 4. TIPOGRAFI
- Headline: sans-serif geometris, BOLD, rapat (tight), ukuran besar — dipakai untuk headline hero dan heading section.
- Body copy: sans-serif ukuran lebih kecil, REGULAR, warna abu — dipakai untuk subcopy dan teks isi.
- Label: sans-serif kecil, HURUF KAPITAL SEMUA (uppercase) — dipakai untuk label kecil seperti "Trusted by world-class teams".
- Typeface yang dicantumkan the gallery: "geometric sans". Tidak ada nama font lain yang dipublikasikan — jangan karang nama font; pakai sans-serif geometris yang mirip.
- Berat font: headline bold (teramati), body regular (teramati). Jangan ubah berat font.
- Radius sudut: tombol pill membulat penuh; kartu/panel bersudut membulat kecil (perkiraan dari tampilan).
- Bayangan: tidak ada bayangan berat yang teramati; desain datar dan bersih.

## 5. LAYOUT UMUM
- Halaman putih bersih, container tengah dengan padding sisi; konten tidak full-bleed tepi-ke-tepi.
- Header: satu baris, logo kiri, menu tengah/kiri, aksi kanan ("Sign in", "Join for free").
- Section disusun vertikal dari atas ke bawah sesuai §6; jarak antar-section lega dan konsisten.
- Tombol berbentuk pill (membulat penuh); tombol utama hitam, tombol sekunder abu muda.
- Garis pemisah: tidak ada garis pemisah tebal yang teramati antar section; pemisah berupa ruang putih dan panel abu muda.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header (navigasi atas)
2. Hero — headline + subcopy + tombol + pencarian + tombol "Show next icon"
3. Logo strip — "Trusted by world-class teams"
4. Library preview — tab iOS/Web, sub-tab, tombol Filter, chip kategori, grid screenshot ponsel
5. MCP section — "Browse. Build. Ship — with your favorite AI tools."
6. Customers section (isi tidak terekam verbatim — lihat §12)
7. "Finance+" section (isi tidak terekam verbatim — lihat §12)
8. Final CTA — "Find inspiration from the world's best apps"
9. Footer — tagline + kolom Product / Browse / MCP / Company + wordmark interaktif "Drop app icons into Northstack Two"
10. Cookie banner (gelap, kiri-bawah, tetap tampil)

Halaman Pricing (https://northstacktwo.example atas ke bawah):
1. Header (sama dengan homepage)
2. Toggle billing: "Yearly" (terpilih) / "Quarterly", label "Save 33%"
3. Kartu paket: Pro, Team, Enterprise, Finance+ (dan Free — lihat §7.8)
4. FAQ — 7 pertanyaan, accordion tertutup (jawaban tidak terverifikasi)
5. Footer (sama dengan homepage)
6. Cookie banner

Halaman Explore/Browse (https://northstacktwo.example atas ke bawah):
1. Header (sama dengan homepage)
2. Library browse — pencarian, tab iOS/Web, sub-tab, tombol Filter, chip kategori, grid screenshot ponsel
3. Footer (sama dengan homepage)
4. Cookie banner

## 7. PER SECTION
### 7.1 Header (satu baris, semua halaman)
- Kiri: logo teks "Northstack Two".
- Menu, berurutan: "Explore", "MCP", "Customers", "Pricing".
- Kanan: "Sign in" (teks), tombol pill hitam "Join for free".
- KONFLIK CATATAN: Fase 0 (pass cepat 2 menit) mencatat menu atas "Browse, Library, Blog, Customers, Pricing, MCP". Observasi detail (research file, 16:27–16:35) mencatat "Explore, MCP, Customers, Pricing". Spesifikasi ini mengikuti observasi detail; konflik dicatat di §12. Jangan mengarang menu gabungan.
- Tidak ada: kolom pencarian di header, ikon keranjang, pengalih bahasa, hamburger (di desktop).

### 7.2 Hero (homepage)
- Headline (bold, besar, rata tengah — perkiraan dari tampilan), verbatim:
  "Where [brand icon] teams like yours find design inspiration."
  Dua slot ikon brand inline berada DI DALAM headline. Pada capture pertama, satu slot masih blank/loading dan slot kedua menampilkan ikon Staynest. Slot ikon adalah bagian dari headline, bukan elemen terpisah di luarnya.
- Subcopy (abu, regular), verbatim:
  "The world's largest mobile & web design reference library, featuring over 1,200 iOS, Android & Web apps. Use Northstack Two to find inspiration, save favorites, build collections, and explore patterns."
- Tombol, berurutan: pill hitam "Join for free"; pill abu muda "See plans →" (dengan panah "→").
- Di bawah tombol: teks/pencarian "Search iOS, Android & Web flows" dan tombol "Show next icon".
- Animasi: baris headline tampak blur pada capture pertama dan tajam pada capture berikutnya — konsisten dengan staggered blur/fade-in saat load. Tombol "Show next icon" mengganti ikon brand inline di headline (icon-cycling). Tidak ada animasi lain yang terverifikasi bergerak dalam capture.
- TIDAK ADA di hero: harga, form lain, video, atau tombol tambahan.

### 7.3 Logo strip (homepage)
- Label kecil uppercase: "Trusted by world-class teams"
- Logo/nama brand, berurutan: Halden, Rivo, Soundly, Metaform, Wiseport, Brexa, Vertex, Dashly, Notebook, Monza, Intercross, Striper.
- Logo brand adalah gambar/logo berhak cipta — di replika diganti teks wordmark/pengganti berlabel (lihat §12 dan laporan verifikasi).

### 7.4 Library preview (homepage)
- Tab utama: "iOS" / "Web" (tab yang teramati; tab "Android" tidak tercatat di catatan ini — jangan ditambahkan).
- Sub-tab: "Latest" / "Most popular" / "Top rated" / "Animations".
- Tombol: "Filter".
- Chip kategori, berurutan: "Food & Drink", "E-commerce", "Social", "Finance", "Health & Fitness", "Music", "Communication", "Education", "Travel", "Entertainment".
- Grid screenshot ponsel (phone screenshots), termasuk: Staynest, Lingowl, Revolta, ViewTube. Screenshot aplikasi berhak cipta — di replika diganti placeholder berlabel (siluet/gradien dengan nama aplikasi).
- Beberapa screenshot ponsel masih pending saat capture pertama — dicatat di §12.

### 7.5 MCP section (homepage)
- Heading, verbatim: "Browse. Build. Ship — with your favorite AI tools."
- Teks isi, verbatim: "Use the MCP server to bring design reference into your tools, your editor, and your agents."
- Tombol, berurutan: "Browse the MCP directory" dan "Get started".
- Tidak ada teks lain yang terekam untuk section ini.

### 7.6 Customers section (homepage)
- Section ini ADA di homepage (tercatat namanya), tetapi isi verbatimnya (heading, teks, logo/testimoni) TIDAK terekam dalam catatan observasi. Jangan dikarang. Di replika, section ini dibangun hanya sebagai penanda section dengan heading "Customers" dan catatan "[Content not captured verbatim in observation]" — lihat §12.

### 7.7 "Finance+" section (homepage)
- Section ini ADA di homepage (tercatat namanya), tetapi isi verbatimnya TIDAK terekam dalam catatan observasi. Jangan dikarang. Di replika, section ini dibangun hanya sebagai penanda section dengan heading "Finance+" dan catatan "[Content not captured verbatim in observation]" — lihat §12. (Harga Finance+ ada di halaman Pricing, §7.8.)

### 7.8 Final CTA (homepage)
- Heading, verbatim: "Find inspiration from the world's best apps"
- Tombol, berurutan: "Get started — it's free" dan "See plans".
- Tidak ada teks lain yang terekam untuk section ini.

### 7.9 Pricing (halaman https://northstacktwo.example)
- Toggle billing: "Yearly" (terpilih) / "Quarterly", dengan label "Save 33%".
- Kartu paket (urutan sesuai catatan):
  - Pro: "Rp160,000/month billed yearly" (harga quarterly ditampilkan sebagai Rp240,000/month, dicoret pada Rp160,000 saat Yearly terpilih). Tagline: "For individual designers."
  - Team: "Rp256,000/member/month billed yearly" (quarterly Rp384,000). Tagline: "For teams of 2+."
  - Enterprise: "Custom" — tagline: "For large teams with specific requirements." Tombol: "Talk to sales".
  - Finance+: "Rp6,384,000/month billed yearly" — tagline: "For fintech teams, with Finance+ as an add-on".
  - Free plan: "No credit card required." (Harga Free tidak terekam — jangan dikarang; lihat §12.)
- Harga tampil dalam Rupiah (Rp) — itu locale yang tampil saat observasi, BUKAN konversi. Tulis apa adanya; jangan diubah ke USD atau mata uang lain.
- Detail paket yang ditampilkan (daftar gabungan yang teramati, tanpa pemetaan per-paket yang terverifikasi — lihat §12): unlimited search, filter by app type, curated content, iOS flows, Web flows, full flows, 4K image downloads, pattern library; Pro adds 40% off MCP add-ons, 50% off Finance+ add-on, no ads, priority support.
  - Yang terverifikasi sebagai tambahan Pro: "40% off MCP add-ons", "50% off Finance+ add-on", "no ads", "priority support".
  - Pemetaan fitur mana ke paket mana (selain tambahan Pro di atas) TIDAK terverifikasi — jangan dikarang.
- FAQ — 7 pertanyaan, accordion TERTUTUP (collapsed). Pertanyaan saja yang terverifikasi; jawaban TIDAK dibuka/dverifikasi — jangan karang isi jawabannya:
  1. "What is Northstack Two?"
  2. "How does the free plan work?"
  3. "Which platforms do you support?"
  4. "Do you offer a student discount?"
  5. "How does the MCP server work?"
  6. "What is Finance+?"
  7. "How do I cancel my subscription?"

### 7.10 Footer (semua halaman)
- Tagline, verbatim: "Search flows, elements, and design systems, and connect your favorite AI tools"
- Kolom, berurutan: Product / Browse / MCP / Company. Daftar tautan di dalam tiap kolom TIDAK terekam verbatim — jangan dikarang (lihat §12).
- Wordmark interaktif: teks "Drop app icons into Northstack Two" dengan tombol "Drop Staynest", "Drop Lingowl", "Drop Soundly". Mengklik tombol menjatuhkan ikon aplikasi ke dalam wordmark (interaksi teramati namanya; animasi persisnya tidak terverifikasi — lihat §12).
- Baris copyright / tautan legal di footer (Terms, Privacy, Cookie Policy — tercatat namanya di Fase 0) TIDAK terekam verbatim — jangan dikarang (lihat §12).

### 7.11 Cookie banner (semua halaman)
- Banner gelap, posisi kiri-bawah, tetap tampil.
- Teks, verbatim: "We use cookies to improve your experience. By continuing to browse, you agree to our cookie policy."
- Tombol: "Accept" / "Deny".
- Banner ADA di catatan — sertakan sebagai elemen yang teramati (berbeda dengan ZIRKA yang tidak punya banner cookie).

### 7.12 Halaman Explore/Browse (https://northstacktwo.example)
- Halaman ini adalah halaman library/browse (produk utama Northstack Two). Konten halamannya sendiri TIDAK diobservasi terpisah dari homepage — build-nya memakai pola library preview yang teramati di homepage (§7.4): pencarian "Search iOS, Android & Web flows", tab "iOS" / "Web", sub-tab "Latest" / "Most popular" / "Top rated" / "Animations", tombol "Filter", chip kategori yang sama, dan grid screenshot ponsel (termasuk Staynest, Lingowl, Revolta, ViewTube). Lihat §12.

## 8. KOMPONEN & INTERAKSI
- Hero: ikon brand inline di headline berputar (rotating brand icons) lewat tombol "Show next icon". Pada capture pertama satu slot ikon masih blank/loading, slot kedua menampilkan ikon Staynest.
- Animasi load: headline muncul blur lalu tajam (staggered blur/fade-in). Tidak ada animasi lain yang terverifikasi bergerak dalam capture.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 11 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Headline blur ke tajam (staggered) | load | Headline muncul blur lalu tajam (staggered blur/fade-in); tertangkap blur di capture pertama, tajam di capture berikutnya | tidak tercatat | Terverifikasi (sumber: riset) |
| 2 | Auto-cycle tiga ikon app inline di headline | kontinu (rest) | Tiga slot ikon di headline "Where [icon] teams and agents [icon] find designs [icon] that work." berubah sendiri terus-menerus; dalam satu rest 5 detik ketiga slot berubah (Staynest merah / owl hijau Lingowl / ikon oranye → kubus hitam / Mailmonkey kuning / bunga ungu); interval siklus persis per ikon tidak tercatat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 28) |
| 3 | "Show next icon" mengganti ikon headline pertama | klik | Klik "Show next icon" mengubah ikon headline pertama (menjadi "P" merah Pinboard) di screenshot berikutnya; tercampur auto-cycle yang juga mengubah dua ikon lain dalam interval yang sama, jadi perubahan spesifik klik hanya slot pertama | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 28) — dengan caveat: hanya slot pertama yang dapat diatribusikan ke klik |
| 4 | Banner cookie muncul setelah load | load | Halaman termuat seketika, tanpa preloader; banner cookie ("We use cookies to improve your experience.") muncul di bawah setelah load (tidak ada di screenshot pertama) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 28) |
| 5 | "Deny" menutup banner cookie | klik | Klik "Deny" menghapus banner cookie seketika | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 28) |
| 6 | Nav mendapat latar putih blur saat scroll | scroll | Nav transparan di atas; saat scroll nav mendapat latar putih blur | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 28) |
| 7 | Section fade/reveal saat masuk tampilan | scroll | Section fade/reveal saat masuk ("Design research took hours. Now, it's one search.", "One library for all your needs." dengan Apps/Sites/Screens/Flows/Animations/UI Elements); tidak ada section pinned atau parallax yang teramati; baris ikon headline tetap terlihat dekat atas di tampilan scroll berikutnya | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 28) |
| 8 | Tab iOS/Web dan sub-tab library | klik | Klik tab mengganti isi grid library; sub-tab "Latest"/"Most popular"/"Top rated"/"Animations" | tidak tercatat | Terverifikasi (sumber: riset) |
| 9 | Pricing toggle Yearly/Quarterly | klik | Harga tampil berubah: Pro Rp160,000 ke Rp240,000, Team Rp256,000 ke Rp384,000, label "Save 33%" | tidak tercatat | Terverifikasi (sumber: riset) |
| 10 | FAQ accordion | klik | 7 pertanyaan dalam keadaan tertutup (collapsed); jawaban tidak dibuka saat observasi | tidak tercatat | Terverifikasi (sumber: riset) |
| 11 | Footer icon-drop "Drop app icons from the letter M" | klik | Klik "Drop app icons from the letter M" di footer membuat ikon app jatuh di atas wordmark raksasa "Northstack Two" (ikon "shop" ungu, ikon hitam-putih, gelap, lavender, berlian putih dan kuning, miring/tersebar di atas huruf) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 28) |
| 12 | Hover "See plans" | hover | Hover "See plans" tidak menghasilkan perubahan terlihat di screenshot yang diambil setelah hover+scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover "See plans", catat efek hover yang muncul |
| 13 | Tujuan "Join for free" / "See plans" | klik | Tujuan kedua tombol tidak diklik/diamati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Join for free" dan "See plans", catat halaman tujuan |
| 14 | Hover pada kartu screenshot | hover | Efek hover pada kartu screenshot tidak diamati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover kartu screenshot library, catat efek yang muncul |
| 15 | Pemutaran contoh "Animations" (UI Elements) | load/scroll | Timing pemutaran contoh "Animations" dari UI-element tidak diamati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati contoh "Animations", catat timing pemutarannya |
| 16 | Drop ikon dari huruf o/b/i/n | klik | Perilaku drop untuk huruf o/b/i/n tidak diamati (hanya huruf M yang diklik) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik drop untuk huruf o/b/i/n, catat perilaku jatuhnya ikon |
| 17 | Durasi jatuh & pendaratan icon-drop footer | klik | Durasi jatuh dan pendaratan ikon tidak tercatat (ikon sudah tersebar di screenshot berikutnya, 4 gambar masih pending) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik drop footer, catat durasi jatuh dan posisi akhir ikon |
- Library preview: tab "iOS" / "Web" (tab — klik mengganti isi grid); sub-tab "Latest" / "Most popular" / "Top rated" / "Animations"; tombol "Filter"; chip kategori.
- Pricing toggle: Yearly/Quarterly mengganti harga yang tampil (Pro Rp160,000 ↔ Rp240,000; Team Rp256,000 ↔ Rp384,000; label "Save 33%").
- FAQ: accordion — 7 pertanyaan dalam keadaan tertutup (collapsed); jawaban tidak dibuka saat observasi.
- Footer wordmark: interaksi "Drop app icons into Northstack Two" — tombol "Drop Staynest" / "Drop Lingowl" / "Drop Soundly" menjatuhkan ikon ke wordmark.
- Cookie banner: tombol "Accept" / "Deny" (perilaku setelah klik tidak terverifikasi — di replika, klik menutup banner).
- Pencarian: "Search iOS, Android & Web flows" — kolom pencarian di hero (hasil pencarian live tidak terverifikasi; library di balik login/paywall).
- State: loading state teramati (ikon hero blank/pending, beberapa screenshot ponsel pending pada capture pertama). Empty/no-data state, error state, disabled state: tidak teramati di situs ini. Hover state: tidak diverifikasi sistematis. Active/selected state: teramati pada toggle Yearly (terpilih) dan tab (iOS/Web, sub-tab) — tab aktif yang persis saat observasi tidak dicatat; jangan dikarang.
## 9. ALUR (jika ada)
- Navigasi: klik menu → halaman terkait (Explore → /explore, Pricing → /pricing, Customers → /customers, MCP → /mcp); klik logo "Northstack Two" → homepage; klik "See plans →" / "See plans" → halaman Pricing.
- "Join for free" / "Get started" / "Get started — it's free" / "Sign in": mengarah ke alur akun/login/paywall — isi alur di baliknya TIDAK teramati dan tidak dibangun (lihat §12).
- Tidak ada alur form/keranjang/checkout yang teramati. Tidak ada transaksi yang diselesaikan saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (ukuran viewport tidak tercatat di catatan observasi ini). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. (Tidak ada menu hamburger yang teramati di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada loader/preloader yang teramati di catatan ini.
- Tidak ada form (kontak, newsletter, login) yang teramati di halaman publik.
- Tidak ada popup/modal yang teramati selain cookie banner.
- Tidak ada video player, audio, peta, penampil 3D, atau embed sosial yang teramati.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang (mode terang saja).
- Tidak ada pagination, "load more", atau infinite scroll yang teramati.
- Tidak ada harga dalam USD atau mata uang lain — harga tampil dalam Rupiah (Rp) sesuai locale sesi observasi.
- Tidak ada tab "Android" yang tercatat di library preview (hanya "iOS" / "Web" yang tercatat) — jangan ditambahkan.

## 12. YANG BELUM PASTI
- Dua slot ikon brand di headline hero sempat blank/pending saat capture pertama (satu slot blank, slot kedua menampilkan ikon Staynest). Keadaan akhir kedua slot tidak terverifikasi — di replika, slot pertama dibangun sebagai placeholder kosong (sesuai capture pertama) dan slot kedua sebagai ikon Staynest; set ikon lengkap untuk siklus "Show next icon" tidak terverifikasi (replika memakai nama brand yang teramati di tempat lain: Staynest, Lingowl, Soundly, Revolta, ViewTube).
- Isi verbatim Customers section dan "Finance+" section di homepage TIDAK terekam — jangan dikarang; di replika hanya penanda section.
- Daftar tautan di dalam kolom footer Product / Browse / MCP / Company TIDAK terekam verbatim — jangan dikarang; di replika hanya judul kolom. Baris copyright dan teks legal footer tidak terekam verbatim.
- KONFLIK MENU ATAS: Fase 0 mencatat "Browse, Library, Blog, Customers, Pricing, MCP"; observasi detail mencatat "Explore, MCP, Customers, Pricing". Spesifikasi mengikuti observasi detail. Perlu dicek ulang di situs asli.
- Harga Free plan tidak terekam (hanya "No credit card required."). Harga quarterly Finance+ tidak terekam. Pemetaan fitur per paket (selain tambahan Pro) tidak terverifikasi.
- Jawaban 7 pertanyaan FAQ TIDAK dibuka/dverifikasi — di replika jawaban ditandai "[Answer not verified — the FAQ answers were not opened during observation.]", jangan dikarang.
- Animasi persis interaksi "Drop app icons into Northstack Two" (bagaimana ikon jatuh/mendarat) tidak terverifikasi — replika memakai animasi jatuh sederhana.
- Isi halaman Explore/Browse TIDAK diobservasi terpisah — build-nya memakai ulang pola library preview homepage (§7.4). Perlu observasi langsung halaman /explore.
- Halaman Customers (/customers), MCP (/mcp), Blog, Library, Browse Flows TIDAK dibangun di pass ini (hanya Homepage + Pricing + Explore). Halaman di balik login/paywall (aplikasi/library Northstack Two, "Log in / Try for free") TIDAK dibangun — hanya tampilan luar.
- Beberapa screenshot ponsel library masih pending saat capture pertama; isi tiap screenshot tidak terverifikasi satu per satu.
- Layout tablet/mobile belum terverifikasi.
- Foto/gambar berhak cipta: screenshot aplikasi (Staynest, Lingowl, Revolta, ViewTube), logo brand (logo strip), dan ikon aplikasi tidak bisa disalin mentah — replika memakai pengganti paling mirip (placeholder berlabel/siluet/gradien) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Harga adalah snapshot saat observasi (22 Nov 2026, locale Rupiah) — bukan data live.
- REVISI 23 Nov 2026 (batch 28, observasi live homepage): headline hero live berbunyi "Where [icon] teams and agents [icon] find designs [icon] that work." — berbeda dari headline yang tercatat 22 Nov 2026 ("Where [brand icon] teams like yours find design inspiration."); tombol footer live berlabel "Drop app icons from the letter M" — berbeda dari "Drop app icons into Northstack Two" + tombol "Drop Staynest"/"Drop Lingowl"/"Drop Soundly" yang tercatat 22 Nov 2026. Perlu dicek ulang apakah ini perubahan situs atau varian tampil; §7 belum diubah mengikuti observasi 23 Nov.
