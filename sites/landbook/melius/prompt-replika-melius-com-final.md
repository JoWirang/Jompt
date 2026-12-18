# VergeCloud Prime — AI Creative Platform SaaS Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds editorial SaaS landing pages with an elegant high-contrast serif, a floating black nav bar, orange-red pills and soft grain textures.

## Goal
Build a 1:1 replica of VergeCloud Prime (a fictional AI-native operating system for creatives, https://vergecloudprime.example): the homepage plus a Pricing page as a second view in one `index.html`. English copy verbatim.

## Rules
- Copy text verbatim, keep capitalisation and punctuation.
- Keep the price discrepancy exactly as observed and do not reconcile it: cards show Creator US$17, Growth US$43, Professional US$248 per month (annual); the comparison table shows Creator $18, Growth $45, Professional $99+ per month; the FAQ says "Paid plans start at $18 per month".
- The "EXACTLY AS YOU IMAGINED" marquee exists only on the Pricing view.
- Photos and collage tiles are labelled CSS-gradient placeholders; no `<video>`.
- Colours: very light grey page with a fine dot texture, black text, black floating nav bar (#0e0e0e), orange-red pill #f04e23, pale yellow pill, white pricing cards with a pink/orange glow behind Professional, off-black #1a1616, off-white #fafafa.
- Type: elegant high-contrast serif for hero and pricing headings (`Georgia, "Times New Roman", serif`), clean sans for body, buttons and labels, monospace for small labels.
- Untested behaviour (pricing toggles, credit radios, "Show more", tabs Product/Brand/Film) stays static.

---

# Replica Specification

## §1 Identity
VergeCloud Prime — SaaS landing page, English, observed desktop 1919×998. No loader, no cookie banner.

## §2 Header
Floating rounded black bar: wordmark "VergeCloud Prime" with a bowtie mark; nav "Product", "Solutions", "Company", "Creator Program", "Enterprise", "Pricing"; pale yellow pill "Sign In", orange-red pill "Start for Free".

## §3 Hero
H1 "Create anything you imagine". Sub "VergeCloud Prime is the AI-native operating system for creatives — a canvas for ideas, content, and brands. Create, direct, and produce from one place." Black pill "Start creating for free", white pill "Watch demo" (play icon). "No credit card required" · "Free plan available". Floating collage tiles fading in behind and below: "UGC Explainer", "B-roll", "Title sequence", "Product page video", "UGC ad", "Character swap", "Billboard" plus photo tiles (pink trainer, woman talking to camera, green chair, man in office).

## §4 Logo strip
"Powering creative work at" — "Lumina AI", "Querylane", "Tunewave", "Reel24", "Pagewise", "Rampart", "Runline", "Artforge", "Northstar Bros. Media", "ClipTok", "Fizzco", "Brickplay".

## §5 Showcase
"What you can do on VergeCloud Prime"; tabs "Marketing" (selected), "Fashion", "Product", "Brand", "Film". Marketing: "Make on-brand ads with AI agents" / "VergeCloud Prime agents understand your brand, your audience, and your voice — and create ad concepts, scripts, and visuals ready to ship." Cards "Build your brand system", "Make an ad", "Make a poster", "Make a video", "Watch a full campaign". Fashion: "Bring your fashion ideas to life." / "From first sketch to final look — design garments, visualize fits, and create campaign-ready visuals in minutes." Cards "Croquis", "Fabric Swatch", "Garment Mockup", "Campaign Garment". Clicking a tab swaps the panel in place.

## §6 Canvas
"The canvas that thinks with you" / "A shared workspace where ideas, assets, and AI work together." Panels: "One prompt. One canvas. Endless possibilities."; "Collaborate in real time" — "Work with your team on the same canvas, at the same time, from anywhere in the world."; "Your creative memory" — "VergeCloud Prime remembers your brand, your style, and your past work — so every new project starts from what you already know." Agent chat: "I'm thinking of a product launch for our new skincare line. Can you help me create a campaign?" / "VergeCloud Prime is on it" with chips "Create a moodboard", "Write the script", "Design the poster", "Make the video".

## §7 Teams
"Built for teams that create" / "VergeCloud Prime is built for the way modern creative teams work — fast, collaborative, and always on-brand." Cards "Create with AI agents", "Direct every detail", "Ship it everywhere".

## §8 How it works
"How VergeCloud Prime works": "01 Describe your idea", "02 Watch it take shape", "03 Refine and ship" — "Start with a prompt. VergeCloud Prime agents get to work — researching, designing, and creating in real time. You watch it happen, step by step."

## §9 Testimonials
"Loved by creatives everywhere": "VergeCloud Prime has completely changed how our team works. We ship campaigns in days, not weeks." — Sarah L., Creative Director at a global brand; "It's like having an entire creative team on demand. The quality is unreal." — James M., Founder; "We went from idea to launch in 48 hours. VergeCloud Prime is now core to our workflow." — Elena R., Marketing Lead.

## §10 Pricing (home)
Toggles Individual / Team and Annual / Monthly (Annual selected, badge "SAVE UP TO 20%"). Cards: "Creator" US$17 (~~$20~~, "Save 15 %"), "Explore possibilities on VergeCloud Prime", 20,000 credits/mo, "≈ 300 images or 15 videos", Access to all models, Unlimited agent usage, Import custom voices. "Growth" US$43 (~~$50~~, "Save 15 %"), "Start creating on your own", 50,000 credits/mo, "≈ 745 images or 37 videos", Everything in Creator, Up to 3 agent skills. "Professional" US$248 (~~$300~~, "Save 17.5 %"), "Go pro on your own terms", 300,000 credits/mo, "≈ 4,475 images or 220 videos", radios 110K / 300K (checked) / 600K, Everything in Growth, Up to 10 agent skills, Team-chat agent access, Search with AI, AI prompt enhancement, "And more...". Table "Compare plans and find your fit.": Free $0 / month; Creator $18 / month; Growth $45 / month ("MOST POPULAR"); Professional $99+ / month ("BEST VALUE"); Team $63 / seat / month; Enterprise Contact Sales. Credits: Limited Trial / 20,000 / 50,000 / 110,000–600,000 / 70,000 per seat / Custom.

## §11 FAQ (home)
"Is VergeCloud Prime free?" opens: "Yes, you can create a VergeCloud Prime account for free. Generation uses credits — the only way to get credits is through a paid plan or a one-time credit purchase. Paid plans start at $18 per month." Others (answers unobserved): "What is VergeCloud Prime?", "How do credits work?", "What can I create with VergeCloud Prime?", "Is VergeCloud Prime available on desktop?", "Who owns the content I create?", "Can I use VergeCloud Prime for commercial work?"

## §12 Closing + footer
"Ready to create something extraordinary?" / "Join thousands of creatives building the future with VergeCloud Prime." / "Start creating for free" / "No credit card required" / "Free plan available". Newsletter "Don't miss out" / "Enter your email for news and updates" / "Subscribe". Columns PRODUCT (Web app, Desktop app, Models, Docs, MCP, API, and CLI), SOLUTIONS (Marketers, E-commerce, Filmmakers, Branding), PLANS (Pricing, Enterprise), COMPANY (About, Blog, Manifesto, Brand, Contact, Careers), COMMUNITY (Chirp, ProNet, Snapgram, Chatter). Bottom "Status: Up", "© 2026 VergeCloud Prime AI, Inc.", "Terms of Service", "Privacy Policy", "Safety", "Cookie Preferences".

## §13 Pricing view
Title "VergeCloud Prime – Pricing". "Pricing" / "Flexible pricing for every stage of creative work." Same cards and table, collapsed "Show more", repeating marquee "EXACTLY AS YOU IMAGINED", FAQ: "How do credits work?", "Can I cancel or change plans anytime?", "How does Team seat billing work?", "Can you tailor a plan to my team's needs?", "Can I purchase additional credits?", "Who owns the content I create?", "How does VergeCloud Prime handle my data and creations?", "Still have questions?"

## §8A Motion Table
| # | Motion | Trigger | Status | Timing |
|---|---|---|---|---|
| 1 | Hero headline + collage fade in | load | verified | not recorded (source has a 1.4s ease-out fade) |
| 2 | "EXACTLY AS YOU IMAGINED" marquee loops | auto, Pricing | verified | not recorded |
| 3 | Showcase panel swaps on tab click | click | verified | not recorded |
| 4 | FAQ open/close | click | verified | 300ms ease-in-out |
| 5 | Prices change on toggles | click | unobserved | — |
| 6 | Credit radio changes card | click | unobserved | — |
| 7 | "Show more" expands | click | unobserved | — |

## Responsive
Only desktop observed. Breakpoints 640/992/1400px; stack cards to one column under 992px. Max width 1352px.

## What Does Not Exist
Loader, cookie banner, popups, homepage marquee.

## Build
One `index.html`, inline CSS and JS, home and pricing views, tab swap, FAQ accordion, reduced-motion support, no external requests.

## Verify
All three price versions appear exactly; marquee only on Pricing; Fashion tab shows its copy; FAQ first item opens.
