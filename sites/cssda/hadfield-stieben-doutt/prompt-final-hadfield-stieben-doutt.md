# Clearway Prime — Personal Injury Law Firm Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds sober, trust-led law firm sites: a fixed dark header, a serif display face over a plain sans, large case-result figures and a lead-capture modal with a live-chat panel.

## Goal
Build a 1:1 replica of the Clearway Prime site, a fictional personal injury firm in the fictional city of Larkfield, Westmora. One `index.html` holds the home page; the sub-pages (About, Blog, Contact and the two 404 pages for /pricing and /careers) may be hash views in the same file. Page title: "Clearway Prime | Larkfield Personal Injury Lawyers". English copy verbatim.

## Rules
- Copy every quoted string verbatim. Body paragraphs that were not recorded word for word are written as short summaries and never padded.
- Case results "$4.5M", "$1.6M", "$1M" are outcomes, not prices. Do not render any currency code.
- Testimonials show names only (Andrew Pell, Timothy Dorne, Joseph Marsh, Karen Shaw, John Slade, Drew Weller) with a "1 / 6" counter; quote text was not verified and must not be invented.
- On first load a centred modal "Do you have a matter with which our lawyers can help you?" with "No" / "Yes" covers the page over a dark overlay (opacity 0.85) and stays until it is answered or the page reloads. A live-chat panel sits bottom right. After a reload the modal is gone and the chat collapses to a "Click for Live Chat" button (use session storage).
- No cookie banner, no sign-in wall, no video, no carousel motion.
- Fonts: a high-contrast serif for headings and a neutral sans for body, generic stacks only. Colours: text #1a1a1a, dark #20242a, panel background #f5f5f3. Max content width 1280px.

---

# Replica Specification

## §1 Identity
- Logo "Clearway Prime" with subline "ATTORNEYS AT LAW".
- Fixed dark header (#20242a). Nav: "Home", "About Us", "Practice Areas", "Reviews", "Results", "Resources", "Serving", "Contact Us". Right side: "Free Consultation" and "(555) 010-2800".

## §2 Hero
- H1 "We Understand What You're Going Through".
- Summary line: a Larkfield personal injury firm that stresses empathy and experience and invites accident victims to call for a consultation.

## §3 Reviews and intro
- H2 "CWP Client Reviews" with one review card and the counter "1 / 6"; reviewer names listed in Rules.
- H2 "Larkfield Personal Injury Attorneys" with a short intro summary.

## §4 Practice Areas
- H2 "Practice Areas"; H3 cards "Car Accidents", "Dog Bites", "Motor Vehicle Accidents", "Wrongful Death", "Slip and Fall", "Brain Injuries", "Bicycle Accidents", "Pedestrian Accidents".

## §5 Why Choose Us / About / Results
- H2 "Why Choose Us?" with H3 "A Personal, Dedicated Approach", "No Fee Unless You Win", "You Work Directly with Your Attorney".
- H2 "About Us" (summary paragraph).
- H2 "Case Results": "$4.5M", "$1.6M", "$1M".

## §6 Case education
- H2 "The Case Validity Test: Do I Have A Case?".
- H2 "What Qualifies as a Personal Injury Case?" with H3 "A Duty of Care Existed", "That Duty Was Breached", "The Breach Caused Your Injuries", "Your Injuries Caused Damages".
- H2 "What Types of Compensation Can You Recover?" with H3 "Economic Damages", "Non-Economic Damages", "Punitive Damages".

## §7 Partners, news, contact, footer
- H2 "Meet the Partners": "Gordon Vale", "Sara Vale", "Bill Vale".
- H2 "Firm News": "How to Choose the Right Personal Injury Attorney for Your Case", "Larkfield Personal Injury Lawsuit Timeline: How Long Does It Take to Settle?", "What Compensation Can You Expect for a Traumatic Brain Injury (TBI) in Westmora?".
- H2 "Contact Us", H3 "Schedule Your Free Consultation Today", H5 "CONTACT".
- Footer strings: "48 W Alder St,", "Larkfield, WM 00521", "DIRECTIONS", "PHONE", "(555) 010-2800", "FAX", "(555) 010-1004", "HOURS", "Monday - Friday", "8am to 5pm", "STAY CONNECTED", "©2026 Clearway Prime LLC. ALL RIGHTS RESERVED", "PRIVACY POLICY".
- Live chat panel: "Live Chat Online", "Hi there, have a question? Text us here.", agent "Mara", "typically replies in a few minutes".

## §8 Sub-pages
- /about: H1 "About Us", "Our Mission", "Our Approach" / "How we're different".
- /blog: hero repeated, "Video Section" with 5 items "Our Overview", "Client Testimonial", "Meet Attorney and Partner Gordon Vale", "Meet Attorney and Partner Sara Vale", "Meet Attorney and Partner Bill Vale"; H1 "Blog"; first post "How Do You Document Injuries After an Accident in Westmora?", "Posted In Car Accident", "On October 29, 2026".
- /contact: H1 "Contact Us", "48 W Alder St, Larkfield, WM 00521", "DIRECTIONS", "(555) 010-2800", "(555) 010-1004", "Monday - Friday 8am to 5pm".
- /pricing and /careers: H1 "404 Error", "The page you are looking for is not here. Please go back or return to the homepage.", "Return to Homepage".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Fixed dark header | n/a (position: fixed) | n/a | Verified |
| 2 | Full-screen modal (.popup, z-index 9999) | n/a (position: fixed) | n/a | Verified |
| 3 | Live-chat panel bottom right | not recorded | not recorded | Unverified |
| 4 | spinCustom | 3000ms forwards | cubic-bezier(0.4,0,0.2,1) | Verified |
| 5 | Opacity + transform transition | 400ms / 1200ms | ease-in-out / cubic-bezier(0.17,0.66,0.34,0.98) | Verified |
| 6 | Transform transition | 800ms | ease-in-out | Verified |
| 7 | Loading pulse | 0.4s infinite alternate | ease | Verified |
| 8 | Video | none on the page | n/a | Verified |
| 9 | Iframes (2 hidden, not content) | n/a | n/a | Unverified |
| 10 | prefers-reduced-motion | present (animation-duration 1ms) | n/a | Verified |

## Responsive
Desktop observed. Under 900px the nav collapses to a menu button, cards stack to one column and the chat panel narrows to the screen width minus 24px.

## What Does Not Exist
No cookie banner, no pricing, no video, no carousel motion, no testimonial quotes, no loader.

## Build
One self-contained `index.html`, inline CSS and JS, no external resources. Images are CSS gradient placeholders. Hash views for #/about, #/blog, #/contact, #/pricing, #/careers. Respect prefers-reduced-motion.

## Verify
- The modal shows on first load only and blocks the page until "No" or "Yes".
- The chat panel is expanded on first load and collapsed after reload.
- All quoted strings above appear exactly once in their section; no currency code text.
