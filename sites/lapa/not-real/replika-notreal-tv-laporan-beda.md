# Difference Report — Camber Design House (replica vs source)

Comparison between the observed site and the replica in `index.html`.

| No. | Page | Element | Source | Build | Fix needed? |
| --- | --- | --- | --- | --- | --- |
| 1 | Home | Faded hero after returning from About (§8A 1) | Hero faded / still loading on return, full after reload | Settled full hero only | No — load difference |
| 2 | Home | Right clock strip (§8A 2) | Ticking BA and MAD clocks | Live vertical clock, 1-minute tick, hour:minute AM/PM, computed locally (no widget) | No — verified |
| 3 | Home | Clock missing in some captures | Strip showed only "BA — MAD ✳" | Clock always visible | No — likely async widget load, not a loop |
| 4 | Home | Instagram marquee (§8A 3) | Repeating line, motion not captured | Slow loop pausing on hover, static under reduced motion | Verify motion |
| 5 | Home | "About" hover (§8A 4) | Underline | Instant underline | No |
| 6 | Home | Project hover (§8A 5) | Not tested | Simple "See the full project!" fade | Verify on source |
| 7 | All | Imagery | Colourful project photos and films | Labelled gradient placeholders | Swap in real media |
| 8 | All | Fonts | Licensed display serif | Generic serif stack | Swap if licensed |

## Already matching
Header, hero copy, eight project blocks with labels and "Fresh!" / "New!" tags, the marquee wording with "instagam", footer links and captcha error line, full About copy.

## Still not observed
Marquee motion in the browser, project hover, Jobs and Contact pages, tablet and mobile.
