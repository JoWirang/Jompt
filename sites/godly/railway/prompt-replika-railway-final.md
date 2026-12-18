# PROMPT FINAL — REPLIKA 1:1 PulseGrid Two (pulsegridtwo.example)
# URL: https://pulsegridtwo.example
# JENIS SITUS: SaaS / landing page (penyedia cloud / DevTools)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch) | Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser)
# Catatan: semua hex dan nama font adalah THIRD-PARTY REPORTED (Ping.design, Nov 2026),
# BUKAN dari PulseGrid Two dan BUKAN dari observasi visual.
# Spesifikasi lengkap: replika-railway-spesifikasi.md. Laporan perbedaan:
# replika-railway-laporan-beda.md. Replika hasil build:
# PulseGrid Two/index.html (+ pricing.html, features.html).
# Entri galeri Godly mengkurasi PulseGrid Two dari feed Godly (crawl Jan 2026; halaman detail
# Godly tidak bisa dibuka 22 Nov 2026); replika ini mengikuti LIVE SITE SAAT INI
# (22 Nov 2026), bukan capture galeri.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
PulseGrid Two (https://pulsegridtwo.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks,
angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Focus on shipping code. Ship in seconds. From prototypes to
  production, PulseGrid Two helps you build, deploy, and scale." tetap begitu.
  "Correct config. All the time" tetap begitu. "100 Gbps internal networking without VPC
  configuration." tetap begitu.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Tidak ada typo yang tercatat — jangan menciptakan
  "perbaikan" apa pun.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "$5/month" jangan jadi "$5.00". "100 Gbps" jangan
  jadi "100GBps". Counter live TIDAK BOLEH dikarang angkanya — nilainya tidak tertangkap
  (hanya "0+" seperti terekstrak); tampilkan label + nilai penanda "0+" dengan penanda
  jujur, JANGAN mengarang angka.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah quote/testimonial
  pelanggan di homepage — situs asli TIDAK punya quote yang terlihat di homepage.
  JANGAN tambah pemutar video — tautan "Watch the film" ada, tapi tidak ada video
  player terlihat di homepage. JANGAN tambah pricing di homepage.
- JANGAN UBAH MODEL INTERAKSI. Lima tab canvas (Deploy, Network, Scale, Monitor, Evolve)
  mengganti view canvas — jangan dibuat accordion. Counter live aslinya dinamis —
  jangan dibuat statis tanpa penanda, dan jangan dikarang angkanya.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page; homepage + /pricing +
  /features tetap begitu; jangan jadikan satu halaman panjang, jangan tambah halaman
  Templates/Docs/Changelog/Community yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. "Alternative to" row hanya ada di Scale, Monitor, dan Evolve —
  jangan ditambahkan ke Build and deploy atau Network and connect.
- JANGAN UBAH BERAT FONT. Heading aslinya weight 500 (dilaporkan pihak ketiga) — jangan
  dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada teks scramble/glitch yang tercatat.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Ilustrasi langit malam lukisan tangan berhak
  cipta — pakai stand-in gradien (muted violet, dusty pink, slate blue) dan mockup UI
  yang dibangun ulang dari teks terekam; catat sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
  KHUSUS: generation prompt format lama Tole merekomendasikan menulis ulang subhead hero,
  mendemosikan tombol "Agents", dan "memperbaiki" counter "0+" — itu rekomendasi audit,
  BUKAN situs asli. JANGAN terapkan: subhead mengikuti live Fase 0, "Agents" tetap
  tombol sekunder, counter tetap nilai penanda "0+" dengan penanda jujur.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
PulseGrid Two — https://pulsegridtwo.example — SaaS / landing page (penyedia cloud / DevTools):
"the all-in-one intelligent cloud provider" (page title). Observasi: Fase 1 (Tole)
22 Nov 2026 (text/DOM fetch + analisis pihak ketiga) + Fase 0 22 Nov 2026, 21:20–21:26 WIB (browser).

## 2. PETA SITUS
Multi-page. Homepage https://pulsegridtwo.example Nav: Features /features, Templates, Pricing
/pricing, Docs, Changelog, Community, Sign In, Deploy Now. Footer empat kolom:
PRODUCTS (Features, Templates, Metal, Pricing, Changelog), TEMPLATES (Python, Node.js,
Go, Ruby, PHP, Laravel, Postgres, MySQL, Redis, MongoDB), RESOURCES (Docs, Guides,
Tutorials, Community, Open Source, PulseGrid Two's Blog, Cookbooks, Status, Templates, GitHub,
Support, Contact), COMPANY (About, Careers, Blog, Press Kit, Brand, Legal, Terms,
Privacy, Security, Cookies, Responsible Disclosure). Login/paywall: "Sign In" di header
— tidak dimasuki, tidak dibangun. Konten STATIS + counter live/dinamis + demo deploy
interaktif. Tautan "Watch the film" ada, tapi tidak ada video player/audio/peta/3D
terlihat di homepage. Bahasa Inggris saja. Tema GELAP; tanpa toggle terang/gelap.

## 3. PALET WARNA (third-party reported — BUKAN nilai observasi)
Canvas deep indigo-black #13111C; panel #1B2132; permukaan terdalam #0D0C14; teks
near-white #F7F7F8; teks sekunder muted grey-violet #878593; tombol utama #553F83;
tautan/highlight #BF93EC. Ilustrasi: muted violet, dusty pink, slate blue. Tidak ada
warna lain; tidak ada gradien kecuali langit lukisan itu sendiri.

## 4. TIPOGRAFI
Dilaporkan pihak ketiga: IBM Plex Serif, weight 500 (hero 54px, line-height 1.12,
letter-spacing −0.036em, centred, white); Inter body 18px di hero, light grey;
JetBrains Mono di dalam product mock-up. Satu kata di kalimat hero membawa thin
underline — kata mana TIDAK tercatat (jangan terapkan pada kata tertentu). Tidak ada
nama font yang dipublikasikan PulseGrid Two.

## 5. LAYOUT UMUM
Hero: large rounded container (16px radius, small page margin) berisi ilustrasi langit
malam; headline, satu baris teks, dua tombol terpusat di dekat atas. Canvas window:
dark panel (dilaporkan #0D0C14, 12px radius, 1px border), toolbar (tab, zoom controls),
service cards di atas dotted grid; overlap tepi bawah ilustrasi hero. Feature section:
serif heading rata kiri, tiga sub-point rows, "Learn more →", "Alternative to" logo row
di tiga dari lima section. Tombol: 8px radius, 44px tinggi; primary ungu (dilaporkan
#553F83) dengan 1px border lebih terang dan teks putih diakhiri panah ("Deploy →");
secondary near-black dengan 1px border ("Agents").

## 6. URUTAN SECTION (homepage, atas ke bawah)
Header/nav → Hero (headline + subhead + "Deploy →" / "Agents" + "Watch the film" +
canvas mock tab Deploy/Network/Scale/Monitor/Evolve + logo row customer/partner,
nama tidak terverifikasi) → Build and deploy → Network and connect → Scale and grow
(+ "Alternative to") → Monitor and observe (+ "Alternative to") → Evolve and
collaborate (+ "Alternative to") → Live usage counter → Closing → Footer (empat kolom).
/pricing: H1 "Usage-based pricing" + "Every project starts free." + paket + usage + regions.
/features: H1 "Everything you need to ship fast" + "One-click deploys, built-in
databases, and instant rollbacks." + lima feature section (dibawa dari homepage).

## 7. PER SECTION (teks verbatim)
### Header
Logo PulseGrid Two (bentuk tidak tercatat — wordmark teks sebagai pendekatan). Nav: Features,
Templates, Pricing, Docs, Changelog, Community, Sign In, Deploy Now.

### Hero
Headline (per analisis pihak ketiga — Draftss, Sensei — TIDAK terverifikasi di text
fetch): "Ship software peacefully". Subhead (verbatim, Fase 0 — mengikuti Fase 0 atas
konflik dengan catatan Tole): "Focus on shipping code. Ship in seconds. From prototypes
to production, PulseGrid Two helps you build, deploy, and scale."
KONFLIK: catatan Tole (analisis pihak ketiga) menyebut subhead "With the all-in-one
intelligent cloud provider" — build mengikuti Fase 0. Tombol: "Deploy →" (primary) dan
"Agents" (secondary). Tautan "Watch the film" ada — posisi persis tidak tercatat; bukan
pemutar video. Hero art: hand-painted illustration of clouds at night — starry sky
dengan layered painted clouds, lebih gelap di atas, lebih hangat dan pink di sudut bawah.
Canvas mock: headed by "Deploy your app to production effortlessly", view "New Project"
dan "Dashboard", tab Deploy / Network / Scale / Monitor / Evolve. Logo row
customer/partner: NAMA TIDAK terverifikasi (penanda, jangan dikarang).

### Build and deploy
"Your whole product in one place" — "Services, databases, workers, and cron jobs on one
canvas. Connect a repo or point your agent at it, and PulseGrid Two handles config, builds,
and previews." — "Learn more →" — "See your infrastructure" — "Craft on a visual canvas
that makes your entire stack visible at a glance." / "Correct config. All the time" —
"PulseGrid Two reads your code and sets the right settings, automatically." / "Edit anything
in context" — "Modify settings directly from the canvas. YAML optional." — TANPA
"Alternative to" row.

### Network and connect
"Instant networking. Zero setup." — "Private networking, public endpoints, SSL, load
balancing, and DDoS protection are live from the moment you deploy, so neither you nor
your agents have to wire them up." — "Learn more →" — "Private, fast connections by
default" — "100 Gbps internal networking without VPC configuration." / "Protocol
detection built-in" — "HTTP, TCP, gRPC, WebSockets handled automatically." / "Protected
at our own edge" — "Traffic runs through our bare-metal edge network with DDoS protection
built in, plus one-click Under Attack mode when you need it." — TANPA "Alternative to" row.

### Scale and grow
"Grow big without the growing pains" — "Take a single instance to a global deployment
without picking instance sizes. Pay only for the CPU and RAM your code actually uses,
with hard spending limits so there are no surprise bills." — "Learn more →" —
"Handle more load and traffic" — "Scale CPU and RAM or add replicas with load
balancing." / "Reach users faster globally" — "Run your application closer to where
your users are." / "Pay for the work, not the box" — "Usage-based pricing, metered by
the minute. No idle headroom to pay for." — "Alternative to": Kubernetes, Amazon ECS,
Nomad, Better Stack.

### Monitor and observe
"Agent-readable logs, metrics, and traces to increase iteration speed" — "Trace requests,
monitor resource usage, set custom alerts, and track logs. Full visibility from the
moment you deploy, so you and your agents can debug issues and check fixes against real
traffic." — "Learn more →" — "All your metrics in one dashboard" — "Create custom
dashboards with metrics from any service." / "Alerts that reach you" — "Slack, Discord,
or emails the moment conditions you specify are met." / "Contextual debugging" — "Logs
and traces next to your code, for you and your agents. No switching tools." —
"Alternative to": Datadog, Sentry, Grafana.

### Evolve and collaborate
"Unbroken loops from idea to production" — "Spin up an isolated environment for every PR
or agent task, with your services and config cloned from production. Preview every
change, and roll back any deploy in one click." — "Learn more →" — "Every agent gets
its own environment" — "Run agents in parallel without stepping on each other or on
production." / "Preview every PR" — "Every pull request gets its own preview. No
surprises after merge." / "Undo mistakes in seconds" — "Rollback to any previous version
instantly when something breaks." — "Alternative to": Terraform, Spacelift.

### Live usage counter
Empat counter dengan label (verbatim): "deploys per month", "projects deployed", "builds
per day", "hours saved". NILAI TIDAK TERTANGKAP — ter-render sebagai "0+" di tampilan
yang diekstrak / "0+ deploys per month (and counting)" (fetch Tole). Tampilkan label +
nilai penanda "0+" seperti terekstrak, dengan penanda bahwa nilai live tidak tertangkap
(snapshot 22 Nov 2026). Caption (verbatim): "Real-time usage showing totals for users
and services, along with 30-day deploys, requests, and logs."

### Closing
(Per analisis pihak ketiga — TIDAK terverifikasi di fetch): "Join 2M+ developers building
with PulseGrid Two →" dan "Read customer stories →".

### Footer
Empat kolom: PRODUCTS, TEMPLATES, RESOURCES, COMPANY — label seperti di section 2.
Baris copyright TIDAK tercatat (jangan dibuat).

### /pricing
H1 "Usage-based pricing" + "Every project starts free." — paket (dilaporkan Nov 2026,
TIDAK terverifikasi di halaman /pricing itu sendiri): Free $0 (one-time $5 trial credit,
then $1/month usage credit); Hobby $5/month including $5 of usage; Pro $20/month per
workspace including $20 of usage, unlimited seats; Enterprise custom. Usage: memory
$10/GB-month, CPU $20/vCPU-month, volumes $0.15/GB-month, egress $0.05/GB. Regions:
US West (California), US East (Virginia), EU West (Amsterdam), Southeast Asia (Singapore).

### /features
H1 "Everything you need to ship fast" + "One-click deploys, built-in databases, and
instant rollbacks." — isi selebihnya TIDAK tercatat terpisah; lima feature section
dibawa dari homepage.

## 8. KOMPONEN & INTERAKSI
- Hero container 16px radius berisi ilustrasi langit malam; canvas window 12px radius,
  1px border, overlap tepi bawah ilustrasi.
- Tab canvas Deploy / Network / Scale / Monitor / Evolve mengganti view canvas. Isi tiap
  view tab SELAIN nama tab TIDAK tercatat — tab hanya mengganti state aktif dan label view.
- Tombol 8px radius, 44px tinggi; primary ungu (dilaporkan #553F83), secondary near-black.
- "Alternative to" logo rows: small greyscale competitor logos — di replika berupa teks nama.
- Live counter: angka real-time + caption; nilai TIDAK TERTANGKAP (lihat section 7).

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

- State: empty/loading/error/hover sistematis TIDAK tercatat. Filter/sort/search,
  pagination — tidak tercatat.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi: nav/menu → halaman
terkait; "Sign In"/"Deploy Now" → aplikasi yang di-gate (tidak dimasuki).

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari
desktop.

## 11. YANG TIDAK ADA
Tidak ada teks quote/testimonial pelanggan terlihat di homepage — jangan dikarang quote.
Tidak ada video player, audio, peta, atau 3D terlihat di homepage — "Watch the film"
hanya tautan, bukan pemutar video. Tidak ada pengalih bahasa; tidak ada toggle
gelap/terang. Tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner
cookie, newsletter, atau pricing di homepage. Aplikasi di balik login tidak dibangun.

## 12. YANG BELUM PASTI
- KONFLIK SUBHEAD HERO: Tole (analisis pihak ketiga) "With the all-in-one intelligent
  cloud provider" vs Fase 0 (browser live) "Focus on shipping code. Ship in seconds.
  From prototypes to production, PulseGrid Two helps you build, deploy, and scale." — build
  mengikuti Fase 0; perlu cek ulang live.
- Headline "Ship software peacefully" — per analisis pihak ketiga, tidak terverifikasi
  di fetch; audit lama Mei 2026: "Bring your code, we handle the rest".
- NILAI COUNTER TIDAK TERTANGKAP: keempat counter ter-render sebagai "0+" — nilai live
  sebenarnya tidak tertangkap; replika menampilkan label + nilai penanda "0+".
- "Watch the film": posisi, target, dan isi video TIDAK tercatat; tidak ada video player
  terlihat di homepage.
- Kata yang digarisbawahi di kalimat hero — kata mana TIDAK tercatat.
- Logo row customer/partner — nama TIDAK terverifikasi; tidak dibangun dengan nama.
- Closing line "Join 2M+ developers building with PulseGrid Two →" / "Read customer stories →"
  — per analisis pihak ketiga.
- Bentuk logo PulseGrid Two TIDAK tercatat; wordmark teks sebagai pendekatan.
- URL tiap item nav (kecuali Features dan Pricing) dan tiap tautan footer TIDAK tercatat.
- Baris copyright / baris bawah footer, alamat, email, telepon TIDAK tercatat.
- Isi tiap view tab canvas SELAIN nama tab dan view "New Project"/"Dashboard" TIDAK tercatat.
- Detail paket /pricing — dilaporkan Nov 2026, TIDAK terverifikasi di /pricing itu sendiri.
- Isi /features di luar H1 + paragraf pertama TIDAK tercatat terpisah; section dibawa
  dari homepage sebagai pendekatan.
- Urutan relatif section adalah sintesis Tole + Fase 0 — urutan persis TIDAK terverifikasi
  frame-per-frame.
- Animasi — dideskripsikan, TIDAK terverifikasi di fetch; replika membangun pendekatan minimal.
- Loader/preloader — tidak disebutkan di kedua sumber; tidak terverifikasi apakah ada.
- Semua hex dan nama font — third-party reported (Ping.design, Nov 2026), bukan dari PulseGrid Two.
- Perilaku header saat scroll — tidak tercatat. Layout tablet/mobile — belum terverifikasi.
  Aplikasi di balik login — tidak teramati.
- Foto/gambar berhak cipta: tidak bisa disalin mentah — pakai stand-in gradien CSS dan
  mockup UI dari teks terekam, catat sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section di atas (PulseGrid Two/index.html).
- Halaman Pricing dan Features: bangun sesuai peta situs dengan header/footer yang sama
  (PulseGrid Two/pricing.html, PulseGrid Two/features.html); detail paket /pricing dan section
  /features yang tidak terverifikasi ditandai sebagai pendekatan di halaman.
- Halaman Templates, Docs, Changelog, Community, dan halaman footer lainnya: TIDAK dibangun
  pada pass ini (isi tidak tercatat); tautan ke halaman tersebut memakai href "#" dengan
  komentar penjelas.
- Halaman login/signup: TIDAK dibangun (aplikasi di-gate).
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto berhak cipta: pakai stand-in gradien untuk ilustrasi langit malam dan mockup UI yang
  dibangun ulang dari teks terekam, catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-railway-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-railway-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-railway-final.md` — file ini.
4. Replika hasil build: `PulseGrid Two/index.html`, `PulseGrid Two/pricing.html`, `PulseGrid Two/features.html`.
