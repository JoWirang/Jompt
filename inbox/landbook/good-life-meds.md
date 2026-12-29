---
title: Verdalia Care — Quality Care at Home, 100% Online
sourceUrl: https://goodlifemeds.com
siteType: Landing Page
author: tole
tags: telehealth, treatments, cream-green, editorial, product-cards
---

# Verdalia Care — Quality Care at Home, 100% Online

## Role

You are a front-end developer building a single-page marketing site for a fictional 100%-online telehealth service called Verdalia Care. It connects patients with licensed providers and pharmacies for prescription treatments across four categories: weight care, daily wellness, sexual health and hair growth. Build one self-contained page with labelled placeholder media boxes instead of real photography, video or product imagery. Every name, treatment label, statistic and article below is invented for this build; do not use real brand, medication or pharmacy names anywhere.

## Goal

Recreate the feel of a warm, editorial telehealth homepage: a cream canvas, huge tight-tracked headlines, small mono eyebrow labels, a full-viewport hero with a treatment finder, a trust strip, an intro with four proof points, two large numbered product-category sections with horizontally scrolling treatment cards, a testimonial band, a medical-review section, a three-step "how it works" process, a health-guide article row, an FAQ accordion, and a big footer call to action. The mood is calm and premium rather than clinical: soft cream, deep green accents, dotted hairline dividers and generous white space.

## Rules

- Single page, homepage only. No cart, checkout, login form, intake questionnaire, pricing table or account area.
- All media are labelled placeholder boxes (for example "Placeholder: hero lifestyle video", "Placeholder: treatment vial packshot"). Never hotlink or invent image URLs.
- Links point to `#` or to `.example` addresses only. Contact emails use the `.example` domain.
- Do not build a cookie or consent banner, a privacy-choice widget, a chat widget, a review-platform badge or any third-party seal.
- Treatment cards may carry a small "Rx" tag and an "Important safety information" text link, but no dosage, price, efficacy claim or medical advice copy beyond the short fictional descriptors given here.
- Keep copy fictional and generic. If a detail is not specified below, keep it simple rather than inventing a new section.

## Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used as CSS custom properties:

- Cream page background: `#fffef8`
- Heading ink: `#222`
- Body grey-brown: `#54514a`
- Weight-care green (primary accent, buttons, active states): `#6a835e`
- Daily-wellness tan: `#c89a77`
- Sexual-health terracotta: `#a8573e`
- Hair-care teal: `#60949d`

Supporting neutrals (white cards, hairlines, shadows) are derived from the cream and ink above with opacity; do not introduce further hues. Each treatment category owns one accent colour, used for its eyebrow, card tags, hover states and section markers, so the page reads as four colour-coded families on one cream ground.

Type: a clean grotesque sans for everything editorial — headlines, body and buttons — paired with a mono face reserved for tiny uppercase eyebrow labels, step numbers and tags. Do not name or load a proprietary font; use a system sans stack and a system mono stack with similar proportions. Display headlines are very large and fluid (roughly 6vw for the hero, 5vw for section titles), tight line-height around 0.9–1.0, slight negative letter-spacing. Body text is 1rem with 1.4 line-height. Mono eyebrows are about 0.6rem, uppercase, letterspaced. Buttons are small-radius pills or near-square chips (radius about 0.15rem on primary buttons, about 0.6rem on cards).

## §2 Header and navigation

A sticky top bar on cream. Left: the fictional wordmark "Verdalia" with a small leaf-like placeholder mark. Centre: four category links — Weight Care, Daily Wellness, Sexual Health, Hair. Right: a quiet "Member Login" text link and a filled green "Find your treatment" button. Hovering or focusing a category link opens a wide mega-menu panel listing that category's fictional treatments in two columns (for example "Compounded Weekly Injection Rx", "Microdose Programme Rx") with a featured card on the right and an "Explore Weight Care" link at the foot; a small "new" tag appears on one item per panel. On mobile the bar collapses to wordmark, login link and a menu button opening a full-screen panel with the same categories as accordions and a close control. Above the hero, a thin trust strip scrolls or lists short proof phrases: "Trusted by over 100K subscribers", "100% online process", "No membership required", "Licensed pharmacies", "Transparent pricing, no hidden fees", "Board-certified physicians".

## §3 Hero

Full-viewport cream hero, content centred, pulled up under the sticky header. A mono eyebrow reads "Let's find your treatment". The headline, in huge white-on-imagery or ink-on-cream display type depending on the placeholder treatment, says "Simplifying the path to a healthier life" with a supporting line: "Making happiness and healthiness easy to achieve. Discover a healthier, more vibrant you — explore our treatments today and take the first step towards a fuller, more rewarding life." Below, an "I'm interested in:" finder presents four selectable category tiles — Weight Care, Sexual Health, Daily Wellness, Hair Growth — each with a "Learn more" link and its category accent. A primary green button reads "Find your treatment". Behind or beside the copy sits a large labelled placeholder for lifestyle video or photography; keep text legible over it with a soft cream overlay. A small "Most Popular" treatment card may peek at the hero's lower edge, naming one fictional treatment with "Learn more" and "Get started" actions.

## §4 Intro and proof points

A centred intro block: mono eyebrow, then the headline "Bringing quality care home, 100% online". Under it, four proof-point columns with small placeholder icons: "Trusted by doctors — verified medication matched to your health needs, sourced from licensed pharmacies"; "Clinical experts — your intake is reviewed by a licensed provider before anything is prescribed"; "Fast and discreet delivery — discreet packaging and prompt delivery to your door"; "Safe, quality medication — sourced from licensed pharmacies for verified safety and consistent quality". Separate the block from the next section with a dotted hairline.

## §5 Category section — Weight Care (01)

A numbered editorial section. Mono marker "01" and the display title "Weight Care", with the intro line "Discover the power of modern metabolic medication to support your weight-care journey. Start today and move towards a healthier, more fulfilling life." Below, a horizontally scrolling row of treatment cards (drag or scroll, with the next card peeking). Each card: category-tinted background, labelled packshot placeholder, treatment name, "Rx" tag, one-line descriptor, "Get started" button, "Learn more" link and a small "Important safety information" link. Fictional cards include "Compounded Weekly Injection — GLP-1 + GIP injection", "Compounded Daily Tablet — same programme, pill form", "Microdose Programme — low-dose injection" and two further invented name-brand-style cards described only as "FDA-approved for weight care" without real product names. The section closes with a split call-to-action: headline "Achieve your weight-care goals", copy inviting the visitor to explore the medication or complete a quick medical intake, and buttons "Explore Weight Care" and "Get started today".

## §6 Category section — Daily Wellness (02)

Same structure, tan accent, marker "02", title "Daily Wellness", intro "Explore our daily wellness essentials designed to boost confidence, support energy, and help you feel your best every day." Cards are fictional: "Cellular Energy Injection — boosts cellular health and energy, promotes healthy ageing", "Microdose Programme — low-dose injection", "Energy + B12 Injection — boost energy, enhance metabolism", "Recovery Peptide Injection", "Antioxidant Injection — immune support and detoxification", "Vitamin B12 — energy, mood and cognitive function", "Needle-Free Nasal Spray — support energy and brain function". Closing split call-to-action: "Improve your daily wellness", copy about browsing medical-grade treatments or completing intake for tailored recommendations, buttons "Explore Daily Wellness" and "Get started today". Sexual-health and hair categories are represented in navigation and the hero finder; they do not get their own homepage card sections.

## §7 Testimonials and medical review

A testimonial band: display headline "Trusted by thousands of customers nationwide" beside a labelled placeholder for a review summary (stars and a fictional rating, no real review platform name or logo). Then a medical-review section: headline "Medical support, on your terms", a sub-block "Medical review, 100% online" explaining that licensed professionals review the intake form to confirm the medication is right, giving clarity, confidence and control, and a "Find your treatment" button. A large labelled placeholder image of a clinician at home sits opposite the copy.

## §8 How it works

A process section on a tinted panel. Headline "How it works" with the line "Follow a quick, guided process to receive personalised treatment recommendations and your medication in just a few days." Three numbered steps in columns, each with a mono "[01]"-style marker: "[01] Simple questionnaire — choose the plan that fits your needs, then complete a free medical intake and health-history form for review by a licensed provider." "[02] Provider evaluation — a licensed provider reviews your history and determines whether the medication is right for you." "[03] Approved and delivered — your prescription is approved and shipped to your door in discreet packaging within 3–5 business days."

## §8A Motion Table

Timings below are only those measured in rendered capture or read from the homepage stylesheets. Anything not observed is marked "not recorded" — do not invent a duration for it.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Page load / scroll into view | Trust-strip and footer marquee lists | Continuous horizontal marquee, one list forward and one reversed, looping indefinitely | 17200 ms per loop at desktop width; 16886 ms per loop at mobile width | Linear, infinite; paused before it enters view, running afterwards |
| Hover / focus | Primary and login buttons | Slight scale press/hover response | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / focus | Arrow icon inside buttons and slider controls | Arrow slides sideways and settles | 400 ms translate with 200 ms delay, plus 200 ms transform; 300 ms return at rest | Smooth cubic-bezier(0.32, 0.72, 0, 1) |
| Hover / focus | Category navigation link | Mega-menu panel rises into place and fades in | 600 ms translate, 200 ms opacity | Smooth cubic-bezier(0.32, 0.72, 0, 1) for movement, ease-out for opacity; panel content fades in over 200 ms and out over 125 ms |
| Hover | Navigation link label | Opacity shift | 200 ms | Ease-out |
| Tap / click (mobile) | Menu and button surfaces | Background-colour and label-colour change | 150 ms | Measured in mobile capture |
| Hover / scroll | Treatment-card video placeholder | Video layer fades in over the card visual | 200 ms | Opacity only, measured in mobile capture |
| Click | FAQ accordion item | Answer region expands/collapses by animating its grid rows; plus/minus icon rotates | 600 ms | cubic-bezier(0.625, 0.05, 0, 1) for both |
| Hover | Slider prev/next controls | Opacity change, with the same 150 ms scale response as buttons | 300 ms opacity | Ease |
| Hover | Review-band card images | Images lift slightly in sequence | 550 ms translate, staggered by 50 ms and 125 ms delays | cubic-bezier(0.32, 0.72, 0, 1) |
| Hover | Category modal / finder tile title and colour block | Title and colour block translate | 500 ms | Smooth cubic-bezier(0.32, 0.72, 0, 1); title delayed 50 ms |
| Scroll | Section headlines and cards (scroll-triggered reveals) | Reveal on scroll | not recorded | No timing was measured for these; use a gentle fade/rise or none |
| Scroll | Smooth-scroll behaviour | Eased page scrolling | not recorded | Do not claim a duration |
| Load | Hero entrance sequence | Headline/finder entrance | not recorded | Keep static or fade in without a stated timing |

## §9 Health guide

A centred section: mono eyebrow "Health Guide", display headline "Expert insights on health, wellness, and modern care", supporting line about expert-backed articles and real stories, and a "View all posts" link. A row of five article cards, each with a labelled image placeholder, a "Min Read" mono tag with a fictional read time, a headline and a "Read article" link. Invented headlines in the same spirit: "What to ask a provider about antioxidant therapy", "Weekly injection vs daily tablet: what's the difference?", "Alcohol and metabolic medication: what you need to know", "Why dissolving film strips are changing women's wellness", "Losing hair? Here's what's actually normal".

## §10 FAQ

Two-column FAQ: left, display headline "Frequently asked questions" and the line "Find answers to common questions about our treatment subscriptions and medical review process." Right, an accordion of five questions with fictional answers: "Who is Verdalia Care?" (100% online, licensed professionals and pharmacies, delivered to your door); "What happens if I'm not approved for the medication?" (no charge unless prescribed); "How long does it take to receive my medication?" (3–5 business days after approval); "Does Verdalia require insurance?" (no; medication, visit and shipping in one transparent cost); "Do all purchases include prescriptions and medication?" (yes, after consultation; compounded medication note and "prescription required"). One item open at a time; the open item shows its answer with a rotating plus/minus indicator.

## §11 Footer

A large closing block: display headline "Transform your health, transform your life", then link columns — Categories (Weight Care, Daily Wellness, Sexual Health, Hair), Popular (three fictional treatment names with "Rx" tags), Resources (Health Guide, Help Center, BMI Calculator, TDEE Calculator, Protein Calculator, Water Intake Calculator, Calorie Deficit Calculator, Return Policy, Shipping Policy). Contact lines use `.example` addresses only, for example `care@verdalia.example` for order support and `info@verdalia.example` for everything else, plus a newsletter subscribe field with a "Subscribe" button and inline success/error messages. A final call-to-action row repeats "Ready to get started?" with "Find your treatment" and "Member Login". Bottom bar: fictional copyright line, "Privacy Policy", "Terms and Conditions", "Telehealth Consent" and "Your Privacy Choices" as plain text links.

## Responsive

Breakpoints follow the measured stylesheet: tablet at 991px, small tablet at 767px, phone at 479px. Display type is fluid in viewport units, so headlines shrink smoothly rather than stepping. At tablet width the mega-menu gives way to the full-screen accordion menu, proof points and process steps wrap to two columns, and card rows keep horizontal scrolling with a peeking next card. At phone width everything stacks to one column, the hero finder tiles become a two-by-two grid, section padding tightens, and the footer columns stack. Both viewports were captured rendered (desktop 1440×900, page height about 11874 px; mobile 390×844, page height about 13034 px), so the stacked mobile layout, mobile menu button and longer scroll length are observed, not assumed. Intermediate widths between the breakpoints were not separately verified.

## What does not exist

No cookie or consent banner, no privacy-choice modal, no chat widget, no review-platform badge, no pharmacy-seal widget, no cart or checkout, no pricing, no dosage information, no real medication or brand names, no login or intake form fields beyond the newsletter email, no search, no language switcher, and no sexual-health or hair card sections on the homepage (navigation and hero finder only). Any video is a labelled placeholder, never an autoplaying real asset.

## Build

Build one self-contained HTML page with embedded CSS and a small amount of vanilla JavaScript for the mega-menu, mobile menu, card-row dragging, FAQ accordion and newsletter state. Use semantic landmarks (header, nav, main, section, footer), real buttons for interactive controls, visible focus states, and `prefers-reduced-motion` support that disables marquee, parallax and reveal motion. Placeholder media are styled boxes with centred labels and category tints. Keep the seven-colour palette as custom properties and the fluid display scale; dotted hairlines separate major sections.

## Verify

Check at 1440×900 and 390×844: hero fits the viewport with the finder reachable, sticky header and mega-menu open and close by mouse and keyboard, mobile menu accordions work, both card rows scroll horizontally without page-level horizontal overflow, FAQ opens one item at a time, newsletter shows success and error states, no real brand or medication name appears anywhere, no cookie banner exists, all emails end in `.example`, and reduced-motion mode stills the marquee and reveals. Confirm the palette uses only the seven measured values.
