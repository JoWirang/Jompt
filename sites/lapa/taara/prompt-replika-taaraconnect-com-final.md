# Velora North — Wireless Optical Connectivity Company Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds corporate technology sites exactly as observed, without redesigning or adding anything.

## Goal
Build a 1:1 replica of Velora North (veloranorth.example), a fictional company that sends high-speed connectivity through the air on beams of light (silicon photonics). One `index.html` with two views: the long home page and the "Technology" page (hash route `#/technology`). English copy verbatim.

## Rules
- Copy text verbatim. Sentences that were cut off in observation end with "…"; never complete them.
- Add nothing: no testimonials, pricing, extra sections, loader or cookie card (a small cookie card was seen but must not be built).
- Do not quote the fourth "When…" scene body or the stat labels; they were not legible.
- Colours and fonts are described in words: soft lilac-pink announcement bar, white page, black text and black pill buttons, full-screen night-city and coastal photos, a lowercase rounded geometric wordmark, large light sans headings. Use generic font stacks.
- Replace the hero video and photos with CSS gradients of the same mood (night city with light beams, pink sky, coastal bay). No `<video>`.
- Only desktop (1919×998) was observed.

---

# Replica Specification

## §1 Identity
Name "Velora North"; site type: wireless optical connectivity company; page titles not recorded.

## §2 Announcement bar
Soft lilac strip: "Velora North Expands to Enterprise Customers in Texas After Connecting 80,000 Fans with Northwire at the World's Biggest Soccer Stage. Learn more"

## §3 Navigation
Wordmark "velora north" plus links "Solutions", "Products", "Technology", "Company", "Customers" and a black pill "Get Velora North". Transparent over the hero, solid white after scrolling. Hover opens a products panel: "Products / Beamline — Designed for distance — Stretches networks across long distances and challenging terrain. / Beamline Pro — Five nines availability — Delivers fiber-class capacity with 99.999% uptime."

## §4 Hero
Full-screen moving scene (night city with light beams → mountain town → silicon chip close-up → daytime district). Large white text: "Speed of light." / "Deployed in hours."

## §5 "When…" scenes (pinned, change on scroll)
1. "When networks outgrow their limits." — "As communities grow, connectivity needs to keep up. Velora North expands capacity, so people can work, learn, stream, and build without disruption."
2. "When distance keeps people offline." — "Mountains, rivers, dense cities, and remote terrain no longer block connection. Students can attend class, families can stay in touch, and businesses can operate reliably."
3. "When demand spikes." — "From crowded events to disaster recovery, Velora North delivers high-capacity connectivity without months o…"
A fourth scene, "When infrastructure fails.", passed without a legible frame; do not build it.

## §6 Intro and partner strip
"Velora North uses light to deliver ultra high-speed, high-capacity connectivity through the air. Powered by a new silicon photonics platform that scales, the next generation of connectivity is powerful, abundant, and invisible." Then "ALREADY DEPLOYED" over a strip of partner wordmarks cut off at both edges: "Corvane", "Hikari Mobile", "Tessel Data", "ola! net", "Riverside Civic", "Meridian Intelligent Networks", "Sable Coast University", "aerlink".

## §7 Light at work, worldwide.
"Light at work, worldwide." — "From megacities to islands, Velora North links deliver internet." A dotted world map with pulsing rings. A stat row ("20+", "5", "Hundreds") sat below the fold; its labels were not recorded, so leave the stats out.

## §8 Built for what light can solve.
"From carrier backhaul to AI data centers, Velora North delivers fiber-speed connectivity over the air — deployed in hours, without trenching or spectrum licences." Four numbered cards:
- "01 — TELECOM / Coverage where fiber stops. No trenching, no licensing. / The speed of fiber with the flexibility of wireless."
- "02 — DATA CENTERS / Compute is ready. The link isn't. Live in days. / Inter-campus connectivity or capacity at the edge."
- "03 — MEDIA & ENTERTAINMENT / Feed that travels with the crew. Set to studio, live. / Real-time raw data transport during filming."
- "04 — AUTONOMOUS ROBOTS / Fleets that don't sit idle. From cars to drones. / Massive data offloads and uploads, in minutes."
Then "Don't see your industry? / From satellite operators to enterprises solving vexing connectivity challenges—if bandwidth is your…" and a pill "Get in touch".

## §9 Latest stories
Cards: "MEDIA / Velora North and Meridian Wins the 2026 Operator-Vendor Partnership of the Year / Expanding data center capacity to large enterprises in Lagos, one of Africa's fastest-growing commercial hubs"; "CUSTOMER STORIES / Velora North Expands Wireless Optical Connectivity to Enterprise and Federal Customers in Texas After… / After deploying Velora North Beamline in a matter of hours to connect a stadium of 80,000 spectators at the biggest…"; "MEDIA / The Uptime Hour: Fiber without the fiber?". One card image carries "Secure high-capacity connectivity, when and where it's needed." / "SINCE 2026 PLAINS STATE UNIVERSITY".

## §10 Newsletter and footer
"Stay in touch." — "Get regular updates about Velora North Photonics." Field "Enter Email", button "Submit", checkbox "I agree to receive other communications from Velora North.*", "This site is protected by a bot-check service.", "By subscribing, you agree to our Privacy Policy and Terms of Use."
Footer columns: "HOME / SOLUTIONS / BEAMLINE / BEAMLINE PRO / TECHNOLOGY / TCO CALCULATOR / LINK PLANNER / GET VELORA NORTH"; "ABOUT / CUSTOMER STORIES / MEDIA / WHITE PAPERS / BLOG / CAREERS / SUPPORT"; "PROFILENET / CLIPTUBE / POSTR"; "PRIVACY POLICY / PATENTS / CVD POLICY / COOKIE NOTICE / TERMS OF USE".

## §11 Technology view
Full-screen pink-sky photo with two beam terminals on poles: "A new network." / "Built on light." / "Learn more".

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Hero scene cycles through four scenes, looping | load | verified | 21.5 s loop |
| 2 | "When…" scenes pinned, swap with scroll position | scroll | verified | scroll-scrubbed, about 0.8 s smoothing |
| 3 | Products panel opens | hover | not verified | instant, no slide or fade observed |
| 4 | "Get Velora North" pill | hover | not verified | no visible change |
| 5 | Header transparent → solid white | scroll | not verified | not recorded |
| 6 | Partner strip drifts sideways | load | not verified | not recorded (slow, linear) |
| 7 | Stats count up | load | not observed | none |

## Responsive
Only desktop observed. On narrow screens stack the use-case cards and footer columns and let headings scale down.

## What Does Not Exist
Fourth scene body, stat labels, testimonials, pricing, loader, cookie card in the build, count-up animation.

## Build
One `index.html`, inline CSS and JS, hash routing between home and `#/technology`, gradient stand-ins for video and photos, sticky header that turns white on scroll, CSS-only marquee.

## Verify
- Home runs announcement → nav → hero → three "When…" scenes → intro and partners → world map → four use cases → stories → newsletter → footer.
- "Technology" link opens the Technology view; the wordmark returns home.
- No external requests, no `<video>`, reduced motion stops the hero cycle, marquee and map pulses.
