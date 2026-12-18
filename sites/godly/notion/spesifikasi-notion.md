# SPESIFIKASI — Notion (#672)

## §1. Ringkasan
- URL: https://driftlessplus.example
- Sumber: Godly (fase 2, #672)
- Tanggal observasi: 2026-11-28
- Jenis: AI workspace — homepage dengan H1 berotasi, header sticky, footer 4 kolom + kutipan McLuhan.
- Bahasa: Inggris (AS). Harga hanya di /pricing (tahunan, per seat per bulan, US dollar).

## §2. Navigasi
- Announcement bar di semua halaman driftlessplus.example (di atas header): "See this page in your preferred language." + link "Change to English (UK) →". Bar ini ikut scroll (tidak sticky). Halaman kontak (redirect) tidak punya announcement bar.
- Header (sticky, terverifikasi): kiri "Product", "How to", "Enterprise", "Resources" (dropdown tertutup); logo "N" di tengah; kanan "Pricing", "Request a demo", "Log in", tombol biru "Try Notion". Sama di homepage, Pricing, About, Blog, Careers. Halaman kontak tidak punya header/nav/footer sama sekali.
- /pricing: tanpa redirect. /about: tanpa redirect. /blog: tanpa redirect. /contact: redirect ke https://driftlessplus.example (halaman kosong + spinner). /careers: tanpa redirect.

## §3. Warna
- Teks: #111111; teks sekunder #6f6e69; teks kuat #3b3a37; garis #efeeee; latar panel #f5f4f2; latar footer putih.
- Biru tombol: #2383e2 (perkiraan visual).
- Warna terukur di CSS: #a3a29f (2×), #3b3a37 (2×), #efeeee, #6f6e69, #2da160, #cfcecb, #b9b8b5, #f5f4f2, #efedea, #c1408a, #fbebf4, #faf9f5.

## §4. Tipografi
- Font: NotionInter (Regular/Medium/Bold), Die Grotesk, Lyon Text, NotionHand, iA Writer Mono (terukur di CSS + woff2).
- H1 homepage: 52px desktop (perkiraan; ukuran H1 via CSS variable --tatami-typography-global-title-* / --tatami-font-size-800 — tidak ada nilai px literal di CSS terambil).
- Ukuran umum terukur di CSS: 12px, 20px, 14px, 32px, 36px, 22px, 16px, 28px, 40px, 18px, 52px.
- H2 section: 36px; H3: 22px (perkiraan visual).

## §5. Layout
- Lebar konten ~1200px (max-width umum di CSS: 1200px, 1252px, 1392px, 1024px).
- Breakpoint terukur di CSS: min-width 840px (221×), 1080px (168×), 600px (164×), 1440px (161×), 1280px (158×), hover:hover (32×), prefers-reduced-motion (27×), max-width 839px (20×).
- Radius terukur: 50% (11×), 8px, 12px, 5px, 20px, 100px, 24px, 6px, 100%, 38px, 10px, 999px.
- position:fixed 11×, position:sticky 8× di CSS. Header class .n7b-xa_header: z-index header, background base, transition box-shadow .2s (fade-out duration).
- Grid: 3 kolom kartu, 4 kolom footer, 4 kartu harga.

## §6. Komponen
- Tombol: biru solid radius 8px; tombol ghost putih dengan border.
- Toggle billing: pil "Yearly (save up to 20%)" (terpilih) / "Monthly".
- Kartu: border #efeeee, radius 12px.
- Spinner: lingkaran kecil berputar (halaman kontak).
- Panel gambar/video: placeholder berlabel menggantikan visual produk, poster video, dan embed YouTube.

## §7. Konten
- H1 homepage (berotasi): "Where teams and agents Jam/Think/Build/Ship/Create together." — kata kerja berubah tiap tampilan; setelah reload kembali "Think".
- Copy hero: "Capture context, find answers, and automate tasks with AI built for your team."
- Tombol hero: "Get Notion free", "Request a demo". Visual hero: papan "Ramp HQ", komentar "Chloe": "Outline upcoming sprint goals", prompt "Write a PRD", kontrol "Pause".
- Logo strip: "The most ambitious companies run on Notion." — OpenAI, A24, Figma, FedEx, Ramp, Cursor, Substack, NVIDIA, Toyota, Clay, Lamborghini, David Zwirner, Vercel, Faire, Lovable, goop, Discord.
- H2 "AI where your team works." — kartu "Capture knowledge" ("Bring everything into one system of record."), "Find answers" ("Get answers, instantly—with citations."), "Automate busywork" ("Keep work moving 24/7 with agents.").
- H3 "See what Notion can do" — "Triage product feedback", "Resolve support tickets in Slack", "Respond to security alerts faster", "Automate weekly reporting", "Create your own developer tools".
- H2 "Trusted by teams that ship." — Cursor: "Notion lets the entire company share one record of truth, in one place."; Faire: "At Faire, we don't just use Notion, we run on it. Notion is our source of truth — every process, doc, and decision lives there."; Ramp: "Notion is the key to unlocking every team, project, and process at Ramp." Masing-masing tautan "Read the story".
- Statistik (tanpa heading): "G2's #1 knowledge base for 3 consecutive years", "100M users in over 50 countries", "Over 50% of YC companies", "1.4M+ community members", "62% of Fortune 100 use Notion".
- H2 "Get started today." — tombol "Get Notion free", "Request a demo". Tidak ada harga di homepage.
- Footer: kutipan "We shape our tools," / "and thereafter our tools shape us." — "Marshall McLuhan". Kolom: Product (Features, What's New, Notion AI, Pricing, Request a demo, Download, Explore more); Resources (Customer stories, Connections, Marketplace, Help Center, Academy, Community); Company (About us, Careers, Security, Status, Terms & privacy, Your privacy rights); Notion for (Enterprise, Small businesses, Startups, Developers). Baris bawah: "English (US)", "Cookie settings", "© 2026 Notion Labs, Inc."
- /pricing: H1 "One tool to run your company." Toggle "Yearly (save up to 20%)" terpilih, "Monthly" tidak terpilih. Harga tahunan per seat per bulan (US dollar): Free $0, Plus* $10, Business $20, Enterprise Custom pricing. Tombol "Get started", "Get Plus", "Get Business", "Contact sales"; tautan "Watch video". Asterisk "Plus*" tidak dijelaskan di tampilan atas.
- /about: H1 "About Notion", H2 "A story of tools and the future of work". Tanpa tombol hero di atas. Kontrol "Play" + embed YouTube di bawah bagian atas.
- /blog: H1 "Tools & Craft", copy "Thoughts on the future of work, from the people and teams creating it." Kategori: Latest, Notion HQ, For Teams, Inspiration, Pioneers, Tech, First Block. Tanpa tombol hero.
- /contact: redirect ke driftlessplus.example — halaman putih kosong + spinner kecil di tengah; tanpa H1, copy, tombol, header, footer.
- /careers: H1 "Careers at Notion", copy "Notion is for people who care about craft and making work better for others, so they can do their life's work.", tombol "Explore open roles", kontrol "Play" di atas poster video blur (astronot), ilustrasi tiga orang dengan gelembung pikiran puzzle-piece di samping heading.

## §8. Animasi (ringkasan)
- Rotasi kata kerja H1; media hero bergerak (kontrol "Pause"); header sticky; spinner halaman kontak; tidak ada loader di homepage; tidak ada dialog cookie; fade/slide-in section tidak terverifikasi.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN
| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
| B1 | Rotasi kata kerja H1 | Otomatis | Kata kerja berubah Jam → Think → Build → Ship → Create; setelah reload kembali "Think" | heroStatusFade .18s/.225s/.27s/.54s; heroEntrance .225s/.45s/.54s cubic-bezier(.16,1,.3,1); heroHighlight .18s; siklus penuh tidak tercatat | BELUM terverifikasi |
| B2 | Media hero bermain | Load | Visual hero dengan kontrol "Pause", menandakan media bergerak | 0 <video> di HTML mentah; "video" 19× di CSS; autoplay/muted/loop tidak tercatat | BELUM terverifikasi |
| V1 | Header sticky | Scroll | Konten bergerak di bawah header yang tetap di atas viewport | position:sticky 8× di CSS; header transition box-shadow .2s (fade-out duration) | Terverifikasi |
| V2 | Spinner halaman Contact | Load | Halaman putih kosong + spinner kecil di tengah, tetap blank di observasi kedua | 3× "spinner" di CSS; durasi putaran tidak tercatat | Terverifikasi |
| X1 | Loader / spinner homepage | Load | Tidak ada loader/spinner di homepage (termasuk setelah reload) | 1 sebutan "loader|spinner" di HTML mentah | TIDAK ada |
| X2 | Dialog cookie | Load | Tidak ada dialog cookie di halaman mana pun | 1 sebutan "cookie" di HTML mentah; dialog tidak pernah tampil | TIDAK ada |
| B3 | Fade/slide-in section saat scroll | Scroll | Apakah section fade/slide saat scroll tidak dapat dibedakan dari sekadar terungkap oleh scroll | fadeIn .15s/.25s/.5s, fadeOut .25s/.5s, slideDown .3s ease-out forwards di CSS; pemakaian per section tidak terpetakan | BELUM terverifikasi |

Ringkasan §8A: 7 baris — 2V / 3B / 2X. Sel Durasi/Easing terisi: 7.
Keterangan Status: V = Terverifikasi (teramati + terukur terminal); B = BELUM terverifikasi (teramati tapi durasi/easing tidak terukur); X = TIDAK ada (tidak teramati dan tidak ada di HTML/CSS mentah).

## §9. Responsif
- Breakpoint terukur: 600px, 840px, 1080px, 1280px, 1440px. Mobile: H1 mengecil, kartu jadi 1 kolom, kolom footer jadi 2 kolom, nav kiri header disembunyikan.

## §10. Aksesibilitas
- prefers-reduced-motion:reduce didukung di CSS (27×). Kontras teks hitam di putih tinggi.

## §11. Teknis
- Homepage: 329.246 byte HTML mentah (Next.js); 1 <h1>, 0 <video>, 1 sebutan "loader|spinner", 1 sebutan "cookie".
- CSS: 35 file chunk Next.js, total 1.997.856 karakter.
- Font woff2: DieGrotesk-Var, NotionInter-Bold/Medium/Regular.
- 0 <video>, 0 <img>, 0 inline <script> di build replika (script eksternal src= saja).

## §12. Catatan
- DISKREPANSI HTML mentah vs observasi browser (untuk Moy): H1 di HTML mentah = "A shared brain for your team and agents." dan deskripsi hero = "Notion turns your team's knowledge into the context your AI is missing." — build mengikuti observasi browser ("Where teams and agents … together." + "Capture context, find answers, and automate tasks with AI built for your team.").
- Harga: hanya harga TAHUNAN yang terverifikasi — harga bulanan TIDAK dibangun dan tidak disimpulkan. Literal "USD" dari laporan ditulis deskriptif "US dollar" di build, sesuai keputusan Jo 26 Nov 2026.
- Asterisk "Plus*" tidak dijelaskan di tampilan atas — tidak ada penjelasan yang dibangun.
- Interval rotasi H1 di replika (3 detik) adalah pilihan replika; durasi/siklus penuh TIDAK terverifikasi.
- Halaman kontak: apakah pernah memuat konten TIDAK terverifikasi — dibangun sebagai halaman kosong + spinner.
- H1 counts: 1/1/1/1/0/1. §8A: 2V / 3B / 2X.
