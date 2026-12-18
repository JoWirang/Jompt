# Traceline Craft — Black Friday Membership Homepage + Meditations (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds websites exactly from a verified observation, without adding, changing or "improving" anything.

## Goal
Build ONE self-contained `index.html` (inline CSS and JS) replicating the Traceline Craft desktop homepage (a personal-growth learning membership: 110+ Quests, meditations, live events) during its Black Friday offer, plus the /meditations page as a second view in the same file ("Explore Meditations" opens it; "← Back to homepage" returns). All UI text is English and verbatim. Observed live 28 Nov 2026 on desktop (homepage loaded twice, scrolled down and back, hovered twice, second page /meditations). Text comes from screenshots only; no forms filled, no login; no cookie modal, popup or chat widget was seen.

## Rules
- Copy every string verbatim, including truncations exactly as recorded.
- No external resources: no images, fonts, scripts, video or embeds. Hero/mentor videos and cover art become static inline CSS/SVG placeholders (the video was never seen playing).
- Colours in words (measured hex below for reference); fonts use a generic sans-serif stack (`system-ui, sans-serif`). Never name the measured brand fonts.
- Links/buttons without an observed target get `data-dead` and do nothing; only "Explore Meditations" and the back link navigate between views.
- Black Friday countdown is shown as static dashes "--d --h --m --s" (that is what the screen showed); do not make it tick.
- Only verified motion: the Pathways left panel stays pinned while the pathway cards on the right change with scroll. Use no invented durations. Everything else is UNOBSERVED.
- Do not build "Modern Mystic" pathway content, the "Quests" grid, unreadable press headlines or cut-off membership items.
- Honour `prefers-reduced-motion: reduce`.

---

# Replica Specification

## §1 Colours and type
- Black hero with white text; bright purple gradient call-to-action buttons; main sections white and very light grey; "How Traceline Craft Works" section black; meditation ranking numbers gold/tan; /meditations page background blue.
- Measured CSS: brand purple #7a12d4 (22×), #fff, #000; Pathways gradients per variant — mind #071739→#1d4bb0, entrepreneur #0f0131→#3515b4, authority #311905→#834f10, connection #300d18→#882c4b.
- Large bold sans-serif headings; smaller sans-serif body.

## §2 Black Friday bar and header
- Bar: "BLACK FRIDAY SPECIAL GET 60% OFF • Offer ends Saturday 28 November, 11:59 PM PST --d --h --m --s".
- Header (one row): "Traceline Craft" / "About" / "Membership" / "Academy" / "Coach Training" / "Events" / "EN".

## §3 Hero
"TrustMeter" (faint, above the hero) / "Your Greatest Self, at Our Lowest Price of the Year" / "Get 60% off Traceline Craft Membership this Black Friday: 110+ Quests from 100+ of the world's best teachers, your price locked in." / "Get 60% Off Membership". Full-width black, text on the left.

## §4 Pricing (Monthly and Yearly cards side by side)
"LIMITED TIME OFFER" / "Your price is locked in for life" / "Join Traceline Craft Membership — Today. Save 60%. Own your transformation." / "MONTHLY" / "$99" / "/month" / "GET INSTANT ACCESS" / "YEARLY" / "Best Value" / "Lock in 60% off" / "$499" / "$199" / "/year" / "$16.59" / "/month" / "billed annually" / "Get started today with a 15-day money-back guarantee." / "Monthly" / "$99" / "/month" / "Get Instant Access" / "Yearly" / "$499" / "$199" / "/year" / "SAVE 60%" / "Get Instant Access" / "Try Traceline Craft risk-free for 15 days. If it's not for you, cancel within 15 days of your membership start for a full refund — no questions asked."

## §5 What is Traceline Craft (three-column stats)
"WHAT IS Traceline Craft" / "Growth Is No Longer a Solo Journey" / "Traceline Craft is where world-class teachers and the world's most ambitious learners come together. With over 110+ guided programs across mind, body, soul, career, and relationships — and hundreds of live events — growth becomes a way of life, not a phase." / "We have a 97% student satisfaction rating and have helped over 1 million people in 195 countries build happier, healthier, and more fulfilling lives." / "Explore Our Courses" / "1M+ MEMBERS" / "25,959 SUCCESS STORIES" / "100+ MENTORS"

## §6 How it works (black section, 4 steps)
"THE MAESTRO'S GUIDE TO LEADERSHIP" / "Watch What Happens When the World's Top Minds Mentor You" / "How Traceline Craft Works" / "1. Take the quiz" / "Answer a few simple questions and let us match you with the perfect programs for your goals." / "2. Unlock your personal dashboard" / "Explore a personalized library of 110+ programs, live events and community access." / "3. Study at your own pace" / "Learn from anywhere with bite-sized daily lessons designed to fit into your life." / "4. Grow with the community" / "Stay accountable with like-minded peers, and deepen your learning at live events."

## §7 Pathways (sticky left panel: title + filters; pathway cards on the right)
"Find A Pathway To Transform Your Life" / "Explore Traceline Craft Pathways" / "Pathways" / "All" / "Mind, Body, Soul, Career, Relationships, Entrepreneurship, Personal Growth" / "Extraordinary" / "Pathway" / "Mind · Body · Soul · Career" / "The Extraordinary Life" / "Transform your mind, body, and soul — and design a life that feels as extraordinary as it looks." / "Exponential Entrepreneur" / "The Exponential Entrepreneur Pathway" / "Your roadmap to clarity, productivity, and conscious leadership — for entrepreneurs and founders who refuse to build success the old way." / "Ageless Body" / "The Ageless Body Pathway" / "Unlock your best physical self — and make every decade better than the last." / "Your health is your wealth — and agelessness is a science you can learn. This pathway brings together the world's best doctors and biohackers to help you sleep deeper, eat smarter, move stronger, and reverse the biological clock — with science-backed protocols that actually stick." / "Expert & Authority" / "The Expert & Authority Pathway" / "Become the most respected voice in your field" / "Share your wisdom, build your authority and create lasting impact with the skills to teach, speak and lead." / "Art of Connection" / "The Art of Connection Pathway" / "Build relationships that last — and attract love into your life." / "From first dates to deep bonds, this pathway helps you attract the right people, communicate with confidence, and build meaningful connections that actually last." / "Find Your Pathway"

## §8 Mentors
"MEET YOUR MENTORS" / "100+ Teachers. Two Decades of Wisdom." / "The Maestro's Guide to LEADERSHIP" / "Quinty Doran" (shown partly as "NTY RAN" at the screenshot edge) / "Tom Stanway" / "Maren Holt" / "Varun" / "Marisol Pierce" / "Navin Jory" / "Paul McKendry" / "Kevin Ferraro" / "Jim Quill" / "Reagan Hollis" / "Noor Ayel" / "Ken Hoshi" / "Michael Brookfield" / "Creator of the 12X Rule" [cut off in screenshot] / "Spiritual Life Coach & Bestselling Author" / "Supermodel, Dietitian & Author of A Woman Draws A Map" / "Traceline Craft Founder" / "Creator of Rapid Shift Therapy" / "Founder of Vitalome & Lunar Express" / "Hypnotherapist, Author & TV Personality" / "Chief People Officer of Delmont Group" / "Brain Coach & Author of Boundless" / "Author & Founder of Reagan Hollis International" / "Author of Latched & Undistracted" / "Author of Joyful Money" / "Founder of Lumen International Spiritual Center"

## §9 Press, repeated offer
- "PRESS" / "Traceline Craft in the press" / "The Most Powerful Man in Personal Growth"
- "Traceline Craft Membership" / "$499" / "$199" / "/year" / "$16.59" / "/month" / "billed annually" / "Save 60%" / "Get 60% Off Membership" / "Try Traceline Craft risk-free for 15 days. If it's not for you, cancel within 15 days of your membership start for a full refund — no questions asked." / "What's Included In Your Membership" / "110+" / "Programs"

## §10 Meditations grid (homepage)
"Meditations" / "Explore Meditations" / "Beliefs" / "Enhancing Relationships" / "SHIFTING YOUR PARADIGM" / "RESTFUL SLEEP" / "THE 6 PHASE MEDITATION" / "Awakening your joy" / "Stop Holding Back" / "PURE CONFIDENCE" / "ACTIVATING YOUR SUCCESS ENERGY" / "RESTORING YOUR AURA" / "Find your confidence and be bold" / "Success is My Natural State" / "RELIEF FROM WORRY" / "SALES TO SERVICE" / "GETTING Motivated" / "ALLEVIATING SOCIAL ANXIETY" / "HYPNOTIC TRANCE FOR INSTANT CONFIDENCE" / "DEEP GROUNDING PRACTICE" / "HEART OPENING MEDITATION" / "TUNE IN WITH YOURSELF" / "THE SELVA CENTERING EXERCISE" / "ELEVATE YOUR FOCUS" / "INNER Journey" / "Regain Control" / "MIND BODY Alignment" / "MANIFESTING ABUNDANCE" / "PRESENT IN THE Moment" / "HEALING YOUR RELATIONSHIP WITH MONEY" / "ATTRACTING Soulmate" / "Awakening The Goddess Within" / "Pure Confidence"

## §11 Events and footer
- "GLOBAL EVENTS" / "Unforgettable Live Experiences, Worldwide" / "Traceline Craft Events" / "LIVE EVENT" / "The Art of Manifesting with Reagan Hollis" / "LIVE EVENT" / "The 6 Phase Meditation with Varun" / "LIVE EVENT" / "The 12x Rule with Grant Calloway" / "Explore All Events"
- "Get 60% off Membership" / "LEARN" / "All Programs" / "Become a Member" / "Explore Meditations" / "Become a Coach" / "Workshops" / "Meditation App" / "Traceline Craft App" / "Traceline Craft Events" / "Traceline Craft University" / "Traceline Craft Membership" / "Traceline Craft States" / "Explore Traceline Craft" / "Our Vision" / "Blog" / "About Us" / "Varun Lakeland" / "Careers" / "Affiliate Program" / "Contact Us" / "Become A Member" / "© 2026 Traceline Craft, Inc." / "Terms" / "Privacy" / "Follow us on Friendbook" / "Follow us on Chirp" / "Follow us on Snapgram" / "Subscribe on ViewTube" / "Connect on WorkLink"

## §12 Second view: /meditations
- Page title: "Traceline Craft Meditations: Guided Meditation, Hypnotherapy and Breathwork | Traceline Craft".
- "Traceline Craft" / "Support" / "Log In".
- "Traceline Craft MEDITATIONS" / "You don't need to meditate more. You need the right one." / "1,000+ sessions. 100+ teachers. 6 distinct practices." / "Tell us what you need. We'll find what fits." / "Get instant access →" / "Session ready · 12 min" / "★ 4.8 · App Shelf".
- Covers: "Find your confidence and be bold" / "THE 6 PHASE MEDITATION" / "ACTIVATING YOUR SUCCESS ENERGY" / "GETTING Motivated" / "Regain Control" / "RELAXING & RESTORATIVE BODY SCAN" / "Success is My Natural State" / "ALLEVIATING SOCIAL ANXIETY" [cut off at the bottom].
- "Listen to sixty seconds before you decide." / "The most-played session in the library, free, right now. No account, no email."
- Ranking: "1 Hypnotic Trance: Getting Motivated, Paul McKendry, ★ 4.9" / "2 Shifting Your Paradigm, Bob Prescott, ★ 4.8" / "3 Hypnotic Trance: Instant Confidence, Paul McKendry, ★ 4.8" / "4 The Selva Centering Exercise, Varun, ★ 4.8".

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
| --- | --- | --- | --- | --- |
| 1 | Top header stays visible | scroll | UNOBSERVED (fixed only) | not recorded |
| 2 | Pathway cards swap (Extraordinary → Exponential Entrepreneur → Ageless Body → Expert & Authority / Art of Connection) beside a pinned left panel | scroll | Verified | not recorded (scroll-linked, no time duration) |
| 3 | Black Friday countdown shows "--d --h --m --s"; no change seen | load | UNOBSERVED | not recorded |
| 4 | Light grey pill behind "Membership" nav label | hover | UNOBSERVED | not recorded |
| 5 | "Lock in 60% off" / "Get 60% Off Membership" — no visible change | hover | UNOBSERVED | not recorded |
| 6 | Video in "What is Traceline Craft" / mentor video — not played | none | UNOBSERVED | not recorded |
| 7 | Carousel arrows / pathway tabs — no auto-advance seen | none | UNOBSERVED | not recorded |

Verified: 1. Unobserved: 6. Terminal-measured values (hover .15–.2s, carousel .45s with a 5s auto-advance, ticking page script) were not observed on screen and are not used.

## §13 Not replicated
"Modern Mystic" pathway; "Quests" grid; unreadable press headlines; membership items beyond "110+" / "Programs"; cookie banner (none exists); any text only found in page data.

## Responsive
Only desktop was checked. Other sizes are not verified.
