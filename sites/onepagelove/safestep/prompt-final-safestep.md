# Bramble Labs 15 — Alcohol Recovery Support App Landing (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, warm health-product landing pages with soft cream backgrounds, rounded cards, a phone mock-up and a scroll-driven step section.

## Goal
Build a 1:1 replica of the Bramble Labs 15 homepage (bramblelabs15.example), an alcohol recovery support app in its research phase. Tab title: "Alcohol support app with personalised check-ins". One `index.html`, a single long scrolling page.

## Rules
- Copy text verbatim from the specification below. Do not invent copy.
- A cookie banner is part of the source: fixed to the bottom on every page, never dismissed, covering part of the footer.
- No product prices, testimonials, email, street address or phone number exist.
- Colours: background #fdfcf8, text #1a1a1a, dark accent. Font: a soft humanist sans (generic stack), monospace for small labels.
- No video, no images: the two source videos and four pending article images become labelled panels drawn with CSS gradients.

---

# Replica Specification

## §1 Identity
Bramble Labs 15 — a personalised alcohol recovery support app with daily check-ins, built with researchers, public health services and people with lived experience. Location: Fernhaven, United Kingdom.

## §2 Cookie banner
Fixed at the bottom: "Cookies help us improve Bramble Labs 15 and measure usage. Cookie settings has the details." Buttons "Reject all" / "Accept all". Stays on screen while scrolling.

## §3 Header
Logo "Bramble Labs 15"; links "How it works", "Why Bramble Labs 15", "Evidence", "Articles"; button "Join the waitlist"; button "Menu".

## §4 Hero
Pill "Research phase underway" with a pulsing status dot. Marquee repeating "No lectures. No judgement. No one-size-fits-all." H1 "Alcohol recovery is personal. Support should be too." Buttons "Join the waitlist" and "Download the app". Phone mock-up (floating): "Good morning, Alex", "How are you feeling today?", "Feeling okay", "Set a goal", "Stay in the loop", "Join the waitlist".

## §5 Why
H2 "Why traditional support often falls short" — long waiting lists, rigid programmes, stigma, services that do not fit around work and family. H2 "Alcohol has quietly become one of the biggest public health challenges in the UK." H2 "What makes Bramble Labs 15 different" — personal plans, daily check-ins, progress tracking, specialist support. H2 "Research, evidence and design — together" — work with a university partner, public health services and people with lived experience. Copy "Learn more", "Book a discovery call".

## §6 How it works (scroll-driven)
H2 "How it works". Step 01 "Tell us a little about you", Step 02 "Choose how you want to change", Step 03 "Set your goal", Step 04 "Talk to a specialist", Step 05 "Start your personalised programme". The active step changes as the user scrolls; text fades between steps.

## §7 Evidence
H2 "The evidence behind Bramble Labs 15"; H3 "The UK is facing an alcohol crisis" and "Bramble Labs 15 is designed to fit around real life". Stats "1 in 4", "600,000+", "1 in 10", "Over 300". Button "View the evidence".

## §8 Articles
H2 "Articles and insights". Cards: "Why alcohol support needs to change" (19 November 2025), "How Bramble Labs 15 helps you stick with it", "How Bramble Labs 15 is designing with real people", "The evidence behind Bramble Labs 15" (10 November 2025 each), each with "Read more" and a pending image panel. Link "Read all articles".

## §9 Get involved / Stay in the loop
H2 "Get involved" — volunteering, working with Bramble Labs 15, research, donating, contact. H2 "Stay in the loop" with a waitlist button.

## §10 Footer
Columns "Bramble Labs 15", "Find us" (Fernhaven, United Kingdom), "About", "Legal". Links Home, How it works, Why Bramble Labs 15, Evidence, Articles, Join the waitlist, Privacy policy, Terms of service, Cookie policy, Accessibility statement, LinkedIn, Instagram, Facebook, X. "© 2025 Bramble Labs 15. All rights reserved."

## §11 Other paths
/pricing, /about, /blog, /contact, /careers are the same 404 page: H1 "404", H2 "This page could not be found.", no header, cookie banner still shown.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Marquee | 32s infinite | linear | verified |
| 2 | Fade-up on enter | 0.6s | ease | verified |
| 3 | Pulse | 1.8s infinite | ease-in-out | verified |
| 4 | Pulse-soft | 3s infinite | ease-in-out | verified |
| 5 | Phone float | 6s infinite | ease-in-out | verified |
| 6 | Shimmer | 14s infinite | linear | verified |
| 7 | Status dot pulse | 2.4s infinite | ease-out | verified |
| 8 | Common transition | 0.15s | cubic-bezier(.4,0,.2,1) | verified |
| 9 | How it works step change | not measured | not measured | not observed |

## Responsive
Breakpoints 640, 768, 1024, 1280px. Below 768px the header links collapse behind "Menu", hero stacks text above the phone, stats become 2 columns, articles 1 column.

## What Does Not Exist
Prices, products, testimonials, email, street address, phone number, video elements, images.

## Build
One `index.html`, inline CSS/JS, IntersectionObserver fade-up and scroll-driven step switcher. Respect prefers-reduced-motion (stop marquee, float and pulses).

## Verify
- H1 and all five steps present; step changes on scroll.
- Cookie banner fixed at bottom.
- No external requests, no media tags.
