# Lina Bergstrom Lab — Product Designer & Art Director Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds playful, scroll-driven portfolio sites with grainy coloured scenes, big condensed type and illustrated characters.

## Goal
Build a 1:1 replica of the Lina Bergstrom Lab portfolio: one scroll-driven page of 7 chapters (Hello, Systems, Beliefs, Bengaluru, Work, About, Contact) inside a rounded black-bordered frame. Copy text verbatim, keep every number, and add nothing the specification does not list.

## Rules
- Build only from the specification below; copy text verbatim; do not change numbers.
- Illustrations, characters and photos are CSS or inline SVG shapes. No `<video>` or `<audio>` tag.
- One self-contained `index.html`: inline CSS and JS only, no external files, fonts or requests. Generic font stacks only.
- No prices, currency or payment information exists on this site.
- No loader, no cookie dialog, no separate footer.
- Hex values are visual estimates; font names are unknown.
- Support `prefers-reduced-motion`.
- Desktop (1919x998) was the only observed viewport.

---

# Replica Specification

## §1 Identity
- Site: Lina Bergstrom Lab (Product Designer & Art Director), URL linabergstromlab.example. A portfolio on one scroll-driven page of 7 chapters.
- Observed 27 Nov 2026 on desktop. All five tested paths (/pricing, /about, /blog, /contact, /careers) returned a plain browser 404 error page, not a styled 404.

## §2 Site map
One page only. About and Contact exist only as sections reached by scrolling or by the header buttons. No cookie dialog appears. The awards-site number was not visible.

## §3 Palette (visual estimates, all with a visible grain texture)
| Colour | Hex | Used for |
|---|---|---|
| Dusty lavender | #8A7BA8 | Hero |
| Starry dark purple | #2E2140 | "Step inside" transition, Beliefs |
| Mauve pink | #B98A9E | Hello, About |
| Steel blue | #4A6B8A | Systems, end of Beliefs |
| Teal green | #2E7D6B | Bengaluru |
| Off-white cream | #F5EFE6 | Cards, ticket |
| Black | #111111 | Character shirt, pills, frame border |
| Pink / yellow / green | #F27BB1 / #F2C200 / #7BC47F | Illustration accents |

## §4 Typography
Very large, tall, condensed capitals (partly italic) for the name and chapter titles; italic serif for lines such as "Designing experiences" and "Lina Bergstrom Lab"; small uppercase labels ("What I do", "What I believe", "NOW", "TOOLS I USE —"); small body text. Headings are white or near-white on coloured scenes; some supporting text is faint.

## §5 Layout
A scroll-driven single page inside a rounded-corner frame set in from the browser edge with a black border; fixed header; chapter ruler along the bottom; full-screen scenes changing colour per chapter; the Work section is a horizontal card strip driven by vertical scroll; the hero character scene is reused for the closing Contact. A pale vertical tab on the right edge reads "W. Honors".

## §6 Sections in order
**Header (fixed):** left "Lina Bergstrom Lab" and a pill "Open to roles and freelance" with a green dot (pulsing 2.4s); right "SOUND ON" (small equaliser bars, shown pressed) and nav buttons "WORK", "ABOUT", "CONTACT".

**Hero / Introduction:** starry dusty-purple grainy background; small line "INSIDE THE MIND OF"; giant heading "Lina Bergstrom Lab"; "DESIGNING EXPERIENCES"; below, a cartoon character in a black shirt waving, the top of the head lifted open like a lid, with floating design icons (pen nib, leaf, coloured circle, star) and small birds on the left; a tilted white ticket "YOU'VE BEEN DREAMING IN / Lina Bergstrom Lab"; bottom centre "Product Designer & Art Director"; bottom left "SCROLL TO STEP INSIDE". The bottom ruler lists HELLO, SYSTEMS, BELIEFS, BENGALURU, WORK, ABOUT, CONTACT (all seven appear once scrolling starts).

**Transition:** scrolling from the hero enters a dark purple rippling starry scene with concentric rings and no text ("step inside").

**Hello:** mauve background; giant italic "HI, I'M LINA." with a wavy underline and a sparkle; summary text: 7+ years designing digital experiences, products and interfaces; currently leading Product Design at LearnLadder, working across product, strategy, systems, AI and design culture.

**Systems:** textured steel-blue background; giant italic "SYSTEMS."; region label "What I do"; next view "I BUILD" over a white card mock-up with grey skeleton bars, five small coloured face icons and a black pill "Continue learning"; caption "Tokens become components. Components become products. Products become something a team can keep building on."

**Beliefs** (region label "What I believe", starry dark purple, four statements in sequence):
(a) "7+ YEARS." — "Still curious. Still making."
(b) "My obsession lives in the gap between usable and unforgettable." — summary: great design must solve the problem first, then make people feel something, combining product thinking, art direction and a little of the unexpected.
(c) "These days I'm also in the code." — summary: faster prototyping, helping designers push PRs and ship with engineers — with the line "I'D RATHER BE STANDING THERE WHEN IT DECIDES."
(d) "I don't believe in polite decks that protect average ideas." / giant "I DON'T BELIEVE IN VANILLA." (VANILLA struck through in pink) — summary: a belief in work with bones, taste and a point of view.
Closing: "That's what I make. That's what I lead." and "If you're building something that deserves to be remembered, let's talk.", plus "I'm open to building brands, designing experiences and good conversations over a cup of coffee. ☕", with small design icons (pen nib, Bézier curve, colour swatches, card, chat bubbles, flag).

**Bengaluru:** teal green background; giant white "BASED IN BENGALURU."; summary paragraph: Kerala in the heart, Bengaluru on the address; off duty chasing good food, art, music, books and conversation, or in the hills enjoying the rain and hugging trees; illustration of a green and yellow auto-rickshaw with two passengers, palm trees and a steaming cup.

**Selected Work "(05)":** five project cards in a horizontal strip driven by vertical scroll:
1. "Hallway TMS" — "Logistics, minus the guesswork." — "2025 · Product Design · AI & B2B SaaS" (dark road/truck thumbnail)
2. "The Open Plan Project" — "Where architects find their next project." — "2025 · Product Design · Brand Identity · Web Design" (pink house)
3. "LearnLadder" — "Three Doors. One Learner." — "2024 · Product Design · AI & EdTech" (yellow bookshelf)
4. "Palm Leaf Pantry" — "Honest food for 300+ families." — "2024 · Product Design · Brand Identity · Packaging" (teal food parcel)
5. "Temple Dashboard" — "Every rupee, every visit, in one place." — "2025 · Product Design · Web Design" (blue temple scene)

**About:** dusty-rose/mauve background; heading "I care about the details that make a product feel like itself."; summarised supporting text; left column: "NOW — Lead Product Designer, LearnLadder"; "ALSO — Co founder and designer, Palm Leaf Pantry"; "EXPERIENCE — 7+ years of designing products for startups & enterprise"; "BASED IN — Bengaluru, India"; "PREVIOUSLY — Head of Design, TARN (Seed 23) · Product Designer, The Open Plan Project, Hallway, PayLoop, Carewell, Zetto, Snackly, PayPhone, Gorider, Rideshare Co". Chip row "TOOLS I USE —": "Vector Studio", "Pen Draw", "Assistant A", "Assistant B", "Code Editor", "CodeHub", "Shopfront", "Sitebuilder", "Photo Studio", "Motion Studio", "Cut Studio". Links "READ LONGFORM ARTICLES" and "READ LINKNET NEWSLETTER"; text line "© 2026 Lina Bergstrom Lab".

**Contact (end of page, no separate footer):** the hero scene returns with "GET IN TOUCH" across the character's black shirt, the email link "hello@linabergstromlab.example" with a "Copy email address" button, and links "LINKNET", "SHOWFOLIO", "RESUME". A link "Lina Bergstrom Lab, Honorable Mention on Laurel Awards" is on the page.

## §8 Components and interaction
- No spinner or progress indicator on first load; the hero appears at once. The character animates in after an initial name-only view and waves; floating icons and birds animate in the hero.
- Scrolling drives gradual scene changes: the rippling "step inside" transition, a colour change per chapter, and the horizontal Work strip.
- Hovering shows a blue Vector Studio-style selection outline with a size label and a blue cursor tooltip ("Lina Bergstrom Lab", "Your turn", "Click for sound"). Whether this is a deliberate site feature or a browser overlay could not be determined.
- The sound control reads "SOUND ON" and is shown pressed, but no audio was heard; do not claim music plays.
- No autoplay video; project visuals are static illustrated thumbnails. No carousel auto-advance.
- Scroll behaviour: one PageDown in the hero does not visibly advance; repeated scrolling advances the journey; the header buttons WORK/ABOUT/CONTACT jump to their sections.
- The chapter ruler shows all seven labels once scrolling begins.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Hero character appears | Load | Appears after the name-only view | not recorded | Verified |
| 2 | Character waves | Load | CSS wave | not recorded | Verified |
| 3 | Floating icons and birds | Load | Icons float, stars twinkle | float 3.8-6.2s ease-in-out alternate (delay 0-1.1s); twinkle 2.4s | Verified |
| 4 | "Step inside" ripple | Scroll | Rippling concentric rings | not recorded | Verified |
| 5 | Scene colour change per chapter | Scroll | Mauve, steel blue, dark purple, teal, dusty rose | not recorded | Verified |
| 6 | Work strip | Scroll | Cards slide horizontally with vertical scroll | not recorded | Verified |
| 7 | Hover selection outline | Hover | Blue outline, size label, cursor tooltip | not recorded | Verified |
| 8 | Chapter ruler | Scroll | Seven labels appear once scrolling starts | not recorded | Verified |
| 9 | Header buttons jump | Click | Not clicked | not recorded | Unverified |
| 10 | Sound toggle | Click | Not toggled; equaliser 900ms ease-in-out infinite when on | 900ms / 1.6s | Unverified |
| 11 | "Copy email address" | Click | Not clicked | not recorded | Unverified |
| 12 | Project cards | Click | Not clicked; case-study viewer opens with clip-path 700ms cubic-bezier(.7,0,.2,1) | 700ms | Unverified |
| 13 | Loader | Load | None | n/a | Does not exist |
| 14 | Autoplay video | Load | None | n/a | Does not exist |
| 15 | Carousel auto-advance | Load | None | n/a | Does not exist |
Other measured loops: flag wave 1.6s; moon bob 3.2s; scroll hint bob 1.8s; film grain 700ms steps(1); typing 1.2s; general transitions 200-550ms cubic-bezier(.2,.8,.2,1).

## Responsive
Only desktop was observed. The original uses a breakpoint at 720px; the main title scales min(15vw, 26vh) on desktop and larger on small screens. Stack the content below 720px.

## What Does Not Exist
A loader; autoplay video; a separate footer; prices or payment information; a cookie dialog; any working /pricing, /about, /blog, /contact or /careers page.

## Build
One `index.html` with inline CSS and JS. Frame, fixed header, chapter ruler, seven full-screen scenes, scroll-driven transition and horizontal Work strip, CSS characters and icons, hover outline, non-playing sound toggle.

## Verify
- The five work cards read exactly as listed, with the years and tags.
- "7+ years" and "300+ families" appear; "(05)" labels the Work section.
- Reduced motion keeps scenes static.
