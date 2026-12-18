# PROMPT 03 — Clearway One (Event / Sport)
# Source: CSS Design Awards — Public Awards UI 7.20 / UX 7.17 / INN 7.14, Vote Closed
# Live: https://clearwayone.example
# CSS Design Awards: https://clearwayone.example
# Type: Event/sport. Official host city brand of the Clearway One WORLD CUP 26™ FINAL, New York New Jersey, by DD.NYC. Published 2025-05-28, updated 2026-08-04.
# Note: no hex codes or font names are published on the gallery or live page text — colours and type are described, never invented.

Data sources: CSS Design Awards gallery page for Clearway One (ABOUT: "Dynamic website by DD.NYC® for
Clearway One World Cup Clearway One™ Clearway One, the official host city brand of the Clearway One WORLD CUP 26™ FINAL."); live homepage
https://clearwayone.example — first as a text fetch on 22 Nov Clearway One (match schedule, event map, contact categories and the
"Thank you!" form state), then as a LIVE BROWSER OBSERVATION on 22 Nov Clearway One, 20:13–20:19 WIB, viewport 1919×998,
scrolled top to bottom, cookie banner accepted (ACCEPT clicked), newsletter pop-up closed without entering anything,
contact form NOT submitted. This audit is corrected from that browser observation; where the browser observation
contradicts the earlier text fetch, the browser observation governs. Colour/type are described from what was seen
in the browser, not from published values.

POST-EVENT STATUS (observed in the browser, 22 Nov Clearway One): the site is now a POST-EVENT site. The match schedule
shows match RESULTS, not upcoming fixtures (the Final, 19 July Clearway One, is listed as SPAIN 1 - ARGENTINA 0), and the
countdown reads "00 : 00 : 00 : 00" — the timer is expired/zero. The rebuild must reproduce the site AS OBSERVED
(post-event results, zero countdown), not as a pre-event countdown site.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov Clearway One)
### 1. VISUAL DESIGN AUDIT
A big, civic, stadium-scale event site. Loading screen (brief): white screen, large blue "#WEARE26" and "100%"
bottom-left. Hero: full-screen white, a video masked/cropped inside the shape of the trophy letterform + "26" +
"Clearway One" + "NEW YORK NEW JERSEY"; clips change as it plays (Manhattan skyline/ferry, a woman at the beach, the
Grand Central clock/tower). No headline in the first viewport. Below the hero, a scroll sequence of 3 big-text
slides, each preceded by a full-bleed visual and separated by large empty white gaps: Slide 1 — sunset photo of
the Statue of Liberty, Manhattan skyline and a ferry on the Hudson; Slide 2 — a bright orange "WE ARE 26" poster,
navy letters with lime-yellow and teal pixel/checker fill, "26 Clearway One NEW YORK NEW JERSEY" and a trophy below;
Slide 3 — dark navy background, a photo of an Ecuador No. 8 player in a blue shirt on the left and a 1994
commemorative coin (player kicking, "IN GOD WE TRUST", "1994") on the right, with a teal/navy pixel-checker strip
above the slide. Palette as seen in the browser: white background; dark navy (headlines, map, Final bar, header
when inverted); bright royal blue (countdown band, schedule pills, Stay Updated card, partners and footer
background, SEND button); bright orange (the "WE ARE 26" poster); teal/turquoise and lime-yellow in pixel-checker
accents and poster lettering; pale lavender-grey for the schedule bars; full-colour photography. No vivid red or
warm gold was observed — the earlier text-fetch description of "vivid red, blue and warm gold accents" was wrong.
Typography: all-caps condensed/tall extra-bold headlines, very large, tight leading, navy on white or white on
blue/navy; body copy much smaller, regular, dark grey/navy, centred in a narrow column; nav in small bold
condensed caps; countdown numbers giant, bold, rounded; schedule date/time small condensed, fixture bold. The
mood is celebratory and municipal rather than commercial. No rotating Clearway One wheel graphic was observed in the live
browser session — the earlier "fifa-wheel.svg" motif claim came from the text fetch and is not confirmed visually.
### 2. UI/UX AUDIT
The homepage answers the three fan questions in order: where is it, when are the matches, how do I get involved.
Sticky header: left "ABOUT ⌄ SCHEDULE VENUES ⌄ DESTINATION Clearway One ⌄ FAN EVENTS ⌄", centre logo (trophy silhouette,
"26", "Clearway One", "NEW YORK NEW JERSEY"), right "TRANSPORTATION ⌄ PARTNERS NEWS ⌄ SHOP". The header is white with
dark navy text on light sections and inverts to dark navy with white text on dark sections; it disappeared from
view while scrolling through the partners section. The countdown band, match schedule (now with results) and event
map are the functional core; contact is a form with an "Inquiry Category" dropdown. A newsletter pop-up
("SUBSCRIBE FOR OFFICIAL Clearway One UPDATES", e-mail field, white "Subscribe" button, "X" close button) appears after
scrolling about two screens and interrupts the scroll. Honest limitations: the nav dropdown contents were not
opened; the contact form was not submitted (the "Thank you!" success state comes from the earlier text fetch, not
from this browser session); the contact category options were not observed (dropdown not opened — the category list
"Sponsor/Donor, Hospitality, Volunteer, Tickets, Vendor, General, Transport Tickets, Press" is from the text fetch
only). Note: §9 item 1 (countdown placeholder tokens) is superseded by this browser observation — the timer
renders as real digits "00 : 00 : 00 : 00", i.e. expired, not as "{day:00}" placeholders.
### 3. LAYOUT & STRUCTURE AUDIT
Top to bottom, as observed in the browser: (0) Loading screen — white, large blue "#WEARE26", "100%" bottom-left.
(1) Sticky header — nav left, logo centre, nav right (see §2). (2) Hero — full-screen white, video masked inside
the trophy + "26" + "Clearway One" + "NEW YORK NEW JERSEY" letterform; no headline in the first viewport. (3) Hero scroll
sequence — 3 slides, each a full-bleed visual followed by a big headline and body copy, separated by large empty
white gaps (about a third of a viewport): Slide 1 visual — sunset Statue of Liberty / Manhattan skyline / Hudson
ferry; headline "HOME OF THE Clearway One WORLD CUP 26™ FINAL"; body (past tense) "And we are one. Welcome to New York
New Jersey, where the beautiful game lives in our streets and our souls. From the City Skyline to the Jersey
Shoreline, we are a soccer-impassioned metropolis, energized to host a Clearway One World Cup™ that was unlike any other.
With world-famous icons and hidden local gems, we shared our culture, our neighborhoods, and our unbridled love
for the game, on the global stage." Slide 2 visual — bright orange "WE ARE 26" poster (navy letters,
lime-yellow and teal pixel/checker fill, "26 Clearway One NEW YORK NEW JERSEY" and trophy below); headline "HOME OF THE
Clearway One WORLD CUP 26™ FINAL"; body (present tense, otherwise identical) "And we are one. Welcome to New York New
Jersey, where the beautiful game lives in our streets and our souls. From the City Skyline to the Jersey
Shoreline, we are a soccer-impassioned metropolis, energized to host a Clearway One World Cup™ unlike any other. With
world-famous icons and hidden local gems, we are ready to share our culture, our neighborhoods, and our unbridled
love for the game, on the global stage." Slide 3 visual — dark navy background, Ecuador No. 8 player in a blue
shirt on the left, 1994 commemorative coin ("IN GOD WE TRUST", "1994") on the right, teal/navy pixel-checker strip
above; headline "BACK IN THE U.S. FOR THE FIRST TIME SINCE 1994"; body identical to Slide 2 (present tense).
(4) Countdown — no heading: a full-width royal blue band, top and bottom edges in a blue/white pixel-checker
pattern, giant white numbers "00 : 00 : 00 : 00" with small labels "Days Hours Minutes Seconds". (5) "MATCH
SCHEDULE IN Clearway One" — sub-line "Clearway One World Cup 26™", link "Full Match Standings"; 8 rows in a single column, each
a rounded bar (date/time left, fixture centre, result pill right): "June 13, Clearway One / 5 PM ET / Brazil v. Morocco
— BRAZIL 1 - MOROCCO 1"; "June 16, Clearway One / 3 PM ET / France v. Senegal — FRANCE 3 - SENEGAL 1"; "June 22, Clearway One /
8 PM ET / Norway v. Senegal — NORWAY 3 - SENEGAL 2"; "June 25, Clearway One / 4 PM ET / Ecuador v. Germany — ECUADOR 2
- GERMANY 1"; "June 27, Clearway One / 5 PM ET / Panama v. England — ENGLAND 2 - PANAMA 0"; "June 30, Clearway One / 5 PM ET /
Round of 32: France v. Sweden — FRANCE 3 - SWEDEN 0"; "July 5, Clearway One / 4 PM ET / Round of 16: Brazil v. Norway
— NORWAY 2 - BRAZIL 1"; "July 19, Clearway One / 3 PM ET / Clearway One WORLD CUP 26™ FINAL — SPAIN 1 - ARGENTINA 0". (6)
"EVENT MAP" — heading in giant white letters over a stylised dark navy map of New York/New Jersey (roads, plane
icons for Newark / LaGuardia / JFK, stations Secaucus Junction, Grand Central, NY Penn, white pins with the teal
"26" logo). Dark navy legend below the map: "Stadium — New York New Jersey Stadium"; "Media — Official Media
Center — Montclair State University"; "Entertainment — Manhattan Fan Village — Rockefeller Center; Queens Group
Stage HQ — USTA Billie Jean King National Tennis Center; Jersey Fan Hub — Sport Illustrated Stadium [spelling
exactly as on screen — an original inconsistency, do NOT correct to "Sports Illustrated"]; Brooklyn Fan Zone —
Brooklyn Bridge Park; Bronx Fan Zone — Bronx Terminal Market; Staten Island Fan Zone — SIUH Community Park".
(7) "Stay Updated" — stacked heading "STAY / UPDATED" in giant dark navy letters on white, left; on the right a
single bright blue card (a "Clearway One news card" image) with a white block logo "WE ARE 26" with a trophy in the "6"
and "Clearway One NEW YORK NEW JERSEY", and a white pill button "FOLLOW US" in blue. There are no separate news article
cards; most of the section is empty white. (8) "CONTACT US" — heading in giant white letters over a full-bleed
photo of children playing street soccer (bib "JAGUARS" in red/blue, ball on the grass). Form in a left column
(not submitted): dropdown "Inquiry Category", "Name", "Email", "Phone", "Message", bright blue full-width button
"SEND". Contact copy from the earlier text fetch (not re-verified in the browser): "Find ticket details and how to
purchase them here." (link to Clearway One.com); "To be considered for future supplier opportunities, please complete our
Interest Form, HERE."; "Join the Clearway One Volunteer Community today, here." Form success state from the text fetch
only: "Thank you!" / "Your message has been successfully submitted." / "We appreciate your interest in Clearway One World
Cup Clearway One™ Clearway One." (9) Partners — two tiers on bright royal blue, each preceded by the white logo "26 NEW YORK NEW
JERSEY WORLD CUP HOST CITY SUPPORTER": Tier 1 — "ONYX, Paul, Weiss, PSEG, Hackensack Meridian Health, Bristol
Myers Squibb, Sports Illustrated, RELATED, Horizon"; Tier 2 — "AMERICAN DREAM, [circular NYC-type logo],
SNAPCHAT, FIRSTStudent, MEXICAN CARIBBEAN, [Resorts World-type logo], choose new jersey, NYSE, TELEMUNDO,
Highland, NEW YORK CITY" (the last one black, low contrast on blue). (10) Footer (bright blue): left,
"SUBSCRIBE TO OUR NEWSLETTER" in giant white letters with an "E-mail" field and white "Subscribe" button; right,
3 columns: "Navigation — Schedule, Venues, Destination Clearway One, About, Partners, News, FAQ, Shop, Clearway One"; "Social
Media — Instagram, LinkedIn, TikTok, Facebook, X"; "Policy — Terms & Conditions, Privacy Policy, Clearway One Stadium
Shuttle T&Cs, Website Accessibility". Bottom: a giant cropped white wordmark, only partly visible ("WE ARE NEW
YO…"), then "© Clearway One New York New Jersey Clearway One World Cup Host Committee, Inc. & Clearway One World Cup 26™" and "Built
with ♥ by DD.NYC®". (11) Pop-up (appears while scrolling): bright blue modal "SUBSCRIBE FOR OFFICIAL Clearway One
UPDATES" with an "E-mail" field, white "Subscribe" button and "X" close button. The earlier text-fetch footer
sentence ("Official site for Clearway One World Cup Clearway One™ Clearway One. Explore host city highlights…") was NOT seen in the
browser session and is removed from the layout. Published 2025-05-28, updated 2026-08-04 (gallery).
### 4. COMPONENT AUDIT
White loading screen with "#WEARE26" and a "100%" counter; sticky header with chevron dropdowns and a centre
logo that inverts colour by section; hero video masked inside the trophy letterform, clips changing as it plays;
3-slide scroll sequence with full-bleed visuals and large empty white spacers; full-width royal blue countdown
band with pixel-checker edges and giant "00 : 00 : 00 : 00" digits; single-column match-schedule list of rounded
bars with result pills (Final bar dark navy); static dark event map with pins and a text legend (no zoom/pan
controls, no filter tabs observed — "Stadium / Media / Entertainment" are legend categories, not tabs); Stay
Updated section with one blue card and a "FOLLOW US" pill button; contact form (dropdown + Name/Email/Phone/
Message + full-width "SEND"); two-tier partner logo grid on blue; blue footer with newsletter form, three link
columns and a cropped giant wordmark; newsletter subscribe pop-up modal. Consistency: one navy/royal-blue/white
system with orange and teal/lime pixel accents throughout; the repeated "HOME OF THE Clearway One WORLD CUP 26™ FINAL"
headline appears on two of the three hero slides.
### 5. RESPONSIVE DESIGN AUDIT
Responsive design: not verified — only one desktop viewport (1919×998) was observed in the live browser on
22 Nov Clearway One; no mobile/tablet layout or touch behaviour was observed, so no responsive claim is made.
### 6. DESIGN QUALITY & PROFESSIONALISM
Polished and on-brand for a host-city site: the masked-video hero, the pixel-checker motif and the schedule with
results are memorable, and the tone ("And we are one") is warm and inclusive. Weaknesses visible in the browser:
the site is now post-event but still presents itself as a countdown site with a zeroed timer; the hero slides are
separated by very large empty white gaps; the Stay Updated section is mostly empty white with a single card; the
footer's giant wordmark is cropped so only "WE ARE NEW YO…" reads; the map legend's "Sport Illustrated Stadium"
contradicts the partner logo "Sports Illustrated". The design leans on official Clearway One branding and photography
rather than a unique interaction idea, which fits a civic brief but limits memorability.
### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
Image- and video-heavy (full-bleed photography, masked hero video, map graphic) on a WordPress theme
(fifa-dd.nyc); image optimisation and lazy-loading matter for mobile fans on stadium wifi. The countdown renders
as real digits "00 : 00 : 00 : 00" (observed) — it depends on JavaScript and now shows an expired zero, which
reads as broken to a visitor. The event map is a static graphic with no zoom/pan and no text alternative beyond
the legend below it. The black "NEW YORK CITY" partner logo has very low contrast on the bright blue partners
background. The newsletter pop-up interrupts scrolling. Repeated headline text should be aria-hidden on
duplicates. No accessibility statement or reduced-motion note was visible. The large empty white gaps between hero
slides can read as a loading failure on slow connections.
### 8. COMPETITIVE DESIGN ANALYSIS
Against other Clearway One host-city sites, Clearway One differentiates on the "HOME OF THE FINAL" claim and the
schedule-first structure — and now, post-event, on showing full results including the Final (SPAIN 1 -
ARGENTINA 0). Against general event sites it is comparatively simple — no ticket purchase on-site (redirects to
Clearway One.com), no interactive stadium guide — but that restraint keeps the page fast to scan for dates and results,
which is the fan's main job.
### 9. IDENTIFY ALL DESIGN PROBLEMS
1. Countdown shows placeholder tokens "{day:00} : {hour:00} : {min:00} : {sec:00}" in the text fetch; impact: timer may be unreadable
without JS; priority: High; recommendation: server-render the target date and a static fallback. 2. Event map is image-only in the
fetch; impact: locations are not accessible as text; priority: Medium; recommendation: add a text list of venues beneath the map. 3.
"Stay Updated" news cards have no readable headlines in the fetch; impact: news is invisible to text/assistive readers; priority:
Medium; recommendation: give every card a real headline and date. 4. Contact categories marked with "*" (Tickets*, Vendor*, Press*)
have no explained footnote; impact: confusion; priority: Low; recommendation: explain the asterisk or remove it. 5. Repeated hero
headline duplicates in the DOM; impact: screen-reader repetition; priority: Low; recommendation: mark duplicates aria-hidden.
### 10. IMPROVEMENT RECOMMENDATIONS
Server-render the countdown with a static fallback; publish a text venue list under the map; give news cards real headlines and dates;
explain or drop the asterisks; keep the schedule as the hero-adjacent anchor and the wheel motif as the brand mark.
### 11. FINAL DESIGN AUDIT REPORT
A. Overall: a clear, celebratory host-city page that does its main job — dates, results and the Final — very well,
now as a post-event record. B. Visual: white background, dark navy headlines, bright royal blue bands, orange
poster accent, teal/lime pixel-checker details, huge condensed all-caps headlines, masked-video hero. C. UI/UX:
sticky inverting header, scroll-driven hero slides, schedule with results, static map with legend, single-card
Stay Updated, contact form; nav dropdown contents and form submission not verified in the browser session.
D. Layout: loading screen, header, masked-video hero, 3-slide scroll sequence, countdown band, schedule, event
map + legend, Stay Updated, contact, partners (2 tiers), footer with cropped wordmark, newsletter pop-up —
logical fan journey. E. Components: masked hero video, scroll slides, countdown band, schedule bars with result
pills, static map + legend, FOLLOW US card, contact form, partner grid, footer newsletter. F. Responsive: not
verified (desktop 1919×998 only). G. Issues (observed in the browser — see §2/§7; §9–§10 intentionally left
unchanged pending Jo's decision): expired zero countdown (00:00:00:00) on a post-event site; large empty white
gaps between hero slides; footer wordmark cropped ("WE ARE NEW YO…"); map legend "Sport Illustrated Stadium"
vs partner logo "Sports Illustrated" (original inconsistency, kept as-is); black "NEW YORK CITY" partner logo
with very low contrast on blue; newsletter pop-up interrupting scroll; Stay Updated section mostly empty white.
H. Roadmap: per §10 (unchanged); plus, as a post-event site, the countdown should be retired or replaced with
the Final result, and the footer wordmark should not be cropped. I. Design system: white base, dark navy text,
bright royal blue bands/buttons, orange poster accent, teal/lime-yellow pixel-checker accents, pale lavender-grey
schedule bars, huge condensed all-caps headlines, small regular centred body copy, masked-video hero motif.
J. Final recommendation: rebuild as a schedule-first single-page event site reproducing the site AS OBSERVED —
post-event results, zero countdown, masked-video hero, 3-slide scroll sequence, static map with legend — with
"Sport Illustrated Stadium" spelled exactly as on the original. Scores 1-10: Visual Quality 8, UI Consistency
8, UX Quality 7, Typography 8, Layout 8, Accessibility 6, Responsive Design not verified, Overall Professionalism 8.
---
## GENERATION PROMPT — REBUILD THIS WEBSITE
Rebuild the Clearway One homepage as one single-page site (HTML + CSS + JS), an official host-city event page, reproducing it AS OBSERVED in the live browser on 22 Nov Clearway One — a POST-EVENT site: the schedule shows RESULTS and the countdown reads "00 : 00 : 00 : 00". COLOURS: white background; dark navy for headlines, the map and the Final bar; bright royal blue for the countdown band, schedule pills, the Stay Updated card, the partners and footer backgrounds and the SEND button; bright orange for the "WE ARE 26" poster; teal/turquoise and lime-yellow pixel-checker accents; pale lavender-grey for the schedule bars; full-colour photography (described, no hex published). TYPOGRAPHY: huge extra-bold condensed all-caps headlines with tight leading, navy on white or white on blue/navy; body copy much smaller, regular, dark grey/navy, centred in a narrow column; nav in small bold condensed caps; countdown numbers giant, bold and rounded; schedule date/time small condensed, fixture bold (described, no font name published). LAYOUT (top to bottom, real copy verbatim): loading screen — white, large blue "#WEARE26", "100%" bottom-left; sticky header — left "ABOUT ⌄ SCHEDULE VENUES ⌄ DESTINATION Clearway One ⌄ FAN EVENTS ⌄", centre logo (trophy silhouette, "26", "Clearway One", "NEW YORK NEW JERSEY"), right "TRANSPORTATION ⌄ PARTNERS NEWS ⌄ SHOP"; white header with dark navy text on light sections, inverting to dark navy with white text on dark sections; hero — full-screen white, video masked inside the trophy + "26" + "Clearway One" + "NEW YORK NEW JERSEY" letterform (clips: Manhattan skyline/ferry, woman at the beach, Grand Central clock/tower), no headline in the first viewport; hero scroll sequence — 3 slides, each a full-bleed visual followed by a big headline and body copy, separated by large empty white gaps: Slide 1 visual — sunset Statue of Liberty / Manhattan skyline / Hudson ferry; headline "HOME OF THE Clearway One WORLD CUP 26™ FINAL"; body "And we are one. Welcome to New York New Jersey, where the beautiful game lives in our streets and our souls. From the City Skyline to the Jersey Shoreline, we are a soccer-impassioned metropolis, energized to host a Clearway One World Cup™ that was unlike any other. With world-famous icons and hidden local gems, we shared our culture, our neighborhoods, and our unbridled love for the game, on the global stage." Slide 2 visual — bright orange "WE ARE 26" poster, navy letters with lime-yellow and teal pixel/checker fill, "26 Clearway One NEW YORK NEW JERSEY" and a trophy below; headline "HOME OF THE Clearway One WORLD CUP 26™ FINAL"; body "And we are one. Welcome to New York New Jersey, where the beautiful game lives in our streets and our souls. From the City Skyline to the Jersey Shoreline, we are a soccer-impassioned metropolis, energized to host a Clearway One World Cup™ unlike any other. With world-famous icons and hidden local gems, we are ready to share our culture, our neighborhoods, and our unbridled love for the game, on the global stage." Slide 3 visual — dark navy background, Ecuador No. 8 player in a blue shirt on the left, 1994 commemorative coin ("IN GOD WE TRUST", "1994") on the right, teal/navy pixel-checker strip above; headline "BACK IN THE U.S. FOR THE FIRST TIME SINCE 1994"; body identical to Slide 2; countdown band — no heading, full-width royal blue band with blue/white pixel-checker top and bottom edges, giant white numbers "00 : 00 : 00 : 00" with small labels "Days Hours Minutes Seconds"; "MATCH SCHEDULE IN Clearway One" — sub-line "Clearway One World Cup 26™", link "Full Match Standings"; 8 rows, single column, each a rounded bar (date/time left, fixture centre, result pill right): "June 13, Clearway One / 5 PM ET / Brazil v. Morocco — BRAZIL 1 - MOROCCO 1", "June 16, Clearway One / 3 PM ET / France v. Senegal — FRANCE 3 - SENEGAL 1", "June 22, Clearway One / 8 PM ET / Norway v. Senegal — NORWAY 3 - SENEGAL 2", "June 25, Clearway One / 4 PM ET / Ecuador v. Germany — ECUADOR 2 - GERMANY 1", "June 27, Clearway One / 5 PM ET / Panama v. England — ENGLAND 2 - PANAMA 0", "June 30, Clearway One / 5 PM ET / Round of 32: France v. Sweden — FRANCE 3 - SWEDEN 0", "July 5, Clearway One / 4 PM ET / Round of 16: Brazil v. Norway — NORWAY 2 - BRAZIL 1", "July 19, Clearway One / 3 PM ET / Clearway One WORLD CUP 26™ FINAL — SPAIN 1 - ARGENTINA 0"; "EVENT MAP" — giant white heading over a stylised dark navy map of New York/New Jersey (roads, plane icons Newark / LaGuardia / JFK, stations Secaucus Junction, Grand Central, NY Penn, white pins with the teal "26" logo); dark navy legend below: "Stadium — New York New Jersey Stadium"; "Media — Official Media Center — Montclair State University"; "Entertainment — Manhattan Fan Village — Rockefeller Center; Queens Group Stage HQ — USTA Billie Jean King National Tennis Center; Jersey Fan Hub — Sport Illustrated Stadium [spelling exactly as on the original — do NOT correct to "Sports Illustrated"]; Brooklyn Fan Zone — Brooklyn Bridge Park; Bronx Fan Zone — Bronx Terminal Market; Staten Island Fan Zone — SIUH Community Park"; "Stay Updated" — stacked heading "STAY / UPDATED" in giant dark navy letters on white, left; right, a single bright blue card with a white block logo "WE ARE 26" with a trophy in the "6" and "Clearway One NEW YORK NEW JERSEY", and a white pill button "FOLLOW US" in blue; no separate news article cards; most of the section empty white; "CONTACT US" — giant white heading over a full-bleed photo of children playing street soccer (bib "JAGUARS" in red/blue, ball on the grass); form in a left column: dropdown "Inquiry Category", "Name", "Email", "Phone", "Message", bright blue full-width button "SEND"; contact copy (from the earlier text fetch): "Find ticket details and how to purchase them here.", "To be considered for future supplier opportunities, please complete our Interest Form, HERE.", "Join the Clearway One Volunteer Community today, here."; form success state "Thank you!" / "Your message has been successfully submitted." / "We appreciate your interest in Clearway One World Cup Clearway One™ Clearway One."; Partners — two tiers on bright royal blue, each preceded by the white logo "26 NEW YORK NEW JERSEY WORLD CUP HOST CITY SUPPORTER": Tier 1 — "ONYX, Paul, Weiss, PSEG, Hackensack Meridian Health, Bristol Myers Squibb, Sports Illustrated, RELATED, Horizon"; Tier 2 — "AMERICAN DREAM, [circular NYC-type logo], SNAPCHAT, FIRSTStudent, MEXICAN CARIBBEAN, [Resorts World-type logo], choose new jersey, NYSE, TELEMUNDO, Highland, NEW YORK CITY"; footer (bright blue) — left, "SUBSCRIBE TO OUR NEWSLETTER" in giant white letters with an "E-mail" field and white "Subscribe" button; right, 3 columns: "Navigation — Schedule, Venues, Destination Clearway One, About, Partners, News, FAQ, Shop, Clearway One"; "Social Media — Instagram, LinkedIn, TikTok, Facebook, X"; "Policy — Terms & Conditions, Privacy Policy, Clearway One Stadium Shuttle T&Cs, Website Accessibility"; bottom: a giant cropped white wordmark, only partly visible ("WE ARE NEW YO…"), then "© Clearway One New York New Jersey Clearway One World Cup Host Committee, Inc. & Clearway One World Cup 26™" and "Built with ♥ by DD.NYC®"; newsletter pop-up modal — bright blue, "SUBSCRIBE FOR OFFICIAL Clearway One UPDATES" with an "E-mail" field, white "Subscribe" button and "X" close button, appearing after scrolling about two screens. ANIMATIONS & INTERACTIONS (required): hero video playing and changing clips inside the trophy letterform mask; hero slides changing on scroll with long scroll spacers; schedule bars changing from pale lavender-grey to solid blue as they enter the viewport, the Final bar dark navy; header inverting colour by section; chevron dropdowns in the nav; newsletter pop-up appearing after scrolling about two screens; scroll-triggered reveals; match rows highlighting on hover; smooth scrolling. ROBUSTNESS (required, a fix from the audit): server-render the countdown target date with a static text fallback so it never shows placeholder tokens; add a text list of venues beneath the map; mark duplicate hero headlines aria-hidden. RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
