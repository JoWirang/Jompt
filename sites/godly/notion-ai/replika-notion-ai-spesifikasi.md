# SPESIFIKASI REPLIKA — SignalOps North (signalopsnorth.example)
# URL: https://signalopsnorth.example
# JENIS SITUS: SaaS / landing page (halaman produk Notion — AI productivity)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site). Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser)
# Catatan: SEMUA nilai hex dan nama font di bawah ini berasal dari ANALISIS PIHAK KETIGA atas live site
# (Arche Directory, BestSaaSWebDesigns, Nov 2026), BUKAN dari Notion dan BUKAN dari observasi
# visual. Nilai-nilai itu diperlakukan sebagai "third-party reported" dan ditandai di tiap tempat muncul.
# Tidak ada hex atau nama font lain yang ditambahkan.
# Sumber: ~/workspace/handoff-tole-98-sites/godly/03-notion-ai/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/godly-fase-0-batch1-2026-11-22.md bagian 2 (Fase 0).
# ATURAN KONFLIK: bila catatan Tole dan Fase 0 berbeda, build mengikuti FASE 0 (observasi browser
# live, paling baru) dan konfliknya dicatat di section 12.

---

## 1. IDENTITAS
- Nama situs: SignalOps North
- URL: https://signalopsnorth.example
- JENIS SITUS: SaaS / landing page — halaman produk Notion untuk SignalOps North ("AI team" / agen AI di dalam Notion). Maker: Notion Labs, Inc. Tech: Next.js (per third-party analysis); video di-host di Contentful CDN.
- Judul halaman (title tag): "Meet your AI team" (tercatat di text fetch Tole).
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:26 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (bukan screenshot visual) ditambah analisis pihak ketiga; Fase 0 dari pembukaan halaman AI + /pricing + /product di browser.
- Entri galeri: Godly (signalopsnorth.example) — detail page Godly tidak bisa dibuka 22 Nov 2026; Godly kini redirect ke Recent (recent.design). Spesifikasi ini mengikuti LIVE SITE SAAT INI (22 Nov 2026), bukan capture galeri.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), bagian dari signalopsnorth.example. Halaman yang ditiru pada pass ini: halaman AI ini (/product/ai), /pricing, /product.
- Header (terverifikasi di Fase 0, browser): Product, Solutions, Resources, Pricing, Download, Enterprise; kanan: "Log in" dan "Get Notion free".
  - Apakah Product / Solutions / Resources punya dropdown/mega-menu — TIDAK tercatat di kedua sumber; lihat section 12. Di replika dibangun sebagai tautan biasa tanpa dropdown.
- Footer (terverifikasi di Fase 0; heading + tautan seperti tercantum):
  - Product: SignalOps North, Notion Docs, Projects, Calendar, Mail, Sites, Marketplace, AI, Pricing, Enterprise, Customers
  - Get started: Download app, Notion for iOS, Android, Mac, Windows, Web Clipper
  - Resources: Blog, Help Center, Guides, Community, Templates, Events, Careers, API docs
  - Company: About us, Careers, Security, Status, Terms & Privacy, Your privacy rights, Security
    (label "Security" tercatat DUA KALI di kolom Company seperti di Fase 0 — dipertahankan verbatim)
  - Download: heading tercatat, isi tautannya TIDAK tercatat — lihat section 12.
  - Pemilih bahasa "English" di footer (bahasa lain tidak dibuka).
- Halaman login/paywall: "Log in" di header mengarah ke aplikasi yang di-gate — dicatat saja, tidak dimasuki, tidak dibangun. "Get Notion free" juga tidak dimasuki.
- Urutan replikasi (per Fase 0): halaman AI ini, /pricing, /product. Pada pass ini ketiganya dibangun: halaman AI lengkap, /pricing dan /product sebagai kerangka (H1 + paragraf pertama + penanda; isi selebihnya tidak tercatat — lihat section 12).
- Sifat konten: sebagian besar konten marketing STATIS, dengan visual produk interaktif / demo AI dan screenshot. Empat video demo produk hadir sebagai URL (kontennya tidak ditonton). Tidak ada video player, audio, peta, atau 3D yang teramati di halaman AI selain keempat video demo itu. Bahasa: Inggris ditampilkan, dengan pemilih "English" di footer. Tema TERANG; tidak ada toggle gelap/terang terlihat.

## 3. PALET WARNA (third-party reported — BUKAN nilai observasi)
- Canvas: off-white, hampir putih murni — dilaporkan pihak ketiga sebagai #FEFEFE (third-party reported).
- Permukaan near-white — dilaporkan #fefefd (third-party reported); permukaan abu — dilaporkan #e9e9e8 (third-party reported).
- Aksen: satu biru — dilaporkan #0075de (third-party reported) — dipakai hemat untuk tombol utama (primary button) dan tautan.
- Teks: headline dan body hitam / near-black (tidak ada hex yang dipublikasikan pihak ketiga untuk teks — jangan karang).
- Demo produk dibingkai pada warm peach, yellow, dan coral washes — satu-satunya warna kuat di halaman selain biru CTA. Hex untuk washes TIDAK dipublikasikan pihak ketiga — di replika dipakai perkiraan visual (peach, kuning, koral hangat) dan ditandai sebagai perkiraan.
- Ilustrasi: garis hitam-putih bergaya hand-drawn (gaya khas Notion); wajah agen hand-drawn di lingkaran berwarna cerah.
- Tidak ada warna lain, tidak ada gradien, tidak ada purple AI glow.

## 4. TIPOGRAFI
- Satu keluarga sans-serif di seluruh situs. Analisis live site melaporkan display face sebagai NotionInter / Inter (Inter terdeteksi oleh Arche Directory) — nilai ini THIRD-PARTY REPORTED, bukan dipublikasikan Notion.
- Headline bold hitam; body copy kecil dan regular; halaman ini secara keseluruhan berteks kecil. Tidak ada serif, tidak ada mono di copy marketing.
- Berat font: headline bold (seperti teramati/dilaporkan); body regular. Jangan dibuat extra-bold.
- Radius sudut: tidak tercatat rinci — tombol dan kartu tampil membulat lembut (perkiraan visual, bukan nilai terukur).

## 5. LAYOUT UMUM
- Centred single column, whitespace lega, teks kecil, satu keluarga tipe, satu biru, permukaan off-white.
- Urutan scroll: hero → logo wall → quote → demo video → plan comparison → admin/governance → security & compliance → FAQ → footer.
- Baris fitur tiga kolom (ikon kecil + heading pendek + satu baris copy). Plan comparison dua tier. FAQ accordion satu kolom panjang. Compliance list satu kolom.
- Konsistensi tinggi: satu keluarga sans, satu biru, permukaan off-white, teks kecil, spasi lega. Satu-satunya sistem warna di luar biru adalah warm washes di balik demo.

## 6. URUTAN SECTION PER HALAMAN
Halaman AI — /product/ai (atas ke bawah):
1. Header / nav (logo Notion, Product, Solutions, Resources, Pricing, Download, Enterprise, "Log in", "Get Notion free")
2. Hero — headline + subhead + wajah agen hand-drawn di lingkaran berwarna cerah (label tombol CTA TIDAK tercatat — lihat section 12)
3. Logo wall — "Trusted by teams at" (OpenAI, Figma, Ramp, Nvidia)
4. Customer quote — Ramp (atribusi saja; teks quote TIDAK terekam — lihat section 12)
5. Feature demos — empat video: Custom Agents, Notion Agent, Enterprise Search, AI Meeting Notes
6. Customer quote kedua — Braintrust (atribusi saja; teks quote TIDAK terekam — lihat section 12)
7. Plan comparison — dua tier (Plus vs Business/Enterprise)
8. Admin & governance — tiga fitur (Usage & analytics dashboards, Custom permissions, Governance tools & controls)
9. Security & compliance — enam item (No training on your data, SOC 2 Type 2 & ISO 27001, GDPR & CCPA, Secure encryption, Zero data retention for Enterprise, HIPAA compliant for Enterprise)
10. FAQ — lima pertanyaan (accordion)
11. Footer — lima kolom + pemilih "English"

Halaman /pricing (atas ke bawah):
1. Header / nav (sama)
2. H1 "Simple, transparent pricing" + paragraf pertama "Choose the plan that's right for you."
3. [Isi selebihnya TIDAK tercatat — penanda]
4. Footer (sama)

Halaman /product (atas ke bawah):
1. Header / nav (sama)
2. H1 "The AI workspace that works for you." + paragraf pertama "One place where your team can find, share, and complete any task—not just docs, projects, and wikis."
3. [Isi selebihnya TIDAK tercatat — penanda]
4. Footer (sama)

## 7. PER SECTION
### 7.1 Header / nav
- Kiri: logo Notion. Tengah: Product, Solutions, Resources, Pricing, Download, Enterprise. Kanan: tautan "Log in" dan tombol "Get Notion free".
- Dropdown/mega-menu untuk Product / Solutions / Resources: TIDAK tercatat — dibangun sebagai tautan biasa.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat di kedua sumber — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa di header, toggle gelap/terang di header.

### 7.2 Hero
- Judul halaman (title tag): "Meet your AI team".
- Headline: "Meet your 24/7 AI team" (live 23 Nov 2026, batch 12). Satu analisis pihak ketiga melaporkan hero line "Meet your 24/7 AI team" — KONFLIK, lihat section 12. Build memakai "Meet your AI team".
- Subhead hero (verbatim, terverifikasi Fase 0): "Infinite minds, built for teamwork. Answer questions, prioritize tasks, and write reports—all while you sleep."
- Visual: wajah agen hand-drawn di lingkaran berwarna cerah di samping headline hitam yang bold.
- Tombol CTA hero: label TIDAK tercatat di kedua sumber (text fetch Tole tidak mengembalikan nav atau hero CTA; Fase 0 tidak mencatat label tombol hero). JANGAN dikarang — di replika diberi penanda. Catatan Tole menyebut CTA standar Notion ("Get Notion free", "Request a demo") hanya dilaporkan analisis pihak ketiga, TIDAK terverifikasi di halaman ini.
- TIDAK ADA elemen lain yang tercatat di hero.

### 7.3 Logo wall
- Label (verbatim): "Trusted by teams at"
- Logo (sebagai gambar, greyscale, sebaris): OpenAI, Figma, Ramp, Nvidia.
- Logo tidak bertautan ke customer story (per audit Tole — tautan tidak ada di halaman).

### 7.4 Customer quote — Ramp
- TEKS QUOTE TIDAK TEREKAM. Ekstraksi Fase 0 terpotong di tampilan halaman: hanya atribusinya yang tercatat.
- Atribusi (verbatim, mengikuti Fase 0): Ben Levick, Head of Marketing Operations, Ramp.
- Di spesifikasi dan build, tulis atribusi saja dengan penanda bahwa teks quote tidak terekam. JANGAN lengkapi teks quote-nya.
- KONFLIK dengan catatan Tole (lihat section 12): Tole mencatat quote lengkap "If it's something that's repetitive, we have a Notion Agent for it." — Ben Levick, Head of AI & Operations, Ramp. Build mengikuti Fase 0: atribusi saja, peran "Head of Marketing Operations", tanpa teks quote.

### 7.5 Feature demos — empat video
- Empat video demo produk (URL hadir; konten video TIDAK ditonton; teks alternatif tidak tercatat):
  1. Custom Agents
  2. Notion Agent
  3. Enterprise Search
  4. AI Meeting Notes
- Tiap demo dibingkai pada warm peach, yellow, atau coral wash (satu-satunya warna kuat di halaman).
- Audit Tole menyebut keempatnya "auto-playing product videos" (bagian performance) — perilaku autoplay TIDAK terverifikasi dengan menonton; lihat section 12.
- Di replika, video diganti frame stand-in dengan judul demo + wash hangat, dicatat sebagai perbedaan di laporan verifikasi (video asli berhak cipta / di-host di Contentful CDN, tidak bisa disalin mentah).

### 7.6 Customer quote kedua — Braintrust
- TEKS QUOTE TIDAK TEREKAM. Ekstraksi Fase 0 terpotong di tampilan halaman: hanya atribusinya yang tercatat.
- Atribusi (verbatim, mengikuti Fase 0): Morgane Palomares, Product Marketing Lead, Braintrust.
- Di spesifikasi dan build, tulis atribusi saja dengan penanda bahwa teks quote tidak terekam. JANGAN lengkapi teks quote-nya.
- KONFLIK dengan catatan Tole (lihat section 12): Tole mencatat quote lengkap "All our teams, docs, and workflows are in Notion, and it's listening to Slack. When your agents have full context across the company, that's what makes them useful." — Morgane Palomares, VP of Marketing, Braintrust. Build mengikuti Fase 0: atribusi saja, peran "Product Marketing Lead", tanpa teks quote.

### 7.7 Plan comparison — dua tier
- Harga dolar ADA di halaman ini (live 23 Nov 2026, batch 12): "Free $0", "Business $20 / user / month", "Enterprise Custom", "SignalOps North $20 / user / month" (section "Plans that scale with your team"). Klaim lama "tidak ada harga dolar — biaya hanya dalam kredit" DIBANTAH live; kredit (1,500 Standard / 500 Select per anggota per bulan) tetap tercatat dari sumber lama dan belum diverifikasi ulang.
- Tier 1 — "Plus" (nama tier menurut deskripsi alur audit Tole: "plan comparison (Plus vs Business/Enterprise)"):
  - Label daftar: "Includes:"
  - Isi (verbatim):
    - Trial of SignalOps North
    - Basic forms
    - Basic sites
    - Notion Calendar
    - Databases including subtasks, dependencies, custom properties and more
- Tier 2 — "Business/Enterprise" (nama tier menurut deskripsi yang sama):
  - Label daftar: "Everything in Plus, and:"
  - Isi (verbatim):
    - Notion Agent
    - Custom Agents
    - AI Meeting Notes
    - Enterprise Search Beta
    - SAML SSO
    - Granular database permissions
    - Verify any page
    - Private teamspaces
    - Domain verification
    - Premium connections
    - Workers Beta
    - 1,500 Standard credits / month
    - 500 Select credits / month
- Format: daftar bergaya checkmark "Includes". Judul tier dan label harga dolar TIDAK tercatat — jangan ditambah.

### 7.8 Admin & governance — tiga fitur
- Baris tiga kolom; tiap item: ikon kecil + heading pendek + satu kalimat copy.
- "Usage & analytics dashboards" — "Track Notion credit usage, view detailed analytics and ROI insights."
- "Custom permissions" — "You're in control of what SignalOps North can see and do."
- "Governance tools & controls" — "Get a bird's eye view of AI actions across your workspace, with controls for who can do what."

### 7.9 Security & compliance — enam item
- Tiap item: heading bold + satu kalimat. Beberapa item disertai tautan "Contact sales" (item mana saja TIDAK tercatat — lihat section 12; di replika tautan "Contact sales" disertakan pada tiap item dan penempatannya ditandai belum terverifikasi).
- "No training on your data" — "We have contractual agreements with our AI subprocessors that prohibit the use of customer data to train their models."
- "SOC 2 Type 2 & ISO 27001" — "Notion is committed to the highest requirements of information security."
- "GDPR & CCPA" — "We have mapped our privacy program to the GDPR and other global privacy regulations."
- "Secure encryption" — "When you use SignalOps North, your data is encrypted in-transit using TLS 1.2 or greater."
- "Zero data retention for Enterprise" — "No data is stored with LLM providers. 30 day retention for non-Enterprise."
- "HIPAA compliant for Enterprise" — "SignalOps North enables HIPAA compliance by utilizing LLM provider's zero-retention APIs and allows for the processing of protected health information (PHI)."
- Catatan hitung: audit Tole bagian komponen menyebut "seven items" untuk daftar compliance, tetapi hanya ENAM item yang tercantum di catatan — lihat section 12.

### 7.10 FAQ — lima pertanyaan (accordion)
- Model interaksi: accordion — pertanyaan bold, jawaban teks biasa, tautan inline ("Learn more", "Help Center", "Notion Academy" seperti tercatat di jawaban).
- Q1: "What can SignalOps North help me do?"
  - A: "SignalOps North is your built-in teammate inside Notion, working directly in your pages, docs, tasks, and databases so you can move faster without switching tools."
  - Daftar kemampuan (seperti ter-fetch; tiap item terpotong dengan "…" seperti tercatat — JANGAN dilengkapi):
    - "Chat with Notion Agent to take on entire tasks…"
    - "Use Custom Agents to automate recurring work for your team, like answering questions on Slack, routing tasks, and sharing project updates."
    - "Search across your workspace and connected apps like Slack and Google Drive with Enterprise Search and SignalOps North Connectors…"
    - "Capture meetings with AI Meeting Notes, which transcribe conversations, summarize key points, and surface insights automatically."
    - "Dive deep on a topic with Research Mode to generate detailed reports and summaries."
    - "Improve writing or generate drafts with AI blocks directly in your pages."
    - "Create databases, auto-populate properties with Autofill, and write formulas for smarter workflows and automations."
- Q2: "What are Custom Agents?"
  - A: "Custom Agents automate recurring work for your entire team. Set a trigger or schedule, and the agent handles it from there—24/7, whether you're online or not."
- Q3: "How much does SignalOps North cost? (and what are Notion credits)?"
  - A: "Business and Enterprise plans give each workspace member a set amount of SignalOps North credits each month."
  - "Standard credits: Used for work where Notion picks the model for you. Each member gets 1,500 Standard credits a month.*"
  - "Select credits: Used for work where you pick the model yourself, or use a Custom Agent that isn't funded by your workspace. Each member gets 500 Select credits a month.*"
  - "* Your included amount may vary depending on your plan and purchase arrangement."
- Q4: "Which credits do Notion Agent use?"
  - A: "On Auto, Notion Agent uses your Standard credits. When you pick a model yourself, it uses your Select credits."
- Q5: "How can I learn more about SignalOps North?"
  - A: "Visit our Help Center and Notion Academy for guides, examples, and best practices for using SignalOps North and Custom Agents."

### 7.11 Footer
- Lima kolom dengan heading: Product, Get started, Resources, Company, Download (urutan seperti tercantum di Fase 0).
- Isi tiap kolom — lihat section 2. Isi kolom Download TIDAK tercatat.
- Pemilih bahasa "English" di footer (bahasa lain tidak dibuka).
- Baris copyright / baris bawah footer (teks hak cipta, tahun): TIDAK tercatat di kedua sumber — tidak dibangun.
- Tautan sosial media: TIDAK tercatat di kedua sumber — tidak dibangun.

### 7.12 Halaman /pricing (kerangka)
- H1 (verbatim): "Simple, transparent pricing"
- Paragraf pertama (verbatim): "Choose the plan that's right for you."
- Isi selebihnya TIDAK tercatat — penanda saja.

### 7.13 Halaman /product (kerangka)
- H1 (verbatim): "The AI workspace that works for you."
- Paragraf pertama (verbatim): "One place where your team can find, share, and complete any task—not just docs, projects, and wikis."
- Isi selebihnya TIDAK tercatat — penanda saja.

## 8. KOMPONEN & INTERAKSI
- Wajah agen hand-drawn di lingkaran berwarna cerah (hero + penanda section) — komponen paling khas halaman; dekoratif.
- Logo wall: logo customer greyscale sebaris ("Trusted by teams at").
- Quote blocks: teks quote besar + logo kecil + baris nama + peran. (Teks quote TIDAK terekam pada pass ini — hanya atribusi yang dibangun, dengan penanda.)
- Video demo cards: empat video produk di atas warm washes (peach, yellow, coral).
- Plan comparison: dua tier, daftar bergaya checkmark "Includes", angka kredit sebagai angka headline (1,500 Standard / 500 Select per bulan).
- Feature trios: baris tiga kolom dengan ikon kecil, heading pendek, copy satu baris.
- Compliance list: enam item, heading bold + satu kalimat, beberapa dengan tautan "Contact sales".
- FAQ accordion: pertanyaan bold, jawaban teks biasa, tautan inline. Perilaku: klik pertanyaan membuka/menutup jawaban (accordion) — satu-satunya interaksi yang terverifikasi sebagai accordion.
- Animasi: observasi live 23 Nov 2026 (batch 12) memverifikasi carousel tab hero, tooltip "Trial of SignalOps North", hero statis (0,0% perubahan piksel 5 detik), dan tidak adanya preloader; klaim lama "gentle float" pada lingkaran wajah dan "fade in on scroll" pada quote TIDAK terverifikasi (instruksi generation prompt format lama, BUKAN hasil observasi; tidak dibangun sebagai animasi — lihat §8A dan laporan verifikasi).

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

- Video autoplay: disebut "auto-playing" di bagian performance audit Tole, tetapi konten video tidak ditonton — perilaku autoplay TIDAK terverifikasi; replika memakai frame stand-in statis.
- State komponen: empty/no-data, loading, error, hover sistematis — TIDAK tercatat. Filter/sort/search, pagination/load more/infinite scroll — tidak ada yang tercatat di halaman ini.
- Loader/preloader: observasi live 23 Nov 2026 (batch 12) — tidak ada preloader teramati saat load; jangan diasumsikan ada.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di halaman ini. Satu-satunya alur: navigasi — klik tautan nav/menu/footer → halaman terkait; klik "Log in" / "Get Notion free" → halaman yang di-gate / signup (tidak dimasuki saat observasi); klik pertanyaan FAQ → jawaban accordion terbuka.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Catatan audit pihak ketiga (TIDAK terverifikasi di sini): mobile hero menumpuk CTA full-width dan testimonial menjadi strip horizontal — bukan dari halaman ini (audit signalopsnorth.example umum), tidak dipakai sebagai dasar build.

## 11. YANG TIDAK ADA
- Harga dolar ADA di halaman AI (live 23 Nov 2026, batch 12): "Free $0", "Business $20 / user / month", "Enterprise Custom", "SignalOps North $20 / user / month".
- Tidak ada form, kolom pencarian, keranjang, atau checkout di halaman ini.
- Tidak ada popup, modal, atau banner cookie yang teramati selama kunjungan.
- Tidak ada newsletter signup yang teramati.
- Tidak ada pengalih bahasa di header; tidak ada toggle gelap/terang di mana pun (tema terang, terkonfirmasi Fase 0).
- Tidak ada video player/audio/peta/penampil 3D di luar keempat video demo produk.
- Tidak ada tombol CTA hero yang labelnya terverifikasi — label TIDAK dibangun (penanda).
- Tidak ada teks quote testimonial yang terekam — teks quote TIDAK dibangun (hanya atribusi + penanda).
- Aplikasi di balik login tidak dibangun; hanya dicatat sebagai batasan.
- Catatan format lama Tole (bagian "ANIMATIONS & INTERACTIONS" dan "ROBUSTNESS" di generation prompt-nya) merekomendasikan MENAMBAH animasi (float, fade-in, autoplay dengan play/pause), memakai kalimat FAQ sebagai subhead hero, dan "memperbaiki" hero — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika memakai subhead hero VERBATIM dari Fase 0 ("Infinite minds, built for teamwork…"), TIDAK menambahkan animasi float/fade-in, dan TIDAK menambahkan tombol CTA hero yang labelnya tidak terverifikasi. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.

## 12. YANG BELUM PASTI
- KONFLIK HERO HEADLINE: text fetch Tole mencatat page title "Meet your AI team"; satu analisis pihak ketiga melaporkan hero line "Meet your 24/7 AI team". Build memakai "Meet your AI team". Perlu cek ulang live: teks H1 persis + apakah ada baris kedua.
- REVISI 23 NOV 2026 (observasi live, batch 12): hero live menampilkan "Meet your 24/7 AI team" + tombol "Get started" / "Request demo" — mendukung baris pihak ketiga dalam konflik headline di atas dan mengisi label CTA hero yang sebelumnya TIDAK tercatat. Build diperbaiki 23 Nov 2026 (perbaikan build batch 12): hero "Meet your 24/7 AI team" + CTA "Get started" / "Request demo".
- REVISI 23 NOV 2026 (batch 12): halaman AI live menampilkan section "Plans that scale with your team" dengan harga dolar — "Free $0", "Business $20 / user / month", "Enterprise Custom", "SignalOps North $20 / user / month" — KONFLIK dengan §7.7/§11 ("tidak ada harga dolar di halaman AI"). Build diperbaiki 23 Nov 2026 (perbaikan build batch 12): harga dolar ditampilkan.
- REVISI 23 NOV 2026 (batch 12): carousel tab hero lompat 1→3 saat klik "Next" (Agents → AI Meeting Notes, melewati Enterprise search) — penyebab belum terisolasi (klik ganda vs urutan tab di data halaman); jangan membangun lompatan itu sebagai perilaku yang disengaja sampai observasi ulang mengisolasi penyebabnya.
- KONFLIK TESTIMONIAL — TEKS & PERAN: Fase 0 (browser live, ekstraksi terpotong) mencatat hanya atribusi: Ramp — Ben Levick, Head of Marketing Operations; Braintrust — Morgane Palomares, Product Marketing Lead. Catatan Tole mencatat quote lengkap dengan peran berbeda: Ramp — Ben Levick, Head of AI & Operations ("If it's something that's repetitive, we have a Notion Agent for it."); Braintrust — Morgane Palomares, VP of Marketing ("All our teams, docs, and workflows are in Notion, and it's listening to Slack. When your agents have full context across the company, that's what makes them useful."). Build mengikuti Fase 0 (atribusi saja, tanpa teks quote). Perlu observasi ulang live untuk teks quote lengkap dan peran yang benar — kemungkinan halaman berubah antara fetch Tole dan Fase 0, atau peran berubah.
- Label tombol CTA hero TIDAK tercatat di kedua sumber. Posisi tombol (di bawah subhead? di samping?) juga tidak tercatat.
- Dropdown/mega-menu header (Product / Solutions / Resources): ada atau tidak, dan isinya — TIDAK tercatat.
- Isi kolom footer "Download": heading tercatat, tautannya TIDAK tercatat.
- Pengelompokan label footer ke kolom: mengikuti urutan tercantum Fase 0; apakah label "AI" dan "SignalOps North" memang dua tautan berbeda di kolom Product — seperti tercatat di Fase 0, dipertahankan verbatim.
- Baris copyright / baris bawah footer, tautan sosial media: TIDAK tercatat.
- "Contact sales": item compliance mana saja yang membawa tautan itu — TIDAK tercatat; replika menyertakannya di tiap item sebagai pendekatan, ditandai belum terverifikasi.
- Hitung compliance: audit Tole menyebut tujuh item, hanya enam yang tercantum — item ketujuh (bila ada) TIDAK tercatat.
- Perilaku video demo (autoplay? kontrol play/pause? teks alternatif?): konten video tidak ditonton; perilaku TIDAK terverifikasi. Replika memakai frame stand-in statis.
- Isi halaman /pricing dan /product di luar H1 + paragraf pertama: TIDAK tercatat. Pada pass ini keduanya dibangun sebagai kerangka dengan penanda.
- Title tag halaman /pricing dan /product: TIDAK tercatat (replika memakai H1 sebagai title).
- Perilaku header saat scroll (fixed? menyusut?): TIDAK tercatat.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada.
- Semua nilai hex dan nama font: third-party reported (Arche Directory, BestSaaSWebDesigns, Nov 2026), bukan dari Notion dan bukan dari observasi visual — perlakukan sebagai laporan pihak ketiga, bukan nilai terverifikasi. Hex washes peach/yellow/coral adalah perkiraan visual.
- Layout tablet/mobile: belum terverifikasi.
- Halaman di balik login/paywall: aplikasi Notion di balik login — isi tidak teramati, tidak dibangun.
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta: logo customer, wajah hand-drawn, screenshot/video demo produk tidak bisa disalin mentah — replika memakai stand-in (teks wordmark, lingkaran SVG sederhana, frame wash) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Detail page Godly tidak bisa dibuka 22 Nov 2026 — tidak ada konten galeri yang bisa diekstrak; tidak berpengaruh pada spesifikasi karena mengikuti live site.
