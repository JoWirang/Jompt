---
title: Orbital Creator Program
sourceUrl: https://liftoffcourse.com/
siteType: Landing Page
author: tole
tags: creator-economy, digital-products, landing-page, pricing, education
---

# Orbital Creator Program

## Role

You are a senior front-end developer and interaction designer rebuilding a
single-page marketing site for a fictional creator-education program. Work
from this specification alone: every layout, copy, colour, type and motion
decision you need is stated here, and anything not stated here should be
treated as absent rather than invented.

## Goal

Build one long, scrollable landing page that sells a step-by-step program
teaching independent creators how to turn a skill they already have into
digital products — ebooks, templates, memberships, downloads, audio and
video goods — and how to grow an audience that buys them. The page must
feel playful and cosmic without becoming a cartoon: deep violet ink,
warm pink-to-coral gradients, generous white space, chunky rounded cards,
a typewriter headline in the hero, an explorable module list with audio
previews, persona cards, a feature grid, an author story, three pricing
tiers, a free-sample email capture, and a friendly FAQ. Conversion is the
job of every section: a primary call to action repeats in the header, the
hero, the pricing tiers and the sample form.

## Rules

- One page only. No routing, no dashboard, no checkout flow; every button
  is an in-page anchor or a labelled placeholder action.
- Use only the palette and type system in §1. Do not introduce extra hues.
- All imagery is a labelled placeholder box (see each section); never hotlink
  stock photos or invent logos, avatars or screenshots.
- Fictional copy only, exactly as specified or in the same voice. Contact
  links use `.example` addresses only, e.g. `hello@orbital-creator.example`.
- No cookie banner, consent bar, pop-up, chat widget or newsletter modal.
- Motion follows §8A exactly: measured durations where given, and
  "not recorded" items stay still rather than receiving invented timing.
- Respect `prefers-reduced-motion`: disable the typewriter loop, the glow
  drift and the entrance rise, showing final states immediately.
- Interactive elements are real buttons/links with visible focus rings,
  keyboard-operable accordions and audio-preview toggles, and alt text or
  aria-labels on every placeholder that conveys meaning.

# Replica Specification

## §1 Palette and type

Palette (measured values, seven maximum):

- Deep violet ink `#1a0f31` — headings, body text on light ground, footer.
- Paper white `#ffffff` — page ground and card surfaces.
- Blush wash `#faecf0` — alternating section ground and soft card fills.
- Signal pink `#ff5f98` — primary buttons, links, highlights.
- Coral `#fe7973` — gradient partner to the pink, badges, hover states.
- Magenta `#f53e71` — gradient depth, active states, price emphasis.
- Slate grey `#6b7280` — secondary text, captions, meta lines.

Gradients run pink → coral → magenta at a shallow diagonal and are used
for the hero backdrop glow, primary buttons, module cards and the pricing
highlight tier. Text on gradient is always white. Borders are hairlines in
a pale tint of the ink; shadows are soft, large-radius and low-opacity,
tinted violet rather than neutral black.

Type: display headings use a geometric grotesque sans with slightly
condensed, technical letterforms and tight tracking — the kind of face
that feels engineered rather than friendly — set bold, sentence case,
line-height near 1.05. Body copy uses a humanist sans with open apertures
and a tall x-height, regular weight, line-height near 1.6. Eyebrow labels
and meta lines use the display face, uppercase, letter-spaced, small.
Scale: hero headline about 3rem rising toward 4.5rem on wide screens;
section headings about 2.25rem; card titles 1.25–1.5rem; body 1–1.125rem;
small print 0.875rem. Corner radius is consistently soft: about 6px on
buttons and inputs, 10px and up on cards, fully round on pills and avatars.

## Header

A slim sticky header on white with a hairline bottom border. Left: a small
round placeholder logo mark beside the wordmark "Orbital Creator Program"
in the display face. Centre or right: text links "Browse Modules",
"Program Features", "About the Author", "Pricing", "FAQ". Far right: a
quiet "Member Sign In" text link and a filled pink pill button "Get
Started". On narrow screens the links collapse behind a "Menu" button that
opens a full-width dropdown panel listing the same links plus "Home",
"Blog" and "Newsletter"; an "Explore Program" pill stays visible beside
it. Header link colour transitions on hover (see §8A); the header itself
does not shrink, blur or change background on scroll — not recorded.

## Hero

Full-width hero on white washed with the animated pink-coral-magenta glow
gradient (a large, soft, slowly drifting colour field behind the content,
not a hard-edged band). Centred column, maximum width about 72rem.
Eyebrow pill: "Start Learning Today". Headline in the display face:
"Turn your [typed word] into digital products that earn money." The typed
word cycles through: craft, guides, ebooks, designs, writing, templates,
web apps, plugins, digital art, email list, podcast, services — typed,
paused, deleted and replaced in a loop with an underscore cursor (timing
in §8A). Sub-headline, two lines, slate grey: "Unlock the power of digital
products, grow a loyal audience, and launch your career as a creator.
Orbital is a one-of-a-kind program for creators like you." Primary pink
pill button "Start Your Journey" with a small arrow. Beside or below the
copy sits a tall placeholder box labelled "Program cover artwork — book
and device mockup", which rises and untilts into place on load (§8A).
Under the button, a one-line testimonial in italic: "Orbital helped me
turn my stock photography into a profitable side hustle that keeps
growing!" attributed "— Jordan Blake / Photographer", with a round
placeholder avatar.

## You're good at something

Two-column editorial section on white. Left: heading "You're good at
something. Let's monetize it." Right: three short paragraphs naming
designers, developers, educators, photographers, writers and creators of
all stripes turning passions into products and loyal audiences; explaining
that the program teaches, step by step, how to pinpoint expertise and turn
it into guides, ebooks, memberships, digital goods, podcasts and
templates that earn recurring revenue; and closing with an invitation to
turn a creative spark into fuel for the creator economy. A text link
"Explore the Program →" anchors to the module explorer. No imagery here;
the typography carries the section.

## Module explorer

Blush-wash section. Heading "Explore the Program" and intro line: "Click
on any of the modules below to learn a little more and hear a sample of
the audiobook." A vertical stack of nine wide cards, one per module. Each
card: a "Module N" eyebrow, a display-face title, a two-to-three sentence
description, and a "Click to Preview" row with a round play button, the
module title repeated, the program name and a duration label of about
0:50. Cards are white with soft shadow; on hover the card lifts slightly,
scales a touch and rotates a fraction of a degree (§8A). Clicking a card
or its play button toggles a fake audio player state (play becomes pause,
a thin progress bar advances) — no real audio file is required; label the
control "Audio preview placeholder". The nine modules, in order:

1. "You Are a Creator" — recognising the profitable skill you already have
   and seeing it through the lens of digital products.
2. "Creating Profitable Digital Products" — what makes a good digital
   product, the kinds worth making, and selling the first one.
3. "Solving the Right Problem" — human-centred products, knowing the
   audience, and five stages of design thinking.
4. "Crafting Your Personality" — a brand personality that resonates, with
   examples of products whose design hits every mark.
5. "Practical Pricing Strategies" — inching toward the right price and
   stopping the money left on the table.
6. "Education as a Feature" — product education and support that answer
   questions before they are asked.
7. "Converting Customers With Content" — valuable content first, then a
   sales funnel that puts a booster on the product.
8. "Automating Growth" — automations that save and make money, letting a
   one-person operation run like a small team.
9. "Ready for Orbit" — a four-step flight plan turning the lessons into
   first steps toward creative entrepreneurship.

Above the stack, a small prev/next chapter pager ("Previous Module" /
"Next Module") may highlight the selected card; keep it decorative if
state becomes complex.

## Who is this program for

White section. Heading "Who is this program for?" with two intro
paragraphs: the creator economy is millions of people from diverse
backgrounds who share the ability to package expertise into products, and
the program helps hone a craft into multiple revenue streams through
brand personality, email and content marketing, and automations. Below, a
responsive grid (three columns desktop, two tablet, one mobile) of eight
persona cards, each with a small placeholder icon box, a title and two
sentences: Designers (templates, bundles, stock resources); Web
Developers (apps, tools and templates other developers buy); Site-Builder
Creators (themes and plugins that stand out); Writers (ebooks that grow
into businesses); Educators + Coaches (online programs and memberships in
a growing e-learning market); Audio + Video Creators (splitting content
into revenue streams); Marketers (productising services for creators);
Influencers (narrowing in on an audience and building personas). Cards
hover-lift with shadow and transform transitions (§8A).

## Program features

Blush or gradient-tinted section. Heading "Program Features" and intro:
"Orbital isn't your average program. The entire experience has been
crafted around you, with engaging tools and a focused platform to grow
your creator career." Grid of seven feature cards, each with placeholder
icon, title and two sentences: "Online program dashboard" (mission
control for modules, audiobook, highlights and interviews);
"One-of-a-kind program design" (thoughtfully crafted modules, no fluff);
"Professionally recorded audiobook" (a full audio edition to stream or
load onto any device); "PDF + ePub ebook" (over a hundred pages for
tablets and e-readers, no wifi needed); "Pick up where you left off"
(bookmarks that save your spot); "Save your favourite snippets"
(highlights that are easy and fun to keep); "Works on literally any
device" (desktop, tablet, mobile, audio players, e-readers and screen
readers); plus an eighth card "Creator-economy interviews" (conversations
with successful creators, marked "interviews go live soon").

## About the author

White two-column section. Left: a tall placeholder portrait box labelled
"Author portrait placeholder". Right: heading "Meet Alex" and three
paragraphs: a long-time product designer and principal software engineer
who has spent a decade hand-crafting digital products used by millions;
who packed everything learned into this program to help creators grow an
audience and earn; and a warm sign-off. Below, three short endorsement
quotes in a row, each with a round placeholder avatar, a name and a role:
an organiser praising creative thought leadership, a design director
praising the path from selling products to building businesses, and a
platform co-founder praising the approach to products and marketing. Use
invented names and roles only.

## Pricing

Gradient-washed section. Heading "Ready for Orbit?" and line: "Orbital is
available as an affordable ebook, or a fully loaded online program
experience. Choose your flight path." A notice pill: "Pre-launch pricing
active — special price for early sign-ups, offer ends soon." Three tier
cards in a row (stacking on mobile), the middle one raised, gradient
filled, white text, badge "Most popular":

- "eBook Only" — $24. "Buy the beautifully designed ebook, 106 pages of
  knowledge." Bullets: PDF ebook for tablets; eReader edition for coffee
  shops and road trips. Button "Buy eBook Only".
- "All Access" — $119. "Get all access to the program, audiobook,
  interviews and more." Bullets: online dashboard; ebook in PDF and
  eReader formats; high-quality audiobook to stream or download; expert
  interviews; discounts and resources. Button "Buy All Access Pass".
- "Mentor" — $499. "Everything in All Access, plus a one-on-one product
  consultation." Bullets: everything in All Access; a private consultation
  call to talk shop, shape the product and strategise marketing; access
  to a private community channel. Button "Buy Mentor Pass".

Buttons on light cards are pink pills; on the gradient card, white pill
with magenta text. Hover states deepen colour and lift the card (§8A).
No real checkout: buttons are placeholder actions labelled as such in
code, pointing at `#pricing`.

## Free sample capture

White section, centred narrow column. Heading "Not ready yet?" then
"Download the first module's ebook and audiobook for free and come back
when you're ready to learn more." Sub-heading "Join the Flight Crew" and
one sentence promising a free PDF and audio module via the newsletter.
A simple form: Name (required), Email (required), and a pink pill submit
"Join the Launch Crew". Small print: "I only send the good stuff, but
unsubscribe any time!" Submitting shows an inline success message in
place of the form; no network call. Validate email format client-side
and show an inline error in magenta if invalid.

## FAQ

Blush section. Heading "Frequently Asked". An accordion of seven
questions, one open at a time, chevron rotating on open (transition in
§8A): "How do I know if Orbital is right for me?" (if building an
audience and earning from digital products sounds interesting, it is);
"What payment options do I have?" (major cards and wallet payments,
secure and encrypted, handled by a creator payments platform);
"What happens after I make a purchase?" (confirmation email, account
creation, instant dashboard, audiobook and ebook access; ebook-only
buyers receive files by email); "How is the program structured? Is there
a deadline?" (text, audio and media modules, self-paced, lifetime
access); "How does the Mentor Pass work?" (All Access plus a private
community channel and consultation, suited to people with a product
started, many ideas, platform questions, or referral needs);
"What if I'm not happy with the program?" (full refund within 30 days);
"Can I license Orbital inside my own product or service?" (yes — email
`hello@orbital-creator.example` to discuss fit).

## Footer

Deep violet ink footer, white and blush text. Columns: wordmark and a
one-line mission; Navigate (Home, Modules, Features, Author, Pricing,
FAQ); Account (Member Sign In, Blog, Newsletter); Connect (placeholder
social links labelled Twitter, Dribbble, Instagram, all pointing at
`https://social.example/`); Legal (Privacy, Terms, Contact via
`hello@orbital-creator.example`). Bottom bar: "© 2026 Orbital Creator
Program — Designed, coded, written and produced by Alex Rivera." plus a
small peace-sign glyph. No newsletter form duplicated here.

## §8A Motion Table

Evidence order: rendered capture first, then measured stylesheet values,
then script literals. Anything unobserved is "not recorded" and must not
be given invented timing.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Page load | Hero cover artwork placeholder | Rises 80px while untilting from 5deg rotation, fading in | 1500ms | ease; fill both; rendered on desktop and mobile |
| Continuous | Hero gradient glow field | Background position drifts 0%→100%→0% horizontally | 5000ms | ease, infinite loop; rendered |
| Continuous | Typed headline word | Types at 100ms per character, pauses 1500ms, deletes at 20ms per character, loops through the word list | per-character values as stated | script literal; underscore cursor blinks at 700ms, infinite; rendered |
| Hover | Header and nav links | Colour change | 150ms | ease; rendered |
| Hover | Persona and feature cards | Transform lift with deepening box-shadow | 300ms | ease; rendered repeatedly on mobile scroll/hover pass |
| Hover | Module cards and preview rows | Background-colour and transform shift | 300ms | ease; rendered |
| Hover | Card artwork / video placeholders | Scale to about 1.03 with a slight negative rotation | 300ms | ease; rendered |
| Hover | Buttons and pills | Background-colour / colour change | 300ms | ease; stylesheet-measured |
| Generic UI | Small controls, toggles | Opacity fades | 200ms | stylesheet-measured |
| Generic UI | Panels and highlights | All-property transitions | 250ms | ease-out; stylesheet-measured |
| Accordion open/close | FAQ panels | Height/opacity change | not recorded | do not invent; use an instant or reduced-motion-safe toggle if unsure |
| Scroll | Section entrances beyond the hero | — | not recorded | no scroll-triggered reveals were rendered; keep sections static on scroll |
| Menu open | Mobile dropdown panel | — | not recorded | show/hide without invented timing |
| Floating decorations | Ambient float keyframes exist in the stylesheet (30px vertical drift, 6000ms ease-in-out infinite) but were not rendered on the homepage capture | — | 6000ms if used | stylesheet-measured only; optional, and disabled under reduced motion |

## Responsive

Breakpoints measured in the stylesheet cluster around 640px, 768–769px,
1024–1025px and 1280px. Behaviour: below about 769px the header links
collapse into the Menu dropdown while the explore pill remains; the hero
stacks copy above artwork and the headline steps down toward 2.25rem;
persona and feature grids go three → two → one columns; module cards stay
full-width with the preview row wrapping under the description; pricing
tiers stack with the popular tier first or visually emphasised in place;
the author section stacks portrait above text; footer columns wrap two
per row, then one. Tap targets stay at least 44px. The page must not
scroll horizontally at 390px wide; the typed word must not resize the
headline line height as it changes.

## What does not exist

No cookie or consent banner. No real audio, video or checkout. No blog
index, member dashboard, login form or account pages — sign-in is a
placeholder link only. No search, no comments, no chat widget, no exit
pop-up, no countdown timer, no stock photography, no real logos or
avatars. No dark mode. No scroll-jacking, parallax scenes or pinned
sequences. Nothing beyond this single landing page.

## Build

Single static page (semantic HTML, one stylesheet, small vanilla script
for the typewriter, accordion, mobile menu, fake audio toggles and form
validation — a framework is acceptable if output stays one page).
Placeholder boxes: dashed or soft-filled rectangles with a centred label
naming the intended artwork, in palette tints, with the same aspect
ratios the layout expects (cover art portrait, portrait 4:5, icons
square, avatars round). Keep total motion exactly as §8A; honour
reduced-motion. All links are in-page anchors or `.example` addresses.

## Verify

Check at 1440×900 and 390×844: header collapses correctly; typed word
cycles the full list with underscore cursor and stable line height; hero
artwork rises/untilts once on load and the glow drifts continuously;
module, persona and feature cards hover-lift at the stated timing;
pricing popular tier reads clearly on gradient; FAQ accordion is keyboard
operable with one panel open at a time; sample form validates and shows
inline success; no horizontal scroll; no cookie banner; no real brand
names, domains or imagery anywhere; reduced-motion disables the loop,
glow and entrance. Confirm every duration on the page matches §8A and
nothing marked "not recorded" acquired invented timing.
