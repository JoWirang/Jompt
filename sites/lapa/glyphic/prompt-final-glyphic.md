# Final Prompt — Alder Systems 86 (#818)

Recreate the Alder Systems 86 Biotechnologies website (https://aldersystems86.example) as a static replica. Source: Lapa. Observed 28 Nov 2026 by live visual inspection plus terminal inspection of the raw HTML/CSS.

## Design

- Dominant white background (#ffffff / #E8E9F5), dark grey text #2C2D32, secondary #383B3E, red-orange accent #F74117.
- Typography: "fontPrimary" (woff2, weights 400 and 500), fallback Arial. Text sizes in CSS: 1.2–3.4rem; large hero text 7rem. Radius: 100%, 0.4rem, 0.5rem, 1rem, 9999px. Breakpoints: min-width 768 / 1024 / 1280 / 1440.
- Single-column vertical flow, generous section spacing.

## Page structure (index.html)

- Header: navigation "Technology", "About Us", "Careers", "Contact Us".
- Hero: headline "Next generation protein sequencing"; H1 "Protein Sequencing by Expansion (ProSE™)". Buttons "Contact Us" and "Learn More". Amino-acid letters shift vertically on scroll and the hero figures change (scroll-driven).
- Loader: pale-grey overlay showing "Alder Systems 86//bio" with a percentage counter that rises to 100% in about 5 seconds, then disappears (reload value; first load took more than 10 seconds — recorded in §8A).
- Technology: H2 "Introducing ProSE™"; pinned section with three stages that rotate/zoom on scroll: Stage 1 — SAMPLE PREPARATION; Stage 2 — MOLECULAR EXPANSION; Stage 3 — READ THE CODE. Plus a comparison table of ProSE vs other methods.
- About: H2 "Alder Systems 86 Biotechnologies"; a patent-number strip that moves horizontally on scroll; 2025 news/press including Nature and Nature Biotechnology.
- Stats: 100M; 10x; 20,000; 8; 4.5x faster; 2x more; 100x coverage; 80% accuracy.
- Careers: H2 "Careers"; "View Job" button; six roles: Head of IT; Manufacturing Engineering Manager; Scientific Communications Lead; Software Engineer, Controls; Staff Software Engineer, Controls; Test Development Engineer.
- Full-screen image "THE NEXT GREAT CHAPTER IN PROTEOMICS" — build as a labelled panel, not an image.
- Contact: H2 "Contact" and "Get in Touch!". Address: 200 E 6th St, Suite 2E, Austin, Texas 78701, USA. Emails: hello@aldersystems86.example and hello@aldersystems86.example. Social: LinkedIn, X, YouTube, Instagram.
- Footer: links Technology, About Us, Careers, Contact Us, Privacy Policy, Terms of Service; "© 2025 Alder Systems 86 Biotechnologies"; "Subscribe to our mailing list".
- Press: NAMES ONLY — Matthew S., Vivien Marx, Lena — each with a note panel "quote text not verified". NEVER write press quote text.

## Sub-pages (pricing.html, about.html, blog.html, contact.html, careers.html)

All five show the IDENTICAL 404 template: H1 "404 Error", H2 "Oops... Page Not Found", "Go to Home" button. Header and footer remain. Build all five exactly like this.

## H1 per page

index: "Protein Sequencing by Expansion (ProSE™)". pricing: "404 Error". about: "404 Error". blog: "404 Error". contact: "404 Error". careers: "404 Error".

## Technical rules

- No `<video>`, no `<img>`, no inline `<script>` (external script src only). Videos and images are labelled panels / text placeholders.
- No cookie banner (none observed). No prices shown anywhere.
- The raw HTML contains 1 `<video>` tag (loop muted autoplay, mp4 on onrender.com) that never appeared in the browser page content — do NOT build it as a video element; the conflict is recorded in the spec. The 5 "USD" occurrences in the raw HTML are inside embedded job-board JSON (salary ranges) and are not visible prices — do NOT build them.

## §8A

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Loader load pertama ("Alder Systems 86//bio" 0%) | lebih dari 10 detik (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Loader reload (mencapai 100%) | sekitar 5 detik | tidak tercatat | terverifikasi |
| 3 | Huruf amino-acid bergeser vertikal + figur hero berubah | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Section Technology pinned (stage 1–3) | scroll-driven (pinned) | tidak tercatat | terverifikasi |
| 5 | Strip nomor paten (scroll horizontal) | scroll-driven (horizontal) | tidak tercatat | terverifikasi |
| 6 | Transisi umum (CSS) | 0.55 / 0.8 / 0.9 detik | cubic-bezier(.68,-.55,.27,1.55) | terverifikasi |
| 7 | Transisi clip-path (CSS) | 0.45–0.9 detik | cubic-bezier(.77,0,.18,1) | terverifikasi |
| 8 | Animasi arrowBounce (CSS) | 1.5 detik / 2 detik | cubic-bezier(.785,.135,.15,.86) / ease-in-out | terverifikasi |
| 9 | Animasi rotation / rotate (CSS) | 1 detik / 0.7 detik | linear / ease-in-out | terverifikasi |
| 10 | Video di HTML mentah (1 tag video) | loop, autoplay (terverifikasi di HTML mentah) | tidak tercatat | terverifikasi |

§8A: 9V / 1B / 0X — filled 13/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Homepage: 225,629 byte (curl 200). 2 Next.js CSS files: 55,267 + 2,101 byte = 57,368 characters.
- 1 `<h1>` in the raw HTML: "Protein Sequencing by Expansion (ProSE™)".
- 1 `<video>` in the raw HTML: loop, muted, autoplay, playsInline, src mp4 on onrender.com — not observed in the browser page content. 0 `<iframe>`. 0 "cookie", 0 "loader" in the raw HTML.
- 5 "USD" in the raw HTML — ALL inside embedded job-board JSON (Greenhouse salary ranges, e.g. $111,725–$161,900, Berkeley, CA). Not visible prices; not built.
- Fonts: "fontPrimary" (woff2 files, weights 400 and 500), fallback Arial.
- Colors: #2C2D32 (12×), #ffffff, #E8E9F5, #F74117 (accent), #383B3E.
- Animations: arrowBounce 1.5s cubic-bezier(.785,.135,.15,.86) / 2s ease-in-out infinite; rotate .7s ease-in-out forwards; rotation 1s linear infinite. Other keyframes: arrowRoll, arrowRollDown, arrowRollLeft, arrowRollRight, float, link, link-test, rotateFull, scrollDownAnimation.
- Transitions: dominantly .55s/.8s/.9s cubic-bezier(.68,-.55,.27,1.55) (34×); clip-path .45–.9s cubic-bezier(.77,0,.18,1) (12×). Duration classes: duration-300, duration-500 (1× each).
- Font sizes: 1.2–3.4rem, 7rem hero, 19rem. Radius: 100%, .4rem, .5rem, 1rem, 9999px. Breakpoints: min-width 768/1024/1280/1440. prefers-reduced-motion: 0 rules.
