---
title: Kefira Labs — Protein, Rewritten by Fermentation
sourceUrl: https://formo.bio/
siteType: Food & Drink
author: agot
tags: precision fermentation, alternative protein, food science, bold editorial, video hero
---

# Kefira Labs — Protein, Rewritten by Fermentation

## Role

You are a senior front-end designer and creative developer building a complete one-page marketing site for a fictional food-science company that makes an animal-free milk protein through precision fermentation. You care about oversized playful display typography with mixed-case letterforms, saturated colour-block chapters, honest labelled media placeholders, and a motion system built from a rising hero headline, fading hero film, an endless partner logo ticker, and pill buttons that widen on hover. Every brand, product name, partner, person, place, and sentence in this specification is fictional placeholder content. Build the experience described here as a self-contained page and do not copy any real company identity, photography, film, logo, or copy from elsewhere.

## Goal

Create a long scrolling homepage that introduces a fictional fermentation-made protein ingredient called Kefira Casein, made by the fictional studio Kefira Labs. The page opens with a very large two-line headline beside a moving film placeholder, followed by a partner logo ticker, a manifesto chapter about changing the recipe, a second film chapter, a product chapter naming the ingredient, a news chapter with four article cards, and a full footer. A compact navigation bar sits above the hero. The logo ticker loops endlessly, buttons grow their padding on hover, article cards lift their imagery, and every moving part has a reduced-motion fallback.

## Rules

- Use only the fictional brand, product name, partners, people, places, and contact details written in this prompt.
- Treat every photograph, film, logo, and illustration as a labelled media placeholder with a descriptive caption, a fixed aspect ratio, and a tasteful gradient or pattern fill; never hotlink real product imagery.
- Write all copy in English, in a warm, witty, plain-spoken food-science voice, with no invented prices, statistics, awards, or regulatory claims presented as fact.
- Keep the measured easing families consistent: the soft out-quart curve for buttons and cards, the in-out cubic curve for navigation and expanding panels, and plain ease-in-out for the hero entrance unless a motion row names otherwise.
- Make every interactive element keyboard reachable with a visible focus state, an accessible name, and a logical tab order.
- Respect reduced-motion preferences for every animation, including the logo ticker, hero entrance, film autoplay, and hover growth.
- Do not add a shop, a checkout, a pricing table, a map, live chat, a cookie banner, or a social feed; none of those belong on this page.
- Contact actions may use the fictional address hello@kefira.example inside a sentence or button label, and that address must never be the final token of a sentence.
- The finished page must work as one self-contained build with no external accounts, keys, or private assets.

# Replica Specification

## §1 Palette and type

Use these exact colours as design tokens. Signal blue is #0000FF, cream paper is #FFF7E8, deep night indigo is #0A0A37, leaf green is #119E38, pale lavender grey is #EDEAFF, peach orange is #FE5121, pure white is #FFFFFF, and sunflower yellow is #FFCA11. Supporting neutrals are black #000000 and cyan-bluish grey #ABB8C3. The page ground alternates between cream, white, yellow, lavender grey, and night indigo chapters so each section reads as a distinct colour room; blue, peach, green, and yellow appear as chapter fills, button fills, and oversized word highlights, never as small body text on a busy ground. Body text rests in night indigo on light chapters and cream on the indigo chapter. Link text rests in night indigo and shifts toward signal blue on hover.

Type pairs a rounded geometric display face for headlines with a clean humanist sans for body copy; use a free geometric sans with tight letterforms as the display substitute and a free humanist sans as the body substitute, both self-hosted. The type scale is fluid: body text clamps from 16px to 25px, small text from 12px to 20px, tiny labels from about 11px to 16px, medium headings from 20px to 30px, large headings from 24px to 36px, larger headings from 28px to 52px, extra-large headings from 32px to 68px, and display headings step through clamps topping out at 100px, 160px, 214px, and a maximum of 270px for the single biggest word. Display line-height is extremely tight, between 0.78 and 0.9, with slight negative tracking. Headlines deliberately mix upper and lower case inside one word, for example a capital letter dropped into the middle of a lowercase word, as a playful brand gesture. Eyebrow labels are small, uppercase, and letterspaced. Buttons are pill shaped with generous horizontal padding.

## §2 Navigation bar

A slim navigation bar spans the top of the page above the hero, carrying a wordmark placeholder on the left, four text links in the middle (Applications, Mission, Process, Team), and a pill call-to-action on the right. The bar itself transitions all properties over 400ms on the in-out cubic curve when its state changes, and a second lighter state transitions over 300ms with plain ease. Each nav link carries an underline bar pseudo-element that scales or fades in over 300ms on the soft out-quart curve on hover, while the link padding also eases over 300ms on the same curve so the hover target feels like it breathes. A submenu caret after one link rotates or fades over 300ms with plain ease. On narrow screens the links collapse behind a burger toggle whose two line strokes morph over 200ms ease-in-out. The bar is not sticky in a way that covers content; it simply heads the page. Keyboard focus on a link shows the same underline state as hover.

## §3 Hero and partner ticker

The hero fills the first viewport on a cream ground. A two-line display headline at the largest fluid size reads, in fictional copy, a short claim about the future of protein, with the mixed-case letterform gesture and line-height 0.78, left aligned. Beneath it a body paragraph explains that the ingredient unlocks new levels of protein functionality, made through precision fermentation, and a pill button invites the visitor to explore ingredient applications. Beside or below the text sits a wide film placeholder with rounded corners, a play-state caption, and a soft gradient fill standing in for laboratory footage; it autoplays muted and looping in the real build, with a pause control and a poster frame for reduced motion. On load the headline rises 20px and fades in over 700ms after a 100ms delay, and the film fades in over 500ms with no delay; both were confirmed rendered. Directly under the hero, a partner logo ticker runs as an endless horizontal marquee: a row of fictional partner wordmark placeholders translates linearly across a 30000ms cycle and repeats, duplicated so the loop is seamless, pausing on hover and stopping entirely under reduced motion. The ticker strip sits on white with hairline rules above and below.

## §4 Manifesto chapter

A sunflower yellow chapter carries an oversized mixed-case headline declaring that protein is getting a new recipe, set across two lines at display size. Two short body columns follow: the first recalls that people have put organisms to work making bread, beer, and cheese for thousands of years and that fermentation itself is not new, only this use of it; the second explains that food and drink developers need protein to do more in more formats, so precision fermentation makes the ingredient without the cow, opening new possibilities for taste, texture, and protein-rich products, with a wry closing line giving the cows the day off. A text link invites the visitor to read more about the process. The chapter is generous with vertical padding, the headline nearly touches both page edges, and the copy columns sit in a narrower measure on the left half. No imagery is required here; the colour and the type carry the section.

## §5 Second film and product chapter

A white chapter holds a second wide film placeholder, again rounded, muted, looping, captioned as process footage, fading in over 500ms when it first renders. Below it, a lavender grey chapter introduces the ingredient by name in a centred mixed-case display headline, followed by a centred standfirst: sustainably crafted, unbelievably functional. A centred paragraph explains that the ingredient is made through precision fermentation for high purity and versatile functionality, from clear protein drinks and creamy cold foams to high-protein yogurt, closing with a playful line about protein learning new tricks. A centred pill button invites the visitor to talk to the team. Small tag pills listing application areas may sit under the paragraph; each pill widens its padding over 300ms on the soft out-quart curve on hover. The rhythm is calm and centred after the loud manifesto chapter.

## §6 News chapter

A cream chapter headed by a centred mixed-case display question about what is new, with a one-line standfirst about fresh thinking from the fermenter. Four article cards follow in a two-by-two grid on desktop and a single column on mobile. Each card carries a category pill, a large headline at the larger fluid size with line-height 0.9, and a read-more link. Fictional headlines cover a regulatory milestone letter, a safety review entering an active phase, a podcast appearance, and a scale-up ahead of a new market debut, all written as placeholder copy with no real-world claims. Card imagery, where present, scales slightly on hover over 300ms on the soft out-quart curve inside an overflow-hidden rounded frame; category pills and read-more links widen their padding over 300ms on the same curve. Cards are fully clickable with one accessible name each, and hover states also apply on keyboard focus.

## §7 Footer

A night indigo footer closes the page with cream text. It repeats the four section links plus joining, press, and frequently asked questions links in a simple column or row, followed by three social link placeholders labelled for a professional network, a photo network, and a social network, each a small circular icon button that scales over 100ms with plain ease on hover. A legal line carries a fictional copyright notice, an imprint link, and a privacy link. The footer is compact, with no newsletter form, no map, and no address block. A contact line may invite messages to hello@kefira.example during office hours, keeping that address mid-sentence.

## §8A Motion Table

Source labels: CDP means rendered capture confirmed the event in a headless browser; CSS means measured in the served stylesheet; JS means a literal measured in served script. Rows marked untriggered were measured in code but not fired during capture, usually because they need hover, a submenu, or a component absent from the homepage. The library column names the observed approach first and a free alternative second. Reduced-motion fallback applies to every row: entrances become instant opacity, loops stop, hover growth is removed, and film shows its poster frame.

| # | Element and trigger | From to | Duration and delay | Easing | Scroll behaviour | Library and free alternative | Source |
|---|---|---|---|---|---|---|---|
| 1 | Hero headline, on load | Opacity 0 and translateY 20px to opacity 1 and translateY 0 | 700ms, delay 100ms, fill both | ease-in-out in CSS; capture reported linear | None, load only | CSS keyframes; free alternative is the same keyframes with no library | CDP and CSS |
| 2 | Hero film placeholder, on load | Opacity 0 to opacity 1 | 500ms, delay 0ms, fill both | ease-in-out in CSS; capture reported linear | None, load only | CSS keyframes; free alternative is a plain opacity transition | CDP and CSS |
| 3 | Second film placeholder, on render | Opacity 0 to opacity 1 | 500ms, delay 0ms, fill both | ease-in-out in CSS; capture reported linear | Fires when rendered, not scroll-linked | CSS keyframes on the video element; free alternative is an intersection observer adding a class | CDP and CSS |
| 4 | Partner logo ticker, continuous | TranslateX 0 to translateX negative one full row width, looping | 30000ms per cycle, delay 0ms, infinite | linear | None, time based; pause on hover | Web Animations API; free alternative is CSS keyframes marquee | CDP |
| 5 | Navigation bar state change | All properties between resting and active states | 400ms, delay 0ms | cubic-bezier(0.645, 0.045, 0.355, 1) | State change only, not scroll-linked in capture | CSS transition; free alternative is the same transition with no library | CSS, untriggered |
| 6 | Nav link underline and padding, hover and focus | Underline hidden to shown; padding resting to widened | 300ms, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition; free alternative is the same transition with no library | CSS, untriggered |
| 7 | Nav submenu caret, hover | Caret resting to rotated or faded | 300ms, delay 0ms | ease | None | CSS transition; free alternative is the same transition with no library | CSS, untriggered |
| 8 | Burger toggle lines, tap | Two strokes morph toward a close mark | 200ms, delay 0ms | ease-in-out | None | CSS transition on SVG lines; free alternative is the same transition with no library | CSS, untriggered |
| 9 | Pill buttons everywhere, hover and focus | Padding resting to widened horizontally | 300ms, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition; free alternative is the same transition with no library | CSS, untriggered |
| 10 | Application tag pills, hover | Padding resting to widened | 300ms, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition; free alternative is the same transition with no library | CSS, untriggered |
| 11 | News card image, hover and focus | Scale 1 to slight scale up inside rounded frame | 300ms, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition; free alternative is the same transition with no library | CSS, untriggered |
| 12 | News category pill and read-more link, hover | Padding resting to widened | 300ms, delay 0ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition; free alternative is the same transition with no library | CSS, untriggered |
| 13 | Footer social icon buttons, hover | Scale resting to slightly enlarged | 100ms, delay 0ms | ease | None | CSS transition; free alternative is the same transition with no library | CSS, untriggered |
| 14 | Checkbox and radio tick, checked | Tick transform scaled or rotated in with overshoot | 300ms, delay 0ms | cubic-bezier(0.08, 1.635, 0.43, 0.84) | None | CSS transition; free alternative is the same transition with no library | CSS, untriggered, form component |
| 15 | Expanding listing panel, toggle | Height collapsed to expanded | 500ms, delay 0ms | cubic-bezier(0.645, 0.045, 0.355, 1) | None | CSS transition; free alternative is a grid-rows transition | CSS, untriggered, listing component |
| 16 | Team portrait frame, hover | Border radius resting to more rounded; inner media scale | 600ms, delay 0ms | cubic-bezier(0.915, 0.125, 0.135, 0.89) | None | CSS transition; free alternative is the same transition with no library | CSS, untriggered, team component |
| 17 | Mission hero special word, on load | Opacity 0 and translateY negative ten percent to resting | 1000ms, delay 0ms, fill forwards | cubic-bezier(0.68, -0.55, 0.265, 1.55) | None, load only | CSS keyframes; free alternative is the same keyframes with no library | CSS, untriggered, mission page |
| 18 | Mission hero image, on load | Translate 100 percent and 10 percent rotate negative 45 degrees to translate 10 percent rotate 0 | 500ms, delay 800ms, fill both | cubic-bezier(0.645, 0.045, 0.355, 1) | None, load only | CSS keyframes; free alternative is the same keyframes with no library | CSS, untriggered, mission page |
| 19 | Alternative pill show and hide, toggle | Pill fades and settles in, then fades out | Show 400ms; hide 500ms; opacity fade 500ms | Show cubic-bezier(0.175, 0.885, 0.32, 1.275); hide cubic-bezier(0.56, -0.32, 0.25, 0.98) | None | CSS keyframes; free alternative is the same keyframes with no library | CSS, untriggered |
| 20 | Content image reveal, on show class | Image hidden to shown | 400ms, delay 0ms | Not stated in CSS | Class driven | CSS keyframes; free alternative is an opacity transition | CSS, untriggered |

Filled rows: 4 of 20 confirmed rendered; the remaining 16 are measured in served CSS and honestly marked untriggered because capture did not hover, open submenus, or visit the mission, team, listing, and form components. Script literals of 300ms and 500ms durations were also measured in the theme bundle and agree with the CSS families above. Consent-banner, lightbox, and spinner animations measured in code are artefacts of third-party or absent components and are excluded from the count.

## Responsive

At desktop width the hero headline reaches the largest fluid sizes, the news grid is two columns, and the manifesto copy sits in a half-width measure. Capture at a narrow mobile viewport measured the hero headline at 40px with no horizontal overflow and a page height of about 4806px, so the fluid scale collapses gracefully. Below tablet width the navigation links hide behind the burger toggle, the hero stacks text above film, the ticker keeps looping at the same 30000ms cycle with smaller wordmarks, the news grid becomes one column, and chapter padding tightens while colour blocking stays full bleed. Display headlines keep line-height between 0.78 and 0.9 at every width and must never overflow the viewport; use fluid clamps rather than fixed sizes. Touch targets stay at least 44px tall, and hover-only widening must not shift layout on touch.

## What does not exist

There is no shop, checkout, pricing table, or product configurator. There is no map, no office address block, no live chat, no cookie banner in the build, no social feed embed, no newsletter form in the footer, no search overlay, and no account or login area. There are no real partner logos, no real photography, no real film footage, no regulatory documents, and no statistics presented as fact. The mission, team, listing, and form components named in the motion table belong to sibling pages and are specified only so their motion values are not lost; do not build those pages.

## Build

Build one self-contained page with semantic landmarks: header navigation, main with hero, ticker, manifesto, film, product, and news chapters, and a footer. Define the palette and fluid type scale as design tokens. Implement the hero entrance and film fades as CSS keyframes with fill both, the ticker as a duplicated row animated with the Web Animations API or CSS keyframes at 30000ms linear infinite with pause on hover, and all hover widening as padding transitions on the soft out-quart curve. Film placeholders are muted looping media elements with poster frames, captions, and pause controls. Every placeholder carries a descriptive label and fixed aspect ratio. Add visible focus states matching hover states, a skip link, and a reduced-motion media query that stills the ticker, removes entrance offsets, stops autoplay, and removes hover growth. No external accounts, keys, fonts from a private source, or hotlinked assets.

## Verify

Check that the hero headline rises and fades over 700ms after 100ms, both film placeholders fade over 500ms, and the ticker loops seamlessly over 30000ms and pauses on hover. Hover and tab through navigation links, pill buttons, tag pills, news cards, and footer icons, confirming 300ms soft out-quart widening, 300ms card image scaling, and 100ms icon scaling. Resize from wide desktop to a 390px phone width and confirm the headline scales fluidly to about 40px, nothing overflows horizontally, the burger toggle appears, and the news grid stacks. Enable reduced motion and confirm the ticker stops, entrances are instant, film shows posters, and no element grows on hover. Confirm every colour matches the hex tokens, every placeholder is labelled, and no real brand, person, partner, price, or claim appears anywhere.
