# SPESIFIKASI REPLIKA — Meridian Studio 85 (#736, Lapa, batch 148)

## 1. IDENTITAS
- Situs: Meridian Studio 85 — https://meridianstudio85.example
- Nomor: #736 (fase 2 Lapa)
- Folder: `lapa/Meridian Studio 85/`
- Judul tab homepage: "Meridian Studio 85 · Your autonomous design engineer"
- Meta description (terminal): "Meridian Studio 85 finds design issues in production and your PRs, builds fixes, and QAs every edge case until they're ready to merge."

## 2. RINGKASAN
Meridian Studio 85 adalah "autonomous design engineer": mereview setiap perubahan UI seperti senior design engineer, memakai design system, brand, dan standar tim. Homepage: hero, "Reviews you can trust", logo pelanggan, dua seksi pinned (langkah review + onboarding), product-tour thumbnail, "Installs in seconds", CTA akhir, footer tanpa copyright. /pricing LIVE (Standard $1 per credit, Enterprise Custom); /about, /blog, /contact, /careers semuanya 404 Netlify yang identik.

## 3. STRUKTUR NAVIGASI
- Header: logo "Meridian Studio 85" (dengan mark) kiri atas; nav "Product", "Pricing", "Company", "Docs"; tombol "Start free" dan "Book a demo".
- Header TIDAK sticky/fixed: terlihat di atas halaman tapi tidak terlihat di screenshot scroll mana pun; ikut scroll bersama halaman.
- Footer: "Meridian Studio 85", "Your autonomous design engineer"; kolom Product ("Pricing", "GitHub App", "Slack App", "Changelog"), Company ("About", "Blog", "Careers", "Contact"), Social ("X", "LinkedIn"), Legal ("Terms", "Privacy"). TIDAK ADA copyright line di footer.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #161514 (teks utama), #F2547D (aksen pink), #F4F1EB (latar krem), #EFECE6, #3A3328, #FAF9F6.
- Font (terminal): 'GT Super Display' (display, Georgia serif fallback), 'Relay Switzer' ('Helvetica Neue', Arial, sans-serif), Inter / 'Inter Tight' (system-ui, sans-serif).
- Ukuran teks tersering (terminal): 12px, 13px, 12.5px, 14px. Radius tersering: 50% (46×), 8px, 10px, 4px. Breakpoint: max-width 960px, 760px, 560px, 700px; container max-width 1120px.

## 5. URUTAN SECTION HOMEPAGE
1. Hero — H1 "Your UI, reviewed by an engineer"; "Meridian Studio 85 reviews every UI change like a senior design engineer — using your design system, brand, and standards."; "Trusted by teams at"; tombol "Start free", "View pricing"; "No credit card required."
2. "Reviews you can trust" — "Every Slack alert includes a screenshot of the exact issue, and the issue itself, so you can see what the problem is before you dig into it."
3. "Trusted by product teams at" — logo "Aircall", "Gretel", "Hightouch", "Mango", "Merge", "Odeko", "Ramp", "The Browser Company" (ditampilkan sebagai "Arc"). TIDAK ADA copy testimoni di seksi ini.
4. "Always improving, never guessing" — seksi pinned yang maju lewat 3 langkah selama scroll: "1 Get precise reviews", "2 Get the same reviews", "3 Stay up to date". Copy: "Meridian Studio 85's reviews are precise and detailed — pointing to the exact issue, its cause, and how to fix it."; "Meridian Studio 85 stays consistent with your design system and brand — so you get the same quality of reviews, every time."; "As your design system evolves, so does Meridian Studio 85 — so you can be confident it's always reviewing with the latest standards."
5. "Give every engineer the design taste of your best designer" — "Your team ships faster — with no design debt." Thumbnail product tour di sini ("Watch the product tour", "0:41 · 15 videos").
6. "Try Meridian Studio 85 with your team" — "Get started today and see how Meridian Studio 85 can help your team ship better UI, faster." Tombol "Start free" dan "Book a demo".
7. "Designed to stay out of your way" — "Meridian Studio 85 is designed to fit into your workflow — not the other way around."; "Works in your browser, and your Slack, GitHub, and CI — so you can focus on building great products."
8. "Onboard your team and standards" — seksi pinned/tabbed: "1 Set up your workflow", "2 Set up your standards", "3 Invite your team". Copy: "Connect Meridian Studio 85 to Slack, GitHub, and CI in minutes."; "Connect your design system and brand guidelines — or use our templates."; "Invite your team to Meridian Studio 85 and start reviewing UI changes together."
9. "Installs in seconds" — "Meridian Studio 85 installs in seconds — no setup, no configuration, no maintenance." Tombol "Install the GitHub app" dan "Read the docs".
10. CTA akhir — "Your UI, reviewed by an engineer" (level 2 pada kemunculan kedua) — "Ready to try Meridian Studio 85 with your team? Start free today." Tombol "Start free" dan "Book a demo".

## 6. HARGA & STATISTIK
- Homepage: TIDAK ADA harga; tidak ada angka harga atau mata uang.
- /pricing: "Standard" — "$1 per credit" + "Unlimited reviews for one flat price."; "Enterprise" — "Custom" + "Custom pricing and dedicated support for larger teams." Copy pendukung: "Meridian Studio 85 only charges for real work. Credits go to reviews and live checks — never to setup, onboarding, or unused seats."
- TIDAK ADA statistik numerik lain di homepage.

## 7. DETAIL HOMEPAGE
- Hero: H1 "Your UI, reviewed by an engineer". Saat load pertama, heading hero tampak redup lalu tampil terang penuh di view berikutnya — terlihat seperti fade-in, bukan loader.
- Video: TIDAK ADA video yang diputar. Thumbnail/preview di seksi 5, berlabel "Watch the product tour", tombol play, "0:41 · 15 videos" — dibangun sebagai panel berlabel, bukan video.
- Loader: TIDAK ADA loader atau spinner. Halaman langsung tampil ke hero.
- Cookie dialog: TIDAK ADA di homepage.
- Satu HTML image dilaporkan unavailable di viewport "Installs in seconds" (posisi tidak terukur, "loading or decoding failed"); semua screenshot lain 0 unavailable image.
- Reload: halaman kembali ke posisi scroll yang sama (area "Installs in seconds" / footer), konten sama; tidak ada cookie dialog, loader, atau error.
- Tombol/link homepage: "Start free", "View pricing", "Book a demo", "Watch the product tour", "Install the GitHub app", "Read the docs", footer "Pricing", "GitHub App", "Slack App", "Changelog", "About", "Blog", "Careers", "Contact", "Terms", "Privacy", "X", "LinkedIn".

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

## 8. KOMPONEN & INTERAKSI
- Seksi pinned (4 dan 8): maju lewat langkah saat scroll — dibangun sebagai seksi dengan 3 langkah berurutan, tanpa klaim durasi.
- Product-tour thumbnail: panel berlabel "Watch the product tour" + "0:41 · 15 videos", tombol play sebagai teks.
- Tombol: "Start free", "Book a demo", "View pricing", "Install the GitHub app", "Read the docs", "Talk to sales", "Contact sales".

## 9. SUBPAGE
- /pricing — https://meridianstudio85.example (redirect trailing slash dari /pricing). Judul tab "Pricing · Meridian Studio 85". H1 "Pricing". H2 "Credits only go to real work. Meridian Studio 85 uses them when it reviews a UI PR or checks your live product." Harga dan copy sesuai §6. Tombol: header "Start free" dan "Book a demo"; "Talk to sales"; Standard "Start free"; Enterprise "Contact sales"; "Read the docs". TIDAK ADA cookie dialog, loader, video, 404.
- /about, /blog, /contact, /careers — SEMUANYA 404 Netlify identik, tanpa redirect, tanpa trailing slash. Judul tab "Page not found". H1 "Page not found". Teks persis: "Looks like you’ve followed a broken link or entered a URL that doesn’t exist on this site."; "If this is your site, and you weren’t expecting a 404 for this path, please visit Netlify’s ‘page not found’ support guide for troubleshooting tips." Satu-satunya link: "‘page not found’ support guide". TIDAK ADA header, footer, cookie dialog, loader, atau video situs.

## 10. FOOTER
- Lihat §3. "Meridian Studio 85", "Your autonomous design engineer"; kolom Product / Company / Social / Legal sesuai §3. TIDAK ADA copyright line.

## 11. ALUR PENGGUNA
- Hero → Reviews you can trust → logo pelanggan → Always improving → design taste (tour) → Try with team → stay out of your way → Onboard → Installs in seconds → CTA akhir → footer.
- Nav "Pricing" → /pricing/ (live). Nav "Company" → About/Blog/Careers/Contact (semuanya 404 Netlify).

## 12. YANG BELUM PASTI
- BEDA VERSI HTML MENTAH vs BROWSER: homepage yang di-download terminal (390.923 byte) punya H1 "Your autonomous design engineer" dan paragraf hero "Meridian Studio 85 finds design issues in production and your PRs, builds fixes, and QAs every edge case until they're ready to merge." — teks "Your UI, reviewed by an engineer" dan "Meridian Studio 85 reviews every UI change like a senior design engineer" TIDAK ADA (0×) di HTML mentah. Nav di HTML mentah juga berbeda ("Security", "Sign in", "Contact sales"). Build mengikuti observasi browser; perbedaan ini dicatat untuk verifikasi Moy.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (3V/4B/3X); sel Durasi/Easing terisi: 10.
- TIDAK ADA harga di homepage; satu-satunya harga adalah "$1 per credit" di /pricing (ditulis apa adanya, "$" tanpa kode mata uang).
- Satu image unavailable di viewport "Installs in seconds" — posisi tidak terukur, tidak dibangun sebagai gambar rusak.
