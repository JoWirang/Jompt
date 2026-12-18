# Vespera Studio — AI Creative Studio Web App (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds web-app home screens exactly as observed, without redesigning or inventing anything.

## Goal
Build a 1:1 replica of the Vespera Studio home screen (vesperastudio.example), a fictional all-in-one AI creative studio: light-grey app shell with a fixed top bar and left rail, a generative prompt box, galleries, a model list, a SAR pricing teaser and a giant footer wordmark. One `index.html`, English copy verbatim.

## Rules
- Copy text and prices verbatim. Currency is SAR as written ("SAR43.02"); never convert. Report the VAT contradiction as-is (teaser "exclude VAT", pricing page "incl. VAT").
- Add no pages, plans, testimonials or sections. Gallery and template images are CSS-gradient panels; the "Video 0:08" card is a labelled panel with a play triangle, not a video.
- No `<img>`, `<video>`, `<audio>` or external files; generic humanist sans stack.
- The page H1 is "Vespera Studio: Your all-in-one AI creative studio" (visually hidden); "Create anything" is display text, not a heading.
- Respect `prefers-reduced-motion`. No loader or cookie banner.

---

# Replica Specification

## §1 Identity
- Name: Vespera Studio. Tab title "Vespera Studio: Your all-in-one AI creative studio". Meta description: "Vespera Studio gives you the speed, control, and creative freedom to go from idea to high-quality content. Generate images, video, audio and more with 30+ AI models, all in one place."
- Tokens (from the stylesheet): background #f8f8f8 (dark #1b1b1b), text #222 (dark #e6e6e6), secondary #787878, links #0069eb, red #eb1000, white cards. Purple "Buy now" button (hex not verified). Text sizes 14/15/16/28px.

## §2 Shell: announcement, top bar, left rail, floating card
- Black announcement bar (scrolls away): "Black Friday is on. Save up to 60% on select Vespera Studio plans for the first 6 months. Ends Dec 6." — "See plans" — "×".
- Top bar (fixed): logo "Vespera Studio"; "Pricing"; purple "Buy now" with crown icon; "Help and feedback"; app-switcher grid icon; "Sign in".
- Left rail (fixed): "Home", "AI Assistant" (Beta), "Generations"; "MAKE & EDIT": "Image", "Video", "Audio", "Design" (Beta), "Quick actions"; "MORE TOOLS": "Boards", "Graph" (Beta), "Builder" (Beta), "Custom models", "Production", "Stock"; bottom "Toggle size", "Theme".
- Fixed card bottom right: "NEW IN Vespera Studio" / "Vespera Studio Image: edit any image your way and change just the part you want." / "Try now".

## §3 Hero
Display text "Create anything"; copy "Dream it. Describe it. Make it with AI — images, videos, audio and designs." Prompt box placeholder "Describe what you want to generate"; toggle "Image" / "Video"; chip "HALCYON Image 1 · 16:9 · 2K"; arrow button "Generate"; "+ Add an image?". "Try these prompts": "Make a banner ad…", "Generate a music video…", "Make a video from an image…", "Create a poster…", "Make a video about dogs…". Promo "Get up to 50% off Vespera Studio Pro for 6 months for a limited time" — "Explore plans".

## §4 Quick actions and templates
- "Quick actions": Text to image, Text to video, Text to audio, Edit image, Edit video, Text to design, Generate avatar, Edit audio, Remove background, Resize image, Restyle video, Upscale image, Generate speech, Generate sound effect.
- "Explore trending templates" + "See all": Create a Photogram post; New year fireworks; A vintage-style photo; A cute robot; A festive birthday card; A serene landscape photo; A realistic avatar of a woman; A cute cartoon character; A cute cartoon character of a pig; A black-and-white cityscape.

## §5 Get inspired
"Get inspired" / "Made with Vespera Studio" — horizontal gallery; creator names Pixelry, NikaLane, Sana Velova, Dara S, Fabio, Zeno Karas, Jonah Okafor, Jessamy, Evadne, Marisol; sample captions "Create a realistic image…", "Generate a video of a beautiful lady…"; one card labelled "Video" with a play triangle and "0:08".

## §6 Models
"Check out Vespera Studio, our most loved models": "Vespera Studio Image 1" (Photorealism), "Vespera Studio Video 1" (Realistic), "Vespera Studio Speech 1" (Voice); "AI Assistant" — "New to Vespera Studio?" — "Ask me anything". Model list: Gemmel 3 Pro (Image), OpenLattice GLT Image 1.5, Vireo 3.1, Raceway Gen-4, Ideagraph 3, FLARE.1 Context, Lumen Beam 3, Pixa 2.2, Tourmaline, Moonhollow Mara, TwelveTone, Vespera Studio Image 1, Vespera Studio Video 1, Vespera Studio Speech 1, Vespera Studio Audio 1, Vespera Studio 3D Models.

## §7 Plans, steps, tools, footer
- "There's a Vespera Studio plan for every creator" — "Save up to 60% through Dec 6"; toggle "Monthly" / "Annual"; "Compare plans". Free "SAR0.00"; Pro ~~SAR86.17~~ "SAR43.02"; Pro Plus ~~SAR215.05~~ "SAR85.94"; Premium "SAR862.50". Note "All prices are in Saudi Riyal and exclude VAT."
- "From an idea to finished — all in one place": "1 Start with an idea", "2 Generate", "3 Edit", "4 Refine" (start in AI Assistant with Gemmel or ChatLattice, generate with Vespera Studio or Vespera Studio Video, edit in place, refine).
- "Explore Vespera Studio tools": Image, Video, Audio, Design, Boards, Custom models, Production, Quick actions.
- Footer columns: "Explore Vespera Studio tools" (same eight); "Get inspired" (Browse templates, Generations, Popular models); "Get started" (Vespera Studio pricing, AI Assistant, Student discounts); "About Vespera Studio" (About us, Newsroom, Careers, Investor relations, Trust center); "Support" (Contact us, Vespera Studio Community, Help Center, Get help with Vespera Studio ID, System requirements, Vespera Studio Product licenses); "Legal" (Privacy, Terms of use, Cookie settings, Do Not Sell or Share My Personal Information, Ad Choices, Accessibility). Globe "Change region" + "English (US)". Giant "Vespera Studio" wordmark. No copyright line.

## §8A Motion Table
| # | Motion | Trigger | Duration | Status |
|---|---|---|---|---|
| 1 | Blank panel, then content appears | load | not recorded | verified |
| 2 | Top bar and left rail stay fixed | scroll | — | verified |
| 3 | "NEW IN" card stays fixed bottom right | scroll | — | verified |
| 4 | Announcement bar scrolls away | scroll | — | verified |
| 5 | Gallery reveal, hovers, modals | — | not recorded | not verified — keep minimal |

## Responsive
Only desktop (1919×998) observed. Under 900px hide the left rail and stack grids to two columns.

## What Does Not Exist
No loader, no cookie banner, no copyright line, no real video, no annual prices.

## Build
One `index.html`, inline CSS and JS: fixed top bar and rail, prompt box with working Image/Video and Monthly/Annual toggles (Annual shows the same prices), gradient cards, dismissible announcement and floating card.

## Verify
- Section order: announcement, hero, quick actions, templates, gallery, models, plans, steps, tools, footer, wordmark.
- Four SAR teaser prices exact; no external requests.
