# PROMPT FINAL — Kestrel Works 377 (#866, SiteInspire, batch 174)

Replika 1:1 homepage Kestrel Works 377 (https://kestrelworks377.example) + 5 sub-halaman (/pricing dan /blog 404 tanpa H1/H2; /about H1 "Hello, we’re Kestrel Works 377."; /contact redirect ke /about; /careers 2 H1 tanpa lowongan terlihat), dari laporan inspeksi visual batch 174 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN menulis ulang teks testimoni (hanya 4 nama yang tercatat: Bobby, Kate, Rachael, Chris).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelworks377.example — dicek terminal 28 Nov 2026, homepage 254.952 byte, CSS 3 file (site.css 1.287.340 byte, static.css 489.094 byte, custom.css 990 byte) + 47 blok &lt;style&gt; inline (28.999 karakter).
- Font: "DM Sans", "Poppins", Clarkson / "Helvetica Neue", Helvetica, Arial.
- Warna token: platform Squarespace — warna panel observasi: dark grey, muted green, green (blok warna datar).
- Durasi & easing: image-fade-in 600ms cubic-bezier(.4,0,.2,1) forwards; gallery-image-enter/exit .5s ease-in-out both; transisi tersering opacity/transform 800ms cubic-bezier(.4,0,.2,1) (32 aturan), transform .6s cubic-bezier(.19,1,.22,1) (15), opacity 1s ease + transform 1s ease (11), opacity .2s ease-in (11); easing tersering cubic-bezier(.4,0,.2,1) (119), ease (104), ease-in-out (56); cart-loader-spin 1s linear infinite; custom.css image-card-wrapper transition-duration .5s; keyframes image-fade-in, gallery-image-enter/exit, tmpl-anim-fade-up, no-image-fade-in 1s ease forwards.
- Layout & mobile: breakpoint max-width 767px (162+83+50), min-width 768px (162+41+41), max-width 575px (31); radius 50% (39), 100% (18), 300px (13), .4rem (11); font-size tersering 12px, 1rem, 14px, 16px; prefers-reduced-motion: 13 aturan.
- H1 mentah: "Kestrel Works 377 is a creative studio. Art, design, animation &amp; ideas." — BERBEDA dari H1 observasi browser; build mengikuti observasi browser. H2 mentah = daftar varian B. Ukuran H1 tidak tercatat (Squarespace fluid calc, nilai variabel tidak ada di HTML mentah). 13 &lt;img&gt;; 0 &lt;video&gt;; 0 iframe; 3 "USD" hanya di JSON config commerce Squarespace (bukan copy terlihat).
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih bersih, teks hitam, font "DM Sans" / Poppins. Panel proyek blok warna datar.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Kestrel Works 377 homepage (kestrelworks377.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html, varian A):
- Header: roundel "GA" + nav "Work", "Play", "About", "Careers" + Instagram icon.
- H1 "Kestrel Works 377 is a creative studio telling stories that make people feel something. Check out our work."
- Work: 5 large project panels — Optimizely, Duolingo (muted-green flat block), Koho (photographic card image), Microsoft Copilot (dark-grey flat block), Rover (H3, green flat block, sub-line "A new look for a new era.") + OpenTable panel (dark-grey flat block) + note panel "Note: the project panels above appeared in the screenshots as flat colour blocks with centred title text; the image check reported no unavailable images, so these are recorded as flat-looking panels, not as confirmed failures."
- H2 "Butt sniffs and slobbery kisses."
- H2 "Who we are." + H2 "A team of artists, animators, directors and designers telling stories that connect people with brands."
- H2 "Some of our favorite things." + note panel "Note: the favourite-things items were not recorded in the report — not built here."
- H2 "What people are saying." + 4 names only (Bobby, Kate, Rachael, Chris) + note panel "Note: quote text not verified — the four testimonials above are named in the report with their prose summarised, not quoted: all praise Kestrel Works 377's talent and partnership, with one describing Kestrel Works 377 as a favourite partner and another praising the work done together. No testimonial prose is quoted here."
- H2 "In 2006, two best friends came together to build a small studio with big ambitions."
- H2 "Let’s make something great."
- Variant B note section: H2 "Homepage variant B (observed on a later re-opening)" + note panel listing the variant B project list ("Meet Mark Eting."; "OpenTable."; "Genshin Impact."; "Duolingo."; "Starface."; "The Last White Rhino."; "Tennessee Valley Federal Credit Union."; "Strengthen your wallet with Koho."; "Hey Copilot…"; "Butt sniffs and more for Rover.") and that variant B has no "Who we are", favourites, testimonials or studio-history sections and the footer followed the Rover panel directly. The build follows variant A.
- Footer: "New Business: hello@kestrelworks377.example", "961 E Hastings Street, Vancouver, BC, Canada, V6A 0H1 — Map it", "Kestrel Works 377 is in Residence", "© 2026 Kestrel Works 377".

SUB-PAGES:
- pricing.html — 404: text "We couldn't find the page you were looking for." + note panel "Note: this is the site's 404 page — /pricing does not exist and shows no prices. The page text says, in summary, that the page could not be found, either because of an error in the address or because the link changed. There is no H1 and no H2 on this page. No cookie banner, video or iframe was visible." No H1, no H2.
- blog.html — same 404 template + note panel about the same template and wording as /pricing. No H1, no H2.
- about.html — H1 "Hello, we’re Kestrel Works 377." + H2 "Kestrel Works 377 is -" + note panel "Note: the H2 "Kestrel Works 377 is -" is present in the page structure, but was never visible in the top view; only the H1, the introductory paragraph and the start of the team section were visible at the top." + summarised intro "Kestrel Works 377 is a Vancouver animation and design studio." + note panel about the summarised intro and unrecorded team names + contact emails hello@kestrelworks377.example, hello@kestrelworks377.example, hello@kestrelworks377.example + Vancouver address.
- contact.html — replicates /about + note panel "Note: /contact redirects to /about rather than loading a separate contact page, so this page replicates the /about landing page. Contact is handled through the email addresses and address on /about and in the footer. No separate contact form was visible at the top of the landing page."
- careers.html — H1 "Work with us." + summarised vacancies text + note panel about no visible vacancy titles + large empty gap area + note panel about the gap + H1 "Don't see a role that fits?" + summarised speculative-introduction text + "Get In Touch" link + note panel "Note: no H2 on this page. No prices, cookie banner, video or iframe were visible."

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b174-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Homepage berubah varian antar load | tidak tercatat | tidak tercatat | terverifikasi |
| 2 | Panel proyek blok warna datar | tidak tercatat | tidak tercatat | terverifikasi |
| 3 | Tidak ada gerakan teramati | tidak ada gerakan teramati di still screenshot, selain konten terungkap saat scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | image-fade-in | 600ms (terukur di CSS) | cubic-bezier(.4,0,.2,1) forwards | terverifikasi |
| 5 | Gallery image enter/exit | .5s (terukur di CSS) | ease-in-out both | terverifikasi |
| 6 | Transisi opacity/transform tersering | 800ms (terukur di CSS) | cubic-bezier(.4,0,.2,1) | terverifikasi |
| 7 | Transisi transform | .6s (terukur di CSS) | cubic-bezier(.19,1,.22,1) | terverifikasi |
| 8 | Transisi opacity 1s ease | 1s (terukur di CSS) | ease | terverifikasi |
| 9 | Cart loader spin | 1s (terukur di CSS) | linear infinite | terverifikasi |
| 10 | Image-card-wrapper (custom.css) | transition-duration .5s (terukur di custom.css) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 14. H1 counts: 1/0/1/0/1/2 (index/pricing/about/blog/contact/careers).
