---
title: Helixara — Protein Sequencing by Expansion
sourceUrl: https://www.glyphic.bio
siteType: Landing Page
author: tole
tags: biotech, proteomics, scroll-story, accordion, careers
---

# Helixara — Protein Sequencing by Expansion

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page
biotechnology company site as a faithful, self-contained replica. The page is a
long, chaptered scroll story: a full-screen hero, a three-step technology
explainer, a company chapter with a patent ticker, a careers chapter, and a
contact chapter with a form and newsletter signup. Every company name, product
name, address, and figure in this specification is fictionalised placeholder
copy; keep the structure, proportions, typography scale, and motion behaviour,
and swap in the fictional copy exactly as written below.

## Goal

Produce one responsive page that reads like a printed scientific journal crossed
with a product launch film. The visitor should understand, in order: (1) the
company sequences proteins by physically expanding them, (2) how the three-step
method works, (3) why the company exists and what intellectual property it
holds, (4) which roles are open, and (5) how to get in touch. The page must
feel quiet, precise, and expensive: vast white space, near-black ink, one hot
vermilion accent used sparingly, oversized headlines split into individually
animated characters, small mono-style chapter counters, and imagery presented
as labelled placeholder boxes rather than real photography.

## Rules

- Build a single page; no routing, no backend, no real form submission. Forms
  validate locally and show an inline thank-you state.
- Use only the fictional copy in this specification. Never invent real company
  names, real addresses, or real patent numbers.
- Email and link placeholders use the `.example` suffix only, for example
  `hello@helixara.example` and `https://helixara.example/careers`.
- All photography and video are labelled placeholder boxes with a caption
  describing the intended media (for example "Placeholder: looping abstract
  molecular render, muted, autoplay"). Do not hotlink external media.
- Do not include any cookie banner, consent dialog, popup, or tracking notice.
- Motion must respect `prefers-reduced-motion`: disable character staggers,
  marquees, and looping bounces, and show content in its final state.
- Interactive elements need visible focus states and full keyboard operation,
  including the technology accordion and the mobile menu.
- Keep the accent colour rare: chapter dots, active states, small markers, and
  hover underlines only. The page is overwhelmingly white and charcoal.

# Replica Specification

## §1 Palette and type

Measured palette (use these values, no others):

- Paper white `#FFFFFF` — page background, dominant surface.
- Ink charcoal `#2C2D32` — body text, headlines, footer background in inverted
  blocks.
- Soft periwinkle wash `#E8E9F5` — pale section tint behind the technology and
  contact chapters.
- Vermilion `#F74117` — the single accent: chapter dots, active accordion
  markers, link underline sweeps, small status pills.
- Graphite `#383B3E` — secondary text, hairline borders at reduced opacity,
  inactive accordion titles.
- Powder blue `#AABDD5` and sage mist `#C5CDC9` — muted tints inside media
  placeholder boxes and diagram fills only.

Typography: one grotesque sans family throughout, tight line-height (about
1.05–1.2), normal weight for headlines (never bold-black), generous letter
spacing only on small uppercase labels. Base body size is large, roughly
24px on desktop, scaling down on mobile. Headlines are very large — hero and
chapter titles approach a tenth of the viewport width — and are split into
per-character spans so each glyph can translate and rotate independently
during scroll reveals. Small metadata (chapter numbers, years, counters,
patent rows) sits in a smaller size with tabular figures. Uppercase micro
labels use wide tracking. Buttons are pill-shaped outline buttons with a
small arrow glyph; the arrow rolls on hover.

Layout system: full-bleed sections, content inset by a consistent page
margin, a fixed header about 5rem tall, hairline rules separating rows, and
chapter furniture repeated in every section — a small circled chapter number,
the chapter name, and the current year, arranged like a journal folio.

## §2 Loader and fixed header

On first load a brief loader shows a large percentage counter in parentheses,
for example "( 0% )" counting up, over the paper-white background, then lifts
away to reveal the hero. Keep it under a couple of seconds and skippable by
scroll or click; with reduced motion, skip it entirely.

The fixed header carries the wordmark "Helixara" at left as a pill outline
button, and at right a row of pill navigation buttons: Technology, About Us,
Careers, Contact Us. Each nav label is duplicated in a stacked pair so the
text rolls vertically on hover (the outgoing copy translates up, the incoming
copy follows). The header stays fixed for the whole page, transparent over
light sections, with mix-blend or colour inversion so it remains legible over
the dark footer. On mobile the nav collapses behind a round menu button at
top right; tapping it opens a full-screen overlay menu whose panel corners
round and un-round as it expands (see §8A), listing the same four destinations
in large type.

## §3 Hero — "Protein Sequencing by Expansion"

The hero fills the viewport. Behind or beside the headline sits a full-bleed
muted looping video placeholder: an abstract molecular render, slow and
seamless, labelled "Placeholder: looping abstract sequencing render". The
headline, set in three lines at display size, reads "Protein Sequencing /
by Expansion (SeqExpand™)" and is duplicated in layered copies during the
entrance so characters settle from offset positions into place. Beneath it, a
single supporting sentence: "Advancing life science discovery with massively
parallel, single-molecule proteome sequencing." Two scroll cues anchor the
bottom: "Turn the Page" and "Scroll", each paired with a small down arrow
that bounces in a loop. A faint oversized numeral or folio marker ("1") sits
at the edge. The hero must feel like a journal cover: mostly white, one image
field, enormous type, almost no UI.

## §4 Chapter 1 — Technology, three-step accordion

Chapter furniture: circled "1", label "Technology", year "2026". Heading:
"Introducing SeqExpand™", followed by the statement "SeqExpand™ will
revolutionise proteomics by delivering unprecedented precision, scalability,
and accessibility." Below, a three-item accordion; each item has a number, a
title, a short paragraph, and an associated image placeholder that rotates
slightly into place when the item becomes active. Inactive titles render at
low opacity; the active title is full ink with a vermilion dot marker.

1. **Sample Preparation** — "To prepare samples for SeqExpand, proteins and
   peptides are first functionalised by attaching an initiating linker to one
   terminus of each peptide chain."
2. **Molecular Expansion** — "Each amino acid is then sequentially added and
   uniformly spaced along the linker in its original order, constructing a
   SeqExpand Molecule."
3. **Amino Acid Sequencing** — "Finally, the assembled SeqExpand Molecule
   passes through a nanopore, where distinct electrical signatures from each
   amino acid reveal the protein's sequence."

Only one item is open at a time; opening an item animates its content height
and clip-path while the previous item closes, and the side image cross-fades
with a small rotation settle. After the accordion, a wide statement block:
"Protein Sequencing by Expansion (SeqExpand™) leverages spatial expansion of
amino acids from proteins to enable single amino acid discrimination of all
20 amino acids and PTMs." A "Contact Us" pill button follows. A summary strip
of three labelled cells closes the chapter: "1 — Sample Preparation / Reagent
kits functionalise peptides", "2 — Molecular Expansion / Ordered expansion of
amino acids", "3 — Amino Acid Sequencing / Unbiased discrimination of all 20
AAs + PTMs". The strip cells are separated by hairlines and use uppercase
micro labels.

## §5 Chapter 2 — About and patent ticker

Chapter furniture: circled "2", the company name, and "Since 2021". A large
wordmark block repeats "Helixara / Biotechnologies" at display size. Intro
paragraph: "Helixara Biotechnologies, Inc. is developing the first truly de
novo high-throughput proteome sequencing technology capable of discriminating
all 20 AAs and PTMs accurately with single molecule sensitivity." A two-column
text block follows under the repeated product headline: "Founded in 2021 and
headquartered in a fictional research district, Helixara Biotechnologies
exists to fundamentally rewrite the rules of proteomics." and "We believe
proteome sequencing will be one of the defining technologies of the 21st
century. The precision, scalability, and accessibility of Helixara's Protein
Sequencing by Expansion (SeqExpand™) will enable the development of critical
first-in-class therapies, and deeper insights into life itself."

Then a "Patent Strategy" block: "Helixara pioneers innovation and holds
seminal IP in protein sequencing." Beneath it, an endlessly scrolling ticker
of patent rows, each row a fictional patent number and a date, separated by
hairlines, looping seamlessly (duplicate the list for the loop). Use invented
numbers such as 11,000,001 with dates in 2019–2022. The ticker pauses on
hover and is static under reduced motion. An abstract image placeholder
("Placeholder: amino acids arranged along a backbone, powder blue and sage
tints") sits alongside the text.

## §6 Chapter 3 — Careers

Chapter furniture: circled "3", label "Careers". Heading "Careers" at display
size with the intro: "At Helixara Biotechnologies, we hire exceptional
candidates motivated by solving complex, meaningful problems. Join our
talented team in shaping the future of proteomics worldwide." An "Open
positions" label introduces a list of role rows. Each row is a hairline-
separated band with the role title in large type, then location, department,
and a salary band, plus a "Learn More" pill button whose label rolls on
hover. Fictional roles:

- Executive Assistant — Research District, Operations — $100K – $160K
- Scientist / Senior Scientist, Assay Integration (Reagents) — Research &
  Development — $112K – $162K
- Scientist / Senior Scientist, Library Prep — Research & Development —
  $112K – $162K
- Staff / Senior Scientist, Assay Development (Chemistry) — Research &
  Development — $123K – $188K
- Staff / Senior Scientist, Assay Research — Research & Development —
  $123K – $188K
- Staff / Senior Scientist, Bioconjugation Chemistry — Research &
  Development — $123K – $188K

Rows highlight on hover (background wash and arrow roll). "Learn More" links
point to `https://helixara.example/careers`. Below the list, a full-width
statement: "Write Your Next Chapter" as a display headline, with the line
"The next great chapter of scientific discovery will be written in
SeqExpand™."

## §7 Chapter 4 — Contact, newsletter, and footer

Chapter furniture: label "Contact". Two blocks side by side on desktop,
stacked on mobile. Left: "Information" with labelled rows — "A:" a fictional
address such as "1200 Example Avenue, Suite 201", "E:"
`hello@helixara.example`, "S:" social links labelled LinkedIn and X pointing
to `https://helixara.example/social`. Right: a form headed "Get in Touch!"
with the subheading "Compose the Future with Us", fields for name, email, and
message, a consent checkbox labelled "I accept the Terms of Use and Privacy
Policy." (links to `https://helixara.example/terms` and
`https://helixara.example/privacy`), and a "Contact Us" pill submit button
with rolling label. Submitting with valid input replaces the form with a
"Thank you!" message; invalid input shows inline errors. Below, a "Join our
mail list" newsletter row with an email field and a "Subscribe" pill button,
with the same local thank-you behaviour.

The footer is an inverted charcoal block repeating the wordmark, an
"Information" column (Technology, About Us, Careers, Contact Us), a "Social
Media" column (LinkedIn, X), and a "Contacts" column with the fictional
address and `hello@helixara.example`. A bottom row carries "Designed by
Studio Example", links labelled FAQs, Privacy Policy, Terms of Use, and FCOI
Policy (all `.example` links), and the line "©2026 Helixara. All rights
reserved."

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values,
then script literals. Anything not observed is marked "not recorded" — never
invent a duration.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Scroll / section enter | Headline characters (per-glyph spans) | Translate/rotate into place, staggered per character | 550ms | cubic-bezier(0.68, -0.55, 0.27, 1.55) | Rendered capture, thousands of character transitions |
| Scroll / state change | Accordion titles, statement lines, chapter dots | Opacity fade between inactive (about 20%) and active | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Accordion open/close | Accordion content panel | Clip-path reveal/collapse | 700ms | cubic-bezier(0.77, 0, 0.18, 1) | Rendered capture |
| Accordion activate | Side image placeholder | Rotate from about -3deg and scale 1.05 to rest | 700ms | ease-in-out (per-keyframe) | Rendered capture + stylesheet keyframes |
| Idle loop | Hero scroll-cue arrow | Vertical bounce loop | 2000ms desktop, 1500ms mobile, infinite | ease-in-out keyframes | Rendered capture |
| Hover | Nav and pill button labels | Duplicated label rolls vertically; underline scaleX sweep with origin flip | 550ms | cubic-bezier(0.68, -0.55, 0.27, 1.55) | Stylesheet transitions + capture |
| Hover | Arrow glyphs in buttons | Arrow rolls out one side and re-enters the other (translate 200% / -200%) | not recorded | not recorded | Stylesheet keyframes only |
| Mobile menu open | Overlay panel | Corner radius and transform expand | 900ms | cubic-bezier(0.68, -0.55, 0.27, 1.55) | Rendered capture (mobile) |
| Scroll (mobile) | Section blocks | Transform slide with opacity | 500ms transform, 800ms opacity/transform pairs | cubic-bezier(0.77, 0, 0.18, 1) | Rendered capture (mobile) |
| Hover | Career rows, link colour states | Background/colour fade | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Idle | Patent ticker | Seamless vertical/horizontal loop of duplicated rows | not recorded | linear assumed — not recorded | Live impression only |
| Page load | Percentage loader | Counter counts up, panel lifts | not recorded | not recorded | Live impression only |
| Scroll | Hero video placeholder parallax | Subtle scale/translate | not recorded | not recorded | Not observed |

General motion character: an overshoot ease — cubic-bezier(0.68, -0.55, 0.27,
1.55) — dominates character and button motion, giving a springy settle; a
hard in-out ease — cubic-bezier(0.77, 0, 0.18, 1) — governs panels and
clip-path reveals. Nothing moves fast; the shortest observed transition is
300ms and most are 500–900ms.

## Responsive

Breakpoints at roughly 768px, 1024px, 1280px, and 1440px. Desktop (1440×900
reference): fixed header with pill nav, two-column contact chapter, accordion
with side image, page height is very long (roughly fifteen viewport heights)
because each chapter is generously spaced. Mobile (390×844 reference): nav
collapses to the round menu button with the expanding overlay, headlines
scale down but stay display-sized, accordion stacks with the image above the
open item's text, career rows stack title over metadata, contact blocks stack,
and the footer columns wrap. The scroll-cue bounce runs slightly faster on
mobile (1500ms vs 2000ms). Touch targets stay at least 44px. No horizontal
scrolling at any width; the patent ticker and headline character spans must
clip within their containers.

## What does not exist

- No cookie banner, consent dialog, popup, or newsletter modal.
- No pricing, product catalogue, cart, or checkout.
- No blog, news list, search, or login.
- No real photography, video files, or external embeds — labelled placeholder
  boxes only.
- No chat widget, no analytics, no third-party scripts.
- No additional pages: every nav item scrolls to a chapter on this page;
  legal and careers links are `.example` placeholders.

## Build

Build as a single self-contained page (semantic HTML sections per chapter,
one stylesheet, one script). Split headlines into per-character spans in
script, preserving accessible text via `aria-label` on the heading and
`aria-hidden` on the glyph spans. Use IntersectionObserver for scroll
reveals, a small state machine for the accordion (one open item, aria-expanded,
arrow-key navigation), and a duplicated list for the patent ticker loop.
Forms are local-only with inline validation and thank-you states. Placeholder
media are bordered boxes with centred captions and the muted powder-blue /
sage tints. Keep the header fixed with blend-mode legibility, and gate all
looping or staggered motion behind `prefers-reduced-motion`.

## Verify

- Page renders at 1440×900 and 390×844 with no horizontal overflow and no
  console errors.
- Loader counts and dismisses; hero headline characters settle; scroll-cue
  arrow loops (2000ms desktop / 1500ms mobile) and stops under reduced motion.
- Accordion: exactly one item open, clip-path reveal about 700ms, image
  rotation settle about 700ms, keyboard operable.
- Nav label roll and underline sweep on hover; mobile overlay menu expands
  with the 900ms radius/transform motion and closes on selection or Escape.
- Career rows show all six fictional roles with location, department, and
  salary band; "Learn More" links use `.example` URLs.
- Contact and newsletter forms validate locally and show "Thank you!" without
  any network request; the consent checkbox is required.
- Palette limited to the seven measured hex values in §1; accent vermilion
  appears only in small markers and active states.
- No cookie banner or popup anywhere; no real brand names, addresses, or
  patent numbers; every email and link uses `.example`.
