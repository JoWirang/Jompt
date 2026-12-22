---
title: Aureline Heirloom — Jewelry Written From You
sourceUrl: https://d-d-n-a.com
siteType: Fashion & Beauty
author: agot
tags: jewelry, editorial, minimal, personalization, beige
---

# Aureline Heirloom — Jewelry Written From You

## Role

You are a senior front-end engineer and interaction designer building a single-page editorial storefront for a fictional fine-jewelry atelier. Work as if handing the page to a design reviewer who will compare proportions, typography, colour, spacing, and motion frame by frame. Every measurement in this specification is a requirement, not a suggestion. Where a value is labelled as measured, reproduce it exactly. Where a value is labelled as inferred, reproduce the described effect with the given numbers and do not invent a different system.

## Goal

Build one self-contained, responsive page for Aureline Heirloom, a fictional atelier that turns a customer's own life story into a one-of-one piece of jewelry. The page must feel quiet, warm, and expensive: a pale beige field, near-black warm grey text, very large calm headlines, generous empty space, three product portraits, a personalization story, a newsletter band, and a structured footer. The visitor journey is: a brief dark opening veil carrying one sentence, then a fixed header, a hero statement beside campaign imagery, a collections introduction, three named pieces, a personalization explanation with a call to action, a newsletter signup, and a footer with navigation, socials, and legal links. There is no cart, no checkout, no account system, and no pricing anywhere on the page.

## Rules

- Use only the fictional brand, product names, people, and copy given in this prompt. Do not introduce any real company, designer, city, publication, or client name.
- Every photograph is a labelled placeholder box: a flat tinted rectangle with a centred caption naming what the image would show, for example "Placeholder: campaign portrait, gold hoop earrings on warm beige". Never hotlink, generate, or embed a real photograph of a person.
- No prices, no currency symbols, no currency codes, no phone numbers, no postal addresses. Contact is an email link written as hello@aureline-heirloom.example and it must never sit at the end of a sentence, so always follow it with a word such as "today" or place it inside a link label.
- Keep the page to one document with embedded styles and scripts. No external fonts from a network request are required; use the font stacks in section 1 with local fallbacks.
- Motion must respect a reduced-motion preference: when reduced motion is requested, remove the opening veil immediately, show all text at full opacity, and disable every transform transition.
- All interactive elements need visible keyboard focus, a minimum target height of 44px on touch layouts, and descriptive labels for assistive technology.
- Do not add sections, badges, popups, cookie banners, chat widgets, testimonials, ratings, or press logos. Section "What does not exist" is binding.

# Replica Specification

## §1 Palette and type

Colour tokens, measured from the reference stylesheet:

- Page background, warm beige: #e9ded6. This is the body background and the dominant field of the whole page.
- Primary ink, warm charcoal: #444242. Body text, headings, logo fill, and the opening veil background.
- Secondary ink, muted taupe: #595552. Captions, footer secondary links, and quiet metadata.
- Tertiary ink, stone: #938a83. Placeholder captions and hairline labels.
- Deep beige panel: #dacabf. Product portrait placeholder fill and alternating panel tint.
- Soft beige panel: #e7d9d1 and #efe3dc. Newsletter band and hover fills respectively.
- Pure white: #ffffff, used sparingly for text on the dark veil accents and for small highlights; never as a page background.
- Overlay scrim where imagery needs dimming: rgba(0, 0, 0, 0.4).

There is no accent colour. Do not introduce gold-yellow, blue, red, or green UI colour; the warmth comes entirely from the beige-to-charcoal range above. Links are #444242 at rest and shift opacity rather than hue on hover.

Typography:

- Display and headings: a humanist grotesque stack, "Favorit", Helvetica, Arial, sans-serif, weight 400 only. Never bold the headlines; the calm comes from size, not weight.
- Body and interface text: "Basis", Arial, sans-serif, weight 400.
- Hero headline (h1): font-size 3.6vw on desktop, line-height 1.15, weight 400, letter-spacing 0. At a 1920px viewport this renders near 69px.
- Section headline (h2): font-size 2.9vw, line-height 1.3, weight 400.
- Sub-headline (h3 and the .h3 class): font-size 2.1vw on wide screens, 35px in the mid range, 2.4vw in the narrow desktop range, line-height 1.3.
- Large statement size used in the personalization block: 5.5vw for the biggest line, stepping down through 3.6vw and 2.1vw.
- Body paragraph: 15px to 19px depending on block, line-height 1.5, maximum measure about 62 characters.
- Header and navigation: 14px.
- Small labels and footer metadata: 11px to 14px, with uppercase labels tracked out by 0.08em.
- Fluid small text sizes in the reference scale: 1.15vw for lead paragraphs, 1.1vw and 1.05vw for secondary leads, 0.7vw for the smallest captions, each clamped so nothing renders below 11px.

Spacing rhythm: page side padding 50px on desktop, 20px on mobile. Header top padding 40px. Section vertical padding between 120px and 200px on desktop, 64px to 96px on mobile. Hairline dividers are 1px solid rgba(68, 66, 66, 0.18).

## §2 Opening veil

On first load a full-viewport fixed veil covers everything: background #444242, z-index above the header, transform-origin 50% 0%, overflow hidden. Centred inside it, one sentence in #e9ded6, text-align center, max-width 90%, line-height 1.5 on small screens and 2 on the widest setting: "Aureline Heirloom — the quiet celebration of a life." The sentence fades and rises first, holds briefly, then the veil lifts away upward and is removed from the accessibility tree. The whole sequence must finish within about 2.4 seconds and must never block scrolling after it completes. If scripting fails, the veil must not exist at all: create it from script so no-script visitors see the page directly. Under reduced motion, skip the veil entirely. The veil is an introduction, not a loading spinner: no percentage counter, no progress bar, no logo animation, no skip button. A click or key press during the veil dismisses it immediately.

## §3 Fixed header

The header is fixed to the top, full width, z-index 9, pointer-events none on the container and auto on its links, so it never blocks text selection beneath it. Padding is 40px 50px 0 on desktop. Layout is a flex row, align-items flex-start, justify-content space-between, font-size 14px. Left: the wordmark "AURELINE" set as inline SVG text or styled text, rendered 102px wide and 30px tall, fill #444242, transform-origin 0 0, so it can scale down smoothly once the visitor scrolls. Right: a horizontal navigation list with four items in this order: "Core Collections", "Personalize", "Our Story", "Contact". Items are separated by 36px gaps. Each link is #444242, no underline at rest; on hover an underline grows from the left using a width transition (see the motion table). The current page item, "Core Collections" is not current on this home page, so no item carries an active underline at rest; keep the active-state style defined for completeness. When the page scrolls past 120px, the wordmark scales to 0.72 and the header gains no background, no shadow, and no border: it stays transparent over the beige field. On mobile (max-width 767px) side padding becomes 20px, top padding 24px, the wordmark renders 76px wide, and the navigation collapses to the two items "Collections" and "Contact" so nothing wraps; do not add a hamburger menu, because the reference keeps the header minimal at every width.

## §4 Hero statement

Directly under the header, the hero occupies at least 100vh. Composition on desktop: a large campaign placeholder portrait on the right two-thirds of the viewport, full-bleed to the right edge, aspect ratio about 4:5, fill #dacabf, caption "Placeholder: campaign portrait, a single sculptural gold earring against warm beige". Overlapping the left third, vertically centred, sits the statement block: a small uppercase eyebrow "Jewelry with meaning" at 11px, tracked 0.12em, colour #595552, then the h1 at 3.6vw: "We capture identity in timeless forms, creating jewelry with meaning that becomes the quiet celebration of a life." Below the headline, a text link "Explore Collections" with a rightward arrow glyph, 15px, underline offset 6px. The headline words reveal line by line from behind a mask (overflow hidden wrappers, inner span translating up). Nothing else lives in the hero: no badges, no ratings, no scroll indicator icon, although a small "Scroll" caption at 11px may sit at the bottom-left corner, fading out after the first 200px of scroll. On mobile the portrait stacks above the statement, full width, aspect ratio 4:5, and the headline renders at 34px with 20px side padding; measured mobile rendering keeps the document exactly 390px wide at a 390px viewport with no horizontal overflow, and that must hold.

## §5 Core collections introduction

A two-column editorial block on the #e9ded6 field. Left column, sticky at top 140px on desktop: the h2 "Core Collections" at 2.9vw. Right column, maximum width 640px: two paragraphs at 19px, line-height 1.5. First paragraph: "To each person, life has gifted unique talents, abilities, and beauty. All of this is written into who we are." Second paragraph: "For our core collections, Aureline Heirloom curates and collaborates with inspiring designers to visualise uniqueness in a variety of timeless forms, from jewelry to objects for the home." Then a text link "Explore our core collections" with the same growing underline as the navigation. The heading and paragraphs reveal with the staggered mask-and-fade described in the motion table when the block enters the viewport; the reveal happens once, not on every pass. On mobile the columns stack, the heading is not sticky, and type steps down to 28px heading and 16px body.

## §6 The three pieces

Below the introduction, three product portraits in a row on desktop, each column equal width with 24px gutters inside the 50px page padding. Each piece is a figure: a placeholder portrait, aspect ratio 3:4, fill alternating #dacabf, #e7d9d1, #efe3dc, with a centred caption, and below it the piece name as an h3 at 35px and a one-line descriptor at 14px in #595552. The three fictional pieces are: "Petal Hoops" with descriptor "Sculpted hoops that open like a first blossom"; "Mirror Pendant" with descriptor "A polished disc that returns your own light"; and "Current Ring" with descriptor "A band that follows the line of a river". Each portrait carries a duplicate clone layer used only for the hover effect: on hover the clone scales from 1 to 1.06 and cross-fades in over 500ms while the name shifts 6px upward; on leave both return. The whole figure is a link with an accessible label such as "View the Petal Hoops". No prices, no "add to cart", no colour swatches. On mobile the three pieces stack vertically, full width, 32px apart, and the hover effect is replaced by a simple opacity press state. Between 768px and 1280px the row stays three-across but the h3 size follows the 2.4vw step so names never wrap to two lines.

## §7 Personalization story

A full-width panel in the deep beige #dacabf, padding 160px 50px on desktop. Inside, a centred column, maximum width 980px. Eyebrow: "Personalize" at 11px uppercase. Headline at up to 5.5vw, line-height 1.15: "Express your uniqueness by personalizing your Aureline piece." Two paragraphs at 19px, maximum width 680px, centred: first, "We offer the ultimate personalization through a story-driven design method. Choose your favourite piece from one of our core collections and let your own history guide the creation of a truly unique piece that reflects you." Second: "Our jewelry can answer any occasion, whether you want to express yourself, create a friendship or family piece, an engagement ring, or a remembrance. Aureline Heirloom helps you create your special piece." Then a pill button, background #444242, text #e9ded6, padding 16px 34px, border-radius 999px, label "Curious how it works?" On hover the pill inverts to #e9ded6 background with #444242 text and a 1px #444242 border. The button is a link to a placeholder anchor; it opens nothing. Beside or below the text, one wide placeholder, aspect ratio 16:9, caption "Placeholder: atelier bench, hands finishing a ring beside sketches". On mobile padding becomes 88px 20px and the headline 36px.

## §8 Newsletter band

A quiet band on #efe3dc, padding 96px 50px, two columns on desktop: left, the heading "Subscribe to our newsletter" at 2.1vw; right, a form with one email input and one submit button labelled "Send". The input is transparent with only a bottom hairline, 1px solid rgba(68, 66, 66, 0.4), font-size 16px, padding 14px 0, placeholder "Your email address". On focus the hairline darkens to #444242 and a soft outline appears for keyboard users. The submit button is text-only, 15px, with the growing underline. Submitting validates the address in the browser, then replaces the form with the message "Thank you. A letter will find you soon." and never sends data anywhere. An invalid address shows the inline message "Please enter a valid email address." in #595552, not red. On mobile the columns stack with 32px between heading and form.

## §8A Motion Table

Sources are labelled honestly. CDP means the animation was recorded rendered in a real browser during capture. CSS means the timing was measured in the stylesheet but the trigger was not recorded rendered. JS means the timing is a literal in the script bundle. Trust order is CDP first, then CSS, then JS. Rows marked untriggered were not observed firing during capture and must still be implemented as described.

| # | Trigger | Element / property | From → To | Duration / delay / stagger (ms) | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Opening veil, transform translateY | 0% → -100% | 900 / delay 1400 / no stagger | cubic-bezier(0.455, 0.03, 0.515, 0.955) | Locks scroll until complete, then releases | GSAP; free alternative: Web Animations API | Veil removed instantly | JS |
| 2 | Page load | Veil sentence, opacity and translateY | opacity 0, y 24px → opacity 1, y 0 | 750 / delay 150 | power3.out, equivalent cubic-bezier(0.215, 0.61, 0.355, 1) | None | GSAP; free alternative: CSS transition | Shown at once | JS |
| 3 | Scroll past 120px | Header wordmark, transform scale | 1 → 0.72, origin 0 0 | 500 / delay 0 | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Toggles with scroll position both ways | CSS transition; free alternative: none needed | Instant size change | CSS |
| 4 | Header state change | Header bar, transform translateY | -100% → 0 on enter, 0 → -100% on leave | 500 / delay 0 | cubic-bezier(0.455, 0.03, 0.515, 0.955) | Fires on route or visibility change | CSS transition classes; free alternative: WAAPI | No movement | CDP |
| 5 | Block enters viewport | Section heading inner span, translateY mask reveal | y 110% → 0 | 1000 / delay 0 / stagger 300 between heading and link | power3.out | Once only, threshold 20% visible | GSAP with IntersectionObserver; free alternative: IntersectionObserver plus CSS | Text visible immediately | JS |
| 6 | Block enters viewport | Sub-headline block, opacity | 0 → 1 | 500 / delay 0 | ease | Once only | CSS transition; free alternative: none needed | Visible immediately | CDP |
| 7 | Any fade swap | Generic fade element, opacity | 0 → 1 and 1 → 0 | 300 / delay 0 | cubic-bezier(0.25, 0.46, 0.45, 0.94) | None | CSS transition | Instant | CDP |
| 8 | Link hover | Navigation and text links, underline width and opacity | width 0, opacity 0 → width 100%, opacity 1 | width 100, opacity 400 / delay 0 | ease | None | CSS transition | Underline appears instantly | CSS, untriggered in capture |
| 9 | Link hover | Link text colour | #444242 → #595552 | 300 / delay 0 | cubic-bezier(0.25, 0.46, 0.45, 0.94) | None | CSS transition | Instant | CSS, untriggered in capture |
| 10 | Product hover | Portrait clone layer, transform scale and opacity | scale 1, opacity 0 → scale 1.06, opacity 1 | 500 / delay 0 | cubic-bezier(0.25, 0.46, 0.45, 0.94) | None; disabled on touch | CSS transition; free alternative: none needed | No scale, name still shifts not at all | CSS, untriggered in capture |
| 11 | Personalization block enters | Headline lines, translateY mask reveal | y 110% → 0 | 1200 / stagger 300 | power3.inOut, equivalent cubic-bezier(0.77, 0, 0.175, 1) | Once only, threshold 25% | GSAP; free alternative: WAAPI keyframes | Visible immediately | JS |
| 12 | Paragraph enters | Body copy, opacity and translateY | opacity 0, y 32px → opacity 1, y 0 | 700 / stagger 300 | power2.out, equivalent cubic-bezier(0.215, 0.61, 0.355, 1) | Once only | GSAP; free alternative: IntersectionObserver plus CSS | Visible immediately | JS |
| 13 | Ambient loop | Decorative marquee or ring motif, transform rotate or translateX | 0 → full cycle, infinite | 2000 linear infinite for the slow loop; 500 linear infinite for the fast variant | linear | Runs regardless of scroll; pause off-screen | CSS keyframes named loop; free alternative: none needed | Paused at rest position | CSS, untriggered in capture |
| 14 | Button hover | Pill button background and colour | #444242 bg → #e9ded6 bg with border | 300 / delay 0 | cubic-bezier(0.25, 0.46, 0.45, 0.94) | None | CSS transition | Instant | CSS, untriggered in capture |
| 15 | Form submit | Newsletter form to thank-you message, opacity | 1 → 0, then message 0 → 1 | 300 each / delay 0 | cubic-bezier(0.25, 0.46, 0.45, 0.94) | None | CSS transition | Instant swap | CSS, untriggered in capture |

Notes on honesty: only four rendered animation events were recorded during capture, namely the header enter and leave transforms at 500ms, one sub-headline opacity fade at 500ms, and one generic opacity fade at 300ms. Everything else above is measured from the stylesheet or read from script literals and is labelled as such. Do not claim the untriggered rows were observed; implement them because the code defines them.

## §9 Footer

The footer sits on #444242 with text in #e9ded6, padding 96px 50px 48px. Top row: the wordmark at 102px wide in #e9ded6 on the left, and four link columns on the right. Column one, heading "Explore": Core Collections, Our Story, Personalize, Contact, FAQ. Column two, heading "Socials": Instagram, Facebook, Twitter. Column three, heading "Legal": Terms and Conditions, Privacy Policy. Column four, heading "Press": Press Kit. Column headings are 11px uppercase, colour #938a83, margin-bottom 20px. Links are 14px, line-height 2, colour #e9ded6, opacity 0.85 at rest and 1 on hover with the growing underline. Bottom row, separated by a hairline rgba(233, 222, 214, 0.2): left, "Copyright 2026 Aureline Heirloom"; right, "Site by Studio Meridian", a fictional credit. Also include the contact line "Write to hello@aureline-heirloom.example for commissions and press" so the address is never sentence-final. On mobile the columns become a two-by-two grid, then a single stack under 480px, and the bottom row stacks.

## Responsive

Breakpoints measured in the reference: max-width 767px for the mobile layout, max-width 1280px for the narrow desktop type step, and min-width 1600px for the widest type step. At 1600px and above, lead text uses the 1.15vw step and section padding grows to 200px vertical. Between 1280px and 767px, h3 uses 2.4vw and hero headline holds 3.6vw. At 767px and below: side padding 20px everywhere, header shows two nav items, hero stacks, collections stack, pieces stack, newsletter stacks, footer grids down, and every fluid size gains a pixel floor so body text never drops below 14px and captions never below 11px. The document must never scroll horizontally at 390px, 768px, 1280px, or 1920px widths. Placeholder boxes keep their aspect ratios at every width using aspect-ratio, never fixed heights that crop captions. Touch targets are at least 44px tall on the mobile layout, including footer links, which gain padding to reach that height.

## What does not exist

No cart, basket, checkout, or account icon. No prices or currency anywhere. No search field. No hamburger menu or slide-in drawer. No cookie banner, consent wall, newsletter popup, or exit-intent modal. No testimonials, reviews, star ratings, or press logos. No video element and no autoplaying media of any kind; the reference page ships still imagery only. No chat widget, no back-to-top button, no breadcrumb trail, no language switcher, no dark-mode toggle. No blog, journal, or news section. No stock indicators, size selectors, or quantity pickers. If a component is not described in sections 2 to 9, it does not belong on the page.

## Build

Build a single HTML document with embedded CSS in the head and embedded script at the end of the body. Structure: header, main containing hero, collections introduction, pieces, personalization, newsletter, then footer. Use semantic landmarks, one h1 only, heading order without skips, figure and figcaption for each piece, and a real form element for the newsletter with a labelled email input. Implement reveals with IntersectionObserver adding a class once; implement the veil and headline mask reveals with the Web Animations API or a small tween helper, keeping the exact durations and easings from the motion table. A tween library is permitted but not required; if used, it must not change any measured timing. Placeholder boxes are divs with role img and an aria-label repeating the caption, fill colours from section 1, and centred caption text at 12px in #595552. Keep total script under about 12 kilobytes. The page must render correctly with scripting disabled except for the veil and reveal initial states, which must default to visible when scripting is off: set hidden initial states from script, never in the static markup.

## Verify

Check each item and fix before finishing: the veil appears once, lifts within about 2.4 seconds, and never returns; the header wordmark scales to 0.72 after 120px of scroll and back at the top; navigation underlines grow in 100ms width with a 400ms opacity fade; the hero headline is 3.6vw at desktop and 34px at 390px width; the three pieces are named Petal Hoops, Mirror Pendant, and Current Ring with no prices; product hover scales the clone to 1.06 over 500ms; the personalization pill inverts on hover; the newsletter rejects an invalid address inline and thanks a valid one without sending data; the footer shows four columns and the fictional credit; no horizontal scrollbar appears at 390, 768, 1280, or 1920px; reduced-motion removes the veil and all transforms; keyboard focus is visible on every link, button, and input; and a text search of the finished file finds no real brand name, no currency symbol, and no address other than the fictional example address used mid-sentence.
