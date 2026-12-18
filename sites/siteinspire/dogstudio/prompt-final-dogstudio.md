# PROMPT FINAL — Baseline Studio Co (#882, SiteInspire, batch 177)

Replika 1:1 homepage Baseline Studio Co (https://baselinestudioco.example) + 5 sub-halaman (/pricing, /about, /blog SEMUA 404 identik; /contact dan /careers live), dari laporan inspeksi visual batch 177 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Tidak ada harga di situs ini (budget ranges adalah opsi form, bukan harga). Testimoni: hanya nama Jean Claude Van Damme di /careers, teks kutipan TIDAK dibangun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://baselinestudioco.example — dicek terminal 28 Nov 2026, homepage 58.237 byte (HTTP 200), CSS 1 file, total 506.114 karakter.
- Font: Heebo (400/700/500/300/200, file Heebo-Regular/Bold/Medium/Light/Thin.woff2), GT Sectra Display (GTSectraDisplay-Bold.woff2), Gilroy, Avenir / Avenir Next / Helvetica Neue.
- Warna token: #fff, #000, #9194a8, #ff4940 (aksen merah), #d79a21, #ddbc6f, #00978c, #ff8f1d, #fcb140.
- Durasi & easing: loader sprite .7s steps(16) linear infinite (.site-loader-sprite:after); loader slide-in/out .7s cubic-bezier(.895,.03,.685,.22) both; loader content fade opacity .7s cubic-bezier(.165,.84,.44,1); menu panel 1.6s cubic-bezier(.86,0,.07,1); home cases headline/line .4s, picture .6s; pulsing ring 1.6s linear infinite; careers description .3s .4s cubic-bezier(.55,.085,.68,.53) forwards; transisi umum .3s/.4s/.5s/.6s/.7s/.75s/.8s/1s; easing tersering cubic-bezier(.165,.84,.44,1) (×154).
- Keyframes: plyr-fade-in, plyr-popup, plyr-progress (library Plyr) + 11 keyframes hash situs (u2e54375a, u4adca01f, u571deb2c, u8edc4e88, ub2cf2481, ub8d47c1d, uba4b19ff, ud40f256c, udefbcafc, uecdad3ae, uf2ba92f5).
- Layout & mobile: breakpoint tersering max-width 47.99em / min-width 48em, max-width 50.9275em, max-width 64.365em, min-width 1024px; max-width tersering 1000/1024/1200/1440/1600px; radius tersering 50%; H1 mentah `&lt;h1 class="u-visually-hidden"&gt;Baseline Studio Co&lt;/h1&gt;`.
- H1 mentah: 1; 0 &lt;video&gt;; 1 &lt;iframe&gt; (GTM noscript — tracking, bukan konten); 13 &lt;img&gt;; 0 USD.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Hero gelap biru/ungu (dark navy) dengan teks putih; H2 serif GT Sectra Display; aksen merah #ff4940; cookie banner putih fixed kiri bawah.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Baseline Studio Co homepage (baselinestudioco.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html, title "Baseline Studio Co. Multidisciplinary Creative Studio."):
- Header: logo "Baseline Studio Co / DEPT." + "Our Showreel" + "Toggle sound" button + nav "The Studio", "Our Cases", "Careers", "Our Values", "Contact".
- Hero: H1 "Baseline Studio Co" + note panel that it is structure-only as text (u-visually-hidden in the raw HTML; visually only the logo/wordmark image) + H2 "We Make Good Shit" + summary intro paragraph (multidisciplinary creative studio at the intersection of art, design and technology; experiences that make people talk; strategic value for brands, tech, entertainment, arts and culture) + "Watch our Showreel" link + showreel player panel (1 video, 01:38, 00:00, not playing; controls Close showreel, Play, 00:00, 01:38, Mute, Settings, Enter fullscreen) + note panel about the dark blue/purple aurora hero, the giant sculptural 3D dog (canvas/WebGL, not an HTML image), the thin red diagonal line and floating leaves.
- "FEATURED PROJECTS" (H2) + 7 project articles with H3s and dates/categories/blurbs: Tomorrowland (2020 - ONGOING, WEB; festival immersive experience); Navy Pier (2018 - TODAY, STRATEGY; "Enchanted Waters" on Chicago and Lake Michigan); MSI Chicago (2015 - TODAY, STRATEGY; Museum of Science and Industry website); This Was Louise's Phone (2016, DESIGN; cyber-bullying education); KIKK Festival 2018 (2012 - TODAY, DESIGN; KIKK "Species and Beyond" edition); The Kennedy Center (2017, DESIGN; JFK memorial site); Royal Opera Of Wallonia (2016 - ONGOING, DESIGN; Belgian opera house season) + note panel that the project names appear as large outline text, with the name under the cursor shown solid white (observed on "This Was Louise's Phone").
- "THIS IS HOW WE DO IT" + H2 "We're crafting emotional experiences aimed at improving results" + summary paragraph (design and technology firm working globally from offices in Belgium and Chicago; high-quality, emotional branding, digital products and experiences; clients Microsoft, The Museum of Science And Industry Of Chicago, The Kennedy Center of Washington, Dragone, Quanta Magazine) + "Discover our values" link.
- Cookie banner (fixed bottom left) with the exact text + "Accept" and "Deny" buttons + "Read our cookie policy" link + note panel that it was never dismissed and appears to load in after a delay.
- Footer: "We'd love to hear from you" + hello@baselinestudioco.example + H3s "Chicago .", "Amsterdam .", "Paris ." + "Privacy Policy" + "Language: English · Español" + socials "Fb", "Ins", "Dri", "Tw" + "We Make Good Shit".

SUB-PAGES:
- pricing.html / about.html / blog.html (title "Page not found - Baseline Studio Co") — identical 404s. Header + H1 "Ooh shit!" + "YOU'RE LOST..." + "Back to homepage" link + broken-image panel (large black area with a dotted/dashed border where the 404 illustration should be; the 1200 × 730 image was reported as "loading or decoding failed") + note panel that the three 404 pages are identical and the site has no /pricing, /about or /blog routes + cookie banner + footer.
- contact.html (title "Contact. Drop a line to Baseline Studio Co.") — H1 "Contact Us" + "Say hello to the pack" + form fields Name, Email, What about, Budget, Message + budget options (Less than €10K; €10K-€25K; €25K-€50K; €50K-€100K; More than €100K) + note panel that the budget ranges are form options, not service prices + checkbox "Receive the Baseline Studio Co Newsletter" + "Send message" button + offices (Chicago "1 S Wacker Dr. Suite 2250 Chicago, IL 60606, USA"; Amsterdam "Generaal Vetterstraat 66, 1059 BW Amsterdam, Netherlands"; Paris "5 rue Moret, 75011 Paris, France") + note panel that no phone number was seen on any page + cookie banner + footer.
- careers.html (title "Careers - Baseline Studio Co") — eyebrow "CAREERS" + H1 "Wanna join the greatest band of misfits around these parts?" + hero panel (pale mint background, large white 3D dog and branches/leaves) + H2 "Now, our famous never-seen-on-tv "Seven Reasons Why Not"" + location H2s Chicago ("Midwest is best"), Netherlands ("Bikes and Bitterballen"), Mexico ("Te gusta la Cerveza?"), Namur ("Where it all began") + "We're not hiring right now, but we're always on the lookout for talented people." + "Spontaneous application" + hello@baselinestudioco.example + facts strip "543 · 2K CALORIES · 0 TIMES · 5 TIMES · 3 LANGUAGES · 32 FREAKS &amp; GEEKS · 16 YEARLY PLANES" + testimonial panel with the name Jean Claude Van Damme only + "quote text not verified" note panel + cookie banner + footer.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b177-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loader dog sprite (red progress ring around the dog logo) | .7s steps(16) linear infinite (terukur di CSS, .site-loader-sprite:after) | linear infinite (terukur di CSS) | terverifikasi |
| 2 | Loader slide-in / slide-out | .7s (terukur di CSS, .site-loader.slide-in / .slide-out) | cubic-bezier(.895,.03,.685,.22) both (terukur di CSS) | terverifikasi |
| 3 | Loader content fade (opacity) | .7s (terukur di CSS, .site-loader-content) | cubic-bezier(.165,.84,.44,1) (terukur di CSS) | terverifikasi |
| 4 | Menu panel slide | 1.6s (terukur di CSS, .site-menu-panel) | cubic-bezier(.86,0,.07,1) (terukur di CSS) | terverifikasi |
| 5 | Home cases headline / line / picture reveal | .4s/.6s (terukur di CSS, .home-cases-scene) | tidak tercatat | terverifikasi |
| 6 | Transisi umum | .3s/.4s/.5s/.6s/.7s/.75s/.8s/1s (terukur di CSS) | cubic-bezier(.165,.84,.44,1) (easing tersering ×154, terukur di CSS) | terverifikasi |
| 7 | Pulsing ring (1.6s linear infinite) | 1.6s linear infinite (terukur di CSS) | linear infinite (terukur di CSS) | terverifikasi |
| 8 | 3D dog pose change saat scroll | terikat posisi scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Page-wipe transition (/blog 404) | tidak tercatat (durasi wipe tidak terverifikasi) | tidak tercatat | terverifikasi |
| 10 | 0 &lt;video&gt; di HTML mentah | 0 &lt;video&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 15. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
