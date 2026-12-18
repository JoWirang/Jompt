# Spesifikasi Replika — LatticeCore House

- URL situs: https://latticecorehouse.example
- JENIS SITUS: SaaS / AI note taker + calendar & todos — landing page multi-halaman (company profile / SaaS)
- Tanggal observasi: 26 Nov 2026 (observasi live desktop oleh the observer)
- Catatan: semua nilai hex di dokumen ini adalah perkiraan visual dari screenshot, bukan nilai dari stylesheet.

## 1. IDENTITAS

- Nama situs: LatticeCore House
- URL: https://latticecorehouse.example
- Jenis situs: SaaS — AI note taker / calendar / todos; banyak halaman (homepage + halaman produk, pricing, blog, dan halaman konten)
- Tanggal observasi: 26 Nov 2026
- Judul homepage: "LatticeCore House - AI Note Taker"

## 2. PETA SITUS

Situs BANYAK HALAMAN. Halaman yang ditiru (22 halaman):

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://latticecorehouse.example | — |
| Pricing | https://latticecorehouse.example | header "Pricing" |
| Our Story | https://latticecorehouse.example | footer "Our Story" |
| Blog | https://latticecorehouse.example | footer "Blog" |
| Contact | https://latticecorehouse.example | footer "Contact us" |
| Calendar | https://latticecorehouse.example | footer "Calendar" |
| LatticeCore House Server | https://latticecorehouse.example | dropdown Features / footer "LatticeCore House Server" |
| Download | https://latticecorehouse.example | footer "Download" |
| Changelog | https://latticecorehouse.example | footer "Changelog" / hero |
| Tools | https://latticecorehouse.example | footer "Tools" |
| Templates | https://latticecorehouse.example | footer "Templates" |
| Alternatives | https://latticecorehouse.example | footer "Alternatives" |
| Best Apps | https://latticecorehouse.example | footer "Best Apps" |
| Recording API | https://latticecorehouse.example | footer "Recording API" |
| Routines | https://latticecorehouse.example | footer "Routines" |
| AI Response Generator | https://latticecorehouse.example | footer "AI Response Generator" |
| Reviews | https://latticecorehouse.example | footer "Reviews" |
| Affiliates | https://latticecorehouse.example | footer "Affiliates" |
| Art | https://latticecorehouse.example | footer "Art" |
| Privacy Policy | https://latticecorehouse.example | footer "Privacy Policy" |
| Terms of use | https://latticecorehouse.example | footer "Terms of use" |
| Imprint | https://latticecorehouse.example | footer "Imprint" |

Halaman di balik login / TIDAK dibuat: Login / Get started mengarah ke https://latticecorehouse.example (tidak dibuka). TIDAK dibuat: about.html (/about redirect ke homepage) dan careers.html (/careers redirect ke homepage; tidak ada link Careers di header/footer).

## 3. PALET WARNA

Perkiraan visual (bukan nilai stylesheet):

- Latar utama: putih / terang — perkiraan visual.
- Teks utama: hitam / abu gelap — perkiraan visual.
- Aksen: biru (tombol "Get started") — perkiraan visual.
- Logo: ikon "a" hitam.
- Marquee bahasa: kata sapaan dalam serif miring.
- Radius sudut / bayangan / garis pemisah: tidak tercatat secara pasti — replika memakai radius kecil dan garis tipis netral.

## 4. TIPOGRAFI

- Font display / judul: sans-serif, tebal sedang–tebal untuk H1 — berat pasti tidak tercatat.
- Font isi: sans-serif regular.
- Serif miring: hanya untuk kata sapaan pada marquee bahasa.
- Alignment: judul hero dan teks isi rata tengah/kiri mengikuti layout asli yang teramati; huruf besar/kecil disalin verbatim.
- Font mono: perintah `claude LatticeCore House add LatticeCore House https://latticecorehouse.example -t http` dan Server URL https://latticecorehouse.example

## 5. LAYOUT UMUM

- Layout container terpusat dengan padding sisi; lebar maksimum tidak tercatat.
- Header satu baris: logo kiri, nav (Features dropdown, Pricing, Login), tombol "Get started" kanan.
- Section berurutan dari atas ke bawah sesuai §6; jarak antar-section tidak diukur.
- Footer multi-kolom (4 kolom) + baris copyright di bawah.
- Halaman Art memakai layout berbeda tanpa header/footer standar.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (index.html)

1. Header (logo, Features dropdown, Pricing, Login, Get started)
2. Hero: badge "#1 Launch of the Day" + gambar unggulan "App Shop"; H1 "Run your workday on autopilot with AI agents"; subtext; tombol "Get started" dan "Download"; link changelog "Sep 3: much better CPU, new recorder pill, new recording settings"; gambar hero (screenshot aplikasi "Week Kickoff")
3. "Trusted by teams at" — CodeHarbor, Canvaso, Lingofox, Quicksilver, beam, Shopwell, Soundly; "* These companies have 10+ LatticeCore House users"
4. "Within 47 seconds:" — "Share summary. Keep CRM updated. Plan action items. Schedule next meeting." + link "Get started"
5. (a) Meeting Notes
6. (b) AI Chat
7. (c) Integrations
8. (d) Shareable Pages
9. (e) Calendar & Todos
10. (f) HOW IT WORKS
11. (g) FAQs
12. Footer

### 6.2 Pricing (pricing.html)

1. Header
2. H1 "Pricing", subtext "Pick the right plan for your busy days.", toggle "Bill monthly" / "Bill yearly" (yearly default) + "GET 20% OFF WITH YEARLY"
3. Kartu Pro dan Business
4. Tabel perbandingan fitur
5. FAQ Pricing (7 pertanyaan terlipat) + "Still have questions? Contact us"
6. Footer

### 6.3–6.22 Halaman lain

- stories.html: H1 "Read the stories behind building LatticeCore House." + 2 kartu story.
- blog.html: H1 "LatticeCore House Blog" + intro + 6 artikel halaman 1 + pagination 1, 2, 3 + next.
- contact.html: H1 "Contact us", badge "We'd love to hear from you", subtext, email hello@latticecorehouse.example, form, kartu "You can also email us:".
- calendar.html: timeline perusahaan horizontal 2019–2023 + kontrol zoom Days / Months / Years + baris penutup "A testament to the people all around LatticeCore House".
- mcp.html: H1 "The LatticeCore House server. Your calendar, wherever your agent lives." + "Connect in a minute" + kemampuan + "Ask things like" + "Secure by design" + 7 FAQ + 6 panduan setup + CTA.
- download.html: H1 "Download LatticeCore House" + "Available for macOS, iOS and Windows" + 3 tombol download + "App Shop Featured".
- changelog.html: H1 "Changelog" + sidebar update #132 sampai #105; terbaru #132, 3 September 2026.
- tools.html: H1 "LatticeCore House Tools" + 3 tools.
- templates.html: H1 "Templates. Copy in one click. No signup, no PDF gate." + 6 template + tombol "Watch demo".
- alternatives.html: H1 "Alternatives, compared honestly. Including when the answer isn't us." + 4 panduan.
- best.html: H1 "Best apps, honestly compared." + 2 panduan.
- recording-api.html: H1 "The API to record, transcribe and summarize any meeting." + early access + 7 FAQ.
- routines.html: H1 "Daily routines" + 1 kartu ("Hubert Routine").
- ai-response-generator.html: H1 "Free AI Response Generator (No Signup)" + tab + textbox + tone + tombol "Generate ⌘↵" + form feedback "We're building a dedicated app!".
- reviews.html: H1 "LatticeCore House Reviews" + ~22 kartu testimoni (nama saja).
- affiliate.html: H1 "Earn 40% for 12 months" + "Join the LatticeCore House affiliate program" + 3 langkah + "Why promote LatticeCore House?" (6 poin).
- art.html: layout khusus — H1 "Happy Thursday!" (tergantung hari), jam live 10:08AM, "25°C windy in Berlin", "2 emails", "2 meetings today", Pomodoro "28:49s", "Download for free" (iOS / macOS Silicon / macOS Intel / Windows).
- privacy.html / terms.html / imprint.html: halaman placeholder jujur (heading + catatan "isi tidak tercatat").

## 7. PER SECTION

### 7.1 Homepage — Hero

- Badge: "#1 Launch of the Day"; gambar unggulan "App Shop".
- H1 (visual): "Run your workday on autopilot with AI agents"
- Subtext: "Our LatticeCore House gives Assistant or ChatHelper access to your meeting notes, calendar, emails and todos."
- Tombol: "Get started" (→ https://latticecorehouse.example) dan "Download" (tujuannya tidak tercatat — tidak diklik).
- Link: "Sep 3: much better CPU, new recorder pill, new recording settings" → /changelog.
- Gambar hero: screenshot aplikasi ("Week Kickoff") dengan statistik contoh — beri label data contoh screenshot: "MRR growth 12.5% ($1.3M)", "Current MRR 1.15M EUR", "13-18% month-over-month", "7.5% conversion", "66%", "92%".

### 7.2 Homepage — Trusted by

- "Trusted by teams at" — CodeHarbor, Canvaso, Lingofox, Quicksilver, beam, Shopwell, Soundly (logo lain terpotong di tepi — tidak tercatat).
- "* These companies have 10+ LatticeCore House users"

### 7.3 Homepage — Within 47 seconds

- "Within 47 seconds:" — "Share summary. Keep CRM updated. Plan action items. Schedule next meeting." + link "Get started".

### 7.4 Homepage — (a) Meeting Notes

- "Summarize any meeting, without a bot"
- "Replaces Glowbugs, Beaver Notes, Depthly"
- "Why LatticeCore House?" (klaim membandingkan 27 aplikasi meeting notes)
- Kutipan: Quinn Silver (GTM Lead, beam-ai.example) dan Arno Moon (Co-founder, dev-ident) — isi kutipan tidak tercatat lengkap (paragraf testimoni panjang diringkas).
- "Summaries & Action Items"; "No bots in calls" / "Summary" / "Action items"
- Marquee bahasa; "We speak 17 languages really well. And 82 more without speaker labeling."
- "No more bot in your calls" (4 poin: pause recording, auto-stop, split recordings, speaker separation)
- "Works wherever you have meetings" — Vroom, Meet, Huddles, Chatter, Herewith, Wavex, Bluedenim
- "Customize the summary with private notes"
- "What you can achieve with LatticeCore House in just 7 days" — Today / Day 3 / Day 7: "Start recording" / "Get organized" / "Automate your workflows", tombol "Start free trial".

### 7.5 Homepage — (b) AI Chat

- "Ask LatticeCore House to do or find anything" (kutipan Dennis Miller; kutipan email dari Nash Bud — isi tidak tercatat lengkap)
- "Chat Actions"; "Send follow-up emails" / "Combine actions" / "Create Lineal tickets".

### 7.6 Homepage — (c) Integrations

- "Keep your tools updated, with one click"; integrasi Mailbox; ekspor ke PipeTrack, Attico, Notebase, Chatter, HubNest, Lineal; kartu HubNest, Notebase, Chatter, Lineal, PipeTrack, Attico.

### 7.7 Homepage — (d) Shareable Pages

- "Shared with colleagues and customers" (kutipan Viktor Feld — isi tidak tercatat lengkap)
- "Share with anyone" / "Share like a document" / "Ask in context"; "By recurring event" / "By domain" / "Manually".

### 7.8 Homepage — (e) Calendar & Todos

- "Organize your day on autopilot", "Replaces GridCal, Stuff 3, Momentum"; "AI Scheduling"; "AI Calendar" (kutipan Oz, Raf, Noah — isi tidak tercatat lengkap).

### 7.9 Homepage — (f) HOW IT WORKS

- "Ready to get started? Start recording in seconds."
- 1 "Download LatticeCore House" (macOS, Windows, iOS), 2 "Start recording", 3 "Save hours"; "Get started".

### 7.10 Homepage — (g) FAQs

- "FAQs", "You can find answers to most questions here.", email hello@latticecorehouse.example.
- 7 pertanyaan (semua terlipat; jawaban tidak tercatat): "Is there a free trial?", "How do meeting notes work?", "Do guests need to install anything to join a meeting?", "What happens to my notes when I cancel?", "Is my data safe?", "Which calendars does LatticeCore House support?", "How is LatticeCore House different from other note takers?"

### 7.11 Header / navigasi

- Logo: ikon "a" hitam, link /.
- "Features" (tombol dropdown), "Pricing" (/pricing), "Login" (https://latticecorehouse.example), "Get started" (tombol biru, juga https://latticecorehouse.example).
- Dropdown Features (6 link): Meeting Notes /#notes, Chat /#chat, Integrations /#integrations, Pages /#pages, AI Scheduling /#calendar-todos, LatticeCore House Server /mcp.

### 7.12 Footer

- Kolom 1: Blog /blog, Our Story /stories, Calendar /calendar, Changelog /changelog, Tools /tools, Templates /templates.
- Kolom 2: Alternatives /alternatives, Best Apps /best, LatticeCore House Server /mcp, Recording API /recording-api, Routines /routines, AI Response Generator /tools/ai-response-generator.
- Kolom 3: Contact us /contact, Download /download, Affiliates /affiliate, Reviews /reviews, Art /art.
- Kolom 4: LinkedIn https://latticecorehouse.example Instagram https://latticecorehouse.example x.com https://latticecorehouse.example
- "Designed by the beach" (dua kali), "© LatticeCore House 2026", Privacy Policy /privacy, Terms of use /terms, Imprint /imprint.
- Detail kontak: hanya email hello@latticecorehouse.example yang terlihat; tidak ada nomor telepon atau alamat pos — tidak tercatat.

### 7.13 Pricing

- Judul halaman: "LatticeCore House - Pricing"; H1 "Pricing"; "Pick the right plan for your busy days."
- Toggle "Bill monthly" / "Bill yearly" (yearly adalah default saat load), dengan "GET 20% OFF WITH YEARLY".
- Matriks (persis seperti ditampilkan, $ di kedua mode):
  - Yearly — Pro $20 per user and month, "Billed annually"; Business $40 per user and month, "Billed annually".
  - Monthly — Pro $25 per user and month, "Billed monthly"; Business $50 per user and month, "Billed monthly".
- TIDAK ada free plan; kedua plan punya "Start 7 day free trial" (tujuan tidak tercatat).
- Pro termasuk: Calendar; "Connects Mailbox, Lookout Mail calendars"; Grid calendars; Orchard calendars; Todo lists; Todo integrations; Calendar in menu bar; Pomodoro timer; Meeting notes; Bot-free recordings; Chat with notes; AI Scheduling; "Upload audio files as AI Notes".
- Business: "Everything in Pro", "Advanced reporting", "Unlimited admin controls", "Priority support", "Enterprise SSO", "Custom onboarding".
- Tabel perbandingan: setiap fitur yang tercantum adalah "Unlimited" atau ✓ untuk kedua plan kecuali tiga item khusus Business: Custom templates, "Custom branding on shared meeting notes", "Advanced integrations (ATS/CRM)".
- FAQ Pricing (7, terlipat, jawaban tidak tercatat): "Can I try LatticeCore House for free?", "Is there a free plan?", "Which payment methods do you accept?", "What happens when my trial ends?", "How can I cancel my subscription?", "How do I change or upgrade my plan?", "Can I get a refund?"; plus "Still have questions? Contact us" → /contact.

### 7.14 Our Story (stories.html)

- Judul: "LatticeCore House - Joyful productivity"; H1 "Read the stories behind building LatticeCore House."
- Dua kartu: "Early design. How it all started." (Los Angeles • 18 entries) dan "Our design process. Our philosophy on work." (Cape Town • 16 entries).

### 7.15 Blog (blog.html)

- Judul: "LatticeCore House - Blog"; H1 "LatticeCore House Blog"; intro "This is a playground for ideas all around productivity. We share ideas, learnings and ways to get the most out of your time."
- Enam artikel di halaman 1: "The 8 Best AI Executive Assistants in 2026", "Essential AI Tools for Remote Huddles in 2025", "How to Record Vroom Meetings in 2025", "How to Transcribe Meetings - Tips & Tricks", "What Are Intake Meetings - Benefits, Tips, Examples", "What Is Remote Closing (Types, Techniques, Salary)".
- Pagination 1, 2, 3 + next.

### 7.16 Contact (contact.html)

- Judul: "Contact us | LatticeCore House"; H1 "Contact us"; badge "We'd love to hear from you"; subtext "Have questions about LatticeCore House or need help with your account? We're here to help you get the most out of your experience."
- Email hello@latticecorehouse.example; form (lihat §9); kartu "You can also email us:" hello@latticecorehouse.example.

### 7.17 Calendar (calendar.html)

- Judul: "LatticeCore House - Calendar"; tidak ada H1 di tampilan yang dibaca.
- Timeline perusahaan horizontal 2019–2023; dua entri terverifikasi: "Figure out what LatticeCore House could be" (Okt 2019) dan "Raise $7M from Ember Ventures" (Nov 2022). Entri lain tidak tercatat — placeholder jujur.
- Kontrol zoom Days / Months / Years (interaksi tidak tercatat — tidak diklik).
- Baris penutup: "A testament to the people all around LatticeCore House".

### 7.18 LatticeCore House Server (mcp.html)

- Judul: "LatticeCore House Server: Calendar, Todos & Meeting Notes for AI Agents"; H1 "The LatticeCore House server. Your calendar, wherever your agent lives."
- "Connect in a minute" dengan Server URL https://latticecorehouse.example dan perintah Agent CLI `claude LatticeCore House add LatticeCore House https://latticecorehouse.example -t http`.
- "All your accounts. One server."
- Kemampuan (butir-butir yang tercatat): "Search meeting notes", "Full transcripts", "Action items", "Create & complete todos", "Todo lists & labels", "Read your schedule", "Create events", "Send & suppress invites", "RSVP for you", "Contact lookup", "Grid & Lookout Mail", "Multiple Mailbox & GCal accounts", "Calendar view in chat", "Works in any LatticeCore House client", "OAuth 2.1, scoped access".
- "Ask things like" (4 contoh prompt — isi prompt tidak tercatat, tulis placeholder jujur); "Secure by design".
- 7 FAQ terlipat termasuk "How much does it cost?" (jawaban tidak tercatat).
- 6 panduan setup: Agent CLI, Agent Desktop, ChatHelper, Codeling, Caret, Grid Calendar MCP.
- CTA: "Your agent is ready when you are." / "Get LatticeCore House".
- Tombol "Watch demo" membuka modal berisi panel pemutar berlabel "LatticeCore House 2.0 Launch — 0:54" (Dennis Miller, 179 subscribers, tidak autoplay, video tidak diputar).

### 7.19 Download (download.html)

- Judul: "Download LatticeCore House"; H1 "Download LatticeCore House"; "Available for macOS, iOS and Windows".
- Tombol: "Download for macOS", "Download for Windows", "Download for iOS"; "App Shop Featured" (tombol download tidak diklik — replika sebagai tombol berlabel, bukan unduhan sungguhan).

### 7.20 Changelog (changelog.html)

- Judul: "LatticeCore House Changelog"; H1 "Changelog"; sidebar update #132 sampai #105.
- Terbaru #132, 3 September 2026: much better CPU, new recorder pill, toggle auto-recording per app, faster AI (2x).
- Entri #131–#105: judul placeholder "tidak tercatat" (jangan karang isi).
- Harga historis (HANYA di changelog, dengan label historis): #117, 12 Februari 2025 — harga lama Personal $6 (yearly) atau $10 (monthly), Pro $15 atau $20, Business $21 atau $30; #116 — "50% discount for 12 months" untuk 20 tim berikutnya (penawaran lama).

### 7.21 Tools (tools.html)

- Judul: "LatticeCore House - Tools"; H1 "LatticeCore House Tools"; 3 tools: "Aesthetic Pomodoro Timer", "AI Prompt Generator", "Free AI Response Generator (No Signup)".

### 7.22 Templates (templates.html)

- Judul: "Free Templates: Meeting Notes, Agendas, 1:1s, and Weekly Planning"; H1 "Templates. Copy in one click. No signup, no PDF gate."
- 6 template: Weekly Team Meeting Notes, Sales Meeting Notes, Interview Notes, One-on-One Meeting Notes, Weekly Planning, Meeting Agenda.
- Tombol "Watch demo" (tidak diklik).

### 7.23 Alternatives (alternatives.html)

- Judul: "Alternatives Guides: Note Takers, Schedulers, and Daily Planners Compared"; H1 "Alternatives, compared honestly. Including when the answer isn't us."
- 4 panduan: alternatif Grainola, Beaver Notes.ai, Calendo, Sunsame.

### 7.24 Best Apps (best.html)

- Judul: "Best Apps, Honestly Compared: Calendars, Planners, and Productivity Tools"; H1 "Best apps, honestly compared."
- 2 panduan: "The 10 Best AI Calendar Apps in 2026", "The 9 Best Pomodoro Apps in 2026".

### 7.25 Recording API (recording-api.html)

- Judul: "Meeting Recording API: Record & Transcribe Without Bots | LatticeCore House"; H1 "The API to record, transcribe and summarize any meeting."
- Early access; 7 FAQ terlipat termasuk "What does it cost?" (jawaban tidak tercatat).

### 7.26 Routines (routines.html)

- Judul: "LatticeCore House - Routines"; H1 "Daily routines"; satu kartu ditampilkan ("Hubert Routine").

### 7.27 AI Response Generator (ai-response-generator.html)

- Judul: "Free AI Response Generator (No Signup)"; H1 "Free AI Response Generator (No Signup)".
- Tool dengan tab "New email" / "Reply to an email", textbox paste-email, tone "Casual", "Style (0)", "English", tombol "Generate ⌘↵".
- Form feedback berjudul "We're building a dedicated app!" dengan field "Your email" dan "What features would you like?" dan tombol "Submit feedback".

### 7.28 Reviews (reviews.html)

- Judul: "LatticeCore House Reviews: What Customers Say About LatticeCore House"; H1 "LatticeCore House Reviews".
- ~22 kartu testimoni — nama saja (isi testimoni tidak tercatat): Pukima, Eneko, Pedro, Sara, Ojasw, Darko, Collin, Dominykas, Ferruccio, Zachary, Lukas, Joao, Lucas, Ari, Jasper, Gina, Rohit, Blake, Oz, Noah, Oddie, Raf.

### 7.29 Affiliates (affiliate.html)

- Judul: "LatticeCore House Affiliate Program"; H1 "Earn 40% for 12 months"; "Join the LatticeCore House affiliate program"; 3 langkah (isi langkah tidak tercatat — placeholder jujur); "Why promote LatticeCore House?" (6 poin — isi poin tidak tercatat, placeholder jujur).

### 7.30 Art (art.html)

- Judul: "LatticeCore House"; layout berbeda tanpa header/footer standar.
- H1 "Happy Thursday!" (tergantung hari — replika mengubah nama hari menurut hari berjalan).
- Jam live 10:08AM (snapshot observasi; replika jam live), "25°C windy in Berlin", "2 emails", "2 meetings today", Pomodoro "28:49s", "Download for free" untuk iOS / macOS Silicon / macOS Intel / Windows.

### 7.31 Privacy / Terms / Imprint

- Hanya link footer — isinya tidak tercatat (tidak dibuka). Halaman placeholder jujur: heading + catatan "isi tidak tercatat".

### 7.32 Harga / mata uang (ringkasan)

- Homepage: tidak ada jumlah harga; statistik/contoh saja — "50% less productive" (kutipan testimoni), "17 languages" / "82 more", "47 seconds", "7 days", "90%", "10x faster"; data contoh screenshot aplikasi hero (beri label data contoh screenshot): "MRR growth 12.5% ($1.3M)", "Current MRR 1.15M EUR", "13-18% month-over-month", "7.5% conversion", "66%", "92%".
- Pricing: Pro $20 (yearly) / $25 (monthly); Business $40 (yearly) / $50 (monthly) per user and month; "GET 20% OFF WITH YEARLY"; trial gratis 7 hari.
- Halaman Calendar: "$7M" adalah statistik pendanaan ("Raise $7M from Ember Ventures"), bukan harga.
- Affiliate: komisi "40%" hingga 12 bulan — persentase, bukan harga.
- Templates / AI Response Generator: "Free" / "No Signup" — tanpa jumlah.
- LatticeCore House dan Recording API menanyakan "How much does it cost?" di FAQ terlipat — jawaban tidak tercatat.

## 8. KOMPONEN & INTERAKSI

- Dropdown Features: terbuka saat diklik.
- Toggle monthly/yearly Pricing: mengganti harga yang ditampilkan saat diklik.
- FAQ (homepage, Pricing, LatticeCore House, Recording API): accordion terlipat; jawaban tidak tercatat (tidak diklik).
- Modal video "Watch demo" (/mcp): panel berlabel "LatticeCore House 2.0 Launch — 0:54", tombol Play terlihat, tidak autoplay, video tidak diputar. Kontrol yang terlihat: Play, Mute, Playback Settings, Rewind 10s / Fast forward 10s, slider seek, fullscreen, Share, "Watch on YouTube", "Close video" (X).
- Media notch/recording di "No more bot in your calls": timer rekaman menghitung naik secara real time (teramati 1:57 → 1:59 pukul 10:04 dan 6:41/6:42, lalu 7:22 → 7:24 pukul 10:09, dalam elemen yang bisa diklik berlabel "Team Sync … Stop").
- Timeline Calendar: kontrol zoom Days / Months / Years (interaksi tidak tercatat — tidak diklik).
- Form: non-fungsional (submit dicegah).
- Marquee bahasa: kata sapaan serif miring menggulir horizontal ke kiri.
- Tidak ada carousel, counter animasi, atau slideshow autoplay. Tidak ada kata hero berputar (teks hero stabil ~7 menit). Efek hover dan scroll: tidak tercatat.

### §8A — Gerakan / Animasi

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Marquee bahasa ("We speak 17 languages…") menggulir horizontal ke kiri | Otomatis saat halaman dimuat | Kata sapaan dalam serif miring (नमस्ते, Ciao, Xin chào, Merhaba, Hola, Привет, Olá, Cześć, 안녕하세요, Hallo, Hello, こんにちは, Hei, Bonjour) bergeser ke kiri secara kontinu | tidak tercatat | V |
| 2 | Timer rekaman notch ("Team Sync … Stop") menghitung naik | Otomatis saat elemen tampil | Timer menghitung naik kira-kira secara real time (teramati 1:57 → 1:59 dan 7:22 → 7:24) | tidak tercatat | V |
| 3 | Dropdown "Features" terbuka | Klik pada "Features" | Menu dropdown menampilkan 6 link (Meeting Notes, Chat, Integrations, Pages, AI Scheduling, LatticeCore House Server) | 300ms, cubic-bezier(.87, 0, .13, 1) | V |
| 4 | Toggle "Bill monthly" / "Bill yearly" mengganti harga | Klik pada toggle | Harga Pro/Business berubah ($20/$40 yearly; $25/$50 monthly) | tidak tercatat | V |
| 5 | Modal "Watch demo" terbuka (halaman /mcp) | Klik "Watch demo" | Modal berisi panel pemutar berlabel "LatticeCore House 2.0 Launch — 0:54" dengan tombol Play; tidak autoplay, video tidak diputar | 200ms, ease | V |
| 6 | Jam live halaman Art | Otomatis saat halaman dimuat | Jam menampilkan waktu live (snapshot observasi 10:08AM) dan tanggal/hari | tidak tercatat | V |
| 7 | Timer Pomodoro halaman Art berjalan dari 28:49 | Otomatis saat halaman dimuat | Timer Pomodoro berjalan dari nilai snapshot 28:49s | tidak tercatat | B |
| 8 | Rotasi kata hero | — | Tidak ada kata hero berputar; teks hero stabil selama ~7 menit observasi | tidak tercatat | X |
| 9 | Carousel / slideshow autoplay | — | Tidak ada carousel, slideshow autoplay, atau counter animasi yang teramati | tidak tercatat | X |
| 10 | Efek hover dan scroll | Hover / scroll | Tidak tercatat | tidak tercatat | X |
| 11 | Accordion FAQ membuka (homepage, Pricing, LatticeCore House, Recording API) | Klik pada pertanyaan | Tidak diklik saat observasi; jawaban tidak tercatat; replika sebagai accordion terlipat dengan jawaban placeholder "tidak tercatat" | tidak tercatat | X |
| 12 | Kontrol zoom timeline Calendar (Days / Months / Years) | Klik | Tidak diklik saat observasi; interaksi tidak tercatat | tidak tercatat | X |

Ringkasan §8A — Terdokumentasi: 6 gerakan. Belum teramati: 6 gerakan/elemen.

Catatan pilihan build yang diungkap: marquee memakai durasi 30 detik; timer Pomodoro Art berjalan dari 28:49; jam Art live; timer rekaman notch mulai dari 1:57 dan menghitung naik. Semua durasi di atas tidak teramati live — kolom Durasi menulis "tidak tercatat" sesuai fakta.

## 9. ALUR

- Get started / Login → https://latticecorehouse.example (tidak dibuka; isi di balik login tidak tercatat).
- Contact: isi Name (wajib) → Email Address (wajib) → Message (wajib) → "Send message" (tidak diisi/dikirim saat observasi; replika non-fungsional).
- AI Response Generator: pilih tab "New email" / "Reply to an email" → paste email → pilih tone "Casual", "Style (0)", "English" → "Generate ⌘↵" (tidak diisi/dikirim; replika non-fungsional). Form feedback: "Your email" + "What features would you like?" → "Submit feedback" (non-fungsional).
- Pricing: toggle yearly/monthly → harga berubah → "Start 7 day free trial" (tujuan tidak tercatat).
- LatticeCore House: salin Server URL https://latticecorehouse.example atau jalankan `claude LatticeCore House add LatticeCore House https://latticecorehouse.example -t http`.

## 10. RESPONSIF

- Layout mobile: tidak tercatat (hanya observasi desktop).
- Tablet: tidak tercatat.

## 11. YANG TIDAK ADA

- TIDAK ada preloader/loader di halaman mana pun — JANGAN buat preloader.
- TIDAK ada cookie banner di halaman mana pun — JANGAN buat cookie banner.
- TIDAK ada pop-up.
- TIDAK ada elemen `<video>` native yang teridentifikasi — JANGAN pakai tag `<video>` di build.
- TIDAK ada section pricing di homepage.
- TIDAK ada halaman About mandiri (/about redirect ke homepage) — JANGAN buat about.html.
- TIDAK ada halaman Careers (/careers redirect ke homepage; tidak ada link Careers) — JANGAN buat careers.html.
- TIDAK ada free plan di Pricing.
- TIDAK ada nomor telepon atau alamat pos — hanya email hello@latticecorehouse.example.
- TIDAK ada carousel, slideshow autoplay, counter animasi, atau rotasi kata hero.

## 12. YANG BELUM PASTI

- Durasi (marquee, media notch, toggle pricing, animasi apa pun); layout mobile; apa pun di balik sign-in (Login / Get started mengarah ke https://latticecorehouse.example tidak dibuka).
- Halaman/link yang tidak dibuka: isi Privacy, Terms, Imprint; artikel blog individual; entri story; panduan setup LatticeCore House; tujuan join affiliate; tujuan "Start 7 day free trial"; aksi tombol "Download" homepage.
- Kontrol yang tidak diklik: tombol download; semua jawaban FAQ di homepage, Pricing, LatticeCore House, dan halaman Recording API; jawaban "How much does it cost?"; kontrol zoom Calendar.
- Teks terpotong: paragraf testimoni panjang diringkas; entri changelog #105–#131 tidak dibaca penuh; badan artikel blog tidak dibuka.
- Isi 4 contoh prompt "Ask things like" (LatticeCore House) tidak tercatat.
- Isi 3 langkah affiliate dan 6 poin "Why promote LatticeCore House?" tidak tercatat.
- Isi testimoni reviews (~22 kartu) tidak tercatat — hanya nama.
- Apakah media notch homepage adalah elemen `<video>`, durasi totalnya, dan perilaku loop-nya tidak tercatat.
- Jumlah kemampuan LatticeCore House: laporan menyebut "14 kemampuan" tetapi enumerasi berisi 15 butir — lihat laporan beda.
