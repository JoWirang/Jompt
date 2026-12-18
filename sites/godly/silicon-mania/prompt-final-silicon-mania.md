# Dispatch Press Plus — Tech Media Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds playful, minimal media-brand sites: one narrow centred column, all-lowercase copy, a rainbow pill logo and quiet grey type.

## Goal
Build a 1:1 replica of Dispatch Press Plus (https://dispatchpressplus.example), a fictional tech media company. One `index.html` with hash views: home (`#/`), "the Recap" blog (`#/blog`), contact chat form (`#/contact`), and the 404 page used by `#/pricing`, `#/about` and `#/careers`. English copy verbatim, all lowercase where the source is lowercase.

## Rules
- Copy text verbatim; do not invent prices, stats, testimonials or team members. There is no pricing anywhere.
- The homepage H1 "Dispatch Press Plus — the most entertaining tech media ever" is visually hidden (sr-only); visually the hero reads "Dispatch Press Plus is the most entertaining tech media ever."
- Only the reload wording is built; the different first-load wording is not.
- The video embed becomes a static thumbnail placeholder with a red play button; no `<video>`, `<iframe>` or `<img>`.
- No cookie dialog, no loader, header is not sticky.
- Generic font stacks only (measured faces: serif-a with Georgia fallback, serif-b, sans-a — reference only). Colours: white #fff and light grey #f2f2f2 background, black text, translucent greys (#0000008c, #0000004d), rainbow pill logo, black announcement bar with red dots, red play button.

---

# Replica Specification

## §1 Identity
Name "Dispatch Press Plus"; tab titles "Dispatch Press Plus" (home and 404), "the Recap — Dispatch Press Plus" (blog), "Contact — Dispatch Press Plus" (contact). Language English, lowercase copy. Narrow column (max width 30rem).

## §2 Header
- Home: small rainbow pill logo top left (link "Dispatch Press Plus — home"), grey centred nav with only "why" and "contact". Not sticky.
- Blog and contact: rainbow pill logo top left and only "← back" top right.
- 404: black announcement bar repeating "INTRODUCING THE RECAP" separated by red dots, with a "×" button ("Dismiss announcement"); grey centred nav "city", "why", "prods", "weekly", "blog", "contact"; no visible logo.

## §3 Home — Hero
Visual line "Dispatch Press Plus is the most entertaining tech media ever." Copy: "we believe tech culture is one of the most extraordinary spaces ever, covered today in the most ordinary way ever." then "our mission is to make tech fun, again." No hero button.
Video card "The Buzzer — latest episode": paused thumbnail (people reaching for a big red buzzer, red "The Buzzer" lettering), red play button, title "Can these founders SURVIVE 5 minutes with an Investor? 😳 | The Buzzer #2", channel "Dispatch Press Plus", "998 subscribers", "Share", "Watch on VidTube".

## §4 Our Productions
H2 "Our Productions" — "we turn tech culture into original productions, human-crafted experiences, on screen and in real life." List: "The Recap" — "17 episodes"; "The Magazine" — "2 issues"; "The Night Show" — "2 events"; "Tech Original Games" — "5 episodes"; "The Buzzer" — "2 episodes".

## §5 Our Sponsors
H2 "Our Sponsors" — "our productions are backed by the sharpest brands in tech. want in?" Link "sponsor us". Sliding logo strip: "Ripplex", "Prodex", "Composa", "TwelveTones", "CompLy", "Convexa", "PostBadger".

## §6 Our Investors
H2 "Our Investors" — thanks "lowline ventures" and "builders co" and angels including "gilles rauche", "dan shepard", "selim baydar" and "sasha kalinsky", "and many more." Eleven small coloured avatar circles, in order: "Dave Moreland", "Bree Moreland", "Farid Rydell", "Hugo Thibault", "Gilles Rauche", "Dan Shepard", "Selim Baydar", "Sasha Kalinsky", "Rohan Mahendra", "Karan Sethuraman", "Dhruv Shahane".

## §7 Our Team
H2 "Our Team" — "Dispatch Press Plus is built by a small team in san francisco, obsessed with tech and entertainment. we're always looking for exceptional producers, editors, and engineers." Link "join us". No named members.

## §8 Follow line and footer
"you can follow us on 𝕏 at @dispatchpressplus". Footer only "© 2026 Dispatch Press Plus."

## §9 Blog view (#/blog)
H1 "the Recap"; "one issue a month. every frame of the recap, explained." Issues: "Issue N°18" — "July 2026" (empty grey thumbnail); "Issue N°17" — "June 2026"; "Issue N°16" — "May 2026"; "Issue N°15" — "April 2026" (cartoon-portrait thumbnails). Footer "© 2026 Dispatch Press Plus."

## §10 Contact view (#/contact)
Hidden H1 "Contact Dispatch Press Plus". Chat form: a three-dot typing bubble that is replaced by two bubbles "heyyy welcome to Dispatch Press Plus :)" and "i'll pass ur message straight to amir". Bottom: text field placeholder "your full name" and a disabled up-arrow "Send" button.

## §11 404 view (#/pricing, #/about, #/careers)
Announcement bar and nav as in §2, H1 "404", H2 "This page could not be found." Nothing else.

## §8A Motion Table
| # | Motion | Trigger | Duration / easing | Status |
|---|---|---|---|---|
| 1 | Load fade-in of content (word-rise / fade-up) | Load | .9s cubic-bezier(.22,1,.36,1) | Verified |
| 2 | Sponsor logo strip slides horizontally | Load, continuous | ticker 22s linear infinite (translate -50%) | Verified |
| 3 | "INTRODUCING THE RECAP" bar marquee (404) | Load, continuous | ticker 70s linear infinite | Verified |
| 4 | Contact typing bubble replaced by welcome bubbles | Load | fade .25s | Verified |
| 5 | Video placeholder changes from grey error box to loaded thumbnail | Load | not recorded | Verified |
| 6 | Loader / spinner | — | — | Does not exist |
| 7 | Video playback | — | — | Not verified (paused) |
| 8 | Cookie dialog | — | — | Does not exist |
| 9 | Sticky header | — | — | Does not exist |

## Responsive
Single narrow column at every width; breakpoints 640 / 768 / 1024px only adjust padding.

## What Does Not Exist
Pricing, plans, cookie dialog, loader, sticky header, named team members, footer navigation, working form submission.

## Build
One self-contained `index.html`, inline CSS and JS, hash router, CSS marquees, CSS/SVG placeholders. `prefers-reduced-motion` stops the marquees and fades.

## Verify
- Home sections in order: hero, Our Productions, Our Sponsors, Our Investors, Our Team, follow line, footer.
- `#/pricing`, `#/about`, `#/careers` show the 404 view; `#/blog` and `#/contact` show their views.
- The Send button stays disabled; no external requests.
