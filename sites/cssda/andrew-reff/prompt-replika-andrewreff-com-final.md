# Klara Holm Group — Product Designer Portfolio (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds websites as faithful 1:1 replicas.

## Goal
Rebuild the Klara Holm Group portfolio (https://klaraholmgroup.example), a golf-course-themed product designer portfolio with one long homepage and a full-screen MyHome case study panel, exactly as specified below. Build only from this specification.

## Rules
1. Copy all text verbatim, including casing and punctuation.
2. Do not complete truncated text ("YOUR ROUND –", "Most customers don't know w…").
3. Do not build the loading screen, the cookie card or the unreadable lower section.
4. Two views: homepage and the MyHome case study panel (opened from "READ THE CASE" on HOLE 1, closed back to the homepage).
5. Colours and fonts are described in words or tokens; use generic font stacks.
6. Replace photos and film stills with labelled placeholders. No audio or video elements.
7. Only animate what §8A lists.

---

# Replica Specification

## §1 Identity
- Name: Klara Holm Group (klaraholmgroup.example). Language: English.
- Type: product designer portfolio, one long homepage plus a MyHome case study panel. No login or age gate.

## §2 Palette
- Tokens: ink #26241F, ground #0F7B3F, ground-deep #06381F, ground-stripe #0C6B37, line #F4EFE1, card #F2EDDF, signal #E4FF3A, signal-ink #1B2400, ink-quiet #66625A.
- Deep felt green, bright course green, pale cream, and a bright yellow-green signal accent.

## §3 Typography
- Headlines: very large, bold condensed sans-serif in pale cream (clamp up to ~164px).
- Labels: small sans-serif and typewriter-style monospace caps (11–12px).

## §4 Header
- Sticky menu bar: "Klara Holm Group", menu button, location label "OPEN THE MENU. YOU ARE AT: THE FIRST TEE" (changes to "YOU ARE AT: THE 19TH HOLE" at the bottom).

## §5 Hero (100vh, interactive golf course)
- Screen-reader H1 "It's your shot."; large golf ball, flag, hole and putting line on dark green.
- Labels: "PAR 4." / "STROKE 1." / "THE FIRST TEE" / "WIND 9 SW" / "1,001 STROKES PLAYED ON THIS HOLE" / "PULL BACK. LET GO." / "THE CLEVER IDEA 163 YDS CARRY" / "THE RIGHT SHOT 148 YDS, DRY" / "PLAYED BEFORE YOU LAST 36 SHOTS" / "LEAD PRODUCT DESIGNER, HOMESTEAD'S ASHFORD, S.T." / "SKIP THE HOLE. GO TO THE WORK." / "Scroll to the work" / "START YOUR ROUND" / "Sound on" (text only).
- The ball can be dragged with the pointer and returns to its start on release.

## §6 Intro statement
- "PRODUCT DESIGN IS COURSE MANAGEMENT." / "PLAY THE RIGHT SHOT, NOT THE CLEVER ONE." / "I turn complicated products into a clear next step." / stats "YEARS 24", "CASE STUDIES 9" / "YOUR ROUND –".

## §7 The Front Nine
- Eyebrow "NINE HOLES · NINE CASE STUDIES", heading "THE FRONT NINE". Nine cream cards with dark green number and small photo placeholder:
  1. HOLE 1 PAR 4 HOMESTEAD'S MYHOME — "Ask first. Shop second." — "READ THE CASE"
  2. HOLE 2 PAR 4 HOMESTEAD'S HOMECARE+ — "A visit becomes a relationship."
  3. HOLE 3 PAR 3 KEYSTONE PHOENIX — "One language. Many products."
  4. HOLE 4 PAR 4 KEYSTONE ACCESS MANAGEMENT — "The clever idea wasn't the right one."
  5. HOLE 5 PAR 5 DEALERLINK DEALERLINK — "Every conversation. One customer."
  6. HOLE 6 PAR 4 KEYSTONE OVERTONE — "See the result as you build it."
  7. HOLE 7 PAR 3 HOMESTEAD'S LOYALTY — "Make the value hard to miss."
  8. HOLE 8 PAR 3 HOMESTEAD'S BADGES — "Small achievements. Lasting connections."
  9. HOLE 9 PAR 4 ARCHIVE PORTFOLIO, 2025–26 — "A portfolio that answered back."

## §8 Closing (19th hole) and footer
- Dusk golf course photo placeholder; "HAVE A QUESTION IN MIND?", button "ASK THE CADDIE", "BACK TO FIRST TEE".
- Footer links: "GITHUB", "LINKEDIN", "RSS", "THE 19TH HOLE", "THE PUTTER", "THE FULL COURSE", "THE CADDIE", "THE CLUBHOUSE".

## §9 MyHome case study panel (second view)
- Full-screen overlay: dark green header, cream body, film still placeholder, numbered stroke-by-stroke nav.
- Text: "MYHOME" / "HOLE 1" / "· PAR 4 · HOMESTEAD'S" / "ASK FIRST. SHOP SECOND." / "ON THE TEE" / "PAR 4." / "STROKE 1." / "1 THE PROBLEM 205 YDS" / "2 WHAT I DID 76 YDS" / "3 THE DECISION 26 YDS" / "4 OUTCOME 82 YDS · THE CLEVER LINE" / "ROLE" "LEAD PRODUCT DESIGNER" / "TEAM" "2 DESIGNERS, 3 PMS, 8 ENGINEERS" / "WHEN" "APRIL 2025 – ONGOING" / "THE PROBLEM" "Home improvement is a knowledge problem before it is a shopping problem. Most customers don't know w…" / "READ THE FULL STORY" / "ASK THE CADDIE ABOUT IT" / "THE DECISION" "Ask before you answer. Start with what the customer is trying to do, and let the products follow." / "WHAT CHANGED" "A customer can explain what they're trying to do, and Homestead's helps them figure out what they need." / "WHAT SHIPPED" "MyHome, Homestead's AI home improvement assistant, on the product pages and in the store." / "NOBODY SHOULD HAVE TO LEARN HOW TO TALK TO AN AI BEFORE IT HELPS THEM." / "PLAY ON TO HOLE 2: HOMECARE+".

## §8A Motion Table
| # | Trigger | Element | Status | Build |
|---|---|---|---|---|
| 1 | Load | Loading screen ("LOADING THE COURSE", 54%) | Not verified | Not built; hero shows loaded |
| 2 | Scroll | Hero course/putting animation | Not verified | Static course |
| 3 | Scroll | Pinned sections; "YOU ARE AT" label FIRST TEE → 19TH HOLE | Verified | Sticky + JS label swap, no duration |
| 4 | Hover | ASK THE CADDIE / menu button | Not verified | No colour change |
| 5 | Click | MyHome panel opens full-screen | Not verified | Instant open/close |
| 6 | — | "1,001 STROKES" counter | Static | No animation |
- Ball drag: pointer drag, returns on release.

## Responsive
- Only desktop was checked; other sizes not verified.

## What Does Not Exist
- Cookie card ("YOUR CADDIE", ALLOW/DECLINE) — not built. Lower section with unreadable heading — not built. 404 page "OUT OF BOUNDS" — ignored. No audio, no forms.

## Build
- One self-contained index.html, inline CSS/JS, generic font stacks, CSS placeholders, prefers-reduced-motion support.

## Verify
- All copy above present verbatim; nine cards in order; label switches at the bottom; MyHome panel opens from HOLE 1 and closes; no external requests.
