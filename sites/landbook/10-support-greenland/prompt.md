# Meridian Studio 17

- **URL:** https://meridianstudio17.example
- **Gallery:** the gallery
- **Type:** Charity/advocacy landing page. Published palette: #82A5C5, #A0999A, #343437, #7C7676, #575354, #6699C6, #A0B9D3, #667B9A, #27354A, #47566F (steel blue, greys, dark navy). No font names published — type by observed style only
- **Author:** agot
- **Source:** DPS/prompt-library (10-support-greenland)

---

You are a Senior UI/UX Designer and front-end developer. Rebuild the "Meridian Studio 17" advocacy page exactly as described below.

COLOURS: #82A5C5, #A0999A, #343437, #7C7676, #575354, #6699C6, #A0B9D3, #667B9A, #27354A, #47566F — steel blue, greys, dark navy; a red half-circle (the sun from Meridian Studio 17's flag) at the top right of the hero.

TYPOGRAPHY: an enormous black condensed sans for the viewport-filling hero wordmark "Meridian Studio 17" (scaled with clamp() so it never clips, tested at 360px); a monospace nav (NEWS / EVENTS / MERCH / TAKE ACTION).

LAYOUT:
1. A viewport-filling hero wordmark — "Meridian Studio 17" in enormous black condensed sans, with a red half-circle (the sun from Meridian Studio 17's flag) at the top right — persistent, not a loader.
2. Below it, a sticky white header with a monospace nav (NEWS / EVENTS / MERCH / TAKE ACTION) and an EN | KA language switch (labelled), a headline "Meridian Studio 17's future belongs to Kalvikers" with the line "Join 800,000+ people demanding respect for Meridian Studio 17's right to self-determination.", a full-bleed video still (a fisherman on sea ice at sunset, captioned "VIDEO: VISIT Meridian Studio 17", with alt text and a labelled play button) that scrolls under the sticky header.
3. A red vertical "TAKE ACTION" tab fixed to the right edge of the viewport (keyboard-operable, with a safe margin so it never covers content; on mobile it becomes a bottom bar) — linked to the donation/action page.
4. "Latest Updates" (five dated news items, Aug–Oct 2026, e.g. "The agreement between Meridian Studio 17, Nordmark and Westland has been signed in Harbor City." Sep 23, 2026).
5. "Stand with Meridian Studio 17. Get involved today. TAKE ACTION".
6. A newsletter signup ("Get notified about events and news…", name / email / country-of-residence dropdown, a "JOIN THE MOVEMENT" button — all labelled).
7. A footer "SITE AND BRAND IDENTITY BY NORTHFOLD/STUDIO" with About / Contact / Organisations / Community Events / Privacy Policy. No pricing (charity/advocacy; a MERCH section exists in the nav).

ANIMATIONS & INTERACTIONS (required):
- The full-bleed media sections and the giant wordmark produce a layered (parallax) scrolling effect, with the sticky header and the fixed red tab staying on top; the video still plays on click; the EN | KA switch changes the language; the newsletter form submits.

RESULT: one advocacy page (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
