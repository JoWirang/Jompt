# Forma Lab Works — Agency Showcase, Pinned Glass-Crystal Canvas (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds sites 1:1: pinned full-screen canvases, scroll-linked sequences, glass and starfield imagery, and bold condensed type.

## Goal
Build a 1:1 replica of the Forma Lab Works showcase (observed 27 Nov 2026, desktop 1919x998, homepage loaded twice): one pinned canvas that presents 9 projects one at a time through a rotating glass crystal, plus a second case-study view, both in one `index.html`. Copy text verbatim; add nothing the specification does not list.

## Rules
- Copy text verbatim, including capitalisation and punctuation. Text that is all caps in the original is written in caps in the HTML (no `text-transform`).
- Keep original oddities as they are: "It was not just as a keepsake"; the first project name starting with a Cyrillic-style "С" in the page data ("Сoinvault x Bay Hawks") while the visual and project 5 use a Latin "C"; "Verdant Wellness3D body systems experience" (no space); lower-case "ai", "gen z", "dentara's", "3d product visualization" in descriptions against capitalised tags "AI", "3D". The doubled link text "VIEW CASE STUDY VIEW CASE STUDY" is written once. Cut-off text ("DIGITAL STORYTEL…", "WEB EXPERI…") stays cut off.
- Keep numbers exactly: 9 projects, "Forma Lab Works 2025.", "50K–100K", "100K–300K", "300K+". The preloader counts with a JS counter (observed 0% -> 16% -> 25% -> 40% -> 100% over about 110 seconds in a slow environment); never hardcode one final percentage. A short replay is acceptable.
- No cookie banner, newsletter, extra badge, marquee, login or age gate. The sound toggle is a silent control: no audio plays and there is no `<audio>` tag. No `<video>` tag.
- One self-contained `index.html`: inline CSS and JS only, no external resources, generic font stacks. The glass-crystal canvas is a labelled placeholder (black, starfield, a cluster of glass cubes and spheres drawn with CSS/SVG); project images are labelled placeholders.
- Do not invent hex codes or font names (colours and type are described in words only). Do not beautify or redesign. Respect `prefers-reduced-motion`.
- The contact form on the case-study view is shown but never submitted.

---

# Replica Specification

## §1 Identity
Forma Lab Works: an agency portfolio showcase. Browser title "Forma Lab Works". English. No cookie banner, login or age gate. A sound toggle sits in the top bar. The environment was very slow: the first load stayed at 0% for 20+ seconds; this is recorded, not a site defect.

## §2 Site map
Homepage: a single pinned canvas (top bar, hero in two states, 9 projects one by one, footer). Second page: the case study "Coinvault & Coast Sails Digital Activation", opened from "VIEW CASE STUDY", with different navigation and footer. No other page was opened.

## §3 Colour (words only)
Black homepage with white text and a starfield behind the hero. The glass crystal is grey and white. "VIEW CASE STUDY" buttons are blue (active project) and dark grey (others). The floating project-name pill is blue; tag pills are white with black text. The case-study page has a pale blue-grey background with black text. Measured tokens: blue #0004EB, pale whites #D6E3FC / #D9E0ED / #D2E0FF, near-blacks #050516 / #020411.

## §4 Typography
Pixel-style blocky logo; a handwritten script for "Showcase"; small typewriter-style (mono) labels; bold condensed all-caps sans headings. Use generic families by role.

## §5 Layout
Top bar: pixel logo "Forma Lab Works" with a script "Showcase" on the left; nav "Agency", "Labs", "Storytelling"; a sound toggle; a white button "Send email" with an arrow on the right. Black hero with starfield and a cluster of glass cubes and spheres in the centre. Nine projects appear one at a time, each refracted through the rotating crystal, with a "VIEW CASE STUDY" button, an "Info" paragraph and tag pills; a blue pill holding the project name floats over the crystal during transitions. Footer: "WITH US IT HAPPENS." / "hello@formalabworks.example", links "X", "INSTAGRAM", "LINKNET".

## §6 Homepage, in order
1. Top bar.
2. Hero state 1: "We craft interactive websites that make brands impossible to ignore. Let's make your brand impossible to ignore." and a "GET STARTED" button with a pixel arrow.
3. Hero state 2 (after scroll): "STEP INTO THE YEAR" / "Forma Lab Works 2025." / "WE TURNED EVERY SCREEN INTO A STORY" / "WEB 3D, MOTION & INTERACTIVE EXPERIENCES", plus small labels partly hidden behind the crystal: "Forma Lab Works WEBSITES", "DIGITAL STORYTEL…" [cut off], "WEB EXPERI…" [cut off].
4. Projects 1-9 (below).
5. Footer.

### The nine projects (verbatim)
1. "Сoinvault x Bay Hawks" — "A mobile-first collectible experience built for game-day energy, blending motion, storytelling, and seamless on-chain minting for fans." Tags: Sports, Brand activation, 3D, On-chain.
2. "Cloudforge Agentcore 360 platform" — "An interactive storytelling experience that translates complex ai and platform capabilities into a clear, engaging visual journey." Tags: AI, Enterprise, B2B, Product marketing.
3. "Mode Business | Rivalry Lab x Gen Z interactive report" — "An editorial-style digital experience built to present gen z insights in a way that feels visual, dynamic, and easy to explore." Tags: Editorial, Interactive, Storytelling, Data-driven, Brand experience.
4. "AMX AI Factory interactive event experience" — "A stylized 3D world that showcases AMX's data center and ai infrastructure through Forma Lab Works storytelling and product-driven scenes." Tags: Enterprise tech, Event experience, 3D, Storytelling, Product visualization.
5. "Coinvault x Coast Sails collectible" — "A fast, high-impact digital experience designed for live momentum, where fans could mint and collect in a smooth mobile flow." Tags: Sports, Web3, Collectible, Brand activation, Mobile.
6. "Forma Lab Works ValenTime Forma Lab Works storytelling" — "A playful seasonal microsite where visitors create and share custom hearts through an expressive, interactive visual experience." Tags: Microsite, 3D, Seasonal campaign, Interactive, Storytelling.
7. "Dentara Vision product launch page" — "A premium product launch page for dentara's first intraoral scanner, built to create a first-scroll wow moment while driving demo requests and supporting the broader campaign rollout." Tags: Healthtech, Product launch, Landing page, 3d product visualization.
8. "Verdant Wellness 3D body systems experience" — "An Forma Lab Works summit experience that turns complex lab testing into guided exploration — from body overview to system-level insights and test deep dives with videos and case examples." Tags: Healthtech, Event experience, 3D, Forma Lab Works, Data visualization.
9. "Jada Dennis website" — "A personal storytelling platform designed to introduce a new voice at the intersection of health, technology, and future-focused ideas." Tags: Storytelling, Forma Lab Works website, Editorial experience, Interactive.

## §7 Second view — case study "Coinvault & Coast Sails Digital Activation"
Nav "WORK", "AI TRANSFORMATION", "OUR STORY", "LABS", "INSIGHTS", "CONNECT". Heading "COINVAULT & COAST SAILS DIGITAL ACTIVATION". "CLIENT — Coinvault". "DELIVERABLES — Digital activation experience for Coinvault and Coast Sails". "VISIT WEBSITE →". "INVOLVEMENT — UI/UX Design, Front-end Development, Back-end Development". "RESULTS — For one night only, fans attending the Coast Sails game were invited to mint a free digital collectible, powered by Coinvault and built by Forma Lab Works. The experience was designed to be fast, mobile-first, and deeply integrated with the rhythm of the game itself. As the tension on the court built toward a dramatic last-second victory, fans were simultaneously able to claim a unique on-chain NFT. It was not just as a keepsake, but as a ticket to real-world perks, including exclusive jerseys and the chance to meet a star player during the game. Users experienced Web3 in real-time, which was brought to life in the heart of the arena." "MORE INFO ⊕". Headings "BRINGING THE ENERGY OF GAME NIGHT INTO FANS' HANDS", "MAKING ON-CHAIN MINTING EFFORTLESS", "VIDEO-LED, FAN-FIRST EXPERIENCE" ("Unlike our Bay Hawks project (which was built in 3D), this one was centered around high-quality video."), "A WIN, ON AND OFF THE COURT". "MORE PROJECTS": "Bastion Website — Website Design And Development", "Cloudforge OEHU Website Redesign — Website Redesign For Cloudforge's Office Of Ethical & Humane Use", "Cloudforge Agentcore 360Platform — Interactive 3D Platform, Visualizing The Unified Cloudforge Platform Ecosystem." Contact block: "LET'S TALK ABOUT YOU, YOUR COMPANY, YOUR PRODUCT, AND YOUR GOALS." / "WITH US IT HAPPENS." / "WE WOULD LOVE TO HEAR FROM YOU." with fields "Your name", "Your email", "Your project is about", "PROJECT BUDGET (USD)" radio options "50K–100K", "100K–300K", "300K+", button "SEND", message "THANK YOU" (form not submitted). Footer: "Let's grab some coffee." / "We are based in Los Angeles but often come to San Francisco ☕" / "hello@formalabworks.example" / "Work", "Our story", "Insights", "Connect", "Privacy policy", "Linknet", "Instagram", "Drafted", "X", "HOME".

## §8 Components and interaction
- **Preloader:** black screen, pixel logo "Forma Lab Works" and a percentage at bottom left, counting upward.
- **Crystal:** the glass crystal rotates slowly and continuously by itself; its position differs between captures.
- **Scroll:** the hero is pinned; several pages of scroll advance the hero statement and crystal before the projects start; each project needs several pages of scroll; project image/text refracts and changes inside the crystal.
- **Transitions:** a blue pill with the project name floats over the crystal; the active "VIEW CASE STUDY" button is blue, the others dark grey.
- **"GET STARTED":** jumps straight to project 1 with no motion. **Hover on "Agency":** the word turns blue with an underline, no motion; other nav links stay white.
- Sound toggle: static control, no audio. "VIEW CASE STUDY" opens the second view inside the same file. Everything else is inert.
- Measured CSS: link transitions 0.3s ease-in-out; header hide 0.5s with a 2s delay; start-button circle bounces 2s infinite on hover (transform 0.26s ease-out); default transition 0.15s.

## §8A Motion Table
| # | Motion / element | Trigger | Status | Timing |
|---|---|---|---|---|
| 1 | Preloader counts 0% -> 16% -> 25% -> 40% -> 100% over about 110s; first load stuck at 0% for 20s+ | Load | Verified | not recorded |
| 2 | Glass crystal rotates slowly and continuously; position differs per capture | Automatic | Verified | not recorded |
| 3 | Pinned hero: scroll advances hero statement and crystal; project image/text refracts inside the crystal | Scroll | Verified | not recorded |
| 4 | Blue project-name pill floats over the crystal during transitions; active button blue, others dark grey | Scroll | Verified | not recorded |
| 5 | "GET STARTED" jumps to project 1 (instant) | Click | Unverified | not recorded |
| 6 | "Agency" hover: blue and underlined | Hover | Unverified | not recorded |

## §9 Flow
Load -> preloader -> hero state 1 -> scroll -> hero state 2 -> 9 projects through the crystal -> footer. "GET STARTED" jumps to project 1; "VIEW CASE STUDY" opens the case-study view.

## §10 Responsive
Only 1919x998 was observed; tablet and mobile are not verified.

## What Does Not Exist
A cookie banner; a login or age gate; autoplay video; audio; a carousel or marquee; a submitted form.

## Build
One `index.html`: preloader counter, CSS/SVG glass-crystal placeholder that rotates continuously, scroll-linked project sequence, floating pill, instant "GET STARTED" jump, case-study view, silent sound toggle.

## Verify
- Nine projects appear in the order above with their tags.
- The case-study results paragraph keeps "It was not just as a keepsake".
- The budget options read "50K–100K", "100K–300K", "300K+".
