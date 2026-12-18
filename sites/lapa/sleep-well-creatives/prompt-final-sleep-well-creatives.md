# PROMPT FINAL — Folio System Studio (#841, Lapa, batch 169)

Replika 1:1 homepage Folio System Studio (https://foliosystemstudio.example) + 5 sub-halaman (SEMUA 404 polos identik "Page not found"), dari laporan inspeksi visual batch 169 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Homepage TIDAK PERNAH terbaca — splash loading menetap sepanjang observasi; konten di balik splash dibangun dari struktur halaman + panel catatan "tidak terverifikasi visual". JANGAN membangun &lt;video&gt; (15 &lt;video&gt; di HTML mentah, tidak satu pun teramati di browser).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://foliosystemstudio.example — dicek terminal 28 Nov 2026, homepage 132.381 byte, CSS 3 file, total 99.547 karakter (webflow.shared 95.202, lenis 381, netlify/bunny 3.973).
- Font: "Editorial", "NM_Light", "NM_Medium" (fallback Arial/Helvetica).
- Warna token: krem --soft #fef1d0; biru --color #0042af; biru gelap --dark-blue #010d6e; biru lembut --color-soft #4589f7; hitam --black #010101.
- Durasi & easing: spin 0.8s linear infinite; transition opacity 0.3s linear (bunny player), all 0.6s cubic-bezier(.625,.05,0,1), transform 0.15s ease-in-out, background-color 0.1s; Lenis smooth scroll (lenis.css ter-link).
- Layout & mobile: breakpoint max-width 991/767/479, min-width 768; ukuran H1 tidak tercatat di CSS.
- H1 di HTML mentah: 3 ("Folio System Studio", "Folio System Studio", "CREATIVE") — sama dengan struktur browser. 15 &lt;video&gt;; 12 &lt;img&gt;; 0 iframe; 0 "USD"; 0 "cookie"; 30 "loader".
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Latar krem #fef1d0, teks serif biru #0042af, aksen biru gelap #010d6e. Font Editorial untuk display.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Folio System Studio homepage (foliosystemstudio.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html):
- Loading splash (the only thing ever visible): cream lightly textured background, a small pale moon in a blue oval near the centre, blue serif text "Loading" / "Loading ...". "Enter Site" text that appeared briefly overlapping "Loading" after reload — with a note panel: "Note: the loading splash never cleared during the observation (initial visit, seven scroll steps, and after one reload). 'Enter Site' appeared briefly, overlapping 'Loading', after the reload; it was not clicked, so whether it would clear the splash was not tested."
- Note panel at the top of the main content: "Note: the sections below are from the page structure behind the splash. They were never seen visually — the splash covered the page the whole time."
- Hero (structure only): H1 "Folio System Studio", H1 "Folio System Studio", H1 "CREATIVE" + note panel "Note: these H1s are from the page structure behind the splash (not visually verified)."
- Services (H2 "Services"): "Photography", "Videography", "Graphics", "Marketing" + note panel (structure, not visually verified).
- Work (H2 "Work"): "The Folio System Studio Edit", "Dreamy Designs", "Sweet Dreams" + note panel (structure, not visually verified).
- About (H2 "About"): "Founder & Creative Director" + note panel (structure, not visually verified).
- Stats: "350+", "120+", "98%", "10+" — each with label "label tidak tercatat" + note panel "Note: client statistics from the page structure behind the splash; their labels were not recorded (not visually verified)."
- Footer: "hello@foliosystemstudio.example", "+1 (555) 123-4567", "123 Dream Street, Sleepy Hollow, NY 10591", "Mon - Fri: 9am - 6pm", "Sat: 10am - 4pm", "© 2025 Folio System Studio" + note panel "Note: footer contact details are from the page structure behind the splash and are BELUM TERVERIFIKASI — the phone number (+1 (555) 123-4567) and address ('123 Dream Street') look like placeholder/demo content."

SUB-PAGES (all five identical plain white 404):
- pricing.html, about.html, blog.html, contact.html, careers.html — Title "404 - Page not found". H1 "Page not found"; text "The page you are looking for doesn't exist or has been moved." Note panel: "Note: plain white 404 page — no navigation, home link, image, cookie banner or other content was observed."

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b169-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loading splash | splash "Loading" menetap sepanjang kunjungan (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 2 | "Enter Site" overlap | muncul sebentar setelah reload, tumpang tindih dengan "Loading" (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 3 | Pending image saat scroll | gambar pending bergerak saat scroll, (1017, 319) ke (1017, -381) (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 4 | Video di HTML mentah | 15 &lt;video&gt; di HTML mentah; tidak ada yang teramati di browser karena splash menutupi (terverifikasi terminal) | tidak tercatat | terverifikasi |
| 5 | Bunny player transitions | 0.3s / 0.6s (terukur di CSS) | linear / cubic-bezier(.625,.05,0,1) | terverifikasi |
| 6 | Spin keyframe | 0.8s (terukur di CSS) | linear infinite | terverifikasi |
| 7 | Lenis smooth scroll | Lenis smooth scroll (terverifikasi di CSS, file lenis.css ter-link) | tidak tercatat | terverifikasi |
| 8 | Halaman 404 tanpa animasi | tidak ada animasi teramati di halaman 404 (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Webflow transitions | 0.15s / 0.1s (terukur di CSS) | ease-in-out | terverifikasi |
| 10 | Animasi konten homepage | tidak tercatat (splash menutupi halaman; konten tidak pernah terlihat) | tidak tercatat | BELUM terverifikasi |

§8A counts: 10 baris (9V/1B/0X); sel Durasi/Easing terisi: 10. H1 counts: 3/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
