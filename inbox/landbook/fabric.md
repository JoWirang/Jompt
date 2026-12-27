---
title: Meridian Care — Personalized Care at Population Scale
sourceUrl: https://www.fabrichealth.com
siteType: Landing Page
author: tole
tags: healthcare, virtual-care, enterprise, editorial, scroll-animation
---

# Meridian Care — Personalized Care at Population Scale

## Role
You are a senior front-end engineer rebuilding a long-form enterprise healthcare landing page as a single self-contained page. Match the layout, rhythm, copy structure, and motion of the specification below; invent no extra sections.

## Goal
Present a fictional physician-led, AI-native virtual care platform sold to health systems, health plans, and employers: a claim-led hero with a live product vignette, a logo marquee, alternating product-story sections with illustrative UI mockups, outcome statistics, audience cards, a newsroom row, and a closing call to action with a full footer.

## Rules
- Fictional brand only: "Meridian Care" everywhere; example partner names use `.example` domains (for example `care.northwind.example`).
- No cookie or consent banner, popup, or preferences dialog is replicated, ever.
- All patient/clinician vignettes are labelled "Illustrative experience, example data".
- Respect `prefers-reduced-motion`: disable marquee, entrance, and scroll-triggered motion.
- Semantic landmarks, visible focus states, alt text on meaningful imagery.

# Replica Specification

## §1 Palette and type
Measured palette (homepage and its own linked stylesheet only): ink `#080808`, deep navy `#002237`, indigo `#283779`, action blue `#2557c7`, powder blue `#b8d4ff`, warm sand `#fdd18f`, warm off-white `#f3f1ef`. Headings use a high-contrast serif display face (measured: Reckless, with serif fallbacks); body, buttons, and links use a neutral grotesque sans (measured: Inter). Eyebrow labels are small uppercase sans with wide tracking. Buttons are pill-shaped; cards use large radii and hairline borders.

## §2 Announcement bar and navigation
A slim announcement bar sits above a sticky header: left, the wordmark; centre, four dropdown items ("What We Do", "Who We Serve", "Our Approach", "Resources"); right, a search icon, a "Get care" text link, and a filled pill "Request a demo" button. Dropdown panels are mega-menus: grouped link columns with a short descriptor line per group and, for some groups, a small product vignette card. The announcement bar carries one acquisition headline with a "Read the announcement →" link and collapses away on scroll, leaving the header pinned.

## §3 Hero
Eyebrow "Intelligent care delivery", then a large serif headline: "Personalized care at population scale." Supporting paragraph explains treatment and ongoing virtual care delivered under the partner's own brand, on their site and app, connected to their systems. Primary pill CTA "Request a demo", secondary text link offering the employer benefit, and a tertiary consumer link. Beside/below the copy, a layered product vignette: stacked phone-like cards showing an online visit intake ("A few questions first", symptom questions), a treatment-plan card ("Your treatment plan is available", pharmacy and lab choices), clinician avatar cutouts, and small partner-brand chips. Cards enter staggered on load.

## §4 Logo band
A full-width band with an endlessly scrolling horizontal marquee track of partner wordmarks, duplicated for a seamless loop, pausing under reduced-motion.

## §5 How it works and platform story
Section eyebrow "How Meridian works", serif heading "An intelligent care delivery system, built to care for millions.", paragraph, story link, and a four-stat row (lives covered, states covered, employers served, physician hours invested). A globe visual shows points of care lighting up and joining with lines. Then "Care Platform — Offer on-demand and ongoing care together." with two alternating vignettes: patient experience (treatment-plan card, wait-time stat "Less than 6.5 minutes") and provider experience (patient queue, intake summary, drafted assessment, efficiency stat). Link chips: Asynchronous Care, Live Visits, Documentation & Care Plans.

## §6 Care services
Eyebrow "Care Services", heading "Our own clinicians, for today and over time.", copy about the clinical network and licensing, then six service rows/cards: Primary Care, Urgent Care, Behavioral Care, Chronic Condition Care, Weight Management, Prevention & Wellness, each with a one-line description. Closing stats: average provider experience in years and states in the virtual network, with an availability disclaimer.

## §7 Clinical intelligence, access, enterprise readiness
Three story blocks, each eyebrow + serif heading + copy + stat chips + illustrative UI:
1. "Clinicians focus on patients, not paperwork." — a three-step protocol vignette (intake ready → clinician decides → clinician sends) showing reason for visit, assessment, and signed treatment plan; principles listed as Intake ready / Clinician decides / Clinician sends.
2. "Turn searches into visits with the right specialist." — a provider-directory vignette with search chips (symptoms and specialties), three clinician cards with availability times and a "Booked" state; booking-lift statistics.
3. "Native to your brand, your site, your systems." — white-label/API story: partner brand chips cycling through example brands and `.example` URLs, phone mockups (online visit, live visit, membership, prescription, labs), and an integrations list (records, scheduling, member access, network, coding) plus safeguards (audit, certification, privacy compliance, patient support, customer success).

## §8 Ways to care, results, audiences
"Under your brand or ours." — three offer cards: Your Brand (for organizations, demo CTA), the employer benefit (for employers and benefits teams, with quick-care / live-visit / choose-a-doctor steps), and consumer primary care (external link, partnership enquiry). Then "What better access is worth." — customer-result cards with large money/capacity figures and a "Results may vary" note. Then "Built around the people you serve." — four audience cards (Healthcare & Life Sciences, Employers & Benefits, Digital Health & Wellness, Consumer Brands & Platforms), each with copy, two links, and a small notification vignette.

## §8A Motion Table
Evidence order: CDP capture first, then measured CSS, then JS literals, then live observation. Anything unobserved is "not recorded"; no duration is invented.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Load | Hero visit card | Rise/fade entrance, delayed | 1000ms, delay 1040ms | cubic-bezier(0.2, 0.7, 0.2, 1) | CDP desktop |
| Load | Logo marquee track | Infinite horizontal scroll loop | 56000ms, infinite | linear | CDP desktop + mobile |
| Hover | Header demo button, get-care link | Background, colour, border, shadow shift | 300ms | ease | CDP desktop |
| Scroll into view | Enterprise brand-variant panels | Opacity crossfade | 400ms | ease | CDP desktop |
| Scroll into view | Enterprise variant panels | Transform rise | 550ms | cubic-bezier(0.2, 0.7, 0.2, 1) | CDP desktop |
| Scroll / step change | Ways-to-care swap panels | Transform slide | 900ms | cubic-bezier(0.2, 0.7, 0.2, 1) | CDP desktop + mobile |
| Scroll / step change | Ways-to-care swap panels | Opacity crossfade | 700ms | ease | CDP desktop + mobile |
| Scroll into view | Clinical-intelligence rise blocks | Transform rise | 900ms | cubic-bezier(0.2, 0.7, 0.2, 1) | CDP desktop |
| Scroll into view | Clinical-intelligence blocks | Opacity fade | 300–600ms | ease | CDP desktop + mobile |
| Scroll into view | Directory "Booked" badge | Opacity fade | 500ms | ease | CDP mobile |
| Scroll into view | Clinical-intelligence wipe | Clip-path reveal | 700ms | cubic-bezier(0.55, 0, 0.25, 1) | CDP mobile |
| Hover | Newsroom "more" link | Border colour shift | 250ms | cubic-bezier(0.2, 0.7, 0.2, 1) | CDP mobile |
| Hover | Service-row arrow | Transform nudge | 450ms | cubic-bezier(0.2, 0.7, 0.2, 1) | CDP mobile |
| Load | Page body | Opacity fade-in after load | 450ms, delay 200ms | ease | CSS |
| Any | Globe points/lines sequence timing | not recorded | not recorded | not recorded | — |
| Any | Dropdown panel open/close timing | not recorded | not recorded | not recorded | — |

## §9 Newsroom, closing, footer
"The latest from Meridian." — three press-release cards with category, headline, date, and "Read more →". Closing section: serif heading "Scale what makes healthcare human.", one supporting sentence, demo CTA, and a model-photo disclaimer. Footer: newsletter signup ("Stay in the loop") with a no-medical-information warning, four link columns (What We Do, Who We Serve, Our Approach, Resources & Company), trust badges, social links, legal links, and copyright line.

## Responsive
Breakpoints measured in the stylesheet cluster at 479px, 767px, and 991px. Desktop (1440×900) shows the full mega-menu header and multi-column vignettes; the page is roughly ten thousand pixels tall. Mobile (390×844) collapses navigation to a burger button, stacks hero copy above the vignette, turns stat rows and cards into single columns, and roughly doubles page height; the marquee and scroll-triggered fades persist. Tap targets stay pill-shaped and full-width where they are primary actions.

## What does not exist
No pricing table, no checkout, no patient login form, no live chat widget, no video player, and no cookie/consent banner in the replica. No real brand names, real partner logos, or real domains — partners are fictional and use `.example` addresses only.

## Build
Single HTML file with embedded CSS and vanilla JS (an animation library is optional; if used, keep the measured durations above). Build the vignettes from styled divs, not screenshots. Implement the marquee as a duplicated track translating -50%, scroll reveals with IntersectionObserver adding an on-state class, dropdowns on hover/focus for desktop and the burger panel on mobile, and the announcement bar collapsing on scroll.

## Verify
Check at 1440×900 and 390×844: headline and CTAs above the fold, marquee loops seamlessly, every section in order, stats and disclaimers present, no consent banner anywhere, no real brand or domain text outside the source reference, reduced-motion disables animation, and keyboard focus reaches every link and button.
