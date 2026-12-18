# PROMPT FINAL — Meridian Studio 89 (#898, SiteInspire, batch 180)

Replika 1:1 homepage Meridian Studio 89 (https://meridianstudio89.example) + 5 sub-halaman (/contact live; /pricing, /about, /blog, /careers 404 template not-found identik tanpa H1/H2), dari laporan inspeksi visual batch 180 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Tidak ada harga di situs ini. Tidak ada testimoni. PENTING: homepage hanya punya 1 H1 ("Philadelphia Museum of Art —"); jangan bangun H1 di halaman 404; H1 alamat + tel di /contact HANYA struktur — bangun sebagai structure-only.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudio89.example — dicek terminal 28 Nov 2026, homepage 96.018 byte (HTTP 200), CSS Squarespace site.css (1.044.993 karakter, sebagian besar CSS library Squarespace) + user-account-core (2.221 karakter).
- Font: Akkurat, Helvetica Neue.
- Warna token: tidak tercatat (tidak ada daftar token warna yang diekstrak dari CSS yang diambil).
- Durasi & easing: moveup 1.2s cubic-bezier(.33,0,.2,1); slideInProjectImage .5s cubic-bezier(.33,0,.2,1); mobileSlideInProjectImage .5s cubic-bezier(.33,0,.2,1); slideintoview .5s cubic-bezier(.33,0,.2,1); sqs-spin 1s infinite linear; loading-indicator-dash 1.5s ease-in-out infinite; loading-indicator-rotate-spinner 2s linear infinite; colorPulse 1000ms infinite alternate. Transisi clip-path 800ms cubic-bezier(.4,0,.2,1). Easing tersering cubic-bezier(.33,0,.2,1) (×143), cubic-bezier(.4,0,.2,1) (×74).
- Keyframes: bounceIn, bounceOut, colorPulse, loading-indicator-dash, loading-indicator-rotate-spinner, mobileSlideInProjectImage, moveup, show-confirmation, show-confirmation-mobile, slideInProjectImage, slideintoview, sqs-spin.
- Layout & mobile: breakpoint Squarespace standar (tidak dirinci per nilai di sini).
- H1 mentah: 2 ("Home" + "Philadelphia Museum of Art —"); 0 &lt;video&gt;; 0 &lt;iframe&gt; di HTML mentah; 7 &lt;img&gt;; 4 kemunculan literal "USD" di HTML mentah HANYA di dalam JSON konfigurasi commerce Squarespace (currenciesSupported / defaultCurrency) — BUKAN copy terlihat; build TIDAK mengandung literal tersebut.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih dominan, teks hitam, font Akkurat (fallback Helvetica Neue); area putih besar sebagai bagian layout; foto besar proyek; footer sederhana.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Meridian Studio 89 homepage (meridianstudio89.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text. Do NOT invent copy.

HOMEPAGE (index.html, title "Meridian Studio 89"):
- Header: logo text "Meridian Studio 89" + nav Work / Contact / Company.
- H2 opening statement: "We create clarity. Clarity of purpose and clarity of communication through insightful strategy and memorable design." + note about the large plain white space between the opening statement and "New Work:".
- H2 "New Work:".
- H1 "Philadelphia Museum of Art —" (with em dash) + H2 "Embracing Philly’s independent spirit" + labelled photo panel (large photograph of a person in front of the museum building, with "REVOLUTIONARY SINCE 1876" visible on the back of their top).
- H2 "Finer Sounds:" + H2 "A curated vinyl and audio goods shop" + labelled photo panel.
- H2 "Hija de Sanchez:" + H2 "Mexican Modern in CPH" + labelled photo panel (yellow restaurant interior) + labelled photo panel (coffee bags).
- Note panel: between the "Hija de Sanchez:" heading and the footer, a tall plain white area with no visible text, image or control appeared; whether that lower white area is intentional spacing or an unrendered section could not be established from visual observation alone. Pending images during scrolling were transient loading, not proof of failure.
- Footer: hello@meridianstudio89.example + "197 Clifton Place, Brooklyn, NY 11216" + "212.226.6211" + "Instagram, LinkedIn, Pinterest" + small house-shaped "G" mark (note panel).

404 PAGES (pricing.html, about.html, blog.html, careers.html — identical template):
- NO &lt;h1&gt; and NO &lt;h2&gt;. Display text (summary of the site's not-found message): "The page could not be found, either because of an error in the entered URL or because the page had been moved or deleted." + links "Return to the homepage" and "Search" + note panel that no H1 or H2 is on this 404 page and the 404 pages end with a large plain white area below the short not-found text and footer, consistent with a short page.
- Same footer as the homepage.

CONTACT (contact.html, title "Contact — Meridian Studio 89"):
- Nav with "Contact" underlined.
- Two-column layout: left H3 "Contact."; right H3 "New Business:" + H2 hello@meridianstudio89.example, H3 "Hiring/Internships:" + H2 hello@meridianstudio89.example, H3 "Talks/Judging:" + H2 hello@meridianstudio89.example, H3 "Press:" (visible at the foot of the first viewport).
- Structure-only headings (visually hidden): H1 "197 Clifton Place Brooklyn, NY 11216", H1 "Tel: 212.226.6211", H2 hello@meridianstudio89.example, H3 "Social:" + H2 "Instagram LinkedIn Vimeo" + note panel explaining these are listed in the page structure but were not visible in the first viewport, and that there was no introductory paragraph.
- Same footer.

H1 counts: index 1, pricing 0, about 0, blog 0, contact 2, careers 0.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Moveup | 1.2s (terukur di CSS) | cubic-bezier(.33,0,.2,1) (terukur di CSS) | Terverifikasi |
| 2 | SlideInProjectImage | .5s (terukur di CSS) | cubic-bezier(.33,0,.2,1) (terukur di CSS) | Terverifikasi |
| 3 | Slideintoview | .5s (terukur di CSS) | cubic-bezier(.33,0,.2,1) (terukur di CSS) | Terverifikasi |
| 4 | sqs-spin | 1s infinite linear (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 5 | Loading-indicator rotate-spinner | 2s linear infinite (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 6 | Loading-indicator dash | 1.5s ease-in-out infinite (terukur di CSS) | ease-in-out (terukur di CSS) | Terverifikasi |
| 7 | ColorPulse | 1000ms infinite alternate (terukur di CSS) | tidak tercatat | Terverifikasi |
| 8 | Transisi clip-path | 800ms (terukur di CSS) | cubic-bezier(.4,0,.2,1) (terukur di CSS) | Terverifikasi |
| 9 | 0 <video> di HTML mentah | 0 <video> di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 10 | 7 <img> di HTML mentah | 7 <img> di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 16. H1 counts: 1/0/0/0/2/0 (index/pricing/about/blog/contact/careers).
