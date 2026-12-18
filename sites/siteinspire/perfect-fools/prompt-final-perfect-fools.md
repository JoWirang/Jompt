# PROMPT FINAL — perfect-fools (#896, SiteInspire, batch 180)

Replika 1:1 homepage Halcyon Co 10 (https://halcyonco10.example) + 5 sub-halaman (/about live; /pricing, /blog, /contact, /careers 404 template sama tanpa H1/H2), dari laporan inspeksi visual batch 180 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Tidak ada harga di situs ini. Tidak ada testimoni. PENTING: homepage punya 7 H1 — bangun semuanya; jangan bangun H1 di halaman 404; judul "About" di /about level tidak pasti — bangun sebagai display text, BUKAN H1.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyonco10.example — dicek terminal 28 Nov 2026, homepage 277.655 byte (HTTP 200), TIDAK ADA file CSS eksternal — 12 blok &lt;style&gt; inline (181.583 karakter).
- Font: PPMigra-Extrabold / PPMigra-Extralight, Inter, Open Sans.
- Warna token: teks gelap rgb(27, 32, 27); latar terang #f2f2f2; teks marquee #63ffff.
- Durasi & easing: lightbox-zoom-in .4s, lightbox-zoom-out .4s, show-content-image .4s, turn-on-visibility .25s/.35s/.4s forwards, turn-off-visibility .25s/.35s/.4s; transisi opacity .2s ease. Marquee Semplice: tidak ada durasi animasi di CSS (JS-driven).
- Keyframes: lightbox-zoom-in, lightbox-zoom-out, show-content-image, turn-off-visibility, turn-on-visibility.
- Layout & mobile: breakpoint 544/768/992/1170px (media query Semplice).
- H1 mentah: 11; 9 &lt;video&gt; (loop autoplay muted); 0 &lt;iframe&gt; di HTML mentah; 9 &lt;img&gt;; 0 USD.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar terang #f2f2f2, teks gelap #1b201b, font PPMigra-Extralight (fallback Inter/Open Sans); marquee "WorkWorkWork" besar warna #63ffff di atas area teal; video panel abu-abu.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Halcyon Co 10 homepage (halcyonco10.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text. Do NOT invent copy.

HOMEPAGE (index.html, title "Halcyon Co 10 – Growing People and Brands"):
- Header: logo text "Halcyon Co 10" + nav About / Work / Contact.
- H1 split across two lines: "The Halcyon Co 10" + "in the room" (structure fragments "TheFools" / "in theroom"; raw HTML "The Halcyon Co 10&lt;br&gt;in the&nbsp;room").
- Labelled video panel — hero video (caption "Swedish Football Association"): on first load the hero area was a large blank light-grey rectangle with no video frame rendered; after reload it showed a video frame (footballers in Sweden shirts). Not played.
- Overlay text "THE ROOM" partially obscured + note panel.
- H3 "Born on April fool's day, 2001, in Stockholm. We are a bunch of dedicated, slightly insane and very talented people…" + H3 "(Imagine all of our brilliant and talented colleagues crammed into one giant group photo.)" + summarised intro paragraph (the agency helps brands grow through creativity, strategy and design, with offices and people in Stockholm and Madrid) + link "Find out more".
- H1 "News feed" + 4 articles with H2s: "Halcyon Co 10 Madrid is open!", "Elon Musk's Space X rocket ship blew up again in a huge fireball – but is that a bad thing?", "Innovation: the new fool's gold?", "A brand-new concept for a new brand" + note panel that one news image was pending at the bottom in one sampled view (only a thin strip visible, the rest blank white; transient loading, not proof of failure) + link "See all our news".
- Labelled video panel (video region before "Less shit. More soul.", still frame only) + H1 "Less shit. More soul." (reveal-style, appeared as scrolling progressed; no measured duration) + note panel.
- Labelled video panel (video region before the services section) + H2 "Mix-and-match: a design system that does everything" + summarised services sentence.
- Teal work section: large marquee "WorkWorkWork" + note panel that the four work cards did not render visibly in the browser (a large empty teal area under "WorkWorkWork" showed no card images or text; only "More Work" was visible; built from structure link names only) + 4 work cards, each a labelled image panel ("Work card image panel — card image/text did not render in the browser.") + name: "Casino – Ha så kul!", "Oddset – The Jinx", "Polarbröd – Say hello to Norrlands-Leväjn", "Oddset – Allt var inte bättre förr" + H1 "More Work".
- H1 "Humble brag" (awards section) + H1 "More News".
- H1 "Get in touch!" + H2 "New biz enquires" + email hello@halcyonco10.example + H2 "General" + email hello@halcyonco10.example.
- Footer: "Born in Stockholm. Raised in Madrid." + "Regeringsgatan 109 - 11139 Stockholm - Sweden" + "López de Hoyos 135 - 28002 Madrid - Spain" + both emails + note that no phone number is shown in the footer.

404 PAGES (pricing.html, blog.html, contact.html, careers.html — all the same template):
- NO &lt;h1&gt; and NO &lt;h2&gt; anywhere. Display text: "404 - Not found" + "This page could not be found." + link "Continue to the Homepage" + note panel that no H1/H2 was tagged in the page structure for this 404 page.

ABOUT (about.html, title "About – Halcyon Co 10"):
- Display title "About" as a paragraph (NOT an &lt;h1&gt; — heading level uncertain, not tagged as a heading in the structure) + note panel explaining this.
- H2 intro: "Born on April fool's day, 2001, in Stockholm, Sweden. We have become 70+ people who share one thing: We don't think you're ever done growing." + summarised About paragraph (the agency's growth, people and work).
- Same footer as the homepage.

H1 counts: index 7, pricing 0, about 0, blog 0, contact 0, careers 0.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Lightbox zoom-in | .4s (terukur di CSS inline) | tidak tercatat | Terverifikasi |
| 2 | Lightbox zoom-out | .4s (terukur di CSS inline) | tidak tercatat | Terverifikasi |
| 3 | Show-content-image | .4s (terukur di CSS inline) | tidak tercatat | Terverifikasi |
| 4 | Turn-on-visibility | .25s / .35s / .4s forwards (terukur di CSS inline) | tidak tercatat | Terverifikasi |
| 5 | Turn-off-visibility | .25s / .35s / .4s (terukur di CSS inline) | tidak tercatat | Terverifikasi |
| 6 | Transisi opacity | .2s (terukur di CSS inline) | ease (terukur di CSS inline) | Terverifikasi |
| 7 | Marquee "WorkWorkWork" | marquee, durasi tidak diketahui (JS-driven Semplice, tidak ada durasi di CSS) (terverifikasi observasi) | tidak tercatat | Terverifikasi |
| 8 | Reveal "Less shit. / More soul." | reveal saat scroll, durasi tidak diketahui (terverifikasi observasi) | tidak tercatat | Terverifikasi |
| 9 | 9 <video> di HTML mentah | 9 <video> di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 10 | 11 <h1> di HTML mentah | 11 <h1> di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 8. H1 counts: 7/0/0/0/0/0 (index/pricing/about/blog/contact/careers).
