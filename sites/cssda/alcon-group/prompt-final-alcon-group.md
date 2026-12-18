# Alder Systems North — Diversified Business Group (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds websites as faithful 1:1 replicas.

## Goal
Rebuild the Alder Systems North group website (https://aldersystemsnorth.example), a family business group with six verticals, exactly as specified below. Build only from this specification.

## Rules
1. Copy all visible text verbatim; do not paraphrase or fix casing.
2. The homepage has no H1: "Building Future, Together" is an H2. Keep it that way.
3. No prices, no testimonials, no contact details in the footer.
4. Partner logos and the careers image were still pending at capture: build them as empty labelled areas.
5. Do not add sections, popups or a cookie banner.
6. Use generic font stacks only; no external fonts, images or video.

---

# Replica Specification

## §1 Identity
- Name: Alder Systems North — Arlen Coast Enterprises. Tab title: "Alder Systems North Arlen Coast Enterprises | Trusted Business Group in Marivale".

## §2 Palette & type
- White background, black and dark-grey text (#000, #444), light grey rules (#ccc), corporate blue accent (#0274be), dark navy strip above the header. Clean sans-serif body with a slab-serif accent. Container max-width 1140px.

## §3 Header
- Navy strip, then white header: logo "Alder Systems North ARLEN COAST ENTERPRISES" left; nav "Home, Who We Are, What We Do, Giving Back, Careers, Contact us". Header stays at the top while scrolling.

## §4 Homepage sections (in order)
1. Hero left: eyebrow "ARLEN COAST ENTERPRISES"; H2 "Building Future, Together"; summary about a trusted diversified group with over 50 years of legacy; counters "6 BUSINESS VERTICALS" and "50+ YEARS OF LEGACY". Hero right: diamond visual (empty → logo diamond → photo collage).
2. "Who We Are" / "Our Legacy" with link "Discover More".
3. "What We Do": Real Estate; Manufacturing; Automobile; Hospitality; Logistics; Research & Development.
4. "Our Brands": ALDERFINE; ALDERPAVE; Aldertech; Grande Delvane; RONEL COAST; Lifestyle Villa; Coqueval.
5. "Our Partners": empty labelled logo row.
6. "Giving Back": H3 "Education", "Health", "Environment".
7. "Careers" / "Join our team" with an empty image area.
8. "News and Updates": "Grand opening of Alder Systems North Enclave in Nuvara"; "Alder Systems North launches “Wings of Wonder” at Grand Delvane Resort"; "Alder Systems North Organises Free Health Check-up in Colvane".
9. Footer: logo, tagline, columns "GIVING BACK", "QUICKLINKS", "WHAT WE DO", "GIVING BACK"; no contact details.
10. Round blue scroll-to-top button appears after scrolling.

## §5 Sub-pages
- /pricing, /about, /blog: 404 with H1 "This page doesn't seem to exist." and link "Click here to go to the homepage".
- /contact: no H1; H2 "Contact us"; line "Every business. Every contact. One page."; Group Head Office block (First Floor, Harbour Mansion, Main Road, Marivale; 000 - 0000451; hello@aldersystemsnorth.example; Monday – Friday 9:00 AM – 6:00 PM IST, Saturday 9:00 AM – 1:00 PM IST); form Full Name / Email / Mobile Number / Organisation / Company / Enquiry Type / Message.
- /careers: H2 "Careers", sub-nav "Overview / Working at Alder Systems North / Learning Opportunities", H2 "Your Career. Our Legacy.", "Our Visions and Mission", "Six reasons people choose Alder Systems North", link "Your journey starts here."

## §8A Motion Table
| # | Motion | Trigger | Status | Timing |
| --- | --- | --- | --- | --- |
| 1 | Header stays at top | Scroll | Observed | not recorded |
| 2 | Counters count up to 6 and 50+ | Load | Verified | 2000ms |
| 3 | Cards fade in one by one (fadeInUp) | Scroll | Observed | not recorded |
| 4 | Hero diamond visual changes | Load | Observed | not recorded |
| 5 | General hover transitions | Hover | Verified | .4s / .3s ease-out |
| 6 | Scroll-to-top button appears | Scroll | Observed | not recorded |

## Responsive
- Desktop observed; mobile not verified. Stack columns below 768px.

## What Does Not Exist
- No H1 on the homepage, no prices, no testimonials, no footer contact details, no cookie banner.

## Build
- One self-contained index.html with inline CSS/JS: homepage plus the sub-page views above, counters, scroll fade-in, scroll-to-top. Honour prefers-reduced-motion.

## Verify
- Check every heading level and string, that counters end at 6 and 50+, and that nothing was added.
