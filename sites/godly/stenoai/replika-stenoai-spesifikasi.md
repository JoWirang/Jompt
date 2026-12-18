# Spesifikasi Replika — RelayFlow House (#99)

- **URL:** https://relayflowhouse.example
- **JENIS SITUS:** Company profile / landing page + multi-halaman (SaaS/AI notetaker privat untuk government, defence & law enforcement)
- **Tanggal observasi:** 26 Nov 2026 (observasi live Agot; desktop, viewport 1919×998, sekitar 10:37–10:44 +03)
- **Catatan:** hex adalah perkiraan visual.
- **Sumber:** laporan inspeksi visual batch 20 (`inspeksi-visual-batch20-2026-11-26.md`), bagian RelayFlow House. Tidak ada pembukaan situs asli, tidak ada fetch web, tidak ada karangan. Yang tidak terverifikasi ditulis "tidak tercatat".

## 1. IDENTITAS

- **Nama situs:** RelayFlow House (ditulis "RelayFlow House")
- **URL:** https://relayflowhouse.example
- **Judul homepage:** "RelayFlow House: Private Meeting Notes for Government, Defence & Law Enforcement"
- **JENIS SITUS:** Company profile / landing page + multi-halaman — AI meeting notes privat untuk government, defence & law enforcement; app on-device, open source (MIT licence), tanpa akun
- **Tanggal observasi:** 26 Nov 2026
- **Sifat konten:** statis sebagian besar; tidak ada harga live, stok, atau feed dinamis yang teramati. Bahasa: Inggris. Mode gelap/terang: tidak tercatat.
- **Harga:** RelayFlow House TIDAK punya halaman pricing dan TIDAK punya harga dalam mata uang apa pun kecuali "Free" untuk app Community. JANGAN tulis "USD" di build mana pun. Harga kompetitor di halaman /vs/ ditulis dengan "$" saja (lihat §7.9) dan WAJIB dilabeli jelas "harga kompetitor seperti dikutip RelayFlow House, bukan harga RelayFlow House".

## 2. PETA SITUS

Situs BANYAK HALAMAN.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://relayflowhouse.example | logo / home |
| Enterprise | https://relayflowhouse.example | header "Enterprise", footer "Overview" |
| Government | https://relayflowhouse.example | header "Government", footer "Government" |
| Defence | https://relayflowhouse.example | header "Defence", footer "Defence" |
| Law enforcement | https://relayflowhouse.example | header "Law enforcement", footer "Law enforcement" |
| Download | https://relayflowhouse.example | header "DOWNLOAD COMMUNITY", footer "Download" |
| Request a briefing (padanan Contact) | https://relayflowhouse.example | header "REQUEST A BRIEFING" |
| Compare (hub /vs/) | https://relayflowhouse.example | footer "Compare RelayFlow House", homepage FAQ |
| vs Otterly | https://relayflowhouse.example | hub /vs/ |
| vs Grainola | https://relayflowhouse.example | hub /vs/ |
| vs Firefleet | https://relayflowhouse.example | hub /vs/ |
| Privacy Policy | https://relayflowhouse.example | footer "Privacy" |
| Terms of Service | https://relayflowhouse.example | footer "Terms" |
| 404 (Page Not Found) | dipakai untuk /pricing/, /about/, /blog/, /contact/, /careers/ | URL langsung (bukan redirect) |

- **ANOMALI URL:** /pricing/, /about/, /blog/, /contact/, /careers/ SEMUA mengembalikan template 404 yang sama (judul "Page Not Found | RelayFlow House"), tanpa redirect, URL tetap. Padanan Contact adalah /briefing/. Tidak ada halaman About, Blog, atau Careers pengganti yang ditemukan.
- **Halaman yang direplika:** index, enterprise, government, defense, law-enforcement, download, briefing, vs, vs-otter, vs-granola, vs-fireflies, privacy, terms, not-found.
- **Halaman yang tidak dibuka / tidak terverifikasi:** Documentation (https://relayflowhouse.example), Source code (https://relayflowhouse.example), Community (https://relayflowhouse.example) — tujuan hanya terverifikasi dari target link, isinya tidak dibuka. Di replika, ketiganya adalah link eksternal berlabel ke URL tersebut.
- **Halaman di balik login / paywall:** tidak ditemukan — situs menyatakan "No account and no usage caps" / "No account, no sign-up", dan tidak ada link sign-in di header atau footer mana pun.

## 3. PALET WARNA

Hex adalah perkiraan visual.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | latar utama |
| Hitam / teks utama | #111111 | teks utama, judul |
| Abu-abu teks sekunder | #6B7280 | teks sekunder, label, meta |
| Abu-abu muda (panel) | #F5F5F7 | panel, kartu, latar section selang-seling |
| Abu-abu garis | #E5E5E5 | garis pemisah, border kartu/panel |
| Hijau (aksen / tombol) | #1F9D55 | tombol "REQUEST A BRIEFING" (hijau), bar waveform hijau |
| Hijau gelap | #14532D | aksen gelap (perkiraan visual) |

- Tema keseluruhan: putih/terang, teks hitam, aksen hijau pada tombol briefing dan waveform.
- Warna aksen persis tidak tercatat — perkiraan visual dari tampilan.

## 4. TIPOGRAFI

- Font display: sans-serif grotesque, berat medium–bold (teramati), judul besar.
- Font isi: sans-serif, berat regular, ukuran relatif sedang.
- Font mono/label: label kecil huruf kapital semua (mis. "PRIVATE INTELLIGENCE. ON YOUR TERMS.", "ON YOUR DEVICE") — berat medium (teramati).
- Alignment: judul dan teks isi umumnya rata kiri; CTA penutup rata tengah (tidak tercatat persis).
- Jangan menebak berat font — catat yang teramati; berat persis tidak tercatat.

## 5. LAYOUT UMUM

- Container dengan lebar maksimum (tidak tercatat persis); padding sisi; jarak antar-section longgar.
- Radius sudut: kecil–sedang pada kartu dan tombol (tidak tercatat persis).
- Garis pemisah tipis antar-section tertentu.
- Header: bar atas (top bar) + satu baris nav; footer multi-kolom dengan grup link.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (index.html)
1. Bar atas: "PRIVATE INTELLIGENCE. ON YOUR TERMS." + link "DOCUMENTATION"
2. Header/nav: logo "RelayFlow House", dropdown "Platform", "Government", "Defence", "Law enforcement", "Enterprise", ikon link CodeHub, "DOWNLOAD COMMUNITY", "REQUEST A BRIEFING" (hijau)
3. Hero: H1 "The record stays in the room."; subtext; tombol "REQUEST A BRIEFING", "Explore the platform", "Play illustrative footage", "Explore how RelayFlow House works"; badge "ON YOUR DEVICE", "ON YOUR INFRASTRUCTURE", "OPEN & INSPECTABLE"; latar footage ilustratif bergerak + kontrol "Pause illustrative footage" / "Pause" kanan bawah + callout berputar
4. "TRUSTED BY TEAMS AT" — logo CloudWorks, HashiCraft, Tessco Grocers, Deliverix, Rutherford University, Euro Data Agency
5. "Less note-taking. More situational clarity." — tab workflow 01–04 + mock-up app + statistik "0 Meeting bots", "99 Languages", "MIT Open source"
6. "Built for the conversations that carry consequence." — 3 kartu sektor (Government, Defence, Law enforcement)
7. "See it in the room." — "Short videos for government, defence and law enforcement." — 3 kartu video
8. "Your device, or your infrastructure. Never ours." — "On the device", "On your infrastructure", "In your cloud tenancy" + model open-weight
9. "Don’t take our word for it. Check it." — 4 pernyataan + alur data 01–04 + "WHAT LEAVES THE DEVICE"
10. "The compromise happens at a link in the chain that isn’t yours." — "VERIFIED SEPTEMBER 2026" + 3 case file
11. "From one laptop to the whole organisation." — COMMUNITY vs ENTERPRISE
12. "Good questions. Clear answers." — FAQ 6 pertanyaan tertutup + link perbandingan
13. Closing CTA: "Keep the record. Keep control."
14. Footer (lihat §7.1)

### 6.2 Enterprise (enterprise.html)
1. Header/nav (sama seperti homepage)
2. H1 "Meeting notes your organisation controls."
3. Enam "ruang": The boardroom, The strategy meeting, The review, The negotiation, The off-site, The deal
4. Tabel Community vs Enterprise
5. "Where everything lives" (adapter, model, storage milikmu)
6. Rollout "Brief, Pilot, Assure, Deploy"
7. FAQ (6 pertanyaan, tertutup)
8. CTA "Start with a briefing." + tombol "Watch the product demo" (dialog, tidak dibuka)
9. Footer

### 6.3 Government (government.html)
1. Header/nav
2. H1 "Meeting notes that never leave the room."
3. Section: di mana dipakai, mengapa sekarang, mengapa tool cloud tidak cocok, aturan (FOIA, DPA, Official Secrets Act, "no US AI training"), case file, FAQ
4. Tombol "WATCH VIDEO" ("1 MIN 29 S") + section "Product demo" dengan elemen "Illustrative product demo" + tombol "Play"
5. Footer

### 6.4 Defence (defense.html)
1. Header/nav
2. H1 "Built for the rooms where the decision can’t leave."
3. Section: planning/debrief/forward operations, doktrin, mengapa tool cloud tidak cocok, kontrak dan klasifikasi (FAR, DFARS, ITAR, CMMC), case file, deployment posture
4. Tombol "WATCH VIDEO" ("59 S") + section "Product demo" dengan elemen "Illustrative product demo" + tombol "Play"
5. Footer

### 6.5 Law enforcement (law-enforcement.html)
1. Header/nav
2. H1 "The record stays in the force."
3. Section: briefing/review/witness contact, "What it is not for — Not a PACE interview recorder", mengapa sekarang, hukum (DPA Part 3), case file, mengapa tool cloud tidak cocok
4. "£75 million" — "The Interior Ministry is investing £75 million in ForceAI…" — LABELI sebagai angka investasi pemerintah, bukan harga
5. Tombol "WATCH VIDEO" ("59 S") + section "Product demo" dengan elemen "Illustrative product demo" + tombol "Play"
6. Footer

### 6.6 Download (download.html)
1. Header/nav
2. H1 "Get the app. Keep the record."
3. Tombol "DOWNLOAD FOR MACOS" dan "WINDOWS (ALPHA)", "Download from CodeHub", "View all downloads on CodeHub"
4. Section: versi ("macOS (Apple Silicon)", "Windows (alpha)"), system requirement, "First run", "Verify the download" (3 langkah, "SHA-256"), "Windows alpha", "Something wrong? Tell us on CodeHub"
5. Footer

### 6.7 Briefing (briefing.html)
1. Header/nav
2. H1 "Tell us about the rooms you need to record."
3. Form (lihat §9) — TIDAK dikirim dari halaman; menulis email ke hello@relayflowhouse.example
4. "What you get" (panggilan 45 menit; deployment plan; security review pack) dan "What you won’t get" ("No pricing pressure.", "No recorded demo.", "No follow-up drip.")
5. Footer

### 6.8 Compare hub (vs.html)
1. Header/nav
2. H1 "The short version: the record stays in the room."
3. Tiga kartu perbandingan ke /vs/fireflies/, /vs/granola/, /vs/otter/
4. Catatan: "Firefleet.ai details taken from its public website and documentation, verified July 2026."
5. Footer

### 6.9 vs Otterly / vs Grainola / vs Firefleet (vs-otter.html, vs-granola.html, vs-fireflies.html)
1. Header/nav
2. H1 masing-masing: "The bot that never joins your meetings." (Otterly) / "The free plan that isn’t a funnel." (Grainola) / "Meeting notes without Fritz in the room." (Firefleet)
3. Tabel perbandingan fitur + harga kompetitor (lihat §7.9, WAJIB dilabeli sebagai harga kompetitor)
4. FAQ "Questions" (tertutup)
5. Footer

### 6.10 Privacy (privacy.html)
1. Header/nav
2. "Privacy Policy | RelayFlow House", "Last updated Aug 8, 2026"
3. Ringkasan: website tidak mengumpulkan informasi pribadi, tidak ada cookie atau tracker; app berjalan lokal, tidak ada konten meeting yang keluar dari perangkat; dukungan via CodeHub issue atau ChatGuild
4. TIDAK ada form
5. Footer

### 6.11 Terms (terms.html)
1. Header/nav
2. "Terms of Service | RelayFlow House", "Last updated Aug 8, 2026"
3. Mencakup website dan app open-source (lisensi MIT), tanpa garansi, tanpa liability, "This website has no cookies, no accounts, and no payment system."
4. TIDAK ada form
5. Footer

### 6.12 404 (not-found.html)
1. Header/nav
2. Judul "Page Not Found | RelayFlow House", teks "That page doesn’t exist." / "The page you asked for isn’t here — it may have moved, or the address may be wrong."
3. Tombol "Back to the homepage" dan "Download Community"
4. Footer

## 7. PER SECTION

### 7.1 Header, bar atas, dan footer (semua halaman)

- **Bar atas:** "PRIVATE INTELLIGENCE. ON YOUR TERMS." + link "DOCUMENTATION" (https://relayflowhouse.example).
- **Header/nav:** logo "RelayFlow House" (home); menu dropdown "Platform", "Government", "Defence", "Law enforcement", "Enterprise" (hover membuka mega-menu, lihat §7.2); ikon link CodeHub (https://relayflowhouse.example); tombol "DOWNLOAD COMMUNITY" dan "REQUEST A BRIEFING" (hijau).
- **TIDAK ada** link Pricing, About, Blog, Contact, atau Careers di header atau footer mana pun.
- **Footer:** "Private meeting intelligence." / "For the work that matters."
  - Kolom PLATFORM: "How it works" (#how), "Deployment" (#deployment), "Security & control" (#security), "Download" (/download/?src=footer), "Questions" (#questions).
  - Kolom ENTERPRISE: "Overview" (/enterprise/), "Government" (/enterprise/government/), "Defence" (/enterprise/defense/), "Law enforcement" (/enterprise/law-enforcement/).
  - Kolom RESOURCES: "Documentation" (https://relayflowhouse.example), "Source code" (https://relayflowhouse.example), "Community" (https://relayflowhouse.example), "Compare RelayFlow House" (/vs/).
  - Bawah: "© 2026 RelayFlow House Pte Ltd", "Singapore098642" (ter-render tanpa spasi — tulis persis begitu), "hello@relayflowhouse.example", "Privacy" (/privacy/), "Terms" (/terms/).
  - TIDAK ada nomor telepon atau alamat jalan.

### 7.2 Mega-menu header (hover, tidak diklik)

- **Platform** — "Record, transcribe and summarise on hardware you control." Mencantumkan: The workflow, Capabilities, Sectors, Deployment, Security & control, Editions.
- **Government** — "Meeting notes that never leave your perimeter."
- **Defence** — "Built for the discussions that can't leave your boundary."
- **Law enforcement** — "Notes that stay inside the force."
- **Enterprise** — "Meeting notes your organisation controls."
- Setiap menu menampilkan panel "READOUT" (mis. "MEETING BOTS None", "SOURCE Open, MIT licence").

### 7.3 Homepage — hero

- H1: "The record stays in the room."
- Subtext: "AI meeting notes for conversations that can’t be handed to a vendor. Run it on the device, or on infrastructure you control."
- Tombol: "REQUEST A BRIEFING", "Explore the platform", "Play illustrative footage", "Explore how RelayFlow House works".
- Badge: "ON YOUR DEVICE", "ON YOUR INFRASTRUCTURE", "OPEN & INSPECTABLE".
- Latar hero adalah footage ilustratif bergerak yang berganti scene (ruang meeting, laptop, eksterior gedung, orang), dengan kontrol "Pause illustrative footage" / "Pause" di kanan bawah.
- Callout berputar di layar: "LIVE TRANSCRIPT", "SPEAKER LABELS", "SAVED MARKDOWN", "ASK YOUR NOTES", "ANSWERED ON-DEVICE", "AIR-GAP", "WHISPERER", "99 LANGUAGES", "AFTER RECORDING".
- Apakah hero memakai elemen `<video>`: tidak tercatat.

### 7.4 Homepage — "TRUSTED BY TEAMS AT"

- Logo: CloudWorks, HashiCraft, Tessco Grocers, Deliverix, Rutherford University, Euro Data Agency.
- Di replika, logo diganti panel placeholder berlabel (nama logo).

### 7.5 Homepage — "Less note-taking. More situational clarity."

- Tab workflow: "01 Capture the conversation", "02 Make every word useful", "03 Bring decisions into focus", "04 Put your knowledge to work". Tab 01 terpilih default; tab 02–04 tidak diklik saat observasi.
- Mock-up app: "LOCAL MODE", "Operational readiness review", timer "00:16:19", "Your meeting. No extra participant.", waveform animasi bar hijau/putih.
- Statistik: "0 Meeting bots", "99 Languages", "MIT Open source".

### 7.6 Homepage — "Built for the conversations that carry consequence."

- Tiga kartu sektor:
  - "Government — For the public interest. Within your perimeter."
  - "Defence — Clarity in the room. Continuity in the field."
  - "Law enforcement — Accountable records. Inside the force."

### 7.7 Homepage — "See it in the room."

- "Short videos for government, defence and law enforcement."
- Tiga kartu video dengan tombol "Watch video: Government, 1 min 29 s", "Watch video: Defence, 59 s", "Watch video: Law enforcement, 59 s" (masing-masing membuka dialog; tidak dibuka saat observasi).
- Di replika: panel berlabel dengan tombol play + durasi + catatan jujur; TIDAK ada tag `<video>`.

### 7.8 Homepage — deployment, verifikasi, case file, edisi, FAQ, closing

- **"Your device, or your infrastructure. Never ours."** — "On the device", "On your infrastructure", "In your cloud tenancy", plus model open-weight: "Garnet 4 E2B 2B", "Garnet 4 E4B 4B", "Lark 3.2 3B", "Quill 3.5 9B", "Garnet 4 12B", "OpenPT 20B".
- **"Don’t take our word for it. Check it."** — "Read the code that touches the audio.", "Trust a build, not a binary.", "Pull the cable. It keeps working.", "We tell you what does go out.", alur data 01 Capture / 02 Process / 03 Understand / 04 Retain, dan "WHAT LEAVES THE DEVICE" (Meeting content, Update checks, Usage analytics, Model downloads).
- **"The compromise happens at a link in the chain that isn’t yours."** — "VERIFIED SEPTEMBER 2026", tiga case file:
  - "CASE 01 A NATIONAL DEFENCE MINISTRY, RELOCATION SCHEME · 2022, DISCLOSED 2025 — A spreadsheet that left the building"
  - "CASE 02 A HOSTED MAIL PLATFORM · 2023 — A stolen signing key opened government mailboxes"
  - "CASE 03 OTTERLY.AI LITIGATION · 2025 — The notetaker itself became the exposure" (dengan catatan "The claims are unproven and Otterly.ai disputes them.")
  - Isi dialog case-file tidak dibuka saat observasi.
- **"From one laptop to the whole organisation."** — "COMMUNITY — Free · MIT licence — The full on-device pipeline; No account and no usage caps; macOS · Windows alpha" dengan "Download Community"; "ENTERPRISE — For teams and organisations — 01 Brief, 02 Pilot, 03 Assure, 04 Deploy" dengan "REQUEST A BRIEFING".
- **"Good questions. Clear answers."** — FAQ, enam pertanyaan, semuanya tertutup (tidak dibuka): "Can RelayFlow House work without an internet connection?", "Can we run it on our own infrastructure instead?", "What stays on our device?", "Can our security team review the software?", "Which meeting platforms and devices are supported?", "How do we evaluate RelayFlow House for our organisation?" Juga link "Comparing notetakers? See RelayFlow House vs Otterly, Grainola and Firefleet".
- **Closing CTA:** "Keep the record. Keep control." — "See what private meeting intelligence can do for your organisation.", "REQUEST A BRIEFING", "Download the open-source app", "YOUR DEVICE OR YOUR INFRASTRUCTURE. NEVER OURS.", "MACOS · WINDOWS ALPHA".

### 7.9 Harga

- **TIDAK ada halaman pricing** — /pricing/ = 404. Tidak ada link pricing di header atau footer, tidak ada matriks harga, toggle bulanan/tahunan, penawaran trial, dan tidak ada harga RelayFlow House dalam mata uang apa pun di halaman mana pun yang dibuka.
- **Satu-satunya pernyataan harga RelayFlow House:** "Free · MIT licence" untuk app Community; "The app Free. MIT licence." (halaman Enterprise); "Free: everything included" (tabel perbandingan). Enterprise tanpa harga ("BRIEFING On request", "Talk to us").
- **Harga kompetitor** (LABELI JELAS "harga kompetitor seperti dikutip RelayFlow House, bukan harga RelayFlow House", jangan masukkan ke halaman pricing):
  - Otterly.ai — "Free: 300 min/month (30 min per conversation); Pro from $8.33/user/month billed annually; Business from $19.99" (tanpa unit setelah $19.99).
  - Grainola — "Free plan with limited meeting history; paid from $14/user/month"; FAQ: "Grainola's paid plans start at $14/user/month ($168/user/year)".
  - Firefleet.ai — "Free (400 min storage, AI-credit caps); Pro $10/seat/month billed annually; Business $19; Enterprise $39" (tanpa unit setelah $19/$39).
- **"£75 million"** (halaman Law enforcement) — "The Interior Ministry is investing £75 million in ForceAI…" — LABELI sebagai angka investasi pemerintah, bukan harga.

## 8. KOMPONEN & INTERAKSI

- Footage hero autoplay dan berganti scene, dengan callout berputar di layar (lihat §8A baris 1–2).
- Waveform animasi di mock-up app workflow (bar hijau/putih, timer "00:16:19" tampak statis di screenshot) (lihat §8A baris 3).
- Mega-menu header terbuka saat hover (lihat §8A baris 4).
- Tab workflow mengganti isi panel; tab 01 default, tab 02–04 tidak diklik (lihat §8A baris 5).
- Disclosure FAQ dan case-file (tertutup, tidak dibuka) (lihat §8A baris 6–7).
- Kontrol "Pause illustrative footage" / "Pause", tombol "Play illustrative footage", tombol video "Watch video", tombol "WATCH VIDEO" + "Play" di product demo halaman sektor, tombol "Watch the product demo" di Enterprise — semuanya tidak diklik/dibuka/diputar (lihat §8A baris 8–12).
- Form briefing menulis email (lihat §9 dan §8A baris 13).
- Efek hover/scroll tidak diukur (lihat §8A baris 14).
- Loader: TIDAK ada yang teramati — jangan buat preloader.
- Cookie banner: TIDAK ada — jangan buat.
- Marquee/carousel/counter animasi: TIDAK ada — statistik "0", "99", "MIT" sudah di nilai akhir saat di-scroll.
- Sign-in: TIDAK ada ("No account and no usage caps" / "No account, no sign-up").
- Video: TIDAK ada tag `<video>` di build — semua video direplikasi sebagai panel berlabel dengan tombol play + durasi + catatan jujur.
- Foto asli diganti panel placeholder berlabel.

### §8A: Animasi / gerakan

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Footage hero autoplay berganti scene (ruang meeting, laptop, eksterior gedung, orang) | Otomatis saat load halaman | Scene footage ilustratif berganti saat diputar otomatis | tidak tercatat | V |
| 2 | Callout berputar di layar hero ("LIVE TRANSCRIPT", "SPEAKER LABELS", "SAVED MARKDOWN", "ASK YOUR NOTES", "ANSWERED ON-DEVICE", "AIR-GAP", "WHISPERER", "99 LANGUAGES", "AFTER RECORDING") | Otomatis saat load halaman | Callout berganti/berputar di atas footage hero | 9s linear infinite (hero-pulse-x / hero-pulse-y, --dur:9s inline di HTML) | V |
| 3 | Waveform animasi di mock-up app workflow (bar hijau/putih) | Otomatis saat tampil | Bar waveform bergerak; timer "00:16:19" tampak statis di screenshot | platform-dot 1.6s ease-in-out infinite; platform-bar var(--t) ease-in-out var(--d) infinite alternate | V |
| 4 | Mega-menu header terbuka saat hover (Platform, Government, Defence, Law enforcement, Enterprise) | Hover pada item menu | Panel mega-menu terbuka, termasuk panel "READOUT" (mis. "MEETING BOTS None", "SOURCE Open, MIT licence") | opacity 0.28s, transform 0.4s cubic-bezier(.2,.7,.2,1), visibility 0.28s | V |
| 5 | Tab workflow 02–04 mengganti isi panel ("02 Make every word useful", "03 Bring decisions into focus", "04 Put your knowledge to work") | Klik tab | Tab 01 terpilih default; tab 02–04 tidak diklik saat observasi, isi panelnya tidak tercatat | platform-word 0.28s ease-out; platform-draw 0.45s ease-out; platform-rise 0.45s cubic-bezier(.23,1,.32,1) | B |
| 6 | Disclosure FAQ homepage dan Enterprise (6 pertanyaan, tertutup) | Klik pertanyaan | Semua FAQ tertutup saat observasi; jawaban tidak dibuka, isinya tidak tercatat | tidak tercatat | B |
| 7 | Disclosure/dialog case-file homepage (CASE 01, CASE 02, CASE 03) | Klik case file | Case file tertutup saat observasi; isi dialog tidak dibuka, tidak tercatat | tidak tercatat | B |
| 8 | Kontrol "Pause illustrative footage" / "Pause" di kanan bawah hero | Klik kontrol | Kontrol terlihat di hero; tidak diklik saat observasi, perilaku jeda tidak tercatat | tidak tercatat | B |
| 9 | Tombol "Play illustrative footage" di hero | Klik tombol | Tombol terlihat di hero; tidak diklik saat observasi, perilaku pemutaran tidak tercatat | tidak tercatat | B |
| 10 | Kartu video homepage "Watch video: Government, 1 min 29 s", "Watch video: Defence, 59 s", "Watch video: Law enforcement, 59 s" membuka dialog | Klik tombol video | Masing-masing membuka dialog; tidak ada yang dibuka atau diputar saat observasi | tidak tercatat | B |
| 11 | Tombol "WATCH VIDEO" halaman sektor (Government "1 MIN 29 S", Defence "59 S", Law enforcement "59 S") dan elemen "Illustrative product demo" dengan tombol "Play" di section "Product demo" | Klik tombol | Tidak ada yang diputar saat observasi; apakah memakai elemen video tidak tercatat untuk hero, dan demo produk tidak diputar | tidak tercatat | B |
| 12 | Tombol "Watch the product demo" di halaman Enterprise membuka dialog | Klik tombol | Dialog tidak dibuka saat observasi | tidak tercatat | B |
| 13 | Form briefing — tombol "WRITE THE EMAIL" menulis email | Isi form lalu klik tombol | Form tidak diisi saat observasi; halaman asli menulis email (bukan mengirim), ke hello@relayflowhouse.example | tidak tercatat | B |
| 14 | Efek hover / efek scroll pada kontrol lain | Hover / scroll | Tidak diukur saat observasi | tidak tercatat | B |
| 15 | Loader / preloader | Load halaman | Tidak ada layar loading, spinner, atau progress bar yang teramati di halaman mana pun yang dibuka | tidak tercatat | X |
| 16 | Cookie banner / modal consent | Load halaman | Tidak ada cookie banner, tombol consent, pop-up newsletter, atau modal saat load di halaman mana pun yang dikunjungi | tidak tercatat | X |
| 17 | Marquee | Otomatis saat load halaman | Tidak ada marquee yang teramati | tidak tercatat | X |
| 18 | Carousel | Klik / otomatis | Tidak ada carousel yang teramati | tidak tercatat | X |
| 19 | Counter animasi (statistik "0 Meeting bots", "99 Languages", "MIT Open source") | Scroll ke tampilan | Statistik sudah di nilai akhirnya saat di-scroll ke tampilan; tidak ada animasi counter yang teramati | tidak tercatat | X |
| 20 | Sign-in / login | Klik | Tidak ada link sign-in di header atau footer; situs menyatakan "No account and no usage caps" / "No account, no sign-up" | tidak tercatat | X |

Terdokumentasi: 4 gerakan. Belum teramati: 16 gerakan/elemen.

## 9. ALUR

- **Jelajah situs:** header/footer → Homepage / Enterprise / Government / Defence / Law enforcement / Download / Briefing / Compare (/vs/ + 3 sub-halaman) / Privacy / Terms / 404 untuk /pricing/, /about/, /blog/, /contact/, /careers/.
- **Mega-menu:** hover item menu header → panel mega-menu terbuka (termasuk panel "READOUT").
- **Tab workflow:** klik tab 02–04 → isi panel berganti (tidak diklik saat observasi; di replika tab mengganti panel, isi tab 02–04 ditulis jujur sebagai tidak tercatat).
- **FAQ / case-file:** klik pertanyaan atau case file → disclosure/dialog terbuka (tidak dibuka saat observasi; di replika disclosure membuka dengan catatan jujur bahwa jawabannya tidak tercatat).
- **Video:** klik tombol video → dialog terbuka (tidak dibuka saat observasi; di replika dialog panel berlabel, tanpa video).
- **Form briefing:** isi "NAME *", "WORK EMAIL *", "ORGANISATION *", "TEAM SIZE" (opsional, placeholder "Optional: e.g. 25 people"), "SECTOR *" radio Government (default) / Defence / Law enforcement / Other, textarea "WHAT SHOULD THE BRIEFING COVER?" (placeholder "Optional: the meetings you want to record, where it must run, timelines") → klik "WRITE THE EMAIL" → halaman asli MENULIS email ke hello@relayflowhouse.example (dikirim dari email sendiri), TIDAK mengirim dari halaman. Di replika, tombol membuka mailto ke hello@relayflowhouse.example dengan catatan jujur yang sama. Form TIDAK diisi saat observasi.
- **Download:** klik "DOWNLOAD FOR MACOS" / "WINDOWS (ALPHA)" → file download tidak diklik saat observasi; perilaku installer tidak tercatat. Di replika tombol berlabel dengan catatan jujur.
- Tidak ada alur keranjang/checkout/pembelian. Tidak ada sign-in.

## 10. RESPONSIF

- Observasi hanya desktop (viewport 1919×998). Layout mobile/tablet TIDAK terverifikasi — jangan ditebak.
- Replika memakai layout responsif dasar (kolom menumpuk di layar sempit) sebagai pilihan build, bukan sebagai fakta teramati.

## 11. YANG TIDAK ADA

- TIDAK ada halaman pricing (404); TIDAK ada halaman About, Blog, Contact, Careers (semua 404); TIDAK ada link Pricing/About/Blog/Contact/Careers di header/footer.
- TIDAK ada loader/preloader, cookie banner, pop-up newsletter, modal saat load, marquee, carousel, counter animasi, sign-in, form login/sign-up, fungsi pencarian.
- TIDAK ada nomor telepon atau alamat jalan.
- TIDAK ada file preview (atas perintah Jo 25 Nov 2026).
- TIDAK ada tag `<video>` di build.

## 12. YANG BELUM PASTI

- Layout mobile / layar kecil; layout tablet.
- Jawaban FAQ di homepage, Enterprise, dan halaman /vs/ (disclosure tidak diklik); isi panel tab workflow 02–04; isi dialog case-file; pemutaran atau dialog video apa pun (tidak ada video yang diputar).
- Situs eksternal: relayflowhouse.example, codehub.example/relayflow House, chatguild.example/relayflow (tujuan hanya terverifikasi dari target link).
- File download / perilaku installer (tombol download tidak diklik); langkah "Verify the download" tidak dieksekusi.
- Halaman apa pun di balik sign-in: tidak ditemukan — situs menyatakan "No account and no usage caps" / "No account, no sign-up".
- Durasi loader, durasi animasi, animasi counter, state hover/focus, dan cookie banner apa pun yang muncul setelah tinggal lebih lama (tidak ada yang muncul selama sekitar tujuh menit browsing).
- Fungsi pencarian: tidak ditemukan di situs.
- Tag `<video>` / implementasi persis dari footage hero homepage.
- Warna hex persis dan berat font persis (perkiraan visual).
- Isi lengkap section halaman sektor di luar yang tercantum di §6.3–§6.5 (mis. rincian tiap sub-section) — hanya judul dan poin yang terverifikasi yang ditulis; sisanya diringkas jujur dari laporan.
