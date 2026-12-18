# Equinox Care — Addiction & Mental Health Treatment Center Homepage (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds warm, trustworthy healthcare sites: deep forest green, warm orange calls to action, cream panels, an elegant serif for headings and a clean geometric sans for body text.

## Goal
Build a 1:1 replica of the Equinox Care homepage, a fictional family-owned addiction and mental health treatment provider in Cedar Hollow & Riverbend, Texas. One `index.html` for the homepage plus hash views for the observed sub-pages: `#/blog` (real) and `#/pricing`, `#/about`, `#/contact`, `#/careers` (all 404). English copy verbatim.

## Rules
- The homepage has NO H1 (the hero headings are H2 "Begin Your Journey" + H2 "to Wellness."). The 404 views use two H1s ("Page Not Found" and "Oops! That page can’t be found.").
- There are NO prices, NO testimonials and NO footer email. "Testimonials" exists only as a footer link name.
- Where the source copy was only summarised (hero line, "Real change" text, treatment intro, insurance text, closing invite), write a short neutral paraphrase of that summary; never invent clinical claims.
- The phone number varied between loads: use "555.010.2690" in the header (first load) and "555.010.1376" in the footer (after reload), with a small note; neither is canonical.
- Colours: forest green `#224D28`, orange `#DE9547`, body text `#183819`, light cream `#FDF0CC`, mid cream `#FFE7C0`, white. Type: a display serif for headings, a geometric sans for body (generic stacks only).
- Header is sticky at the top. General transitions `.4s all`; colour transitions `.2s ease`; back-to-top scrolls in 0.5s. Respect `prefers-reduced-motion`.
- The two hero background videos in raw HTML are built as a still CSS sunset-field scene with a label — no `<video>`. The human-check widget in the form is a labelled panel, not an iframe.
- No cookie banner, modal, pop-up, sign-in wall or bot check existed on any page.

---

# Replica Specification

## §1 Identity
- Name: Equinox Care — https://equinoxcare.example (no redirect). Tab title "Addiction Treatment Cedar Hollow & Riverbend, TX | The Equinox Care".
- Type: addiction and mental health treatment center (residential, outpatient, sober living).

## §2 Header (sticky)
Dark green top bar "Family owned and operated since 2010". Below on pale cream: "START HERE TODAY" (left), flower/star logo with "Equinox Care" (centre), "CALL FOR A CONFIDENTIAL CONSULTATION" with the phone number (right). Navigation: "WHAT WE TREAT", "TREATMENT PROGRAMS", "ABOUT US", "THE Equinox Care EXPERIENCE", "BLOG", "CONTACT US".

## §3 Hero
Large photo of a person outdoors in a field at sunset. H2 "Begin Your Journey" + H2 "to Wellness." Summary line: structured support for lasting sobriety. Labelled background-video panel.

## §4 Real change
H2 "Real change begins here." — summary: the program is built and run by people who have lived it themselves, and rehab means real change.

## §5 How we treat (carousel, slide 1/3 shown)
H2 "How we treat." — summary: a full continuum of care for people struggling with addiction and mental health issues. H4 cards "Residential", "Intensive Outpatient", "Sober Living".

## §6 The Equinox Care Experience
H2 "The Equinox Care Experience" with H3 cards "Family Support Program", "Equinox Care Alumni", "Outpatient & Follow-Up Care".

## §7 Utilizing Insurance
H2 "Utilizing Insurance" — summary: many insurance plans are accepted to help cover the cost of treatment. A logo carousel in five groups (logo names unreadable — neutral panels).

## §8 We are here to help.
H3 "We are here to help." — summary: call or fill in the form. Contact form (name, phone, email, message, submit) with a labelled human-check panel "I'm not a robot". The form does not really submit.

## §9 Footer
H4 columns "What We Treat", "Treatment Programs", "The Equinox Care Experience", "About Us". Program list: "Drug and Alcohol Addiction Treatment Programs", "Alcohol Addiction Treatment near Riverbend, TX", "Drug Addiction Treatment", "Heroin Addiction Treatment Program", "Meth Addiction Treatment Program", "Opioid Addiction Treatment Program", "Fentanyl Addiction Treatment Program", "Alumni Program", "Continuum of Care", "Family Wellness", "Gender-Specific Program", "Residential Care Program", "Evening Intensive Outpatient Program (IOP) in Riverbend, TX", "Mental Health Treatment", "Sober Living Program", "Advocacy Program", "12-Step Immersion", "Dual Diagnosis", "Equine Assisted Therapy", "Family Support Groups", "Personalized Treatment", "Trauma Therapy". Contact: "CONTACT US", "555.010.1376", "1200 Example Ranch Road", "Cedar Hollow, TX 70000". Bottom: "© 2026", "Equinox Care", "Equinox Care Cedar Hollow, TX", "Privacy Policy", "Sitemap", "Testimonials", "Careers"; social "Facebook", "Instagram", "Youtube", "Twitter". Back-to-top control bottom right.

## §10 Sub-pages
- `#/blog`: H1 "Blog"; "Nov 20, 2026" — "Equine-Assisted Therapy: Healing Through Horses" — "by The Equinox Care"; "Nov 14, 2026" — "Family Wellness Program: Supporting Families Through Addiction Recovery".
- `#/pricing`, `#/about`, `#/contact`, `#/careers`: H1 "Page Not Found" + H1 "Oops! That page can’t be found." + "It looks like nothing was found at this location. Maybe try one of the links below or a search?" + search box.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Sticky header | not applicable | not applicable | verified |
| 2 | 2 hero background videos (autoplay loop muted) | — | — | verified (built as a still) |
| 3 | Treatment carousel | not recorded (no slide change confirmed) | not recorded | unverified |
| 4 | Insurance logo carousel (5 groups) | not recorded | not recorded | unverified |
| 5 | Images load progressively on scroll | not recorded | not recorded | unverified |
| 6 | General transitions | 0.4s all | not recorded | verified |
| 7 | Icon spin | 1s steps(8) / 2s linear | steps(8) / linear | verified |
| 8 | Human-check iframe in the form | not recorded | not recorded | unverified (built as a panel) |
| 9 | Back-to-top scroll | 0.5s | not recorded | verified |
| 10 | `prefers-reduced-motion` in CSS | present | not applicable | verified |

## Responsive
Not observed beyond desktop. Collapse the nav into a menu button below 1024px; stack cards and footer columns below 768px.

## What Does Not Exist
Homepage H1, prices, testimonials, footer email, cookie banner, modal, pop-up, readable insurance logo names, a working form submission.

## Build
One self-contained `index.html`: inline CSS and JS, hash routing, sticky header, CSS sunset scene, three-slide treatment carousel with manual controls, labelled human-check panel, smooth back-to-top (0.5s, instant under reduced motion), no external requests, no `<video>`, no `<iframe>`.

## Verify
- No H1 on the homepage; hero H2s "Begin Your Journey" / "to Wellness.".
- Six service cards, insurance section, contact form, full footer program list and contact details.
- `#/blog` shows two dated posts; the four other sub-routes show the double-H1 404.
