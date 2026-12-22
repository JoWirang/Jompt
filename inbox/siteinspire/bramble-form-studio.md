---
title: Bramble Form Studio
sourceUrl: https://worth.agency/
siteType: Agency & Studio
author: tole
tags: agency, branding, portfolio, minimal, editorial
---

# Bramble Form Studio

## Role

You are a senior front-end designer-developer building a single-page marketing site for Bramble Form, a fictional independent design studio that makes brand identities, websites, packaging, and visual systems for ambitious small and mid-sized companies. Build it as one polished, self-contained page with semantic HTML, modern CSS, and a small amount of vanilla JavaScript for entrance reveals, hover states, a cursor image trail in the hero, and form chip selection. No frameworks, no external fonts, no external images: every visual is a labelled placeholder box built with CSS gradients and patterns.

## Goal

Recreate the feeling of a confident, editorial agency homepage: a very large, plain-spoken headline on a near-white ground, a short positioning statement, a generous grid of featured project cards with big media areas, and a closing project-enquiry form with budget and service chips. The page should feel calm and spacious, with one hot accent colour used sparingly, black text doing most of the work, and motion that is quick, springy, and never decorative for its own sake. A visitor should understand within seconds that this studio designs identities and websites, see proof in the project grid, and reach a low-friction enquiry form at the bottom.

## Rules

- Fictional content only: the brand, projects, people, places, prices, and copy in this specification are invented; keep them invented. Do not add real company names, real client names, or real social handles.
- All links are placeholders ending in `.example` (for example `https://brambleform.example/projects`), and the contact email is `hello@brambleform.example`. Never use a real domain.
- Media are labelled placeholder boxes: a coloured or patterned rectangle with a small centred label such as "Project cover — identity board". Do not hotlink images or video.
- Use only the measured palette in §1. Do not introduce extra hues; project placeholder art may reuse the palette tints in different proportions.
- Type is described by character only; use a local system sans stack. Do not load webfonts.
- Do not build a cookie banner, consent bar, newsletter pop-up, chat widget, or preloader. None of those belong on this page.
- Motion must respect `prefers-reduced-motion`: with it set, everything appears in its final state immediately and the cursor trail is disabled.
- Keep the page usable with JavaScript disabled: content visible, form fields labelled, chips replaced by ordinary checkboxes or radio inputs that still work.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, and these are the only hex values allowed anywhere in the build:

- Paper white `#FFFFFF` — page ground, card ground, form ground.
- Ink black `#000000` — headline and body text, footer ground accents, borders at full strength.
- Signal vermilion `#EB4726` — the single hot accent: logo mark dot, active nav underline, selected chip fill, submit button, small index numbers. Use it sparingly, well under five percent of any viewport.
- Pale rose `#F8D4D4` — soft tint panel behind the hero statement and behind two project placeholders.
- Mist grey `#F9F9F9` — alternating section ground and input fill.
- Pale mint `#D2FDD1` — one soft tint panel in the project grid and the form success state ground.
- Leaf green `#65AB65` — tiny status dot and success tick only; never a large fill.

Secondary text is ink black at reduced opacity rather than a separate grey hex. Hairlines are ink at roughly ten percent opacity. Placeholder art combines these tints with simple CSS shapes — oversized letterforms, concentric circles, diagonal stripes, grid lines — so each project cover looks designed rather than empty.

Typography character: a humanist grotesque sans with open apertures, even stroke weight, and a friendly but neutral voice; think of a clean neo-grotesque rather than a geometric or condensed face. Headlines are tight, with letter-spacing slightly negative and line-height close to 1.0. Body text is regular weight, line-height around 1.5. Labels and eyebrows are small, uppercase, letter-spaced, and medium weight. Scale, relative to a 16px root: hero headline roughly 4.5–5.5rem on desktop stepping down fluidly; section headings 2.5–3rem; project titles 1.5rem; body 1rem; small labels 0.8rem. Numbers in the budget chips use tabular figures if available. Corner radius is restrained: cards and media get a small radius (about 8–16px), chips and buttons are fully pill-shaped, inputs get about 12px. Shadows are almost absent; separation comes from ground-tint changes and hairlines, with at most one very soft shadow under the sticky header once scrolled.

## §2 Header and navigation

A slim sticky header sits on paper white with a hairline bottom border that only becomes visible after scrolling. Left: the wordmark "Bramble Form" in medium weight with a vermilion dot after it, linking to `https://brambleform.example/`. Centre or right: four text links — Studio, Projects, About, Contact — in 1rem medium weight, ink black, with a vermilion underline that grows from left to right on hover (see §8A). Far right: a pill button "Start a project" in ink black with white text, turning vermilion on hover. On narrow screens the links collapse behind a simple "Menu" button that opens a full-width white panel under the header with the same four links stacked at large size; the panel closes on link click or Escape. The header height is about 72px desktop, 60px mobile, and page content never hides beneath it.

## §3 Hero

The hero occupies most of the first viewport on paper white. At the top, a small uppercase eyebrow: "A design studio for brands, websites, and visual systems." Below it, the headline in very large tight type across two or three lines: "Distinctive design for brands people remember." The word "remember" may carry the vermilion accent or an underline stroke; keep the rest ink black. Under the headline, a supporting line at about 1.5rem: "Built with clarity, taste, and purpose." — with the three nouns separated by vermilion commas or dots. A row of small text links follows: "Notes and updates on our journal, portfolio feed, and social page" rendered as three underlined placeholder links, plus a "More about us" pill outline button.

Behind or beside the headline, a pale rose tint panel or a large placeholder media block labelled "Studio showreel — identity, web, packaging" anchors the composition; on desktop it can sit right of the text at roughly forty percent width, on mobile it stacks below. The hero is also where the cursor image trail lives on pointer-fine devices: as the visitor moves the mouse across the hero, small placeholder thumbnails (palette-tint cards with one-letter monograms) spawn at intervals along the path, scale and fade in with a spring, then shrink and fade out after about a second. Cap the number alive at once, throttle spawning by distance travelled, and never let the trail intercept clicks or cover text legibly — thumbnails sit behind the headline layer or at low opacity. On touch devices and with reduced motion, the trail does not run.

Entrance choreography: the eyebrow, headline lines, supporting line, and link row rise and fade in sequence on load, each line masked so it appears to slide up from behind its own baseline. The tint panel scales in gently behind them. Timings are in §8A; the whole sequence should feel settled within about two seconds.

## §4 Featured projects

A section heading row: eyebrow "Selected work", heading "Featured Projects", and a one-line description "Selected work across branding, websites, packaging, and digital systems." Below, a two-column grid on desktop (one column on mobile) of six project cards, with generous gutters and alternating vertical offsets so the grid feels editorial rather than mechanical — the right column starts lower, and card media heights vary between roughly 4:3 and 16:10.

Each card contains: a large placeholder cover labelled with its kind (for example "Cover — website homepage mock"), a title at 1.5rem, a one-line description in secondary text, and a small row of discipline tags (Identity, Website, Packaging, Motion). The whole card is one link to a placeholder project URL. On hover, the cover art scales very slightly inside its clipped frame, the title gains a vermilion underline or arrow, and a small circular "View" badge fades in at the cover corner. Six fictional projects:

1. "Northgate Innovation Quarter" — Website redesign for a research campus and its tenant community. Tags: Website, Digital system. Cover: pale mint panel with a grid of squares.
2. "Cabinet of Curiosities" — A premium digital platform for a collectible design and interiors shop. Tags: E-commerce, Art direction. Cover: pale rose panel with concentric circles.
3. "Vetro Lume" — Brand identity, website, and social design for a glass manufacturer. Tags: Identity, Website, Social. Cover: mist grey panel with tall vertical stripes.
4. "Ember Roast Co." — A coffee roastery identity with a flexible packaging system for different blends. Tags: Identity, Packaging. Cover: vermilion-tinted panel with oversized letter "E".
5. "Souk & Smoke" — A vibrant street-food identity with expressive bilingual type. Tags: Identity, Packaging, Environmental. Cover: pale rose panel with diagonal stripes.
6. "Atelier Karbon" — A premium website for a German automotive customisation studio. Tags: Website, Motion. Cover: ink panel with a thin white ring.

After the grid, a centred outline pill button "More projects" linking to `https://brambleform.example/projects`. Cards reveal on scroll with a rise-and-fade as they enter the viewport, staggered slightly within each row.

## §5 Studio statement strip

Between the projects and the form, a short full-width strip on mist grey restates the offer in large type: "We help you shape the idea before anyone builds it." with a supporting sentence about strategy, identity, and digital systems being designed as one thing, and three small numbered principles — "01 Clarity first", "02 Taste is a system", "03 Purpose over decoration" — each with a one-line explanation. This strip is quiet: no buttons, generous padding, hairline top and bottom. It reveals on scroll like the cards.

## §6 Project enquiry form

The closing section heading: "Tell us about your project", with a sub-line "We will help you understand what it could become." The form sits on paper white or mist grey in a two-column layout on desktop: left column holds the heading, a short reassurance paragraph, and direct contact details (`hello@brambleform.example`, a placeholder phone number, and "Studio visits by appointment"); right column holds the form itself.

Form fields, in order:

- Name (text input, required) and Email (email input, required), side by side on desktop.
- "Estimated budget" — a single-select chip group: "Still defining", "5K–10K USD", "10K–20K USD", "20K+ USD". Chips are pill outlines; the selected chip fills vermilion with white text.
- "What can we help with?" — a multi-select chip group: "Brand identity", "Website design and build", "Packaging", "Motion / 3D", "Not sure yet". Selected chips fill ink black with white text.
- Project details (textarea, four rows) with placeholder "Tell us about the brand, the audience, and what success looks like."
- A privacy line in small secondary text: "By submitting this form, you agree to our Privacy Policy." with "Privacy Policy" as a placeholder link.
- Submit button: full-width or large pill, vermilion, white text, "Submit enquiry".

Validation is inline and gentle: empty required fields get a vermilion hairline and a short message under the field; no alert boxes. On submit, the button shows a brief sending state, then the form is replaced by a pale mint success panel with a leaf-green tick: "Thank you — your enquiry is in. We reply within two working days." Nothing is actually sent anywhere; this is a front-end replica. Chips must be real radio/checkbox inputs styled as pills so keyboard and screen-reader behaviour stays correct, with a visible focus ring.

## §7 Footer

A compact footer on ink black with white text, or on paper white with a strong top hairline — choose the ink version for a clear full stop. Contents: the wordmark with vermilion dot; a line "More work on our journal, portfolio feed, and social page" as three placeholder links; a "Prefer a PDF? Download our studio profile" link with a small download arrow; a row of the four nav links repeated; and a bottom row with "© 2026 Bramble Form Studio" on the left and "Privacy" / "Imprint" placeholder links on the right. Footer links underline in vermilion on hover. Keep it short — no sitemap columns, no newsletter field.

## §8A Motion Table

Timings below come from rendered observation of the reference page in two viewports plus its measured styles; anything not observed is marked "not recorded" rather than estimated. Spring-sampled reveals are described by their rendered duration and character.

| Trigger | Element | Effect | Duration | Easing / character |
|---|---|---|---|---|
| Page load | Hero background tint panel | Fades / settles in behind headline | 1000 ms, after 400 ms delay | cubic-bezier(0.22, 1, 0.36, 1) |
| Page load | Hero headline block | Rise and fade, masked line reveal | 600 ms, after 400 ms delay | Spring-sampled, slight overshoot, settles clean |
| Page load | Supporting line / statement block | Rise and fade | 800 ms, after 1200 ms delay | cubic-bezier(0.81, 0.19, 0.21, 0.89) |
| Page load | Small header/hero detail element | Fade in late | 200 ms, after 2000 ms delay | Spring-sampled, gentle |
| Scroll into view | Project cards and section blocks (desktop) | Rise and fade reveal | 400–500 ms | Spring-sampled with small overshoot |
| Scroll into view | Project cards and section blocks (mobile) | Rise and fade reveal | 400 ms | Spring-sampled with small overshoot |
| Hover | Nav and text links | Vermilion underline grows left to right; colour shift | 150 ms colour transition measured in styles; underline timing not recorded | Ease-out character |
| Hover | Project card | Cover art scales slightly inside frame; "View" badge fades in | not recorded | Smooth, restrained |
| Hover | Buttons and chips | Fill colour swap to vermilion or ink | not recorded | Quick, no bounce |
| Pointer move in hero | Cursor image trail thumbnails | Spawn along path, scale 0.5→1 and fade in, then scale down and fade out after roughly 1 s visible | Spring in/out; exact rendered ms not recorded | Spring, stiffness around 300, damping around 30 (script literal) |
| Click | Budget / service chips | Selected fill swaps instantly with a short colour transition | not recorded | Linear-feeling, immediate |
| Submit | Form → success panel | Cross-fade / rise swap | not recorded | Gentle |
| Any | Looping ambient animation | None observed | — | — |

Reveal behaviour: elements start slightly translated down and transparent, then settle to place once; they do not re-hide when scrolled past again. Stagger within a row is small and comes from entry order rather than long delays. Nothing on the page pulses, marquees, or loops.

## Responsive

Breakpoints measured in the reference styles: large desktop from 1500px, desktop 1200–1499px, tablet 810–1199px, and mobile below 810px. Both a desktop viewport (1440×900) and a mobile viewport (390×844) were observed rendered; the page is substantially taller on mobile because everything stacks.

- At 1200px and above: two-column project grid with offset right column, hero text and tint panel side by side, form in two columns, full nav visible.
- 810–1199px: project grid stays two columns with tighter gutters, hero headline steps down, form columns narrow but remain side by side until space runs out.
- Below 810px: single column everywhere; nav collapses to a Menu button and panel; hero headline around 2.6–3.2rem; project cards full width with 4:3 covers; name/email fields stack; chips wrap onto multiple lines and remain at least 44px tall as touch targets; footer rows stack with generous spacing.
- The cursor trail is desktop-pointer only and never appears on touch layouts.
- Fluid type between breakpoints is preferred over hard jumps for the hero headline; section padding scales from roughly 120px vertical on desktop to 64px on mobile. Horizontal page padding is about 40px desktop, 20px mobile, with a max content width around 1400px.

## What does not exist

- No cookie or consent banner, and no replication of one.
- No preloader, splash screen, or intro gate; content is present immediately, motion only settles it in.
- No carousel, slider, marquee, or auto-playing media.
- No pricing table, team grid, testimonial wall, logo cloud, blog index, or FAQ on this homepage.
- No search, account, cart, or language switcher.
- No dark-mode toggle; the single ink footer is the only dark area.
- No real photography or video files — every visual is a labelled placeholder.
- No looping or ambient animation anywhere.

## Build

Build one self-contained page. Structure: header, main with hero, featured projects, statement strip, enquiry form, then footer. Use semantic landmarks, one `h1`, section headings as `h2`, project titles as `h3`. CSS custom properties hold the seven palette colours; no other hex values appear. Placeholder covers are divs with layered gradients and a centred label chip. JavaScript is small and progressive: an IntersectionObserver adds a revealed class to cards and blocks (with a no-JS fallback that shows everything), the mobile menu toggles, chips are native inputs styled via `:checked` and `:focus-visible`, the form validates and swaps to the success panel without navigating, and the hero cursor trail runs only on fine pointers without reduced-motion preference, spawning throttled thumbnails that clean themselves up. Keep total custom script modest; no libraries.

## Verify

- Header, hero, six project cards, statement strip, enquiry form, and footer all render at 1440×900 and 390×844 with no horizontal scroll and no overlap.
- Only the seven palette hex values appear in the stylesheet; accent vermilion is visibly sparing.
- Every link ends in `.example`; the only email is `hello@brambleform.example`; no real brand, client, or place names anywhere.
- Hero entrance completes in about two seconds in the order panel → headline → supporting line → late detail; scroll reveals fire once per card at 400–500 ms; hover underlines and card zooms feel quick and restrained.
- Cursor trail spawns only in the hero, only with a fine pointer, never blocks clicks, and is absent with reduced motion or on touch.
- Chips are keyboard-operable with visible focus, single-select for budget and multi-select for services; empty required fields show inline errors; a valid submit shows the mint success panel.
- With JavaScript disabled, all content is visible and the form fields and chips still work as native controls.
- With `prefers-reduced-motion`, no rise, scale, or trail animation plays and final states show immediately.
