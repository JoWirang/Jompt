# PROMPT FINAL — Meridian Studio 99 (#832, Lapa, batch 167)

Replika 1:1 homepage Meridian Studio 99 (https://meridianstudio99.example) + 5 sub-halaman (hanya /about yang hidup; /pricing, /blog, /contact, /careers SEMUA 500), dari laporan inspeksi visual batch 167 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. JANGAN membangun &lt;h1&gt; di halaman 500 (tidak ada H1 live). TANPA harga, TANPA cookie banner, TANPA video/iframe di mana pun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudio99.example — dicek terminal 28 Nov 2026, homepage 57.103 byte, 8 file CSS Nuxt (total ~10.859 byte).
- Font: tidak tercatat (tidak ada font-family di CSS).
- Warna token: krem pucat #f8f6f3; hitam #0e0807; putih #fff.
- Durasi & easing: transition clip-path 1s cubic-bezier(.14,1,.34,1) .2s; transition color .8s cubic-bezier(.14,1,.34,1); transition opacity .4s/.6s/.8s (sebagian cubic-bezier(.14,1,.34,1)); transition transform .8s/1s cubic-bezier(.14,1,.34,1). Easing tersering cubic-bezier(.14,1,.34,1) (7×). Keyframes: tidak ada. Animation shorthands: tidak ada.
- Layout & mobile: breakpoint min-width 1024 (27×), min-width 1240, max-width 1023/767; radius tidak tercatat; ukuran teks tidak tercatat; prefers-reduced-motion 0 aturan.
- H1 di HTML mentah: 1 — "Gathering the few who move the many"; browser membaca H1 "Meridian Studio 99 at your doorstep"; build mengikuti browser. 0 &lt;video&gt;, 0 &lt;iframe&gt;, 0 "USD", 0 "loader" di HTML mentah.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Krem pucat (#f8f6f3) dengan teks hitam (#0e0807); hero sebagian besar kosong; section thesis hitam; tipografi serif ringan.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Meridian Studio 99 homepage (meridianstudio99.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Header: script logo "Meridian Studio 99", "About", "Journal", "Contact", "Careers".
- Hero: H1 "Meridian Studio 99 at your doorstep"; centred script "Meridian Studio 99" logo. Note panel: the hero was largely blank in screenshots — a pale cream viewport showing only the header pill and, on one view, a centred script "Meridian Studio 99" logo — although the H1 is present in the page content; the raw-HTML H1 reads "Gathering the few who move the many" and the build follows the browser observation.
- Work With Us (H2 "Work With Us"): summary "Meridian Studio 99 designs, plans and hosts company offsites."
- THE PEOPLE (H2 "THE PEOPLE"): black thesis section; note panel that the text started very low-contrast and brightened line by line as the page was scrolled.
- THE PLACE (H2 "THE PLACE"); Offsites (H2 "Offsites"); THE PURPOSE (H2 "THE PURPOSE"); THE Meridian Studio 99 WAY (H2 "THE Meridian Studio 99 WAY"): section summaries only.
- Join the community (H2 "Join the community"): community sign-up; note panel about the large empty pale areas around the community section (may be intentional minimal spacing).
- Open Roles (H2 "Open Roles"): "Operations Lead", "Logistics & Travel Coordinator".
- Footer: "This is the room. These are the people. We are Meridian Studio 99." + "INSTAGRAM" and "CONTACT" links + script logo.

SUB-PAGES:
- pricing.html / blog.html / contact.html / careers.html — identical 500 error pages: no H1/H2; "500" + "Cannot read properties of null (reading 'find')" on a white-to-mint/blue gradient; note panel that the page failed with a 500 error and no prices could be obtained. Titles: pricing "Meridian Studio 99"; blog "500 - Internal Server Error | Nuxt"; contact "500 - Internal Server Error | Nuxt"; careers "Meridian Studio 99".
- about.html — title "Meridian Studio 99 | About"; H2 "WHO WE ARE"; H1 "ABOUT US"; "We are a team of Meridian Studio 99" / "obsessives."; note panel that the opening sentence appeared in pale grey, fading in. Below-top headings from the page content (not scrolled to visually): "A word from Meridian Studio 99", "MEET THE Meridian Studio 99 TEAM" (Garrett Fowler, Tyler DiValerio, Jessica Hoffman), "SELECT CLIENTS". Footer as on the homepage.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b167-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero blank | hero sebagian besar kosong — viewport krem pucat, hanya header pill + logo script (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 2 | Thesis text brightens | teks thesis hitam mencerah baris demi baris saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 3 | Sections fade in | section-section berikutnya fade-in saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 4 | Empty pale areas | area krem kosong besar di sekitar community (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 5 | Clip-path transition | transition clip-path 1s cubic-bezier(.14,1,.34,1) .2s ada di CSS | cubic-bezier(.14,1,.34,1) | terverifikasi |
| 6 | Opacity transitions | transition opacity .4s/.6s/.8s cubic-bezier(.14,1,.34,1) ada di CSS | cubic-bezier(.14,1,.34,1) | terverifikasi |
| 7 | Transform transitions | transition transform .8s/1s cubic-bezier(.14,1,.34,1) ada di CSS | cubic-bezier(.14,1,.34,1) | terverifikasi |
| 8 | Color transitions | transition color .8s cubic-bezier(.14,1,.34,1) ada di CSS | cubic-bezier(.14,1,.34,1) | terverifikasi |
| 9 | 500 error pages | 4 dari 5 subpage 500 (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 10 | Video/iframe di HTML mentah | 0 &lt;video&gt;, 0 &lt;iframe&gt; di HTML mentah; 1 &lt;h1&gt; mentah ("Gathering the few who move the many") vs H1 browser | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 9. H1 counts: 1/0/1/0/0/0 (index/pricing/about/blog/contact/careers).
