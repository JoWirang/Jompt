# PROMPT FINAL — Clearway 34 (#821, Lapa, batch 165)

Replika 1:1 homepage Clearway 34 (https://clearway34.example) + 5 sub-halaman (semua redirect ke /fr/... dan 404 "Oops." / "Erreur 404"), dari laporan inspeksi visual batch 165 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris + label Prancis sesuai laporan. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN membangun &lt;video&gt; (0 &lt;video&gt; di HTML mentah; elemen video browser "Unable to play media." dibangun sebagai panel berlabel).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearway34.example — dicek terminal 28 Nov 2026, homepage 89.818 byte, 1 file CSS 78.438 byte + 1 blok &lt;style&gt; inline (7.497 karakter).
- Font: "GT America", GT America, sans-serif.
- Warna token: tidak diekstrak spesifik (token warna tersebar di utility CSS).
- Durasi & easing: transition opacity .3s cubic-bezier(.25,.46,.45,.94); transition transform 1.6s cubic-bezier(.19,1,.22,1); transition transform .5s cubic-bezier(.19,1,.22,1); transition stroke .15s; transition background-color .15s/.25s; cookie modal transition .25s/.35s; duration-300 class 1×. Easing tersering ease-out (66×), ease (13×); var --ease-out-quad cubic-bezier(.25,.46,.45,.94), --ease-out-expo cubic-bezier(.19,1,.22,1), --ease-out-cubic cubic-bezier(.33,1,.68,1). Keyframes: tidak ada. Tanpa animation shorthands.
- Layout & mobile: breakpoint max-width 1023 / min-width 1024; 640; radius 6px, 8px, 50%, 100%; ukuran teks 16px, 10px, 12px, 15px, 18px, 14px, 11px, 40px (jarang di CSS); prefers-reduced-motion 1 aturan.
- H1 di HTML mentah: 1 — "Clearway 34 Construction" (class sr-only), konsisten dengan observasi browser. 0 &lt;video&gt; di HTML mentah (elemen video browser di-inject JS); 0 iframe; 14 &lt;img&gt;; 3 "cookie"; 0 "loader"; 0 "USD". Heading cookie "Privacy respect" tidak ada di HTML mentah (JS-rendered).
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar putih, teks gelap; aksen tidak tercatat spesifik. Font GT America untuk display dan teks.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Clearway 34 homepage (clearway34.example) plus 5 sub-pages, from the inspection report. English copy with French labels as observed.

HOMEPAGE (index.html):
- Header: logo "Clearway 34"; links "Gallery", "Projects", "Services", "About", "Contact", "Français".
- Hero: H1 "Clearway 34 Construction". Labelled panel: "Aerial photograph: a modern house with a pool among autumn trees." Central "PLAY" button. Note panel: "A video element was present with a disabled 'Unable to play media.' control and a still aerial image shown instead; no video was seen playing."
- Intro (H2): "Specializing in residential construction, Clearway 34 creates sustainable homes that combine quality, innovation, and expertise. With an approach focused on excellence and attention to detail, we build living spaces designed to stand the test of time."
- Projects (H2 "Nos réalisations"; H2 "Explore our projects"): labelled panels + "MaisonArt 02" (2024), "Wilson 01" (2026), "Rock Island 07" (2020), each labelled "New House". Buttons "Discover our projects", "Explore our projects". Note panel: "On first load and again after reload, the viewport below the header was blank white before the hero image appeared; large empty white bands appeared between sections."
- Gallery: labelled panel "Interior and exterior photographs arranged around the Clearway 34 logo." Button "EXPLORE THE GALLERY".
- Services (H2 "The art of building Unique homes"): "New construction" — "Turnkey custom-home building."; "Complete renovation" — "Complete renovation of houses, condominiums and commercial premises."; "Extension" — "Extensions to enlarge a home."
- History (H2 "Your vision, our mission"; H2 "A history of trust and knowledge"): summary "A family business founded in 2017 by three brothers — Alexandre, Nicolas and Louis Clearway 34 — building on heritage from their father, Paul Clearway 34."
- Stats: "200+" / "Houses built"; "98%" / "Customer satisfaction"; "25 years" / "experience in construction"; "4.9 /5" / "Client average score (Google review)".
- CTA: buttons "START A PROJECT", "CONTACT US", "LET'S TALK".
- Footer: giant "Clearway 34" wordmark; "438 837-5531", "hello@clearway34.example", "75, rue Pacifique est Bromont (Québec) J2L 1J4", "Clearway 34 Construction © 2026", "Site web par Locomotive", "Mentions légales", "Facebook", "LinkedIn", "Instagram".
- Cookie dialog (bottom right): heading "Privacy respect"; summary "It asks for consent to use additional cookies to improve the site experience and deliver personalised content and advertising."; buttons "Accept", "Decline", "Preferences", "Legal page", close "×".

SUB-PAGES (pricing.html, about.html, blog.html, contact.html, careers.html — identical French 404 template):
- Title "Clearway 34 | Constructeur de maisons personnalisées". French header: logo "Clearway 34"; links "Galerie", "Projets", "Services", "À propos", "Contact", "English".
- H1 "Oops."; text "Erreur 404". Body summary: "A family business founded in 2017 by three brothers — Alexandre, Nicolas and Louis Clearway 34 — building on heritage from their father, Paul Clearway 34." Button "PAGE D'ACCUEIL". Project teaser "Parcours" labelled "20", "2021", "Maison Neuve". Note panel: "Each 404 page showed a large blank white area above and beside 'Oops.', and a largely blank white right-hand column with only the Clearway 34 mark near its foot."
- Same footer as homepage. Cookie dialog (French): heading "Respect de la vie privée"; buttons "Accepter", "Refuser", "Préférences", "Page légale", close "×".

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b165-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero/project images pinned/shifted on scroll | pinned/shifted saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Gallery photos reposition around logo | reposition saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Transform transitions (CSS) | transition transform 1.6s dan .5s cubic-bezier(.19,1,.22,1) ada di CSS | cubic-bezier(.19,1,.22,1) | terverifikasi |
| 4 | Opacity transition (CSS) | transition opacity .3s cubic-bezier(.25,.46,.45,.94) ada di CSS | cubic-bezier(.25,.46,.45,.94) | terverifikasi |
| 5 | Background-color transitions (CSS) | transition background-color .15s/.25s ada di CSS | tidak tercatat | terverifikasi |
| 6 | Cookie modal transition (CSS) | transition .25s/.35s (var --cc-modal-transition-duration) ada di CSS | tidak tercatat | terverifikasi |
| 7 | Intro/loading blank white | viewport blank putih saat load pertama dan setelah reload, hero muncul kemudian (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Hero video | 0 <video> di HTML mentah; elemen video browser "Unable to play media." — tidak dibangun sebagai video | tidak tercatat | terverifikasi |
| 9 | Label "SEE" over Rock Island 07 | muncul saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Cookie di HTML mentah | 3 "cookie" di HTML mentah (terverifikasi); heading "Privacy respect" tidak ada di HTML mentah (JS-rendered) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (7V/3B/0X); sel Durasi/Easing terisi: 9. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
