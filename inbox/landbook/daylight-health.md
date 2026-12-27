---
title: Sunhaven — Gentle Care, Brighter Weeks
sourceUrl: https://www.daylight-health.com
siteType: Health & Wellness
author: tole
tags: coaching, therapy, warm-yellow, serif, testimonials
---

# Sunhaven — Gentle Care, Brighter Weeks

## Role

You are a front-end developer building a single-page marketing site for a fictional virtual coaching and therapy service that works through a patient's own doctor. Build one self-contained page with labelled placeholder boxes wherever photography, illustration or logos would appear; never hotlink real images.

## Goal

Recreate a warm, sunny, reassuring homepage: a pale-yellow page wash, a light serif display headline, rounded pill buttons, a scrolling strip of family-photo placeholders, four plain-language value props, a three-step "how it works" sequence, cards for difficult life moments, a golden insurer-logo ticker, big outcome statistics, patient testimonials, and a gradient footer with a newsletter form. Every name, statistic and quote below is invented for this build.

## Rules

- Use only the fictional copy given here; do not add real company, insurer, clinician or patient names.
- All media are labelled placeholder boxes (for example "Placeholder: smiling family photo") with the aspect ratios specified.
- Any email or external link uses a `.example` address, such as hello@sunhaven.example.
- No cookie banner, consent dialog, newsletter popup or chat widget anywhere on the page; the newsletter is a plain inline footer form.
- Motion timings come only from the Motion Table in §8A; where it says "not recorded", use a plain instant state change rather than inventing a duration.
- Respect `prefers-reduced-motion` by disabling the photo strip drift, logo ticker and reveal transforms.

# Replica Specification

## §1 Palette and type

Measured palette, used sparingly: pale sun yellow `#FFFAB4` as the overall page background; golden yellow `#F7C02B` for primary buttons, the logo ticker band and the footer gradient's lower stop; charcoal `#1B1B1B` for all text; warm pearl `#FFFBF0` for cards, the announcement bar and the navbar button; soft peach `#F6C389` for small accents and rating marks; citrine `#F4DA55` for secondary highlights; pale haze `#F2E8E5` for quiet section washes. Shadows are soft and warm-tinted, never grey-black. Corners are generously rounded: about 16px on photos and cards, 24px on large panels, fully rounded pills on buttons.

Type pairs a light, elegant serif for display headings (hero roughly 64px at desktop, line-height 1.0, weight 300; section headings roughly 56px, line-height 1.1) with a friendly humanist sans for body text at about 16px/1.5 and for buttons. Eyebrow labels such as "step 01" are small lowercase sans. Button labels in the navbar are uppercase, about 12px, with wide 2px letter-spacing. Headings are sentence case and mostly centre-aligned in body sections, left-aligned in the hero.

## §2 Announcement bar and header

A slim pearl announcement bar sits fixed at the very bottom of the viewport on load, centred text: "We now offer sessions in Spanish! ¡Ahora ofrecemos sesiones en español!" with a small close control. Above the hero, a transparent header about 72px tall: left, a fictional sun-mark wordmark placeholder; centre/right, text links "How It Works", "Services", "Our Providers", "Partner With Us", "Patient Testimonials", "Patient Portal"; far right, a pearl pill button "BOOK AN APPOINTMENT" in uppercase letterspaced sans with a soft shadow. On scroll the header gains a background and shadow (see §8A). On mobile the links collapse behind a burger button opening a dropdown panel with the same links stacked.

## §3 Hero

The hero fills at least 80vh on the pale sun-yellow background, generous top padding. Left column: the serif headline "Brighter Weeks Start Here", a short paragraph — "Build emotional resilience and work through life's challenges with in-network coaching and therapy, available through your own doctor's office." — and a golden pill button "Book an appointment". Right/below: a wide, horizontally drifting strip of rounded family-photo placeholders (smiling family, smiling woman, parent holding a child, parent reading to a child, and repeats), each about 384px max width, 16px radius, with a soft golden shadow. The strip overflows both edges of the viewport and moves slowly sideways (timing in §8A).

## §4 Value props

Directly under the hero, four equal columns on the same yellow wash, each with a small spot-illustration placeholder (about 30% column width), a short bold heading and two lines of text: "Collaborative clinicians" — coaches, therapists and nurse practitioners work as a team and keep your doctor in the loop; "In-network support" — billing happens via your doctor's office, so if your doctor takes your insurance, this service does too; "Virtual visits" — every session is a video call, no driving or parking, flexible online scheduling; "Your doctor's partner" — the team works directly with your doctor on your mental wellbeing.

## §5 How it works

A centred serif heading "How Sunhaven Works", then three numbered steps in a row (stacked on mobile), each with an illustration placeholder, a lowercase eyebrow "step 01 / step 02 / step 03", a heading and a paragraph: "Sign up through your doctor" — ask for a referral at your appointment or book online and name your doctor; "Match with a provider" — get matched with a coach or therapist and a personalised care plan; "Track your progress" — set measurable goals and complete a monthly symptom tracker. Steps reveal on scroll from below (see §8A).

## §6 Life-moment cards

A centred serif heading "With You Through Life's Highs and Lows", one supporting line about change and challenge, and a text link "Learn how it works". Below, a grid of pearl cards with 24px radius for moments people seek help: "Career Anxiety", "Wellbeing Challenges", "Relationship Dynamics", "Grief & Loss", "Pregnancy & Parenting", "Starting a New Job", "A New Diagnosis", "Losing a Loved One", "Getting Married". Each card has a short empathetic paragraph; several end with an invitation to book a free 15-minute consultation with a care navigator to check coverage and find a matching coach or therapist.

## §7 Coverage, ticker and numbers

A golden-yellow band carries an endless ticker of insurer-logo placeholders (about sixteen slots, each roughly 200px wide, evenly spaced, drifting sideways; timing in §8A). Beside/above it, three headline figures: "0–$50 Average Monthly Co-Pay", "150+ Physician Partners", "25+ Insurances Accepted". Then a centred serif heading "Recommended by your doctor, covered by your insurance" with the line "No membership fees or hidden costs. Billing goes through your doctor's office — if your doctor is in-network, so are we." A "By the Numbers" block follows: a short paragraph about physician-designed care protocols, then three large serif statistics — "35%" improvement in assessment scores after three months, "95%" of patients reporting significantly better quality of life, "5 Months" average length of care.

## §8 Testimonials

A centred serif heading "Hear from Real Clients", then four testimonial cards in a row (stacked on mobile), each with a round avatar placeholder, a first-person quote of three to five lines, and an attribution of first name, age and place, for example "Maya, 24 — Las Vegas", "Priya, 42 — Connecticut", "Tom, 28 — New York", "Luis, 36 — New Jersey". Quotes describe initial scepticism turning into feeling lighter after sessions, finally connecting with a coach, less anxiety within a month, and help navigating medication options. A centred text link "Read more testimonials" sits below.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover | Header nav link | Text colour fades to its hover colour | 400ms | cubic-bezier(0.445, 0.05, 0.55, 0.95) | Rendered capture, desktop |
| Hover | Secondary pill button | Background and border colours cross-fade | 300ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Rendered capture, mobile; measured CSS |
| Hover | Footer link | Opacity fades | 400ms | cubic-bezier(0.445, 0.05, 0.55, 0.95) | Rendered capture, mobile |
| Tap | Mobile burger button | Nav panel slides in via transform | 800ms | cubic-bezier(0.445, 0.05, 0.55, 0.95) | Rendered capture, mobile |
| Hover | Navbar pill button | Shadow deepens and background warms | 500ms shadow, 300ms colours | cubic-bezier(0.86, 0, 0.07, 1) shadow; cubic-bezier(0.215, 0.61, 0.355, 1) colours | Measured CSS |
| Scroll past about 50px | Header | Minimum height, shadow and background transition to the scrolled state | 500ms | not recorded | Measured CSS |
| Image load | Lazy photo placeholders | Blur clears from 10px and opacity rises from 0.5 to 1 | 500ms | ease | Measured CSS |
| Scroll into view | Steps, cards and section blocks | Rise and fade in from opacity 0, starting roughly 48px to 148px below their resting place (a few offset sideways as well) | not recorded | not recorded | Measured inline starting styles; rendered duration not recorded |
| Page load / idle | Hero photo strip | Slow sideways drift, looping | not recorded | not recorded | Layout measured; rendered duration not recorded |
| Page load / idle | Insurer logo ticker | Slow sideways drift, looping | not recorded | not recorded | Layout measured; rendered duration not recorded |
| Click | Announcement bar close control | Bar dismisses | not recorded | not recorded | not recorded |

## §9 Closing call to action and footer

A closing section with the serif heading "Set yourself up for brighter weeks." and the line "Because when you feel your best, you can thrive no matter what life throws your way." The footer background is a vertical gradient from pale sun yellow at about 40% to golden yellow at about 89%. It contains an oversized fictional wordmark placeholder spanning the full width, a newsletter block ("Subscribe — join our newsletter to stay up to date", email field and pill button, with plain success and error messages), and three link columns: "What we offer" (How it Works, Services, Patient Testimonials), "Get in touch" (Contact Us, Patient Portal, hello@sunhaven.example), "Connect with us" (Instagram, LinkedIn). A bottom row carries "© 2025 Sunhaven", "Privacy Policy" and "Terms of Service".

## Responsive

Breakpoints at roughly 991px, 767px and 479px. Below 991px the nav collapses to a burger, hero columns stack, the headline steps down from about 64px to about 60px then 48px, and section padding tightens from about 96px to 48px. Value props, steps, life-moment cards and testimonials go from multi-column rows to a single stacked column; photo placeholders shrink to about 256px max width; spot illustrations grow to about 40–70% of their column. Body text stays about 16px, centre-aligned in several mobile sections. The announcement bar, ticker and footer columns remain full-width and wrap.

## What does not exist

No pricing table, no provider directory grid, no blog or article list, no FAQ accordion, no map, no chat widget, no cookie or consent banner, no modal popups, and no dark-mode toggle. The only form is the inline footer newsletter signup.

## Build

Build a single self-contained page (semantic header, main sections in the order above, footer) with the palette and type in §1, placeholder boxes for every photo, illustration, avatar and logo, and the fictional copy exactly as specified. Implement the drifting photo strip and logo ticker as seamless loops, scroll reveals for steps and cards, the header scroll state, the mobile burger panel, and the dismissible announcement bar, using only the timings in §8A.

## Verify

Check at 1440×900 and 390×844: hero headline and button visible without overlap, photo strip overflowing both edges, four value props and three steps aligned, ticker band golden and full-bleed, statistics large and centred, four testimonials with avatars, footer gradient and oversized wordmark present, mobile nav opens and closes, announcement bar dismisses, and no horizontal scrollbar appears despite the overflowing strips.
