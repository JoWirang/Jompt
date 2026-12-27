---
title: Northloop Client Workspace for Service Firms
sourceUrl: https://assembly.com
siteType: SaaS / Dashboard
author: tole
tags: crm, client-portal, ai-builder, saas, service-firms
---

# Northloop Client Workspace for Service Firms

## Role

You are a senior product designer and front-end engineer building a polished marketing homepage for a fictional software platform called Northloop. The page sells one unified workspace to service firms: a customer relationship manager for the internal team, a branded client portal for external clients, a library of ready-made workflow apps, and an AI-assisted builder for anything still missing. Treat every name, person, firm, statistic, quote, price cue, and product label in this specification as fictional placeholder content. Build the experience as a single responsive page with rich product mockups made from structured interface elements rather than screenshots.

## Goal

Create a confident, editorial, product-led landing page that moves a visitor from a bold promise to proof, then to an explanation of the platform, a guided app-building story, customer voices, a capability grid, a trust and security section, frequently asked questions, and a final free-start call to action. The visual rhythm should alternate between light warm-grey fields, near-black product panels, white cards, and soft green accents. The page must feel like a real operating system for client work: dense tables, kanban boards, chat panels, plan documents, status pills, avatars, and checklists should all be legible and carefully aligned.

## Rules

- Use only the fictional brand Northloop and fictional people, firms, projects, and statistics named in this prompt.
- Every email address and link target must use a `.example` domain, for example `hello@northloop.example` and `https://northloop.example/pricing`. Never use a real domain for a fictional link.
- Represent photography, logos, badges, and customer portraits as labelled placeholder boxes with a short caption inside, such as `[Photo: adviser at a desk]` or `[Logo: fictional firm]`. Do not hotlink external images.
- Build product mockups with real text, rows, cards, pills, and simple geometric shapes so the page remains crisp at every size.
- Do not include a cookie banner, consent dialog, chat widget, exit popup, or newsletter modal.
- Keep motion purposeful and respect reduced-motion preferences: when reduced motion is requested, remove looping, floating, shimmer, and scroll-reveal movement while keeping content visible.
- Buttons must have visible focus states, accordions must be keyboard operable, and text contrast must remain readable on both light and dark panels.
- Do not invent extra pages. Navigation items may point to in-page sections or `.example` destinations.

# Replica Specification

## §1 Palette and type

Use a restrained palette measured for this specification, limited to seven colours: ink `#111111` for primary text and dark panels, charcoal `#262626` for secondary dark surfaces, mist `#f2f2f2` for page and card backgrounds, white `#ffffff` for raised surfaces, stone `#b8b8b8` for hairlines and muted labels, deep green `#2f7d6c` for primary actions and success states, and pale lime `#d9ed92` for highlights, chart fills, and small celebratory accents. Derive tints only by transparency over these colours; do not introduce additional named hues. Status pills may reuse deep green, pale lime, charcoal, and stone with different opacity and text labels so meaning never depends on colour alone.

Typography should pair a clean geometric-humanist sans for headlines and interface text with a neutral text sans for body copy, a mono face for labels, counts, table metadata, and eyebrow text, and an occasional handwritten accent for tiny annotations beside mockups. Headlines are tight, large, and sentence-case with slightly negative letter spacing. Eyebrows are small uppercase mono labels. Body copy is calm and plain-spoken, never hype-heavy. Interface mockups use smaller type, tabular numbers, and generous row padding. Buttons are pill-shaped or softly rounded rectangles with clear verb labels.

Layout uses a wide centred container with generous side gutters on desktop, a sticky top bar, and section spacing that lets each product story breathe. Cards have soft corners, hairline borders, and very light shadows. Dark sections invert text to white and mist while keeping green and lime accents. A subtle dotted or ruled background may appear behind hero and builder mockups, but it must stay quieter than the content.

## Announcement bar and navigation

Begin with a slim dark announcement strip containing a short fictional launch note on the left or centre, for example “The winter launch is here — see what is new”, with a small arrow link to `https://northloop.example/whats-new`. Below it, place a sticky navigation bar on a translucent mist background with a hairline bottom border. On the left, show a simple geometric mark: a rounded square containing an upward loop or knot shape, followed by the wordmark “Northloop”. Centre or right-align the links Product, Templates, Customers, Security, Resources, and Pricing. On the far right place a quiet “Log in” link, an outlined “Book a demo” button, and a solid ink “Get started” button. On narrow screens collapse the centre links into a menu button that opens a full-width panel with the same links and actions stacked; the announcement strip may truncate to one line.

Dropdown behaviour for Product, Templates, and Resources is not required to be deep: a simple hover or focus panel with three fictional destinations each is enough, and it must close on Escape. Keep the bar compact so the hero headline remains the first dominant element.

## Hero: remarkable client experiences

The hero is a light mist field with a centred or left-weighted composition. Add a small mono eyebrow such as “CRM · Client portal · AI app builder”. The headline reads “Deliver remarkable client experiences” across two or three lines, with “remarkable” optionally underlined by a hand-drawn lime stroke or set beside a tiny handwritten note. Supporting copy explains, in fictional terms, that clients can onboard, sign, collaborate, and pay inside a branded portal while the team works from one CRM; the firm can start with ready-made apps and build the rest with AI. Provide two actions: a solid “Get started” button and an outlined “Book a demo” button, plus a quiet note “Free plan available · No card required”.

Beneath the copy, build a large layered product scene. The main panel is a white browser-like workspace window with a top chrome bar, traffic-light dots replaced by neutral circles, and a fictional address pill reading `portal.northloop.example`. Inside, show a split view: a left sidebar with Home, Messages, Files, Proposals, Contracts, Invoices, and Projects; a central client list; and a right detail card for a fictional client. Overlap smaller floating cards at the corners: a signed proposal card with a green check, a payment received card with a lime amount pill, a message thread snippet, and a small photo placeholder labelled `[Photo: client meeting at a bright desk]`. Add a soft green glow or dotted grid behind the window, never overpowering text.

Under the scene, add a proof strip with three fictional statistics separated by hairlines: “1,400+ businesses powered”, “11,000+ apps created”, and “$120M+ payments processed”. Use mono numerals and small muted labels. These numbers are fictional and must be presented as part of the invented brand story.

## Built for your work

Follow with a section headed by a mono eyebrow “Built for your work” and a headline “Set up for how your industry runs”. Present eight selectable industry chips or cards: Accounting, Marketing agencies, Consulting, Law firms, Real estate, Design studios, Startups, and Freelancers, plus a ninth “Small business” card if space allows. Selecting an industry updates a preview panel on the right with a fictional workflow summary, three checklist items, and a miniature mockup tailored to that trade. For accounting, show document collection and review status; for agencies, approvals and asset feedback; for law, intake and matter updates; for design studios, proofs and sign-off. Keep the interaction simple: one active card with a dark border and lime marker, others white. On mobile, stack the chips in a two-column grid above the preview.

Include small placeholder boxes for industry imagery, for example `[Image: tidy accounting desk]` or `[Image: studio pinboard]`, but keep the interface preview as the hero of the section.

## Unified platform

Next, a section with eyebrow “Unified platform”, headline “Everything your firm runs on, in one place”, and a paragraph explaining the four pillars. Lay out four large cards in a two-by-two grid on desktop and one column on mobile:

1. Foundation — “Built-in CRM and client portal”. Copy about contacts and companies in one CRM and clients messaging, sharing files, signing, and paying on a branded domain. Visual: a compact contacts table.
2. Ready-made apps — “30+ ready-made apps” rendered as fictional “Ready-made apps for every workflow” to avoid implying a real catalogue. Copy about intake, onboarding, proposals, payments, and project tracking that can be remixed. Visual: a grid of small app tiles with initials and labels.
3. App builder — “Build anything else with AI”. Copy about describing a need, approving a plan, and publishing into the workspace with sign-in, permissions, and branding handled. Visual: a chat prompt card with an approval button.
4. Security — “Enterprise-grade security”. Copy about sign-in, permissions, and data isolation as platform infrastructure, with sandboxed apps and fictional certification badges as labelled placeholders. Visual: a shield outline, lock rows, and badge placeholders.

Each card has a mono category label, a bold title, two lines of copy, and a mockup area with a mist background. Hover may lift the card slightly and sharpen its border; focus must show the same emphasis.

## CRM table showcase

Build a full-width dark or light showcase titled “Contacts and companies, without the spreadsheet sprawl”. Show a realistic CRM table inside a rounded white panel. Columns: Name, Company, Phone, Tags, Status, and Creation date. Rows use fictional people such as Maya Solace at Solace Studio, Owen Hart at Hartline Media, Priya Nair at Fernpeak Partners, Leo Brandt at Brandt Legal, Nadia Osei at Osei Advisory, and Kenji Mori at Mori Design. Emails use `.example` domains, phone numbers use clearly fictional 555 numbers, tags include Retainer, Project, and Invited, and statuses include Active and Invited with green or stone pills. Avatar circles show initials on charcoal, green, or lime backgrounds with readable text.

Add table chrome: tabs for Companies and Contacts, a search field with placeholder “Search contacts”, filter pills, and a “New contact” button. Row hover highlights the row in mist; the selected row shows a right-side detail drawer preview with notes, next step, and recent activity. On small screens, allow horizontal scrolling for the table while keeping the first column sticky, or transform rows into stacked cards with name, company, and status first.

## AI app builder story

This is the narrative centrepiece. Eyebrow “App builder”, headline “Go from idea to a working app in four steps”, and copy explaining describe, approve, publish, then refine by chat. Create a step rail with four numbered steps — Describe, Plan, Publish, Iterate — where the active step is dark with a lime number and completed steps show a check. The main stage changes per step, or, if implemented as a scroll story, each step panel appears in sequence with the rail sticky on desktop.

Step one, Describe: a chat composer containing the fictional prompt “Add a project tracker for each client.” with an “Auto” pill and an upward arrow send button. Step two, Plan: a document card titled “Project tracker — Draft” with Overview and Core flows sections, bullet points describing internal and client views, a Requirements list, an “Approve” button, and a “Type to revise plan” field. Step three, Publish: a kanban board inside a branded portal sidebar for fictional firm “Fernline Studio”, with columns Planning, Active, In review, and Done, counts beside each column, and project cards such as Patient Portal for Harbor Dental, Brand Refresh for Northwind Coffee, Catalog Launch for Cascade Outdoor, and Website Launch for Wave Studio, each with initials, progress fraction, and status. Step four, Iterate: a follow-up chat asking to add due dates and sort by soonest, an assistant reply confirming the change, and the board re-sorted with due-date pills.

Keep the builder stage on a charcoal panel with white cards so it contrasts with the light sections. Add a small progress line under the step rail that fills as steps advance. Auto-advance is optional; if used, pause on hover, focus, and reduced motion, and provide previous and next buttons.

## Customers

Section eyebrow “Customers”, headline “Firms running on Northloop”, and subcopy “Four firms, four kinds of work, one platform underneath all of it.” Present four testimonial cards in a horizontal row on desktop that becomes a swipeable or stacked list on mobile. Each card contains a portrait placeholder box, a fictional name and firm, and a short invented quote. Examples: “Client documents arrive earlier and cleaner than they ever did by email.” — Maya Solace, Solace Accounting. “We built internal tools in weeks that would have taken years to commission.” — Owen Hart, Hartline Media. “Clients finally have one calm place for messages, files, and invoices.” — Priya Nair, Fernpeak Law. “We stopped rebuilding portals from scratch for every new service.” — Leo Brandt, Brandt Advisory. Add previous and next arrow buttons that scroll the row, with disabled states at the ends. Do not use real logos; use text wordmarks in mono type.

## Platform capabilities

Headline “Everything you need to run your business” with copy contrasting back-office tools, client portals, and prototype builders, ending with the fictional claim that Northloop does all three. Below, a grid of nine capability tiles: Integrated CRM, Client portal, Ready-made apps, API and integrations, Workflow builder, Roles and permissions, Notification centre, Integrated payments, and Authentication. Each tile has a simple line icon drawn with CSS or inline SVG, a title, and one sentence. Tiles sit on white with hairline borders; on hover the icon chip fills lime and the tile border darkens. Arrange three columns on desktop, two on tablet, one on mobile.

## Security and trust

A dark charcoal section with eyebrow “Security”, headline “Client data your clients can trust you with”, and copy explaining that apps inherit platform security rather than reinventing it. Show four badge placeholder boxes labelled `[Badge: fictional security certification]`, `[Badge: health-data readiness]`, `[Badge: privacy framework]`, and `[Badge: consumer privacy]`, each with a short caption beneath. Add three trust rows with lock, key, and eye-off icons: “Sign-in handled by the platform”, “Roles separate team and client views”, and “Every app runs in its own sandbox”. Include a link “How Northloop keeps data safe” pointing to `https://northloop.example/security`. Keep claims generic and fictional; do not present the badges as real certifications.

## Frequently asked questions

Headline “Frequently asked questions”. Build an accordion with ten questions, each expanding to two short paragraphs or a paragraph plus a list. Questions: What can I actually build? Are there templates I can start from? How is Northloop different? Do I need to know how to code? Can my apps connect to tools I already use? Can I keep changing an app after it is live? What does it cost? Is my data secure? What is Northloop not good for? Who owns what I build? Answers must stay fictional and practical: client-facing and internal apps, templates that can be reshaped by chat, one system instead of stitched tools, no code required, integrations through authorised connections, ongoing edits by conversation, a free plan with paid upgrades, platform-level security, unsuitability for public marketing sites, and customer ownership of data and logic with no training on customer data.

Only one answer open at a time is preferred. The chevron rotates, the answer region animates height smoothly, and buttons expose expanded state to assistive technology. The first item may start open.

## Final call to action and footer

Close with a centred light panel or lime-tinted band: headline “Start free and stay free”, copy “Get started for free, with no credit card required. Upgrade only when you need more.”, and buttons “Get started” and “Book a demo”. Add a small row of reassurance items: “Free plan”, “No card required”, “Cancel anytime”.

The footer is dark ink with the Northloop mark, a short fictional tagline, and columns titled Product, Resources, Company, Compare, and Legal. Links are fictional `.example` destinations such as Templates, Security, Enterprise, Pricing, Blog, Guide, API reference, Community, Status, Customers, Careers, Brand, Trust centre, Terms, Privacy, and AI policy. Add a “Featured guides” mini-list with three fictional article titles. Social links are text labels — YouTube, X, LinkedIn, Instagram — pointing to `.example` addresses. End with a bottom row containing a fictional copyright line, “Made for service firms”, and contact email `hello@northloop.example`.

## §8A Motion Table

Evidence priority used for this specification: rendered capture first, then measured stylesheet values, then script literals, then visual impression. Anything not observed is marked not recorded; do not invent millisecond values beyond the measured rows below.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Navigation and footer links, hover | Colour change toward ink or white | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Industry and capability cards, hover | Border and background emphasis, slight lift | 200ms | ease | Measured stylesheet transition |
| Hero floating cards, idle | Gentle vertical float | not recorded | ease-in-out | Keyframe pattern observed; exact cycle not recorded |
| Product mockup rows, on reveal | Fade and rise into place | 450ms | ease-out | Measured card-row keyframe |
| Builder chat turns, on step change | Fade and rise with stagger | 600ms | ease-out | Measured chat-turn keyframe with delayed starts |
| Builder plan ring, on approval | Ring draw and soft breathe | 1000ms | ease-out | Measured ring keyframes |
| Digit counters in proof strip, on reveal | Rolling digit settle | 1500ms | cubic-bezier(0.16, 1, 0.3, 1) | Measured digit-roll keyframe |
| Progress bars in kanban cards, on reveal | Width grow from left | 1400ms | cubic-bezier(0.22, 1, 0.36, 1) | Measured grow keyframe |
| Accordion answer, open and close | Height expand with chevron rotation | 300ms | cubic-bezier(0, 0, 0.2, 1) | Rendered capture |
| Image and mockup zoom, hover | Slight scale increase | 500ms | ease-out | Measured transform transition |
| Skeleton or shimmer placeholder, loading | Sweeping highlight | not recorded | linear | Keyframe pattern observed; exact cycle not recorded |
| Caret in chat composer, idle | Blink | 1100ms | step-end | Measured caret keyframe |
| Page-level scroll reveal, generic | Opacity fade | 800ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture |
| Logo and media filter, hover or reveal | Filter and opacity settle | 450ms | cubic-bezier(0.22, 1, 0.36, 1) | Rendered capture |
| Announcement or logo marquee, idle on mobile | Continuous horizontal loop | 32000ms | linear | Rendered capture |
| Mobile menu open | Panel fade and slide | not recorded | ease-out | Not separately measured |
| Testimonial row arrows | Horizontal scroll | not recorded | ease | Native scroll behaviour; duration not recorded |

Implement reveals once per element, keep stagger subtle, and disable looping float, shimmer, caret blink, and auto-advance under reduced-motion settings.

## Responsive

Design desktop first at a wide viewport, then adapt. At tablet widths, the hero mockup floating cards tuck closer to the main window, four-pillar cards become two columns, capability tiles become two columns, and testimonial cards show two at a time. At mobile widths around 390px, navigation collapses to a menu button, hero headline stacks in three lines, actions become full-width, proof statistics stack with hairline dividers, industry chips form a two-column grid, CRM table scrolls horizontally or becomes stacked cards, builder step rail becomes a horizontal scroll row above the stage, kanban columns scroll horizontally with snap points, FAQ remains a single column, and footer columns stack two per row then one per row. Touch targets must be at least 44px tall. No horizontal page overflow is allowed outside intentional table and kanban scrollers. Capture evidence for this specification covers desktop and mobile viewports; intermediate tablet behaviour is inferred from the breakpoint structure and should be verified during build.

## What does not exist

There is no public marketing-site builder, no consumer marketplace, no real customer logo wall, no live chat widget, no cookie or consent banner, no pricing table on this homepage, no blog index, no sign-up form embedded in the page, and no real certification badge artwork. Product screens are illustrative mockups, not a working application: buttons other than navigation, industry selection, builder steps, testimonial arrows, and FAQ accordions do not need backend behaviour. Do not add testimonials beyond the four fictional cards, do not add a newsletter capture, and do not add dark-mode toggling.

## Build

Build as a single-page front-end with semantic landmarks: header, main, section elements with labelled headings, and footer. Use CSS custom properties for the seven palette colours, spacing scale, radii, and shadows. Componentise the navigation, hero scene, industry selector, pillar cards, CRM table, builder story, testimonial row, capability grid, security badges, accordion, call to action, and footer. Mockup data should live in small local arrays so rows, projects, and questions render consistently. Icons should be inline SVG with stroke styling, not emoji. Placeholder boxes need a dashed or hairline border, mist background, centred mono caption, and an aspect ratio that prevents layout shift. Ensure images are not required for the page to look complete.

## Verify

Check that the fictional brand appears consistently and no real brand, person, firm, domain, or quote remains. Confirm every link and email uses a `.example` domain. Count palette colours and confirm no more than the seven specified hex values are used. Test keyboard navigation through the menu, industry selector, builder steps, testimonial arrows, and accordion. Verify the page at desktop, tablet, and 390px mobile widths with no unintended horizontal overflow, readable table behaviour, and intact kanban scrolling. Enable reduced motion and confirm looping and reveal motion stop while all content remains visible. Finally, confirm the announcement bar, hero proof strip, four pillars, CRM table, four builder steps, four testimonials, nine capabilities, security section, ten FAQs, final call to action, and footer columns are all present.
