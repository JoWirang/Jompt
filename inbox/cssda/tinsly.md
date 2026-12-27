---
title: Zelvarra Studio — Brand Strategy, Identity and Web Design
sourceUrl: https://tinsly.co/
siteType: Agency & Studio
author: agot
tags: brand studio, dark green, playable city, portfolio, bold type
---
# Zelvarra Studio — Brand Strategy, Identity and Web Design

## Role
You are a senior front-end engineer and motion designer building a single-page marketing site for a fictional independent creative studio. You care about exact spacing, exact colour, exact timing, and honest placeholder media. You reproduce the layout rhythm and interaction behaviour described below without copying any real brand, person, client, project, place, or sentence from elsewhere.

## Goal
Build a dark, confident studio homepage that opens with an oversized statement, proves credibility with an award-style badge row, introduces the studio in one short paragraph, shows nine selected-work cards, presents a playable three-dimensional city as a labelled interactive placeholder panel, explains five services, repeats a large closing statement, and ends with a detailed project-brief form plus a dense footer. The page must feel cinematic at 1920px wide, remain fully readable at 390px wide, and keep every motion value in the motion table.

## Rules
- Use only the fictional names, copy, people, products, and counts written in this specification. Invent no real company, client, person, place, award body, platform, or publication.
- Every image, screenshot, portrait, logo, and moving-media slot is a labelled placeholder box with the exact label given in its section. Do not fetch stock media, hotlink media, or draw a fake photograph.
- Where this specification says a labelled video placeholder, render a still box with a centred play triangle drawn in CSS and the label beneath it. Do not add an autoplaying media element for that slot.
- Contact links use the reserved example domain exactly as written, and never place such an address at the end of a sentence. Write link text around it so punctuation never touches the domain.
- Show no telephone number, no postal address, no map pin, and no price symbol anywhere. Budget choices are written as words and counts only.
- Keep every heading, label, button, and form field keyboard reachable, with a visible focus ring of 2px solid currentColor offset by 3px.
- Honour reduced motion exactly as each motion row states. No animation may block reading, hide content permanently, or require hover to reveal essential copy.
- Build one self-contained page. No external font file, script library, stylesheet, tracker, or media request is required; system font stacks named below are sufficient.

# Replica Specification

## §1 Palette and type
- Page background, deep forest: #042d22. This is the dominant field behind the hero, the city panel surround, and the footer.
- Ink black panels: #080808, with raised panel #141414, card panel #191919, and hairline panel #171717.
- Primary text on dark: #f5f5f5. Secondary text on dark: #b2b2b2. Muted text on dark: #8a8a8a. Faint divider on dark: #747373 at 40 percent opacity.
- Accent lime: #d7fe98, used for the primary call to action, live dot, rotating ring text, selected chips, and focus highlights on dark.
- Pale mint wash: #e9f3e8, used for one light service band and for placeholder fills that sit on the forest field.
- Light surface: #ffffff, light grey surface #f4f4f5, light divider #e7e7e7, and light secondary text #9a9a9e for the brief form card.
- Signal red, used once for a small recording-style dot in the city panel: #d21423. Signal orange, used once for a small badge in the work grid: #ff5b14. Deep navy, used once inside one work-card placeholder: #002857.
- Display and body stack: Inter, then Geist, then system sans-serif. Mono stack for labels, counters, and form microcopy: IBM Plex Mono, then Geist Mono, then ui-monospace, then monospace.
- Hero statement: 120px at desktop, weight 560, line-height 0.98, letter-spacing -0.03em. Section statement: 64px, weight 560, line-height 1.02, letter-spacing -0.025em. Service title: 46px, weight 560, line-height 1.05. Card title: 30px, weight 560, line-height 1.1. Lead paragraph: 24px, weight 400, line-height 1.35. Body: 20px, weight 400, line-height 1.45. Small body: 16px, line-height 1.5. Caption: 15px. Micro label: 14px. Mono label: 13px, letter-spacing 0.08em, uppercase. Smallest label: 12px, letter-spacing 0.1em, uppercase.
- Page side padding: 40px at 1200px and wider, 24px from 810px to 1199px, 16px below 810px. Maximum content width: 1840px, centred. Section vertical padding: 120px desktop, 80px tablet, 56px mobile, unless a section below states otherwise.
- Corner radius: 24px for large panels, 16px for work cards, 999px for pills and chips, 12px for form fields.

## §2 Top bar and menu
- Fixed top bar, height 72px, transparent over the forest hero, becoming #080808 at 88 percent opacity with a 16px backdrop blur after 80px of scroll. Left: wordmark text Zelvarra and Company in 20px weight 600, with a 10px lime square before it. Centre, desktop only: five links labelled Work, Studio, Services, Retainer, Insights, each 16px, gap 32px. Right: a sound toggle pill labelled Sound off with three 2px equaliser bars, a presentation-mode pill, and a lime pill button labelled Start a project, height 44px, padding 0 20px, text #042d22 at 16px weight 600.
- A separate Menu button sits at the top right on tablet and mobile, and also appears on desktop when the bar condenses. Its label letters are individual spans so the hover roll in the motion table can run. Opening the menu reveals a full-height panel from the right, width min(520px, 100vw), background #080808, listing the same five links at 46px, then a contact block with the address written as hello at zelvarra.example inside a sentence that continues after the address, then three social text links labelled Video Channel, Photo Feed, and Professional Network.
- The sound toggle never plays audio in this build. It only flips its label between Sound off and Sound on and animates its equaliser bars. The presentation pill only toggles a class that enlarges section statements by a factor of 1.08 and hides the top bar centre links.

## §3 Hero statement
- Full-viewport hero, minimum height 100svh, background #042d22, padding top 160px, bottom 64px. Top-left mono eyebrow: Independent creative studio. Brand strategy. Identity. Digital. in 13px lime. Below it the statement Make your next move unmistakable. split across three lines at 120px in #f5f5f5, with the word unmistakable in lime italic serif fallback Georgia italic.
- Under the statement, a row with the lime Start a project pill, height 56px, padding 0 28px, 18px weight 600, and a ghost pill labelled See the work with a 1px #f5f5f5 border at 40 percent opacity. Bottom-left: a Scroll Down mono label with a 1px vertical line 48px tall beneath it. Bottom-right: a circular rotating text ring, diameter 120px, mono 12px uppercase text reading Scroll to enter, repeated twice around the circle, with a down arrow glyph centred.
- Behind the statement, a very subtle grain canvas at 6 percent opacity covers the hero, plus one large soft radial wash of #d7fe98 at 8 percent opacity centred at 78 percent width and 22 percent height. No photograph and no video element in the hero.

## §4 Award badge and latest launch strip
- Directly under the hero, a horizontal strip on #080808, padding 28px 40px, with three groups separated by 1px dividers. Group one: a laurel placeholder box 72px by 48px labelled Award mark placeholder, beside text Website of the Day. Plus Best Interface, Experience and Innovation. in 20px. Group two: mono label Design Awards 2026. Group three: a Just launched label, the line A storybook you can fly through. in 24px, and a text link View project with an arrow.
- The launch group includes a labelled video placeholder, 320px by 180px on desktop and full width on mobile, label Launch film placeholder. This is the first of six video placeholders on the page; the served page this specification is modelled on contained six video elements, and every one becomes a still labelled placeholder here.

## §5 Studio introduction
- Light band, background #e9f3e8, text #042d22, padding 120px 40px. Eyebrow mono: The studio. Statement at 64px: Good business. Unmistakable brand. Two-column body at 24px, column gap 64px: left column reads You have built a business worth believing in. We make sure your brand tells that story. Right column reads Zelvarra and Company brings strategy, identity, websites, and campaigns together, with Mara Zelvarra leading the work from the first conversation to the final detail.
- Below, a portrait placeholder box, aspect ratio 4 by 5, width 420px desktop, label Founder portrait placeholder, beside a stat row of three counters: twelve years independent, ninety plus launches, four design awards. Counters are plain text; do not animate the numbers counting up.

## §6 Selected work grid
- Dark section, background #080808, padding 120px 40px. Eyebrow mono lime: Selected work. Statement at 64px: Distinctive identities, considered websites, and creative built to work beyond the first impression. A pill link Explore the work sits at the right of the heading row.
- Grid of nine cards, three columns desktop, two tablet, one mobile, gap 24px. Each card: media placeholder aspect ratio 4 by 3, radius 16px, then title at 30px, then discipline line at 16px in #b2b2b2, then a Spec project or Client project mono tag where listed. The nine fictional projects, in order: Aurora Runner Collection, Spec project, Brand and Identity plus Product Design, placeholder fill #002857; Ledger Kit, Client project, Brand and Identity plus Product Design, fill #191919; Meadow Playing Cards, Client project, Brand and Identity plus Product Design, fill #e9f3e8 with dark text; Ember Kitchen Knives, Client project, Brand and Identity plus Web Design, fill #141414; Happy Trails Dogs, Client project, Website, fill #d7fe98 with dark text; Careful Movers, Client project, Brand and Identity plus Web Design, fill #171717; Northstack Advising, Client project, Brand and Identity, fill #f4f4f5 with dark text; Atrium Technologies, Client project, Brand Visual Assets, fill #0e0e0e; Paper Wings, Client project, Website, fill #ff5b14 with dark text.
- Three of the nine media slots are labelled video placeholders: Aurora Runner Collection, Happy Trails Dogs, and Paper Wings, each labelled with the project name followed by film placeholder. The other six are still image placeholders with the project name followed by image placeholder.
- Card hover: media scales to 1.04 inside its clipped frame, a lime View case pill fades in at the bottom left of the media, and the title colour shifts to #d7fe98. Timing is in the motion table.

## §7 Playable city panel
- Full-bleed panel, background #042d22, padding 120px 40px. Eyebrow mono lime: Playable studio world. Statement at 64px: Our studio is an open world. Body at 24px, maximum width 900px: A fully playable three-dimensional city, designed, modelled and coded in-house. Race the circuit, run taxi jobs, outrun the patrol, and walk into the buildings to find our client work. No download, no sign-up.
- The city itself is one large labelled placeholder panel, aspect ratio 16 by 9, radius 24px, fill #0e0e0e, label Playable city placeholder, with a centred lime pill labelled Play now, a live badge at top left with a blinking lime dot and the words Live world, a red dot plus Sound off text at top right, and a bottom HUD row of three counters reading zero places to find, zero race challenges, zero legend stamps. Under the panel, a marquee line repeating Play Zelvarra Town with a four-point star separator, 20px mono, and a utility row: Free to play, No download, Saves in your browser, plus a Copy game link button that copies nothing and only changes its label to Link copied for 2000ms.
- Two further labelled video placeholders sit in a two-column row under the marquee: City drive film placeholder and City walk film placeholder, each aspect ratio 16 by 9. That brings the page total to six video placeholders and zero real video elements.

## §8 Services list
- Light band, background #f5f5f5, text #080808, padding 120px 40px. Eyebrow mono: What we do. Statement at 64px: A clear point of view. Then five service rows, each separated by a 1px #e7e7e7 divider, padding 40px 0, laid out as title left at 46px, description centre at 20px maximum width 640px, and a pill link right.
- Row one, Brand and Identity: Give your ambition a clear expression. We define what sets you apart, sharpen your message, and build an identity people recognise. From the first mark to the last detail, you get a brand system your team can use with confidence. Link: Get a brand audit.
- Row two, Digital Experiences: Make every visit count. We bring your story, design, and user experience together in a website that makes your value clear. Considered from the first impression to the next step, and built to feel right on every screen. Link: See what we would build.
- Row three, Growth Campaigns: Put your brand into motion. Our ninety-day sprints connect a clear offer with campaign creative, landing pages, and testing. We agree on what success looks like, then use the results to sharpen the next round. Link: Map out your ninety days.
- Row four, Creative Consulting: A clear head for your next decision. Work directly with Mara to sharpen your positioning, challenge an idea, or set a creative direction. Focused advice and practical next steps, with ongoing support when your team needs it. Link: See if you qualify.
- Row five, Branded Games: Ads get skipped. Games get played. We build custom web and desktop games for brands, retailers, and events, with your products woven into the play and one click from checkout. People stay longer, come back to beat their score, and buy what they played with. Link: See how it works.
- Each row expands on click to reveal three deliverable chips and one sentence. Only one row stays open at a time. The first row starts open.

## §9 Closing statement and brief form
- Dark section, background #042d22, padding 140px 40px. Eyebrow mono lime: Start here. Statement at 120px desktop, three lines: Creating brands that connect. Then the form card, background #ffffff, radius 24px, padding 48px, text #080808, maximum width 1080px.
- Form heading at 46px: Tell us what is next. First field group, label What are you planning, six toggle chips: Brand and Identity, Interface Design, Web Development, Branded Game, Creative Consulting, Monthly Retainer. Chips are pills, height 48px, border 1px #e7e7e7; selected chip background #042d22, text #d7fe98.
- Second group, label Project budget in words, five radio pills: under five thousand, five to ten thousand, ten to twenty thousand, twenty to one hundred thousand, Let us dream big. Third group, label Ideal launch timing, four radio pills: one month, three months, six months, nine months.
- Text fields in a two-column grid, gap 20px: Your Company, Your Name required, Your email required, Your Phone optional and left blank by default with no example number, then a full-width textarea Tell us about the project, required, minimum height 160px. Field height 56px, radius 12px, border 1px #e7e7e7, padding 0 16px, font-size 16px. Focus border #042d22 with a 3px #d7fe98 ring.
- Submit button: full-width pill, height 64px, background #042d22, text #d7fe98, 20px weight 600, label Send Your Brief. Under it, 14px muted text: By submitting, you agree to our Privacy Policy. Submitting with valid fields replaces the form body with a confirmation panel reading Thank you. We reply within two working days. No network request is made.

## §10 Footer
- Footer background #080808, padding 80px 40px 40px. Top row: large wordmark Zelvarra and Company at 64px, tagline Brand strategy, identity, and digital design for businesses ready for their next chapter. in 20px #b2b2b2, and a status pill with a pulsing lime dot and the word Online.
- Middle grid, four columns desktop: Pages column with Home, Case Studies, Studio, Services, Monthly Retainer, Insights, Ideas; Contact column with the sentence Write to hello at zelvarra.example and expect a reply within two working days, plus Message us, Video Channel, Photo Feed, Professional Network text links; Newsletter column with the line Insight: design, branding, and the thinking behind the work. Useful ideas. Unsubscribe anytime. plus an email field and Subscribe pill; Legal column with Privacy Policy, Terms of Service, Brand and Press, and a Climate Partner placeholder badge box 160px by 56px.
- Bottom row, 14px #8a8a8a, separated by a 1px divider: Independent by design. Based in a coastal studio town. Working worldwide. Coastal time. plus a Back to top button. No postal address, no telephone number, no map.

## §8A Motion Table
Capture honesty note: rendered values below come from a headless browser capture using a domcontentloaded wait after a plain load wait timed out on the mobile pass; the desktop pass recorded twenty genuine animation events and no consent, loader, spinner, skeleton, player, or challenge artefact was counted. Rows marked CDP-rendered use the rendered duration, delay, and easing exactly as captured. Rows marked CSS-measured come from stylesheet declarations for states the capture did not trigger. One honest difference: the live-dot pulse is declared with a cubic-bezier easing in CSS but rendered as linear in the capture; the rendered linear value wins in row seven and the declared value is recorded beside it. Library for every row: plain CSS transitions and keyframes plus the Web Animations API where stated; free alternative for any scripted row is the same Web Animations API with no dependency. Reduced-motion fallback for every row: under a reduced-motion preference, set duration and delay to 0ms, remove infinite loops, and show the final state immediately, except the live dot which becomes a static lime dot.

| Row | Source | Trigger | Element and property | From to | Duration delay stagger | Easing | Scroll behaviour |
|---|---|---|---|---|---|---|---|
| 1 | CDP-rendered | Page load | Hero statement lines, transform and opacity, Web Animations API | translateY 40px opacity 0 to translateY 0 opacity 1 | 1000ms, delays 1100ms 1200ms 1300ms, stagger 100ms across three lines, repeated for a duplicated hero layer | cubic-bezier(0.23, 1, 0.32, 1) | Runs once on load, no scroll trigger |
| 2 | CDP-rendered | Page load | Hero container wash, opacity and scale, Web Animations API | opacity 0 scale 0.98 to opacity 1 scale 1 | 1500ms, delay 3000ms, no stagger | cubic-bezier(0.12, 0.23, 0.5, 1) | Runs once on load |
| 3 | CDP-rendered | Page load, infinite | Hero container slow drift, transform, Web Animations API | translateY 0 to translateY minus 12px and back | 10000ms, delay 0ms, infinite alternate | linear | Continues while hero is in view, pauses off screen |
| 4 | CDP-rendered | Page load, infinite | Grain canvas, transform steps | translate 0 0 to translate minus 2 percent 2 percent in steps | 1000ms, delay 0ms, infinite | steps(10) | Fixed over hero only |
| 5 | CDP-rendered | Page load, infinite | Rotating scroll ring, transform rotate | rotate 0deg to rotate 360deg | 22000ms, delay 0ms, infinite | linear | No scroll coupling |
| 6 | CDP-rendered | Page load, infinite | Live world dot, opacity | opacity 1 to opacity 0.25 and back | 1400ms, delay 0ms, infinite | ease-in-out declared, rendered linear in capture for the pulse family, use ease-in-out here | No scroll coupling |
| 7 | CDP-rendered | Page load, infinite | Footer online dot pulse ring, transform scale and opacity | scale 1 opacity 0.6 to scale 2.2 opacity 0 | 2200ms, delay 0ms, infinite; declared cubic-bezier(0.2, 0.8, 0.2, 1), rendered linear, rendered value wins | linear rendered | No scroll coupling |
| 8 | CDP-rendered | Scroll into view | Section fade block, opacity transition | opacity 0 to opacity 1 | 350ms, delay 0ms | ease-out | Intersection threshold 0.2, once |
| 9 | CSS-measured | Hover | Top bar links, color | #f5f5f5 to #d7fe98 | 100ms, delay 0ms | cubic-bezier(0.44, 0, 0.56, 1) | None |
| 10 | CSS-measured | Hover | Ghost pill, background-color and color | transparent to #f5f5f5, text to #042d22 | 250ms, delay 0ms | ease | None |
| 11 | CSS-measured | Hover | Work card media, transform scale; view pill opacity | scale 1 to 1.04; opacity 0 to 1 | 900ms media, 200ms pill, delay 0ms | cubic-bezier(0.2, 0.8, 0.2, 1) media, ease pill | None |
| 12 | CSS-measured | Hover and press | Play now pill, transform and box-shadow and filter | translateY 0 to translateY minus 2px, shadow grows | 160ms, delay 0ms | cubic-bezier(0.2, 0.8, 0.2, 1) transform, ease shadow and filter | None |
| 13 | CSS-measured | Hover | Service row link pill, transform and shadow and border-color | scale 1 to 1.03 | 200ms transform, 180ms shadow filter border, delay 0ms | cubic-bezier(0.25, 0.9, 0.35, 1.2) transform, ease others | None |
| 14 | CSS-measured | Click | Service row expansion, height and opacity | height 0 opacity 0 to natural height opacity 1 | 200ms height, 250ms opacity, delay 0ms | ease | Keeps row top anchored, page scrolls only if row leaves view |
| 15 | CSS-measured | Focus and checked | Form field border and chip background | border #e7e7e7 to #042d22, chip to forest with lime text | 150ms, delay 0ms | ease | None |
| 16 | CSS-measured | Hover | Menu label letters, transform translateY roll | translateY 0 to translateY minus 100 percent per letter | 350ms, stagger 24ms per letter, delay 0ms | ease-out | None |
| 17 | CSS-measured | Toggle on | Sound equaliser bars, transform scaleY | scaleY 0.3 to scaleY 1 alternating per bar | 900ms, infinite alternate, stagger 120ms per bar | ease-in-out | None |
| 18 | CSS-measured | Scroll | Top bar background and blur | transparent to #080808 at 88 percent with 16px blur | 250ms, delay 0ms, triggered past 80px scroll | ease | Scroll position driven class toggle |

## Responsive
- Breakpoints measured from the stylesheet structure: desktop at 1200px and wider, tablet from 810px to 1199px, mobile below 810px. Side padding steps 40px, 24px, 16px across those bands. The mobile capture at 390px by 844px showed no horizontal overflow and a body height of 18213px; the first heading measured 16px because the visible statement is styled text rather than a semantic heading, so keep a semantic heading for the hero statement and style it to the sizes here.
- Hero statement: 120px desktop, 84px tablet, 52px mobile, line-height stays 0.98. Section statement: 64px, 48px, 36px. Service title: 46px, 36px, 28px. Card title: 30px, 26px, 24px. Lead paragraph: 24px, 22px, 19px. Body stays 20px desktop and 17px mobile.
- Work grid: three columns, then two, then one. Award strip stacks vertically below 810px with dividers becoming horizontal. Introduction columns stack below 810px and the portrait goes full width. Service rows stack title, description, link below 810px. Form field grid becomes one column below 810px and chip groups wrap. Footer grid goes four columns, two columns, one column.
- Top bar centre links hide below 1200px; the Menu button is always available below 1200px. The rotating ring shrinks to 88px on mobile and moves above the scroll label. The city HUD counters wrap to two lines on mobile and the Play now pill stays centred. Touch targets stay at least 44px tall everywhere.

## What does not exist
- No real video element anywhere, despite six labelled video placeholders. No audio playback, no working game, no three-dimensional scene, no checkout, no account, no sign-in, no search, no cookie banner, no chat widget, no map, no telephone link, and no postal address.
- No client logo wall, no testimonial carousel, no pricing table, no blog index on this page, and no language switcher. Insights, Ideas, Studio, Services, and Retainer are plain links that may point to in-page anchors in this build.
- No counting-up statistics, no parallax background photograph, no cursor follower, and no page-transition overlay. The grain canvas and rotating ring are the only decorative loops besides the two status dots.

## Build
- One HTML file with embedded CSS and a small embedded script. Semantic landmarks: header, main, section per numbered part, footer. One semantic top-level heading for the hero statement, section headings in order, form labels tied to fields with matching identifiers.
- Script duties only: top bar scroll class past 80px, menu open and close with focus return, sound toggle label and bar class, presentation toggle class, service row accordion with one open row, chip and radio selection state, copy-link label swap for 2000ms, form validation and confirmation swap, intersection observer for row eight fades, and the Web Animations API hero entrance from rows one to three. Everything else is CSS.
- Placeholder boxes use a repeating diagonal stripe of the section fill darkened by 6 percent, a 1px dashed border at 30 percent opacity, and centred mono label text at 13px. Video placeholders add the CSS play triangle. Keep all copy exactly as written in the sections above.

## Verify
- Measure the hero at 1920px: statement 120px, side padding 40px, lime pill height 56px. Measure at 390px: statement 52px, no horizontal scrollbar, menu button visible, work cards one column.
- Count six labelled video placeholders and zero video elements. Count nine work cards, five service rows, six planning chips, five budget pills, four timing pills.
- Check every hex value in section one appears in the stylesheet, and no other brand colour is introduced. Check the motion table rows one to eight against a fresh capture if available, and rows nine to eighteen against the stylesheet declarations.
- Tab through the whole page: focus ring visible on every control, menu traps focus while open and returns focus on close, accordion rows operable with Enter and Space, form errors announced in text beside the field.
- Enable reduced motion and reload: hero text visible immediately, grain static, ring static, dots static, no infinite loop running.
