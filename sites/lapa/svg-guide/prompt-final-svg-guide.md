# FINAL PROMPT — harborcraft58.example (#810, Batch 162)

Replicate the harborcraft58.example website (harborcraft58.example) as a static 6-page replica: index, pricing, about, blog, contact, careers. All copy must come from the visual inspection report. Do not invent copy. Where the report says something was not recorded, build a note panel saying so instead of inventing.

## DESIGN

- Next.js, near-white background #fafafa, text #141414 / #000 / #444 / #202020, muted #9ca3af, borders #e8e8e8.
- Fonts: system sans for body, system monospace for code/labels, serif-free display for the title. The real font family names were not resolved from the CSS (only Next.js hashed variables __sans_3973d8 / __mono_35f10b / __title_ba0593) — use system fallbacks and note this. H1: 60px mobile / 110px md / 130px xl, leading 0.98, tracking tight, centered.
- Border radius: .25rem, 9999px, .5rem, .375rem. Breakpoints: 640 / 768 / 1024 / 1280 / 1536 px.
- No images: every visual is a labelled text panel, never an `<img>`. No video elements (0 in raw HTML). No inline `<script>`; external script src only.
- **No footer.** The original site has no footer — the page ends at the FAQ followed by a large pale decorative SVG strip with no text. Build no footer element.

## HEADER

Links: "Curriculum", "Teacher", "Testimonials", "FAQ", "Join the course ($199)".

## HOMEPAGE

- Title: "Interactive SVG Animations".
- H1: "Interactive SVG Animations".
- H2s (non-testimonial, in order): "Build scroll animations in SVG", "The SVG animation course that doesn't suck", "What you'll learn", "Your future SVG projects", "How it works", "What students say", "Meet your teacher", "Frequently asked questions", "Who's your teacher?", "Learn SVG animation from the best in the game."
- Hero: a large SVG illustration (labelled panel). Offers: "Join the course ($199)" and "Watch the trailer" (a link/button — not clicked during observation; no video player confirmed; build it as a link with a note panel).
- Course summary (summarised): a course teaching scroll-driven SVG animation, aimed at beginners and at designers/developers wanting practical, project-based learning.
- Course facts: "3 hours", "17 video lessons", "5 projects".
- Curriculum — 4 modules with lesson counts: "Getting started" (2), "Animation basics" (3), "Scroll animations" (6), "Advanced techniques" (4). Project examples: hero animation, loading animation, infographic, scroll-triggered illustration.
- Teacher: Cassie Evans, described as an "SVG & animation expert" (biography summarised, not quoted at length).
- Testimonials: names only — Chris Coyier, Dave Rupert, Daniel Eden, Chris Ferdinandi, Sarah Drasner, Rachel Andrew, David Darnes, Cassie Evans — plus a note panel "quote text not verified". The testimonial H2s are large quoted headings; their text is NOT quoted.
- Price: "$199" throughout, including "Join the course ($199)" and the enrolment box; crossed-out "$249" with "Save $50". Enrolment box: "Lifetime access", "17 video lessons", "5 projects", "Downloadable source files", 30-day money-back guarantee.
- FAQ — 5 questions (answers summarised: beginner-friendly, lifetime access, refund guarantee): "Who is this course for?", "What will I learn?", "How long do I have access to the course?", "What if I'm not happy with the course?", "Do I need any prior knowledge?"
- End of page: FAQ, then a large pale decorative SVG strip with no text. No footer.

## 404 PAGES (pricing / about / blog / contact / careers)

- Title: "404: This page could not be found". H1: "404". H2: "This page could not be found." Plain, mostly blank white page with centred text only. No cookie banner, image, video, iframe or other content.

## NOT BUILT

No cookie banner (none observed anywhere). No video/iframe. No footer. No testimonial quote text. No long biographical paragraphs (summarised).

## ANIMATION

No movement could be verified from the still screenshots. Measured CSS: transition .15s cubic-bezier(.4,0,.2,1) (3×). Keyframes glitch-one and glitch-two exist in CSS but no usage was found in CSS or HTML.

## §8A

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Transisi | transition .15s cubic-bezier(.4,0,.2,1) (3×) ada di CSS | cubic-bezier(.4,0,.2,1) | terverifikasi |
| 2 | Keyframes glitch | keyframes glitch-one, glitch-two ada di CSS; pemakaian tidak tercatat (tidak di CSS maupun HTML) | tidak tercatat | terverifikasi |
| 3 | Ilustrasi SVG hero | gerakan tidak terverifikasi dari stills | tidak tercatat | terverifikasi |
| 4 | Portrait testimoni | 6 portrait testimoni decoded (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Gambar first load | first load 1 pending (24×24) lalu 0 pending, 0 unavailable (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Animasi scroll-driven | halaman tentang animasi SVG scroll-driven; gerakan tidak terverifikasi dari stills | tidak tercatat | terverifikasi |
| 7 | FAQ + strip dekoratif | statis; strip SVG dekoratif pucat tanpa teks | tidak tercatat | terverifikasi |
| 8 | Halaman 404 | polos, tanpa animasi teramati | tidak tercatat | terverifikasi |
| 9 | "Watch the trailer" | link tidak diklik; video tidak terkonfirmasi | tidak tercatat | terverifikasi |
| 10 | Posisi scroll setelah reload | reload mengembalikan posisi scroll ke area FAQ (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A: 10 baris — 10V / 0B / 0X. Filled: 5/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Site: Next.js. Homepage 768,327 bytes. 1 CSS file, 31,327 characters. Downloaded 28 Nov 2026; nothing blocked.
- Fonts: Next.js hashed variables __sans_3973d8 / __mono_35f10b / __title_ba0593 (@harborcraft58-face woff2 files); real family names not resolved from CSS.
- H1: class font-title, text-6xl (60px) mobile / md:text-[110px] / xl:text-[130px], leading 0.98, tracking-tight, mx-auto.
- Animations: 0 animation shorthands in CSS. Keyframes glitch-one, glitch-two defined but no usage found in CSS or HTML.
- Transitions: .15s cubic-bezier(.4,0,.2,1) (3×). Most frequent easing: cubic-bezier(.4,0,.2,1) (3×), ease-out (1×), cubic-bezier(0,0,.2,1) (1×).
- Breakpoints: 640 / 768 / 1024 / 1280 / 1536 px.
- Colors: #fafafa, #141414, #000, #9ca3af, #fff, #444, #e8e8e8, #202020.
- Border radius: .25rem, 9999px, .5rem, .375rem.
- Other font sizes: 110px, 3.75rem, 3.5rem.
- prefers-reduced-motion: 0 rules.
- Raw HTML: 0 `<video>`, 0 iframe, 0 loader, 0 cookie.
- Raw H1 = browser H1 ("Interactive SVG Animations").

## H1 COUNTS

1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
