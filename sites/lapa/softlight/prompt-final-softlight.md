# PROMPT FINAL — Meridian Studio 85 (#736, Lapa, batch 148)

Replika 1:1 situs Meridian Studio 85 (https://meridianstudio85.example) — homepage (10 seksi) + /pricing live + 4 sub-halaman 404 Netlify identik. Tulis SEMUA copy dari spesifikasi `spesifikasi-softlight.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header (TIDAK sticky, ikut scroll): logo "Meridian Studio 85" kiri atas; nav "Product", "Pricing", "Company", "Docs"; tombol "Start free" dan "Book a demo".
- Hero: H1 "Your UI, reviewed by an engineer"; "Meridian Studio 85 reviews every UI change like a senior design engineer — using your design system, brand, and standards."; "Trusted by teams at"; tombol "Start free", "View pricing"; "No credit card required."
- "Reviews you can trust": "Every Slack alert includes a screenshot of the exact issue, and the issue itself, so you can see what the problem is before you dig into it."
- "Trusted by product teams at": logo "Aircall", "Gretel", "Hightouch", "Mango", "Merge", "Odeko", "Ramp", "The Browser Company" (ditampilkan sebagai "Arc"). TIDAK ADA copy testimoni.
- "Always improving, never guessing": seksi pinned 3 langkah — "1 Get precise reviews" ("Meridian Studio 85's reviews are precise and detailed — pointing to the exact issue, its cause, and how to fix it."), "2 Get the same reviews" ("Meridian Studio 85 stays consistent with your design system and brand — so you get the same quality of reviews, every time."), "3 Stay up to date" ("As your design system evolves, so does Meridian Studio 85 — so you can be confident it's always reviewing with the latest standards.").
- "Give every engineer the design taste of your best designer": "Your team ships faster — with no design debt." Panel berlabel product tour "Watch the product tour", "0:41 · 15 videos" (BUKAN video).
- "Try Meridian Studio 85 with your team": "Get started today and see how Meridian Studio 85 can help your team ship better UI, faster." Tombol "Start free" dan "Book a demo".
- "Designed to stay out of your way": "Meridian Studio 85 is designed to fit into your workflow — not the other way around."; "Works in your browser, and your Slack, GitHub, and CI — so you can focus on building great products."
- "Onboard your team and standards": 3 langkah — "1 Set up your workflow" ("Connect Meridian Studio 85 to Slack, GitHub, and CI in minutes."), "2 Set up your standards" ("Connect your design system and brand guidelines — or use our templates."), "3 Invite your team" ("Invite your team to Meridian Studio 85 and start reviewing UI changes together.").
- "Installs in seconds": "Meridian Studio 85 installs in seconds — no setup, no configuration, no maintenance." Tombol "Install the GitHub app" dan "Read the docs".
- CTA akhir: "Your UI, reviewed by an engineer" (level 2) — "Ready to try Meridian Studio 85 with your team? Start free today." Tombol "Start free" dan "Book a demo".
- Footer: "Meridian Studio 85", "Your autonomous design engineer"; kolom Product ("Pricing", "GitHub App", "Slack App", "Changelog"), Company ("About", "Blog", "Careers", "Contact"), Social ("X", "LinkedIn"), Legal ("Terms", "Privacy"). TIDAK ADA copyright line.

## SUB-HALAMAN
- pricing.html: H1 "Pricing". H2 "Credits only go to real work. Meridian Studio 85 uses them when it reviews a UI PR or checks your live product." "Standard" — "$1 per credit", "Unlimited reviews for one flat price."; "Enterprise" — "Custom", "Custom pricing and dedicated support for larger teams." Copy: "Meridian Studio 85 only charges for real work. Credits go to reviews and live checks — never to setup, onboarding, or unused seats." Tombol: "Talk to sales", Standard "Start free", Enterprise "Contact sales", "Read the docs". Header sama seperti homepage.
- about.html, blog.html, contact.html, careers.html: SEMUA 404 Netlify identik. H1 "Page not found". Teks persis: "Looks like you’ve followed a broken link or entered a URL that doesn’t exist on this site."; "If this is your site, and you weren’t expecting a 404 for this path, please visit Netlify’s ‘page not found’ support guide for troubleshooting tips." Link: "‘page not found’ support guide". TIDAK ADA header, footer, cookie dialog, loader, atau video.

## ATURAN
- 0 video, 0 gambar, 0 inline script. Product tour dibangun sebagai panel berlabel.
- JANGAN mengarang testimoni (tidak ada copy testimoni di laporan) atau teks apa pun.
- Header TIDAK sticky. TIDAK ADA cookie dialog. TIDAK ADA loader.
- BEDA VERSI: HTML mentah terminal punya H1 berbeda ("Your autonomous design engineer") — build mengikuti observasi browser; perbedaan dicatat di spesifikasi §12.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 fade-in | tidak tercatat (fade teramati di browser; durasi spesifik tidak ada di CSS) | tidak tercatat | BELUM terverifikasi |
| 2 | Pinned "Always improving" (3 langkah) | tidak tercatat (gerakan scroll teramati di browser; durasi tidak tercatat di CSS) | tidak tercatat | BELUM terverifikasi |
| 3 | Pinned/tabbed "Onboard your team" | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Product-tour thumbnail (video) | 0 <video> di HTML mentah; durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 5 | Header (tidak sticky) | tidak tercatat (header teramati tidak sticky di browser; 5 aturan position sticky/fixed ada di CSS tanpa pemetaan elemen pasti) | tidak tercatat | BELUM terverifikasi |
| 6 | Tombol/hover | transition background .3s ease ada di CSS | ease | terverifikasi |
| 7 | Loader | 0 "loader" di HTML mentah | tidak tercatat | tidak terverifikasi |
| 8 | Cookie dialog | 0 "cookie" di HTML mentah | tidak tercatat | tidak terverifikasi |
| 9 | Animasi keyframe (lsBeep/lsScan/hw-spin) | lsBeep 1.3s; lsScan 2.6s; hw-spin 1s | cubic-bezier(.2,.6,.3,1); ease-in-out; linear | terverifikasi |
| 10 | Section reveal (clip-path) | transition clip-path .48s / .66s ada di CSS | cubic-bezier(.4,0,.2,1) | terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudio85.example — dicek terminal 28 Nov 2026, homepage 390.923 byte, CSS inline 9 style block, total 162.022 karakter (tanpa file CSS eksternal).
- Font: 'GT Super Display' (display, Georgia serif fallback) + 'Relay Switzer' ('Helvetica Neue', Arial, sans-serif) + Inter / 'Inter Tight' (system-ui, sans-serif).
- Warna token: #161514 (teks utama), #F2547D (aksen), #F4F1EB (latar krem), #EFECE6, #3A3328, #FAF9F6.
- Durasi & easing: transition background .3s ease; transition background-color .15s ease; transition clip-path .48s / .66s cubic-bezier(.4,0,.2,1); lsBeep 1.3s cubic-bezier(.2,.6,.3,1) infinite; lsPing 1.3s cubic-bezier(0,0,.2,1) infinite; lsScan 2.6s ease-in-out infinite; lsShim 1.8s linear infinite; lsAdd .5s cubic-bezier(.2,.8,.2,1); lsRing 1.6s ease-out infinite; hw-pop .45s cubic-bezier(.2,1.5,.4,1) .18s both; hw-shim 2.2s linear infinite; hw-spin 1s linear infinite; pxTl var(--len,7s) linear infinite; pxTabKnob 6s infinite. Easing tersering: ease (73×), cubic-bezier(.2,.7,.2,1) (16×), cubic-bezier(.3,.7,.2,1) (15×).
- Keyframes: hw-dot, hw-pop, hw-shim, hw-spin, lsAdd, lsBeep, lsIn, lsPing, lsRing, lsScan, lsShim, pxCaret, pxNod1, pxNod2, pxShim, pxSpin, pxSubE2, pxSubMo, pxTabKnob, pxTabTap, pxTl, pxToast.
- Layout & mobile: breakpoint max-width 960px / 760px / 560px / 700px; container max-width 1120px. Radius tersering: 50% (46×), 8px, 10px, 4px. Ukuran teks tersering: 12px, 13px, 12.5px, 14px. prefers-reduced-motion: 12 aturan.
- H1 di HTML mentah: 1× — "Your autonomous design engineer". Teks "Your UI, reviewed by an engineer" TIDAK ADA (0×) di HTML mentah; nav HTML mentah berbeda ("Security", "Sign in", "Contact sales"). Build mengikuti observasi browser.
- 0 <video> di HTML mentah. 0 "loader" di HTML mentah. 0 "cookie" di HTML mentah.
- Meta description: "Meridian Studio 85 finds design issues in production and your PRs, builds fixes, and QAs every edge case until they're ready to merge."
- Folder /tmp/softlight-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
