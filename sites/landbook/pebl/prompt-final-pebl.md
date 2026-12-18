# Vespera 92 — Leadership Advisory Company Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds quiet, corporate B2B sites: a white sticky header, a full-width photo strip, a navy-to-teal gradient banner and a restrained footer.

## Goal
Build a 1:1 replica of Vespera 92 (https://vespera92.example), a fictional private-equity leadership effectiveness firm. One `index.html` with three hash views: Home (`#/`, tab title "About | Vespera 92"; the home page is the About page), Contact (`#/contact`) and a shared 404 view ("Page Not Found") used for `#/pricing`, `#/blog` and `#/careers`. English copy verbatim.

## Rules
- Copy text verbatim, including the "~" after "strategy" and the trailing " >" on the services link. Do not add pages, prices, statistics, testimonials or any content that is not listed here.
- All photos are labelled CSS placeholder panels; no `<img>`, no `<video>`.
- Write real Unicode characters, never escaped literals.
- The largest headline is built as an `h1` with a note that its heading level is unconfirmed. Do not add an `h1` to views that have none in the source.
- Measured tokens: navy `#000064` (most used), page base `#F9F9F9`, white `#FFFFFF`, accent red `#d42616`, link blue `#2757a4`, warm grey `#cfcabe`. Visual estimate for the gradient banner and footer band: dark navy `#0B2A4A` to teal `#0E7C7B`.
- Type: a geometric display sans at weight 500 for headings (size clamp(1.85rem, 1.85rem + ((1vw - 0.2rem) * 1.083), 2.5rem), i.e. 29.6px to 40px), a classic book serif and a neutral UI sans for body. Use generic font stacks only.
- Buttons transition colour and background over 172ms ease-out (2 × an 86ms speed token); the mobile menu button uses all 250ms ease-out; nav items fade opacity over .1s linear.
- Containers max out at 1152 / 1280 / 1344px; breakpoints 768 / 769 / 1024 / 1216 / 1408px.
- The cookie dialog is real on the source: it appears centred on every view and returns after every reload (no storage).

---

# Replica Specification

## §1 Identity
- Name: Vespera 92. URL: https://vespera92.example (no redirect). Language: English.
- Type: B2B company site of a leadership effectiveness firm for private equity.
- Site map: `/` home (identical to `/about`, which redirects home); `/contact` loads; `/pricing`, `/blog`, `/careers` all show the same 404.

## §2 Header (sticky, white)
Left: dark navy wordmark "Vespera 92". Right: nav "About" (underlined, active), "Expertise", "Team", "Contact". No button or CTA.

## §3 Photo strip
Four full-width photos with no text, as labelled placeholders: people bent over a desk in an office; a woman with curly hair, glasses and a blue blazer looking out of a window; a man in a suit seen from behind looking out of a high-rise window over a city; a smiling man talking with a woman with long dark hair, seen through glass.

## §4 Gradient banner (dark navy to teal)
Largest headline, white: "Everyone benefits from great leadership." followed by "Our purpose is to get you there, faster."

## §5 Intro (on white)
Paragraph 1: "To achieve an ambitious business strategy ~ you need the right leaders. And the better the leaders, and the more aligned they are, the faster you can achieve it."
Paragraph 2: "We help you make better leadership decisions, accelerate team dynamics, and ultimately drive business performance."
One dark-blue underlined link: "Find more about our leadership advisory services >".
The page is only slightly taller than the viewport.

## §6 Footer
1. Pale grey band with a round dark-blue LinkedIn "in" icon on the left, no text label.
2. Pale grey band: left "Vespera 92 is a Private Equity leadership effectiveness firm that advises investors, boards and CEOs on leadership, talent and teams."; right, stacked links "Cookie Policy" / "Privacy Policy".
3. Navy-to-teal gradient band.
4. Black bar, centred white text "© Vespera 92" (no year). No address, email or phone anywhere.

## §7 Cookie dialog (centred, every view, every reload)
"We use essential cookies to make our site work. With your consent, we may also use non-essential cookies to improve user experience and analyze website traffic. By clicking "Accept," you agree to our website's cookie use as described in our Cookie Policy. You can change your cookie settings at any time by clicking "Preferences."" with the link "Cookie Policy" and two buttons: "Preferences" (white, outlined) and "Accept" (solid dark blue). It covers the middle of the banner and part of the first intro line.

## §8 404 view (/pricing, /blog, /careers)
Heading "Page Not Found". Text "The page you are looking for does not exist, or it has been moved. Please try searching using the form below." An empty search field and a black "Search" button (not used). Same header and footer.

## §9 Contact view
Heading "Contact". Text "Thank you for your interest." and "If you would like to know more about our leadership advisory services or join our growing firm, please get in touch using the contact form. We'll respond to you within 48 business hours."
Form on the right: "First name", "Surname", "Company name", "Location", "Email address", "Phone number"; a large message box "Message(Required)" with the counter "0 of 600 max characters"; select "How did you hear about us?" showing "Existing relationship" with options "Referral", "Social media", "Online search"; a human-verification box "Please verify you are human" with the checkbox "I'm not a robot"; blue "Submit" button. No email, phone or address shown. The form is not submitted.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Sticky header | Scroll | Header stays at the top at every scroll step, no change in content, order or colour | no transition on the sticky header; mobile menu button all 250ms ease-out | Verified |
| 2 | Centred cookie dialog on every view | Load | Appears centred on every page/tab and again after reload; covers the middle of the hero banner | injected by script (only a cookie-policy link in raw HTML) | Verified |
| 3 | Search on the 404 view | Click | Field and "Search" button not used; behaviour unverified | no transition | Not verified |
| 4 | Loader / splash | Load | None | library spinner (.5s infinite linear) present in CSS but unused | Does not exist |
| 5 | Other pop-ups / modals | Load / Scroll | None besides the cookie dialog | — | Does not exist |
| 6 | Scroll / load animation | Load / Scroll | Nothing moves, fades or changes | library keyframes (lightbox zoom .4s, overlay fade .1s, visibility .25–.4s) unused | Does not exist |

Summary: 2 documented, 1 not observed, 3 do not exist.

## Responsive
Only a desktop viewport (~1920×1000) was observed. Stack the photo strip 2×2 and the contact form under the text below 768px.

## What Does Not Exist
Loader, other pop-ups or modals, announcement bar, scroll or load animations, prices, statistics, testimonials, live /pricing, /blog or /careers pages, any address, email or phone.

## Build
One self-contained `index.html` with inline CSS and JS, hash routing for Home, Contact and the 404 view, a cookie dialog shown on every load, generic font stacks, CSS photo placeholders, `prefers-reduced-motion` respected.

## Verify
- Home reads header → 4-photo strip → gradient banner → intro with "~" → link → four footer bands.
- `#/pricing`, `#/blog`, `#/careers` all show the identical "Page Not Found" view.
- The cookie dialog appears centred after every reload; no year next to "© Vespera 92"; no external requests.

## Open Questions
- The heading level of the largest headline is unconfirmed.
- The "~" after "strategy" was covered by the cookie dialog; an earlier reading of that sentence was "you need to get the most from your people" — the later reading "you need the right leaders" is used.
- Destinations of the nav links, the services link, the footer links and the LinkedIn icon were not clicked.
