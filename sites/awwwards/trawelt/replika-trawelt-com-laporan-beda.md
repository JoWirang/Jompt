# Difference Report — Verdant Market

This report compares the supplied observation with the local implementation. No live side-by-side source check was performed.

| Area | Observation | Implementation | Limitation |
|---|---|---|---|
| Imagery | Hero/section imagery described in the source notes | CSS color grounds and a static red About block | No photographs or actual media are available. |
| Hero variation | `Hotel business` and `Travel agency` appeared on separate loads | Final observed state `Travel agency` is static | Timing and animation behavior were not measured. |
| Partner names | Several client names were captured | Replaced with fictional partner labels | Stand-in marks differ from source content and artwork. |
| Homepage strategist | A named person was observed | Replaced by `Casey Rowan` | Fictional stand-in, not the source person. |
| Article acquisition story | Named travel business and source team location | Replaced with `Northstar Travel`, `Harbor City`, and `Meridian CRM` | Sanitization intentionally changes copy. |
| About page image/video | Red rectangular area; underlying content not visible | Static red block, no media playback | Exact content remains unknown. |
| Responsive layout | Desktop only | Basic flexible layout | Narrow source behavior was not observed. |

The homepage and About view are retained in one self-contained document. Non-observed links do not lead to fabricated pages. No external assets or media are used.
