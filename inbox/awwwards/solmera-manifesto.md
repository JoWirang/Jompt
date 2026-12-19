---
title: Solmera Manifesto
sourceUrl: https://manifesto.blandina.org/
siteType: Health & Wellness
author: tole
tags: manifesto, wellness, yoga, meditation, orange
---
# Solmera Manifesto

## Role
You are a front-end developer building a single-page manifesto site for Solmera, a fictional wellness practitioner. Build exactly the page described below: an immersive orange hero, three practice links, a dark statement section, a photo gallery, a film card, an orange closing panel, and a full-screen menu overlay as a second view. Do not add pages, sections, or features that are not listed.

## Goal
Recreate the feeling of a slow, cinematic personal manifesto: one huge outlined wordmark floating over a blurred orange-red field, three quiet circles naming the practice, then a long scroll through practices, a portrait statement, gallery imagery, and a film invitation, ending in a warm orange panel that asks the visitor to begin.

## Rules
- All copy, names, and imagery are fictional as written here; use the exact text given in each section.
- Photos and film are labelled placeholder boxes with the captions given; never load real image or video addresses.
- The only contact address is hello@solmera.example. Social links point to https://social.example/solmera.
- No entry gate blocks the page and no sound autoplays; the sound control is a visual toggle only.
- Respect reduced-motion preferences by disabling the looping pulses and entrance fades.

# Replica Specification

## §1 Palette and type
Measured main colours, used as the whole palette:
- Signal orange `#ff5700` — hero field, menu overlay, closing panel.
- Warm tangerine `#fa712a` — blurred hero glow and hover fills.
- Terracotta `#a54d25` — deep accents and practice cards.
- Burnt rust `#962a08` — darkest orange shading in the hero blur.
- Ivory `#edece8` — light text and pale section backgrounds.
- Soft near-black brown `#1d150c` — body text and the statement section ground.
- Muted field green `#9c9873` — small secondary accents and captions.

Typography by character: the wordmark is very large, thin, elegant serif-style lettering with generous letter spacing, drawn as an outline rather than a solid fill. Section headings are large, bold, clean sans-serif. Body text is a medium neutral sans-serif. Eyebrows and labels are small uppercase sans-serif with wide tracking. Display sizes scale fluidly with viewport width, roughly from 2rem up to 7rem for the largest lines. Corner radii are fully round for circles and pills, with 0.5rem, 1rem, and 2rem rounding on cards.

## §2 Hero
The hero fills the first viewport. Its background is a soft, blurred orange-red field — a placeholder panel labelled "Blurred orange-red hero film still" — with the glow brightest toward the centre. Across the middle sits the wordmark "SOLMERA" in huge thin outlined ivory letters, wide enough to nearly touch both edges.

Above the wordmark, a short statement in small uppercase ivory text reads: "BREATHE IN, BEGIN AGAIN, CARRY THE LIGHT OUTWARD."

Below the wordmark stand three equal outlined circles in a row, each labelled in small uppercase text: "Gather", "Make", and "Renew". A small plus mark sits inside each circle. On hover a circle gently enlarges its ring (see the motion table).

A hairline ivory rule crosses the hero near the vertical middle. On the left end of the rule is a hamburger menu button; on the right end is a round sound toggle labelled "Sound". At the bottom-left corner, a pill link reads "LET'S BEGIN". At the bottom-right, a small social link reads "Follow". A slim scroll indicator — a short vertical track with a moving fill — sits at the bottom centre and pulses continuously. A thin custom scrollbar thumb hugs the right edge of the page. A custom cursor ring with a small label follows the pointer on devices with a fine pointer.

## §3 Practice links
Directly below the hero, three large practice links stack as full-width rows separated by hairlines on an ivory ground. Each row carries a number, a large bold title, and a one-line description:
1. "Guided Breathwork" — "Slow, led breathing sessions for crowded minds."
2. "Slow Yoga" — "Unhurried movement that listens before it pushes."
3. "Mindful Family Life" — "Small daily rituals for parents and children."
Each row is a link with a plus mark at its right end that transforms on hover.

## §4 Statement
A dark section on the near-black brown ground. A centred portrait placeholder box labelled "Portrait of the practitioner, warm side light" sits in the middle, with a large statement set around and below it: "I do not teach escape. I teach return — to the body, to the breath, to the ordinary morning." A small uppercase eyebrow above reads "The Practice". Body copy beneath, in muted ivory, reads: "For twelve years I have worked with dancers, new parents, and tired founders. The method is always the same: slow down enough to hear yourself, then build the day around what you heard."

## §5 Gallery
An ivory section headed by the large bold line "STILLNESS WEARS MANY FACES". Below it, a gallery of placeholder boxes labelled with yoga-pose captions: "Seated twist at dawn", "Standing balance by the window", "Floor stretch, eyes closed", "Partner breathing exercise", "Sun salutation silhouette", and "Resting pose under linen". The boxes vary in height in a loose editorial grid, with small uppercase captions under each.

## §6 Film card
A wide card with rounded corners holding a placeholder box labelled "Aerial shoreline, birds crossing the frame". Centred over it is a pill button reading "SEE THE FILM". The button's label rolls to a second face on hover. No video plays in the build; the card is an invitation only. A caption under the card reads: "A four-minute portrait of one morning practice."

## §7 Closing panel and footer
The page ends with a full-bleed orange panel. A small pulsing orb sits above a huge line: "Begin where you are." Below it, a pill button reads "Book a first session" and links to hello@solmera.example. A footer row in small uppercase text carries "Solmera", "Studio hours by appointment", and the social link https://social.example/solmera.

## §8 Menu overlay (second view)
Clicking the hamburger opens a full-screen orange overlay. Large ivory links stack down the left side: "Manifesto", "Practices", "About", and "Contact". Beneath them, smaller social links read "Follow" and "Listen", and a pill button reads "See the film". A round close button with a gently pulsing ring sits at the top-right. The overlay is a second view of the same page, not a separate route.

## §8A Motion Table
All durations below were measured from the rendered page or its styles; anything not measured is marked not recorded and must not be given an invented timing.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Hero background panel | Fades in from transparent | 1400ms | linear |
| Load | Section effect canvases (intro, gallery, film, closing) | Fade in when their section becomes ready | 300ms | linear |
| Auto, looping | Scroll indicator fill | Pulses opacity 0.4 to 1 and moves down 6px and back | 1400ms | ease-in-out |
| Auto, looping | Closing-panel orb | Scales 1 to 1.06 while opacity rises 0.8 to 1 | 3200ms | ease-in-out |
| Auto, looping | Menu close button ring | Scales 1 to 1.08 and back | 3200ms | ease-in-out |
| Hover | Hero circle ring | Ring transform enlarges | 500ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Hover | Practice-row plus mark | Plus mark transforms | 500ms | not recorded |
| Hover | Buttons | Background colour changes | 400ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Hover | Buttons | Text colour changes | 250ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Hover | Buttons | Rolling label face transforms | 750ms | not recorded |
| Hover | Buttons | Clip-path fill sweeps | 400ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Hover | Menu close icon and ring | Icon and ring transform | 400ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Hover / scroll state | Corner menu and sound toggle | Colour changes; opacity and visibility toggle | 250ms colour, 400ms opacity/visibility | cubic-bezier(0.16, 1, 0.3, 1) |
| Pointer move | Custom cursor ring, label, glyph | Colour and border colour follow pointer state | 400ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll | Custom scrollbar thumb | Opacity fades as scrolling starts and stops | 250ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll | Scroll indicator | Fades and hides once scrolling is under way | 400ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Load / scroll | Fading elements | Opacity fades in and out | 400ms | cubic-bezier(0.55, 0.06, 0.68, 0.19) in, cubic-bezier(0.16, 1, 0.3, 1) out |
| Scroll (mobile) | Editorial statement block | Scroll-linked scale and drift with a filter transition | 400ms filter; scroll-linked transform timing not recorded | linear |
| Load | Hero content entrance | Content fades upward over several seconds | not recorded | not recorded |
| Scroll | Section entrances | Sections fade and slide in, about a second | not recorded | not recorded |
| Click | Menu overlay opening | Whole overlay opens, about a second | not recorded | not recorded |

## Responsive
The page was observed rendered at desktop 1440x900 and mobile 390x844. At mobile width the hero wordmark, statement, three circles, corner controls, and scroll indicator remain present and the scroll-linked editorial drift in the statement area was observed; the mobile page is substantially shorter than the desktop page, so sections compress rather than simply stacking at desktop heights. Breakpoints at 1024px and 768px exist in the styles, and hover effects apply only on hover-capable devices. Exact mobile arrangements of the gallery grid and practice rows were not verified beyond the rendered pass, so keep them single-column and full-width at small widths without inventing new components.

## What does not exist
- No entry gate or click-to-enter blocker; the hero is visible immediately.
- No autoplaying sound or music; the sound toggle is visual only.
- No playable video; the film is a labelled placeholder card.
- No booking form, shop, blog, or account area.
- No additional pages beyond the home page and its menu overlay view.

## Build
Build one self-contained page with semantic sections in the order above. Use the measured palette and type character from §1, labelled placeholder boxes for every image, and the motion values from §8A exactly where given. The menu overlay toggles as a second view from the hamburger and close buttons. Keep the custom cursor and scrollbar thumb subtle and disable them on touch devices.

## Verify
Check that the wordmark, three circles, corner controls, and scroll indicator sit correctly in the first viewport at desktop and mobile widths; that every section appears in order with the exact fictional copy; that looping pulses run at 1400ms and 3200ms; that hover timings match the table; that no real brand names, image addresses, or non-example links appear anywhere; and that reduced-motion settings calm the page.
