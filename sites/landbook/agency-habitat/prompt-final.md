# Alder Health — Culture-First Creative Agency (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold agency sites: dark maroon heroes, pale pink type, rounded media collages, horizontal case-study carousels and giant cropped footer wordmarks.

## Goal
Build a 1:1 replica of the Alder Health site (fictional, https://alderhealth.example): a social, content and creator agency for beauty and wellness brands. One `index.html` with the home page plus in-page views About Us (/about), Careers (/careers), a thank-you view (/contact) and a shared branded 404 view (/pricing, /blog). English copy verbatim.

## Rules
- Copy text verbatim; truncated copy stays truncated with "…" (do not invent endings). The thank-you H1 keeps the literal "[name]".
- Colours (visual estimates): maroon #4A1A2A hero, pale pink #F6C9D4 type on maroon, cream #F4EEE3 404 page, bright yellow #F5E34A careers page, white content areas.
- Type in words: modern bold sans headlines, uppercase eyebrows, a giant cropped wordmark in the footer. Generic font stacks only.
- Videos and images are labelled CSS panels ("video placeholder"); no `<video>`, no external resources.
- No prices, no statistics on the home page, no loader.

---

# Replica Specification

## §1 Identity
Tab title "Alder Health | We Build Brands for Culture & Commerce".

## §2 Header
Wordmark left (pale pink on maroon); right "Services", "Work", "About Us", "Culture", "Careers" and a pale pink pill "Contact Us". Hides when scrolling down, shows again when scrolling up. On cream/yellow pages the header turns maroon.

## §3 Hero
H1 "A culture-first social, content, and creator agency." Sub-copy "A creative agency for beauty and wellness brands, handling brand strategy, social media, production, and web under one roof." Large rounded collage: left three people holding "jooze" cans; right a woman in a straw hat and pink glasses with on-image text "letting my friend cook on her Instagram story so I can repost it". Link "View Our Work".

## §4 Our Work
H2 "Our Work", "For consumers who move fast, scroll faster, and reject inauthenticity in a single swipe." Carousel 1 / 7: jooze, Brightleaf Vitamins, belora, Bundle Skin, Vinefit Cellars, Revive Skin Lab, Crestwave. "Previous slide" (disabled at start), "Next slide". No auto-advance.

## §5 About Us
Eyebrow "OUR INTEGRATED COLLECTIVE OF EXPERTS ALL UNDER ONE ROOF". H2 "Because we’re integrated, the websites we build (Interactive) feel like the videos we shoot (Product…". Video panel with "Launch Video Modal" and link "About Us".

## §6 Our Services
Brand — "Defines brands through strategic design, compelling copywriting, and integrated marketing campaigns." / Organic Social Media — "Strategy, content calendars, community management. Inbound and outbound, because the conversation do…" / Production — "Creates high-quality visual assets, specializing in video, photography, CTV content, and CGI." / Interactive — "Develops digital products like custom websites (CMS/e-commerce), mobile apps, and expert UI/UX de…". Link "All Services".

## §7 Select Clients
Wordmark tiles: FOURTHFORM, CUTIQA, belora, FX2, REVANTA, bundle, Unilux Group, BIOVERA. A small pill "Your brand here".

## §8 Footer
H5 "Created so culture and commerce could finally coexist" and a giant cropped "Alder Health" wordmark.

## §9 Cookie banner
First load only, dark bar at bottom: "We use cookies to improve your experience on our site. By using our website, you consent to cookies." + "Accept All", "Reject All", "Customize". Hides on its own near Select Clients; not shown again after reload. Small "protected by" badge bottom-right.

## §10 Views
- 404 (/pricing, /blog): cream; no H1; H2 "This page doesn’t exist.", small "404", "No chaos. Just a wrong turn." / "Let’s get you back to something that does.", buttons "Home", "Our Work".
- About Us: H1 "Helping brands show up authentically at the speed of culture"; "We created space for brands to be human"; "10 official sets" + "And whatever else we build by morning."; Brand (THE PERSONALITY), Social (THE CONNECTION), Production (THE AESTHETIC), Interactive (THE CONVERSION); "This is the energy behind the aesthetic"; "Keep Scrolling" carousel The Set / The Content; "One conversation. Zero pressure." + "Contact Us".
- Thank-you (/contact): eyebrow "WE APPRECIATE YOUR TIME", H1 "[name], thank you for your interest in Alder Health.", "LATEST WORK" carousel 1 / 8 of 11 clients.
- Careers: yellow; H1 "We make wellness brands a way of life"; intro copy; "Openings", "Internships"; "The perks" list; "What working here looks like?"; "Join the team" with filters All / Brand / Social Media and roles Associate Brand Designer, Associate Creative Director, Social Media Art Director, Social Content Creator.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Header hide | Scroll down | Slides out of view | Not recorded (build 0.3s ease) | Verified |
| 2 | Header show | Scroll up | Returns | Not recorded (build 0.3s ease) | Verified |
| 3 | Cookie banner | First load | Appears at bottom | — | Verified |
| 4 | Cookie banner auto-hide | Scroll to clients | Disappears without a click | — | Verified |
| 5 | Our Work carousel | Click arrows | Not clicked; no auto-advance | — | Not verified |
| 6 | Videos | Load | Playback not verified | — | Not verified |
| 7 | "Your brand here" pill | Unknown | Trigger unknown | — | Not verified |
| 8 | Loader | Load | None | — | Absent |

## Responsive
Desktop observed. Below 760px: nav collapses to a wrapped row, collage stacks, services one column.

## What Does Not Exist
No prices, home-page statistics, loader or extra pop-ups; no salaries or locations on roles.

## Build
Single self-contained `index.html`, inline CSS/JS, hash routes, cookie dismissal in localStorage, `prefers-reduced-motion` disables header sliding.

## Verify
Header hides/shows with scroll direction; carousel arrows move; each view renders; no external requests.
