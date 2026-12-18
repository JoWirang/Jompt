# SPESIFIKASI REPLIKA — Beacon Labs East

- URL: https://beaconlabseast.example
- JENIS SITUS: Situs produk — screen recorder untuk komunikasi bisnis (pengganti Loom)
- Tanggal observasi: 27 Nov 2026 (11:20–11:25 +03)
- Catatan: hex adalah perkiraan visual.

### §8A — ANIMASI & GERAKAN

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky di semua posisi scroll | Scroll | Header hitam tetap terlihat di atas viewport di setiap langkah scroll | Tidak ditiming | Terverifikasi |
| 2 | Announcement bar Black Friday scrolls away | Scroll | Bar pengumuman di atas header hilang dari viewport saat scroll ke bawah, sementara header tetap terlihat | teks shimmer 2,4 detik linear infinite (scroll-away tanpa durasi terukur) | Terverifikasi |
| 3 | Preview demo hero tampil hitam lalu termuat penuh | Load / Reload | Area preview produk sempat tampil hitam/kosong di load pertama, lalu termuat penuh (workspace + wanita berbaju kuning + panel Claude Code) setelah reload di tab baru | Tidak ditiming | Terverifikasi |
| 4 | Demo player menampilkan play + progress bar merah + durasi | Load | Player demo menampilkan kontrol play, progress bar merah, dan durasi "0:47" | Tidak ditiming | Terverifikasi |
| 5 | Heading section muncul (fade/slide) saat masuk viewport | Scroll | Heading section tampak muncul saat masuk viewport (mis. "Capture every detail" putih di atas "record it all smoothly." abu-abu); apakah fade atau slide dan durasinya tidak terukur | 0,22–0,4 detik cubic-bezier(.7,0,.3,1) (moveIn/fadeIn — durasi reveal standar situs) | BELUM terverifikasi |
| 6 | Tab demo Update / Report / Demo / Educate berganti konten | Klik | Tab TIDAK diklik saat observasi — hanya panel "Update" yang terverifikasi; isi tab lain tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Tombol kecepatan 0.8×–2× Max mengubah pemutaran | Klik | Tombol kecepatan TIDAK diklik — fungsinya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Jawaban FAQ di /pricing terbuka saat diklik | Klik | Keenam pertanyaan FAQ di /pricing TIDAK diklik — jawabannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Loader / splash screen | Load | Tidak ada loader, spinner, atau layar loading yang terlihat saat load pertama maupun reload | Tidak ada | TIDAK ada |
| 10 | Pop-up / modal selain cookie dialog | Load / Scroll | Tidak ada pop-up newsletter, modal, atau dialog lain yang muncul selama observasi | Tidak ada | TIDAK ada |
| 11 | Animasi count-up statistik | Scroll | Tidak ada angka statistik yang menghitung naik di homepage | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 4 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §1. IDENTITAS

- Nama situs: Beacon Labs East (oleh Float Labs Ltd)
- URL: https://beaconlabseast.example (tanpa redirect)
- Judul tab homepage: "Screen Recorder for Business Communication | Beacon Labs East"
- Bahasa: Inggris.
- Jenis: situs produk SaaS — perekam layar untuk komunikasi bisnis, dengan AI assistant dan agen (MCP).

## §2. PETA SITUS

- / (homepage).
- /pricing — LOADS (TANPA H1 — heading utama level 3: "Simple pricing. Free viewer seats.").
- /about — 404 hitam polos (satu 404 bersama dengan /contact dan /careers).
- /blog — LOADS (H1 "Blog.").
- /contact — 404 hitam polos (satu 404 bersama dengan /about dan /careers).
- /careers — 404 hitam polos (satu 404 bersama dengan /about dan /contact).
- Catatan: footer di halaman normal memuat tautan "About" (kolom Company) dan "Contact us" (kolom Connect), tetapi URL /about dan /contact langsung mengembalikan 404.

## §3. DESAIN GLOBAL

- Latar: hitam pekat (#000000) di seluruh halaman normal; teks putih; baris kedua heading berwarna abu-abu.
- Tombol: pill putih (primer, mis. "Get started free", "Sign up") dan pill gelap ber-outline (mis. "Talk to us").
- Aksen: progress bar merah di demo player; garis putus-putus tipis pink/merah vertikal di tengah halaman (tujuan TIDAK diketahui — dicatat, jangan dikarang).
- Font: sans-serif modern; heading besar tebal.
- Layout: konten tengah lebar; section bertumpuk vertikal.

## §4. HEADER / NAVIGASI

- Announcement bar di paling atas (di atas header): "✨ Replace Loom this Black Friday! Beacon Labs East is free until your plan ends →" dengan tombol tutup "×" di kanan (TIDAK diklik). Bar ini SCROLLS AWAY — hilang saat scroll, sementara header tetap.
- Header STICKY latar hitam, teks putih: logo "Beacon Labs East" (wordmark + mark bundar) di kiri; navigasi "Product" (menu collapsed), "Made for" (collapsed), "Customers", "_Agents" (ditampilkan dengan underscore di depan pada ekstraksi teks — catat apa adanya), "Pricing", "Resources" (collapsed); kanan "Log in" (teks) dan "Sign up" (pill putih).
- Menu header TIDAK dibuka saat observasi — isinya tidak terverifikasi.

## §5. URUTAN SECTION HOMEPAGE

1. Hero — H1 "Beacon Labs East is how teams explain work better." (baris 1 "Beacon Labs East is how teams" putih, baris 2 "explain work better." abu-abu). Subhead (H2): "Fast, polished screen recording for business communication. Video shows the work, _agents move it forward." Tombol: "Get started free" (pill putih) + "Talk to us" (pill gelap). Logo strip: "Trusted by product, sales & support teams at…" — Lenny's Newsletter, Granola, Plain, Flodesk, Perplexity, Ramp, doist, Ballpark, Jitty, Spacework, Linear, Vercel, Attio. Tombol "Meet our customers".
2. Product demo preview — gambar workspace besar ("Beacon Labs East workspace") dengan kontrol play; di satu tampilan terlihat durasi "0:47" dan progress bar merah.
3. Use-case demo — H3 "Skip your next meeting send a video message." Tab (TIDAK diklik): "Update" (terpilih), "Report", "Demo", "Educate". Panel "Update": player video "QR Code Feature Update", "Cristina 1m @ 1.2x Speed", tombol kecepatan "0.8× 1× 1.2× 1.5× 1.7× 2× Max", sidebar Chapters: "00:00 QR Code Types Shipped — All scoped QR code types, including URL and text, are now fully functional and ready for testing."; "00:19 Testing QR Types"; "00:41 Upcoming Styling Redesign — The team is now focusing on styling, allowing users to theme, change patterns, and customize QR code…"; "00:57 Styling Features". Kotak "Assistant" / "Ask anything about the video…" + pertanyaan saran "What specific elements of the UI are placeholders?", "How will users customize QR code themes?", "Generate a Summary".
4. Capture — H3 "Capture every detail record it all smoothly." Copy: "Record your screen and camera natively on macOS and Windows in up to 4K resolution, to capture everything in detail." Tautan "Capture". Gambar: "Beacon Labs East native screen and camera recording" (pria berbaju kuning di frame kamera membulat).
5. Share — H3 "Share instantly look pro every time." Copy: "Share via link, email or embed the moment you finish recording. Brand, AI chapters, and summary applied. Ready for time-stamped feedback." Tautan "Share". Di bawahnya video kedua "SPACEWORK" / "BOARD DECK" dengan tombol play + teks chapter "This video demonstrates how to set up and use the Beacon Labs East Multi-tool Control Plane (MCP)…", "00:00 MCP Setup & API Tokens", "03:42 Exploring MCP Tools", "07:02 One-Off Bug Report Workflow", "08:38 Scheduled Bug Report Workflow", "12:00 Notion Page Generation".
6. Polish — H3 "Polish it further look more produced." Copy (TERPOTONG — jangan lengkapi): "Auto-edit mistakes, silences, and filler. Go deeper on design details, and drive viewers to act with…" Tautan "Polish". Gambar: "Beacon Labs East video polish and brand editing".
7. Move — H3 "Move work forward from view to action." Copy (TERPOTONG — jangan lengkapi): "Ask the AI-assistant or connect your _agents via MCP, so every recording becomes the next step of a w…" Tautan "Move". Gambar: "Beacon Labs East workflows from video to action".
8. Product benefits — tiga H3: "Effortless by nature." — "Recording is fast and stable, and videos are ready to share immediately."; "Professional by default." — "Show your work the way you meant it. Polish further only if you want to."; "Smart by design." — "The video is just the start. Automatically turn it into a doc, or hand it to your agents."
9. Customer highlight / testimonial — panel tab "Lenny's Newsletter" (terpilih; tab lain TIDAK diklik: "Granola", "Plain", "Flodesk"): "Beacon Labs East has completely replaced Loom for me. It's so clean." — "Lenny Rachitsky — Lenny's Newsletter". Tombol "Meet our customers".
10. Enterprise — H3 "Enterprise ready. SOC2, ISO27001 & GDPR." Copy (TERPOTONG — jangan lengkapi): "SOC 2, ISO 27001, GDPR and UK GDPR compliant, with the controls larger teams need to roll out Supercu…" Tombol: "Visit Trust Center" dan "Security at Beacon Labs East".
11. Get started (CTA akhir) — H2 "Get started with Beacon Labs East." Tombol: "Get started free" dan "Talk to us".
12. Footer — lihat §9.

## §6. HARGA & STATISTIK

- Homepage: TIDAK ADA harga.
- /pricing: PRO "$15" per seat/mo (billed yearly; harga bulanan TIDAK terverifikasi karena toggle tidak diklik) + trial 14 hari; ENTERPRISE "Custom", "Annual billing only".
- Statistik/angka di homepage: "up to 4K resolution"; "SOC 2, ISO 27001, GDPR and UK GDPR"; demo player "1.2x Speed" dan "0:47"; chapter timestamps di atas.
- Statistik di /blog: "78% show colleagues their work. Only 14% show their AI agents. New research from 547 agent users."; "20 min read" / "6 min read" / "8 min read".

## §7. DETAIL HOMEPAGE

- Hero visual: preview workspace gelap — wanita berbaju kuning di kamera, panel "Claude Code", jendela "Beacon Labs East — New recording" dengan tombol record merah. Di load pertama area ini sempat hitam/kosong, lalu termuat penuh setelah reload di tab baru.
- Garis putus-putus pink/merah vertikal di tengah halaman terlihat di screenshot homepage, blog, dan pricing; tujuannya tidak dinyatakan di halaman — bangun sebagai garis dekoratif tipis + catat di §12.
- Cookie dialog kanan-bawah di SEMUA halaman normal: "We only use cookies to enhance your experience. No cross-site tracking, no ads. Read our Cookie Policy." + tombol "Settings" dan "Accept" (TIDAK diklik). Setelah reload dialog muncul lagi (pilihan tidak diingat).
- TIDAK ADA loader, pop-up lain, atau chat widget di homepage.

## §8. SUBPAGE

- /pricing: header + announcement + cookie dialog sama seperti homepage. Heading utama level 3 (TANPA H1): "Simple pricing. Free viewer seats." Toggle "Billed yearly" ON (harga bulanan TIDAK terverifikasi). PRO — "$15" "per seat/mo", "Start your free trial"; fitur: "Native screen recording", "Instant 4K unlimited sharing", "Free unlimited viewer seats", "Multiple layouts & branding", "AI Assistant", "Auto-chapters & summaries", "Editor, Auto-Edit and Zooms", "MCP", tombol "See all features" (TIDAK diklik). ENTERPRISE — "Custom", "Annual billing only", "All Pro features +" + "SSO & SCIM provisioning", "Granular role based permissions", "PII detection", "Custom SLA & agreements", tombol "Talk to sales". Strip logo pelanggan di bawah plan (perplexity, ramp, doist, flodesk, Plain, Ballpark, Jitty, Spacework) + "Meet our customers". Tabel perbandingan — H3 "Everything you need to communicate better with video.", kolom "Feature" / "PRO" / "Enterprise". Semua fitur "Included in Pro" dan "Included in Enterprise" KECUALI: "Merge clips" (Beta) — "On request" di kedua kolom; "Slack" — "On request" di kedua kolom; dan berikut "Not included in Pro" tapi "Included in Enterprise": "Custom Roles", "SCIM provisioning", "SSO", "PII detection", "Advanced admin roles", "Assigned account manager", "Custom SLA & agreements". Grup tabel lain: AI-Powered (Auto-Edit, Auto-chapters & summaries, Auto-titles & summaries, AI Assistant, Transcription & captions, Multi-language transcription, Workspace vocabulary, Face-detection for thumbnails); Native Recording (Native macOS & Windows apps, Up to 4K resolution, Multi-stream capture, Screen, window, or area recording, Camera-only recording, System Sound, Annotation tool, Teleprompter, Keyboard shortcuts, Unlimited videos, Up to 1 hour per video); Design & Branding (Layouts, Themes, Virtual backgrounds, Cut-outs (remove background), Add your logo, Custom thumbnails, Volume balancing, Remove Beacon Labs East branding); Editing (Trimming, Background noise removal, Zooms, Redaction, Layout switching, Auto-Edit, Merge clips (Beta)); Instant Sharing (Instantly share via link or email, Embed, Call to actions, Download & upload, Password protection, Custom domains, Viewer Properties, Forms, Expiration date); Team (Invite your team, Free unlimited viewer seats, Comments & reactions, Get everyone on-brand, Custom Roles, SCIM provisioning); Organize (Playlists, Semantic search, Workspaces); Analytics (Visitor stats, Engagement stats); Agentic (MCP, API access); Integrations (Slack, Linear, Notion); Security & Provisioning (ISO 27001 & SOC 2 Type II, SSO, SCIM provisioning, PII detection, Advanced admin roles); Support (Priority Support, Assigned account manager, Custom SLA & agreements). FAQ — H3 "FAQs. Common questions." 6 pertanyaan collapsed (jawaban TIDAK terverifikasi): "What is a viewer seat?", "What does the free trial include?", "How long does the free trial last?", "Do I have to add my card to start the free trial?", "How does the free trial start?", "Will I have access to all my videos once the free trial ends?" Lalu "Still have questions?" + tombol "Visit our Help Center". CTA "Get started with Beacon Labs East." + footer standar.
- /blog: H1 "Blog." + subhead H2 "Guides on recording, editing and sharing video that gets work done." Ikon koran merah/pink bercahaya di atas H1. 3 artikel: (1) "17 November 2026 · 20 min read" — H2 "Briefing AI agents: how people brief agents" — "78% show colleagues their work. Only 14% show their AI agents. New research from 547 agent users." — "Cristina G Avila" (satu gambar artikel masih loading saat screenshot); (2) "9 November 2026 · 6 min read" — "The best Loom alternatives in 2026" — "Pick a Loom alternative by the kind of video you make: quick team videos or polished ones." — "Cristina G Avila"; (3) "2 November 2026 · 8 min read" — "How to make a product demo video" — "The basics every product demo needs, and what to add when it's for social media or a marketing campa…" (TERPOTONG) — "Cristina G Avila". Lalu CTA + footer standar.
- /about, /contact, /careers (satu 404 bersama): halaman hampir seluruhnya hitam, teks abu-abu sangat redup di tengah: "404", "We couldn't find that page.", "The page you're looking for might have moved or been deleted.", tombol "Go back home" (TIDAK diklik). TANPA header, TANPA footer, TANPA cookie dialog, TANPA H1. Judul tab = URL ("beaconlabseast.example" dst.).

## §9. KOMPONEN & INTERAKSI

- Footer (semua halaman normal): atas "Ask about Beacon Labs East." + 4 tombol "Ask ChatGPT about Beacon Labs East", "Ask Claude about Beacon Labs East", "Ask Perplexity about Beacon Labs East", "Ask Grok about Beacon Labs East". Lalu "All systems operational" (tautan; ada di homepage dan pricing — tidak tercantum di footer blog) dan "Report a vulnerability". Kolom tautan: Product — "Capture", "Share", "Polish", "Move", "Pricing", "Agents", "Download", "Security", "Changelog"; Made for — "Product teams", "Sales teams", "Support teams"; Use cases — "Async updates", "Product demos", "Video feedback", "Bug reports", "Presentations", "Tutorials", "Training videos", "SOP videos", "Video prospecting"; Resources — "Switch to Beacon Labs East", "Import from Loom", "Loom offer", "Blog", "Help Center", "Developers", "Trust Center", "Loom alternative", "LLMs"; Company — "About", "Customers", "Partners", "Brand"; Connect — "Contact us", "LinkedIn", "X", "YouTube". Baris bawah: "©2026 Float Labs Ltd" + "Terms", "Privacy", "Cookies", "Subprocessors", "Sitemap", "SOC2", "ISO 27001", "GDPR". TANPA email, telepon, atau alamat.
- Cookie dialog: lihat §7.
- Toggle "Billed yearly" di /pricing: ON secara default; TIDAK diklik.
- Semua foto/video diganti panel berlabel. TIDAK ADA tag <video> atau <img>. JavaScript hanya di script.js eksternal.

## §10. ALUR

- Homepage → scroll ke bawah → demo → Capture → Share → Polish → Move → benefits → testimoni → Enterprise → CTA → footer.
- Header "Pricing" → /pricing (toggle yearly ON, PRO $15/seat/mo).
- Footer "Blog" → /blog (3 artikel).
- Footer "About" / "Contact us" → URL /about / /contact mengembalikan 404 hitam polos.
- "Go back home" di 404 TIDAK diklik — tujuannya tidak terverifikasi (diasumsikan kembali ke homepage).

## §11. YANG TIDAK ADA

- TIDAK ADA email, nomor telepon, atau alamat di halaman mana pun yang diobservasi.
- TIDAK ADA harga di homepage.
- TIDAK ADA loader, pop-up newsletter, atau chat widget.
- TIDAK ADA H1 di /pricing (heading H3) dan di halaman 404 (hanya teks "404").
- TIDAK ADA halaman /about, /contact, /careers yang berdiri sendiri (semuanya 404).

## §12. YANG BELUM PASTI

- PENTING: tab homepage FREEZE 2× (browser_error) setelah seksi Share saat video kedua masuk viewport — pertama di tab asli, lalu di tab reload setelah scroll melewati Capture dan Share. Seksi Polish ke bawah (Polish, Move, benefits, testimoni, Enterprise, CTA, footer) HANYA terverifikasi dari page text/DOM, BUKAN dari screenshot — dibangun dari page text + anotasi jujur ini.
- Copy Polish, Move, Enterprise, dan kutipan artikel blog ke-3 TERPOTONG di pembacaan — jangan lengkapi dengan karangan.
- Tujuan garis putus-putus pink/merah vertikal di tengah halaman tidak diketahui.
- Harga bulanan PRO (toggle "Billed yearly" OFF) tidak terverifikasi.
- Jawaban FAQ /pricing, isi tab demo selain "Update", dan isi menu header tidak terverifikasi (tidak diklik).
- Ikon/logo kecil di halaman 404 sangat redup dan tidak teridentifikasi.
