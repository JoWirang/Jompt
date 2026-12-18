# Replica Specification — Metrik

Observed live 29 Nov 2026, desktop, homepage loaded twice, scrolled down and back, hovered twice, second page About, final reload. Text from screenshots only. No forms filled, no login, no cookie choice clicked.

## 1 Identity
Metrik — venture capital for deep tech in defence, security and resilience, backed by twenty-four allied nations. English. No login or age gate.

## 2 Structure
Header — hero — OUR MISSION with stats — OUR FOCUS — OUR PORTFOLIO COMPANIES — WHAT WE INVEST IN — OUR PORTFOLIO HIGHLIGHTS — NEWS & INSIGHTS — newsletter / footer. Second view: About (top only).

## 3 Colour
Dark navy background, white text, bright cyan-blue accents for section labels, links and the portfolio band; photographic hero and portfolio images.

## 4 Typography
Clean upright sans; very large, thin uppercase hero; bold uppercase section headings. Generic stacks replace the real font.

## 5 Content (verbatim)
- Header: "Metrik" / "ABOUT" / "PORTFOLIO" / "NEWS & INSIGHTS" / "TEAM" / "JOBS" / "CONTACT"
- Hero: "TWENTY-FOUR ALLIED NATIONS. ONE MISSION"
- Mission: "WE ACCELERATE ALLIED INNOVATION AT PACE AND AT SCALE", "30+ Investments", "100+ Adoption Campaigns", "€1.1B Co-Investment Attracted"
- Focus: "DEEP TECH FOR DEFENCE, SECURITY, RESILIENCE", "Explore our portfolio"
- Portfolio band: "...aerospace", "NORTHJOIN CAPITAL", "KELVO", "Fjordline Ferrotech", "TIDEFORGE", "ORBITALIS SPACE", "LAKI..." (truncated names stay truncated)
- Invest: tabs "Defence" / "Security" / "Resilience", "AEGIRA", "Autonomous systems that protect lives and restore freedom of movement.", "1 / 3"
- Highlights: "SKYWARDEN", "DEFENCE", "Surveillance — 50,000+ operational flight hours, deployed in the field", "View full Portfolio"
- News: "NOVEMBER 21, 2026", "Six Metrik Innvoation Fund Companies join Allied Edge 2026 in Harbourton" (typo kept), "Our colleague Ulrich Quay", "NOVEMBER 12, 2026", "View all Articles"
- Newsletter: "STAY AHEAD ON DEEP TECH FOR DEFENCE, SECURITY AND RESILIENCE", "Your email address...", "Subscribe Now", consent text, "EXPLORE", "CONNECT", "LEGAL", "© 2026 Metrik", "BACK TO TOP ↑"
- About view: "THE ONLY VENTURE FUND BUILT FOR THE ALLIANCE" / "THE VENTURE CAPITAL FIRM BUILT FOR THE ALLIANCE" (caught mid-animation)

## 6 Animation
Hero reveal on load (verified, 1.1s expo-out); stat count-up on scroll (verified, caught mid-count at "27+", "84+", "€1.12B"); sticky header, hover, highlights carousel "1 / 5" and tabs not verified.

## 7 Notes and Contradictions
- Co-investment figure seen as "€1.1B" (load 1), "€1.12B" and "€1.51B" mid-count, "€1.52B" in page data at the final load; the build uses €1.1B.
- The bottom-left cookie panel ("OUR USE OF COOKIES", buttons "Customize", "Reject All", "Accept All") partly covered logos, the first news card and the newsletter field; it is not built.
- The first load showed only solid navy; the build shows the final hero state after the reveal.

## 8 Responsive
Desktop only checked.
