---
title: Kitepay — Send Money by Chat
sourceUrl: https://owo.app/
siteType: Finance
author: agot
tags: finance, chat payments, bill pay, bold typography, cream and orange
---

# Kitepay — Send Money by Chat

## Role

You are a front-end developer rebuilding a single marketing homepage as a faithful static replica from this specification alone. You do not redesign, improve, modernise, or add anything that is not described here. Every brand, product name, person, place, bank label, price, and line of copy in this prompt is a fictional stand-in written for the replica. Media are labelled placeholder boxes, never real photographs, logos, screenshots, or hotlinked assets. Motion is built only where the motion table gives a measured or rendered value; everything else renders settled and inert. Evidence note, stated honestly: no live interactive browser session was available while this specification was prepared, so states that could not be triggered are labelled as measured from served code rather than observed, and nothing untriggered is presented as seen.

## Goal

Rebuild the Kitepay homepage: a cream, poster-like finance page with very large dark-brown display type, orange and red accents, a fixed-feeling top navigation, a hero about sending money inside a messaging app, a repeating bank-compatibility strip, four large feature panels covering instant transfers, airtime and data, bill payment, and scheduled payments, a scan-to-start panel, a security panel with three lock methods, a four-step getting-started sequence, a frequently asked questions accordion list, and a closing call-to-action footer. The page should feel loud, warm, and playful rather than like a conventional bank site: oversized stacked headlines, short punchy phrases broken across lines, sticker-like placeholder panels for chat screens, and generous cream space between saturated colour blocks.

## Rules

- Build only what this prompt describes. Do not add a working account, a real payment flow, a login, a checkout, a chat widget, a cookie banner, or a newsletter form.
- All names are fictional: the product is Kitepay, the messaging app is referred to only as "your chat app", the handle is a Kitetag, and partner banks are generic labelled placeholders such as Bank One and Bank Two. Never name a real bank, regulator, country, company, or messaging platform.
- Amounts, if shown at all, are written in words, for example "five hundred in local currency units" rather than with any symbol or code. The preferred build shows no amounts at all, because the observed page sells speed and ease rather than prices.
- Emails and links use a reserved example domain only, written mid-sentence, for example write to hello@kitepay.example for help with the replica, and never as a real destination.
- Use only the hex colours listed in section 1 for structural elements. Placeholder artwork may use flat tints from that same palette.
- Describe type by character only: a heavy rounded display sans for headlines, a plain humanist sans for body copy, and a neutral sans for small labels. Never load a named font file in the build.
- Every image, phone screen, code square, bank logo, portrait, and icon is a labelled placeholder box with descriptive text inside it.
- Motion follows section 8A exactly, including its source labels. Do not invent durations, easings, staggers, or scroll effects that the table does not give.
- Respect reduced-motion preferences: where the table gives a fallback, implement it; where it says the source had no reduced-motion block, still provide the stated safe fallback in the replica.
- The page is one long scrolling homepage. Navigation items scroll to sections or sit inert; they never leave the page.

# Replica Specification

## §1 Palette and type

### Palette

Measured structural colours, each written with its hash mark:

- Cream page ground #FFF8DC — the dominant background of the hero, feature sequence, questions area, and footer approach.
- Near-black brown ink #190200 — headline and body text on cream, and the darkest panel colour.
- Deep brick red #7A1A17 — secondary display text, panel edges, and dark accent blocks.
- Signal red-orange #BF2800 — primary accent for calls to action, markers, and emphasis words.
- Bright orange #FF8000 — sticker panels, badges, and highlight shapes.
- Burnt amber #994D00 — the expanding circular wash behind a closing question row and warm shadow tones.
- Pale sky wash #E5F2FF — one cool feature panel background.
- Soft pink wash #FFC4EE — one playful feature panel background.
- Pale green wash #F3FFE5 — one fresh feature panel background.
- Warm sand #FFE6CC — soft card fills on cream.
- Peach tint #FFC3B2 and pale peach #FFEBE5 — secondary card fills and hover washes.
- Blush tint #FFF2FB — the lightest pink card fill.
- Neutral card grey #F2F2F2, mid grey text #737373, dark grey #4D4D4D, hairline grey #CBCBCB, and soft grey #606060 — question cards, captions, and dividers.
- Deep olive #24370F and chartreuse #E5DC23 — a dark green panel pairing and its electric highlight.
- Hot red #FF3600, flame #F05100, coral #FF8666, and golden yellow #FCBB00 — small sticker, arrow, and badge accents.
- Muted taupe #B3AE9A — quiet captions and the compatibility strip text on cream.

The overall feeling is warm cream paper with brown-black poster type, interrupted by saturated orange, red, pink, sky, and green panels. No gradients are needed for structural elements; flat colour blocks and hard shadows carry the design. One measured decorative gradient runs from a hot pink into transparency and another from a bright yellow into transparency at panel edges; reproduce those two edge glows as soft fades using palette-adjacent tints, or omit them if the build keeps strictly to flat blocks, and say so in a code comment.

### Type

- Display headlines: a heavy, tight, rounded grotesque sans, set in stacked short lines with very tight line height, sentence case mixed with occasional all-capital kickers. Hero lines are the largest text on the page; on a narrow phone-width viewport the main heading still measures about 56px, so headlines stay poster-sized rather than shrinking to body scale.
- Section headlines: the same display sans at roughly half to two thirds of hero size, still stacked and tight.
- Body copy: a plain humanist sans at 16px to 18px with comfortable line height, short sentences, and no long paragraphs anywhere on the page.
- Labels and kickers: a neutral sans at 12px to 14px, often all capitals with slight letter spacing, for example the compatibility strip and the scroll cue.
- Buttons: semibold neutral sans at about 16px, sentence case, inside pill or softly rounded rectangles.
- Numbers in the getting-started sequence use the display sans at large size so the steps read as posters rather than a list.

### Shape and spacing

- Cards and panels use generous corner radii, roughly 20px to 32px on large panels and 5px on the small outlined question chips measured in rendered capture.
- Hard offset shadows, a few pixels down and to the side in translucent brown or grey, give stickers and cards a printed feel. One measured inset shadow pair gives a pressed-paper effect on a feature card.
- Sections are separated by large cream gaps; content sits in a centred column with wide side margins on desktop and narrow margins on phones.
- Placeholder phone screens are tall rounded rectangles with a notch-like label at the top and chat-bubble placeholder bars inside.

## §2 Top navigation

A slim navigation bar sits at the top of the cream page, transparent over the hero ground, with dark-brown text.

- Left: the wordmark "Kitepay" in the heavy display sans, dark brown, with a small orange kite-shaped placeholder mark before it.
- Centre or right, in order: "Features", "Security", "Getting started", "Questions", and "Journal". Each is a plain text link in semibold neutral sans.
- Far right: a filled pill button reading "Try it out" in cream text on signal red-orange #BF2800, or dark brown on bright orange #FF8000; keep one consistent pairing across the page.
- On narrow screens the links collapse behind a simple menu button labelled "Menu"; the exact open-menu layout was not triggered in capture, so build a plain stacked list of the same five links plus the same call to action, and treat that layout as a disclosed stand-in.
- Hovering a link or button animates colour, border colour, opacity, and a slight transform over 150ms as recorded in the motion table; no underline sweep or background slide is built.

## §3 Hero

The hero fills the first viewport on cream #FFF8DC.

- A small kicker above the headline reads "Tap here to" in display type, leading into the main stacked headline: "Start making money moves in your chat app". Break the headline across four or five short lines, left aligned, in near-black brown #190200, with one word or phrase picked out in signal red-orange #BF2800.
- To the right, or below on narrow screens, a tall placeholder phone panel labelled "Chat screen placeholder — a payment conversation with bubbles, a tick mark, and a sent confirmation" sits at a slight tilt with a hard offset shadow. Smaller sticker placeholders orbit it: one labelled "Sent", one labelled "Bill paid", and one labelled "Airtime topped up", in orange, pink, and sky tints.
- Beneath the headline, a compatibility strip reads "Works with your favourite banks" in all-capital label type, followed by a row of six generic bank placeholder boxes labelled Bank One through Bank Six in muted taupe and grey. No real bank names or logos appear.
- A small "Scroll" cue with a downward arrow placeholder sits at the bottom edge of the hero.
- The hero copy is short and confident. No paragraph longer than two lines appears; the selling point is that payments happen inside a conversation the reader already uses every day.

## §4 Feature sequence

Four large feature panels follow, each a saturated colour block with a stacked display headline, one short supporting line, and a placeholder chat or phone panel. Alternate the text and artwork sides on desktop; stack them on phones. Each panel repeats the small compatibility strip line "Works with your favourite banks" with the generic bank placeholders, because the observed page repeats that reassurance after every feature.

1. Instant transfers, on pale sky wash #E5F2FF: headline "Send money instantly by text, image, or voice". Supporting line: "Type it, snap it, or say it — the payment follows the conversation." Placeholder labelled "Chat placeholder — three ways to start a transfer".
2. Airtime and data, on soft pink wash #FFC4EE: headline "Buy airtime and data super fast". Supporting line: "Top up your own line or a friend's line without leaving the chat." Placeholder labelled "Top-up placeholder — a short menu of bundles described in words".
3. Bill payment, on pale green wash #F3FFE5: headline "Pay electricity and television bills by chat". Supporting line: "Meter numbers, subscriptions, and due dates handled in one thread." Placeholder labelled "Bill placeholder — a receipt card with a paid stamp".
4. Scheduled payments, on warm sand #FFE6CC: headline "Schedule payments monthly or daily to anyone". Supporting line: "Rent, allowance, or a standing gift, sent on the rhythm you choose." Placeholder labelled "Calendar placeholder — repeating payment markers".

Each panel headline breaks across lines with a full stop or a single emphasised word set apart, echoing the observed poster rhythm without copying any real wording. Panels have large radii and sit inside the cream column with gaps between them, so the page reads as a stack of coloured posters.

## §5 Scan to start

A dark panel in near-black brown #190200 with cream text interrupts the pastel sequence.

- Headline, stacked: "Scan to start paying bills, sending money, and buying airtime as easy as you chat".
- A large square placeholder labelled "Code square placeholder — scan target graphic" sits beside the headline, with a caption reading "Point your camera here in the real product; this replica shows a placeholder only".
- A pill button reading "Start in your chat app" in dark text on bright orange #FF8000.
- A short reassurance line: "No new app to learn. If you can chat, you can pay."

## §6 Security

A cream section with a stacked headline: "Lock in and secure your Kitepay with" followed by three lock-method cards.

1. "Kitepay passcode" — "A short code only you know, asked before money moves."
2. "Chat app passkey" — "Confirm with the passkey already on your device."
3. "Biometric chat lock" — "Face or fingerprint unlock keeps the thread private."

Each card is a soft tint panel with a simple lock placeholder icon, the method name in display type, and the one-line explanation. Below the cards, a wide statement line reads "Send money like you chat, with Kitepay" in the largest section type, centred, as a poster break before the steps. No security claim names a real standard, regulator, or certification; the copy stays generic and fictional.

## §7 Getting started

A section headed by the all-capital kicker "How to get started" and a stacked headline "Four steps and you are paying".

Four numbered step cards in a row on desktop, stacked on phones, each with a huge display numeral, a short title, and one line:

1. "Scan" — "Open the code square with your phone camera."
2. "Create your account in chat" — "Register with the phone number tied to your identity document."
3. "Link your bank account" — "Connect the account your payments should come from."
4. "Choose your Kitetag" — "Pick a short handle, written with an at sign, that friends can pay instead of an account number. Pick something memorable."

A fifth confirmation strip reads "Verify your identity" with a tick placeholder, presented as the finishing check rather than a numbered step. A closing line in display type reads "Start paying as easy as you chat — all in your chat app".

## §8 Questions

A cream section with the stacked headline "Frequently asked questions" and the supporting line "Get your answers here".

- A friendly placeholder panel labelled "Support chat placeholder — a greeting bubble and a questions list" sits beside the list on desktop.
- Eight question rows, each an outlined chip or card with 5px radius, the question in medium neutral sans, and a plus or chevron placeholder at the right edge:
  1. "How does Kitepay work?"
  2. "Is it safe to use Kitepay inside my chat app?"
  3. "Can my chat app see or use my payment data?"
  4. "How do I know my money is going to the right person?"
  5. "Can I trust Kitepay with my account number?"
  6. "What happens if I send money to the wrong account, handle, or beneficiary?"
  7. "Are there any fees for using Kitepay?"
  8. "Can I earn rewards using Kitepay?"
- Answers are not shown expanded in the settled replica; each row is inert or expands to a one-sentence fictional answer written in the same reassuring tone. If answers are built, keep them generic: confirm the recipient name before sending, fees described in words only, rewards described without amounts.
- Closing a question row plays the measured circular wash animation described in the motion table; opening a row plays the measured zoom-in. If the build keeps rows inert, render them settled and note the omission beside the table values.

## §9 Closing call to action and footer

A final poster panel, deep brick red #7A1A17 or signal red-orange #BF2800, with cream stacked type: "Pay bills as easy as you chat". Supporting line: "A rewarding way to make payments in your chat app — bank transfers, bill payment, and more, all described here without prices." A generic trust line reads "Built to work with licensed partner banks" without naming any institution or authority. A pill button repeats "Try it out".

The footer sits on cream or dark brown with three link groups:

- "What we do": Features, Security, How to get started, Questions.
- "Who we are": About.
- "Need help": Contact us, with the contact written mid-sentence as write to hello@kitepay.example for a reply within two working days, plus a "Socials" label with three generic social placeholder boxes.
- Bottom line: "Copyright 2026 Kitepay. A fictional brand built for this replica."

## §8A Motion Table

Source labels use this trust order: rendered capture first, then measured served code, then script literals. Rendered capture recorded 165 animation events on the desktop-width pass, dominated by short utility transitions during load, hover, and scroll; the rows below group those events honestly rather than listing every duplicate. No video element and no moving-image file were found in the served code, and no source maps were present. The served stylesheet contains no reduced-motion block, so every fallback below is a replica safety rule, not a claim about the source.

| # | Animation | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Button and link hover settle | Hover and focus | Navigation links, pill buttons, question chips: transform and opacity | Slight lift and full opacity to settled position and opacity | 150ms, delay 0ms, no stagger; recorded 75 transform events and 38 opacity events, plus two shorter opacity events near 145ms and 126ms from interrupted transitions | cubic-bezier(0.4, 0, 0.2, 1) | None; runs in place | Utility transition classes; free alternative is plain CSS transitions | Remove the lift; keep an instant colour change only | Rendered capture |
| 2 | Outlined chip colour change | Hover and focus | Question chips and outlined buttons: colour and all four border colours | Muted grey border and text to darker border and text | 150ms, delay 0ms, no stagger; recorded ten events per border side and ten colour events | cubic-bezier(0.4, 0, 0.2, 1) | None | Utility transition classes; free alternative is plain CSS transitions | Instant colour change with no transition | Rendered capture |
| 3 | Colour transition utility | Hover, focus, and state change | Elements carrying the colour-transition utility: colour, background, border, fill, and stroke | Starting palette colour to hover palette colour | 200ms where the duration utility is present, delay 0ms; otherwise the 150ms default in row 1 | cubic-bezier(0.4, 0, 0.2, 1) | None | Utility classes in served code; free alternative is a single CSS transition declaration | Instant change | Measured served code |
| 4 | Page background wash | Section change driven by script | Page body background colour | One section tint to the next section tint | 200ms, delay 0ms, no stagger | Default ease, because the declaration names no timing function | Tied to scroll position by script; the background eases as sections pass | Plain CSS on the body element; no library needed | Set the final background immediately with no easing | Measured served code |
| 5 | Question row close wash | Click to close a question | A huge circular pseudo-element behind the closing row: position and rotation, with the row collapsing | Circle starting far below and right, rotated 347 degrees, ending nearer the row rotated 336 degrees, in burnt amber #994D00 | Duration set by a per-row variable whose value was not exposed in served code, so no millisecond figure is claimed; delay 0ms | Linear | None; runs inside the row | CSS keyframes; free alternative is the Web Animations API | Collapse the row instantly with no wash | Measured served code, duration not stated |
| 6 | Question answer zoom in | Click to open a question | Answer panel inner block: opacity and transform | Opacity 0, scale 0.9, shifted down 30px, to opacity 1, scale 1, no shift | Duration set by the same per-row variable, not exposed, so no millisecond figure is claimed; delay 0ms | Ease-out | None | CSS keyframes; free alternative is the Web Animations API | Show the answer instantly at full opacity | Measured served code, duration not stated |
| 7 | Bounce utility | Continuous while applied | Any element carrying the bounce utility: vertical transform | Raised by a quarter of its height at the ends, settled at the midpoint | Duration and iteration count come from a theme variable not exposed in the fetched stylesheet; no figure claimed | cubic-bezier(0.8, 0, 1, 1) rising, cubic-bezier(0, 0, 0.2, 1) falling | None | Utility keyframes; free alternative is a small CSS keyframe block | Do not bounce; render settled | Measured served code, duration not stated |
| 8 | Pulse utility | Continuous while applied | Any element carrying the pulse utility: opacity | Full opacity to half opacity at the midpoint and back | Duration from a theme variable not exposed; no figure claimed | Default ease | None | Utility keyframes; free alternative is a small CSS keyframe block | Hold full opacity | Measured served code, duration not stated |
| 9 | Script duration literals | Various interface state changes | Script-driven interface updates whose element mapping was not verified | Not verified | Literals found in served scripts: 500ms eight times, 250ms six times, 200ms three times, 300ms twice, 400ms twice, 1500ms once, plus zero-duration resets; no stagger or easing array was found | Not stated | Some updates follow scroll through an intersection observer found in the scripts | Framework script bundle; free alternative is vanilla script with an intersection observer | Apply final states immediately | Script literals, mapping not verified |

Honest limits: the rendered pass proves the 150ms utility transitions are real and frequent, but it did not isolate a hero entrance, a scroll reveal, or a marquee, so none is specified. Inline styles in the served code show absolutely positioned, fully transparent headline fragments, which suggests a scripted headline reveal exists, but its timing was not captured and no duration is invented for it; build headlines settled. If a future capture records that reveal, add it as a new row rather than guessing.

## Responsive

- Breakpoints measured in served code: 40rem, 48rem, 64rem, 80rem, and 96rem in the utility layer, plus 640px and 1023px in custom rules. Treat 64rem as the main desktop threshold and 40rem as the small-phone threshold.
- Desktop, above 64rem: centred column with wide margins, hero text and phone placeholder side by side, feature panels alternating sides, security cards three across, steps four across, questions beside the support placeholder.
- Tablet, between 40rem and 64rem: hero stacks with the phone placeholder below the headline, feature panels stack text above artwork, security cards wrap to two across then one, steps wrap two across.
- Phone, below 40rem: single column throughout, navigation links behind the menu button, headline still about 56px, bank placeholders wrap into two rows, question chips full width. Rendered capture at phone width reported a page height near 7751px with no horizontal overflow, so expect a long, comfortable scroll rather than compressed sections.
- The compatibility strip and bank placeholders repeat after each feature at every width; do not hide them on phones.

## What does not exist

- No real account creation, login, payment, transfer, top-up, or bill payment exists in the replica; every action is inert or scrolls within the page.
- No real bank names, logos, regulator names, country names, company names, or messaging platform names appear anywhere.
- No prices, fees, exchange rates, or amounts with symbols or codes appear; any amount is written in words or omitted.
- No video, moving image, sound, or autoplay media exists; the served code contained no video element.
- No cookie banner, consent wall, newsletter pop-up, or chat widget is built.
- No hero entrance, scroll reveal, marquee, parallax, or cursor effect is built, because none was captured with a trustworthy timing.
- No expanded answers are shown by default, and no support conversation is simulated beyond the labelled placeholder.
- No external images, fonts, scripts, or stylesheets are loaded; the replica is self-contained.

## Build

- Build one self-contained page with inline styles and a small inline script only for the question rows and the body background wash, if those are implemented.
- Use semantic landmarks: header, main, one section per numbered part, and footer. Keep heading order logical even though headlines are broken across lines visually.
- Placeholder boxes carry visible descriptive labels and a dashed or hard-shadow edge so a reviewer can see exactly what each box stands for.
- Buttons and links are real focusable elements with visible focus styles using the signal red-orange outline.
- Colour contrast: dark brown text on cream and on every pastel panel; cream text only on the dark brown, brick, and signal panels.
- Alt text for placeholder artwork describes the intended scene; decorative stickers are hidden from assistive technology.
- Keep the fictional copy exactly as written in this prompt; do not substitute real product wording.

## Verify

- [ ] The title and every brand mention read Kitepay, Kitetag, or a generic placeholder; no real bank, platform, regulator, country, or company name appears.
- [ ] The header source address is the only real address in the file, and the contact address uses the reserved example domain mid-sentence.
- [ ] Every structural colour matches a hex value in section 1, written with its hash mark.
- [ ] No amount carries a symbol or a code; amounts are in words or absent.
- [ ] The motion table keeps its source labels, claims no duration for the variable-timed rows, and the built transitions match 150ms and 200ms where stated.
- [ ] Reduced-motion fallbacks from the table are implemented.
- [ ] Phone width shows no horizontal overflow and the headline remains poster-sized near 56px.
- [ ] All media are labelled placeholder boxes and nothing external is loaded.
- [ ] The file is fully in English and the fictional copy is unchanged.
