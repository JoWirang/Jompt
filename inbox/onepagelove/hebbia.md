---
title: Quarrylight — Good Craft Spreads
sourceUrl: https://design.hebbia.com
siteType: Agency & Studio
author: tole
tags: design-studio, engraved-hero, canvas, video-tiles, dark, marquee
---

# Quarrylight — Good Craft Spreads

## Role

You are a front-end developer building a one-page site for Quarrylight, a fictional in-house design studio. The page is a dark, near-black showcase: a full-viewport engraved-stone hero whose lettering is lit like bioluminescence, a small wordmark link, a two-column grid of six looping-video case-study tiles, a very slow marquee band, a large centred invitation link, and a quiet credits block. Every name, title, credit, and line of copy in this prompt is invented; use it exactly as written and substitute nothing real.

## Goal

One self-contained page that feels carved rather than printed. The hero fills the first viewport with a dark granite-like surface and the engraved words "Good craft spreads" glowing faintly out of the stone; small dashed rings over individual letters invite the visitor to zoom into the engraving, and a reset control returns to the overhead view. Below the fold the work speaks in motion: six video tiles with minimal captions, one of them locked behind a blurred "Coming soon" pill, one opening a full-screen video dialog with custom controls. A marquee crawls almost imperceptibly, a three-word uppercase heading fades in word by word, and the page ends with a big centred link and small centred credits. Nothing else exists: no navigation menu, no form, no commerce, no footer columns.

## Rules

- Use only the fictional studio, titles, credits, and copy in this prompt. All outbound links point to addresses ending in .example or to in-page anchors.
- Keep the palette to the seven measured hex values in §1. Add no further hex values anywhere, including gradients, shadows, and placeholder fills; use opacity and colour mixing of those seven for everything else.
- Describe type by character only: a clean grotesque sans for interface and captions, a classical serif for the fallback engraved headline, and a plain system sans for the loading status. Do not name or load any proprietary font.
- Motion follows §8A exactly. Timings there were measured in rendered capture at desktop and mobile sizes and cross-checked against the stylesheet; anything not listed is not recorded and must rest still. Never invent a duration.
- Build no cookie or consent banner, popup, chat widget, or award badge of any kind.
- Respect reduced-motion preferences: the loading words, marquee, ring spin, and tile hover transitions stop, and content appears settled.
- Video tiles are muted, looping, inline placeholder panels labelled with what belongs there; no audio plays unprompted, and the dialog video starts only from its tile.
- The engraved hero must remain legible and operable without the canvas effect: the headline is real text for assistive technology, and the zoom rings are real buttons with clear labels.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Near-black #0a0a0a: the page and hero ground, the stone surface, dialog backdrop base.
- Soft white #f4f4f4: hero lettering and primary text on the dark ground.
- Paper grey #f5f5f5: tile captions, pills, dialog controls and text.
- Charcoal #171717: raised surfaces mixed into tile media backgrounds.
- Mid grey #999: the resting tone of the loading words and quiet secondary text.
- Ring grey #b9b9b9: the dashed zoom rings over hero letters, at partial opacity.
- Off-white #fafafa: the brightest highlights, focus outlines, and the glint passing through the loading words.

Depth comes from mixing these values — tile media sit on charcoal lifted slightly toward paper grey, hover veils are near-black at about 72 percent, pills are paper grey at about 12 percent over a blur — never from new hues. There is no accent colour anywhere; the glow in the stone is light, not colour.

Typography by character. Interface, captions, and pills use a clean grotesque sans with tight letter spacing, about -0.04em on tile titles and credits at a fluid 14–17px, line height 1.3. The fallback engraved headline is a classical serif, uppercase, centred, fluid from 32px to 92px at line height 1.1, capped near 15 characters per line. The loading status is a plain system sans at 14px/1.5 with -0.025em spacing. The big invitation link is 28px, rising to 36px on medium screens and up. Credits are centred 16px text with a wrapped flex row of names. Dialog time readouts use tabular numbers at 12px.

## Hero — engraved stone

The hero is a grid-centred section at least one small-viewport-height tall minus a 40–60px allowance, near-black, overflow hidden, with the headline "Good craft spreads" present as real text. A full-bleed canvas surface sits absolutely over the stone, pointer-events none, starting transparent and fading to full opacity once lit; the engraving itself is a placeholder effect — dark granite texture with the headline letters carved and softly glowing, as if lit from inside the stone. If the effect cannot run, a still image or the serif headline takes its place, and a looping hero video panel may sit behind the lettering, fading in when shown.

While the engraving loads, a centred status line cycles four invented phrases — "Etching marble", "Activating bioluminescence", "Setting lights", "Loading case studies" — stacked in one grid cell, each word carrying a slow glint of light across its letters. Once lit, three dashed circular rings appear over chosen letters of the headline: 44px buttons whose visible ring is a dashed circle 18–29px across in ring grey at 48 percent opacity, labelled for assistive technology as zooming into that letter. Hovering or focusing a ring brightens it to full opacity and scales it to 1.24 while its dashed circle slowly rotates; activating it zooms the view into that letter and replaces the rings with one full-hero reset control labelled "Return to overhead view". Focus outlines are a 1px inset line. A small wordmark link, about 72px wide, sits absolute at the top-left, 40px from the top, pointing to https://quarrylight.example and labelled as going to the studio website, with a custom arrow cursor on hover. The content below the hero stays transparent and inert until the hero has painted, then fades in; the first scroll, touch-move, or key press settles it fully.

## Case-study tiles

Below the hero, a section labelled "Studio disciplines" holds six tiles in a grid with a 6–10px gutter: one column on small screens, two columns from 640px up, row gaps of 36px on mobile and a fluid 16–28px above. Each tile is a media panel over a one-line caption. The media panel is 16/9 on mobile and a tall fluid block (minimum height clamped between 22vw, 47svh, and 32vw) on larger screens, with 5px rounded corners, overflow hidden, and a muted looping video cover filling it; captions sit below with the title left at 90 percent opacity and the credits right at 60 percent, truncated with an ellipsis, in the form "by <names>".

The six invented tiles, in order: "Agents at Work" by Mara Ellison, call to action "View case study"; "The Studio in Practice" by June Park and Theo Lindqvist, "Watch the series"; "Brand Identity" by June Park, "View case study"; "Web Showcase" by Ravi Anand and Theo Lindqvist, "View reel", which opens the video dialog instead of navigating; "Please Fix It" by Ravi Anand and the Northlight Collective, "Visit site"; and "Too Much Sidebar" by Wren Okafor and Silas Reed, locked. Linked tiles open https://work.quarrylight.example in a new tab and announce that to assistive technology. The locked tile is not a link: its cover is blurred 36px, darkened, and scaled to 1.25, with a permanently visible centred pill reading "Coming soon" beside a lock icon.

On hover or keyboard focus of a linked or dialog tile, a near-black veil at 72 percent fades over the media and a frosted pill rises to the centre: paper-grey at 12 percent with a 12px backdrop blur, a hairline border, fully rounded, holding the call-to-action text and a small arrow-up-right icon. The pill starts transparent and slightly below centre. Focus shows a 2px paper-grey outline offset 2px around the media panel. On touch devices there is no hover veil; the caption alone carries the tile.

## Video dialog

The "Web Showcase" tile opens a full-viewport dialog: padding clamped 12–48px, backdrop near-black at 96 percent, and a centred 16/9 frame with 5px corners holding the video. Custom controls sit over a bottom gradient: play/pause and mute icon buttons in 32px circles, a seek slider with a 2px track and 10px round thumb, tabular time readouts, a 72px volume slider that hides on narrow screens, and a 44px close button at the top-right labelled "Close video". Icon buttons lighten on hover; focus outlines are 1px paper-grey. The tile media hides while its dialog is open, so the video appears to expand from the tile.

## Marquee, invitation, and credits

Further down, a marquee band carries a repeating line of studio words on a track that drifts left so slowly it reads as almost still. A three-word uppercase heading — "Make it matter" — fades in one word at a time when it enters view. Nearby, a folder-like panel with small round indicator dots (8px circles, white at 70 percent for the active dot and 20 percent otherwise) invites a click, with decorative images that pop in with a slight overshoot; its exact artwork is a labelled placeholder. The page closes with a large centred link, "Join the studio", pointing to https://join.quarrylight.example, then centred credits at 16px: a short stacked block and a wrapped, centred flex row of contributor names in the invented credits above. There is no conventional footer.

## §8A Motion Table

Measured in rendered capture (desktop 1440×900 and mobile 390×844) and cross-checked with stylesheet values; unlisted motion is not recorded.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Page load | Loading status | Fades in after a short delay | 240ms, delay 180ms | ease-out, fill both |
| Loading | Each status phrase | Fades in/out in a 4-phrase cycle, staggered 1800ms apart | 7200ms loop | linear |
| Loading | Status phrase letters | Glint of light sweeps the text | 1800ms loop | ease-in-out |
| Hero lit | Zoom rings | Appear over headline letters | 550ms | ease-out, fill both |
| Idle | Ring dashed circle | Rotates one full turn | 60000ms loop | linear |
| Hover/focus | Ring dashed circle | Extra rotation layer runs; ring scales to 1.24 and brightens | 12000ms loop; scale 300ms, opacity 250ms | linear; ease-out |
| Hero painted | Content below hero | Fades from transparent to opaque | 500ms | ease-out |
| Hover/focus | Tile media veil and call-to-action pill | Veil fades in; pill fades and rises to centre | 320ms | cubic-bezier(0.65, 0, 0.35, 1) |
| Hover | Tile media background | Lightens slightly | 200ms | ease |
| Dialog open | Backdrop | Fades in | 720ms | cubic-bezier(0.65, 0, 0.35, 1) |
| Dialog open | Controls and close button | Fade in after the backdrop | 360ms, delay 560ms | cubic-bezier(0.65, 0, 0.35, 1) |
| Dialog closing | Backdrop / controls | Fade out; controls fade faster | 720ms / 200ms | cubic-bezier(0.65, 0, 0.35, 1) |
| Hover | Dialog icon buttons | Background lightens | 160ms | ease |
| Idle | Marquee track | Drifts left one cycle | 240000ms loop | linear |
| Scroll into view | Three-word heading | Words fade in staggered 0/150/300ms | 500ms each | ease-out |
| Scroll into view | Decorative panel images | Fade and scale in with overshoot, delays 700ms and 1000ms | 700ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Hover | Folder panel | Slight transform response | 100ms | ease |
| Hover | Indicator dots | Background colour shifts | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Invitation link | Opacity shift | 200ms | ease-out |
| Hero media shown | Fallback hero video/still | Fades in | 600ms | ease-out |
| Zoom into letter / return | Canvas view | Camera move between overhead and letter close-up | not recorded | rests settled if unmeasured |

## Responsive

At 390×844 the hero still fills the first viewport, the wordmark stays top-left, and the tiles stack in one column with 16/9 media and 36px row gaps; captions keep title and credits on one truncated line. From 640px the grid becomes two columns with tall fluid media panels. Hover veils and pills only apply where hover exists; on touch, tiles rely on captions and the locked pill stays visible. The dialog volume slider hides on narrow screens while seek, time, and close remain. The invitation link steps from 28px to 36px at medium widths. Reduced-motion preferences disable the loading cycle animation (only the first phrase shows), the marquee, ring rotation, and hover transitions.

## What does not exist

No navigation bar or menu, no search, no form or newsletter signup, no pricing, no blog or article list, no social feed, no chat widget, no cookie or consent banner, no popup, no light theme, and no footer sitemap. The only outbound destinations are the .example links named above; the only dialog is the video player; the only locked content is the final tile.

## Build

Build one self-contained page with semantic landmarks: a main element, the hero section labelled by its headline, the tiles section with its aria label, and a native dialog for the video. Implement the engraving as a canvas or layered placeholder panel with the headline as real text, the rings as buttons positioned over letters, and the loading phrases as a polite status region. Tiles are links, a button, or a plain locked block exactly as specified, each media panel a labelled muted looping placeholder. Keep every colour within the seven hex values, every link on .example, and every timing from §8A. Load nothing external.

## Verify

Check at 1440×900 and 390×844: the hero fills the first viewport with legible engraved lettering and three working zoom rings plus reset; the loading phrases cycle and then yield to the lit hero; content below fades in only after the hero paints; six tiles appear in order with correct captions, the locked tile blurred with its pill, and hover/focus veils with centred pills on the others; the showcase tile opens the dialog with working seek, volume, and close, and closing returns focus to the tile; the marquee drifts, the three-word heading staggers in, and the invitation link and credits close the page. Confirm no hex value outside §1, no real brand or domain outside the source reference, no consent banner, and no motion beyond §8A. With reduced motion requested, everything rests settled and readable.
