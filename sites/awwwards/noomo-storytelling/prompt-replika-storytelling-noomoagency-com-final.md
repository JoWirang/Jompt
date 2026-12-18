# Draftline — Digital Storytelling Studio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds sites 1:1, including sites whose main experience never rendered during observation, by imitating exactly what was visible.

## Goal
Build a replica of the Draftline site in one `index.html` with two views. View 1 is the Draftline storytelling page as it was actually seen (observed 26 Nov 2026, live browser, reloaded twice): a pale lavender screen with one small dark pixel bird in the centre under a full-screen loader that never goes away. View 2 is the studio's agency page, which did load when opened directly: a pale loader with the wordmark, then a hero, services, clients, "DIGITAL MADE HUMAN", insights, contact form and footer. English copy, verbatim.

## Rules
- Key finding: the main page never rendered visibly in the observation. The replica copies only what was visible there (flat pale lavender screen, one small dark pixel bird in the centre that changes shape slightly between captures). All text from the page structure that was never visible (see §12) is recorded in this prompt only and is NOT shown in the build.
- Clicks on the bird, on the "Click to start" circle and on the footer "Agency" link all did nothing because the loader covered them: in the replica they do nothing.
- View 2 copy is verbatim; cut-off texts stay cut off ("STORYT", "expe", "exper").
- One self-contained `index.html`: inline CSS and JS only, no external resources, generic font stacks. No `<video>` or `<audio>` tag; the floating 3D blocks are CSS shapes.
- No cookie banner, no login, no prices. "PROJECT BUDGET (USD)" lists ranges, not prices. The contact form is never submitted.
- Colours and type are described in words only (no hex or font names were published). Respect `prefers-reduced-motion`. Desktop only was observed.

---

# Replica Specification

## §1 Identity
- Site: Draftline (draftline.example), a studio/agency experience. Tab title of the main page: "Draftline | The Draftline of digital Draftline". The agency page tab title: "Digital Design & Creative Technology Agency | Draftline".

## §2 Site map
Two parts: the Draftline page (loader only) and the agency page (reached by opening the address of the "Agency" link directly; in the replica reached by the hash route `#/agency`). There is nothing behind a login.

## §3 Palette (described, no hex published)
Main page: an almost entirely flat pale lavender screen with one small dark pixel bird. Agency page: pale blue-grey field, giant thin black capital letters, white floating 3D block shapes, a pale loader with the wordmark.

## §4 Typography
No letters rendered on the main page. On the agency page: giant thin black capitals for the hero. No font names or weights were published; weights are not guessed.

## §5 Layout (main page)
Load 1 and load 2 were identical: a plain lavender screen with a small pixel bird that flaps or changes shape slightly between screenshots. No heading, text or navigation rendered, even after 15 seconds or after scrolling (the scrollbar exists and the page scrolls, but nothing new shows).

## §6 Order of sections
**Main page:** (1) full-screen pale lavender loader with the pixel bird; nothing else visible.
**Agency page:** (1) pale loader of about 10 seconds with the wordmark "Draftline"; (2) hero "WHERE YOUR STORY MEETS CREATIVE TECHNOLOGY" with floating white 3D blocks, small bottom-right text and "SCROLL" bottom centre; (3) top nav; (4)-(6) intro headings and text; (7) services (10 items); (8) clients (20 names); (9) "DIGITAL MADE HUMAN"; (10) summary statement and sub-services; (11) "OUR INSIGHTS" (5 items); (12) contact with form; (13) footer.

## §7 Agency page content
- **Hero:** "WHERE YOUR STORY MEETS CREATIVE TECHNOLOGY" in giant thin black capitals on a pale blue-grey field, floating white 3D blocks, small bottom-right text "Independent partner for enterprise teams building smarter, AI-ready digital experiences." and "SCROLL" bottom centre.
- **Top nav:** logo "Draftline", "WORK", "AI TRANSFORMATION", "OUR STORY", "LABS", "INSIGHTS", "CONNECT".
- **Headings:** "Draftline HELPS ENTERPRISE TEAMS SHAPE HOW THEIR BRAND, PRODUCTS, AND PLATFORMS SHOW UP ACROSS DIGITAL." Then, cut off, "FROM CORPORATE WEBSITES AND AI EXPERIENCES TO PRODUCT LAUNCHES AND EVENTS, WE BRING STRATEGY, STORYT". Then, cut off, "We partner with teams at Cloudforge, AMX, Red Stag, HARMON AUDIO, and others to rethink their digital expe".
- **Services (10):** "Enterprise Websites", "Digital Event Experiences", "Corporate & Brand Websites", "Campaign & Product Launch Websites", "Digital AI Transformation", "Video & Motion Production", "Interactive Digital Experiences", "Digital Brand Activations", "3D Product Draftline", "Digital-first Branding".
- **Clients (20):** "Cloudforge", "AMX", "Coinvault", "Red Stag", "Harmon Audio", "Intela | ai.example", "Yarrow Federal Credit Union", "Percivo Health", "Dentara Vision", "Verdant Wellness", "♥‿♥", "Mode Business", "Sunsong", "Cadent Design Systems", "Sky Spire", "OnePath Health", "Midway Finance", "The Craft of Living", "Life Lodge", "Bastion".
- **Sections:** "DIGITAL MADE HUMAN — Technology should serve people. We design around how they think, explore, and interact, making exper" (cut off); "WE TURN COMPLEX PRODUCTS, SYSTEMS, AND STORIES INTO CLEAR, DISTINCTIVE DIGITAL EXPERIENCES, BUILT TO PERFORM, SCALE, AND EVOLVE." with sub-services "Enterprise websites", "AI-ready websites", "AI integrations", "Interactive Draftline", "Product launches and campaigns", "Event experiences and activations".
- **"OUR INSIGHTS" (5):** "Designing Mode Business' Gen Z Report: Interactive Editorial Website" — "Jan 8, 2026"; "The Draftline of Digital Draftline or How to Tell the Story Without Words" — "Jul 28, 2025"; "Draftline ValenTime, an Immersive Draftline About Love" — "May 1, 2025"; "AI-powered Brand Activation: Building Interactive 3D Music Experiences" — "Nov 06, 2024"; "Elevate Marketing and Sales by Using Immersive Web Experiences" — "May 10, 2024".
- **Contact:** "LET'S TALK ABOUT YOUR COMPANY, YOUR PRODUCTS, YOUR GOALS, AND WHAT YOU WANT TO BUILD NEXT.", "WITH US IT HAPPENS.", "TELL US WHAT YOU'RE WORKING ON."; fields "Your name", "Your email", "Your project is about"; "PROJECT BUDGET (USD)" with options "50K–100K", "100K–300K", "300K+"; button "SEND"; "THANK YOU".
- **Footer:** "Work", "Our story", "Insights", "Connect", "Privacy policy", "Linknet", "Instagram", "Drafted", "X", "hello@draftline.example", "Let's grab some coffee.", "We are based in Los Angeles but often come to San Francisco ☕".

## §8 Components and interaction
Main page: the loader covers everything and never leaves; only the pixel bird changes shape subtly; clicks do nothing; the scrollbar exists. Link count in the page structure changed between observations (157 refs, then 43), meaning sections appear and disappear in the page tree. Agency page: pale loader about 10 seconds with the wordmark, then the hero; contact form not filled.

## §8A Motion Table
| # | Motion / element | Trigger | Status | Timing |
|---|---|---|---|---|
| 1 | Pale lavender screen with a small dark pixel bird; loader never leaves | Load, main page | Verified | not recorded |
| 2 | Pixel bird changes shape slightly between captures (flapping) | Load / scroll | Verified | not recorded |
| 3 | Scrolling moves the page (scrollbar) but shows nothing new | Scroll | Verified | not recorded |
| 4 | Clicks on the bird, the "Click to start" circle and the footer "Agency" link do nothing (covered) | Click | Verified | not recorded |
| 5 | Pale loader of about 10 seconds with the wordmark "Draftline", then the agency hero | Load, agency page | Verified | not recorded |
| 6 | "Click to start" enters the experience | Click | Unverified | not recorded |
| 7 | All animation inside the experience (text reveals, case studies) | — | Unverified | not recorded |
| 8 | Footer/menu links "Agency", "Labs", "Contact", "Home", "Instagram", "x", "Linknet" | Click | Unverified | not recorded |
| 9 | Agency contact form | Fill / send | Unverified | not recorded |
| 10 | Any animation duration | — | Unverified | not recorded |
Measured CSS belonging to the unseen experience (not mapped to any row): hero letter pop 0.7s cubic-bezier(.19,1,.22,1); hero title entrance 1s cubic-bezier(.19,1,.22,1); title glow idle 4s ease-in-out after 1.1s infinite; hero lines 1s infinite; rotating element 4s linear infinite; default transition 0.15s.

## §9 Flow
Open the main page -> pale lavender screen with the pixel bird -> every click does nothing. The agency page, opened directly: pale loader about 10s -> hero -> headings, services, clients, "DIGITAL MADE HUMAN", insights, contact, footer. No transaction or submission.

## §10 Responsive
Desktop only; tablet and mobile not verified.

## What Does Not Exist
Rendered headings, text or navigation on the main page; prices; a cookie banner; a login or paywall.

## §12 Page-structure text that was never visible (record only, do not build)
- Links/labels: "Agency", "Labs", "Contact", "Home", "Instagram", "x", "Linknet", hello@draftline.example, "Scroll to explore", "Click to start" (twice), "Let us help you tell your story the way it was meant".
- Headings (spacing as read): level 2 "The powerof digital"; level 1 "Draftline".
- Paragraphs (as read, typos kept): "In a world that's constantly shifting," / "what whatguides us through change, reinvention, and the unknown–" / "Stories emerge through" / "The best stories don't just speak tous us. They invite us inside." / "Draftline is much more than words." / "It is how a spark becomes a fire." / "Draftline is what you see, feel, hear,interact with." / "is narrative." / single words "Light", "Spirit", "Sound" / "How can the story live at the heart of the experience?" / "Where stories become experiences".
- Four advice blocks: "Start with clarity" (know what you're trying to say; if the core message isn't clear, the story falls apart); "Let the story guide design" (every animation, interaction and visual should serve the narrative); "Experiment and iterate" (try things, see what clicked, don't be afraid to play); "Make it personal" (the best stories create emotional connections).
- Case studies named: Mode Business' interactive editorial Gen Z Report; Draftline ValenTime (Valentine's Day immersive 3D experience); Reimagine (immersive 3D web experiences); Bay Hawks' Microsite (digital fan experiences); Lynara (a hair product line); Draftline Labs (customisable jellyfish and AI music); Triadbright (a 3D scene that reacts to music); Cloudforge Agentcore ("A new dimension of Draftline").
- Closing lines: "We learn the product, the audience, the priorities, the constraints, and what success actually looks like. That understanding shapes every decision — from the first idea to the final pixel." and "Great stories should reach everyone, everywhere. We adapt each experience across devices and platforms so the story stays clear, intuitive, and engaging — no matter where it's told."

## Build
One `index.html`: the lavender loader view with a small CSS pixel bird (default), and the agency view at `#/agency` with a timed pale loader, hero with CSS 3D blocks, nav, services, clients, insights, contact form (inert) and footer.

## Verify
- The default view shows no text at all.
- Agency lists 10 services, 20 clients and 5 insights with the listed dates.
- Cut-off strings remain cut off.
