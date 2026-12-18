# PROMPT FINAL — Ridgeline 142 (#858, SiteInspire, batch 172)

Replika 1:1 homepage Ridgeline 142 (https://ridgeline142.example → https://ridgeline142.example) + 5 sub-halaman (semuanya redirect ke /en-us/404), dari laporan inspeksi visual batch 172 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN menulis ulang teks testimoni (tidak ada testimoni yang teramati).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgeline142.example — dicek terminal 28 Nov 2026, homepage 798.106 byte, CSS 2 file (Next.js), total 158.395 karakter.
- Font: brCandor, fsNeruda, mollieGlaston.
- Warna token: #154734; #091c14; #ffcd00; #e3e48d; #fdd086; #7fb111; #fff; #000.
- Durasi & easing: --animation-fast .1s; duration classes .1s/.2s/.3s/1s/1.2s; accordion-down/up .2s ease-out; fade-in-up 1.2s ease-in-out forwards; fade-in-up-5 1.2s ease-in-out forwards; fade-in-up-10 1s cubic-bezier(0,0,0,1) forwards; marquee-animation 15s linear infinite; spin 1s linear infinite; pulse 2s cubic-bezier(.4,0,.6,1) infinite; easing tersering cubic-bezier(.4,0,.2,1).
- Layout & mobile: H1 type-display-l mollieGlaston, line-height 90%, max-w 23.3125rem md / 54.125rem xl; radius .3125rem/.375rem/2px/4px/8px/9999px; breakpoint min-width 360/630/768/1024/1440/1920 px; prefers-reduced-motion: reduce ada (1 aturan).
- 0 &lt;video&gt; di HTML mentah; 25 &lt;img&gt;; 0 iframe; 5 "USD" (semuanya di data produk JSON, currencyCode "USD", harga 31.99 — bukan copy terlihat).
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih bersih, hijau gelap #154734 untuk promo bar dan footer, hero peach #fdd086 dengan teks putih. Font brCandor untuk body, mollieGlaston untuk display/H1.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Ridgeline 142 homepage (ridgeline142.example) plus 5 sub-pages (all redirecting to /en-us/404), from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Promo bar (dark green): "BLACK FRIDAY: Get 20% off entire purchase with code BFCM2026 at checkout!" + "Free Shipping on 2+ Bottles" + "Previous / Next" controls + note panel "Note: the promo bar is a rotating bar with Previous/Next slide controls; it showed the same Black Friday message throughout the observation, so no rotation was verified."
- Header (sticky): logo "Ridgeline 142"; replica navigation links Home, About, Blog, Contact, Careers.
- Hero (pale peach): H1 "Yeah, it’s a drink." + "Hero video panel — Pause / Unmute controls" + note panel "Note: a hero video element is listed (“Yeah, it’s a drink.”, with Pause and Unmute controls), but the hero in every screenshot was plain pale peach with white text and no discernible bottle, person or moving image, and the text had low contrast against it. The video is shown here as a labelled panel, not as a video."
- H2 "THE WORLD'S FIRST DISTILLED NON-ALCOHOLIC SPIRIT".
- H2 "SOLVING THE DILEMMA OF WHAT TO DRINK WHEN YOU'RE NOT DRINKING" + large empty white rounded rectangle panel + note panel "Note: below the “SOLVING…” heading there was a large, empty white rounded rectangle spanning most of the viewport, persisting across two 0.7-screen scrolls, with no image, video or text rendering in it."
- H2 "SHOP OUR BESTSELLERS" with products GARDEN 108 — $31.99, GROVE 42 — $31.99, SPICE 94 — $31.99, Ridgeline 142 PALOMAR — $31.99 + note panel "Note: the cookie dialog covered the centre of the page during scrolling, including part of the hero and product headings; it was not dismissed."
- H2 "EASY ALTERNATIVES TO YOUR FAVOURITE COCKTAILS".
- H2 "WHY NOT TRY THESE RECIPES".
- H2 "FOLLOW US ON INSTAGRAM".
- H2 "OUR STORY" + summarised prose "Ridgeline 142 is a distilled non-alcoholic spirit, with cocktail alternatives and recipes." + note panel "Note: the story prose above is summarised from the report, not quoted."
- H2 "JOIN THE Ridgeline 142 WORLD".
- H2 "DISCOVER MORE FROM Ridgeline 142".
- H2 "THE Ridgeline 142 WORLD".
- Footer (dark green): "Ridgeline 142", "OUR STORY", "CONTACT Ridgeline 142", Instagram, Facebook, Pinterest, H2 "Compliance Footer", "© DIAGEO 2026" + note panel "Note: the footer was only partly seen visually (dark-green footer); its links are present in the page structure. No clicks were made to dismiss the cookie dialog or the newsletter modal, so further scrolling did not advance the page behind them."
- Newsletter modal (static panel): "Sign up for 10% off your first purchase" + note panel "Note: the newsletter sign-up modal appeared spontaneously during scrolling. Its left-hand image was initially pending/blank (408 × 824 px) before a Grove 42 bottle image later rendered. The modal is shown here as a static panel; it does not block scrolling."
- Cookie dialog (central, fixed): heading "Our Use of Cookies" + full text "Our website uses cookies from Diageo and our partners to enhance your user experience, personalize content and show you more relevant adverts about our great products. Click ‘Accept all Cookies’ if you agree to the use of cookies by Diageo and our partners. Alternatively, click ‘Manage Cookies’ to understand more about our privacy and cookie notice and to choose the type of cookies you are happy for us to use." + buttons "Manage cookies", "Allow All", "Close" + note panel "Note: the cookie dialog is a central dialog, not a bottom strip. It was not visible in the immediate first or post-reload top view; it appeared during scrolling and on the 404 pages, where it covered the centre of the page. It was NOT dismissed."

SUB-PAGES (all redirect to /en-us/404, title "Oops Page Not Found | Ridgeline 142", H1 "ERROR 404"):
- pricing.html — "Oops, it looks like the page you were looking for is no longer here." + "BACK TO HOMEPAGE" + footer + cookie dialog + note panel "Note: /pricing redirects to /en-us/404 — there is no pricing content at this address. The interim page (blank pale-peach, title “Ridgeline 142 - Ridgeline 142”, no content) is not built; the final 404 page is built here. The cookie dialog was present on the 404 page too, covering the centre of the page, and was NOT dismissed."
- about.html — same 404 + note panel "Note: /about redirects to /en-us/404 — there is no about content at this address. The interim page (blank, title “Ridgeline 142 - Ridgeline 142”) is not built; the final 404 page is built here. The cookie dialog was present on the 404 page too, covering the centre of the page, and was NOT dismissed."
- blog.html — same 404 + note panel "Note: /blog redirects to /en-us/404 — there is no blog content at this address. The cookie dialog was present on the 404 page too, covering the centre of the page, and was NOT dismissed."
- contact.html — same 404 + note panel "Note: /contact redirects to /en-us/404 — there is no contact content at this address. The interim page (blank, title “Ridgeline 142 - Ridgeline 142”) is not built; the final 404 page is built here. The cookie dialog was present on the 404 page too, covering the centre of the page, and was NOT dismissed."
- careers.html — same 404 + note panel "Note: /careers redirects to /en-us/404 — there is no careers content at this address. The interim page (blank pale-peach with the cookie dialog, title “Ridgeline 142 - Ridgeline 142”) is not built; the final 404 page is built here. The cookie dialog was present on the 404 page too, covering the centre of the page, and was NOT dismissed."

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b172-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Promo bar rotating | tidak tercatat (rotasi tidak terverifikasi) | tidak tercatat | terverifikasi |
| 2 | Hero video polos peach | hero video tampil polos peach tanpa gambar/gerakan (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Persegi putih kosong di bawah "SOLVING…" | area kosong besar bertahan 2 langkah scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Gambar modal newsletter pending lalu tampil | gambar pending (408×824 px) lalu tampil (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | 1 gambar HTML pending saat load pertama | 1 gambar pending (24×24 px) (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | marquee-animation | 15s (terukur di CSS) | linear infinite | terverifikasi |
| 7 | fade-in-up | 1.2s (terukur di CSS) | ease-in-out forwards | terverifikasi |
| 8 | fade-in-up-10 | 1s (terukur di CSS) | cubic-bezier(0,0,0,1) forwards | terverifikasi |
| 9 | accordion-down / accordion-up | .2s (terukur di CSS) | ease-out | terverifikasi |
| 10 | spin / pulse | 1s / 2s (terukur di CSS) | linear infinite / cubic-bezier(.4,0,.6,1) infinite | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 14. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
