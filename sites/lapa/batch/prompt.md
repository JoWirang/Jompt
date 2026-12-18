# PROMPT 12 — SignalOps 50 (SaaS — film/VFX, rotoscoping automation)
# Source: Lapa Ninja — Published 2025-03-25 (Lapa Inspiration #13)
# Live: https://signalops50.example
# Lapa Ninja: https://signalops50.example
# Type: SaaS film/VFX, rotoscoping automation. Maker: SignalOps 50. Built on Webflow (cdn.prod.website-files.com assets) with Vimeo video embeds. No gallery score is published on the Lapa Ninja page.
# Note: no hex codes or font names are published by the gallery or the live site's text — colours and type are described, never invented.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

Data sources: Lapa Ninja gallery page https://signalops50.example (description and published date, fetched 22 Nov 2026); live site https://signalops50.example fetched 22 Nov 2026 (full text, 126 lines, 27 images, 10 Vimeo embeds) and verified live. The gallery description matches the live site's core claim ("rotoscoping an entire film takes hours, not weeks"), so no repositioning gap was found.

### 1. VISUAL DESIGN AUDIT
- Colours (described, no hex published): no colour values are published, so no hex is claimed. The visual character is dark, cinematic, and technical: the page is built around film footage, before/after mattes, and multi-channel EXR-style imagery, with huge condensed display type. The copy repeatedly pairs opposites ("SignalOps 50 DOES THE ROTO / ARTISTS DO THE ART", "LESS WAITING / MORE CREATING"), which implies a stark black-and-white system with one accent reserved for status labels ("Live", "Coming soon"). The rebuild should use a near-black background with white display type and light sections only where the copy demands contrast, with a single restrained accent for the "Live" badges; the exact palette is "described, no hex published".
- Typography: no font name is published. The type is the design: enormous condensed uppercase display lines ("SignalOps 50 DOES THE ROTO", "LESS WAITING MORE CREATING", "MATTES ARE JUST THE START") carry the page's argument, while body copy is small, plain, and technical (API jobs, EXR/ProRes delivery, Nuke/Resolve/Baselight). The rebuild should use one heavy condensed sans for the display lines and one neutral sans (or mono for the API/code details) for body copy, with an extreme size contrast between the two.
- Visual character: confident, film-industry, engineering-grade. The page speaks to VFX supervisors and colourists, not to general consumers: "Production grade mattes ready to drop into Resolve, Baselight, Nuke or any pipeline. Hours, not weeks." The mood is a post-production facility that happens to be software.
- Imagery: video-led — 10 Vimeo embeds (autoplay, loop, muted, background) plus before/after stills (guitar shots, layered mattes, depth stills), a SignalOps 50 logo mark, and corner SVG decorations. The before/after comparisons are the persuasive core: they show the work instead of describing it.

### 2. UI/UX AUDIT
- Navigation: the fetched text does not expose full nav labels, so the nav was not verified live; the page's own product list functions as its navigation (SignalOps 50 Portal, SignalOps 50 Roto V3.2, SignalOps 50 Depth V3, SignalOps 50 Upres, SignalOps 50 Color Convert, SignalOps 50 Key, SignalOps 50 Splines). The rebuild should include a minimal header (SignalOps 50 wordmark, Products / Enterprise / Download) and note the nav as not verified.
- User flow: product announcement (SignalOps 50 Roto V3.2) → the core promise (SignalOps 50 does the roto, artists do the art) → the two ways to work (SignalOps 50 Portal self-serve, or hand it off end-to-end) → scale proof (entire films and series) → security/trust → enterprise → quality → the product roadmap (live vs coming soon) → download CTA. The funnel is built for two buyers at once: the individual artist (Portal) and the facility (Enterprise).
- What did not render / was not verified: the videos themselves (only their embed URLs were visible), the before/after slider interaction, the exact pricing (no prices appeared in the fetched text, so none are claimed), and the footer were not observed; colour values and font names were not published.

### 3. LAYOUT & STRUCTURE AUDIT (top to bottom, as verified live)
1. Hero: "SignalOps 50 Portal. Automated End to End. Roto Full Movies. Roto Single Shots. Depth and Upscale. Any Prompt." plus an API example: "An API job on a sunset shot of two people. POST /jobs asks for people, one matte per person, with max_credits at 12. The job runs from awaiting upload to completed, and the download has a people matte plus one matte for each person."
2. Announcement "Introducing SignalOps 50 Roto V3.2": "SignalOps 50 Roto V3.2 is our newest model and a massive leap forward in automated rotoscoping. Better edges. Better occlusion handling where subjects overlap. Less flicker. And natural language prompts: describe what you need a matte for and SignalOps 50 Roto builds it. People. Skies. Animals. Cars. Hair. Eyes. Faces. Anything in your footage." and "Run an entire feature, series, or your dailies through it. Production grade mattes ready to drop into Resolve, Baselight, Nuke or any pipeline. Hours, not weeks." (The gallery description says the same thing in shorter form: "SignalOps 50 is a full service company specializing in automating rotoscoping for high volumes of footage. We can process your entire show, film or even dailies and deliver mattes as multi-channel EXRs or ProRes files, seamlessly integrating into your existing pipeline. With SignalOps 50, rotoscoping an entire film takes hours, not weeks.")
3. Manifesto: "SignalOps 50 DOES THE ROTO / ARTISTS DO THE ART" with before/after images and an arrow graphic.
4. Two ways to work: "Old Process" (twice, labelling the before/after comparisons) — "SignalOps 50 Portal is the SignalOps 50 desktop app. Upload your footage, write a prompt, and download production grade mattes for a single shot or an entire project." and "Prefer to hand it off? Send us your entire feature, series, or dailies and our team runs it end to end, delivering finished mattes to your pipeline spec under NDA. Studio projects also get new SignalOps 50 models first, before they reach the Portal."
5. Scale statement: "LESS WAITING / MORE CREATING" — "SignalOps 50 Roto processes entire films and series. Every person, every shot, delivered as production ready mattes built for color and VFX pipelines. Send a whole conform through and get it back in hours, not weeks."
6. Multi-channel mattes: a series of video/image pairs labelled "Multi-channel" with "PLACEHOLDER VIDEO" and "PLACEHOLDER IMAGE" labels visible in the fetched text (recorded verbatim — these labels appear in the live text fetch and may be CMS artefacts; the rebuild should not reproduce placeholder labels as visible content).
7. Trust line: "Works Anywhere, Secured Everywhere: SignalOps 50 mattes are platform agnostic and drop into any workflow. Our security program is designed to align with the MPA Content Security Best Practices and the Trusted Partner Network, and we always put ethics and creators first."
8. Enterprise: "Your Facility. Your Footage. Your Models." — "On prem deployments, VFX pull systems built around SignalOps 50 Roto and custom models trained on your production's footage. Under NDA. To your spec." with a "Contact us" link.
9. Quality: "Unparalleled quality — SignalOps 50 Roto V3.2 holds up where roto gets hard: overlapping subjects, fine hair, fast action. Edges stay clean and temporally stable, with dramatically less flicker frame to frame. And SignalOps 50 Depth V3, available today in the Portal, delivers production grade depth maps to the same standard. Both drop into your color and VFX pipeline with the precision your projects demand."
10. Roadmap — "MATTES ARE JUST THE START": "Live — SignalOps 50 Depth V3 — Production grade depth maps for entire reels. Available in the Portal today."; "Live — SignalOps 50 Upres — 2x and 4x AI upscaling for entire projects. Available in the Portal today."; "Coming soon — SignalOps 50 Color Convert — Generative AI color space conversion from 8-bit to cinema LOG/ACES."; "Coming soon — SignalOps 50 Key — Automated chroma key extraction at scale. Clean keys for entire projects."; "Coming soon — SignalOps 50 Splines — Turn any SignalOps 50 matte into editable splines your artists can art direct by hand."; "AND MORE".
11. Closing CTA: "Be Part of the Future of Post — SignalOps 50 is building the future of automated post-production. Rotoscoping, depth maps, and upscaling are live in SignalOps 50 Portal now, with color tools and more on the way. Download it and run your first project." with a "Download SignalOps 50 Portal" button.

### 4. COMPONENT AUDIT
- Hero with API example, announcement block (V3.2), manifesto display lines, before/after comparison pairs with "Old Process" labels, two-column "two ways to work" block, scale statement, multi-channel matte grid, trust line, enterprise block, quality block, a five-item roadmap list with "Live" / "Coming soon" status labels, and a closing download CTA. Consistency: strong — the huge condensed display lines repeat as the section device ("SignalOps 50 DOES THE ROTO / ARTISTS DO THE ART", "LESS WAITING / MORE CREATING", "MATTES ARE JUST THE START"), and the "Live" / "Coming soon" labels are used consistently as status badges. The "PLACEHOLDER VIDEO" / "PLACEHOLDER IMAGE" labels in the matte grid break the polish and are the one visible inconsistency.

### 5. RESPONSIVE DESIGN AUDIT
- Not verified. Only one desktop-size text fetch was performed on 22 Nov 2026; no mobile or tablet viewport was checked. The desktop app (SignalOps 50 Portal) is the product, so the marketing page's mobile behaviour matters less than usual, but it was still not verified.

### 6. DESIGN QUALITY & PROFESSIONALISM
- Very high. The page is written for professionals and respects them: an API example in the hero, named pipeline tools (Resolve, Baselight, Nuke), named standards (MPA Content Security Best Practices, Trusted Partner Network, multi-channel EXRs, ProRes), and a roadmap that honestly labels what is live and what is coming soon. The "artists do the art" positioning defuses the obvious AI-replacement anxiety instead of ignoring it.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- Performance: not measured; no load time or Lighthouse score is claimed. 10 autoplaying muted looping Vimeo background videos is a heavy page by construction — the main risk is total video weight and CPU on first load, and it was not measured.
- Accessibility: not verified. Risks, not verified as failures: autoplaying background video needs a pause control and a reduced-motion fallback; the huge condensed display type must meet contrast minimums at large sizes; before/after comparisons need text alternatives (not just images) so the quality claim is perceivable without sight; "Live" / "Coming soon" status must not be colour-only.

### 8. COMPETITIVE DESIGN ANALYSIS
- Against other AI VFX tools (usually a single demo video and a waitlist), SignalOps 50 wins on completeness: two buying paths, an API example, enterprise/on-prem, security credentials, and an honest roadmap. Against traditional roto vendors it wins on speed ("hours, not weeks") and loses on nothing visible — the page never claims a human roto house is slower in quality, only in time. Its closest rivals are other automated-roto products; SignalOps 50's edge is the breadth beyond roto (depth, upscaling, colour, keying, splines) presented as one platform.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. Location: Matte grid. Impact: "PLACEHOLDER VIDEO" and "PLACEHOLDER IMAGE" labels appear in the live text fetch, which reads as unfinished content on a page selling production-grade quality. Priority: High. Recommendation: replace the placeholders with real media or remove the grid items until the media exists.
2. Location: Pricing. Impact: no prices appeared in the fetched text, so a visitor who wants the Portal cannot tell what it costs. Priority: Medium. Recommendation: publish at least the Portal pricing model (or a clear "Contact us" path for pricing) — do not invent prices.
3. Location: Autoplay videos. Impact: 10 autoplaying background videos are heavy and can be distracting or inaccessible. Priority: Medium. Recommendation: lazy-load videos below the fold, pause off-screen videos, and add a pause control plus a reduced-motion fallback.
4. Location: "Old Process" labels. Impact: the label "Old Process" appears twice without explanation in the text fetch, so its meaning (the before state of a comparison) is unclear out of context. Priority: Low. Recommendation: label the pairs explicitly ("Before / After") alongside "Old Process".
5. Location: Enterprise. Impact: the enterprise block is short and its only action is "Contact us" with no detail on what happens next. Priority: Low. Recommendation: add one line on the enterprise process (NDA → pilot → deployment) without inventing specifics.
6. Location: Responsive. Impact: unverified at mobile/tablet sizes. Priority: Medium. Recommendation: verify the huge display lines scale down without overflow at 390 px.

### 10. IMPROVEMENT RECOMMENDATIONS
- Remove or replace every placeholder label in the matte grid before the next release.
- Publish the Portal pricing model or a clear pricing contact path.
- Lazy-load below-fold videos, pause off-screen ones, and add a pause control and reduced-motion fallback.
- Label before/after pairs explicitly as "Before / After".
- Verify the display lines at 390 px.

### 11. FINAL DESIGN AUDIT REPORT
- A. Overall: a strong, professional, engineering-grade SaaS page that earns trust with specifics (API example, pipeline names, security standards, honest roadmap) and is let down by visible placeholder labels in one grid.
- B. Visual: dark, cinematic, technical; huge condensed uppercase display lines as the signature device; palette and type not published, so described only.
- C. UI/UX: a two-buyer funnel (Portal self-serve and Enterprise handoff) with a clear download CTA; nav and pricing not verified live.
- D. Layout: hero/API → V3.2 announcement → manifesto → two ways to work → scale → matte grid → trust → enterprise → quality → roadmap → download CTA.
- E. Components: consistent display-line sections, before/after pairs, "Live"/"Coming soon" status labels, and a five-item roadmap; the placeholder labels are the inconsistency.
- F. Responsive: not verified.
- G. Issues: placeholder labels in the matte grid; no visible pricing; heavy autoplay video load; unexplained "Old Process" labels; unverified mobile.
- H. Roadmap: 1) clear the placeholders, 2) publish pricing, 3) tame the videos, 4) label before/after pairs, 5) verify mobile.
- I. Design system: near-black background, white condensed uppercase display type, small plain body copy, mono for API/code details, "Live" and "Coming soon" as text status badges, before/after as the core visual pattern.
- J. Final recommendation: rebuild as a single-page film/VFX SaaS site following the live copy exactly, with the V3.2 announcement and the roadmap as the structural spine; do not reproduce the placeholder labels as visible content.
- Scores (own judgement, 1–10): Visual Quality 9, UI Consistency 8 (placeholder labels), UX Quality 8, Typography 9, Layout 9, Accessibility 6 (not verified), Responsive Design 5 (not verified), Overall Professionalism 9.

---

## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "SignalOps 50" website exactly as described below.

COLOURS: described, no hex published. Near-black background with white display type as the dominant scheme, light sections only where the copy demands contrast, and a single restrained accent reserved for the "Live" status badges. Before/after film imagery supplies the colour. Do not invent hex codes; keep the system stark, cinematic, and black-and-white-led.

TYPOGRAPHY: no font name is published — use one heavy condensed sans-serif for the huge uppercase display lines and one neutral sans-serif for body copy, with a monospace face for the API/code details only. Display lines are enormous and uppercase; body copy is small, plain, and technical.

LAYOUT (top → bottom):
1. Header (minimal, not verified live — keep it restrained): "SignalOps 50" wordmark left; nav (Products, Enterprise, Download) right.
2. Hero: headline "SignalOps 50 Portal. Automated End to End. Roto Full Movies. Roto Single Shots. Depth and Upscale. Any Prompt." plus an API example block: "An API job on a sunset shot of two people. POST /jobs asks for people, one matte per person, with max_credits at 12. The job runs from awaiting upload to completed, and the download has a people matte plus one matte for each person."
3. Announcement: "Introducing SignalOps 50 Roto V3.2" — "SignalOps 50 Roto V3.2 is our newest model and a massive leap forward in automated rotoscoping. Better edges. Better occlusion handling where subjects overlap. Less flicker. And natural language prompts: describe what you need a matte for and SignalOps 50 Roto builds it. People. Skies. Animals. Cars. Hair. Eyes. Faces. Anything in your footage." and "Run an entire feature, series, or your dailies through it. Production grade mattes ready to drop into Resolve, Baselight, Nuke or any pipeline. Hours, not weeks."
4. Manifesto display lines: "SignalOps 50 DOES THE ROTO" / "ARTISTS DO THE ART" with before/after image pairs labelled "Before" and "After".
5. Two ways to work, two columns: "SignalOps 50 Portal is the SignalOps 50 desktop app. Upload your footage, write a prompt, and download production grade mattes for a single shot or an entire project." and "Prefer to hand it off? Send us your entire feature, series, or dailies and our team runs it end to end, delivering finished mattes to your pipeline spec under NDA. Studio projects also get new SignalOps 50 models first, before they reach the Portal."
6. Scale statement: display lines "LESS WAITING" / "MORE CREATING" with copy "SignalOps 50 Roto processes entire films and series. Every person, every shot, delivered as production ready mattes built for color and VFX pipelines. Send a whole conform through and get it back in hours, not weeks."
7. Multi-channel mattes grid: a grid of video/image pairs showing multi-channel mattes (use real media slots; do not reproduce any placeholder labels as visible content).
8. Trust line: "Works Anywhere, Secured Everywhere: SignalOps 50 mattes are platform agnostic and drop into any workflow. Our security program is designed to align with the MPA Content Security Best Practices and the Trusted Partner Network, and we always put ethics and creators first."
9. Enterprise: heading "Your Facility. Your Footage. Your Models." with copy "On prem deployments, VFX pull systems built around SignalOps 50 Roto and custom models trained on your production's footage. Under NDA. To your spec." and a "Contact us" link.
10. Quality: heading "Unparalleled quality" with copy "SignalOps 50 Roto V3.2 holds up where roto gets hard: overlapping subjects, fine hair, fast action. Edges stay clean and temporally stable, with dramatically less flicker frame to frame. And SignalOps 50 Depth V3, available today in the Portal, delivers production grade depth maps to the same standard. Both drop into your color and VFX pipeline with the precision your projects demand."
11. Roadmap: display lines "MATTES ARE JUST THE START" followed by five items: "Live — SignalOps 50 Depth V3 — Production grade depth maps for entire reels. Available in the Portal today."; "Live — SignalOps 50 Upres — 2x and 4x AI upscaling for entire projects. Available in the Portal today."; "Coming soon — SignalOps 50 Color Convert — Generative AI color space conversion from 8-bit to cinema LOG/ACES."; "Coming soon — SignalOps 50 Key — Automated chroma key extraction at scale. Clean keys for entire projects."; "Coming soon — SignalOps 50 Splines — Turn any SignalOps 50 matte into editable splines your artists can art direct by hand."; then "AND MORE".
12. Closing CTA: heading "Be Part of the Future of Post" with copy "SignalOps 50 is building the future of automated post-production. Rotoscoping, depth maps, and upscaling are live in SignalOps 50 Portal now, with color tools and more on the way. Download it and run your first project." and a "Download SignalOps 50 Portal" button.
13. Footer: "SignalOps 50" wordmark, nav repeated, copyright line.

ANIMATIONS & INTERACTIONS (required): the huge display lines reveal word by word on scroll; the before/after pairs use a draggable comparison slider; background videos autoplay muted and looped but pause automatically when scrolled out of view, with a visible pause control and a `prefers-reduced-motion` fallback that shows a still frame; the roadmap items fade in one by one; the "Live" badges have a subtle steady dot, the "Coming soon" badges are static.

ROBUSTNESS (required, a fix from the audit): never render placeholder labels ("PLACEHOLDER VIDEO" / "PLACEHOLDER IMAGE") as visible content — any grid slot without real media must be omitted; lazy-load all videos below the fold; give every before/after pair a text alternative describing the comparison; make "Live" / "Coming soon" status text-based, not colour-only; ensure the huge display lines scale down without overflow at 390 px.

RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
