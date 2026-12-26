---
title: Saffron Quay Eyewear
sourceUrl: https://porttanger.com/
siteType: Fashion & Beauty
author: agot
tags: luxury-eyewear, editorial-commerce, product-grid, mega-menu, handmade-frames
---

# Saffron Quay Eyewear

## Role

You are a front-end developer building the homepage of a fictional luxury eyewear label. The page blends editorial storytelling with a working shop front: a slim announcement bar, a precise three-part header with a centred animated wordmark, a campaign hero built around a short poem, a long grid of frame product cards, a brand story block, and a newsletter invitation above a quiet footer. The tone is gallery-like and restrained. Products are presented as objects of craft, prices are stated plainly in words, and almost all decoration comes from typography, spacing, and one small rotating dot motif.

## Goal

A visitor should feel they have entered a calm, expensive eyewear atelier that also happens to sell online. Within the first screen they meet the campaign image and its poem, the full collection counts in the navigation, and the promise of a gift booklet with every order. Scrolling reveals dozens of frames in a strict grid, each with a label, a name, and a price, followed by the founding story and a ten percent welcome offer for subscribing. The build must feel hand-finished: hairline rules, small 13 pixel interface type, generous white space, and motion that is slow, linear, and barely noticeable until it is pointed out.

## Rules

- Use only fictional brand, collection, frame, founder, collaborator, and city names. No real label, person, place, publication, or retailer may be named anywhere.
- Every photograph is a labelled placeholder box with a caption describing the intended shot. No copied imagery, no stock faces presented as campaign photography.
- Prices are written in words, for example three hundred ninety-five, with no currency symbol and no currency code anywhere on the page.
- No telephone numbers and no real email addresses. A contact address, if shown, uses a reserved example domain in the middle of a sentence.
- The header, mega menu, product grid, wishlist hearts, bag counter, localisation selector, and newsletter form must all be operable by keyboard as well as pointer.
- Keep the palette almost monochrome. The single green accent is reserved for tiny status or confirmation details.
- Do not add sale banners, countdown timers, chat widgets, review stars, or discount popups. Restraint is the brand.

# Replica Specification

## §1 Palette and type

- White: #ffffff. Page background, card background, header background.
- Black: #000000. Primary text, wordmark, prices, borders at full strength.
- Warm paper: #fbf9f7. Alternating section background and the campaign hero surround.
- Stone tint: #e1dec7. Label chips, quiet button fills, the gift announcement accent, and hover washes.
- Mid grey: #a3a3a3. Secondary text, inactive tabs, counts beside collection names, and placeholder captions.
- Hairline grey: #cbcbcb. Grid rules, card separators, and input underlines.
- Deep green: #2d5d28. Rare confirmation text.
- Signal green: #289b1f. Tiny availability or success dots only, never a background flood.

Typography is a Zurich-style grotesque with Helvetica and Arial fallbacks, used at surprisingly small sizes. Interface text, navigation, prices, and footer links are 13 pixels with a line height near 1.25. Collection counts beside names are the same size in mid grey. Product names on cards are 13 to 15 pixels, regular weight, never bold. The campaign poem is set larger, around 20 to 24 pixels, in regular weight with generous line spacing, left aligned in a narrow measure. Section introductions and the brand story run at 16 to 18 pixels. Headings are quiet: sentence case, regular or medium weight, no oversized display type anywhere except the wordmark artwork itself. Uppercase is reserved for tiny labels such as new, bestseller, last item, and menu group headings, letterspaced slightly, at 10 to 11 pixels. The overall effect is that the page whispers; a builder who reaches for a 64 pixel headline has misunderstood the assignment.

## §2 Announcement bar

At the very top sits a slim announcement strip, about 33 pixels tall, white or warm paper background, centred 13 pixel text, with a small close button at the right edge. The fictional copy pairs an invitation line about a storied harbour city with a gift promise: a limited-edition printed booklet accompanies every purchase while stocks last. The two thoughts may rotate or sit side by side separated by generous space; keep them to one line on desktop and allow two centred lines on a phone. Closing the bar collapses it smoothly and the header moves up to take its place. The bar never reappears during the same visit once closed, and it carries no button other than the close control.

## §3 Header and wordmark

Below the announcement bar, the header is a 36 to 64 pixel tall white band with 6 pixels of side padding on very wide screens and a hairline rule beneath. It divides into three zones. Left: the primary navigation words for shop, journal, and search, spaced across a zone about 754 pixels wide on a 1920 pixel screen, each word 13 pixels, black, with a quiet underline or colour shift on hover. Centre: the wordmark, a wide letterspaced logotype placeholder about 565 by 48 pixels at natural size, scaled to fit the header height, accompanied by a small animated dot cluster: four dots arranged in a diamond that rotate together over three seconds, linear, forever, each dot also travelling a tiny circular path. This dot motif is the brand signature and reappears on product labels. Right: secondary words for brand, account, and bag with a two-digit count, mirrored across a matching 754 pixel zone, right aligned. The header is sticky: on scroll it remains at the top with its white background, while the announcement bar scrolls away. On mobile the left zone becomes a menu button, the wordmark shrinks to fit, and the right zone keeps only the bag with its count.

## §4 Mega menu and navigation panels

Hovering or focusing the shop word opens a full-width mega menu panel beneath the header, white background, hairline top rule, arranged in columns. The first column is headed highlights and lists all eyewear with a total count near ninety-four, then three named collections with their counts. The second column is headed visited by and lists four fictional collaborator collections with small counts, ending with a shop all link. Further columns list individual frame families grouped under their collection headings, each name followed by a grey two-digit count of colourways, and each column ends with a shop all link carrying the collection total. A featured column at the right shows two labelled placeholder campaign images with captions. The journal word opens a slimmer panel listing journal categories and recent fictional article titles, including collaboration stories. The brand word opens a short panel with about and contact links. Panels open on hover with a short fade, stay open while the pointer travels into them, close on escape, and are fully reachable by keyboard with visible focus. Counts are part of the design: grey, tabular, and always two digits with a leading zero where needed.

## §5 Campaign hero

The hero occupies the first full screen below the header on a warm paper background. One side holds a large labelled placeholder campaign photograph, described in its caption as two models in morning light wearing oversized acetate frames, shot on film with soft grain. The other side holds the editorial text block: a small uppercase eyebrow naming the fictional campaign and its fictional photographer, then the campaign title in a few words, then a short poem of about ten lines celebrating friendship, family, and light that persists through cold seasons. The poem is original fictional copy written for this build, set at 20 to 24 pixels with airy line spacing, followed by a single understated discover link with a thin underline. Below the hero, a quiet strip repeats the collection promise: handmade frames, fine acetate, protective lenses, worldwide delivery and returns with duties included, written as one calm sentence rather than icon badges. No carousel, no autoplay, no video. The stillness is deliberate.

## §6 Product grid

The primary body of the page is a long product grid. On a 1920 pixel screen the grid runs six columns across with hairline separators, each card about 314 pixels wide and 488 pixels tall, of which the media area takes about 449 pixels. Each card contains, top to bottom: a placeholder product photograph on a pale background showing the frame at a three-quarter angle; a small uppercase label chip at the top left of the media reading new, bestseller, popular, or last item where applicable, on a stone tint fill; the rotating dot motif beside the label, turning once every ten seconds, linear, infinite; a wishlist heart button at the top right of the media, about 33 by 32 pixels, outline style, filling when saved; and below the media, a content row with the frame name left and the price in words right, at 13 pixels, about 40 pixels tall. Hovering a card swaps the media to a second placeholder angle with a gentle opacity and filter transition, and reveals a quick view affordance. The grid holds roughly thirty-two frames on the homepage, mixing the fictional collections, with names drawn from a fictional naming pool of short evocative words. Prices cluster in a narrow luxury band, written in words such as two hundred ninety, three hundred twenty, three hundred seventy-five, and three hundred ninety-five. A shop all link with the full count closes the grid. Cards are links as a whole except for the wishlist button, which must remain separately focusable and must not trigger navigation.

## §7 Brand story

After the grid, a two-column story block on warm paper pairs a labelled placeholder atelier photograph, captioned as hands polishing acetate in a small workshop, with three short paragraphs of fictional founding story: inspiration drawn from a storied harbour city, travel, and storytelling; a founding year and two fictional founders with fashion backgrounds; and a statement that each frame transforms colour, culture, and character into a distinctive design reflecting exploration, craftsmanship, and expression. A read more link with a thin underline ends the block. Type stays at 16 to 18 pixels, measure stays narrow, and no statistics, logos, or press quotes interrupt the calm.

## §8 Newsletter, localisation, and footer

A newsletter block invites visitors to sign up for ten percent off a first order, with a single email field underlined by a hairline and a subscribe button in stone tint or black. Submitting with a valid address shows an inline confirmation in deep green; an invalid address shows a plain error sentence. No popup version of this offer exists. The footer carries columns of quiet links: about, contact, frequently asked questions, privacy policy, and terms, plus social names written as text links. A localisation selector shows a fictional country and language pairing and opens a long searchable disclosure list of countries; choosing one updates the selector label and would, in a real shop, change pricing presentation, but here prices remain in words regardless. The footer ends with a copyright line carrying the fictional brand name and the current year, plus small design and development credits naming fictional studios. A mini cart drawer exists in the interface: opening the bag slides a panel from the right with cart and wishlist tabs, an empty-state sentence, and a continue shopping button; its top position animates over 350 ms as recorded in the motion table.

## §8A Motion Table

Timing sources are labelled honestly. CDP rendered means the value was recorded from the running page in a browser. CSS measured means the value was read from the stylesheet declarations, with custom properties resolved to their declared fallbacks: the default duration resolves to 200 ms, the long duration to 350 ms, and the longer duration to 666 ms. JS literal means the value was read from script constants. Where a recorded rendered easing differs from the declared easing, both are stated; in this build the recorded easings matched the declared ease in every captured case.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---------|----------------------|---------|--------------------------|--------|------------------|------------------------------|----------------|--------|
| 1 | Page load, continuous | Product label dot motif rotation | rotate 0 degrees to rotate 360 degrees | 10000 ms per turn, infinite, no delay | linear | Runs in grid regardless of scroll position | CSS keyframes; no library needed | Dots static | CDP rendered |
| 2 | Page load, continuous | Header wordmark dot cluster rotation | rotate 0 degrees to rotate 360 degrees around cluster centre | 3000 ms per turn, infinite | linear | Header sticky, always visible | Inline vector animation; free alternative is CSS keyframes on grouped dots | Cluster static | CDP rendered |
| 3 | Page load, continuous | Each wordmark dot travel | Small circular offset around its resting point and back | 3000 ms loop, synchronised with row 2 | linear | None | Inline vector animation; free alternative is CSS transform keyframes | Dots at rest | CDP rendered |
| 4 | Image enters viewport | Card media filter | Slightly softened filter to sharp as the placeholder image settles | 200 ms | ease | Triggered by scroll into view | Plain CSS transition with an intersection observer; free alternative is native lazy loading classes | Image sharp immediately | CDP rendered |
| 5 | Tab switch in mini cart | Tab title colour | Mid grey #a3a3a3 to black #000000 for the active tab | 200 ms | ease | None | Plain CSS transition | Instant | CDP rendered |
| 6 | Bag opens | Mini cart panel top position | Offset above resting position to resting top | 350 ms | ease | None, fixed panel | Plain CSS transition; free alternative is Web Animations API | Panel appears in place | CDP rendered |
| 7 | Panel or overlay opens | Overlay opacity | opacity 0 to opacity 1 | 666 ms | ease | None | Plain CSS transition | Instant | CDP rendered |
| 8 | Hover on links and buttons | Colour, background colour, and fill | Black to mid grey, or white to stone tint, per element | 200 ms | ease, the browser default timing where none is declared | None | Plain CSS transition | Instant | CSS measured |
| 9 | Hover on product card | Second media angle opacity | opacity 0 to opacity 1 over the first angle | 200 ms | ease | None | Plain CSS transition | Second angle shown without fade, or first angle kept | CSS measured |
| 10 | Mega menu opens | Menu panel opacity and visibility | Hidden and transparent to visible and opaque | 200 ms | ease | None | Plain CSS transition with visibility toggling | Instant | CSS measured |
| 11 | Localisation list opens | Disclosure list entrance | Slight rise and fade into place | 200 ms, declared through the default duration variable | ease | None | CSS keyframe animation; free alternative is a transition | Instant | CSS measured |
| 12 | Menu opens on smaller screens | Menu panel entrance | Slide and fade from header edge | 200 ms, declared through the default duration variable | ease | None | CSS keyframe animation | Instant | CSS measured |
| 13 | Scroll into view | Section reveal for hero text and story block | opacity 0 and translateY(24px) to opacity 1 and translateY(0) | 500 ms class duration, children staggered by about 80 ms | expo out class curve in script | Once, when the block enters the viewport | GSAP with a scroll trigger; free alternative is IntersectionObserver plus CSS transitions | Content visible immediately | JS literal |
| 14 | Announcement bar close | Bar height and header position | Bar height about 33 px to 0, header moves up | 350 ms | ease-in-out | None | Plain CSS transition on height or grid rows | Instant collapse | CSS measured |
| 15 | Wishlist toggle | Heart fill and scale | Outline to filled, scale 1 to 1.15 and back | 200 ms | ease | None | Plain CSS transition | Fill changes instantly | CSS measured |

The recorded session captured dozens of genuine events: the ten-second label rotation repeated across every labelled card, the three-second wordmark dot animation, media filter transitions as cards settled, and the tab, panel, and opacity transitions above. Consent furniture and lazy-loading shimmer were excluded from the count. The dominant impression is slowness: nothing on this page moves faster than 200 ms, and the signature rotations are so slow they read as stillness until compared against a fixed point.

## Responsive

At 1920 by 1000 the page is about 6534 pixels tall: announcement bar, header, hero, six-column grid, story, newsletter, and footer. The grid columns narrow gracefully through laptop widths, dropping to four, then three, then two columns, with card media keeping its portrait proportion. At 390 by 844 the page is about 3748 pixels tall with no horizontal overflow: the announcement wraps to two lines, the header shows menu button, centred wordmark, and bag, the hero stacks image above poem, and the product grid runs two columns with smaller labels. The mega menu becomes a full-screen drawer listing highlights, visited-by collections, and frame families in one scrolling column with counts intact. The localisation list becomes a full-height sheet with its search field pinned at top. Touch targets for wishlist hearts, menu words, and footer links stay at least 40 pixels tall, and the rotating dot motifs continue at the same slow speeds rather than accelerating for small screens.

## What does not exist

There is no sale section, no countdown, no review stars, no influencer strip, no chat bubble, no exit-intent popup, and no autoplay video. There is no dark mode. There is no currency switcher that changes the written prices, no size guide on the homepage, and no quick-buy button on cards; the card leads to a product page that is out of scope here. There is no blog grid on the homepage beyond the journal menu entries. Search opens a simple overlay field, not a faceted results page. If a builder adds urgency badges or animated discount ribbons, the build has drifted from the specification.

## Build

Build a semantic page: announcement region, header with navigation landmarks, primary containing hero, grid, story, and newsletter sections, and a footer with localisation disclosure. Product data should live in one array of fictional frames with name, collection, label, price in words, and two placeholder captions each, rendered into the grid so counts in the menu can be derived rather than hard-coded twice. The wordmark dot cluster and label dot motif share one small component with a speed property, ten seconds for labels and three seconds for the header. Use CSS transitions for all interface motion at the measured durations, resolving the three duration variables to 200, 350, and 666 ms, and reserve script animation for section reveals only, with an IntersectionObserver fallback that needs no library. The mini cart drawer, mega menu, journal panel, brand panel, search overlay, and localisation sheet must manage focus correctly: focus moves in on open, escape closes, and focus returns to the invoking control. Placeholder media boxes carry visible captions and descriptive alternative text. Prices render from the words stored in data, never formatted from numbers with symbols.

## Verify

Check at 1920 by 1000 and 390 by 844. Confirm the announcement bar closes and stays closed, the header sticks, the wordmark dots complete a turn in three seconds, and label dots complete a turn in ten seconds, both linear. Confirm the mega menu shows collection counts in grey two-digit form, opens by hover and keyboard, and closes on escape. Hover a card and confirm the second angle fades over 200 ms; toggle a wishlist heart and confirm it fills without navigating. Open the bag and confirm the panel settles over 350 ms with working cart and wishlist tabs. Submit the newsletter with an invalid then a valid address and confirm both messages. Open the localisation sheet, search for a country, select it, and confirm the selector label updates. Enable reduced motion and confirm rotations stop and all content is present. Finally, search the page text for currency symbols, currency codes, real brand or person names, and telephone numbers; there must be none, and every price must read as words.
