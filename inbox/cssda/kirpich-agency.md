---
title: Verdant Reach Online Marketing Studio
sourceUrl: https://kirpich.agency
siteType: Landing Page
author: tole
tags: marketing, services, consultation, clients, blog
---

# Verdant Reach Online Marketing Studio

## Role

You are a front-end builder recreating a single-page online marketing studio site as a polished, responsive landing page. Build the complete page described below with fictional copy, fictional client marks, and labelled placeholder media. Match the layout rhythm, colour balance, typography character, section order, and measured motion character as closely as possible without copying any real brand, person, place, contact detail, logo, photograph, or article.

## Goal

Produce a calm, confident one-page site for a fictional team called Verdant Reach that helps companies grow revenue through online promotion. A visitor should understand the offer in the first screen, scan seven services, see a wall of client marks, read three headline numbers, learn why the team exists, browse three journal cards, and finish with a free consultation form and clear contact details. The page must feel like a friendly local studio rather than a loud sales funnel: lots of white space, black text, one fresh green accent, soft warm off-white panels, and simple rectangular blocks with only lightly rounded controls.

## Rules

- Use only the fictional names, copy, numbers, and contact details given in this specification. Do not introduce real companies, real social platforms, real search engines, real places, real people, or real publication names.
- Every email and link that is not an in-page anchor must use a `.example` address, for example `hello@verdantreach.example` or `https://verdantreach.example/journal`. Never use a real-looking domain.
- All imagery is a labelled placeholder box with a short caption inside it, such as “Placeholder: team at work” or “Placeholder: client mark”. Do not hotlink photographs, logos, maps, or icons from elsewhere.
- Do not add a cookie banner, consent bar, marketing popup, chat bubble, newsletter modal, or exit-intent overlay of any kind.
- Keep the page to one scrolling document with in-page anchor navigation. Service, journal, and client items may look clickable, but they must not navigate to invented external articles.
- Forms are front-end only: validate that name and phone or email are present, then show the inline thank-you message described below. Never send data anywhere.
- Respect reduced-motion preferences by disabling reveal and hover movement while keeping all content visible.
- Keep text readable at 390 px wide with no horizontal scrolling, no overlapping labels, and tap targets at least 44 px tall.

# Replica Specification

## §1 Palette and type

Use a restrained measured palette of seven colours only:

- Page white: `#ffffff` for the main background, cards, and form fields.
- Ink black: `#000000` for headings, body text, the logo wordmark, and footer text.
- Fresh leaf green: `#94c14e` for primary buttons, small rules, active nav underlines, number accents, and hover fills. This is the only saturated colour on the page.
- Warm paper: `#faf7f5` for alternating section panels, the consultation band, and journal card backgrounds.
- Pale divider grey: `#ebebeb` for hairlines, card borders, and the client-mark grid lines.
- Mid placeholder grey: `#bebebe` for placeholder box fills, muted captions, and disabled-looking marks.
- Soft charcoal: `#3d3d3d` for secondary paragraphs, service descriptions, and footer small print.

Do not introduce blue links, gradients, drop-shadow colour washes, or a second accent. Links are black or charcoal and gain a green underline or green text on hover. Placeholder boxes may use the pale divider grey as a fill with mid grey caption text, except the hero visual, which may use warm paper with a large green geometric shape drawn in pure CSS.

Typography is a clean humanist sans-serif throughout, in the character of a neutral grotesque with open apertures: light weight for large hero words, regular for body, medium for nav and buttons, and bold only for numbers and short emphasis. Headings are sentence case, tightly leaded, and never all-caps except for tiny eyebrow labels and the submit button. Body copy sits around 16–20 px with generous line height near 1.55. Section headings are roughly 32–45 px on desktop and scale down fluidly. Service titles are about 20–24 px medium weight. The three statistics use very large numerals, roughly 56–72 px, in black with a green suffix or underline. Buttons use 14–16 px medium text, sometimes uppercase with slight letter spacing. Keep paragraphs to a readable measure of about 62 characters where they sit in a single column.

Layout uses a centred content column of about 1160–1200 px with side padding of 24–40 px on desktop. Sections breathe with 72–110 px of vertical padding. Corners are mostly square; buttons and inputs may have a small radius of about 4–8 px. Borders are one-pixel hairlines. Shadows, if any, are extremely soft and neutral, used only to lift the consultation card from its warm panel.

## Header and navigation

A slim white header sits at the top and remains visible while scrolling, separated from the page by a pale hairline. On the left is a compact fictional logo: a simple green square or leaf-like geometric mark beside the words “Verdant Reach” in black medium weight, with the smaller word “studio” beneath or beside it in charcoal. The centre or right holds five text links in this order: About, Services, Clients, Journal, Contacts. A sixth, quieter link, Internships, may sit after Contacts in charcoal. At the far right, stack or place side by side a fictional phone number, `+000 555 010 417`, in medium black, and a green pill or rectangle button labelled “Get a consultation” with white text. On hover, nav links turn green or gain a two-pixel green underline; the button darkens slightly by overlaying black at low opacity rather than introducing a new colour, and its label stays white.

On mobile the header collapses to logo, phone icon placeholder, and a hamburger button labelled “Menu”. Opening it reveals a full-width white panel under the header with the same links in a vertical list, the phone number, and the green consultation button. The panel closes when a link is chosen. Do not trap the visitor in the menu and do not add a dimmed marketing overlay behind it.

## Hero and first consultation prompt

The first screen is mostly white with a large, friendly headline on the left: “Online marketing services” set across two lines in light-to-regular weight, followed by a short paragraph: “We help companies grow revenue with practical online promotion — clear strategy, steady content, and advertising that can be measured.” Under the paragraph sits a green button, “Talk to us”, and a quieter text link, “See services”, with a small downward arrow drawn in CSS.

To the right, or behind the lower part of the headline on narrower screens, place a large labelled placeholder visual: “Placeholder: oversized studio mark and team illustration”. The composition should feel like a big soft geometric emblem rather than a stock photograph: a warm paper rectangle, a large green circle or quarter-circle, a black bar, and a few mid-grey blocks suggesting charts and message cards. Keep it abstract and clearly a placeholder.

Below the hero copy, add a compact consultation strip on warm paper. Its heading reads “A free consultation on promoting your company online”, with supporting text: “Leave your contact details and we will call back to answer your questions.” The strip contains two inputs, Name and Phone or email, and a green uppercase submit button labelled “Send”. On submit with both fields filled, replace the strip content or show beneath it: “Thank you — we will be in touch soon.” If a field is empty, outline it in green and show a short helper sentence in charcoal. No other fields, checkboxes, or consent text belong in this strip.

## Key services

Introduce the section with the heading “Our key services” and a short line: “Call or write to us and we will explain each service in more detail.” Repeat the fictional phone number as a text link on the right of the heading row on desktop.

Present seven services as a clean list or two-column grid of white cards with pale borders. Each card has a small green index number or square marker, a title, and two to four lines of description. The seven fictionalised services are:

1. **Search advertising** — Ads in search results and on partner sites, banners in mobile apps, and short video placements, planned around the searches your buyers already make.
2. **Social media management** — Daily work across social channels: strategy, page design, post preparation, copywriting, replies to questions and comments, and calm handling of negative feedback.
3. **Targeted social advertising** — Paid campaigns aimed by place, interest, and behaviour across social and professional networks, with budgets paced to the enquiries they produce.
4. **Banner design** — Static and animated banner sets in the sizes your placements need, from simple image files to lightweight animated formats and short video loops.
5. **Media placements** — Advertising on popular regional websites and marketplaces through long-standing publisher relationships, chosen for audience fit rather than raw reach.
6. **Landing pages** — Focused campaign pages built end to end: message, structure, design, copy, and a form that makes the next step obvious.
7. **Email campaigns** — Help with building a contact list, designing the letter, sending through a mailing service, and reading the results so the next send is better.

Cards lift very slightly or gain a green top rule on hover. Titles stay black; only the marker and rule change. On mobile the cards stack in one column with the same order and full-width text.

## Clients

A white section headed “Our clients” carries one warm sentence: “We love our work and the people we do it for.” Beneath it, build a logo wall of eight to ten equal cells separated by pale hairlines. Each cell contains a labelled placeholder box reading “Placeholder: client mark” with a fictional client name in a different typographic treatment, for example Northwind Foods, Alto Retail, Meridian Clinics, Harbor Logistics, Summit Education, Casa Living, Orbit Finance, and Fieldstone Travel. Vary weight, case, and letter spacing so the wall feels like real marks, but keep every mark black or charcoal on white, with no colour logos. On hover a cell background shifts to warm paper and the mark turns fully black. The wall is four columns on desktop, two on tablet, and two compact columns on mobile.

## The studio in numbers

On a warm paper panel, add the heading “Our studio in numbers” and three statistics in a row. Each statistic has a huge numeral, a green rule, and a short explanation:

- **4** — years working in this format as an online marketing team.
- **14** — people in the team across strategy, design, media, and content.
- **50+** — companies we have already worked with over those years.

Numerals count or fade in only if motion is allowed; the final values must be present in the document from the start for anyone who does not scroll or who prefers reduced motion. On mobile the three statistics stack, each left-aligned with its rule above the explanation.

## About

The about section pairs a large placeholder visual on one side with text on the other. The placeholder is labelled “Placeholder: the team around a table” and may show abstract grey and green blocks suggesting people and laptops. The text side begins with an eyebrow, “About us”, then the heading “A warm-hearted online marketing team”. Follow with three short fictional paragraphs in a conversational voice: the team has worked in advertising for years, for large and small companies at home and in neighbouring markets; the market felt stuffy and dull, so they decided to change their own way of working first; they discussed approaches and structure, kept what worked, and are honest about not being perfect. Close with a sentence about doing good work, trying to do it better, inventing original approaches, and persuading clients to drop standard solutions when a better one exists. Keep the tone modest and human, with no awards wall, no portrait grid, and no invented client names in this section.

## Journal

Head the section “Journal” with an intro line: “Notes from our work — experience, news from online marketing, and stories about projects and clients.” Show three article cards in a row on desktop. Each card has a labelled placeholder image area, a date in small charcoal text, a title, and a one-line summary:

- “30 post ideas for a month of social content” — A short infographic-style list you can adapt across a month. Date: 2 October.
- “A marketplace where makers with special needs can sell their work” — A community project giving talented makers a place to show and earn from their craft. Date: 24 June.
- “How a small test budget gathered more than 650 applications” — A case note on a recruitment campaign and what the numbers taught us. Date: 31 May.

Card titles are fictional and must not name any real platform. Under the cards, centre a bordered button, “More articles”, linking to `https://verdantreach.example/journal`. Hovering a card raises it slightly and turns its title green; the placeholder area stays labelled at all times.

## Consultation band

Repeat the consultation offer as a fuller band before the contacts, on warm paper or white with a green left rule. Heading: “Get a consultation”. Supporting text: “Leave your contact details and we will get in touch to talk through your questions in detail — it is free.” The form again asks only for name and phone or email, with a green “Send” button and the same inline thank-you behaviour as the hero strip. Make this instance slightly larger and more centred than the first, so the page ends its argument with one clear action. Do not add pricing, package tiers, or a calendar widget here.

## Contacts and footer

Finish with a contacts section headed “Contacts”. On the left, list two fictional phone numbers, `+000 555 010 417` and `+000 555 010 704`, the email `hello@verdantreach.example`, and a fictional address: “14 Meadow Lane, Northgate, Office 16, first floor”. Add opening hours: “Open daily, 9:00–20:00”. On the right, place a labelled placeholder box, “Placeholder: map of the studio neighbourhood”, drawn as pale streets and a green location pin in CSS or inline SVG, with no real map tiles. The footer below is a hairline-separated row with the Verdant Reach wordmark, small links to About, Services, Clients, Journal, and Contacts, and a quiet line: “© Verdant Reach Studio. All names and details on this page are fictional.” Social links, if shown, are text labels pointing to `.example` addresses only.

## §8A Motion Table

Motion is gentle and functional. Durations below are the values measured in a rendered capture at desktop and mobile sizes; anything not listed here is not recorded and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Header, main records, footer, and menu list | Opacity fade in | 200 ms | ease-in-out |
| Page load | Hero cover visual carrier | Opacity fade in | 700 ms | ease |
| Scroll into and out of view | Section blocks | Opacity reveal and hide | 500 ms | ease |
| Hover | Nav link underline layer | Opacity, bottom position, visibility, border colour, and shadow change | 300 ms | ease |
| Button state | Primary and submit buttons | Column-gap and row-gap change | 200 ms | ease-in-out |
| Always, unless reduced motion is preferred | Primary button effect layer | Ripple loop | 6000 ms | linear, infinite |
| Mobile header panel show and hide | Fixed panel and its background layer | Transform slide and background-colour change | 300 ms | ease-in-out |
| Mobile menu layer hide | Menu fix layer | Transform change | 100 ms | ease |
| Focus, card hover, statistics, and any other animation | — | not recorded | not recorded | not recorded |

Do not add parallax, marquee scrolling, autoplaying carousels, cursor followers, page-transition wipes, or looping decorative animation beyond the measured button ripple above. Reveal effects must never hide content permanently if scripts fail: content starts visible in the document and is only enhanced into a reveal when scripting is available.

## Responsive

At desktop widths around 1440 px, the content column is centred with wide margins, the hero splits into copy and visual, services use two columns, the client wall uses four, statistics and journal cards use three, and about splits evenly. Around tablet widths, the hero visual moves below the headline, services stay two columns with tighter gaps, and the client wall drops to two or three columns. At mobile widths around 390 px, everything stacks in reading order: header with menu button, headline, paragraph, buttons, hero placeholder, consultation strip with full-width inputs, service cards, client wall in two compact columns, statistics, about visual then text, journal cards, consultation band, contacts, map placeholder, footer. Headline size scales down so no word overflows; phone numbers remain tappable text links; the green consultation button stays full-width in the mobile menu and consultation forms. Test at 1440 × 900 and 390 × 844 and ensure no horizontal scrollbar appears at either size.

## What does not exist

There is no pricing table, no package comparison, no online payment, no shopping cart, no account or login, no search box, no language switcher, no dark mode, no video hero, no testimonial carousel, no awards shelf, no team portrait grid, no live chat, no cookie or consent banner, and no marketing popup. There are no separate service detail pages, article pages, or client case-study pages in this build; everything lives on the one page, and outward links use `.example` addresses only. Do not invent metrics beyond the three statistics given, and do not add client quotations.

## Build

Build a single self-contained page with semantic landmarks: header, nav, main, one section per part above, and footer. Use CSS custom properties for the seven palette colours, fluid type with clamp where helpful, and grid or flex layouts that collapse as described. Draw the logo mark, hero geometry, map placeholder, and small arrows with CSS or inline SVG. Every placeholder is a real element with its label visible, sized with aspect ratios so the layout does not jump. Add small script only for the mobile menu toggle, form thank-you states, and optional reveal-on-scroll that respects reduced motion. Keep heading order logical: one h1 in the hero, h2 for each section, h3 for service and article titles.

## Verify

Check that the page reads correctly with scripts disabled, that both forms show the thank-you message only after valid input, that the mobile menu opens and closes, that every anchor lands on its section, that no real brand, place, person, phone number, or domain appears anywhere, that all outward links and the email use `.example`, that only the seven palette colours are used, that placeholder labels are visible in every media area, and that the layout holds at 1440 × 900 and 390 × 844 with no overlap or horizontal scrolling. Confirm motion matches the table and that reduced-motion settings remove reveal and hover movement while leaving all content visible.

## Capture note

Rendered capture obtained at 1440 × 900 and 390 × 844. Genuine measured events: 56 desktop and 11 mobile, after excluding canceled transitions and third-party map-embed transitions. No consent or popup control was clicked or hovered. The motion table above rests on those measured values; unmeasured motion is marked not recorded.
