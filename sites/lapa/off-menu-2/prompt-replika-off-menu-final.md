# PROMPT FINAL — REPLIKA 1:1 Halftone Studio Press (halftonestudiopress.example)
# URL: https://halftonestudiopress.example
# JENIS SITUS: Company profile / landing page (studio desain AI-native)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch + web search halaman situs sendiri)
# | Fase 0: 22 Nov 2026, 21:20–21:30 WIB (browser, Lapa batch 1)
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan di sumber mana pun — warna dan
# tipografi di bawah ini hanya DESKRIPSI, bukan nilai terukur. "Hex adalah perkiraan visual" —
# dalam kasus situs ini tidak ada hex yang bisa diperkirakan; nilai CSS netral di build adalah
# pilihan implementasi, bukan nilai observasi.
# Spesifikasi lengkap: replika-off-menu-spesifikasi.md. Laporan perbedaan:
# replika-off-menu-laporan-beda.md. Replika hasil build: off-menu/index.html,
# off-menu/work/resonant.html, off-menu/blog.html.
# Entri galeri Lapa Ninja mengkurasi situs ini pada Maret 2025 dengan positioning lama; replika
# ini mengikuti LIVE SITE SAAT INI (22 Nov 2026), bukan capture galeri 2025.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Halftone Studio Press (https://halftonestudiopress.example) agar SAMA PERSIS 1:1 dengan situs aslinya —
tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah,
mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "AI-native studio building brands and web experiences for
  high-growth startups" tetap begitu. "The fine print. (There isn't much.)" tetap begitu.
  Intro Resonant "Mid-market companies know they need AI. What they don't have is a credible
  path from pilot to produc…" tetap TERPOTONG seperti tercatat — jangan dilengkapi.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Tanda hubung dan pemenggalan di copy tercatat (mis.
  "doesn't account for - shifting priorities") dipertahankan apa adanya.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "$15,000 /m" jangan jadi "$15.000". "3.1M+" jangan
  jadi "3,1 Jt+". "Mar 28, 2026" jangan diubah formatnya.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah tombol "Let's work
  together" di kartu pricing; JANGAN tambah deskripsi satu baris di bawah nama proyek;
  JANGAN tambah baris "Not sure? Start with a call" di bawah pricing; JANGAN tambah
  halaman indeks /work — /work mengembalikan "404 — Page not found" di situs asli.
  JANGAN tambah pertanyaan FAQ karangan — pertanyaan TIDAK tercatat, hanya jawabannya.
- JANGAN UBAH MODEL INTERAKSI. FAQ aslinya accordion (klik buka/tutup) — jangan dibuat
  semua tampil sekaligus. Filter blog aslinya All / Engineering / Research / Announcements —
  jangan tambah opsi filter. Widget Remi aslinya hanya tampilan sapaan — jangan fungsikan
  sebagai chatbot sungguhan dan jangan tambah kolom input percakapan.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page: homepage + /work/resonant +
  /blog. Jangan jadikan satu halaman panjang, jangan tambah halaman case-study lain yang
  isinya tidak tercatat, jangan bangun halaman artikel individual.
- JANGAN PINDAH ELEMEN. Tautan footer tetap di footer; grup RESOURCES tetap seperti tercantum.
  Elemen "Video — Unable to play media" tetap di halaman Writing, bukan di homepage.
- JANGAN UBAH BERAT FONT. Berat font TIDAK tercatat — jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi transien yang teramati; stats
  ditampilkan sebagai teks statis — jangan dibuat count-up.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Thumbnail/gambar proyek berhak cipta — pakai
  stand-in netral yang paling mirip, catat itu sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
  Section stats/closing TIDAK terverifikasi gelap/inverted — jangan dibuat gelap hanya
  karena generation prompt lama menyarankannya.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Halftone Studio Press — https://halftonestudiopress.example — Company profile / landing page (studio desain
AI-native, "AI-Native Studio for Agentic Interfaces"). Title tag: "Halftone Studio Press — AI-Native
Studio for Agentic Interfaces". Observasi: Fase 1 (Tole) 22 Nov 2026 (text fetch + web
search halaman situs sendiri) + Fase 0 22 Nov 2026, 21:20–21:30 WIB (browser).

## 2. PETA SITUS
Multi-page. Homepage https://halftonestudiopress.example Case study /work/<slug> (mis.
https://halftonestudiopress.example). Writing https://halftonestudiopress.example
Item nav Work, Services, Pricing, Approach adalah ANCHOR homepage. /work mengembalikan
"404 — Page not found" (terkonfirmasi Fase 0) — halaman indeks /work TIDAK DIBANGUN.
Tidak ada login/paywall. CTA: "Book a Call". Konten marketing STATIS + gambar proyek
melayang di sekitar hero; elemen "Video — Unable to play media" di halaman Writing;
widget chat AI "Remi" di setiap halaman. Tema TERANG; Inggris saja; tanpa toggle.

## 3. PALET WARNA (deskripsi saja — TIDAK ADA hex yang dipublikasikan)
Tema terang: latar terang, teks near-black (deskripsi, tanpa hex). Tidak ada warna aksen
yang teridentifikasi. Section stats/closing TIDAK terverifikasi gelap/inverted atau terang.
Tidak ada gradien atau warna lain yang tercatat. Nilai CSS netral di build adalah pilihan
implementasi, bukan nilai observasi.

## 4. TIPOGRAFI
Tidak ada nama font yang dipublikasikan — jangan karang nama font. Headline besar dan
deklaratif, sentence-case; body copy kecil, polos, langsung. Berat font TIDAK tercatat.
Stats: angka besar dengan label di bawahnya (casing label tidak terverifikasi).

## 5. LAYOUT UMUM
Homepage panjang satu kolom; gambar proyek melayang di sekitar hero; work index berupa
daftar/kartu proyek. Lebar maksimum, padding sisi, jarak antar-section, radius sudut
TIDAK tercatat — build memakai nilai netral.

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header/nav → Hero (H1 saja) → Work index (9 proyek) → Services (penanda — isi tidak
tercatat) → Approach → Stats band → Trust line → Internal tools → Pricing → FAQ →
Closing CTA → Footer → Widget Remi (mengambang, semua halaman).
Resonant: Header → H1 + intro terpotong + meta + Scope 01–06 → [sisa tidak tercatat] → Footer.
Blog: Header → H1 "After hours" + filter + daftar artikel → elemen video → Footer.
(Urutan Services setelah Work index adalah pendekatan — lihat §12.)

## 7. PER SECTION (teks verbatim)
### Header
Kiri: wordmark "Halftone Studio Press". Nav: Work, Services, Pricing, Approach (anchor homepage).
Grup "RESOURCES": Writing, Twitter / X, LinkedIn, Terms of Service. Kanan: CTA "Book a Call"
(tujuan tautan tidak tercatat). Perilaku header saat scroll TIDAK tercatat.

### Hero
H1: "AI-native studio building brands and web experiences for high-growth startups".
TIDAK ADA subhead terpisah; TIDAK ADA tombol CTA di hero yang tercatat. Gambar proyek
melayang di sekitar hero (isi tiap gambar tidak tercatat — stand-in netral).

### Work index
Sembilan nama proyek, urutan ini: "Resonant", "Control Tower", "Ditto", "Hanover Park",
"Superintelligent", "Tenacity", "Utility", "Flex", "ClosetNow". Tiap proyek kartu dengan
area thumbnail + nama. TANPA deskripsi satu baris (rekomendasi audit lama, bukan situs asli).
Hanya "Resonant" yang dibangun sebagai halaman case-study; tautan proyek lain tidak dibangun.

### Services
HANYA anchor nav yang terkonfirmasi (Fase 0). Judul, isi, posisi TIDAK tercatat — penanda,
jangan dikarang.

### Approach
Heading: "Harnessing Human & AI collaboration. We accelerate our craft with agents as a tool to amplify human exceptionalism."
Paragraf: "Combining two decades of design and engineering experience with frontier AI workflows to expand exploration and accelerate execution."

### Stats band
"16+" — "Years building digital products"; "22" — "Senior Designers & Engineers";
"3.1M+" — "Lines of production code deployed"; "$940m+" — "Raised by our clients in the last 12 months";
"7+" — "Products in active development"; "100%" — "AI-native practice".
Angka adalah snapshot 22 Nov 2026. Teks statis — count-up TIDAK teramati.

### Trust line
"Trusted by world's most exciting brands" — nama/logo brand TIDAK tercatat.

### Internal tools
Heading: "Our studio runs on software we build."
Copy: "Off-the-shelf tools rarely match how we work. Instead of adapting our process to existing software, we build our own systems for exploration, design, and development — allowing the way we work to evolve alongside the technology."
- "Control Tower" — "Client work moves in ways most software doesn't account for - shifting priorities, overlapping timelines, constant communication. Control Tower is a tool we built for ourselves to make that reality easier to navigate." — tautan "Learn More" (tujuan tidak tercatat).
- "Remi" — "Remi is an AI coworker who handles prospect conversations, qualifies leads, answers questions about services and work, and routes people toward the right next step." — badge "Coming Soon".
- "Resonant" — "Resonant is our AI consultancy helping mid-market companies go from pilot to production. We ship agents that actually run — and prove they keep running." — badge "Coming Soon".

### Pricing
Heading: "Ship faster. Skip the compromises."
Sub-copy: "Two decades of craft meet Frontier AI workflows. Finally, a design and development team that moves as fast as you think."
- "ON DEMAND" — "For teams with ongoing needs." — "$15,000 /m" — "A flexible monthly retainer for ongoing design and development work. Perfect for teams that need consistent support without long-term commitments." — Fitur: "One request at a time", "2-5 day turnaround", "Unlimited revisions", "Async workflows". — Example projects: "Utility", "Superintelligent".
- "SPRINT" — "For teams that need to move fast." — "$25,000" — "A fixed-scope engagement for teams with a deadline. We embed with you for 4-6 weeks and ship a brand, a site, or a product." — Fitur: "Brand, web, or product design", "4-6 week engagement", "Dedicated team, full attention", "Hands-on involvement". — Example projects: "Hanover Park", "Flex".
- TANPA tombol "Let's work together" (hanya ada di generation prompt lama Tole).

### FAQ
Heading: "The fine print. (There isn't much.)" — ketujuh JAWABAN verbatim di bawah; PERTANYAAN
TIDAK TERCATAT (penanda, jangan dikarang):
1. "On Demand is built for ongoing work driven by a steady backlog of design and development tasks without a hard deadline."
2. "Sprints are for defined outcomes with a deadline. You're launching a brand. Shipping a site. Building an MVP. You know what done looks like, and you need to get there fast."
3. "Any design or development task that fits in a brief. A landing page. A feature. A brand exploration. A bug fix. One request at a time keeps the work focused and moving."
4. "Most requests are completed within 2-3 business days."
5. "We revise until you're happy, but revisions still count as active requests. Unlimited revisions means unlimited. We're not done until you are."
6. "Design ships in Figma with production-ready assets. Code ships in your repo, deployed to your infrastructure. We don't hand off decks - we hand off working systems."
7. "Yes. We integrate through Slack and adapt to your workflows. We can work alongside your engineers, or ship independently if you don't have a technical team yet."

### Closing CTA
"Let's build something." + tombol "Book a Call" (label dari Fase 0; tujuan tidak tercatat).

### Footer
TIDAK ADA kolom terpisah. Tautan: Work, Services, Approach, Writing, Get in touch.
Grup "RESOURCES": Writing, Twitter / X, LinkedIn, Terms of Service. Baris copyright TIDAK
tercatat (jangan dibuat). URL tujuan tiap tautan (selain Writing → /blog) TIDAK tercatat.

### Case study Resonant (/work/resonant)
H1: "Resonant". Intro TERPOTONG — dipertahankan persis, JANGAN dilengkapi:
"Mid-market companies know they need AI. What they don't have is a credible path from pilot to produc…"
Detail: Timeframe "March 2026 – Present"; Role "Own Product"; Website "withresonant.com".
Scope: "Brand Design" 01, "Agent Native Interfaces" 02, "Agentic Design Systems" 03,
"Prototyping as Design" 04, "Web & Experiential" 05, "Web Apps" 06.
Sisa isi case study TIDAK TERCATAT (penanda).

### Writing (/blog)
H1: "After hours". Filter: All / Engineering / Research / Announcements (kategori tiap
artikel TIDAK tercatat). Artikel terbaru:
- "Your Agent Forgets Who It Is Every Session. Mine Doesn't." — Mar 28, 2026
- "Designing an Enduring Agent Harness" — Mar 19, 2026
- "Hanover Park raises $27M to rebuild how private funds actually run." — Mar 18, 2026
Elemen video: "Video — Unable to play media" (posisi persis tidak tercatat). Halaman artikel
individual TIDAK dibangun.

### Widget chat "Remi" (semua halaman)
Sapaan: "Hey — I'm Remi, Halftone Studio Press's AI assistant. Anything catch your eye?"
HANYA tampilan yang dibangun — bukan chatbot sungguhan, tanpa input. Keadaan default
(terbuka/tertutup) TIDAK tercatat.

## 8. KOMPONEN & INTERAKSI
- Anchor nav → section homepage; Writing → /blog; "Resonant" di work index → /work/resonant.
- Work index: kartu (thumbnail stand-in + nama). Hover lift TIDAK teramati — tidak dibangun.
- Stats: teks statis. Count-up TIDAK teramati — tidak dibangun.
- FAQ: accordion (klik buka/tutup); semua tertutup secara default (keadaan default tidak tercatat).
- Filter blog: klik hanya mengubah keadaan aktif tombol; daftar tidak berubah (kategori tiap artikel tidak tercatat).
- Widget Remi: panel sapaan saja; bukan chatbot fungsional.
### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 5 gerakan. Belum teramati: 8 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---------|--------|----------|-----------------|--------|
| 1 | Render awal halaman (putih kosong beberapa detik) | load | Homepage putih kosong seluruhnya saat pertama dibuka (hanya pill hitam "Let's work together" di kiri bawah); setelah ~5 detik hero penuh tampil — thumbnail proyek melingkar tersebar, logo "O/M", ikon menu dan bulan. Intro berarti fade/scale-in, tapi frame di tengahnya tidak tertangkap | ±5 detik | Terverifikasi — observasi live 23 Nov 2026 (batch 8) |
| 2 | Fade-and-rise tiap section saat scroll | scroll | Section memudar dan naik saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi live 23 Nov 2026 tidak menemukan fade-and-rise section) |
| 3 | Count-up angka stats saat masuk viewport | scroll | Angka stats menghitung naik saat masuk viewport | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi live 23 Nov 2026 tidak mengamati animasi stats) |
| 4 | Hover lift kartu work index + thumbnail tampil | hover | Kartu terangkat sedikit dan thumbnail tampil saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi live 23 Nov 2026: hover lingkaran proyek TIDAK memperbesarnya atau mengungkap nama proyeknya; work index live berupa thumbnail melingkar, bukan kartu) |
| 5 | Accordion FAQ membuka/menutup dengan animasi tinggi | klik | Jawaban FAQ membuka/menutup dengan animasi tinggi yang halus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; FAQ tidak dites di observasi live 23 Nov 2026) |
| 6 | Highlight kartu pricing saat hover | hover | Kartu pricing disorot halus saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi live 23 Nov 2026 tidak mengamati hover pricing) |
| 7 | Header mendapat background/shadow setelah scroll melewati hero | scroll | Header yang semula transparan mendapat latar dan bayangan setelah scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi live 23 Nov 2026: nav live berupa panel hitam yang dibuka lewat tombol grid, bukan header yang mendapat background/shadow) |
| 8 | Video di halaman Writing terputar | auto | Video di /blog terputar | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: Fase 0 hanya mencatat "Video — Unable to play media" di halaman Writing; halaman /blog tidak dibuka di observasi live 23 Nov 2026 |
| 9 | Scroll-linked spread thumbnail proyek melingkar (hero) | scroll | Sembilan thumbnail proyek melingkar mulai berkerumun dekat tengah dan, saat halaman scroll, translate ke luar melintasi viewport dan membesar/mengecil (mis. lingkaran laptop tumbuh dari ~100 px jadi ~150 px lebar dan pindah dari tengah ke mid-kiri; lingkaran Flex, phone, dan monitor pindah ke sudut); berbalik saat scroll ke atas (lingkaran berkerumun lagi). Nama proyek besar (Resonant, Control Tower, Ditto, Hanover Park, Superintelligent, Tenacity, Utility, Flex, ClosetNow) ada di DOM tapi tidak ter-render terlihat di hero | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 (batch 8) |
| 10 | Mouse parallax thumbnail melingkar (hero) | gerakan mouse / hover | Setelah hover lingkaran laptop, lingkaran-lingkaran ada di posisi sedikit berbeda dari screenshot sebelumnya tanpa scroll di antaranya — shift translate kecil yang mengikuti pointer; amplitudo kecil, kontinu | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 (batch 8; parallax terverifikasi, hover enlargement tidak teramati — lihat baris 4) |
| 11 | Dark-mode toggle | klik tombol bulan (kanan atas) | Seluruh halaman berbalik: background putih/teks hitam jadi background hitam/teks putih, dan ikon toggle berubah (posisi bulan ↔ matahari); flip selesai di screenshot berikutnya, tidak ada cross-fade bertahap yang terlihat | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 (batch 8) |
| 12 | Panel navigasi buka/tutup | klik tombol grid 3×3 (kanan atas) | Panel hitam slide/expand dari kanan atas berisi Work / Services / Pricing / Approach / Book a Call, RESOURCES (Writing, Twitter/X, LinkedIn, Terms of Service); panel terbuka saat pertama load setelah intro dan tertutup setelah klik tombol grid; arah slide tidak tertangkap mid-motion | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 (batch 8; open/close saja, arah slide tidak tertangkap) |
| 13 | Animasi balasan chat widget Remi (mengetik/balasan) | klik pill "Let's work together" / "Open chat" | Panel chat ("Hey — I'm Remi, Halftone Studio Press's AI assistant.", tombol prompt "Where should I start?", "What do you do?", "I have a project", textbox "Ask me anything...", footer "Thinking...") ada di DOM, tapi tombol prompt dilaporkan "covered" dan tidak bisa diklik di state yang teramati, widget tetap collapsed ke pill bawah — tidak ada animasi mengetik/balasan yang terlihat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: widget tidak mau terbuka di sesi observasi live 23 Nov 2026; "Thinking..." terlihat sebagai teks statis; ini keterbatasan observasi, bukan bukti chat tidak menganimasikan |
- State error yang teramati: video di Writing ("Video — Unable to play media") dan /work ("404 — Page not found", tidak dibangun).

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi: nav/menu/footer →
halaman/section terkait; "Book a Call" dan "Learn More" (Control Tower) → tujuan TIDAK tercatat.

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari
desktop. Fallback responsif dasar di build adalah ASUMSI, bukan observasi.

## 11. YANG TIDAK ADA
Tidak ada halaman indeks /work (404); tidak ada testimonial/quote di homepage; tidak ada
subhead di hero; tidak ada kolom footer terpisah; tidak ada baris copyright tercatat;
tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada form, kolom pencarian,
keranjang, checkout, popup, modal, banner cookie, newsletter; tidak ada tombol "Let's work
together", deskripsi proyek satu baris, atau baris "Not sure? Start with a call";
tidak ada section stats/closing gelap yang terverifikasi; tidak ada count-up, hover lift,
fade-reveal, atau header-berubah-saat-scroll yang terverifikasi; tidak ada login/paywall.

## 12. YANG BELUM PASTI
- KONFLIK ARSITEKTUR: generation prompt lama Tole menyebut satu halaman; Fase 0 (browser
  live) membuktikan multi-page. Build mengikuti FASE 0.
- KONFLIK NAV/CTA: generation prompt lama Tole menyebut nav (Work, Approach, Pricing,
  Contact) + tombol "Let's build something"; Fase 0 mengamati anchor Work, Services,
  Pricing, Approach + grup RESOURCES + CTA "Book a Call". Build mengikuti FASE 0.
- Tombol "Let's work together", stats/closing gelap, count-up, hover lift, fade-reveal,
  header berubah saat scroll, deskripsi proyek satu baris, baris "Not sure?" — HANYA ada di
  generation prompt/rekomendasi audit lama Tole, tidak terobservasi. Sengaja TIDAK dibangun.
- Section Services: hanya anchor nav terkonfirmasi; isi + posisi tidak tercatat (penanda
  setelah Work index adalah pendekatan).
- Section homepage di luar hero (Approach, Stats, Trust, Tools, Pricing, FAQ, Closing):
  "verified via search" dari halaman situs sendiri (Tole), bukan direct live fetch homepage;
  urutan relatif belum dikonfirmasi lewat observasi browser penuh.
- FAQ: pertanyaan TIDAK tercatat (hanya jawaban verbatim); keadaan default accordion tidak tercatat.
- Stats: casing label tidak terverifikasi; count-up tidak teramati.
- Trust line: nama/logo brand tidak tercatat. Work index: isi thumbnail + deskripsi proyek
  tidak tercatat; isi case-study selain Resonant tidak tercatat.
- Case study Resonant: intro TERPOTONG — jangan dilengkapi; sisa isi tidak tercatat.
- Blog: kategori tiap artikel tidak tercatat; posisi persis elemen video tidak tercatat;
  halaman artikel individual tidak tercatat.
- Footer: URL tujuan tiap tautan (selain Writing → /blog) tidak tercatat; pengelompokan
  tautan selain yang tercantum tidak tercatat.
- Grup nav "RESOURCES": struktur persis (dropdown vs daftar terpisah) tidak terverifikasi;
  di build sebagai dropdown.
- Widget Remi: keadaan default tidak tercatat; di build sebagai bubble yang diklik membuka panel sapaan.
- Closing CTA: sintesis heading (Tole) + label tombol "Book a Call" (Fase 0); label tombol
  di closing tidak terverifikasi terpisah; tujuan tautan tidak tercatat.
- Format tampilan "Example projects" di kartu pricing tidak tercatat.
- Perilaku header saat scroll, loader (hanya "putih kosong di awal" yang teramati), radius
  sudut, bayangan, garis pemisah, lebar maksimum, padding sisi: TIDAK tercatat.
- Semua hex dan nama font: TIDAK ADA yang dipublikasikan — jangan karang.
- 2025 vs SAAT INI: Lapa Ninja (Mar 2025) memakai copy era galeri ("Halftone Studio Press is the design
  partner founders trust when speed and quality matter. We craft conversion-driven websites,
  pitch decks, and impactful brands that help startups stand out and sell more."). Live site
  sudah repositioning ke AI-native/agentic. Replika mengikuti live site 22 Nov 2026.
- Layout tablet/mobile belum terverifikasi. Foto/gambar berhak cipta: pakai stand-in, catat
  sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section di atas (off-menu/index.html).
- Case study Resonant: off-menu/work/resonant.html (H1 + intro terpotong + meta + Scope 01–06 + penanda).
- Writing: off-menu/blog.html (H1 "After hours" + filter + 3 artikel + elemen video + penanda).
- Halaman indeks /work: TIDAK dibangun (/work adalah 404 di situs asli).
- Halaman case-study lain, halaman artikel individual: TIDAK dibangun (isi tidak tercatat);
  tautan ke halaman tersebut memakai href "#" dengan komentar penjelas.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto berhak cipta: pakai stand-in netral, catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-off-menu-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-off-menu-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-off-menu-final.md` — file ini.
4. Replika hasil build: `off-menu/index.html`, `off-menu/work/resonant.html`, `off-menu/blog.html`.
