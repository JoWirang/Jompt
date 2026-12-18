# VantageGrid — Industry Survey Report Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, readable editorial reports with count-up figures, tinted chapter blocks and filterable bar charts.

## Goal
Build a 1:1 replica of VantageGrid, a fictional report on how AI is changing design. One `index.html` with the home view and the Tools chapter ("Tools - VantageGrid"). English copy verbatim.

## Rules
- Keep every number. The methodology figures count up from "0+" and end on "900+", "25+", "100+".
- Paragraphs cut off on screen stay cut off: "…a 37-point j", "…this is th", "…biggest weakness in current ".
- Do not animate the bars growing; do not invent the contents of unobserved filters or chapters.
- No cookie banner, popup, loader or letter-by-letter reveals.
- Portraits are labelled image placeholders. Named CSS colours and generic fonts; no external requests.

---

# Replica Specification

## §1 Navigation
"About", "Case Studies", "Read the Report", "Tools 01", "Craft 02", "Teams 03".

## §2 Hero
A collage of small portrait placeholders labelled "HEAD OF DESIGN", "DESIGN ENGINEER", "PRODUCT DESIGNER", "FREELANCER", with a black bar in the middle holding "VantageGrid".

## §3 Report intro and method
"The report" / "VantageGrid" / "The first edition of the report is based on a survey of design teams at large technology companies and in-depth interviews with designers from a wide range of companies and roles, to understand how AI is changing design." / "Read the Report".
"About the report" / "This report draws from" / "Survey responses 900+", "Interviews 25+", "Public sources 100+".

## §4 Purpose
"VantageGrid" / "Report" / "The VantageGrid aims to understand how AI is changing design. We surveyed 900+ designers across company types, roles, and geographies, and interviewed over 25 senior design leaders to understand how AI is changing their work." / "The report is divided into three chapters, covering tools, craft, and teams." / "We are particularly interested in how AI is changing what designers do and how they work, what skills and knowledge matter most, and how design teams operate." / "Read the Report".
"Contributors" / "Acknowledgements" / "We could not have done this work without our partners, sponsors, and contributors. The full list can be found in the Acknowledgements".

## §5 Chapters and publishers
Pale green "01 Tools" — "The great toolstack shakeup" — "Read the Tools Chapter". Pale lilac "02 Craft" — "Taste is the new moat" — "Read the Craft Chapter". Pale sage "03 Teams" — "The team is the new design system" — "Read the Teams Chapter".
"The VantageGrid is published by Draftline Fund in partnership with Cornerstack Capital".

## §6 Signup and footer
"Get the latest" / "Case Studies" / "We’ll publish new case studies from AI-first design teams over the coming months. Sign up to get notified as they’re published."
"Get new case studies & report markdown" / "Download the markdown version of the report, ready to drop into any tool. Get notified as new case studies are published." / "email" / "Submit" / "By subscribing, you agree to receive communications from Draftline Fund and Cornerstack Capital in accordance with their privacy policies."
Footer: "METHODOLOGY" (the three figures), "REPORT PARTNERS" "Lumenic", "Pageloom", "Paylane", "Cordillera", "Noteleaf", "Cartwheel", "Strand", "REPORT" "Read the Report", "About", "Case Studies"; "©VantageGrid Draftline Fund, Cornerstack Capital. All rights reserved"; "Made in Pageloom by ++halohalo".

## §7 Tools chapter
Left chapter nav: "Tool usage", "The VantageGrid stack", "What makes tools stick", "Designers as toolmakers", "Confidence vs. noise", "Where do we go from here?", "Key takeaways", "Further reading".
"01 . TOOLS" / "The great toolstack shakeup" / "Reading time: 25 min" / "While AI usage has surged, most designers still don’t have a set of go-to tools" / "91 % use AI weekly up from 54% in 2025", "7 average tools per designer up from 3 in 2025", "78 % use Aria overtaking ParleyBot at 65%".
"1. Frequent AI usage jumped from 54% to 91% in one year" / "91% of respondents now use AI in their design work at least weekly, up from 54% in 2025—a 37-point j" / "How often designers use AI in their design work": "Daily(75%)", "Several times a week(16%)", "Once a week(4%)", "A few times a month(3%)", "Rarely or almost never(2%)" / "Source: AI in Design survey, Q1 2026".
"2. The designer’s AI toolstack has more than doubled" / "Designers we surveyed now use an average of 7 off-the-shelf AI tools, up from 3 last year—this is th" / "The VantageGrid AI toolstack": "General AI", "Design-Specific", "Coding and Dev", "Research". "Aria has overtaken ParleyBot as the primary general AI tool" / "78% of respondents use Aria, compared to 65% for ParleyBot, which led in 2025. Twinstar comes in third". Orange bars: Aria 78%, ParleyBot 65%, Twinstar 48%, Company internal tools 29%, Quandary 13%.
"3. Output quality is both the most popular driver of stickiness—and the biggest weakness in current " / "4. Designers are building their own tools" / "5. Confidence in tools is up, but so is the noise" / "Where do we go from here?" / "Key takeaways": "01 Designers are using double the number of off-the-shelf AI tools than they did a year ago." "02 Designers are building their own design tools with AI." "03 Enterprises are solving for security and compliance by building internal tools." "04 Aria appears to have overtaken ParleyBot in the last year." "05 We’re still in an era of unreliable output quality." / "Relevant posts & resources" / "Next Chapter" "02 . Craft" / "See Methodology".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Methodology count-up | scroll | verified |
| 2 | Tools chapter count-up | scroll | verified |
| 3 | Chapter blocks and headings reveal | scroll | verified |
| 4 | Filter button turns black | hover, click | instant change |
| 5 | Bar growth, collage entrance | — | unverified (not built) |

With `prefers-reduced-motion`: final numbers and visible blocks at once.

## Responsive
Only desktop was observed. Under 800px stack chapter blocks and move the chapter nav above the text.

## What Does Not Exist
Loader, cursor effects, letter reveals, cookie banner.

## Build
One `index.html`, IntersectionObserver for count-ups and reveals, hash view.

## Verify
- Figures end exactly as listed; "General AI" shows five bars.
- No external requests.
