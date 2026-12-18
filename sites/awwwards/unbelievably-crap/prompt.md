# PROMPT 10 — Aurelia Lab Group (Experimental / Humor — Designer Portfolio)
# Source: Webcraft Awards — Site of the Day, 29 Oct 2026 (SOTD score 7.44/10)
# Live: LIVE-VERIFIED — https://aurelialabgroup.example (title: "Aurelia Lab Group - Digital Designer"). Observed live in a real browser 22 Nov 2026, 18:02–18:40 GMT+2 (site clock). Pages: Home https://aurelialabgroup.example , Work https://aurelialabgroup.example , Gallery https://aurelialabgroup.example , Error https://aurelialabgroup.example . No sign-in, form submit, or purchase during observation.
# Webcraft Awards: https://aurelialabgroup.example
# Type: Experimental / Humor. Portfolio of digital designer and art director Aurelia Lab Group, told as a case file about himself. Webcraft Awards jury: Design 7.66, Usability 6.89, Creativity 7.84, Content 7.45. Developer Award 6.76/10 (Semantics 6.60, Animations 7.80, Accessibility 6.00, WPO 6.80, Responsive 6.60, Markup 6.60). Webcraft Awards community users scored it 8.40/10.
# Note: no hex codes or font names are published on the Webcraft Awards gallery page (it only states a 2-colour palette) — colours and type are described in words, never invented. No duration, delay, easing, keyframe, or library name is verified from the live site's source (view-source could not be opened, no DevTools in the observation browser, pixel-program capture timed out twice) — none is invented here. "MOTIONLIB" and "WEBGL / WEBGPU" appear only inside the site's own awards list ("MOTIONLIB SOTD", "MOTIONLIB SOTW", "WEBGL / WEBGPU SOTD"); that is NOT evidence of any library loaded on the page, so no library (MOTIONLIB / Three.js / Barba) is claimed as verified from the live site. The central figure behaves like a halftone 3D model in a WebGL/Three.js style — that is a visual impression only, not a verified technical fact.

## AUDIT RESULTS — 11 SECTIONS (live observation, 22 Nov 2026, 18:02–18:40 GMT+2)

### 1. VISUAL DESIGN AUDIT
- Colours: described, no hex published. Background is pure black on Home, Work, and Gallery; white text and white halftone figure. Accents: a saturated bright red — full-screen on the Home loading intro and across the whole Error page, plus a small red dot before the GMT+2 clock; cyan/turquoise only in the horizontal band on the Error page; strong red/green/blue chromatic-aberration fringing and orange/blue halftone colouring on the central 3D figure on Home and on some Work cards; grey for small labels and for the dark-grey strip of the bottom nav bar on Home. No other background colour was seen.
- Typography: almost entirely small, uppercase, monospaced / mono-like type, white on black, about 8–12 px for HUD labels, manifesto, and nav, with generous line spacing in the manifesto. The Error page is the exception: a large, heavy, black sans-serif "404" glyph on red, with small black mono fragments and a cyan band in small mono.
- Visual character: bold, quirky, deliberately abrasive — a portfolio that performs its own title. The verified gallery description: "Aurelia Lab Group is a catalyst for catharsis through bold, quirky visual character. Built to crave the unknown, not repeat the known." It reads as an interactive manifesto rather than a project list. The site is a fixed HUD frame around a sticky halftone 3D figure, with scanlines and glitch/scramble text throughout.
- Imagery: the hero is a full-body figure of the designer himself (cap, sweatshirt, jeans, holding a phone/camera to his face), rendered as a dense halftone-dot figure with strong red/green/blue chromatic-aberration fringing, standing over a dotted halftone ground/terrain. No stock photography. Home / Gallery / Error contain 0 decoded HTML images — all visuals there are canvas/CSS; Work contains 24 decoded HTML images (screenshots of websites/projects) in one check, 0 pending, 0 unavailable. No library behind the figure is verified from source — do not claim Three.js, custom shaders, MOTIONLIB, or Barba as verified live-site facts. Earlier coverage claims ("cursor punches holes in the surface", "white head silhouette", "red slabs, barcodes", opening line "design is dead", "page ends in red, telling you to find your way out") were NOT observed on the live site as described — see §11-G. The live opening line is "CASE FILE: THE MAN BEHIND THE IMAGE" (see §3).

### 2. UI/UX AUDIT
- Navigation: there is no conventional header. A fixed bottom nav bar appears on Home, Work, and Gallery: bottom-left "INDEX +  WORK +  GALLERY +  ERROR +" (mono uppercase, "+" separators); bottom-right "GMT+2" with a small red dot and a live ticking clock (e.g. 18:40:07); at the far bottom-right a white pill button "DON'T CONTACT ME" in black type. "SCROLL" appears in small type at the right edge on Home and Work. The Error page has no bottom nav, no clock, and no contact button. Clicking "DON'T CONTACT ME" (tested on Gallery) does not navigate or open any form — its label only scrambles itself (see §3, Animations item 8). There is no contact form, email, or link exposed anywhere; no footer, no social links, no search.
- User flow: land on Home (red loading intro → black HUD hero) → scroll the manifesto → Work (separate page via bottom nav, masonry grid of project screenshots) → Gallery (separate page, one tall image, BACK/NEXT) → Error (separate page, red glitch 404). There is no footer and no exit line at the end of Home — the manifesto ends in black empty space. The red page is the separate Error page, not a Home footer.
- Honest note: this audit is from live browser observation (22 Nov 2026, 18:02–18:40 GMT+2), not from the gallery page alone. Live navigation, pages, copy, and behaviour below were observed directly. Responsive behaviour was not observed (desktop only); no mobile or tablet viewport was checked.

### 3. LAYOUT & STRUCTURE AUDIT (top to bottom, per page — live structure)
The live site is FOUR separate pages (Home / Work / Gallery / Error), not one long single page. There is no footer on any page. Section order below is the observed live order.

#### HOME — https://aurelialabgroup.example
Only one Home section: a fixed HUD hero plus one scrolling manifesto. No About / Services / Contact section exists.
1. Loading intro (trigger: load): solid bright-red screen, with a jagged/torn black edge rising from below like a curtain; bottom-left HUD "PROTOCOL 00039 / WARNING / NOT FOUND / 2026 // ETERNITY" and "000" / "100" with a thin progress bar. After about 5 seconds (observed waiting time only, not a value read from code) it resolves into the black HUD hero.
2. Hero / fixed HUD frame (visible after the intro, before scrolling):
   - Top-left: dotted mini-map panel with a small white silhouette of a standing man, "X 999" / "Y 999", and below it "ENEMY DETECTED MF //" and "I AM WATCHING YOU GET OUT".
   - Top-right: a scrolling awards list under the heading "UI/UX DESIGNER // CONCEPTUALIST", listing e.g. "WEBCRAFT HONORABLE MENTION X1", "WEBCRAFT PRODUCT HONORS X1", "CSS SOTD X1", "STYLE AWARDS INNOVATION X1", "STYLE AWARDS UI X1", "PIXELRANK SITE OF THE DAY X1", "PIXELRANK SOTD X1", "MOTIONLIB SOTD X1", "[14] IN TOTAL", then "DAOISM SYSTEMS / PIXEL HONORS SOTD X3", and then, as scrolled, "NOCTURNAL DREAM", "PIXEL HONORS SOTD", "STYLE AWARDS SOTD", "STYLE AWARDS SPECIAL KUDOS", "STYLE AWARDS UX", "DESIGNFEED PICKED", "MOTIONLIB SOTW", "WEBGL / WEBGPU SOTD", "[11] IN TOTAL", "[10] IN TOTAL", "ART DIRECTION // VISIONAIR", "ELECTRO". ("MOTIONLIB" and "WEBGL / WEBGPU" here are award names in the site's own list, not evidence of libraries used.)
   - Mid-left / mid-right: "47.1200° N" and "019.4500° E" with "//" marks.
   - Bottom-left: second HUD panel, "ENEMY DETECTED MF / I AM WATCHING YOU GET OUT", "PROTOCOL 00039 / WARNING NOT FOUND / 2026 // ETERNITY", "999" / "100" plus a thin horizontal progress bar.
   - Centre: full-body figure of a man in a cap, sweatshirt, and jeans, holding a phone/camera to his face, rendered as a dense halftone-dot 3D figure with strong red/green/blue chromatic-aberration fringing. At the very bottom centre, a dotted halftone ground/terrain rises.
   - Fixed bottom nav (see §2) and "SCROLL" in small type at the right edge.
3. Manifesto (scrolling, two narrow columns around the central figure once scrolling starts). Headline and copy verbatim as read from the page (rendered lines; the page's text layer also sometimes shows digit/block substitutions on some lines — see Glitch note below the manifesto):
   Headline: "CASE FILE: THE MAN BEHIND THE IMAGE"
   "The FIRST MISTAKE WAS ASSUMING Aurelia Lab Group WAS LOOKING FOR SOMETHING."
   "HE WASN'T."
   "HE WAS LOOKING FOR WHAT WAS HIDING."
   "THERE'S A DIFFERENCE."
   "Aurelia Lab Group WAS A DESIGNER. CREATIVE UI/UX, VISUAL SYSTEMS, MOTION."
   "THE KIND OF WORK WHERE EVERYTHING IS SUPPOSED TO HAVE A REASON"
   "HE TOOK THAT PART SERIOUSLY."
   "PERHAPS TOO SERIOUSLY."
   "A SHAPE WAS NEVER JUST A SHAPE. TYPE WAS NEVER JUST TYPE."
   "MOTION HAD A PURPOSE, EVEN WHEN THE PURPOSE WAS SIMPLY TO MAKE YOU FEEL THAT SOMETHING HAD SHIFTED."
   "HE HAD LITTLE INTEREST IN THE OBVIOUS ANSWER."
   "THE OBVIOUS ANSWER HAD USUALLY BEEN DONE BEFORE."
   "HE PREFERRED THE UNCOMFORTABLE ONE."
   "THE ONE THAT MADE THE ROOM QUIETER."
   "THE ONE THAT MADE SOMEONE STOP AND LOOK AGAIN."
   "THAT WAS USUALLY ENOUGH."
   "Aurelia Lab Group UNDERSTOOD SOMETHING MOST PEOPLE IN HIS FIELD EVENTUALLY FORGOT."
   "ATTENTION IS NOT GIVEN."
   "IT IS TAKEN."
   "AND ONCE YOU HAVE IT, YOU HAD BETTER HAVE SOMETHING WORTH SHOWING."
   "HE WAS NEVER PARTICULARLY INTERESTED IN MAKING THINGS MERELY ATTRACTIVE."
   "PRETTY THINGS DISAPPEAR QUICKLY."
   "THEY GET APPROVED. THEY GET LAUNCHED. THEY GET REPLACED."
   "HE WANTED SOMETHING WITH A PULSE."
   "SOMETHING THAT COULD SURVIVE THE FIRST IMPRESSION."
   "SOMETHING THAT COULD STILL SAY SOMETHING AFTER THE NOVELTY HAD WORN OFF."
   "SOMETIMES THAT MEANT STRIPPING A DESIGN DOWN UNTIL ALMOST NOTHING REMAINED."
   "SOMETIMES IT MEANT ADDING ONE THING TOO MANY."
   "A STRANGE TRANSITION."
   "AN UNEXPECTED TYPEFACE."
   "A DETAIL NOBODY ASKED FOR."
   "THE KIND OF DECISION THAT MAKES SOMEONE SAY, WHY IS THIS HERE?"
   "EXACTLY."
   "THAT WAS THE POINT."
   "Aurelia Lab Group DIDN'T BELIEVE EVERY PROBLEM NEEDED A SAFE SOLUTION."
   "SOME PROBLEMS NEEDED A BETTER QUESTION."
   "PHOTOGRAPHY CAME NATURALLY AFTER THAT."
   "OR MAYBE IT HAD BEEN THERE ALL ALONG."
   "Aurelia Lab Group CARRIED A CAMERA AND LOOKED AT THE WORLD THROUGH A FRAME, REDUCING STREETS, ROOMS, PEOPLE AND ACCIDENTS OF LIGHT INTO SOMETHING DELIBERATE."
   "A SHADOW FELL ACROSS A WALL."
   "A STRANGER DISAPPEARED AROUND A CORNER."
   "A REFLECTION APPEARED WHERE THERE SHOULDN'T HAVE BEEN ONE."
   "A PERFECTLY ORDINARY MOMENT BECAME IMPOSSIBLE TO EXPLAIN."
   "HE TOOK THE PICTURE."
   "THAT WAS HIS WAY OF DEALING WITH THINGS."
   "NOT DOCUMENTING THEM."
   "INTERFERING WITH THEM."
   "HE PHOTOGRAPHED THE THINGS MOST PEOPLE WALKED PAST."
   "NOT BECAUSE THEY WERE RARE."
   "BECAUSE THEY WEREN'T."
   "THE ORDINARY WAS WHERE THINGS HID BEST."
   "A KITCHEN AT THE WRONG HOUR."
   "A STREET AFTER EVERYONE HAD GONE HOME."
   "SOMEONE STANDING BENEATH A LIGHT THAT MADE THEM LOOK LIKE SOMEBODY ELSE."
   "NOTHING DRAMATIC."
   "NOTHING WORTH MENTIONING."
   "UNTIL YOU LOOKED AT THE PHOTOGRAPH."
   "THEN IT STAYED WITH YOU."
   "THAT SEEMED TO BE Aurelia Lab Group'S PARTICULAR TALENT."
   "MAKING THE INSIGNIFICANT DIFFICULT TO FORGET."
   "DESIGN. PHOTOGRAPHY. IMAGE. INTERFACE."
   "DIFFERENT DISCIPLINES."
   "SAME INSTINCT."
   "FIND THE TENSION."
   "PUSH IT FURTHER."
   "KNOW WHEN TO STOP."
   "AND, MORE IMPORTANTLY, KNOW WHEN NOT TO."
   "HE WASN'T AFRAID OF RESTRAINT."
   "HE SIMPLY REFUSED TO CONFUSE RESTRAINT WITH FEAR."
   "THERE WAS A DIFFERENCE BETWEEN KNOWING SOMETHING WAS ENOUGH AND BEING TOO AFRAID TO MAKE IT MORE."
   "HE KNEW THE DIFFERENCE."
   "AT LEAST MOST OF THE TIME."
   "Aurelia Lab Group HAD A PROBLEM WITH THINGS THAT ALMOST WORKED."
   "ALMOST GOOD."
   "ALMOST FINISHED."
   "ALMOST ORIGINAL."
   "ALMOST RIGHT."
   "THOSE WERE THE THINGS THAT SURVIVED BECAUSE NOBODY COULD QUITE JUSTIFY KILLING THEM."
   "HE COULD."
   "SOMETIMES BRUTALLY."
   "A WEAK IDEA DIDN'T BECOME STRONGER BECAUSE YOU SPENT ANOTHER WEEK POLISHING IT."
   "A BAD DIRECTION DIDN'T BECOME GOOD BECAUSE EVERYONE HAD ALREADY INVESTED IN IT."
   "AND FAMILIAR DIDN'T BECOME ORIGINAL BECAUSE YOU CHANGED THE COLOR."
   "Aurelia Lab Group KNEW THIS."
   "HE ACTED ACCORDINGLY."
   "IT MADE HIM DIFFICULT TO IMPRESS."
   "IT ALSO MADE HIM DIFFICULT TO STOP."
   "BECAUSE ONCE HE FOUND THE THING THAT WASN'T WORKING, HE COULDN'T UNSEE IT."
   "AND ONCE HE COULDN'T UNSEE IT, SOMEBODY HAD TO FIX IT."
   "USUALLY HIM."
   "THERE WAS NO GRAND PHILOSOPHY BEHIND ANY OF IT."
   "NO MANIFESTO."
   "NO CAREFULLY CONSTRUCTED MYTHOLOGY."
   "JUST AN UNREASONABLE AMOUNT OF CURIOSITY."
   "AND A REFUSAL TO LEAVE THINGS ALONE."
   "HE WANTED TO KNOW WHY SOMETHING WORKED."
   "WHY SOMETHING DIDN'T."
   "WHY ONE FRAME FELT ALIVE WHILE ANOTHER, ALMOST IDENTICAL, FELT COMPLETELY DEAD."
   "WHY ONE WORD LOOKED RIGHT AND ANOTHER LOOKED LIKE IT WAS LYING."
   "WHY A PHOTOGRAPH TAKEN BY ACCIDENT COULD SOMETIMES MEAN MORE THAN ONE TAKEN WITH AN ENTIRE PLAN BEHIND IT"
   "HE KEPT ASKING."
   "THEN HE KEPT MAKING."
   "THAT WAS THE DANGEROUS PART."
   "MOST PEOPLE STOP AT THE QUESTION."
   "Aurelia Lab Group DIDN'T."
   "HE TURNED THE QUESTION INTO SOMETHING."
   "A SCREEN."
   "A SYSTEM."
   "A PHOTOGRAPH."
   "A MOMENT."
   "SOMETIMES A PROBLEM."
   "SOMETIMES A SOLUTION."
   "OCCASIONALLY BOTH."
   "AND PERHAPS THAT'S WHAT THE WORK WAS REALLY ABOUT."
   "NOT DESIGN."
   "NOT PHOTOGRAPHY."
   "NOT EVEN THE IMAGE ITSELF."
   "THE MOMENT WHEN SOMETHING ORDINARY BECOMES IMPOSSIBLE TO IGNORE."
   "Aurelia Lab Group DOESN'T CREATE THINGS TO BE UNDERSTOOD."
   "HE CREATES THEM TO LEAVE A MARK."
   The manifesto ends there, with black empty space below and no footer.
   Glitch note (do NOT "clean up" the copy above): the page's text layer sometimes shows digit/block substitutions on some lines, e.g. "HE WAS 0LOOKING FOR WHAT 3WAS HIDING.", "THE KIND OF WORK WHERE EVERYTHING IS SUPPOSED TO HAVE A REASON0", "THE OB9VIOUS ANSWER…", and a truncated final word "…PLAN BEHI". The lines as rendered in screenshots are mostly clean, so the substitutions appear to be part of a glitch/scramble layer, not ordinary typos — record them as a glitch effect. It cannot be confirmed from outside which substitutions are intentional. Do not "fix" the verbatim copy into a clean version.

#### WORK — https://aurelialabgroup.example
Top of the page: black, only a small centred halftone RGB figure (about 150 px tall, looking at a phone) and "SCROLL" at the right edge. On scrolling, a dense three-column masonry grid of website/project screenshots appears (24 HTML images decoded in one check). Cards are staggered, with a thin horizontal scanline overlay across the whole page and small grey mono labels such as "2026 // // 001" at card corners. Project imagery includes a man in a red suit, a woman's face, "MARCEL BREUER", two iPhones "74 / 25", orange "FUJIFILM INSTAX WIDE EVO", "EMERGING SYSTEMS OF THE FUTURE" with an RGB ring, "DAOISM SYSTEMS", a red card "FIND YOUR WAY OUT OF HERE", and a white bottle/vase. The page list contains 41 numbered items, 001–041, dated 2024, 2025, and 2026 (001–010 mostly 2026, 021–041 mostly 2024), then repeats 001 at the end. A small white halftone silhouette of the man stays fixed in the middle gap between cards while the grid scrolls. Near the bottom, the figure becomes a larger white halftone man, hands in pockets, standing on dotted ground. There is no section heading and no project title shown as readable text in the viewport — titles exist only inside the screenshot images. Fixed bottom nav as on Home.

#### GALLERY — https://aurelialabgroup.example
One single, tall, narrow, dark monochrome image centred in the viewport (a man in a suit, standing, face partly in shadow, in a dark smoky/foggy setting), with a scanline/glitch overlay. No caption, number, or title. "BACK" at the mid-left edge and "NEXT" at the mid-right edge, in small white uppercase type. Clicking NEXT swaps to the next dark image of a man in a suit (three different images seen); the URL does not change. Bottom nav as on Home/Work.

#### ERROR — https://aurelialabgroup.example
The only DOM element on the page is the heading: "404 — you are lost. here's your ticket back home, my wayward son." Visually this is a bright-red full-screen glitch screen, not a plain black 404: a large distorted black "404" glyph / crosshair-like shape, horizontal scanlines, small black mono text fragments including "THROUGH ALL POSSIBLE TRACKS YOU STUMBLED UPON A CERTAIN ONE THAT NO ONE ESCAPES FROM" and "STATUS: ACTIVE", a horizontal cyan/turquoise band reading "/// THIS PAGE HAS BEEN DAMAGED & WENT 404 ///", and a black "GO HOME" bar in the centre. No navigation, clock, or contact button. The "GO HOME" bar is visible but is not registered as a link in the page structure (not clicked during observation).

#### ANIMATIONS & INTERACTIONS — observed one by one (no invented timing values)
1. Home loading intro (trigger: load): solid bright-red screen, jagged/torn black edge rising from below like a curtain, bottom-left HUD "PROTOCOL 00039 / WARNING / NOT FOUND / 2026 // ETERNITY" and "000" / "100" with a progress bar; after about 5 seconds (observed waiting time only, not a code value) it resolves into the black HUD hero.
2. Scroll-driven 3D figure, Home (trigger: scroll position): the central halftone figure stays sticky in the centre while the manifesto scrolls. Top: facing forward, phone/camera to face, RGB halftone. Mid-scroll: rotates to side profile, head bowed, arms crossed/holding something. Bottom: facing forward again, hands in pockets, predominantly blue/orange halftone, standing on dotted ground. REVERSIBLE on scrolling up — scrolling up one page from the bottom returns the figure to the profile/phone pose and the earlier manifesto lines return. Moving properties: rotation on the vertical axis, pose, colour/fringing, slight vertical/scale change; position stays centred.
3. Manifesto scroll (trigger: scroll): the two-column text starts below the fold and moves up at normal scroll speed, splitting left/right around the figure, passing behind/in front of its lower legs first, then flanking it. Reversible on scrolling up.
4. Awards list, top-right (trigger: scroll): the awards column moves up as the page scrolls, showing award groups and totals in sequence ([14], [11], [10] IN TOTAL, etc.).
5. Mini-map HUD, top-left (scroll/time): panel is fixed; its "Y" readout changes from "Y 999" at the top to "Y 499" after scrolling, while "X 999" stays. The white silhouette inside stays.
6. Progress HUD, bottom-left (trigger: scroll): the thin progress bar fills left-to-right as the manifesto is scrolled (nearly empty at the top, about 60% in the middle, about 90% near the bottom); "999" / "100" and "PROTOCOL 00039 …" stay fixed.
7. Live clock (time loop, 1 second): the GMT+2 clock in the bottom nav ticks every second (seen 18:02:15 → 18:40:07 during the visit), with a red dot before it.
8. Text-scramble / glitch (load, click, hover): nav labels and the "DON'T CONTACT ME" button sometimes render as block/digit characters, e.g. "▛▀W▙▙K", "▟▛▛▖▚"; clicking "DON'T CONTACT ME" (Gallery) does not navigate or open a form — its label scrambles directly to "▖▝▚ ▄▗C ▜▛▖▛T ░▝". One hover attempt on a nav link was reported by the browser as target_blocked, possibly by an overlay canvas; clicking the same link worked. The same substitutions were still present after waiting 5 seconds at the top, so this is not continuous per-second re-randomisation in the text layer as read. Manifesto text-layer substitutions are listed in the Glitch note above.
9. Smooth / inertial scroll (trigger: scroll): every scroll action takes several seconds to settle and often times out in the browser tool ("outcome unknown (deadline)"), consistent with a heavy smooth-scroll/inertia effect. Library and easing were not read from source.
10. Work grid (trigger: scroll): the three-column grid scrolls normally; the small white silhouette of the man stays fixed in the middle gap between cards, and cards have a static scanline overlay. Lower down, the figure is larger and white halftone.
11. Gallery carousel (trigger: click): BACK/NEXT swap the tall centred dark image, with no URL change and no visible caption/number change; between screenshots the change looks immediate; no slide/fade duration was observed.
12. Error glitch loop (time loop): red screen, large black 404 glyph/crosshair, and scanlines keep shifting position over time; after waiting 5 seconds the composition had moved (crosshair in a different place) and did not settle into a plain black 404 page.
13. Idle figure, Work/Home: no separate idle bobbing/rotation was observed when the page was left still for 5 seconds at the top of Home, other than the ticking clock.

### 4. COMPONENT AUDIT
- Loading intro: red screen, torn black edge rising from below, "PROTOCOL 00039 / WARNING / NOT FOUND / 2026 // ETERNITY", "000" / "100", thin progress bar.
- Fixed HUD frame (Home): top-left dotted mini-map panel (white silhouette, "X 999" / "Y 999", "ENEMY DETECTED MF //" / "I AM WATCHING YOU GET OUT"); top-right scrolling awards list under "UI/UX DESIGNER // CONCEPTUALIST"; mid-left/mid-right coordinates "47.1200° N" / "019.4500° E" with "//"; bottom-left second HUD panel ("ENEMY DETECTED MF / I AM WATCHING YOU GET OUT", "PROTOCOL 00039 / WARNING NOT FOUND / 2026 // ETERNITY", "999" / "100", thin progress bar); central sticky halftone 3D figure over dotted ground; "SCROLL" at the right edge.
- Manifesto: two narrow columns of small mono uppercase text scrolling around the central figure (full verbatim copy in §3).
- Fixed bottom nav (Home/Work/Gallery): "INDEX +  WORK +  GALLERY +  ERROR +" (bottom-left), "GMT+2" + red dot + live ticking clock (bottom-right), white pill "DON'T CONTACT ME" (far bottom-right, black type; click only scrambles its own label, no navigation/form).
- Work grid: three-column staggered masonry of project-screenshot cards, wide black gutters, thin horizontal scanline overlay, small grey mono corner labels (e.g. "2026 // // 001"), small fixed white halftone silhouette in the middle gap, larger white halftone figure with hands in pockets near the bottom.
- Gallery viewer: one tall centred dark monochrome image, scanline/glitch overlay, edge buttons "BACK" (mid-left) and "NEXT" (mid-right), no caption/number/title, URL unchanged on swap.
- Error page: red full-screen glitch composition — large distorted black "404" glyph/crosshair, horizontal scanlines, small black mono fragments ("THROUGH ALL POSSIBLE TRACKS YOU STUMBLED UPON A CERTAIN ONE THAT NO ONE ESCAPES FROM", "STATUS: ACTIVE"), cyan/turquoise band "/// THIS PAGE HAS BEEN DAMAGED & WENT 404 ///", black "GO HOME" bar in the centre (visible, not a registered link in the page structure).
- Consistency: everything shares the same glitchy system-message language — black grounds, white mono type, red, scanlines, numbered fragments. No conventional header, hero headline, card grid on Home, form, contact component, or footer was observed anywhere.

### 5. RESPONSIVE DESIGN AUDIT
- Not verified. Observation was desktop only; no mobile or tablet viewport was checked, so no responsive behaviour is claimed. Two negative signals from the gallery record: coverage states it is "best viewed on desktop", and the Developer Award scored Responsive Design 6.60/10 (joint-lowest with Semantics and Markup). Do not invent mobile behaviour.

### 6. DESIGN QUALITY & PROFESSIONALISM
- Creativity 7.84 is the highest jury sub-score and the point of the site — the concept is fully committed, and the self-deprecating title is the brand. Usability 6.89 is the lowest jury sub-score, which is the honest price of the concept: a portfolio that is deliberately hard to use. The community scored it 8.40/10, well above the jury. It is professional precisely because the "Aurelia Lab Group" is designed, not accidental — every element (loader, error page, anti-contact button) is considered. The live observation confirms the commitment: the manifesto is a complete, carefully written case file, and the HUD/figure system is consistent across all four pages.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- The weakest Developer Award in this batch (6.76/10 overall). Accessibility 6.00/10 is the lowest single dev sub-score in the batch — a canvas-led site with glitch aesthetics and dense small mono text is near-unusable with a keyboard or screen reader. WPO 6.80/10 reflects the heavy visual load. Semantics 6.60 and Markup 6.60 confirm the page is largely canvas with thin HTML (the Error page's only DOM element is its single 404 heading). No reduced-motion or text alternative was verified.
- Observed performance (live): scrolling is heavy — every scroll action takes several seconds to settle and often times out in the browser tool; after scrolling Work, two separate Work tabs stopped responding to browser reads for several minutes (a third Work tab in the same window then scrolled and rendered the grid fine, so this is intermittent/heavy, not a permanent failure). Scrolling back on Home also repeatedly timed out before settling. No image failed to load (Work: 24 decoded, 0 pending, 0 unavailable; Home/Gallery/Error: 0 HTML images, all visuals canvas/CSS) and no page failed to load except the intentional Error page.

### 8. COMPETITIVE DESIGN ANALYSIS
- Versus conventional designer portfolios (grid of case studies, clean type), Aurelia Lab Group wins on memorability and loses on usability by design — it is a manifesto that happens to contain a portfolio, where peers are portfolios that happen to have a manifesto line. Versus other experimental portfolios, its differentiator is the case-file framing of the designer himself (halftone scan, coordinates, awards as evidence, live clock, protocol readouts) rather than abstract WebGL decoration. Its weakness versus peers is practical: a hiring manager cannot quickly scan the work — on the Work page no project title is readable as text at all (titles exist only inside the screenshot images), and the list even repeats entries (see §11-G).

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. Location: Whole site — live URL not found / live content not verifiable. Impact: the portfolio cannot be reviewed, linked or rebuilt faithfully. Priority: High. Recommendation: locate the official live URL (likely via the designer's own domain or social profiles) and re-audit against the live DOM before any rebuild.
2. Location: Accessibility (dev score 6.00/10, lowest in the batch). Impact: the canvas-led experience likely excludes keyboard and screen-reader users entirely. Priority: High. Recommendation: in the rebuild, mirror every section in semantic HTML with real headings and a text alternative for the 3D scan.
3. Location: Responsive (6.60/10) and "best viewed on desktop". Impact: the experience likely degrades or breaks on phones, where most portfolio traffic arrives. Priority: High. Recommendation: design a simplified mobile path (scan → manifesto → work list → contact) instead of shrinking the desktop shaders.
4. Location: Usability (jury 6.89, lowest jury sub-score). Impact: visitors may not find the work — the portfolio's actual purpose. Priority: Medium. Recommendation: keep the manifesto, but make the Work page reachable within one action from the hero and label it plainly.
5. Location: Performance (WPO 6.80/10). Impact: Three.js + custom shaders + MOTIONLIB + Barba is heavy; the loader may dominate the first impression. Priority: Medium. Recommendation: lazy-load the 3D scene, show the manifesto text first, and cap shader cost on low-end devices.
6. Location: No verified project title, contact detail, or exit line. Impact: a rebuild risks inventing the portfolio's core content. Priority: Medium. Recommendation: use clearly labelled placeholders for all work items, contact details and the exit line until verified.

### 10. IMPROVEMENT RECOMMENDATIONS
- First, find and verify the live URL and re-audit. Then: add a semantic HTML mirror of the whole experience; build a simplified mobile path; make Work reachable in one action from the hero; lazy-load the 3D scene and show text first; add a reduced-motion mode that freezes the shaders into static panels; keep the black/white/red/blue/orange system exactly as described — do not add colours or tidy the glitch away, because the glitch is the brand.

### 11. FINAL DESIGN AUDIT REPORT
- A. Overall: a fully committed anti-portfolio — memorable, funny, deliberately hostile to usability, and the most creative entry in this batch (Creativity 7.84). Jury 7.44/10. Live-verified 22 Nov 2026: four separate pages (Home / Work / Gallery / Error), no footer anywhere.
- B. Visual: pure-black grounds, white mono type and halftone figure, saturated bright-red intro and Error page, cyan band on Error only, RGB chromatic-aberration fringing and orange/blue halftone colouring on the figure, thin scanlines throughout. Distinctive and unmistakable.
- C. UI/UX: manifesto-first; Work is a separate page reachable from the fixed bottom nav ("INDEX +  WORK +  GALLERY +  ERROR +"); the contact button is an anti-button — "DON'T CONTACT ME" does nothing but scramble its own label; there is no contact form, email, or link; desktop-only in practice (responsive not verified).
- D. Layout: red loading intro → fixed HUD hero (mini-map, awards list, coordinates, protocol panels, sticky halftone figure) → two-column scrolling manifesto ending in black empty space (no footer) → Work: three-column staggered masonry grid of 41 numbered project screenshots → Gallery: one tall dark image with BACK/NEXT → Error: red full-screen glitch 404 as its own page.
- E. Components: consistent system-message language across the loader, HUD panels, manifesto, Work grid, Gallery viewer, and Error page; fixed bottom nav with live GMT+2 clock on Home/Work/Gallery only.
- F. Responsive: not verified; indirect signals are negative (desktop-first coverage, dev Responsive 6.60/10). No mobile/tablet viewport was observed.
- G. Issues — live-observation findings vs the frozen §9–§10 above (do not edit §9–§10; this is the record of what changed):
  - §9 item 1 (live URL not found) is now RESOLVED: live URL verified https://aurelialabgroup.example , observed live 22 Nov 2026, 18:02–18:40 GMT+2. The §9 text is kept frozen as written; treat item 1 as closed.
  - §9 item 4 (Work "reachable within one action") — confirmed reachable: Work is a separate page one click away in the fixed bottom nav, labelled plainly "WORK". The underlying usability concern stands (no project title is readable as text — titles exist only inside screenshot images).
  - §9 item 6 ("no verified project title") — STILL APPLIES: no project title, contact detail, or exit line was verified as live text. Work item numbers (001–041) and years (2024/2025/2026) are verified; project titles are not. There is no exit line at all — the manifesto ends in black space, and the red page is the separate Error page, not a footer.
  - §9 item 5 / §10 mention "Three.js + custom shaders + MOTIONLIB + Barba" as the stack — NOT verified from the live site: view-source could not be opened, no DevTools, capture timed out twice. "MOTIONLIB" and "WEBGL / WEBGPU" occur only as award names in the site's own awards list. Do not present that stack as a live-verified fact; the figure is described as a halftone 3D figure (visual impression only).
  - Old claims corrected by live observation (recorded here, not in §9–§10): (a) header "Live: not verified" was wrong — now LIVE-VERIFIED; (b) "opens with 'design is dead'" was not observed — the live manifesto opens "CASE FILE: THE MAN BEHIND THE IMAGE" / "The FIRST MISTAKE WAS ASSUMING Aurelia Lab Group WAS LOOKING FOR SOMETHING."; (c) "cursor punches holes in the surface", "white head silhouette", "red slabs, barcodes" were not observed as described — what was observed is a halftone 3D figure, scanlines, and HUD panels; (d) tech-stack claims (Three.js/shaders verified, MOTIONLIB, Barba) are coverage claims, not live-verified; (e) "page ends in red, telling you to find your way out" / red footer was not observed — the manifesto ends in black space with no footer; the red page is the separate Error page; (f) the old structure "loader → scan hero → manifesto → interactive text scroll → 3D interaction → silhouette → Work → Gallery → red footer" is wrong — the live structure is Home (HUD + manifesto) + Work (masonry grid, 41 items) + Gallery (single image + BACK/NEXT) + Error (red glitch), as separate pages, with no footer anywhere.
  - Remaining honest gaps: accessibility 6.00; responsive 6.60 (not verified live); usability 6.89; performance 6.80 (live scrolling is heavy — repeated browser-tool timeouts on Home/Work scroll, two Work tabs unresponsive for minutes, third tab fine); no verified work titles or contact; Work list duplicates entries in the DOM as seen — 021, 022, 024, 029, 034 each appear twice, and 001 repeats at the end after 041 (possibly an intentional loop, recorded as seen); the "GO HOME" bar on Error is visible but not a registered link in the page structure (not clicked); manifesto text layer contains digit/block substitutions and one truncated word (see Glitch note in §3) — apparently part of the glitch/scramble layer, not ordinary typos, and it cannot be confirmed from outside which substitutions are intentional; no footer, social links, or search anywhere.
- H. Roadmap: 1) live URL verified and re-audited (done 22 Nov 2026 — this file); 2) semantic HTML mirror; 3) mobile path (responsive still unverified — observe a real mobile viewport before building it); 4) one-action Work access (already present via bottom nav — keep it); 5) lazy 3D + reduced motion (note: no library is verified, so the rebuild's figure/scroll effects must be built from the observed behaviour in §3, not from an assumed stack).
- I. Design system: pure-black grounds, white mono type and halftone figure, saturated bright-red intro/Error, cyan band on Error only, RGB chromatic aberration + orange/blue halftone colouring on the figure, grey small labels, dark-grey bottom-nav strip; small uppercase mono type (~8–12 px) with generous manifesto line spacing; heavy black sans "404" glyph on Error; scanlines and glitch/scramble text throughout. Two colours recorded on the gallery (hex not published); no hex invented. No verified library — do not list Three.js / MOTIONLIB / Barba as the design-system stack.
- J. Final recommendation: rebuild the four pages exactly as observed in §3, with the full verbatim manifesto and the verified HUD/nav copy; use placeholders only where the live site itself gives no readable text (project titles inside Work screenshots, Gallery image subjects beyond what was seen, contact details — there are none). Do not invent project titles, awards, coordinates, contact details, or an exit line.
- Scores (own, 1–10 — unchanged from the gallery-based audit; live observation does not change them): Visual Quality 9, UI Consistency 9, UX Quality 5, Typography 8, Layout 8, Accessibility 4, Responsive Design 4 (not verified — scored on limited evidence), Overall Professionalism 8.

---

## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "Aurelia Lab Group" portfolio website exactly as described below.
IMPORTANT HONESTY NOTE: the live site IS verified — https://aurelialabgroup.example , observed live 22 Nov 2026, 18:02–18:40 GMT+2. Build only what is specified here from that live observation. Where this description says "not verified", keep the placeholder visible rather than filling it with invented copy. Do not invent hex codes, font names, durations, delays, easings, keyframes, or library names — none were verified from the live site's source.
COLOURS: Pure-black backgrounds on Home, Work, and Gallery, with white type and white halftone figure; saturated bright-red full-screen on the Home loading intro and across the whole Error page, plus a small red dot before the GMT+2 clock; cyan/turquoise only in the horizontal band on the Error page; red/green/blue chromatic-aberration fringing and orange/blue halftone colouring on the central figure and some Work cards; grey for small labels and the dark-grey bottom-nav strip. Described in words only, no hex published (Webcraft Awards records a 2-colour palette). Never invent a hex code or add another colour.
TYPOGRAPHY: Almost entirely small, uppercase, monospaced / mono-like type, white on black, about 8–12 px for HUD labels, manifesto, and nav, with generous line spacing in the manifesto (no font name published — use a monospace for all readouts/labels/manifesto/nav and say so in a code comment). Exception: the Error page's "404" is a large, heavy, black sans-serif glyph on red, with small black mono fragments and a cyan band in small mono. Work-card titles are larger sans-serif only inside the screenshot images, not live text.
SITE ARCHITECTURE — FOUR SEPARATE PAGES, not one long page. No footer on any page. Fixed bottom nav on Home, Work, and Gallery (not on Error): bottom-left "INDEX +  WORK +  GALLERY +  ERROR +" (mono uppercase, "+" separators, linking to the four pages), bottom-right "GMT+2" with a small red dot and a live ticking clock (updates every second), far bottom-right a white pill button "DON'T CONTACT ME" in black type that on click only scrambles its own label into block characters (e.g. "▖▝▚ ▄▗C ▜▛▖▛T ░▝") and does nothing else — no form, no navigation, no contact detail anywhere.
PAGE 1 — HOME (https://aurelialabgroup.example):
1. Loading intro: solid bright-red screen, jagged/torn black edge rising from below like a curtain; bottom-left HUD "PROTOCOL 00039 / WARNING / NOT FOUND / 2026 // ETERNITY" and "000" / "100" with a thin progress bar; after a short observed wait it resolves into the black HUD hero (do not hard-code a duration as a verified value — the observed wait was about 5 seconds).
2. Fixed HUD hero: top-left dotted mini-map panel with a small white silhouette of a standing man, "X 999" / "Y 999", and below it "ENEMY DETECTED MF //" and "I AM WATCHING YOU GET OUT"; top-right awards list under the heading "UI/UX DESIGNER // CONCEPTUALIST" with the exact entries "WEBCRAFT HONORABLE MENTION X1", "WEBCRAFT PRODUCT HONORS X1", "CSS SOTD X1", "STYLE AWARDS INNOVATION X1", "STYLE AWARDS UI X1", "PIXELRANK SITE OF THE DAY X1", "PIXELRANK SOTD X1", "MOTIONLIB SOTD X1", "[14] IN TOTAL", "DAOISM SYSTEMS / PIXEL HONORS SOTD X3", "NOCTURNAL DREAM", "PIXEL HONORS SOTD", "STYLE AWARDS SOTD", "STYLE AWARDS SPECIAL KUDOS", "STYLE AWARDS UX", "DESIGNFEED PICKED", "MOTIONLIB SOTW", "WEBGL / WEBGPU SOTD", "[11] IN TOTAL", "[10] IN TOTAL", "ART DIRECTION // VISIONAIR", "ELECTRO" (the list scrolls up as the page scrolls, showing the groups and totals in sequence); mid-left/mid-right "47.1200° N" and "019.4500° E" with "//"; bottom-left second HUD panel "ENEMY DETECTED MF / I AM WATCHING YOU GET OUT", "PROTOCOL 00039 / WARNING NOT FOUND / 2026 // ETERNITY", "999" / "100" plus a thin horizontal progress bar that fills left-to-right as the manifesto is scrolled (nearly empty at the top, about 60% in the middle, about 90% near the bottom); "SCROLL" in small type at the right edge. The mini-map "Y" readout changes from "Y 999" at the top to "Y 499" after scrolling, while "X 999" stays.
3. Central sticky figure: a full-body man in a cap, sweatshirt, and jeans, holding a phone/camera to his face, rendered as a dense halftone-dot figure with strong red/green/blue chromatic-aberration fringing, standing over a dotted halftone ground/terrain at the bottom centre. It stays centred and sticky while the manifesto scrolls: facing forward with the phone at the top, rotating to a side profile with bowed head and crossed/holding arms mid-scroll, then facing forward again with hands in pockets and predominantly blue/orange halftone at the bottom. The change is fully reversible on scrolling up. Build the figure as a halftone-dot 3D-style render (visual impression only — no library is prescribed; do not claim Three.js/MOTIONLIB as the original's stack).
4. Manifesto: headline "CASE FILE: THE MAN BEHIND THE IMAGE" followed by the FULL verbatim copy in §3 above (from "The FIRST MISTAKE WAS ASSUMING Aurelia Lab Group WAS LOOKING FOR SOMETHING." through "HE CREATES THEM TO LEAVE A MARK."), set in two narrow columns that split left/right around the central figure as they scroll up, passing behind/in front of its lower legs first, then flanking it. The manifesto ends in black empty space — no footer, no exit line, no contact block. Include the glitch/scramble layer: nav labels and the "DON'T CONTACT ME" button sometimes render as block/digit characters (e.g. "▛▀W▙▙K", "▟▛▛▖▚"), and the manifesto text layer shows occasional digit/block substitutions (e.g. "HE WAS 0LOOKING FOR WHAT 3WAS HIDING.", "THE OB9VIOUS ANSWER…") — render the clean verbatim copy as the readable text and treat the substitutions as a transient glitch effect, never as the final copy.
PAGE 2 — WORK (https://aurelialabgroup.example):
Top: black, only a small centred halftone RGB figure (about 150 px tall, looking at a phone) and "SCROLL" at the right edge. Below, a dense three-column staggered masonry grid of project-screenshot cards with wide black gutters and a thin horizontal scanline overlay across the page; small grey mono corner labels such as "2026 // // 001". The list has 41 numbered items, 001–041, dated 2024, 2025, and 2026 (001–010 mostly 2026, 021–041 mostly 2024), then repeats 001 at the end; as seen, entries 021, 022, 024, 029, and 034 each appear twice — reproduce the list as observed, do not de-duplicate. A small white halftone silhouette of the man stays fixed in the middle gap between cards while the grid scrolls; near the bottom the figure becomes a larger white halftone man, hands in pockets, standing on dotted ground. No section heading and no project title as readable text — titles exist only inside the screenshot images, so label every card "[Project title — not verified]" and do not invent titles. Imagery in the cards (as observed) includes a man in a red suit, a woman's face, "MARCEL BREUER", two iPhones "74 / 25", orange "FUJIFILM INSTAX WIDE EVO", "EMERGING SYSTEMS OF THE FUTURE" with an RGB ring, "DAOISM SYSTEMS", a red card "FIND YOUR WAY OUT OF HERE", and a white bottle/vase — use these as the card subjects, not invented projects. Fixed bottom nav as on Home.
PAGE 3 — GALLERY (https://aurelialabgroup.example):
One single, tall, narrow, dark monochrome image centred in the viewport (a man in a suit, standing, face partly in shadow, in a dark smoky/foggy setting), with a scanline/glitch overlay. No caption, number, or title. "BACK" at the mid-left edge and "NEXT" at the mid-right edge in small white uppercase type; clicking NEXT/BACK swaps to the next/previous dark image (three different images were seen) with no URL change and no caption/number change; the swap looks immediate — no slide/fade duration is specified. Fixed bottom nav as on Home.
PAGE 4 — ERROR (https://aurelialabgroup.example):
The only heading is "404 — you are lost. here's your ticket back home, my wayward son." Visually a bright-red full-screen glitch composition: a large distorted black "404" glyph / crosshair-like shape, horizontal scanlines that keep shifting position over time, small black mono fragments including "THROUGH ALL POSSIBLE TRACKS YOU STUMBLED UPON A CERTAIN ONE THAT NO ONE ESCAPES FROM" and "STATUS: ACTIVE", a horizontal cyan/turquoise band reading "/// THIS PAGE HAS BEEN DAMAGED & WENT 404 ///", and a black "GO HOME" bar in the centre (visible bar only — not a working link in the observed page structure). No navigation, no clock, no contact button, no footer. The glitch composition keeps moving over time and never settles into a plain black 404 page.
ANIMATIONS & INTERACTIONS (required — only the observed behaviours, no invented timing values): red loading intro with torn black edge and progress bar; scroll-driven sticky figure that rotates on its vertical axis, changes pose and colour/fringing (RGB → blue/orange) and reversibly returns on scroll-up; two-column manifesto scrolling around the figure; awards list scrolling up in sequence; mini-map "Y" readout changing 999 → 499 on scroll; bottom-left progress bar filling with scroll; live GMT+2 clock ticking every second with a red dot; text-scramble/glitch on nav labels and the "DON'T CONTACT ME" button (click scrambles its label only); heavy smooth/inertial scrolling that takes seconds to settle; Work grid scrolling with the fixed small silhouette in the middle gap; Gallery BACK/NEXT image swap with no URL change; Error glitch loop with shifting scanlines/crosshair. No idle bobbing/rotation of the figure was observed when the page was left still — do not add one. Everything abrupt and system-like, never smooth-luxury.
ROBUSTNESS (required, a fix from the audit): mirror every section in semantic HTML (real headings, lists and text) so the content exists without WebGL; make the Work section reachable in one action from the hero via a plain "Work" link; honour prefers-reduced-motion by freezing all shaders and glitch animation into static panels; on small screens replace the 3D panels with their static semantic equivalents in a single column (the original is desktop-first — the rebuild must not be).
RESULT: four pages (HTML + CSS + JS) matching the live site's architecture — Home, Work, Gallery, Error — with the fixed bottom nav linking them. Do not add colours, sections, or components beyond this description — and where this description says "not verified", keep the placeholder visible rather than filling it with invented copy.
