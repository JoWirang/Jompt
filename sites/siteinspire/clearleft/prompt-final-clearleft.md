# PROMPT FINAL — Halcyon Co 52 (#891, SiteInspire, batch 179)

Replika 1:1 homepage Halcyon Co 52 (https://halcyonco52.example) + 5 sub-halaman (/pricing, /blog, /careers 404 template sama; /about load; /contact load), dari laporan inspeksi visual batch 179 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Tidak ada harga di situs ini. Tidak ada testimoni di homepage.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyonco52.example — dicek terminal 28 Nov 2026, homepage 31.162 byte (HTTP 200), CSS 1 file eksternal (/v6-assets/css/main.css, 80.746 byte) + 1 blok &lt;style&gt; inline (322 karakter).
- Font: Gilroy (heading) + Adelle Sans (body). Stack persis: heading "Gilroy","Avenir","Century Gothic",-apple-system,"Helvetica Neue","Segoe UI","Roboto",sans-serif; body "Adelle Sans","Droid Sans",-apple-system,"Helvetica Neue","Segoe UI","Arial",sans-serif.
- Warna token: tidak tercatat (tidak ada daftar token warna yang diekstrak dari CSS yang diambil).
- Durasi & easing: logo swipe 0.4s cubic-bezier(0.39,0.575,0.565,1) 0.8s forwards (inline &lt;style&gt;, @halcyonco52 swipe: stroke-dashoffset 150% → 0); keyframes a .5s/1s cubic-bezier(.48,.43,.56,.82) both (0% opacity:0, translateY(5px)); b .5s ease-out 2s forwards / 1s cubic-bezier(.48,.43,.56,.82) 1s both (0% opacity:0); c .5s cubic-bezier(.39,.575,.565,1) .75s (0% translateX(0)); transisi .2s cubic-bezier(.39,.575,.565,1), all .18s, all .5s cubic-bezier(.61,1,.88,1) (--smooth-ease), border .3s ease-out, color .1s/.2s; easing tersering ease (×21), cubic-bezier(.39,.575,.565,1) (--confident-ease, ×8).
- Keyframes: a, b, c, swipe.
- Layout & mobile: container max-width 80.75rem; breakpoint 30rem/40rem/50rem/75rem/1292px; prefers-reduced-motion: reduce (×1).
- H1 mentah: 1; 0 &lt;video&gt;; 0 &lt;iframe&gt;; 12 &lt;img&gt;; 0 USD.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih dominan dengan teks hitam #1a1a1a; font "Gilroy" untuk heading dan "Adelle Sans" untuk body; container max-width 80.75rem.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Halcyon Co 52 homepage (halcyonco52.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text.

HOMEPAGE (index.html, title "Strategic design partners: website design, UX design,… | Halcyon Co 52"):
- Header: "Halcyon Co 52" logo + nav "Services", "Work", "Thinking", "Events", "About", "Contact".
- H1 (visible, large): "Your strategic design partner".
- Intro (summarised): Halcyon Co 52 partners with ambitious organisations to establish design as a strategic capability — designing websites and digital services while helping clients build their own capacity and expertise. Link "Email us about your design challenge".
- "Early bird tickets on sale" (H2) + "Clear Insight" (H3) + "23 April, 2027" + "Brighton, UK" + "Announcing Clear Insight: A conference about understanding people more deeply".
- "We’re hiring" (H2) + "Freelance with us" (H3) + summarised freelance copy (Halcyon Co 52 is always interested in teaming up with talented freelancers with a range of expertise).
- "The Halcyon Co 52 Podcast" (H2) + "Episode 16 ‘Design Research’ available now."
- Featured work (H2 + tagline + "Read the case study", no dates or categories shown): "Embedding a modern approach to impactful digital design" — "How do you begin to bring an ambitious strategic vision to life?"; "Forming a strategic design partnership for a SaaS product" — "How do you get the best value from an outside agency?"; "Redesigning a digital culture" — "How do you thrive in a space where the customer experience can make or break the success of your business?" + note that the Virgin Holidays logo is visible in the card image (labelled image panel).
- "Latest thinking" (H2) + 3 article cards: "Announcing Clear Insight: A conference about understanding people more deeply" (label "News", author Luke Hay); "A considered approach to generative AI in front-end development" (label "Viewpoint" / "Tiny Lesson", author Sam O’Neill); "Yippee IA: Six principles for creating a successful information architecture" (label "Tiny Lesson", author Chris How) + note that the names are author attributions, not testimonials.
- "You’re unique" (H2) + summarised copy (Halcyon Co 52 prefers to tailor its approach specifically for each client and invites discussion of a collaborative partnership) + "Richard Rutter, Cofounder" + link "Email Rich about your design challenge".
- Footer: newsletter "Sign up to our newsletter" + field "Email address" + button "Sign up" + summarised newsletter copy (sent once a month, a round-up of latest news and handpicked hyperlinks covering design, technology and culture); links "The team", "Join us", "Hire us", "Podcast", "Privacy", "Equal opportunities", "Sustainability policy"; social Instagram, LinkedIn, Medium, Flickr, YouTube, Vimeo; hello@halcyonco52.example; "68 Middle Street, Brighton, BN1 1AL, United Kingdom"; "Copyright © 2005-now Halcyon Co 52 Ltd. All rights reserved." No phone in the footer.
- NO cookie banner anywhere. 0 video, 0 iframe on every page. No movement or animation was observed in the browser; pages appeared static.

SUB-PAGES:
- pricing.html / blog.html / careers.html (title "Halcyon Co 52 | Halcyon Co 52") — 404s, identical template: H1 "404" + H2 "Page not found" + "We couldn’t find the page you were looking for. We’ll check and see if we can fix the problem." + "In the meantime, you can:" + links "Find our more about the services we offer" (spelling as shown), "Read our latest thinking", "Get in touch" + "You’re unique" section below + normal footer + note panel that the 404 is text only with no 404 illustration, and the decoded image in the top view is the "You’re unique" photograph beginning below the 404 text.
- about.html (title "About Halcyon Co 52, an independent design partner | Halcyon Co 52") — sub-nav "The team" and "Join us" + H1 "A champion for design in your organisation" + intro "We believe in advancing the practice of design to improve people's lives and transform organisations for the better. Now more than ever, we all need great design." + H3 "WE'RE DRIVEN TO BE" + H2s "Boldly curious", "Committed allies", "Tailored to fit" + "About" underlined in the header + normal footer + note panel that no HTML image was in the top viewport.
- contact.html (title "Contact | Halcyon Co 52") — H1 "Get in touch" + intro "Let’s start a conversation. We’re a friendly bunch who relish the chance to talk about design projects and events, either on screen, in our studio near the beach, or in person at your place." + H3 "Let’s talk about your project" + text introducing "Richard Rutter" as a cofounder who helps clients shape and scope projects + "book a time" link + "Speak to us — Email Halcyon Co 52 about your design challenge or call us on +44 7879 696620" + "Contact" underlined in the header + pending portrait panel (labelled, blank white at sampling) + note panel that the phone is shown only on the /contact top and the fuller address "The Biamp Building, 68 Middle Street, Brighton, BN1 1AL", what3words "///crowned.tones.enter" and coordinates "50° 49' 18.156\" N 0° 8' 34.728\" W" were in the page structure below the top intro + normal footer.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b179-base" exactly once in style.css. No preview images.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Logo streak swipe (inline &lt;style&gt;) | 0.4s, delay 0.8s, forwards (terukur di CSS inline, swipe) | cubic-bezier(0.39,0.575,0.565,1) (terukur di CSS) | terverifikasi |
| 2 | Keyframe a (fade + naik 5px) | .5s / 1s (terukur di CSS) | cubic-bezier(.48,.43,.56,.82) (terukur di CSS) | terverifikasi |
| 3 | Keyframe b (fade) | .5s, delay 2s, forwards / 1s, delay 1s (terukur di CSS) | ease-out / cubic-bezier(.48,.43,.56,.82) (terukur di CSS) | terverifikasi |
| 4 | Keyframe c (geser horizontal) | .5s, delay .75s (terukur di CSS) | cubic-bezier(.39,.575,.565,1) (terukur di CSS) | terverifikasi |
| 5 | Transisi umum | .2s (terukur di CSS) | cubic-bezier(.39,.575,.565,1) (terukur di CSS) | terverifikasi |
| 6 | Transisi all (smooth-ease) | .5s (terukur di CSS) | cubic-bezier(.61,1,.88,1) (terukur di CSS, --smooth-ease) | terverifikasi |
| 7 | Transisi border | .3s (terukur di CSS) | ease-out (terukur di CSS) | terverifikasi |
| 8 | Transisi color | .1s / .2s (terukur di CSS) | cubic-bezier(.39,.575,.565,1) (terukur di CSS) | terverifikasi |
| 9 | 0 &lt;video&gt; di HTML mentah | 0 &lt;video&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |
| 10 | 12 &lt;img&gt; di HTML mentah | 12 &lt;img&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |

§8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 17. H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
