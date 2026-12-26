---
title: Soundroom Drift — Ambient Mixer for Focus and Sleep
sourceUrl: https://noizioapp.com/
siteType: Health & Wellness
author: agot
tags: ambient sound, sleep aid, focus tool, sound mixer, wellness product
---

# Soundroom Drift — Ambient Mixer for Focus and Sleep

## Role

You are a senior front-end engineer and interaction designer building a complete, polished, single-page product site for a fictional ambient-sound application. You care about calm pacing, exact motion timing, accessible controls, and a page that itself feels like the product: quiet, layered, and unhurried. You will not use stock templates, generic gradient blobs, or placeholder lorem ipsum. Every sound name, person, review, article, price, and place in this specification is fictional and must be used as written or replaced only with equally fictional material.

## Goal

Build one long marketing page for Soundroom Drift, a fictional application that lets a visitor layer nature and room sounds — rain, surf, a hearth, distant thunder, park birds, a quiet street, and steady broadband noise — into a personal background for deep work, study, meditation, or sleep. The page must contain a working in-page mixer demonstration, not a picture of one: seven sound rows with play toggles and volume sliders, a master pause control, a day and night theme change on the mixer window, a waitlist dialog for an upcoming desktop edition, a science explainer, a phone-edition section, a benefits checklist, a one-minute video placeholder, a scrolling library of more than forty sound names, a press strip, a paged review carousel, a journal list, and a full footer. The visitor should understand the product within five seconds, be able to press play without leaving the page, and reach a download or waitlist action from every major section.

## Rules

- One page only. Navigation links scroll to sections on the same page or open the waitlist dialog; do not build separate routes.
- All copy is fictional English. Never name a real company, real application store, real city, real publication, or real person.
- Prices, if shown, are written in words, for example "nine US dollars a year", never with a currency symbol or code.
- Contact addresses use the reserved example domain, for example hello@soundroomdrift.example, and must never sit at the end of a sentence directly before a full stop; write "write to hello@soundroomdrift.example today" instead.
- Audio in the demonstration may be generated with the Web Audio API (filtered noise for rain and surf, slow amplitude swells for waves) or represented by silent state changes if audio is unavailable; the visual state must work either way. Never autoplay sound. The first press is always the visitor's.
- Video and canvas moments become clearly labelled placeholder boxes with a play triangle and a caption; do not hotlink external media.
- Every animation lists trigger, element and property, from and to values, duration, delay and stagger in milliseconds, easing, scroll behaviour, library, a free alternative, and a reduced-motion fallback. Section 8A is the contract; implement it exactly.
- Respect prefers-reduced-motion everywhere: reveals become instant, marquees stop, the breathing glow is removed, and theme changes apply without transition.
- Keyboard access is mandatory: toggles are real buttons with pressed state, sliders are native range inputs with labels, the dialog traps focus and closes with Escape, and focus rings are visible in the mint accent.
- No layout shift when sounds toggle, when the theme flips, or when review pages change. Reserve fixed heights for the mixer window and the review stage.

# Replica Specification

## §1 Palette and type

The palette is a deep teal night with two luminous accents. Use these exact values:

- Mint accent: #49eec8 — active toggles, slider fills, focus rings, check marks, the primary call to action gradient start.
- Sky accent: #52d2f0 — gradient end, secondary highlights, link hover.
- Deep teal ink: #14201e — headings and body text on light surfaces.
- Night panel: #0f2b28 — dark section background.
- Deepest night: #062826 — hero backdrop edges and dialog scrim tint.
- Forest panel: #16261f — secondary dark cards.
- Soft aqua wash: #d2fbf2 — pale section background and pill fills.
- Pale sky wash: #d4f4fc — alternate pale background.
- Teal button solid: #12b39c — solid buttons where a gradient would be too light for white text.
- Muted grey text: #333333 — secondary copy on white.
- Off-state grey: #b7bcbc — inactive sound names and icons.
- Footer wash: #f2f3f3 with border #e7eae9.
- Track grey: #dfe4e3, row-off grey #d5dad9, thumb-off grey #c3c9c8.
- Night mixer window: #1b1b1d background, #f2f2f3 active names, #6b7072 off names, #212123 footer, #303032 border, #3a3a3c tracks, #56595b thumbs.
- Error red: #b3261e — form validation only.
- Pure white #ffffff and pure black #000000 for text extremes and the star field.

The signature gradient runs from #49eec8 to #52d2f0 at roughly 100 degrees and is used for the primary button, active slider fill, the hero headline accent word, and the glow behind the mixer play button. The hero background is a layered radial composition: a mint glow upper left, a sky glow lower right, over a base that moves between #0d010c at the corners, #00252e and #0b1f30 in the middle bands, and #1b3d4f / #274655 highlights. It drifts slowly; see the motion table.

Typography: headings use "Plus Jakarta Sans" with Inter and system fallbacks; body copy uses Inter with system fallbacks. If those families are unavailable, use a humanist sans with similar proportions and keep the sizes. Scale: hero headline 40px at desktop, tightening to 34px and then 30px at smaller widths, line height 1.12, weight 700, letter spacing -0.02em. Section headings 34px desktop, 27px small. Lead paragraphs 18px, line height 1.55. Body 16px to 17px, line height 1.6. Small labels and pills 14px to 14.5px. Captions, ratings, and footer links 12.5px to 15.5px. Sound names inside the mixer 15px, weight 500. Buttons 16px, weight 600. The page column is at most 1200px wide with 24px side padding. Corner radii: pills and primary buttons 999px, cards 16px to 24px, the mixer window 22px, the phone frame 40px, small chips 8px to 12px, dialog 24px.

## §2 Header and hero mixer

The page opens on the dark hero. A slim top bar carries the wordmark "Soundroom Drift" on the left, three quiet links in the centre (Sounds, Reviews, Journal), and a pill button "Get the application" on the right. The bar is transparent over the hero and gains a translucent dark backdrop after the visitor scrolls past 80px.

Below it, a two-column hero. Left column: a small eyebrow pill reading "Ambient sound for focus, sleep, and calm", then the headline "Layer rain, surf, and hearth into your own quiet room", with the words "quiet room" in the mint-to-sky gradient. A lead paragraph follows: "Mix seven gentle soundscapes into one steady background for deep work or deep sleep. Try the mixer right here, on this page, before you install anything." Two actions sit under it: a gradient pill "Try the free edition" and a ghost pill "Join the desktop waitlist". A microline under the buttons reads "Free to start. No account needed for the demonstration."

Right column: the mixer window, a rounded rectangle 420px wide at most, white in day mode, with a header row showing the product name, a small sun and moon theme toggle, and a master pause button. Inside are seven rows. Each row has a circular toggle button with a tiny icon, the sound name, and a volume slider. The seven fictional sounds, in order, are: Autumn Rain, Hearth Crackle, Harbour Waves, Distant Thunder, Park Birds, Quiet Street, and Steady Noise. Two rows start active (Autumn Rain at seventy percent, Harbour Waves at forty-five percent) so the first press of the master button already feels like a mix. A footer strip inside the window holds a wide "Open the full mixer" link with a right arrow, and a note "Seven of forty sounds shown".

Behind the window, a sparse star field of tiny white dots at low opacity drifts almost imperceptibly, and a soft mint glow breathes behind the master play button. The whole hero background gradient pans slowly from left to right and back. Nothing in the hero moves fast; the fastest element is a 350 millisecond colour change on a sound name.

## §3 Waitlist dialog

Pressing "Join the desktop waitlist" opens a centred dialog over a darkened, slightly blurred page. The dialog is a white card, 440px wide at most, radius 24px, with a close cross in the top corner, a heading "The desktop edition is on its way", one sentence of explanation, an email field with the label "Email address", a gradient submit button "Notify me once", and a privacy line: "One message on launch day. Nothing else, ever." Submitting a valid address swaps the card content to a confirmation: a mint check circle, the heading "You are on the list", and a "Done" button. An invalid address shakes nothing; it simply outlines the field in #b3261e and shows the message "Please enter a complete email address" beneath it. Escape and a click on the scrim both close the dialog and return focus to the button that opened it.

## §4 Science explainer

A pale aqua section, background #d2fbf2 fading to white, headed "Why a steady soundscape helps you sleep". Three short paragraphs in a single 720px column explain, in plain fictional-but-plausible language, that broadband sound masks sudden noises that pull a sleeper out of light sleep, that the same masking helps concentration in daylight by covering street noise and nearby chatter, and that a familiar evening soundscape becomes a cue for winding down. To the right of the text on desktop, or below it on mobile, three stat cards stack: "40+ sounds to layer", "7 rows in the free mixer", and "0 advertisements, ever". Each card is white, radius 16px, with a mint numeral at 34px and a 14px caption. The cards reveal in sequence as they enter the viewport.

## §5 Phone edition and benefits

A dark section on #0f2b28. Left: a phone frame, radius 40px, width derived from the viewport (at most 432px, roughly thirty-nine percent of viewport width on desktop and ninety-two percent on small screens), containing a miniature version of the mixer with the same seven rows compressed, a bottom bar with play, timer, and favourites icons, and a soft reflection sheen across the glass. Right: heading "Your whole sound library, in your pocket", a paragraph about carrying more than forty nature and room sounds for relaxation, meditation, sleep, and concentration, then a two-column checklist with mint check marks: Calming anxiety, Deep sleep, Focus and concentration, Managing stress, Happiness, Mindfulness at work, Meditation, Calm children, Masking room noise, and Yoga practice. Under the checklist, two store-style buttons labelled "Download for phone" and "Download for tablet", drawn as dark pills with a small glyph and two lines of text, plus a text link "Enter the horizon collection" with an arrow for a themed sound pack. The phone frame tilts very slightly toward the pointer on desktop; on touch devices it stays flat.

## §6 Press strip and video placeholder

A white section opens with a small centred label "As featured in" and a slowly scrolling marquee of eight fictional publication names in muted grey serif and sans wordmarks: The Morning Ledger, Field Notes Weekly, The Calm Review, Northlight Magazine, The Study Journal, Harbour Post, Quiet Technology, and The Evening Edition. The strip loops seamlessly, pauses on hover, and is duplicated in the markup for the loop while remaining hidden from assistive technology on the duplicate.

Below it, a two-column block: left, a 16:9 placeholder box with rounded corners, a dark teal fill, a centred white play triangle inside a mint ring, and the caption "One-minute tour — video placeholder"; right, heading "See the mixer in one minute", a paragraph describing what the tour shows (the interface, layering two sounds, saving a mix, setting a sleep timer), and a text button "Watch the tour". Pressing play swaps the placeholder caption to "Video placeholder — playback is not part of this build" rather than navigating away.

## §7 Sound library marquee

Heading "The Soundroom library", subheading "More than forty high-end nature and room sounds to mix and layer". Two marquee rows of pills scroll in opposite directions. Each pill is a pale wash background with a tiny icon dot and a sound name. Row one: Park Birds, Blue Whale Song, Hearth Crackle, Quiet Street, Wall Clock, Frogs and Crickets, Heartbeat, Night Train, Keyboard Typing, Autumn Rain. Row two: Old Typewriter, Corner Cafe, Pink Noise, River Stream, Harbour Waves, Underground Platform, Distant Thunder, Steady Noise, Winter Wind, Rain on Canvas. Pills pause on hover and lift slightly. Under the rows, a centred gradient button "Play these sounds free online" scrolls back to the hero mixer and pulses the master button once. The marquee track is duplicated for a seamless loop; the duplicate is aria-hidden.

## §8 Reviews carousel

Heading "Loved by focused minds", with a summary line "Rated 4.5 out of 5 from 239 fictional ratings" and five star glyphs, the last one half filled. Below, a paged carousel shows three review cards at a time on desktop and one on mobile. Six fictional reviews rotate through two pages. Each card is white, radius 16px, soft shadow, with five mint stars, a bold title, three to five lines of text, and a footer naming the reviewer and the month: for example "Mara J. — March", "Tomas R. — June", "Priya S. — January", "Jonas K. — August", "Elena V. — May", and "Sam O. — October". Titles include "The only application I have ever rated", "Years of better focus", and "Best study background I have found". Dot indicators under the stage show the active page as an elongated mint pill; arrows on either side move between pages. Pages cross-fade rather than slide. Auto-advance is off; the visitor drives.

## §9 Journal and footer

Heading "Latest from the Soundroom journal". Three article rows, each with a date, a title, and a one-line summary: a piece on a thirty-day single-goal focus practice, a piece on sleeping well while travelling, and a piece on designing a quieter home office. Rows are separated by hairlines, the title darkens and an arrow slides in on hover, and the whole row is one link to a placeholder anchor.

The footer sits on #f2f3f3 with a top border of #e7eae9. Four columns: brand blurb ("Ambient sounds for focus, sleep, meditation, and calm — mix more than forty nature and room sounds on every device"), Get the application (Phone, Tablet, Desktop waitlist, Horizon collection), Explore (Sound library, Journal, Press kit), and Company (Contact, Privacy policy, Terms). A bottom row carries the copyright line for the fictional company, a "Made with care by a small remote team" note, and the contact line "Questions? Write to hello@soundroomdrift.example any time". Footer links are 14px, grey, and turn teal on hover.

## §8A Motion Table

Sources are labelled honestly. "CDP rendered" means the animation was observed starting in a real browser capture of the reference page. "CSS measured" means the timing was read from the stylesheet but the state was not triggered during capture. "JS literal" means the value lives in script. Implement every row; the label tells you how much to trust the number, not whether to build it.

| # | Element and trigger | Property, from to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Section blocks with reveal class, entering viewport (scroll) | opacity 0 to 1, translateY 42px to 0 | 750ms, delay 0, stagger 0 | cubic-bezier(0.16, 1, 0.3, 1) | CDP rendered |
| 2 | Sound name in mixer row, toggle on or off | color #b7bcbc to #2b2b2b (day) or #6b7072 to #f2f2f3 (night) | 350ms | ease | CDP rendered |
| 3 | Mixer row icon, toggle | filter greyscale and dim to full colour | 450ms | ease | CDP rendered |
| 4 | Toggle button disc, press | background-color pale to mint gradient stop | 200ms | ease | CDP rendered |
| 5 | Mixer window day to night theme flip | custom properties for window, footer, border, row, thumb, track, off, and name colours | 500ms each, simultaneous | ease | CDP rendered |
| 6 | Review page change | opacity 1 to 0 outgoing, 0 to 1 incoming | 400ms cross-fade | ease | CDP rendered |
| 7 | Review dot indicator, page change | background-color and transform scaleX 1 to 1.8 on active dot | 200ms | ease | CDP rendered |
| 8 | Sound library marquee rows, continuous | translateX 0 to -50 percent of duplicated track | 62000ms and 74000ms for the two rows, infinite | linear | CDP rendered |
| 9 | Press strip marquee, continuous | translateX 0 to -50 percent | 26000ms, infinite | linear | CSS measured |
| 10 | Master play button glow, continuous | opacity 0 to 0.55 and scale 0.55 to 1.15, pulsing | 3200ms, infinite | ease-out in stylesheet; rendered as linear in capture — use ease-out | CSS measured, rendered easing differed |
| 11 | Master play icon breathing, continuous | scale 1 to 1.06 and back | 3200ms, infinite | ease-in-out in stylesheet; rendered as linear in capture — use ease-in-out | CSS measured, rendered easing differed |
| 12 | Hero background gradient, continuous | background-position 0 percent to 100 percent and back | 18000ms, infinite | ease-in-out | CSS measured |
| 13 | Hero star field, continuous drift | background-position slow pan | 800000ms, infinite | linear | CDP rendered |
| 14 | Hero star layer fade-in on load | opacity 0 to 1 | 2000ms | ease | CDP rendered |
| 15 | Top bar entrance on load | opacity 0 to 1 | 300ms | ease | CDP rendered |
| 16 | Buttons and pills, hover | transform translateY 0 to -2px, background shift | 150ms colour, 120ms transform | ease | CSS measured |
| 17 | Slider thumb, hover and drag | transform scale 1 to 1.15, background to mint | 150ms | ease | CSS measured |
| 18 | Waitlist dialog open | opacity 0 to 1, scale 0.96 to 1, translateY 8px to 0 | 250ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS measured |
| 19 | Journal row hover | arrow opacity 0 to 1, translateX -6px to 0; title colour | 200ms | ease | CSS measured |
| 20 | Phone frame pointer tilt, desktop only | rotateX and rotateY up to 4 degrees following pointer, returning on leave | 300ms return | ease | JS literal behaviour, implement with requestAnimationFrame lerp |
| 21 | Bounce confirmation check in dialog | scale 0.6 to 1.08 to 1 | 800ms | linear keyframes with overshoot stops | CSS measured |
| 22 | Legacy fade helpers on older blocks | opacity and transform variants at 300ms, 600ms, 1000ms, 2000ms | as listed | ease | CSS measured |

Scroll behaviour: reveals fire once when fifteen percent of the block is visible, using an intersection observer; they do not replay on scroll up. Marquees run continuously regardless of scroll position but pause on hover and when off-screen. The hero gradient and star drift run only while the hero is in view. Library: plain CSS transitions and keyframes plus a small intersection-observer script; no animation library is required. Free alternative if a library is preferred: the Web Animations API via element.animate with the same timings, or GSAP core from a public CDN with ScrollTrigger for the reveals. Reduced motion: rows 1, 12, 13, 14, and 15 become instant; rows 8 and 9 stop with the first copy static; rows 10 and 11 are removed; row 5 applies instantly; row 20 is disabled; all other rows shorten to 1ms.

## Responsive

Breakpoints measured from the stylesheet: 1850px and 1600px widen the hero glow and cap the column; 901px and above is the two-column desktop layout; 900px and below stacks the hero (headline, then mixer), stacks the science cards under the text, and moves the phone frame above the benefits; 890px tightens the top bar; 640px and below reduces section padding, shows one review card per page, and makes the checklist single column; 560px and below shrinks headings to 27px and pills to 13px; 480px, 452px, and 430px progressively narrow the mixer window to ninety-two percent of viewport width and reduce slider length. The mobile capture pass at 390 by 844 did not settle on a readable headline size because the reference page was still loading media, so mobile sizes here come from the media queries and are labelled as such: hero headline 30px, section heading 27px, body 16px, mixer full width with 24px page padding, no horizontal overflow at 390px. Touch targets stay at least 44px. The marquee rows keep scrolling on mobile at the same durations; the press strip slows by using the same 26000ms loop over a shorter track.

## What does not exist

There is no account system, no checkout, no real audio file library, no working store link, no blog article page, no settings screen, no search, and no second route. The video is a placeholder box. The waitlist form stores nothing; it validates locally and shows the confirmation state. Store buttons are drawn controls that scroll to the waitlist dialog. Do not invent a pricing page, a team page, testimonials beyond the six specified, or social feeds. If a control is not described in this specification, it does not exist on the page.

## Build

Build a single self-contained page: semantic header, main, and footer; sections in the order hero mixer, science, phone edition, press and video, library, reviews, journal, footer; the dialog as a native dialog element or an equivalent focus-trapped overlay. Use CSS custom properties for the palette and for the mixer theme so the day and night flip is one class change with the 500ms property transitions from row 5. Generate demonstration audio with the Web Audio API: filtered noise buffers for rain and steady noise, slow gain swells for waves, sparse crackle impulses for the hearth; keep volumes mapped to the sliders and stop everything on master pause. If audio fails, the visual state still toggles. Reveal handling is one intersection observer adding a class; marquees are duplicated tracks translating to negative fifty percent. Fonts: load Plus Jakarta Sans and Inter from a public font service with system fallbacks, or self-host equivalents. Icons are inline SVG drawn for this build: rain cloud, flame, wave, thunder bolt, bird, street lamp, noise bars, sun, moon, play, pause, check, arrow, star. No external images are required; the phone frame, mixer, and placeholder boxes are CSS and SVG.

## Verify

Check the following before calling the build done. The mixer toggles all seven rows, sliders move the fill, master pause stops and resumes, and the theme flip animates over 500ms without layout shift. Reveals fire once at 750ms with the specified easing and are instant under reduced motion. Both library marquees loop seamlessly at 62000ms and 74000ms and pause on hover; the press strip loops at 26000ms. Review pages cross-fade at 400ms and dots stretch over 200ms. The dialog opens, validates, confirms with the 800ms check bounce, closes on Escape, and returns focus. At 390 by 844 there is no horizontal scrolling, the headline is 30px, and one review card shows per page. Keyboard-only navigation reaches every control with a visible mint focus ring. No real brand, store, city, publication, or person is named anywhere, no currency symbol or code appears, and the only email address uses the example domain mid-sentence.
