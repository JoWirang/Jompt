# KinetixOps 32 — Interactive Learning Platform (1:1 Replica Prompt)

## Role
Rebuild the KinetixOps 32 homepage and its pricing view as a faithful, self-contained replica. This is a reference reconstruction of what was observed on desktop, not a redesign.

## Goal
Recreate, in order: the black promo banner with a live countdown, the header, the two-column hero with a quiz card, the audience tabs, the partner logo row, the learning, course, toolkit and event sections, stats, testimonials, closing calls to action, the footer, and a second in-page `/pricing` view. Keep the white canvas, black bold headings, blue-violet gradient buttons and pale card fills.

## Rules
- Build only from this prompt and the companion specification; do not browse or copy source assets.
- Copy text verbatim. Do not change numbers or prices. Truncated titles stay truncated with `...`.
- Do not invent testimonial bodies (only names were legible), card illustrations, cookie banners, pop-ups or chat widgets.
- Partner, university and app-store marks are fictional text wordmarks; keep the stand-in brand `KinetixOps 32`.
- No video, audio, image files, external fonts, scripts or network requests. Inline CSS/JS and CSS shapes only. Generic sans-serif stacks.
- The only verified motion is the promo countdown ticking every 1 second. Everything else renders statically.

---

# Replica Specification

## §1 Identity
KinetixOps 32 (kinetixops32.example) is an interactive learning platform for UX design, product management and AI: courses, certifications, a career quiz and Arcade games. English. No login or age gate, no cookie banner. Palette: white `#FFFFFF`, ink `#05060F`, muted grey text `#5B5E6B`, pale card fill `#F3F4F8`, pale blue `#EEF1FF`, blue-violet gradient `#3B5BFF` → `#7B4DFF`, promo black `#05060F` with yellow button `#FFD43B`. Measured radii 20px / 16px / 12px; type sizes 14–16px body, 40–48px headings; breakpoints 991 / 767 / 479px.

## §2 Promo banner
Black strip above the header: `BLACK FRIDAY 62.5% OFF`, `Black Friday is on 🔥 Huge savings & lifetime access deal`, countdown `02d : 03h : 40m : 18s`, yellow button `Upgrade now`, close `X`. The countdown ticks every 1 second from that value (format `Xd : Xh : Xm : Xs`).

## §3 Header
Logo `KinetixOps 32`; links `Courses & Paths`, `Resources`, `Pricing`, `For Teams`, `Log In`; button `Get started`. Header stays at the top while scrolling (sticky). `Pricing` opens the pricing view.

## §4 Hero
Left: pill `New: Play free Arcade games >`; H1 `Learn in-demand UX design, PM & AI skills`; copy `Interactive learning platform for UX designers, product managers & AI professionals. Improve your skills in just 5 mins a day.`; buttons `Get started`, `Browse courses`; line `Loved & trusted by 500k+ professionals`.
Right quiz card: `Which checkout page example is better?`, `Which one is a checkout flow and why is it more effective?`, two mini checkout panels with `Subtotal $172.00`, `Delivery $14.00`, `Total $186.00`, `Glow Lamp $44.00`, stepper `– 2 +`, `Total $186.00`, `Colorful color wheel`, and a static timer `00:29`.

## §5 Tabs and logo row
Tabs: `User Experience`, `Product Management`, `Artificial Intelligence`, `KinetixOps 32 for Teams` (no content swap). Copy: `Accelerate your UX design career with guided, interactive learning. Learn key skills faster and at your own pace.` Logo row, partly cropped at the left edge: `Norvale.`, `Boxwell`, `Tiklo`, `Paymora`, `PIXELFORGE`, `ORBIX`, `FERNWOOD`, `SUNMARK`, `Red Falcon`, `ATRIDIAN`, `Microwell`.

## §6 Self-paced learning
H2 `Self-paced learning, built for busy professionals`; copy `Whether you're new or experienced, we help you learn real-world, cross-functional skills, track your growth, and earn industry-recognized course certificates.` Three cards (titles only): `Designed to help you learn faster`; `Optimized for real career results` with `75x ROI`; `Train alone or with your team` with marks `Norvale`, `KAZUMI`, `ATRIDIAN`.

## §7 Courses
H2 `Build real-world skills, faster`; sub `Interactive courses for every role & level`; copy `Learn at your own pace with interactive, practical, and up-to-date courses — designed to help you build job-ready skills, no matter your experience.`
Cards: `AI Fundamentals for Designers` — `Intermediate · 3 hours`; `UX Design Foundations` — `Beginner · 4 hours`; `Introduction to Framekit` — `Beginner · 5 hours`; `Introduction to Product Management` — `Beginner` `3h`; `Product Discovery` — `Advanced` `3h`.
Points: `Measure your skills`, `Earn trusted certifications`, `Practice with real projects`, `400+ learning materials`, `Fits your busy schedule`, `Build the right skills`.
Quiz block: `Not sure where to start? Take our free career quiz — answer a few questions, discover the career path that's right for you.` link `Take the quiz →`.
Curriculum line: `Our curriculum is crafted with input from industry experts and forward-thinking educational institutions.` Institutions: `Bayview University`, `Northfield State University`, `Harbor City Institute of Technology`, `Creative Arts Institute`, `Midland Technical College`, `Coral Bay College`. Audience chips: `Professionals`, `Career Shifter`, `Students`, `Teams`.

## §8 Toolkit
Six tiles: `TUTORIALS` — `Step-by-step guides to design, research, and testing.`; `PROJECTS` — `Create real-world projects and grow your portfolio.`; `PROFILE` — `Highlight your progress and achievements.`; `MOBILE APP` — `Build a learning habit with daily lessons.`; `GLOSSARY` — `Every product term, clearly explained.`; `EVENTS` — `Learn live with industry leaders.`

## §9 Events and app collage
Event cards: `Designing for complexity: UX in larg...` — `Victor Fenwick`; `Roast My Portfolio` — `Florin Bauer`; `Nail Your Product Design and UXR...` — `Lena Kova`; `Using ChatAssist as an assistant to support the design of compl...` — `Le Minh`. Collage labels: `Agile KPI Kanban OKR A AI`, `Download on the App Market`, `GET IT ON Play Market`, `Digital Book`, `Mobile App`, `MENTOR`, `PEER`, profile `Janet Mills` `Follow` `mills.example`, `1:1 Meeting`, `About`, `Skill Graph`, `Projects`, `Tutorials`.

## §10 Stats, testimonials, closing
Stats: `500k+` `Learners from 150+ countries`; `10m+` `Learning modules completed`; `4.7/5` `Average course rating`.
Testimonials: H2 `Loved by product professionals`, `4.8 out of 5`, label `Wall of love`; names only: `Elena Chavdar`, `Ariana Mileva`, `Ryan Blakemore`, `Abdul Ghazal`, `Isaac Gonzaga Elizondo`, `Diana Marcia`, `Peter Adlan`, `Alexis Frey Yanez`.
Closing: `Join 500,000+ product professionals leveling up with KinetixOps 32`; `Build real UX design and product skills, get certified, and grow fast in the AI-powered product world.`; `Get started · $9 /mo`; `Try for free`. Final band: `Invest in your product career with KinetixOps 32 today`, `Start for free`.

## §11 Footer
Columns: `Ask about KinetixOps 32` (`Chat Assist`, `Clarion`, `Twinstar`, `Querylane`, `About Us`, `Changelog`, `Help Center`, socials `LinkUp`, `Picturo`, `ClipStream`, `X`, `Chatterbox`); `Products` (`Courses`, `Career paths`, `Professional certifications`, `Lessons`, `Skill assessments`, `AI Product & UX design skills`, `Pricing`); `Community` (`Upcoming live workshops`, `Learner stories`, `KinetixOps 32 rankings`, `Certified people`, `Career Impact`, `Wall of love`); `Resources` (`Blog`, `Glossary`, `Arcade Games`, `Guides`, `Instructors program`, `Mentors program`, `Universities & non-profits program`, `Communities program`); `For Business` (`KinetixOps 32 for Teams`, `Business pricing`, `Customer stories`, `Book a demo`, `State of AI in product teams`); `Popular Courses` (`UX design courses`, `Product management courses`, `AI courses`, `UX Design Foundations`, `Accessibility foundations`, `Product discovery`, `AI Fundamentals for UX`, `Product analytics`, `View all`); `More` (`Modern Skill Stack`, `Gift membership`, `Affiliate program`, `Privacy Policy`, `Terms of Service`, `Cookie Policy`, `License`). Bottom: `© 2026 KinetixOps 32, Inc. All rights reserved.`

## §12 Pricing view
Title `KinetixOps 32 Pricing | Free & Pro Plans | Individual Learners`. H1 `Discover our plans`; currency `$ USD`. Promo line `Black Friday is on 🔥 Huge savings & lifetime access deal! Offer ends in 02d : 03h : 40m : 00s` (shares the same ticking clock).
- `Starter` — `Free` — `Limited access` — `Start for free` — `No credit card required` — `Every first course level free`, `Skill assessments`, `Projects & peer feedback`.
- `Pro` — `SPECIAL OFFER` — `$9` `/mo`, struck `$39` — `Billed yearly | Save 77%` — `Upgrade now` — `14-day money back guarantee` — `Full access to 60+ courses`, `Industry-recognized certificates`, `9 guided career paths`, `30% off professional certifications`, `Mentor-led project reviews`, `Full mobile app access`, `59 AI Product & UX agent skills`.
- `Lifetime Pro` — `Best value` — `$399` — `One-time payment` — `Upgrade for life` — `14-day money back guarantee` — `Everything in Pro +`, `Single payment`, `Lifetime access to all courses`, `All future course releases`, `1 free professional certification`.
Lower cards: `Are you educator?` / `Discover KinetixOps 32 for Universities and get free access if you're eligible.` / `Learn more`; `Gift Pro` / `Give your friends or colleagues a career boost with 1 year of KinetixOps 32 Pro membership.` / `Purchase a gift`; `For teams & enterprise` / `Get rich team learning management tools, SOC 2 Type II Report, and more.` / `Learn more`. A back link returns to the homepage.

## §8A Motion Table
| # | Trigger | Element | Behaviour | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load / time | Promo countdown (banner and pricing) | Seconds tick `40m : 18s` → `40m : 14s` → `40m : 00s` | Verified | 1 s interval |
| 2 | Scroll | Header | Stays visible at top (sticky) | Unverified | not recorded |
| 3 | Hover | Hero `Get started` | Reported paling to lavender | Unverified | not recorded — build no hover change |
| 4 | Hover | `Product Management` tab | No content change | Unverified | not recorded |
| 5 | Load | Hero / course cards | Blank then rendered (loading, not animation) | Unverified | not recorded — render filled |
| 6 | Time | Quiz timer `00:29` | Not proven to tick | Unverified | static `00:29` |

## Responsive
Only desktop was observed. Stack the hero, grids and footer columns below 991px and 767px; wrap header links; keep the countdown readable.

## What Does Not Exist
No cookie banner, pop-up, chat widget, testimonial body text, card illustrations as text, form submission, login flow, video or audio.

## Build
One self-contained `index.html` with inline CSS and JS. Working countdown (1 s interval), sticky header, in-page pricing view toggled by `Pricing` and a back link, dismissible promo `X`. No external requests or media tags. `prefers-reduced-motion` respected.

## Verify
Check section order, verbatim copy, unchanged prices (`$9`, `$39`, `$399`, `Save 77%`), static quiz timer, ticking countdown in both views, fictional wordmarks only, no external URLs, and stacked layout on narrow screens.
