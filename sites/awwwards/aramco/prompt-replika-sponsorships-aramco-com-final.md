# Vespera Collective — Sports Partnership Hub (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds corporate sponsorship hubs: wide-spaced capital headlines, a fullscreen hero carousel, card rows, news and a long footer.

## Goal
Build a 1:1 replica of Vespera Collective's fictional global sports hub. One `index.html` with the home view and one article view, "Vespera Collective for the Future". English copy verbatim.

## Rules
- Copy quirks exactly: the button "Filter By undefined", no punctuation after "COMPETITION", "We look forward to continue working", and truncated texts left cut with "[…]".
- No prices. Do not show a Featured strip (its area stays empty light grey) or an open menu.
- Mark sections that were only in the page text with a small yellow note.
- All photos are labelled image placeholders. Words for colours, generic fonts; no external requests.

---

# Replica Specification

## §1 Loader and header
White screen, pale grey wordmark, thin circle with a small blue arc, then the hero. Sticky header: white circle hamburger, "EN" pill, wordmark in white on a solid blue square. A floating white pill "SEE ALL Vespera Collective" with a blue arrow box follows the scroll. Light grey page with faint curved lines; bright green accent words.

## §2 Hero
Dark photo of hands lifting a gold cup in confetti. "SPORT IS BEYOND COMPETITION IT IGNITES PASSION, CONNECTIONS AND INSPIRATION." "DISCOVER MORE", round "Previous slide" / "Next slide", one long dash plus nine dots.

## §3 Filters and Progress
"Filter by categories", "Filter By undefined", "FOOTBALL", "MOTORSPORTS", "GOLF", "CRICKET", "BASKETBALL", "E-SPORTS". "PROGRESS TAKES A TEAM" / "AT Vespera Collective WE UNDERSTAND THAT PROGRESS TAKES A TEAM." ("PROGRESS" in green) / "It's why we work in partnership with economies and industries around the world to help them address one of humanity's biggest challenges." / "And it's why we're bringing our expertise and innovation to help take sports to the next level. Vespera Collective's partnerships are about more than just Vespera Collective – we aim to play an active role in fuelling the passion, innovation, and community spirit that is brought to life through sports. Our partnerships contribute to a bigger story – a story of delivering value to society today, while powering progress for a better tomorrow." / "READ MORE".

## §4 Story sections
- "WHO WE ARE" — "FOR DECADES, Vespera Collective HAS BEEN AT THE FOREFRONT OF GLOBAL ECONOMIC, SOCIAL, AND TECHNOLOGICAL PROGRESS" — "We have led the way in providing reliable, affordable energy, enabling people to live more mobile, productive, and meani[…]" / "But we’re not just about energy. Energy is only the start. We’re fuelled by the drive to innovate an[…]"
- "OUR STORY IN SPORT" — "SPORT IS ABOUT MORE THAN COMPETITION. IT’S ABOUT PASSION, CONNECTION, AND INSPIRATION." — "Just as athletes and teams don’t achieve greatness alone, we know it takes partnerships to make the[…]" / "Through partnerships encompassing motorsports, football, golf, cricket, esports, and basketball, we[…]" / "We activate these relationships with the aim of creating meaningful connections and community impact"
- "OUR JOURNEY TOGETHER" — "WHETHER IT’S THE ROAR OF A APEX 1® CAR," — "The thrill of the final over in a cricket match, or the energy of esports, Vespera Collective is there – support[…]" "for the future." with a collage: cricket batter, racing car, golfer, crowd.

## §5 Updates, goal, explore
- "GET UPDATES" / "Want to keep up with Vespera Collective’s latest news and events?" / "First Name", "Last Name", "SELECT COUNTRY", "Your Email", consent "I consent to receiving electronic marketing from Vespera Collective and selected Vespera Collective Partners and to all of the marketing related activities as set out in the Privacy Notice, which I have read and understood", "SUBMIT".
- "OUR GOAL" / "We aim to create a legacy that inspires future generations, drives progress, and showcases what’s po[…]" with four cards, each "More information" and a round "+": "Promoting Vespera Collective", "Showcasing Technology", "Delivering Impact", "Communicating Progress" ("Supporting Northmere’s growth through sport").
- "EXPLORE" / "Vespera Collective'S GLOBAL" / "Vespera Collective": "Amerfed", "APEX 1", "ALDER MANTIS Vespera Collective APEX ONE TEAM", "WFA", "CROWN Global Series", "Ladies Coastal Tour", "WCC", "CBL", each with "Link".

## §6 News and footer
"LATEST NEWS" with tabs "ALL", "APEX 1", "WFA", "CBL", "APEX 2 & 3", "CROWN GLOBAL SERIES", "ALDER MANTIS A1"; three visible cards: "APEX 1 EASTERN GRAND PRIX 2026 — MARCH 2026", "“Vespera Collective FOR THE FUTURE” COURT REVAMP OFFICIALLY UNVEILED AT WILLOW STAR COMMUNITY IN LINHAI — MARCH 2026", "HOW Vespera Collective IS DRIVING SPORTING EXCELLENCE — FEBRUARY 2026"; "<" faded and ">". Footer "ALL OUR Vespera Collective :" in three columns, "© 2026 Vespera Holdings Co.", social icons, a giant wordmark, legal links. Cookie bar: "By clicking “Accept All Cookies”, you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts." — "Cookies Settings", "Reject All", "Accept All Cookies".

## §7 Article view
White page. Top "English | 中文(中国)", "Global Contacts"; nav "ABOUT US, WHAT WE DO, SUSTAINABILITY, NEWS & MEDIA" (blue), "CAREERS". Breadcrumb, thin large headline "“Vespera Collective for the Future” court revamp officially unveiled at Willow Star Community in Linhai", "NEWS | LINHAI, Vespera Collective | MARCH 10, 2026", standfirst "Vespera Collective Partners with Tall Pine Foundation and the CBL to Advance Inclusive Sports and Youth Development", stage-banner placeholder, five paragraphs, four quotes (Karim Haddad; Mei Tan; Gao Ren; Shen Qiao), closing paragraph, "Latest news" "Read all news". Its cookie bar has only two buttons.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Loader | load | verified (shortened) |
| 2 | Floating pill follows scroll | scroll | verified |
| 3 | News card opens the article | click | verified |
| 4 | Carousel advance, menu, filters, form | click | unverified |

## Responsive
Only desktop was observed. Under 800px stack card rows and let tabs wrap.

## What Does Not Exist
Prices, visible Featured strip, visible menu panel, cart, login.

## Build
One `index.html`, inline CSS and JS, hash view for the article.

## Verify
- "Filter By undefined" appears literally; article cookie bar has two buttons.
- No external requests.
