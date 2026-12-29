---
title: Mara Vale — Strategic Coach
sourceUrl: https://www.kasiasiwosz.com
siteType: Business & Services
author: tole
tags: coaching, editorial, black-and-white, serif-display, scroll-reveal
---

# Mara Vale — Strategic Coach

## Role

You are a front-end developer building a one-page homepage for Mara Vale, a fictional strategic life and career coach who works privately with founders, executives, and other high performers who have outgrown conventional success. The page is an editorial poster stretched into a long scroll: a near-black ground alternating with white and pale-grey sheets, very large high-contrast serif headlines mixed with a clean grotesque sans, small numbered section markers in parentheses, dotted bullet rows, hairline rules, and restrained rectangular call-to-action buttons. Nothing is rounded except one small circular menu button; nothing is colourful; the drama comes from scale, contrast, whitespace, and words revealing as the reader scrolls.

In live order the page contains: a brief full-screen loader over a dark portrait placeholder with a percentage counter; a fixed header in difference blend mode carrying a small role caption, a centred lowercase wordmark, two text links, and a circular menu button that opens a full-screen menu; a dark hero whose lower half holds a huge two-line statement, a portrait placeholder, an eyebrow line, a one-sentence proposition, and a consultation button; then ten numbered movements — ( 01 ) an arrival statement, ( 02 ) the moment success starts to feel small, ( 03 ) a first-climb manifesto with an inner-circle passage, ( 05 ) a checklist of signs that someone is ready, a blunt full-width interlude, ( 06 ) the consultation conversation with a six-item cover list, ( 07 ) three rules presented as a horizontal card slider, ( 08 ) the coach behind the method with a career-chapters list and a five-question self-test, ( 09 ) a five-step consultation process, and ( 10 ) a closing invitation; followed by a testimonial slider with three long quotes, a final consultation call, and a dark footer carried by the coach's name set at enormous scale. A floating consultation button rides at the lower right on desktop and withdraws when the footer arrives. That is the whole page.

Everything named here is fictional: the coach, the clients, the quotes, the career history, the meeting place, and every statistic are invented for this build. All photography is represented by labelled placeholder panels in the palette colours — a dark panel labelled as a portrait placeholder, a pale panel labelled as a studio placeholder, and so on — never by embedded images or external assets. Outbound links point to .example addresses or in-page anchors, and the only email shown is hello@maravale.example. Add nothing beyond this specification: no pricing table, no booking calendar, no blog index, no newsletter field, no chat widget, no account area, and no second page. In particular, do not add any consent or cookie banner, and do not add a cookie-settings control.

## Goal

One self-contained page that feels like a private members' club brochure crossed with a fashion editorial: mostly near-black and white, one pale grey for quieter sheets, serif display lines that can fill the width of the screen, and small sans captions that behave like footnotes. The reader should feel personally addressed and slightly challenged — the copy speaks to people who have already won and are restless anyway. Motion is slow and confident: a counting loader, smooth inertial scrolling, headlines whose words brighten one by one under scroll, lines that rise into place, sliders that glide, and buttons that invert. Every timing in §8A comes from rendered capture, measured stylesheet values, or script literals; anything not recorded there rests settled. Load nothing external and play no audio.

## Rules

- Fictional content only. Use the invented name, quotes, and details in this specification; do not substitute any real person, firm, venue, school, or team.
- Media is labelled placeholder panels in palette colours, each with a short caption such as "Portrait placeholder — coach, seated, dark backdrop". Never embed photographs, video, or external assets.
- Links go to in-page anchors or .example addresses only. The contact email is hello@maravale.example.
- No consent banner, no cookie notice, no popup, no chat widget, no newsletter capture, no pricing, no calendar widget.
- Keep the palette to the measured colours in §1. Do not introduce an accent colour; emphasis is made with scale, weight, italics, and inversion.
- Buttons are sharp-cornered rectangles with a one-pixel border; the only circular control is the menu button.
- Respect reduced-motion preferences: with reduced motion requested, skip the loader count, the smooth-scroll inertia, and all scroll reveals, and show every word at full opacity in its final position.
- The page must remain fully readable with scripting disabled: no headline may stay hidden waiting for a reveal that never runs.

# Replica Specification

## §1 Palette and type

Measured palette, three colours only: a warm near-black `#191917` for dark grounds, body text on light sheets, and button fills; white `#fff` for light sheets and text on dark; and a pale warm grey `#f3f3f3` for the quieter alternating sections. Hairlines and muted text are the near-black at reduced opacity — roughly forty percent for card rules and twenty percent for dashed dividers — rather than separate colours. There is no accent hue anywhere; a hovered button simply inverts between near-black and white.

Type is a two-voice system. Display lines use a high-contrast serif with fine hairlines, bracketed serifs, and an elegant italic, set at weight 400–500 with tight leading (line-height 1.0) and slight negative tracking on the largest sizes. Everything else — body copy, captions, buttons, navigation — uses a clean humanist grotesque sans with open apertures, regular and medium weights, and comfortable leading around 1.4. Small labels are sans, uppercase, letter-spaced, and often wrapped in parentheses with a two-digit number, for example "( 01 )". Body sizes step through a measured scale: 16, 18, 20, and 22 px for text; 30, 34, 40, 50, and 60 px for headings, with the hero statement and footer name scaling far beyond that with the viewport. Section padding is generous and regular: about 100 px top and bottom on desktop, with occasional 150 px bottom padding before a colour change. Content sits in a very wide container, up to roughly 1860 px, with consistent side gutters, so on large screens the type — not a narrow column — defines the measure.

## §2 Loader

On first arrival a fixed full-viewport loader covers the page: a dark portrait placeholder panel fills the screen, a small role caption ("Strategic Life & Career Coach") sits at the top, a tagline ("For the top one percent") near the bottom, and a large percentage number, set in the sans at medium weight with tight tracking, counts in the centre. The counter runs from 99 down to 1 on a first visit in a tab, and from 50 down to 1 on a repeat visit in the same tab; either way it eases with a long, soft custom curve and then the loader lifts to reveal the hero. The loader is a curtain, not a progress bar: no bar, no spinner, no logo animation. If scripting is unavailable or reduced motion is requested, the loader never appears and the hero is simply there.

## §3 Header and menu

A fixed header spans the top, rendered in difference blend mode so its white text inverts automatically over dark and light sections alike. On desktop it is a three-column grid: left, a small two-line caption naming the role and the audience; centre, the wordmark "mara vale" in lowercase sans; right, two text links ("Coaching" and "About") each preceded by a small dot, plus a white circular button about 38 px across containing a simple menu glyph. Each nav link's dot fades in and out on hover. The circular button opens a full-screen menu overlay: oversized serif links — Home, About, Coaching, Testimonials, Press, Journal, Contact — stacked with generous leading, a row of contact shortcuts (Consultation, Email, Message), and social links labelled LinkedIn and Instagram pointing to .example addresses. The same circular button, now showing a close glyph, dismisses the overlay. On small screens the header compresses to caption, wordmark, and the circular button; the two text links disappear into the menu.

## §4 Hero

The hero is a near-black sheet at least one viewport tall. Its top two-thirds are mostly empty darkness with a tall portrait placeholder rising from the lower portion, so the first impression is space, then a face, then words. Near the bottom, a huge serif statement in two lines — "Start where you are." followed by an italicised "Let's go where you haven't." — spans almost the full container width. Beneath it, a row holds a small uppercase eyebrow ("Strategic life and career coach for the top one percent"), a short proposition sentence about people who have outgrown conventional success, and a white rectangular button labelled "Book your consultation". A second, blunter headline pair — "Stop playing small." / "Start playing smart." — appears as the hero hands over to the first numbered section, set at the same display scale with the verbs picked out in italic serif. The hero text reveals line by line on load and on scroll as described in §8A; at rest everything is fully opaque.

## §5 Numbered movements ( 01 )–( 03 )

Each movement opens with the same furniture: a parenthesised two-digit marker at the left, a small uppercase kicker, and a serif headline at 50–60 px, followed by body copy in two columns or in a single offset column with wide empty space beside it. ( 01 ) "Not everyone gets here. You did." argues that the reader has already proven they can win and asks why they have not stepped into more, closing with a dark button, "Start your one-percent journey". ( 02 ) "When success starts to feel too small" is quieter: a pale-grey sheet, a short reflective passage about restlessness, and a wide studio placeholder panel. ( 03 ) "The first climb" is a manifesto: several short serif lines — find your peace, reconnect with your purpose, step into your power — followed by a paragraph naming the clientele (founders, executives, innovators) and an "inner circle" passage stating that belonging requires attempting what the other ninety-nine percent will not. Dotted bullet rows, each a small filled dot followed by a line of text, punctuate these sections as marginal notes. Words in the manifesto paragraphs brighten from thirty percent opacity to full, one word at a time, scrubbed by scroll position.

## §6 Signs, interlude, and the conversation ( 05 )–( 06 )

( 05 ) "Recognising the signs you're ready" lists five dotted rows: pushing hard without traction that matters; a growing gap between achievement and fulfilment; leading everyone else while losing touch with your own identity; high-stakes decisions with no neutral sounding board; ambition balanced against a longing for a life richer than metrics. A button invites the reader to "See if this is you". Then a blunt interlude breaks the register: two enormous serif lines, "Get it" and "done.", with a smaller line about the work starting with a real conversation, and a vertical stack of single letters spelling a quiet encouragement down one edge. ( 06 ) "The one-percent conversation" explains that consultations are deep strategic conversations rather than a rushed discovery call, then lists what will be covered in six titled items — a clear-eyed assessment; the patterns that keep you stuck; a strategic roadmap for the next three to twelve months; the personal blocks affecting professional results; reality-testing your current approach; and a path that aligns ambition with personal truth. A closing note says meetings happen in person at a private club room in the capital, with online sessions for those who cannot attend, and that ninety focused minutes often outrun months of circling. A "More about coaching" link ends the movement.

## §7 Rules, method, process, and close ( 07 )–( 10 )

( 07 ) "The rules (we play by)" introduces three principles — Presence over convenience, Partnership without dependency, Truth from experience — as large cards in a horizontal slider: each card carries a big numeral, a serif title, a subtitle, and a paragraph, separated by hairline rules. The slider shows a partial next card at the edge to invite dragging, and the three cards repeat once so the track feels continuous. ( 08 ) "The mind behind the method" introduces the coach in first person, with a portrait placeholder, an "About" link, and a career-chapters list set as dotted rows: professional athlete, university graduate, investment banker, entrepreneur, venture partner, partner, parent, immigrant, builder. Beside it, a self-test headed "The one-percent test" asks five yes-or-no questions about authenticity, honest conversation, strategy, and limits, concluding that a run of yeses means the work was built for the reader. ( 09 ) "The consultation process" is a five-step numbered list with hairline dividers: you reach out; pre-consultation reflection prompts; the two-hour consultation itself; you decide, with a tailored proposal within a day if aligned; transformation begins. ( 10 ) "Your move" is a short closing invitation with a single button, "Begin the conversation".

## §8 Testimonials, final call, and footer

A testimonial slider follows, headed "What clients say after just one consultation". Three long quote cards — each with a short serif headline such as "Each read hit deeper", two or three sentences of quote, and an attribution line naming a fictional role, for example "— A managing director in infrastructure" — sit in a draggable horizontal track with the same partial-next-card affordance, repeating once. Below, a final call block on a dark sheet asks the reader to book a consultation with "no pressure, just clarity", offering the consultation button plus Message and Email shortcuts. The footer is near-black: columns of quick links (Home, About, Coaching, Testimonials, Press, Journal, Contact, Legal), social links, a fictional studio address line, and a copyright line, all in small sans. Across the very bottom, the words "mara vale" are set in the serif at a size that fills the container width, its letters rising into place one by one as the footer enters. A floating consultation button fixed at the lower right, in difference blend mode, is present through the page on desktop and fades away as the footer arrives, returning if the reader scrolls back up.

## §8A Motion Table

Evidence order: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is "not recorded" and must rest settled rather than be invented.

| Trigger | Element | Effect | Duration / easing | Evidence |
| --- | --- | --- | --- | --- |
| Page load, first visit in tab | Loader counter | Percentage counts 99 → 1, then loader lifts | 3500 ms, soft custom ease | Script literal |
| Page load, repeat visit in tab | Loader counter | Percentage counts 50 → 1, then loader lifts | 2500 ms, soft custom ease | Script literal |
| Scroll (inertial) | Whole page | Smooth eased scrolling, vertical, touch left native | 1200 ms smoothing curve | Script literal |
| Scroll into view, scrubbed | Manifesto paragraphs | Words brighten opacity 0.3 → 1, staggered word by word between 80% and 35% viewport height | Scrubbed; 100 ms stagger step | Script literal |
| Scroll into view, once | Serif headline lines | Lines rise from 100% below with opacity 0 → 1, staggered | 500 ms, ease-out curve; 100 ms stagger | Script literal |
| Scroll into view, once | Footer name letters | Letters rise from −100% to place, staggered | 800 ms, ease-out curve; 100 ms stagger | Script literal |
| Hover | Nav link dots | Dot opacity fades in/out | 300 ms, ease | Rendered capture (desktop) |
| Hover | Call-to-action buttons | Background, text, and border colours invert between near-black and white | 300 ms, ease | Rendered capture (desktop and mobile) |
| Hover | Footer links | Border colour shifts | 300 ms, ease | Rendered capture (mobile) |
| Drag / swipe | Rules slider and testimonial slider | Horizontal glide, one card step at a time, no loop | 400 ms glide speed | Script literal |
| Click | Accordion rows, where present | Answer height and spacing expand/collapse; plus-icon vertical stroke fades | 300 ms, ease-in-out curve | Script literal |
| Scroll to footer (desktop) | Floating consultation button | Fades out and is removed; fades back when scrolling away | 300 ms | Script literal |
| Click | Menu button / close button | Full-screen menu overlay opens and closes | not recorded | — |
| Hover | Portrait and studio placeholder panels | Any scale or parallax | not recorded | — |
| Load | Hero statement entrance beyond line reveal | Any additional choreography | not recorded | — |

Rendered capture recorded genuine transitions on both viewports — nav-dot opacity, button colour inversion, and footer-link border colour, all at 300 ms with ease — and no loader, spinner, or consent artefacts are counted as motion evidence. The scroll reveals above are script-literal timings; their exact rendered frame behaviour beyond the literals is not recorded.

## Responsive

Breakpoints follow the measured stylesheet: 991 px, 767 px, and 479 px, with a wide-screen adjustment above 1920 px. At or below 991 px the header grid compresses, two-column movements stack into one column, and display sizes step down (the 60 px heading becomes 30 px, the 50 px heading 24 px). At or below 767 px section padding tightens, the hero portrait placeholder shortens, and the rules and testimonial sliders show one card with a sliver of the next. At or below 479 px body text drops a step, the floating consultation button is hidden entirely, and the footer name still spans the full width at a smaller size. The menu overlay, loader, and dotted bullet rows work identically at every width. Nothing requires horizontal scrolling except the two intentional card sliders, which must remain swipeable with touch and operable by keyboard.

## What does not exist

No pricing, no packages table, no booking calendar, no application form, no blog or journal index on this page, no press-logo wall beyond text links, no team grid, no FAQ accordion on the homepage, no newsletter field, no search, no account or login, no chat widget, no consent or cookie banner, no cookie-settings control, no popup, no video player, and no second page. If it is not described above, do not build it.

## Build

Build one self-contained page with semantic landmarks: header, nav, main with one section per movement, and footer. Use CSS custom properties for the three palette colours and the two type voices; express muted text and hairlines as the near-black at reduced opacity. Implement the loader counter, smooth scrolling, word-brightening, line reveals, footer-letter rise, sliders, menu overlay, accordion behaviour, and floating-button withdrawal with a small amount of vanilla scripting and an intersection observer; gate every effect behind a reduced-motion check and make sure content is visible by default if scripting fails. Placeholder panels are plain blocks in palette colours with a centred caption label and a subtle dashed inner border, sized with aspect ratios so layout never shifts. Buttons and links need visible focus states that invert like the hover state. Keep all copy fictional as specified, all links anchored or .example, and load no external fonts, images, or libraries — approximate the serif and sans by character from system stacks.

## Verify

Check the finished page against this list: loader counts and lifts once, and is absent with reduced motion or no scripting; header inverts legibly over dark, white, and grey sheets; menu opens, closes, and traps focus sensibly; hero statement and blunt headline pair read at display scale without overflow at 1440×900 and 390×844; every numbered movement ( 01 )–( 10 ) appears in order with its marker, kicker, and headline; manifesto words brighten under scroll and rest at full opacity; both sliders drag, swipe, and step by keyboard; testimonial attributions are fictional roles with no real names; floating button withdraws at the footer on desktop and never appears on small screens; footer name spans the width and its letters settle; no consent banner, popup, pricing, form, or external asset exists anywhere; the only email is hello@maravale.example and every outbound link is an anchor or .example address; palette uses only the three measured colours; and the page is fully readable with scripting disabled.
