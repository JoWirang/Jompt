# Velora East — AI Photo Editor Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds bright consumer-SaaS landing pages exactly, keeping copy, prices and testimonials verbatim.

## Goal
Build a 1:1 replica of the Velora East homepage — a fictional online AI photo editor — as ONE self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`, no `<img>`). Language: English.

## Rules
- Copy text verbatim; build only the first FAQ answer; never invent testimonials.
- Generic font stacks only (a rounded geometric look via system sans).
- Hero photo, before/after portrait, tool thumbnails, app-store badges and award badges are labelled CSS panels.
- Keep the cookie dialog (it exists on the source): white card bottom right, "Accept All" and "Cookie Settings", no Reject. Both buttons just close it.
- Header is sticky. Hero line 2 rotates "AI-Style" / "No Skills Needed" (rotation interval not measured; 0.4s rise-in from CSS).
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Brand "Velora East" (veloraeast.example). White page, orange accent #ff6a3b (also #FF813C, #ffb462), light grey panels #f5f7fa, green #29CC6A, text #222.

## §2 Header (sticky)
Logo left; centre "Open Editor" (orange, icon), "Enhance" ▾, "Portrait" ▾, "Products" ▾, "Pricing" with badge "40% OFF"; right "Start free trial" (orange outline) and "Log in" (outline).

## §3 Hero
- H1 "Photo Editing Like a Pro," + rotating line "AI-Style" / "No Skills Needed".
- "Just upload your photo and let AI instantly perfect it with professional edits in seconds—no skills, no hassle."
- Buttons "Upload Image" (primary) and secondary; "No credit card required". Before/after portrait panel.

## §4 Trusted by Creatives Worldwide
Press wordmarks: Daily Lens, NATION TODAY, The Morning, Fortune Weekly, Cosmoworld, VOGA, GRAZIELLA, ELLA.

## §5 Popular AI Tools
"Find the perfect AI tool for every editing need." — AI Face Retouch, AI Photo Enhancer, AI Image Extender, AI Object Remover, AI Background Remover, AI Image Generator (each with its one-line description); "View All Tools →".

## §6 Tool sections (3 cards each)
- "Enhance Every Detail": AI Photo Enhancer, AI Image Upscaler, AI Image Extender.
- "AI Face Retouch": AI Blemish Remover, AI Skin Tone Adjuster, Teeth Whitening.
- "Perfect Portraits": AI Portrait Generator, AI Headshot Generator, AI Hairstyle Changer.
- "Transform Photos into Art": AI Cartoon Generator, AI Avatar Generator, AI Anime Generator.
- "Create Your Own Photos": AI Image Generator, AI Image to Image, AI Anime Generator.
- "Remove Objects Instantly": AI Object Remover, AI Background Remover, AI Person Remover; illustration with a red dashed selection box labelled "Remove Objects".

## §7 Get Inspired
"How to Edit Like a Pro: 10 Hidden Velora East Features" (SEP 18, 2026); "How to Create Storybook-Style Portraits with Velora East" (SEP 11, 2026); "How to Use AI Replace in Velora East: Step-by-Step Guide" (SEP 09, 2026); "View All Blogs".

## §8 Testimonials
"What Velora East Users Are Saying" — "Excellent" ★ 4.8 Rating. Grace Jonah, James Whitley, Alex — quotes verbatim from the spec file.

## §9 Companion, Try It Free, FAQ
- "Your Desktop & Mobile Companion" — "Take Velora East with you wherever you go — edit stunning photos on any device, anytime." Store badges as panels.
- "Try It Free" — "No Sign Up Required" — "Start editing right away — no account or download needed." — "Start Editing Free".
- "Frequently Asked Questions": six questions; only "Is Velora East free to use?" is open with its verbatim answer.

## §10 Footer
"The best AI photo editor for instant, effortless edits — perfect for creators of all levels."; columns Products, AI Tools, Company, Learn; social Instagram, Facebook, YouTube, Pinterest, TikTok; Privacy Policy, Terms of Service, License Agreement, Cookie Policy; "© 2026 Velorix Imaging (Harbor City) Pte. Ltd. All Rights Reserved."; "Research Awards" panel.

## §11 Cookie dialog
"🍪 We value your privacy" — "We and our partners use cookies and similar technologies to improve your experience, analyse site traffic and personalise content and ads. You can manage your cookie preferences by clicking on "Cookie Settings" or accept all cookies by clicking on "Accept All"."

## §8A Motion Table
| No | Element | Duration/Easing | Status |
|---|---|---|---|
| 1 | Hero line rotation | rise-in 0.4s; interval not recorded | Verified |
| 2 | Button hover | all .15s linear; colour .25s ease-out | Verified |
| 3 | Content fade-in on scroll | .15s ease-out | Verified |
| 4 | Sticky header | — | Verified |
| 5 | Cookie dialog on load | — | Verified |
| 6 | Before/after slider, press logos, FAQ accordion | — | Not verified |

## Pricing (reference only, not built)
Free $0; Web Plus $15.95/month (billed monthly, $191.40/year); Web Plus annually $13.33/month, SAVE 40%, billed yearly $95.95/year, "Most Popular".

## Responsive
Breakpoints 768/1024/1280px; card rows collapse to one column on phones.

## What Does Not Exist
No video, no loader shown, no Reject button, no FAQ answers 2–6.

## Build
One `index.html`; inline script for the rotation, reveal and cookie close.

## Verify
Verbatim copy, sticky header, rotation stops under reduced motion, no external requests.
