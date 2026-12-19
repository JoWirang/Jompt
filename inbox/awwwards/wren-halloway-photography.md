---
title: Wren Halloway
sourceUrl: https://tessavandenberg.com/
siteType: Portfolio
author: tole
tags: photography-portfolio, film-photography, three-columns, carousel, minimal
---

# Wren Halloway

## Role

You are a front-end developer building a one-viewport portfolio homepage for Wren Halloway, a fictional photographer whose work is shot on 35mm film, plus a quiet contact view reached from the header. Build exactly this: a small lowercase serif header with the photographer's name at the top left and a pale grey "contact" link at the top right; below it, three tall photograph columns side by side with narrow white gaps, filling the rest of the viewport; and a row of fifteen small dots above each column, the first dot filled black and the rest pale. Each column is an independent carousel of fifteen photographs, advanced by clicking the previous and next zones of that column, with a small white circular arrow hint that follows the pointer while hovering a photograph. The contact view holds one centred line of text, one sunset photograph, and three two-column link rows separated by thin rules. There is no footer, no scrolling on the homepage, no menu, no about page, no shop, no login, and no form.

## Goal

The page should feel like three strips of film pinned to a white wall: almost nothing but photographs, small serif type, and dots. The white ground, black text, and pale greys stay completely quiet so that the warm sunlit colour and occasional black-and-white of the photographs carry the whole screen. On a wide screen the opening is a slow, staged reveal — the columns arrive first, the dot rows follow, and the header is the last thing to appear — after which the page is still until the visitor hovers a photograph and the little circular arrow hint appears at the cursor, inviting a click to advance that column alone. Every photograph is a labelled placeholder box; no real photography is loaded.

## Rules

- Use only the fictional photographer, place, copy, and contact detail written in this prompt. Invent no biography, exhibition list, client names, prices, or further pages.
- Keep the palette to the five measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; photographic colour inside the placeholder boxes is described in words and mixed from those colours at partial opacity, or shown as labelled warm and monochrome panels.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, change state plainly with no invented timing.
- Each of the three columns advances independently; advancing one column never moves the others, and its filled dot moves one place right with it.
- Respect reduced-motion preferences: the columns use the short plain fade recorded for that case, the staged wide-screen reveal and the delayed header appearance do not run, and the header and dots are simply present.
- All links point to the in-page contact view, back to the homepage view, or to addresses ending in .example. The contact address is hello@wrenhalloway.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: colour photograph of a sunlit street corner".
- No banner, popup, badge, chat widget, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these five hex values:

- Black #000: the photographer's name, body text, and the one filled dot in each dot row.
- Mid grey #999: the pale grey "contact" link in the header and other quiet secondary text.
- Pale grey #d4d4d4: the unfilled dots in each row of fifteen.
- Very pale grey #f2f2f2: a barely-there panel and rule tone; its exact original assignment was not pinned down, so use it only for placeholder grounds and the thin rules on the contact view.
- White #fff: the page ground, the narrow gaps between the columns, and the circular arrow hint button.

Colour beyond these values lives only inside the photographs: warm sunlit tones in the colour frames, true black-and-white in the monochrome frames, and a pink-orange sky in the contact view's sunset photograph. Describe those tones in words and mix them from the palette at partial opacity; add no further hex values. The overall impression is a stark white screen, small black serif type, pale grey punctuation, and three tall bands of photographic colour.

Typography by character only, never by name. Everything is set in one small, plain serif: the name in the header, the "contact" link, the centred line on the contact view, and the link rows beneath it. The name and the contact link are lowercase. Nothing is large, bold, uppercase, or letter-spaced for effect; the type stays at a modest reading size throughout, like a caption under a print. There is no sans-serif and no monospace anywhere in the visible design. Corners are square except for the dots and the circular arrow hint, which are round.

## Header

The header is a single quiet row across the top of the white page. At the top left, in small lowercase black serif, stands the name "wren halloway". At the top right, in the same small serif but in mid grey, stands the word "contact", which opens the contact view. There is no logo, no navigation menu, no social icon, and no other header item. On a wide screen the header is the last element to appear during the opening reveal, becoming visible only after a four-second delay, instantly rather than by fading in place; on a narrow screen no such delay was recorded and the header is present from the start. The "contact" link's colour eases on hover with the short transition in the motion table; its hover colour was not pinned down, so darken it toward black as a build decision.

## Dot rows

Directly above each photograph column stands a row of fifteen small dots, one dot per photograph in that column. The first dot is filled black and the remaining fourteen are pale grey. When a column advances to its next photograph, the filled dot moves one place right, so the row always shows which of the fifteen frames is on view; moving to the previous photograph moves it one place left. The exact dot diameter and spacing were not pinned down, so keep them small, evenly spaced, and contained within the width of their column as a build decision. The dot rows fade in during the opening reveal with the timing in the motion table. The dots themselves are indicators only; whether clicking a dot jumps to that frame was not recorded, so they are not controls in the build.

## Three photograph columns

Below the dot rows, three equal tall photograph columns stand side by side with narrow white gaps between them, together filling the width of the page and the full height of the viewport below the header. The homepage does not scroll and has no footer; the three columns are the page. Each column is an independent carousel holding fifteen photographs, forty-five frames in total, shown one at a time and filling its column edge to edge. The subjects are street scenes, portraits, and sunlit buildings, some in warm colour and some in black-and-white. The individual frames were not catalogued, so build each column as fifteen labelled placeholder boxes in a plausible mix — for example "Placeholder: colour photograph of a sunlit street corner", "Placeholder: black-and-white portrait holding a card", and "Placeholder: colour photograph of a warm building facade" — varying the labels and the described tones from frame to frame without inventing titles, dates, or locations for them. A small caption in the form "Image 1 of 15" may sit with each column to state the frame count; keep it in the same small serif and update its number as the column advances.

Each column carries a previous zone and a next zone, recorded as buttons over the left and right portions of the photograph. Clicking the next zone advances that column to its next frame and moves its filled dot one place right; clicking the previous zone steps back one frame and moves the dot one place left. What happens at the fifteenth frame — wrapping to the first or stopping — was not recorded, so wrap around to the first frame as a build decision, and likewise from the first frame back to the fifteenth. The frame swap itself appeared instant, with only the brief card settle recorded in the motion table; build no slide, crossfade, or zoom between frames beyond that settle.

## Arrow hint

Hovering a photograph reveals a small white circular button bearing a right-pointing arrow "→", positioned at the cursor and following it as the pointer moves across the column. The hint fades in and out quickly and glides after the pointer with the transform transition in the motion table, so it trails the cursor slightly rather than snapping to it. It is a hint, not a separate control: the click that advances the column lands on the column's next zone beneath it. Whether the arrow ever points left over the previous zone was not recorded, so keep the right-pointing arrow as observed. On touch screens there is no hover, so no hint is shown and the previous and next zones are tapped directly.

## Contact view

Choosing "contact" in the header replaces the three columns with the contact view on the same white ground. Its content is centred: first one line of small serif text reading "harbourwick based | all photographs are shot on 35mm film | prints available on request", then one sunset photograph built as a labelled placeholder box reading "Placeholder: sunset photograph of a clock tower against a pink-orange sky", then three link rows, each set in two columns with a verb on the left and a destination on the right, separated by thin pale rules:

- "contact / e-mail"
- "visit / photo journal"
- "join / frame club"

The three rows render as static, inert text in the build, because their destinations were not verified; the one contact address that may appear, as inert text, is hello@wrenhalloway.example. A plain "back" line returns to the homepage view as a build device, since the way back was not pinned down. Opening the contact view was observed as the columns giving way to the centred content over roughly one to two seconds, but no measured timing rule exists for that change, so the build swaps views plainly with no invented fade duration. The link-row text has the measured colour and transform hover transitions in the motion table; apply them as a gentle darkening and a slight shift, with the exact shift distance not recorded.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, with hovering at each scroll step, an early click on the intro area, and clicks on the columns' previous and next buttons; no cookie or consent control was clicked. On desktop, 53 animations were recorded as started; on mobile, 32. Both pages measured exactly one viewport tall — 900 px on desktop and 844 px on mobile — confirming that the homepage does not scroll. The two viewports opened differently. On desktop the reveal was staged over several seconds: the columns animated for 1100 ms after a 1400 ms delay, the header for 600 ms after a 1900 ms delay, the dot rows for 500 ms after a 2500 ms delay, and a zero-duration visibility reveal landed at a 4000 ms delay on both the columns container and the header. On mobile there was no staged sequence: the columns ran a plain 500 ms rise-in with no delay and the dot rows a 500 ms fade-in after a 500 ms delay, matching the measured stylesheet. The in-page sampler showed the header's opacity moving from 0 to 1 on desktop, the dot rows fading from opacity 0 to 1 on both viewports, the columns' opacity staying at 1 on desktop while their transform settled to identity, and the arrow hint travelling with the pointer while its opacity moved between 0 and 1. Counts below include repeated recordings from hovering and clicking; they are evidence of the systems, not a list of distinct elements to build.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Wide-screen columns reveal | Load, wide screens | The columns container | The three columns arrive as the first stage of the opening sequence; opacity stayed at 1 in sampling while the transform settled to identity, so the exact visual property was not isolated — build it as a gentle settle into place with no opacity change | 1100 ms | 1400 ms | cubic-bezier(0.86, 0, 0.07, 1) | Offsets at 0% and 100%; one iteration; fill backwards | Measured in rendered capture on desktop; not recorded on mobile |
| Wide-screen header reveal | Load, wide screens | The site header | The header's opacity moves from 0 to 1 as the second stage of the opening sequence, while a separate visibility rule below keeps it hidden until later | 600 ms | 1900 ms | ease | Offsets at 0% and 100%; one iteration; fill backwards | Measured in rendered capture on desktop; not recorded on mobile |
| Wide-screen dot rows reveal | Load, wide screens | The three dot rows | Each row fades from opacity 0 to 1 as the third stage of the opening sequence | 500 ms | 2500 ms | cubic-bezier(0.5, 0, 0.5, 1) | Offsets at 0% and 100%; one iteration; fill backwards | Measured in rendered capture on desktop; the stylesheet's shorter delay applies on narrow screens |
| Visibility reveal | Load, wide screens with no reduced-motion preference | The columns container and the site header | A zero-duration switch to visible after a four-second delay; the header therefore appears instantly at that point rather than fading in place | 0 ms | 4000 ms | linear | Single offset at 100%; one iteration; fill forwards | Measured in rendered capture on desktop and in the stylesheet, inside a minimum-width 810 px and no-preference media condition; not recorded on mobile |
| Narrow-screen columns rise-in | Load, narrow screens | The columns container | Rises in from opacity 0; the measured rise distance is 0 px, so in practice it is a plain fade to opacity 1 with no travel | 500 ms | 0 ms | cubic-bezier(0.5, 0, 0.5, 1) at the opening keyframe | Offset at 0%; one iteration; fill both | Measured in rendered capture on mobile and in the stylesheet |
| Narrow-screen dot rows fade-in | Load, narrow screens | The three dot rows | Each row fades from opacity 0 to 1 | 500 ms | 500 ms | cubic-bezier(0.5, 0, 0.5, 1) at the opening keyframe | Offset at 0%; one iteration; fill both | Measured in rendered capture on mobile and in the stylesheet |
| Reduced-motion columns fade | Load, reduced-motion preference | The columns container | A plain fade-in replaces the rise-in and the staged sequence | 300 ms | not recorded | not recorded | Fade-in; fill both | Measured in the stylesheet only; the capture did not run under reduced motion |
| Arrow hint glide | Hover and pointer movement over a column | The circular arrow hint | The hint's transform eases after the pointer, trailing the cursor across the photograph; recorded 18 times on desktop and 17 on mobile as the pointer moved | 500 ms | 0 ms | cubic-bezier(0.22, 1, 0.36, 1) | Transform transition; one iteration; fill backwards | Measured in rendered capture on desktop and mobile and in the stylesheet |
| Arrow hint fade | Hover entering and leaving a column | The circular arrow hint | The hint's opacity moves between 0 and 1 as it appears at the cursor and disappears again; recorded 7 times on desktop and 4 on mobile | 150 ms | 0 ms | linear | Offsets at 0% and 100% with an intermediate offset; one iteration; fill forwards | Measured in rendered capture on desktop and mobile |
| Arrow hint instant set | Hover | The circular arrow hint | Zero-duration state applications alongside the fade and glide, recorded 11 times on desktop and 4 on mobile, with no visible motion of their own | 0 ms | 0 ms | linear | No keyframe offsets; one iteration; fill forwards | Measured in rendered capture; build nothing for it |
| Card settle on advance | Click on a previous or next zone | The column card | A brief settle as the frame changes; sampling showed opacity staying at 1 and the scale ending at identity, so build a very slight scale settle and no fade — the exact scale was not recorded | 120 ms | 0 ms | linear, with an ease-out segment at the 30% offset | Offsets at 0%, 30%, and 100%; one iteration; fill none | Measured in rendered capture, 4 times on desktop and 3 on mobile |
| Header link colour | Hover | The header links | The link colour eases with no movement; recorded twice on desktop | 200 ms | 0 ms | ease | Colour transition; one iteration; fill backwards | Measured in rendered capture on desktop and in the stylesheet |
| Contact link-row text | Hover | The link-row text on the contact view | Colour and transform ease together, the transform with a slight overshoot character | 200 ms colour; 300 ms transform | not recorded | Not recorded for colour; cubic-bezier(0.25, 1.15, 0.5, 1) for transform | Not recorded | Measured in the stylesheet only; the contact view was not part of the rendered capture |
| Carousel frame swap | Click on a previous or next zone | One photograph column | The next frame replaces the current one and the filled dot moves one place; the swap appeared instant apart from the card settle above | not recorded | not recorded | not recorded | not recorded | Not recorded — build the swap plainly with only the 120 ms card settle |
| Contact view change | Choosing "contact" or returning | The columns and the contact content | The columns give way to the centred contact content, observed over roughly one to two seconds with no measured timing rule; view-transition animation is disabled in the stylesheet | not recorded | not recorded | not recorded | not recorded | Not recorded — swap views plainly and invent no duration |
| Auto-advance, marquee, or counter | — | Whole page | No column advanced on its own and no marquee or counter was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — build none of these |

No other motion exists in the build. There is no page-transition effect beyond the plain view swap, no parallax, no cursor follower other than the arrow hint, no auto-playing media, and no looping animation. The character of the page is the contrast between its slow staged opening on wide screens — columns, dots, and only then the header — and its stillness afterwards, broken only by the gliding arrow hint and the instant frame changes.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile, and at both sizes it measured exactly one viewport tall with no scrolling. The opening differed by size: the staged multi-second reveal, including the four-second visibility switch, ran only on desktop and is tied in the stylesheet to a minimum width of 810 px with no reduced-motion preference, while mobile ran the plain 500 ms columns fade and the dot rows at a 500 ms delay. The arrow hint glide, hint fade, and card settle ran at both sizes with the same timings. On mobile the first column sat centred in the viewport while the following columns' previous and next zones were positioned beyond the right edge of the 390 px screen, so the three columns keep their side-by-side row at narrow widths rather than stacking, with later columns lying off-screen to the right; whether the row is reached by horizontal scrolling, swiping, or not at all was not pinned down, and the exact column widths and gaps were not recorded. As a build decision, keep the three columns in one row at every width, let the row overflow horizontally on narrow screens so the first column fills the view and the others are reachable by horizontal scrolling or swipe, keep the header row and dot rows with their columns, and centre the contact view in one column. Under reduced-motion preferences, use the 300 ms plain fade for the columns at every width, show the header and dots immediately, and keep the arrow hint static at the cursor or omit it.

## What does not exist

- No footer, and no scrolling on the homepage; the page is one viewport high.
- No menu, about page, exhibition list, shop, prices, or print ordering flow; prints are mentioned in one line only.
- No login, signup, checkout, form, or message box; the contact rows are inert.
- No auto-advancing carousel, marquee, counter, parallax, or looping animation.
- No slide or crossfade between carousel frames beyond the brief card settle.
- No clickable dots; the dot rows are indicators only.
- No banner, popup, badge, chat widget, or consent prompt.
- No real photography, video, or audio; every frame is a labelled placeholder box.
- No sans-serif or monospace type, and no large or bold display type anywhere.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic plain serif stack throughout and only the five measured colours, with photographic tones described in words and mixed at partial opacity inside the placeholder boxes. Lay the homepage out as a full-viewport white screen: the header row with "wren halloway" at the left and the mid-grey "contact" at the right; three dot rows of fifteen dots each, the first filled black; and three equal tall columns with narrow white gaps filling the remaining height, each holding fifteen labelled placeholder frames shown one at a time, a previous zone and a next zone, an "Image 1 of 15" caption that updates, and the white circular "→" hint that appears at the cursor on hover. Clicking a column's next or previous zone advances only that column, moves its filled dot, and wraps around at the ends. On wide screens of at least 810 px, run the staged opening exactly as measured: columns settling for 1100 ms after a 1400 ms delay with cubic-bezier(0.86, 0, 0.07, 1), header opacity for 600 ms after a 1900 ms delay, dot rows fading for 500 ms after a 2500 ms delay with cubic-bezier(0.5, 0, 0.5, 1), and the zero-duration visibility switch at a 4000 ms delay. On narrow screens, fade the columns in over 500 ms with no delay and the dot rows over 500 ms after a 500 ms delay. Implement the hint glide at 500 ms with cubic-bezier(0.22, 1, 0.36, 1), the hint fade at 150 ms, the card settle at 120 ms on each advance, the header link colour transition at 200 ms, and the contact link-row transitions at 200 ms colour and 300 ms transform. The contact view swaps in plainly with its centred line, sunset placeholder, three inert link rows separated by thin rules, the inert address hello@wrenhalloway.example, and a plain "back" line. Under reduced-motion preferences, replace the opening with the 300 ms plain columns fade, show everything else immediately, and still the hint.

## Verify

- The homepage fills exactly one viewport with no scrolling and no footer: header row, three dot rows of fifteen, and three tall columns with narrow white gaps.
- The header reads "wren halloway" in small lowercase black serif at the left and "contact" in mid grey at the right, and on a wide screen it appears only after the four-second delay.
- Each column shows one labelled placeholder frame at a time with its first dot filled black and an "Image 1 of 15" caption; clicking the next zone advances only that column, moves its filled dot one place right, and updates the caption, and the previous zone steps back.
- Hovering a column shows the white circular "→" hint at the cursor, gliding after the pointer and fading in and out; leaving the column hides it.
- The contact view shows the centred harbourwick line, the sunset clock-tower placeholder, and the three inert link rows separated by thin rules, with a plain way back.
- The wide-screen opening runs columns at 1100 ms after 1400 ms, header at 600 ms after 1900 ms, dots at 500 ms after 2500 ms, and the visibility switch at 4000 ms; the narrow-screen opening is the 500 ms columns fade with dots after 500 ms; no other motion appears.
- Only the five measured hex values appear in the build, type is small plain serif throughout, and no real photography is loaded.
- No banner, popup, form, video, audio, or external request appears anywhere.
- At 390 px wide the first column fills the view with the remaining columns in a row beyond the right edge and no vertical scrolling, and under reduced motion the opening is a plain 300 ms fade with everything else present at once.
