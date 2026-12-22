---
title: Maison Verveine Bistro
sourceUrl: https://www.blanchettesoho.co.uk/
siteType: Other
author: tole
tags: french-bistro, restaurant, reservations, private-dining, gallery
---

# Maison Verveine Bistro

## Role

You are a front-end developer building a one-page homepage for Maison Verveine, a fictional neighbourhood French bistro in the invented Marlowe Quarter. It is a warm, editorial restaurant homepage: split navigation with a centred crest, a cream hero with a mural placeholder, four large italic route links, a welcome story, a tabbed gallery with swipeable rails, a pale-green seasonal panel, private dining, three event cards, a review rail, a reservation form, a getting-here panel, and a deep-green footer. Build only this homepage. Do not add menu pages, checkout, accounts, a blog, a map embed, live booking availability, or any external service.

## Goal

One self-contained page that feels intimate and quietly theatrical: warm cream grounds, deep bottle-green ink, sage and olive accents, large serif headlines with italic flourishes, small tracked uppercase labels, and gentle rise-and-fade reveals. Every photograph, mural, crest, flower, star, and arrow is a labelled placeholder box or a drawn shape in the measured palette; load nothing external. Motion follows the measured values in the motion table exactly; anything marked not recorded changes state plainly with no invented timing.

## Rules

- Use only the fictional restaurant, people, dishes, events, reviews, address, phone number, and copy written in this prompt. Invent no further proper names.
- Keep the palette to the seven measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, placeholder fills, stars, or form states; mix tints from the measured colours at varying opacity.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet and script values. Where a duration is marked not recorded, keep the element still or use a plain state change. Never invent a nav-open duration beyond the measured attribute value, a review-rail speed, a tab crossfade beyond the measured in and out values, or a hover lift for cards.
- Respect reduced-motion preferences: when reduced motion is requested, every section, heading, paragraph, and placeholder appears in its final state at once, the opening veil is skipped or removed immediately, and rails move only by direct user scrolling or arrow presses with no animated glide.
- All links point to in-page anchors or to addresses ending in .example. The contact address is bonjour@maison-verveine.example and the reservation address is reservations@maison-verveine.example.
- Placeholder boxes carry a short visible label naming what belongs there, for example "Placeholder: hand-painted mural of rolling green hills behind the bar".
- No banner, popup, newsletter prompt, chat widget, or floating badge appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- The reservation form is presentational: it validates nothing against a server, stores nothing, and on submit shows the inline thank-you message described below.
- Decorative flower motifs never receive clicks or taps and never block the link beneath them.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Warm cream #f5f3e7: the page ground, hero field, story field, gallery field, events field, reviews field, and the opening veil.
- Deep bottle green #1a2e18: headline ink, body ink on cream, primary buttons, navigation text, tab labels, and hairline dividers at low opacity.
- Moss green #2e3b2a: the private-dining button ground, form-field borders at low opacity, and secondary dark panels.
- Near-black green #252b22: the footer field, the darkest placeholder grounds, and text on olive accents.
- Olive straw #b3b57a: secondary accents, small rules, star fills, active tab underlines, and muted labels on dark fields.
- Pale sage #e6ebe3: the seasonal-cooking panel ground, review-card borders, form-field grounds in the green panel, and pale placeholder fills.
- White #fff: review-card grounds, form fields on cream, text on deep-green buttons and footer, and the brightest placeholder highlights.

Display type is an elegant high-contrast serif with fine hairlines, tall ascenders, and a true italic, weight 500, letter-spacing about minus one pixel, line-height 100 percent. The hero headline is 60px on desktop, 50px at tablet and large-phone widths, and 40px on small phones. Section headlines are 55px on desktop, stepping down through 50px and 44px to 37px on small phones. Sub-headlines sit around 37px, 34px, and 26px in the same serif. Story and feature body copy is the same serif at a light weight, roughly 18px to 20px with generous leading. Interface type is a clean geometric-humanist sans: navigation links and buttons are 13px, weight 600 for links and 400 for primary buttons, uppercase, with letter-spacing between 2.2px and 2.5px; eyebrow labels are 14px uppercase sans at weight 500; small supporting text is 15px sans at weight 500; footer links are small and light. Tab labels break the pattern deliberately: large 37px italic serif, lowercase, tightly tracked, so the gallery tabs feel handwritten against the tracked uppercase elsewhere. The four route links under the hero use the same large italic serif treatment.

Content is capped at 1400px and centred, with section padding of 80px vertical and 60px horizontal on desktop, narrowing to 30px horizontal on smaller screens. Primary buttons have a 5px corner radius and 10px by 20px padding. Event cards and form fields also use a 5px radius; review cards use 7px; circular arrow buttons are fully round. Gallery slides are 330px wide on desktop, 40vw at tablet width, and 75vw on phones, separated by a 20px gap. Review cards are 430px wide with 30px padding. The tabbed gallery stage is about 500px tall on desktop.

## §2 Opening veil and navigation

On a first visit in a session, a full-viewport cream veil covers the page, carrying only the centred crest placeholder: "Placeholder: art-deco crest with intertwined initials and a sprig of verbena". It holds, then fades to reveal the hero, and does not return that session. Timing is in the motion table; under reduced motion it is removed almost immediately. 
Below the veil, the navigation is a slim bar on the cream ground, at least 4rem tall, split into three zones. On the left, three tracked uppercase links: "Our menus", "Pre-theatre menu", and "Events". In the centre, the crest placeholder, small, acting as the home link. On the right, "Gallery", "The story", and "Contact", followed by a deep-green primary button labelled "Reserve" with white uppercase text. A second, plainer reserve link and an events link sit in the collapsed arrangement for narrow screens. At and below the 991px breakpoint the split menus collapse behind a menu button; opening it reveals the same links stacked, with a close control that returns the bar to its closed state. The exact open and close choreography beyond the measured duration attribute is not recorded, so the panel simply appears and disappears using that duration for its fade. Navigation text is deep bottle green on cream, 13px uppercase sans, weight 600, letter-spacing 2.5px. A hairline divider in deep green at low opacity separates bar from hero.

## §3 Hero

The hero is a centred cream section. At the top, a small eyebrow line in tracked uppercase sans reads "French bistro · Marlowe Quarter". Beneath it, the 60px serif headline reads "A Parisian-style bistro for long lunches and late suppers", set across two lines with the italic word "long" given the true italic. Under the headline, a single line gives the fictional address, "14 Lantern Court, Marlowe Quarter", in small sans, followed by the supporting line "Seasonal classics, generous wines, and a room that glows by candlelight." in light serif. A deep-green "Reserve" button sits below, centred.

The lower half of the hero is a wide mural placeholder, full content width, roughly cinematic in proportion: "Placeholder: hand-painted mural of green hills, a river bend, and village rooftops behind a marble-topped bar". The mural is the visual signature of the page, so its placeholder should be the largest single box on the homepage, in pale sage and olive tones with a centred label. Nothing in the hero autoplays, rotates, or parallaxes; its only entrance is the section reveal.

## §4 Four route links

Directly under the hero, a cream band holds four equal route links in a row, each a large italic serif word with a small sans caption beneath: "reserve — pull up a chair", "menu — for the table", "private dining — celebrate here", and "find us — find the door". The italic word is about 37px, deep bottle green, lowercase; the caption is small tracked uppercase sans in moss green. Each link is a full-height target with generous padding, separated by hairline dividers. On devices with a real hover pointer, hovering a route link, a primary button wrapped for the effect, or a gallery tab blooms a small flower motif beside the label: the flower starts invisible, scaled to 0.45 and rotated minus 18 degrees, and settles at full size upright, with the timing in the motion table. On touch devices the flower is removed entirely so the first tap always follows the link. The flower is decorative, drawn in olive straw and pale sage, and never intercepts the tap.

## §5 Welcome story

A cream two-column section introduces the house. The left column carries the 55px serif headline "Bienvenue à la maison", two light-serif paragraphs, a pull-quote, and an underlined secondary link. The copy reads: "Since opening in 2016, Maison Verveine has brought the spirit of the neighbourhood bistro to Lantern Court. Founded by sisters Camille and Odette Marchand, the kitchen cooks the food they grew up with: slow sauces, crisp leaves, warm bread, and desserts worth saving room for." Then: "Join us for a long lunch, a pre-theatre supper, a glass at the marble bar, or an evening that stretches happily past ten." The pull-quote, in larger italic serif, reads: "Cooking is not only about eating; it is also about pleasure, freshness, and good company." The link beneath, uppercase sans with a 2px deep-green underline, reads "Learn more about the house" and points to an in-page anchor.

The right column is a tall portrait placeholder: "Placeholder: the two founders laughing beside the pass, aprons dusted with flour". A smaller overlapping placeholder at its lower corner shows "Placeholder: a hand-painted tile detail of verbena sprigs". On narrow screens the columns stack, headline first, portrait second, with the overlap removed.

## §6 Taste of the house gallery

A cream section headed "A taste of Maison Verveine" with a centred introductory paragraph: "From hand-cut pasta and golden cheese fritters to candlelit corners and the mural behind the bar, every detail here is made to be shared. Take a look inside before your visit." The heading block is centred and capped at about 800px wide with 40px side padding.

Below, five gallery tabs in large italic serif lowercase: "food", "restaurant", "drinks", "private dining", and "events". The active tab is deep bottle green with an olive underline; inactive tabs sit at reduced opacity. Each tab also carries the hover flower motif described earlier. Selecting a tab crossfades the stage beneath it using the measured in and out durations in the motion table; only one pane is visible at a time.

Each pane is a horizontal rail of image placeholders, 330px wide on desktop with a 20px gap, showing several slides at once and moving exactly one slide per arrow press. Round arrow buttons sit at the rail ends; a disabled arrow at the beginning or end of the rail drops to 35 percent opacity and stops receiving presses. The rail can also be dragged or swiped, shows a grab cursor on desktop, and does not loop. Placeholder labels differ per tab: food slides show dishes such as "Placeholder: cheese fritters with herb mayonnaise on a ceramic plate"; restaurant slides show "Placeholder: candlelit banquettes beneath the mural"; drinks slides show "Placeholder: a coupe cocktail beside a small vase of verbena"; private dining slides show "Placeholder: the fern room set for twelve with linen and glassware"; events slides show "Placeholder: musicians playing beside the bar on a winter evening". Each pane holds at least five slides. Under the rail, a quiet "Find us on social" text link points to an .example address, beside a small "View events" link.

## §7 Seasonal cooking and hours

A pale sage panel, full content width, presents reservations and menus. A small uppercase eyebrow reads "Reservations". The 55px serif headline reads "Seasonal French cooking". The paragraph reads: "Our menus follow the market: spring peas and young leeks, summer tomatoes still warm from the vine, autumn mushrooms, and winter citrus. Alongside the à la carte menu, discover the changing lunch and pre-theatre menu, farmhouse cheeses, indulgent desserts, and a short, lovingly chosen wine list." Two placeholder images flank or follow the text: "Placeholder: a shared platter of roast chicken, greens, and lemon" and "Placeholder: a carafe of house red beside two glasses".

Beneath, three columns give the practical details in serif with sans labels. First: "Lunch — Monday to Friday, 12pm to 5pm". Second: "Dinner — Monday to Saturday, 12pm to 11pm". Third: "Private dining — The Fern Room, up to 14 guests". A deep-green primary button labelled "Our menus" and a secondary underlined link labelled "Reservations" close the panel. The panel ground is pale sage; text stays deep bottle green; buttons keep the 5px radius.

## §8 Private dining

A cream split section mirrors the story layout. One side is a wide placeholder: "Placeholder: the fern room below the restaurant, mural walls and a long oak table set for fourteen". The other side carries an uppercase eyebrow "Reservations", the 55px headline "Private dining", and the paragraph: "Hidden beneath the restaurant, our private room is made for birthdays, reunions, and dinners that deserve their own door. A hand-painted mural wraps the walls, menus are written for your table, and the candles are lit before you arrive." A secondary underlined link reads "Discover private dining". A small caption under the image notes "The Fern Room — up to 14 guests".

## §9 Events

A cream section headed "What's on at Maison Verveine" with the centred introduction: "From guest chefs and harvest suppers to live music and the first pour of the new vintage, there is always something simmering. See what is coming up and join us for an evening in the quarter." Below, three event cards in a row, each with a 5px radius, an image placeholder across the top, a date label in tracked uppercase sans, a serif title, and two lines of supporting text. The fictional events are: "14 Mar 2027 — Mini Martini Nights — Small martinis, a trio by the bar, and a little midweek magic, every second Wednesday."; "31 Oct 2027 — All Hallows' Supper — A little spooky, a little seductive: candlelight, dark cocktails, and a few surprises."; and "18 Nov 2027 — First Pour Evening — A new vintage, a few glasses of young red, and a very good excuse to gather around the table." Each card is one large link target, with a centred "View all events" link beneath. Card hover beyond a plain state change is not recorded; add no lifts or zooms.

## §10 Guest reviews

A cream section headed "Loved by our guests" holds a horizontal rail of white review cards, each 430px wide with 30px padding, a 7px radius, and a pale sage border. Each card shows a row of five olive star shapes, a short fictional review in serif, and the guest's fictional name in small sans. Use these six reviews, trimmed to card length: "We celebrated a birthday in the Fern Room and the team looked after us beautifully. Nothing was too much trouble, and the mural made the whole evening feel like a story." — Priya Nair. "A super little bistro with a generous pre-theatre menu and a wine list full of things you actually want to drink. The room was buzzy and the welcome warm." — Tom Ellery. "The food was delicious and the portions honest. Cheese fritters first, then the roast chicken, then no regrets at all." — June Okafor. "My favourite haunt in the quarter. Dim light, good music, and a crêpe I think about at least once a week." — Marco Bellini. "Elegant without being stiff. It feels like dining in a small, beloved restaurant in the countryside, five minutes from the station." — Elif Demir. "What a night. Impeccable service, electric atmosphere, and a table we will remember for years. Thank you for looking after us." — Rosa Lindqvist. The rail scrolls horizontally with round arrow buttons like the gallery rails; its slide speed is not recorded, so arrows move the rail by one card with a plain scroll and no invented duration. A secondary link beneath reads "View more reviews".

## §11 Reservation form

A cream section headed "Join us at Maison Verveine" with the line "Whether it is a leisurely lunch, a pre-theatre dinner, or a celebration with everyone you love, we would love to welcome you." The form is a centred column of five fields with white grounds, pale sage borders, 5px radius, and 18px padding, each with a sans placeholder label: "Number of guests", "Name", "Phone number", "Date and time", and "Email". A deep-green primary submit button labelled "Submit" closes the form. On submit, the form is replaced inline by the message "Thank you! Your request has been received." and, if submission is simulated as failed, by "Oops! Something went wrong while submitting the form." No data leaves the page. Beneath the form, small print reads: "Walk-ins are welcome at the bar when space allows. For parties of nine or more, write to reservations@maison-verveine.example." Do not reproduce any card-guarantee or cancellation-charge wording; the fictional house takes no card details.

## §12 Getting here

A cream section with an uppercase eyebrow "Visit us", the 55px headline "Getting here", and the paragraph "You will find us on Lantern Court in the heart of the Marlowe Quarter, a short stroll from Marlowe Circus, Kingfisher Road, and the old market square." A wide placeholder shows "Placeholder: the restaurant frontage at dusk, windows glowing, bicycles by the door". Beneath, four columns: "Location — Maison Verveine, 14 Lantern Court, Marlowe Quarter"; "Opening times — Monday to Saturday, 12:00pm to 11:00pm; Sunday, closed"; "Reservations — walk-ins welcome at the bar"; and "Private dining — the Fern Room, up to 14 guests". A line invites booking enquiries to reservations@maison-verveine.example, and a deep-green "Book a table" button closes the section. There is no embedded map and no directions widget.

## §13 Footer

The footer is a deep near-black-green field with cream and white text. The top row repeats the crest placeholder in pale tones beside three link columns. The first column lists "Restaurant", "Menus", "Events", "Gallery", "Contact", and "Fern Room". The second gives "Telephone — 020 7946 0314" and "Address — Maison Verveine, 14 Lantern Court, Marlowe Quarter". The third gives "Opening times — Monday to Saturday, 12:00pm to 11:00pm; Sunday, closed" and the prompt "Big party or event? Book our private room". A social row carries a single text link labelled "Social media" pointing to an .example address. Two buttons sit at the footer's edge: a moss-green "Reserve a table" and an olive-toned "Book the Fern Room", plus a plain "Contact us" link. The bottom line reads "© 2027 Maison Verveine" with the year set automatically, and a quiet credit "Designed and built with care" with no external name. Footer links are small, light, and cream at reduced opacity, brightening on hover with a plain state change.

## §8A Motion Table

Rendered capture at 1440 by 900 and 390 by 844 confirmed the reveal system, the hover flower on desktop, and the opening veil fade. Excluding the veil and a form spinner from the counts, 1602 genuine transition starts were rendered on desktop and 789 on mobile, dominated by opacity, translate, and transform transitions at the durations below. The desktop capture clicked no generic buttons; the mobile capture clicked only the collapsed menu button. No consent control was clicked on either viewport, and no consent artifact is included in these counts or in the build.


Measured stylesheet and script values, used where rendered evidence does not override them:

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| First visit in a session | Opening veil | Holds, then fades from full opacity to invisible and is removed | 1100ms hold, then 1200ms fade | cubic-bezier(0.45, 0, 0.2, 1) | Script literal |
| First visit, reduced motion | Opening veil | Removed after a short pause | 800ms pause | not recorded | Script literal |
| Section enters viewport | Whole section | Fades in while rising 8px (5px on phones) | 650ms opacity, 850ms rise | ease for opacity; cubic-bezier(0.22, 1, 0.36, 1) for rise | Measured stylesheet |
| Section enters viewport | Headings inside it | Fade in while rising 20px (14px on phones), staggered by position | 700ms opacity, 900ms rise, delay 55ms per item capped at 280ms | ease for opacity; cubic-bezier(0.22, 1, 0.36, 1) for rise | Measured stylesheet and script |
| Section enters viewport | Paragraphs inside it | Fade in while rising 12px (8px on phones), staggered as above | 650ms opacity, 800ms rise, delay 55ms per item capped at 280ms | ease for opacity; cubic-bezier(0.22, 1, 0.36, 1) for rise | Measured stylesheet and script |
| Section enters viewport | Images and placeholders, except flowers and arrows | Fade in while rising 16px (10px on phones), staggered as above, no scaling | 850ms opacity, 1000ms rise, delay 55ms per item capped at 280ms | ease for opacity; cubic-bezier(0.22, 1, 0.36, 1) for rise | Measured stylesheet and script |
| Section reveal finishes | Section and children | Reveal styling is removed so elements return to their resting styles | 1500ms after entry | not recorded | Script literal |
| Hover on a route link, wrapped button, or gallery tab, fine pointer only | Flower motif | Blooms from opacity 0, scale 0.45, rotate minus 18 degrees to full size upright | 220ms opacity, 400ms transform | ease for opacity; cubic-bezier(0.22, 1, 0.36, 1) for transform | Measured stylesheet |
| Gallery tab selected | Tab pane | Outgoing pane fades out, incoming pane fades in | 100ms out, 300ms in | not recorded | Measured attribute values |
| Gallery arrow press or drag | Gallery rail | Moves exactly one slide, 20px gap, no loop, disabled arrow at 35 percent opacity | 650ms | not recorded | Script literal |
| Gallery tab selected | Gallery rail inside pane | Rail recalculates its width after the pane change | 100ms delay | not recorded | Script literal |
| Menu button pressed at or below 991px | Collapsed navigation panel | Panel opens or closes | 400ms | ease | Measured attribute values |
| Review rail arrow press | Review rail | Moves by one card | not recorded | not recorded | Not observed |
| Event card hover | Event card | Plain state change only; a 300ms all-property transition exists in the stylesheet but its hover end-state was not observed | 300ms transition declared | not recorded | Measured stylesheet, end-state not recorded |
| Tab label state change | Gallery tab label | Colour and opacity settle between active and inactive | 200ms | not recorded | Measured stylesheet |
| Reduced motion requested | Sections, headings, paragraphs, images | Shown in final state at once, no rise, no fade | 0ms | none | Measured stylesheet |

Each section reveals once, starting when it is barely inside the viewport. The veil, any spinner, and any consent artifact are excluded from the genuine counts and never replicated as interactive elements. No parallax, marquee, autoplaying carousel, or scroll-scrubbed sequence was observed, so none is built.

## Responsive

Measured breakpoints are 991px, 767px, and 479px, plus hover-capability and reduced-motion queries. At and below 991px, the split navigation collapses behind the menu button, section headlines step from 55px to 50px, gallery slides widen from 330px to 40vw, and multi-column panels begin to stack. At and below 767px, the hero headline is 50px, section headlines are 44px, gallery slides are 75vw so one slide dominates with the next peeking in, reveal rises shrink to 5px for sections, 14px for headings, 8px for paragraphs, and 10px for images, the story and private-dining splits stack with text first, event cards stack vertically, and the four route links become a two-by-two grid. At and below 479px, the hero headline is 40px, section headlines are 37px, section side padding is 30px, tab labels wrap onto their own lines, and review cards narrow to the viewport width minus padding while keeping their 30px internal padding where space allows. On touch devices the hover flower is removed entirely and route links, buttons, and tabs respond on the first tap. Desktop rendering was checked at 1440 by 900 and mobile at 390 by 844; intermediate widths between the measured breakpoints were not separately rendered, so behaviour there follows the breakpoint rules above rather than direct observation. The reservation form fields are full width at every size, and no horizontal scrolling occurs outside the intended gallery and review rails.

## What does not exist

There is no online menu with prices, no dish photography beyond labelled placeholders, no live availability calendar, no card-guarantee step, no account or login, no newsletter signup, no blog or news index, no team page, no embedded map, no chat widget, no popup, and no consent or cookie banner of any kind. There is no autoplaying video, no background music, no marquee, no parallax, and no infinite carousel loop. Social presence is a single text link, not an embedded feed. The footer credit names no external studio. Anything not described in this specification is not built.

## Build

Build one self-contained page with semantic landmarks: header, a main element holding the sections in the order described, and a footer. Use real buttons for the menu toggle, tabs, rail arrows, and submit; real links for navigation, route links, and cards. Gallery tabs follow the tab pattern with selected state exposed to assistive technology, and only the selected pane is visible or focusable. Rails are horizontally scrollable regions with arrow buttons that move one slide or one card and disable at the ends. The opening veil is a plain overlay shown only when a session flag is absent; it sets the flag as it fades and is removed from the document afterwards. Section reveals use an intersection observer with a small threshold and a bottom offset, add the visible state once, stagger children by position with the capped delay, and remove the reveal styling after the measured cleanup interval. Placeholder boxes are labelled regions with the label visible as text, sized by aspect ratio so the layout holds before any imagery exists. Keep every colour within the seven measured hex values and every duration within the motion table.

## Verify

Check that the veil appears once per session and never blocks interaction after fading; the navigation collapses at 991px and its close control restores it; each gallery tab shows its own rail, moves one slide per press, disables arrows at the ends, and drags without looping; hover flowers bloom only on fine-pointer devices and never intercept a tap; sections reveal once and settle into resting styles; the review rail moves one card per press; the form shows its thank-you inline and sends nothing; reduced motion presents everything settled; at 390px the gallery slides are 75vw with no stray horizontal scroll; and no colour or duration outside the measured sets appears.
