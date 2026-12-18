# Stackline House — SaaS Customer-Support App Login Gate (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds web-app sign-in gates exactly as observed, without adding or "improving" anything.

## Goal
Build a 1:1 replica of Stackline House (stacklinehouse.example), a fictional customer-support SaaS app. For signed-out visitors the site shows only a login screen, so the build is one `index.html` with that single centred login form, plus the "You have been disconnected." toast shown when the URL carries `?disconnected=true` (the state every other path redirects to).

## Rules
- Copy text verbatim. Do not change numbers.
- Add nothing: no marketing sections, header, navigation, footer, copyright, cookie dialog, newsletter or decoration.
- Inline CSS and JS only; generic font stacks; no video tags; no currency codes.
- Only the verified motion and the measured toast motion are built; respect `prefers-reduced-motion`.
- Hex values below are visual estimates.

---

# Replica Specification

## §1 Identity
- Name: "Stackline House"; domain stacklinehouse.example.
- Site type: SaaS web app (customer support) — login-only for signed-out visitors.
- Language English. Browser tab title: "Login to Stackline House".
- Observed 27 Nov 2026 at desktop 1919×998.

## §2 Site Map
| Page | Path | Observed result |
|---|---|---|
| Home | / | redirects to /auth/login ("Welcome back") |
| Pricing, About, Blog, Contact, Careers | /pricing, /about, /blog, /contact, /careers | redirect to /auth/login?disconnected=true plus toast "You have been disconnected." |

No 404 on any path. Only the login gate is built.

## §3 Global Design
- Pale grey-blue background (about #F0F2F5). Centred single-column form that fits one viewport.
- Bright blue full-width "Log in" button. Sans-serif type; level-1 heading "Welcome back".
- No header, navigation, footer, copyright or contact text anywhere.

## §4 Login Screen (the only page)
- Logo: one small grey-blue drawing above the heading — a stylised man with a moustache wearing a cap/beret. No wordmark beside it.
- Heading: "Welcome back".
- Controls in order:
  - Text field, placeholder "Your work email" (required).
  - Text field, placeholder "Your password" (required), with an eye icon labelled "Toggle preview your password".
  - Button "Log in" — bright blue, full form width.
  - Links under the button: "Create an account" • "Lost password?" (a middle dot separates them).
- No loader, no cookie dialog, no animation on the home load; scrolling reveals nothing. Reload shows the identical form.

## §5 Redirected Paths and Toast
- Each sub-path is first caught as a blank white page, then redirects to the login page.
- Toast text exactly: "You have been disconnected." — a white card at the bottom right with an orange circle holding an exclamation mark.
- Shown only on `?disconnected=true`, never on the plain home URL. It looked paler in some captures (probably fading).

## §6 Components and Interactions
- Nothing was clicked during observation; destinations of "Create an account", "Lost password?", the eye icon and "Log in" are unverified. The eye toggle may switch the password field's visibility.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Blank white page before redirect to login | load of a sub-path | brief blank page, then login | not timed | verified |
| 2 | Toast "You have been disconnected." enters / leaves | redirect | slides in from the right, fades | enter bounce-in-right 0.75s cubic-bezier(.215,.61,.355,1); leave bounce-out-right 0.75s; timeout bar 10s linear forwards | not verified (measured in CSS) |
| 3 | Loader / spinner | load | none | — | does not exist |
| 4 | Cookie dialog | load | none | — | does not exist |
| 5 | Sticky header | scroll | none | — | does not exist |

Measured CSS reference: general transitions `all .75s cubic-bezier(.19,1,.22,1)`, `all .5s`, `all .2s`; tokens #1f2023, #d1d5e6, #e06666 (error), #38c576 (success), #f0f2f5 (background), #1976d2 (primary blue); radius mostly 4px; text mostly 14px; breakpoints 600/640/900px.

## Responsive
Only desktop was observed. Keep the form centred with a max width of about 380px and side padding on narrow screens.

## What Does Not Exist
- No marketing homepage, hero, features, stats, prices, testimonials or other sections.
- No header, navigation, footer, contact details, copyright or cookie dialog. No 404 page.
- No visible content for pricing/about/blog/contact/careers without signing in.

## Build
One `index.html`, inline CSS and JS, inline SVG logo, toast shown when `location.search` contains `disconnected=true` (add a small hidden-from-design dev hash `#disconnected` for preview), toast enter/leave animation and 10s timeout bar.

## Verify
- Only the login form and, on the disconnected URL, the toast are visible.
- No external requests; reduced motion removes the toast bounce.
