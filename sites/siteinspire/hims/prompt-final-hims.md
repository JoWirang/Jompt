# Vespera 82 — Men's Telehealth Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds polished direct-to-consumer telehealth sites: warm brown gradients, large confident sans headlines, cream product cards and rounded pill buttons.

## Goal
Build a 1:1 replica of Vespera 82 (vespera82.example), a fictional men's telehealth brand, as one `index.html` with hash views: home, `#/about`, `#/blog`, and a shared 404 for `#/pricing`, `#/contact`, `#/careers`. Home tab title: "Vespera 82 | Men's Telehealth for Hair, ED, Weight Loss & Mental Health | Vespera 82". Observed in a browser; terminal access failed, so no CSS values are known.

## Rules
- Use only observed text. Short strings verbatim, long paragraphs summarised.
- No prices anywhere. Do not invent testimonial quotes: show names only, with a "quote text not verified" panel.
- Three H2s are structure-only with no visible text: build them as empty headings with a note, never filled with invented copy.
- /about has no H1.
- Photos and the /about video are drawn panels (CSS gradients), no `<img>`/`<video>`. Generic sans stack. Support `prefers-reduced-motion`.
- The cookie banner "Your privacy choices" shows on home and the 404 views (not at the top of /about or /blog) and is never dismissed during observation.

---

# Replica Specification

## §1 Identity
Fictional brand "Vespera 82" with sister brand "Solace" (solace82.example). Palette: warm brown/tan hero gradient, cream cards, near-black text, white surfaces.

## §2 Header
Nav: "Weight Loss", "Hair Loss", "Sexual Health", "Mental Health", "Testosterone", "Skincare", "Labs", "Log in".

## §3 Hero
H1 "Personalized care you can access anywhere"; button "Get started". Below: a large plain brown gradient area on first load; a weight-loss pen photo appears after scroll.

## §4 How it works
H2 "It works"; H3s "We build your plan", "Providers create your plan", "Your meds show up", "Get support anytime". Summary: four steps; some treatments require an online visit and results vary.

## §5 Categories
H2 "We personalize everything." Weight Loss — "Your weight, your way."; Hair Loss — "Hair that looks like you again."; Sexual Health — "Get it up and keep it up."; Mental Health — "You, but lighter."; Testosterone — "Testosterone, decoded." ("Measure." / "Treat." / "Optimize."); Skincare — "Skincare, built around you."; Labs — "Labs by Vespera 82" / "Know your numbers."; Peptides+ — "Peptides+, built around you."
Weight-loss block summarised: personalised GLP-1 options and others; results vary; compounded drugs are not FDA-evaluated. Display text: "Built by a team of doctors, dietitians, and nurses", "Explore the guide", "Unlock the free Guide to GLP-1s".

## §6 App
H2 "Better health, inside and out"; H3 "Weight Loss"; "Keep your health on track"; "Download the app" / "For iOS and Android".

## §7 Results
H2 "Real results. Real people."; one structure-only H3. Carousel with left/right arrows; names only: Chris W., Matthew H., J.D., T.E., J.L., V.V., D.H., E.C., J.W., M.D.

## §8 A new kind of care
H2 "A new kind of care"; H3s "Weight Loss", "Hair Loss", "Sexual Health", "Mental Health", "Testosterone", "Skincare", "Labs". Summary: care built around the individual with providers, labs, data and support, plus a long safety/eligibility disclaimer. H3 "Total care."; H3 "Totally different." Two structure-only H2s (before the Sexual Health display text and in the final care/labs area).

## §9 Footer
H3s "Learn", "Tools", "Popular", "Vespera 82", "Careers", "Connect". Social: Facebook, Twitter, Instagram, TikTok. "visit solace82.example", "PharmaCheck approved", "Terms & conditions", "Privacy policy", "Sitemap", "Telehealth Consent & Open Payments", "Consumer Health Data Privacy Policy", "Your privacy choices". "©2026 Vespera 82 & Solace Health, Inc. All rights reserved. Vespera 82, SOLACE, H, and Vespera 82 & SOLACE are trademarks of". No email, address or phone.

## §10 Cookie banner
Heading "Your privacy choices". Text: "We and our partners use tracking technologies to collect data about you and your site interactions, personalize ads, and improve our services, which may include sensitive health information. By clicking "I consent," you agree that we may process this sensitive information for analytics and non-operational purposes like advertising." Buttons "I consent", "I do not consent"; links "See privacy policy", "Powered by ConsentKit"; control "Switch language".

## §11 Sub-pages
- 404 (`/pricing`, `/contact`, `/careers`, identical): H1 "Personalized care you can access anywhere"; H2 "(except this particular page, which doesn't exist). Back to vespera82.example"; smiling man photo panel on the right; links "Personalized treatments", "Learn", "Labs", "Weight Loss", "Sexual Health", "Hair Loss", "Mental Health", "Testosterone", "Skincare". Cookie banner present.
- `/about`: title "About us | Vespera 82 & Solace". Large video panel of a man at the top (not played). No H1. H2 "Experience the power of" with curved/rotating display text "Health Better Health H…". Intro summarised: how you feel about your body and mind; normalising conversations about health.
- `/blog`: H1 "Good Health"; intro "Answers to your questions about sex, hair, mental health, weight loss, and more—from Vespera 82." Top articles: "How to Get Sensation Back", "How Long Does Minoxidil Take to Work", "Is Tadalafil Over-the-Counter?", "Healthy Agreement"; areas "Most Popular" and "Get The Inside Scoop".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Hero plain brown gradient, photo appears after scroll | not recorded | not recorded | Verified |
| 2 | Product cards blank cream while images pend | not recorded | not recorded | Verified |
| 3 | Peptides+ vial photo blank, then renders | not recorded | not recorded | Verified |
| 4 | Testimonial carousel arrows | not recorded | not recorded | Verified |
| 5 | Cookie banner present | not recorded | not recorded | Verified |
| 6 | Images load progressively on scroll | not recorded | not recorded | Verified |

## Responsive
Desktop observed only. Category and footer grids collapse to one/two columns under 800px; nav hides behind a menu label.

## What Does Not Exist
Prices, testimonial quotes, footer contact details, H1 on /about, played video.

## Build
One `index.html`, inline CSS/JS, hash views, drawn panels, working carousel arrows (names only), reveal-on-scroll for the hero photo, no external requests.

## Verify
- No price strings; testimonials show names only.
- `#/about` has no `<h1>`; 404 routes share one layout with the cookie banner.
