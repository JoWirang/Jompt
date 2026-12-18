# SPESIFIKASI REPLIKA — PulseGrid Two (pulsegridtwo.example)
# URL: https://pulsegridtwo.example
# JENIS SITUS: SaaS / landing page (company profile / landing page — penyedia cloud / DevTools)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site + analisis pihak ketiga).
# Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser, godly-fase-0-batch1-2026-11-22.md §4).
# Catatan: SEMUA nilai hex dan nama font di bawah ini berasal dari ANALISIS PIHAK KETIGA atas live site
# (Ping.design, Nov 2026), BUKAN dari PulseGrid Two dan BUKAN dari observasi visual. Nilai-nilai itu
# diperlakukan sebagai "third-party reported" dan ditandai di tiap tempat muncul.
# Tidak ada hex atau nama font lain yang ditambahkan.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/05-railway/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/godly-fase-0-batch1-2026-11-22.md (Fase 0, §4 PulseGrid Two).
# KONFLIK SUMBER: subhead hero, label nav, dan footer berbeda antara catatan Tole dan Fase 0 —
# build mengikuti FASE 0 (observasi browser live, paling baru). Lihat section 12.
# PENTING: entri galeri Godly mengkurasi PulseGrid Two dari feed Godly (crawl Jan 2026; halaman detail
# Godly tidak bisa dibuka 22 Nov 2026; Godly kini redirect ke Recent / recent.design).
# Spesifikasi ini mengikuti LIVE SITE SAAT INI (22 Nov 2026), bukan capture galeri.

---

## 1. IDENTITAS
- Nama situs: PulseGrid Two
- URL: https://pulsegridtwo.example
- JENIS SITUS: SaaS / landing page — penyedia cloud (DevTools / cloud hosting): "the all-in-one intelligent cloud provider" (page title). Maker: PulseGrid Two Corp. (founded 2020 by Jake Cooper, San Francisco) — per catatan Tole. Teknologi yang disebut di catatan Tole: Nixpacks builds / Docker, bare-metal edge network, CLI + MCP servers + agent skills.
- Judul halaman (title tag): "PulseGrid Two | The all-in-one intelligent cloud provider" (per catatan Tole).
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:26 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (bukan screenshot visual) ditambah analisis pihak ketiga (Ping.design, Draftss, Sensei); Fase 0 dari pembukaan homepage + /pricing + /features di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bukan satu halaman. Homepage: https://pulsegridtwo.example
- Nav atas (terverifikasi di Fase 0, browser): Features https://pulsegridtwo.example Templates, Pricing https://pulsegridtwo.example Docs, Changelog, Community, Sign In, Deploy Now.
  - Catatan: catatan Fase 1 Tole TIDAK memverifikasi label nav (text fetch 22 Nov 2026 tidak mengembalikan label nav) — label nav di atas berasal dari Fase 0. URL tiap item nav kecuali Features dan Pricing TIDAK tercatat — lihat section 12.
- Footer (terverifikasi di Fase 0; heading + label tautan): empat kolom —
  - PRODUCTS: Features, Templates, Metal, Pricing, Changelog
  - TEMPLATES: Python, Node.js, Go, Ruby, PHP, Laravel, Postgres, MySQL, Redis, MongoDB
  - RESOURCES: Docs, Guides, Tutorials, Community, Open Source, PulseGrid Two's Blog, Cookbooks, Status, Templates, GitHub, Support, Contact
  - COMPANY: About, Careers, Blog, Press Kit, Brand, Legal, Terms, Privacy, Security, Cookies, Responsible Disclosure
  - Catatan: catatan Fase 1 Tole TIDAK menangkap footer (tidak dicatat di fetch) — isi footer di atas berasal dari Fase 0. URL tiap tautan footer TIDAK tercatat; baris copyright / baris bawah footer TIDAK tercatat — lihat section 12.
- Halaman login/paywall: "Sign In" di header — tidak dimasuki, tidak dibangun. Halaman di balik login (aplikasi PulseGrid Two / dashboard) tidak teramati, tidak dibangun.
- Urutan replikasi (per Fase 0): homepage (/), /pricing, /features. Pada pass ini yang dibangun: homepage + pricing.html + features.html.
- Sifat konten: sebagian besar konten marketing STATIS, dengan elemen interaktif/dinamis: counter live/dinamis di homepage (label "deploys per month", "projects deployed", "builds per day", "hours saved" — nilainya ter-render sebagai "0+" di tampilan yang diekstrak, nilai TIDAK TERTANGKAP — lihat section 12) dan demo deploy interaktif (canvas mock dengan tab). Tautan "Watch the film" mengisyaratkan video, tapi TIDAK ADA video player, audio, peta, atau 3D yang terlihat di homepage itu sendiri. Bahasa: Inggris saja seperti ditampilkan; tidak ada pemilih bahasa terlihat. Tema: GELAP; tidak ada toggle gelap/terang terlihat.

## 3. PALET WARNA (third-party reported — BUKAN nilai observasi)
- Canvas: deep indigo-black, langit malam yang tenang — dilaporkan pihak ketiga sebagai #13111C.
- Panel: dilaporkan #1B2132; permukaan terdalam dilaporkan #0D0C14.
- Teks utama: near-white — dilaporkan #F7F7F8.
- Teks sekunder: muted grey-violet — dilaporkan #878593.
- Aksen ungu: tombol utama dilaporkan #553F83; tautan dan highlight dilaporkan #BF93EC.
- Warna ilustrasi: muted violet, dusty pink, dan slate blue (langit malam hasil lukisan tangan: starry sky dengan layered painted clouds, lebih gelap di atas, lebih hangat dan pink di sudut bawah).
- Tidak ada warna lain; tidak ada gradien kecuali langit lukisan itu sendiri (per catatan Tole).
- Semua hex di atas adalah THIRD-PARTY REPORTED (Ping.design, Nov 2026), bukan dari PulseGrid Two dan bukan dari observasi visual.

## 4. TIPOGRAFI
- Heading dalam serif yang bookish — dilaporkan pihak ketiga: IBM Plex Serif, weight 500 (hero 54px, line-height 1.12, letter-spacing −0.036em, centred, white) — nilai-nilai ini DILAPORKAN PIHAK KETIGA, bukan dipublikasikan PulseGrid Two.
- Body dalam sans — dilaporkan: Inter, 18px di hero, light grey.
- Mono untuk apa pun di dalam product mock-up: nama service, log, label — dilaporkan: JetBrains Mono.
- Satu kata di kalimat hero membawa thin underline — KATA MANA yang digarisbawahi TIDAK tercatat — lihat section 12.
- Tidak ada nama font yang dipublikasikan PulseGrid Two — jangan karang nama font lain; IBM Plex Serif, Inter, dan JetBrains Mono di atas adalah nilai third-party reported.
- Radius sudut: hero container 16px; canvas window 12px; tombol 8px (per catatan Tole). Bayangan: tidak tercatat. Divider: border 1px pada canvas window dan tombol sekunder (per catatan Tole).

## 5. LAYOUT UMUM
- Hero: large rounded container (16px radius, small page margin) berisi ilustrasi langit malam; headline, satu baris teks, dan dua tombol terpusat di dekat atas.
- Product canvas window: dark panel (dilaporkan #0D0C14, 12px radius, 1px border) dengan toolbar (tab, zoom controls) dan service cards yang terhubung di atas dotted grid; panel ini naik dari lower half ilustrasi dan overlap tepi bawahnya.
- Feature sections: serif heading rata kiri, tiga sub-point rows (bold lead + satu kalimat), tautan "Learn more →", dan "Alternative to" logo row di tiga dari lima section.
- Tombol: 8px radius, 44px tinggi; primary ungu (dilaporkan #553F83) dengan 1px border lebih terang dan teks putih diakhiri panah ("Deploy →"); secondary near-black dengan 1px border ("Agents").
- Konsistensi tinggi: satu serif untuk heading, satu sans untuk body, satu mono untuk mockup; satu aksen ungu; pola section yang sama berulang lima kali dengan text dan dark product panels yang bergantian (per catatan Tole).

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — SINTESIS dari kedua sumber; urutan relatif bagian yang hanya ada di satu sumber dicatat di section 12:
1. Header / nav (Features, Templates, Pricing, Docs, Changelog, Community, Sign In, Deploy Now)
2. Hero — headline + subhead + tombol "Deploy →" / "Agents" + tautan "Watch the film" (posisi persis tautan tidak tercatat — lihat section 12) + product canvas mock (tab Deploy / Network / Scale / Monitor / Evolve) + logo row customer/partner (nama tidak terverifikasi — lihat section 12)
3. Build and deploy — "Your whole product in one place"
4. Network and connect — "Instant networking. Zero setup."
5. Scale and grow — "Grow big without the growing pains" (+ "Alternative to" row)
6. Monitor and observe — "Agent-readable logs, metrics, and traces to increase iteration speed" (+ "Alternative to" row)
7. Evolve and collaborate — "Unbroken loops from idea to production" (+ "Alternative to" row)
8. Live usage counter — empat counter ("deploys per month", "projects deployed", "builds per day", "hours saved") + caption
9. Closing / community line — "Join 2M+ developers building with PulseGrid Two →" + "Read customer stories →" (per analisis pihak ketiga — TIDAK terverifikasi di fetch; lihat section 12)
10. Footer — empat kolom (PRODUCTS, TEMPLATES, RESOURCES, COMPANY)

Halaman /pricing (atas ke bawah):
1. Header / nav (sama seperti homepage)
2. H1 "Usage-based pricing" + paragraf pertama "Every project starts free."
3. Paket harga (per catatan Tole — dilaporkan Nov 2026, TIDAK terverifikasi di halaman /pricing itu sendiri; lihat section 12): Free $0, Hobby $5/month, Pro $20/month, Enterprise custom + usage rates + regions
4. Footer (sama seperti homepage)

Halaman /features (atas ke bawah):
1. Header / nav (sama seperti homepage)
2. H1 "Everything you need to ship fast" + paragraf pertama "One-click deploys, built-in databases, and instant rollbacks."
3. Lima feature section (konten dibawa dari homepage — isi /features di luar H1 + paragraf pertama TIDAK tercatat terpisah; lihat section 12)
4. Footer (sama seperti homepage)

## 7. PER SECTION
### 7.1 Header / nav
- Kiri: logo PulseGrid Two (bentuk logo TIDAK tercatat — lihat section 12; di replika dipakai wordmark teks "PulseGrid Two").
- Tengah/kanan: Features, Templates, Pricing, Docs, Changelog, Community, Sign In, Deploy Now (urutan seperti tercantum di Fase 0).
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat di kedua sumber — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang di header.

### 7.2 Hero
- Headline (per analisis pihak ketiga — Draftss, Sensei — TIDAK terverifikasi di text fetch; lihat section 12): "Ship software peacefully"
  - Catatan: audit lama (Mei 2026) melaporkan hero line berbeda, "Bring your code, we handle the rest" — hero sudah berubah setidaknya sekali sejak itu.
- Subhead (verbatim, terverifikasi Fase 0 — browser live, mengikuti Fase 0 atas konflik dengan catatan Tole): "Focus on shipping code. Ship in seconds. From prototypes to production, PulseGrid Two helps you build, deploy, and scale."
  - KONFLIK: catatan Tole (dari analisis pihak ketiga) menyebut subhead "With the all-in-one intelligent cloud provider". Build mengikuti Fase 0. Lihat section 12.
- Tombol: "Deploy →" (primary ungu, langsung ke new project — per analisis pihak ketiga) dan "Agents" (secondary).
- Tautan "Watch the film" ada di homepage (per Fase 0) — posisi persis dan targetnya TIDAK tercatat; tidak ada video player terlihat di homepage — jangan dibangun sebagai pemutar video. Lihat section 12.
- Hero art: hand-painted illustration of clouds at night — starry sky dengan layered painted clouds, lebih gelap di atas, lebih hangat dan pink di sudut bawah — di dalam large rounded container. Product canvas window naik dari lower half ilustrasi dan overlap tepi bawahnya.
- Satu kata di kalimat hero membawa thin underline — kata mana TIDAK tercatat (lihat section 12); di replika underline TIDAK diterapkan pada kata tertentu.
- Product canvas mock (per catatan Tole): window gelap (dilaporkan #0D0C14, 12px radius, 1px border) dengan toolbar (tab, zoom controls) dan service cards yang terhubung di atas dotted grid; headed by "Deploy your app to production effortlessly", dengan view "New Project" dan "Dashboard"; tab: Deploy, Network, Scale, Monitor, Evolve.
- Logo row customer/partner di bawah mockup menambah social proof (per analisis pihak ketiga; NAMA-NAMA TIDAK terverifikasi di fetch) — lihat section 12.

### 7.3 Build and deploy
- Heading (verbatim): "Your whole product in one place"
- Paragraf (verbatim): "Services, databases, workers, and cron jobs on one canvas. Connect a repo or point your agent at it, and PulseGrid Two handles config, builds, and previews."
- Tautan: "Learn more →"
- Sub-points (verbatim):
  - "See your infrastructure" — "Craft on a visual canvas that makes your entire stack visible at a glance."
  - "Correct config. All the time" — "PulseGrid Two reads your code and sets the right settings, automatically."
  - "Edit anything in context" — "Modify settings directly from the canvas. YAML optional."
- Tidak ada "Alternative to" row di section ini (per catatan Tole).

### 7.4 Network and connect
- Heading (verbatim): "Instant networking. Zero setup."
- Paragraf (verbatim): "Private networking, public endpoints, SSL, load balancing, and DDoS protection are live from the moment you deploy, so neither you nor your agents have to wire them up."
- Tautan: "Learn more →"
- Sub-points (verbatim):
  - "Private, fast connections by default" — "100 Gbps internal networking without VPC configuration."
  - "Protocol detection built-in" — "HTTP, TCP, gRPC, WebSockets handled automatically."
  - "Protected at our own edge" — "Traffic runs through our bare-metal edge network with DDoS protection built in, plus one-click Under Attack mode when you need it."
- Tidak ada "Alternative to" row di section ini (per catatan Tole).

### 7.5 Scale and grow
- Heading (verbatim): "Grow big without the growing pains"
- Paragraf (verbatim): "Take a single instance to a global deployment without picking instance sizes. Pay only for the CPU and RAM your code actually uses, with hard spending limits so there are no surprise bills."
- Tautan: "Learn more →"
- Sub-points (verbatim):
  - "Handle more load and traffic" — "Scale CPU and RAM or add replicas with load balancing."
  - "Reach users faster globally" — "Run your application closer to where your users are."
  - "Pay for the work, not the box" — "Usage-based pricing, metered by the minute. No idle headroom to pay for."
- "Alternative to" row (logo, greyscale, kecil): Kubernetes, Amazon ECS, Nomad, Better Stack.

### 7.6 Monitor and observe
- Heading (verbatim): "Agent-readable logs, metrics, and traces to increase iteration speed"
- Paragraf (verbatim): "Trace requests, monitor resource usage, set custom alerts, and track logs. Full visibility from the moment you deploy, so you and your agents can debug issues and check fixes against real traffic."
- Tautan: "Learn more →"
- Sub-points (verbatim):
  - "All your metrics in one dashboard" — "Create custom dashboards with metrics from any service."
  - "Alerts that reach you" — "Slack, Discord, or emails the moment conditions you specify are met."
  - "Contextual debugging" — "Logs and traces next to your code, for you and your agents. No switching tools."
- "Alternative to" row (logo, greyscale, kecil): Datadog, Sentry, Grafana.

### 7.7 Evolve and collaborate
- Heading (verbatim): "Unbroken loops from idea to production"
- Paragraf (verbatim): "Spin up an isolated environment for every PR or agent task, with your services and config cloned from production. Preview every change, and roll back any deploy in one click."
- Tautan: "Learn more →"
- Sub-points (verbatim):
  - "Every agent gets its own environment" — "Run agents in parallel without stepping on each other or on production."
  - "Preview every PR" — "Every pull request gets its own preview. No surprises after merge."
  - "Undo mistakes in seconds" — "Rollback to any previous version instantly when something breaks."
- "Alternative to" row (logo, greyscale, kecil): Terraform, Spacelift.

### 7.8 Live usage counter
- Empat counter live/dinamis dengan label (verbatim, per Fase 0): "deploys per month", "projects deployed", "builds per day", "hours saved".
- NILAI TIDAK TERTANGKAP: nilai ter-render sebagai "0+" di tampilan yang diekstrak (Fase 0) / "0+ deploys per month (and counting)" (fetch Tole, 22 Nov 2026). Angka sebenarnya TIDAK TERTANGKAP — JANGAN dikarang. Di replika, label ditampilkan dengan nilai penanda "0+" seperti terekstrak, ditambah penanda bahwa nilai live tidak tertangkap (snapshot 22 Nov 2026). Lihat section 12.
- Caption (verbatim, per catatan Tole): "Real-time usage showing totals for users and services, along with 30-day deploys, requests, and logs."

### 7.9 Closing / community line
- (Per analisis pihak ketiga — TIDAK terverifikasi di fetch; lihat section 12):
  - "Join 2M+ developers building with PulseGrid Two →"
  - "Read customer stories →"

### 7.10 Footer
- Empat kolom dengan heading (verbatim): PRODUCTS, TEMPLATES, RESOURCES, COMPANY.
- PRODUCTS: Features, Templates, Metal, Pricing, Changelog
- TEMPLATES: Python, Node.js, Go, Ruby, PHP, Laravel, Postgres, MySQL, Redis, MongoDB
- RESOURCES: Docs, Guides, Tutorials, Community, Open Source, PulseGrid Two's Blog, Cookbooks, Status, Templates, GitHub, Support, Contact
- COMPANY: About, Careers, Blog, Press Kit, Brand, Legal, Terms, Privacy, Security, Cookies, Responsible Disclosure
- Baris copyright / baris bawah footer TIDAK tercatat di kedua sumber — tidak dibangun. Alamat/email/telepon TIDAK tercatat.

### 7.11 /pricing — isi
- H1 (verbatim, terverifikasi Fase 0): "Usage-based pricing"
- Paragraf pertama (verbatim, terverifikasi Fase 0): "Every project starts free."
- Paket (per catatan Tole — harga PulseGrid Two seperti dilaporkan Nov 2026; TIDAK terverifikasi di halaman /pricing itu sendiri — lihat section 12):
  - Free $0 (one-time $5 trial credit, then $1/month usage credit)
  - Hobby $5/month including $5 of usage
  - Pro $20/month per workspace including $20 of usage, unlimited seats
  - Enterprise custom
- Usage rates (dilaporkan Nov 2026): memory $10/GB-month, CPU $20/vCPU-month, volumes $0.15/GB-month, egress $0.05/GB.
- Regions (dilaporkan Nov 2026): US West (California), US East (Virginia), EU West (Amsterdam), Southeast Asia (Singapore).

### 7.12 /features — isi
- H1 (verbatim, terverifikasi Fase 0): "Everything you need to ship fast"
- Paragraf pertama (verbatim, terverifikasi Fase 0): "One-click deploys, built-in databases, and instant rollbacks."
- Isi selebihnya TIDAK tercatat terpisah dari homepage — lima feature section (7.3–7.7) dibawa dari homepage; lihat section 12.

## 8. KOMPONEN & INTERAKSI
- Hero container: large rounded container (16px radius, small page margin) berisi ilustrasi langit malam; headline, satu baris teks, dan dua tombol terpusat di dekat atas.
- Product canvas window: dark panel (dilaporkan #0D0C14, 12px radius, 1px border) dengan toolbar (tab, zoom controls) dan service cards yang terhubung di atas dotted grid; overlap tepi bawah ilustrasi hero.
- Tab canvas: Deploy, Network, Scale, Monitor, Evolve — tab mengganti view canvas (per catatan Tole). Isi tiap view tab SELAIN nama tab TIDAK tercatat rinci — di replika, tab mengganti state aktif dan label view ("New Project" / "Dashboard" — view yang tercatat) tanpa mengarang isi view. Lihat section 12.
- Buttons: 8px radius, 44px tinggi; primary ungu (dilaporkan #553F83) dengan 1px border lebih terang dan teks putih diakhiri panah ("Deploy →"); secondary near-black dengan 1px border ("Agents").
- Feature sections: serif heading rata kiri, tiga sub-point rows (bold lead + satu kalimat), tautan "Learn more →", dan "Alternative to" logo row di tiga dari lima section.
- "Alternative to" logo rows: small greyscale competitor logos (Kubernetes / Amazon ECS / Nomad / Better Stack; Datadog / Sentry / Grafana; Terraform / Spacelift) — di replika berupa teks nama (logo perusahaan lain tidak disalin).
- Live counter: angka real-time dengan explanatory caption; nilai TIDAK TERTANGKAP (lihat 7.8).
- Animasi (per catatan Tole, generation prompt — dideskripsikan, TIDAK terverifikasi di fetch): bintang di ilustrasi hero berkelip sangat halus; awan bergerak nyaris tak terlihat; canvas window naik ke tempatnya saat load; service cards highlight saat hover dan menunjukkan connecting lines; feature sections reveal saat scroll; "Learn more →" underline saat hover. Gerakan lambat dan tenang. Di replika, animasi ini dibangun seminimal mungkin (twinkle halus, reveal saat scroll) — gerakannya adalah pendekatan, bukan hasil observasi frame-per-frame. Lihat laporan verifikasi.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 6 gerakan. Belum teramati: 11 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Bintang berkelip di ilustrasi hero | auto | Bintang di ilustrasi langit malam berkelip sangat halus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 2 | Awan bergerak (drift) | auto | Awan bergerak nyaris tak terlihat | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 3 | Canvas window naik saat load | load | Jendela canvas produk naik ke tempatnya saat halaman dimuat | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 4 | Service cards highlight + connecting lines | hover | Kartu service di dotted grid ter-highlight saat hover dan menunjukkan garis penghubung | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 5 | Feature sections reveal saat scroll | scroll | Section fitur muncul saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | "Learn more →" underline saat hover | hover | Tautan "Learn more →" bergaris bawah saat hover | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 7 | Tab canvas ganti view | klik | Tab Deploy / Network / Scale / Monitor / Evolve mengganti view canvas; isi tiap view selain nama tab tidak tercatat | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi live 23 Nov 2026 menunjukkan sequence auto-play, bukan ganti view per klik — lihat baris 13 dan §12) |
| 8 | Live counter angka real-time | waktu | Angka counter ("deploys per month", "projects deployed", "builds per day", "hours saved") bertambah real-time; nilai live tidak tertangkap, terekstrak sebagai "0+" | tidak tercatat | TIDAK terverifikasi di observasi — observasi live 23 Nov 2026: label dan nilai counter berbeda (lihat baris 16 dan §12) |
| 9 | Video player ("Watch the film") | klik | Tautan "Watch the film" ada, tetapi tidak ada video player terlihat di homepage | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 (tidak ada elemen video terlihat; Fase 0) |
| 10 | Loader/preloader | load | Tidak diketahui apakah ada loader saat halaman dimuat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati frame pertama (observasi batch 3: first paint langsung hero hitam, tanpa layar loader yang jelas) |
| 11 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll homepage dan amati header |
| 12 | Hero load-in | load | First paint: hero hitam dengan glow ungu, pill placeholder abu di nav, satu gambar besar pending; setelah ~6 detik ilustrasi langit malam (bintang, awan, pegunungan) ter-load dan jendela app "New Project" terisi | ~6 detik | Terverifikasi — observasi live 23 Nov 2026 |
| 13 | Hero deploy sequence (Deploy → Network → Scale → Monitor → Evolve) | auto, kontinu | Animasi bertahap auto-play yang berputar Deploy → Network → Scale → Monitor → Evolve; tiap stage punya progressbar bernama ("deploy animation progress", "network animation progress", "scale animation progress", "monitor animation progress", "evolve animation progress") yang terisi 0→100%, dan panel crossfade ke konten stage: Deploy = build log ("DEPLOYING › Creating Containers", timestamp 00:04:40–00:06:20); Scale = kartu "High CPU usage" + selector replicas (10/5/4/3/2/1); Monitor = grafik memory/latency + error log | ~4–7 detik per stage (Deploy 100% ~6 detik setelah load, Scale 100% ~14 detik setelah load) | Terverifikasi — observasi live 23 Nov 2026 |
| 14 | Deploy-animation pause saat off-screen | scroll | Sequence tetap di "Monitor 100%" selama beberapa aksi scroll saat hero di luar layar, mengindikasikan autoplay berhenti saat tidak terlihat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: verifikasi apakah autoplay benar-benar pause saat hero off-screen (hipotesis batch 3, belum terverifikasi) |
| 15 | Kereta di rel (train on a rail) | scroll | Glyph kereta berjalan ke bawah mengikuti garis track vertikal di kiri section "Your whole product in one place" saat scroll, berubah oranye untuk section aktif (terlihat di atas rel, lalu di samping "Grow big", dengan kereta abu kedua memasuki section "Monitor"); reversal saat scroll-up belum terverifikasi | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 16 | Usage counter real-time (Users / Services / Deployments / Requests / Logs) | scroll into view | Counter mulai dari semua nol ("Users 0000000, Services 000000000, Deployments 000000000, Requests 00000000000000, Logs 000000000000") dan terisi ke nilai asli: "242.1M+ deploys per month", Users 4,963,235, Services 17,309,722, Deployments 242,161,248, Requests 345,917,421,411, Logs 1,020,… | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 (before/after; frame counting di tengah tidak tertangkap) |
| 17 | Customer logo strip (Nous Research, Clay, Black Forest Labs, Polymarket, Comcast, Red Bull, Twilio, Corsair…) | — | Baris statis; tiap logo muncul sekali di DOM; tidak ada gerakan yang teramati | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 (statis, tanpa gerakan) |

- State komponen: empty/no-data state, loading state, error state, hover state sistematis — TIDAK tercatat di kedua sumber. Filter/sort/search — tidak ada yang tercatat. Pagination/load more/infinite scroll — tidak tercatat.

## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di landing site publik. Satu-satunya alur: navigasi — klik tautan nav/menu → halaman terkait; klik "Sign In" / "Deploy Now" → aplikasi yang di-gate (tidak dimasuki saat observasi); klik tautan footer → halaman terkait.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.

## 11. YANG TIDAK ADA
- Tidak ada teks quote/testimonial pelanggan yang terlihat di homepage (terkonfirmasi Fase 0) — jangan dikarang quote.
- Tidak ada video player, audio, peta, atau 3D yang terlihat di homepage (terkonfirmasi Fase 0) — tautan "Watch the film" ada, tapi jangan dibangun sebagai pemutar video.
- Tidak ada pengalih bahasa di header atau footer; tidak ada toggle gelap/terang (tema gelap; terkonfirmasi Fase 0).
- Tidak ada form, kolom pencarian, keranjang, atau checkout di landing publik.
- Tidak ada popup, modal, atau banner cookie yang teramati selama kunjungan.
- Tidak ada newsletter signup yang teramati.
- Tidak ada pricing di homepage — harga hanya di halaman /pricing (per catatan Tole).
- Aplikasi/dashboard di balik login tidak dibangun; hanya dicatat sebagai batasan.
- Catatan format lama Tole (bagian "ROBUSTNESS" di generation prompt-nya) merekomendasikan MEMPERBAIKI counter "0+" (tampilkan angka real/terverifikasi atau hilangkan) dan MENULIS ULANG subhead hero serta MENDEMOSIKAN tombol "Agents" menjadi text link — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah/memperbaiki: replika TIDAK menulis ulang subhead, TIDAK mendemosikan "Agents", dan TIDAK mengarang angka counter. Subhead mengikuti Fase 0 (live), counter menampilkan nilai penanda "0+" seperti terekstrak. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK SUBHEAD HERO: catatan Tole (analisis pihak ketiga: Draftss, Sensei) menyebut "With the all-in-one intelligent cloud provider"; Fase 0 (browser live, 22 Nov 21:20–21:26 WIB) mengamati "Focus on shipping code. Ship in seconds. From prototypes to production, PulseGrid Two helps you build, deploy, and scale." Build mengikuti Fase 0 (observasi live langsung, paling baru). Kemungkinan hero berubah antar waktu atau subhead analisis sudah kedaluwarsa; perlu cek ulang live.
- Headline hero "Ship software peacefully" — per analisis pihak ketiga (Draftss, Sensei), TIDAK terverifikasi di text fetch Tole; audit lama Mei 2026 melaporkan "Bring your code, we handle the rest". Headline di replika memakai versi terbaru yang dipublikasikan; perlu verifikasi live.
- NILAI COUNTER TIDAK TERTANGKAP: keempat counter ("deploys per month", "projects deployed", "builds per day", "hours saved") ter-render sebagai "0+" di tampilan yang diekstrak (Fase 0) / "0+ deploys per month (and counting)" (fetch Tole). Nilai live sebenarnya tidak tertangkap; di replika ditampilkan label + nilai penanda "0+" seperti terekstrak, BUKAN angka karangan. Perlu observasi ulang live dengan counter yang sudah termuat penuh.
- "Watch the film": tautan ada (Fase 0), tapi posisi persis, target, dan isi video TIDAK tercatat; tidak ada video player terlihat di homepage. Jangan karang video; perlu cek ulang live.
- Kata yang digarisbawahi (thin underline) di kalimat hero — kata mana TIDAK tercatat; underline tidak diterapkan di replika.
- Logo row customer/partner di bawah mockup — nama-nama TIDAK terverifikasi di fetch (hanya "per analisis"); di replika logo row TIDAK dibangun dengan nama (hanya penanda) — lihat laporan verifikasi.
- Closing line "Join 2M+ developers building with PulseGrid Two →" dan "Read customer stories →" — per analisis pihak ketiga, TIDAK terverifikasi di fetch.
- Bentuk logo PulseGrid Two (mark/wordmark) TIDAK tercatat; di replika dipakai wordmark teks "PulseGrid Two" sebagai pendekatan.
- URL tiap item nav (kecuali Features /features dan Pricing /pricing) dan tiap tautan footer TIDAK tercatat.
- Baris copyright / baris bawah footer, alamat, email, telepon TIDAK tercatat — tidak dibangun.
- Isi tiap view tab canvas (Deploy / Network / Scale / Monitor / Evolve) SELAIN nama tab dan view "New Project" / "Dashboard" TIDAK tercatat rinci; nama service di dalam canvas TIDAK tercatat.
- Detail paket /pricing (Free $0, Hobby $5/month, Pro $20/month, Enterprise custom, usage rates, regions) — dilaporkan Nov 2026 oleh catatan Tole, TIDAK terverifikasi di halaman /pricing itu sendiri (Fase 0 hanya mencatat H1 + paragraf pertama). Perlu verifikasi di /pricing live.
- Isi /features di luar H1 + paragraf pertama TIDAK tercatat terpisah; lima feature section di features.html dibawa dari konten homepage (7.3–7.7) sebagai pendekatan, bukan hasil observasi halaman /features.
- Urutan relatif section (khususnya posisi counter vs closing vs logo row) adalah sintesis Tole + Fase 0 — urutan persis TIDAK terverifikasi frame-per-frame.
- Animasi (twinkle bintang, drift awan, canvas naik saat load, reveal saat scroll, hover service cards) — dideskripsikan di catatan Tole, TIDAK terverifikasi di fetch; replika membangun pendekatan minimal.
- REVISI §8A 23 Nov 2026 (observasi live batch 3): klaim lama yang TIDAK terverifikasi / dibantah live:
  - TAB CANVAS BUKAN KLIK: spesifikasi lama menyebut tab Deploy / Network / Scale / Monitor / Evolve mengganti view saat diklik; live 23 Nov 2026 menunjukkan sequence AUTO-PLAY yang berputar Deploy → Network → Scale → Monitor → Evolve dengan progressbar bernama per stage (baris §8A 13). Ganti view per klik tidak teramati.
  - LABEL DAN NILAI COUNTER BERBEDA: spesifikasi lama menyebut empat counter ("deploys per month", "projects deployed", "builds per day", "hours saved") dengan nilai "0+"; live 23 Nov 2026 menunjukkan lima counter (Users, Services, Deployments, Requests, Logs) yang mulai dari nol dan terisi ke nilai asli (Users 4,963,235, Services 17,309,722, Deployments 242,161,248, Requests 345,917,421,411, Logs 1,020,…, "242.1M+ deploys per month") — baris §8A 16. Label lama dan nilai "0+" dibantah.
  - LOGO ROW: nama-nama logo customer/partner kini teramati live (Nous Research, Clay, Black Forest Labs, Polymarket, Comcast, Red Bull, Twilio, Corsair…) dan barisnya STATIS tanpa gerakan (baris §8A 17) — nama-nama ini sebelumnya tidak terverifikasi.
  - Gerakan baru terverifikasi live: hero load-in ~6 detik (baris 12), kereta di rel saat scroll (baris 15). Hipotesis yang BELUM terverifikasi: autoplay deploy sequence pause saat hero off-screen (baris 14); reversal kereta saat scroll-up; apakah sequence loop kembali ke Deploy.

- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Semua nilai hex dan nama font: third-party reported (Ping.design, Nov 2026), bukan dari PulseGrid Two dan bukan dari observasi visual — perlakukan sebagai laporan pihak ketiga, bukan nilai terverifikasi.
- Perilaku header saat scroll (fixed? menyusut?): tidak tercatat di kedua sumber.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login/paywall: aplikasi PulseGrid Two di balik "Sign In" / "Deploy Now" — isi tidak teramati, tidak dibangun.
- Konten dinamis: counter live hanya bisa jadi snapshot observasi 22 Nov 2026 (dan snapshot itu pun nilainya tidak tertangkap).
- Foto/gambar berhak cipta: ilustrasi langit malam lukisan tangan dan product screenshot tidak bisa disalin mentah — replika memakai stand-in gradien CSS + mockup UI yang dibangun ulang dari teks terekam, dan mencatatnya sebagai perbedaan di laporan verifikasi.
