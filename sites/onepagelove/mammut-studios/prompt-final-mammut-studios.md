# ChronoBox Prime — Digital Design Studio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds clean Dutch-language studio sites 1:1 on a pale blue ground, with soft blob shapes, a live clock and a quiet cookie panel.

## Goal
Rebuild ChronoBox Prime (https://chronoboxprime.example), a Rotterdam digital design studio, as one self-contained `index.html`: the homepage plus a hash-routed 404 view that stands in for /pricing, /about, /blog, /contact and /careers. Dutch copy verbatim (it is the site's language). Tab title "ChronoBox Prime – Built to grow & designed to stand out"; 404 title "Pagina niet gevonden (404) – ChronoBox Prime".

## Rules
- Copy headings, buttons and labels verbatim. Long body copy was only summarised in the source notes: keep it short and plain, do not invent claims.
- No prices anywhere. Testimonials show names and roles only; quote text was not verified. FAQ answers were not opened — show "Answer not recorded".
- Colours: pale blue page, dark ink, dark button. Font: generic grotesk sans (ui-sans-serif, system-ui).
- Motion uses the measured ease cubic-bezier(.625,.05,0,1): intro drop 0.6s, intro rise 0.8s, line rise 0.9s, blob in 0.85s, blob morph 12s ease-in-out infinite (delay 1.6s), transitions transform 0.6s / opacity 0.45s. Respect `prefers-reduced-motion`.
- The four work videos are CSS poster placeholders (no `<video>`). The cookie panel is non-blocking, bottom right, on every view.

---

# Replica Specification

## §1 Identity
ChronoBox Prime — "Digital Design Studio", Rotterdam. Email "hello@chronoboxprime.example". No address or phone.

## §2 Navigation
Logo "C"; links "Diensten", "Werk", "ChronoBox Prime Monthly"; dark button "Samenwerken".

## §3 Hero
Eyebrow "Digital Design Studio". H1 "Built to grow & designed to stand out". Bottom left "2 plekken vrij vanaf januari 2027"; "Scroll down". Buttons "Bekijk ons werk", "Boek een kennismaking". Soft blob shapes morph slowly.

## §4 Work — "Het werk waar we trots op zijn"
Four tiles (video posters): "Kinto Café" — "Branding & Website"; "De Praktijk" — "Branding, Design & Website"; "GRWN" — "Branding & Website"; "Van der Berk" — "Branding & Website". Button "Bekijk alle projecten".

## §5 Studio
"Een studio die meedenkt — van het eerste idee tot het laatste detail." Short text: a small Rotterdam studio helping ambitious brands grow through strategy, design and websites. Button "Ontdek ChronoBox Prime Monthly".

## §6 Process — "Zo werken we samen"
Sub-heads "Waarom ons kiezen", "Hoe wij het aanpakken", "Wat dat jou oplevert". Steps: "01 Kennismaking", "02 Strategie", "03 Ontwerp", "04 Ontwikkeling", "05 Lanceer & groei".

## §7 Why — "Waarom ChronoBox Prime?"
"Sterke merken", "Design dat blijft hangen", "Websites die werken", "Snel van start", "Eén partner voor alles", "Geen kleine lettertjes".

## §8 Testimonials — "Wat klanten zeggen"
Auto-advancing carousel "1/3" → "2/3" → "3/3": Joris Veldman — Founder, Northbrand; Bram Kuipers — Operationeel Directeur, Leafree; Lin de Groot — Eigenaar, Kinto Café.

## §9 FAQ
"Wat kost een website?", "Hoe snel kunnen we starten?", "Werken jullie ook met bestaande merken?", "Wat is ChronoBox Prime Monthly?", "Wie is het gezicht achter ChronoBox Prime?", "Werken jullie ook buiten Rotterdam?".

## §10 CTA and footer
"Klaar om op te vallen?" + "Start een project". Footer: "hello@chronoboxprime.example", "Rotterdam" with a live ticking clock, "©2026 ChronoBox Prime", "Privacy", "Algemene voorwaarden", "Certified Site Partner", columns "Diensten" / "Studio" / "Volg" (LinkedIn, Instagram).

## §11 Cookie panel
"We gebruiken een cookie om te zien wie er belangstelling heeft. Is dat goed?" + "Privacy" + "Weigeren" / "Accepteren". Fixed bottom right; does not block scroll.

## §12 404 view (#/404)
Same nav; pill "Foutcode 404"; H1 "Deze pagina is uitgestorven" (rises in slowly); short line that this page once existed and is now only a story, while the studio and its work live on; button "Bekijk ons werk"; giant "404" bottom left.

## §8A Motion Table
| # | Motion | Duration | Easing |
|---|---|---|---|
| 1 | Intro drop / rise / line rise | 0.6s / 0.8s / 0.9s | cubic-bezier(.625,.05,0,1) |
| 2 | Blob in / morph | 0.85s / 12s infinite, delay 1.6s | ease-osmo / ease-in-out |
| 3 | Transform / opacity transitions | 0.6s / 0.45s | cubic-bezier(.625,.05,0,1) |
| 4 | Rotterdam clock | ticks every second | — |
| 5 | Testimonial carousel auto-advance | interval not measured | — |

## Responsive
Breakpoints 640/768px: nav collapses, tiles and grids stack to one column.

## What Does Not Exist
Prices, quote texts, FAQ answers, address, phone, playable video.

## Build
One `index.html`, inline CSS/JS, hash router for the 404 view, clock via `setInterval`, carousel every 5s (stand-in).

## Verify
Seven H2s in order; five steps; six reasons; counter cycles "1/3"–"3/3"; cookie panel dismisses; no external requests.
