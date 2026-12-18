# PROMPT FINAL — Bramble Labs 47 (#843, Lapa, batch 169)

Replika 1:1 homepage Bramble Labs 47 (https://bramblelabs47.example) + 5 sub-halaman (/about, /contact, /careers live; /pricing → /contact/sales; /blog → /stories), dari laporan inspeksi visual batch 169 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. H1 browser "The Enterprise software factory." — H1 di HTML mentah "The Enterprise software factory" tanpa titik dicatat di §12, build mengikuti browser. JANGAN membangun &lt;video&gt; (video hero kosong 00:00; 2 video di /about "Unable to play media."). JANGAN menulis ulang teks testimoni (atribusi saja + panel "quote text not verified").

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabs47.example — dicek terminal 28 Nov 2026, homepage 317.064 byte, CSS 3 file, total 183.810 karakter.
- Font: ABC Diatype, ABC Diatype Mono, Martina Plantijn (serif, H1); file woff2 ABCDiatype-Regular / Martina-Plantijn-Light.
- Warna token: teks gelap #0a0e19; hitam/putih/abu-abu dominan; aksen merah #fb2c36 (token red-500), hijau #00a544.
- Durasi & easing: logo marquee 25s linear infinite (×2); onaLogoRotate 6s cubic-bezier(.4,0,.2,1) infinite; fade-in / scale-in 0.2s ease-out; swiper-preloader-spin 1s linear infinite; transition transform 0.675s cubic-bezier(.19,1,.22,1) (tersering), opacity 0.25s / 0.3s linear; duration classes 150/200/250/300/500ms; easing tersering cubic-bezier(.19,1,.22,1).
- Layout & mobile: H1 2rem (mobile) / 2.75rem (md) / 3.5rem (lg) / 4rem (xl), Martina Plantijn weight 300, line-height 1.05, letter-spacing -0.02em; font-size tersering 1rem, .875rem, 1.125rem; radius tersering .5rem, 50%; breakpoint min-width 768 (50 aturan), 1024.
- H1 di HTML mentah: "The Enterprise<br/>software factory" (tanpa titik) — BERBEDA dengan H1 browser. 2 &lt;video&gt;; 34 &lt;img&gt;; 1 iframe; 0 "USD"; 6 "cookie".
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih bersih, teks gelap, aksen merah. Font ABC Diatype untuk UI, Martina Plantijn untuk H1.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Bramble Labs 47 homepage (bramblelabs47.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header: logo "Bramble Labs 47"; links "Platform", "Use cases", "About", "Blog", "Contact"; buttons "Book a demo", "Contact sales". Dark pill "Bramble Labs 47 is now part of OpenAI" near the bottom centre of every page.
- Hero: H1 "The Enterprise software factory."; sub "Run background agents"; video panel labelled "Video panel (video not built)" with "00:00 / 00:00 — Play, Playback speed 1x, Unmute, Fullscreen" + note panel "Note: the hero video area was a large blank white area; its controls showed '00:00 / 00:00' with no playback observed."
- "Put your agents to work across the Enterprise" — customer logos in text: JPMorgan Chase, BNY, Verizon, Capital One, Goldman Sachs, LPL Financial; "Code modernization" card as a labelled panel: "The 'Code modernization' card showed a grey blank box, 559 × 372 px, with only its alt text — reported unavailable." + note panel "Note: there were large white gaps between sections; after the single reload, six small images were still pending at capture."
- "What customers can achieve with Bramble Labs 47" — testimonial card: attribution "Top 100 global company" + note panel "quote text not verified" + note "Note: the main testimonial gave no personal name — only the attribution 'Top 100 global company'."
- "Bramble Labs 47 Summit '26 — the first ever developer conference for the Enterprise software factory" — "Summit speakers named: Alistair Gray, Joey Wang, Nikhil Ramakrishnan, Lawrence Jones."
- "Enterprise-ready for everything that matters".
- "Read the latest from Bramble Labs 47": "Bramble Labs 47 is joining OpenAI"; "Introducing Veto: Code quality, guaranteed."; "How to ship faster with Bramble Labs 47".
- "Make every Enterprise a tech company".
- Footer: "©2026 Bramble Labs 47"; columns Platform, Use cases, Compare Bramble Labs 47, Resources, Company; "Ask AI about Bramble Labs 47".
- Cookie banner bottom right, present throughout, never dismissed: "Cookies are used to enhance the user experience. Cookie policy" with buttons "Customise" and "Accept" + note panel "Note: cookie banner present throughout, bottom right, never dismissed. Text summarised from the report."

SUB-PAGES:
- pricing.html — /pricing redirects to /contact/sales. Title "Contact sales · Bramble Labs 47". H1 "Talk to us". H2s "Talk to our sales team", "How can we help?", "Just ask Bramble Labs 47." Note panel: "Note: /pricing redirects to /contact/sales — there is no pricing page and no prices were shown." Sales form (fields "Full name", "Work email", "Company", "What would you like to achieve with Bramble Labs 47?", button "Book a demo").
- about.html — Title "About Bramble Labs 47". H1 "Make every Enterprise a tech company". H2 "Our operating principles are" + note panel "Note: operating principles text was not recorded in the report." H2 "Leadership team" — 48 first names only: Timo, Alex, Amjad, Anastasia, Anthony, Benjamin, Bojan, Brenden, Christopher, Daniel, Dev, Evan, Isaac, Jean-Luc, Jee, Jeremy, Jordan, Juri, Karolis, Karlis, Kevin, Kiran, Kristaps, Leo, Lida, Matt, Max, Michal, Mikey, Miles, Nathan, Nikhil, Philip, Pri, Rasmus, Renee, Robert, Scott, Sebastian, Shubham, Siddhant, Sophie, Stefan, Tanmay, Vaida, Varun, Yi, Zied. Note panel "Note: leadership shown by first name only in the report; surnames and roles were not recorded." Video panel "Unable to play media." + note panel "Note: two videos on the page were marked 'Unable to play media.' and disabled; the hero still image of people walking rendered (as a labelled panel)."
- blog.html — /blog redirects to /stories. Title "AI software engineers for enterprise · Bramble Labs 47". H1 "Blog". Note panel "Note: /blog redirects to /stories." H2 "Bramble Labs 47 is joining OpenAI" — "June 11, 2026" + labelled panel "Story image panel (image not built)" with text "The featured 'Bramble Labs 47 is joining OpenAI' card showed a blank white image area (image unavailable)." H2 "Introducing Veto — the first AI QA agent for code changes" — "June 11, 2026" + labelled panel "The 'Introducing Veto' card showed a blank white image area (image unavailable)." H2 "Bramble Labs 47 Automations: AI code review on autopilot" — "June 11, 2026". H2s "Most popular", "More recent highlights from Bramble Labs 47", "Helpful resources". Note panel "Note: four images were unavailable on this page, including two large 556 × 313 px cards."
- contact.html — Title "Contact Bramble Labs 47 · Bramble Labs 47". H1 "How can we help?" H2 "Just ask Bramble Labs 47." Two cards: "Sales" — "Talk to our sales team"; "Docs" — "Visit our help center". Note panel "Note: no form was visible at the top — only the two cards. Large blank areas above and below the heading."
- careers.html — Title "Careers at Bramble Labs 47 · Bramble Labs 47". H1 "Careers at Bramble Labs 47". Jobs area: "Loading job opportunities..." + small blue spinner + note panel "Note: the jobs area showed only 'Loading job opportunities...' with a small blue spinner; no job listings were visible at capture, and the rest of the page was a large blank grey area."

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b169-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero video kosong | area video hero putih kosong, kontrol 00:00/00:00, tidak ada playback (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Logo marquee | 25s (terukur di CSS) | linear infinite | terverifikasi |
| 3 | Bramble Labs 47 logo rotate | 6s (terukur di CSS) | cubic-bezier(.4,0,.2,1) infinite | terverifikasi |
| 4 | Fade-in / scale-in | 0.2s (terukur di CSS) | ease-out | terverifikasi |
| 5 | Swiper preloader spin | 1s (terukur di CSS) | linear infinite | terverifikasi |
| 6 | Transform transitions | 0.675s (terukur di CSS) | cubic-bezier(.19,1,.22,1) | terverifikasi |
| 7 | Spinner /careers | "Loading job opportunities..." + spinner biru kecil (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Video /about tidak bisa diputar | 2 video "Unable to play media." dan disabled (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Gambar unavailable | kotak abu-abu 559×372 (Code modernization); 4 gambar unavailable di /blog termasuk 2 kartu 556×313 (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Tidak ada animasi bergerak | tidak ada animasi bergerak tertangkap di tampilan statis; video hero tetap 00:00 (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 15. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
