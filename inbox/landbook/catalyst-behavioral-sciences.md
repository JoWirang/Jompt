---
title: Northfield Evidence Studio
sourceUrl: https://catalystbehavioral.com
siteType: Business & Services
author: tole
tags: expert-witness, consumer-surveys, litigation, minimal, monochrome
---

# Northfield Evidence Studio

## Role

You are a senior front-end designer and developer building a single-page marketing site for a fictional expert-witness consultancy. The studio designs consumer surveys that are used as evidence in courtroom disputes about trademarks, advertising claims, and patented features, and its personality is calm, exact, and quietly confident: an almost entirely monochrome page, very large tight-tracked headlines, soft grey pill-shaped surfaces, and generous empty space. Build a faithful structural replica of the reference layout described below, with every brand name, person, place, client, figure, and sentence replaced by the fictional material in this specification. Do not fetch, hotlink, or imitate any real logo, photograph, video, or copy.

## Goal

The finished page should convince a busy litigator, within one screen, that this studio's research will hold up under hostile questioning. It does this in a strict sequence: a full-height pale-grey hero carrying one enormous headline low in the frame with a muted looping background film behind it; a short, large-type introduction naming the lead expert and her courtroom record; a wall of client wordmarks in grey tiles that expands on demand; a services section pairing an illustration with a stack of eight pill-shaped topic links; a contact block with a tall portrait beside a short invitation; and a pale-grey footer with office, sitemap, and contact columns. Every section must be present, in that order, with the spacing, corner treatment, and motion described below. Nothing on the page should feel decorative for its own sake; restraint is the brand.

## Rules

- Use only the fictional brand "Northfield Evidence Studio", the fictional lead expert "Dr. Mara Ellison", and the fictional copy in this document. Never introduce a real company, product, person, court, agency, award, or place name.
- Contact details must use a fictional address ending in `.example`, for example `mara@northfield-evidence.example`. Never use a real domain, and never link out to a real organisation.
- Every photograph, logo, video, and illustration is a labelled placeholder box (for example `[Video: slow abstract line drawing]`, `[Client wordmark 07]`, `[Portrait: lead expert, studio light]`, `[Illustration: survey scales and speech bubbles]`). Do not generate or fetch real media.
- Do not build a cookie or consent banner of any kind, and do not add popups, chat widgets, newsletter modals, pricing tables, testimonials, or a blog strip; none of those belong to this page.
- Keep the palette to the seven measured colours listed in §1. There is no accent colour at all: black, white, and warm-neutral greys carry the entire design, so hierarchy must come from size, weight, and spacing alone.
- Motion must follow §8A exactly. Where §8A says "not recorded", either omit the effect or implement it without claiming a measured duration; never invent a millisecond value.
- Pill geometry is the identity: navigation bar, eyebrow labels, buttons, topic links, and the expand control are all fully rounded capsules. Do not substitute squared or lightly rounded rectangles for them.
- The page is one long scrolling document. Navigation links may point to in-page anchors or `#`; no secondary pages are required, but the eight topic rows should still behave like links with a visible hover state.

# Replica Specification

## §1 Palette and type

Measured colours, and the only colours allowed anywhere in the build:

- Ink black `#000` — primary text everywhere, the primary button fill, arrow discs on hover, and the small geometric logo mark.
- Paper white `#fff` — page background behind the introduction, topic-link pills, the mobile hero, and text on black buttons.
- Pale grey `#f7f7f7` — the dominant surface: hero field, navigation capsule, client tiles, eyebrow label fills, illustration and portrait backing, and the footer.
- Mid grey `#ececec` — hover fill for the expand control and other quiet interactive surfaces.
- Graphite `#525252` — secondary text, captions, and de-emphasised metadata on light backgrounds.
- Charcoal `#333` — the primary button's hover fill, one step lighter than its resting black.
- Silver `#b9b9b9` — hairline dividers, disabled-looking details, and the faintest structural lines.

Translucent overlays are black or white at very low opacity (roughly one tenth or less) and are used only for the mobile menu backdrop and soft shadows; do not introduce any hue through them. Client wordmarks sit in black or graphite on the pale-grey tiles, never in colour.

Type is a single-family system described by character only: a neutral, slightly humanist grotesque sans in two weights, regular and medium, with tight letter-spacing throughout (about -0.01em on labels and navigation, about -0.02em on headlines and body copy) and line-heights at or near 1.0 for display sizes. The root size is 10px, so 1rem equals 10px and every measurement below can be read directly. The hero headline is 7.6rem on a 7.6rem line, growing to 9.6rem on very wide screens and stepping down to 5.6rem below 1400px and 4rem on mobile. Introduction body copy is unusually large at 3.2rem on a 4.2rem line (2.4rem on a 3rem line below 1440px), because the introduction is meant to be read like a statement, not a paragraph. Navigation, footer text, and topic rows sit at 1.5rem; eyebrow labels and buttons at 1.2rem in the medium weight. Layout uses a twelve-column grid inside a container capped at 1920px with 20px side padding and a 1rem gutter. Section rhythm is extreme: the services block is separated by 32rem of vertical margin on desktop, the footer begins 10rem after the contact block, and most internal gaps are a single 1rem. Corners are either fully round (pills), 1rem (navigation capsule), 2rem (client tiles, 1.4rem on mobile), or about 3rem (portrait and illustration panels).

## §2 Fixed navigation capsule

A fixed header floats over the page with 2rem of space above it. Inside the container sits a single pale-grey capsule, 5.6rem tall with a 1rem corner radius and 2.4rem of horizontal padding, holding three things in a row: the wordmark on the left, the navigation links, and a menu toggle. The wordmark pairs a small geometric line mark — an open square spiral drawn with a 2px black stroke, about 16px across — with the studio name set over two short lines at 1.5rem in the medium weight, for example "Northfield Evidence" above "Studio". The navigation links ("Services", "Dr. Ellison", "Team", "Contact") are plain 1.5rem medium-weight text links separated by thin vertical hairlines, each carrying an underline that sweeps in from the left on hover (see §8A). A round toggle button labelled "Menu" with a small grid-of-dots icon sits at the end of the capsule; activating it expands the navigation, and its icon swaps to a close cross while open. The capsule's background colour eases between pale grey and white as the page scrolls beneath it, so it stays legible over both the grey hero and the white sections. On mobile the capsule stretches to the container width, the links collapse into a vertical stack inside an expanding panel with 6rem of top padding, and a translucent blurred backdrop dims the page behind the open menu. A "Skip to main content" link is present for keyboard users and only becomes visible on focus.

## §3 Hero — pale field, low headline, background film

The hero fills the first viewport exactly (100svh) on the pale-grey field. Behind everything sits a full-bleed looping background film, muted and autoplaying, containing a slow abstract line drawing that stays mostly on the right side of the frame; represent it with the placeholder `[Video: slow abstract line drawing, right-weighted]`, contained rather than cropped, anchored to the right centre. The text block is pushed far down the frame with roughly 48vh of top padding, so the upper half of the hero is almost empty — that emptiness is deliberate and must be preserved. First comes a small eyebrow pill: a 2.8rem-tall fully rounded label with a pale fill slightly darker than the hero field, 1.6rem of horizontal padding, and 1.2rem medium text reading "Consumer Survey Expert Witness". Below it, the headline occupies about seven of the twelve columns with 15% right padding, set at 7.6rem with word-by-word masked reveal on load (see §8A). Fictional headline copy in the same rhythm: "Research Built to Withstand Cross-Examination." There is no button, no statistic row, and no scroll indicator in the hero; the headline and the film are the entire composition. On mobile the hero background turns white, the height becomes automatic with 15rem of top padding, the headline drops to 4rem with no right padding, and a portrait-orientation version of the film placeholder is used.

## §4 Introduction — large-type statement

Directly under the hero, with 8rem of top margin and about 11.8rem below, sits the introduction: a single block of large body copy spanning roughly half the grid, offset so it begins around the middle of the page rather than at the left edge. The text is 3.2rem on a 4.2rem line with -0.02em tracking, and each paragraph is masked so its lines rise into place as it enters the viewport (timing in §8A). Fictional copy, in two short paragraphs: "Northfield Evidence Studio is led by Dr. Mara Ellison, a testifying survey expert in trademark and advertising disputes. She has given evidence more than sixty times in trial and appellate courts and before specialist tribunals." Then: "Her studies use established, court-accepted designs for confusion, distinctiveness, and claim substantiation, and are built from the first draft to survive methodological challenge. The studio also reviews and critiques opposing survey evidence." Keep the tone factual and unadorned; no bold lead-ins, no inline links, no pull-quote. The right half of this section stays empty on desktop.

## §5 Client wall — grey tiles with expand control

The client section opens with the same eyebrow pill component, this time reading "Clients", followed by a grid of pale-grey tiles, each 13rem tall with a 2rem radius, holding one centred fictional wordmark placeholder such as `[Client wordmark 07]`. On desktop the grid is four columns with a 1rem gap; only the first two rows are visible at rest because the grid's height is capped and the overflow is hidden. There are about fifty wordmarks in total — enough that expanding feels substantial — all fictional, all monochrome, varying in typographic character (serif, grotesque, condensed, script-like) so the wall reads as many different organisations without naming any. Beneath the grid sits a full-width pill button, 2.8rem tall, pale grey, labelled "Load more clients", which lightens to mid grey on hover; activating it removes the height cap so the remaining rows appear, and the label may then switch to a collapse action. Tiles enter with a soft diagonal settle — rising, drifting in from alternating sides, and scaling down from slightly oversized — as they come into view (timing in §8A). On mobile the grid becomes two columns, tiles shrink to 11rem tall with a 1.4rem radius and a 0.5rem gap, and the expand button remains full width.

## §6 Services — illustration and eight topic pills

The services section is isolated by very large vertical margins (32rem above and below on desktop, 16rem on mobile), which makes it feel like a chapter break. It opens with an eyebrow pill reading "Services" and a headline at display size spanning about eleven columns, fictional copy: "Consumer Surveys in Trademark, Patent, and Advertising Cases". Below the headline, the layout splits: on one side a large pale-grey panel with about 3rem corners holding `[Illustration: survey scales and speech bubbles]`, which fades in once loaded; on the other side a stacked list introduced by a small plain label, "Survey Issues Frequently Addressed". The list contains exactly eight white pill-shaped link rows, each 4.8rem tall, fully rounded, with 2rem of left padding and 1.2rem of right padding, spaced 1rem apart. Each row holds its label at 1.5rem in the medium weight on the left and a small circular arrow disc on the right — 2.4rem across, pale grey at rest, containing a tiny right-pointing arrow glyph. The eight fictional topic labels are: "Likelihood of Confusion", "Secondary Meaning and Distinctiveness", "Genericness", "Fame and Dilution", "Advertising Claims and Materiality", "Value of a Patented Feature", "Class Certification and Consumer Impact", and "Rebuttal and Methodological Critique". On hover a row's label nudges sideways, its arrow disc fills black, the arrow glyph slides through the disc and re-enters from the opposite side, and the row itself may deepen very slightly (see §8A). On mobile the rows become auto-height with 1.2rem vertical padding, the illustration stacks above the list, and the headline wraps across the full width.

## §7 Contact block and footer

The contact block pairs a tall portrait panel with a short invitation. The portrait occupies about five columns, keeps a 505/710 aspect ratio, has roughly 3rem corners over a pale-grey backing, and holds `[Portrait: lead expert, studio light]` anchored to the top centre; it fades in once loaded. Beside it, offset by a column of empty space, the content column carries an eyebrow pill reading "Work With Dr. Ellison" positioned just above the text, then a display-size headline repeating "Work With Dr. Ellison", then one paragraph of ordinary body copy: "To discuss a matter, or to explore whether a consumer survey is appropriate for your case, contact Northfield Evidence Studio for a confidential consultation." Below the paragraph sits the page's single primary button: a black pill, 2.8rem tall with 1.6rem horizontal padding, white 1.2rem medium text reading "Contact Us", lightening to charcoal on hover. On mobile the portrait becomes full width with a 353/500 aspect ratio and 1.4rem corners, the eyebrow pill moves above the portrait, and the text stacks beneath.

The footer is a pale-grey field beginning 10rem after the contact block, with 14rem of top padding and 15.5rem below on desktop (12rem and 8rem on mobile). Its left portion holds the studio name as a small heading and one paragraph: "Northfield is a boutique consultancy specialising in consumer surveys for litigation, combining rigorous survey design, consumer research, and advanced statistical modelling." To the right, three quiet columns at 1.5rem: "Office" with the fictional lines "Northfield Evidence Studio" and "Harbor City, USA"; "Sitemap" with links "Index", "Services", "Dr. Ellison", "Team", and "Contact"; and "Contact" with "Dr. Mara Ellison", "Managing Partner", and the underlined email `mara@northfield-evidence.example`, whose underline disappears on hover. Footer headings are 1.5rem medium with 1.2rem of space beneath; footer body lines sit on a 2.2rem line-height. There is no copyright bar, no social icon row, and no newsletter field.

## §8A Motion Table

Evidence priority: rendered observation first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and must not be given an invented duration. The shared easing curve for almost every transition is a soft ease-out, cubic-bezier(0.15, 0.9, 0.34, 0.95). A small spinning loader glyph exists in the reference but is a loading artifact only; do not replicate it as page content.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Scroll / section change | Navigation capsule | Background colour eases between pale grey and white | 400ms | cubic-bezier(0.15, 0.9, 0.34, 0.95) | Rendered observation |
| Hover | Navigation link underline | Underline scales in from the left, origin flips on leave | 300ms | cubic-bezier(0.15, 0.9, 0.34, 0.95) | Rendered observation |
| Hover | Primary button | Background lightens from black to charcoal | 300ms | cubic-bezier(0.15, 0.9, 0.34, 0.95) | Measured stylesheet |
| Hover | Expand-clients button | Background lightens to mid grey | 300ms | cubic-bezier(0.15, 0.9, 0.34, 0.95) | Measured stylesheet |
| Hover | Topic row label and arrow disc | Label nudges sideways; disc fill eases to black | 300ms | cubic-bezier(0.15, 0.9, 0.34, 0.95) | Measured stylesheet |
| Hover | Topic row arrow glyph | Arrow slides through the disc and re-enters | 400ms | not recorded | Measured stylesheet |
| Load | Illustration and portrait panels | Opacity fades from 0 to 1 once media is ready | 600ms | cubic-bezier(0.15, 0.9, 0.34, 0.95) | Measured stylesheet |
| Page enter | Whole page | Fades in while rising 14px, after an 80ms delay | 400ms | cubic-bezier(0.22, 0.6, 0.36, 1) | Measured stylesheet |
| Page leave | Whole page | Fades out while rising 8px | 240ms | cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet |
| State change | Cross-fading panels | Opacity cross-fade | 120ms | linear | Measured stylesheet |
| Load | Hero headline words | Masked word-by-word rise with slight rotation | not recorded | not recorded | Not observed with timing |
| Scroll into view | Introduction paragraphs | Masked line-by-line rise | not recorded | not recorded | Not observed with timing |
| Scroll into view | Eyebrow pills | Pill background scales up, then label fades in | not recorded | not recorded | Not observed with timing |
| Scroll into view | Client tiles | Rise, sideways drift from alternating sides, scale settle from 1.15 | not recorded | not recorded | Not observed with timing |
| Click | Menu toggle | Navigation expands or collapses; icon swaps to close cross | not recorded | not recorded | Not observed with timing |
| Click | Load more clients | Grid height cap removed, remaining rows revealed | not recorded | not recorded | Not observed with timing |
| Ambient | Hero background film | Slow looping abstract line drawing | not recorded | not recorded | Not observed with timing |
| Scroll | Whole page | Smooth, slightly eased scrolling feel | not recorded | not recorded | Not observed with timing |

Reduced-motion preferences must be respected: where the visitor prefers reduced motion, disable the masked reveals, tile settles, and smooth scrolling, and show all content in its final state immediately.

## Responsive

The main breakpoint is 991px: at or below it the layout switches to its mobile form, and at 992px and above the desktop form applies. Secondary steps at 1400px and 1500px adjust display type (5.6rem, then 9.6rem for the hero headline on the widest screens), and the container caps at 1920px. On mobile: the hero turns white, loses its fixed height, and uses 15rem of top padding with a 4rem headline and the portrait film placeholder; the navigation capsule spans the container, links stack vertically inside an expanding panel over a blurred translucent backdrop, and the menu toggle remains visible; the introduction drops to 2.4rem type and spans the full width with 8rem of bottom margin; the client grid becomes two columns of 11rem tiles with tighter gaps; the services section margins halve to 16rem, the illustration stacks above the topic list, and topic rows become auto-height; the contact portrait goes full width at a 353/500 ratio with the eyebrow pill above it; and the footer stacks its columns with 12rem top and 8rem bottom padding. Hover-only effects (underline sweep, arrow slide-through) are desktop affordances and must not be required to understand or operate anything on touch. Nothing may overflow horizontally at 390px wide, and the eight topic rows must remain fully tappable.

## What does not exist

There is no cookie or consent banner, no popup, no chat widget, and no newsletter signup. There is no pricing, no testimonial or quote carousel, no statistics counter row, no awards strip, no blog or news section, no team grid on this page, no FAQ accordion, and no contact form — contact is a single button and an email address. There is no accent colour, no gradient, no drop-shadow card system, and no dark section; the darkest surface on the page is the black button. There are no social media icons and no copyright bar in the footer. Do not add any of these, however conventional they may seem for a consultancy site.

## Build

Build one self-contained page with semantic landmarks: a fixed header with navigation, a main region containing hero, introduction, client wall, services, and contact sections in that order, and a footer. Use the seven measured colours as the only colour values, the single grotesque family in regular and medium weights described by character in §1, and a 10px root size so the rem measurements in this specification apply directly. Represent every film, photograph, illustration, and client wordmark with a labelled placeholder box on its specified backing colour; keep the hero film placeholder right-weighted and contained. Implement the menu toggle, the expand-clients control, and the topic-row hover states as real interactive elements with visible focus styles, and include the skip link. Apply the motion in §8A with the stated durations and easing where recorded, and implement the "not recorded" effects tastefully without claiming measured timing, honouring reduced-motion preferences throughout. All copy, names, and contact details must be the fictional material from this specification, with `.example` addresses only.

## Verify

Check the finished page against this list. The hero fills the first viewport on pale grey, its headline sits in the lower half at 7.6rem, and there is no button in it. The navigation capsule is pale grey, 5.6rem tall, fully pill-like in spirit with 1rem corners, and its background eases over 400ms as sections pass beneath it. Navigation underlines sweep in over 300ms. The introduction is set at 3.2rem and offset from the left edge. The client wall shows two rows of four pale-grey tiles at rest, expands to roughly fifty wordmarks on demand, and every wordmark is a fictional placeholder. The services section is isolated by very large margins and contains exactly eight white pill rows with circular arrow discs that fill black and slide their arrow through over 400ms on hover. The contact portrait keeps its tall aspect ratio, and the single black "Contact Us" button lightens to charcoal over 300ms. The footer is pale grey with office, sitemap, and contact columns and no copyright bar. Only the seven measured colours appear anywhere. At 390px wide the hero is white with a 4rem headline, the client grid is two columns, everything stacks without horizontal overflow, and the menu opens over a blurred backdrop. No banner, popup, form, testimonial, or real name, logo, or domain appears anywhere on the page.
