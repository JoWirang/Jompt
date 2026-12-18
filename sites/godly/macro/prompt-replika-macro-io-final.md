# Framehouse Systems — Video-Meeting App Landing (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds playful, dark, single-viewport product landings with one giant rounded wordmark and a row of animated avatar circles.

## Goal
Build a 1:1 replica of the Framehouse Systems site (fictional video-meeting / social app, framehousesystems.example) as one `index.html` with two views: the one-viewport home ("CHOOSE YOUR PLAYER") and an About view (hash route `#/about`). English copy verbatim.

## Rules
- Copy text verbatim, including "© 2021 Framehouse Labs Inc." as shown. Truncated lines are copied up to the cut and marked "[cut off]"; never complete them.
- Black page, white and pale grey type, a soft pale glow behind the centre. Colours in words only; generic rounded sans stack.
- Avatars are neutral placeholder circles with initials on a pale ring; "You" is a dark speckled circle. No photos, no `<video>` (the source's avatar videos showed "Unable to play media").
- Verified motion only: hero fade-in from dim to full brightness on load, and the six avatars bobbing in a slow alternating wave. Durations were not recorded; use 2 s fade and 3 s bob as stand-ins. The pointing hand under "CHOOSE YOUR PLAYER" bounces (1 s per cycle, measured in the source CSS).
- Hover on an avatar raises it slightly and shows its tooltip bubble instantly; "You" has no tooltip. Hover on "About" gives it a dark pill background instantly.
- The source's cookie banner is NOT built. All links are dead except the About route.

---

# Replica Specification

## §1 Identity
Framehouse Systems — "Bring the FULL you to every meeting", "The most expressive video meetings on the planet". Title "Framehouse Systems". Language English.

## §2 Top strip and header
Strip: "Framehouse Systems has been acquired by Brightroom! Read more details here" ("here" is a link). Header: logo "Framehouse Systems" left; "Join Chatroom", "About", "Download" right.

## §3 Home hero (one viewport, no scroll)
Huge pale wordmark "Framehouse Systems", then small spaced capitals "CHOOSE YOUR PLAYER", a white pointing-hand graphic, then six avatar buttons in a row: "Kory", "Sade", "Milli", "Sage", "Leo", "You". Tooltips:
- Kory — "Has watched Desert Chemist 4 times. Can not believe you have not seen it."
- Sade — "Goes on Reelnotes right after a movie. Favorite movie trope is 'good for her'."
- Milli — "If you see them at the thrift store, give up, they got the good stuff. Goes to the farmer's market to get bread and go home."
- Sage — "If you can quote the entire script of The Last Windkeeper, they will love you forever."
- Leo — "Will always be down for a Corner Grocer run."
No footer on home.

## §4 About view
Same strip and header. H1 "What It Means To Be Framehouse Systems". "Our mission is to shake the table, break the table, and smash the table and remove the barriers to t[cut off]". "Meeting platforms today aren’t built with the user in mind. They box you in, tone you down, and make you put up a front. We want to change that. We want to bring you back into the conversation. The FULL you." "On Framehouse Systems, you come first."
Values: "Boundless Connection — Forging genuine bonds with people through playful meetings."; "Authentic Self — Letting yourself feel comfortable enough to be yourself, even in front of complete strangers."; "Intentional Inclusion — Reaching out to different communities and figuring out what they need, not what we need. Building wi[cut off]"; "Unlock Imperfection — Breaking out of the box that you were forced in. You’re allowed to be imperfect! That means there’s [cut off]".

## §5 Team, pets, backers
"Framehouse Systems Humans": Ankith, Hyam, Calum, Jamie, John, An, Charlie, Kelly, Nitin, Akee, Deya (more may exist above; do not invent). "Framehouse Systems Floofers" with a "Pets of Framehouse Systems" placeholder. "Some Of The First People To Believe In Us": "Avery Janes — Firstpoint Capital", "Quinn Clarke — Generic Catalyst Partners", "Lia Lymon — Dash VC", "Jay Warner — Former CTO, Codehub", "Jules Zhao — Former VP Design, Facespace", "Hal Stebbins — Founder/Host, TwentyMin Show", "Ada Nashe — Former Wealthpath, Boxdrop, Linkwork", "Clay Valborg — CEO, Envisio", "Joel Smit IV — Ethosa". "Backed By": FIRSTPOINT, a yellow "_u" box, GENERIC CATALYST, nextvista, Quince, QRF (text logos).

## §6 CTA and footer (About only)
"Ready To Quit Your Job?" button "COME KICK IT". Footer: "Framehouse Systems", "© 2021 Framehouse Labs Inc.", "Privacy Policy", "|", "Cookies"; "Product" — "Download", "Join Chatroom"; "Company" — "About Us", "Careers"; "Social" — "Chirper", "Snapgram".

## §8A Motion Table
| # | Motion | Trigger | Status | Duration/Easing |
|---|---|---|---|---|
| 1 | Hero fades from dim to full brightness | load (repeats on reload) | verified | not recorded (2 s stand-in) |
| 2 | Avatars bob up and down in an alternating slow wave | automatic, continuous | verified | not recorded (3 s stand-in) |
| 3 | Avatar lift + instant tooltip | hover | instant state change | not recorded |
| 4 | "About" dark pill | hover | instant state change | not recorded |
| 5 | Pointing hand bounce | automatic | from source CSS | 1000 ms infinite |

## Responsive
Desktop only observed. Under 700px the avatars wrap into two rows and the wordmark scales down.

## What Does Not Exist
Cookie banner (not built), video, scrolling content on home, forms, login.

## Build
One `index.html`, inline CSS/JS, hash routing (`#/about`), CSS-only placeholders, `prefers-reduced-motion` disables fade, bob and bounce.

## Verify
Home is one viewport with six avatars and tooltips verbatim; About shows truncated lines with "[cut off]"; no `<video>`, no external requests.
