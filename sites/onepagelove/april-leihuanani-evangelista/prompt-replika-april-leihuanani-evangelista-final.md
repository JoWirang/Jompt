# Arjun Mehta Plus — Marketing & Content Creator Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds scrapbook-style personal portfolios exactly as observed, without inventing copy.

## Goal
Build a 1:1 replica of the one-page portfolio of Arjun Mehta Plus (arjunmehtaplus.example), a fictional Southern California brand strategist, content creator and model, plus the Privacy Policy page as a second view. One self-contained `index.html`, inline CSS and JS, no external assets, no `<video>` or `<audio>` (brand videos become static poster placeholders with a play icon and "0:00 / duration").

## Rules
- Copy text verbatim, including "I'm a Arjun Mehta Plus based in Southern California".
- Colours (visual estimates): black `#0E0E0E` (hero collage, main text), white `#FFFFFF`, pink push pins `#F4A7C3`, cream paper `#F2EDE4`, grey secondary text `#6B7280`.
- Type: large serif / grotesque display for the name, regular sans for body, all-caps section titles. Generic font stacks only.
- Sticky header. Load fades from white to black to content (about 6–8 s observed; use a short, non-blocking fade). Sections appear on scroll.
- No marquee, counter, typing effect, named loader, cookie banner, pop-up or modal.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Tab title "Arjun Mehta Plus | Arjun Mehta Plus". Portfolio for account management, social strategy, content creation and modelling/UGC. Other sub-paths redirect home; only the Privacy Policy is a second page.

## §2 Header (sticky)
"Arjun Mehta Plus" with a small headshot, "ABOUT ME", "SERVICES", "MY WORK", "CONTACT ME".

## §3 Hero
"Marketing & Content Creation" / H1 "Arjun Mehta Plus" / link "VIEW THE GOODS". Black scrapbook collage: polaroid portraits, torn paper, pink push pins, a "PARIS FRANCE" travel stamp (CSS placeholders).

## §4 Who I am / About
"WHO I AM" — "I'm a Arjun Mehta Plus based in Southern California, helping brands grow through thoughtful storytelling and performance-driven content." with "long-term" circled. "More to Know ABOUT ME" / "Hi, I'm Arjun Mehta Plus, a brand strategist and content creator who is constantly on the move" / "Experience" / "With 3+ years of experience in marketing, content, and brand campaigns".

## §5 My values
"MY VALUES": "Strategy with Purpose.", "Creativity that Connects.", "Execution that Delivers.", "Collaboration over Ego."

## §6 Services
"SERVICES". "(01)" "Social Strategy for Brands": "Creative Direction", "Influencer Campaigns", "Social Strategy", "Content Planning", "Launch Support". "(02)" "Content Creation & Modeling": "Ads Content", "Lifestyle & Product Modeling", "Travel Shoots", "UGC Content", "Campaign Shoots", "Social Content".

## §7 Work
"Creative Work THAT DRIVES GROWTH". "MARKETING EXPERIENCE" — "I've worked as an Account Manager and Social Media Strategist across consumer, food & beverage, lifestyle, wellness, and hospitality brands". "VIDEO PROJECTS" with "PREVIOUS" / "NEXT" and eight video tiles (play button, scrubber at 0): "Vista Visors" 0:10, "Hotel del Corazón" 0:25, "Clean Breeze" 0:11, "Lumen Mushrooms" 0:07, "Odorless Co" 0:11, "Biscuit & Sweet Pop" 0:06, "Cristalle Jewelry" 0:23, "Wagon Home" 0:05. No autoplay.

## §8 Content creation
"CONTENT CREATION EXPERIENCE" — "I've been part of lifestyle campaigns, product launches, UGC-style content, and destination shoots". "Visual Work" ("FEATURED").

## §9 Brands
"BRAND CAMPAIGNS" / "TRUSTED BY BRANDS LIKE": "ClipCam, Tidepool, Rexa, VanZipline, Buena Ola, Coral Point Resort, Pixelate Phone, Rancho Verbena Resort & Spa, Hotel del Corazón, Roam, Vista, Voyra, Wagon, Clean Breeze, Lumen, Odorless Co, Cristalle, YAH!, Biscuit & Sweet Pop".

## §10 Modeling
"On Camera: MODELING PORTFOLIO" / "With over 30 shoots behind me".

## §11 Contact
"Ready to Start? LET'S TALK" / "Have a brand, campaign, or idea in mind? I'd love to hear about it." / "1) Social-first brand strategy" / "2) Influencer & content campaigns" / "3) Creative production & ads" / "4) Modeling & UGC" / "LET'S CONNECT" / "HIT ME UP NOW" / "DROP A MESSAGE BELOW AND I'LL GET BACK TO YOU SHORTLY". Form fields "Name", "Email", "Text", button "SEND REQUEST" (non-functional).

## §12 Footer
Pills "Email", "LinkedIn", "Instagram", "Pinterest", "©2026"; "Southern California, USA"; "All rights reserved.", "Privacy Policy", "/Dev. by Fernway.Studio".

## §13 Second view — Privacy Policy
H1 "PRIVACY POLICY" / "This Privacy Policy applies to this website and any related services offered through it." / headings "INFORMATION I COLLECT", "HOW YOUR INFORMATION IS USED" (body text not recorded — do not invent).

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Slow fade-in: white → black → content | load | Verified (duration not recorded) |
| 2 | Sections appear | scroll | Verified |
| 3 | Sticky header | scroll | Verified |
| 4 | Video playback | click play | Not tested — static |
| 5 | VIDEO PROJECTS carousel | PREVIOUS / NEXT | Not tested |
| 6–8 | Hovers, "VIEW THE GOODS", form submit | various | Not tested |
| 9–13 | Marquee, counter, typing, loader, cookie banner | — | Do not exist |

## Responsive
Breakpoints in source CSS: 768px and 1024px; stack services and video tiles below 768px.

## What Does Not Exist
No 404 pages, no marquee, counters, typing, loader, cookie banner, pop-ups or modals.

## Build
One `index.html`; JS handles the load fade, scroll reveals, the PREVIOUS/NEXT strip scroll and the Privacy view switch.

## Verify
- Sections in the order above; eight video tiles with their durations.
- Nineteen brand names listed verbatim.
- Privacy view shows only the H1, subtext and two headings.
- No external requests, no `<video>`.
