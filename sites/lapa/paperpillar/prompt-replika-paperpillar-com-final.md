# Fieldnotes Collective — Design & Development Studio Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds friendly studio sites: a purple-to-blue gradient hero with floating illustrated characters, a cream page, bold rounded dark headings, plain grey body text and a pink accent.

## Goal
Build a 1:1 replica of the Fieldnotes Collective site (fieldnotescollective.example), a fictional design and development studio in the fictional city of Valemont. One `index.html` with the home page and a second Works view (hash route `#/works`, opened from the WORKS link). English copy verbatim. Page title "Fieldnotes Collective".

## Rules
- Copy text verbatim, including curly apostrophes ("isn’t", "it’s", "LET’S TALK!"). Write uppercase labels in uppercase in the HTML (no CSS `text-transform`).
- Only the re-observation (screenshot-only) is a source. The first observation report was contaminated: never build "We craft delightful digital products", "START A PROJECT" or "EXPLORE MORE".
- Where screenshot and HTML disagree, build what the screenshot showed: headline "We help brands set new standards in digital" (the HTML H1 read "We Are Fieldnotes Collective"), section heading "Selected Works" (the HTML had "Our Latest Works"), button "SEE ALL WORKS" (the HTML had "See Other Works").
- The "Our clients" sentence is cut off: show "Working globally, from small entrepreneurs to large [truncated] enterprises." and do not complete it. Footer social link labels were not visible — do not invent them.
- No verified animation: nav hover changes nothing visible and scrolling animates nothing. Measured CSS transitions (§7) may be used only as subtle defaults on buttons and links.
- Floating hero characters and work-card images are drawn with CSS shapes / inline SVG; no real images. Client logos are plain text.
- No cookie banner (none was visible). All links except HOME / WORKS routing are dead.

---

# Replica Specification

## §1 Identity
- Site name: Fieldnotes Collective. Type: design and development studio ("We help brands set new standards in digital"), based in Valemont.
- Display language: English. Page title: "Fieldnotes Collective".
- Re-observed live 27 November 2026 (screenshot-only), desktop; home loaded twice, scrolled top-bottom and back, main links hovered twice, Works opened. No form, no login, no cookie banner.

## §2 Header & Navigation
- Links: "HOME", "SERVICES", "WORKS", "EXPLORATIONS", "BLOG", "CONTACT".
- The active link "WORKS" has a pink highlight. Hovering "WORKS" and "SERVICES" showed no visible change.

## §3 Hero
- Purple-to-blue gradient hero with floating illustrated characters.
- Headline: "We help brands set new standards in digital".
- Paragraph: "Our passion is to build a product that people will love. Through close collaboration and the right approach, we create digital products that bring brands to life and stand out from the crowd."
- Buttons: "SEE OUR WORKS", "MEET THE TEAM".

## §4 What we do
- "What we do" — "We offer a wide range of digital services to help your business grow and succeed in the digital world."
- Services, verbatim:
  - "Mobile Apps" — "Your phone becomes your canvas – we make your apps beautiful, user-friendly, and delightful to use."
  - "Web Design & Development" — "A website isn’t just an online presence; it’s a digital extension of your brand. Our expertise in web design and development ensures that your website not only looks stunning but also functions flawlessly, offering a user-friendly experience that turns visitors into loyal customers."
  - "Branding" — "A brand is not just a logo; it’s a story that we tell together. Our design team meticulously crafts each element to create a cohesive and recognizable brand that resonates with your audience and leaves a lasting impression."
  - "Product Design" — "We believe in the importance of user experience in creating a user-friendly product. Our product designers are committed to creating intuitive and aesthetically pleasing products that resonate with users."
  - "Motion Design" — "We use motion to create powerful stories that captivate your audience and elevate your brand to new heights."
  - "Illustration" — "A custom illustration can bring your brand to life and set it apart from the competition. Our talented illustrators create bespoke artwork that is tailored to your brand, creating a memorable and distinctive visual identity."

## §5 Our clients
- "Our clients" — "Working globally, from small entrepreneurs to large [truncated] enterprises." (full sentence not observed).
- Client logos as text: "BRV", "lodgia", "Ridely", "safehaus", "brisk", "learnable", "anyloop", "FLYNT", "rodger".

## §6 Selected Works & closing
- "Selected Works" — button "SEE ALL WORKS".
- Work cards (purple and pink), verbatim:
  - "Taleling" — "Design & App Development for a Children’s Book App" — "Taleling Story for Children is an in-house children’s storybook application made by Fieldnotes Collective" — "VIEW CASE STUDY".
  - "Snapfeast" — "Illustrations for Livestreaming Commerce Platform" — "Snapfeast is a complete livestreaming commerce platform that helps users start, grow, and manage their online business." — "VIEW CASE STUDY".
  - "Brisk" — "Clean Design for a Customer Messaging App" — "Brisk is a multichannel messaging platform that connects companies with their customers. We did a UI refresh to make the product clean, simple, and easy to use." — "VIEW CASE STUDY". (Text inside the phone mockup was not observed.)
- Closing call: "Got any ideas to work on?" — button "LET’S TALK!".
- Footer: "TOP APP DEVELOPMENT COMPANY", "Shotboard", "SELECT", "Copyright © 2026 Fieldnotes Studio Ltd.".

## §7 Works view (`#/works`)
- Testimonial: "Very impressed with Fieldnotes Collective work process and results." — "Omar Rafi" — "Founder of Artforge".
- The "Taleling" card below the testimonial. No animation verified on this view.

## §8 Colour, Type & Measured CSS
- Purple-to-blue hero gradient, cream / beige page, pink highlight on the active "WORKS" link, grey body text, purple and pink work cards.
- Type: bold, rounded dark sans headings; smaller plain sans body. The source used a geometric sans for UI/nav, a high-contrast display serif for the hero H1 and a book serif for body — use generic stacks only.
- Measured colours: primary pink `#ef4b6c` (buttons, active nav), form accent `#f84468`, text `#1b2025`, section description `#32353b`.
- Measured transitions: hero buttons `all .5s ease-in-out`; nav links `all .25s ease-in-out`; mobile menu `all .375s ease-in-out`; works grid `.7s` (layout only); filter / overlay / blog image `all .3s ease`; framework fade `.15s linear`, carousel `.6s ease`, collapse `.35s ease`. Keyframes found in the CSS (fade-up .7s, bob 8s, spin 1.2s, sway .3s, fall 4–8s, stripes 1s) belong to the 404 page, progress bar or contact modal — not the home page.
- Layout: breakpoints 576 / 768 / 992 / 1200px; hero H1 700 weight, 55px → 80px → 105px (letter-spacing -1px → -1.8px), line-height 1; section titles 50px; footer text 50px; body 14–16px; nav 13px uppercase, letter-spacing 1px; container `calc(100% - 50px)`; works container 940px; radii 10px, 12px, 15px, 50%. No scroll-reveal mechanism exists.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration / Easing |
|---|---|---|---|---|
| 1 | Hover "WORKS" / "SERVICES": no visible change | Hover 2×, header | Not observed (no visible change) | not recorded |
| 2 | Scroll: sections appear in place, no intermediate motion | Scroll, home | Not observed | not recorded |
Documented: 0. Not observed: 2.

## Responsive
Only desktop was observed. Under 768px stack services and work cards to one column, scale the H1 down to 55px and collapse the nav into a wrapping row.

## What Does Not Exist
"We craft delightful digital products", "START A PROJECT", "EXPLORE MORE" (contaminated first report); cookie banner; loader; forms; login; audio or video; footer social labels.

## Build
One `index.html`, inline CSS and JS, hash routing between home and `#/works`, CSS/SVG characters and card art, text client logos, generic font stacks.

## Verify
- Headline, "Selected Works" and "SEE ALL WORKS" follow the screenshot; truncated clients sentence carries "[truncated]".
- None of the three forbidden strings appear; no cookie banner, no external requests, reduced motion respected.
