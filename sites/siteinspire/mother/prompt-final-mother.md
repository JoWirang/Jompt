# PROMPT FINAL — Northbound 23 (#905, SiteInspire, batch 181)

Replika 1:1 homepage Northbound 23 (https://northbound23.example → https://northbound23.example) + 5 sub-halaman (/contact live; /pricing, /about, /blog, /careers 404 identik), dari laporan inspeksi visual batch 181 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Tidak ada harga di situs ini. Tidak ada teks testimoni — bangun panel "quote text not verified" dengan nama klien saja. PENTING: homepage adalah kanvas desktop-like (BUKAN halaman linear) — jendela mengambang, dock fixed di bawah; H1 "Welcome to Northbound 23 in London"; alamat "London,E2 7DD" ditulis persis tanpa spasi setelah koma.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northbound23.example — dicek terminal 28 Nov 2026, homepage 133.345 byte (HTTP 200), 1 file CSS eksternal (Next.js, 107.272 byte) + 7 blok &lt;style&gt; inline (4.309 karakter), total ~111.581 karakter.
- Font: Basis, Basis Mono, Rongel (file woff2 bernama hash).
- Warna token: tidak tercatat (tidak ada token warna bernama di CSS yang dicek).
- Durasi & easing: --speed .65s, --md-speed .3s, --slow-speed .6s; --x-speed 13s, --y-speed 7s (inline di HTML); spin 5s linear infinite; audio-title-ticker 14s linear infinite; blink 1s ease-in-out infinite; linear-loader 3s ease-in-out infinite; w-audio-bar 1.2s var(--delay) ease-in-out infinite (--delay .05/.1/.3/0s); progress var(--speed,4s) linear (→ .65s); progress-end var(--speed,.3s) ease-in (→ .65s); mother-knows-flash .2s ease-in-out 2; quiz-change-answer 1s cubic-bezier(.895,.03,.685,.22) forwards paused; x var(--x-speed) linear infinite alternate (13s); y var(--y-speed) linear infinite alternate (7s). Transisi: transform var(--speed) cubic-bezier(.785,.135,.15,.86); transform .3s ease-in-out; opacity var(--md-speed) ease-in-out; background-size var(--slow-speed), color var(--md-speed).
- Keyframes: audio-title-ticker, blink, linear-loader, mother-knows-flash, progress, progress-end, quiz-change-answer, spin, w-audio-bar, x, y.
- Layout & mobile: breakpoint max 767px, 768px, 1024px, 1280px, 1536px, 1900px.
- H1 mentah: 0 (H1 di-render JS); 0 &lt;video&gt;; 0 &lt;iframe&gt;; 14 &lt;img&gt; di HTML mentah; 0 USD.
- Yang BELUM TERAMATI: token warna bernama; durasi gerakan kanvas saat scroll (tidak ada di CSS).
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Kanvas hitam #000, teks terang #f2f2f2, font Basis; jendela putih dengan teks gelap #111; jendela "Welcome" oranye-coklat #b56a3c; dock pill putih translusen fixed di bawah tengah; wordmark "Northbound 23" 160px.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Northbound 23 homepage (northbound23.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text. Do NOT invent copy.

HOMEPAGE (index.html, title "Northbound 23 London"):
- Header: small plaid logo text "Northbound 23" (top left) + nav Home / Work / Info / Praise / News / Contact.
- Labelled background photo panel (a black-and-white photograph of stairs with a dog statue, behind the floating windows; on first load 0 images were decoded; after reload 8 were decoded).
- Floating white/coloured windows (each a section):
  - "Welcome" window (orange-brown): H1 "Welcome to Northbound 23 in London" + short paragraph (Northbound 23 is an independent creative company concerned with making the best of everything) + note panel (the large lower part of the "Welcome" card appeared as a plain orange-brown gradient with no picture, video or further content visible).
  - Window: H3 "Explore Motherverse".
  - "Mission" window: H3 "Let&rsquo;s make the best of everything." + short paragraph (Mission: making the best of everything) + link "More about Northbound 23".
  - "Work" window: H2 "Work" + 5 projects, each H3 + short line(s): "Netflix" — "We gave Netflix an identity that never stops."; "IKEA" — "A World of Everyday Inspiration" — "We made IKEA an everyday national treasure."; "Anthropic" — "We made Anthropic feel more human."; "KFC" — "Chicken, chicken, chicken" — "We make KFC the most loved, most ordered."; "M&amp;S" — "We put M&amp;S on the best-dressed list." + link "View all work" + note panel (no years and no categories were shown for the five featured projects).
  - "Praise" window: H2 "Praise" + "(12)" + empty H3 + note panel (the testimonial heading itself was empty in the page content; the praise entries appeared as grey bars; no testimonial text was observed, so no quote text is built — client names only, with a "quote text not verified" panel) + "5" + "1" + 4 client entries, each name + "Quote text not verified" panel: "Netflix", "Amazon", "Ikea", "KFC" + link "View all praise".
  - "News" window: H2 "News" + H3 "Happenings" + 5 entries, each an empty H4 + labelled grey-bar panel (grey square thumbnail and grey text bars; no title, date or copy visible) + note panel (all five "Happenings" entries remained unrendered in every view, including after reload; a vertical scrollbar was visible on the window).
  - "Info" window: H2 "Info" + H3 "We are an independent creative company, proudly making the best of everything." + summarised paragraph (Northbound 23 is a creative company with offices and practices) + offices/practices list, each H3 + one line: "Northbound 23 Design" — "Northbound 23's design practice."; "Northbound 23 AI" — "Work with leading AI companies."; "Northbound 23 Social" — "A social-first agency."; "Northbound 23 Media" — "Media for people who hate media."; "Northbound 23 London" — "The founding office, established 1996 in London."; "Northbound 23 New York" — "2003"; "Northbound 23 Los Angeles" — "2005"; "Northbound 23 Toronto" — "2014"; "Northbound 23 Shanghai" — "2014"; "Northbound 23 Singapore" — "2023" + link "More about Northbound 23" + "We are hiring" + link "Open Positions" + note panel (the "We are hiring" / "Open Positions" area is present in the page content, with no role titles visible in the sampled views).
  - "Get in touch" window: H2 "Send us an email" + H6 "New Business" + mailto hello@northbound23.example + H6 "Fame" + mailto hello@northbound23.example + H6 "Recruitment" + mailto hello@northbound23.example + H6 "Creative Portfolios" + mailto hello@northbound23.example; H2 "Find us online" + links "Linkedin" / "Instagram"; H2 "Get in touch" + H6 "Address" + "Biscuit Building, 10 Redchurch Street" + "London,E2 7DD" + H6 "Phone" + "+44 (0)207 012 1999" + note panel (the address second line is shown exactly as written, without a space after the comma: "London,E2 7DD"; no separate footer bar or end-of-page footer was reached during the scroll).
- Very large "Northbound 23" wordmark along the bottom.
- Fixed pill-shaped dock at the bottom centre: Home / Work / Info / Praise / News / Contact.
- NO footer, NO cookie banner anywhere.

404 PAGES (pricing.html, about.html, blog.html, careers.html — all identical, title "Northbound 23 London"):
- Labelled background photo panel (the same stairs-and-dog photograph and the large "Northbound 23" wordmark sit behind the error dialog; 1 image decoded on this page).
- Centred grey error dialog: display text "Error" + red cross + "Error 404" + "Page not found" + "Home" button (link to index.html) + note panel (no heading, intro copy, price or other content was observed on this 404 page; the same "Error" dialog appears identically on /pricing, /about, /blog and /careers).
- Large "Northbound 23" wordmark + fixed dock.

CONTACT (contact.html, title "Northbound 23 London | Contact"):
- Labelled background photo panel (a photograph showing the number "10" on a door/window and a red-brick building, with a small red sign at the bottom left; 2 images decoded on this page).
- White window: H1 "Contact. Let&rsquo;s chat. Get in touch by phone, or email." + short line (the office is open and a team member is available) + H2 "Send us an email" + H6 "New Business" + mailto hello@northbound23.example + H6 "Fame" + mailto hello@northbound23.example + H6 "Recruitment" + mailto hello@northbound23.example + H6 "Creative Portfolios" + mailto hello@northbound23.example; H2 "Find us online" + links "Linkedin" / "Instagram"; H2 "Get in touch" + H6 "Address" + "Biscuit Building, 10 Redchurch Street" + "London,E2 7DD" + H6 "Phone" + "+44 (0)207 012 1999" + note panel (the address second line is shown exactly as written, without a space after the comma: "London,E2 7DD").
- Large "Northbound 23" wordmark + fixed dock.

H1 counts: index 1, pricing 0, about 0, blog 0, contact 1, careers 0.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Spin | 5s linear infinite (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 2 | Audio title ticker | 14s linear infinite (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 3 | Blink | 1s ease-in-out infinite (terukur di CSS) | ease-in-out (terukur di CSS) | Terverifikasi |
| 4 | Linear loader | 3s ease-in-out infinite (terukur di CSS) | ease-in-out (terukur di CSS) | Terverifikasi |
| 5 | W-audio-bar | 1.2s ease-in-out infinite, delay .05/.1/.3/0s (terukur di CSS) | ease-in-out (terukur di CSS) | Terverifikasi |
| 6 | Progress | .65s linear — var(--speed) (terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 7 | X drift | 13s linear infinite alternate — var(--x-speed) (terukur di CSS/HTML) | linear (terukur di CSS) | Terverifikasi |
| 8 | Y drift | 7s linear infinite alternate — var(--y-speed) (terukur di CSS/HTML) | linear (terukur di CSS) | Terverifikasi |
| 9 | Mother-knows-flash | .2s ease-in-out ×2 (terukur di CSS) | ease-in-out (terukur di CSS) | Terverifikasi |
| 10 | 0 &lt;video&gt; di HTML mentah | 0 &lt;video&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 19. H1 counts: 1/0/0/0/1/0 (index/pricing/about/blog/contact/careers).
