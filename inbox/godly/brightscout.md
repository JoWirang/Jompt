---
title: Vale Vector B2B Studio
sourceUrl: https://www.brightscout.com
siteType: Agency & Studio
author: tole
tags: agency, b2b, branding, marquee, dark
---
# Vale Vector — B2B Brand and Product Studio Homepage

## Role
You are a senior front-end developer and motion designer recreating a bold B2B technology branding-and-product agency homepage. You care about oversized grotesque headlines, a near-black sticky hero, a pill-shaped showreel bar, endlessly repeating section-title marquees, large case-study cards, an outcomes ledger, an accordion of common questions, and a grey footer crowned by a giant chrome-effect wordmark. Build exactly what this specification describes and nothing extra.

## Goal
Produce one responsive homepage for a fictional agency called Vale Vector. Top to bottom it must read as: a floating header with a wordmark, a "Get in touch" pill, and a menu button that opens a white card menu with four counted, expandable groups; a full-viewport near-black hero with a showreel pill, a huge three-part headline, and a supporting statement; a white introduction band with a manifesto paragraph and an outcomes link; a repeating "The work" marquee, a funding-and-growth statistic statement, and three large case cards; a pitch band inviting a discovery call; a repeating "Our Impact" marquee with four outcome rows and one latest-achievement story; a repeating "Common Questions" marquee with a friendly prompt and eight accordion questions; a closing pitch with a "Let's talk" action and an email field for a PDF audit; and a mid-grey footer with newsletter signup, a hello email, four link columns, social links, a giant wordmark, and legal small print. Every brand, client, person, statistic, and sentence below is fictional and must be used as written or kept equally fictional.

## Rules
- Use only the fictional names, copy, statistics, and contact details in this specification. Do not import real company, client, product, or person names from anywhere.
- Every email address and every external-looking link must use a `.example` domain, for example `hello@vale-vector.example` and `https://vale-vector.example/work`. Never use a real domain for a fictional link.
- Media is represented by clearly labelled placeholder boxes with a short caption inside each box, for example `[Placeholder: showreel still — dashboard interface tiles sliding over a dark backdrop]`. Do not hotlink photographs or video, do not invent image URLs, and do not leave empty grey rectangles without labels.
- Do not add a cookie banner, consent bar, privacy pop-up, chat widget, pricing table, testimonial carousel, client logo wall, blog feed, or account dashboard. The only forms are the PDF-audit email field and the newsletter email field described below.
- Buttons are fully rounded pills with a thin border, roughly 46px minimum height, and a small gap before any arrow glyph. Cards and the menu card use a modest 8px corner radius; bands themselves have square corners.
- Motion must follow the motion table in section 8A exactly. Where a duration is given in milliseconds, use that duration. Where the table says "not recorded", do not invent a number; use a plain instant state change or the closest already-specified timing and say so in a code comment.
- Respect `prefers-reduced-motion`: stop the marquees and showreel placeholder movement, make headline line reveals and accordion changes instant or near-instant, and keep every link, question, and form reachable.
- The page must work with a keyboard: a skip link, header controls, menu groups and sublinks, showreel controls, case cards, accordion questions, email fields, and footer links are all focusable in a logical order with a visible focus outline. Accordion questions and menu groups expose their expanded state.
- Keep copy punchy. Headlines are short, case descriptions are a single line of service tags, outcome rows are one sentence each, and answers are two to four sentences. Do not pad with invented awards lists or extra statistics.

# Replica Specification

## §1 Palette and type
Use at most these seven measured colours, and no other hex values anywhere in the build:

- Eerie near-black `#161616` — the hero background, primary text on light bands, primary button fill, and the footer text colour.
- Cultured off-white `#f1f1f1` — primary text on the near-black hero and quiet light surfaces.
- Pure white `#ffffff` — the introduction band background, the menu card, the showreel pill, and pill borders on dark surfaces.
- Electric mint `#a6ffda` — the signature accent: highlighted words in scroll-scrubbed statements, small markers, and focus detail. Never a large background.
- Spanish grey `#939393` — secondary text, menu sublinks, and the footer background band.
- Neutral grey `#545454` — borders, dividers, and subdued labels on light bands.
- Pale grey `#e5e5e5` — hairline separators, placeholder backing tones, and quiet separation between light sections.

Do not introduce blues, purples, oranges, or additional greens as hex values. Colour in case imagery is described in placeholder captions in words; if a placeholder needs a tint, reuse one of the seven colours at reduced opacity or describe the tint in words without adding a new hex value.

Typography is by character, not by proprietary name. Headlines use a tight, slightly quirky grotesque sans with flat terminals, regular weight, and very tight leading; body copy uses a clean neutral grotesque sans. The hero headline is enormous, roughly 180px at desktop width before responsive scaling, line height 1.0, split across lines as "Brand, website, and product for" followed by "B2B tech companies." Section marquee titles sit near 80px with line height 1.1. Large statement text sits near 60px, secondary headings near 56px, small headings near 40px, and large paragraph text near 30px with line height 1.3. Body copy is 16px with line height 1.4; medium text is 18px; small text is 14px with line height 1.5. Menu group labels are large grotesque with a small parenthesised count beside them, while sublinks are plain 16px grey. Buttons are 16px neutral grotesque, sentence case, single line. Footer column headings are quiet labels and footer links are 16px. The giant footer wordmark spans nearly the full container width in the headline grotesque with a chrome-like gradient treatment described in words, not extra hex values.

Layout rhythm: content sits in a wide container with about 36px of side padding at desktop width. The hero is sticky at the top and exactly one viewport tall, so later bands slide over it. The introduction band begins with about 140px of top padding. The work section carries about 200px of bottom padding, and the questions section about 140px. Marquee titles repeat four times in a row and overflow the viewport edges. Bands stack flush: near-black hero, white introduction, light work and impact sections, light questions, then the Spanish-grey footer.

## §2 Header and card menu
A floating header sits over the hero. On the left is the fictional wordmark "Vale Vector" as text or a labelled placeholder, linking to `https://vale-vector.example/`. On the right sit a pill button reading "Get in touch", linking to `https://vale-vector.example/contact`, and a round menu button with two thin horizontal dashes and the accessible label "Open menu". The header itself has no solid band behind it; its controls are white pills with thin borders so they read against the near-black hero.

Activating the menu button opens a white card menu anchored to the top right, about 430px wide at desktop width, with an 8px corner radius, internal padding of roughly 66px at the top and 20px on the other sides, and its own vertical scrolling when the viewport is short. The page behind it keeps scrolling; the card is not a full-screen overlay. Inside, a vertical list holds four expandable groups, each a large label with a parenthesised count and a small chevron or plus icon, followed by a final plain link:

1. "Work" — a direct link to `https://vale-vector.example/work`, no count.
2. "Services (04)" — Branding, Websites, Applications, Growth.
3. "Outcomes (03)" — Brand Perception, Pipeline Growth, Product Retention.
4. "Studio (06)" — About us, Why us, How we work, Careers, Blogs, FAQ.
5. "Industries (11)" — AI / Machine Learning, Developer Tools, Healthcare, Defense, Marketing & Ad Tech, Professional Services, Cybersecurity, Data & Analytics, Fintech, IoT/Hardware/Robotics, Logistics.
6. "Get in touch" — a final link to `https://vale-vector.example/contact`.

Group labels sit in white pills with thin borders at rest and invert on hover using the timing in the motion table. Expanding a group reveals its sublinks in Spanish grey 16px text, each linking to a matching fictional address such as `https://vale-vector.example/services/branding`. Only the expanded group's sublinks are keyboard-focusable. Escape or the menu button closes the card and returns focus to the menu button. A "Skip to main content" link is the first focusable element, visually hidden until focused.

## §3 Sticky hero and showreel
The hero fills the viewport height, is sticky at the top, and has the eerie near-black background with cultured off-white text. Near the top centre sits a white pill showreel bar, at most about 624px wide and 66px tall, fully rounded, containing the label "Watch our showreel", a duration reading "0:59", and a small dark circular play glyph at the right end. Behind or beneath the headline is a labelled placeholder for moving showreel imagery: `[Placeholder: showreel montage — brand marks, website screens, and product interfaces cutting over a dark backdrop]`.

The headline reads "Brand, website, and product for B2B tech companies." in the enormous grotesque, revealed line by line or character by character on load as specified in the motion table. Beneath it, a supporting statement near 30px reads: "Stronger brand perception, more pipeline and conversion, and a better product experience. One team, start to finish." A smaller paragraph follows: "Vale Vector combines strategy, design, engineering, and AI-powered workflows to help you launch faster, communicate clearer, and convert more confidently."

Activating the showreel bar opens a video player layer with a labelled placeholder panel `[Placeholder: showreel video frame]`, play and pause controls, a sound toggle, a progress track with elapsed and remaining time, and a close control. It must not load a real video file; a slow placeholder pan is acceptable only within the motion table, and reduced-motion users get a still frame. Escape closes the player and returns focus to the showreel bar. As the visitor scrolls, the white introduction band slides up over the sticky hero.

## §4 Introduction manifesto
The introduction band is white with near-black text and generous top padding. It holds two large statement paragraphs in the headline grotesque: "At Vale Vector, we build B2B brands, websites, and apps that make our clients feel like they can take on the world." and "The result is a business that stands taller, moves faster, and wins more often." As these statements scroll through the viewport, their words scrub from a faded tone to full strength, with selected words settling in electric mint on dark contexts or full near-black on this white band, following the scrubbed timing in the motion table; the text must be fully readable with scripting disabled or reduced motion requested.

Beneath the statements sits a pill outline button reading "Explore client outcomes", linking to `https://vale-vector.example/outcomes`. There is no image, logo row, or statistic in this band; the typography carries it.

## §5 The work — marquee, statistic, and cases
A marquee band repeats the words "The work" four times in the 80px grotesque, scrolling horizontally in a seamless loop and overflowing both viewport edges. Scrolling the page may speed, slow, or reverse the marquee as specified in the motion table; hovering pauses it where a fine pointer is available. Under reduced motion the marquee is static with one fully readable "The work" title.

Below the marquee, a large statistic statement reads: "With over $2.1B achieved, we have accelerated growth for 240+ B2B tech companies around the globe, securing more than $800M+ in funding and $600M+ in acquisitions." Words scrub to full strength on scroll as in the introduction.

Then three large case cards stack or grid with generous gaps. Each card is a link with a big labelled image placeholder, a client name in the grotesque, and a single line of service tags in grey:

1. "Northwind AI" — "Web Design / Motion Design / Visual Design" — `[Placeholder: AI platform brand film stills and website screens in violet and white]` — `https://vale-vector.example/work/northwind-ai`.
2. "Signalforge" — "Branding / UI Design / UX Design / Website / Support" — `[Placeholder: observability dashboards and a refreshed identity system in green and black]` — `https://vale-vector.example/work/signalforge`.
3. "Querylake" — "Brand Identity / Brand Strategy / Brand Messaging / UI Design / Development" — `[Placeholder: data-engine website and product screens in deep blue and coral]` — `https://vale-vector.example/work/querylake`.

Hovering a card may emphasise its placeholder imagery with the short filter or transform timing in the motion table; the name and tags never change. Thin rules above each card draw in from zero to full width on scroll as specified in the motion table.

## §6 Pitch band
A short pitch band follows the cases. A large statement reads: "Stand out in the world of B2B tech, and give your next sales conversation a stronger story." Beneath it, a dark pill button reads "Book a discovery call" and links to `https://vale-vector.example/contact`. Nothing else belongs in this band: no form, no calendar embed, no portrait.

## §7 Our Impact — outcomes and latest achievement
A second marquee repeats "Our Impact" four times with the same behaviour as the work marquee. A small label reads "Outcomes we have delivered for our clients". Four outcome rows follow, each a single large sentence separated by hairline rules, fading and rising into place on scroll:

1. "Drove brand, web, and activation for Vectorbase, leading to a $120M acquisition by Northgate."
2. "Supported Evaloop's growth, resulting in $74M funding."
3. "Built Aegis Cloud's product, driving $95M in funding success."
4. "Transformed Ledgerline, leading to $14.6M funding."

Below the rows, a "Latest Achievements" block presents one story: the heading "Clearpath acquired by Orbit Health for $110M", a paragraph reading "Orbit Health's acquisition of Clearpath marks a pivotal milestone, and we are thrilled to have played a role in this success. Over the past year, our team of designers, developers, and strategists collaborated closely with theirs to sharpen the brand and product story.", a labelled placeholder `[Placeholder: acquisition announcement artwork with both fictional wordmarks]`, and a "Read more" pill linking to `https://vale-vector.example/stories/clearpath-acquisition`.

## §8 Common Questions — accordion
A third marquee repeats "Common Questions" four times. Beside or above the accordion, a friendly prompt reads "Hey there!" followed by "Looks like you still have some questions. Go ahead, quench your curiosity." Eight accordion items follow, each a question heading near 40px with a plus or chevron icon, a hairline rule above, and an answer panel that expands with the height timing in the motion table. Only the open answer is exposed to keyboard and assistive technology; questions are real buttons with expanded state.

1. "Does my company need a rebrand or just a new website?" — "If buyers struggle to understand what the company does or why it matters, start with the brand and messaging. If the story is clear but the website makes it hard to find information or get in touch, a redesign may be enough."
2. "Can a new website help my company appear in Google and AI search?" — "Yes, if it makes the company's expertise and services easier to understand and its pages easier to find and read. Clear content and sound website structure can improve visibility, but a redesign cannot guarantee rankings."
3. "Can a website redesign bring in more qualified leads?" — "It can help when the current website fails to explain the offer to the right buyers or makes contacting the company difficult. Compare qualified inquiries before and after launch, alongside traffic and conversion quality."
4. "How much does a rebrand cost for a B2B tech company?" — "Vale Vector projects start at $30K. The cost depends on the company's size and what the project includes, from positioning and messaging to visual identity and rollout."
5. "How long does a B2B rebrand take?" — "A Vale Vector brand project typically takes 6 weeks to 6 months. Small companies usually take 6 to 12 weeks, medium-sized companies 12 to 16 weeks, and large companies 4 to 6 months."
6. "How long does a B2B website redesign take?" — "A Vale Vector website typically takes 8 to 12 weeks for small companies, 12 to 16 weeks for medium-sized companies, and 4 to 6 months for large companies. Content, integrations, and approvals shape the final schedule."
7. "How do I choose a branding agency for a B2B tech company?" — "Look for work with companies whose products and buyers are as complex as yours. Ask who will lead the project, how decisions are made, and what happens when the scope changes. Client reviews can help, but relevant outcomes matter more."
8. "What happens after I contact Vale Vector about a project?" — "Vale Vector starts with a discovery call about the company, the problem, and what needs to change. It usually sends an alignment brief within 2 to 3 business days, though complex projects can take up to two weeks."

## §8A Motion Table
Evidence priority for every row is rendered capture first, then measured stylesheet values, then script literals, then live impression. Durations below are only those actually measured or read as literals; anything not observed is marked "not recorded" and must not be given an invented number. Rendered CDP capture at 1440x900 and 390x844 confirmed the rows marked "CDP capture" below; the remaining timed rows rest on a measured stylesheet value or a script literal, because script-driven scroll animation does not surface as a CDP animation event.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load | Headline lines | Rise from below a mask into place, staggered | 1250ms | power2.out | Script literal |
| Page load | Headline characters | Rise from below a mask into place, staggered across the line | 1250ms | power2.out | Script literal |
| Scroll into view | Section children | Fade in while rising about 24px, staggered | 750ms | power4.out | Script literal |
| Scroll through viewport | Statement words | Scrub from faded tone to full strength word by word | 800ms per word, scrubbed | power1.out | Script literal |
| Continuous | Marquee titles | Seamless horizontal loop, speed tied to panel width | not recorded | none (linear) | Script literal; duration computed from width |
| Page scroll | Marquee titles | Time scale speeds, slows, or reverses with scroll velocity | 500ms to settle | not recorded | Script literal |
| Hover, fine pointer | Marquee titles | Ease to a pause, then ease back to speed on leave | 500ms | not recorded | Script literal |
| Scroll into view | Card top rules | Width draws from 0% to 100%, staggered | 1000ms | power2.out | Script literal |
| Menu open | Menu card | Card position properties settle into place, the second after a 350ms delay | 500ms (second property delayed 350ms) | cubic-bezier(0.76, 0, 0.24, 1) | CDP capture, both viewports |
| Menu open | Menu card | Card opacity fades in | 250ms | ease-out | CDP capture, both viewports |
| Menu open | Menu list | List opacity and filter settle after a 600ms delay | 500ms, 600ms delay | ease-out | CDP capture, both viewports |
| Menu open or close | Menu button | Button background shifts; its two dashes shift colour and transform | 400ms background and dash transform; 300ms dash colour | ease | CDP capture, both viewports |
| Menu close | Menu card | Card closes; closing settles over the stated span | 500ms close | not recorded | Script literal |
| Hover or focus | Menu group pill | Colour, background, and border invert | 280ms | not recorded | Measured stylesheet transition |
| Hover | Menu sublink | Colour deepens from grey | 300ms | not recorded | Measured stylesheet transition |
| Hover or focus | Primary pill button | Background, colour, and all four border colours shift | 280ms | ease | CDP capture, both viewports |
| Hover | General links and cards | Colour or filter emphasis | 280ms to 400ms | not recorded | Measured stylesheet transition |
| Hover | Footer links and footer email link | Colour deepens | 300ms | ease | CDP capture, both viewports |
| Hover | Footer contact block | Filter emphasis | 350ms | ease | CDP capture, both viewports |
| Hover, small viewport | Header wordmark link | Colour shifts | 300ms | ease-in-out | CDP capture, mobile viewport |
| Continuous | Repeating strip list, where built | Horizontal translate loop; do not add a logo wall for this row alone | 60000ms, infinite | linear | CDP capture, both viewports |
| Accordion toggle | Answer panel | Height expands or collapses | 800ms | cubic-bezier(0.165, 0.84, 0.44, 1) | Measured stylesheet transition |
| Page transition out | Loader panel | Rises to cover the viewport | 750ms | power2.out | Script literal; exclude from page design except as a transition state |
| Page load | Loader logo marks | Rise in, then rise away after a short delay | 350ms each way, 200ms delay | power2.out | Script literal; exclude from page design except as a loading state |
| Any | Loading spinner | Gentle rotation while content loads | 800ms | linear, infinite | Measured stylesheet animation; exclude from page design except as a loading state |
| Showreel open | Player layer | Appear with controls focused | not recorded | not recorded | Not measured as a single value |
| Reduced motion preference | Marquees and reveals | Movement disabled, content static | not recorded | not recorded | Required behaviour for this recreation |

Do not add parallax beyond the sticky-hero overlap, scroll-jacking, hover zoom beyond the short measured emphasis above, or page-transition effects beyond the loader states noted. Smooth scrolling may be used only if it never blocks keyboard or reduced-motion users. If an interaction is not listed here, its timing is not recorded.

## §9 Closing pitch and PDF audit
After the questions, a closing pitch band repeats the invitation in a large statement: "Ready to take your ideas to the next level? We are here to make it happen. Drop us a line, share your vision with us and let's get started." A dark pill button reads "Let's talk" and links to `https://vale-vector.example/contact`. Beside it, an email capture offers a PDF audit: an email input with the placeholder "Work email" and a pill submit button reading "Get the PDF". Submitting a valid address shows "Audit PDF downloaded"; an invalid address shows "Please enter a valid email"; a failure shows "Something went wrong while submitting the form. Try again!" The form must not send data anywhere real.

## §10 Footer
The footer band is Spanish grey with near-black text. Its upper area holds a newsletter block headed "Subscribe to our Newsletter" with an email input placeholder "Your Email" and a pill submit; success reads "You're now subscribed!" and failure reads "Something went wrong. Try again!" A "Say Hello to us" block shows the email `hello@vale-vector.example` as a mail link, and the PDF-audit email capture appears once more with the same placeholder, button, and messages as the closing pitch.

Four link columns follow, each headed by a quiet label. "Services": Branding, Websites, Applications, Growth. "Outcomes": Brand Perception, Pipeline Growth, Product Retention. "Studio": Work, About us, How we work, Blogs, Careers, FAQ. "Industries": AI / Machine Learning, Cybersecurity, Developer Tools, Data & Analytics, Healthcare, Fintech, Defense, IoT / Hardware / Robotics, Marketing & Ad Tech, Logistics, Professional Services. Every link points to a matching fictional address under `https://vale-vector.example/`, for example `https://vale-vector.example/services/branding` and `https://vale-vector.example/industries/fintech`.

A "Follow us on" row offers labelled icon links for X, Behance, LinkedIn, and Instagram, each pointing to a fictional address such as `https://vale-vector.example/social/instagram`, with screen-reader labels in the form "Go to our Instagram page". Beneath everything, the giant wordmark "Vale Vector" spans the container width as a labelled placeholder `[Placeholder: giant chrome-effect Vale Vector wordmark]` or as styled text with a chrome-like gradient described in words. The bottom line reads "© 2027 Vale Vector." followed by "Terms & Conditions", "Privacy policy", and "Sitemap" links under `https://vale-vector.example/`.

## Responsive
At desktop width the hero headline sits near 180px, marquee titles near 80px, the menu card is about 430px wide anchored top right, case cards are large, outcome rows are single wide sentences, and the footer uses four columns. Measured breakpoints sit near 991px, 767px, and 479px, with a wide-screen adjustment near 1920px. At tablet width the headline and marquee type scale down, side padding tightens, and footer columns wrap two across. At small widths the header keeps the wordmark, "Get in touch" pill, and menu button; the menu card spans nearly the full width; the showreel pill stretches edge to edge with its label and duration still readable; headline type falls to a size where "B2B tech companies." still fits without horizontal scrolling; case cards stack; outcome sentences wrap; accordion questions drop toward 28px; email inputs and submit pills stack full width; and the footer columns stack with the giant wordmark still spanning the width. The sticky hero and slide-over introduction still apply on mobile. These responsive statements rest on the measured breakpoint values in the stylesheet rather than on rendered captures at each width, so exact behaviour between breakpoints should be interpolated conservatively rather than invented as new layouts.

## What does not exist
There is no cookie or consent banner in this recreation, no chat widget, no pricing table, no testimonial carousel, no client logo wall, no statistics band beyond the single work statement, no blog index, no contact form with message fields, no map, no account dashboard, no search overlay, and no back-to-top button. There are no prices anywhere except the fictional starting figure inside one answer. The newsletter and PDF-audit captures are single email fields, not multi-field forms. If an element is not described in the sections above, do not add it.

## Build
Build one self-contained page with semantic landmarks: a header, a main region containing the hero, introduction, work, pitch, impact, questions, and closing pitch sections in order, and a footer. Use real buttons for the menu, menu groups, showreel controls, and accordion questions, and real links for navigation, cases, stories, and footer entries. Implement the sticky hero with the introduction sliding over it, the three marquees with scroll-aware speed and hover pause, line or character headline reveals, word-scrub statements, rule draw-ins, and the accordion, all honouring reduced-motion settings. Represent every photograph, video, icon, and the chrome wordmark as a labelled placeholder box or simple inline glyph with an accessible label; do not load external media, fonts, or scripts. Keep all fictional links on `.example` domains and all copy fictional as supplied. The page must remain fully readable with JavaScript disabled: the headline, statements, all three cases, all four outcomes, the achievement story, all eight questions with answers present in the document, both email captures, and the full footer must be in the initial document, with motion enhancing rather than gating content.

## Verify
Check that the header shows the wordmark, "Get in touch" pill, and menu button opening a white card with the four counted groups and eleven industry sublinks; that the hero is one viewport tall, sticky, near-black, with the showreel pill, 0:59 duration, enormous headline, and supporting statement; that the white introduction slides over it with both manifesto statements and the outcomes pill; that "The work", "Our Impact", and "Common Questions" marquees each repeat four times; that the statistic statement, three case cards with service tags, pitch band, four outcome rows, latest-achievement story, eight accordion questions with the supplied answers, closing pitch with "Let's talk" and the PDF-audit email field, and the Spanish-grey footer with newsletter, hello email, four columns, social row, giant wordmark, and legal line all appear in order. Confirm only the seven palette colours appear as hex values, every link and email uses a `.example` domain, no real brand, client, or product name appears anywhere, motion timings match section 8A with no invented durations, reduced-motion stops the marquees and reveals, keyboard focus is visible and logical throughout, and the layout stacks cleanly at mobile width without horizontal scrolling.
