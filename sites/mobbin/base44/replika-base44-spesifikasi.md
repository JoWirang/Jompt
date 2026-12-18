# SPESIFIKASI REPLIKA — SyncHarbor Prime (syncharborprime.example) — layar editor AI app-builder
# URL live: https://syncharborprime.example
# Mobbin: https://syncharborprime.example
# JENIS SITUS: SaaS / web app — editor AI app-builder (layar editor di dalam aplikasi SyncHarbor Prime,
# BUKAN homepage marketing). Mobbin melabelinya "Web Set Screen".
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch homepage live). Fase 0: 22 Nov 2026,
# 21:20–21:23 WIB (browser, capture layar editor di Mobbin).
# Catatan: SEMUA nilai hex di bawah ini adalah PERKIRAAN VISUAL dari capture Fase 0, bukan nilai
# dari stylesheet SyncHarbor Prime. Tidak ada hex atau nama font yang dipublikasikan SyncHarbor Prime — catatan Tole
# menegaskan hal itu ("no hex codes or font names are published by SyncHarbor Prime itself").
# Sumber: ~/workspace/handoff-tole-98-sites/mobbin/02-base44/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/mobbin-fase-0-batch1-2026-11-22.md (Fase 0).
# PENTING — KONFLIK SUMBER: catatan Tole mendeskripsikan HOMEPAGE MARKETING SyncHarbor Prime
# (hero "Every builder needs a base", tiga kartu build-path, pricing, FAQ), sedangkan Fase 0
# menangkap LAYAR EDITOR di dalam aplikasi (changelog/chat kiri, preview toko fashion hitam
# di tengah, kanvas bertitik di kanan). Ini dua halaman yang berbeda. Spesifikasi dan build
# ini mengikuti FASE 0 (capture visual layar editor), sesuai aturan proyek. Isi homepage
# dari catatan Tole dicatat di section 12 sebagai halaman lain yang tidak dibangun pada
# pass ini — BUKAN dihilangkan karena tidak ada, melainkan karena bukan layar yang di-capture.

---

## 1. IDENTITAS
- Nama situs: SyncHarbor Prime
- URL live: https://syncharborprime.example
- Mobbin: https://syncharborprime.example
- JENIS SITUS: SaaS / web app — editor AI app-builder. Layar yang direplikasi adalah layar
  editor di dalam aplikasi: panel changelog/chat di kiri, preview aplikasi yang sedang
  dibangun di tengah, kanvas bertitik di kanan. Aplikasi yang sedang dibangun di dalam
  preview adalah sebuah toko fashion (halaman toko hitam dengan foto kaos hitam).
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:23 WIB.
- Sumber observasi: catatan Fase 1 Tole (text fetch homepage live, bukan screenshot visual);
  Fase 0 (pembukaan layar Mobbin di browser, capture desktop landscape).
- Harga/angka yang tampil di capture adalah SNAPSHOT saat observasi (22 Nov 2026), bukan
  nilai live — khususnya "30% off" dan zoom "89%".

## 2. PETA SITUS
- Arsitektur: layar ini adalah SATU LAYAR di dalam aplikasi web SyncHarbor Prime (editor), bukan
  satu halaman marketing dan bukan peta situs marketing. Yang dibangun pada pass ini:
  SATU layar editor ini saja, desktop landscape 1440×900.
- Di dalam layar, tiga area utama (kiri → kanan): (1) panel changelog/chat, (2) preview
  aplikasi yang sedang dibangun (toko fashion hitam), (3) kanvas bertitik dengan panel
  hitam dan toolbar ikon vertikal.
- Navigasi di dalam layar: top bar editor — "Preview", "Dashboard", "Edit" (lihat section 7.1).
  Apakah "Preview" / "Dashboard" / "Edit" adalah tab yang berpindah tampilan atau mode —
  TIDAK tercatat; di replika ditampilkan sebagai label/tab statis, bukan navigasi berfungsi.
- Halaman di balik login/paywall: editor SyncHarbor Prime itu sendiri ada di balik login — isi di
  balik login tidak teramati selain capture ini; tidak dibangun selain layar ini.
- Sifat konten: konten di panel kiri adalah changelog/chat DINAMIS (riwayat perubahan
  aplikasi yang dibangun, dengan stempel waktu "6 minutes ago"); preview tengah adalah
  aplikasi yang sedang dibangun (toko fashion). Tidak ada video, audio, peta, atau embed
  3D yang teramati di layar ini. Bahasa: Inggris saja seperti yang teramati — tidak
  ditemukan pemilih bahasa. Tema editor: terang (putih/abu terang); preview toko: gelap
  (hitam). Tidak ditemukan toggle terang/gelap se-situs di layar ini.
- Homepage marketing SyncHarbor Prime (https://syncharborprime.example) adalah halaman LAIN — isinya menurut
  catatan Tole dicatat di section 12; tidak dibangun pada pass ini.

## 3. PALET WARNA (semua hex = perkiraan visual dari capture Fase 0, BUKAN nilai stylesheet)
- Editor (chrome luar): putih/abu sangat terang — perkiraan visual #ffffff (latar panel),
  #f5f5f4 / #eeeeee (latar abu terang), #e5e5e5 (garis pemisah tipis).
- Teks editor: hitam/abu gelap — perkiraan visual #111111 (teks utama), #6b7280 (teks sekunder).
- Tombol "Publish": hitam solid — perkiraan visual #111111 dengan teks putih #ffffff.
- Preview toko: hitam — perkiraan visual #0a0a0a / #111111 (latar toko), teks putih
  #ffffff di atasnya.
- Dropdown "Status": latar putih — perkiraan visual #ffffff, teks hitam #111111.
- Titik status: oranye (To do) — perkiraan visual #f97316; biru (In progress) — perkiraan
  visual #3b82f6; hijau (Done) — perkiraan visual #22c55e.
- Kanvas kanan: latar abu terang bertitik — perkiraan visual #f5f5f4 dengan titik abu
  #d4d4d4; panel hitam di atasnya — perkiraan visual #111111.
- Tidak ada warna aksen merek lain yang teramati di layar ini. Tidak ada gradien yang
  teramati kecuali pada foto kaos hitam di preview (foto, bukan gradien UI).
- Peringatan: tidak ada satu pun hex di atas yang berasal dari SyncHarbor Prime atau stylesheet-nya;
  semuanya perkiraan visual dan harus diperlakukan sebagai itu.

## 4. TIPOGRAFI
- Satu keluarga sans-serif netral yang bersih di seluruh editor dan di dalam preview toko.
  Nama font TIDAK dipublikasikan SyncHarbor Prime dan TIDAK tercatat di kedua sumber — jangan
  karang nama font; replika memakai sans-serif sistem (Inter / system sans) sebagai
  pengganti netral terdekat.
- Berat font: teks UI editor regular (teramati); judul/item changelog regular–medium
  (teramati); "Publish" medium (teramati); teks di dalam preview toko — beratnya tidak
  tercatat rinci, ditampilkan regular/medium sesuai tampilannya. JANGAN dibuat extra-bold.
- Ukuran relatif: teks changelog kecil (body kecil, ~13–14px); "What would you like to
  build?" ukuran input standar (~14px); label tab bawah preview ("HATS", "TOTES",
  "APPAREL") huruf kapital kecil; "SCROLL DOWN" vertikal huruf kapital kecil.
- Alignment: panel kiri rata kiri; top bar rata kiri/kanan; tab bawah preview rata kiri;
  "SCROLL DOWN" vertikal di tepi (posisi persis — kiri atau kanan — tidak tercatat rinci,
  lihat section 12).
- Radius sudut: kecil–sedang pada panel/dropdown/tombol (teramati membulat ringan);
  tombol "Publish" membulat ringan, bukan pill penuh (perkiraan visual — lihat section 12).
  Bayangan: bayangan lembut di bawah dropdown "Status" dan panel (perkiraan visual).
  Garis pemisah: hairline tipis abu terang antar panel.

## 5. LAYOUT UMUM
- Full-bleed editor desktop landscape 1440×900: top bar tipis di atas (satu baris),
  di bawahnya tiga kolom — panel kiri (changelog/chat, ~300px), preview tengah (lebar,
  toko fashion hitam), kanvas kanan (bertitik, ~300px, dengan panel hitam dan toolbar
  ikon vertikal).
- Panel kiri dan kanvas kanan berlatar terang; preview tengah berlatar hitam dan
  mendominasi lebar layar.
- Tidak ada container terpusat dengan margin besar — editor memakai seluruh lebar viewport.
- Jarak antar-panel: pemisah hairline tipis, bukan celah lebar.

## 6. URUTAN SECTION PER HALAMAN
Satu layar editor, atas ke bawah / kiri ke kanan:
1. Top bar editor ("AS Mobbin", "Preview", "Dashboard", "Edit", "30% off", tombol
   hitam "Publish", zoom "89%")
2. Panel kiri — changelog/chat (item 2–5 terlihat; item 1 terpotong di atas)
3. Panel kiri — stempel waktu "6 minutes ago"
4. Panel kiri — "Suggestions" ("Add customer reviews", "Create collection gallerie…")
5. Panel kiri — input bawah ("What would you like to build?", "+", "Auto", "Build")
6. Preview tengah — halaman toko fashion hitam dengan foto kaos hitam
7. Preview tengah — dropdown "Status" terbuka ("Status", "To do", "In progress", "Done")
8. Preview tengah — toolbar pemformatan ("Aa", "S", "B")
9. Preview tengah — tab bawah ("HATS", "TOTES", "APPAREL") dan vertikal "SCROLL DOWN"
10. Kanvas kanan — kanvas bertitik dengan panel hitam dan toolbar ikon vertikal
- Urutan di atas mengikuti posisi visual di capture (top bar → kiri → tengah → kanan),
  bukan urutan DOM — urutan DOM tidak tercatat.

## 7. PER SECTION
### 7.1 Top bar editor
- Teks persis, kiri ke kanan (verbatim): "AS Mobbin", "Preview", "Dashboard", "Edit",
  "30% off", tombol hitam "Publish", zoom "89%".
- "AS Mobbin" — seperti tercatat di Fase 0 (kemungkinan inisial avatar "AS" + label
  "Mobbin"; pemisahan persisnya tidak tercatat — lihat section 12).
- "Preview", "Dashboard", "Edit" — label tab/mode di top bar. Mana yang aktif/terpilih
  TIDAK tercatat di Fase 0 — jangan tandai salah satu sebagai aktif tanpa dasar.
- "30% off" — teks promo di top bar (snapshot 22 Nov 2026).
- Tombol hitam "Publish" — satu-satunya tombol gelap solid di top bar.
- Zoom "89%" — indikator zoom editor di top bar.
- Tidak ada: logo SyncHarbor Prime yang terbaca di top bar, kolom pencarian, ikon keranjang/akun,
  pengalih bahasa di top bar (tidak tercatat — lihat section 12).

### 7.2 Panel kiri — changelog/chat (item 2–5)
- Panel berupa changelog/chat — daftar bernomor perubahan pada aplikasi yang dibangun.
- Item 1 di atas daftar TERPOTONG (tidak terbaca) — lihat section 12. Item 2–5 terlihat
  lengkap, verbatim:
- "2. User-select & overscroll — global user-select: none on buttons, links, nav, and images (text content stays selectable), plus overscroll-behavior-y: contain on the body to prevent webview bouncing."
- "3. Mobile bottom nav — new BottomNav component (md:hidden) with Drop / Cart / Account tabs, safe-area bottom clearance, rendered on Home, ProductDetail, and Account."
- "4. Account page — new /account route showing session data (email, name, role, user ID, join date), sign-out, and a Danger Zone with a typed DELETE verification prompt that calls the deleteAccount backend function (tested — returns the correct owner-protection error for the app owner, would succeed for regular users)."
- "5. Framer Motion transitions — AnimatePresence with useLocation keying wraps the Routes, with a PageTransition opacity-fade wrapper on every page (opacity-only to preserve position: fixed elements)."
- Teks item 2–5 disalin verbatim termasuk tanda baca, tanda hubung em-dash, dan
  istilah kode (`user-select: none`, `overscroll-behavior-y: contain`, `BottomNav`,
  `md:hidden`, `AnimatePresence`, `useLocation`, `PageTransition`, `/account`,
  `deleteAccount`). Jangan parafrase, jangan ringkas.
- Stempel waktu (verbatim): "6 minutes ago" — posisi persisnya di panel (di bawah
  daftar / di atas Suggestions) tidak tercatat rinci; ditempatkan mengikuti urutan
  tercantum Fase 0.

### 7.3 Panel kiri — Suggestions
- Label (verbatim): "Suggestions"
- Dua saran terlihat (verbatim):
  - "Add customer reviews"
  - "Create collection gallerie…" — TERPOTONG DI LAYAR ITU SENDIRI (elipsis seperti
    tercatat). Tulis apa adanya dengan elipsis; JANGAN dilengkapi menjadi "gallery".
- Apakah saran-saran ini berupa chip yang bisa diklik atau teks biasa — TIDAK tercatat;
  ditampilkan sebagai baris teks/chip statis.

### 7.4 Panel kiri — input bawah
- Placeholder/pertanyaan input (verbatim): "What would you like to build?"
- Elemen di sekitar input (verbatim): "+", "Auto", "Build".
- "Build" adalah tombol kirim di input bawah (seperti tercatat). "Auto" adalah label/
  kontrol mode di sampingnya. "+" adalah tombol tambah di sampingnya.
- Area input bawah TERPOTONG di capture (lihat section 12) — bagian bawah input tidak
  terlihat penuh.

### 7.5 Preview tengah — toko fashion hitam
- Preview tengah adalah halaman toko fashion berlatar HITAM dengan foto kaos hitam
  (foto produk: kaos hitam — detail foto selain itu tidak tercatat; foto berhak cipta,
  diganti stand-in di replika, lihat section 8 dan laporan verifikasi).
- Dropdown "Status" yang TERPILIH/terbuka menampilkan (verbatim, atas ke bawah):
  "Status", "To do" (titik oranye), "In progress" (titik biru), "Done" (titik hijau).
  "Status" adalah baris judul dropdown sekaligus label yang terpilih.
- Di bawah dropdown: toolbar pemformatan (verbatim): "Aa", "S", "B".
- Tab bawah preview (verbatim): "HATS", "TOTES", "APPAREL".
- Teks vertikal (verbatim): "SCROLL DOWN".
- Teks/nama toko, harga produk, nama produk, tombol beli/keranjang, atau teks lain di
  dalam preview toko TIDAK tercatat di Fase 0 — jangan dikarang (lihat section 12).
  Tepi kanan preview toko TERPOTONG di capture.

### 7.6 Kanvas kanan
- Sisi kanan adalah kanvas BERTITIK (dotted canvas) dengan panel HITAM dan toolbar
  IKON vertikal.
- Isi panel hitam dan ikon-ikon toolbar TIDAK tercatat rinci (tidak ada label teks
  yang terekam) — ditampilkan sebagai panel hitam kosong + toolbar ikon generik
  (bentuk saja, tanpa label karangan), lihat section 12.
- Tidak ada teks yang tercatat di area kanan selain yang di atas.

## 8. KOMPONEN & INTERAKSI
- Top bar: label/tab "Preview", "Dashboard", "Edit" — model interaksi (tab yang
  berpindah / mode) TIDAK tercatat; ditampilkan statis.
- Tombol "Publish" (hitam) — tombol; perilaku klik TIDAK tercatat (tidak diklik saat
  observasi); ditampilkan sebagai tombol statis.
- Zoom "89%" — indikator; kontrol zoom TIDAK tercatat; ditampilkan sebagai teks statis.
- Dropdown "Status" — TERBUKA di capture, menampilkan keempat baris (Status / To do /
  In progress / Done) dengan titik warna. State terpilih saat ini tidak tercatat
  selain judul "Status" di baris atas. Di replika dropdown ditampilkan dalam keadaan
  terbuka seperti di capture; perilaku buka/tutup TIDAK direplikasi sebagai interaksi
  yang berfungsi (tidak terverifikasi).
- Toolbar pemformatan "Aa", "S", "B" — tombol format teks; perilaku TIDAK tercatat;
  ditampilkan statis.
- Tab bawah "HATS", "TOTES", "APPAREL" — tab kategori toko; tab aktif TIDAK tercatat;
  ditampilkan statis, tanpa menandai salah satu sebagai aktif.
- "SCROLL DOWN" vertikal — indikator scroll; perilaku scroll TIDAK tercatat.
- Input "What would you like to build?" + "Auto" + "Build" — input prompt AI builder;
  perilaku pengiriman/generasi TIDAK teramati di capture ini (hanya tampilannya);
  ditampilkan statis.
- Suggestions ("Add customer reviews", "Create collection gallerie…") — perilaku klik
  TIDAK tercatat; ditampilkan statis.
- Foto kaos hitam: foto produk berhak cipta — replika memakai stand-in SVG/gradien
  (siluet kaos hitam di atas latar gelap) dan mencatatnya sebagai perbedaan.
- Animasi: tidak ada animasi transien yang teramati di capture ini (capture statis).
  Framer Motion yang disebut di item changelog 5 adalah isi TEKS changelog tentang
  aplikasi yang dibangun, BUKAN animasi editor yang teramati — jangan dibangun sebagai
  animasi di replika.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 9 gerakan/elemen.
Klaim Tole yang tidak terverifikasi: 6 gerakan.

Catatan batas: layar ini adalah SATU capture statis Mobbin (bukan video/situs live). Gerakan hanya bisa dinilai dari keadaan akhir yang terekam; tidak ada gerakan yang teramati berfungsi di capture ini. Jangan membangun gerakan apa pun dari tabel ini tanpa observasi ulang live.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Rotating example prompts + generation mengetik build plan | load | Input hero menampilkan contoh prompt bergilir dan mengetik rencana build | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Build-path cards lift | hover | Tiga kartu jalur build terangkat saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Feature teaser mengembang jadi inline preview | klik | Teaser fitur mengembang menampilkan preview inline saat diklik | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Pricing cards highlight | hover | Kartu pricing tersorot saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | FAQ accordion buka/tutup | klik | Accordion FAQ mengembang/mengempis dengan dukungan keyboard | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Fade-in section saat scroll | scroll | Section muncul dengan fade saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Teks scramble/glitch saat load | load | Tidak ada teks scramble/glitch yang teramati di layar ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka live site dan amati teks headline saat load |
| 8 | Loader/preloader saat layar dimuat | load | Tidak ada loader yang teramati di capture statis ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati layar saat pertama dimuat di browser |
| 9 | Dropdown "Status" membuka/menutup | klik | Dropdown tampil TERBUKA di capture; gerakan buka/tutup tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik dropdown "Status" di editor live dan amati gerakannya |
- State komponen: empty/loading/error/hover sistematis TIDAK tercatat di kedua sumber.
  Tidak ada filter/sort/search, pagination, atau load more yang teramati di layar ini.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang teramati di layar ini.
- Satu-satunya alur yang tersirat (tidak teramati berfungsi): pengguna mengetik di
  "What would you like to build?" → menekan "Build" → changelog kiri bertambah
  (item 2–5 adalah hasil build sebelumnya). Alur ini TIDAK diamati berfungsi dan
  TIDAK direplikasi sebagai alur yang berfungsi — hanya tampilannya yang dibangun.
- Tidak ada transaksi yang diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP LANDSCAPE (capture Mobbin, 1440×900 pada pass ini).
  Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile
  dari layout desktop. Item changelog 3 menyebut komponen "Mobile bottom nav
  (md:hidden)" — itu isi TEKS changelog tentang aplikasi yang dibangun, bukan
  observasi layout mobile editor; jangan dipakai sebagai dasar layout mobile replika.
- Replika memakai fallback responsif dasar (kolom menumpuk di bawah 900px) — itu
  ASUMSI, bukan hasil observasi; dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada logo SyncHarbor Prime yang terbaca / tidak ada header marketing di layar ini.
- Tidak ada hero, tidak ada tombol CTA marketing ("Build an app", "Start Building"),
  tidak ada pricing, tidak ada FAQ di layar ini — semua itu milik homepage (lihat
  section 12), BUKAN layar editor ini.
- Tidak ada kolom pencarian, keranjang, checkout, form lain, popup, modal, banner
  cookie, atau newsletter di layar ini (seperti teramati di capture).
- Tidak ada video, audio, peta, penampil 3D, atau embed di layar ini.
- Tidak ada pengalih bahasa atau toggle terang/gelap se-situs yang teramati di layar ini.
- Chrome Mobbin (tombol Save/Copy, "See similar", rail layar serupa) BUKAN bagian
  dari layar yang di-capture — JANGAN dibangun. Tidak ada teks layar yang tertutup
  "See similar" pada layar ini (berbeda dengan layar lain di batch ini).
- Catatan format lama Tole (bagian "ROBUSTNESS" / "IMPROVEMENT RECOMMENDATIONS" di
  generation prompt-nya) merekomendasikan MENAMBAH prompt input hero, proof strip,
  dan "memperbaiki" pricing — itu instruksi format audit lama untuk HOMEPAGE, bukan
  situs asli dan bukan layar ini. Aturan Moy melarang menambah/mengubah: replika
  TIDAK menambahkan elemen-elemen itu. Penyimpangan sadar dari generation prompt
  Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK SUMBER (paling penting): catatan Tole mendeskripsikan HOMEPAGE MARKETING
  SyncHarbor Prime (text fetch live homepage 22 Nov 2026), sedangkan Fase 0 menangkap LAYAR
  EDITOR di dalam aplikasi. Build mengikuti Fase 0. Isi homepage menurut Tole —
  TIDAK dibangun pada pass ini, dicatat di sini apa adanya:
  - Hero: "Every builder needs a base" — "Build your own apps, websites, products and AI agents on SyncHarbor Prime using your own words. Get ahead — and make sure it stays that way."
  - "What will you build?": "Whatever you're imagining, you can use vibe coding to build it on SyncHarbor Prime." Tiga kartu: "Apps" — "Turn any idea into a fully functional app — with backend, auth, payments, and hosting already built in. No setup, no engineers, no waiting." (CTA "Build an app"); "Websites" — "Build a website for any need. AI-generated design, custom domain, built-in SEO tools — ready to go live from day one." (CTA "Build a website"); "AI agents" — "Create a 24/7 agent that connects to your tools, takes real action, and works while you sleep. No integration headaches." (CTA "Create an AI agent").
  - Empat feature teaser: "See every page at once. Leave notes, sketch ideas, and send instructions straight to AI — all on one board." / "Describe a video, get one. Add it to any page — hero sections, onboarding screens, product previews." / "Ask for design options, pick the one you want. AI shows previews before it touches anything." / "Set colors and fonts for your entire app from one place. Your entire app — updated everywhere at once."
  - Growth: "Built-in marketing tools to grow after you ship" — "SyncHarbor Prime doesn't stop when you publish your creation. You can also grow your business right from within the platform."
  - Pricing: "Choose your plan" — "Built for where you are, and where you're going." Free: "Start for free, $0 /mo", "Get access to: All core features, Built-in integrations, Authentication system, Database functionality" (CTA "Start Building"). "Paid plans from $16 /mo", "*Billed annually*" (CTA "See all plans"). "Upgrade as you go for more credits, more features, and more support." — "Unlimited number of apps, In-app code edits, Connect a domain, Free domain for 1 year". "Looking for enterprise solutions?"
  - FAQ ("Frequently Asked Questions", 12 pertanyaan — jawaban lengkap ada di prompt.md Tole; tidak disalin ulang ke sini seluruhnya): "What is SyncHarbor Prime?", "How does SyncHarbor Prime work?", "How much does it cost?", "Do I need coding experience?", "Which AI no-code platform is best to build an app?", "Can I build a complete website with SyncHarbor Prime?", "What kinds of apps can I build?", "What integrations does SyncHarbor Prime support?", "How do credits work?", "How are SyncHarbor Prime apps deployed?", "What is a Superagent?", "Is my data secure?"
  - Meta description: "Build AI-powered apps in minutes. No coding required."
  - Fakta pihak ketiga dari catatan Tole (BUKAN observasi visual, dan bukan bagian layar ini): SyncHarbor Prime didirikan Maor Shlomo (late 2024); diakuisisi Wix ~$80M pada 13 June 2025; ARR dilaporkan pihak ketiga (Nov 2026) near $250M.
  - Perlu diputuskan di pass berikutnya: apakah homepage ini direplikasi sebagai situs terpisah, atau layar editor ini memang satu-satunya target Mobbin.
- Item 1 changelog di atas daftar kiri TERPOTONG — nomor dan isinya tidak terbaca; jangan dikarang. Di replika ditandai dengan penanda.
- Saran "Create collection gallerie…" TERPOTONG DI LAYAR itu sendiri — tulis apa adanya dengan elipsis, jangan lengkapi kata "gallery".
- Area input bawah TERPOTONG di capture; tepi kanan preview toko TERPOTONG di capture — isi di area terpotong itu tidak terverifikasi.
- "AS Mobbin" di top bar: pemisahan "AS" (inisial avatar?) vs "Mobbin" tidak tercatat; posisi persis tiap elemen top bar (urutan "Preview" / "Dashboard" / "Edit", posisi "30% off" dan zoom) mengikuti urutan tercantum Fase 0, bukan pengukuran piksel.
- Tab/mode aktif di top bar ("Preview" / "Dashboard" / "Edit") TIDAK tercatat — replika tidak menandai salah satu sebagai aktif.
- Posisi persis "SCROLL DOWN" vertikal (tepi kiri atau kanan preview) TIDAK tercatat rinci.
- Nama toko, nama/harga produk, tombol beli/keranjang, dan teks lain di dalam preview toko TIDAK tercatat di Fase 0 — tidak dibangun; jangan dikarang.
- Isi panel hitam kanan dan ikon-ikon toolbar vertikal kanan TIDAK tercatat rinci (tanpa label teks) — ditampilkan sebagai panel hitam kosong + ikon generik tanpa label.
- Perilaku interaksi (dropdown Status buka/tutup, tab HATS/TOTES/APPAREL, toolbar "Aa"/"S"/"B", tombol "Publish", input "Build", Suggestions) TIDAK teramati berfungsi — ditampilkan statis.
- Perilaku header/top bar saat scroll TIDAK tercatat.
- Judul halaman (title tag), loader/preloader: tidak tercatat di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login: editor SyncHarbor Prime di balik login — selain layar ini, isinya tidak teramati, tidak dibangun.
- Konten dinamis: "6 minutes ago", "30% off", zoom "89%" adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta: foto kaos hitam di preview tidak bisa disalin mentah — replika memakai stand-in SVG/gradien, dicatat sebagai perbedaan di laporan verifikasi.
- Semua hex dan nama font: perkiraan visual / tidak dipublikasikan SyncHarbor Prime — perlakukan sebagai perkiraan, bukan nilai stylesheet.
