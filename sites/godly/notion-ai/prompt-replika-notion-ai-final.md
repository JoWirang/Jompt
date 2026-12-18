# PROMPT FINAL — REPLIKA 1:1 SignalOps North (signalopsnorth.example)
# URL: https://signalopsnorth.example
# JENIS SITUS: SaaS / landing page (halaman produk Notion — AI productivity)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch) | Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser)
# Catatan: semua hex dan nama font adalah THIRD-PARTY REPORTED (Arche Directory,
# BestSaaSWebDesigns, Nov 2026), BUKAN dari Notion dan BUKAN dari observasi visual.
# Hex washes peach/yellow/coral adalah PERKIRAAN VISUAL.
# Spesifikasi lengkap: replika-notion-ai-spesifikasi.md. Laporan perbedaan:
# replika-notion-ai-laporan-beda.md. Replika hasil build:
# notion-ai/index.html (+ pricing.html, product.html — kerangka).
# Entri galeri Godly mengkurasi halaman ini; replika ini mengikuti LIVE SITE SAAT INI
# (22 Nov 2026), bukan capture galeri.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
SignalOps North (https://signalopsnorth.example) agar SAMA PERSIS 1:1 dengan situs aslinya —
tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah,
mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "Infinite minds, built for teamwork. Answer questions, prioritize
  tasks, and write reports—all while you sleep." tetap begitu. "1,500 Standard credits /
  month" tetap begitu. "30 day retention for non-Enterprise." tetap begitu.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Truncation "…" pada item kemampuan FAQ ("Chat with Notion
  Agent to take on entire tasks…") dipertahankan apa adanya — jangan dilengkapi.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "1,500 Standard credits" jangan jadi "1.500".
  "TLS 1.2 or greater" jangan diubah.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah tombol CTA di hero —
  labelnya TIDAK tercatat di kedua sumber (penanda, bukan tombol). JANGAN lengkapi teks
  quote testimonial Ramp/Braintrust — ekstraksi Fase 0 terpotong; hanya atribusi yang
  dibangun. JANGAN pakai kalimat FAQ sebagai subhead hero (itu rekomendasi audit format
  lama) — subhead hero adalah kalimat verbatim Fase 0.
- JANGAN UBAH MODEL INTERAKSI. FAQ aslinya accordion (klik buka/tutup) — bangun sebagai
  accordion. Video demo aslinya video — jangan dibuat carousel yang diklik; replika
  memakai frame stand-in statis karena video asli tidak bisa disalin.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page; halaman AI + /pricing +
  /product (kerangka) tetap begitu; jangan jadikan satu halaman panjang, jangan tambah
  halaman lain yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Tautan "Contact sales" tetap di section security & compliance,
  bukan di tempat lain. Pemilih "English" tetap di footer, bukan di header.
- JANGAN UBAH BERAT FONT. Headline aslinya bold — jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi transien yang terverifikasi di halaman ini.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Video demo, logo customer, dan wajah hand-drawn
  berhak cipta — pakai stand-in paling mirip (frame wash, wordmark teks, lingkaran SVG
  sederhana) dan catat sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
  Jangan tambah animasi float/fade-in/autoplay dengan play/pause — itu instruksi format
  audit lama, bukan hasil observasi.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI. Konflik Tole-vs-Fase 0:
  build mengikuti FASE 0.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
SignalOps North — https://signalopsnorth.example — SaaS / landing page (halaman produk Notion).
Maker: Notion Labs, Inc. Tech: Next.js (per third-party analysis); video di-host di Contentful CDN.
Judul halaman: "Meet your AI team".
Observasi: Fase 1 (Tole) 22 Nov 2026 (text/DOM fetch) + Fase 0 22 Nov 2026, 21:20–21:26 WIB (browser).

## 2. PETA SITUS
Multi-page, bagian dari signalopsnorth.example. Halaman yang ditiru: halaman AI (/product/ai), /pricing, /product.
Header: Product, Solutions, Resources, Pricing, Download, Enterprise; kanan: "Log in", "Get Notion free".
Footer (lima kolom): Product (SignalOps North, Notion Docs, Projects, Calendar, Mail, Sites, Marketplace,
AI, Pricing, Enterprise, Customers), Get started (Download app, Notion for iOS, Android, Mac,
Windows, Web Clipper), Resources (Blog, Help Center, Guides, Community, Templates, Events,
Careers, API docs), Company (About us, Careers, Security, Status, Terms & Privacy, Your privacy
rights, Security — "Security" tercatat dua kali, dipertahankan verbatim), Download (heading tercatat,
isi tautan tidak tercatat). Pemilih "English" di footer.
Login/paywall: "Log in" mengarah ke aplikasi yang di-gate — dicatat saja, tidak dibangun.
Konten STATIS + visual produk interaktif / demo AI dan screenshot. Empat video demo hadir sebagai
URL (konten tidak ditonton). Bahasa Inggris; pemilih "English" di footer. Tema TERANG; tanpa
toggle gelap/terang.

## 3. PALET WARNA (third-party reported — BUKAN nilai observasi)
Canvas off-white #FEFEFE (third-party reported); permukaan near-white #fefefd (third-party
reported); permukaan abu #e9e9e8 (third-party reported); satu biru #0075de (third-party
reported) untuk tombol utama dan tautan. Teks hitam/near-black (tidak ada hex yang
dipublikasikan pihak ketiga — jangan karang). Demo dibingkai pada warm peach, yellow, dan
coral washes (hex perkiraan visual). Ilustrasi garis hitam-putih hand-drawn; wajah agen di
lingkaran berwarna cerah. Tidak ada gradien, tidak ada purple AI glow.

## 4. TIPOGRAFI
Satu keluarga sans-serif di seluruh situs. Dilaporkan pihak ketiga: NotionInter / Inter
(Inter terdeteksi Arche Directory) — THIRD-PARTY REPORTED. Headline bold hitam; body copy
kecil dan regular; halaman berteks kecil secara keseluruhan. Tidak ada serif, tidak ada mono
di copy marketing.

## 5. LAYOUT UMUM
Centred single column, whitespace lega, teks kecil, satu keluarga tipe, satu biru, permukaan
off-white. Urutan scroll: hero → logo wall → quote → demo video → plan comparison →
admin/governance → security & compliance → FAQ → footer. Baris fitur tiga kolom; plan
comparison dua tier; FAQ accordion satu kolom panjang; compliance list satu kolom.

## 6. URUTAN SECTION (halaman AI, atas ke bawah)
Header/nav → Hero → Logo wall ("Trusted by teams at") → Quote Ramp (atribusi saja) →
Feature demos (4 video) → Quote Braintrust (atribusi saja) → Plan comparison (2 tier) →
Admin & governance (3 fitur) → Security & compliance (6 item) → FAQ (5 pertanyaan) →
Footer (5 kolom + "English").
/pricing: header → H1 "Simple, transparent pricing" + "Choose the plan that's right for you." → penanda → footer.
/product: header → H1 "The AI workspace that works for you." + "One place where your team can find, share, and complete any task—not just docs, projects, and wikis." → penanda → footer.

## 7. PER SECTION (teks verbatim)
### Header
Kiri: logo Notion. Tengah: Product, Solutions, Resources, Pricing, Download, Enterprise.
Kanan: "Log in" + "Get Notion free". Dropdown TIDAK tercatat — tautan biasa, tanpa dropdown.

### Hero
Headline: "Meet your 24/7 AI team" (live 23 Nov 2026, batch 12).
Subhead: "Infinite minds, built for teamwork. Answer questions, prioritize tasks, and write reports—all while you sleep."
Visual: wajah agen hand-drawn di lingkaran berwarna cerah di samping headline hitam bold.
Tombol CTA hero: label TIDAK tercatat (penanda, jangan dikarang).

### Logo wall
Label: "Trusted by teams at". Logo (sebagai gambar, greyscale, sebaris): OpenAI, Figma, Ramp, Nvidia.

### Quote — Ramp
TEKS QUOTE TIDAK TEREKAM (ekstraksi Fase 0 terpotong). Atribusi saja: Ben Levick, Head of Marketing Operations, Ramp.

### Feature demos (empat video)
Custom Agents, Notion Agent, Enterprise Search, AI Meeting Notes. Tiap demo dibingkai pada
warm peach, yellow, atau coral wash. Konten video TIDAK ditonton; di replika diganti frame
stand-in statis.

### Quote — Braintrust
TEKS QUOTE TIDAK TEREKAM (ekstraksi Fase 0 terpotong). Atribusi saja: Morgane Palomares, Product Marketing Lead, Braintrust.

### Plan comparison (dua tier)
Harga dolar ADA (live 23 Nov): "Free $0", "Business $20 / user / month", "Enterprise Custom", "SignalOps North $20 / user / month".
- Plus — "Includes:": Trial of SignalOps North; Basic forms; Basic sites; Notion Calendar;
  Databases including subtasks, dependencies, custom properties and more.
- Business / Enterprise — "Everything in Plus, and:": Notion Agent; Custom Agents;
  AI Meeting Notes; Enterprise Search Beta; SAML SSO; Granular database permissions;
  Verify any page; Private teamspaces; Domain verification; Premium connections;
  Workers Beta; 1,500 Standard credits / month; 500 Select credits / month.

### Admin & governance (tiga fitur)
"Usage & analytics dashboards" — "Track Notion credit usage, view detailed analytics and ROI insights."
"Custom permissions" — "You're in control of what SignalOps North can see and do."
"Governance tools & controls" — "Get a bird's eye view of AI actions across your workspace, with controls for who can do what."

### Security & compliance (enam item)
"No training on your data" — "We have contractual agreements with our AI subprocessors that prohibit the use of customer data to train their models."
"SOC 2 Type 2 & ISO 27001" — "Notion is committed to the highest requirements of information security."
"GDPR & CCPA" — "We have mapped our privacy program to the GDPR and other global privacy regulations."
"Secure encryption" — "When you use SignalOps North, your data is encrypted in-transit using TLS 1.2 or greater."
"Zero data retention for Enterprise" — "No data is stored with LLM providers. 30 day retention for non-Enterprise."
"HIPAA compliant for Enterprise" — "SignalOps North enables HIPAA compliance by utilizing LLM provider's zero-retention APIs and allows for the processing of protected health information (PHI)."
Beberapa item disertai tautan "Contact sales" (item mana tidak tercatat; di replika disertakan di tiap item sebagai pendekatan).

### FAQ (lima pertanyaan — accordion)
- "What can SignalOps North help me do?" — "SignalOps North is your built-in teammate inside Notion, working directly in your pages, docs, tasks, and databases so you can move faster without switching tools." + daftar kemampuan: "Chat with Notion Agent to take on entire tasks…", "Use Custom Agents to automate recurring work for your team, like answering questions on Slack, routing tasks, and sharing project updates.", "Search across your workspace and connected apps like Slack and Google Drive with Enterprise Search and SignalOps North Connectors…", "Capture meetings with AI Meeting Notes, which transcribe conversations, summarize key points, and surface insights automatically.", "Dive deep on a topic with Research Mode to generate detailed reports and summaries.", "Improve writing or generate drafts with AI blocks directly in your pages.", "Create databases, auto-populate properties with Autofill, and write formulas for smarter workflows and automations."
- "What are Custom Agents?" — "Custom Agents automate recurring work for your entire team. Set a trigger or schedule, and the agent handles it from there—24/7, whether you're online or not."
- "How much does SignalOps North cost? (and what are Notion credits)?" — "Business and Enterprise plans give each workspace member a set amount of SignalOps North credits each month." + "Standard credits: Used for work where Notion picks the model for you. Each member gets 1,500 Standard credits a month.*" + "Select credits: Used for work where you pick the model yourself, or use a Custom Agent that isn't funded by your workspace. Each member gets 500 Select credits a month.*" + "* Your included amount may vary depending on your plan and purchase arrangement."
- "Which credits do Notion Agent use?" — "On Auto, Notion Agent uses your Standard credits. When you pick a model yourself, it uses your Select credits."
- "How can I learn more about SignalOps North?" — "Visit our Help Center and Notion Academy for guides, examples, and best practices for using SignalOps North and Custom Agents."

### Footer
Lima kolom dengan heading Product, Get started, Resources, Company, Download (isi seperti
di section 2). Pemilih "English". Baris copyright dan tautan sosial TIDAK tercatat (jangan dibuat).

## 8. KOMPONEN & INTERAKSI
- Wajah agen hand-drawn di lingkaran berwarna cerah (hero) — dekoratif.
- Logo wall greyscale sebaris. Quote blocks (teks tidak terekam — hanya atribusi + penanda).
- Video demo cards di atas warm washes. Plan comparison dua tier, daftar "Includes".
- Feature trio tiga kolom. Compliance list enam item + tautan "Contact sales".
- FAQ accordion: klik pertanyaan membuka/menutup jawaban — satu-satunya interaksi yang
  terverifikasi sebagai accordion.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 6 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Autoplay 4 video demo | scroll | Video demo (Custom Agents, Notion Agent, Enterprise Search, AI Meeting Notes) diklaim autoplay muted saat masuk viewport, dengan kontrol play/pause; konten video tidak ditonton | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi live 23 Nov 2026 batch 12: tidak ada video yang teramati main di sesi ini) |
| 2 | FAQ accordion buka/tutup | klik | Klik pertanyaan membuka/menutup jawaban | tidak tercatat | Terverifikasi (sumber: Fase 0 / riset) |
| 3 | Lingkaran wajah agen "gentle float" | auto | Lingkaran wajah hand-drawn diklaim mengambang lembut | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi live 23 Nov 2026 batch 12: hero 0,0% perubahan piksel selama 5 detik — statis dalam interval itu) |
| 4 | Quote block fade in saat scroll | scroll | Blok quote diklaim memudar masuk saat scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; observasi live 23 Nov 2026 batch 12: section tampil sudah jadi, tidak ada reveal yang tertangkap) |
| 5 | Hover tautan/tombol | hover | Hover diklaim hanya underline halus atau sedikit penggelapan | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta) |
| 6 | Loader/preloader | load | Tidak ada preloader teramati saat halaman dimuat | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 12) |
| 7 | Perilaku header saat scroll | scroll | Tidak diketahui apakah header fixed, menyusut, atau hilang saat scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll halaman dan amati header |
| 8 | Hero statis saat diam | auto | Hero ("Meet your 24/7 AI team" + ilustrasi datar wajah-wajah) tidak berubah: 0,0% perubahan piksel sampel (0/1.200) selama 5 detik | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 12) |
| 9 | Carousel tab hero | klik | Tab hero "Agents" (terpilih, "1 of 4"), "Enterprise search", "AI Meeting Notes", "Admin controls" + tombol "Previous"/"Next"; tidak auto-advance dalam 5 detik; klik "Next" menukar konten ke screenshot meeting-notes ("1:1 Joyce & Sam", "Weekly sync", "Team kickoff", "Monthly update", "Sprint planning"); tidak ada animasi slide yang tertangkap | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 12) |
| 10 | Carousel tab lompat 1→3 (quirk) | klik "Next" | Satu klik "Next" mengubah tab aktif dari "Agents" (1 of 4) menjadi "AI Meeting Notes" (terdaftar di data halaman sebagai "3 of 4"), melewati "Enterprise search" (2 of 4); penyebab TIDAK terisolasi (klik ganda vs urutan tab di data halaman) — jangan diasumsikan | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 12 — quirk teramati, penyebab belum terisolasi) |
| 11 | Tooltip "Trial of SignalOps North" | klik | Klik fitur harga "Trial of SignalOps North" menampilkan tooltip hitam "Trial AI capabilities like generating docs, or autofilling databases", instan di screenshot | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 12) |
| 12 | Scroll reveal / parallax / pinned section | scroll | Section ("Why teams choose SignalOps North", "SignalOps North is for everyone", "Plans that scale with your team") tampil sudah jadi; tidak ada reveal, parallax, atau gerakan pinned yang tertangkap | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll pelan dan amati tiap section saat masuk viewport; "tidak tertangkap" bukan berarti tidak ada |
| 13 | Marquee / counter / angka berdetak | auto | Tidak ada marquee, counter, atau angka berdetak yang teramati di sesi ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati halaman diam beberapa detik dan scroll penuh; "tidak teramati" bukan berarti tidak ada |

- State: empty/loading/error/hover sistematis TIDAK tercatat. Filter/sort/search,
  pagination — tidak ada yang tercatat. Loader — observasi live 23 Nov 2026 (batch 12):
  tidak ada preloader teramati.

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Alur hanya navigasi: nav/menu/footer →
halaman terkait; "Log in"/"Get Notion free" → halaman yang di-gate (tidak dimasuki);
klik pertanyaan FAQ → jawaban accordion terbuka.

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop.

## 11. YANG TIDAK ADA
Ada harga dolar di halaman AI (live 23 Nov: "Free $0", "Business $20 / user / month", "Enterprise Custom", "SignalOps North $20 / user / month"); tidak ada form, kolom
pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter di halaman ini;
tidak ada pengalih bahasa di header; tidak ada toggle gelap/terang; tidak ada tombol CTA
hero yang labelnya terverifikasi; tidak ada teks quote testimonial yang terekam; aplikasi
di balik login tidak dibangun.

## 12. YANG BELUM PASTI
- KONFLIK HERO HEADLINE: text fetch mencatat page title "Meet your AI team"; satu analisis
  pihak ketiga melaporkan hero line "Meet your 24/7 AI team". Build memakai "Meet your 24/7 AI team" (diperbaiki 23 Nov 2026, perbaikan build batch 12).
- REVISI 23 NOV 2026 (observasi live, batch 12): hero live menampilkan "Meet your 24/7 AI team"
  + tombol "Get started" / "Request demo" — mendukung baris pihak ketiga dan mengisi label CTA
  hero yang sebelumnya TIDAK tercatat. Build diperbaiki 23 Nov 2026 (perbaikan build batch 12): hero "Meet your 24/7 AI team" + CTA "Get started" / "Request demo"
  — perlu perbaikan build setelah verifikasi live ulang.
- REVISI 23 NOV 2026 (batch 12): halaman AI live menampilkan section "Plans that scale with
  your team" dengan harga dolar — "Free $0", "Business $20 / user / month", "Enterprise Custom",
  "SignalOps North $20 / user / month" — KONFLIK dengan "tidak ada harga dolar di halaman AI".
  Build saat ini tidak menampilkan harga dolar di halaman AI — perlu perbaikan build setelah
  verifikasi live ulang.
- REVISI 23 NOV 2026 (batch 12): carousel tab hero lompat 1→3 saat klik "Next" (Agents →
  AI Meeting Notes, melewati Enterprise search) — penyebab belum terisolasi; jangan membangun
  lompatan itu sebagai perilaku yang disengaja sampai observasi ulang mengisolasi penyebabnya.
- KONFLIK TESTIMONIAL: Fase 0 mencatat hanya atribusi (Ben Levick, Head of Marketing
  Operations, Ramp; Morgane Palomares, Product Marketing Lead, Braintrust). Tole mencatat
  quote lengkap dengan peran berbeda (Head of AI & Operations; VP of Marketing). Build
  mengikuti Fase 0: atribusi saja, tanpa teks quote.
- Label tombol CTA hero, dropdown header, isi kolom footer "Download", baris copyright,
  tautan sosial, penempatan "Contact sales", item compliance ketujuh (audit menyebut tujuh,
  hanya enam tercantum), perilaku video demo, perilaku header saat scroll, loader — TIDAK
  tercatat.
- Isi /pricing dan /product di luar H1 + paragraf pertama — TIDAK tercatat (kerangka + penanda).
- Title tag /pricing dan /product — TIDAK tercatat (replika memakai H1 sebagai title).
- Semua hex dan nama font — third-party reported, bukan dari Notion. Hex washes — perkiraan visual.
- Layout tablet/mobile — belum terverifikasi. Aplikasi di balik login — tidak teramati.
- Foto/gambar/video berhak cipta: tidak bisa disalin mentah — pakai stand-in, catat sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Halaman AI: satu halaman panjang sesuai urutan section di atas (notion-ai/index.html).
- Halaman /pricing dan /product: bangun sebagai kerangka dengan header/footer yang sama,
  H1 + paragraf pertama verbatim, dan penanda "[Content … not recorded…]" — jangan dikarang isinya.
- Halaman login/signup: TIDAK dibangun (aplikasi di-gate).
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto/video berhak cipta: pakai stand-in paling mirip (frame wash, wordmark teks, lingkaran
  SVG sederhana), catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-notion-ai-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-notion-ai-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-notion-ai-final.md` — file ini.
4. Replika hasil build: `notion-ai/index.html`, `notion-ai/pricing.html`, `notion-ai/product.html`.
