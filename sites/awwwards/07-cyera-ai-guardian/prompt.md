# Northstack Plus

- **URL:** https://northstackplus.example
- **Gallery:** Awwwards
- **Type:** Interactive WebGL microsite (pilot a vessel through three AI-security planets, complete missions). By Parallel Orchard (PRO)
- **Author:** agot
- **Source:** DPS/prompt-library (07-Northstack Plus-ai-guardian)

---

You are a Senior UI/UX Designer and front-end/WebGL developer. Rebuild the "Northstack Plus" interactive microsite exactly as described below.

COLOURS: deep purples #441363 (very dark violet, dominant field) and #6D2D93 (brighter mid-purple); a pale lilac sky above a dark purple planetary landscape; pastel pink, lilac and lime-green 3D crystal shards as accents; white for the wordmark and calls to action. (No hex was published for the lilac, pink or lime — use soft pastel tones that match.)

TYPOGRAPHY: clean, rounded, lowercase sans for the "Northstack Plus" wordmark with "AI Warden" beside it, small and quiet in the header. No large display headline — the 3D world is the headline. Small, plain, understated labels for links and buttons. (No font names were published — use a rounded lowercase sans that matches.)

LAYOUT & FLOW:
1. Loading screen: deep-purple field, white "Northstack Plus" wordmark with a dotted-circle logo, floating pastel 3D crystals and shards (pink, lilac, lime green), thin progress line at the bottom.
2. Introduction / hero: full-screen WebGL scene — pale lilac sky over a dark purple planetary landscape. Persistent header: "Northstack Plus" top left; at the right, the link "Visit our website" and a white pill button "Request a demo". Add one quiet product line under the header and a short "How to play" hint when the flight starts.
3. Planet Exploration: the visitor pilots a vessel and flies between and around three planets; travel is driven by scrolling as well as steering.
4. Constellation Challenge: the visitor connects/traces stars/points.
5. Navigation Challenge: a steering/piloting challenge.
6. Defense Challenge: the final mission completing the three-planet arc.
7. Close: the persistent header links ("Visit our website" / "Request a demo") are the conversion close; no conventional footer.

ANIMATIONS & INTERACTIONS (required):
- Piloting/steering the vessel (mouse + keyboard + touch controls), scroll-driven travel between planets, and three playable challenges.
- Floating pastel crystals, smooth planet transitions, vessel banking on turns.
- Respect prefers-reduced-motion: replace piloting with a guided scroll tour.

ROBUSTNESS (required, a fix from the audit): NEVER redirect unsupported browsers to a dead end. Serve a fallback page in the same visual language — static planet visuals, one product paragraph, and a working "Request a demo" form — with the header CTAs still visible.

RESULT: one interactive microsite (HTML + CSS + JS + WebGL). Do not add colours, sections, or components beyond this description.
