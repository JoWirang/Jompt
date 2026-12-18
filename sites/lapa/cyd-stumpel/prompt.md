# PROMPT 23 — Oakhaven Studio West (Portfolio — creative developer / motion)
# Source: Lapa Ninja — Published 2025-01-14 (Lapa Inspiration #11)
# Live: https://oakhavenstudiowest.example
# Lapa Ninja: https://oakhavenstudiowest.example
# Type: Portfolio (creative developer / motion). Tech: WordPress (wp-content uploads), GSAP, Three.js. Lapa description: "I’m a parttime teacher and an award winning freelance creative developer with a love of motion and animation."
# Note: no hex codes or font names are published — colours and type are described, never invented.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

Data sources: live site https://oakhavenstudiowest.example fetched 22 Nov 2026 (text/DOM via browser text fetch, verified live) plus the Lapa Ninja gallery page (description, published date, tags: Portfolio, Creative). The live site was verified live on 22 Nov 2026. Note: the live site has been updated since the Lapa listing — it now shows 2026 work (Rotgans Media House, Club NAR) and a blog post dated October 12, 2026, so this audit describes the current site, not the January 2025 snapshot. Motion, GSAP/Three.js animation, and hover states could not be observed from a text fetch and are marked as inferred from the content and tech tags.

### 1. VISUAL DESIGN AUDIT
- Colours: described, no hex published. The fetched text gives no palette and no hex is published, so no colour claim is made. The site's own content signals the palette indirectly: it is a motion-led developer portfolio whose work tags are "Dev", "GSAP", "Motion", "Three.JS", and whose service imagery is abstract SVG group illustrations — but no background, text, or accent colour was verified, so none is claimed. Do not invent a hex code.
- Typography: no font name published. The copy voice in the fetched text is plain, friendly, and direct — short sentences, first person, no decoration: "I build *creative* and *accessible* websites from scratch, completely tailored to your design." Section labels are small uppercase ("Latest blogs", "Web Development", "Consultancy", "Speaking"). The emphasis pattern (italic *creative* and *accessible*) is the only typographic flourish visible in the text.
- Visual character: practical, warm, teacher-like. Unlike the showier portfolios in this batch, this site sells reliability: accessibility, performance, ease of use, and teaching. The mood is a working developer who also teaches — confident without theatre.
- Imagery: three abstract SVG group illustrations (Group-151, Group-158, Group-156) head the Web Development, Consultancy, and Speaking sections. Project imagery for the work list was not present in the fetched text (project links exist, thumbnails did not render as text).

### 2. UI/UX AUDIT
- Navigation: no full nav bar is visible in the fetched text, but the site's information architecture is clear from the content: Work (project pages under /work/), Speaking, blogs, and Contact ("Contact me"). The work list itself is the navigation — each project is a link to its own page.
- User flow: work list (5 projects) → speaking/intro line → latest blogs → services (Web Development, Consultancy, Speaking) → contact. The flow is a freelancer's pitch in order: proof (work), credibility (speaking/teaching), thinking (blogs), offer (services), action (contact). The repeated availability line "Service Available November 2026" inside the Web Development section is a strong, specific availability signal.
- What did not render / was not verified: the hero/intro section (the fetched text begins mid-page at the work list — the top hero copy was not captured), project thumbnails and case-study pages, the motion/GSAP/Three.js animations, the blog list beyond one item, and the footer/contact details were not observed. The Lapa description ("parttime teacher and an award winning freelance creative developer with a love of motion and animation") matches the current site's content, so the identity is consistent.

### 3. LAYOUT & STRUCTURE AUDIT (top to bottom, as fetched)
1. Work list (the fetched text begins here; the hero above it was not captured):
   - "Rotgans Media House" — "2026 Dev Motion" (link: https://oakhavenstudiowest.example)
   - "Club NAR" — "2026 Dev GSAP Motion" (link: https://oakhavenstudiowest.example)
   - Intro line: "I talk about how I think we *should* build for the web, focussing on where design, code, and accessibility overlap." Link: "Speaking".
   - "De Visdeurbel" — "2025 Dev GSAP Motion" (link: https://oakhavenstudiowest.example)
   - "Studio Sallali" — "2023 Dev GSAP Motion" (link: https://oakhavenstudiowest.example)
   - "BROED" — "2024 Dev GSAP Motion Three.JS" (link: https://oakhavenstudiowest.example)
   - "The KOTAVERSE" — "2024 Dev GSAP Three.JS" (link: https://oakhavenstudiowest.example)
2. Latest blogs: heading "Latest blogs", one item visible: "October 12, 2026", "CSS New features", "My picks for interop 2027".
3. Web Development (service): repeated marquee-style line "Service Available November 2026 Creative development front-end development" (repeated three times in the DOM, as a marquee loop), an SVG illustration, and the copy "I build *creative* and *accessible* websites from scratch, completely tailored to your design. Whether you need me to build your entire website, or only a part of it, I can work in any (modern) frontend stack and with- and without a team. I make sure your website is accessible, performant and easy to use."
4. Consultancy (service): repeated line "Service Web Development Accessibility Animation GSAP Three.js Modernizing native tech stacks (New) CSS techniques" (repeated three times, marquee loop), an SVG illustration, and the copy "Not sure how to introduce new techniques without disrupting your workflow or overwhelming your team? I help companies adopt modern front-end practices in accessibility, motion, and creative development overall. Starting with a practical audit and continuing through implementation, talks, and workshops." Link: "Contact me".
5. Speaking (service): repeated line "Conferences Meetups Workshops Company talks" (repeated three times, marquee loop), an SVG illustration, and the copy "I talk about how I think we *should* build for the web, focussing on where design, code, and accessibility overlap. My talks are often about motion and interaction, but accessibility is also an essential topic." Link: "Learn more".

### 4. COMPONENT AUDIT
- Work list rows (project name + year + tag chips: Dev, GSAP, Motion, Three.JS), speaking intro line with "Speaking" link, blog list item (date + category + title), three service blocks (each: marquee tag line + SVG illustration + paragraph + link), "Contact me" and "Learn more" links. Consistency: strong — the same three-part pattern repeats across the three services (marquee line, illustration, paragraph), and the same tag-chip pattern repeats across the six projects. The tag vocabulary is small and disciplined (Dev, GSAP, Motion, Three.JS + year).

### 5. RESPONSIVE DESIGN AUDIT
- Not verified. Only one desktop-size text/DOM fetch was performed on 22 Nov 2026; no mobile or tablet viewport was checked. The work list and the three marquee lines are the elements most at risk on small screens and were not verified there.

### 6. DESIGN QUALITY & PROFESSIONALISM
- High, on the evidence available. The site knows exactly what it is selling (creative development + accessibility + motion) and repeats that offer in three forms (build it, teach it, talk about it). The availability line ("Service Available November 2026") is the most concrete, useful detail on any portfolio in this batch. The weakest point is the top of the page: the hero was not captured in the fetched text, so the first impression could not be audited at all.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- Performance: WordPress with SVG illustrations and (presumably) GSAP/Three.js on project pages is a reasonable setup; actual load time and Lighthouse score were not measured, so no performance number is claimed. The three marquee loops are lightweight text, not video.
- Accessibility: the site's own copy makes accessibility a selling point ("I make sure your website is accessible, performant and easy to use"), which raises the bar for the site itself. Risks, not verified as failures: the marquee lines repeat three times in the DOM and may be read three times by screen readers (they should be aria-hidden duplicates); project rows need real link text and image alt text, which were not verified; the GSAP/Three.js motion needs a `prefers-reduced-motion` path, which was not verified.

### 8. COMPETITIVE DESIGN ANALYSIS
- Against other creative-developer portfolios (which usually lead with spectacle), this site wins on clarity of offer: three services, a stated availability month, and a work list with honest tech tags. A client can decide in thirty seconds whether to contact him. Against agency sites it is narrower — it is one person, and it reads like one person, which is the point. Weakest relative area is visual spectacle: there is little here that demonstrates the "love of motion and animation" on the home page itself — the motion lives on the project pages, so the home page has to be taken on trust.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. Location: Hero (top of page). Impact: the hero was not captured in the fetched text, so the first impression — name, role, and the "love of motion" promise — could not be audited; if the hero is weak or missing, the whole pitch starts one screen late. Priority: Medium. Recommendation: verify the hero renders with name, role, and one motion-led visual; the rebuild includes an explicit hero with the Lapa description as its copy.
2. Location: Service marquee lines. Impact: each marquee line repeats three times in the DOM, which can be read three times by screen readers. Priority: Medium. Recommendation: keep one accessible copy and mark the loop duplicates aria-hidden; pause the marquee on `prefers-reduced-motion`.
3. Location: Work list. Impact: project rows show name, year, and tags but no description, so a visitor cannot tell what each project is without clicking through. Priority: Low. Recommendation: add one short line of description per project.
4. Location: Blog section. Impact: only one blog item was visible in the fetched text ("My picks for interop 2027"), so the section's depth is unverified. Priority: Low. Recommendation: show at least three recent posts with dates.
5. Location: Responsive. Impact: unverified at mobile/tablet sizes. Priority: Medium. Recommendation: verify the work list and service blocks at 390 px before calling the rebuild done.

### 10. IMPROVEMENT RECOMMENDATIONS
- Make the hero explicit and verifiable (name, role, motion-led visual).
- Mark marquee duplicates aria-hidden and pause them on reduced motion.
- Add one line of description per work-list project.
- Show at least three blog posts in "Latest blogs".
- Verify the layout at mobile sizes.

### 11. FINAL DESIGN AUDIT REPORT
- A. Overall: a clear, practical freelancer portfolio — work list, blogs, and three services (build, consult, speak) — with a stated availability month and accessibility as an explicit selling point. Current site (2026 work) audited, not the January 2025 snapshot.
- B. Visual: motion-led developer portfolio with abstract SVG service illustrations; no palette or font verified; described, no hex published.
- C. UI/UX: the work list is the navigation; the flow is proof → credibility → thinking → offer → contact. The hero could not be audited.
- D. Layout: work list (6 projects, 2023–2026) → latest blogs → Web Development → Consultancy → Speaking. (Hero above the work list was not captured.)
- E. Components: work rows with tag chips, blog item, three service blocks in a repeated marquee + illustration + paragraph pattern.
- F. Responsive: not verified.
- G. Issues: hero unverified; marquee DOM triplication; no project descriptions; blog depth unverified; mobile unverified.
- H. Roadmap: (1) verify/add the hero, (2) fix marquee accessibility, (3) add project descriptions, (4) show three blog posts, (5) verify mobile.
- I. Design system: one plain friendly body voice with italic emphasis on *creative* and *accessible*, small uppercase section labels, a small tag vocabulary (Dev, GSAP, Motion, Three.JS + year), and the repeated service-block pattern (marquee line + SVG illustration + paragraph).
- J. Final recommendation: rebuild as a clear, practical single-page freelancer pitch that preserves the work list, the three services, and the availability line — and fix the marquee accessibility and the missing hero rather than copying them.
- Scores (1–10, this audit's own): Visual Quality 7, UI Consistency 8, UX Quality 8, Typography 7, Layout 8, Accessibility 7, Responsive Design not verified, Overall Professionalism 8.

---
## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "Oakhaven Studio West" portfolio website exactly as described below.

COLOURS: described, no hex published. No palette could be verified from the text layer. Use a clean, light treatment — white background, near-black text, with one restrained accent used only for links and tags. Do not invent any hex code or claim this is the original's palette.

TYPOGRAPHY: no font name published — use a plain friendly sans-serif throughout, with small uppercase letter-spaced labels for section headings ("Latest blogs", "Web Development", "Consultancy", "Speaking") and italic emphasis on the words *creative* and *accessible* wherever they appear in the copy.

LAYOUT (top → bottom):
1. Hero: the name "Oakhaven Studio West" and the line "I’m a parttime teacher and an award winning freelance creative developer with a love of motion and animation." (The original's hero was not captured in the text fetch, so this hero uses the verified Lapa description as its copy — stated honestly, not invented.)
2. Work list — six projects, each a link with name, year, and tag chips:
   - "Rotgans Media House" — "2026 Dev Motion"
   - "Club NAR" — "2026 Dev GSAP Motion"
   - Intro line between projects: "I talk about how I think we *should* build for the web, focussing on where design, code, and accessibility overlap." Link: "Speaking".
   - "De Visdeurbel" — "2025 Dev GSAP Motion"
   - "Studio Sallali" — "2023 Dev GSAP Motion"
   - "BROED" — "2024 Dev GSAP Motion Three.JS"
   - "The KOTAVERSE" — "2024 Dev GSAP Three.JS"
3. Latest blogs: heading "Latest blogs", item "October 12, 2026", "CSS New features", "My picks for interop 2027".
4. Web Development (service): marquee line "Service Available November 2026 Creative development front-end development", an abstract SVG illustration, and the copy "I build *creative* and *accessible* websites from scratch, completely tailored to your design. Whether you need me to build your entire website, or only a part of it, I can work in any (modern) frontend stack and with- and without a team. I make sure your website is accessible, performant and easy to use."
5. Consultancy (service): marquee line "Service Web Development Accessibility Animation GSAP Three.js Modernizing native tech stacks (New) CSS techniques", an abstract SVG illustration, and the copy "Not sure how to introduce new techniques without disrupting your workflow or overwhelming your team? I help companies adopt modern front-end practices in accessibility, motion, and creative development overall. Starting with a practical audit and continuing through implementation, talks, and workshops." Link: "Contact me".
6. Speaking (service): marquee line "Conferences Meetups Workshops Company talks", an abstract SVG illustration, and the copy "I talk about how I think we *should* build for the web, focussing on where design, code, and accessibility overlap. My talks are often about motion and interaction, but accessibility is also an essential topic." Link: "Learn more".

ANIMATIONS & INTERACTIONS (required): slow marquee loops on the three service tag lines; gentle scroll reveals for the work rows and service blocks; GSAP-style smooth motion on the service illustrations; hover states on work rows and links. All motion must respect `prefers-reduced-motion`.

ROBUSTNESS (required, a fix from the audit): keep only ONE accessible copy of each marquee line — mark all loop duplicates aria-hidden and pause the marquees when `prefers-reduced-motion` is on. Add one short line of description under each work-list project (the original shows name, year, and tags only). Show at least three blog posts in "Latest blogs" if more exist; otherwise show the one verified post and do not invent titles.

RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
