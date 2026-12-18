# Margin Works Group — Digital Agency Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold, white, orange-accented agency landing pages with huge rounded geometric headings.

## Goal
Build a 1:1 replica of the Margin Works Group HIVE site, a fictional digital agency (web design, digital marketing, e-commerce, branding) in the fictional country of Lankora. One `index.html` with two views: the home page and the About view "Who we are" (hash route `#/about`). English copy verbatim.

## Rules
- Copy text verbatim, including oddities: "Lets Get Rocking!" (no apostrophe), "Say Hello T Margin Works Group" (the stray "T" stays), "We Love Getting E Mails:".
- Truncated texts stay truncated: "Where Learning is an Adven", "Lankora's Leading Eyecare Pro", and the bottom strip "ne Marketing, SEO, E-Commerce, Web Design & Development in Lankora Innovatin". Do not complete them.
- The client logo row did not render (blank white space); build it as an empty row, no logo names.
- Colour and type are described only: white page, saturated bright orange for the main headline, CTA buttons and active nav link; small dark-grey body text; a pale testimonial band; one hero heading drawn as a thin outline. Headings: very large rounded geometric sans; body: plain sans with wide spacing. Use generic font stacks.
- Imagery (astronaut hero illustration, project photos, About gallery) as labelled CSS placeholders "[IMAGE]"; the hero media is a static "Video placeholder" box. No `<video>`.
- No cookie banner, modal or pop-up.

---

# Replica Specification

## §1 Identity
Margin Works Group HIVE — digital agency, company profile / landing page. Multi-page; only Home and About were observed. Sticky header; a small round award badge "SPECIAL DESIGN KUDOS AWARDED DESIGN AWARD" (partly legible) fixed bottom-right on every view.

## §2 Header
"Margin Works Group HIVE" / "Home" / "Who we are" / "Things we have done" / "What we do" / "Jobs we have" / orange button "Lets Get Rocking!". Sticky on scroll; no visible hover change.

## §3 Hero
Struck-through "We are Heroes", then "You are a Hero" (one heading in thin outline), "Let us be your sidekick to make you stronger", "Facebook | Instagram | LinkedIn". Large astronaut illustration on the right; a circular text prompt "scroll for more" bottom-left (static in observation).

## §4 Clients
"They Believe In Us" / "We worked with some of the best brands in Lankora" — then an empty white logo row.

## §5 Who We Are
"Who We Are" / "We Are Margin Works Group" / "we are awesome amazing innovators" / "We're a team of awesome designers, strategists, developers, and marketers who create things people love." / "MORE ABOUT US".

## §6 Services
"What We Do" / "Our work, our passion, our pride" / "Services that fuel your brand's growth and engagement." Three-column grid:
- "Website Design & Development" — "We design and build websites that are both beautiful and functional, so that your business can thrive online."
- "Digital Marketing & SEO" — "We help you reach your target audience with targeted digital marketing campaigns that are designed to convert."
- "E-Commerce" — "We build e-commerce websites that are designed to convert, so that you can sell more online."
- "Social Media Marketing" — "We help you build a strong social media presence that engages your audience and drives results."
- "Branding & Graphic Design" — "We help you build a brand that stands out from the crowd, with a logo and visual identity that is uniquely yours."
- "Web Hosting & Maintenance" — "We provide reliable web hosting and maintenance services, so that your website is always up and running."

## §7 Work
"We Make It Happen" / "Our Work Speaks For Itself". Large photo cards: "Northgate Education" — "Your Gateway to Global Education" — "Education" — "Website Design & Development" — "VISIT WEBSITE"; "KiteKids" — "Where Learning is an Adven" (cut at the edge); "ClearSight Care" — "Lankora's Leading Eyecare Pro" (cut at the edge).

## §8 Testimonial (pale band)
"See What Our Clients Have To Say About Us" / "From Vision to Reality: Hear How We've Helped Our Clients Succeed" / "We're here to solve your most complex digital marketing and development problems. Drop us a line and let's see what we can do for you." / "Margin Works Group took our online presence from zero to 100." — "Rian" / "Co-Founder".

## §9 Contact
"Have A Cool Project In Mind?" / "Let's Chat" / "GET STARTED" / "Call Us For A Chit Chat:" "+00-555-0100" "+00-555-0101" "+00-555-0102" / "We Love Getting E Mails:" "hello@marginworksgroup.example" / "Visitors Are Always Welcome:" "Margin Works Group Hive Pvt Ltd, 12 Example Lane, Harbor City 0500, Lankora."

## §10 Footer and bottom strip
"You Are A Hero." / "Let's Work Together" / "We Can't Wait To Hear From You." / "Contact" / "Email" / "Call" / "LINKS": "Home", "Who we are", "Things we have done", "What we do", "Jobs we have", "LMS", "Privacy Policy" / "2026 All Rights Reserved" / "website" / "Obviously by us". Then a strip clipped at both ends: "ne Marketing, SEO, E-Commerce, Web Design & Development in Lankora Innovatin" (static).

## §11 About view
Same header; huge outlined heading "Say Hello T Margin Works Group"; below it an image gallery that did not render (empty area with "[IMAGE]" placeholders).

## §8A Motion Table
| # | Trigger | Element | Motion | Status |
|---|---|---|---|---|
| 1 | Load | Hero media | no change between screenshots (source clip plays once, ~7.9 s, no loop) | unverified |
| 2 | Load | "scroll for more" ring | no rotation captured (code: 1 turn / 7 s linear) | unverified |
| 3 | Load | Bottom strip | no movement captured | unverified |
| 4 | Hover | Nav links, "Lets Get Rocking!" | no visible change | unverified |
| 5 | Scroll | Who We Are, services, work, testimonial | content appears on scroll | unverified |
| 6 | Scroll | Header | stays fixed on top | unverified |
Build: static, optional gentle fade-in on scroll disabled under prefers-reduced-motion.

## Responsive
Only desktop observed. Collapse grids to one column under 800px; header links wrap.

## What Does Not Exist
Cookie banner, modal, loader, verified animations, rendered client logos, rendered About gallery, page titles.

## Build
One `index.html`, inline CSS/JS, hash routing for `#/about`, CSS placeholders for imagery, fixed award badge.

## Verify
- Struck "We are Heroes", outline "You are a Hero", truncated texts kept, stray "T" kept.
- Empty logo row; no `<video>`; no external requests; `#/about` shows the outlined heading and empty gallery.
