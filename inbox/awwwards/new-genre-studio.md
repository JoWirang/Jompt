---
title: "Cinderpeak Studio — Brand and Web Design"
sourceUrl: https://www.newgenre.studio/
siteType: Agency & Studio
author: agot
tags: studio, branding, sky-gradient, work-grid, editorial
---

# Cinderpeak Studio — Brand and Web Design

## Role

You are a senior designer-developer building the home page of Cinderpeak Studio, a fictional independent brand and web design studio. You think in skies: the page opens before dawn, brightens through the work, and ends at nightfall, and every colour decision is a time of day rather than a swatch picked from a chart.

## Goal

Build one long home page whose background is a continuous sky. A tall hero gradient carries a word-by-word serif headline, then a partner strip, a selected-work grid of media cards, a four-part services list, a news and dispatches section with a newsletter form, and a closing approach chapter that darkens from dusk to night behind a giant flower placeholder and contact columns. Motion is quiet and exact: one easing curve, three durations, media that zooms a breath on hover, and words that arrive one at a time.

## Rules

- Fictional studio, clients, people, cities, and copy throughout; no real names, logos, addresses, or phone numbers anywhere.
- All photography and film are labelled placeholder boxes with object-cover behaviour; never hotlink real media.
- One motion system only: the durations and easing in the specification, applied consistently, with reduced-motion fallbacks on every row.
- The sky gradient is generated from named colour stops with smooth interpolation, never a flat background swap between sections.
- Navigation adapts its theme to the section beneath it, light over dark sky and dark over pale sky.
- Forms are front-end only with clear labels, a honeypot field, and honest privacy wording; nothing is sent anywhere.
- Every card, link, and control is keyboard reachable with a visible two pixel focus outline offset by two pixels.

# Replica Specification

## §1 Palette and type

The sky stops, in order, are burnt umber `#280e01`, deep navy `#182644`, dusk blue `#5a769f`, mid sky blue `#87a1c4`, pale blue `#c1d3e6`, dawn cream `#fef9e1`, and shell `#f7f3f0`. The page base is white `#ffffff`, primary text is near-black ink `#0c1018`, secondary fills are light grey `#e5e7eb` and paler grey `#f3f4f6`, and borders are stone alpha tints. Seasonal accent families exist for client work: spring green `#58ab3f`, summer ember `#e46c44`, autumn bark `#6d4f43`, and winter slate `#3e5682`, each with pale tints such as `#eaf3e2`, `#fef6cd`, `#ede8e3`, and `#dde6f2`. The newsletter gradient runs from signal yellow `#ffe600` through orange `#ed9454` to a transparent weak fill. A small rainbow set appears only inside placeholder artwork: coral `#ff5a4d`, amber `#ffac60`, yellow `#ffd84a`, green `#86e05f`, teal `#1ac69c`, blue `#3fa4ff`, violet `#c478ff`, and magenta `#ff32c6`.

Two type families: a condensed serif for hero and display words, and a humanist sans for everything else, with a mono stack only for tiny technical labels. Hero words render at seventy-two pixels on a nineteen twenty viewport, line height one point zero five, letter spacing minus two percent, weight four hundred, white over the dark sky. Heading small is fifteen pixels base rising to twenty pixels rendered in cards, line height one point one five, weight four hundred fifty, letter spacing minus one percent. Body regular medium is sixteen pixels, line height one point three, weight four hundred fifty. Paragraph sizes are fluid clamps between twelve and eighteen pixels. Buttons are weight five hundred seventy, line height one point one. Container width is ninety rem at desktop with four rem padding, section padding is five point two five rem medium and seven rem large at forty-eight rem and up, card radius is one rem on larger screens and half a rem on small, small radius half a rem, extra small radius quarter rem.

Motion tokens: fast two hundred milliseconds, base three hundred milliseconds, slow six hundred milliseconds, press one hundred twenty milliseconds, tooltip one hundred fifty milliseconds, popup two hundred milliseconds. The house easing is cubic-bezier(0.455, 0.03, 0.515, 0.955), an in-out quad; a strong ease-out cubic-bezier(0.23, 1, 0.32, 1) is reserved for entrances that must land firmly. Hover zoom scale is one point zero four.

## §2 Navigation and dock

A fixed navigation sits above the sky with the studio wordmark placeholder on the left, links for work, services, news, about, and join, and a pill contact button on the right, duplicated as a compact call to action for small screens. Each section declares a light or dark navigation theme, and as the visitor scrolls the navigation text and pill colours transition over six hundred milliseconds with the house easing, so the bar never snaps. A skip-to-content link is first in the tab order. On the closing chapter the dock hides entirely so the night sky and flower own the screen. Link hover states fade opacity over two hundred milliseconds; focus shows the two pixel outline. The mobile menu opens as a full overlay with large serif links, staggered in with the hero word animation at six hundred milliseconds per word.

## §3 Hero sky and headline

The hero section is two hundred forty viewport-height units tall. Its background is a vertical gradient interpolated smoothly in a perceptual colour space through the seven sky stops: umber at the top, navy near twelve percent, dusk near thirty-two percent, mid blue near fifty-two percent, pale blue near sixty-eight percent, dawn cream near eighty-four percent, and shell at the bottom, with fine intermediate mixes so there is no visible banding. The sky also responds to the visitor local time of day: the same stop names are remapped to seasonal palettes, so a morning visit and an evening visit open on different skies, and the surface colour transitions over six hundred milliseconds when the theme settles.

The headline is a single sentence in the condensed serif, split into individual words, each word in its own span at seventy-two pixels, white, with a smaller sans subline beneath naming the studio disciplines and fictional home cities in generic terms, plus a work link with an arrow. Words arrive one by one: each starts at opacity zero, translated down by a quarter em, and animates to rest over six hundred milliseconds, delays stepping by one hundred milliseconds per word from zero to about seventeen hundred milliseconds for the last word. The declared easing is the house in-out quad, although rendered capture shows the animation running with linear timing in practice, so implement the declared curve and note the difference. As the visitor scrolls through the tall hero, the headline stays pinned in feel while the sky brightens beneath it, the words fade in sequence, and the subline and link fade over six hundred milliseconds. A scroll cue and the partner heading wait at the bright end of the gradient.

## §4 Partner strip

Below the hero, on shell `#f7f3f0` fading to transparent, a heading introduces trusted partners from bold startups to global icons, in fictional wording. Beneath it, two rows of partner placeholder wordmarks, each a labelled box at forty percent opacity, grouped by sector labels such as venture, technology, property, climate, security, and commerce, repeated so the strip can drift. The strip moves as a marquee translating from zero to minus fifty percent over thirty-six thousand milliseconds linear infinite, pausing on hover and under reduced motion. Sector labels are tiny uppercase mono. Logos fade in over six hundred milliseconds as the strip enters, and colour transitions over six hundred milliseconds when the navigation theme flips above them.

## §5 Selected work grid

The selected-work section has medium section padding, a row height clamped between twenty-one point five rem and thirty-two rem, and card width the greater of eighty percent of the row height or the smaller of eighty-eight viewport width and twenty-one rem. Five fictional case studies are shown, each repeated in the grid pattern so rows feel continuous: a security platform with a generative identity, an agent-run customer platform, a creator marketing platform, a learning companion for children, and an engineering copilot. Each card is a rounded one rem media placeholder with object-cover, a one point zero one resting scale on the image, a title, a one-line outcome statement, and tag pills naming disciplines and sector. Some cards carry muted looping film placeholders with poster frames; all media is labelled placeholder boxes.

Card behaviour is the heart of the page motion. Images fade from opacity zero to full over six hundred milliseconds with the house easing as they load and enter. On hover or focus-visible, the media wrapper scales to one point zero four over three hundred milliseconds with the house easing, only on hover-capable devices with no reduced-motion preference. Caption text blocks crossfade: the resting title fades out and the expanded description fades in, each over three hundred milliseconds, while an accordion row expands its grid template rows from zero to one fraction over three hundred milliseconds with the same easing. Colour transitions on titles and pills run six hundred milliseconds as themes change. A see-work link under each expanded card slides its arrow on hover over two hundred milliseconds.

## §6 Services in four parts

A services chapter headed by a statement that everything the studio does comes in four parts. Four rows follow: strategy, design, development and engineering, and experience, each with a short fictional paragraph describing research and positioning, identity systems, code that ships, and optimisation after launch. Rows are separated by hairline borders, numbered, and expand on hover or focus: the paragraph grid row animates over three hundred milliseconds, the heading opacity shifts over three hundred milliseconds, and a small index label fades. On touch devices the first row is open by default and tapping another closes the previous. The section background is pale, text ink `#0c1018`, and the whole block fades in over six hundred milliseconds on entry.

## §7 News, dispatches, and newsletter

A news chapter headed by an invitation to read thoughts from the studio world, with a read-all link. Eight dispatch cards follow in a masonry-feeling grid: a product launch, two client identity stories, two press features, a film announcement, and two team joiner notes, all with fictional names and outlets described generically. Cards carry media placeholders, some with muted looping film, a category label, a headline clamped to three lines, a short summary, and a read-on link naming the destination type. Headlines and summaries fade over three hundred milliseconds on hover while media scales to one point zero four over three hundred milliseconds, exactly as in the work grid, so the whole page speaks one motion language.

Below the cards, a newsletter panel with the yellow to orange radial gradient, positioned toward the lower right, invites a monthly dispatch. It has an email field, a hidden honeypot field labelled to be left empty, a sign-up button, and privacy wording promising details are never shared, with a privacy link. The panel scales slightly on focus-within over three hundred milliseconds, the button press state scales down over one hundred twenty milliseconds, and a success message replaces the form with a six hundred millisecond fade. Write the contact address for the studio as studio at cinderpeak dot example, placed mid-sentence, for example after the words reach us at studio@cinderpeak.example and we will reply within two working days.

## §8 Approach chapter and night footer

The closing chapter is two hundred viewport-height units tall, its gradient running from dusk page tones through glow, amber, rose, and violet to nightfall, layered over a second sunset gradient, again smoothly interpolated with no banding. A large statement in serif words, all constellations under one sky in fictional phrasing, reveals word by word with the same six hundred millisecond hero-word animation and one hundred millisecond delay steps, followed by a paragraph about charting the path from idea to icon through strategy, creation, building, and scaling, and two links: our approach and work with us. The navigation dock hides on this chapter.

At the bottom, a giant flower placeholder, square, ninety viewport-height units on mobile and one hundred on desktop, centred and translated down by forty-five percent so it blooms from the lower edge, with a poster frame and muted film behaviour replaced by a labelled placeholder. Contact columns sit above it: two fictional studio locations with generic city names invented for this page, email links on the example domain placed mid-sentence, social links for professional network, photo sharing, and short posts, join and newsletter links, a copyright line, and a privacy link. Footer text is white, fading in over six hundred milliseconds, links fade to sixty percent opacity on hover over two hundred milliseconds. The flower drifts upward slowly as the chapter scrolls, bound to scroll progress with no fixed duration.

## §9 Page transitions and view changes

Moving between pages uses a sweep: the old view and new view crossfade over six hundred milliseconds, headline words pause during the sweep and resume after, and elements marked reveal-after-sweep play the hero-word animation once the sweep completes. Under reduced motion the word animation becomes a simple opacity fade with no translation and no delay. Theme changes between light and dark surfaces transition the surface colour over six hundred milliseconds with the house easing. Tooltips fade over one hundred fifty milliseconds, popups over two hundred milliseconds with the strong ease-out, and press states scale over one hundred twenty milliseconds. A loading spinner, where needed, rotates three hundred sixty degrees over one thousand milliseconds linear infinite, and is the only spinning element on the page.

## §8A Motion Table

| Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|
| Load | Hero headline words, opacity and translate | Opacity 0 and down 0.25em to opacity 1 at rest | 600ms, delay steps of 100ms from 0 to 1700ms | Declared cubic-bezier(0.455, 0.03, 0.515, 0.955), rendered linear in capture | None, hero entrance | CSS keyframes; free alternative is the same keyframes with no library | Opacity fade only, no delay | CDP |
| Scroll | Hero sky gradient and headline fade | Umber and navy to shell, words fade in sequence | Bound to scroll through 240vh hero | Linear against scroll | Sticky-feel headline over brightening sky | CSS gradients plus scroll listener; free alternative is scroll-driven animations | Static pale sky, words visible | CSS |
| Load and theme settle | Surface colour, background | Previous surface to time-of-day surface | 600ms | cubic-bezier(0.455, 0.03, 0.515, 0.955) | None | CSS transition on a custom property; no library needed | Instant | CSS |
| Scroll | Navigation theme, colour and background | Light theme to dark theme per section | 600ms, no delay | cubic-bezier(0.455, 0.03, 0.515, 0.955) | Section theme attributes | IntersectionObserver plus CSS transitions; free alternative is scroll position checks | Instant theme swap | CDP |
| Enter view | Card images, opacity | 0 to 1, resting scale 1.01 | 600ms | cubic-bezier(0.455, 0.03, 0.515, 0.955) | Fades as cards enter | CSS transition with load class; free alternative is IntersectionObserver | Images shown at once | CDP |
| Hover or focus | Card media wrapper, scale | 1 to 1.04 | 300ms | cubic-bezier(0.455, 0.03, 0.515, 0.955) | None | CSS transition, hover-capable devices only; no library needed | No zoom | CDP |
| Hover or focus | Card caption accordion, grid template rows | 0fr to 1fr with text crossfade | 300ms, text opacity 300ms | cubic-bezier(0.455, 0.03, 0.515, 0.955) | None | CSS grid transition; free alternative is max-height transition | Caption always expanded | CDP |
| Hover | Card titles and pills, colour and opacity | Resting to hover state | Colour 600ms, opacity 300ms | cubic-bezier(0.455, 0.03, 0.515, 0.955) | None | CSS transitions; no library needed | Instant | CDP |
| Idle | Partner marquee, transform | Translate 0 to minus 50 percent, looping | 36000ms infinite | linear | Pauses on hover | CSS keyframes; free alternative is a rAF loop | Marquee static | CSS |
| Enter view | Section blocks, opacity | 0 to 1 | 600ms | cubic-bezier(0.455, 0.03, 0.515, 0.955) | Once on entry | IntersectionObserver plus CSS; free alternative is scroll-driven animation | Shown at once | JS |
| Hover or tap | Service rows, grid rows and heading opacity | Closed to open paragraph | 300ms | cubic-bezier(0.455, 0.03, 0.515, 0.955) | None | CSS grid transition; free alternative is details element styling | Rows open by default | CSS |
| Press | Buttons, scale | 1 to pressed scale | 120ms | cubic-bezier(0.23, 1, 0.32, 1) | None | CSS transition; no library needed | No scale, colour change only | CSS |
| Hover | Tooltips and popups, opacity and scale | Hidden to shown | Tooltip 150ms, popup 200ms | cubic-bezier(0.23, 1, 0.32, 1) | None | CSS transitions; free alternative is native title tooltips | Instant show | CSS |
| Page change | View sweep, opacity | Old view to new view, words paused then resumed | 600ms | cubic-bezier(0.455, 0.03, 0.515, 0.955) | None | View Transitions API; free alternative is a plain crossfade overlay | Instant page change | CSS |
| Scroll | Closing statement words, opacity and translate | Hidden to shown word by word | 600ms, delay steps of 100ms | Declared house easing, rendered linear | Triggered on chapter entry | CSS keyframes; no library needed | Opacity fade only | JS |
| Scroll | Footer flower placeholder, transform | Translated down 45 percent, drifting up | Bound to scroll through 200vh chapter | Linear against scroll | Parallax rise | Scroll listener plus transform; free alternative is scroll-driven animation | Flower static | CSS |
| Submit | Newsletter success, opacity | Form to success message | 600ms | cubic-bezier(0.455, 0.03, 0.515, 0.955) | None | DOM swap plus CSS transition; no library needed | Instant swap | JS |
| Load | Spinner where needed, rotation | 0 to 360 degrees looping | 1000ms infinite | linear | None | CSS keyframes; no library needed | Static indicator with text | CSS |

## Responsive

Breakpoints are forty rem, forty-eight rem, sixty-four rem, eighty rem, ninety rem, and ninety-six rem, with max-width adjustments at seven hundred sixty-seven and one thousand twenty-three pixels for canvas-style grids. At forty-eight rem and up, card radius grows to one rem, container padding becomes four rem, and section padding grows to five point two five rem medium. At sixty-four rem the container width reaches ninety rem. Hero words scale down fluidly below desktop while keeping line height one point zero five; work cards keep their clamped row height and eighty-eight viewport-width maximum on phones, stacking into one column. The footer flower is ninety viewport-height units on mobile. Test at nineteen twenty by one thousand with no horizontal overflow, at seven hundred sixty-eight wide, and at three hundred ninety by eight hundred forty-four where the navigation collapses to wordmark, contact pill, and menu button, and the sky still runs the full page.

## What does not exist

There is no shop, no checkout, no pricing table, no account or login, no search, no comments, no chat widget, no cookie banner in this specification, and no real photography or film. There are no prices in any currency and no amounts of money. Work, services, news, about, and join destinations exist only as links; this specification builds the home page only. No map is embedded and no real address or phone number appears anywhere.

## Build

Build one page with semantic sections in order: navigation, hero sky, partner strip, selected work, services, news and newsletter, and the approach night chapter with footer. Generate the sky gradients from the named stops with fine perceptual interpolation in code or as long gradient declarations, and remap stops by local time of day with a six hundred millisecond surface transition. Split hero and closing headlines into word spans with one hundred millisecond delay steps. Implement cards with media placeholders, load fade, hover zoom, and caption accordions using the three durations and house easing only. Use a modern component framework with utility styling if available; the free alternative is plain HTML, CSS custom properties for every token in section one, IntersectionObserver for entry fades and navigation theming, and the View Transitions API with a crossfade fallback. Keep all media as labelled placeholder boxes with correct aspect ratios so layout never shifts.

## Verify

Check the hero words arrive in order with one hundred millisecond steps, the sky brightens smoothly with no banding through the full hero height, and the navigation theme flips with a six hundred millisecond transition at each section. Hover and keyboard-focus every work and news card to confirm the one point zero four zoom, caption expansion, and visible focus outline. Open each service row by hover, tap, and keyboard. Submit the newsletter with a valid and an invalid address and confirm the honeypot, error wording, and success fade. Scroll to the night chapter and confirm the dock hides, the statement reveals word by word, and the flower rises without covering the contact columns. Test reduced motion for static marquee, fade-only words, and no zoom, then test nineteen twenty, seven hundred sixty-eight, and three hundred ninety pixel widths for overflow and readable type.
