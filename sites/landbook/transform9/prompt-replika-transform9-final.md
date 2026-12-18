# Driftless North — Healthcare AI Voice Agents (1:1 Replica Prompt)

## Role
Rebuild the recorded Driftless North site as a self-contained, faithful preview, keeping the healthcare voice-agent service and observed page hierarchy.

## Goal
Implement the homepage, Compare, Blog, Case Studies, Book a Demo, and an honest not-observed fallback. Match the clean white layout, green accent, blurred hero shapes, duplicated client/integration wordmark strips, manual testimonial control, product and specialty tabs, and multi-column footer.

## Rules
- Use this prompt and `replika-transform9-spesifikasi.md`; do not browse or copy source code or image assets.
- Keep the fictional stand-in brand `Driftless North`. Use fictional names, client practices and integration labels throughout. Do not include real contact details, customer marks, vendors, URLs, or source-person identities.
- Keep recorded numeric claims and source copy only where they are not identifiable to a real customer/person or vendor; fictionalize those identities. Do not invent price, legal claims, testimonials, or unobserved copy.
- One self-contained `index.html`, inline CSS and JavaScript, no external requests, image/font/script assets, media tags, or network calls.
- Use CSS shapes and text wordmarks for art and customer/integration marks. The client spotlight is a labelled poster-like panel and inert play control, never video.
- Forms are visual previews; do not send data. Do not fabricate results after submit.
- Support narrow layouts, keyboard controls and `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Fictional brand Driftless North; healthcare SaaS for AI voice agents serving specialty physician practices. English. Visual notes: white background, black/dark-gray text, green accent around `#A2FA8E`, green text accent around `#168AE2` (blue token recorded in source inspection), light gray surfaces, dark neutral footer. Font is a generic modern sans-serif; no external fonts. Radius estimates are small-to-medium.

## §2 Navigation and homepage hero
Sticky white header: `Driftless North`; links `Compare`, `Blog`, `Case Studies`, `Careers`, `Login`; green `Book a Demo`. Careers and Login destinations were not inspected.

Two-column hero: left label `Who We Are:`; H1 `Maximize Every Call with a Custom AI Agent` with `Custom AI Agent` in green; body `Uniquely built AI voice agents for specialty physician practices that eliminate hold times, reduce call center costs, and fill physician schedules 24/7`. Right card `Test Our AI Agent`, field `Your phone number`, button `Call the agent`. Hero backdrop uses large soft blurred green, blue and gray squares that shift between captures; use subdued CSS shapes, reduced-motion safe. No extra hero CTA.

## §3 Homepage proof and workflow
Duplicated looping client wordmark strip; use distinct fictional practice names only. No heading.

Client spotlight label `Client Spotlight - Andrews Creek Sports Medicine`; heading `Proven Results. Powerful Impact.` Fictionalized practice. Visual panel evokes sunset and a sign; button is an inert green play triangle with accessible name. Never use a video tag.

Four observed results: `2,000+ Providers`, `96% Patient Satisfaction`, `8:1 Cost Savings vs. Human Agents`, `80% Decrease in Call Abandonment`. Preserve the exact values, but identify them as figures in the supplied replica observation only, not new claims.

Testimonials label `Featured Testimonials`; heading `Don't Just Take Our Word for It`. One captured card has an anonymous fictional stand-in `Taylor Reed`, `CAO, Riverbend Orthopaedics`, and recorded outcome lines `80% decrease in call abandonment`, `from 20% to 3% in 1 month`, `90% decrease in patient hold times`. The quote itself and slide two were not captured; omit both. Keep manual previous/next controls and `1 of 2`; do not autoplay or fabricate slide two.

`How It Works`; headline `AI that Speaks Schedules Supports Patients` (recorded phrasing). Labels `AI Agents`, `Scheduling`, `Tasking`, `Navigator`, `Outreach`, `Quick Start`, `Live in 60 Days`; no descriptions beyond captured text.

## §4 Product and specialty tabs
`Our Products`, four tabs:
- `#1 Scheduling Agent`: `Comprehensive Scheduling`; `New Patient Intake With Insurance Verification`; `Industry Leading Scheduling Rules Engine`; `Fill Schedules and Maximize Revenue`.
- `#2 Tasking Agent`: `Patient-to-Provider Messaging`; `Prescription Refill Management`; `Department-Specific Patient Cases`.
- `#3 Navigator Agent`: `Smart Call Routing`; `Answers FAQs`; `After-Hours Support`; `The Voice of Your Brand`; `Choose your practice's custom AI agent name and from 4,000+ unique voice options`.
- `#4 Outreach Agent`: `Proactive Patient Engagement & Follow-Ups`; `Patient Recall & Surveys`; `Targeted Campaigns`; `Last-Minute Appointment Slot Fill`; `Outbound Scheduling Support`; `Appointment Reminders`.
Tabs switch the known content. No additional descriptions.

`Designed for Your Specialty`: tabs `Orthopedics & physical therapy`, `Neurology`, `Ophthalmology & optometry`, `Podiatry`, `Gastroenterology`, `Dermatology`, `Cardiology`, `Dentistry & oral surgery`, `Urology`, `OB/GYN`, `ENT`, `Primary care`, `Pediatrics`, `And other specialties`. Only selected label changes; specialty-specific panel copy was not captured.

## §5 Integrations, security and close
Heading `Built to Connect`; copy `Connect instantly with your EMR, phone system, and workflows—no extra overhead, no missed steps.` Subheading `Native Integrations`. Duplicated looping wordmark set: `PineChart`, `NextPath`, `ModuMed`, `Meridian EHR`, `Cedarline Health`, `Nexwell`, `Veridial`, `ClinicalWorks`, `SystemDesk` (all fictional stand-ins).

Heading `Secure. Compliant. Trusted.` Badges `NIST 800-53 Moderate Controls`, `NIST 800-30 Risk Assessment`, `SOC 2 Type 2 Compliant`. They reflect observed source labels, not independently verified claims.

Closing block: labels `AI Agents`, `Scheduling`, `Tasking`, `Navigator`, `Outreach`, `Quick Start`, `Live in 60 Days`; H2 `Skip the Hold Music. Forever.` Copy `Driftless North improves access, generates savings, and increases efficiency for practices and patients.` Actions `See It in Action`, `Book a Demo`; phone field `Your phone number`; `Call the agent`.

## §6 Compare page
H1 `Compare Our Solutions | Find Your Best Fit`. `What We Do:` followed by `Driftless North builds AI voice agents for specialty physician practices. Our intentional focus enables us to be experts in the space - especially within Orthopedics, Urology, Neurology, GI and Ophthalmology.` Actions `Test Our AI Agent`, `Book a Live Demo`.

Sections `Why Driftless North`, `Not Generic Call Center AI`, and table `How Driftless North Compares` vs `Other AI Agents`, with rows `Purpose-built for healthcare`, `Specialty-specific experts`, `Pricing structure`, `Hidden fees`, `Budget predictability`, `IT lift required`, `Security & compliance`, `Customer support model`, `Product focus`, `Long-term fit`. Captured price wording only: `Tailored to match customer needs`; `None/no overages - transparent pricing`; `Easy to forecast monthly/annually`; opposing observed wording `Usage-based/per-call. Can be highly variable`. No numeric price.

Include `No Guessing. Only Defined Workflows.`, `Built for Real Patient Access`, the §4 specialty labels, `Works With Leading EHR Platforms`, `Privacy & Security`, badges `FedRAMP 20x`, `NIST 800-30 Risk Assessment`, `SOC 2 Type I/II`, `NIST 800-53 Moderate`, and `Practices choose Driftless North for:`. Unknown comparison values remain em dashes/blank rather than invented.

## §7 Blog page
H1 `Driftless North Blog: Expert Insights & Growth Strategies`; paragraph `Our blog is regularly updated with insights, tips, and success stories to help you improve patient experience and stay ahead in healthcare.`

Featured article title `AI Voice Agents for PineChart: 7 Questions to Ask Before Choosing a Platform`; byline `Driftless North`; date `September 17, 2026`; button `Read Article`. Keep the recorded brand typo only as a note in sanitized documentation; it is not used as a fictional brand or published copy.

`All Articles` / `Thoughts & Notes`, four cards:
- `AI Voice Agents for PineChart: 7 Questions to Ask Before Choosing a Platform` — `September 17, 2026`.
- `Your Practice's January Call Surge Starts Being a Problem in October` — `Driftless North` — `September 16, 2026`.
- `ENT Reimbursement in 2027: What Medicare's Proposed Cuts Mean for Otolaryngology Practices` — `August 31, 2026`.
- `The Orthopedic Bottleneck: Why Traditional Answering Services Are Failing Your Practice` — `August 18, 2026`.
Button `Load More`; content beyond the four cards was not observed.

## §8 Case studies page
H1 `Case Studies | Proven Success Stories`; subheading `Insights & Stories`. Fictionalized entries:
- `Southridge Bone & Joint` — `A Partnership Built on Trust: How Southridge Bone & Joint Humanized Patient Access with “Casey”`.
- `Riverbend Orthopaedics` — `80% reduction in call abandonment rate — from 20% to just 3%`; `90% decrease in average patient hold times`.
No further detail pages were observed.

## §9 Book a Demo page
H1 `30 minutes. Real Demo. No Sales Script.` Paragraphs: `A quick, 30-minute Q&A and demo so that you get the answers you need to the questions you're asking.` and `No hard sell, just a chance to connect and show you how we're helping practices across the country.`

Required fields `First Name`, `Last Name`, `Email Address`, `Practice Name`, `EMR/PMS`; state dropdown `Select your state` with US states and `District of Columbia`; button `Book My Demo`. No submission destination was observed; the form must not send. Use a minimal footer only: `© 2026 Driftless North. All Rights Reserved.`, `HIPAA`, `Terms of Use`, `Privacy Policy`.

## §10 Shared footer and destinations
Homepage, Compare, Blog and Case Studies footer columns:
- `Navigate`: `Home`, `Compare`, `Blog`, `Case Studies`, `Careers`.
- `Integrate`: `PineChart`, `ModuMed`, `NextPath`.
- `Follow`: `LinkedIn`, `YouTube`, `Login`, `Book a Demo`.
- `Contact Us`: button/link `Email Driftless North` leading to `mailto:hello@driftlessnorth.example` only; never print the address.
- `Stay Updated`: required `Email*` field, `Submit`; no network submission.
- `© 2026 Driftless North. All Rights Reserved.`; links `HIPAA`, `Terms of Use`, `Privacy Policy`; large `Driftless North` wordmark.

Link unknown Careers/Login/article/case-study/legal destinations to a clearly labelled local `Page not observed` state. Local route states: `#home`, `#compare`, `#blog`, `#case-studies`, `#book-a-demo`, `#not-observed`. Do not include outside URLs.

## §11 Motion table
| Element | Trigger | Recorded behavior | Preview |
|---|---|---|---|
| Hero blur blocks | Load/reload | Positions differed between captures; timing unknown | Slow subtle CSS movement; stops under reduced motion |
| Client and integration strips | Time/load | Duplicated sets; observed as looping marquees; speed unknown | CSS marquee; reduced-motion stops |
| Testimonial | Previous/next click | Manual control, 1 of 2; slide 2 unobserved | Keep first captured state, inert unavailable next content, no autoplay |
| Product tabs | Click | Panel changes | Switch captured feature lists |
| Specialty tabs | Click | Panel changes | Selected specialty label updates; no invented details |
| Client spotlight | Play click | Not tested; no video element exists | Inert play button |
| Forms | Submit | Not tested | Prevent network submission |
| Scroll reveals | Scroll | Blank areas observed before some content appears; timing unknown | Do not hide important content |

## Responsive
Only desktop was observed; implement sensible stacking and overflow-safe navigation as a preview fallback.

## What Does Not Exist
No loader, numerical pricing, currency, video, autoplay video, cookie banner, modal, product/pricing page, or dedicated About/Contact page. Login, Careers, individual articles, case details and integration pages are not observed. The source inspection’s rotating frame values/timing are not measured facts.

## Build
Single standalone `index.html`, CSS/JS inline. No external assets, requests, media tags or copied logos. Fictionalize all people/practices/integration vendors; retain the site stand-in `Driftless North`. Implement tab, local route and accessible mobile menu behavior. Forms and unknown media/play controls stay inert.

## Verify
Check home and all six local states, mobile nav, product and specialty tab selection, form required fields without sending, reduced motion, no external requests/media tags, no real customer/vendor/person identities, no numeric prices, and the minimal Book a Demo footer.
