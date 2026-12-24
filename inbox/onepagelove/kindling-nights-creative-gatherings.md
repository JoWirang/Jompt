---
title: Kindling Nights Creative Gatherings
sourceUrl: https://itwillglow.co.uk/
siteType: Landing Page
author: tole
tags: event, community, creative, dark, marquee
---

# Kindling Nights Creative Gatherings

## Role

You are a senior front-end designer and developer building a single-page event site for a fictional creative gathering series. Recreate the layout, rhythm, colour, typography character, imagery treatment and motion described below as closely as possible, using only the fictional names, people, copy and contact details given in this specification. Do not copy any real organisation, event, person, photograph, logo or wording from anywhere else. Every image and video is a labelled placeholder box with a short description of what the finished asset should show, so the page reads complete before any real photography is supplied.

The page belongs to a fictional parent studio, Harborline Studio, and presents its side project: Kindling Nights, a talk series and social night for people who make things. The tone is warm, rebellious and welcoming rather than corporate. It should feel like a poster wall after dark: a black ground, large white display type, full-bleed photography, and two slowly drifting photographic ribbons that carry the energy of a crowded room.

## Goal

Build one long, dark, scrolling landing page that explains what Kindling Nights is, what an evening feels like, why creativity used for good matters, who the night is for, and how to hear about the next date. The visitor should finish with one clear action: join the mailing list or follow the fictional social account. There is no ticket checkout, no shop, no programme timetable and no speaker directory on this page. The conversion is belonging, not purchase: the copy repeatedly tells the visitor that they do not need a job title, a portfolio or proof of anything to be welcome in the room.

The page must work as a complete standalone document. Navigation links point to fictional placeholder destinations, the email address uses a reserved example domain, and the video area is a labelled placeholder rather than an embedded third-party player. Nothing on the page may depend on a real external service to make sense.

## Rules

- Use only the fictional brand, people and copy in this specification. Invented details stay invented; do not substitute real names.
- Media are labelled placeholder boxes. Each box states its subject, orientation and crop so a photographer or illustrator could replace it later without changing the layout.
- Do not add a cookie banner, consent dialog, newsletter pop-up, chat widget, age gate or marketing modal of any kind.
- Do not add pricing, ticket tiers, a countdown, a map, a form with required fields, or a schedule table. None of those belong on this page.
- Keep the page predominantly black from top to bottom. Sections are separated by spacing and imagery, not by alternating light panels.
- Motion is restrained and measured. Use only the durations and easings in the motion table; where a behaviour is marked not recorded, keep it simple and do not invent a timing claim for it.
- Links use fictional destinations ending in .example, and the contact email is hello@harborline.example. Never use a real domain.
- Preserve generous white space inside the black. The page is long and unhurried; do not compress it into a dense dashboard.
- Accessibility is part of the build: visible focus states, meaningful placeholder labels, sufficient contrast for body copy, and a reduced-motion mode that stops the drifting ribbons.

# Replica Specification

## §1 Palette and type

Measured colours, and the only colours to use, are: near-black #000 for the page ground and every section background; white #fff for primary text, hairlines and button outlines; bright sky blue #419aff for link accents, small highlights and the gradient wash behind primary buttons; pale aqua #a0fffc for secondary highlights and the lightest part of gradient treatments; deep navy #06264c for shadowed gradient stops and the darkest blue in image-adjacent panels; slate grey #4a5464 for muted captions, footer small print and disabled-looking metadata; and soft peach #ffcda5 for warm accent details such as small markers, quote attribution rules and hover warmth. That is seven colours in total. Do not introduce red, green, purple or any additional hue. Photography placeholders may be described as warmly lit, but their box treatment stays within this palette: a slate or navy fill, a white label, and a thin white or aqua border where a border is needed.

The visual temperature comes from contrast rather than from many colours. Black and white do almost all of the work. Blue and aqua appear as light: a wash that rises inside a pill button on hover, a thin underline, a small arrow, a caption. Peach is used sparingly, like the warm edge of a stage light, never as a large background. Slate is for the quiet text that should recede. If a section feels plain, solve it with scale, cropping and spacing before reaching for colour.

Typography has two voices. Display headings use a semi-bold, humanist sans with tight, slightly condensed proportions, a large x-height and a friendly, poster-like weight; set them at a line-height of about 105 percent, with normal letter spacing and no uppercase transformation except for small eyebrow labels. Body copy uses a clean neutral sans in a light weight, around 300, with a comfortable reading size and a line-height near 150 percent, so paragraphs feel calm against the black. Buttons and navigation use the same neutral sans at a medium weight. Captions, attribution lines and footer metadata use the neutral sans smaller, in slate or reduced-opacity white. Do not name or load any proprietary typeface; choose widely available sans-serif stacks that match those characters: a semi-bold display sans for headings and a light neutral sans for text.

Heading scale is fluid. The main headline sits around 3.75rem on small screens, grows with viewport width through the middle range, and reaches about 4.5rem on large screens. Section headings are a step smaller but still poster-sized. Body text stays near 1.125rem to 1.25rem. Eyebrow labels and navigation are near 1rem. Buttons are large: about 1.375rem text on desktop, dropping to 1rem on small screens, inside a fully rounded pill.

## §2 Header and navigation

A slim header sits over the black ground at the top of the page. On the left is the fictional Harborline Studio wordmark, set as plain white text with a small circular mark; it is a link to the fictional home destination. On the right, a horizontal navigation lists About, Impact, Journal and Contact in white neutral sans, followed by a distinct Directory button. The Directory control reads as a button rather than a text link, with a subtle outline or filled treatment that separates it from the plain links. Spacing is airy: the header has generous horizontal padding matching the page margins, and vertical padding that keeps it from feeling like a toolbar.

Navigation links have a quiet hover treatment: an underline or arrow detail that grows in width, and a slight opacity or colour shift toward aqua. The exact micro-interaction is described in the motion table using measured values only. On narrow screens the navigation collapses; the wordmark remains on the left and a menu control appears on the right. The collapsed menu behaviour beyond that is not recorded, so implement a simple, accessible disclosure panel in black with the same four links and the Directory button stacked vertically, large tap targets, and a clear close control. Do not invent an elaborate full-screen animated menu and do not claim a timing for it.

The header does not need to become a sticky bar with a different background. If it remains visible while scrolling in your implementation, keep it black and borderless so it never introduces a light strip. A hairline separation, if used at all, is white at very low opacity.

## §3 Opening image and headline

The page opens with imagery before argument. The first section is a full-width photographic placeholder showing a crowded creative evening: people mid-conversation, warm practical lights, a speaker blurred in the background, shot at eye level with a shallow depth of field. The placeholder box spans the content width with modest side margins on desktop and runs closer to the edges on mobile. Its aspect ratio is landscape, roughly four by three to sixteen by ten, tall enough to set the scene without pushing the headline off the first screen entirely. Label the box clearly: "Placeholder image: crowded evening talk, warm light, audience in conversation, landscape crop."

Immediately below, on black, sits the headline in large display type: "Kindling Nights is the match. You are the spark." Set it left-aligned, in white, across two or three lines depending on width, with the second sentence given equal weight rather than treated as a subtitle. Under the headline, two or three short paragraphs in light body copy explain the premise in fictional words: creativity shapes culture, challenges unfairness and helps people imagine better futures; this series shines a light on people using creativity as a force for good; not glossy portfolios or case studies, but the stories and ideas that connect people and remind them why making things matters. Keep paragraphs short, with clear space between them, and constrain the measure to a readable column even though the imagery above is wide. The text column starts at the left margin rather than centring, giving the page an editorial, poster-like left edge that repeats through later sections.

## §4 First photographic ribbon

Below the opening text, a full-bleed photographic ribbon drifts horizontally. It is a marquee-style carousel: a track of portrait and square placeholder images, each about 32rem tall on desktop, separated by wide gaps of about 3.75rem, moving steadily sideways and looping. The placeholders show details of an evening: a speaker gesturing, hands sketching on paper, a printed tote bag on a chair, a magazine being read, friends laughing between talks, a microphone on a stand, posters on a wall. Each placeholder is labelled with its subject. Images keep their natural widths at a fixed height, so the ribbon feels like a contact sheet rather than a uniform grid.

The ribbon overflows the viewport edge to edge with no side margins and no visible scrollbar. It pauses or slows when the visitor prefers reduced motion; in reduced-motion mode it becomes a static, horizontally scrollable strip or a wrapped row. The drift speed and loop duration were not recorded as a measured value, so choose a slow, calm pace and do not state a millisecond figure for it in the interface. The ribbon is decorative storytelling, not a control: it has no arrows, dots, captions or click targets, and its images are not links.

## §5 Second photographic ribbon

A second ribbon follows, built the same way, carrying a different set of evening photographs: a performer under a single light, an illustrator's desk, a film camera on a tripod, a singer at a small stage, audience members taking notes, a wall of sticky notes, two people exchanging a printed zine. Keeping two ribbons in sequence creates a deliberate double exposure of the night before the page returns to words. The second ribbon may drift in the opposite direction or continue the same direction; that detail is not recorded, so pick one calm behaviour and keep it consistent. Height, gap and placeholder treatment match the first ribbon exactly, so the pair reads as one system.

Between and around the ribbons there is no heading, no caption and no explanatory text. The black ground shows through the gaps between images. Do not add gradient fades at the ribbon edges unless they are pure black fading to transparent, and do not add borders or drop shadows to the images; they sit flat on the black like prints pinned to a dark wall.

## §6 What it feels like

The next text section carries the heading "What it feels like" in display type, left-aligned, followed by body copy in the same readable column. The fictional copy describes Kindling Nights as Harborline Studio's rebellious younger cousin: part talk series, part gathering, part shot of creative energy. It names three fictional founders, Mara Ellison, Tomos Reid and Priya Nair, who struck the first match at a kitchen table in 2019, and explains that visitors will hear voices from across disciplines, each using creativity to tackle real challenges. It promises honest stories, fresh perspectives and ideas that keep buzzing long after the night ends. Founder names may be styled as inline links to fictional profile destinations, underlined or in aqua, but they must remain fictional people with .example destinations.

Keep this section typographic. No icons, no three-column feature grid, no statistics. The persuasion is in the writing and the scale of the heading. Paragraph spacing is generous, and the section has large top and bottom padding so it breathes between the ribbons above and the video below.

## §7 Video placeholder

A full-width video section follows, headed "Catch the night in action" in display type. Below the heading is a wide sixteen-by-nine placeholder box representing a short highlight film of an evening: a speaker on a small stage, audience silhouettes in the foreground, warm light. The box includes a clear play affordance, a centred circular button with a triangle, and a label stating that it is a placeholder for a two-minute highlight film. It must not embed or load any third-party player, thumbnail service or tracking script. Clicking play may swap the label to a short fictional message such as "Film placeholder — the finished page would play the evening highlights here," but it must not navigate away or open a modal with external content.

The video box sits within the page margins rather than bleeding to the edges, aligning with the opening image. Its background is deep navy or slate within the palette, with the play button in white and a hover wash of sky blue. Caption text under the box, if any, is small and slate: a fictional credit line for the film-maker, for example "Filmed by June Okafor for Harborline Studio." Keep the credit fictional.

## §8 Why it matters

The next section is headed "Why it matters" and returns to the left-aligned text column. The copy argues that creativity is not only design or expression but a way of seeing the world differently and helping others do the same; that it brings people together, shifts perspectives and creates lasting impact; and that shared energy is where remarkable things happen. Two or three short paragraphs are enough. The heading scale and spacing match the earlier text sections so the page has a steady editorial rhythm: image, words, ribbons, words, film, words.

## §9 Pull quote

A large pull quote breaks the column rhythm. Set in display type, bigger than body copy and close to heading scale, left-aligned within the margins, the fictional quote reads: "Kindling Nights is about more than design or expression. It is about using creativity to see the world differently, to bring people together and to spark change. When that energy is shared, things move." Beneath it, an attribution line in smaller neutral sans gives a fictional name and role: "Tomos Reid — one third of Kindling Nights." A short peach or aqua rule above the quote, or a large quotation mark in sky blue, may mark the section, but keep the treatment minimal. No card background, no border box, no avatar photograph; the words carry the section on the black ground. Vertical padding around the quote is larger than around ordinary paragraphs, giving it the weight of a poster line.

## §10 Portrait image

After the quote, a single full-width photographic placeholder returns: a portrait-leaning image of a speaker mid-sentence, gesturing, lit warmly against a dark background, cropped tall. Where the opening image was a wide scene, this one is intimate and vertical in feeling, even if the box itself spans the content width; describe the crop in the label so the subject sits off-centre with dark negative space. Label it: "Placeholder image: speaker portrait, warm side light, dark background, tall crop." No caption is required. The image acts as a pause between the quote and the audience description that follows.

## §11 Who it is for

The heading "Who it is for" introduces the most list-like passage on the page, but it is written as prose, not as a grid or checklist. The copy names the audience in a rolling sentence: designers, illustrators, film-makers, musicians, writers, students, studio leads, drag performers, strategists, people who work for agencies and people who do not. It continues that the night is for anyone who cares about creativity and wants to feel part of something; that nobody needs to fit a label, only to turn up; that nobody will be asked for a job title or made to prove themselves; and that each visitor will simply be made to feel welcome. Set the rolling list with the same body type, perhaps with the discipline words given slightly stronger weight or separated by full stops so the rhythm reads aloud. Do not convert it into pills, tags, icons or columns. The warmth of the section depends on it sounding like a person talking, not a targeting matrix.

## §12 Second portrait image

Another single photographic placeholder follows, showing the social side of the evening: two attendees laughing over a printed programme, tote bags and coats nearby, warm light, candid framing. Label it clearly as a placeholder with subject and crop. Like the earlier single images it spans the content width within the margins, sits flat on black, and carries no caption, border or shadow. Its job is pacing: image, words, image, invitation.

## §13 Come along

The closing invitation section is headed "Come along" in display type. The fictional copy explains that the next date has not been announced yet, that something is being prepared in the background, and that following the fictional social account or joining the mailing list is the way to hear first. Provide two clear actions: a pill button labelled "Follow Kindling Nights" pointing to a fictional .example destination, and a pill button or text link labelled "Join the mailing list" pointing to a fictional .example destination. Buttons follow the measured pill treatment: fully rounded, transparent ground, a white inset outline of about 1.5px, white medium-weight text, generous padding of about 14px by 30px on desktop, and a gradient wash in sky blue and aqua that rises or fades in behind the text on hover while the outline and text shift. A small arrow may accompany the label, drawn as a line with a head, lengthening slightly on hover.

This section must not contain a real email input wired to a service. If an email field is shown at all, it is a non-submitting placeholder with a fictional label; the safer choice is buttons only. Keep the invitation short and warm, ending the main content on welcome rather than urgency. There is no countdown, no remaining-tickets counter and no price.

## §14 Footer

The footer closes the page on black with a clear change of density. A large line in display type reads "We are here to make a brighter future. Fancy joining us?" Below or beside it, contact details in neutral sans: the fictional email hello@harborline.example and a fictional telephone number written in a clearly invented format such as +44 20 7946 0000. A pill button labelled "Start your project" points to a fictional .example destination. Social links are listed as text, LinkedIn, Instagram and Facebook, each pointing to fictional .example destinations, styled as quiet white links with the same hover treatment as the navigation.

Footer small print, in slate, includes fictional legal lines: a trademark-style line naming Harborline Studio as a fictional registered name, links labelled Privacy policy and Terms and conditions pointing to .example destinations, and a short paragraph about certified social and environmental standards with a fictional "learn more" link. Keep the small print genuinely small and muted. A repeated compact navigation, About, Impact, Journal and Contact, may appear in the footer for wayfinding. The footer must not contain a cookie-settings control, a consent link or any banner-related element.

## §8A Motion Table

Motion evidence comes from rendered capture first, then measured stylesheet values, then script literals. Only measured values are listed with figures. Anything not observed is marked not recorded and must be implemented simply without a claimed timing.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Page load | Whole page body | Opacity fades in to fully visible | 250ms | ease-out | Rendered capture and stylesheet |
| Page load | Header canvas wrap | Opacity transition | 500ms | ease-out | Rendered capture |
| Hover | Navigation and social icon graphics | Opacity and transform shift | 150ms | ease-out | Rendered capture |
| Hover | Navigation and social icon graphics | Filter change | 450ms | ease | Rendered capture |
| Hover | Wordmark link | Filter change | 450ms | ease | Rendered capture |
| Hover | Link underline pseudo-elements | Opacity fades in | 175ms | ease-out | Rendered capture |
| Hover | Link underline pseudo-elements | Transform slide | 500ms | ease-out | Rendered capture |
| Hover | Small arrow line in links and buttons | Width grows | 150ms | ease-out | Rendered capture and stylesheet |
| Hover | Pill button | Background wash fades in | 175ms | ease-out | Stylesheet |
| Hover | Pill button | Outline shadow and transform settle | 450ms | ease-out | Stylesheet |
| Hover | Pill button | Text colour shift | 175ms | ease-out | Stylesheet |
| Hover | Menu control bars | Transform with slight delay on one bar | 150ms, delay 100ms | ease-out | Rendered capture |
| Hover | Menu control bars | Vertical position shift | 150ms | ease-out | Rendered capture |
| Interaction | Directory panel grid | Opacity and transform reveal after a delay | 500ms, delay 250ms | ease | Rendered capture |
| Interaction | Side panel | Opacity reveal | 500ms | ease | Rendered capture |
| Loading | Photographic placeholders while loading | Pulsing loading shimmer, repeating | 1500ms | linear, keyframe ease-out | Rendered capture |
| Scroll | Photographic ribbons | Continuous sideways drift and loop | not recorded | not recorded | Observed structure only |
| Scroll | Section headings and paragraphs | Reveal on entering view | not recorded | not recorded | Not observed as a measured value |
| Click | Video placeholder play button | Label change only | not recorded | not recorded | No measured value |
| Click | Mobile menu control | Panel open and close | not recorded | not recorded | No measured value |

Two notes on honesty. First, the loading shimmer is a placeholder state, not a design feature to celebrate: implement a subtle pulse on image placeholders while assets load, at the measured 1500ms repeating cycle, and remove it once content is present. Second, the capture session reached its time limit during the mobile pass after the mobile events above were recorded, so mobile-specific motion beyond the shared values in this table is not recorded. Do not invent mobile-only timings to fill the gap.

## Responsive

Desktop capture was taken at 1440 by 900 and mobile at 390 by 844. The rendered page height measured about 7903px on desktop and about 5701px on mobile, so expect a long page in both cases, shorter on mobile because ribbons and images scale down. Breakpoints in the stylesheet cluster around 479px, 568px, 668px, 768px, 968px, 1023px and 1701px, with the practical layout changes at small-phone, large-phone, tablet and very-wide widths. Implement responsive behaviour at those neighbourhoods rather than inventing a single breakpoint.

On desktop, side margins are generous, the text column is a readable measure starting at the left margin, single images span the content width, ribbons bleed edge to edge at about 32rem tall with about 3.75rem gaps, and buttons use the larger padding and text size. On tablet widths, margins narrow, heading sizes step down through the fluid scale, and ribbon height reduces while keeping the same gap rhythm proportionally. On mobile, navigation collapses behind a menu control, the headline wraps to more lines at about 3.75rem, body copy stays near 1rem to 1.125rem with the same line-height, buttons shrink to about 1rem text with about 12px by 20px padding and may stack full-width in the invitation section, and the footer stacks its large line, contact details, button and social links vertically. Ribbons remain edge-to-edge on mobile with shorter image height so they do not dominate the screen, and they must not cause horizontal page scrolling: overflow is hidden on the ribbon container, never on the whole document in a way that breaks vertical scroll.

Images keep their aspect ratios at every width; placeholder boxes reserve their space so the page does not jump as assets load. Tap targets for navigation, buttons and social links are at least 44px tall on touch screens. The mobile capture was cut short by a session time limit after recording its initial events, so fine mobile details such as exact ribbon height at 390px are not recorded; the values above are the measured desktop system scaled sensibly, and that limitation should be stated rather than hidden if the build is reviewed.

## What does not exist

There is no ticket shop, price, booking form, seat map or checkout. There is no programme, timetable, speaker directory, session list or venue map. There is no countdown, capacity counter or early-bird offer. There is no light theme and no alternating white sections. There is no card grid, feature matrix, statistics band, logo wall, testimonial carousel with controls, or frequently-asked-questions accordion. There is no embedded third-party video player, social feed, map or comment system. There is no cookie banner, consent dialog, preferences centre or marketing pop-up, and none may be added. There is no search box, account login, member area or language switcher. There are no real people, real photographs, real social accounts or real contact details anywhere on the page; every name, image and destination is fictional or a labelled placeholder.

## Build

Build a single self-contained page with semantic landmarks: header, main and footer, one main headline, and section headings in order. Use the seven measured colours only. Set the black ground on the body, white light-weight neutral sans for copy, and semi-bold display sans at about 105 percent line-height for headings. Lay out text sections in a left-aligned readable column inside generous page margins, single images spanning the content width, and two edge-to-edge photographic ribbons built as overflow-hidden containers with a flex track of fixed-height placeholder images separated by wide gaps, drifting slowly and looping. Give every placeholder a visible label describing subject, orientation and crop, plus an accessible name.

Implement pill buttons with a transparent ground, a white inset outline, fully rounded corners, medium-weight text, an optional arrow, and a sky-blue to aqua gradient wash that fades in behind the label on hover using the measured timings. Implement link underlines and icon hovers with the measured opacity, transform and filter timings from the motion table. Fade the page in on load at 250ms ease-out. Add the subtle 1500ms loading pulse to image placeholders only while they are in a loading state. Honour reduced-motion preferences by stopping the ribbon drift, removing the page fade and keeping all content reachable by ordinary scrolling. Ensure keyboard focus is clearly visible in aqua or white against the black, and that the mobile menu, Directory button and video placeholder are operable by keyboard with sensible labels.

All destinations end in .example and the only email address is hello@harborline.example. No external fonts, players, trackers, maps or feeds are loaded. The finished page should read, top to bottom, as: header, opening image, headline and premise, two photographic ribbons, what it feels like, video placeholder, why it matters, pull quote, portrait image, who it is for, social image, come-along invitation, and footer.

## Verify

Check the page at 1440 by 900 and 390 by 844. Confirm the ground is black throughout with no light sections, the headline and section headings use the display voice at the fluid scale, body copy is light and readable, and only the seven specified colours appear. Confirm both ribbons bleed edge to edge, drift calmly, loop without a visible jump, never cause horizontal page scrolling, and stop under reduced-motion settings. Confirm every image and the video are labelled placeholders with subject and crop descriptions, and that no third-party player or external asset loads. Hover every navigation link, social link and pill button and confirm the underline, arrow, wash and filter behaviours match the motion table timings, with nothing animated at an invented duration. Confirm the invitation offers follow and mailing-list actions only, with .example destinations, and that there is no form submission, price, countdown or checkout anywhere. Confirm the footer contains the large closing line, fictional contact details, the start-your-project button, text social links and muted small print, with no consent or cookie control. Finally, read the whole page once for fictional consistency: Harborline Studio, Kindling Nights, Mara Ellison, Tomos Reid, Priya Nair and June Okafor are the only names, and no real organisation, person, account or domain appears anywhere.
