# Cedar & Linen — Air Defence Volunteer Unit Site (1:1 Replica Prompt)

## Role
You are a front-end developer who builds stark, instrument-panel style institutional sites: dark ground, huge capitals, red accent and monospace readouts.

## Goal
Replicate the one-page recruitment site of Cedar & Linen, a wholly fictional unit of the fictional country Valdoria. One `index.html`, copy verbatim.

## Rules
- Everything is fictional; add no weapon detail beyond the lines below.
- Only question 03 has an answer. Forms and application buttons send nothing.
- No cookie banner, popup or login. Video and photos are labelled placeholders. Generic fonts, no external requests.

---

# Replica Specification

## §1 Look and header
Black and dark grey, white bold capitals, red accents and a red Mission panel. Nav "Cedar & Linen", "ABOUT US", "OUR DESIGNATION", "OUR GOAL", "Cedar & Linen STORE", "NIGHT MODE", "JOIN US", "UA", "EN". Cursor readout "X: 960" "Y: 434" at the left edge.

## §2 Hero and about
Loader percentage. Cloudy night sky with a hooded silhouette: "Cedar & Linen ANTI-LOCUST UNIT", "GUARDING YOUR DAWNS", "SCROLL". "[ ABOUT US ]", "WHO ARE WE?", "WE DESTROY LOCUSTS, PROTECTING VALDORIAN CITIES", "OVER 1,500 LOCUST DRONES SHOT DOWN. OUR CREWS ARE THE MOST EFFECTIVE IN DESTROYING ENEMY KAMIKAZE DRONES USING INTERCEPTOR UAVS."

## §3 Principles
"GUIDING PRINCIPLES": "[01] MISSION" ("TO BUILD AN EFFECTIVE AIR DEFENSE SYSTEM CAPABLE OF PROVIDING THE HIGHEST POSSIBLE LEVEL OF SECURITY FOR OUR FAMILIES, CITIES, AND CRITICAL INFRASTRUCTURE FACILITIES."), "[02] VISION" ("TO ESTABLISH A UNIT AND AN OPERATIONAL MODEL THAT WILL BECOME A GLOBAL BENCHMARK FOR COUNTERING AERIAL THREATS WITHIN ARMED FORCES WORLDWIDE."), "[03] PURPOSE" ("TO ENSURE THE SYSTEMATIC AND EFFECTIVE DESTRUCTION OF ENEMY UAVS, WHILE TRANSFERRING THIS EXPERTISE TO UNITS OF THE SECURITY AND DEFENSE FORCES OF VALDORIA.").

## §4 Goal, brigade, join, gear
"OUR PRIMARY GOAL", "LOCUSTS", "THESE DRONES ARE THE PRIMARY THREAT TO VALDORIAN CITIES AND CRITICAL INFRASTRUCTURE. WE STOP THEM IN THE AIR.", "LOCUST-2 UAV", "KAMIKAZE DRONE", "01 / 02". "7 HALCYON IS AN INNOVATIVE, EXPERIMENTAL, MULTI-DOMAIN UNIT.", "7TH HALCYON BRIGADE". "BE THE ONE WHO DEFENDS THE SKY", "CHOOSE THE APPLICATION THAT MATCHES YOUR EXPERIENCE AND JOIN THE Cedar & Linen UNIT.", "I'M A CIVILIAN", "I'M IN MILITARY", "SUPPORT THOSE WHO DEFEND THE DAWNS". "OUR MERCH", "OUR GEAR", "Buy", "SHOP", "DROP' 01".

## §5 FAQ and footer
"FREQUENTLY ASKED QUESTIONS", "FAQ", "IF YOU WANT TO JOIN THE FIGHT AGAINST ENEMY DRONES, YOU'LL FIND USEFUL INFORMATION BELOW." Questions: "[01] WHAT IS THE Cedar & Linen UNIT?", "[02] WHO COMMANDS THE UNIT?", "[03] IS IT POSSIBLE TO TRANSFER FROM ANOTHER UNIT?" ("YES. PLEASE FILL OUT THE APPLICATION FORM FOR ACTIVE SERVICEMEMBERS. OUR RECRUITERS WILL PROVIDE INFORMATION ABOUT AVAILABLE POSITIONS."), "[04] CAN I JOIN IF I AM CLASSIFIED AS 'LIMITED FIT FOR SERVICE'?", "[05] HOW CAN I SUPPORT THE UNIT?", "[06] HOW TO CONTACT REGARDING PARTNERSHIPS OR COOPERATION?". "FOR MEDIA INQUIRIES", "FOR PARTNERSHIPS & COLLABORATION", "hello@cedarlinen.example". Footer: giant "Cedar & Linen", "PHOTOS", "CHANNEL", "©2026 Cedar & Linen. ALL RIGHTS RESERVED.", "DESIGNED BY BRIM", a live clock in the form "SUN 07:03:40 (GMT+3)".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Percentage loader | load | seen, not timed |
| 2 | Live clock | time | seen |
| 3 | Cursor coordinates update | mouse | readout seen once |

With `prefers-reduced-motion`, no loader.

## Responsive
Only desktop was checked. On phones the nav keeps "JOIN US" and columns stack.

## What Does Not Exist
Cookie banner, popups, login.

## Build
One `index.html`; "ABOUT US" scrolls to `#section-to`.

## Verify
- Clock ticks; no external requests.
