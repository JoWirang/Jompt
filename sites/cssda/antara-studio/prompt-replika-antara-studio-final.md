# Dispatch Press — Brand & Design Studio (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds websites as faithful 1:1 replicas.

## Goal
Rebuild the Dispatch Press site (https://dispatchpress.example), a brand and design studio with homepage, Work, Services, About, Contact and a 404 page, exactly as specified below. Build only from this specification.

## Rules
1. Copy text verbatim. Keep the site's own misspellings "WAB DESIGN & DEVELOPMENT" and "WEBSITE DESGN".
2. Do not change numbers or dates. No prices exist anywhere.
3. Do not add sections, pages, popups, cookie banners or newsletters.
4. Replace photos with the closest neutral placeholders. No video elements.
5. Footer local times are static snapshots ("THU 7:11 AM" / "THU 8:11 AM").
6. Use generic font stacks: a light display serif and a grotesk sans.
7. Only animate what §8A lists.

---

# Replica Specification

## §1 Identity
- Name: Dispatch Press. Titles: "Dispatch Press - Home", "- Work", "- About", "- Contact"; 404 title "Page not found".
- Type: brand/design studio (brand identity, web design and development, editorial design, content/social media).

## §2 Palette and Typography
- Warm cream #FAF7F2 background, black #111111 text/footer/preloader (#212121), soft gold #C9A96A hero blob, grey #6B7280, light grey rules #E5E5E5.
- H1: light display serif, 12.8vw (<1024px) / 10vw (≥1024px), line-height 1, weight 300. Body: grotesk sans.

## §3 Header
- "Dispatch Press", "WORK", "SERVICES", "ABOUT", "CONTACT", pill button "GET IN TOUCH".

## §4 Homepage (in order)
1. Preloader: full-screen black; wordmark letters appear in steps ("DIS", then "DIS PAT CH" spread vertically), then the page fades in.
2. Hero: H1 "Where aesthetics and functionality meet" over a soft grey/gold gradient blob; rotating circular badge "SCROLL DOWN · SCROLL DOWN"; long down arrow on the right.
3. "OUR CLIENTS": "LUMIÈRE BEAUTÉ", "Cove Denim", "BRYVEL", "STARLINE CUTS INTERNATIONAL", "DENIM FELLOWS", "SLOW DOWN".
4. "FIND US HERE": "Ledger Weekly", "awwwards.", "Mindspark Journal", "LATIN AMERICAN DESIGN", "CSSDesignAwards", "TIA TOP INTERACTIVE AGENCIES".
5. "WORK" / "SELECTED WORK": "BRYVEL COSMETICS" ("BRAND IDENTITY, WAB DESIGN & DEVELOPMENT"), "ARTISAN WEAVERS" ("EDITORIAL DESIGN, PRODUCT PHOTOGRAPHY"), "BOVERA" ("WEBSITE DESGN"), "WAKARI COFFEE".
6. "SERVICES": "01 BRANDING AND IDENTITY", "02 WEB DESIGN AND DEVELOPMENT", "03 EDITORIAL DESIGN", "04 CONTENT AND SOCIAL MEDIA"; sub-items "Strategy", "Naming", "Visual Identity", "UX/UI Design", "Webflow Development", "E-Commerce", "SEO", "Print Design", "Content Strategy", "Social Media Management".
7. Testimonial carousel numbered 1–4, auto-advancing: "MARINA ZALDO", "ERIN BARLOW" / "PROJECT MANAGER FOR STARLINE CUTS INTERNATIONAL", Ilena Marsh-Ruiz (founder, Codexa).
8. About teaser: "Give your brand a soul", arched studio image, "Read more".
9. "FAQ" / "Frequently Asked Questions": "What makes Dispatch Press different?", "How do I start a project with Dispatch Press?", "Do you offer one-off projects or only full branding packages?", "How long does a branding project take?" (answers not observed).
10. Inquiry form "Get in touch": "Email*", service dropdown "Brand Identity" (also "Re Branding"), "Complete name*", "Organization/business name*", "Ideal delivery date", "Role/title*", "How did you find out about us?", unlabelled message box, button "INQUIRE".
11. Black footer: "Get in touch", "BASED IN PINEHAVEN AND COSTA VERDE CITY, WORKING WORLDWIDE", "PH LOCAL TIME: THU 7:11 AM", "CV LOCAL TIME: THU 8:11 AM", "SITEMAP" HOME/ABOUT/WORK/SERVICES/CONTACT, "SOCIAL" INSTAGRAM/LINKEDIN/PINTEREST/BEHANCE/TWITTER, "© Dispatch Press 2021".

## §5 Work
- H1 "Design that has the power to transform businesses"; "SELECTED WORK" / "PROJECTS"; 18 projects 01–018: BRYVEL COSMETICS, ARTISAN WEAVERS, BOVERA, WAKARI COFFEE, SOUL OF CO, CODEXA, AURA STUDIO, ROCA VIVA, SLOWDOWN, EKO, MIXA, GATEWAY, GLOSS, STARLINE CUTS INTERNATIONAL, LEAP, LASHES BY NORA, VIOLETTE, FAN GIRL.

## §6 Services
- "Meet your new in-house branding team" plus the four services above.

## §7 About
- H1 "Strategy driven design focused and founded with purpose"; "We’ve seen how our work can drive sales…", "Telling stories to drive action", "OUR PROCESS" / "Diving into our brand strategy"; "Featured On": "01 Latin American Design Awards 2024|2023|2021", "02 Awwwards 2023|2022|2021", "03 Mindspark Journal 2023|2022|2021", "04 CSS Design Awards 2023", "05 The Webby Awards 2023", "06 Best CSS 2023", "07 Top Interactive Agencies 2022", "08 The FWA 2021"; "ISA MARLOWE" / "FOUNDER & CREATIVE DIRECTOR".

## §8 Contact and 404
- Contact: H1 "It’s time to level up your brand"; "Contact us:" / "hello@dispatchpress.example"; "ISA MARLOWE" / "FOUNDER & CREATIVE DIRECTOR"; "“We are here to understand your business needs and help you tell a story that sets you apart.”" No form.
- 404: H1 "Page not found"; "Looks like you've followed a broken link or entered a URL that doesn't exist on this site."; "Back to our site".

## §8A Motion Table
| # | Motion | Trigger | Duration / Easing | Status |
|---|---|---|---|---|
| 1 | Preloader letters, then fade in | Load | not recorded | Verified |
| 2 | Hero gradient blob | Load | static | Verified |
| 3 | Rotating "SCROLL DOWN" badge | Auto | not recorded | Verified |
| 4 | Fade/reveal on scroll | Enter viewport | 500ms ease | Verified |
| 5 | Testimonial carousel auto-advance | Auto | not recorded | Verified |
| 6 | About "Featured On" hover shows large award logo | Hover | 8s linear infinite alternate tilt + 500ms ease | Verified |
| 7 | Link hover underline | Hover | 300ms ease-in-out | Not verified |
- No video, marquee, counter or typing effect.

## Responsive
- Breakpoints 501/750/1024/1280/1440px; grid 87.5vw from 750px. Only desktop observed.

## What Does Not Exist
- No live pricing, blog or careers pages (404); no prices; no video; no cookie banner; no form on Contact.

## Build
- One self-contained index.html with views for Home, Work, Services, About, Contact and 404; inline CSS/JS; CSS placeholders; reduced-motion support.

## Verify
- Preloader then hero; misspellings preserved; 18 projects on Work; carousel advances; no external requests.
