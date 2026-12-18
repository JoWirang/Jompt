# Final Prompt — Clearway 20 (#816)

Recreate the Clearway 20 portfolio website (https://clearway20.example) as a static replica. Source: Lapa. Observed 28 Nov 2026 by live visual inspection plus terminal inspection of the raw HTML/CSS.

## Design

- Dominant white/off-white background (#f0f0ee), near-black text (#1f1d1e), secondary #222, grey #807f7a, light grey #bfbfbb.
- Typography: "Right Grotesk Compact Dark" for headings, "PP Right Grotesk Spatial", "Pp Right Didone", "Ppplayground". Headings are huge and tight: hero display text fluid from 70px up to 384px; H2 fluid from 50px up to 192px. Container max-width 940px.
- Single-column vertical flow, generous section spacing, minimal decoration.

## Page structure (index.html)

- Sticky header: "Clearway 20", separator "|", "PORTFOLIO", "MENU" button, "LET'S TALK" button.
- Hero: large display text "Clearway 20" and "PORTFOLIO" — these are NOT H1 elements (plain divs with class heading-style-h1; the raw HTML contains zero `<h1>` tags, so build NO `<h1>` anywhere on any page). Short copy: "Custom web design & development, where creativity meets strategy." and "Your website should work as hard as you do." Buttons: "LET'S MAKE IT HAPPEN", "SCROLL DOWN TO EXPLORE". Hero video area is a labelled panel (video placeholder), NOT a `<video>` element: the real hero is a Gumlet iframe video, 0:20, looping, repeatedly "buffering" during observation.
- Stats row: 35+ PROJECTS DELIVERED; 12 SATISFIED CLIENTS; 6 YEARS OF EXPERIENCE; 2 AWARDS WON.
- About: heading "(ABOUT ME)". Buttons "LEARN MORE" and "LET'S CONNECT".
- Featured works (H2s: "Portfolio", "Featured", "WORKS"): six project cards, each labelled "Web Design & Development": (01) PORSCHE SPRINT CHALLENGE — 2026; (02) ACADEMY OF ROCK — 2025; (03) NAGGY'S — 2025; (04) PINEGOLD IRA — 2025; (05) ROVO — 2024; (06) JOMO — 2023. Button "VIEW ALL PROJECTS". Project images are labelled panels, not `<img>` elements.
- Testimonials: build NAMES ONLY — Matthew (Porsche Sprint Challenge), Jonathan (Academy of Rock), Sarah (Pinegold IRA), Emma (Rovo), James (Jomo) — each with a note panel stating "quote text not verified". NEVER write testimonial quote text.
- FAQ (H2 "FAQ"): eight questions exactly as listed in the spec — "What services do you offer?", "What is the process of working with you?", "How long does it take to build a website?", "Can you redesign my existing website?", "Do you work with international clients?", "How much does a website cost?", "What happens after my website goes live?", "Do you offer hosting and domain services?" — intro "Got questions? We've got answers."; answers are short summaries, not verbatim quotes.
- Information (H2 "Information"): a form with name, email and message fields, plus a note panel stating the fields were present in the page structure but the area appeared blank visually during observation.
- Footer: "THANKS FOR VISITING", "Let's work together!", "REACH OUT", "LET'S CHAT", "SAY HELLO", "HOME", "ABOUT", "WORKS", "INSTAGRAM", "X", "BEHANCE", "( P )", "( S )".

## Sub-pages (pricing.html, about.html, blog.html, contact.html, careers.html)

All five sub-paths show the IDENTICAL 404 template: display text "404", script text "Page not found", NO H1 and NO H2 on any of them. Header "Clearway 20 | PORTFOLIO" and footer "( P )", "HOME PAGE", "ABOUT", "|", "( S )", "INSTAGRAM", "BEHANCE" remain. Build all five exactly like this, without any `<h1>`.

## H1 per page

index: none. pricing: none (404). about: none (404). blog: none (404). contact: none (404). careers: none (404).

## Technical rules

- No `<video>`, no `<img>`, no inline `<script>` (external script src only). Videos and images are labelled panels / text placeholders.
- No cookie banner (none observed). No prices shown anywhere.
- Preloader: black overlay showing "Clearway 20 / PORTFOLIO" with a percentage counter that counts 0→100 in 2 seconds (1 second delay, even numbers only), then the overlay lifts away — matching the measured GSAP values.
- Breakpoints: 479 / 767 / 991 max-width; 768 / 1280 / 1440 / 1920 min-width.

## §8A

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Preloader counter (0→100) | 2 detik (+ delay 1 detik) | none | terverifikasi |
| 2 | Preloader layar hitam naik (0%→28%) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Video hero Gumlet 0:20 looping | 0:20 loop | tidak tercatat | terverifikasi |
| 4 | Video hero "buffering" berulang | buffering berulang (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Irisan gambar hero melebar saat scroll | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 6 | Section reveal saat scroll | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 7 | Embed video proyek Vimeo (6 iframe) | autoplay, loop (terverifikasi di HTML mentah) | tidak tercatat | terverifikasi |
| 8 | Animasi spin (CSS) | 0.8 detik | linear | terverifikasi |
| 9 | Transisi umum (CSS) | 0.3 detik | tidak tercatat | terverifikasi |
| 10 | Gambar homepage | 0 pending, 0 unavailable di semua cek | tidak tercatat | terverifikasi |

§8A: 7V / 3B / 0X — filled 9/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Homepage: 41,518 byte (curl 200). CSS: 1 file bersama Webflow, 164,517 karakter, + 2 blok `<style>` inline (2,508 karakter).
- 0 tag `<h1>` di HTML mentah — konsisten dengan observasi browser (heading hero adalah div.heading-style-h1 "Clearway 20").
- 0 tag `<video>` di HTML mentah. 7 `<iframe>`: 1 video hero Gumlet (autoplay, loop, muted, controls=false) + 6 embed Vimeo video proyek (autoplay, loop, muted, controls=0).
- "loader" muncul 43× di HTML mentah (struktur page-loader + atribut data-loader). Counter preloader (GSAP, inline JS): nilai 0→100, durasi 2 detik, delay 1 detik, ease "none", hanya angka genap.
- Font-size H1 (variabel CSS): clamp fluid 4.375rem (70px) s.d. 24rem (384px). H2: clamp 3.125rem (50px) s.d. 12rem (192px). Font: "Right Grotesk Compact Dark", "PP Right Grotesk Spatial", "Pp Right Didone", "Ppplayground".
- Warna: #1f1d1e (36×), #fff, #f0f0ee, #222, #807f7a, #bfbfbb.
- Animasi: satu-satunya keyframe di CSS adalah `spin .8s linear infinite`. Transisi: `all .3s`; `background-color .1s, color .1s`. Tidak ada token easing di CSS bersama (animasi digerakkan GSAP; durasi inline JS: 0.25 / 0.3 / 2).
- Breakpoint: 479 / 767 / 991 (max-width); 768 / 1280 / 1440 / 1920 (min-width). Container max-width 940px. prefers-reduced-motion: 0 aturan.
- 0 "cookie", 0 "USD" di HTML mentah.
- Konflik: copy hero di HTML mentah ("Custom web design tailored to your brand.") berbeda dari copy yang terbaca di browser ("Custom web design & development, where creativity meets strategy."). Build mengikuti observasi browser.
