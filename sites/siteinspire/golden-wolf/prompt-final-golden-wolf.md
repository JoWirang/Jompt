# PROMPT FINAL — Harbor Craft 82 (#871, SiteInspire, batch 175)

Replika 1:1 homepage Harbor Craft 82 (https://harborcraft82.example) + 5 sub-halaman (/pricing dan /blog 404; /about H1 "AWARD WINNING CREATIVE AGENCY SINCE 2013"; /contact H1 "HOLLER AT US!"; /careers H1 "JOIN THE PACK"), dari laporan inspeksi visual batch 175 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Tidak ada testimoni di situs ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://harborcraft82.example — dicek terminal 28 Nov 2026, homepage 170.139 byte, CSS 1 file 63.191 karakter; inline &lt;style&gt; 790 karakter.
- Font: fontGrotesk (var(--font-grotesk)); warna #000, #fff, aksen #e6ff00.
- Durasi & easing: default transition .15s cubic-bezier(.4,0,.2,1); enter/exit .15s ease; accordion-down/up .2s ease-out; pulse 2s cubic-bezier(.4,0,.6,1) infinite; duration classes 200/300; easing tersering ease (17), ease-in-out (4), cubic-bezier(.4,0,.2,1) (2); prefers-reduced-motion 0.
- Layout & mobile: container max-w-7xl; grid md:grid-cols-2, md:grid-cols-3; breakpoint min-width 48rem (768px), 40rem (640px), 64rem (1024px), 80rem (1280px), 96rem (1536px); radius .25rem.
- H1 mentah: 2 H1 kosong (logo link dengan img alt "Harbor Craft 82" 162.5×53); 2 &lt;video&gt; mentah (browser tidak mencatat video di struktur, dicatat di §12 spec, TIDAK dibangun sebagai video); 98 &lt;img&gt;; 0 USD.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Hitam dominan di hero, teks putih/hitam; font fontGrotesk; aksen kuning-hijau #e6ff00 (tombol Accept).

## GENERATION PROMPT
Build a pixel-faithful static replica of the Harbor Craft 82 homepage (harborcraft82.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html, title "Harbor Craft 82"):
- Header: H1 logo link "Harbor Craft 82" + nav Work / Culture / Careers / About / Contact + "X · Instagram · YouTube · LinkedIn". Note panel: "Note: the H1 "Harbor Craft 82" is the logo link/image text in the page structure only; it was not visible as ordinary text."
- Hero (black): intro "Harbor Craft 82 is an award-winning animation and creative studio." + link "FIND OUT MORE" + note panel about the hero text not being legibly visible and the slow loading (0 of 8 images decoded, 7–8 pending on first load; tiles rendered on repeat loads).
- H2 "FEATURED PROJECTS" + 14 project tiles as H4s in order: "Loop Switch", "Jif", "Love, Death & Robots", "Dead By Daylight", "Dead Or Alive", "KDA", "The Loud House", "Hilda", "Sonic Prime", "Solar Opposites", "The Masked Singer", "Awwwards", "Stray", "The Secret World" + link "VIEW ALL PROJECTS". Tiles "Loop Switch", "Dead Or Alive", "KDA" carry "[Black blank tile on first capture — image loaded slowly.]".
- Footer: "Follow us on Instagram @harborcraft82" twice + note panel that the line repeats and motion was not verified + "LDN — 6 GREEN MEWS, 13-19 BEVENDEN STREET, LONDON, N1 6AS, UNITED KINGDOM" + "NYC — 122 RIVINGTON STREET, NEW YORK, NY 10002, UNITED STATES" + "hello@harborcraft82.example" + "+44 20 7253 6977" + "COPYRIGHT ©2026 Harbor Craft 82." + links "TERMS", "PRIVACY POLICY", "COOKIE POLICY" + "X · Instagram · YouTube · LinkedIn".
- Cookie banner on every page: "This website uses cookies to ensure you get the best experience." + "Privacy Policy" link + "Accept" button (yellow) + "Decline" button (circular, X icon) + note panel "Note: this cookie banner was present on every page and was NOT dismissed during the observation."

SUB-PAGES:
- pricing.html (empty title — the live page title is blank) — H1 "SOZ, WE COULDN'T FIND THAT PAGE" + H1 "Harbor Craft 82" (logo link, structure only) + "WE'VE LOOKED EVERYWHERE BUT IT'S JUST NOT THERE." + link "GO HOME" + note panel "Note: this is a 404 page — there is no pricing content here and no prices were seen anywhere on the site. The page title is blank/empty on the live site. The central 404 illustration area was black/blank at first capture." + header/footer/cookie banner as homepage.
- about.html (title "About • Harbor Craft 82") — H1 "AWARD WINNING CREATIVE AGENCY SINCE 2013" + H1 "Harbor Craft 82" (structure only) + note panel about the hero image being a black blank area at first capture + H2 "Overview" + "Harbor Craft 82 is an animation and design studio founded in 2013, with offices in London, Germany and New York, working in short-form content, 2D animation and other services, with a diverse team." + H2 "JOIN THE PACK" + H2 "GW By The Numbers" + stats "25 WOLVES", "75+ AWARDS", "400K+ SOCIAL MEDIA FOLLOWERS", "7.3+ BILLION GIPHY VIEWS" + note panel "Note: these figures are studio statistics from the page structure, not prices." + H2 "GW NEWS" + "News items were not recorded in the report for this page."
- blog.html (empty title) — identical 404 form to pricing.html, with note panel "Note: this is a 404 page, identical in form to /pricing — no blog listing or posts were seen. The page title is blank/empty on the live site. The central 404 illustration area was black/blank at first capture."
- contact.html (title "Contact • Harbor Craft 82") — H1 "HOLLER AT US!" + H1 "Harbor Craft 82" (structure only) + note panel "Note: the heading in the page structure reads "HOLLER AT US! Holler at us!". The second H1 "Harbor Craft 82" is the logo link in the page structure only; it was not visible as ordinary text. The "Holler at us!" image at the top and the London image were black blank areas at first capture; on a second load the London image (a Harbor Craft 82 statue) had rendered." + H2 "General enquiries" + "hello@harborcraft82.example" + "+44 20 7253 6977" + H2 "Careers + Freelance Enquiries" + "hello@harborcraft82.example" + H2 "Our Offices" + H3 "London" + "LDN — 6 GREEN MEWS, 13-19 BEVENDEN STREET, LONDON, N1 6AS, UNITED KINGDOM" + H3 "New York" + "NYC — 122 RIVINGTON STREET, NEW YORK, NY 10002, UNITED STATES" + H2 "Representation" + H3 "UK: Harbor Craft 82" + "hello@harborcraft82.example · +44 20 7253 6977" + H3 "FRANCE: EDDY" + "+33 1 55 35 99 19 · hello@harborcraft82.example" + H3 "USA: FREE AGENTS" + "+1 212-255-2252 · hello@harborcraft82.example" + H3 "CHINA: STINK FILMS SHANGHAI" + "+86 21 6047 7677 · hello@harborcraft82.example" + H3 "AUSTRALIA & NEW ZEALAND: SEDONA" + "+61 2 8379 1202 · hello@harborcraft82.example".
- careers.html (title "Careers • Harbor Craft 82") — H1 "JOIN THE PACK" + H1 "Harbor Craft 82" (structure only) + note panel "Note: the H1 is rendered as "J O I N  T H E  P A C K" with a smiley face as the "O". The second H1 "Harbor Craft 82" is the logo link in the page structure only; it was not visible as ordinary text. The careers hero was black at first capture; on repeat loads images rendered (18 decoded, 0 pending)." + "Harbor Craft 82 says it takes the best to be the best and invites applications for the next chapter of its story. Its philosophy is that great ideas can come from anyone rather than being director-led." + H2 "GREAT MINDS" + H2 "Opportunities" + H2 "SENIOR PRODUCER - LDN FULL TIME" + "hello@harborcraft82.example — speculative applications." + "hello@harborcraft82.example — internships." + note panel "Note: "SENIOR PRODUCER - LDN FULL TIME" was the only listed role seen at the top view; it also appears as an H3 inside a collapsed button in the page structure. No salary was recorded."

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b175-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero hitam + tile hitam saat first load | hero hitam, 0 dari 8 gambar decoded, 7–8 pending (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Tile proyek render ulang di repeat load | tile hitam lalu render di repeat load — /careers 18 decoded, 0 pending; /about 16 dari 17 decoded (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | /about hero hitam | hero image hitam saat first capture (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Transisi default Tailwind | .15s (terukur di CSS, --default-transition-duration) | cubic-bezier(.4,0,.2,1) (terukur di CSS, --default-transition-timing-function) | terverifikasi |
| 5 | Keyframes enter/exit | .15s (terukur di CSS) | ease | terverifikasi |
| 6 | Keyframes accordion-down/up | .2s (terukur di CSS) | ease-out | terverifikasi |
| 7 | Keyframes pulse | 2s (terukur di CSS) | cubic-bezier(.4,0,.6,1) infinite | terverifikasi |
| 8 | Duration classes 200/300 | .2s/.3s (terukur di CSS) | tidak tercatat | terverifikasi |
| 9 | Tidak ada gerakan teramati | tidak ada gerakan teramati di still screenshot (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Footer Instagram marquee | tidak tercatat (gerakan marquee tidak terverifikasi) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 12. H1 counts: 1/2/2/2/2/2 (index/pricing/about/blog/contact/careers).
