# Solstice Works 75 — Focus App Marketing Site with Pricing View (1:1 Replica Prompt)

## Role
You are a front-end builder who recreates a captured marketing website faithfully from a written specification, adding nothing.

## Goal
Build one self-contained `index.html` for Solstice Works 75 (an app blocker / focus protector: screen-time control, focus timer, Solstice Works 75 Score). It holds two views: the homepage and a second "Pricing" view opened from the "Pricing" nav item, with a way back to the homepage. Desktop layout. All UI text is English and copied verbatim.

## Rules
- Copy text verbatim. Text marked [cut off] must be shown cut off exactly as written; never complete it.
- Colours in words: near-black background across the page; big bold rounded white headings; pale grey body text; main call-to-action buttons with a soft pink-to-purple gradient; a white pill "Try for free" button; colourful phone screenshots and gem tiles built as CSS panels.
- Fonts: generic system sans-serif stack (system-ui, -apple-system, sans-serif); no web fonts.
- No external resources: no images, `<video>`, `<audio>`, `<iframe>`. The hero video and press cards are labelled placeholders; the stat video is not built.
- Buttons and links with no target get `data-dead` and do nothing (the "Pricing" nav item and the back link switch views).
- No cookie banner, pop-up or chat widget exists; do not add any. No forms are submitted; no sign-in.
- Unobserved motion must not be invented; motion marked "Not verified" is built static. Include a `prefers-reduced-motion` rule that disables transitions.
- Stand-in declared: the stats cycle uses a 5-second interval per stat because no measured value exists.

---

# Replica Specification

## §1 Identity
- Site: Solstice Works 75 (solsticeworks75.example). English. No login or age gate; no cookie banner. Observed live 28 Nov 2026 on desktop, homepage loaded twice, scrolled, hovered, plus the pricing page.

## §2 Page order
- Navigation — hero — "5 to 6 hours…" — "Solstice Works 75 Score" — "Focus Timer" — "Gems" — "Everyone's tried willpower…" — stats — "94%…" — testimonials — "Solstice Works 75 in the press" — "Stay in the Loop" — video channel / "Improve your focus, find your flow." — footer. A floating counter pill sits at the bottom centre throughout.

## §3 Navigation
- "Solstice Works 75" / "Our Story" / "Use Cases" / "Pricing" / "For Schools" / "Support" / "Try for free" (white pill button). One row, fixed at the top.

## §4 Hero
- H1 "Attention on autopilot."
- "Solstice Works 75 protects your focus automatically, so you can make technology work for you, not against you."
- "Download on the App Shelf" / "Get it on Play Market" / "Download for Desktop" / "4.8" / "200K+ RATINGS" / "Watch our new launch video" / video poster "WHO WINS THE AI ERA?" (placeholder).

## §5 Counter pill
- "… hours saved with Solstice Works 75" with a live number; observed values 687,265,679 → 687,266,004 → 687,266,524 → 687,266,790. Start at 687,266,790 and add 13 every 1000 ms.

## §6 Homepage sections (verbatim)
- "5 to 6 hours. That's the average time you'll spend on your phone today — often without realizing. It's time to fight back." (words light up white one by one on scroll; the rest stays dim grey)
- "Solstice Works 75 Score" / "Your day in one score." / "Take control of your day by blocking" [cut off]
- "Focus Timer" / "Tap into focus" / phone screen "30:00" / "30m" / "Start" / "Block Apps" / "No" / "For You"
- "Gems" / "Find a gem that speaks to you." / "Unwavering" / "Committed" / "Devoted" / "Soulful" / "Diligent" / "Balanced" / "Spring" / "Summer" / "Easter" / "Ramadan" (horizontal row of tiles)
- "Everyone's tried willpower. Solstice Works 75 is built for life beyond it."
- Stats block: "Average time saved thanks to Solstice Works 75" with values cycling "1h 23m saved daily" → "1 month saved each year" → "6 years of life reclaimed"; footnote "*Calculated on the basis of daily Screen Time before and after Solstice Works 75 for over N=300,000" [cut off]
- "94% of Solstice Works 75 users reported improved focus"

## §7 Testimonials
- "This app has changed my life" — "This app has changed my life for the better." — Viola
- "I feel like I've got my life back." — Kian
- "Solstice Works 75 is one of the most useful apps I have downloaded in a long time." — Hale
- Other reviewer cards were not readable and are not built.

## §8 Later sections and footer
- "Solstice Works 75 in the press" [cut off]; press cards with photos as placeholders, headlines unreadable and not built.
- "Stay in the Loop" / "Join our community and never miss an update from the Solstice Works 75 team." / "Join Community Forum"
- "Check out our StreamTube channel to learn more about Solstice Works 75" / "StreamTube →" / "Improve your focus, find your flow." / "Try Solstice Works 75 for free"
- Footer "Product": "Free Trial" / "Pricing" / "Features" / "Download for iOS" / "Download for Desktop" / "Download for Android"
- Footer "About": "Scrolling Kills" / "Our Story" / "Careers" / "Merch Store" / "Press Kit" / "Brand Kit" / "Contact Us"
- Footer "Learn": "How to Block Snapfeed" / "How to Block Clipstream" / "How to Block Chirpline" / "How to Block Friendbook" / "How to use Shortcuts" / "Screen Time"
- Footer "Community": "Community Forum" / "Blog" / "Screen Time Blogs" / "Focus Coaching"
- Footer "Support": "Help Centre" / "Terms of Use" / "Privacy Policy" / "For Students" / "Gift Cards"
- "© 2026 Solstice Works 75 OS Corporation. All rights reserved." / "English" / "French (Standard)"

## §9 Pricing view
- "Make Focus Easier." / "4.8" / "200K+ RATINGS"
- Free plan: "Solstice Works 75" / "Free, forever" / "$0/month" / "iOS, Android & Desktop" / "3 Rules" / "Schedule, Time Limits, Open Limits" / "Basic Timers & Soundscapes" / "App Blocking" / "Solstice Works 75 Score (Today only)" / "For Phone" / "For Android" / "For Desktop"
- Pro plan: "Solstice Works 75" / "PRO" / "Level up your focus" / "Yearly" / "Monthly" / "Lifetime" / "$8.33/month" / "$99.99 billed annually" / "Hard Mode" / "No way out. You can't turn Solstice Works 75 off." / "Unlimited Rules" / "Advanced Timers & Soundscapes" / "Allow Only" / "Solstice Works 75 Score with History" / "Start Free Week"
- Teams plan: "Teams" / "PRO" / "Focus for your entire team" / "Contact for pricing" / "Everything in Solstice Works 75 Pro" / "Single Invoice" / "Perfect for teams of all sizes" / "Advanced support and training" / "Account manager" / "Contact Us"
- "Are you a student?" / "Solstice Works 75 offers students up to 50% off Solstice Works 75 Pro" / "Apply"
- "FAQ" (questions only): "How do I redeem my subscription in the app?" / "How can I cancel my subscription?" / "Do you have money back guarantee?" / "Do you offer student discounts?"
- "Supporting top performers around the world" / "© 2026 Solstice Works 75 OS Corporation. All rights reserved."

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Counter pill number rises, digits roll | Runs on its own | Verified | update every 1000 ms, +13 per second, 1s digit roll |
| 2 | "5 to 6 hours…" words light up white one by one | Scroll | Verified | 0.2s per word, cubic-bezier(.77,0,.175,1) (scroll scrub itself has no duration) |
| 3 | Stats cycle "1h 23m saved daily" → "1 month saved each year" → "6 years of life reclaimed" | Scroll | Verified | not recorded (build stand-in: 5 s per stat) |
| 4 | Top navigation stays pinned with blurred background | Scroll | Not verified | not recorded |
| 5 | Counter pill stays pinned bottom centre | Scroll | Not verified | not recorded |
| 6 | Hero video poster "WHO WINS THE AI ERA?" | Page load | Not verified | not recorded |
| 7 | Gems row marquee | Scroll | Not verified | not recorded |
| 8 | Hover on "Try for free" | Hover | Not verified | not recorded |
| 9 | Hover on "Pricing" | Hover | Not verified | not recorded |

Verified: 3. Not verified: 6.

## §11 Notes and stand-ins
- Counter: the live site computes its value from 15 Jun 2026; the build starts at the last observed value 687,266,790.
- The daily stat contained a video pointing to a local file that never loads on the web; it is built as text plus placeholder.
- Stylesheet measurements: most common transitions `.2s` and `.3s`; easings `cubic-bezier(.175,.885,.32,1.275)` most often, then `ease`; border radius mostly 20px and 999px; body text mostly 16–18px; breakpoints 991px, 767px, 479px.

## §12 Not replicated
- Other testimonial quotes, press headlines, the cut-off texts' remainder and the stat video are not built. There is no cookie/privacy banner.

## Responsive
- Only desktop was checked; other sizes were not verified. Use a simple single-column stack below about 767px.
