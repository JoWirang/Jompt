# Currents Media East — Literary Magazine / Publisher Site (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. You rebuild a small literary magazine site exactly as observed: black header and hero, white content column, image-card grids, a newsletter block and a large black footer.

## Goal
Build a 1:1 replica of the Currents Media East homepage (currentsmediaeast.example), page title "Currents Media East", as one self-contained `index.html`. The original is a multi-page site; other pages (About, Masthead, Shop, Submit, the "Reviews & Interviews" listing) are documented below for reference and the nav links are placeholders.

## Rules
- Copy text verbatim, keeping all-caps where shown. Do not fix spelling, numbers, prices or dates.
- There is no text H1 on the homepage: the hero is a large black image with the wordmark inside it.
- No loader, cookie banner, pop-up, modal, video, marquee, animated counter or scroll-reveal.
- Colours (visual estimates): black #000000, hero letters #9A9A9A, moon/bookmark yellow #F2C230, SUBMIT teal #2A9D8F, white #FFFFFF, body text #333333, dividers #E5E5E5.
- Fonts: bold all-caps sans for headings and nav, regular sans for body (generic stacks only).
- Card images (text inside images) become labelled panels drawn with CSS gradients carrying the recorded titles.
- Prices use "$" only, e.g. "$8.00".

---

# Replica Specification

## §1 Identity
Currents Media East — publishes fiction, poetry and creative nonfiction online on a rolling basis, with "Currents Media East Bios" (what writers do to sustain their writing) and "Spotlight Bios". Relaunched in June 2023 by Ada Sorrel, Celia Fenn and Bram Coyle, taking over from founder Mara Quill; the earlier press (Currents Press) was founded in 2011.

## §2 Header
Full-width black bar. Left: yellow crescent-moon logo. Nav, all caps, in order: "HOME", "ABOUT", "Currents Media East BIOS", "INTERVIEWS", "FICTION", "POETRY", "NONFICTION", "MASTHEAD", "SHOP", "ARCHIVE". Top right: teal pill button "SUBMIT". No search, cart or account icon.

## §3 Hero
Large black image reading "Currents Media East" in grey letters, a yellow moon inside the letter "O" and a small yellow bookmark mark. No subtext, no button.

## §4 Currents Media East Definition
Heading "Currents Media East Definition"; text "The work you do outside of your writing." Four featured bios, each with "READ MORE": "Fiction" — Pell Harrow; "Creative Nonfiction" — Arlo Cendre; "Interviews" — Mara Quill; "Poetry" — Lionel Marsh. Link "SUBMIT TO Currents Media East".

## §5 Issue 3 / featured works grid
Image cards: "Pell Harrow THE LOWER THIRD", "Arlo Cendre THE HYMN OF HILLARY ANN", "Mara Quill WILD MOUSE", "Lionel Marsh THE NARROW PLACE", "Cass Orwin THE WOMB", "Lorne Bridley" (title inside the image).

## §6 Interviews
Heading "Interviews". Cards: "Karis Fallow 7 QUESTIONS"; "Marcel Ruell" ("MARCEL RUELL WENT BACK TO SCHOOL…"); "Oma Ansel" ("SOME WOMEN WHO STOP DRESSING UP"); "Sophie Junip" ("SOPHIE JUNIP IS A BARTENDER AND COAT CHECK GIRL…").

## §7 Fiction, Poetry, Nonfiction
Three sections, each heading plus image cards with counts: "Fiction" — "5 STORIES", "9 STORIES"; "Poetry" — "4 POEMS", "3 POEMS"; "Nonfiction" — "4 ESSAYS".

## §8 Newsletter
Heading "SUBSCRIBE FOR UPDATES", one field "Email Address", button "SIGN UP". The replica form sends nothing.

## §9 Footer
Three social icons (no labels), then a large empty black area with a small "Powered by" builder line. No footer nav, email, phone or copyright line.

## §10 Other pages (reference)
- /about: headings "MISSION STATEMENT", "SUBMISSION GUIDELINES", "Currents Media East FAQ", "POLICIES", "Currents Media East (RE)LAUNCH STATEMENT", "WHAT ABOUT THE OLD CURRENTS PRESS?", "CURRENTS PRESS HISTORY", "CURRENTS PRESS LAUNCHED IN JUNE OF 2011"; FAQ "Do I have to pay to submit? No!"; "At this time, we cannot offer payment to writers as we ourselves are volunteers."; book carousel with "QUICK VIEW" / "SOLD OUT", "Previous" / "Next".
- /shop: 9 books — Amelie Brand's THE NINTH STAIR $8.00; Kate Finch's TOGETHER WE CAN MEND IT $16.95; Liza Shard's THE SHAPE OF GREY $14.95 Sold out; Lena Barrow's LETTERS TO THE TIDE $14.95 Sold out; Justus Arden's DAKOTAS $16.95; Cait Hollis's 17 MONTHS $8.00 Sold out; Scot Garrow's AMERICAN NOCTURNES $12.00 Sold out; Ben Sable's & Erin Mallow's OLOTLAN $12.00 Sold out; J.A. Tolland's IN LOVE WITH A LANTERN $8.00 Sold out.
- /masthead: "FOUNDER & PUBLISHER — Mara Quill"; "BOARD OF ADVISORS — Kira Dale, Dana Thorne, Clara Vey, Joan Lark"; "EDITORS — Nonfiction: Ada Sorrel; Fiction: Bram Coyle and Wendell Stroud; Poetry: Celia Fenn".
- /contact shows the Submit page: "Submit to Currents Media East", "If you'd like to become a contributor, please use the submissions portal.", "You can also reach us at hello@currentsmediaeast.example for all other inquiries." No form.
- /pricing, /blog, /careers and unknown slugs show the "Reviews & Interviews" listing (no 404 page).

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / easing | Status |
|---|---|---|---|---|---|
| 1 | About book carousel | Click Previous / Next | Not clicked; slide behaviour unverified | 500ms ease-in-out (from CSS) | Unverified |
| 2 | Image fade-in | Image load | Ordinary image appearance | 600ms cubic-bezier(.4,0,.2,1) (from CSS) | CSS only |
| 3 | Link/button hover | Hover | Not tested; replica uses a subtle 0.2s ease colour change | 0.2s ease | Replica choice |
| 4 | Loader, marquee, counter, scroll-reveal, autoplay, pop-up | — | None observed | — | Absent |

## Responsive
Only desktop was observed. Replica choice: nav wraps on narrow screens, grids drop from 3–4 columns to 2 below 900px and 1 below 560px. Respect prefers-reduced-motion.

## What Does Not Exist
No text H1, hero subtext or hero button; no pricing, careers, sign-in or contact form; no 404 page; no loader, cookie banner, pop-up, video, marquee, counter or scroll-reveal; no submission fee or writer payment; no footer links or copyright line.

## Build
One `index.html`, inline CSS/JS, generic font stacks, CSS-gradient / inline-SVG imagery, no external resources, links set to "#".

## Verify
Section order: header → hero → Definition → Issue 3 grid → Interviews → Fiction → Poetry → Nonfiction → newsletter → footer. Every string above appears verbatim; no external URL, video or loader exists in the file.
