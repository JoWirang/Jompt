# Alder Systems Digital — Freelance Web Designer Portfolio (1:1 Replica Prompt)

## Role
Rebuild the Alder Systems Digital portfolio homepage, its blog page and its 404 state as a self-contained, accessible reference reconstruction. This is a replica, not a redesign.

## Goal
Reproduce the minimal white homepage: lowercase wordmark, black `open +` pill, two-line H1, bottom-left `Anfrage stellen`, the dark intro frame with stacked project images (first load only), selected projects, services, testimonial name, contact call and the giant footer wordmark. Page copy stays in German exactly as observed.

## Rules
- Use only this prompt and `spesifikasi-patrick-tischendorf.md`; do not browse or copy source assets.
- No video, audio, image files, iframes, external fonts, scripts or network requests. Project images are labelled CSS placeholders.
- Never invent testimonial quote text; only the name is known. Render a labelled "quote text not verified" panel.
- The `open +` menu was never opened; do not invent its contents (a simple overlay with the known page links is acceptable).
- No prices exist. No cookie banner.
- Support narrow screens, keyboard use and `prefers-reduced-motion` (the source has 6 reduced-motion rules).

---

# Replica Specification

## §1 Identity
Alder Systems Digital is a freelance web designer and no-code developer with 8+ years of experience and 60+ projects, based near a northern German city (Lindenhof). Tab title: `Alder Systems Digital | Webdesigner & Flowbuild Developer`. Type: a geometric grotesque; use a generic sans-serif stack. Colours: text `#000`, greys `#212121` / `#22201c`, blue `#2d40ea`, dark `#050505`, white background. The site uses smooth scrolling and an intro loader.

## §2 Header and hero
Top left: lowercase wordmark `Alder Systems Digital.`; top right: black pill `open +`. H1 on two lines: `Webdesigner & Flowbuild Developer`. Bottom left link: `Anfrage stellen` (no form). No sub-copy in the first viewport.

## §3 Intro frame
On first load only: a dark full-screen frame with stacked project images, entering with `enter-cinema` (0.85s, cubic-bezier(0.16,1,0.3,1), delay 0.45s) and leaving with `exit-cinema` (0.55s, cubic-bezier(0.32,0,0.67,0)).

## §4 About
H2 `Hi, ich bin Alder Systems Digital!` with a short intro: web designer and no-code developer, 8+ years, 60+ projects, based near Lindenhof.

## §5 Selected projects
H2 `Ausgewählte Projekte`. H3 `AREA NORD` (01), H3 `BIRKENHOF` (02), H3 `TP WORKS` (03). Link `Alle Projekte`. Large white gaps around the projects were observed.

## §6 Services
H2 `Womit kann ich dir helfen?` with H2 `Webdesign`, H2 `Entwicklung`, H2 `...und mehr`. Service copy: `Einzigartige und funktionale Designs für deinen Auftritt im Web.`

## §7 Testimonials
H2 `Das sagen meine Kunden`; H3 `Katja Brenner`; panel "quote text not verified".

## §8 Contact and footer
H2 `LASS UNS STARTEN!` with `Du hast eine Idee oder ein konkretes Projekt? Melde dich gerne, ich freue mich von dir zu hören.` Footer: very large H2 `Alder Systems Digital.`, `hello@aldersystemsdigital.example`, `+49 30 5550 1234`, `© 2026`, `Impressum`, `Datenschutzerklärung`, column labels `Website`, `Socials`, `Portfolio`.

## §9 Subpages
- Blog: H1 `Mein Blog für interessante Themen im Bereich Flowbuild und Webdesign`; toggle `Liste` / `Raster`; posts `After Hours` — `Wie ich zu Flowbuild gefunden habe` — `FLOWBUILD` — `2026`, and `Still Rooms` — `Mein Webdesign-Prozess` — `EINBLICKE` — `2026`.
- pricing, about, contact, careers: 404 with H3 `Inhalt nicht gefunden!`, `Die Seite existiert nicht oder wurde gelöscht.`, link `zur Startseite`; tab title `Not Found`.

## §8A Motion Table

| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | enter-cinema (intro in) | 0.85s, delay 0.45s | cubic-bezier(0.16,1,0.3,1) | Verified |
| 2 | exit-cinema (intro out) | 0.55s | cubic-bezier(0.32,0,0.67,0) | Verified |
| 3 | spin | 0.8s infinite | linear | Verified |
| 4 | Transform transition | 0.3s | cubic-bezier(.25,1,.5,1) | Verified |
| 5 | All / opacity transitions | 0.4s / 0.2s | cubic-bezier(.645,.045,.355,1) / ease | Verified |
| 6 | Smooth scroll | mechanism | mechanism | Verified |
| 7 | No video, no iframe | n/a | n/a | Verified |

## Responsive
Not observed. Let the H1 scale with `clamp()`, stack services and footer columns on narrow screens.

## What Does Not Exist
No prices, no testimonial quote text, no contact form, no video, no cookie banner, no sub-copy in the hero.

## Build
One `index.html` with inline CSS and JS. Hash routes: `#/` home, `#/blog`, and `#/pricing`, `#/about`, `#/contact`, `#/careers` for the 404 state. The intro frame plays once per load and is skipped under reduced motion. `Liste` / `Raster` toggles the blog layout.

## Verify
Intro frame plays on first load only; all German copy above appears verbatim; blog toggle works; no network requests.
