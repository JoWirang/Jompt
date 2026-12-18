# SPESIFIKASI REPLIKA — Halftone Studio Press (halftonestudiopress.example)
# URL: https://halftonestudiopress.example
# JENIS SITUS: Company profile / landing page (studio desain AI-native)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live site + web search halaman situs sendiri).
# Fase 0: 22 Nov 2026, 21:20–21:30 WIB (browser, Lapa batch 1)
# Catatan: TIDAK ADA nilai hex atau nama font yang dipublikasikan di sumber mana pun — warna dan
# tipografi di bawah ini hanya DESKRIPSI, bukan nilai terukur. "Hex adalah perkiraan visual" —
# dalam kasus situs ini tidak ada hex yang bisa diperkirakan dari sumber; nilai CSS netral di
# build adalah pilihan implementasi, bukan nilai observasi, dan dicatat sebagai perbedaan di
# laporan verifikasi. Jangan karang hex atau nama font.
# Sumber: ~/workspace/handoff-tole-98-sites/lapa-ninja/07-off-menu/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/lapa-fase-0-batch1-2026-11-22.md (Fase 0).
# PENTING: entri galeri Lapa Ninja mengkurasi situs ini pada Maret 2025 dengan positioning lama
# ("design partner" — websites, pitch decks, brands). Live site sudah berubah substansial sejak
# itu dan kini memposisikan diri sebagai AI-native studio. Spesifikasi ini mengikuti LIVE SITE
# SAAT INI (22 Nov 2026), bukan capture galeri 2025. Copy era galeri dicatat di section 12 saja.

---

## 1. IDENTITAS
- Nama situs: Halftone Studio Press
- URL: https://halftonestudiopress.example
- JENIS SITUS: Company profile / landing page — studio desain AI-native ("AI-Native Studio for Agentic Interfaces"), membangun brand dan web experience untuk high-growth startup.
- Judul halaman (title tag, dari text fetch Tole): "Halftone Studio Press — AI-Native Studio for Agentic Interfaces".
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:30 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text fetch live site (hanya mengembalikan hero dan daftar klien, 20 baris) ditambah web search halaman situs sendiri (halftonestudiopress.example dan halftonestudiopress.example di-crawl dalam 2 hari terakhir saat audit) — konten approach/stats/pricing/tools/FAQ di bawah ini ditandai "verified via search", bukan dari direct live fetch. Fase 0 dari pembukaan homepage, /work/resonant, dan /blog di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Efektif satu homepage panjang dengan section, plus halaman anak yang berbeda:
  - Homepage: https://halftonestudiopress.example
  - Case study: /work/<slug> — mis. https://halftonestudiopress.example
  - Writing: https://halftonestudiopress.example
- Item nav Work, Services, Pricing, Approach adalah ANCHOR homepage (bukan halaman terpisah). Menebak /work mengembalikan halaman "404 — Page not found" (terkonfirmasi di Fase 0) — halaman indeks /work TIDAK ADA dan TIDAK DIBANGUN.
- Urutan replikasi (per Fase 0): Home, satu halaman case-study (Resonant), Writing. Pada pass ini yang dibangun: ketiganya.
- Tidak ada login/paywall terlihat. CTA: "Book a Call".
- Sifat konten: konten marketing STATIS dengan gambar proyek melayang di sekitar hero; elemen "Video — Unable to play media" muncul di halaman Writing (video tidak terputar — penanda). Widget chat asisten AI "Remi" ada di setiap halaman ("Hey — I'm Remi, Halftone Studio Press's AI assistant. Anything catch your eye?"). Tema TERANG; Inggris saja; tidak ada toggle gelap/terang terlihat. Homepage butuh beberapa detik untuk ter-render (putih kosong di awal; tidak ada layar loader ber-UI yang teramati).

## 3. PALET WARNA (deskripsi saja — TIDAK ADA hex yang dipublikasikan)
- Tema terang: latar terang, teks near-black (deskripsi, tanpa hex yang dipublikasikan di sumber mana pun).
- Tidak ada warna aksen yang teridentifikasi dari sumber — jangan karang warna aksen.
- Section stats dan closing CTA TIDAK terverifikasi apakah gelap/inverted atau terang — generation prompt lama Tole menyebut "dark inverted sections" sebagai SARAN DESAIN, bukan hasil observasi. Build memakai tema terang di semua section dan mencatat ini di laporan verifikasi.
- Tidak ada gradien, pola, atau warna lain yang tercatat.

## 4. TIPOGRAFI
- Tidak ada nama font yang dipublikasikan di sumber mana pun — jangan karang nama font.
- Karakter yang dideskripsikan Tole: headline besar dan deklaratif, sentence-case; body copy kecil, polos, dan langsung. Berat font TIDAK tercatat — jangan klaim bold/medium.
- Stats ditampilkan sebagai angka besar dengan label di bawahnya (perincian casing label — huruf besar semua atau tidak — TIDAK terverifikasi).
- Radius sudut, bayangan, garis pemisah: TIDAK tercatat di kedua sumber — lihat section 12.

## 5. LAYOUT UMUM
- Homepage panjang satu kolom dengan section berurutan; gambar proyek melayang di sekitar hero (per Fase 0).
- Work index berupa daftar/kartu proyek yang memikul bobot visual halaman (per Tole).
- Lebar maksimum container, padding sisi, jarak antar-section, radius sudut: TIDAK tercatat di kedua sumber — build memakai nilai netral dan mencatatnya sebagai pendekatan di laporan verifikasi.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — urutan mengikuti catatan Tole; penempatan section Services adalah penanda (lihat section 12):
1. Header / nav (wordmark, Work, Services, Pricing, Approach, grup RESOURCES, CTA "Book a Call")
2. Hero — H1 + gambar proyek melayang (tanpa subhead terpisah, tanpa tombol CTA yang tercatat)
3. Work index — sembilan nama proyek
4. Services — ISI TIDAK TERCATAT (hanya anchor nav yang terkonfirmasi); dibangun sebagai penanda
5. Approach — pernyataan kolaborasi Human & AI
6. Stats band — enam angka
7. Trust line — "Trusted by world's most exciting brands"
8. Internal tools — tiga kartu (Control Tower, Remi, Resonant)
9. Pricing — dua paket (On Demand, Sprint)
10. FAQ — heading + tujuh jawaban (pertanyaan TIDAK tercatat)
11. Closing CTA — "Let's build something." + tombol "Book a Call"
12. Footer — tautan bawah tanpa kolom terpisah
13. Widget chat "Remi" — mengambang di setiap halaman

Case study Resonant (/work/resonant):
1. Header / nav (sama)
2. H1 "Resonant" + intro (terpotong seperti tercatat) + detail (Timeframe, Role, Website) + Scope 01–06
3. [Sisa isi case study TIDAK TERCATAT — penanda]
4. Footer (sama) + widget Remi

Writing (/blog):
1. Header / nav (sama)
2. H1 "After hours" + filter (All / Engineering / Research / Announcements) + daftar artikel
3. Elemen video "Video — Unable to play media" (posisi persis TIDAK tercatat — penanda)
4. Footer (sama) + widget Remi

## 7. PER SECTION
### 7.1 Header / nav
- Kiri: wordmark "Halftone Studio Press".
- Tautan nav (anchor homepage, urutan seperti tercantum di Fase 0): Work, Services, Pricing, Approach.
- Grup "RESOURCES" di nav (per Fase 0): Writing, Twitter / X, LinkedIn, Terms of Service. Struktur persis grup ini (dropdown atau daftar terpisah) TIDAK terverifikasi — lihat section 12.
- Kanan: CTA "Book a Call" (tujuan tautan TIDAK tercatat).
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat di kedua sumber — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang di header.

### 7.2 Hero
- H1 (verbatim, tanpa subhead terpisah): "AI-native studio building brands and web experiences for high-growth startups"
- TIDAK ADA subhead terpisah yang tercatat; TIDAK ADA tombol CTA di hero yang tercatat.
- Gambar proyek melayang di sekitar hero (per Fase 0) — isi tiap gambar TIDAK tercatat; replika memakai stand-in netral dan mencatatnya sebagai perbedaan.
- Judul halaman (title tag): "Halftone Studio Press — AI-Native Studio for Agentic Interfaces".

### 7.3 Work index
- Sembilan nama proyek, dalam urutan ini (per Tole): "Resonant", "Control Tower", "Ditto", "Hanover Park", "Superintelligent", "Tenacity", "Utility", "Flex", "ClosetNow".
- Tiap proyek berupa kartu dengan area thumbnail + nama. Deskripsi satu baris di bawah tiap nama TIDAK ADA di situs asli — rekomendasi audit lama Tole untuk menambahkannya SENGAJA tidak diikuti.
- Hanya "Resonant" yang dibangun sebagai halaman case-study pada pass ini; tautan proyek lain tidak dibangun (isi halaman case-study mereka TIDAK tercatat).

### 7.4 Services
- Section ini HANYA terkonfirmasi lewat anchor nav "Services" (Fase 0). Judul, isi, dan posisinya TIDAK tercatat di kedua sumber — dibangun sebagai penanda, jangan dikarang. Lihat section 12.

### 7.5 Approach
- Heading (verbatim, verified via search): "Harnessing Human & AI collaboration. We accelerate our craft with agents as a tool to amplify human exceptionalism."
- Paragraf (verbatim, verified via search): "Combining two decades of design and engineering experience with frontier AI workflows to expand exploration and accelerate execution."

### 7.6 Stats band
- Enam statistik (verbatim, verified via search):
  - "16+" — "Years building digital products"
  - "22" — "Senior Designers & Engineers"
  - "3.1M+" — "Lines of production code deployed"
  - "$940m+" — "Raised by our clients in the last 12 months"
  - "7+" — "Products in active development"
  - "100%" — "AI-native practice"
- Angka-angka ini adalah snapshot observasi 22 Nov 2026. Animasi count-up TIDAK teramati — generation prompt lama Tole yang mewajibkan count-up adalah instruksi format lama, bukan observasi; stats dibangun sebagai teks statis.

### 7.7 Trust line
- Teks (verbatim, verified via search): "Trusted by world's most exciting brands"
- Nama/logo brand yang dipercaya TIDAK tercatat — jangan karang logo atau nama brand.

### 7.8 Internal tools
- Heading (verbatim, verified via search): "Our studio runs on software we build."
- Copy (verbatim, verified via search): "Off-the-shelf tools rarely match how we work. Instead of adapting our process to existing software, we build our own systems for exploration, design, and development — allowing the way we work to evolve alongside the technology."
- Tiga kartu:
  - "Control Tower" — "Client work moves in ways most software doesn't account for - shifting priorities, overlapping timelines, constant communication. Control Tower is a tool we built for ourselves to make that reality easier to navigate." — dengan tautan "Learn More" (tujuan tautan TIDAK tercatat).
  - "Remi" — "Remi is an AI coworker who handles prospect conversations, qualifies leads, answers questions about services and work, and routes people toward the right next step." — berlabel "Coming Soon".
  - "Resonant" — "Resonant is our AI consultancy helping mid-market companies go from pilot to production. We ship agents that actually run — and prove they keep running." — berlabel "Coming Soon".
- Label "Coming Soon" dipakai konsisten sebagai badge status pada dua kartu.

### 7.9 Pricing
- Heading (verbatim, verified via search): "Ship faster. Skip the compromises."
- Sub-copy (verbatim, verified via search): "Two decades of craft meet Frontier AI workflows. Finally, a design and development team that moves as fast as you think."
- Dua paket:
  - "ON DEMAND" — "For teams with ongoing needs." — "$15,000 /m" — "A flexible monthly retainer for ongoing design and development work. Perfect for teams that need consistent support without long-term commitments." — Fitur: "One request at a time", "2-5 day turnaround", "Unlimited revisions", "Async workflows". — Example projects: "Utility", "Superintelligent".
  - "SPRINT" — "For teams that need to move fast." — "$25,000" — "A fixed-scope engagement for teams with a deadline. We embed with you for 4-6 weeks and ship a brand, a site, or a product." — Fitur: "Brand, web, or product design", "4-6 week engagement", "Dedicated team, full attention", "Hands-on involvement". — Example projects: "Hanover Park", "Flex".
- TIDAK ADA tombol "Let's work together" di tiap kartu — teks itu hanya ada di generation prompt lama Tole, bukan di audit §3.7, dan tidak dibangun (lihat section 12).
- Format tampilan "Example projects" (chip/tag atau teks biasa) TIDAK tercatat — lihat section 12.

### 7.10 FAQ
- Heading (verbatim, verified via search): "The fine print. (There isn't much.)"
- Tujuh jawaban (verbatim, verified via search) — PERTANYAAN tiap jawaban TIDAK TERCATAT di kedua sumber; jangan karang pertanyaan. Di replika tiap jawaban ditampilkan di bawah penanda pertanyaan:
  1. "On Demand is built for ongoing work driven by a steady backlog of design and development tasks without a hard deadline."
  2. "Sprints are for defined outcomes with a deadline. You're launching a brand. Shipping a site. Building an MVP. You know what done looks like, and you need to get there fast."
  3. "Any design or development task that fits in a brief. A landing page. A feature. A brand exploration. A bug fix. One request at a time keeps the work focused and moving."
  4. "Most requests are completed within 2-3 business days."
  5. "We revise until you're happy, but revisions still count as active requests. Unlimited revisions means unlimited. We're not done until you are."
  6. "Design ships in Figma with production-ready assets. Code ships in your repo, deployed to your infrastructure. We don't hand off decks - we hand off working systems."
  7. "Yes. We integrate through Slack and adapt to your workflows. We can work alongside your engineers, or ship independently if you don't have a technical team yet."
- Model interaksi menurut Tole: accordion (klik untuk buka/tutup). Keadaan default (terbuka/tertutup) TIDAK tercatat.

### 7.11 Closing CTA
- Kalimat (verbatim, verified via search): "Let's build something."
- Tombol: "Book a Call" (label CTA dari Fase 0; tujuan tautan TIDAK tercatat). Sintesis heading (Tole) + label tombol (Fase 0) dicatat di section 12.

### 7.12 Footer
- TIDAK ADA kolom footer terpisah (per Fase 0). Tautan bawah (per Fase 0): Work, Services, Approach, Writing, Get in touch.
- Grup "RESOURCES" (per Fase 0): Writing, Twitter / X, LinkedIn, Terms of Service.
- Baris copyright / tahun / kredit TIDAK tercatat — jangan dibuat.
- URL tujuan tiap tautan footer TIDAK tercatat (kecuali Writing → /blog) — lihat section 12.

### 7.13 Case study Resonant (/work/resonant)
- H1 (verbatim): "Resonant"
- Intro — TERPOTONG di ekstraksi Fase 0, dipertahankan persis seperti tercatat, JANGAN dilengkapi: "Mid-market companies know they need AI. What they don't have is a credible path from pilot to produc…"
- Detail (verbatim):
  - Timeframe: "March 2026 – Present"
  - Role: "Own Product"
  - Website: "withresonant.com"
- Scope (verbatim, bernomor):
  - "Brand Design" — 01
  - "Agent Native Interfaces" — 02
  - "Agentic Design Systems" — 03
  - "Prototyping as Design" — 04
  - "Web & Experiential" — 05
  - "Web Apps" — 06
- Sisa isi case study (gambar, paragraf lanjutan, hasil) TIDAK TERCATAT — penanda.

### 7.14 Writing (/blog)
- H1 (verbatim): "After hours"
- Filter (verbatim): All / Engineering / Research / Announcements. Kategori tiap artikel TIDAK tercatat — lihat section 12.
- Artikel terbaru (verbatim, judul + tanggal):
  - "Your Agent Forgets Who It Is Every Session. Mine Doesn't." — Mar 28, 2026
  - "Designing an Enduring Agent Harness" — Mar 19, 2026
  - "Hanover Park raises $27M to rebuild how private funds actually run." — Mar 18, 2026
- Elemen video: "Video — Unable to play media" muncul di halaman Writing (per Fase 0) — video tidak terputar. Posisi persis elemen ini di halaman TIDAK tercatat — lihat section 12.
- Halaman artikel individual TIDAK dibangun pada pass ini (isi TIDAK tercatat).

### 7.15 Widget chat "Remi" (semua halaman)
- Sapaan (verbatim, per Fase 0): "Hey — I'm Remi, Halftone Studio Press's AI assistant. Anything catch your eye?"
- Widget ini adalah asisten AI (per deskripsi tool "Remi" di section 7.8, ia menangani percakapan prospek). Di replika HANYA tampilannya yang dibangun — bukan chatbot sungguhan dan tidak terhubung ke layanan apa pun.
- Keadaan default widget (terbuka sebagai panel atau tertutup sebagai bubble) TIDAK tercatat — lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Anchor nav: klik Work/Services/Pricing/Approach → melompat ke section homepage terkait. Klik Writing (nav RESOURCES / footer) → /blog. Klik nama proyek "Resonant" di work index → /work/resonant.
- Work index: kartu proyek (thumbnail stand-in + nama). Hover lift pada kartu TIDAK teramati — generation prompt lama Tole yang mewajibkannya adalah instruksi format lama, bukan observasi; tidak dibangun.
- Stats: teks statis. Count-up saat masuk viewport TIDAK teramati — tidak dibangun.
- FAQ: accordion (per Tole) — klik untuk buka/tutup jawaban. Keadaan default TIDAK tercatat; replika memakai semua tertutup.
- Filter blog: All / Engineering / Research / Announcements — opsi tercatat; perilaku filter dan kategori tiap artikel TIDAK tercatat (lihat section 12). Di replika, klik filter hanya mengubah keadaan aktif tombol; daftar tidak berubah karena pemetaan kategori tidak tercatat.
- Widget Remi: tampilan panel sapaan saja; bukan chatbot fungsional; tidak ada input percakapan yang dibangun (input TIDAK teramati).
- Reveal fade-and-rise saat scroll, header mendapat background/shadow setelah scroll, highlight pricing card saat hover: TIDAK teramati — semua itu hanya ada di generation prompt lama Tole; tidak dibangun.
- State komponen: empty/no-data, loading, error, hover sistematis TIDAK tercatat. Satu-satunya state error yang teramati: video di halaman Writing ("Video — Unable to play media") dan halaman /work ("404 — Page not found", tidak dibangun).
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

## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs publik. Satu-satunya alur: navigasi — klik tautan nav/menu/footer → halaman/section terkait; klik "Book a Call" → tujuan TIDAK tercatat; klik "Learn More" (Control Tower) → tujuan TIDAK tercatat.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Replika memakai fallback responsif dasar (kolom ditumpuk di layar sempit) — ini ASUMSI, bukan hasil observasi, dan dicatat sebagai perbedaan di laporan verifikasi.

## 11. YANG TIDAK ADA
- Tidak ada halaman indeks /work — /work mengembalikan "404 — Page not found" (terkonfirmasi Fase 0); jangan dibangun.
- Tidak ada testimonial/quote di homepage (terkonfirmasi Fase 0).
- Tidak ada subhead terpisah di hero (H1 saja).
- Tidak ada kolom footer terpisah; tidak ada baris copyright yang tercatat.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, atau newsletter signup yang teramati.
- Tidak ada tombol "Let's work together" di kartu pricing (hanya ada di generation prompt lama Tole).
- Tidak ada deskripsi satu baris di bawah nama proyek work index (rekomendasi audit lama Tole, bukan situs asli).
- Tidak ada baris "Not sure? Start with a call" di bawah pricing (rekomendasi audit lama Tole, bukan situs asli).
- Tidak ada tombol CTA di hero yang tercatat.
- Tidak ada section stats/closing yang terverifikasi gelap/inverted — generation prompt lama Tole menyebutnya sebagai saran desain, bukan observasi.
- Tidak ada animasi count-up stats, hover lift kartu, fade-reveal scroll, atau header berubah saat scroll yang terverifikasi — semua itu hanya ada di generation prompt lama Tole.
- Aplikasi/dashboard di balik login tidak ada — tidak ada login/paywall.

## 12. YANG BELUM PASTI
- KONFLIK ARSITEKTUR: generation prompt lama Tole menyebut situs ini satu halaman ("one single-page site"). Fase 0 (browser live, 22 Nov 2026) membuktikan multi-page: homepage + /work/<slug> + /blog, dan /work mengembalikan 404. Build mengikuti FASE 0.
- KONFLIK NAV/CTA: generation prompt lama Tole menyebut nav (Work, Approach, Pricing, Contact) + tombol "Let's build something". Fase 0 mengamati anchor Work, Services, Pricing, Approach + grup RESOURCES (Writing, Twitter / X, LinkedIn, Terms of Service) + CTA "Book a Call". Build mengikuti FASE 0.
- KONFLIK/SELISIH LAIN (Tole vs Fase 0): tombol "Let's work together" di kartu pricing, section stats/closing gelap (inverted), count-up stats, hover lift kartu, fade-reveal, header berubah saat scroll, deskripsi satu baris di bawah nama proyek, baris "Not sure?" di bawah pricing — semuanya HANYA ada di generation prompt/rekomendasi audit lama Tole, tidak terobservasi. Sengaja TIDAK dibangun; aturan Moy melarang menambah.
- Section Services: hanya anchor nav-nya yang terkonfirmasi (Fase 0). Judul, isi, dan posisi section di homepage TIDAK tercatat di kedua sumber. Di build, penanda ditempatkan setelah Work index — posisi ini adalah pendekatan, bukan observasi.
- Section homepage di luar hero (Approach, Stats, Trust, Tools, Pricing, FAQ, Closing): kontennya "verified via search" dari halaman situs sendiri (Tole), BUKAN dari direct live fetch homepage — karena direct fetch hanya mengembalikan hero + daftar klien (20 baris). Urutan relatif section-section ini mengikuti urutan tercantum Tole dan belum dikonfirmasi lewat observasi browser penuh.
- FAQ: ketujuh JAWABAN tercatat verbatim, tetapi PERTANYAAN tiap jawaban TIDAK tercatat di kedua sumber. Jangan karang pertanyaan. Keadaan default accordion (terbuka/tertutup) juga tidak tercatat.
- Stats: casing label (huruf besar semua atau tidak) TIDAK terverifikasi; apakah angka menghitung naik (count-up) TIDAK teramati.
- Trust line: nama/logo brand yang dipercaya TIDAK tercatat.
- Work index: isi tiap thumbnail proyek TIDAK tercatat; deskripsi proyek TIDAK tercatat; isi halaman case-study selain Resonant TIDAK tercatat.
- Case study Resonant: intro TERPOTONG ("…from pilot to produc…") — jangan dilengkapi. Sisa isi case study (gambar, paragraf lanjutan, hasil/metrik) TIDAK tercatat.
- Blog: kategori tiap artikel (Engineering / Research / Announcements) TIDAK tercatat, sehingga perilaku filter tidak bisa direplikasi penuh. Posisi persis elemen "Video — Unable to play media" di halaman TIDAK tercatat. Halaman artikel individual TIDAK tercatat.
- Footer: URL tujuan tiap tautan (selain Writing → /blog) TIDAK tercatat; pengelompokan tautan ke grup TIDAK tercatat selain yang tercantum di 7.12; baris copyright TIDAK tercatat.
- Grup nav "RESOURCES": struktur persis (dropdown atau daftar terpisah) TIDAK terverifikasi; di build ditampilkan sebagai dropdown.
- Widget Remi: keadaan default (panel terbuka vs bubble tertutup) TIDAK tercatat; di build ditampilkan sebagai bubble yang bisa diklik untuk membuka panel sapaan.
- Closing CTA: sintesis — heading "Let's build something." dari Tole, label tombol "Book a Call" dari Fase 0. Apakah tombol di closing CTA memang berlabel "Book a Call" TIDAK terverifikasi terpisah; tujuan tautan TIDAK tercatat.
- Format tampilan "Example projects" di kartu pricing (chip/tag atau teks biasa) TIDAK tercatat.
- Perilaku header saat scroll, loader/preloader (hanya "putih kosong di awal" yang teramati — tidak ada UI loader), radius sudut, bayangan, garis pemisah, lebar maksimum, padding sisi: TIDAK tercatat.
- Semua nilai hex dan nama font: TIDAK ADA yang dipublikasikan di sumber mana pun — jangan karang. Nilai CSS netral di build adalah pilihan implementasi.
- 2025 vs SAAT INI: entri Lapa Ninja (Mar 2025) memakai copy era galeri: "Halftone Studio Press is the design partner founders trust when speed and quality matter. We craft conversion-driven websites, pitch decks, and impactful brands that help startups stand out and sell more." Live site sudah repositioning ke AI-native/agentic. Spesifikasi dan build mengikuti live site 22 Nov 2026; copy galeri tidak dibangun.
- Layout tablet/mobile: belum terverifikasi. Halaman di balik login/paywall: tidak ada yang teramati.
- KONFLIK §8A (observasi live batch 8, 23 Nov 2026): (a) DARK-MODE TOGGLE ADA — live site punya tombol bulan di kanan atas yang membalik seluruh halaman putih→hitam (dan ikon bulan↔matahari); §11 spesifikasi ini yang menyatakan "tidak ada toggle gelap/terang" TERBANTAH. (b) NAV PANEL, BUKAN NAV INLINE — live nav dibuka lewat tombol grid 3×3 menjadi panel hitam berisi Work/Services/Pricing/Approach/Book a Call + RESOURCES; panel terbuka saat pertama load setelah intro; klaim lama "header mendapat background/shadow setelah scroll" tidak terverifikasi. (c) WORK INDEX BERUPA THUMBNAIL MELINGKAR SCATTER — sembilan thumbnail melingkar berkerumun di tengah hero lalu menyebar/membesar-mengecil mengikuti scroll dan parallax mouse; nama proyek besar ada di DOM tapi TIDAK ter-render terlihat di hero; klaim lama "hover lift kartu + thumbnail tampil" dibantah (hover TIDAK memperbesar lingkaran atau mengungkap nama). (d) FAQ accordion, count-up stats, highlight pricing, fade-and-rise section — tidak terverifikasi / tidak dites di observasi batch 8. (e) Animasi balasan chat Remi BELUM TERAMATI — widget tidak mau terbuka di sesi itu (tombol prompt "covered"), bukan bukti chat tidak menganimasikan. (f) Halaman /blog tidak dibuka di batch 8 — video Writing tetap BELUM TERAMATI.
- Foto/gambar berhak cipta: thumbnail proyek dan gambar hero tidak bisa disalin mentah — replika memakai stand-in netral dan mencatatnya sebagai perbedaan di laporan verifikasi.
