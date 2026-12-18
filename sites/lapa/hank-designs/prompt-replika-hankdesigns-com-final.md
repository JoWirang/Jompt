# Iris Lindholm West — Brand Identity Studio Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold, poster-like studio portfolios: huge condensed uppercase headlines, a red strike-through, black and white sections and a big work grid.

## Goal
Build a 1:1 replica of the Iris Lindholm West homepage (irislindholmwest.example), the site of a fictional brand identity and creative direction studio based in Birmingham, AL. Desktop observation only. English copy, verbatim.

## Rules
- Copy text verbatim; do not fix the typo "New Website Under Contruction! Stay Tuned!".
- Keep uppercase text uppercase. Keep "(coming soon)" markers.
- Record contradictions as seen: the big footer email line is cropped, and "Iris Lindholm West Studio" appears twice in the client list.
- Colours (measured): white #fff, black #000, greys #272727 / #3e3e3e / #f6f6f6, near-black #0e0e0e, red #f0523d for the announcement banner and the strike-through.
- Fonts: a condensed gothic display (weight 700, letter-spacing -.03em, line-height 1.3em) for headlines; a humanist sans for body; a smaller serif for the studio description and project categories. Generic stacks only.
- No prices, no marquee, no carousel, no cookie banner, no forms.
- Replace project photos with gradient placeholders of the same orientation.

---

# Replica Specification

## §1 Identity
- Logo "Iris Lindholm West STUDIO". Email hello@irislindholmwest.example. © 2026.

## §2 Announcement banner
- Bright red bar at the very top: "New Website Under Contruction! Stay Tuned!" with a "×" close button on the right that hides the bar.

## §3 Header
- Logo left; nav "Home", "Work", "About", "Contact", plus a separate link "Fuzzlies Co"; black button "Start a Project" top right.

## §4 Hero
- "NO AWARDS." crossed out with a red diagonal line, then "JUST HELPING BRANDS FLEX WITH IDENTITY DESIGN, ART DIRECTION, AND ILLUSTRATION". Very large condensed uppercase, black on white. On reload the hero is blank first, then fades in.

## §5 Intro
- Left: black button "View Our Work". Right: "Iris Lindholm West Studio is a brand identity & creative direction studio based in Birmingham, AL, led by Iris Lindholm West." and "Since 2020, we've helped brands big and small stand out and shape culture with striking brand identities, campaigns, art direction, and illustration."

## §6 Work grid (report says 18 projects; 17 titles were recorded — build the 17)
WE THE GRATEFUL — Brand Identity Design; NCSE STREAMFLIX — Brand Identity Design; HANDY SCHOOL GRADS — Art Direction | illustration; KEEP IT FUZZLIE — Art Direction; RED RIDGE PARK — Art Direction (coming soon); PLAYGROUND EDITION — Illustration; SUNDAZE — Art Direction (coming soon); HANDLO — Art Direction; TRUE WHISKER — Brand Identity Design | Packaging; RENDERVILLE 2022 — Art Direction | Environmental design (coming soon); EARTH FLATTENERS — Brand Identity Design; BE LIKE JOSH — Brand Identity Design; iMULLR BRAND IDENTITY — Brand Identity Design (coming soon); PHOTOGRAM VOTE EARLY STICKERS — Brand Identity Design; SPORTS MATTER — Art Direction (coming soon); LETTERING IN 3D — 3D Lettering; LOOPLINE INSURANCE — Art Direction | Storyboarding. Below: link "SEE WORK". Images load late (black blank first).

## §7 Services (black section)
- "OUR SERVICES"; "Whether you're launching a new brand or refreshing an existing one, our services are designed to deliver bold, authentic identities and visuals that help you stand out in today's crowded marketplace."
- Identity Design / Art Direction / Illustration / 3D Lettering / Murals / Packaging / Environmental Design / Social Media / Print Design / Brand Strategy / Naming / Brand Guidelines / Motion / Merch Design / Photography / Web Design.

## §8 Clients
- "OUR CLIENTS"; "We've Had The Privilege To Work With Some Amazing People & Brands Over The Years."; Red Ridge Park / STREAMFLIX / Handy School / Iris Lindholm West Studio / True Whisker Co. / Iris Lindholm West Studio / iMullr / Fuzzlies Co.

## §9 Footer (black)
- Huge white "HOW CAN I HELP?"; "GOT A PROJECT?"; links "SEE WORK", "ABOUT", "CONTACT"; "Social": Instagram, Twitter, Facebook, Youtube; a large cropped email line; "hello@irislindholmwest.example"; "Manage", "Manage Account"; "© 2026 Iris Lindholm West STUDIO. ALL RIGHTS RESERVED. | SITE CREDIT"; CTA button "HOW CAN I HELP?" (black on white, with arrow).

## §10 Work page
- Same banner, header and headline, then the same project grid and footer.

## §8A Motion Table
| No | Element | Trigger | Duration / Easing | Status |
|---|---|---|---|---|
| 1 | Hero fade-in | load / reload | not recorded (an image-fade-in 600ms rule exists in the CSS, mapping uncertain) | verified |
| 2 | Lazy work images (black first) | scroll | not recorded | not verified |
| 3 | "View Our Work" hover | hover | not recorded | not verified |
| 4 | Marquee / carousel | — | none seen | not verified |

## Responsive
Only desktop was observed. Stack the grid and footer columns to one column under 800px.

## What Does Not Exist
No prices, no marquee, no carousel, no cookie banner, no forms, no login wall.

## Build
One self-contained `index.html`, inline CSS/JS, gradient placeholders, no external requests. Respect prefers-reduced-motion (no fade).

## Verify
Typo kept; red strike present; 17 grid entries with exact categories; duplicate client kept; cropped email line kept.
