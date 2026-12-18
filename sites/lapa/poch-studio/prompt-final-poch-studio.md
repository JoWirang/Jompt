# PROMPT FINAL — Camber Design Two (#762, Lapa, batch 153)

Replika 1:1 homepage Camber Design Two (https://camberdesigntwo.example) + 5 sub-halaman, dari laporan inspeksi visual batch 153 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://camberdesigntwo.example — dicek terminal 28 Nov 2026, homepage 531.082 byte, CSS inline Framer 5 blok &lt;style&gt;, total 142.378 karakter. TIDAK ADA file CSS eksternal.
- Font: Inter, Lacquer, Season Mix Regular, Season Sans SemiBold, Fontdiner Swanky.
- Warna token: #ffa5c6 (pink), #fff6c6 (kuning pucat), #416afc (biru), #ececeb, #83fb89 (hijau).
- Durasi & easing: transition all .3s cubic-bezier(.44,0,.56,1) 0s; transition color .15s; input focused transition var(--framer-input-focused-transition). 0 @camberdesigntwo di CSS. Easing tersering: cubic-bezier(.44,0,.56,1) (3×), ease (1×).
- Breakpoint (Framer): 810px / 818px / 1200px. Radius tersering: 20px, 15px, 10px, 100%. Ukuran teks tersering: 15px, 17px, 50px, 25px, 35px, 40px, 32px.
- 23 elemen &lt;video&gt; di HTML mentah (loop, muted, playsInline; 1 autoplay) TIDAK terlihat diputar di browser; TIDAK dibangun sebagai video.
- 28 &lt;h1&gt; di HTML mentah vs 12 H1 teramati di browser (varian responsif tersembunyi); build mengikuti observasi browser.
- 0 &lt;iframe&gt; di HTML mentah (hero key visual adalah komponen Framer).
- Folder /tmp/poch-studio-cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih, playful, warna pink #ffa5c6 / kuning pucat #fff6c6 / biru #416afc / hijau #83fb89. Font Inter untuk body, Season Mix Regular / Lacquer untuk display. Radius 20px. Navigasi pill hitam mengambang di BAWAH (fixed bottom), BUKAN header atas.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Camber Design Two homepage (camberdesigntwo.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- NO top header. Fixed bottom-centre pill navigation (black pill): logo "Camber Design Two", links "Work", "Services", "Pricing", button "GET STARTED". The pill stays visible over the footer area.
- Hero: H1 "We are Camber Design Two, a design studio of few friends with endless () skills and ideas." Below it a black hero-visual panel (border-radius 20px, min-height 20rem) with a circular loading ring in the centre and a note: "Hero key visual — black area with a circular loading ring, as observed. No image or video was seen playing here." NO &lt;video&gt; tag, NO &lt;iframe&gt;.
- "projects" section (H2 "projects"): 5 projects, each H3 + description + tags + "See Full Case" link + note panel "Project visual — video element in raw HTML, not seen playing in the browser observation.":
  1. "Avant-Garde Territory: visual language for telling the story of Ural's Avant-garde architecture in a…" — "Avant-Garde Territory is a cultural project dedicated to preserving and promoting the Ural region's avant-garde architecture" — tags "Brand Identity", "Web Design", "Illustration".
  2. "Open Office: a friendly identity for the platform where businesses meet, share, and grow together" — "Open Office is a leading project for business tours, guest visits, and partner meetings." — tags "Brand Identity", "Illustration".
  3. "Trapeze: bold illustrative identity celebrating freedom and diversity at the party for all disco kin…" — "Trapeze is a party in Jerusalem run by local DJs." — tags "VFX&CGI", "3D Animation".
  4. "Crystal Car: record-breaking visuals for a car dealership — powered by VFX and a hint of magic" — "Crystal Car, a premium automotive dealership, commissioned a series of commercials enhanced with adv…" — tags "Web Design", "No-Code Development".
  5. "Modern Mayr Dilijan: website for Armenia's first Modern Mayr Medicine center, built entirely without…" — "Modern Mayr Dilijan is Armenia's first medical center specializing in Modern Mayr Medicine" — tag "Readymag".
  Truncated descriptions stay truncated ("…"); do NOT complete them.
- "services" section: H1 "We do everything you need to make your brand bloom." Two cards: "Branding" (H1) — "Logos are just the tip of the iceberg." — "We do:" ➊ Brand Identity, ➋ Logo Design, ➌ Brand Book, ➍ 2D/3D Illustration, ➎ Packaging, ➏ Naming & Copy; "Digital" (H1) — "Clear structure, strong visuals, no fluff." — "We do:" ➊ Web Design, ➋ Landing Pages, ➌ No-Code Dev, ➍ 3D & VFX, ➎ Motion, ➏ Social Media Content. Below: "➊ Too many options?" / "➋ No idea what to pick?" — "Call us!" — "Book an Intro Call" — "it's free!".
- "pricing" section (H2 "pricing"): 4 packages, each with H1 price and a "Get This Package" link: Sprint — "When your ass is on fire!" — H1 "$1500" — "Base Identity", "Logo, Typography, Color Palette, Graphic Elements", "One Revision"; Start-Up — "Start smart — go far." — H1 "$3000" — "Base Identity", "Landing Page", "No-Code Development", "Individually priced:" "+ Social Media Content", "+ 3D Visuals"; The Identity — "All you (actually) need." — H1 "$3000" — "Full Brand Identity", "Base Identity + Extra Mockups, Advanced Guidelines", "Individually priced:" "+ Landing Page", "+ No-Code Development", "+ Social Media Content", "+ 3D Visuals", "+ Motion Design"; Bombastic — "Get it all!" — H1 "$6000+" — "Full Brand Identity", "Base Identity + Extra Mockups", "Full Brandbook", "Multipage Website", "Custom Development", "Social Media Content", "Motion Design", "3D Visuals". Below the grid a note panel: "Price note: the contact-form Package dropdown shows different figures for two packages (Sprint $999, Start-Up $2000) than the pricing cards above (Sprint $1500, Start-Up $3000). Both are shown exactly as observed; the difference is recorded in the specification §12."
- FAQ section (H2 "FAQ"): 5 collapsible questions. Only the first answer is filled, exactly: "How do we get started?" — "Pick a package — and we'll send you a quick form to fill out. It helps us build a clear brief. Then we'll reach out with a tailored plan, the full scope, and payment terms." The other four ("I'm not sure what I need. Can we chat first?"; "What are your payment terms?"; "What about revisions?"; "Can I upgrade my package later?") contain the note "Answer not recorded — collapsed during observation." Below: "Alina — Online" and "Still not sure? Book a free intro call— let's get to know each other." with a "Book an Intro Call" link.
- Contact section: H1 "So, let's make some gooooood stuff together. Because why not?" + "Fill out the form below and we'll get back to you soon!" Form fields (not submitted): "Name", "Email", "Package" dropdown ("Select…", "Sprint / $999", "Start-Up / $2000", "The Identity / $3000", "Bombastic / $6000+", "I need something else"), "Messenger contact", "Submit" button.
- Footer: "connect with us:", social links as H1s — "Behance ↗", "Instagram ↗", "LinkedIn ↗" — giant "Camber Design Two" wordmark, "Camber Design Two © 2026". NO cookie dialog anywhere.
- Homepage has 12 H1s total (hero, services H1, Branding, Digital, 4 prices, closing H1, 3 social links) and NO H2s except section labels "projects", "pricing", "FAQ".

SUB-PAGES:
- pricing.html, about.html, blog.html, contact.html, careers.html — IDENTICAL Framer 404 pages: title "Page Not Found | Framer", H1 "Page not found", text "This page doesn’t exist or has moved.", link "Back to Home". Same bottom pill nav and simple footer ("connect with us:", "Camber Design Two © 2026").

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b153-base" exactly once in style.css. Form submit is prevented in script.js. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Nav pill (fixed bottom) | nav pill fixed di bawah (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Tombol/hover | transition all .3s cubic-bezier(.44,0,.56,1) 0s ada di CSS | cubic-bezier(.44,0,.56,1) | terverifikasi |
| 4 | Hover warna | transition color .15s ada di CSS | tidak tercatat | terverifikasi |
| 5 | Loader | 0 @camberdesigntwo di CSS; loader (lingkaran) terlihat di browser, durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 6 | Video | 23 <video> di HTML mentah (loop, muted, playsInline; 1 autoplay) | tidak tercatat | tidak terverifikasi |
| 7 | FAQ accordion | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 8 | Form input | transition var(--framer-input-focused-transition) ada di CSS | tidak tercatat | terverifikasi |
| 9 | Hero visual | hero visual hitam dengan loading ring, tidak ada gambar/video yang ter-decode (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Halaman 404 | tidak tercatat | tidak tercatat | BELUM terverifikasi |

§8A counts: 10 baris (5V/4B/1X); sel Durasi/Easing terisi: 8. H1 counts: 12/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
