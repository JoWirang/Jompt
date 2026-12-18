# PROMPT FINAL — Alder Systems 104 (#887, SiteInspire, batch 178)

Replika 1:1 homepage Alder Systems 104 (https://aldersystems104.example) + 5 sub-halaman (/pricing, /blog, /careers 404 halaman putih kosong; /about → /studio dan /contact render), dari laporan inspeksi visual batch 178 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Tidak ada harga di situs ini. Tidak ada testimoni yang dibangun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystems104.example — dicek terminal 28 Nov 2026, homepage 222.300 byte (HTTP 200), CSS eksternal TIDAK ADA yang direferensikan di HTML mentah; 7 blok &lt;style&gt; inline, total 157.520 karakter.
- Font: "ABC Monument Grotesk" (Medium/Regular/Mono Trial Regular), "Inter" (Display/Variable), "Suisse BP Int'l" (Regular/Regular Italic).
- Warna token: #000, #fff, #f4f5f2, #404040, #0d0d0d, #ebebeb, #2b2b2b, #09f.
- Durasi & easing: TIDAK ADA aturan animation / @aldersystems104 / transition shorthand di inline &lt;style&gt; (hanya "ease" ×1). Inline style video: transition opacity 0.4s ease (×15).
- Layout & mobile: breakpoint 810/1100/1200/1600px; radius 100px (×1); font-size 22/12/16/13/18px.
- H1 mentah: 6 (3× "Tap to enter" + 3× "Alder Systems 104 Design Studio"); 15 &lt;video&gt;; 0 &lt;iframe&gt;; 0 &lt;img&gt;; 0 USD.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Hitam dominan (#000) dengan teks putih di homepage dan /contact; putih di 404; abu-abu terang #f4f5f2 di /studio; aksen peach/tan untuk persegi solid; font "ABC Monument Grotesk" untuk display dan "Inter" untuk body.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Alder Systems 104 homepage (aldersystems104.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html, title "Alder Systems 104 Design Studio"):
- Black background. Top: H1 "Alder Systems 104 Design Studio" (white on black, level 1).
- Centre: white pill "Hello →" + note panel that the pill was present on the first load only and absent after the single reload and on returning to the homepage later.
- Persistent bottom bar: "Alder Systems 104." (bottom left), "OSL,NO" (bottom centre), "CET" + live clock + small sun icon (bottom right).
- Video panel: labelled "Unable to play media." (disabled), not playing.
- Note panel: the whole viewport below the header and above the bottom bar was black and empty on every load, including after the reload; no homepage content renders visually beyond the black intro screen; scrolling and PageDown produced no visible movement, so the page appears to be held on this black intro screen until the "Hello" control is used (not clicked); the structure at the time of checking contained only the video, the H1, the location/time and a dark-mode control. No tagline, introduction, services, work, pricing, testimonial or other body copy is built.

SUB-PAGES:
- pricing.html / blog.html / careers.html (title "404 — Alder Systems 104 Design Studio") — 404s. Blank white page: only "Alder Systems 104 Design Studio" at the top and the bottom bar "Alder Systems 104." / "OSL,NO" / "CET" + clock. No pricing/blog/careers copy, no heading or body copy visible. H1 in the structure is "Alder Systems 104 Design Studio" + note panel that the 404s show no visible "404" message in the viewport — the 404 classification comes from the tab title.
- about.html (title "Studio — Alder Systems 104 Design Studio") — light-grey background. Top: "Alder Systems 104 DESIGN STUDIO;" in the left column, then "/ FOLLOW US" with "Instagram (at)aldersystems104.example" and "Linkedin Alder Systems 104 Design Studio", and "/ RECOGNITIONS" with "329 Design Awards" and the award bodies "D&AD / FWA / Awwwards / The Webby Awards / Cannes Lions / ADC*E". Two short introductory paragraphs (summarised): the studio describes itself as an Oslo design studio, founded in 2009, working across brand, digital and motion, and refers to its people and approach. Label "Selected work →" below them. Solid peach/tan rounded rectangle at lower right (labelled panel: no visible image or video content in it). H1 in the structure is "Alder Systems 104 Design Studio"; the other top labels were not marked as headings, so their heading level is not distinguished. Bottom bar.
- contact.html (title "Contact — Alder Systems 104 Design Studio") — black background. Top, three columns. First, "Alder Systems 104 DESIGN STUDIO;" with "Alder Systems 104(at)aldersystems104.example", "+47 993 06 000", "Thorvald Meyers gate 9, 0555 Oslo, Norway", and "Applications & Internships" with "workoslo(at)aldersystems104.example". Second, "CONTACT;" with "Christoffer Nøkleby" — "CEO / Partner" — "christoffer(at)aldersystems104.example", and "Svein Haakon Lia" — "Creative Director / Founding Partner" — "svein(at)aldersystems104.example". Third, "FOLLOW US;" with "Instagram (at)aldersystems104.example" and "Linkedin Alder Systems 104 Design Studio". Same solid peach/tan rounded rectangle at lower right (labelled panel). H1 in the structure is "Alder Systems 104 Design Studio"; the column labels were not marked as headings, so their heading level is not distinguished. Bottom bar.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b178-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Transisi opacity video (inline style) | 0.4s ease (terukur di HTML mentah, inline style video) | ease (terukur di HTML mentah) | terverifikasi |
| 2 | Transisi CSS | BELUM TERAMATI (tidak ada file CSS yang direferensikan di HTML mentah) | tidak tercatat | BELUM terverifikasi |
| 3 | Keyframes CSS | BELUM TERAMATI (tidak ada file CSS yang direferensikan di HTML mentah; tidak ada @aldersystems104 di inline &lt;style&gt;) | tidak tercatat | BELUM terverifikasi |
| 4 | Easing CSS | BELUM TERAMATI (tidak ada file CSS yang direferensikan di HTML mentah) | tidak tercatat | BELUM terverifikasi |
| 5 | Jam CET live (bottom bar) | tidak tercatat (jam berjalan, interval tick tidak terverifikasi) | tidak tercatat | terverifikasi |
| 6 | Pill "Hello →" hilang setelah reload | tidak tercatat (durasi perubahan tidak terverifikasi) | tidak tercatat | terverifikasi |
| 7 | Layar intro hitam persisten (homepage tidak pernah render) | layar hitam persisten di semua view browser, konten tidak pernah render (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | 15 &lt;video&gt; di HTML mentah | 15 &lt;video&gt; di HTML mentah (terukur terminal; 1 di struktur browser, "Unable to play media." disabled) | tidak tercatat | terverifikasi |
| 9 | 0 &lt;img&gt; di HTML mentah | 0 &lt;img&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |
| 10 | 0 &lt;iframe&gt; di HTML mentah | 0 &lt;iframe&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (7V/3B/0X); sel Durasi/Easing terisi: 4. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
