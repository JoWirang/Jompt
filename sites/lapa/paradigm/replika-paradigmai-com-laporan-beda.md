# Difference Report — Metrik House (replica vs observed site)

- **Address:** metrikhouse.example
- **Site type:** AI research platform for investment teams (AI knowledge layer)
- **Observation date:** 29 Nov 2026
- **Sources:** inspection report + the specification file in this folder
- **Build compared:** index.html (one file; homepage + Pricing view)

Format per item: No. | Page | Section | Observed site | Replica | Fix needed | Priority

## Known differences (recorded honestly — not observation errors)

| No. | Page | Section | Observed site | Replica | Fix needed | Priority |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | All sections | Exact colours and fonts from the site stylesheet | Measured colour tokens; generic sans / serif font families | None until licensed fonts are available | Medium |
| 2 | Homepage | Trusted by | Logo grid (images never rendered — blank white in every screenshot) | Labelled "[IMAGE]" placeholder blocks — no invented logos | Replace with real logos if they become observable | Medium |
| 3 | Homepage | Agent harness | Product screenshot area (blank in every screenshot) | Labelled "[IMAGE]" placeholder block — no invented screenshot | Replace if it becomes observable | Medium |
| 4 | Homepage | Research | "Enrich with external intelligence" and "Apply your firm’s criteria at scale" appear very dim | Built dim as observed | None | — |
| 5 | All pages | Bottom right | Small cookie card ("Cookie preferences" … "Reject optional" / "Accept all" / "Customize") | Cookie card NOT built — text recorded in the specification only | None — the cookie card is not part of the replica | — |
| 6 | Pricing | Enterprise | "Optional tenant isola…" cut off by the cookie card | Fragment "Optional tenant isola…" kept as-is | None — full text not observed | — |
| 7 | Homepage | All sections | Sections suspected to fade/slide in on scroll (no such mechanism in the code) | Sections are static (§8A rows 1/4 unverified) | None | — |
| 8 | Homepage | Buttons | Hover "Request a demo" / "Get started" brightens to dark grey (terminal colour transition .15s–.3s documented only) | Buttons static; no hover effect built (§8A row 2 unverified) | None | — |

## Already matching the observed site (verified against the specification)

- All text verbatim, including the hero "Turn what your business knows into its next opportunity", "Metrik House is the AI knowledge layer for investors — turning fragmented knowledge into clear, measurable conviction.", the Research / Connectors / Agent harness / Signals / Trust & Compliance sections ("SOC 2 Type II", "SSO / SAML", "Role-based access", "Audit trails") and the full footer ("© COPYRIGHT 2026. ALL RIGHTS RESERVED.", "120 HARBOR LANE, SUITE 900", "BAYPORT, NM 00000").
- Pricing as a view: toggle "Annual (save 20%)" / "Monthly", Individual "$250/ month", Business "$1,250/ month", Enterprise "Custom pricing", the "Metrik House Enterprise" details and the 11 "FAQs" questions — all verbatim.
- All §8A rows unverified (0/4) — no motion built, every duration "not recorded".

## Not yet observed (kept unobserved — not guessed)

- Brand names in the "Trusted by" grid (blank).
- Content of the Agent harness product screenshot (blank).
- Full text of "Optional tenant isola…".
- Click behaviour of "Request a demo", "Careers", "Log in", "Learn more", "Explore Connectors", "Learn about Signals".
- Duration / easing of §8A rows 1–4 (not recorded).
- Tablet and mobile: not verified.
