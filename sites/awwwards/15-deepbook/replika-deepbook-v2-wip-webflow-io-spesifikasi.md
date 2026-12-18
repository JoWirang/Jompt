# SPESIFIKASI REPLIKA — Haven Supply Co
# URL: https://havensupplyco.example
# JENIS SITUS: SaaS / landing page (situs marketing protokol DeFi: on-chain order book untuk Haven Supply Co)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/awwwards-research-3-2026-11-22.md (§5 Haven Supply Co, observasi live Fase 1)
# dan ~/workspace/replika-website/awwwards-fase-0-batch3-2026-11-22.md (§5 Haven Supply Co, Fase 0).
# PENTING: URL ini adalah URL STAGING Webflow ("wip"), seperti ditautkan Awwwards — BUKAN Haven Supply Co.tech
# atau domain custom lain. Replika meniru URL staging ini.

---

## 1. IDENTITAS
- Nama situs: Haven Supply Co
- URL: https://havensupplyco.example
- JENIS SITUS: SaaS / landing page — situs marketing protokol DeFi (on-chain order book untuk Haven Supply Co). Bukan toko, bukan blog, bukan portofolio, bukan dashboard.
- SOTD: 3 Nov 2026, 7.37/10; DEV AWARD 7.07/10.
- SOTD breakdown (Design 40% / Usability 30% / Creativity 20% / Content 10%): 7.54 / 7.27 / 7.21 / 7.31. DEV breakdown (Semantics/SEO, Animations/Transitions, Accessibility, WPO, Responsive Design, Markup/Meta-data): 6.60 / 6.80 / 6.80 / 7.40 / 7.60 / 7.00.
- Creator: PRISMWORKS PRO, Tide_Foundation_Design, OKRA Studio PRO.
- Awwwards description: "Creating a design system, motion graphics, and website design for Haven Supply Co, a decentralized trading platform built on Tide."
- Awwwards palette: #1E6EF3 (bright blue) dan #6A7681 (grey-blue). Technologies & tools: After Effects, Figma. Categories: Business & Corporate, Technology, Web & Interactive, Clean, Graphic design, Data Visualization. Highlighted elements (Awwwards): Mobile view, Various illustration animations, Hover interactions, Various headers, Scroll interactions, Footer hover, Animated illustrations, Custom animations, Full page scrolls.
- Judul halaman (tag <title>): TIDAK TERCATAT di research file — lihat section 12.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page). Hirarki datar — semua halaman anak dari Home.
- Halaman utama (ditiru dulu): Homepage — https://havensupplyco.example
- Halaman 2: Builder Hub — /builder-hub — dicapai dari nav atas "Build" dan dari tautan "Explore The Builder Hub" di homepage.
- Halaman 3: Trader Hub — /trader-hub — dicapai dari nav atas "Trade" dan dari tautan "Explore The Trader Hub" di homepage.
- Halaman 4: HVN Token — /hvn-token — dicapai dari nav atas "HVN Token" dan dari footer kolom Trade.
- Halaman lain yang tercatat di Fase 0 (ISI TIDAK TEROBSERVASI — lihat section 12): Points — /points (dari footer kolom Resources); Privacy Policy — /privacy-policy (dari footer kolom Resources).
- Tautan eksternal: Docs → https://havensupplyco.example (dari tombol "Docs" di header dan tautan "Docs" di footer kolom Build). Tautan sosial footer: X, Discord, Telegram, LinkedIn (Fase 0); kolom Community di footer homepage tercatat berisi Discord dan X / Twitter (lihat section 12 untuk selisih ini).
- Aplikasi trading yang sebenarnya berada di balik waitlist — BUKAN bagian dari situs ini.
- Sifat konten: STATIS (konten marketing tetap). Latar hero berupa canvas animasi bergaya order-book (tanpa video). Tidak ada harga/feed live di situs marketing ini. Tidak ada video, audio, peta, 3D, atau embed. Bahasa: Inggris saja, tidak ada pengalih bahasa. Tema gelap saja, tidak ada toggle terang/gelap.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: hitam ~#000000 (perkiraan)
- Banner atas: biru terang #1E6EF3 (palet Awwwards) — dipakai pada banner waitlist dan tombol biru ("Docs", "Start Building").
- Teks utama: putih ~#FFFFFF
- Pola dash hero: abu-biru #6A7681 (palet Awwwards) — dash vertikal membentuk gelombang konsentris di hero.
- Header bar: pil abu gelap ~#1A1D21 (perkiraan) — bar pil gelap tempat logo + nav + tombol Docs.
- Tombol putih: "Start Trading" — latar putih, teks gelap (perkiraan: teks hitam/gelap di atas putih).
- Tidak ada warna aksen lain yang tercatat di research file.

## 4. TIPOGRAFI
- Tiga tingkat, semuanya sans-serif; TIDAK ADA nama font yang dipublikasikan — jangan karang nama font; pakai sans-serif sistem yang mirip.
  1. Display: sans-serif BESAR, TEBAL, tightly-tracked (teramati) — untuk headline "Where Haven Supply Co Finance Starts" (dan heading penutup yang sama).
  2. Isi: sans-serif BERAT MEDIUM (teramati) — untuk sub-heading dan body.
  3. Kecil: sans-serif kecil — untuk nav dan footer.
- Tidak ada huruf kapital-semua yang dipaksakan di luar teks asli; kapitalisasi mengikuti teks verbatim di section 7.
- Radius sudut: header bar berbentuk PIL (membulat penuh); tombol membulat (perkiraan dari "tombol biru" / "tombol putih" — derajat radius persis tidak tercatat, lihat section 12).
- Bayangan: tidak tercatat di research file.
- Garis pemisah: tidak tercatat di research file.

## 5. LAYOUT UMUM
- Halaman gelap (latar hitam), lebar penuh; urutan vertikal: banner biru atas → header pil gelap → hero → section-section → footer 4 kolom.
- Header: SATU baris, berbentuk PIL (bar membulat) berwarna abu gelap, berisi logo kiri, nav tengah, tombol "Docs" kanan. Perilaku header saat scroll TIDAK tercatat di research file — lihat section 12.
- Hero: headline besar di atas pola dash-wave abu-biru (gelombang konsentris dari dash vertikal) yang membentang di hero.
- Jarak antar-section, lebar maksimum container, dan padding sisi TIDAK tercatat di research file — lihat section 12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Top banner (biru terang, dengan tombol X untuk menutup): "Join the Haven Supply Co App waitlist →"
2. Header (pil bar gelap): logo Haven Supply Co + nav "Build / Trade / HVN Token" + tombol biru "Docs"
3. Hero (di atas pola dash-wave abu-biru): "Where Haven Supply Co Finance Starts" / "Spot. Margin. Predict. Three primitives, one financial stack." / tombol "Start Building" (biru) dan "Start Trading" (putih)
4. "The Haven Supply Co finance Stack — Spot. Margin. Predict."
5. Dua kolom: "Builders" dan "Traders"
6. "Who's Building On Haven Supply Co" + roda digit animasi
7. "Battle-Tested Security" + tautan "Audit report" / "Bug bounty" / "Ethos / Statement"
8. Closing: "Where Haven Supply Co Finance Starts — The strongest products come from the strongest foundations. Start Building / Start Trading"
9. Footer 4 kolom: Build / Trade / Resources / Community
Halaman Builder Hub, Trader Hub, HVN Token: ISI TIDAK TEROBSERVASI (hanya URL + titik masuk yang tercatat) — lihat section 12. Halaman Points dan Privacy Policy: ISI TIDAK TEROBSERVASI — lihat section 12.

## 7. PER SECTION
### 7.1 Top banner
- Latar biru terang (#1E6EF3). Satu baris, di paling atas halaman.
- Teks verbatim: "Join the Haven Supply Co App waitlist →" (dengan panah → di akhir).
- Tombol X untuk menutup banner (di ujung kanan; perilaku klik menutup TIDAK diuji — lihat section 12).
- TIDAK ADA teks lain di banner.

### 7.2 Header (pil bar gelap)
- Bentuk: bar berbentuk PIL (membulat penuh), abu gelap.
- Kiri: logo Haven Supply Co — mark double-bar biru + teks "Haven Supply Co".
- Tengah: nav, berurutan: "Build" / "Trade" / "HVN Token". Href (Fase 0): Build → /builder-hub; Trade → /trader-hub; HVN Token → /hvn-token.
- Kanan: tombol biru "Docs" → eksternal https://havensupplyco.example
- TIDAK ADA: kolom pencarian, ikon keranjang/akun, pengalih bahasa, hamburger (di desktop; mobile tidak teramati — lihat section 12).

### 7.3 Hero
- Latar: pola dash vertikal abu-biru (#6A7681) membentuk gelombang konsentris / ripple di seluruh area hero, di atas latar hitam.
- Teks, verbatim, berurutan:
  - Headline besar: "Where Haven Supply Co Finance Starts"
  - Sub-heading: "Spot. Margin. Predict. Three primitives, one financial stack."
- Tombol, berurutan: "Start Building" (biru) dan "Start Trading" (putih).
- Destinasi "Start Building" / "Start Trading" TIDAK DIBUKA saat observasi — href-nya tidak terverifikasi, lihat section 12.
- TIDAK ADA: gambar/foto produk, statistik, atau teks lain di hero.

### 7.4 The Haven Supply Co finance Stack
- Judul persis (huruf kecil "finance" seperti tercatat): "The Haven Supply Co finance Stack"
- Sub-teks persis: "Spot. Margin. Predict."
- TIDAK ADA teks, kartu, atau elemen lain yang tercatat di section ini — lihat section 12.

### 7.5 Dua kolom — Builders / Traders
- Kolom kiri:
  - Judul: "Builders"
  - Teks verbatim: "Build faster than the market moves. Shared liquidity from day one. Composable primitives that handle the hard parts, providing plug and play, margin logic, settlement. You focus on the product. Haven Supply Co handles the plumbing."
  - Tautan: "Explore The Builder Hub"
- Kolom kanan:
  - Judul: "Traders"
  - Teks verbatim: "Trade on Haven Supply Co's deepest liquidity. One order book powers the entire ecosystem. Tighter spreads, deeper markets, and margin, without jumping between fragmented venues."
  - Tautan: "Explore The Trader Hub"

### 7.6 Who's Building On Haven Supply Co
- Judul persis: "Who's Building On Haven Supply Co"
- Teks verbatim: "Built on Haven Supply Co. The teams below skipped the hard parts and launched on Haven Supply Co's financial stack. The result? Deeper markets, better execution, and a stronger DeFi ecosystem on Tide."
- Tombol: "Start Building" / "Start Trading" (muncul lagi di section ini).
- Diikuti roda digit animasi: nilai-nilai BERAKHIRAN B, K, dan M — mis. satu angka berakhiran B, satu berakhiran K, beberapa berakhiran M.
- NAMA-NAMA TIM di bawah heading ini TIDAK TERBACA — tidak tercatat, JANGAN dikarang (lihat section 12).
- NILAI AKHIR PASTI roda digit TIDAK TERBACA — tidak tercatat, JANGAN dikarang (lihat section 12).

### 7.7 Battle-Tested Security
- Judul persis: "Battle-Tested Security"
- Teks verbatim: "Audited. Bounty-protected. Fully transparent. Security isn't an afterthought. It's built in."
- Tautan, berurutan: "Audit report" / "Bug bounty" / "Ethos / Statement".
- Href ketiga tautan TIDAK terverifikasi — lihat section 12.

### 7.8 Closing
- Headline (sama dengan hero): "Where Haven Supply Co Finance Starts"
- Teks verbatim: "The strongest products come from the strongest foundations."
- Tombol: "Start Building" / "Start Trading" (muncul lagi di section ini).

### 7.9 Footer (4 kolom)
- Kolom Build: "Start Building" / "Docs" / "GitHub"
- Kolom Trade: "Start Trading" / "HVN Token"
- Kolom Resources: "Audit Report" / "Privacy Policy" / "Terms of Use" / "Bug Bounty" / "Media Kit" / "Points Program"
- Kolom Community: "Discord" / "X / Twitter"
- TIDAK ADA baris copyright, alamat email, alamat fisik, atau nomor telepon yang tercatat di research file — lihat section 12.
- Href tiap tautan footer TIDAK terverifikasi satu per satu, kecuali yang tercatat di Fase 0: Points → /points; Privacy Policy → /privacy-policy; Docs → https://havensupplyco.example (eksternal). Lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Banner waitlist: banner biru dengan tombol X untuk menutup. Perilaku klik X (menutup permanen / menutup sementara) TIDAK diuji — lihat section 12.
- Header pil: logo + nav + tombol "Docs". Dropdown/mega-menu: TIDAK tercatat — tidak ada.
- Tombol CTA: "Start Building" (biru) dan "Start Trading" (putih) muncul di hero, di section "Who's Building On Haven Supply Co", dan di closing. Destinasi TIDAK dibuka saat observasi.
- Tautan hub: "Explore The Builder Hub" → /builder-hub; "Explore The Trader Hub" → /trader-hub.
- Roda digit animasi ("Who's Building"): angka berupa RODA DIGIT yang berputar/bergulir (digit tertangkap mid-roll di tampilan teks) dan berakhir pada nilai dengan akhiran B, K, dan M. Ini ANIMASI TRANSIEN — jangan bekukan digit acak hasil capture tengah animasi sebagai nilai final. Nilai final TIDAK terverifikasi.
- Pola dash-wave hero: dash abu-biru membentuk pola gelombang/ripple di hero; latar hero berupa canvas animasi bergaya order-book (Fase 0), tanpa video.
- Hover: Awwwards menyebut "Hover interactions" dan "Footer hover" sebagai elemen yang disorot, tapi perilaku hover persis tiap elemen TIDAK terverifikasi di observasi — lihat section 12.
- State komponen: loading state (loader) TIDAK tercatat — tidak ada loader yang dicatat di research file. Empty/no-data state, error state, disabled state, filter/sort/search, pagination/load more/infinite scroll: TIDAK ADA yang tercatat di situs ini.
- Animasi scroll: Awwwards menyebut "Scroll interactions" dan "Full page scrolls" sebagai elemen yang disorot; perilaku scroll persis per section TIDAK terverifikasi di observasi — lihat section 12.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 9 gerakan. Belum teramati: 4 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Count-up roda digit statistik ("Total Volume", "Total Traders", "Total Trades", "Total Pools") | auto | Angka di-render sebagai strip digit-roller (kolom 0–9), menyiratkan count-up; count-up itu sendiri tidak pernah terlihat bergerak | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati counter statistik bergerak (dari berapa ke berapa) saat masuk viewport |
| 2 | Pola dash-wave hero (bidang tick/dash vertikal) | auto (kontinu) | Pola dash tampak berbeda setelah 5 detik — bidang tick melayang pelan; kecepatan/arah tidak tercatat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser; sumber lama: riset + Fase 0) |
| 3 | Panel pinned scroll-scrub ("Spot. Margin. Predict." lalu "Everything you need to go from idea to launch. Fast.") | scroll | Panel pinned maju satu slide per langkah scroll | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser) |
| 4 | Indikator progres 5 titik panel pinned | scroll | Indikator bergerak dari titik 1 ke titik 2 ke titik 3 di scroll berturut-turut | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser) |
| 5 | Reveal kartu "Builders" / "Traders" dan heading "Who's Building" | scroll (masuk viewport) | Kartu dan heading ter-reveal saat scroll; heading dengan bata biru yang meluncur melintasi teks | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser) |
| 6 | Hover "Explore The Builder Hub" | hover | Tidak menunjukkan perubahan terlihat saat di-hover; "Docs" biru secara default (bukan efek hover) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser) |
| 7 | Navigasi nav "Build" → /builder-hub | klik | Bernavigasi seketika ke /builder-hub ("Three primitives. Infinite combinations.") | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser) |
| 8 | Accordion "What it is" (/builder-hub) | klik | Accordion terbuka saat load, toggle tertutup seketika saat diklik | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser) |
| 9 | Tanpa preloader | load | Tidak ada preloader yang terlihat; halaman langsung masuk hero "Every trade tells a story. On Haven Supply Co, it's on-chain." | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser) |
| 10 | Celah hitam panjang antar section | scroll | Celah hitam panjang antar section — spasi scroll-scrub, bukan kegagalan load (lihat §12) | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, cloud browser) |
| 11 | Hover interactions (elemen lain) | hover | Awwwards menyebut "Hover interactions" sebagai elemen yang disorot, tetapi perilaku hover persis tiap elemen lain tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover tiap elemen interaktif lain dan catat efeknya |
| 12 | Footer hover | hover | Awwwards menyebut "Footer hover" sebagai elemen yang disorot; footer homepage tidak teramati di observasi 23 Nov, perilaku hover persis di footer tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati footer homepage dan hover tautannya |
| 13 | Animated illustrations | auto | Awwwards menyebut "Animated illustrations" / "Various illustration animations"; ilustrasi mana yang beranimasi dan perilakunya tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati tiap ilustrasi dan catat mana yang bergerak serta bagaimana |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya alur adalah navigasi: klik nav → halaman hub/token; klik "Docs" → situs docs eksternal; klik banner → waitlist (tujuan waitlist TIDAK dibuka — lihat section 12).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi. Tidak ada email yang dimasukkan ke form waitlist/newsletter mana pun.

## 10. RESPONSIF
- Research file mencatat Awwwards menyorot "Mobile view" sebagai elemen situs ini, tapi tampilan tablet dan mobile TIDAK TERAMATI di sesi observasi — tidak ada viewport tablet/mobile yang tersedia. Jangan asumsikan layout mobile dari layout desktop.
- Ukuran viewport desktop observasi TIDAK tercatat di research file — lihat section 12.

## 11. YANG TIDAK ADA
- Tidak ada harga, harga token, atau angka trading di homepage.
- Tidak ada form yang teramati di homepage (tidak ada form kontak, kotak pencarian, signup newsletter, form login) — banner waitlist hanya berupa teks + tombol X; apakah banner mengarah ke form TIDAK terverifikasi.
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama kunjungan.
- Tidak ada video player, audio, peta, penampil 3D, atau embed sosial di homepage.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang (tema gelap saja).
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search; tidak ada keranjang/checkout; tidak ada komentar; tidak ada widget chat; tidak ada tombol "back to top" yang tercatat.

## 12. YANG BELUM PASTI
- Nama-nama tim di bawah "Who's Building On Haven Supply Co" — TIDAK terbaca di tampilan teks maupun screenshot; JANGAN dikarang.
- Nilai akhir pasti roda digit ("Who's Building") — TIDAK terbaca (output roda digit acak / digit tertangkap mid-roll); yang tercatat hanya akhirannya: satu nilai berakhiran B, satu berakhiran K, beberapa berakhiran M. JANGAN dikarang.
- Isi halaman Builder Hub (/builder-hub), Trader Hub (/trader-hub), HVN Token (/hvn-token), Points (/points), dan Privacy Policy (/privacy-policy) — TIDAK dibuka saat observasi; hanya URL + titik masuknya yang tercatat. Replika membangun halaman-halaman ini sebatas kerangka (header/footer sama + penanda belum terverifikasi), BUKAN isi karangan.
- Href "Start Building" / "Start Trading" — destinasi TIDAK dibuka; href persisnya tidak terverifikasi.
- Href tautan footer satu per satu (GitHub, Audit Report, Terms of Use, Bug Bounty, Media Kit, Points Program, Discord, X / Twitter) — tidak terverifikasi, kecuali Docs (eksternal, terverifikasi), Points (/points) dan Privacy Policy (/privacy-policy) dari Fase 0.
- Href "Audit report" / "Bug bounty" / "Ethos / Statement" di section Battle-Tested Security — tidak terverifikasi.
- Selisih sosial footer: research Fase 1 mencatat kolom Community berisi "Discord" dan "X / Twitter"; Fase 0 mencatat tautan sosial "X, Discord, Telegram, LinkedIn". Apakah Telegram dan LinkedIn ada di footer homepage (mis. sebagai ikon tanpa teks) TIDAK terverifikasi — keduanya dicatat di sini, bukan diasumsikan ada di kolom Community.
- Apakah banner "Join the Haven Supply Co App waitlist →" mengarah ke halaman/form waitlist, dan perilaku tombol X (menutup permanen atau sementara) — tidak diuji.
- Celah hitam panjang antar section (observasi live 23 Nov 2026): spasi scroll-scrub, BUKAN kegagalan load / halaman rusak.
- Loader/preloader: observasi live 23 Nov 2026 — tidak ada preloader yang terlihat; halaman langsung masuk hero.
- Judul halaman (tag <title>), baris copyright footer, alamat email/telepon/alamat fisik — TIDAK tercatat di research file.
- Radius sudut tombol, bayangan, garis pemisah, jarak antar-section, lebar maksimum container, padding sisi, perilaku header saat scroll, perilaku hover persis, dan perilaku scroll persis per section — TIDAK tercatat; replika memakai pendekatan paling dekat dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Ukuran viewport desktop saat observasi — TIDAK tercatat di research file.
- Layout tablet/mobile — belum terverifikasi (Awwwards menyorot "Mobile view", tapi tidak diamati di sesi ini).
- Hex adalah PERKIRAAN VISUAL: #1E6EF3 dan #6A7681 adalah palet yang dipublikasikan Awwwards (cocok dengan yang terlihat live); hitam latar dan abu gelap header bar adalah perkiraan dari screenshot.
- Tidak ada nama font yang dipublikasikan — jangan karang nama font.
- Konten dinamis: tidak ada data live di situs marketing ini (tanpa harga/feed live). Roda digit adalah animasi, bukan data live — nilainya tidak terverifikasi.
- Foto/ilustrasi berhak cipta: situs ini tidak menampilkan foto produk yang perlu disalin (hero berupa pola dash animasi, bukan foto); pola dash-wave dibangun ulang dengan CSS/JS, bukan foto.
