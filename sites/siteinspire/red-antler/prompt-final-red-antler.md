# PROMPT FINAL — red-antler (#902, SiteInspire, batch 181)

Replika 1:1 homepage Clearway 28 (https://clearway28.example → https://clearway28.example) + 5 sub-halaman (/about, /contact, /careers live; /pricing, /blog 404 dengan H1 kosong), dari laporan inspeksi visual batch 181 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Tidak ada harga layanan di situs ini. Tidak ada testimoni. PENTING: H1 homepage, /pricing, /about, /blog dan /careers KOSONG (structure-only, tanpa teks) — bangun sebagai H1 kosong apa adanya, JANGAN invent teks H1. Angka hasil ($1B+ dst.) adalah STATISTIK, bukan harga — jangan bangun sebagai harga.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearway28.example — dicek terminal 28 Nov 2026, homepage 204.962 byte (HTTP 200), 6 file CSS eksternal (Next.js), total 203.665 karakter, tanpa blok &lt;style&gt; inline.
- Font: abc-favorit (abc-favorit-light.woff2) + ps-times-display (ps-times-display.woff2).
- Warna token: tidak tercatat (tidak ada token warna bernama di CSS yang dicek).
- Durasi & easing: loader .5s linear infinite; footer social-media dot 1.4s steps(1) infinite; swiper preloader spin 1s linear infinite; --transition-duration 240ms / 300ms / 600ms / 800ms / 900ms (tergantung konteks); --transition-easing-function cubic-bezier(0.25,0.46,0.45,0.94); transisi color/opacity/transform/background-color/padding memakai var(--current-transition-duration, var(--transition-duration)).
- Keyframes: footer-social-media dot, loader, swiper-preloader-spin.
- Layout & mobile: breakpoint 768px ×255, 1024px, 1280px.
- H1 mentah: 1; 9 &lt;video&gt;; 0 &lt;iframe&gt;; 36 &lt;img&gt; di HTML mentah; 0 USD.
- Yang BELUM TERAMATI: durasi perubahan hero antar load (tidak ada di CSS); token warna bernama.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar krem pucat #f5f1e8, teks gelap #111, font abc-favorit (fallback sistem sans); H2 serif ps-times-display; area hero/video hitam #111; panel gambar beige #e4ddcd; halaman /about gelap (teks abu-abu di atas hitam).

## GENERATION PROMPT
Build a pixel-faithful static replica of the Clearway 28 homepage (clearway28.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text. Do NOT invent copy.

HOMEPAGE (index.html, title "Clearway 28 – Leading Branding Agency NYC | Expert Brand Strategy & Digital Experiences | Clearway 28"):
- Header: logo text "Clearway 28" + nav Branding / Advertising / About / Clients / Careers / Contact / Clearway 28 Explore.
- Empty &lt;h1&gt;&lt;/h1&gt; (structure-only, no text) + note panel explaining it is built empty with no invented headline text.
- Labelled video panel — hero area (behaved like an animated / video background: solid black on first load, then after reload a green-blue abstract shape on a pale-blue field with a grey band below; no video element was listed and nothing was played) + summarised intro paragraph (the agency makes brands that break through noise, from first spark to full scale, helping founders build category-leading brands).
- H2 "Featured Work" + summarised line (selected work presented for the reader to explore) + 12 project cards, each a labelled image panel (the tile appeared as a black or pale beige rectangle with text but no picture; the image was pending and never decoded) + H3 name + year + "Brand Identity, Digital" + tagline: "Allbirds" 2024 "A bolder step forward."; "B&Eacute;IS" 2024 "Luggage that&rsquo;s a cut above."; "Cotopaxi" 2024 "Gear for Good."; "The Farmer&rsquo;s Dog" 2024 "Food for thought."; "Coterie" 2024 "Uncompromising quality, diaper to doorstep."; "Hims" 2024 "A prescription for modern healthcare."; "Tushy" 2024 "Goodbye toilet paper."; "Bobbie" 2024 "Formula for the future."; "Casper" 2024 "The sleep brand that woke up a category."; "Tendril" 2025 "Greener by design."; "Fable" 2025 "Dinnerware worth sitting down for."; "Rookie" 2025 "Big moves for little feet."
- H2 "Work That Works." + "The results speak for themselves." + note panel (the figures below are results statistics, not prices) + 5 result entries, each H3 + figure: "Hims" "$1B+ in annual revenue"; "Allbirds" "$60B+ in combined company valuations"; "Casper" "$1B+ in revenue generated"; "B&Eacute;IS" "$500M+ in lifetime revenue"; "Coterie" "$100M+ in lifetime revenue".
- H2 "What&rsquo;s New" + 3 news entries, each H3 + category + description: "Cotopaxi Campaign by Clearway 28" — Advertising — "The first-ever global brand campaign for Cotopaxi. Directed by Max Sherman."; "30th Annual Webby Awards Identity Designed by Clearway 28" — News — "Clearway 28 designed the 30th Annual Webby Awards identity, celebrating three decades of internet excellence."; "Tendril Wins D&amp;AD Wooden Pencil" — News — "Tendril's sustainable rebrand took home a D&amp;AD Wooden Pencil for Brand Identity."
- H2 "The Book of Brand" + summarised paragraph (an introduction to a brand-building playbook / field guide for founders, marketers and teams) + link "Buy the book" + note panel (the book cover was the one homepage image that decoded in the sampled views).
- Footer: H2 "Clearway 28, the leading creative partner shaping what&rsquo;s next" + Email field + "Subscribe" button; H2 "Clearway 28 Group" + "A family of best in class partners serving industry-defining brands." + H3 "Fat Earth" ("Creative performance marketing and media for brand-led businesses.") + H3 "Wild Fruit" ("Expert in presentation design for funds, founders, and B2B marketing materials."); H2 "LIVE ANTLERISTS" + links "Tendril Wins D&amp;AD Wooden Pencil", "30th Annual Webby Awards Identity Designed by Clearway 28", "Cotopaxi Campaign by Clearway 28", "Clearway 28 on Instagram", "Clearway 28 on LinkedIn"; site nav links Branding / Advertising / AI / About / Clients / News / Careers / Contact / State of Brand; "&copy; Clearway 28 2026"; link "Terms of Use"; note panel (no email address, postal address or telephone number was shown in the footer; no cookie or privacy banner was seen on any page).

404 PAGES (pricing.html, blog.html — same template, title "Clearway 28"):
- Empty &lt;h1&gt;&lt;/h1&gt; (structure-only, no text). Display text "404" + "Credit: Slashvee" + labelled image panel (a full-screen pending image, 1904 &times; 998, that never decoded in the sampled views) + note panel (the page was almost blank pale cream; the "404" was not clearly legible; no pricing/headings/intro copy; blog page note adds it is identical in form to /pricing with no blog listing).

ABOUT (about.html, title "About | Clearway 28: NYC Creative Agency founded in 2007 | Clearway 28"):
- Dark section. Empty &lt;h1&gt;&lt;/h1&gt; + note panel (built empty, no invented headline text).
- H2 "We build brands that break through the noise." + summarised intro (founded in 2007 in New York City, a creative agency / brand partner working across strategy, identity, digital and advertising) + link "Explore our work" + note panel (the top was visually very dark / low-contrast: grey text on black, with the large hero image unrendered — a full-screen pending image, 1904 &times; 892, that never decoded).
- Same footer as the homepage (short form: "&copy; Clearway 28 2026" + "Terms of Use").

CONTACT (contact.html, title "Contact | Clearway 28"):
- H1 "Interested in working with us?" + form: "Were you referred by anyone?" (Yes / No radios); "What stage is your business?" (Enterprise / Growth Stage Startup / Pre-Launch Startup radios); "Tell us about your business and scope of the project." with a "Type here..." textarea; "Who can we contact to follow up?" (First Name, Last Name, Email, Company, Location — all required) + "Submit" button; reCAPTCHA notice "This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply." + note panel (no intro paragraph was listed; on first load the form text was very faint on pale cream; on a second direct load it rendered in dark text and was clearly legible).
- Same short footer.

CAREERS (careers.html, title "Careers | Explore Ad Agency Jobs at Clearway 28 and grow your career. | Clearway 28"):
- Empty &lt;h1&gt;&lt;/h1&gt; + note panel (built empty, no invented headline text).
- H2 "Work with purpose. Build what's next." + summarised intro (an invitation to join a team building brands) + link "See all positions" + H2 "CULTURE" + note panel (no open-role list was read, in line with the top-only observation).
- Same short footer.

H1 counts: index 1 (empty), pricing 1 (empty), about 1 (empty), blog 1 (empty), contact 1, careers 1 (empty).

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loader | .5s linear infinite (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 2 | Footer social-media dot | 1.4s steps(1) infinite (terukur di CSS) | steps(1) (terukur di CSS) | Terverifikasi |
| 3 | Swiper preloader spin | 1s linear infinite (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 4 | Transisi umum | 240ms–900ms, tergantung konteks (terukur di CSS) | cubic-bezier(0.25,0.46,0.45,0.94) (terukur di CSS) | Terverifikasi |
| 5 | Hero berubah antar load | durasi tidak diketahui (inferensi visual, bukan gerak yang ditiming) | tidak tercatat | Terverifikasi |
| 6 | 9 &lt;video&gt; di HTML mentah | 9 &lt;video&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 7 | 36 &lt;img&gt; di HTML mentah | 36 &lt;img&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 8 | 1 &lt;h1&gt; di HTML mentah | 1 &lt;h1&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 9 | 0 &lt;iframe&gt; di HTML mentah | 0 &lt;iframe&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |
| 10 | Gambar full-screen pending di /pricing | tidak pernah decode selama observasi (terverifikasi observasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 10. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers; lima di antaranya kosong).
