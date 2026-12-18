# SPESIFIKASI REPLIKA — Ridgeline 76 (#768, Lapa, batch 154)

## 1. IDENTITAS
- Situs: Ridgeline 76 — https://ridgeline76.example
- Nomor: #768 (fase 2 Lapa)
- Folder: `lapa/Ridgeline 76/`
- Judul tab homepage: "Ridgeline 76 — coding agents for your whole team"

## 2. RINGKASAN
Ridgeline 76 adalah AI workflow coding agents untuk tim (design, code, review dalam satu tempat). Homepage: hero "Agents for your whole team" + email field + "100 free credits · No credit card required"; 4 kartu peran; panel gaya Slack; panel chat; 3 langkah "From prompt to pull request"; preview pricing; FAQ 5 pertanyaan (collapsed); "BACKED BY"; band CTA hitam; footer hijau. Cookie dialog di SEMUA halaman. /about, /blog, /contact 404 ("Page not found"). /pricing TIDAK ADA H1. TIDAK ADA video yang teramati berputar — tetapi 41 elemen &lt;video&gt; ada di HTML mentah (tersembunyi, opacity-0).

## 3. STRUKTUR NAVIGASI
- Header sticky: logo "Ridgeline 76"; "Workflow", "Pricing", "FAQ", "Careers", "Sign in"; tombol hitam "Book a demo".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #f59e0b, #13834c, #28c840 (hijau footer), #2a6942, #54b16c, #000, #fff, #181818, #f46800, #8b5cf6.
- Font (terminal): Inter (body), Gelica / Gelica Bold / Gelica SemiBold (display).
- Ukuran teks tersering (terminal): 8–15px kecil; H1 text-5xl (48px) / sm:text-6xl (60px), max-w 620px. Radius: .25rem, 18px, .625rem. Breakpoint: Tailwind 40/48/64/80/96rem. prefers-reduced-motion: 6 aturan.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "Agents for your whole team"; subhead (ringkasan); tombol "Get started" / "Book a demo"; email "hello@ridgeline76.example"; "100 free credits · No credit card required"; ilustrasi avatar/face tiles; logo row Y Combinator, a16z, Moonfire.
2. "Your whole team, on every change" — 4 kartu peran.
3. "Every change in one place" — panel gaya Slack ("#sparkles-daily", "sparkles-app PR #48 is ready for review", checklist).
4. "Chat is where work actually starts" — chat bubbles (minta kolom "Company"; Ridgeline 76 jawab akan menambahkannya).
5. "From prompt to pull request" — 3 langkah.
6. Pricing preview — Free $0 / Pro $50 / Team $150 / Business $250 per user/month.
7. "Frequently asked questions" — 5 pertanyaan (collapsed).
8. "BACKED BY" logo row.
9. Band CTA hitam — "Your team's next change is one message away" + "Get started" / "Book a demo" + email field.
10. Footer hijau.

## 6. HARGA & STATISTIK
- Free — "$0" (per month, 100 free credits, 1 seat, Core features, Community support; "Start for free").
- Pro — "$50" per user/month (Most popular; Everything in Free, Unlimited seats, Priority support, Advanced models; "Start Pro").
- Team — "$150" per user/month (Everything in Pro, SSO/SAML, Dedicated support, Custom models; "Start Team").
- Business — "$250" per user/month (Everything in Team, Custom deployment, SLA, Security review; "Talk to sales").
- "Prices in USD. Credits are shared across your team and reset monthly." — literal "USD" di situs; di build ditulis deskriptif "Prices in US dollars." (keputusan Jo 26 Nov 2026), literal dicatat di §12 ini + laporan-beda.
- Toggle Monthly / Annual (save 20%), Monthly terpilih. Annual billing saves 20%; enterprise/custom pricing tersedia.
- TIDAK ADA statistik numerik lain.

## 7. DETAIL HOMEPAGE
- H1: "Agents for your whole team" (1 di HTML mentah; class font-gelica, text-5xl sm:text-6xl, max-w 620px).
- H2 (persis): "Your whole team, on every change"; "Every change in one place"; "Chat is where work actually starts"; "From prompt to pull request"; "Pricing"; "Frequently asked questions". Heading kolom footer juga level 2: "PRODUCT", "COMPARE", "COMPANY", "LEGAL", "CONNECT".
- Kartu peran: Designers ("Design in context"), Product managers ("Spec it once"), Engineers ("Ship without the setup"), Reviewers ("Review with context") — deskripsi pendek tiap kartu TIDAK tercatat.
- Panel Slack: "#sparkles-daily", "sparkles-app PR #48 is ready for review", task checklist (item tidak tercatat).
- Chat: bubble berisi permintaan menambah kolom "Company" dan balasan Ridgeline 76 akan menambahkannya; teks percakapan lengkap tidak tercatat.
- Langkah: "01 Describe the change", "02 Ridgeline 76 builds", "03 Review and merge".
- FAQ (5 pertanyaan, jawaban collapsed, tidak dibaca): "How is Ridgeline 76 different from coding agents like Claude Code or Cursor?"; "What do I get for $50?"; "Do you work with my repo and stack?"; "How do credits work?"; "Can I use Ridgeline 76 for personal projects?"
- Footer: logo Ridgeline 76; ikon GitHub, X, LinkedIn; "© 2026 Litmus Labs, Inc.. All rights reserved." (dua titik setelah "Inc." seperti teramati); kolom PRODUCT (Home, Workflow, Pricing, Compare, FAQ), COMPARE (Ridgeline 76 vs Claude, Ridgeline 76 vs Cursor, Ridgeline 76 vs Factory, Ridgeline 76 vs Codex), COMPANY (Careers, Brand, Shop), LEGAL (Privacy, Cookies, DPA, Security, Terms, Subprocessors), CONNECT (Support, API docs); wordmark Ridgeline 76 besar terpotong di tepi bawah.
- Cookie dialog: kartu putih tengah-bawah, ada di homepage, setelah reload, dan semua sub-halaman; tidak di-dismiss. Heading "Choose how Ridgeline 76 uses data". Teks (ringkasan): essential storage menjaga Ridgeline 76 aman dan tetap sign in; dengan izin, PostHog analytics dan masked session replay dipakai untuk memperbaiki produk; bisa diubah kapan saja; link ke cookie policy dan privacy policy. Tombol: "Options", "Accept all", "Accept analytics", "Reject". Menutupi tengah footer (homepage/pricing/careers) dan sebagian tombol "Back to home" di halaman 404.
- Animasi/gerakan: TIDAK ADA yang terlihat dari screenshot diam saat scroll — tidak ada autoplay, carousel, atau gerakan tampak; panel chat dan Slack statis di tampilan yang terlihat.
- Video: TIDAK ADA video yang teramati berputar. Namun 41 &lt;video&gt; di HTML mentah (muted, loop, playsinline, opacity-0; file slide1–4.mp4) — TIDAK dibangun sebagai video.
- Loading: tampilan pertama homepage: 0 ter-decode, 18 pending, 1 tidak tersedia (di atas, sekitar 942, 80). Saat scroll, sebagian besar ter-decode dan section tampil penuh; tidak ada halaman kosong, spinner, atau placeholder gambar rusak yang tampak di screenshot.
- Reload: setelah 1 reload, halaman kembali di posisi scroll footer, konten sama, cookie dialog muncul lagi.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Chat shell | animation .3s cubic-bezier(.22,1,.36,1) both sparkles-chat-shell-in ada di CSS | cubic-bezier(.22,1,.36,1) | terverifikasi |
| 4 | Pesan/kartu Slack | animation .52s cubic-bezier(.16,1,.3,1) forwards slack-message-in; .72s slack-card-enter ada di CSS | cubic-bezier(.16,1,.3,1) | terverifikasi |
| 5 | Marquee/rotasi logo | animation 28s linear infinite trusted-logo-rotation; marquee linear infinite ada di CSS | linear | terverifikasi |
| 6 | Tombol/hover | duration-150/200/300 ada di CSS; default transition 150ms | tidak tercatat | terverifikasi |
| 7 | Video | 41 <video> di HTML mentah (muted, loop, playsinline, opacity-0; slide1–4.mp4); tidak ada video teramati berputar di browser | tidak tercatat | tidak terverifikasi |
| 8 | Gambar pending | 0 ter-decode, 18 pending, 1 tidak tersedia di tampilan pertama; sebagian besar ter-decode setelah scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Cookie dialog | dialog cookie di semua halaman (terverifikasi observasi); 4 "cookie" di HTML mentah | tidak tercatat | terverifikasi |
| 10 | Loader | 0 "loader" di HTML mentah; tidak ada loader teramati di browser | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Header sticky + tombol "Book a demo".
- Email field (placeholder "hello@ridgeline76.example") di hero dan band CTA.
- 4 kartu peran (deskripsi tidak tercatat — catatan per kartu).
- Panel gaya Slack + panel chat (bubble).
- 3 langkah "From prompt to pull request".
- Pricing preview 4 plan.
- FAQ: &lt;details&gt; dengan catatan jawaban tidak tercatat.
- Cookie dialog (semua halaman).

## 9. SUBPAGE
- /pricing — TIDAK ADA H1; heading utama "Pricing" level 2. H2 "Pricing"; H3 "Credits", "Enterprise". Copy: "Simple pricing that scales with your team"; "Start free with 100 credits. Upgrade when you're ready to ship more." Toggle Monthly / Annual (save 20%), Monthly terpilih. 4 plan (lihat §6). Di bawah kartu: "Prices in US dollars. Credits are shared across your team and reset monthly." (literal situs "USD" — lihat §6). Annual saves 20%; enterprise/custom pricing tersedia. Footer hijau. Cookie dialog tetap tampak. Judul tab "Ridgeline 76 Pricing — 100 free credits, plans from $50/month".
- /about — 404. H1 "Page not found". Copy: "This page does not exist or was moved." Tombol "Back to home" (sebagian tertutup cookie dialog). Header saja; ilustrasi wajah pink/biru di tepi kiri-kanan; TIDAK ADA footer. Judul tab "Page not found — Ridgeline 76".
- /blog — 404, template identik dengan /about.
- /contact — 404, template identik dengan /about; TIDAK ADA form/kontak.
- /careers — live. H1 "Join Our Team". H2 "About Ridgeline 76", "Open Roles". Copy (ringkasan): Ridgeline 76 membangun "Lovable for large existing codebases"; didirikan Dan (drop out University College London; sebelumnya bekerja dengan kolaborator/tim yang namanya tampil di halaman — nama tidak tercatat); raised $3.5M dari Y Combinator, Moonfire Ventures dan lainnya. "Where we actually are:" tim 2 orang dengan paying customers, scope terbuka lebar, tanpa roadmap/org chart, menilai output bukan tool usage, bekerja di production code nyata. Open roles: "We don't have any open roles right now. Check back soon." Footer hijau. Judul tab "Careers - Ridgeline 76".

## 10. FOOTER
- Lihat §7.

## 11. ALUR PENGGUNA
- Hero → kartu peran → panel Slack → chat → langkah → pricing preview → FAQ → BACKED BY → CTA → footer. /pricing → 4 plan; /about, /blog, /contact → 404; /careers → info tim.

## 12. YANG BELUM PASTI
- 41 <video> di HTML mentah (muted, loop, playsinline, opacity-0; slide1–4.mp4 di r2.dev) — TIDAK ADA yang teramati berputar di browser; TIDAK dibangun sebagai video; dicatat di §8A baris 7 + panel catatan di homepage.
- Literal "USD" di /pricing ("Prices in USD.") — di build ditulis deskriptif "Prices in US dollars." (keputusan Jo 26 Nov 2026).
- Deskripsi pendek 4 kartu peran tidak tercatat; item checklist Slack tidak tercatat; teks percakapan chat lengkap tidak tercatat; jawaban FAQ tidak tercatat (collapsed).
- 1 gambar tidak tersedia di tampilan pertama (atas, sekitar 942, 80) — tidak ada placeholder rusak yang tampak.
- H1 counts: 1/0/1/1/1/1 (index/pricing/about/blog/contact/careers — pricing TIDAK ADA H1).
- §8A counts: 10 baris (7V/2B/1X); sel Durasi/Easing terisi: 12.
