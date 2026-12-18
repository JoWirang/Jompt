# Alder Systems Studio — Symphony Orchestra Season Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold, editorial arts-organisation sites with giant condensed type, auto-rotating hero carousels and dense event listings.

## Goal
Build a 1:1 replica of the Alder Systems Studio homepage (fictional orchestra, https://aldersystemsstudio.example), the campaign for its new music director Mateo Varga. One `index.html`. English copy verbatim, no additions.

## Rules
- Copy text verbatim, including capitals ("WELCOME MATEO", "MEMBERS GET MORE", "WE LOVE TO SHARE").
- Money appears only as donation choices ($50 / $100 / $250 / $500) and the gift match up to $200,000. No ticket prices. Write "$" only, never a three-letter currency code.
- Photos, video and the video embed become labelled CSS panels. No `<video>`, no iframes, no external resources, generic font stacks.
- The cookie bar is part of the source: show it fixed at the bottom with a working close "X".
- No loader, no scroll-triggered fades, no parallax, no observed hover effects (use a neutral 0.3 s ease on buttons).

---

# Replica Specification

## §1 Identity
Alder Systems Studio, a symphony orchestra. Language English. Observed live on desktop 1919×998, homepage loaded twice.

## §2 Left rail, header and alert bar
- A narrow white vertical rail fixed on the left edge: hamburger "Open menu" at top, cart "View cart" and heart "Your favourites" at the bottom.
- Header: stacked black wordmark "Alder Systems Studio / MATEO VARGA — THE QUINN MUSIC & ARTISTIC DIRECTOR" top left; top right a black "DONATE" button, account and search icons, "Get Tickets" and "Full Calendar".
- White alert bar: "Customer Relations, Membership, Patron Desk, and the Box Office will be closed Thursday 11/26." with a closing "X" that works.

## §3 Hero carousel
Auto-rotating, 5 s per slide, "Pause" control bottom right.
1. Black slide for Mateo Varga with a yellow "WELCOME MATEO" button bottom left.
2. Bright orange-red slide, giant black condensed type "SAARI CONDUCTS / SCHUBERT’S GREAT SYMPHONY / NOV 25–DEC 1", central photo panel of the conductor and a bassoonist.
3. "Create Your Own Subscription" with "START CREATING", "LEARN MORE" and two "BUY TICKETS" links.

## §4 "MATEO VARGA’S INAUGURAL SEASON"
Horizontal carousel, "View All", "Previous item" (disabled at start) and "Next item". Cards:
- "Saari Conducts Schubert’s Great Symphony" — NOVEMBER 25 – DECEMBER 1
- "Ben Lark Performs Tchaikovsky" — DECEMBER 3 – 5 — "Ben Lark returns to perform Tchaikovsky’s Piano Concerto No. 2."
- "Very Young People’s Concerts: ‘Make Believe’" — DECEMBER 5 — "For Ages 3–6"
- "The Art of Wellbeing | Take A Breath: Songs of the Season" — DECEMBER 5
- "Selections from Handel’s Messiah" — DECEMBER 6
- "Alder Systems Studio Ensembles" — DECEMBER 6

## §5 "WATCH, LISTEN & LEARN"
"View All". Main video card "Channel Nine Great Performances: Varga Conducts the Alder Systems Studio" (NOVEMBER 13, 2026). Articles: "The Daily Ledger: Varga on Tour: 17 Days, 4 Countries and a Cast of 147" (NOVEMBER 11, 2026); "Get Out & The Sound of Fright" (OCTOBER 16, 2026); "EUROPE 2026: Mateo Varga & Alder Systems Studio Conclude Tour in Berlin, Hamburg, and Vienna" (OCTOBER 27, 2026).

## §6 "MEMBERS GET MORE"
Pale yellow panel. "All new and increased gifts will be matched through December 31, up to $200,000 thanks to the generous support of the Ember Crest Foundation. Gifts of $100 or more come with membership benefits." Button "BECOME A MEMBER".

## §7 "HOLIDAYS WITH THE Alder Systems Studio"
"View All". "Handel’s Messiah" (DECEMBER 9 – 13); "Sounds of the Season" (DECEMBER 11 – 12); "The Wizard’s Stone in Concert" (DECEMBER 17 – 20).

## §8 Quote band
Bright blue band, large white serif quote: "Music, like this great city, can unite us across all borders in a single shared human experience. When we truly listen together, we can begin to imagine a better world." — "MATEO VARGA", beside a photo panel.

## §9 "SUPPORT THE Alder Systems Studio"
"Your gift is matched through December 31! Member benefits, including Donor Rehearsal passes, start at $100." Choices "$50", "$100", "$250", "$500", "Donate Other Amount".

## §10 "OUR NEW ERA"
Short copy on the 2026–27 season and the director's debut, then a labelled video panel "View the video: OUR NEW ERA" with "Play video", "Share", "Watch on YouTube" (non-functional).

## §11 Education cards
"YOUNG PEOPLE’S CONCERTS FOR SCHOOLS" — "YPC for Schools is an interactive live school day concert for grades 3-12. Registration is now open." — "View Schedule". "Alder Systems Studio YOUTH CHOIR" — "a free, vocal program for young singers from across Rivertown for students in grades 6-9" — "Register Now".

## §12 "WE LOVE TO SHARE"
"Subscribe to our newsletter to receive special updates and offers, news and event invites, audio and video content, playlists, and more." Field "Enter your email address", button "SIGN UP" (non-functional).

## §13 Footer
Black, giant white type, "Alder Hall / 10 Alder Plaza / Rivertown, ST 00000", "(555) 010-5656". Links: Contact Us, Culture, Careers, Volunteer, Press Room, Financial Reports, Shop, Ticketing FAQ, Accessibility, Membership, Full Calendar, Newsletter. Social: Instagram, TikTok, YouTube, Facebook. "Terms of Use", "Privacy Policy", "Photo Credits", "Copyright © 2011-2026 Alder Systems Studio", "The Alder Systems Studio is a 501(c)(3) non-profit organization | EIN: 00-0000000". Cookie bar: "By continuing to browse, you consent to our use of cookies and tracking technologies as outlined in our Privacy Policy and Terms of Use." with "X" and "English >".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Hero carousel | Auto-rotates slides, Pause toggles | Verified | 5 s per slide |
| 2 | Click | Season carousel | Previous/Next scroll the cards | Verified | not measured; use 0.4 s |
| 3 | Scroll | Left rail, cookie bar | Stay fixed | Verified | — |
| 4 | Hover | Buttons | Not tested | Not verified | 0.3 s ease |
| 5 | — | Loader, fades, parallax | None | Does not exist | — |

## Responsive
Desktop only observed. Shrink naturally, cards wrap, no horizontal overflow.

## What Does Not Exist
Loader, scroll fades, parallax, ticket prices, a separate About page, pricing content.

## Build
One `index.html`, inline CSS and JS: carousel timer with Pause, Prev/Next, closable alert and cookie bars. `prefers-reduced-motion` stops auto-rotation.

## Verify
- All copy matches; only the listed dollar amounts appear.
- Hero rotates every 5 s and pauses; Previous starts disabled.
- No `<video>`, no external requests.
