# Lumen Craft Collective — London Law Firm (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, editorial professional-services sites: pale lemon sections, a navy footer, large elegant serif headings and plain sans body text.

## Goal
Build a 1:1 replica of the Lumen Craft Collective home page (fictional, https://lumencraftcollective.example): a high-street law firm for individuals and businesses with four local offices. One `index.html`, home page only. English copy verbatim.

## Rules
- Palette (visual estimates): pale lemon #F7F3C8 (most sections), dark olive #4A4A2A (hero left panel), dark navy #14213D (CTA panel, footer, text, dark buttons), pale blue-grey #C9D4DE (band behind "Why choose…"), white #FFFFFF.
- Type: large elegant serif for headings and quotes, plain sans for body, navigation, labels and small-caps tab labels. Square buttons: dark with white capitals ("CONTACT") or outlined ("SEARCH"). Generic font stacks.
- The source shows a cookie dialog bottom right on the home page ("We use cookies", "Show details", "Reject all", "Accept all", close X); build it, buttons close it.
- The landing film is a labelled poster panel with player controls, not a `<video>`. Paintings and photos are CSS placeholders. No external resources. Carousels are manual (no autoplay observed).
- Quote the footer date exactly as shown: "(Valid as of: 18/19/2026)".

---

# Replica Specification

## §1 Identity
Lumen Craft Collective (monogram "LCC", wordmark "Lumen Craft Collective SOLICITORS"), London law firm, corporate and private client. English. Desktop 1919×998.

## §2 Header
Sticky full-width band: logo left; nav "FOR INDIVIDUALS", "FOR BUSINESS", "ABOUT US" each with a caret; right a dark "CONTACT" button and an outlined "SEARCH" button with a magnifier.

## §3 Hero
Left: dark olive panel with a small high-street painting placeholder and the large headline "Legal expertise. Local roots. For clarity. With people. In business." ("With people." and "In business." are buttons). Right: large photo placeholder (woman with laptop at a café table).

## §4 Intro / film
Heading "The best solutions start with real conversations". Left: "Media Player - Landing film" poster (woman in an office, two men behind a desk, framed painting) with play, seek (22), volume (muted), fullscreen controls. Right: copy for business owners, people planning their future or facing personal transitions, mentioning the high-street branches in Highmoor, Heathmere, Crofton End and Isledon; link "Start a conversation".

## §5 Services
Tabs "Service categories": "SERVICES FOR INDIVIDUALS" (selected), "SERVICES FOR BUSINESSES". Rows with arrows: "01 Family and Children", "02 Private Client", "03 Property Litigation", "04 Residential Property", "05 Employment Law for Employees".

## §6 Why choose
"Why choose Lumen Craft Collective?" Four columns: "Expert Advice.", "Community Driven." (copy includes "for over 15 years"), "Trusted Relationships.", "Personal Service."

## §7 Testimonials
"CLIENT TESTIMONIAL". Large serif quote "An incredible experience - great levels of expertise. Priyan in particular was brilliant, professional and personable…", counter "1 / 4", buttons "01"–"04".

## §8 Our locations
"Our locations": large painting placeholder (heath with blossom, lamp post, path, city skyline). Tabs "CROFTON END", "HEATHMERE", "HIGHMOOR", "ISLEDON".

## §9 Latest news
Carousel (20 items, 6 dots). Visible cards: "COMMERCIAL PROPERTY — What is an FRI Lease?", "COMMERCIAL PROPERTY — What are Heads of Terms?", "COMMERCIAL — A trusted legal adviser to a pioneering footwear brand", "CORPORATE TRANSACTIONS — Supporting the growth and eventual sale of an independent publishing distribution group".

## §10 Call to action
Navy panel: "The expertise you need. From specialists who understand." Button "CONTACT".

## §11 Footer "Get in touch"
Four office columns, each with a circular stamp around its code: "HM3" Heathmere, "1 Example Row, Heathmere HM3 0AA", "020 0000 0011"; "IS1" Isledon, "80 Example Street, Isledon IS1 0AB", "020 0000 0022"; "HG6" Highmoor, "18 Example Hill, Highmoor HG6 0AC", "020 0000 0033"; "CE8" Crofton End, "1 Example Rise, Crofton End CE8 0AD", "020 0000 0044". "Links": Accessibility, Disclaimer, Careers, Privacy, Cookie Policy, Complaints Policy, Equality and Diversity Policy, Unreasonable Behaviour Policy, Eurolink Network. Social: LinkedIn, Facebook, Instagram. "Accreditation": "Good Workplace Certified", "Estate Planners Gold Employer Partner", "Law Guild Conveyancing Quality Accredited", "Family Mediators member", "Regulated by the Legal Practice Regulator", "The Guild of Lifetime Lawyers". "© Lumen Craft Collective LLP 2026 – Lumen Craft Collective LLP (Reg. No. 000170, Company No. OC000286) is a Limited Liability Partnership authorised and regulated by the Legal Practice Regulator… (Valid as of: 18/19/2026)." "Website design and development by Clayform".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Hero images | Appear after decode | Verified (first load blank) | not recorded |
| 2 | Click 01–04 | Testimonial carousel | Switch quote | Not verified | not recorded; use 0.4 s fade |
| 3 | Click | News carousel dots | Slide | Not verified | not recorded |
| 4 | Click | Nav dropdowns, tabs | Open / switch | Not verified | not recorded |

## Responsive
Only desktop observed. Under 900px hero and grids stack to one column.

## What Does Not Exist
No prices (the "£2m" news title is not a price), no autoplay carousels, no video playback, no loader.

## Build
Single self-contained `index.html`, inline CSS/JS, CSS placeholders, manual testimonial switcher, `prefers-reduced-motion` honoured.

## Verify
Copy verbatim; no external requests; testimonial buttons switch the counter; cookie dialog closes.
