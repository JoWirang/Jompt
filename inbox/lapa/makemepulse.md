---
title: Noiseworks — A Global Creative Studio
sourceUrl: https://www.makemepulse.com/
siteType: Agency & Studio
author: agot
tags: creative-studio, dark-hero, case-grid, showreel, editorial
---

# Noiseworks — A Global Creative Studio

## Role

You are a senior front-end engineer and motion designer rebuilding the homepage of a fictional global creative studio, Noiseworks. The studio designs and builds digital experiences for large brands: platforms and commerce, immersive real-time 3D, retail installations, playful loyalty games and brand content. The homepage is a long, confident scroll that alternates near-black and light sections, each with a fine noise texture, and it must sell three things in order: the studio's scale, its recent work, and its point of view. A full-screen dark hero carries an oversized three-word headline with animated full stops, a white case-study grid follows, then a dark showreel band, a games-studio band, two discovery bands, a dark news band, a newsletter band and a large contact footer.

Evidence note: motion rows labelled CDP were captured from the rendered page in a headless browser at 1920 by 1000 pixels across load and hover-click-scroll variants, plus a 390 by 844 pixel mobile pass. Rows labelled CSS or JS were measured in the served stylesheet and script chunks but were not all triggered during capture; script-driven tweens run on requestAnimationFrame and do not surface as browser animation events, so their values come from the bundle literals. The served HTML contains no video element and no canvas; after scripts run, two canvas elements exist for vector animation, and still no video element was rendered during capture, so all moving imagery is specified as labelled placeholders. No separate live visual inspection was available, so untriggered states are described from measured code values only.

## Goal

Build one long homepage, roughly 9,600 pixels tall at a 1920 by 1000 viewport, that feels like a printed annual report crossed with a games console. The hero headline is set at about 126 pixels in a light display face, lowercase, with each line ending in an animated dot. Case cards sit on a fourteen-column grid that widens to eighteen columns on large screens. Section themes flip between dark, light and grey, and the fixed header recolours itself to match whichever theme is underneath. Scrolling is smoothed by a lerp-based layer on fine-pointer devices, headlines and cards reveal as they enter, images fade in as they load, and a full-screen menu opens with a staggered slide. The page ends with a newsletter invitation repeated in the footer, office addresses, regional business contacts and social links.

## Rules

- Fictional brand, clients, projects, cities and copy throughout. The studio is Noiseworks, with fictional offices in Corvane, Millbrook and East Harbor. No real studio, client, partner or place name is reproduced.
- No currency symbols or currency codes anywhere. Project scale is expressed in outcomes and counts, never money.
- Media are labelled placeholder boxes with subject and aspect ratio printed inside. The hero background, case imagery and showreel are placeholders; never hotlink or invent a photographic or video asset.
- Contact details use reserved example addresses only, for example hello@noiseworks.example in running text, never placed at the end of a sentence before a full stop.
- Lowercase is the house voice for navigation and headlines. Small caps labels are the exception and are always uppercase, bold and widely tracked.
- Motion must honour reduced-motion preferences: the measured stylesheet removes transitions and animations entirely under reduced motion, and this replica also disables smooth scrolling and reveals content without animation.
- Keyboard access is mandatory: a skip link first, a real menu button with an accessible label, visible focus, and escape closing the menu.
- The newsletter and contact forms validate locally and never submit to a server in this replica.

## Replica Specification

One page, ten stacked regions in fixed order, measured at 1920 by 1000 pixels: dark hero about 922 pixels, white case grid about 1,578 pixels, dark showreel band about 1,184 pixels, games band about 898 pixels, light discovery band about 649 pixels, second discovery band about 1,099 pixels, dark news band about 936 pixels, grey newsletter band about 1,359 pixels, footer information about 867 pixels and a dark footer bar about 160 pixels. Total document height is about 9,587 pixels. These heights are consequences of content and padding, not fixed heights, except the hero, which is viewport-height with a 36rem maximum on small screens, 47rem from 1024 pixels, and 48vw capped at 100vh from 1600 pixels wide.

Layout is a utility grid: fourteen columns by default, eighteen columns on large screens, content typically spanning columns 2 to 17 or starting at column 3. Section padding is generous and asymmetric, for example the showreel band uses 160 pixels top and 24 pixels bottom on large screens, discovery bands use 72 pixels vertical rising to 144, and the news band starts at 136 pixels top on mobile, 88 on medium. Every dark and grey section carries a repeating 250-pixel noise tile over its flat colour; generate an equivalent noise placeholder tile locally rather than copying any asset.

## §1 Palette and type

Palette, measured from the served stylesheet:

- Ink black #0F0F0F, the dark section ground, primary text on light, and the hero background.
- White #FFFFFF, the case-grid ground, primary text on dark, and button discs.
- Light grey #F2F2F2, the grey-noise section ground tone.
- Mid grey #BCBEC0, secondary colour on light themes, used for quiet labels and rules.
- Dark grey #5B5B5B, secondary colour on dark themes.
- Pale grey #C4C4C4 and graphite #444444 for borders and disabled states.
- Violet #896FFF, reserved for one glowing veil effect in the games band, with 50 percent alpha glows written #896FFF80.
- Error red #EA6161, used only for form errors.
- Translucent whites from #FFFFFF0B to #FFFFFFBC and translucent blacks #00000008 and #0000000D appear as veils over imagery placeholders. The hero top gradient runs from #0F0F0F66 to transparent over 150 pixels on small screens only.

Themes are token pairs: dark theme sets primary #FFFFFF and secondary #5B5B5B; light theme sets primary #0F0F0F and secondary #BCBEC0. The header, links and icon fills read these tokens, which is how the fixed header recolours per section.

Type pairs a light display face for headlines with a humanist sans for everything else; substitute free equivalents with light weights available, keeping the display face dominant at large sizes. Body text is 14 pixels with line-height 1.714 on small screens, rising to 16 pixels with line-height 1.5 on large screens, weight 400, antialiased. The scale, measured:

- Hero headline: display face, weight 300, lowercase. Base 56 pixels with 56-pixel line-height; at 1600 pixels and wider it becomes clamp(105px, 6.5625vw, 132px) with line-height clamp(128px, 8vw, 161px). Rendered capture at 1920 pixels measured 126 pixels with 153.6-pixel line-height, white on the dark hero. The accessible top-level heading is visually hidden text; the visible headline is decorative lines.
- Big link: display face, 30 pixels, weight 300, letter-spacing minus 0.01em, used for footer and discovery links.
- Title medium: sans, 26 pixels, weight 400, letter-spacing minus 0.01em, used for band headings.
- Title small: sans, 18 pixels, weight 400, letter-spacing minus 0.01em, used for card titles and news headings.
- Small caps label: sans, 10 pixels, weight 700, uppercase, line-height 8 pixels, used for categories, dates and footer headings.
- Extra-small paragraph: weight 300, used for card summaries.
- A pixel-named utility scale also exists from 8 to at least 14 pixels for fine print. Optical padding trims are baked into the title classes, with negative bottom margins of 8 pixels, so stacked titles sit tight; reproduce the effect with tight line-height rather than copying every trim value.

## §2 Header and menu

A fixed header carries the wordmark at the left, a burger button, and a navigation menu with five lowercase links: home, case studies, what we do, who we are, news, contact, plus a follow-us group of four social links marked as opening in a new tab. On large screens the links sit in a row with 20-pixel padding and fade to 50 percent opacity on hover; the active link carries an underline bar. The header background veil fades in and out as sections pass beneath, and its text and icon fills cross-fade between theme colours, both specified in the motion table.

The burger button toggles a full-screen menu. Opening runs a script timeline: panels slide to rest over 800 milliseconds with an exponential ease-out, menu items rise 20 pixels and fade in with a 50-millisecond stagger starting at 350 milliseconds, and the burger icon fades over 300 milliseconds. Closing runs the same choreography compressed to 600 milliseconds, items fading in 200 milliseconds and the icon scaling away in 200 milliseconds. These values are script literals, labelled JS in the table. The menu must trap focus while open, close on escape, and return focus to the burger button.

## §3 Hero

The hero is a dark, noise-textured, viewport-height section with hidden overflow and 32 pixels bottom padding, 56 on large screens. A background media layer fills it, specified here as a labelled placeholder box for a muted looping showreel still, object-fit cover, with the 150-pixel top gradient on small screens only. Over it sits the three-line lowercase headline, each line a single word such as "global", "creative", "studio", each ending with an animated dot rendered as a small vector-animation container positioned at the baseline. Between and around the lines sit two short caption phrases in small type, one about turning aesthetics into experiences and one about technology light as air, written fresh for the fictional studio.

Headline lines and captions start hidden and are revealed by script on load; the stylesheet marks them visibility hidden until the reveal runs, so the replica must guarantee they become visible even if scripts fail, by revealing on a timeout and under reduced motion immediately. The dot containers are sized relative to the type, about 0.69em wide for the hero dot, rotated variants elsewhere on the page bounce beside headings. Treat each dot as a placeholder box with a gentle bounce loop described in the table, and never let it shift layout.

## §4 Case grid

A white section holds three featured case cards and a see-all link. Each card is a full-bleed image placeholder with a small caps category label, an 18-pixel title at the bottom and a one-line outcome summary in light extra-small type. Suggested fictional cases: a heritage fashion house given an intent-led commerce experience, a hotel group careers site, and a fast-food loyalty game built around a seasonal product drop, each renamed and rewritten so no real client is recognisable. Cards span the fourteen-column grid in an asymmetric editorial arrangement, some wide, some narrow, with 24-pixel bottom margins on mobile collapsing on large screens. Images fade from transparent to opaque over 800 milliseconds when they finish loading, the one motion captured directly in rendered events, and a small loading spinner placeholder sits centred in each frame until then. The see-all link is a big display-face link whose whole card area is clickable through an overlay pseudo-element.

## §5 Showreel band

A dark band with 80 pixels bottom padding, 160 top and 24 bottom on large screens, headed by a small caps label and a title-medium heading. The centrepiece is a wide video placeholder with a circular play button, 72 pixels across on mobile and 128 on large screens, centred with negative margins, containing a vector play glyph; a matching pause button of the same size appears while playing. In this replica the placeholder never plays real media: pressing play toggles the button to pause, shows a progress hairline and a caption explaining the placeholder, and pressing again reverses it. A custom cursor disc, 64 pixels rising to 128 on large screens, follows the pointer over the band on fine-pointer devices and is hidden for touch and keyboard users. Because no video element was rendered during capture, do not claim autoplay, looping or sound behaviour; the placeholder state machine is the specification.

## §6 Games band

A band for the fictional games label, headed by a title-medium line such as "We also do games." with a short paragraph about gaming as the future of experience and a discovery link opening in a new tab. The visual signature is a large circular call-to-action: a white disc, 96 pixels rising to 128 on large screens, holding an arrow icon, beside a label that fades to 50 percent opacity on hover over 333 milliseconds. Behind it, a pill-shaped veil, 136 pixels tall and wider than its container, slides across with a violet glow in #896FFF and soft shadows of 128 and 64 pixel blur at 50 percent alpha; a white variant of the veil exists for dark grounds. The veil starts translated fully to the right and hidden states disable pointer events. A large logo placeholder at 128-pixel font size sits in a white wrapper that can be hidden. Keep the glow as the single violet moment on the page.

## §7 Discovery, news and newsletter

Two discovery bands alternate themes. The first, light grey noise with 72 to 144 pixels vertical padding, carries a large statement about bringing standout immersive experiences to everyone, everywhere, and a big link to what the studio does. The second overlaps the following section with negative margins on mobile, carries a paragraph about work that is well made, well designed and packaged so people actually use and share it, a big link to who the studio is, a note about liking the team, and a paragraph rejecting art for its own sake and technology for trendiness in favour of redefining the interactive space. Rewrite all of this in fresh fictional wording at the same lengths.

The news band is dark noise, headed by a title-small heading, listing three dated articles with small caps dates and 18-pixel titles, plus a browse-all link. Dates are month and day only. The newsletter band is grey noise with hidden overflow, 80 to 144 pixels vertical padding, a two-line title-small heading inviting an email address in exchange for the newsletter, and an email field with a submit button. The field label floats: it translates up over 150 milliseconds when the field is active, the placeholder fades in over the same duration, errors slide and fade over 150 milliseconds in error red, and success or failure responses use the same slide-fade. Autofill background is suppressed with an effectively infinite transition, which is a browser-quirk workaround and not a motion design value; reproduce the effect or omit it, but do not list it as animation.

## §8 Footer

The footer information region, 48 pixels vertical padding rising to 104 on large screens, repeats the newsletter invitation, then lists offices with fictional addresses, regional business contacts for three fictional regions, a say-hi contact, a careers contact with an apply-now label, a general contact, a contact-form invitation, and the follow-us social group. Addresses in running text use reserved example domains, for example newbusiness@noiseworks.example for the first region, never sentence-final. Social links fade on hover over 150 milliseconds. Below, a dark footer bar about 160 pixels tall holds the wordmark, the strapline as a global creative studio, and the newsletter line once more, with text selection disabled. The footer is information-dense but quiet: small caps headings, 14-pixel details, big display links only where the eye should land.

## §8A Motion Table

Trust order: CDP rendered capture first, then CSS measured values, then JS literals. Genuine captured events: 7 image opacity transitions in both the load and hover-click-scroll variants. A further 18 captured events were loading-spinner loops, 9 translate and 9 scale, which are excluded as loader artefacts under the capture rules and listed only in this note. Script tweens run on requestAnimationFrame and do not appear as browser animation events, so menu and reveal rows are JS-labelled from bundle literals. Custom script easings measured in the bundle include cubic-bezier equivalents for material standard (0.4, 0, 0.2, 1), quad out (0.4, 0.8, 0.74, 1), cubic out starting (0.32, 0.94), quart out starting (0.26, 1), quint out starting (0.22, 1), expo out starting (0.14, 1) and back out (0.17, 0.89), plus a family of parse-ease curves around (0.22, 0.2 to 1.25, 0.36, 1) used for staggered reveals. Smooth scrolling is lerp-based; the library default lerp is 0.1 and the exact site configuration was not isolated, so treat 0.1 as a starting value, not a measured constant.

| # | Element and trigger | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Evidence |
|---|---|---|---|---|---|---|---|---|
| 1 | Case and band images, load complete | opacity 0 to 1 | 800ms, delay 0ms | cubic-bezier(0.26, 1, 0.48, 1) | Fires whenever an image loads, including below the fold | Plain CSS class toggle; free alternative is the same CSS | Transition removed; images appear instantly | CDP, 7 events, matches CSS |
| 2 | Menu open, burger click | panels x offset to 0; items y 20px and opacity 0 to y 0 and opacity 1; burger opacity to 1 | 800ms panels; items stagger 50ms starting at 350ms; burger 300ms | expo.out for panels and items; power2.out for burger | Locks page scroll while open | GSAP timeline; free alternative is WAAPI with the same cubic-bezier equivalents | Menu appears instantly, no stagger, focus still trapped | JS |
| 3 | Menu close, burger click or escape | items opacity to 0; panels x to minus 100 percent; burger scale to 0 | 600ms timeline; items 200ms; burger 200ms starting at 100ms | expo.out defaults; power2.out items; quart.inOut burger | Unlocks page scroll on complete | GSAP timeline; free alternative is WAAPI | Menu disappears instantly | JS |
| 4 | Nav link underline, hover and active | scaleX 0 to 1, transform-origin left | 667ms, delay 0ms | cubic-bezier(0.66, 0, 0.34, 1) | Fixed header; no scroll trigger | Plain CSS; no library | Transition removed; underline state still shown | CSS |
| 5 | Header veil, section theme change under header | opacity 0 to 1 and reverse | 500ms, delay 0ms | cubic-bezier(0.66, 0, 0.34, 1) | Driven by scroll position against section themes | Plain CSS with scroll observer; free alternative is IntersectionObserver | Instant theme swap | CSS |
| 6 | Header text and icon fills, theme change | colour and fill between #FFFFFF and #0F0F0F token values | 166ms, delay 0ms | linear | Driven by scroll position | Plain CSS; no library | Instant swap | CSS |
| 7 | Nav and footer links, hover | opacity 1 to 0.5 | 150ms, delay 0ms | ease-in-out | Fixed or in flow | Plain CSS; no library | Instant opacity change | CSS |
| 8 | Dash rule beside labels, reveal | scaleX 0 to 1 | 667ms, delay 0ms | cubic-bezier(0.4, 0.8, 0.74, 1) | Scroll-triggered reveal | Plain CSS class toggle; free alternative is IntersectionObserver plus CSS | Rule shown at full width immediately | CSS |
| 9 | Games call-to-action label, hover | opacity 1 to 0.5 | 333ms, delay 0ms | cubic-bezier(0.26, 1, 0.48, 1) | In flow | Plain CSS; no library | Instant opacity change | CSS |
| 10 | Games veil and logo wrapper, scroll reveal | clip-path inset closed to open; veil translateX 100 percent to 0 | 1000ms clip-path, delay 0ms | cubic-bezier(0.66, 0, 0.34, 1) | Scroll-triggered | Plain CSS plus observer; free alternative is WAAPI | Veil shown in final position, glow static | CSS |
| 11 | Form label and placeholder, field focus and fill | label translateY down to floated position; placeholder opacity 0 to 1 | 150ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | In flow | Plain CSS; no library | Instant label move | CSS |
| 12 | Form error and response messages, validation | translateY offset and opacity 0 to rest and opacity 1, and reverse on leave | 150ms enter and leave, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | In flow; message region announced politely | Framework transition classes; free alternative is CSS keyframes | Messages appear and disappear instantly | CSS |
| 13 | Hero headline lines and captions, page load | visibility hidden and offset to visible at rest, staggered by line | Duration not isolated in bundle; use 800ms with 90ms line stagger as replica values | quint.out family, cubic-bezier(0.22, 1, 0.36, 1) | Load only; hero is first screen | GSAP; free alternative is WAAPI | Lines visible immediately with no offset | JS, duration caveated |
| 14 | Headline dots, continuous | bounce loop beside each headline line | Loop; period not isolated, use 1200ms alternate as replica value | ease-in-out alternate | Runs in hero and beside band headings; pause off-screen | Vector animation player; free alternative is CSS keyframes on a placeholder dot | Static dot, no loop | JS and CSS sizing, period caveated |
| 15 | Page scroll, wheel input | native scroll smoothed by lerp interpolation | Continuous; lerp about 0.1 starting value | Exponential smoothing, no fixed duration | Whole page; disabled for touch and reduced motion | Lenis-style smooth scroll; free alternative is native scrolling | Native scrolling only | JS, config caveated |
| 16 | Custom scrollbar thumb, scroll and hover | transform and opacity track scroll progress | 300ms, delay 0ms | ease, default | Fixed at viewport edge | Plain CSS; free alternative is native scrollbar styling | Native scrollbar | CSS |

Excluded from the table as artefacts: the image loading spinner loops captured 18 times, the autofill suppression transition, and consent-widget timing overrides. They are browser or vendor mechanics, not design motion.

## Responsive

Breakpoints at 768, 1024 and 1600 pixels carry the layout. Below 768 the grid is fourteen columns, the hero caps at 36rem, the headline sits at 56 pixels, play buttons are 72 pixels and section padding is at its smallest. From 1024 the grid widens to eighteen columns, the hero caps at 47rem, body type rises to 16 pixels, discovery padding doubles to 144 pixels and play buttons grow to 128 pixels. From 1600 the hero height becomes 48vw capped at the viewport and the headline scales fluidly to its 132-pixel ceiling; rendered capture at 1920 pixels measured the 126-pixel headline and a 922-pixel hero with no horizontal overflow. Mobile capture at 390 by 844 pixels measured a 56-pixel heading and no horizontal overflow. Navigation collapses to the burger menu below large screens, social links move inside the menu, case cards stack full width, and the footer columns wrap. Touch devices lose the custom cursor disc and smooth scrolling, and hover fades must not be the only affordance on any link.

## What does not exist

There is no pricing, no services price list, no client logo wall, no testimonials, no team grid, no awards list, no search, no language switcher, no light-dark toggle and no account or login. The showreel does not autoplay with sound and, in capture, did not render a video element at all. There is no horizontal scroll section, no pinned scroll-jacking beyond the smooth-scroll layer, and no page transition between routes specified here. The newsletter form does not create an account. Case cards do not expand inline; they link away. Anything beyond the ten regions specified is out of scope.

## Build

Build as a componentised single page, framework of choice, with utility-style layout classes or plain CSS reproducing the fourteen and eighteen column grids. Define theme tokens first, then type classes, then section components: header with menu, hero, case grid, showreel, games, two discovery bands, news, newsletter and footer. Generate the noise tile locally as a small repeating placeholder texture at 250-pixel size. Use a tween library for the menu and reveals or WAAPI with the measured cubic-bezier equivalents, a lerp smooth-scroll layer on fine pointers only, and IntersectionObserver for theme switching, dash reveals and veil reveals. Images are labelled placeholder boxes that fade in on load over 800 milliseconds; the showreel and hero background are labelled placeholders with the play and pause state machine. Forms validate locally with the slide-fade message pattern. Keep every real name out: fictional studio, fictional clients, fictional cities, example-domain addresses mid-sentence.

## Verify

Check at 1920 by 1000 and 390 by 844 pixels. Confirm the hero measures about 922 pixels tall on desktop with a 126-pixel headline, the document is about 9,600 pixels tall, and there is no horizontal overflow at either size. Confirm images fade in over 800 milliseconds with cubic-bezier(0.26, 1, 0.48, 1) and that no spinner remains after load. Open and close the menu by pointer and keyboard, confirming the 800 and 600 millisecond timelines, 50-millisecond item stagger, focus trap and escape handling. Scroll the full page and confirm the header recolours per section over 166 to 500 milliseconds, dash rules and the violet veil reveal once, and smooth scrolling never fights keyboard or touch input. Hover nav, footer and games links and confirm the 150 and 333 millisecond fades. Submit the newsletter form empty, invalid and valid, confirming floating labels, error red messages and slide-fade responses. Enable reduced motion and confirm transitions and animations vanish, the menu and reveals are instant, dots are static and scrolling is native. Finally, confirm the fictional brand appears throughout, example addresses are never sentence-final, no currency appears, and no real studio, client or place name has been reproduced.
