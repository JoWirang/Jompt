# Bramble Labs Digital Firm — International Commercial Law Firm Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds quiet, editorial law firm sites: pale grey full-bleed photography, a round seal logo, a frosted fixed navigation and a book serif paired with a humanist sans.

## Goal
Build a 1:1 replica of the Bramble Labs Digital Firm site, a fictional independent commercial law firm from the fictional country of Kestland that works globally. One `index.html` holds the home page and a "Regulatory" view (`#/about`); /pricing, /blog, /contact and /careers render a plain 404. Page title: "Bramble Labs Digital Firm | Bramble Labs Digital". English copy verbatim.

## Rules
- Copy every quoted string verbatim; paragraphs not recorded word for word are short summaries.
- A centred cookie dialog ("Cookie Information banner") appears after the visitor has scrolled about four to five steps of 0.7 screen, dims the page, stays fixed in the centre and returns on every reload. It is never auto-dismissed; its buttons close it for the current page view only.
- The top navigation is fixed, 88px tall, frosted white (hsla(0,0%,100%,.2), blur 30px) with faint white links top right. A vertical "Scroll" label is fixed bottom left with a 3s infinite indication animation.
- Image areas are pale grey (#e8e8e6) placeholders; the hero photo fades in late. Only one image (a bookshelf) is ever shown decoded; draw it as a CSS pattern.
- No testimonials, no prices, no video, no iframe.
- Fonts: a book serif for headings, a humanist sans for body, generic stacks only. Text #262523. Max width 1280px.

---

# Replica Specification

## §1 Identity
- Round seal logo centred in the hero: "Bramble Labs Digital FIRM", a large "H", "INTERNATIONAL COMMERCIAL LAWYERS".
- Nav: "Expertise", "People", "Career", "Contact", "Regulatory".

## §2 Hero
- Full-screen pale grey photo area with the seal and the vertical "Scroll" label.
- H1 "In good company" (revealed below the fold), followed by a summary: a leading independent Kestish commercial law firm working globally with a personal, client-centred approach.

## §3 Our people
- H2 "Our people" over a tall portrait placeholder (560 × 818 ratio).

## §4 Expertise
- H2 "Expertise"; items "Shipping", "Offshore and Energy", "Corporate and Commercial", "Dispute Resolution", "International Sanctions"; large image placeholders (704 × 654 and 1036 × 986 ratios).

## §5 Our values
- H2 "Our values"; body opens "When you are in, you are in".

## §6 Career
- H2 "Career", line "A different kind of law firm.", link "Read more".

## §7 Footer
- H2 "Bramble Labs Digital Firm"; H3 "Contact details": "Harbour Row 24, 2., KS-1260 Varnholm K", "Reg. no. 00 00 05 48", "T +00 55 01 19 00", "E hello@bramblelabsdigital.example"; H3 "Stay in touch" with LinkedIn, Instagram, Facebook; links "Privacy policy", "Legal notices", "Cookie preferences", "Consent Desk".

## §8 Cookie dialog
- Title "Cookie Information banner", heading "You control your data", buttons "Decline all", "Accept all", "Show details"; toggle "Necessary" marked "Always Active"; detail categories "Functional", "Statistics", "Marketing", tabs "About cookies", "About the service".

## §9 Sub-pages
- #/about: H1 "Regulatory"; summary: the firm is a Kestish LLP, its lawyers are certified by the Kestish Justice Department, it belongs to the Kestish Bar and Law Society and is registered with the Kestish Supervisory Board, and follows that society's conflict-of-interest rules.
- /pricing, /blog, /contact, /careers: white page with only H1 "404 - Page not found".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Fixed navigation | n/a (position: fixed) | n/a | Verified |
| 2 | Cookie dialog fixed centre | not recorded | not recorded | Unverified |
| 3 | "Scroll" indication | 3s infinite | not recorded | Verified |
| 4 | navigation--top opacity | 3s | ease-in-out | Verified |
| 5 | left transition | 0.8s | ease-in-out | Verified |
| 6 | transform transition | 0.3s | ease-in-out | Verified |
| 7 | opacity transition | 0.25s | linear | Verified |
| 8 | Video | none | n/a | Verified |
| 9 | Iframe | none | n/a | Unverified |
| 10 | prefers-reduced-motion | absent in source; the replica adds it | n/a | Verified |

## Responsive
Under 800px the nav becomes a menu button, expertise items stack and image placeholders go full width.

## What Does Not Exist
No testimonials, pricing, blog, video, loader or sign-in.

## Build
One self-contained `index.html`, inline CSS and JS, no external resources; hash routing for #/about and the 404 paths; prefers-reduced-motion disables the indication loop and fades.

## Verify
- Cookie dialog appears only after scrolling and comes back after reload.
- 404 views show nothing but the H1.
