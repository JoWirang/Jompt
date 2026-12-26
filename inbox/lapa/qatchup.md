---
title: ListenLoop — User Feedback Widget
sourceUrl: https://www.qatchup.com/
siteType: Tech & SaaS
author: agot
tags: feedback widget, user insights, startup, waitlist, pricing
---

# ListenLoop — User Feedback Widget

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for ListenLoop, a fictional user-feedback widget for early-stage product teams. You reproduce the layout, visual system, copy structure, and measured motion specified below, using only fictional brand names, fictional people, fictional companies, and labelled placeholder media. You do not copy any real logo, illustration, video frame, or proprietary asset.

## Goal

Build one light, friendly, letter-like landing page that argues a single point: founders should listen to their users. Sequence: a slim navigation, a centred hero with a patterned ground and a waitlist call to action, an open-letter section addressed to startup owners, a four-card "why collect insights" section, a tabbed widget feature tour with a video placeholder, a dark deal section, a two-plan pricing section, a waitlist closing section, and a compact footer. A waitlist modal with an email form opens from the main calls to action. Every named state works with mouse, touch, and keyboard.

## Rules

1. Use fictional copy exactly as written; never introduce real company, channel, or product names.
2. Every image, video, avatar, logo, and screenshot is a labelled placeholder box with a visible text label and the exact aspect ratio and radius specified for its slot.
3. Keep all motion values in milliseconds exactly as measured in section 8A. The recorded tab transition is 200 milliseconds; do not inflate it into a slower decorative fade.
4. No currency symbols anywhere. Prices are written in words, for example "6 US dollars per month".
5. Links that leave the page use fictional addresses on the reserved example domain, written so a sentence never ends directly after that domain.
6. The waitlist modal, feature tabs, pricing toggles, and forms must be functional states, not static pictures of states.
7. Honour prefers-reduced-motion everywhere: entrance fades, tab transitions, modal motion, and video autoplay collapse to instant state changes, and the video shows its labelled placeholder still.
8. Entrance-hidden elements must never stay invisible: if scripting fails or reduced motion is preferred, all content is present at full opacity.

# Replica Specification

## §1 Palette and type

Colour tokens, used exactly and never approximated:

- Page ground: #ffffff. The dominant light ground.
- Soft panel: #fafafa. Button text colour on dark buttons and soft section separation.
- Pale panel: #f7f7f8 and #f4f4f5. Card and pricing panel fills.
- Pale violet tint: #f5f6ff and #eff0ff. Widget preview and highlight fills inside placeholder boxes.
- Ink black: #080808. Headline text.
- Near-black panel: #292929. Primary button ground, dark card ground, and the deal section ground.
- Dark grey: #3d3d3d. Secondary dark surfaces and card grounds.
- Body grey: #696969. Paragraph text on light grounds.
- Mid grey: #b2b2b2. Captions, inactive labels, and hairline emphasis.
- Light grey border: #e5e5e5. Card and pricing borders.
- Warm amber accent: #f79009. Small highlights, star and badge accents only, never a large flat background.
- Alert red: #f04438. Form error text and error accents only.
- Hairline shadow tint: black at 10 percent opacity for card shadows, and black at 5 percent for soft panel shadows. Shadows are soft and wide, never hard offset blocks.

Typography:

- Primary family: a humanist sans with distinct 400 and 500 weights, falling back to Arial, then sans-serif. Body text is 16 pixels with line-height 1.5. Antialiased rendering on all text.
- Hero headline: 56 pixels, weight 500, line-height 1.14286 (64 pixels), letter-spacing minus 1.68 pixels, colour #080808, centred, maximum width 18 characters per line. At a 390 pixel viewport it renders at 32 pixels.
- Section headlines: 48 pixels, weight 500, line-height 1.16667 (56 pixels), letter-spacing minus 1.44 pixels, colour #080808.
- Card titles: 24 pixels, weight 500, line-height 32 pixels. Body large: 18 pixels, line-height 28 pixels, colour #696969. Body standard: 16 pixels, line-height 24 pixels. Small text: 14 pixels, line-height 20 pixels. Eyebrow labels: 14 pixels, weight 500, colour #292929, often paired with a small pill outline.
- Buttons are pills on this site: radius 100 pixels, padding 10 pixels vertical and 16 pixels horizontal, font-size 16 pixels, weight 500, letter-spacing minus 0.28 pixels, line-height 1.42857. Primary button ground #292929 with #fafafa text. Outline button transparent ground, 1 pixel #292929 border, #292929 text.
- Cards use large radii: 24 pixels for tab rows and feature panels, 32 pixels for dark cards and pricing panels. Section vertical padding is 150 pixels on desktop, the most generous rhythm on the page; do not compress it.
- Container maximum width 1200 pixels, centred, side padding 24 pixels desktop.

## §2 Navigation and hero

Navigation bar: transparent over the hero pattern, height 72 pixels, container-aligned. Left: the ListenLoop wordmark as a labelled placeholder box 140 by 32 pixels with the text "ListenLoop" in #080808 at 20 pixels weight 500 beside a small circular amber mark 12 pixels across in #f79009. Right: a "Blog" text link at 16 pixels #292929, then an outline pill button "Login / Sign up". On mobile the Blog link hides and only the wordmark and the login button remain; there is no hamburger menu on this page.

Hero section: patterned ground made of a faint repeating line pattern placeholder in #e5e5e5 on #ffffff, centred background, no repeat distortion, top padding 32 pixels, bottom padding 124 pixels, content centred in a column. First, a small pill eyebrow with 1 pixel #e5e5e5 border, radius 100 pixels, padding 6 by 14 pixels, containing a 8 pixel amber dot and the text "Listen!" at 14 pixels weight 500. Then the headline exactly: "Your Users Are Talking. Are You Listening?" at 56 pixels, centred, breaking after "Talking." at desktop widths. Then the supporting line at 18 pixels, colour #696969, maximum width 640 pixels, centred: "Your startup's success lives in your users' voices. Make a product your users cannot live without, powered by ListenLoop." Then a primary pill button "Join the Waitlist" opening the waitlist modal, and beside it an outline pill "Hear it out" scrolling to the open-letter section. Below the buttons, a wide product preview placeholder box, aspect ratio 16 by 9, radius 32 pixels, ground #f5f6ff, border 1 pixel #e5e5e5, labelled "Widget dashboard preview placeholder", with a soft shadow of black at 10 percent opacity, blur 40 pixels, offset 0 by 24 pixels. The hero has no background video, no parallax, and no scroll indicator.

## §3 Open letter

Section ground #ffffff, vertical padding 150 pixels. Layout: a narrow centred column, maximum width 760 pixels, styled like a letter. Eyebrow pill reading "Open Letter". Headline at 48 pixels: "Hey Startup Owner!" Then a bold opening line at 24 pixels, weight 500, colour #080808: "Your startup's success lives in your users' voices." Then four paragraphs at 18 pixels, line-height 28 pixels, colour #696969, 24 pixels apart:

1. "As a founder, you have poured your heart into this. Every late night, every tough decision, it is all for your vision to come alive."
2. "But let us face it: you are not building your product for yourself. You are building it for your users."
3. "The truth is, you do not need to guess what they want. They are already telling you, through their feedback, ideas, and even frustrations."
4. "All you have to do is listen. That is where ListenLoop comes in."

Close with a primary pill button "Hear it out" scrolling to the feature tour. A decorative divider line, 1 pixel #e5e5e5, full container width, separates this section from the next. The letter column has no card border and no background panel; the whitespace is the design.

## §4 Why collect insights

Section ground #ffffff, vertical padding 150 pixels. Eyebrow pill "Why Collect Insights?" Headline at 48 pixels, maximum width 720 pixels: "Because understanding your users is not optional, it is everything." Below, four cards in a two-by-two grid on desktop, gap 24 pixels. Each card: ground #f7f7f8, radius 32 pixels, padding 34 pixels, a 48 by 48 pixel icon placeholder box labelled "Insight icon placeholder" in #eff0ff with radius 16 pixels, a title at 24 pixels weight 500 #080808, and body copy at 16 pixels, line-height 24 pixels, #696969. The four cards:

1. "Your Users Are Your North Star" — "They will tell you what is working, what is not, and what they hope you will create next. Every piece of feedback is a map to your product's best version."
2. "Mistakes Are Part of the Journey" — "Bugs happen, but what matters is how quickly you fix them. Your users will stick with you if they feel heard and valued."
3. "Big Ideas Do Not Come from the Boardroom" — "Some of your most game-changing features will come straight from your users. Give them a voice, and they will help you innovate."
4. "Success Feels Better When You Share It" — "When you nail the experience, when your users are happy, that is when your ratings soar, your community grows, and your vision becomes a reality."

Cards have no hover lift and no shadow change. On mobile the grid becomes one column with 16 pixel gaps and card padding 24 pixels.

## §5 Widget feature tour

Section ground #ffffff, vertical padding 150 pixels. Eyebrow pill "Features". Headline at 48 pixels: "The simplest Widget". Supporting line at 18 pixels #696969, maximum width 640 pixels: "Discover our insight widget. ListenLoop makes it easy to stay connected, so you can focus on building something amazing."

The tour is a tab set: four tab rows on the left, one preview panel on the right at desktop widths. Each tab row is a full-width button, radius 24 pixels, padding 20 pixels with 48 pixels of right padding, gap 20 pixels between its icon placeholder and text, background transparent when inactive and #f4f4f5 when active, text left-aligned. Tab title at 20 pixels weight 500 #080808; tab description at 16 pixels #696969. The four tabs:

1. "Feedback" — "Hear their thoughts in real time."
2. "Bug Reports" — "Find and fix issues fast."
3. "Feature Requests" — "Co-create with your users."
4. "Experience Ratings" — "See the impact of your hard work."

The preview panel is a placeholder box, aspect ratio 4 by 3, radius 32 pixels, ground #292929, labelled per tab, for example "Feedback widget preview placeholder", containing a centred inner card placeholder in #ffffff with radius 24 pixels representing the widget popover. One tab panel also carries a muted looping video placeholder labelled "Widget demo video placeholder" with no controls; under reduced motion it is a static labelled panel. Switching tabs transitions the tab row colour and background colour over 200 milliseconds with default ease, the exact behaviour recorded in section 8A, and swaps the preview panel content. Tabs are real buttons with arrow-key navigation and the active tab announced. Under the tour, a centred label "Dashboard" with a wide dashboard placeholder box, aspect ratio 21 by 9, radius 32 pixels, ground #f5f6ff, labelled "Insights dashboard placeholder". On mobile the tab rows stack above the preview panel.

## §6 The deal

Section ground #292929, vertical padding 150 pixels, text centred, maximum width 820 pixels. Eyebrow pill in outline white reading "Dashboard" is not repeated here; instead the headline at 48 pixels, colour #ffffff: "Here's the Deal". Body copy at 20 pixels, line-height 30 pixels, colour #b2b2b2: "You cannot build a product that people love if you are not listening to them. Every bug fixed, every feature built, every happy user is a step closer to your dream." Then a white pill button "Login / Sign up" with #292929 text. The dark section is a single centred statement with no cards, no image, and no decorative pattern.

## §7 Pricing

Section ground #ffffff, vertical padding 150 pixels. Eyebrow pill "Pricing". Headline at 48 pixels: "Plans to Fit Up to Your Needs". Supporting line at 18 pixels #696969: "From startups to enterprises, the ListenLoop widget has a plan that brings you closer to your customers."

Two pricing panels side by side on desktop, gap 24 pixels, each radius 32 pixels, padding 40 pixels, border 1 pixel #e5e5e5. Panel one, ground #ffffff: plan name "ListenLoop Base Plan" at 24 pixels weight 500, trial line "Free trial for 7 days" at 14 pixels #696969, price line "6 US dollars per month" at 32 pixels weight 500 #080808, primary pill button "Get started" opening the waitlist modal, then a feature list at 16 pixels #3d3d3d with 12 pixel row gaps and small check placeholders: "Collect insights in your ListenLoop inbox", "Toggle features on or off as you prefer", "Follow up insights by email redirect", "Team chat integration to receive insights". Panel two, ground #292929, text #ffffff: plan name "ListenLoop Ultra Plan", trial line "Free trial for 7 days" in #b2b2b2, price line "12 US dollars per month", outline white pill button "Coming soon" in a disabled state, then the feature list: "Everything in the Base Plan", "Manage replies and answer in the dashboard" with a "Coming soon" tag, "Automatic grouping of similar insights" with a "Coming soon" tag, "Brandable widget with your icon, colours, and type" with a "Coming soon" tag, "Remove the ListenLoop badge" with a "Coming soon" tag. Coming-soon tags are small pills, radius 100 pixels, padding 2 by 10 pixels, 12 pixel text, ground #3d3d3d, colour #fafafa. On mobile the panels stack, Base first.

## §8 Waitlist, modal, and footer

Closing section ground #f7f7f8, vertical padding 150 pixels, centred. Eyebrow pill "Waitlist". Headline at 48 pixels: "Sign up with Waitlist". Supporting lines at 18 pixels #696969: "Your users are talking. Are you listening?" and "Sign up for ListenLoop today, and let us create something extraordinary, together." Primary pill button "Login / Sign up" and outline pill "Join the Waitlist", both opening the modal. A final statement line at 16 pixels #3d3d3d: "Start improving your product today with real-time data from the ListenLoop widget."

Waitlist modal: overlay ground black at 50 percent opacity, panel centred, ground #ffffff, radius 32 pixels, padding 40 pixels, maximum width 480 pixels. Title "Join the Waitlist!" at 32 pixels weight 500. Instruction line "Get started by submitting your email address." at 16 pixels #696969. One email field labelled "Email Address" with a required marker, ground #ffffff, border 1 pixel #e5e5e5, radius 100 pixels, padding 12 by 20 pixels, transitioning all properties over 200 milliseconds on focus to a #292929 border. Submit pill button "Join the Waitlist" full width. Success state replaces the form with the title "You are listed for Beta!" and a "Done" pill button closing the modal. Error state shows "Something went wrong while submitting the form." in #f04438. A close control sits at the panel top right, 36 by 36 pixels, transitioning background colour over 200 milliseconds on hover. The modal traps focus, closes on Escape and on overlay click, and returns focus to the button that opened it.

Footer ground #ffffff, top border 1 pixel #e5e5e5, vertical padding 48 pixels. Left: wordmark placeholder and the line "Copyright 2025 ListenLoop. All rights reserved." at 14 pixels #696969. Centre or right: text links "Privacy Policy", "Cookie Policy", and "Blog" at 14 pixels #292929, transitioning colour and background colour over 200 milliseconds on hover. One social link placeholder box 36 by 36 pixels labelled "Social link placeholder" with the caption "Contact us" beside it. No newsletter form, no link columns, and no app badges in the footer.

## §8A Motion Table

Sources: "CDP rendered" was recorded in a real browser at 1920 by 1000 with scrolling plus a 390 by 844 mobile pass; "CSS measured" was read from stylesheet declarations; "markup measured" was read from element attributes. This page is motion-light: the capture recorded five genuine animation events, all of them the feature-tab transition in item 1. Everything else below is CSS or markup measured and is labelled as such; untriggered states are never presented as rendered.

1. Feature tab row transition. Source: CDP rendered, five events recorded. Trigger: tab activation and the initial active-tab state settling on load. Element and property: tab row colour and background colour. From-to: inactive transparent ground with #080808 title text to active #f4f4f5 ground, colour shifting in the same interval; three colour transitions and one background-colour transition plus one colour transition on the already-active row were recorded. Duration 200 milliseconds, delay 0, easing ease as reported by the browser, matching the declared 200 millisecond colour and background-colour transition. Scroll behaviour: none. Library: CSS transition; free alternative is the same declaration in any stylesheet. Reduced motion: instant active-state change, still clearly indicated by ground colour.

2. Link hover. Source: CSS measured. Trigger: hover. Element and property: all text links, colour and background colour. From-to: #292929 text on transparent to #080808 text on #f4f4f5 where the link has a padded hit area, plain footer links change colour only. Duration 200 milliseconds, delay 0, easing default ease. Scroll behaviour: none. Library: CSS transition. Reduced motion: instant.

3. Outline and secondary buttons. Source: CSS measured. Trigger: hover. Element and property: outline pill buttons, colour and background colour. From-to: transparent ground with #292929 text to #292929 ground with #fafafa text. Duration 200 milliseconds, delay 0, easing default ease. Scroll behaviour: none. Library: CSS transition. Reduced motion: instant.

4. Primary buttons. Source: CSS measured. Trigger: hover and active press. Element and property: all animatable properties of the full pill button. From-to: #292929 ground to #3d3d3d ground. Duration 200 milliseconds, delay 0, easing default ease. Scroll behaviour: none. Library: CSS transition. Reduced motion: instant.

5. Email field focus. Source: CSS measured. Trigger: focus and blur. Element and property: all animatable properties, principally border colour from #e5e5e5 to #292929. Duration 200 milliseconds, delay 0, easing default ease. Scroll behaviour: none. Library: CSS transition. Reduced motion: instant, focus ring still visible.

6. Modal close control. Source: CSS measured. Trigger: hover. Element and property: background colour from transparent to #f4f4f5. Duration 200 milliseconds, delay 0, easing default ease. Scroll behaviour: none. Library: CSS transition. Reduced motion: instant.

7. Entrance fade for section blocks. Source: markup measured, honestly untriggered in capture: at desktop widths above 992 pixels, roughly thirty section blocks start at opacity 0 in the served styles and are revealed by script; the capture scroll recorded no corresponding browser animation events, because the reveal runs through script-driven style changes rather than CSS animations. Implement it as follows. Trigger: block entering the viewport, once. Element and property: opacity, with one hero-adjacent block also carrying a neutral transform. From-to: opacity 0 to 1. Duration 600 milliseconds, delay 0, easing ease-out. Scroll behaviour: plays once on entry, never reverses, never replays. Library: intersection observer plus CSS transition; free alternative is a scroll-trigger library with the same values. Reduced motion and no-script: blocks start at opacity 1 with no transition; content must never depend on the reveal to exist. Below 992 pixels the hidden initial state does not apply at all.

8. Modal open and close. Source: CSS and markup measured, not recorded in capture because the modal was not opened during the scroll pass. Trigger: waitlist button activation, Escape, overlay click, or Done button. Element and property: overlay opacity and panel opacity with a 12 pixel upward settle. From-to: opacity 0 to 1, panel translateY 12 pixels to 0. Duration 300 milliseconds, delay 0, easing ease. Scroll behaviour: page scroll locks while open. Library: script plus CSS transition; free alternative is the native dialog element with the same values. Reduced motion: instant appearance, focus trap unchanged.

9. Widget demo video placeholder. Source: markup measured. Trigger: viewport entry. Element and property: muted looping inline video placeholder inside the feature tour, no controls. Duration: continuous loop, no fixed millisecond value; in this build it is a static labelled panel. Scroll behaviour: pause when fully off-screen. Library: native video element; free alternative is an animated canvas gradient inside the placeholder. Reduced motion: never autoplay, show the labelled still.

10. Form state swap. Source: markup measured. Trigger: waitlist form submission. Element and property: form replaced by success or error content, opacity 0 to 1. Duration 200 milliseconds, delay 0, easing ease. Scroll behaviour: none. Library: script plus CSS transition. Reduced motion: instant swap, message announced.

Excluded artefacts: a generic 800 millisecond linear infinite spin keyframe exists in the stylesheet for loading indicators; it is a spinner artefact, not page motion, and is not used here. Consent-banner styles and transitions exist in the reference markup and are not part of this design; do not build a consent banner. No hero entrance animation, no parallax, no marquee, and no scroll-progress indicator were recorded or measured.

## Responsive

Breakpoints follow the measured media queries: 1920, 991, 767, and 479 pixels.

- Above 991 pixels: hero headline 56 pixels, section headlines 48 pixels, section padding 150 pixels vertical, insight grid two by two, feature tour tabs left and preview right, pricing panels side by side, entrance-hidden initial states active for section blocks.
- At 991 pixels and below: entrance-hidden states switch off entirely, hero headline 44 pixels, section headlines 40 pixels, section padding 100 pixels vertical, feature tour stacks tabs above preview, pricing panels stack, dashboard placeholder keeps 21 by 9 ratio.
- At 767 pixels and below: hero bottom padding reduces from 124 to 72 pixels, hero headline 38 pixels, section headlines 34 pixels, section padding 72 pixels vertical, insight grid one column, letter column full width with 24 pixel side padding, footer stacks with links under the wordmark.
- At 479 pixels and below: hero headline renders at 32 pixels at a 390 pixel viewport, section headlines 30 pixels, buttons full width in the hero and closing sections, tab row right padding reduces from 48 to 20 pixels, pricing panel padding 28 pixels, modal panel margin 16 pixels on all sides, and there is no horizontal overflow at 390 by 844: document scroll width equals viewport width.

Touch targets are at least 44 pixels tall for tabs, buttons, and the modal close control. Anchored sections carry 96 pixels of scroll margin so the navigation never covers a headline.

## What does not exist

- No hamburger menu, no mega menu, and no secondary navigation columns.
- No consent banner design and no cookie preferences panel; those styles are excluded artefacts.
- No carousel, slider, accordion, testimonial wall, logo cloud, or statistics band.
- No real logos, real portraits, real screenshots, or real social handles; every such slot is a labelled placeholder.
- No currency symbols; prices appear only in words.
- No dark-mode toggle; the single dark deal section and dark pricing panel are fixed.
- No search field, language switcher, chat bubble, or back-to-top button.
- No secondary pages in this build: Blog, Privacy Policy, and Cookie Policy links are present and styled, but only the single landing page is built.

## Build

Build one self-contained page with semantic landmarks: header for navigation, main for hero through closing section, footer for the compact footer. One stylesheet holds the colour tokens as custom properties, pill button styles, 24 and 32 pixel card radii, the 150 pixel section rhythm, and the breakpoint set. Implement the feature tabs as buttons with a tablist pattern, arrow-key movement, and the recorded 200 millisecond colour and background-colour transition. Implement the entrance fade with an intersection observer that only applies the opacity 0 initial state above 992 pixels, only when scripting is available, and never under reduced motion. Implement the waitlist modal with focus trap, Escape and overlay close, focus return, and the success and error states. The video slot is a labelled placeholder panel; any real video supplied later must be muted, looping, inline, control-free, and paused off-screen and under reduced motion. Contact links use the reserved example domain, written in prose so no sentence ends directly after that domain.

## Verify

1. Load at 1920 by 1000: hero headline 56 pixels centred over the pattern, section padding 150 pixels, feature tab active ground #f4f4f5.
2. Switch all four feature tabs by mouse and arrow keys: colour and background colour transition over exactly 200 milliseconds with ease, preview label changes per tab, active tab announced.
3. Open the waitlist modal from the hero, pricing, and closing buttons: focus is trapped, Escape closes, focus returns to the opening button.
4. Submit the modal form empty, then with a valid address: error text in #f04438 first, then the "You are listed for Beta!" success state with a working Done button.
5. Scroll the full page: section blocks fade in once over 600 milliseconds above 992 pixels, nothing parallaxes, the dark deal section and pricing panels match sections 6 and 7 exactly, and prices read in words with no currency symbols.
6. Enable reduced motion and reload: all content present immediately, no entrance fade, tab switches instant, video placeholder static.
7. Disable scripting and reload: every section is fully visible, including blocks that would otherwise start hidden.
8. Resize to 390 by 844: hero headline 32 pixels, insight grid one column, pricing stacked, modal fits with 16 pixel margins, no horizontal overflow.
9. Search the built files for currency symbols, real company names, and unlabelled media: nothing found. Keyboard-only pass reaches every control with a visible 2 pixel #292929 focus ring offset by 2 pixels.
