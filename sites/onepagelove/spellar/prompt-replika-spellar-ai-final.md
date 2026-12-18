# Prompt Replika 1:1 — Metrik 57 — https://metrik57.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.

# Spesifikasi Replika 1:1 — Metrik 57 — https://metrik57.example

Gabungan No. 518 (DPS batch 64, OnePageLove). Diobservasi live 28 Nov 2026 ~03:07–03:11 Makkah, viewport 1919×998, brief screenshot-only (hanya teks yang terlihat di screenshot desktop yang dikutip; tidak memakai text view / page data). Homepage dimuat 2× (load awal + reload), di-scroll penuh atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (/pricing). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie modal dan tidak ada age gate yang terlihat di screenshot.

## 1. Identitas

- Nama situs: Metrik 57
- URL: https://metrik57.example
- Jenis: situs produk aplikasi pencatat rapat AI (Mac, iPhone & iPad, Chrome, Web), satu homepage panjang + halaman kedua /pricing.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Halaman gelap panjang (nyaris hitam), headline putih tebal huruf sans, teks isi abu-abu, aksen gradien ungu ke pink.
- Banner atas: gradien ungu ke pink lebar penuh.
- Tombol utama "Try Metrik 57 →": gradien ungu ke pink. Tombol "▶ See it in action": gelap, berbingkai.
- Toggle "Mac / iPhone": Mac terpilih (ungu).
- Jendela demo aplikasi: gelap, panel kiri lebih gelap, teks putih dan abu-abu.
- Tidak ada nama font yang dicatat di observasi browser; tidak ada kode hex yang dicatat di observasi browser. Nilai font dan hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 3. Header dan navigasi

- Banner atas lebar penuh (gradien ungu ke pink): pill "BLACK FRIDAY", teks "50% off Metrik 57 Pro until Monday", tautan "Get the deal →".
- Di bawah banner, bilah navigasi mengambang berbentuk pil, gelap, terpusat di dekat atas: logo "Metrik 57" dengan ikon pusaran ungu/pink; tautan "Features", "Pricing", "Updates", "Blog", "Help", "Download"; sisi kanan "Sign in" dan ikon matahari/tema terang.
- Tombol "Get Metrik 57 Pro" yang muncul di area header tidak terlihat jelas di screenshot hero (lihat bagian 12).

## 4. Hero

- Pill: "v4.2.0 Mac · iPhone & iPad · Chrome · Web".
- Headline: "AI meeting notes without any bots!".
- Subheading: "Record locally. No bot joins your call. AI summaries, action items, and chat powered by GPT and Claude — or your own key.".
- Tombol: "Try Metrik 57 →" (gradien ungu ke pink) dan "▶ See it in action" (gelap, berbingkai).
- Di bawah tombol, teks kecil abu-abu: "✓ All AI models included • 14-day money-back guarantee • Cancel anytime".

## 5. Isi homepage

### 5.1 Demo aplikasi — "SEE IT IN ACTION"

- Label: "SEE IT IN ACTION".
- Heading: "A workspace built around you, not bots".
- Teks: "Tap around — the real Metrik 57 app on Mac and iPhone, live in your browser.".
- Toggle "Mac / iPhone" (Mac terpilih, ungu). Toggle TIDAK diganti selama observasi, jadi tampilan iPhone tidak teramati (lihat bagian 8 dan 12); build memakai tampilan Mac statis.
- Jendela aplikasi gelap yang tampak seperti aplikasi sungguhan:
  - Sidebar kiri: "Home", "Notes", "Folders", "Templates", "Calendar", "Recaps", "AI Chat ⌘J", "AR Alex Rivera PRO", "Settings", tombol "Start Recording", dan kotak pencarian "⌘K".
  - Panel utama: "TUESDAY, OCTOBER 13", "Good afternoon, Alex", "STARTS IN 12 MIN", "Beacon Corp — Security Review", "15:30 – 16:15 · Teams · 4 attendees", tombol "Join & record" dan "Join only", "LATER TODAY", "17:00", "30m", "1:1 with Andy", "2 attendees · Zoom".
  - "YOUR ACTION ITEMS", "All 12", item-item termasuk "Circulate the Q4 roadmap deck to leadership", "Write down promotion criteria for Sarah", "Follow up with Ascent on the term sheet".
  - Kartu "TIP": "Record from the menu bar".
  - "RECENT NOTES" dengan kartu-kartu: "Q4 Roadmap Review Oct 13 · 47 min", "1:1 with Sarah Oct 13 · 32 min", "Sprint 41 Retrospective Oct 12 · 28 min", "Beacon Corp — Discovery Call Oct 9 · 41 min", "Investor Update — Series A Oct 8 · 55 min", "Design Critique — Onboarding v3 Oct 7 · 36 min".
  - Prompt bawah: "Ask anything about your meetings… ⌘J".

### 5.2 Bagian fitur

- Label: "EVERY MEETING, EFFORTLESSLY"; heading: "The meeting companion that does the work for you" (kata pertama sebagian tertutup di satu screenshot).
- "HOW IT WORKS"; heading: "From hit-record to shared notes in 3 steps"; langkah-langkah: "01 Recording · On-device — Hit record, keep talking", "02 — Your AI, your way" (dengan mark Claude, OpenAI, Gemini dan Perplexity), "03 — Lands where work happens" (Notion, Slack, Linear, Jira, Google Docs, Todoist).
- "Privacy first · No bots, ever", heading: "You control where every byte goes", dengan baris diagram: "Cloud bot", "Recording bot", "3rd-party API", "Local", "YOUR DEVICE", "0 Bots in your call", "Opt-in Cloud AI transcription", "BYOK Bring your own AI keys".
- "Premium AI · Bring any model", heading: "Pick the best brain for the job", baris model: "GPT GPT Reasoning & structured output · OpenAI Default", "Claude Claude Nuanced writing & summaries · Anthropic Pro", "Gemini Gemini Long context · fast multimodal · Google Your key", "Perplexity Perplexity Live web research while you talk Your key".
- "Smart templates · 30+ built-in", heading: "Notes structured the way you work", chip template: "Sales call", "1:1", "Retro", "Standup", "+ Custom".
- "Ask your meetings · Chat with everything", heading: "A chat that actually remembers", dengan contoh chat: "What did we decide about the Q2 launch?".
- "15 connectors · Send notes anywhere", heading: "Plays nice with everything you use".
- "Automated recaps · Weekly & monthly", heading: "The week, summarized for you", "Weekly Recap", "Apr 14 — Apr 20", "12 MEETINGS", "38 DECISIONS", "9 OPEN ACTIONS", "Q1 Launch 88%", "Onboarding 62%", "Pricing v2 40%", "Hiring 75%".

### 5.3 Statistik dan pengakuan

- "TRUSTED BY TEAMS IN 150+ COUNTRIES", "1M+ Notes generated privately", "150+ Countries · 45+ U.S. states", "4 Premium AI models included", "0 Bots in your call. Ever.".
- "RECOGNIZED & FEATURED", "#1 Product of the Day", "Featured on Setapp", "App Store".

### 5.4 Teaser harga di homepage

- "SIMPLE, HONEST PRICING", heading: "From $15/mo. Every device. Every AI model.", "All AI models included · cancel anytime · 14-day money-back guarantee", tautan "See full pricing" dan "Try Metrik 57".

## 6. Footer

- "Metrik 57", "Your private meeting companion. Built for people who live in meetings and still want to think for th" [terpotong di screenshot — jangan dilengkapi].
- Kolom "PRODUCT": "Features", "Pricing", "Teams", "Mac app", "iPhone & iPad", "Chrome extension", "What's new", "Open web app".
- Kolom "RESOURCES": "Blog", "Community", "AI assistants (MCP)", "Metrik 57 vs Granola", "Record Google Meet without a bot", "Support", "Feature request", "Feedback".
- Kolom "SOCIAL": "Slack", "Twitter", "LinkedIn", "Telegram".
- Kolom "LEGAL": "Privacy", "Terms", "Subscription", "AI Usage".
- "© 2026 Metrik 57 LTD. Built for meetings." dan "hello@metrik57.example".

## 7. Halaman kedua — /pricing (https://metrik57.example)

- Label: "PRICING"; heading: "One subscription. Every device. Every AI." ("Every AI." dalam gradien ungu ke pink).
- Teks: "Try Metrik 57 free — 300 minutes of transcription and AI summaries, no card needed. Then a 14-day money-back guarantee. Cancel anytime.".
- Toggle: "Yearly Save 25%" (terpilih, ungu) / "Monthly".
- Kartu "MOST POPULAR", "Metrik 57 Pro", "Unlimited meeting notes with premium AI models.", "$ 15.00 /month", "$240.00 Billed annually · $180.00/year on the web", tombol "Start free — 300 free minutes, no card needed", "Skip the trial? Subscribe now", "EVERYTHING YOU NEED", "Unlimited AI transcription & summaries" [item daftar selanjutnya di bawah fold].
- Kartu "Metrik 57 Teams", "Shared notes, chats and connectors for your team.", "$ 20.00 /seat/month", "From 5 seats · add or remove seats anytime", tombol "Set up Metrik 57 Teams →", "Over 100 seats or custom terms? Contact us", "EVERYTHING IN PRO, PLUS", "Shared templates, folders & notes" [item selanjutnya di bawah fold].
- Penutup: "Get Metrik 57 Pro — risk-free".
- Catatan dua arah (jangan direkonsiliasi): di homepage tertulis "From $15/mo.", di halaman Pricing tertulis "$ 15.00 /month" dan "$240.00 Billed annually · $180.00/year on the web" — kedua angka tahunan ($240.00 dan $180.00) dikutip apa adanya; kontradiksi antara keduanya tidak diselesaikan di sini.

## 8. Animasi

- Saat scroll: bagian-bagian fitur dan jendela aplikasi masuk ke pandangan saat scrolling berjalan (scroll-reveal dalam pengertian biasa); tidak ada gerakan, durasi, atau easing berbeda yang bisa diukur dari screenshot diam.
- Toggle "Mac / iPhone": demo disajikan sebagai aplikasi sungguhan yang bisa diketuk di browser, tetapi toggle tidak diganti selama observasi, jadi tidak ada efek pergantian yang terverifikasi.
- Hover 2× pada "Try Metrik 57" dan "See it in action": tidak ada perubahan warna, ukuran, atau teks yang terlihat di screenshot.
- Saat load: banner Black Friday dan hero tidak menunjukkan gerakan di screenshot diam.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Scroll reveal feature sections + app window | Scroll, homepage | BELUM TERAMATI (sections come into view; no distinct motion, duration or easing measurable from still screenshots) | tidak tercatat |
| 2 | Mac / iPhone toggle switch + app window change | Interaction, in-page demo | BELUM TERAMATI (toggle was not switched during observation; no switch effect verified) | tidak tercatat |
| 3 | Hover hero buttons "Try Metrik 57" / "See it in action" | Hover ×2, hero | BELUM TERAMATI (no visible colour, size or text change seen in screenshots) | tidak tercatat |
| 4 | Load: top Black Friday banner + hero | Load, top of page | BELUM TERAMATI (no movement observed in still screenshots) | tidak tercatat |

Terverifikasi: 0 animasi. Belum teramati: 4 animasi.

## 9. Alur

Homepage: banner Black Friday — bilah navigasi pil — hero ("AI meeting notes without any bots!") — demo aplikasi "SEE IT IN ACTION" (tampilan Mac) — bagian fitur ("EVERY MEETING, EFFORTLESSLY", "HOW IT WORKS", "Privacy first", "Premium AI", "Smart templates", "Ask your meetings", "15 connectors", "Automated recaps") — pita statistik — teaser harga — footer. Halaman kedua /pricing: heading "One subscription. Every device. Every AI." — toggle Yearly/Monthly — kartu Metrik 57 Pro — kartu Metrik 57 Teams — penutup "Get Metrik 57 Pro — risk-free".

## 10. Responsif

Hanya ukuran desktop yang dicek (viewport 1919×998). Tampilan lain: not verified.

## 11. Batasan yang jujur

- Scroll-reveal di build TIDAK dianimasikan: semua bagian tampil statis, karena tidak ada satu pun animasi yang terverifikasi (§8A 0/4) dan durasi aslinya "tidak tercatat".
- Toggle "Mac / iPhone" di build statis pada tampilan Mac; tampilan iPhone tidak teramati dan tidak dibangun.
- Hover tombol hero di build tidak mengubah apa pun, sesuai observasi (tidak ada perubahan terlihat).
- Nilai terminal (.15s transisi toggle, .4s box-shadow hover CTA, 4s rotasi cincin CTA) TIDAK dipakai sebagai durasi §8A dan TIDAK dipakai sebagai gerakan di build: nilai-nilai itu milik baris BELUM / elemen yang gerakannya tidak terobservasi, dan hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
- Ikon logo Metrik 57 (pusaran ungu/pink) dan mark model AI (Claude, OpenAI, Gemini, Perplexity) diganti teks/placeholder dekoratif, bukan aset asli.
- Jendela demo aplikasi dibangun sebagai tiruan statis dari tampilan Mac; bukan aplikasi interaktif yang bisa diketuk.
- Teks footer "Your private meeting companion. Built for people who live in meetings and still want to think for th" dikutip apa adanya dalam keadaan terpotong; tidak dilengkapi.
- Tombol "Get Metrik 57 Pro" di area header tidak dibangun karena tidak terlihat jelas di screenshot hero.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Tabel perbandingan "How Metrik 57 Pro compares" (melawan Otter Pro, Fathom Premium dan Granola Business) dan bagian FAQ "Frequently asked questions" di halaman Pricing berada di bawah fold dan tidak teramati isinya; hanya judulnya yang tercatat di sini.
- Item daftar lanjutan kartu Pro ("Unlimited AI transcription & summaries" ke bawah) dan kartu Teams ("Shared templates, folders & notes" ke bawah) berada di bawah fold; tidak dikutip.
- Tombol "Get Metrik 57 Pro" di area header tidak terlihat jelas di screenshot hero; keberadaan dan teks pastinya tidak terverifikasi.
- Tampilan iPhone dari toggle demo tidak teramati (toggle tidak diganti).
- Kata pertama heading "The meeting companion that does the work for you" sebagian tertutup di satu screenshot; teks dikutip sesuai laporan observasi.
- Headline hero "AI meeting notes without any bots" tidak ada di HTML mentah (0×) tetapi ada 1× di JS chunk aplikasi (Next.js App Router, JS-rendered); ini preseden SSR-absence, bukan fabrikasi.
- Teks banner "BLACK FRIDAY" 0× di HTML statis (banner di-render client-side via JS chunk).
- Tidak ada cookie modal dan tidak ada age gate yang terlihat di screenshot.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://metrik57.example — dicek terminal 28 Nov 2026 ~03:12 Makkah, homepage HTTP 200, 105.808 byte, Next.js App Router (5 file CSS, 366.270 byte total; 31 script JS; konten sebagian JS-rendered — teks headline tidak ada di HTML mentah, ada di JS chunk `app/page-1d830b81927fb6bd.js`).
- File CSS: `c56fe4ed9e7bd9a0.css` — 12.026 byte; `ef0951071e73b040.css` — 91.405 byte (Tailwind + utilitas animasi); `4f6799fc3edb4792.css` — 126.384 byte (gaya `.rd` = demo app / halaman); `f56c4fa4fbc7000c.css` — 75.004 byte (animasi `ma-*`); `d54e5b72a3cc92fe.css` — 61.451 byte (animasi `ia-*`, `rdCx*`).
- Durasi (pilihan yang relevan; CSS ini besar dan banyak animasi milik komponen lain):
  - `animation: hero-cta-rotate 4s linear infinite` — cincin conic-gradient di sekitar CTA hero (`.hero-cta`); `.hero-cta` sendiri `transition: box-shadow .4s ease`.
  - `animation: slideGradient 8s ease-in-out infinite` — class `.slideGradient` (posisi gradient 300%).
  - `animation: fadeIn .3s ease-out` (`.animate-fadeIn`; keyframes: opacity 0→1, translateY 4px→0) dan `animation: slide-up .5s ease-out` (utilitas Tailwind) — ada di CSS, pemakaian di section homepage tidak terverifikasi dari HTML statis (JS-rendered).
  - `animation: pulse 2s cubic-bezier(.4,0,.6,1) infinite`, `spin 1s linear infinite`, `bounce 1s infinite`, `shake .5s ease-in-out`, `aShimmer 1.4s/1.6s linear infinite`, `aGrow .6s cubic-bezier(.2,.7,.2,1)`, `aPop/aFade/aCheck .25s ease`, `aDots 1.2s`, `aBreathe 2s ease-in-out infinite`, `border-spin 3s linear infinite`, `block-highlight-pulse 1.5s ease-out forwards`, `rotate 4s/5s linear infinite`, `rdSpin 18s/24s linear infinite`, `rdBotFloat 4s ease-in-out infinite`.
  - Demo app (`.rd`): `rdSlideUp .5s ease-out backwards` (pesan chat), `rdFadeIn .18s ease` (backdrop modal), `rdModalSlide .28s cubic-bezier(.4,0,.2,1)`, `rdBarGrow 1.2s cubic-bezier(.4,0,.2,1) backwards`, `rdHiwBar/rdHiwBlink 1.2s ease-in-out infinite`, `rdHiwFloat 3s`, `rdHiwFlow 1.8s linear infinite`, `rdHiwHl 2.4s`, `rdHiwBob 2.6s`, `rdHiwBeam 2.2s ease-out infinite`, `rdHiwPulse 2.4s ease-out infinite`.
  - `ma-*` (file ke-4): `ma-fade .15s ease-out`, `ma-pop-in .25s ease-out` / `.35s cubic-bezier(.2,.9,.3,1.15)`, `ma-sheet-in .22s cubic-bezier(.2,.9,.3,1.1)`, `ma-blink .5s/.6s infinite alternate`, `ma-dot 1s infinite`, `ma-spin .8s/.9s linear`, `ma-rotate 2s/4s linear infinite`, `ma-sheen 3.2s ease-in-out infinite`, `ma-pill-sheen 2.4s ease-in-out 1s 3`, `ma-countdown 14s linear forwards` — 0× di HTML statis, pemakaian tidak terverifikasi (kemungkinan milik modal/pengumuman di JS chunk).
  - Transisi umum: `background/color .15s`, `background-color .3s ease`, `transform .12s/.15s/.18s/.2s/.25s/.28s ease(-in-out)`, `all .2s/.3s ease`, `box-shadow .4s ease`, `max-width .35s cubic-bezier(.4,0,.2,1)`.
  - Toggle demo Mac/iPhone (`.rd .rd-demo-switch button`): `transition: background .15s, color .15s` (tombol aktif: gradient `#6e7bff → #b36bff`).
- Easing: `ease`, `ease-out`, `ease-in-out`, `linear`, `cubic-bezier(.4,0,.2,1)` (paling sering), `cubic-bezier(.2,.7,.2,1)`, `cubic-bezier(.2,.9,.3,1.15)`, `cubic-bezier(.2,.9,.3,1.1)`.
- Keyframes: 60+ `@keyframes`: `aBreathe, aCheck, aDots, aFade, aFill, aGrow, aPop, aShimmer, aSpin, block-highlight-pulse, border-spin, bounce, fadeIn, hero-cta-rotate, l3, pulse, pulseText, rotate, shake, slide, slideGradient, spin, rdBarGrow, rdBotFloat, rdFadeIn, rdHiwBar, rdHiwBeam, rdHiwBlink, rdHiwBob, rdHiwBobY, rdHiwFloat, rdHiwFlow, rdHiwHl, rdHiwPulse, rdModalSlide, rdSlideUp, rdSpin, rdUndoCountdown, rd-cb-badge-pop, rd-cb-pair-in, rd-error-stars-drift, rd-login-in, rd-offer-skel-pulse, rd-status-spin, rd-trust-marquee, ia-drop, ia-fade, ia-glow, ia-pulse, ia-spin, ia-up, ia-wave, rdCxBlink, rdCxSheen, ma-blink, ma-countdown, ma-dot, ma-fade, ma-pill-sheen, ma-pop-in, ma-rotate, ma-sheen, ma-sheet-in, ma-spin`.
- Font: Geologica (`var(--font-geologica)`, 47× — font utama `.rd`), Inter (`__Inter_176161`, 28×), Fraunces (12×, serif H1 penawaran), SF Pro (6×, demo app), Lack (`__Lack_b5d17d`, 1×), Mono (15×), `sp-arrows` (2×, ikon).
- Warna (hex, teratas): #f472b6 (32×, pink gradient), #000 (32×), #c4b5fd (16×), #34d399 (15×), #818cf8 (15×), #ef4444 (15×), #7c3aed (14×), #1a1a1e (12×, teks tema terang), #6366f1 (9×), #ffd60a (9×), #fbbf24 (7×), #a855f7 (7×). Total 197 hex unik. Gradient utama: `linear-gradient(92deg, #818cf8, #a78bfa 50%, #f472b6)`.
- Breakpoint: 640px (3×), 720px (11×), 768px (17×), 760px (2×), 800px (1×), 860px/861px (5×/1×), 880px (5×), 900px (4×), 940px (1×), 1024px (8×), 1280px (3×), 1536px (1×), 480px/500px/520px/600px.
- Border-radius: 999px (71×, pill), 50% (69×), 8px (44×), 6px (39×), 10px (33×), 12px (27×), 99px (25×), 16px (18×), 14px (17×).
- Ukuran teks: 12px (110×), 13px (96×), 11px (86×), 14px (63×), 10px (52×), 15px (29×), 16px (22×), 17px (15×), 22px (15×), 18px (10×), 20px (7×), 24px (6×). H1 hero `.rd h1.hero-h`: `clamp(40px, 6.2vw, 76px)`, Geologica 700, `letter-spacing: -.04em`, `line-height: 1.02`, `max-width: 18ch`.
- H1 / container / grid: H1 hero `clamp(40px, 6.2vw, 76px)`; H1 pricing `clamp(38px, 5.5vw, 64px)`; H1 penawaran Fraunces `clamp(38px, 6.4vw, 64px)`; `max-width` dominan 860px (6×), 640px (7×), 760px (7×), 1024px, 1280px; `display: grid` 110×; `grid-template-columns` dominan `1fr 1fr` (11×), `repeat(3, minmax(0,1fr))` (8×), `repeat(3,1fr)` (7×).
- Catatan: teks banner "BLACK FRIDAY" 0× di HTML statis (banner di-render client-side via JS chunk); tidak ada selektor `reveal` / `in-view` / `is-visible` di kelima file CSS.
- Pemetaan §8A (TERMINAL-ONLY — JANGAN masuk §8A):
  - (1) Scroll-reveal: **tidak tercatat** — tidak ada class/keyframe `reveal`/`in-view` di CSS; utilitas generik `fadeIn .3s ease-out` (translateY 4px→0) dan `slide-up .5s ease-out` ada di CSS tapi pemakaiannya di section homepage tidak terverifikasi dari HTML statis — JANGAN pakai sebagai durasi reveal.
  - (2) Toggle demo Mac/iPhone: transisi **.15s** (`.rd-demo-switch button`: `transition: background .15s, color .15s`) — ini durasi pergantian state toggle bila diklik; efek pergantiannya sendiri tidak terobservasi karena toggle tidak diganti. TERMINAL-ONLY.
  - (3) Hover CTA hero: **.4s** (`.hero-cta`: `transition: box-shadow .4s ease`; hover = glow `0 0 20px rgba(140,90,255,.6)` dst); tombol umum `transition: background/color .15s–.3s ease`. Observasi tidak melihat perubahan — efek hover-nya glow/box-shadow, halus di screenshot. TERMINAL-ONLY.
  - (4) Banner/hero load: **tidak tercatat untuk banner; 4s terukur untuk cincin CTA hero** — cincin conic-gradient CTA berputar `hero-cta-rotate 4s linear infinite` (kontinu, bukan khusus load) + `slideGradient 8s ease-in-out infinite` pada class `.slideGradient` (pemakaian di hero tidak terverifikasi) — nilai 4s hanya untuk cincin CTA, bukan untuk banner/hero secara umum. TERMINAL-ONLY.
- Kesimpulan terminal: CSS-nya kaya animasi (60+ keyframes), tapi hampir semuanya milik komponen demo app (`.rd-*`, `rdHiw*`), modal, dan utilitas Tailwind — bukan milik 4 animasi §8A yang terobservasi. Yang bisa dipetakan dengan yakin hanya transisi toggle (.15s) dan transisi hover CTA (.4s box-shadow) + rotasi cincin CTA 4s. Scroll-reveal tetap **tidak tercatat**. §8A final tetap **0/4, semua "tidak tercatat"**.
