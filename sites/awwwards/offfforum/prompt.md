# Camille Laurent Plus — Design Festival Teaser (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds stark, two-section event teasers: a full-screen dark video moment followed by a plain white newsletter footer.

## Goal
Build a 1:1 replica of the Camille Laurent Plus homepage (fictional festival, https://camillelaurentplus.example): a one-week festival of design, art and digital culture with two events, FORUM and KNOT. One `index.html`, English copy verbatim.

## Rules
- The homepage has ONLY two sections: the hero and the footer/newsletter. No line-up, schedule, ticket prices, about section or gallery.
- Copy verbatim, including capitals.
- The background video becomes a dark animated CSS panel (no `<video>`, no controls). No external resources, generic font stacks: one high-contrast serif, one bold sans.
- The source shows a black cookie banner on first load, dismissed with "Allow necessary cookies": include it.
- Colours in words: black/dark hero with white text and outlines; plain white footer with black text, pills and outlines.

---

# Replica Specification

## §1 Identity
Camille Laurent Plus, a design festival. English. Observed live on desktop 1919×998.

## §2 Header (over the hero, scrolls away)
Mixed logotype top left: a solid circle "O", extra-bold blocky "FF" and a high-contrast serif "FORUM", white, about 110 px tall. Nav top right: "About", "FR".

## §3 Hero (full viewport, dark animated background)
- Date box, thin white outline, three columns, centre-left: "FORUM" / "September 15, 2027" — "KNOT" / "September 16-17, 2027" — "Maison des arts numériques [MAN]".
- H1, serif, uppercase, centred, three lines: "A WEEK OF DESIGN, ART & DIGITAL CULTURE · FORUM · SEPT 15, 2027 · KNOT SEPT 16–17 · MAN, PORT-LUNE".
- Pill "GET YOUR FORUM TICKET": white fill, black text; on hover transparent fill, white text, white outline.
- No scroll indicator.

## §4 Footer / newsletter (plain white)
- Heading, bold sans, two lines: "Join our community and get updates, offers, and exclusive content."
- Radios "ONLY KNOT" and "ONLY FORUM". None selected by default and no fields shown. Selecting one reveals underlined fields "NAME" and "EMAIL" (required) and a black pill "SUBSCRIBE" (hover: white fill, black text, black outline).
- Link column: "Media Room", "Faq", "Contact", "Privacy Policy" (rendered uppercase).
- Social pills: label "KNOT" with "IG" and "IN"; label "FORUM" with "IG". White pills with black outline; hover turns them solid black with white text.
- Giant black logotype spanning the full page width, then the credit line "Website by Kiln®".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Hero background | Continuous looping montage (here a slow drifting gradient) | Verified | not measured; use 18 s loop |
| 2 | Hover | Ticket pill | White fill to transparent with white outline | Verified | not measured; use 0.25 s |
| 3 | Change | Newsletter radios | Fields and button appear | Verified | instant |
| 4 | Hover | Social pills, SUBSCRIBE | Invert fill | Verified | 0.25 s |
| 5 | Click | Cookie banner | Dismiss | Verified | instant |

## Responsive
Only desktop was observed. Stack the date box columns and shrink the headline below 800px; do not invent other behaviour.

## What Does Not Exist
Line-up, schedule, ticket prices, about section, gallery, 404 view, scroll indicator, video controls.

## Build
One `index.html`, inline CSS and JS: radio reveal, cookie dismissal. `prefers-reduced-motion` stops the background animation.

## Verify
- Exactly two sections; all copy matches.
- Fields hidden until a radio is chosen.
- No `<video>`, no external requests.
