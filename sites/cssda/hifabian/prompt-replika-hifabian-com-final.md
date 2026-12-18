# Driftless 20 — AI Marketing Team SaaS Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds warm, product-led SaaS landing pages: pale peach and cream backgrounds, big tight sans headlines, black pill buttons, a dark product-tour panel, sticky scroll-driven panels and honest demo numbers.

## Goal
Build a 1:1 replica of Driftless 20 (driftless20.example), a fictional "ten specialists" AI marketing team for small businesses, made by the fictional Tallgrass Labs. One `index.html` with two views: the business homepage and `#/agencies` (opened by the header toggle "For agencies"; "For business" returns). English copy verbatim.

## Rules
- Copy text verbatim, including all prices, demo figures and the cut-off strings that were hidden behind a cookie card ("What owners / ask first.", "…eciding? Start free and read your first …omorrow morning.", "Driftless 20 your te… / …eam tomorrow / …orning.").
- Do not build the cookie card (text recorded in "What Does Not Exist"). Do not build "Tell it your goal" or the content of "A few more things you'll like." (not captured).
- Palette (measured tokens): cream #f6efe8 / #f3ece4 / #f1eae2, peach #f3cfb6 / #ffe6d8, ink #151413, warm grey #857d74 / #8b8379, dark panel #2c2826, brown #3b2307 / #6b4a1c / #8a5d18, gold #d9b06c / #f0d39f; "Handled every day" panel deep violet (no hex published).
- Type: one grotesk sans for display and text (600 for H1, letter-spacing -.036em, line-height .98, size clamp 44–86px) and a mono for small UI labels (generic stacks).
- Easing: --ease cubic-bezier(.2,.7,.2,1), --spring cubic-bezier(.22,1,.36,1). Radius 999px pills, 18px panels, 12px cards. Max width 1200px.
- Hover on "Start free" and "Watch the tour" shows no change.

---

# Replica Specification

## §1 Identity
Driftless 20 — SaaS landing page for an AI marketing team; second page /agencies. English. Observed 28 Nov 2026 on desktop (home loaded 2×, scrolled, hovered, /agencies opened). No login or age gate.

## §2 Header
Logo "Driftless 20"; toggle "For business / For agencies"; "Search Ctrl K", "Sign in", "Start free".

## §3 Hero
H1 "Driftless 20 your new marketing team." — "Ten specialists run your ads, Google listing, posts and reviews every day, and ask you before they spend or post. From $149 a month." Buttons "Start free" and "Watch the tour".

## §4 Product tour panel (dark)
"Driftless 20 · Larkspur Bakehouse", "New", "Search or ask"; side nav "Clients 1", "Today 1", "Calendar", "Results", "Team", "Command", "Library", "Daily brief", "What your team knows". "Today", "SATURDAY, OCTOBER 24", "7:00 AM", "Good morning, Dana. Visits are up 12%, and ads brought 18 sales." Metrics "Visits 9,164", "Sales from ads 18", "Cost per sale $23.05"; chips "Sales ↑ 18", "Visits ↑ 12%", "CPA ↓ 5%". Queue "Your brief · Drafts · Waiting for your OK", "Today's ad · Waiting for your OK", "Post on Instagram · Waiting for your OK", "Reply to Google reviews · Waiting for your OK"; buttons "Approve", "Skip".

## §5 Email
"From Driftless 20", "To You", "Subject Your marketing, handled", "Attached", "…day with your team" (partly covered by a thumbnail), "Tour · 0:30", "Customers find you".

## §6 Why owners hand marketing to Driftless 20
"Customers find you everywhere now: Google, Maps, Instagram, TikTok, reviews, even ChatGPT…" — "But most marketing still comes from doing a little of everything and guessing." ("guessing." gets struck through on scroll) — "You hire an agency, wait a month, and get a report full of guesses. Or you do it yourself at midnight, one post at a time."

## §7 Handled every day (pinned, deep violet)
"Your marketing. Handled every day.", "+12% visits". Tabs "Ten specialists", "Nothing goes out without you", "One brief every morning". Task list: "Ad buyer — Move $400 a month from the TikTok test to the weekday push"; "Publisher — Thanksgiving pie preorders are open is live on Instagram and Facebook"; "Writer — Replied to 6 new Google reviews in your voice"; "Search lead — bakery open early moved from #14 to #6"; "Marketing lead — November plan for the weekday push"; "Publisher — Pie pickup times goes out Tuesday at 9 AM"; "Search lead — Holiday hours updated on Google"; "Analytics — 18 sales from ads this week, up 29%"; "Editor — The coffee offer matches your menu"; "Designer — Party tray carousel, five frames"; "Ad buyer — Pacing on Meta, on track for the month"; "Writer — Sunday's post about the gluten-free menu"; "✓ Approve".

## §8 One team
Heading "One team for your ads" (changes to reviews, then reports on scroll); tabs "Ads, Google, Posts, Reviews, Reports". Ads: "Ads $1.82 back per $1", "Weekday push $2.40 back per $1", "TikTok test $0.83 back per $1", "Monthly budget $1,800 of $2,000", "Stop the test · Keep the winner". Reviews: "The croissants are worth the early alarm." → "Thank you! That first tray is our favorite too. Replied in your voice"; "Great pie, long wait on Saturday." → "Thank you for the kind words, and for waiting. We'll pass this on to the Saturday team. Reply drafted · Waiting for your OK"; "4 more this week", "All replied in your voice", "One reply waits for your OK", "The Editor checks every reply first". "Weekly report" shown as grey bars without readable text.

## §9 Ad buyer stack
"Ad buyer: Move $400 a month from the TikTok test to the weekday push." — "✓ Done. The weekday push now gets $1,550 a month. Your total stays $1,800 of your $2,000 cap. Undo". Cards: "Pastry case $2.90 back per $1", "Coffee hour $2.20 back per $1", "Party trays $1.70 back per $1", "5 AM bake $1.10 back per $1", "Pie crimping $0.80 back per $1", "Shop tour Paused", "Weekday push · Meta", "TikTok test · TikTok". Then the heading "A few more things you'll like."

## §10 Pricing
"Priced per business. Every specialist included." — "Start with 14 days free, no card. Every plan includes the whole team and a monthly usage allowance."
- "Starter $149 a month" — "One business, the full team"; "All ten specialists", "$50 of usage included each month", "Images and storyboard video", "Extra usage only if you turn it on"; "Start free".
- "Growth $399 a month" — "Up to three brands, a team for each"; "A full team for each brand", "$150 of usage included each month", "Images, storyboards and generated video", "Extra usage only if you turn it on"; "Start free".
- "Run an agency? The Agency plan is $999 a month for up to ten clients, each with its own team. See Driftless 20 for agencies"
- "Rather have people run it for you? Tallgrass Media, our partner agency, can run Driftless 20 for your business. Talk to Tallgrass Media"

## §11 FAQ (sticky heading)
"What owners / ask first." — "…eciding? Start free and read your first …omorrow morning." Questions: "What is Driftless 20?", "Will it spend money without asking?", "Do I need marketing experience?", "What do I need to get started?", "Can I cancel anytime?", "Will it work for my business?"

## §12 Closing
"Driftless 20 your te… / …eam tomorrow / …orning." — "Connect your accounts today. Your first brief arrives at 7:00 AM." — "Start free".

## §13 Footer
"Driftless 20" — "A marketing team that runs your ads, search, social and reporting every day. Made by Tallgrass Labs in Los Angeles." Columns "Product" (How it works, The team, For agencies, Pricing, Blog), "Get started" (Start free, Live account, Sign in, Use with Claude), "Company" (Tallgrass Media, Privacy, Terms of Use, Cookies Policy, Cookie Preferences, Accessibility, Contact). "© 2026 Tallgrass Labs. All rights reserved. Sample figures shown are from a demonstration account." "Powered by Tallgrass Media". "How it works" and "The team" are same-page anchors (#how, #team).

## §14 /agencies view
"Driftless 20 your agency's new team." — "Every client gets ten specialists that run ads, search, posts and reports every day. You approve, and you see every client in one view. $999 a month for ten clients." Buttons "Start free", "Watch the tour"; header toggle on "For agencies"; tour panel shows "Clients 5", "Today 1".

## §8A Motion Table
| # | Motion | Trigger | Value | Status |
|---|---|---|---|---|
| 1 | Pinned "Handled every day" panel switches tabs | scroll (sticky 100svh stage) | tab p max-height .45s, opacity .35s, margin .45s; button/p opacity .3s, var(--ease) | verified |
| 2 | "One team" heading changes ads → reviews → reports | scroll | JS text swap, no CSS duration | verified |
| 3 | "guessing." struck through | scroll into view | line scaleX(0→1) .55s var(--ease) delay .25s; colour .5s delay .5s | verified |
| 4 | Hover "Start free" | hover | no visible change | not observed |
| 5 | Hover "Watch the tour" | hover | no visible change | not observed |
| 6 | Large empty gap between sections | scroll | not motion | not observed |

## Responsive
Only desktop was observed. Source breakpoints include 980, 860, 760 and 600px: below 980px stack the tour side nav above the main panel; below 760px pricing cards stack and the header hides "Search Ctrl K".

## What Does Not Exist
Cookie card (not built; its text: "We value your privacy", "Some cookies are needed for the site to work. With your OK, we also use cookies for preferences, analytics and marketing. Choose which ones you allow.", "Privacy Policy · Cookie Policy · Terms", "Customize", "Reject all", "Accept all"), "Tell it your goal" section, filled forms, login, extra pages beyond /agencies.

## Build
One `index.html`, inline CSS/JS, hash route `#/agencies`, sticky tab panel driven by scroll progress, "One team" heading swap on scroll, IntersectionObserver strike-through, prefers-reduced-motion support, generic font stacks, no media tags or external requests.

## Verify
- Prices $149 / $399 / $999 and all demo figures match verbatim.
- Scrolling through §7 moves the active tab through all three; "guessing." gets its strike line.
- "For agencies" opens the agencies view with "Clients 5".
