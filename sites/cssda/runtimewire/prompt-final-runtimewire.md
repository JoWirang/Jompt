# Prompt Final — Halcyon Co West (batch 244, #1218)

Situs: https://halcyoncowest.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://halcyoncowest.example — judul "Halcyon Co West: Breaking tech news. Before everyone else.".
- Tidak ada banner cookie, modal, pop-up, dinding sign-in, atau pemeriksaan bot yang SEEN; header memuat "SIGN IN".
- Header + nav + banner giveaway hitam fixed di atas: "Extended through Nov. 30: Win an NVIDIA DGX Spark" + "Enter free"; bar "The Daily Briefing" (email, "SUBSCRIBE", "or", "USE GOOGLE") ikut ter-scroll.
- H1: "HoneyBook names Fiverr and Artlist veteran Amit Ashkenazi as CFO" (SEEN); "Published 12 minutes ago • 3 min read".
- H2 "Archive95 preserves 268,205 early web pages and media from 37 sources"; H2 "Editor's picks"; H3 "INVESTIGATIONS" + enam H4; H3 "Stories" + "No Stories were published in the last 24 hours."; H4 "LEADING ALL OF Halcyon Co West" + "READING STREAK"; H2 "Found something worth covering?"; H4 "LATEST FUNDINGS" / "AI INFRA STATUS" / "FUNDING HEATMAP"; H2 "Join Halcyon Co West — it's free."; H2 "Halcyon Co West Pro" + H3 "Put Halcyon Co West to work."; H2 "LATEST TECH FUNDINGS"; H2 "AI INFRA STATUS" (kedua); H2 "MORE TECH NEWS FROM OUR NETWORK".
- Harga: "$12/month. Cancel anytime." (listing-only, Halcyon Co West Pro). Jumlah pendanaan BUKAN harga. Leaderboard BUKAN testimoni.
- Footer: hello@halcyoncowest.example, hello@halcyoncowest.example, hello@halcyoncowest.example; "© 2026 Halcyon Co West, Inc. All rights reserved."; "Breaking tech news. Before everyone else."
- Video/iframe: 0 video, 0 iframe.
- /pricing, /blog: halaman 404 TANPA H1 (ASCII "404" + "THE PAGE YOU ARE LOOKING FOR DOESN'T EXIST OR HAS BEEN MOVED." + "RETURN TO THE MAINFRAME"). /about: H1 "Original reporting on the systems reshaping technology." /contact: H1 "Get in touch". /careers: H1 "Help us cover the founders the press keeps missing."

## Struktur halaman
- `index.html` — beranda (header + nav + banner giveaway fixed + bar briefing + featured H1 + Archive95 + Editor's picks + Investigations + Stories/leaderboard + LIVE panel + "Found something worth covering?" + fundings + join + Pro + app + latest fundings + network + footer).
- `pricing.html` — halaman 404 (tanpa H1; ASCII "404" + teks + "RETURN TO THE MAINFRAME").
- `about.html` — halaman ABOUT (H1 "Original reporting on the systems reshaping technology." + breadcrumb + tab + iklan Carbon + ringkasan + pendiri Ryan Merket).
- `blog.html` — halaman 404 (sama seperti /pricing).
- `contact.html` — halaman CONTACT (H1 "Get in touch" + tab "WORK WITH US" + lokasi + "Email is the fastest way in, and a human decides on corrections." + "News tips & story ideas" / "Corrections" → hello@halcyoncowest.example).
- `careers.html` — halaman CAREERS (H1 "Help us cover the founders the press keeps missing." + tab "WORK WITH US" + peran "ROLE 01 · CONTRACT" — "Startup News Writer").
- `style.css` — gaya (header fixed; banner giveaway hitam; tema terang).
- `script.js` — catatan.

## Homepage
- Header fixed + nav + banner giveaway + bar briefing + featured (H1 + ringkasan + meta + panel foto) + Archive95 (H2) + Editor's picks (H2 + panel catatan: sepuluh judul tidak dinamai di observasi) + Investigations (H3 + enam H4) + Stories (H3 + "No Stories..." + H4 leaderboard + 5 nama + panel catatan + H4 "READING STREAK") + LIVE (H2 + panel video berlabel) + "Found something worth covering?" (H2) + fundings (H4 ×3 + panel catatan jumlah pendanaan bukan harga) + join (H2) + Pro (H2 + H3 + harga "$12/month. Cancel anytime." + penawaran + panel catatan listing-only) + app (H2 + "Listen when you're too busy to read.") + latest fundings/network (H2 ×3 + panel catatan heading duplikat listing-only) + footer (H2 + H3 + H4 ×5 + tagline + lokasi + tiga email + ©).
- Ringkasan: Halcyon Co West adalah publikasi startup dan teknologi independen — dibangun sebagai ringkasan ("Ringkasan laporan: ...").

## Sub-halaman
- /pricing, /blog: masing-masing halaman 404 yang sama (tanpa H1; ASCII "404" + teks + "RETURN TO THE MAINFRAME" + panel catatan).
- /about: H1 + breadcrumb "PUBLICATION / ABOUT" + tab ×5 + iklan Carbon "NVIDIA L4 GPUs. 5-second cold starts. Scale to zero when idle." + ringkasan + "Founded by Ryan Merket." (panel catatan listing-only) + "Bootstrapped and founder-funded."
- /contact: "WORK WITH US" + tab ×6 + H1 "Get in touch" + "AUSTIN, TEXAS · SAN FRANCISCO, CALIFORNIA" + ringkasan + "Email is the fastest way in, and a human decides on corrections." + "News tips & story ideas" / "Corrections" → hello@halcyoncowest.example.
- /careers: "WORK WITH US" + tab ×6 (Careers disorot) + H1 + ringkasan + "ROLE 01 · CONTRACT" + "Startup News Writer" + "What you'll cover" (seed dan Series A).

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar: 18 `<img>` mentah.
- Gerakan: tidak ada gerakan yang dapat diverifikasi dari still — tidak ada durasi.
- Area kosong: ruang putih kosong besar di bawah "Stories", area funding/heatmap, dan bagian Pro; tidak ada pesan error.

## Warna dan tipografi (terukur dari terminal)
- Font: Inter (sans), Newsreader (serif editorial), JetBrains Mono, Georgia serif.
- Warna: --color-bg #0a0a0f; --color-text #0a0a0f; --color-accent #f97316; --color-line #e5e5ea; --color-panel #f5f5f7; --color-muted #55555e.
- Kelas durasi Tailwind: 100/150/200/300/500/700/1000.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header tetap di atas (fixed) | tidak tercatat (header fixed teramati di browser; tidak ada aturan position khusus header yang teridentifikasi di CSS — hanya utilitas .sticky/.fixed Tailwind) | tidak tercatat | Belum terverifikasi |
| 2 | Ticker (60 detik) | 60 detik (ticker 60s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 3 | Cincin Pro (pro-ring-spin) | 6 detik (pro-ring-spin 6s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 4 | Kursor berkedip (caret-blink) | 1,25 detik (caret-blink 1.25s ease-out infinite, terverifikasi di CSS) | ease-out | Terverifikasi |
| 5 | Animasi masuk cerita (rw-river-pop) | 0,26 detik (rw-river-pop .26s ease-out both, terverifikasi di CSS) | ease-out | Terverifikasi |
| 6 | Animasi cerita baru (rw-river-fresh) | 0,48 detik (rw-river-fresh .48s cubic-bezier(.2,.8,.2,1) both, terverifikasi di CSS) | cubic-bezier(.2, .8, .2, 1) | Terverifikasi |
| 7 | Transisi umum (border-color) | 0,15 detik (transition border-color .15s, terverifikasi di CSS) | ease (default, tidak tertulis eksplisit) | Terverifikasi |
| 8 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | ADA (12 penyebutan di CSS) | tidak berlaku (animasi hanya saat motion diizinkan) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 16/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyoncowest.example — dicek terminal 29 Nov 2026, homepage 176.539 byte, CSS 1 file (index-DftvMA-S.css, 393.108 karakter) + 1 blok inline `<style>` (2.317 karakter), total 395.425 karakter.
- Font: Inter (sans), Newsreader (serif editorial), JetBrains Mono, Georgia serif.
- Warna token: --color-bg #0a0a0f; --color-text #0a0a0f; --color-accent #f97316; --color-line #e5e5ea; --color-panel #f5f5f7; --color-muted #55555e.
- Elemen utama: H1 mentah ×1 ("Halcyon Co West", teks logo) vs browser H1 HoneyBook CFO (di-render JS); video mentah 0; iframe mentah 0; img mentah 18; "Halcyon Co West LIVE" TIDAK ADA di HTML mentah; harga Pro "$12/month" TIDAK ADA di HTML mentah.
- Durasi & easing: rw-river-pop .26s ease-out; rw-river-fresh .48s cubic-bezier(.2,.8,.2,1); rw-badge-stamp .52s cubic-bezier(.2,.9,.3,1.2) .12s; pro-rise .7s cubic-bezier(.2,.8,.2,1); caret-blink 1.25s ease-out infinite; rw-caret-blink 1.1s step-end infinite; pulse-dot 1.6s ease-in-out infinite; ticker 60s linear infinite; pro-ring-spin 6s linear infinite; nfo-flicker 6s steps(40,end) infinite; xp-frame-ping 2.6s ease-out infinite; xp-badge-shimmer 2.8s ease-in-out infinite; lc-ping 1.6s cubic-bezier(0,0,.2,1) infinite; lc-rise .26s cubic-bezier(.2,.8,.2,1); quick-summary-open .42s cubic-bezier(.16,1,.3,1); quick-summary-spin .28s linear infinite; rw-river-tick 5s linear; accordion-down/up .2s ease-out; enter/exit .15s ease; transisi border-color .15s, grid-template-rows .36s cubic-bezier(.22,1,.36,1), opacity .1s/.3s/.6s ease-out, transform .24s ease.
- Layout & mobile: hanya utilitas .fixed/.sticky Tailwind (tidak ada aturan position khusus header yang teridentifikasi); prefers-reduced-motion ADA (12 penyebutan di CSS).
- Yang BELUM TERAMATI: aturan position khusus header di CSS; durasi elemen lain yang tidak tercakup di §8A.
