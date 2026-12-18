# Stackline Studio — Show Studio and Show-Control Software (1:1 Replica Prompt)

## Role
You are a front-end developer who builds precise, instrument-like studio sites: live timecode, monospace labels, hairlines, a software deck and a dotted globe.

## Goal
Rebuild Stackline Studio, a fictional show studio in the fictional city of Port Aurelle that builds its own show-control software (stacklinestudio.example), as one `index.html` with hash routes: home, pricing, studio, log, contact and a 404 ("careers").

## Rules
1. Copy text verbatim. Write "US dollar" where a currency is named; never a currency code.
2. Show photos are labelled placeholders. Build the software deck UI and the dotted globe in code.
3. No loader, video, carousel, marquee, pop-up or cookie banner.
4. No homepage prices. Do not invent log entries, FAQ answers or studio-page copy.

---

# Replica Specification

## §1 Palette and type (visual estimates)
Pale beige #F2EFE9, near black #0D0D0D, white, pink #FF2E9A (live dot and map pins). Small uppercase monospace labels, very large bold sans headlines, thin rules.

## §2 Header
"Stackline Studio"; "Work", "Studio", "Software", "Log", "Contact"; centre live label "20:55:47:07 GMT+3 · MERIDIAN 0.9.13" with a pulsing pink dot; vertical badge "L. Honors" on the right edge.

## §3 Home
Hero "The show runs on our clock." with "YOUR CLOCK", "NEXT NIGHT", "SO FAR", "ON AIR"; "PORT AURELLE · SALTMARSH POWER HALL · 1D 01H 04M", "65 NIGHTS · 34 CITIES", "LEO FAREN – DELTA RUN · 128.00 BPM · 142.3", "SELECTED WORK", "THE SOFTWARE", "SHOW STUDIO · SINCE 2018", "PORT AURELLE", "OWN SHOW-CONTROL ENGINE".
Intro "A show studio in Port Aurelle that builds the software its shows run on."
"CUE 01" / "SELECTED WORK", "Rooms we have run.": "01 Common Frequency: NIGHTWING × Hours Of Glass", "02 CURIOUS · The Ember Fury Tour", "03 Stride Air Dn, Engine Studio", "04 Ruckshop X", "05 PA60: Heart & Soul", "ALL 11 ROOMS".
"CUE 02" / "SOFTWARE", "Built on tour, between soundcheck and doors.": "MERIDIAN" ("SHOW CLOCK AND CONTROL"), "VANTAGE" ("RENDER AND OUTPUT"), "LUMEN" ("LED PIXEL CONTROL"), deck screen with waveform and timecode; "0.5 s", "44 Hz", "94", "34,000"; "NEW · DUO FOR HEAD TO HEAD: TWO DJS, TWO RIGS, ONE SHOW", "THE SOFTWARE".
"CUE 03" / "WHERE THE CLOCK HAS RUN", "65 nights run, 6 ahead. 34 cities, 13 countries." Dotted globe: "DRAG TO TURN · PINCH OR CTRL + SCROLL TO ZOOM", "Zoom in", "Zoom out", panel "Port Aurelle" with "Common Frequency: Dex Dolan" / "SALTMARSH POWER HALL · 27 NOV 2026 · AHEAD"; "THE DATED NIGHTS, IN THE LOG".
CTA "Tell us the room, the date and the scale.", "START A PROJECT", "hello@stacklinestudio.example".
Footer: "The show runs on our clock."; "STUDIO", "SOFTWARE", "SUPPORT", "CONTACT"; "Chat +00 8840 0150", "Photogram", "Setlist", "3 Kiln Wharf 2, #08-03", "Port Aurelle 40010", "PORT AURELLE 01:55:48 PAT" (live), "NEXT NIGHT: PORT AURELLE, SALTMARSH POWER HALL, 27 NOV 2026", "Stackline Studio STUDIO PTE. LTD.", "PORT AURELLE · SINCE 2018", "TERMS", "REFUNDS", "PRIVACY", "EULA", "© 2026", "Luma Honorable Mention".

## §4 Other pages
- Pricing: "One plan. Main and standby. Every output.", "$58.00", "PER MONTH · US dollar", "Yearly: $588.00, saving $108.00, almost two months free.", "First 100 customers: enter FOUNDING88 at checkout for 15% off a yearly plan, about $88 off your first year (US dollar).", "14-day free trial.", "MONTHLY"/"YEARLY", "START 14-DAY TRIAL", FAQ "What does it cost?", "What is FOUNDING88?".
- Studio: title only (contents not recorded).
- Log: "What shipped, what ran, what we measured.", "LOG · 93 ENTRIES", "$58 a month or $588 a year (US dollar)".
- Contact: "Tell us the room, the date and the scale.", form, "SEND".
- 404: "No cue at this address.", "HOME", "WORK".

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Header and footer clocks; pink dot pulse | always | pulse 2s, ping 2.4s cubic-bezier(.22,.61,.36,1) | verified |
| 2 | "NEXT NIGHT" countdown | always | — | verified |
| 3 | Crosshair "X 0960" / "Y 0499" follows pointer | hover | ring 0.46875s linear | verified |
| 4 | Colour and transform hovers | hover | 160ms / 320ms | partly observed |
| 5 | Globe drag and zoom | drag | — | not tested |

## Responsive
Only desktop observed; stack columns on phones and hide the crosshair.

## Build
One `index.html`, inline CSS/JS. Reduced motion: no pulse, no globe auto turn.

## Verify
- Clocks tick; the globe turns when dragged; the billing toggle swaps prices.
