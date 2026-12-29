---
title: Northloop — Independent Product Studio
sourceUrl: https://designfly.io
siteType: Portfolio & Agency
author: tole
tags: portfolio, sticky-aside, work-gallery, testimonial-slider, theme-switch
---

# Northloop — Independent Product Studio

## Role

You are a front-end developer building a single-page portfolio for Northloop, a fictional independent product studio that helps early-stage startups craft premium, investor-ready product experiences. The page is deliberately split in two: a quiet, sticky text column on the left that never leaves the screen on desktop, and a very long scrolling column of large work frames on the right. There is no conventional top navigation, no hero headline, no services grid, and no footer band. The whole argument of the page is made by the aside copy, two prices, two contact buttons, a rotating testimonial, and dozens of product screenshots.

In live order the page contains: a wordmark with a small TM mark at the top of the aside; a pill-shaped light/dark theme switch at the aside's top right; an intro paragraph naming the studio; a paragraph explaining weekly sprints or monthly support, a comprehensive design system, and updates every two business days; two underlined price links, Sprint and Monthly; an italic note that a sprint fee counts toward the first month; Book a Call and Send Email buttons; a testimonial slider pinned toward the bottom of the aside with nine short quotes, author names, roles, and left/right arrows; then the work column of seven rows of framed product screens, some frames paired side by side, some full width, in wide, square, and fit variants; a floating back-to-top button that appears after scrolling; and a full-screen work lightbox opened by clicking any frame. That is the whole page. Add nothing beyond it.

Every studio, client, person, and product named in this prompt is fictional. Use exactly the invented names given here. All links point to in-page anchors or addresses ending in .example and go nowhere. All product screens are labelled placeholder panels; embed no external media.

## Goal

One self-contained page that feels calm, precise, and gallery-like. The ground is near-white, the ink near-black, borders hairline grey, and the only saturated colour comes from inside the placeholder product screens themselves. Type is a clean humanist grotesque at a small 15px body size with generous 24px line height, so the aside reads like a well-set letter rather than marketing copy. Motion is quiet and directional: testimonial lines fade and slide horizontally over 800ms, the theme crossfades over 500ms with a 250ms knob slide, buttons shift colour over 200ms, and the back-to-top button fades in over 250ms once the visitor has scrolled. Nothing bounces, parallaxes, or scales up on hover in the recorded evidence; where a timing is not recorded, do not invent one. Load nothing external and play no audio.

## Rules

- Use only the fictional names, quotes, prices, and copy written in this prompt. The testimonial count is exact: nine slides.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders, placeholder fills, and selection colour; derive tints with opacity over those values.
- Type is described by character only. Do not name or load any proprietary font; use a generic grotesque stack.
- Motion must follow §8A, whose timings are confirmed by rendered capture in both viewports and by measured stylesheet and script values. Anything not listed is not recorded and must rest settled.
- Respect reduced-motion preferences: show everything settled at once, no crossfade, no sliding testimonial, instant return to top.
- All links point to in-page anchors or to .example addresses. The contact address is hello@northloop.example.
- The theme follows the visitor's system light/dark preference on load; the switch overrides it. Work frames that have light and dark variants swap their image with the theme.
- No popup, no newsletter form, no chat widget.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only:

- Page ground, light theme: `#fdfdfd`
- Page ground, dark theme: `#0c0c0d`
- Primary button ground in light theme, and strong ink: `#282828`
- Primary button text in light theme, and primary button ground in dark theme: `#fafafa`
- Hairline borders around work frames and controls: `#e8e8e8`
- Muted secondary text and author roles: `#9aa0ab`
- Switch track and secondary hover wash: `#f4f4f4`

Body copy is the strong ink at reduced opacity over the ground; secondary buttons are transparent with a hairline border and muted text that darkens on hover. Placeholder product screens may use flat tints derived from the palette at varying opacity plus one restrained accent wash per frame, described in words, never as extra hex values.

Type: one grotesque family throughout, weights 300 to 700 available but the page mostly uses 400 and 500. Aside body text is 15px on a 24px line height with slight positive letter spacing. Buttons and price links are 14px, weight 500 for buttons, line height about 17px, letter spacing slightly negative. Testimonial quotes use the same 15px/24px setting; author names are 14px weight 500 in strong ink; author roles are 13px in the muted tone. The wordmark is an image-like lockup about 200px wide with a small superscript TM. There are no display headlines anywhere on the page; hierarchy comes from position, whitespace, and the scale of the work frames.

## §2 Overall layout

Desktop is a horizontal flex row, minimum height one viewport, aligned to the top. The left aside takes a fixed 32 percent of the width, is exactly one viewport tall, and sticks to the top while the right column scrolls beneath the page scroll. The aside is a vertical flex column with space between: wordmark and intro at the top, testimonial toward the bottom. The right work column flexes to fill the remaining width, is a vertical flex column with 10px row gaps and 20px padding on all sides, and runs very long — roughly thirteen viewport heights at desktop size. Seven work rows stack inside it; several rows hold two frames side by side with a 10px column gap, others hold one full-width frame.

## §3 Aside: wordmark, theme switch, intro

The wordmark sits top-left with 32px top and left padding, about 200px wide, left-aligned, with a small TM mark raised at its right end. Clicking it glides the page back to the top. The theme switch is absolutely positioned 27px from the top and 32px from the right of the aside: a 52 by 30px pill, fully rounded, hairline border, pale track, with a 24px circular knob inset 2px from the left carrying a small 14px sun icon in light theme and a moon icon in dark theme. In dark theme the knob slides to the right end of the track.

Below, the intro block has 64px top padding, 32px side padding, 16px bottom padding, and 32px gaps between its groups. First paragraph, verbatim in spirit: "Northloop is an independent product studio helping early-stage startups craft premium, investor-ready product experiences." Second paragraph: "Work in weekly sprints, or monthly for ongoing product support. Every project includes a comprehensive design system your team or AI agent can build from. Updates delivered every 2 business days." Then the two price links on their own lines, strong ink, underlined with the underline in the same ink: "Sprint - $1K / week" and "Monthly - $3K / month", each linking to a .example checkout anchor. Then an italic light-weight note: "Start with a sprint, and your $1K counts toward your first month."

The action row follows: two buttons side by side with a 10px gap. "Book a Call" is the primary button — dark ground, near-white text, 6px radius, 8px by 12px padding, centred label. "Send Email" is the secondary button — transparent ground, hairline border, muted text. Both link to .example addresses.

## §4 Testimonial slider

Pinned toward the bottom of the aside, the testimonial block is a vertical column with 16px gaps, maximum width about 520px, 32px padding on top, bottom, and right. It holds a slider of nine slides; one quote is visible at a time. Each slide contains the quote paragraph, then a footer row with the author's name and role. Fictional slides, in order:

1. "Northloop has been a great product partner for us across several projects. They far exceeded our expectations, and I would recommend them to anyone needing product help." — Mara Ellison, Co-founder, Brightpath
2. "They designed all of our app flows in about two weeks, and the final screens looked excellent. Great work, and we are really happy with what we have got." — Tomas Reed, Co-founder, Fieldnote
3. "A pleasure to work with. The first drafts look superb, they take initiative, and we have shipped their work straight to production. We keep coming back." — Priya Anand, Founder, Signalworks
4. "I almost feel bad for having zero complaints. The designs looked amazing, the quality was top-tier, and everyone on the team loved them." — Jonas Keller, Founder, Ledgerly
5. "They built our new website with scroll animations that look amazing and got us live on a tight deadline. It feels smooth on every device." — Alex Moreau, Product Lead, Mentorly
6. "Pricing is competitive for the quality of service provided. A tremendous asset to our team, and I have full confidence we will continue to collaborate." — Sofia Marin, Founder, Casaform
7. "They designed our website and logo, and the logo fits the site perfectly. They also built the branding for our second company. Stellar job." — Miguel Santos, Founder, Framehouse
8. "Precisely what I needed to scale my business. Impressive work and fast turnaround — it feels like a full-time senior designer without the full-time salary." — Hannah Cole, Founder, Skillpath
9. "They redesigned our landing pages and we are so happy with how it all turned out. The timeline section they designed is insane." — Daniel Osei, Founder, Clipdeck

Small left and right arrow controls, using simple arrow glyphs, sit at the slider's lower edge; the slider also auto-advances on its own, cycling through the nine quotes (the auto-advance interval is not recorded). Incoming quote and footer fade in while sliding horizontally; the footer follows the quote with a short stagger. Direction matters: advancing enters from the right, going back enters from the left.

## §5 Work column and frames

The work column is the page's main event: seven rows of large framed placeholder screens with 10px gaps. Each frame has a hairline border, 8px radius, surface ground, hidden overflow, and a fixed height — 628px for standard frames on desktop, taller for wide variants, shorter for square variants, and auto height with vertical padding for fit variants that show whole phone screens. Inside, the placeholder screen fills the frame, cropped and positioned per variant: zoomed-in crops for dashboard close-ups, centred compositions for widgets and icons, bottom-left anchored crops for timeline details, top-anchored crops for mobile web views, and fit compositions showing three phone screens in a row. Label each placeholder with a short caption describing a fictional product screen, for example: a music project manager list grouped by status; a collaborator chat widget; an auto repair job board with a technician schedule; a workflow automation builder; three screens of a music discovery app; a trading-signals dashboard; three screens of a voice recording app; a meal-planning app in three colour themes; a reading app on a foldable phone; three screens of a video journal app; a family stories onboarding flow; a health website hero with a vitals chart. Mix paired rows and full-width rows so the rhythm alternates. Several frames carry paired light and dark variants of the same screen; only the variant matching the current theme is shown, the other removed entirely.

Clicking any frame opens the lightbox: a fixed full-screen overlay with a near-black translucent ground and a slight backdrop blur, the chosen screen centred at up to 92 percent of viewport width and 88 percent of viewport height with an 8px radius, circular translucent previous/next buttons at the left and right edges, a circular close button at the top right, and a small centred counter at the bottom reading like "3 / 31". Arrow keys move between frames, Escape closes, clicking the backdrop closes, and a horizontal swipe on touch moves to the next or previous frame. Only frames matching the current theme are included in the lightbox sequence.

## §6 Back-to-top button

A 44 by 44px floating button, 10px radius, hairline border, surface ground, soft shadow, fixed 24px from the bottom and about 45px from the right on desktop, carrying a simple up-arrow icon. It is hidden — fully transparent, shifted 8px down, and non-interactive — until the visitor has scrolled more than 400px, then it fades and settles into place. Clicking it, or the wordmark, glides smoothly to the top; touching or scrolling during the glide cancels it.

## §7 Theme behaviour

On load the theme follows the system light/dark preference. Flipping the switch overrides it, and the override is remembered until the system preference changes, after which the site follows the system again. A theme change crossfades the whole page as a single image rather than animating element by element; the switch knob slides separately. In dark theme the ground goes near-black, strong ink becomes near-white, body text becomes muted grey, borders darken, the primary button inverts to a pale ground with dark text, and paired work frames swap to their dark variants.

## §8A Motion Table

Timings below are confirmed by rendered capture at 1440 by 900 and 390 by 844, then by measured stylesheet values, then by script constants. Anything not listed is not recorded.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Slider auto-advance or arrow click | Incoming testimonial quote and footer | Fade in while sliding horizontally from 32px offset, direction-aware; footer staggered after quote | 800ms, footer delayed 100ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Slider change | Outgoing testimonial quote and footer | Fade out while sliding to 32px offset in the travel direction | 300ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Slider change | Slide container | Opacity crossfade between slides | 500ms | ease |
| Scroll past 400px, and back | Back-to-top button | Fade in/out and settle from 8px downward offset | 250ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Theme switch click | Switch knob | Slide across the pill track, sun/moon icon swap | 250ms | cubic-bezier(0.65, 0, 0.35, 1) |
| Theme change | Whole page | Single crossfade of the full page snapshot; paired work frames swap variant | 500ms | ease |
| Hover | Primary and secondary buttons | Background and text colour shift | 200ms | ease |
| Hover | Price links | Text and underline colour shift | 200ms | ease |
| Hover | Theme switch track | Background colour shift | 200ms | ease |
| Hover | Lightbox prev/next/close buttons | Background lightens | 200ms | not recorded |
| Click back-to-top or wordmark | Page scroll | Eased glide to top, duration scaled by distance, cancelled by wheel or touch | 500ms to 1100ms | ease-in-out cubic |
| Page load | Aside, work frames | No entrance animation observed; content rests settled | not recorded | not recorded |
| Hover | Work frames | No scale, lift, or overlay observed | not recorded | not recorded |
| Lightbox open/close | Overlay and image | Appears and disappears without a recorded transition | not recorded | not recorded |
| Slider auto-advance | Testimonial slider | Cycles through nine quotes automatically; interval not recorded | not recorded | not recorded |

## Responsive

At 991px and below the split layout collapses: the page becomes a single column, the aside stops sticking, takes auto height, and stacks above the work column; the testimonial gains extra top padding; the work column loses its top padding; standard frames drop to 480px tall, wide frames to 560px, square frames to 400px, and fit frames stay auto height. At 479px and below the work column side padding tightens to 12px, standard frames drop to 360px, wide frames to 280px, square frames to 260px, fit frames gain 20px vertical padding with their inner screens widened to 140 percent and centred by a negative margin, and the back-to-top button moves to 16px from the right. At 600px and below the lightbox buttons shrink from 48px to 40px and move to 8px from the edges. At 390 by 844 the page is a single column roughly ten viewport heights long: wordmark, switch, intro, prices, buttons, testimonial, then the stacked frames. Verify the aside no longer sticks and no horizontal scrolling occurs at either width.

## What does not exist

No top navigation bar, no menu, no hero headline, no services or process section, no client logo strip, no team section, no blog, no newsletter form, no contact form, no footer, no social links, no search, no filtering of the work, no case-study pages, no popup, and no chat widget. The only interactive elements are the theme switch, the two price links, the two contact buttons, the testimonial arrows, the work frames with their lightbox, the wordmark, and the back-to-top button.

## Build

Build one self-contained page with no external requests: inline styles and script, placeholder panels instead of images, generic grotesque type stack. Structure it as a flex row containing a sticky aside and a work column; inside the aside, an intro group and a testimonial slider; inside the work column, seven rows of frames. Implement the theme with a class on the root element driven by the system preference and the switch, persisting the override only until the system preference changes. Implement the slider with direction-aware classes so incoming and outgoing lines slide the correct way, auto-advancing and responding to the arrows. Implement the lightbox as a fixed overlay collecting only the frames visible in the current theme, with keyboard, backdrop, and swipe support. Implement the back-to-top glide with a distance-scaled duration between 500ms and 1100ms, cancelled by wheel or touch. Honour reduced-motion by settling everything instantly.

## Verify

Check at 1440 by 900: the aside sticks while the work column scrolls, the testimonial sits toward the bottom of the aside, frames are 628px tall with 10px gaps, and the back-to-top button appears only after 400px of scroll. Check at 390 by 844: single column, aside not sticky, frames 360px tall, no horizontal scroll. Flip the theme switch both ways and confirm the page crossfades, the knob slides in 250ms, paired frames swap variant, and the choice survives reload but yields when the system preference changes. Advance the testimonial with both arrows and confirm direction-aware 800ms entry, 300ms exit, and the 100ms footer stagger; leave it alone and confirm it auto-advances. Open the lightbox from several frames in both themes and confirm the counter, arrow keys, Escape, backdrop click, and swipe. Confirm every link ends in .example or is an in-page anchor, no external media loads, and reduced-motion settles everything at once.
