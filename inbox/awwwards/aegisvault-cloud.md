---
title: Aegisvault Cloud
sourceUrl: https://www.druva.com
siteType: Tech & SaaS
author: tole
tags: data-protection, dark-saas, marquee, stat-strip, enterprise
---

# Aegisvault Cloud — The resilience platform for the AI enterprise

## Role

You are a senior front-end engineer building a faithful, self-contained replica of a dark enterprise data-protection marketing homepage. Work from this specification only; invent no extra sections, claims, or interactions beyond what is described here.

## Goal

Recreate a single long-scrolling homepage for a fictional fully managed cloud data-security platform: a deep-navy hero with two calls to action, four capability cards, a five-figure stat strip, an AI-resilience feature block, a customer quote, an endlessly scrolling logo wall, a three-column value section, audience panels for IT, security, and compliance teams, a customer-story carousel, and a closing call to action above a dense footer.

## Rules

- Fictional brand and copy throughout; placeholder boxes with text labels stand in for every logo, product screenshot, diagram, and portrait.
- No cookie or consent banner of any kind.
- Any email or link shown uses a `.example` address only, such as `hello@aegisvault.example`.
- Motion uses only the measured timings in §8A; anything listed as not recorded stays static or uses plain browser defaults.
- Keep the page usable with keyboard focus visible on every link and button.

# Replica Specification

## §1 Palette and type

Measured palette (seven values, used as the whole colour system): near-black navy `#000822` for hero and footer backgrounds, electric blue `#2a47f9` for primary buttons and links, warm orange `#f90` for accent highlights and small markers, white `#fff` for text on dark and for light section backgrounds, pale blue-grey `#ced7da` for hairlines and card borders, slate `#525a5f` for secondary body text on light, and violet `#ad37db` sparingly for gradient accents in feature artwork placeholders.

Type is a single humanist-geometric sans with open apertures and a friendly, rounded feel, used at every level. Body copy sits around 1.6rem with generous line height; card titles around 2rem to 2.4rem; section headings 3.2rem to 4rem; the hero headline is the largest text on the page, bold, tight-leading, left-aligned on desktop. Eyebrow labels are small, uppercase, letter-spaced. Buttons are pill-shaped with roughly 20px corner radius; cards use 10px to 20px radius; small chips and inputs use 4px to 8px.

## §2 Header and navigation

A slim dark header bar carries a wordmark placeholder on the left, primary nav items (Use Cases, Why Us, Products, Resources, Company) in the centre, and Contact, Support, Login text links plus a search icon button and a filled Get Started button on the right. Nav items open wide mega-menu panels grouping links under small headings with one-line descriptions. On narrow screens the nav collapses behind a hamburger toggle.

## §3 Hero

Full-width deep-navy hero. Headline: "The Resilience Cloud for the AI Enterprise". Subcopy names three threats — ransomware, compromised identity, rogue AI — and promises resilience run as a service so the customer's worst day is handled and the business never stops. Two buttons: a filled primary "Free Trial" and an outlined "Tour the Product". A wide labelled placeholder box for product artwork sits below or beside the copy, edged with a slowly flowing gradient border (see §8A).

## §4 Capability cards and stat strip

Four cards in a row on desktop, stacking on mobile: AI Resilience (recover, govern, defend, and accelerate AI data and workflows), Identity Resilience (endure, minimise, and recover from identity-based threats), Cyber Resilience (detect threats, secure data, automate response, recover quickly), and Data Resilience (simplify backup, recovery, and disaster recovery on one platform). Each card has an icon placeholder, title, one sentence, and an arrow link whose arrow shifts colour and nudges on hover. Below, a stat strip of five figures: 7B+ backups per year, a $10M resilience guarantee, 93 certified NPS, 26 global regions, 450PB of data managed.

## §5 AI resilience feature block

Light section headed "AI doesn't slow down. Your resilience shouldn't either." with a paragraph about preserving trusted context through an intelligence layer. Four sub-features in a grid — Recover, Govern, Defend, Accelerate — each with a one-line description. A large labelled diagram placeholder anchors the section, followed by a customer quote with name, role, and portrait placeholder, and an "Explore AI Resilience" link.

## §6 Logo wall and value columns

A "Trusted by the world's leading organisations" strip: a single row of logo placeholder boxes translating continuously sideways in a seamless loop (measured timing in §8A), duplicated so the loop never shows a gap. Next, a section headed "Simplicity, Security, or Savings: Why Choose Just One?" with three columns — Simplicity (no infrastructure or maintenance, always-on security, scalable storage), Security (spot risks fast, respond faster, bounce back to clean data), Savings (scale on demand, cut legacy backup cost by up to 40%) — each ending in a text link.

## §7 Audience panels, stories, and footer

Three audience panels — for IT (deploy in minutes, one menu instead of ten apps), for Security (stay compliant and protected, prepared for any threat), for Compliance (streamline discovery and retention across clouds) — each with artwork placeholder and link. Then "Hear From Our Customers": a horizontally scrolling story carousel whose track also loops continuously; each card states a workload, two outcome metrics (for example hours of management saved per week, percentage faster restore, storage savings multiple), and a "Read the case study" link. A "Leading the Industry Forward" news row follows. The page closes with a dark call-to-action band and a multi-column footer of grouped links, social placeholders, and legal line with a `.example` contact address.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Source |
| --- | --- | --- | --- | --- | --- |
| On load, looping | Logo-wall row | Continuous sideways translation, seamless repeat | 75000 ms, infinite | linear | Rendered capture, desktop and mobile |
| On load, looping | Story carousel track | Continuous sideways translation, seamless repeat | 40000 ms, infinite | linear | Rendered capture, desktop and mobile |
| Hover / focus | Buttons | Background colour change | 250 ms | ease-in-out | Rendered capture |
| Hover / focus | Text links and secondary buttons | Colour and border colour change | 250 ms | ease-in-out | Rendered capture, mobile |
| Click search icon | Search panel | Opacity and box-shadow reveal | 200 ms | ease-in | Rendered capture, desktop |
| Hover | Capability card arrow | Colour change and small transform nudge | 300 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Rendered capture, mobile |
| Hover | Capability card | Background colour and box-shadow lift | 300 ms | ease-in-out | Rendered capture, mobile |
| Hover | Capability card title | Colour change | 300 ms | ease | Rendered capture, mobile |
| Scroll into view | Section content | Opacity fade-in | 800 ms | cubic-bezier(0.16, 1, 0.3, 1) | Rendered capture, mobile |
| Hover | Small icon buttons | Transform nudge | 150 ms | ease | Rendered capture, mobile |
| On load, looping | Hero artwork border | Gradient background-position flow | 4000 ms, infinite (fast variant 2000 ms) | ease-in-out | Measured stylesheet |
| Stat strip count-up | Five figures | Counting animation | not recorded | not recorded | Not observed |
| Mega-menu open | Nav panels | Panel reveal | not recorded | not recorded | Not observed |
| Audience panel switch | IT / Security / Compliance | Panel change | not recorded | not recorded | Not observed |

## Responsive

Breakpoints cluster at 767/768px (phone to tablet), 1024/1025px (tablet to desktop), and around 1185/1186px (wide desktop container). Below 768px the header collapses to wordmark, search, and hamburger; capability cards, value columns, and audience panels stack in one column; the stat strip wraps; the hero headline shrinks and buttons stack full-width. The logo wall and story carousel keep looping at every width. Page height roughly doubles from desktop to phone as sections stack.

## What does not exist

No cookie or consent banner, no pricing table, no live chat widget, no video player, no pricing calculator on this page, no sign-up form embedded in the hero, and no light/dark theme toggle. Do not add any of these.

## Build

Build one static page with semantic landmarks (header, nav, main, section, footer), CSS custom properties for the seven palette values, and the two infinite marquee loops implemented as duplicated tracks translating to -50%. Placeholder boxes are labelled divs with dashed borders and centred captions. No external assets, fonts, or scripts are required beyond a system sans fallback stack matching the described character.

## Verify

Check at 1440×900 and 390×844: hero, cards, stat strip, logo loop, and story loop all render without horizontal page scroll; both marquees loop seamlessly at the §8A durations; hover states match the table; keyboard focus is visible; no consent banner appears; every link and email uses `.example`; and the fictional brand name is the only brand shown.
