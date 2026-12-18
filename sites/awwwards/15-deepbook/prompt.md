# Haven Supply Co

- **URL:** https://havensupplyco.example
- **Gallery:** Awwwards
- **Type:** SaaS / landing page (situs marketing protokol DeFi: on-chain order book untuk Haven Supply Co)
- **Author:** agot
- **Source:** DPS/prompt-library (15-deepbook)

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Haven Supply Co (https://havensupplyco.example) agar SAMA PERSIS 1:1 dengan situs
aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku —
tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "The Haven Supply Co finance Stack" ditulis dengan "finance" huruf kecil —
  jangan jadi "Finance". "Ethos / Statement" tetap dengan spasi di sekitar garis miring.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Tidak ada typo yang tercatat di situs ini, tapi bila
  ditemukan, tulis apa adanya.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. SOTD 3 Nov 2026, skor 7.37/10, DEV 7.07/10.
  Tidak ada harga, harga token, atau angka trading di homepage — jangan tambahkan.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. Jangan tambah loader — tidak ada loader
  yang tercatat.
- JANGAN UBAH MODEL INTERAKSI. Roda digit aslinya ANIMASI ROLLING yang berakhir pada
  nilai dengan akhiran B, K, dan M — jangan dibuat angka statis, dan jangan bekukan
  digit acak hasil capture tengah animasi sebagai nilai final.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page: homepage + Builder Hub
  + Trader Hub + HVN Token (+ Points, Privacy Policy); jangan jadikan satu halaman panjang.
- JANGAN PINDAH ELEMEN. Teks "The Haven Supply Co finance Stack" tetap di section-nya sendiri;
  tombol "Start Building / Start Trading" muncul di hero, di "Who's Building", dan di
  closing — jangan dipindah atau digabung.
- JANGAN UBAH BERAT FONT. Display aslinya besar dan tebal (tightly-tracked); isi
  medium; nav/footer kecil. Jangan buat display extra-bold/heavy.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Roda digit harus berputar lalu berhenti; pola
  dash-wave hero adalah animasi gelombang, bukan pola statis.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Situs ini tidak menampilkan foto produk —
  hero berupa pola dash animasi; bangun ulang polanya dengan CSS/JS dan catat sebagai
  pendekatan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Haven Supply Co — https://havensupplyco.example — SaaS / landing page (situs marketing
protokol DeFi: on-chain order book untuk Haven Supply Co). URL STAGING Webflow "wip", bukan custom
domain. SOTD 3 Nov 2026, 7.37/10; DEV AWARD 7.07/10. SOTD breakdown: Design 7.54 /
Usability 7.27 / Creativity 7.21 / Content 7.31. DEV breakdown: 6.60 / 6.80 / 6.80 /
7.40 / 7.60 / 7.00. Creator: PRISMWORKS PRO, Tide_Foundation_Design, OKRA Studio PRO.
Awwwards description: "Creating a design system, motion graphics, and website design
for Haven Supply Co, a decentralized trading platform built on Tide."

## 2. PETA SITUS
Multi-page, hirarki datar (semua halaman anak dari Home).
- Homepage — https://havensupplyco.example
- Builder Hub — /builder-hub (nav "Build", tautan "Explore The Builder Hub")
- Trader Hub — /trader-hub (nav "Trade", tautan "Explore The Trader Hub")
- HVN Token — /hvn-token (nav "HVN Token", footer kolom Trade)
- Points — /points; Privacy Policy — /privacy-policy (keduanya dari footer kolom Resources)
- Docs → EKSTERNAL https://havensupplyco.example
- Sosial footer: X, Discord, Telegram, LinkedIn (Fase 0); kolom Community di homepage
  tercatat berisi Discord dan X / Twitter.
- Aplikasi trading sebenarnya di balik waitlist — BUKAN bagian situs ini.
- Konten STATIS; latar hero canvas animasi bergaya order-book (tanpa video). Tanpa
  harga/feed live. Tanpa audio, peta, 3D, embed. Inggris saja. Gelap saja, tanpa toggle.

## 3. PALET WARNA (perkiraan visual)
Latar hitam ~#000000; biru terang #1E6EF3 (banner atas + tombol biru "Docs" dan
"Start Building"); teks putih; pola dash hero abu-biru #6A7681; header bar pil abu
gelap ~#1A1D21; tombol "Start Trading" putih dengan teks gelap. #1E6EF3 dan #6A7681
adalah palet yang dipublikasikan Awwwards.

## 4. TIPOGRAFI
Sans-serif semua; TIDAK ADA nama font yang dipublikasikan — jangan karang nama font.
(1) Display: sans-serif BESAR, TEBAL, tightly-tracked — "Where Haven Supply Co Finance Starts".
(2) Isi: sans-serif BERAT MEDIUM — sub-heading dan body. (3) Kecil: sans-serif kecil
— nav dan footer. Header bar berbentuk PIL (membulat penuh).

## 5. LAYOUT UMUM
Latar hitam, lebar penuh; urutan vertikal: banner biru atas → header pil gelap →
hero → section-section → footer 4 kolom. Hero: headline besar di atas pola dash-wave
abu-biru (gelombang konsentris dari dash vertikal).

## 6. URUTAN SECTION (homepage, atas ke bawah)
Banner waitlist → Header pil → Hero → "The Haven Supply Co finance Stack" → Dua kolom
Builders/Traders → "Who's Building On Haven Supply Co" + roda digit → "Battle-Tested
Security" → Closing → Footer 4 kolom.

## 7. PER SECTION (teks verbatim)
### Banner atas
Latar biru terang #1E6EF3, satu baris, paling atas. Teks: "Join the Haven Supply Co App waitlist →".
Tombol X untuk menutup di ujung kanan.

### Header (pil bar gelap)
Kiri: logo Haven Supply Co — mark double-bar biru + "Haven Supply Co". Tengah: nav "Build" /
"Trade" / "HVN Token" (href /builder-hub, /trader-hub, /hvn-token). Kanan: tombol
biru "Docs" → https://havensupplyco.example

### Hero
Pola dash vertikal abu-biru (#6A7681) membentuk gelombang konsentris di atas latar
hitam. Headline: "Where Haven Supply Co Finance Starts". Sub: "Spot. Margin. Predict. Three
primitives, one financial stack." Tombol: "Start Building" (biru) dan "Start Trading"
(putih). Destinasi kedua tombol TIDAK DIBUKA saat observasi.

### The Haven Supply Co finance Stack
Judul persis: "The Haven Supply Co finance Stack" ("finance" huruf kecil). Sub: "Spot. Margin. Predict."

### Dua kolom — Builders / Traders
Builders — "Build faster than the market moves. Shared liquidity from day one. Composable primitives that handle the hard parts, providing plug and play, margin logic, settlement. You focus on the product. Haven Supply Co handles the plumbing." Tautan: "Explore The Builder Hub".
Traders — "Trade on Haven Supply Co's deepest liquidity. One order book powers the entire ecosystem. Tighter spreads, deeper markets, and margin, without jumping between fragmented venues." Tautan: "Explore The Trader Hub".

### Who's Building On Haven Supply Co
Judul: "Who's Building On Haven Supply Co". Teks: "Built on Haven Supply Co. The teams below skipped the hard parts and launched on Haven Supply Co's financial stack. The result? Deeper markets, better execution, and a stronger DeFi ecosystem on Tide." Tombol: "Start Building" / "Start Trading". Diikuti RODA DIGIT ANIMASI: nilai berakhiran B, K, dan M (satu nilai berakhiran B, satu berakhiran K, beberapa berakhiran M). NAMA TIM dan NILAI AKHIR PASTI roda digit TIDAK TERBACA — jangan dikarang.

### Battle-Tested Security
Judul: "Battle-Tested Security". Teks: "Audited. Bounty-protected. Fully transparent. Security isn't an afterthought. It's built in." Tautan: "Audit report" / "Bug bounty" / "Ethos / Statement".

### Closing
Headline: "Where Haven Supply Co Finance Starts". Teks: "The strongest products come from the strongest foundations." Tombol: "Start Building" / "Start Trading".

### Footer (4 kolom)
Build: "Start Building" / "Docs" / "GitHub". Trade: "Start Trading" / "HVN Token".
Resources: "Audit Report" / "Privacy Policy" / "Terms of Use" / "Bug Bounty" /
"Media Kit" / "Points Program". Community: "Discord" / "X / Twitter". TIDAK ADA
baris copyright, email, alamat, atau telepon yang tercatat.

## 8. KOMPONEN & INTERAKSI
- Banner waitlist: tombol X untuk menutup (perilaku klik X tidak diuji).
- Tombol CTA "Start Building" (biru) / "Start Trading" (putih): di hero, di "Who's
  Building", dan di closing. Destinasi tidak dibuka saat observasi.
- Roda digit: ANIMASI ROLLING (digit tertangkap mid-roll) berakhir pada nilai
  berhuruf akhir B, K, M — jangan bekukan digit acak sebagai nilai final.
- Pola dash-wave hero: dash abu-biru membentuk gelombang/ripple; latar hero canvas
  animasi bergaya order-book (tanpa video).
- Hover: Awwwards menyorot "Hover interactions" dan "Footer hover" — perilaku persis
  tidak terverifikasi.
- State: loader TIDAK tercatat. Empty/no-data, error, disabled, filter/sort/search,
  pagination — TIDAK ADA yang tercatat di situs ini.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Satu-satunya alur: navigasi
(nav → halaman hub/token; "Docs" → situs docs eksternal; banner → waitlist, tujuan
tidak dibuka). Tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
Awwwards menyorot "Mobile view", tapi tampilan tablet/mobile TIDAK TERAMATI —
jangan ditebak dari desktop.

## 11. YANG TIDAK ADA
Tidak ada harga, harga token, atau angka trading di homepage. Tidak ada form yang
teramati di homepage. Tidak ada popup, modal, atau banner cookie yang tercatat.
Tidak ada video player, audio, peta, 3D, atau embed sosial. Tidak ada pengalih
bahasa; tidak ada toggle gelap/terang (gelap saja). Tidak ada pagination, load more,
infinite scroll, filter/sort/search, keranjang/checkout, komentar, widget chat,
atau tombol "back to top" yang tercatat.

## 12. YANG BELUM PASTI
- Nama-nama tim di bawah "Who's Building On Haven Supply Co" — tidak terbaca; jangan dikarang.
- Nilai akhir pasti roda digit — tidak terbaca (hanya akhiran B, K, M yang tercatat); jangan dikarang.
- Isi halaman Builder Hub, Trader Hub, HVN Token, Points, Privacy Policy — TIDAK
  dibuka saat observasi; replika membangun halaman-halaman ini sebatas kerangka
  (header/footer sama + penanda belum terverifikasi), BUKAN isi karangan.
- Href "Start Building" / "Start Trading" dan sebagian besar href footer — tidak terverifikasi.
- Href "Audit report" / "Bug bounty" / "Ethos / Statement" — tidak terverifikasi.
- Telegram dan LinkedIn: Fase 0 mencatatnya sebagai tautan sosial, Fase 1 hanya
  mencatat Discord dan X / Twitter di kolom Community — keberadaannya di footer
  homepage tidak terverifikasi.
- Tujuan klik banner waitlist dan perilaku tombol X — tidak diuji.
- Celah hitam panjang antar section (observasi live 23 Nov 2026): spasi scroll-scrub, BUKAN kegagalan load / halaman rusak.
- Loader: observasi live 23 Nov 2026 — tidak ada preloader yang terlihat; halaman langsung masuk hero. Tag <title> persis, baris copyright footer — TIDAK tercatat.
- Radius tombol, bayangan, garis pemisah, jarak antar-section, lebar container,
  padding sisi, perilaku header saat scroll, perilaku hover dan scroll persis —
  TIDAK tercatat; replika memakai pendekatan paling dekat.
- Layout tablet/mobile — belum terverifikasi.
- Tidak ada nama font yang dipublikasikan — jangan karang nama font.

---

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

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.
- Homepage: satu halaman dengan urutan section di atas; pola dash-wave hero dibuat dengan CSS/JS (canvas); roda digit sebagai animasi rolling yang berhenti pada placeholder yang JELAS ditandai belum terverifikasi (bukan angka karangan).
- Halaman Builder Hub, Trader Hub, HVN Token, Points, Privacy Policy: bangun sebagai halaman terpisah dengan header/footer yang sama dan penanda belum terverifikasi — isi yang tidak terobservasi JANGAN dikarang.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto berhak cipta: tidak ada foto produk yang perlu disalin di situs ini; pola dash-wave dibangun ulang dengan canvas/JS.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas (Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah, tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang harus dihapus; (3) teks diparafrase, typo yang "diperbaiki", angka berubah; (4) detail kecil: spasi, tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-deepbook-v2-wip-webflow-io-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-deepbook-v2-wip-webflow-io-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-deepbook-v2-wip-webflow-io-final.md` — file ini.
4. Replika hasil build: `deepbook-v2-wip-webflow-io/index.html`, `deepbook-v2-wip-webflow-io/builder-hub.html`, `deepbook-v2-wip-webflow-io/trader-hub.html`, `deepbook-v2-wip-webflow-io/hvn-token.html`, `deepbook-v2-wip-webflow-io/points.html`, `deepbook-v2-wip-webflow-io/privacy-policy.html`.
