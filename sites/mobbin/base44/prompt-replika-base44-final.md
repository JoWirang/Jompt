# PROMPT FINAL — REPLIKA 1:1 SyncHarbor Prime (syncharborprime.example) — layar editor AI app-builder
# URL live: https://syncharborprime.example
# Mobbin: https://syncharborprime.example
# JENIS SITUS: SaaS / web app — editor AI app-builder (layar editor di dalam aplikasi,
# BUKAN homepage marketing). Mobbin melabelinya "Web Set Screen".
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:23 WIB
# Catatan: semua hex adalah PERKIRAAN VISUAL dari capture Fase 0, bukan nilai stylesheet
# SyncHarbor Prime. Tidak ada hex atau nama font yang dipublikasikan SyncHarbor Prime.
# Spesifikasi lengkap: replika-base44-spesifikasi.md. Laporan perbedaan:
# replika-base44-laporan-beda.md. Replika hasil build: SyncHarbor Prime/index.html.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.
# KONFLIK SUMBER — BACA DULU: catatan Tole mendeskripsikan HOMEPAGE MARKETING SyncHarbor Prime
# (hero "Every builder needs a base", pricing, FAQ), sedangkan Fase 0 menangkap LAYAR
# EDITOR di dalam aplikasi. Prompt final ini mereplikasi LAYAR EDITOR (mengikuti Fase 0).
# Isi homepage Tole dicatat di §12 spesifikasi sebagai halaman lain yang tidak dibangun
# pada pass ini.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang layar
editor SyncHarbor Prime (https://syncharborprime.example capture Mobbin
https://syncharborprime.example) agar SAMA
PERSIS 1:1 dengan layar aslinya — tampilan, teks, angka, warna, layout, komponen,
animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Create collection gallerie…" tetap terpotong dengan elipsis —
  JANGAN dilengkapi menjadi "gallery". "2. User-select & overscroll — global
  user-select: none on buttons, links, nav, and images (text content stays selectable),
  plus overscroll-behavior-y: contain on the body to prevent webview bouncing." tetap
  begitu, lengkap dengan istilah kodenya.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. "Create collection gallerie…" adalah potongan layar,
  bukan typo untuk diperbaiki.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "30% off" jangan jadi "25% off". "89%" jangan jadi
  "90%". "6 minutes ago" jangan jadi "5 minutes ago".
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah hero, pricing, FAQ,
  atau tombol CTA marketing ("Build an app", "Start Building") — semua itu milik
  homepage, BUKAN layar editor ini — meskipun audit/generation prompt format lama Tole
  merekomendasikannya. JANGAN bangun chrome Mobbin (tombol Save/Copy, "See similar",
  rail layar serupa) — itu bukan bagian layar yang di-capture.
- JANGAN UBAH MODEL INTERAKSI. Dropdown "Status" aslinya TERBUKA di capture — tampilkan
  terbuka, jangan dibuat dropdown tertutup yang harus diklik. Komponen yang perilakunya
  tidak terverifikasi (tab HATS/TOTES/APPAREL, toolbar "Aa"/"S"/"B", tombol "Publish",
  input "Build") ditampilkan statis — jangan dibuat interaksi berfungsi yang tidak teramati.
- JANGAN UBAH ARSITEKTUR HALAMAN. Satu layar editor tetap satu layar; jangan jadikan
  satu halaman marketing panjang, jangan tambah halaman homepage/pricing/FAQ.
- JANGAN PINDAH ELEMEN. "SCROLL DOWN" vertikal tetap di tepi preview; tab HATS/TOTES/
  APPAREL tetap di bawah preview; "6 minutes ago" tetap di panel kiri.
- JANGAN UBAH BERAT FONT. Teks UI editor regular/medium seperti teramati — jangan dibuat
  extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi transien yang teramati di capture
  ini. Framer Motion di item changelog 5 adalah ISI TEKS changelog, bukan animasi yang
  dibangun — jangan dibuat animasi.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Foto kaos hitam berhak cipta — pakai stand-in
  SVG/gradien (siluet kaos hitam di atas latar gelap), catat sebagai perbedaan.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan layar asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
SyncHarbor Prime — https://syncharborprime.example — SaaS / web app, editor AI app-builder. Layar yang
direplikasi: layar editor di dalam aplikasi (panel changelog/chat kiri, preview toko
fashion hitam tengah, kanvas bertitik kanan). Observasi: Fase 1 (Tole) 22 Nov 2026
(text fetch homepage) + Fase 0 22 Nov 2026, 21:20–21:23 WIB (browser, capture Mobbin).

## 2. PETA SITUS
SATU LAYAR editor (bukan halaman marketing). Tiga area: (1) panel changelog/chat,
(2) preview aplikasi yang dibangun (toko fashion hitam), (3) kanvas bertitik dengan
panel hitam + toolbar ikon vertikal. Top bar: "Preview", "Dashboard", "Edit".
Editor ada di balik login — selain layar ini, isinya tidak teramati. Bahasa Inggris
saja. Editor terang; preview toko gelap. Tanpa toggle terang/gelap se-situs.

## 3. PALET WARNA (semua hex = perkiraan visual dari capture, BUKAN nilai stylesheet)
Editor putih/abu terang (#ffffff panel, #f5f5f4/#eeeeee latar abu, #e5e5e5 hairline);
teks editor #111111 / sekunder #6b7280; tombol "Publish" hitam #111111 + teks putih;
preview toko hitam #0a0a0a/#111111 + teks putih; dropdown "Status" putih #ffffff;
titik status oranye #f97316 (To do), biru #3b82f6 (In progress), hijau #22c55e (Done);
kanvas kanan #f5f5f4 bertitik #d4d4d4 + panel hitam #111111. Tidak ada aksen merek lain.

## 4. TIPOGRAFI
Sans-serif netral di seluruh editor dan preview. Nama font TIDAK dipublikasikan SyncHarbor Prime —
jangan karang nama font; pakai sans-serif sistem sebagai pengganti netral. Berat
regular/medium seperti teramati (jangan extra-bold). Teks changelog kecil (~13–14px);
"SCROLL DOWN" dan tab bawah huruf kapital kecil. Radius membulat ringan; bayangan lembut
di dropdown/panel; hairline tipis antar panel.

## 5. LAYOUT UMUM
Full-bleed desktop landscape 1440×900: top bar tipis satu baris di atas; di bawahnya
tiga kolom — panel kiri ~300px, preview tengah (lebar, toko hitam), kanvas kanan ~300px.
Pemisah hairline tipis, bukan celah lebar.

## 6. URUTAN SECTION (atas ke bawah / kiri ke kanan)
Top bar → panel kiri changelog/chat (item 2–5; item 1 terpotong) → "6 minutes ago" →
"Suggestions" → input bawah → preview tengah toko fashion hitam → dropdown "Status"
terbuka → toolbar "Aa"/"S"/"B" → tab bawah + "SCROLL DOWN" → kanvas kanan bertitik
dengan panel hitam + toolbar ikon vertikal.

## 7. PER SECTION (teks verbatim)
### Top bar
"AS Mobbin", "Preview", "Dashboard", "Edit", "30% off", tombol hitam "Publish", zoom
"89%". Tab aktif TIDAK tercatat — jangan tandai salah satu sebagai aktif.

### Panel kiri — changelog/chat
Item 1 TERPOTONG (penanda, jangan dikarang). Item 2–5 verbatim:
- "2. User-select & overscroll — global user-select: none on buttons, links, nav, and images (text content stays selectable), plus overscroll-behavior-y: contain on the body to prevent webview bouncing."
- "3. Mobile bottom nav — new BottomNav component (md:hidden) with Drop / Cart / Account tabs, safe-area bottom clearance, rendered on Home, ProductDetail, and Account."
- "4. Account page — new /account route showing session data (email, name, role, user ID, join date), sign-out, and a Danger Zone with a typed DELETE verification prompt that calls the deleteAccount backend function (tested — returns the correct owner-protection error for the app owner, would succeed for regular users)."
- "5. Framer Motion transitions — AnimatePresence with useLocation keying wraps the Routes, with a PageTransition opacity-fade wrapper on every page (opacity-only to preserve position: fixed elements)."

### Panel kiri — Suggestions & input
"6 minutes ago". "Suggestions": "Add customer reviews", "Create collection gallerie…"
(terpotong DI LAYAR — jangan lengkapi). Input: "What would you like to build?", "+",
"Auto", "Build". Area input bawah TERPOTONG di capture.

### Preview tengah — toko fashion hitam
Halaman toko hitam dengan foto kaos hitam (stand-in SVG). Dropdown "Status" TERBUKA:
"Status", "To do" (titik oranye), "In progress" (titik biru), "Done" (titik hijau).
Toolbar: "Aa", "S", "B". Tab bawah: "HATS", "TOTES", "APPAREL". Vertikal:
"SCROLL DOWN". Nama toko/harga produk TIDAK tercatat — jangan dikarang. Tepi kanan
preview TERPOTONG.

### Kanvas kanan
Kanvas bertitik dengan panel hitam dan toolbar ikon vertikal. Isi panel + ikon TIDAK
tercatat rinci (tanpa label) — panel hitam kosong + ikon generik tanpa label karangan.

## 8. KOMPONEN & INTERAKSI
- Dropdown "Status": tampilkan TERBUKA seperti di capture; perilaku buka/tutup tidak
  terverifikasi — statis.
- Tab "HATS"/"TOTES"/"APPAREL", toolbar "Aa"/"S"/"B", tombol "Publish", zoom "89%",
  input "Build", Suggestions: statis (perilaku tidak teramati berfungsi).
- Foto kaos hitam: stand-in SVG (siluet kaos hitam di latar gelap).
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
- State empty/loading/error/hover sistematis TIDAK tercatat. Tidak ada filter/sort/
  search, pagination, atau load more di layar ini.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur tersirat (tidak teramati
berfungsi): ketik di "What would you like to build?" → "Build" → changelog kiri
bertambah. Tidak direplikasi sebagai alur berfungsi — hanya tampilannya.

## 10. RESPONSIF
Diamati hanya di DESKTOP LANDSCAPE. Layout tablet/mobile BELUM TERVERIFIKASI — jangan
ditebak dari desktop. ("Mobile bottom nav (md:hidden)" di item changelog 3 adalah isi
teks changelog, bukan observasi layout mobile editor.)

## 11. YANG TIDAK ADA
Tidak ada logo SyncHarbor Prime yang terbaca / header marketing; tidak ada hero, CTA marketing,
pricing, FAQ di layar ini (milik homepage — lihat §12); tidak ada kolom pencarian,
keranjang, checkout, popup, modal, banner cookie, newsletter; tidak ada video/audio/
peta/3D/embed; tidak ada pengalih bahasa atau toggle terang/gelap; tidak ada chrome
Mobbin (Save/Copy, "See similar", rail layar serupa).

## 12. YANG BELUM PASTI
- KONFLIK SUMBER: Tole = homepage marketing; Fase 0 = layar editor. Build mengikuti
  Fase 0. Isi homepage Tole (hero "Every builder needs a base", "What will you build?",
  tiga kartu Apps/Websites/AI agents, empat feature teaser, "Built-in marketing tools
  to grow after you ship", pricing "Choose your plan" free $0/mo / paid from $16/mo
  "*Billed annually*", FAQ 12 pertanyaan, meta "Build AI-powered apps in minutes.
  No coding required.") TIDAK dibangun pada pass ini — lihat spesifikasi §12 lengkap.
  Fakta pihak ketiga Tole: didirikan Maor Shlomo (late 2024); diakuisisi Wix ~$80M
  13 June 2025; ARR dilaporkan near $250M (Nov 2026).
- Item changelog 1 terpotong; "Create collection gallerie…" terpotong di layar; area
  input bawah dan tepi kanan preview terpotong.
- Tab aktif top bar, posisi persis "SCROLL DOWN", nama/harga produk toko, isi panel
  hitam kanan + ikon toolbar, perilaku interaksi — tidak tercatat / tidak terverifikasi.
- Judul halaman (title tag), loader — tidak tercatat; jangan asumsikan.
- Layout tablet/mobile belum terverifikasi. Editor di balik login — selain layar ini
  tidak teramati. "6 minutes ago", "30% off", "89%" adalah snapshot 22 Nov 2026.
- Foto kaos hitam berhak cipta — stand-in, catat sebagai perbedaan. Semua hex adalah
  perkiraan visual; nama font tidak dipublikasikan SyncHarbor Prime.

---

# INSTRUKSI BUILD
Bangun layar HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk
"menambah-nambah" di luar spesifikasi.
- SATU layar editor: SyncHarbor Prime/index.html, desktop landscape 1440×900, self-contained
  (inline CSS+JS), tanpa frame ponsel.
- Foto berhak cipta: stand-in SVG/gradien, catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan capture/situs asli berdampingan, cek section demi section. Buat laporan
perbedaan dengan format: No. | Halaman | Section | Yang di situs asli | Yang di replika |
Perbaikan yang diperlukan | Prioritas (Critical/High/Medium/Low). Urutkan dari yang
paling merusak kemiripan: (1) arsitektur salah, tipografi & pemecahan kata, model
interaksi salah; (2) elemen hilang dan elemen karangan yang harus dihapus; (3) teks
diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi, tanda baca,
posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-base44-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-base44-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-base44-final.md` — file ini.
4. Replika hasil build: `SyncHarbor Prime/index.html`.
