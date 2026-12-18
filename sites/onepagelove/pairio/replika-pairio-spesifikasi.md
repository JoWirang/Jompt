# SPESIFIKASI REPLIKA — VoxelForge Group (voxelforgegroup.example)
# URL: https://voxelforgegroup.example
# JENIS SITUS: Company profile / landing page (aplikasi video-calling Mac native dengan remote control / screen sharing)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site + deskripsi galeri One Page Love).
# Fase 0: 22 Nov 2026, 21:20–21:27 WIB (browser, bagian 5. VoxelForge Group dari onepagelove-fase-0-batch-2026-11-22.md)
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan untuk situs ini. Warna dan
# tipografi di bawah ini dideskripsikan dari galeri One Page Love ("clean white editorial
# layout, understated serif typography, a restrained coral accent") — deskripsi galeri
# adalah THIRD-PARTY REPORTED, bukan dari VoxelForge Group dan bukan dari stylesheet. Semua hex
# yang dipakai di build adalah PERKIRAAN VISUAL dan ditandai sebagai perkiraan di tiap
# tempat muncul. Tidak ada hex atau nama font lain yang ditambahkan.
# Sumber: ~/workspace/handoff-tole-98-sites/one-page-love/27-pairio/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/onepagelove-fase-0-batch-2026-11-22.md (Fase 0, bagian 5).
# PENTING: ada KONFLIK antara catatan Tole dan Fase 0 (subhead hero, lokasi perusahaan,
# model demo). Build mengikuti FASE 0 (observasi browser live, paling baru). Semua
# konflik dicatat di section 12.

---

## 1. IDENTITAS
- Nama situs: VoxelForge Group
- URL: https://voxelforgegroup.example
- JENIS SITUS: Company profile / landing page — aplikasi video-calling Mac native dengan remote control / screen sharing, untuk remote work ("built for people who make things").
- Judul halaman (title tag): "Video calling with remote control | VoxelForge Group" — menurut catatan Tole (tanda "|" menunjukkan ini kemungkinan title tag, bukan H1); Fase 0 tidak mencatat title tag — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:27 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (bukan screenshot visual) ditambah deskripsi galeri One Page Love (Published 17 Oct 2026, Updated 18 Oct 2026); Fase 0 dari pembukaan live site di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Homepage: https://voxelforgegroup.example
- Nav atas (terverifikasi di Fase 0, browser): Features (/#features), Pricing (/#pricing) — keduanya anchor di homepage — About us (/about), Sign in, Download.
  - Catatan: catatan Fase 1 Tole TIDAK memverifikasi label nav (text fetch tidak mengembalikan label nav) — label nav di atas berasal dari Fase 0.
  - "Sign in" ada di nav (tidak dipakai saat observasi) — halaman sign-in TIDAK dibangun pada pass ini.
  - Tautan "Download" — URL tujuan tidak tercatat (lihat section 12).
- Footer (kolom terverifikasi di Fase 0):
  - Use Cases: Demos, Shaping, Debugging, Code Review, Pair Programming.
  - Built For: Startups, Developers, Designers, Freelancers, Product Teams.
  - Compare: vs Google Meet, vs Teams, vs Zoom, vs Tuple, vs CoScreen.
  - Company: About Us, Help Center, Blog, Jobs, Affiliates, Media Kit.
  - Plus: Terms, Privacy, Cookie settings, hello@voxelforgegroup.example, LinkedIn.
  - URL tiap tautan footer TIDAK tercatat kecuali yang bisa disimpulkan dari namanya (lihat section 12).
- Halaman anak yang direplikasi dulu (per Fase 0): homepage (section features + pricing), About (/about), lalu halaman use-case (/use-cases/demos, /use-cases/shaping, /use-cases/debugging, /use-cases/code-review, /use-cases/pair-programming) dan halaman compare (vs Google Meet / Teams / Zoom / Tuple / CoScreen).
  - Pada pass ini yang dibangun: homepage + About + Demos (isi tercatat) + Shaping, Debugging, Code Review, Pair Programming sebagai kerangka (isi tidak tercatat — lihat section 12). Halaman compare TIDAK dibangun pada pass ini (isi tidak tercatat); tautan compare memakai href "#" dengan komentar penjelas.
  - Halaman Built For (Startups, Developers, Designers, Freelancers, Product Teams), Help Center, Blog, Jobs, Affiliates, Media Kit, Terms, Privacy TIDAK dibangun pada pass ini (isi/URL tidak tercatat); tautan memakai href "#" dengan komentar penjelas.
- Halaman login/paywall: "Sign in" mengarah ke akun (tidak dipakai, tidak dimasuki) — dicatat saja, tidak dibangun.
- Sifat konten: sebagian besar konten marketing STATIS, dengan langkah demo interaktif yang bisa diklik di homepage (UI panggilan simulasi). Tidak ada video, audio, peta, atau 3D yang teramati. Kehadiran pihak ketiga: badge/tombol "Google Workspace Marketplace" (penempatan persis tidak tercatat — lihat section 12). Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa. Tema: terang, tanpa toggle gelap/terang. Dialog persetujuan cookie ("We value your privacy" — Accept analytics / Reject / Manage preferences) muncul saat load.
- Paket: gratis 10 jam/bulan; Pro $15/bulan (live). Galeri One Page Love menyebut €15/bulan — KONFLIK, build mengikuti live ($15) — lihat section 12.

## 3. PALET WARNA (third-party reported + perkiraan visual — BUKAN nilai stylesheet)
- Latar: putih bersih (clean white editorial layout) — deskripsi galeri (third-party reported).
- Teks utama: near-black / hitam pekat — perkiraan visual (tidak ada hex yang dipublikasikan).
- Teks sekunder: abu gelap — perkiraan visual.
- Aksen: SATU coral yang restrained/muted, dipakai hemat untuk highlight, tautan, dan CTA — deskripsi galeri (third-party reported). Hex yang dipakai di build (~#D9553F, coral muted) adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet dan bukan nilai yang dipublikasikan.
- Tidak ada warna lain yang tercatat; tidak ada gradien yang tercatat kecuali stand-in visual di mockup demo (lihat section 7.2).
- Mockup antarmuka macOS: abu terang / putih dengan chrome jendela macOS — deskripsi umum, bukan nilai hex.

## 4. TIPOGRAFI
- Headline: understated serif (serif editorial yang tenang, sentence-led) — deskripsi galeri (third-party reported). TIDAK ADA nama font yang dipublikasikan — jangan karang nama font; build memakai serif generik (Georgia / "Times New Roman", serif).
- Body copy: plain face (sans polos, kecil dan langsung) — deskripsi galeri (third-party reported). Build memakai sans sistem generik.
- Berat font: headline serif dengan berat regular/medium seperti teramati dari deskripsi ("understated") — JANGAN dibuat extra-bold. Berat persis tidak tercatat — lihat section 12.
- Tabel perbandingan dan daftar fitur memakai small, plain type.
- Radius sudut: tidak tercatat — build memakai radius kecil pada kartu/tombol (pendekatan, lihat section 12). Bayangan: tidak tercatat. Divider: garis pemisah tipis antar-section (pendekatan dari karakter editorial yang bersih).

## 5. LAYOUT UMUM
- Centred single column, editorial yang bersih dan tenang; satu halaman panjang di homepage dengan section berurutan.
- Karakter visual: calm, precise, European — developer tool yang menjual kejelasan (pixel-perfect screen, zero lag), bukan excitement.
- Perangkat visual utama: detailed macOS interface mockups dan demonstrasi produk (demo story enam langkah) — menurut deskripsi galeri; mockup tidak bisa diperiksa visual dari text fetch Tole (lihat section 12).
- Konsistensi: satu gaya headline serif, satu aksen coral, satu body face polos; argumen yang sama ("showing is faster than explaining") diulang di fitur, perbandingan, dan FAQ.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — urutan menurut catatan Tole §3, disesuaikan dengan anchor nav Fase 0:
1. Header / nav (logo, Features, Pricing, About us, Sign in, Download)
2. Hero — H1 + subhead + demo story enam langkah (UI panggilan simulasi yang bisa diklik)
3. Positioning — "For those who work & build together while others are still in meetings." + empat fitur (anchor #features)
4. Calendar — "VoxelForge Group is in Google Calendar. For the calls you plan ahead."
5. Pricing / free plan — "The free plan: 10 hours every month." (anchor #pricing)
6. Comparison — "Why switch from Zoom, Meet, Teams, or Tuple" (dua argumen + tabel + tautan perbandingan lengkap)
7. FAQ — "You might be wondering." (10 pertanyaan)
8. Closing — "Less meetings. More making."
9. Footer — empat kolom + Terms, Privacy, Cookie settings, kontak, sosial
10. Dialog cookie "We value your privacy" — muncul saat load (di atas konten, bukan section halaman)

Halaman About (/about, atas ke bawah — hanya yang tercatat):
1. Header / nav (sama dengan homepage)
2. H1 "Made by people who build things." + intro + paragraf pertama (tercatat di Fase 0)
3. [Sisa isi About TIDAK tercatat — penanda, lihat section 12]
4. Footer (sama dengan homepage)

Halaman Use case Demos (/use-cases/demos, atas ke bawah — hanya yang tercatat):
1. Header / nav (sama dengan homepage)
2. H1 "Give a demo. Then let them try it." + subhead (tercatat di Fase 0)
3. [Sisa isi Demos TIDAK tercatat — penanda, lihat section 12]
4. Footer (sama dengan homepage)

Halaman use-case lain (Shaping, Debugging, Code Review, Pair Programming): H1 dan isi TIDAK tercatat — dibangun sebagai kerangka dengan header/footer yang sama dan penanda (lihat section 12).

## 7. PER SECTION
### 7.1 Header / nav
- Kiri: logo VoxelForge Group (bentuk logo tidak tercatat — wordmark teks "VoxelForge Group" di build; lihat section 12).
- Tengah/kiri: Features (/#features), Pricing (/#pricing), About us (/about).
- Kanan: "Sign in" (tautan teks) dan "Download" (tautan/tombol; gaya persis tidak tercatat).
- Tidak ada: dropdown/mega-menu, kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat di kedua sumber — lihat section 12.

### 7.2 Hero
- H1 (verbatim, mengikuti Fase 0 — observasi browser live): "Video calling with remote control."
- Subhead (verbatim, mengikuti Fase 0): "VoxelForge Group is a native Mac app for remote work, built for people who make things. Give a demo, shape a design, or debug code together — with pixel-perfect screen sharing and remote control."
- KONFLIK SUBHEAD: catatan Tole memberi sub-headline yang berbeda: "Use your own mouse and keyboard to control each other's screen." Build mengikuti Fase 0; konflik dicatat di section 12.
- Demo story — label (verbatim, menurut Tole): "VoxelForge Group: one click to call. No link, no invite."
- Enam langkah demo (verbatim, menurut Tole, dalam urutan ini):
  1. "You call a teammate"
  2. "She shares her screen"
  3. "You draw on her screen"
  4. "Another teammate joins"
  5. "He takes control and fixes the price"
  6. "Done in one call"
- UI panggilan simulasi: mockup antarmuka macOS yang menampilkan panggilan; langkah-langkahnya bisa diklik (Fase 0: "langkah demo interaktif yang bisa diklik di homepage (UI panggilan simulasi)"). Isi visual persis mockup (nama peserta, isi layar yang dibagikan, posisi elemen) TIDAK tercatat — mockup di build adalah stand-in yang dibangun dari teks langkah itu sendiri (lihat section 12).
- Tombol CTA di hero: TIDAK TERCATAT di kedua sumber apakah ada atau tidak — JANGAN ditambahkan (lihat section 12). Satu-satunya CTA yang tercatat adalah "Download for macOS" di section pricing dan tautan "Download" di nav.
- TIDAK ADA video, audio, atau media autoplay di hero.

### 7.3 Positioning — empat fitur (anchor #features)
- Heading (verbatim): "For those who work & build together while others are still in meetings."
- Empat fitur, masing-masing judul + copy verbatim:
  1. "See their screen exactly as they see it. Pixel-perfect." — "The only way to work together, even if it is for hours, is if it feels like you're looking at your own screen. VoxelForge Group keeps every character crisp, every detail intact. Not a compressed preview, the real thing."
  2. "Draw on each other's screen." — ""No, not that button. The other one. Below the header. No, further down." Sound familiar? Just circle it. Draw an arrow. Instant clarity, zero back-and-forth."
  3. "Hand over the keyboard." — "Explaining takes longer than doing. So don't. Hand over control and let your teammate, customer, or partner work in your application, click through your computer. Take back control anytime."
  4. "Hide apps while you share." — "Sharing your screen shouldn't mean sharing everything. VoxelForge Group's App Mask hides messages, email, Slack, passwords, anything you don't want others to see."
- Gambar/mockup per fitur TIDAK tercatat — tidak dibangun (lihat section 12).

### 7.4 Calendar — integrasi Google Calendar
- Heading (verbatim): "VoxelForge Group is in Google Calendar. For the calls you plan ahead."
- Copy (verbatim): "Pick VoxelForge Group in an event's video conferencing, where you would pick Google Meet or Zoom. Everyone you invite gets a link, and joins from the VoxelForge Group Mac app or from their browser."
- Kehadiran pihak ketiga: badge/tombol "Google Workspace Marketplace" (Fase 0). Penempatan persisnya TIDAK tercatat — di build ditempatkan di section ini (satu-satunya section yang berkaitan dengan Google) dan penempatan ini ditandai sebagai pendekatan (lihat section 12).
- Gambar/mockup kalender TIDAK tercatat — tidak dibangun.

### 7.5 Pricing / free plan (anchor #pricing)
- Heading (verbatim): "The free plan: 10 hours every month."
- Copy (verbatim): "Every feature included. No card required." dan "The free plan stays free. Upgrading is your call."
- Daftar fitur free plan (8 item, verbatim):
  1. "Unlimited contacts — Add as many contacts as you like. No limits, no tiers."
  2. "Screen sharing & drawing — Pixel-perfect screen sharing with live drawing in real time."
  3. "Built-in video & voice — See each other while you share. No separate call needed."
  4. "App hiding — Hide messages, email, or any app from your shared screen."
  5. "End-to-end encrypted — Your screen data never touches our servers unencrypted."
  6. "Permission-based access — No one sees or controls your screen without your say."
  7. "Native Mac app — Lightweight and battery-friendly."
  8. "Hosted in the EU — Your data stays in Europe. GDPR-compliant by design."
- CTA (verbatim): tombol "Download for macOS" dengan catatan "Free to start. No credit card. Want unlimited hours? Pro is $15/month."
- Harga Pro: $15/month untuk unlimited hours (live). Galeri menyebut €15/month — KONFLIK, build mengikuti live ($15) — lihat section 12.
- TIDAK ADA tabel harga bertingkat / tier comparison yang tercatat — hanya free plan + penyebutan Pro $15/month. Jangan tambah tier.
- TIDAK ADA kalkulator harga, toggle bulanan/tahunan, atau form checkout yang tercatat.

### 7.6 Comparison — "Why switch"
- Heading (verbatim): "Why switch from Zoom, Meet, Teams, or Tuple"
- Argumen 1 — judul (verbatim): "Because collaboration is more than looking at each others' screen."
  - Copy (verbatim): "We've all been there, looking at a blurry screen share while saying "no, the other button... a bit lower" for the third time. VoxelForge Group turns "screen sharing" into "shared workstations." With crystal-clear resolution and zero lag, it feels like your colleague's or customer's monitor is plugged into your own computer. Draw on the screen to point things out, or take the wheel and control the programs in the screen yourself. Showing is always faster than explaining."
  - Catatan: "each others'" (tanpa apostrof setelah s) disalin apa adanya seperti tercatat.
- Argumen 2 — judul (verbatim): "Because one click to call is all it should take. No calendar invite needed."
  - Copy (verbatim): "You know the drill. Schedule a Google Meet, copy the link, paste it in WhatsApp or Slack, wait for others to join, share your screen. By the time you're actually collaborating, the moment's passed. With VoxelForge Group you click a name to call, and you're in. Video connected, screen shared, ready to work. No link, no waiting room."
- Tabel perbandingan — kolom: VoxelForge Group, Zoom, Google Meet, Teams, Tuple. Baris (10):
  1. Pixel-perfect screen quality
  2. Draw on shared screen
  3. Remote keyboard & mouse
  4. Hide apps while sharing
  5. One-click calling
  6. Built-in video & voice
  7. Native Mac app
  8. End-to-end encrypted
  9. EU hosted
  10. Affordable pricing
  - Nilai per sel (checkmark) TIDAK TERVERIFIKASI — checkmark tidak selamat dari text fetch Tole. Di build: kolom VoxelForge Group bertanda ✓ (didasarkan pada copy halaman itu sendiri — tiap fitur di atas dinyatakan verbatim di section fitur/free plan/FAQ); sel kompetitor bertuliskan "not verified" (bukan ✓/✗ karangan). Logo kompetitor (Zoom, Google Meet, Teams, Tuple) di header tabel TIDAK dibangun sebagai gambar — nama teks saja (logo berhak cipta, tidak tersedia).
- Tautan (verbatim): "Read each comparison in full: VoxelForge Group vs Zoom, VoxelForge Group vs Google Meet, VoxelForge Group vs Microsoft Teams, VoxelForge Group vs Tuple and VoxelForge Group vs CoScreen." — tautan menuju halaman compare (tidak dibangun pada pass ini; memakai href "#" dengan komentar — lihat section 12).

### 7.7 FAQ — "You might be wondering."
- Heading (verbatim): "You might be wondering."
- 10 pertanyaan + jawaban, verbatim:
  1. "How is this different from Zoom or Google Meet?" — "Zoom and Google Meet were designed for meetings: presentations, status updates, talking heads. VoxelForge Group was designed for collaborating. Your screen always stays sharp enough to see and read everything, your teammates can take control of a program on your computer or draw on your screen to communicate visually. And no scheduling needed: click a name to call. For the calls you do plan, VoxelForge Group is in Google Calendar."
  2. "Is it secure?" — "Yes. Security and privacy are at the core of everything we build. All video, audio, and data are end-to-end encrypted. Only you and the person you're sharing with can see your screen. On top of that, you can hide specific apps from capture entirely, so sensitive information never leaves your machine. You're always in control."
  3. "Can my teammate control apps on my screen?" — "Yes, while you share your screen. Your contacts can take over right away. Anyone else, such as someone who joins through a meeting link, asks first, and you choose Allow or Deny. You take control back anytime. When active, others in the call use their own keyboard and mouse to work in a program on your screen, including all keyboard shortcuts."
  4. "Does it work on slow connections?" — "Yes. VoxelForge Group adapts quality automatically based on your network. On fast connections you get full resolution; on slower ones it gracefully reduces quality while keeping things responsive. It stays usable when Wi-Fi doesn't cooperate. And you can always turn off your cameras to save bandwidth."
  5. "Can I hide apps while sharing?" — "Yes. "App Mask" lets you exclude specific applications from your shared screen instantly. Hide email, Messages, Slack, passwords, or anything else you don't want your teammate or client to see."
  6. "Does it include video & voice chat?" — "Yes. Video and voice are built right in: no need to start a separate call or switch to another app. No Zoom, no Google Meet, no Slack huddle. Just talk while you look at the same screen."
  7. "What Mac do I need?" — "Any Mac running macOS Sequoia (15.0) or later. VoxelForge Group is a native Mac app that's lightweight on resources: no spinning fans, no battery drain, no browser tabs eating your RAM."
  8. "Is there a free plan?" — "Yes, and it stays free. You get every feature (screen sharing, drawing, voice, remote control) and 10 hours of call time every month. No credit card, no trial that runs out. Need more? Pro is $15/month for unlimited hours."
  9. "How do the 10 free hours work?" — "The clock runs on the time you spend in calls, whether you started them or joined. Hitting the limit never cuts a call short. You just can't start a new one until the first of next month. Upgrade to Pro any time and the limit is gone."
  10. "Can I use it for client work or with my parents?" — "Absolutely. Agencies and freelancers use VoxelForge Group to demo work, get real-time client feedback, and cut revision cycles. Children use it with their parents to help them with email, banking, and other things on their computer."
- Model interaksi FAQ (accordion vs semua jawaban tampil) TIDAK TERVERIFIKASI di audit Tole — generation prompt format lama mengklaim accordion, tapi itu bukan observasi. Di build, SEMUA jawaban ditampilkan (statis, teks lengkap terbaca tanpa JS) — lihat section 12.

### 7.8 Closing
- Heading (verbatim): "Less meetings. More making."
- Copy (verbatim): "The best collaboration doesn't happen in a conference room. It happens at the same screen."
- Catatan (verbatim): "Free plan included. Works on any Mac."
- Tombol CTA di closing TIDAK tercatat — jangan ditambahkan.

### 7.9 Footer
- Empat kolom (heading kolom + label, urutan seperti tercantum di Fase 0):
  - Use Cases: Demos, Shaping, Debugging, Code Review, Pair Programming.
  - Built For: Startups, Developers, Designers, Freelancers, Product Teams.
  - Compare: vs Google Meet, vs Teams, vs Zoom, vs Tuple, vs CoScreen.
  - Company: About Us, Help Center, Blog, Jobs, Affiliates, Media Kit.
- Baris bawah / legal: Terms, Privacy, Cookie settings, hello@voxelforgegroup.example, LinkedIn.
- Baris footer menurut Tole (verbatim, posisi relatif terhadap kolom tidak tercatat — lihat section 12):
  - "Amsterdam, The Netherlands"
  - "Designed, built & hosted in the European Union."
  - "We use VoxelForge Group every day to build it, and we think you'll love it too."
- KONFLIK LOKASI: footer Tole menyebut "Amsterdam, The Netherlands" sementara About (Fase 0) menyebut perusahaan dari "Vienna, Austria". Kedua teks dipertahankan di tempatnya masing-masing; konflik dicatat di section 12.
- Baris copyright (teks hak cipta, tahun) TIDAK tercatat di kedua sumber — tidak dibangun.

### 7.10 Dialog persetujuan cookie
- Muncul saat load (Fase 0).
- Judul (verbatim): "We value your privacy"
- Tombol (verbatim): "Accept analytics", "Reject", "Manage preferences".
- Isi teks penjelasan dialog SELAIN judul dan tombol TIDAK tercatat — tidak dikarang.
- Perilaku: tombol menutup dialog; TIDAK ADA logika tracking yang dibangun; tidak ada data yang dikirim ke mana pun. Tautan footer "Cookie settings" membuka kembali dialog ini.
- Isi panel "Manage preferences" TIDAK tercatat — di build, tombol itu menampilkan penanda "[Cookie preference options not recorded]" di dalam dialog, bukan panel karangan.

### 7.11 Halaman About (/about)
- H1 (verbatim): "Made by people who build things."
- Intro (verbatim): "VoxelForge Group is made by the team behind Hype — a small, independent software company from Vienna, Austria. We've been building apps for the Mac for over a decade."
- Paragraf pertama setelah intro (verbatim, Fase 0): "We know what it's like to work remotely. To show something to a colleague, to debug a problem together, to shape a design in real time — and to fight the tools that are supposed to make it easy."
- Sisa isi About (paragraf lanjutan, foto tim, timeline, statistik) TIDAK tercatat — penanda, lihat section 12.

### 7.12 Halaman Use case Demos (/use-cases/demos)
- H1 (verbatim): "Give a demo. Then let them try it."
- Subhead (verbatim): "Show your work on a screen that stays sharp, point at what matters, and hand over the mouse so the other person can try it. People give better feedback on something they have used than on something they watched."
- Sisa isi Demos TIDAK tercatat — penanda, lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Demo story enam langkah: langkah bisa DIKLIK (Fase 0); klik langkah mengganti tampilan UI panggilan simulasi. Tole mendeskripsikannya sebagai "scroll-driven" (langkah maju saat scroll) — KONFLIK MODEL (lihat section 12). Di build: langkah diklik untuk mengganti panel simulasi, DAN keenam teks langkah selalu tampil lengkap sebagai teks statis (terbaca penuh tanpa JS dan tanpa scroll) — tidak ada langkah yang bergantung pada animasi.
- UI panggilan simulasi: mockup jendela macOS (chrome jendela generik + area screen-share stand-in). Isi persis layar yang dibagikan TIDAK tercatat; stand-in hanya menampilkan teks langkah aktif — bukan dialog/nama karangan.
- Tombol: "Download for macOS" (pricing), "Download" (nav), "Google Workspace Marketplace" (calendar section, penempatan pendekatan), tombol cookie (Accept analytics / Reject / Manage preferences).
- Tabel perbandingan: 5 kolom (VoxelForge Group + 4 kompetitor); kolom VoxelForge Group ✓; sel kompetitor "not verified". TIDAK ADA hover-highlight yang terverifikasi — tidak dibangun sebagai interaksi khusus.
- FAQ: semua jawaban tampil sekaligus (statis). BUKAN accordion — model accordion tidak terverifikasi (lihat section 7.7).
- Dialog cookie: muncul saat load; tombol menutup; "Cookie settings" di footer membuka kembali.
- Animasi: efek fade/slide saat scroll dan reveal per section TIDAK TERVERIFIKASI di kedua sumber — build TIDAK menambahkan animasi reveal; konten tampil langsung. Satu-satunya perubahan visual di build adalah pergantian panel demo saat langkah diklik.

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

- State komponen: empty/no-data, loading, error, hover sistematis — TIDAK tercatat. Filter/sort/search — tidak ada yang tercatat. Pagination/load more/infinite scroll — tidak tercatat.
- "Record video clip / Record audio clip": TIDAK ADA di VoxelForge Group (itu label mockup Linear — jangan dibawa ke sini).
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs publik. Satu-satunya alur:
  1. Navigasi: klik tautan nav/menu → anchor homepage (#features, #pricing) atau halaman terkait (/about, /use-cases/...).
  2. Demo: klik langkah demo → panel simulasi berganti ke langkah itu.
  3. Download: klik "Download for macOS" / "Download" → tujuan download TIDAK tercatat (href "#" dengan komentar; tidak ada file yang diunduh saat observasi).
  4. Cookie: dialog muncul saat load → Accept analytics / Reject menutup; Manage preferences menampilkan penanda; Cookie settings di footer membuka kembali dialog.
  5. "Sign in" → akun (tidak dipakai, tidak dibangun).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Tabel perbandingan 5 kolom adalah elemen paling berisiko di layar kecil — perilaku mobile-nya TIDAK tercatat (generation prompt format lama merekomendasikan stacked card; itu rekomendasi audit, BUKAN observasi). Build memakai pembungkus scroll horizontal sederhana agar tabel tetap terbaca — ini fallback teknis, DITANDAI sebagai asumsi, bukan observasi.
- Perilaku nav di mobile (hamburger? menu merapat?) TIDAK tercatat.

## 11. YANG TIDAK ADA
- Tidak ada testimonial/quote di homepage (terkonfirmasi Fase 0).
- Tidak ada video, audio, peta, penampil 3D, atau embed media di homepage (terkonfirmasi Fase 0).
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang (terkonfirmasi Fase 0).
- Tidak ada form (newsletter, kontak, waitlist), kolom pencarian, keranjang, atau checkout di situs publik.
- Tidak ada popup/modal lain selain dialog cookie; tidak ada newsletter signup yang teramati.
- Tidak ada tombol CTA di hero yang terverifikasi (jangan ditambahkan).
- Tidak ada tier/tabel harga bertingkat selain free plan + penyebutan Pro $15/month.
- Tidak ada halaman sign-in yang dibangun (hanya tautan nav "Sign in").
- TIDAK ADA penambahan dari rekomendasi audit format lama Tole: JANGAN tambah "for Mac" di hero, JANGAN tambah sticky header, JANGAN tampilkan dua mata uang sekaligus, JANGAN tambah tombol/nav yang tidak tercatat. Rekomendasi itu adalah saran perbaikan audit, BUKAN situs asli — aturan Moy melarang menambah/mengubah. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.
- Mac-only (macOS Sequoia 15.0+) hanya dinyatakan di FAQ ("What Mac do I need?") — JANGAN dipindah ke hero.

## 12. YANG BELUM PASTI
- KONFLIK SUBHEAD HERO: Tole: "Use your own mouse and keyboard to control each other's screen." Fase 0 (browser live): "VoxelForge Group is a native Mac app for remote work, built for people who make things. Give a demo, shape a design, or debug code together — with pixel-perfect screen sharing and remote control." Build mengikuti Fase 0. Kemungkinan kalimat Tole adalah baris lain di hero atau dari versi/capture berbeda — perlu cek ulang live.
- KONFLIK HARGA: galeri One Page Love menyebut Pro €15/month; live copy menyebut $15/month. Build mengikuti live ($15). Perlu cek apakah galeri kedaluwarsa atau ada dua mata uang.
- KONFLIK LOKASI: footer (Tole) "Amsterdam, The Netherlands" vs About (Fase 0) "a small, independent software company from Vienna, Austria". Kedua teks dipertahankan di tempatnya masing-masing; perlu cek ulang live mana yang berlaku saat ini.
- KONFLIK MODEL DEMO: Tole mendeskripsikan demo sebagai "scroll-driven" (langkah maju saat scroll, dari deskripsi galeri); Fase 0 mengamati "langkah demo interaktif yang bisa diklik". Build: klik untuk mengganti panel + semua teks langkah selalu tampil statis. Perilaku scroll-driven tidak direplikasi karena tidak terverifikasi sebagai perilaku klik.
- Model interaksi FAQ (accordion vs semua tampil) TIDAK TERVERIFIKASI — generation prompt format lama mengklaim accordion tanpa dasar observasi di audit. Build menampilkan semua jawaban.
- Nilai per sel tabel perbandingan (checkmark kompetitor) TIDAK TERVERIFIKASI — checkmark tidak selamat dari text fetch. Build: VoxelForge Group ✓ (berdasar copy halaman), kompetitor "not verified".
- Logo kompetitor di tabel (Zoom, Google Meet, Teams, Tuple): bentuk logo tidak tersedia — nama teks saja.
- Penempatan badge/tombol "Google Workspace Marketplace" TIDAK tercatat — ditempatkan di section Calendar sebagai pendekatan; perlu verifikasi posisi.
- Bentuk logo VoxelForge Group (wordmark/gambar) TIDAK tercatat — build memakai teks "VoxelForge Group".
- Title tag "Video calling with remote control | VoxelForge Group" — menurut Tole (kemungkinan title tag); tidak terverifikasi di Fase 0.
- Tombol CTA di hero: tidak tercatat ada/tidak ada di kedua sumber — tidak dibangun.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat.
- URL tujuan "Download" / "Download for macOS" TIDAK tercatat.
- Tujuan "Sign in" TIDAK dimasuki — halaman akun tidak dibangun.
- Isi panel "Manage preferences" cookie dan teks penjelasan dialog selain judul/tombol TIDAK tercatat.
- Isi About selain intro + paragraf pertama TIDAK tercatat (paragraf lanjutan, foto tim, dsb.).
- Isi halaman Demos selain H1 + subhead TIDAK tercatat.
- H1 dan isi halaman use-case Shaping, Debugging, Code Review, Pair Programming TIDAK tercatat — dibangun sebagai kerangka.
- Isi halaman compare (vs Google Meet / Teams / Zoom / Tuple / CoScreen) TIDAK tercatat — tidak dibangun pada pass ini.
- Isi/URL halaman Built For (Startups, Developers, Designers, Freelancers, Product Teams), Help Center, Blog, Jobs, Affiliates, Media Kit, Terms, Privacy TIDAK tercatat — tidak dibangun pada pass ini.
- URL tiap tautan footer TIDAK tercatat (kecuali yang disimpulkan dari nama) — href memakai path yang disimpulkan dari nama (mis. /use-cases/demos) hanya di mana Fase 0 menyebutkannya; sisanya "#".
- Berat font persis, ukuran font, line-height, radius sudut, bayangan, dan divider TIDAK tercatat — nilai di build adalah pendekatan dari karakter "understated serif / clean editorial".
- Semua hex dan nama font: TIDAK ADA yang dipublikasikan. Deskripsi warna/tipografi adalah third-party reported (galeri One Page Love); hex di build (~#D9553F coral, ~#1A1A1A teks) adalah PERKIRAAN VISUAL.
- Mockup antarmuka macOS dan demonstrasi produk: tidak bisa diperiksa visual dari text fetch Tole ("could not be visually inspected from text alone") — isi visual persisnya tidak tercatat; stand-in di build dicatat sebagai perbedaan.
- Gambar/foto berhak cipta: mockup produk dan logo kompetitor tidak bisa disalin mentah — replika memakai stand-in, dicatat sebagai perbedaan di laporan verifikasi.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Layout tablet/mobile: belum terverifikasi. Perilaku nav mobile tidak tercatat.
- Konten dinamis: tidak ada live data yang teramati; harga $15/month dan 10 jam/bulan adalah snapshot observasi 22 Nov 2026.
- Halaman di balik login: akun VoxelForge Group di balik sign-in — isi tidak teramati, tidak dibangun.

- REVISI §8A 23 Nov 2026 (observasi live batch 4, inspeksi-animasi-fase2-batch4-2026-11-23.md): klaim lama "demo scroll-driven — langkah maju saat scroll" DIBANTAH live — demo maju otomatis ~5–6 detik/step dan lewat klik step, bukan saat scroll. Klaim lama "section fade/slide saat scroll" dan "feature blocks reveal satu per satu" TIDAK terverifikasi live — tidak ada entrance fade/slide yang tertangkap; semua heading sepenuhnya terbaca setelah scroll. Klaim lama FAQ accordion dan highlight kolom VoxelForge Group saat hover tetap TIDAK terverifikasi (tidak dites di observasi live 23 Nov 2026).
- REVISI §8A 23 Nov 2026 — baru terverifikasi live: demo auto-advance ~5–6 detik/step + klik step; step-strip scroll dengan progress bar merah; demo window pan/zoom antar step; scroll-spy feature nav (item aktif hitam + bar merah kiri); header sticky dengan backdrop blur. Masih BELUM TERAMATI: animasi mengetik/edit kode di step 5 (hanya end state `amount:15` teramati), apakah demo loop atau berhenti di "Done in one call", klik "Cookie settings" di footer, dan loader/preloader.
