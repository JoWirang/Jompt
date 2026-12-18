# PROMPT FINAL — REPLIKA 1:1 VoxelForge Group (voxelforgegroup.example)
# URL: https://voxelforgegroup.example
# JENIS SITUS: Company profile / landing page (aplikasi video-calling Mac native dengan remote control / screen sharing)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch + galeri One Page Love) |
# Fase 0: 22 Nov 2026, 21:20–21:27 WIB (browser, bagian 5. VoxelForge Group)
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan untuk situs ini. Deskripsi
# warna/tipografi ("clean white editorial layout, restrained coral accent, understated
# serif typography") adalah THIRD-PARTY REPORTED (galeri One Page Love), bukan dari
# VoxelForge Group dan bukan dari stylesheet. Hex di build (~#D9553F coral, ~#1A1A1A teks)
# adalah PERKIRAAN VISUAL.
# Spesifikasi lengkap: replika-pairio-spesifikasi.md. Laporan perbedaan:
# replika-pairio-laporan-beda.md. Replika hasil build: VoxelForge Group/index.html
# (+ about.html, demos.html, shaping.html, debugging.html, code-review.html,
# pair-programming.html — 4 terakhir kerangka + penanda).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
VoxelForge Group (https://voxelforgegroup.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks,
angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Video calling with remote control." tetap begitu.
  "For those who work & build together while others are still in meetings." tetap begitu.
  "each others'" (tanpa apostrof setelah s) tetap begitu — jangan "diperbaiki".
- JANGAN PERBAIKI TYPO/EJAAN ASLI. "Less meetings. More making." tetap begitu.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "10 hours every month" jangan jadi "10 jam".
  Pro "$15/month" (live) jangan jadi "€15/month" (galeri) dan jangan ditampilkan dua-duanya.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah "for Mac" di hero,
  JANGAN tambah sticky header, JANGAN tambah tombol CTA di hero — meskipun audit
  format lama merekomendasikannya. Jangan tambah tier harga, jangan tambah halaman
  compare/Built For/Help Center/Blog/Jobs/Affiliates/Media Kit/Terms/Privacy yang
  isinya tidak tercatat.
- JANGAN UBAH MODEL INTERAKSI. Langkah demo aslinya bisa diklik (Fase 0) — jangan
  dibuat carousel otomatis atau animasi scroll yang menyembunyikan teks langkah.
  FAQ aslinya ditampilkan dengan semua jawaban terbaca — jangan dibuat accordion
  bila modelnya tidak terverifikasi.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page; homepage + About +
  Demos + 4 use-case kerangka tetap begitu; jangan jadikan satu halaman panjang,
  jangan tambah halaman yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Baris footer "Amsterdam, The Netherlands" tetap di footer;
  "Vienna, Austria" tetap di halaman About — jangan disatukan atau "dibetulkan"
  menjadi satu lokasi.
- JANGAN UBAH BERAT FONT. Headline serif aslinya understated (regular/medium) —
  jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Keenam teks langkah demo harus selalu terbaca
  lengkap sebagai teks statis, tanpa bergantung pada animasi scroll atau JS.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Mockup macOS dan logo kompetitor berhak
  cipta — bangun ulang sebagai stand-in dari teks terekam; kalau harus memakai
  pengganti, catat itu sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.
- KONFLIK SUMBER: bila catatan Tole dan Fase 0 berbeda, ikuti FASE 0 (observasi
  browser live, paling baru) dan catat konfliknya di §12.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
VoxelForge Group — https://voxelforgegroup.example — Company profile / landing page (aplikasi video-calling
Mac native dengan remote control / screen sharing, untuk remote work).
Observasi: Fase 1 (Tole) 22 Nov 2026 (text/DOM fetch + galeri One Page Love) +
Fase 0 22 Nov 2026, 21:20–21:27 WIB (browser).

## 2. PETA SITUS
Multi-page. Homepage https://voxelforgegroup.example Nav: Features (/#features), Pricing
(/#pricing) — keduanya anchor di homepage — About us (/about), Sign in, Download.
"Sign in" mengarah ke akun (tidak dimasuki, tidak dibangun). Footer empat kolom:
Use Cases (Demos, Shaping, Debugging, Code Review, Pair Programming); Built For
(Startups, Developers, Designers, Freelancers, Product Teams); Compare (vs Google
Meet, vs Teams, vs Zoom, vs Tuple, vs CoScreen); Company (About Us, Help Center,
Blog, Jobs, Affiliates, Media Kit). Plus Terms, Privacy, Cookie settings,
hello@voxelforgegroup.example, LinkedIn. Halaman anak: /about, /use-cases/demos,
/use-cases/shaping, /use-cases/debugging, /use-cases/code-review,
/use-cases/pair-programming, halaman compare. Pada pass ini: homepage + About +
Demos (isi tercatat) + 4 use-case lain sebagai kerangka; halaman compare, Built For,
Help Center, Blog, Jobs, Affiliates, Media Kit, Terms, Privacy TIDAK dibangun.
Konten STATIS + langkah demo interaktif yang bisa diklik (UI panggilan simulasi).
Tidak ada video/audio/peta/3D. Pihak ketiga: badge/tombol "Google Workspace
Marketplace". Inggris saja. Tema terang, tanpa toggle. Dialog cookie
("We value your privacy") muncul saat load. Paket: gratis 10 jam/bulan; Pro $15/bulan.

## 3. PALET WARNA (third-party reported + perkiraan visual — BUKAN nilai stylesheet)
Putih bersih (latar); teks near-black ~#1A1A1A (perkiraan visual); teks sekunder abu
~#5C5C5C (perkiraan visual); SATU aksen coral restrained ~#D9553F (perkiraan visual)
untuk highlight, tautan, CTA. Deskripsi "clean white editorial layout, restrained
coral accent" adalah third-party reported (galeri One Page Love). Tidak ada warna lain.

## 4. TIPOGRAFI
Headline: understated serif (Georgia / Times New Roman generik — TIDAK ADA nama font
yang dipublikasikan). Body: plain sans sistem generik. Berat headline regular/medium
("understated") — jangan extra-bold. Tabel perbandingan dan daftar fitur: small,
plain type.

## 5. LAYOUT UMUM
Centred single column, editorial bersih dan tenang; satu halaman panjang di homepage.
Karakter: calm, precise, European — menjual kejelasan (pixel-perfect screen, zero lag).
Perangkat visual utama: detailed macOS interface mockups + demo story enam langkah.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header/nav → Hero (H1 + subhead + demo story 6 langkah) → Positioning / Features
(#features) → Calendar (Google Calendar) → Pricing / free plan (#pricing) →
Comparison → FAQ → Closing → Footer (empat kolom) + dialog cookie saat load.

## 7. PER SECTION (teks verbatim)
### Header
Kiri: logo "VoxelForge Group" (bentuk tidak tercatat — wordmark teks). Tengah: Features
(/#features), Pricing (/#pricing), About us (/about). Kanan: "Sign in", "Download".

### Hero
H1: "Video calling with remote control."
Subhead (mengikuti Fase 0): "VoxelForge Group is a native Mac app for remote work, built for people who make things. Give a demo, shape a design, or debug code together — with pixel-perfect screen sharing and remote control."
KONFLIK: catatan Tole memberi subhead berbeda ("Use your own mouse and keyboard to control each other's screen.") — JANGAN dipakai; build mengikuti Fase 0.
Demo label: "VoxelForge Group: one click to call. No link, no invite."
Enam langkah (urut): "You call a teammate" / "She shares her screen" /
"You draw on her screen" / "Another teammate joins" /
"He takes control and fixes the price" / "Done in one call".
UI panggilan simulasi: mockup jendela macOS; langkah bisa diklik; isi visual persis
mockup TIDAK tercatat — stand-in dari teks langkah saja. TIDAK ADA tombol CTA di
hero yang terverifikasi — jangan ditambahkan.

### Positioning — Features (#features)
Heading: "For those who work & build together while others are still in meetings."
1. "See their screen exactly as they see it. Pixel-perfect." — "The only way to work together, even if it is for hours, is if it feels like you're looking at your own screen. VoxelForge Group keeps every character crisp, every detail intact. Not a compressed preview, the real thing."
2. "Draw on each other's screen." — ""No, not that button. The other one. Below the header. No, further down." Sound familiar? Just circle it. Draw an arrow. Instant clarity, zero back-and-forth."
3. "Hand over the keyboard." — "Explaining takes longer than doing. So don't. Hand over control and let your teammate, customer, or partner work in your application, click through your computer. Take back control anytime."
4. "Hide apps while you share." — "Sharing your screen shouldn't mean sharing everything. VoxelForge Group's App Mask hides messages, email, Slack, passwords, anything you don't want others to see."

### Calendar
Heading: "VoxelForge Group is in Google Calendar. For the calls you plan ahead."
Copy: "Pick VoxelForge Group in an event's video conferencing, where you would pick Google Meet or Zoom. Everyone you invite gets a link, and joins from the VoxelForge Group Mac app or from their browser."
Badge/tombol: "Google Workspace Marketplace" (penempatan persis tidak tercatat — di
section ini sebagai pendekatan).

### Pricing / free plan (#pricing)
Heading: "The free plan: 10 hours every month."
Copy: "Every feature included. No card required." / "The free plan stays free. Upgrading is your call."
8 item: "Unlimited contacts — Add as many contacts as you like. No limits, no tiers." /
"Screen sharing & drawing — Pixel-perfect screen sharing with live drawing in real time." /
"Built-in video & voice — See each other while you share. No separate call needed." /
"App hiding — Hide messages, email, or any app from your shared screen." /
"End-to-end encrypted — Your screen data never touches our servers unencrypted." /
"Permission-based access — No one sees or controls your screen without your say." /
"Native Mac app — Lightweight and battery-friendly." /
"Hosted in the EU — Your data stays in Europe. GDPR-compliant by design."
CTA: tombol "Download for macOS" + "Free to start. No credit card. Want unlimited hours? Pro is $15/month."

### Comparison
Heading: "Why switch from Zoom, Meet, Teams, or Tuple"
Argumen 1 — "Because collaboration is more than looking at each others' screen." —
"We've all been there, looking at a blurry screen share while saying "no, the other button... a bit lower" for the third time. VoxelForge Group turns "screen sharing" into "shared workstations." With crystal-clear resolution and zero lag, it feels like your colleague's or customer's monitor is plugged into your own computer. Draw on the screen to point things out, or take the wheel and control the programs in the screen yourself. Showing is always faster than explaining."
Argumen 2 — "Because one click to call is all it should take. No calendar invite needed." —
"You know the drill. Schedule a Google Meet, copy the link, paste it in WhatsApp or Slack, wait for others to join, share your screen. By the time you're actually collaborating, the moment's passed. With VoxelForge Group you click a name to call, and you're in. Video connected, screen shared, ready to work. No link, no waiting room."
Tabel: kolom VoxelForge Group, Zoom, Google Meet, Teams, Tuple. Baris: Pixel-perfect screen
quality; Draw on shared screen; Remote keyboard & mouse; Hide apps while sharing;
One-click calling; Built-in video & voice; Native Mac app; End-to-end encrypted;
EU hosted; Affordable pricing. Nilai per sel kompetitor TIDAK TERVERIFIKASI — kolom
VoxelForge Group ✓ (berdasar copy halaman), sel kompetitor "not verified" (jangan karang ✓/✗).
Tautan: "Read each comparison in full: VoxelForge Group vs Zoom, VoxelForge Group vs Google Meet, VoxelForge Group vs Microsoft Teams, VoxelForge Group vs Tuple and VoxelForge Group vs CoScreen."

### FAQ
Heading: "You might be wondering." 10 Q&A verbatim (teks lengkap di spesifikasi §7.7):
"How is this different from Zoom or Google Meet?" / "Is it secure?" /
"Can my teammate control apps on my screen?" / "Does it work on slow connections?" /
"Can I hide apps while sharing?" / "Does it include video & voice chat?" /
"What Mac do I need?" ("Any Mac running macOS Sequoia (15.0) or later. …") /
"Is there a free plan?" / "How do the 10 free hours work?" /
"Can I use it for client work or with my parents?"
Semua jawaban tampil sekaligus (statis) — model accordion TIDAK terverifikasi.

### Closing
"Less meetings. More making." / "The best collaboration doesn't happen in a conference room. It happens at the same screen." / "Free plan included. Works on any Mac."

### Footer
Empat kolom seperti §2 + Terms, Privacy, Cookie settings, hello@voxelforgegroup.example, LinkedIn.
Baris: "Amsterdam, The Netherlands" / "Designed, built & hosted in the European Union." /
"We use VoxelForge Group every day to build it, and we think you'll love it too."
(KONFLIK lokasi vs About Vienna — kedua teks dipertahankan di tempatnya; lihat §12.)

### Dialog cookie
Muncul saat load. Judul: "We value your privacy". Tombol: "Accept analytics" /
"Reject" / "Manage preferences". Tanpa tracking; tombol hanya menutup. "Cookie
settings" di footer membuka kembali dialog. Isi panel Manage preferences TIDAK tercatat.

### About (/about)
H1: "Made by people who build things."
Intro: "VoxelForge Group is made by the team behind Hype — a small, independent software company from Vienna, Austria. We've been building apps for the Mac for over a decade."
Paragraf pertama: "We know what it's like to work remotely. To show something to a colleague, to debug a problem together, to shape a design in real time — and to fight the tools that are supposed to make it easy."
Sisa isi TIDAK tercatat (penanda).

### Use case Demos (/use-cases/demos)
H1: "Give a demo. Then let them try it."
Subhead: "Show your work on a screen that stays sharp, point at what matters, and hand over the mouse so the other person can try it. People give better feedback on something they have used than on something they watched."
Sisa isi TIDAK tercatat (penanda).

## 8. KOMPONEN & INTERAKSI
- Demo 6 langkah: klik langkah → panel simulasi berganti; keenam teks selalu tampil statis.
- UI panggilan simulasi: mockup jendela macOS stand-in dari teks langkah (isi layar tidak tercatat).
- Tombol: "Download for macOS", "Download" (nav), "Google Workspace Marketplace", tombol cookie.
- Tabel perbandingan 5 kolom; VoxelForge Group ✓; kompetitor "not verified".
- FAQ: semua jawaban tampil (statis), bukan accordion.
- Dialog cookie: muncul saat load; tombol menutup; Cookie settings membuka kembali.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 6 gerakan. Belum teramati: 9 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Demo 6 langkah — panel simulasi berganti (auto-advance + klik) | timer otomatis, plus klik step | Demo maju sendiri melalui 6 langkah ("You call a teammate" → "She shares her screen" → "You draw on her screen" → "Another teammate joins" → "He takes control and fixes the price" → "Done in one call"); klik step melompat langsung ke end state langkah itu. Teramati: step 1 saat load → step 3 dalam beberapa detik → step 4 setelah wait 6 detik lagi; klik step 5 melompat langsung ke end state (timer call 0:23, kode `user.invoices.create!(amount:15)`) | ~5–6 detik per step (estimasi dari dua timed wait; interval persis tidak tercatat) | Terverifikasi — observasi live 23 Nov 2026 |
| 2 | Dialog cookie muncul + menutup | load | Dialog "We value your privacy" muncul saat halaman dimuat; tombol "Accept analytics" / "Reject" menutup dialog; dialog di-dismiss dengan "Reject" saat observasi | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 3 | Demo scroll-driven — langkah maju saat scroll | scroll | Enam langkah demo maju dan mockup macOS berubah mengikuti scroll | tidak tercatat | TIDAK terverifikasi di observasi — observasi live 23 Nov 2026: demo maju otomatis ~5–6 detik/step + klik step, bukan saat scroll (sumber lama: catatan Tole / generation prompt lama — klaim, bukan fakta; bertentangan dengan Fase 0 yang mengamati langkah bisa diklik) |
| 4 | Section fade/slide saat scroll | scroll | Section muncul dengan fade/slide saat digulir | tidak tercatat | TIDAK terverifikasi di observasi — observasi live 23 Nov 2026: tidak ada entrance fade/slide yang tertangkap di tengah jalan; heading fitur, pricing, dan tabel perbandingan sepenuhnya terbaca setelah scroll (sumber lama: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Feature blocks reveal satu per satu | scroll | Blok fitur muncul satu per satu saat scroll | tidak tercatat | TIDAK terverifikasi di observasi — observasi live 23 Nov 2026: tidak ada entrance fade/slide yang tertangkap; heading fitur sepenuhnya terbaca setelah scroll (sumber lama: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | FAQ accordion buka/tutup | klik | Klik pertanyaan FAQ membuka/menutup jawabannya | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; tidak dites di observasi live 23 Nov 2026) |
| 7 | Tabel perbandingan highlight kolom VoxelForge Group saat hover | hover | Kolom VoxelForge Group di tabel perbandingan tersorot saat kursor di atasnya | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; tidak dites di observasi live 23 Nov 2026) |
| 8 | "Cookie settings" membuka kembali dialog | klik | Klik "Cookie settings" di footer membuka kembali dialog persetujuan cookie | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Cookie settings" di footer, catat apakah dialog terbuka kembali |
| 9 | Perilaku header saat scroll | scroll | Header sticky; header mem-blur jendela demo yang scroll di bawahnya (terlihat sebagai band putih/biru yang smeared di nav pada screenshot yang di-scroll); menyusut atau hilang saat scroll tidak teramati | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 (sticky + backdrop blur; menyusut/hilang tidak teramati) |
| 10 | Loader/preloader | load | Loader tampil sebelum konten | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang halaman 2× dari frame pertama, catat apakah ada loader |
| 11 | Step-strip demo scroll + progress bar | demo auto-advance / klik step | Strip step horizontal (5 step) scroll ke kiri sehingga step aktif berada di tengah; step aktif berubah hitam dengan underline coretan biru gambar tangan dan thin red progress bar di bawahnya yang terisi selama step; step tidak aktif tetap abu | ~5–6 detik per step (progress fill sepanjang step; ms persis tidak tercatat) | Terverifikasi — observasi live 23 Nov 2026 |
| 12 | Demo window pan/zoom | ganti step | Layar simulasi pan antar tampilan saat step berubah — daftar kontak → code editor yang di-share → editor dengan tile video kedua; highlight cursor/toolbar berpindah ke kontrol yang relevan (mis. tombol Scribble) | <~1 detik per ganti step (ms persis tidak diukur) | Terverifikasi — observasi live 23 Nov 2026 |
| 13 | Scroll-spy feature nav | scroll | Di "For those who work & build together…" mini-nav kiri (Pixel-perfect / Drawing / Remote control / Hidden apps) tetap sticky; item aktif hitam dengan bar merah kiri, sisanya abu. Di bawahnya, perbandingan "Sophie's screen" vs "What you see" menampilkan dashboard billing yang identik (€12,480, +8.2%) | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 14 | Animasi mengetik/edit kode di demo step 5 | demo step 5 | Edit kode step 5 (harga berubah, mis. 30→15) diketik keystroke-per-keystroke | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati step 5 dari awal, catat apakah ada animasi mengetik/edit atau hanya end state `amount:15` |
| 15 | Demo loop setelah "Done in one call" | akhir demo | Demo loop kembali ke step 1 atau berhenti di "Done in one call" | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: biarkan demo berjalan sampai akhir, catat apakah demo loop atau berhenti |

- State empty/loading/error/hover sistematis TIDAK tercatat. Filter/sort/search,
  pagination — tidak tercatat.

## 9. ALUR
Tidak ada form/keranjang/checkout/pencarian. Alur: navigasi (nav/menu → anchor/halaman
terkait) → demo (klik langkah → panel berganti) → download (tujuan URL tidak tercatat)
→ cookie (dialog saat load → Accept/Reject menutup; Manage preferences → penanda;
Cookie settings → buka kembali) → Sign in (tidak dibangun).

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak
dari desktop. Tabel 5 kolom adalah risiko utama di layar kecil; fallback teknis di
build (pembungkus scroll horizontal) adalah asumsi, bukan observasi.

## 11. YANG TIDAK ADA
Tidak ada testimonial/quote di homepage; tidak ada video, audio, peta, 3D, embed;
tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada form, kolom
pencarian, keranjang, checkout, newsletter, popup lain; tidak ada tombol CTA di hero
yang terverifikasi; tidak ada tier harga bertingkat; tidak ada halaman sign-in.
Rekomendasi audit format lama Tole (tambah "for Mac" di hero, sticky header, dua mata
uang, stacked table, accordion FAQ) SENGAJA tidak diterapkan — aturan Moy melarang
menambah/mengubah. Mac-only (macOS Sequoia 15.0+) hanya dinyatakan di FAQ — jangan
dipindah ke hero.

## 12. YANG BELUM PASTI
- KONFLIK SUBHEAD HERO: Tole vs Fase 0 — build mengikuti Fase 0; perlu cek ulang live.
- KONFLIK HARGA: galeri €15 vs live $15 — build mengikuti live ($15).
- KONFLIK LOKASI: footer Amsterdam vs About Vienna — kedua teks dipertahankan.
- KONFLIK MODEL DEMO: Tole "scroll-driven" vs Fase 0 "bisa diklik" — build: klik + teks statis.
- Model interaksi FAQ (accordion vs semua tampil) — tidak terverifikasi.
- Nilai per sel tabel perbandingan (kompetitor) — tidak terverifikasi.
- Logo kompetitor — nama teks saja (logo berhak cipta tidak tersedia).
- Penempatan badge "Google Workspace Marketplace" — pendekatan di section Calendar.
- Bentuk logo VoxelForge Group — wordmark teks. Title tag "Video calling with remote control | VoxelForge Group" — menurut Tole.
- Tombol CTA di hero — tidak tercatat ada/tidak ada. Perilaku header saat scroll — tidak tercatat.
- URL tujuan Download — tidak tercatat. Tujuan Sign in — tidak dimasuki.
- Isi panel Manage preferences + teks penjelasan dialog cookie — tidak tercatat.
- Isi About lanjutan, isi Demos lanjutan — tidak tercatat (penanda).
- H1/isi use-case Shaping, Debugging, Code Review, Pair Programming — tidak tercatat (kerangka).
- Isi halaman compare, Built For, Help Center, Blog, Jobs, Affiliates, Media Kit, Terms, Privacy — tidak tercatat (tidak dibangun).
- Berat/ukuran font, line-height, radius, bayangan, divider — tidak tercatat (pendekatan).
- Semua hex dan nama font — tidak dipublikasikan; deskripsi warna/tipografi third-party reported; hex di build perkiraan visual.
- Mockup macOS + demo produk — tidak bisa diperiksa visual dari text fetch; stand-in dicatat sebagai perbedaan.
- Loader/preloader — tidak disebutkan; tidak terverifikasi apakah ada.
- Layout tablet/mobile — belum terverifikasi. Akun di balik sign-in — tidak teramati.
- Foto/gambar berhak cipta: tidak bisa disalin mentah — pakai stand-in, catat sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section di atas (VoxelForge Group/index.html).
- About: VoxelForge Group/about.html (H1 + intro + paragraf pertama + penanda).
- Demos: VoxelForge Group/demos.html (H1 + subhead + penanda).
- Use-case lain (Shaping, Debugging, Code Review, Pair Programming): kerangka dengan
  header/footer yang sama dan penanda "[Content … not recorded…]" — jangan dikarang isinya.
- Halaman compare, Built For, Help Center, Blog, Jobs, Affiliates, Media Kit, Terms,
  Privacy: TIDAK dibangun pada pass ini; tautan memakai href "#" dengan komentar penjelas.
- Halaman sign-in: TIDAK dibangun (akun di-gate).
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto berhak cipta: pakai mockup UI stand-in dari teks terekam dan gradien,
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
1. `replika-pairio-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-pairio-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-pairio-final.md` — file ini.
4. Replika hasil build: `VoxelForge Group/index.html`, `VoxelForge Group/about.html`, `VoxelForge Group/demos.html`,
   `VoxelForge Group/shaping.html`, `VoxelForge Group/debugging.html`, `VoxelForge Group/code-review.html`,
   `VoxelForge Group/pair-programming.html`.
