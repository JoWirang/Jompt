# Harbor Craft 84 — SaaS Waitlist Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds ultra-minimal SaaS landing pages 1:1, with one centred headline, one pill button and one large product screenshot.

## Goal
Rebuild Harbor Craft 84 (https://harborcraft84.example), a design-in-your-codebase tool with a waitlist, as one self-contained `index.html`. It holds the homepage plus a hash-routed "Not found" card that stands in for the five 404 sub-pages (pricing, about, blog, contact, careers). English copy verbatim. Tab title "Harbor Craft 84" on every view.

## Rules
- Copy only what is listed; there is no long marketing copy, no pricing, no testimonials, no contact details.
- The hero image is built as a labelled CSS mock-up panel ("Dashboard v2"); the amounts "$1,420,380" and "$48,210" are mock chart data inside it, not prices; "Vincent", "Xavier", "Jordan", "Ardent 2", "Ardent 3" are mock labels, not testimonials.
- The agent names on the "Works with…" strip changed between loads and were unreadable — do not write them; show neutral placeholder chips.
- Colours: pale blue-grey ground #e9edf1, text #171717, label tokens rgba(0,0,0,.85) / .56 / .34, white pill button. Fonts: system-ui sans stack only.
- H1: clamp(24px,6.6vw,32px), weight 700, line-height 1.15, letter-spacing -0.025em, balanced wrap. Radii 999px and 6px.
- No `<img>`, no `<video>`, no external assets. Honour `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Harbor Craft 84 — "Design in your codebase with your agents and team." Waitlist only.

## §2 Top
Small app logo centred at the top (a rounded square panel).

## §3 Hero
H1 "Design in your codebase<br>with your agents and team." (centred, two lines). White pill button "Join the waitlist".

## §4 Product mock-up "Dashboard v2"
A large framed panel filling most of the viewport: left chat / activity column (labels "Vincent", "Xavier", "Jordan"), coloured sticky-note cards ("Ardent 2", "Ardent 3"), a centre chart card "Revenue, last 30 days" with "$1,420,380" and a bar tooltip "$48,210", and a right "Properties" panel with property rows.

## §5 Works with
"Works with your subscriptions, local or cloud." above a strip of neutral agent chips (names not verified).

## §6 Footer
Only "Privacy", "Terms", "Follow". No email, address or phone.

## §7 Not found view (#/404)
White page, small icon centred, H1 "Not found", link "Back to files" (returns to the homepage).

## §8A Motion Table
| # | Motion | Duration | Easing |
|---|---|---|---|
| 1 | Hero enter | 0.15s | ease-out, backwards |
| 2 | Enter late | 0.16s, delay 0.5s | ease-out, both |
| 3 | Ground late enter | 0.16s, delay 6s | ease-out, both |
| 4 | Logo late enter | 0.16s, delay 6s | ease-out, forwards |
| 5 | Feature hint enter | 0.175s, delay 0.5s | ease-out |
| 6 | Feature hint bob | 2s infinite | cubic-bezier(.37,0,.63,1) |
| 7 | File switch in / out | 0.16s / 0.1s | ease-out |
| 8 | Default transition | 0.15s | ease |
| 9 | Frame inspect zone enter | 80ms | cubic-bezier(.22,1.06,.36,1) |

## Responsive
Breakpoints 40/48/64/80/96rem, max-width 720px for text. Under 768px the mock-up collapses: side panels hide, chart stays.

## What Does Not Exist
Pricing, testimonials, features list, contact details, video, the "Your browser is out of date." notice as visible copy.

## Build
One `index.html`, inline CSS and a tiny hash router for the Not found view; mock-up drawn with CSS.

## Verify
Single H1; one pill button; footer with exactly three links; "#/404" shows "Not found" + "Back to files"; no external requests.
