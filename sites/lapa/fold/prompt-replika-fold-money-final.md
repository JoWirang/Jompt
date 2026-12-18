# Ridgeline 18 — Personal Finance / Money-Tracker App Site (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds calm fintech product sites 1:1: pale lavender-grey and white fields, dark navy type, rounded pill navigation, card grids and app mock-ups drawn as neutral labelled placeholders.

## Goal
Rebuild Ridgeline 18 (https://ridgeline18.example), a money-manager app that connects to a user's bank accounts, credit cards, loans and investments through the Account Aggregator framework, as one `index.html`. The homepage is the main view; the Manifesto article opening is a second view inside the same file.

## Rules
1. Copy text verbatim, including the source typos "Teabrake" and "after-all". Do not fix typos, change numbers or add elements. Write capitals literally (no `text-transform`).
2. The hero headline was never visible in any capture (the raw HTML has an empty `opacity-0` H1 with a reveal). Build the hero as an empty pale lavender field plus the observed bottom-centre copy. Do not reconstruct a headline.
3. Keep cut-offs as cut-offs: "This is the question we asked ourselves", "The awareness should be present before you swipe your card, or scan a QR code or … write a cheque, so such actions can be consciously avoided.", "Trusted by 2L+ Indians. Backed by Kestrel Capital."
4. No cookie banner, privacy pop-up or modal (none was seen).
5. Images, QR codes, team photo, the gold-key illustration and the phone video are neutral labelled placeholders (CSS/SVG). The phone video is a dark poster block that never plays. No `<video>`, no `<audio>`.
6. Colours (measured tokens): #20294c dark navy text, #f0f1f5 lavender-grey hero, #676b89 slate, #dddfe9 border, #0a2d67 deep navy band, #118ae4 link blue, #93ea62 / #42c251 greens, #f5f5f5 light grey; gradient #c7cbdb → #788dba → #375390. Fonts: generic stacks only — a bold clean sans for headings, a plain sans for body, small capital sans for pills/labels, a monospace for the "SWIFT BIC / IFSC CODE" card.
7. All buttons and links are inert except the "Manifesto" / "Read our manifesto →" links, which switch to the Manifesto view, and the logo, which returns home.
8. Motion: none was observed (§8A all not observed). Source CSS defines generic durations (reveal 1.5s linear 0.2s delay, dash 1.5s ease-in-out, pulse 2s cubic-bezier(.4,0,.6,1), caret 0.9s steps(1), scaleUp 0.5s, transitions 0.15s cubic-bezier(.4,0,.2,1)); a subtle 0.15s hover transition is the only motion allowed, removed under `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Ridgeline 18 — an app that securely connects to bank accounts, credit cards, loans and investments to give a clear picture of your money. English UI. Page title not recorded. Observed 28 Nov 2026, desktop only, no login, no forms.

## §2 Header
Left: navy wordmark "Ridgeline 18" with a circle logo; under it pills "iOS app" and "Android app". Right: white pills "Team", "Manifesto", "Blog", "Privacy".

## §3 Hero
Pale lavender-grey field, empty centre (headline and illustration never loaded, 500 × 576 image pending). Bottom centre: "Ridgeline 18 securely connects to your bank accounts, credit cards, loans and investments and gives you a clear picture of your money, so you can make better decisions." | button "Download Ridgeline 18 app" | "Trusted by 2L+ Indians. Backed by Kestrel Capital." QR placeholder pinned bottom-left; card "Download Ridgeline 18 app" with a QR placeholder pinned bottom-right.

## §4 Account Aggregator note
Centred blue-grey text: "Ridgeline 18 establishes connection to your Banks through the Government regulated Account Aggregator Framework. OTP is required to connect bank accounts, see the list of banks that support Ridgeline 18" ("see the list of banks that support Ridgeline 18" is a blue link).

## §5 Stop recording
"Stop recording expenses manually." | pills "No Email scraping", "No SMS scraping" | "It's easy to forget, fall off the wagon, and miss. It's hard to be diligent with expense tracking when you have to do it manually. Ridgeline 18 automatically pulls your expenses from your Bank accounts and categorises them. So you can relax and focus on things that are more important than tracking expenses."

## §6 Story and search
"More than a row in a spreadsheet." | "Not just the numbers, but the story as well" | "Search. Recall" / "Filter" (two lines) | dark search bar "Coffee" with a refresh icon | filter pills "INCOMING", "OUTGOING", "TAGS", "TODAY", "THIS MONTH", "THIS WEEK" | transaction card "Sundar Café" / "Today, 11:30 AM" / "- ₹45" / "FOOD & DRINKS" | "Just type in Burger Barn for example and see all the times you have spent at Burger Barn. Then type Gym Membership, realise there's no such transactions. Look yourself in the mirror, stop eating from Burger Barn so much."

## §7 Inform & Delight
"Inform & Delight." | "Ridgeline 18 isn't a spreadsheet that sits there expecting you to add data. With smart categorisation and a powerful Search, Ridgeline 18 becomes your best friend in discovering useful insights from your own data, and delighting you with timely notifications about your money. And who doesn't love a good notification? Like when your salary arrives? Or when you're about to run out of cash?" | right list: "Cash flow keeps spending in check." (blue dot, dark text), "Gain deeper insights with powerful tools.", "Balance trends helps make better decisions" (both grey), pill button "Play" | dark phone-video poster block (not playing).

## §8 Navy band
Dark navy band with a white pill "https://ridgeline18.example" (lock icon) and a pill "Early Alpha".

## §9 Never visit your Bank's website again
"Never visit your Bank's website again." | "As great as our bank's infrastructures are, they still haven't caught up with the rest of the industry, software wise. Good thing, they don't have to anymore." | four cards:
- "EXPIRE LINK" / "IN ONE WEEK" / "PASSWORD PROTECT" [toggle] / "Share Statement" — "Download and Share Bank Statements without losing your data and temper."
- "SWIFT BIC EXMPINBBXXX" / "IFSC CODE EXMP0001234" — "Evict important Bank details from your notes app."
- "Corporations wish for the Cash Flow management tools we made for you."
- "E.g. spent on FoodDash this month..." — "Cmd + K and other missing modern tools."

## §10 Our goal
"OUR GOAL" / "To separate anxiety from money." | "Salt & Pepper, Bread & Butter, Chai & Biscuit are examples of desirable pairs. An example of undesirable pair is money & anxiety. Does it have to be this way? What can software and good design in their limited reach do to decimate the pair? This is the question we asked ourselves" [cut off].

## §11 You know
"YOU KNOW," / "It's just money, after-all." | "An equal source of stress, and joy. Exhilaration and anxiety, a centrepiece for most of our spinning around in lives. A belief ingrained from childhood, that money is complex, you're not enough to handle it. But a few good habits, some restraint, awareness, and tools that don't make you feel dumb have the power to change that." | button "Read our manifesto →".

## §12 Footer
Cards: blue "Scan & Download" with QR placeholder; yellow card with a gold-key illustration and button "Team →"; pale grey "Our approach to Privacy." with an eyelash/eye icon; pale grey card with the link list "Manifesto", "Careers", "Blog", "FAQ", "What's new", "Ridgeline 18 MCP", "Discord", "Wall of love", "Twitter", "Instagram", "LinkedIn", "Help Center", "Legal", "Privacy Policy", "Terms of Service" and a team-photo placeholder (three people). Bottom line: "© 2026 Teabrake Classic Pvt Ltd. Reach out to us at hello@ridgeline18.example. Built at 4817 Labs Inc."

## §13 Manifesto view (second page)
Title "Manifesto | Ridgeline 18 Blog", same top navigation. "DECEMBER 31ST, 2022" | "To separate anxiety from money" | "Ravi Kanthan" | "Co-Founder, Head of Design" | empty pale grey cover block. Opening paragraphs, verbatim:
1. "Being a human on earth in 2022 or in any year post, say 7 BCE guarantees having a relationship with money. The nature of that relationship is different for each one of us. But without exception an accompanying factor of anyone's relationship with money, either a constant or appearing, disappearing and reappearing, is anxiety."
2. "Where does this anxiety come from?"
3. "It's the result of either a relationship with money that's not healthy or because of the lack of it. When there's anxiety due to the lack of money we know what we need to do, find ways to increase our income. But when the anxiety is despite having a source of income, then what can we do?"
4. "It's Monday morning after a weekend of night-out, you open an app to check your bank balance, anxiety. The month is nearing an end, you check your balance to realise you don't even know where all the money went, anxiety. You overshot your mental budget for eating out in the first 10 days of the month, anxiety. The awareness that you're not doing well, after the deed is done, after cards have been swiped, after QRs have been scanned and money has been spent is useless and anxiety provoking."
5. "The awareness should be present before you swipe your card, or scan a QR code or … write a cheque, so such actions can be consciously avoided." [cut off]

## §8A Motion Table
| # | Motion / element | Trigger / location | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Images stay grey placeholders on first scroll, appear after reload — loading, not animation | load / reload | not observed | not recorded |
| 2 | "Inform & Delight" list: first item highlighted with a blue dot, others grey; static | list, right column | not observed | not recorded |
| 3 | Sections appear on scroll; no fade/slide caught between frames | scroll | not observed | not recorded |
| 4 | Hover: not tested | hover | not observed | not recorded |
| 5 | Phone video shows a dark poster only; no playback | "Inform & Delight" | not observed | not recorded |

Documented: 0. Not observed: 5.

## Responsive
Only desktop observed. Source breakpoints (min-width) 481 / 640 / 768 / 769 / 1025 / 1200 / 1400 / 1536px; containers max 1200px / 1400px; common radii 24px, 32px, 16px, 8px, pill. Under 768px: header pills wrap below the wordmark, hero QR cards stack under the copy, card grids become one column.

## What Does Not Exist
A visible hero headline, a cookie banner, pop-ups, forms, logins, playing video, audio, real photos, prices.

## Build
One self-contained `index.html`, inline CSS and JS only, generic font stacks, labelled CSS/SVG placeholders, a JS view switch for Home / Manifesto, no external requests.

## Verify
No hero headline; typos "Teabrake" and "after-all" kept; cut-off lines not completed; four bank cards with exact codes; footer line exact; Manifesto view reachable from "Manifesto" and "Read our manifesto →"; no cookie banner; no external URLs.
