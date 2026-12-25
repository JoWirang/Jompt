---
title: Strataforge — Own Your Operational Intelligence
sourceUrl: https://www.magma.build/
siteType: Business & Services
author: agot
tags: ai infrastructure, dark hero video, gsap scroll, editorial serif, contact form
---

# Strataforge — Own Your Operational Intelligence

## Role

You are a senior front-end engineer and motion designer building a single-page marketing site for a fictional studio that turns a company's operational know-how into proprietary artificial-intelligence infrastructure that the company itself owns. You work from measured evidence: exact hex colours, exact pixel type sizes, exact millisecond timings, named easings, and a full-bleed hero video. Values labelled CDP were rendered in a real headless browser during capture; values labelled CSS were measured in the served stylesheet; values labelled JS were read from animation literals in the served inline scripts. Trust order is CDP rendered first, then CSS measured, then JS literal. The animation library on the measured page drives motion with requestAnimationFrame rather than the Web Animations API, so most choreography is JS-measured with exact literals, while the ambient line traces and one form transition are CDP-rendered. Never replace a tabled number with a vaguer one.

## Goal

Build one dark, geological, editorial page. It opens with a loader that fills a logo mark, then reveals a full-viewport muted looping hero video under the enormous serif headline Own your intelligence, with a scroll cue inviting the visitor to dig deeper. The page then argues from convictions, contrasts rented software with owned expertise, lists five things worth encoding, explains three services, shows a strata metaphor for reshaping every layer of an organisation, enumerates six areas of core expertise, states a robust-stack and security position, and closes with a contact form and a quiet footer. The fictional brand is Strataforge throughout; no real brand, person, place, client, price, or copied sentence may appear anywhere in the build. Copy below is fictional and written for this specification; keep its meaning and structure, and feel free to tighten wording only where layout demands it.

## Rules

- Use only the fictional brand Strataforge, fictional copy, and labelled media placeholders. The hero video is a labelled placeholder panel with a poster frame; never hotlink or reproduce any real video, logo, photograph, or client mark.
- Keep every hex colour, pixel size, millisecond timing, delay, stagger, and easing exactly as specified. Where the measured page uses a named library ease such as expo.out, use that ease or its stated free equivalent.
- The loader must never trap the visitor: it completes in under three seconds, content is present beneath it, and with JavaScript disabled or reduced motion preferred the loader is skipped entirely.
- Respect prefers-reduced-motion: no loader fill, no line-split rises, no parallax, no marquee movement, no ambient line traces; sections appear in final state, and the hero video poster replaces autoplay motion.
- The contact form is front-end only. It validates required fields, shows the specified success message locally, and sends nothing anywhere. The contact address shown in the footer uses the strataforge.example domain and never ends a sentence.
- Write amounts, if any are ever needed, in words. This page needs no prices; timelines are expressed as Immediate shift under one month, Next quarter one to three months, and Strategic roadmap six months and beyond.
- One language only: the whole page is in English, including every form label and the footer. Do not add a language switcher.
- Do not add sections, logos walls, testimonial sliders, pricing, chat widgets, cookie banners, or newsletter forms that are not specified here.
- Honest caveat for the builder: this specification was derived from raw served markup, stylesheet dissection, inline-script animation literals, and headless CDP capture, without a live interactive browser session. Hover, menu, slider-drag, and form-submit states that could not be triggered during capture are specified from CSS and JS measurements and labelled as such. Mobile behaviour comes from the served media queries plus a 390px by 844px CDP pass with no horizontal overflow and a 41.418px hero headline.

# Replica Specification

## §1 Palette and type

Palette, measured in the served stylesheet and confirmed by computed style during CDP capture:

- Abyss background: #060819. The computed body background rendered exactly as this near-black indigo, and it is the field for the hero, convictions, and closing sections.
- Deeper shadow indigo: #040613, used for the darkest panels and footer depth.
- Ink black-brown: #1f1d1e, the most frequent colour in the stylesheet, used for text on pale sections and for dark card surfaces; its companion #2f2b2d is the raised dark surface.
- Pale paper: #fafafa for primary text on dark and for pale section fields; #efeeec for warm pale panels; #f3f3f3 and #e2e2e2 for hairlines and quiet fills on pale ground.
- Signal amber: #ebb945, the principal accent for rules, markers, and hover emphasis; companion ambers #e4a649 and the ember #eb7457 appear sparingly in gradients and traces.
- Muted slate: #5d6c7b and #758696 for secondary text on pale ground; #aaadb0 and #c8c8c8 for meta text and dividers on dark.
- Rare functional colours measured once each and reserved for form states: #ea384c and #ff5050 for errors, #a1ff62 for a success tick, #ffdede for an error wash. Link blue #3898ec and #0082f3 exist in the stylesheet as framework defaults; visible links must use paper or amber instead, never default blue.
- White text on the abyss field is pure white in computed style; use #fafafa for body copy and reserve pure white for the largest headlines to match the rendered contrast.

Type system, measured from custom properties, font-face declarations, and CDP computed styles:

- Display serif: a light editorial serif in the spirit of the measured Feature Deck Light, weight 300 to 400, fallback Georgia then serif. A free alternative is Fraunces Light or Newsreader Light with optical sizing. This face carries every headline.
- Interface sans: a neutral grotesque in the spirit of the measured PP Neue Montreal Book, weight 300 for navigation and buttons, 400 for form labels, fallback Helvetica, Arial, sans-serif. A free alternative is Inter Light or Archivo Light. Body copy uses this face.
- Hero display size: 203.904px at a 1920px viewport, in a 1728px-wide block about 147px tall for one line, line-height about 0.72 to 0.8, letter-spacing slightly negative. It is fluid: at 390px wide it rendered 41.418px. Implement with a clamp that passes through both measured points.
- Section headline size: 80px serif at desktop, two lines in a 492px-wide block about 138px tall, line-height about 0.86. Sub-headlines and list titles: 35.4286px serif, single line about 26px tall in computed style, so line-height near 0.75 to 0.9 with tight leading. Treat 35px as the working size.
- Navigation and button size: 18.8571px sans, weight 300, in a 96px-tall header. Working size 19px. Body copy 18px to 19px, line-height 1.45. Small meta and footer text 14px. Eyebrow labels 14px uppercase, letter-spacing about 0.12em, amber or slate.
- Buttons: primary actions are text links with an arrow or underline treatment rather than filled pills; the measured Explore action occupies 194px by 41px and the expertise action 281px by 41px, both transparent with paper text. The form submit button is the exception: 194px by 51px, paper fill, abyss text, 8px radius. Radius tokens measured in the stylesheet are main 16px, small 8px, and round 100vw for pills and chips. Cards use 16px radius; inputs use 8px.
- Header: 1920px wide by 96px tall at desktop, transparent over the hero video, wordmark left, contact action and an agents link with a Soon chip right.

Layout constants: content is capped near 1728px with side padding growing from 20px on phone to about 96px on large desktop. Captured desktop page height was about 7951px at 1920px wide, roughly eight viewport heights. Breakpoints measured in the stylesheet are 991px, 767px, and 479px max-width bands, plus a 768px min-width rule. Use exactly those boundaries. Smooth scrolling is provided by a Lenis-style inertia scroller driven by the animation ticker; the free alternative is native scrolling with scroll-behaviour smooth for anchor jumps only, never hijacking wheel input in a way that breaks keyboard or find-in-page.

## §2 Loader and header

On first load a full-screen abyss loader shows the fictional wordmark outline filling with paper colour via a clip-path inset animation from fully clipped to inset zero on all sides over 1800ms with power1.inOut easing, after a 150ms timeline delay. The loader then fades to opacity 0 while scaling to 0.92 over 500ms with power2.inOut, starting 200ms after the fill completes, and is removed from layout. A seen-visitor flag skips the fill on repeat views within the session. These loader values are JS-measured literals; the loader itself is an artefact to reproduce faithfully but it does not count as content motion. The header then enters: wordmark from 30px above and opacity 0 over 600ms, navigation items the same with 40ms stagger beginning 50ms later. Header content: wordmark left; right side holds a Contact us text action, an AI Agents link, and a small Soon chip with 100vw radius and amber outline. On phone widths the header compresses to wordmark plus contact action and a menu button; menu open and close durations are both 400ms per measured custom properties, as are dropdown open and close.

## §3 Hero

The hero is one full viewport, 1920px by 1000px in capture, filled by a muted, looping, autoplaying, inline video placeholder with a poster frame, object-fit cover, darkened by an abyss overlay so paper text stays legible. The background layer enters from scale 1.08 and opacity 0 over 1800ms. The headline Own your intelligence is set in the display serif at 203.904px, paper white, split into lines or words that rise from 80px below with opacity 0 over 2000ms, staggered 200ms, expo.out easing, beginning 150ms after the navigation items. Above or below it, a supporting line in 19px sans reads, in fictional copy: Turning operational know-how into proprietary intelligence infrastructure, through automation, custom engineering, expert-trained agents, and team adoption. A scroll cue reads Scroll to dig with a thin vertical line that traces downward. A foot row holds a text link reading Here is how we can help and a primary action; foot links rise 30px over 600ms. Ambient hairline traces cross the hero and later sections: thin lines whose dash offset animates linearly over long durations detailed in the motion table. The video must pause when off-screen and must never carry audio.

## §4 Convictions

A pale or abyss section headed Built on convictions at 80px serif, with an intro sentence: Increase your speed to market and remove manual debt by turning business know-how into proprietary systems. An Explore our services action follows. Four conviction blocks follow in a two-by-two grid, each with a 35px serif title and 18px body: Own your intelligence, about rented software versus expertise as the lasting asset; Liberate individuals, about manual friction stalling teams; Encode know-how, about business logic outliving any single model; and Uncap growth, about operational friction limiting scale. Headings across the page use the line-split rise: lines start at 110 percent below their mask and rise over 800ms, staggered 100ms, expo.out, triggered when the heading top reaches 80 percent of the viewport height, playing once. Body blocks fade and rise 30px over 600ms.

## §5 Encode list and marquee

A horizontal marquee band carries five large serif words separated by amber markers: Know-how, Expertise, Business logic, Engineering, Automation. The marquee translates minus 100 percent on the x axis, repeats indefinitely, linear easing, with duration set by a speed variable; in the build use 24000ms per loop at desktop so movement stays geological and slow, and pause on hover or focus within. A scroll-linked variant scrubs the marquee container from start top bottom to end bottom top. Below the marquee, a heading reads Tailored intelligent systems with the strapline Strategy, workflow automation, and change management, and an Encode your know-how action. Decorative assets in this and other sections parallax vertically by a per-element speed value defaulting to 100px, with optional rotation, linear easing, scrubbed across their section.

## §6 Services

Three service rows, each with a numbered eyebrow, a 35px serif title, and a paragraph: Audit and blueprint, mapping how the business actually works and designing the architecture that encodes it; Custom engineering, building agents, workflows, and backends owned by the company; and Change management, embedding new workflows into daily reality. Rows are separated by hairlines in #c8c8c8 at low opacity on dark, or #e2e2e2 on pale. A slider variant of this content uses a free-mode horizontal swiper with auto slide width, ten additional loop slides, centred active slide, and finger following; if a slider is built, use Swiper as measured or the free alternative of CSS scroll-snap with the same slide widths. Row titles use the line-split rise; paragraphs fade up.

## §7 Strata and expertise

A section headed Reshaping every strata at 80px serif explains, in fictional copy, that the studio dissolves silos and restores flow across the organisation, with a Learn more about our expertise action measured at 281px by 41px. A layered strata graphic placeholder shows stacked horizontal bands in abyss, slate, amber, and paper tones, each band labelled as a placeholder layer, parallaxing at slightly different speeds. Then Core expertise introduces six items in a grid, each a 35px serif title with one sentence: Revenue operations, Knowledge systems, Professional services, Product design, Operational excellence, and a closing statement about scaling senior practitioners' know-how into an institutional asset. Items enter with the heading rise and a 100ms stagger.

## §8 Stack, security, and closing form

A section headed Robust stack and security lists four assurances as checkmarked rows: Custom intelligent infrastructure; Intelligent workflow orchestration; Human-in-the-loop validation; and Sovereign and regulation-compliant by design. The closing section returns to abyss with the 80px serif headline Secure your sovereignty. Let us architect your intelligence, and a paragraph describing a discreet team working beneath the surface on building and execution. The contact form follows with fields First name, Last name, Email, Company, How can we help, and a Horizon radio group: Immediate shift under one month; Next quarter one to three months; Strategic roadmap six months and beyond. A consent line references processing of personal data. The submit button is paper-filled, 194px by 51px, 8px radius, reading Submit your project. On submit, the form container crossfades opacity over 400ms ease to a success message reading Thanks for submitting the form; that 400ms opacity transition is CDP-rendered. Inputs are transparent with hairline underlines, paper text, 19px sans, 8px radius where boxed, and amber focus outlines. Error states use #ea384c text on a #ffdede wash.

## §9 Footer

A quiet footer on the deepest indigo #040613 holds the fictional wordmark, a copyright line with a dynamic year, and three text links: Legal notice, Cookie policy, and Privacy policy. Meta text is 14px slate #aaadb0. No social icons, no newsletter field, and no language switcher belong here.

## §8A Motion Table

Capture summary: headless CDP capture at 1920px by 1000px with load wait, settle, ten scroll steps, and a bottom wait recorded 13 genuine animation events: eleven ambient line-trace CSS animations and one 400ms form opacity transition, plus one zero-duration trace registration. The main choreography library animates with requestAnimationFrame, so its tweens do not appear as Web Animations events; those rows are JS-measured from exact inline literals and are no less precise for it. Loader motion is tabled for faithful reproduction but excluded from the genuine-event count. No consent, spinner, skeleton, player, or challenge artefacts were present. Reduced-motion fallback for every row: final state immediately, no loader, no traces, no marquee, poster instead of video motion. Library for choreography rows: GSAP with ScrollTrigger and SplitText as measured, smooth scroll by Lenis; free alternatives are GSAP core alone, which is free, with a hand-rolled line splitter, or the Web Animations API plus IntersectionObserver. Scroll behaviour: heading rises play once at top 80 percent; parallax and marquee scrub rows are scrubbed; everything else plays once on enter.

| # | Trigger | Element | From to | Duration / delay / stagger | Easing declared and rendered | Scroll | Library and free alternative | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | First load | Loader logo fill | clip-path inset fully clipped to inset 0 percent all sides | 1800ms, timeline delay 150ms | power1.inOut declared; not WAAPI-rendered | None | GSAP; free alternative CSS clip-path transition 1800ms ease-in-out | JS |
| 2 | Loader complete | Loader panel | Opacity 1 to 0, scale 1 to 0.92, then display none | 500ms, starts 200ms after fill | power2.inOut declared | None | GSAP; free alternative WAAPI | JS |
| 3 | Load after loader | Header wordmark | translateY minus 30px, opacity 0 to rest | 600ms | expo.out timeline default, declared duration 1600ms overridden to 600ms | None | GSAP; free alternative WAAPI | JS |
| 4 | Load after loader | Header navigation items | translateY minus 30px, opacity 0 to rest | 600ms, stagger 40ms, offset 50ms | expo.out declared | None | GSAP; free alternative WAAPI with stagger delays | JS |
| 5 | Load after loader | Hero headline lines | translateY 80px, opacity 0 to rest | 2000ms, stagger 200ms, offset 150ms | expo.out declared | None | GSAP SplitText; free alternative hand-split spans plus WAAPI | JS |
| 6 | Load after loader | Hero background video layer | Scale 1.08, opacity 0 to scale 1, opacity 1 | 1800ms | expo.out declared | None | GSAP; free alternative CSS transform transition | JS |
| 7 | Load after loader | Hero foot split lines | translateY 110 percent to 0 inside masks | 900ms, stagger 100ms, offset 200ms | expo.out declared | None | GSAP SplitText; free alternative masked spans | JS |
| 8 | Load after loader | Hero foot link and primary action | translateY 30px, opacity 0 to rest | 600ms each, offsets 50ms and 200ms | expo.out declared | None | GSAP; free alternative WAAPI | JS |
| 9 | Scroll into view | Section headings, line split | translateY 110 percent to 0 per line | 800ms, stagger 100ms, trigger top 80 percent, once | expo.out declared | Once on enter | GSAP ScrollTrigger plus SplitText; free alternative IntersectionObserver plus WAAPI | JS |
| 10 | Ambient | Hairline traces across sections | Stroke dash offset travelling along path, linear | Durations 6500ms, 7000ms, 8000ms, 8500ms, 9000ms, 9500ms, 10000ms, 10500ms, 11000ms, 12000ms with delays 0ms to 10000ms as captured | Linear declared and rendered | Ambient loop | CSS keyframes traceMove; free alternative is the same CSS | CDP and CSS |
| 11 | Scroll scrub | Parallax decorative assets | translateY by per-element speed, default 100px, optional rotation | Scrubbed across parent section | Ease none, linear | Scrub | GSAP ScrollTrigger; free alternative scroll listener with transform | JS |
| 12 | Ambient and scroll | Marquee band | translateX 0 to minus 100 percent, repeat indefinitely; container scrubbed top bottom to bottom top | Loop duration from speed variable; build at 24000ms | Linear declared | Loop plus scrub | GSAP; free alternative CSS keyframes translateX | JS |
| 13 | Form ready or submit | Contact form container | Opacity crossfade to ready or success state | 400ms, no delay | Ease declared and rendered | None | CSS transition opacity 400ms ease; free alternative is the same CSS | CDP and CSS |
| 14 | Hover | Text actions and links | Colour shift paper to amber, underline sweep | 300ms background and colour; 200ms general; 100ms for compact links | Ease declared in stylesheet | None | CSS transitions; free alternative is the same CSS | CSS |
| 15 | Menu or dropdown toggle | Navigation panels | Height and opacity open or close | 400ms open, 400ms close, from measured custom properties | Ease; transform variant cubic-bezier(0.625, 0.05, 0, 1) over 500ms to 525ms for sliding panels | None | CSS transitions; free alternative WAAPI | CSS |
| 16 | Scroll into view | Fade-up blocks | Opacity 0 and translateY about 24px to rest | 500ms, forwards fill | Ease declared, keyframes fadeInUp | Once on enter | CSS keyframes; free alternative WAAPI | CSS |
| 17 | Drag | Services slider | Free-mode horizontal slide, centred active slide | Finger-followed, momentum | Library default | None | Swiper as measured; free alternative CSS scroll-snap | JS |

Additional CSS-measured values for fidelity: general transitions of all 200ms and all 300ms, opacity 100ms, opacity 200ms, opacity 400ms, background-colour and colour 100ms, and a margin-left slide of 500ms with cubic-bezier(0.637, 0.153, 0.164, 0.931). A spin keyframe runs 800ms linear infinite and belongs to a small loading indicator; reproduce it only inside the form submit pending state, never as page decoration. The stylesheet declares ten transitions and two animations in the main file, plus six transitions and one animation inline; counts exclude framework defaults that never render. Rows 14 to 17 were not triggered during capture and are labelled CSS or JS accordingly.

## Responsive

At 1920px the hero headline is 203.904px, section headlines 80px, list titles about 35px, header 96px tall. Below 991px section headlines step to about 56px, grids collapse from two columns to one, and the strata graphic moves beneath its text. Below 767px the hero headline follows its fluid clamp through about 64px, navigation compresses, form fields stack full width, and the marquee words shrink to about 40px. Below 479px, and confirmed at 390px by 844px in CDP capture, the hero headline renders 41.418px, scroll width equals inner width with no horizontal overflow, and the mobile page height is roughly six thousand pixels. Side padding is 20px at phone widths. The hero video placeholder keeps full-viewport height with the headline anchored low. Tap targets are at least 44px. Ambient traces thin out on phone so text contrast never suffers.

## What does not exist

There is no pricing, no client logo wall, no testimonial section, no blog, no careers list, no chat widget, no cookie banner in the captured page, and no second language version in this build. There is no light-mode toggle; pale sections are part of the single dark design. The agents link leads nowhere yet and carries its Soon chip. Do not invent any of these.

## Build

Build as a single static page with semantic landmarks and real text for every headline, including split lines, which must remain readable by assistive technology as whole sentences. Implement choreography with GSAP, ScrollTrigger, and a line splitter, smooth scrolling with Lenis driven by the GSAP ticker, and the slider with Swiper or scroll-snap. If building without libraries, use IntersectionObserver plus the Web Animations API with expo-out approximated by cubic-bezier(0.16, 1, 0.3, 1) and keep every duration, delay, and stagger from the table. The hero video is a labelled placeholder panel with a poster frame, muted, looping, inline, pausing off-screen and under reduced motion. The form validates locally and shows the success state with the 400ms opacity crossfade; it sends nothing. Fonts load from a free source with font-display swap: a light editorial serif and a light grotesque. No external media asset may be requested.

## Verify

Check at 1920px, 1280px, 991px, 767px, and 390px widths: hero headline 203.904px at desktop and 41.418px at 390px, section headlines 80px, header 96px, abyss field #060819 and amber #ebb945 exact, no horizontal scrollbar at 390px. Replay load and confirm loader fill 1800ms, loader exit 500ms, header items stagger 40ms, hero lines rise 80px over 2000ms with 200ms stagger, and background settles from scale 1.08 over 1800ms. Scroll and confirm heading lines rise from 110 percent over 800ms at top 80 percent once, traces travel linearly at their long durations, marquee loops without a jump, and parallax scrubs smoothly. Submit the form empty and complete, confirming error styling and the 400ms success crossfade. Enable reduced motion and confirm no loader, traces, marquee, or parallax, with all content present. Disable JavaScript and confirm the full page reads in order with the poster frame shown.
