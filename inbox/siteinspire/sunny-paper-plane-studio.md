---
title: Sunny Paper Plane Studio
sourceUrl: https://www.littleyellowduck.co.uk/
siteType: Agency & Studio
author: tole
tags: creative-agency, dark, services, testimonial, newsletter
---

# Sunny Paper Plane Studio

## Role

You are a front-end developer building a single-page marketing homepage for a fictional independent creative agency. Build it as a polished, static, responsive page with semantic HTML, modern CSS, and a small amount of vanilla JavaScript for the mobile menu and the newsletter form feedback. Do not use a heavy framework, a CSS library, external fonts, external images, video embeds, analytics, or tracking scripts. Every visual asset is a labelled placeholder box drawn with CSS, so the finished page works offline and contains no borrowed artwork.

## Goal

Recreate the structure, rhythm, colour behaviour, typography character, and measured motion of a dark, plain-spoken agency homepage, while inventing all of the brand, people, copy, addresses, and contact details. The page should feel confident and uncluttered: a charcoal canvas, very large white headline type, one warm red accent line, a full-width film panel, three service columns, a single client quote, an oversized newsletter invitation, and a quiet legal footer. A visitor should understand in seconds that this is a small creative studio for organisations of any size, then be able to scan what it does and how to start a conversation.

## Rules

- Use only the fictional brand, people, copy, and details given in this specification. Do not introduce any real company, client, person, address, registration number, or domain.
- The only email address allowed is hello@sunnypaperplane.example, and every link must point to an in-page anchor or a .example address.
- Use no more than the seven measured hex colours listed in §1. Every other colour must be described in words and derived from those seven, for example by opacity.
- Set type in a humanist geometric sans-serif character: open apertures, even stroke weight, friendly but businesslike, with light, regular, medium, bold, and extra-bold weights available from the system stack. Do not name or load a proprietary typeface.
- Corners are square throughout. Buttons, inputs, panels, and the film placeholder have a border radius of zero. The only round shapes are small decorative marks you draw yourself.
- Media is always a labelled placeholder box with a short caption inside it, such as “Studio film — placeholder”. Never hotlink, embed, or imitate a real photograph, logo, or video.
- Do not add a cookie banner, consent dialog, preloader, spinner, skeleton screen, pop-up, chat widget, or exit overlay of any kind.
- Do not add sections that are not specified here: no portfolio grid, no pricing table, no team grid, no blog list, no statistics band, and no map.
- Motion must match §8A exactly. Where §8A says “not recorded”, add no animation at all for that behaviour.
- Respect prefers-reduced-motion by removing transitions while keeping every state change instant and usable.
- Keep the page fully usable with JavaScript disabled, except that the mobile menu may then fall back to a simple stacked list of links.

# Replica Specification

## §1 Palette and type

The page sits on a flat charcoal ground, #323232, from the very top of the header to the bottom of the footer. There is no gradient, texture, or photographic hero background. Primary text is white, #fff. The signature accent is a warm coral red, #eb4a4b, used for the first line of the hero headline, the short rule under section labels, service headings, the quote attribution name, the newsletter input text and placeholder, and the mobile menu panel background. Four secondary accents appear almost exclusively as the thick underline that grows beneath each navigation link, one colour per link: a clear cyan, #47c3d1; a soft violet, #876fc4; a bright rose pink, #eb5eb8; and a lime green, #bbd820. Those four colours must not spread into buttons, headings, or backgrounds on desktop; their restraint is what makes the navigation feel playful against the sober charcoal. Hairline dividers are a mid grey at roughly quarter opacity, body copy on the dark ground is white or a softened white, and small legal text is a muted grey. No other hues are introduced.

Typography is a single humanist sans-serif family in several weights. The hero headline is extra-large and bold with a line height equal to its font size, so the lines stack tightly like a poster. Section labels are small, bold, uppercase, and letterspaced only slightly, at about 16px with a 30px line height. The introductory statement and other lead paragraphs are light weight at about 24px on desktop with a 1.5 line height and a maximum measure near 800px, shrinking to about 22px with a 32px line height and a 620px measure at narrower desktop widths. Ordinary body copy is 16px on a 24px line height. Navigation links are 18px at wide widths and 16px at 1440px and below. The client quote is bold at about 20px on a 28px line height. The newsletter invitation and its input are large, about 32px on a 48px line height at full width and about 27px on a 41px line height at 1440px and below. Footer text is 16px, and the smallest legal line is 14px. Headings never use a serif, never use italics, and never centre themselves; everything is left aligned.

Layout uses a centred container with generous side gutters. At 1440px and wider the container caps near 1250px; at 1920px and wider it caps near 1640px. Content columns follow a twelve-column rhythm in which a narrow left rail of about three columns often sits empty or carries a hairline, the main text occupies about seven columns, and a two-column right rail stays empty, giving the page its distinctive off-centre, editorial whitespace. Vertical section padding is about 75px top and bottom for the main content bands. Square corners, thin one-pixel borders, and flat colour fields define every component.

## §2 Header and navigation

The header is absolutely positioned over the charcoal ground at the top of the page, full width, with no background fill, no shadow, and no bottom border. Inside the container, a navigation bar carries about 40px of padding above and below. On the left sits the studio wordmark as a labelled placeholder box roughly 108px wide at full width, 85px at 1440px and below, and 78px on small screens; inside the box, set the fictional name “Sunny Paper Plane” in bold white type beside a small paper-plane mark drawn with CSS triangles or an inline SVG you create yourself. The mark is decorative and must not resemble any real logo.

On the right, five navigation links sit in a row: About, Projects, Approach, Opinions, and Contact. Each link is white, regular weight, with about 10px of vertical padding and 35px of horizontal padding at wide widths, tightening to 24px of horizontal padding at 1440px and below. Beneath each link, an 8px tall underline bar rests at zero width, positioned so it slightly overlaps the text baseline area. On hover or keyboard focus, the bar grows to the full width of the link. Each link owns a different underline colour in this order: coral red for About, cyan for Projects, violet for Approach, rose pink for Opinions, and lime green for Contact. The active link, About on this page, keeps its bar at full width. Links have no other decoration: no pills, no backgrounds, no icons, and no dropdowns.

Below the large breakpoint the desktop row disappears and a mobile bar appears with the same wordmark on the left and a hamburger control on the right. The hamburger is about 33px wide, drawn from thin white horizontal lines one pixel tall; the second line is half width and right aligned, giving the control an asymmetric, hand-drawn feel. Tapping it opens a full-screen coral red panel that slides in from the right, carrying the five links stacked vertically in large type, about 32px, dark navy in colour except the active link in white, with generous 15px vertical and 20px horizontal padding per link and no underlines. The hamburger lines morph toward a cross while the panel is open. The panel scrolls internally if the viewport is short. Provide an obvious way to close it with the same control, keep focus inside sensibly, and close it when a link is chosen.

## §3 Hero

The hero is pure typography on charcoal. It begins with about 240px of top padding at full width, reducing to about 180px top and 50px bottom at 1199px and below, so the headline starts well down the first screen with empty charcoal above it. The headline block is indented from the left edge of the container at very wide widths, then aligns with the container at 1440px and below.

The headline has two parts. The first line, in coral red, reads “Welcome to Sunny Paper Plane” and sits on its own line. Below it, in white, a two-line statement reads “A creative studio for small and big organisations alike”, with a manual line break after “small and” on desktop so the second line is shorter and the block forms a stepped silhouette. The type is bold, about 90px with a 90px line height at the widest widths, about 76px below 1920px, about 72px at 1440px and below, and about 60px at 1199px and below, continuing to shrink on phones so no word overflows. There is no subheading, no hero button, no hero image, and no scroll indicator. Beneath the headline, a row of faint hairline dividers spans the grid columns, separating the hero from the introduction; the outer hairlines hide on smaller screens while the central one remains.

## §4 Introduction statement

Directly under the hero, a content band with about 75px of vertical padding holds the studio’s plain-spoken introduction in the seven-column main measure, flanked by empty rails. The copy is light weight, large, and white, in three short paragraphs. Write it in this spirit, using these fictional words: “We will not tell you we are award-winning, or talk about how wonderful we are as a group of people. You do not need to hear more of the same. The same is boring, and it is not what you want.” Then: “Instead, we use creativity to turn that glimmer of an idea into something real, to resolve the problem in front of you, or to look past the obvious reading of the data and cut through the noise, so the people you need can tell you apart from everyone around you.” Then a short closing line: “And we are ready to talk when you are.”

Keep the measure narrow enough that each line holds roughly eight to eleven words on desktop. No pull-quote styling, no drop cap, no inline image, and no link inside the paragraphs. The tone is direct and slightly wry; do not add marketing superlatives, client names, or numbers.

## §5 Film panel

Below the introduction, a full-bleed film panel spans the entire viewport width with no container gutters. It keeps a sixteen-by-nine aspect ratio at every width. Inside it, place a single labelled placeholder box filling the panel, in a slightly lighter charcoal than the page ground, with a centred caption reading “Studio film — placeholder” and a simple play triangle drawn in white inside a thin square outline. The placeholder is not a real video: clicking it does nothing, or at most shows a short note that the film is a placeholder. Do not embed any external player, poster image, or streaming service. The panel has square corners and no border, caption bar, or overlay gradient. It is the only full-bleed element on the page, and its width is what gives the otherwise text-led layout its one moment of scale.

## §6 Services

The services band returns to the container grid. At its top, the left rail carries the small uppercase label “Services” in white, and a short coral red rule about 100px wide and two pixels tall sits beneath the label area, with faint hairlines continuing across the other columns. Below, three equal columns present the services, each column a flat block on the charcoal ground with no card background, border, shadow, or rounded corner. Each column has an uppercase coral red heading at about 16px, a paragraph of white 16px copy on a 24px line height, and a small paper-plane placeholder mark anchored to the bottom left of the column, about 42px wide at narrower desktop widths, with enough bottom padding, about 60px, that the mark never collides with the text. The three columns are equal height on desktop so the plane marks align along one baseline.

The first column is headed “Strategy and Creation” and reads: “From purpose to definition and delivery. Naming and identity development, through to brand guidelines and the practical work of putting them into use.” The second is headed “Communication” and reads: “Campaigns, direct mail, brochures, infographics, and presentations. All the collateral required to create the right experience for your brand, in print and on screen.” The third is headed “Digital” and reads: “Digital strategy, web design and development, and web applications. And integrating your customer systems into your website so everything feels seamless.” Within the second column, the words brochures, infographics, and presentations may be links to in-page anchors, styled white with no underline until hover. No prices, no feature lists, no icons beyond the plane marks, and no call-to-action buttons appear in this band.

## §7 Client quote

Beneath the services, a testimonial band uses the same grid: an empty left rail with a hairline, and the quote in the main measure. The quote itself is bold white type at about 20px on a 28px line height, with a maximum measure near 560px at narrower desktop widths, and reads: “Sunny Paper Plane have played a significant role in helping shape our digital strategy across the whole group.” Below it, an attribution block gives the fictional speaker on two lines: “Mara Ellison” in white bold, then “Operations Director, Northgate Facilities Group” with the role and company in coral red regular weight at 16px. A short coral red rule, about 100px wide and two pixels tall, sits beneath the attribution with about 40px of space above it. There are no quotation-mark ornaments, no avatar, no company logo, no star rating, and no carousel; it is one quiet quote, left aligned, with generous empty charcoal around it.

## §8 Newsletter invitation

The final content band is a newsletter invitation in the main measure. A large line of white text, about 32px on a 48px line height, reads “Irregular updates in your mailbox. Maybe every other month.” Beneath it, an email input stretches across the measure with no box, no background, and no border except the text itself: the typed text and the placeholder “Your email address” are coral red, large, and regular weight, with about 5px of bottom padding and square corners. Below the input, a rectangular outline button about 260px wide at full width and 200px at 1440px and below, with a one-pixel mid-grey border, transparent background, white 16px label “Submit” left aligned with about 12px vertical and 15px horizontal padding, and a small right-arrow placeholder mark near its right edge. On hover or focus, a translucent teal wash sweeps across the button from the left and the border takes on that wash colour while the label stays white; the sweep is described precisely in §8A.

Submitting the form must not send anything anywhere. Validate the address in the browser, then replace the form area with a short thank-you line in the same large type, such as “Thank you — see you in a month or two.” An invalid address shows a plain error line in coral red beneath the input and keeps the typed value. The form needs a proper label for assistive technology, even if visually hidden, and the input must use the email input type with autocomplete enabled.

## §8A Motion Table

Motion on this page is restrained and almost entirely hover-driven. There are no entrance animations, no scroll-triggered reveals, no parallax, no marquees, and no looping decoration. The measured behaviours are:

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Hover or focus | Navigation link underline | Width grows from 0 to 100 percent of the link, 8px tall bar in the link’s accent colour | 500ms | ease-in |
| Hover or focus | Navigation and footer link text | Colour and opacity shift toward the hover state | 500ms | ease |
| Hover or focus | Footer link underline | Width grows from 0 to 100 percent, 4px tall cyan bar | 500ms | ease-in |
| Hover or focus | Submit button | Border colour changes on all four sides while a translucent wash panel translates from fully off the left edge to covering the button | 500ms | ease |
| Tap | Mobile menu panel | Panel translates horizontally from off-screen right into place over the page | 500ms | ease-in-out |
| Tap | Hamburger lines | Line position, width, and opacity morph toward a cross | 250ms | ease-in-out |
| Tap | Hamburger control container | Rotation state settles as the panel opens | 500ms | ease-in-out |
| Page load with a form present | Whole page scroll position | Smooth scroll toward the newsletter form | 2000ms | not recorded |

Everything else is still. The hero headline appears instantly with no fade, rise, or letter animation: not recorded, so add none. The introduction, services, quote, and newsletter bands have no scroll reveal: not recorded. The film placeholder has no hover zoom, pulse, or play-button animation: not recorded. Service columns do not lift, tilt, or change background on hover: not recorded. The paper-plane marks do not fly, bob, or rotate: not recorded. Page transitions between sections do not exist because this is one page. When the pointer leaves a navigation link, its underline returns to zero width with the same 500ms ease-in timing. Buttons and links must show the same motion for keyboard focus as for hover. Under prefers-reduced-motion, all of the above durations become effectively instant while the end states remain identical.

## §9 Footer

The footer continues the charcoal ground with no separating background change. In the main measure, a bold white line gives the fictional studio name, “Sunny Paper Plane”, followed by a fictional address in regular white 16px type across two lines: “Unit 4, Harbour Workshops, 12 Ropewalk Lane, Bristol BS1 4QT”. Beneath that, two text links, “Terms and Conditions” and “Privacy Policy”, sit in a row with white labels and the same growing cyan underline on hover as the rest of the footer links. A smaller legal paragraph in muted grey at 14px reads: “Company registration number 00000000. Incorporated in England and Wales. Registered office: Unit 4, Harbour Workshops, 12 Ropewalk Lane, Bristol BS1 4QT.” A final short paragraph in the same small grey type notes, in fictional terms, that the site is hosted in an efficient data centre using free cooling and renewable energy. The contact email hello@sunnypaperplane.example appears once in the footer as a white link. There are no social icons, no sitemap columns, no back-to-top button, and no copyright year line beyond what is written here. The footer ends with comfortable bottom padding so the legal text never touches the viewport edge.

## Responsive

Desktop is the primary composition: container capped near 1250px from 1440px wide and near 1640px from 1920px wide, hero type stepping from 90px down through 76px and 72px as width decreases, and the three service columns side by side with aligned plane marks. At 1199px and below the hero top padding drops to about 180px and the headline to about 60px. At 991.98px and below the layout changes character: the desktop navigation row is replaced by the mobile bar and full-screen coral menu panel, navigation links become large stacked dark type, the underlines disappear, the logo placeholder shrinks to about 78px, and the content columns stack into a single column with the left rail labels above their content rather than beside it. Service columns stack vertically with their plane marks still anchored beneath each block of copy, the quote measure fills the available width, and the newsletter input and button remain large but must never overflow the viewport; the button may shrink below 200px on narrow phones while keeping its label and arrow clear of each other. Further small-screen steps exist near 767px, 575px, 425px, and 375px in the measured design, mainly tightening padding, headline size, and the newsletter type; apply them so that at 390px wide nothing scrolls horizontally, tap targets stay at least 44px tall, and the hero statement still breaks into short, poster-like lines. Tablet behaviour between the phone and desktop layouts is breakpoint-inferred from the 991.98px and 1199px steps rather than separately observed, so choose the stacked layout below 992px and the multi-column layout above it, and check the boundary widths by eye. The film panel keeps its sixteen-by-nine ratio at every width.

## What does not exist

There is no portfolio or project grid on this page, no case-study cards, no client logo wall, no statistics or counters, no team photographs or biographies, no pricing, no frequently-asked-questions accordion, no blog or news list, no search box, no language switcher, no dark-mode toggle, no cookie or consent banner, no preloader or spinner, no pop-up or modal, no chat widget, no social media icons, no map, and no real video. There are no drop shadows, no gradients, no rounded cards, and no background photographs. If an element is not named in this specification, leave it out.

## Build

Build one static page with semantic landmarks: a header with navigation, a main element containing the hero, introduction, film panel, services, quote, and newsletter sections in that order, and a footer. Use a single heading hierarchy with one top-level heading for the hero statement, section labels as second-level headings, and service names as third-level headings. Implement the grid with CSS grid or flexbox, the underlines and button wash with pseudo-elements, the hamburger and plane marks with inline SVG or CSS shapes, and the mobile menu and form feedback with a small script. Keep all copy exactly as fictionalised here, keep the seven measured colours as the only hex values in the stylesheet, and derive greys and softened whites from opacity. Label every placeholder box in words. Ensure visible focus states mirror hover states, colour contrast stays readable on charcoal, and the page works at 1440px, 1024px, 768px, and 390px widths without horizontal scrolling.

## Verify

Check the finished page against this list. The header shows the fictional wordmark and five links, each underline growing to full width in its own accent colour over 500ms. The hero is red-over-white poster type on flat charcoal with no image or button. The introduction, film placeholder, three services with aligned plane marks, single quote with red rule, newsletter invitation with red input text and sweeping outline button, and quiet legal footer appear in order. The mobile menu opens as a full-screen coral panel over 500ms with the hamburger morphing over 250ms. No real brand, person, client, address, or domain appears anywhere, the only email is hello@sunnypaperplane.example, no external assets load, no banner or pop-up appears, and no animation exists beyond the rows of §8A. Finally, resize through desktop, tablet, and phone widths and confirm the stacked layout, readable type, and absence of horizontal scrolling at each step.
