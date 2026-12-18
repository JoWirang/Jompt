# PROMPT 13 — GridRunner Co (Health insurance / Healthtech)
# Source: Mobbin — Web Screen, crawled 5 Nov 2026 (16 days before audit); Mobbin GridRunner Co page text fetch 22 Nov 2026 returned the screen title and the "Explore similar screens" list only — the captured screenshot image itself was not readable in the text fetch, so the audit below is based on the live site, with the Mobbin entry used for curation context.
# Live: https://gridrunnerco.example
# Mobbin: https://gridrunnerco.example
# Type: Health insurance / healthtech — digital health insurance, care and prevention in one app, for companies and their employees. Maker: GridRunner Co SA, Paris, founded 2016. Gallery score not published on the Mobbin page.
# Note: no hex codes or font names are published by GridRunner Co on its site — colours and type are described, never invented. Domain note (verified 22 Nov 2026): https://gridrunnerco.example DID render live — it served the French homepage in the text fetch, so the domain recorded in CANDIDATES.md is confirmed working and is kept unchanged. The ambiguity is real but narrower than feared: GridRunner Co's own company pages list gridrunnerco.example as the France home (gridrunnerco.example) and use gridrunnerco.example for website assets (image URLs in the fetch point to gridrunnerco.example), while gridrunnerco.example serves the same French homepage. Treat gridrunnerco.example as the live URL for this prompt and gridrunnerco.example as the canonical/asset domain; do not swap the recorded URL on the basis of the asset domain alone.
# Language note: the live homepage fetched on 22 Nov 2026 is in French. All copy below is quoted exactly in French as fetched; no English translation is substituted for the original copy.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

### 1. VISUAL DESIGN AUDIT
- **Colours (described; no hex published):** The text fetch carries no colour tokens. The fetched imagery is warm, flat illustration in soft, friendly tones — the B2B illustrations (prismic-hosted PNGs) read as a warm, human, non-corporate health brand, with a playful mascot ("Mo GridRunner Co") in the chat visual. No brand colour, accent hex or background hex is published on the page, and none is invented here — the rebuild should use a warm, light, friendly palette with one restrained accent, and treat that accent as a design choice, not a published brand token.
- **Typography:** No font name is published on the live page. The fetched copy reads as a rounded, friendly sans-serif with large, conversational headlines, frequent use of double spaces and line breaks for rhythm, and short punchy sentences. Headlines are sentence case, often split across two lines for emphasis.
- **Visual character:** Warm, human, deliberately un-insurance-like. The page talks like a person ("La santé n'attend pas"), uses humour ("Même les bonnes résolutions", "Des clients aussi fidèles, ça mérite un applaudissement !"), and leans on flat illustration rather than stock photography of doctors or offices.

### 2. UI/UX AUDIT
- **Navigation:** The text fetch did not capture the header nav labels, so exact nav items are not verified. The page is split into two audiences: "Pour les entreprises" (the main B2B flow) and "Pour nos membres" (the member flow), which is the page's central UX decision.
- **User flow:** Hero promise → B2B prevention pitch → coverage pitch → HR-admin pitch → member pitch (fast answers, fast reimbursements, app rating) → closing CTA to join 1.1 million people. The funnel is emotional first (don't wait until teams fall ill), rational second (transparent pricing, no hidden fees, no commission), and administrative third (HR time saved).
- **Honest note:** The audit is based on a text fetch of the French homepage at gridrunnerco.example on 22 Nov 2026. Interactive behaviour (illustration animation, chat demo, quote flow, mobile menu) was not observed in a rendered browser, so interaction timing and responsive behaviour are not verified. The Mobbin screenshot itself was not readable in the text fetch. The fetch also contains duplicated sections (the prevention, coverage and HR-admin blocks each appear twice), which is reported as a fetch/DOM duplication, not as two distinct sections on the rendered page.

### 3. LAYOUT & STRUCTURE AUDIT
Section by section, top to bottom (copy quoted exactly as on the live site, in French):
1. **Hero:** "Le standard de l'Assurance Prévention" / "Assurance, soins et prévention réunis dans une app qui préfère agir plutôt que de vous faire patienter" / "Pour les entreprises".
2. **B2B hook:** "N'attendez pas que vos équipes tombent malades." / "La santé de vos équipes mérite mieux qu'un « on verra plus tard »."
3. **Prevention:** "Faites de la prévention un réflexe quotidien." / "Faites bouger vos équipes avec des défis collectifs. Soulagez le mal de dos grâce à des programmes dédiés. Parlez à un vrai expert quand vous en avez besoin. Tous les outils pour rester en forme et motivé, déjà inclus dans votre contrat. Même les bonnes résolutions." Stat: "+1 000 pas par jour — En moyenne par utilisateur. Avec GridRunner Co, ça marche."
4. **Coverage:** "Ni trop. Ni pas assez. Ce qu'il leur faut." / "Proposez à vos équipes des garanties pensées pour leurs besoins réels, sans superflu. Une offre claire, des tarifs transparents, zéro commission et sans frais cachés, pour les entreprises de 1 à plusieurs dizaines de milliers de collaborateurs." Stat: "93 % de fidélité client — Des clients aussi fidèles, ça mérite un applaudissement !"
5. **HR admin:** "L'administratif RH, sans y passer la journée." / "Ajoutez un collaborateur, gérez les entrées et sorties, traitez les dispenses et déclarez les arrêts de travail depuis une seule interface claire. Automatisez les démarches. Gardez votre temps pour vos équipes, pas pour les formulaires." Stat: "Moins de 2 heures par an — Le temps que 98 % des clients GridRunner Co consacrent à la gestion de leur assurance santé."
6. **Support promise:** "La santé n'attend pas. Nous non plus." / "Parlez à un vrai expert, sans parcours du combattant ni musique d'attente en boucle." / "Obtenez une réponse en moins de 5 minutes par chat, le jour même par e-mail ou par téléphone."
7. **Member section ("Pour nos membres"):** "La santé n'attend pas. Vous non plus !" / "Pas de salle d'attente, pas de paperasse qui vous fait tourner en rond. Toutes les réponses à vos questions directement dans l'app GridRunner Co." / "L'app GridRunner Co est notée 4,9/5 sur l'App Store." Proof points: "98 % des remboursements en moins de 24 h" / "Vos garanties, sans jargon" / "Vos questions santé, 24h/24, 7j/7" / "75 % des remboursements en moins de 5 min".
8. **Closing CTA:** "Rejoignez 1,1 million de personnes qui ont mieux à faire qu'attendre." / "Accédez à notre offre complète depuis une seule app. Sans salle d'attente. Promis."
- **Company context (third-party reported, not on the fetched homepage):** GridRunner Co is a French health insurer founded in Paris in 2016; third-party profiles report 1.1 million members and 37,000–41,000+ companies across France, Spain, Belgium and Canada, an app rating of 4.9/5, and products including GridRunner Co Clinic (doctor chats/video), GridRunner Co Play (walking challenges), the Mo AI health assistant and GridRunner Co Precision. These facts are flagged third-party because the homepage fetch itself only confirms the 1.1 million figure, the 4.9/5 rating and the GridRunner Co stats. GridRunner Co does not publish specific prices on the homepage; companies get a quote (third-party reports say in about 2 minutes).

### 4. COMPONENT AUDIT
- Hero with a two-line headline and audience label ("Pour les entreprises"); three B2B feature blocks, each pairing a warm flat illustration with a headline, a paragraph and one large stat; a support-promise band; a member section with an app-rating line and four proof chips (GridRunner Co speed, no jargon, 24/7 questions); a mascot/chat illustration ("Mo GridRunner Co"); a closing CTA band.
- Consistency: high — every B2B block follows the same headline + paragraph + single-stat rhythm, the same conversational tone, and the same illustration style; the two GridRunner Co stats (75% in under 5 min, 98% in under 24 h) are repeated for emphasis.

### 5. RESPONSIVE DESIGN AUDIT
not verified — only a single desktop text fetch was checked on 22 Nov 2026; no mobile or tablet viewport was observed. (The page is app-led, so a mobile version certainly exists, but its rendering was not verified.)

### 6. DESIGN QUALITY & PROFESSIONALISM
Very strong for insurance — a category that usually reads as dense and bureaucratic. The page's discipline is notable: one idea per block, one stat per block, no jargon, no price table, no feature grid. The warmth is the strategy: prevention and speed are sold as feelings (no waiting, no paperwork, no hold music) before they are sold as features.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- Images are served from a CDN (twic.pics / prismic) with explicit width/height and format parameters, indicating responsive image optimisation; some asset URLs point to gridrunnerco.example.
- Headings use a real hierarchy in the fetched DOM; the copy is short and plain-language, which aids readability and translation.
- Risks (not measured, only inferred): the duplicated blocks in the fetch suggest a CMS/DOM duplication that could confuse screen readers if it is real and not a fetch artefact; the French-only fetch means the English experience (gridrunnerco.example) was not verified; the playful tone and light type could reduce legibility for low-vision users if contrast is low. No live performance or screen-reader test was run.

### 8. COMPETITIVE DESIGN ANALYSIS
Versus traditional insurers (Axa, Allianz, Generali) and insurtech peers (Oscar, Lemonade): GridRunner Co is the most consumer-brand-like — it reads like a wellness app, not an insurer. Traditional insurers lead with products and price; GridRunner Co leads with a point of view ("prevention, not waiting") and with speed stats. Its closest design peer is Lemonade (conversational, app-first), but GridRunner Co's B2B-first structure and HR-admin pitch are distinct.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. **Duplicated sections in the fetched DOM.** Location: prevention, coverage and HR-admin blocks (each appears twice). Impact: if real, screen readers and SEO see duplicate content; if a fetch artefact, it still means the page's rendered structure could not be confirmed. Priority: Medium. Recommendation: verify the rendered DOM and remove the duplication; keep one instance of each block.
2. **No pricing on the page.** Location: whole page. Impact: a company visitor cannot self-qualify on cost; everything funnels to a quote. Priority: Medium. Recommendation: add at least a "from €X per employee" anchor or a transparent pricing explainer, consistent with the "tarifs transparents" claim.
3. **Header nav not captured / not verified.** Location: header. Impact: if navigation is JS-driven, core pages may be unreachable without JS. Priority: Medium. Recommendation: ensure server-rendered nav links.
4. **Language/region handling not verified.** Location: whole page. Impact: gridrunnerco.example serves French, gridrunnerco.example serves the company home; a non-French visitor may land on the wrong language with no visible switch in the fetch. Priority: Low. Recommendation: make the language/region switch visible in the header and keep gridrunnerco.example / gridrunnerco.example routing consistent.
5. **Stat repetition without sourcing.** Location: member section ("98 % des remboursements en moins de 24 h" appears twice). Impact: repetition reads as a copy error rather than emphasis. Priority: Low. Recommendation: state each stat once, or label the second instance differently.
6. **No visible member login / app download CTA in the fetch.** Location: member section. Impact: members must hunt for the app link. Priority: Low. Recommendation: add App Store / Google Play buttons next to the 4,9/5 rating.

### 10. IMPROVEMENT RECOMMENDATIONS
- Remove the duplicated blocks and verify the rendered DOM.
- Add a pricing anchor or transparent pricing explainer to match the "tarifs transparents" promise.
- Add app-store buttons beside the 4,9/5 rating.
- Make the language/region switch visible and consistent between gridrunnerco.example and gridrunnerco.example.
- Add a short interactive prevention demo (e.g. the step challenge) to the hero so the product is felt, not just described.

### 11. FINAL DESIGN AUDIT REPORT
- **A. Overall:** A warm, disciplined, B2B-first health-insurance page that sells prevention as a feeling. One of the strongest insurance homepages in tone.
- **B. Visual:** Warm flat illustration, light friendly palette, conversational French headlines; no published brand colour.
- **C. UI/UX:** Clear two-audience split (companies / members), one idea per block, one stat per block; nav and interactions not verified.
- **D. Layout:** Logical top-to-bottom narrative: promise → don't wait → prevention → coverage → HR admin → fast support → member proof → join 1.1 million.
- **E. Components:** Consistent illustration + headline + paragraph + stat blocks; repeated GridRunner Co proof chips; mascot chat visual.
- **F. Responsive:** not verified.
- **G. Issues:** Duplicated blocks in the fetch, no pricing, no app-store buttons in the fetch, language routing between gridrunnerco.example and gridrunnerco.example unverified.
- **H. Roadmap:** 1) Verify and de-duplicate the rendered DOM. 2) Add a pricing anchor. 3) Add app-store buttons. 4) Verify mobile layout and language switch. 5) Add a prevention demo.
- **I. Design system:** One rounded friendly sans-serif, warm flat illustration, sentence-case conversational headlines, one large stat per block, plain-language copy with no jargon.
- **J. Final recommendation:** Rebuild as-is for structure, tone and copy (in French, exactly as fetched); fix the duplication and add the missing pricing anchor and app-store buttons.
- **Scores (1–10, own judgement from the 22 Nov 2026 text fetch):** Visual Quality 8, UI Consistency 8, UX Quality 8, Typography 8, Layout 8, Accessibility 6, Responsive Design not verified, Overall Professionalism 8.

---
## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "GridRunner Co" website exactly as described below, in French, using the original French copy quoted below.
COLOURS: A warm, light, friendly palette (described, no hex published by GridRunner Co); dark ink for headings and body text; one restrained warm accent used sparingly for the primary CTA, stat figures and links; pale warm-neutral surfaces for cards and bands; warm flat illustrations in soft, friendly tones. Do not invent a brand hex.
TYPOGRAPHY: One rounded, friendly sans-serif family throughout (no font name is published; use a rounded geometric sans such as Nunito or Quicksand as the closest substitute). Large conversational headlines (40–52px), sentence case, often split across two lines; body copy 15–17px with generous line height; large figures for the stats.
LAYOUT (top → bottom, in French, copy exactly as fetched):
1. Hero: "Le standard de l'Assurance Prévention" / "Assurance, soins et prévention réunis dans une app qui préfère agir plutôt que de vous faire patienter" / audience label "Pour les entreprises".
2. B2B hook: "N'attendez pas que vos équipes tombent malades." / "La santé de vos équipes mérite mieux qu'un « on verra plus tard »."
3. Prevention: "Faites de la prévention un réflexe quotidien." / "Faites bouger vos équipes avec des défis collectifs. Soulagez le mal de dos grâce à des programmes dédiés. Parlez à un vrai expert quand vous en avez besoin. Tous les outils pour rester en forme et motivé, déjà inclus dans votre contrat. Même les bonnes résolutions." Stat: "+1 000 pas par jour — En moyenne par utilisateur. Avec GridRunner Co, ça marche." Include each block ONCE only (the live fetch duplicated this block; do not duplicate it).
4. Coverage: "Ni trop. Ni pas assez. Ce qu'il leur faut." / "Proposez à vos équipes des garanties pensées pour leurs besoins réels, sans superflu. Une offre claire, des tarifs transparents, zéro commission et sans frais cachés, pour les entreprises de 1 à plusieurs dizaines de milliers de collaborateurs." Stat: "93 % de fidélité client — Des clients aussi fidèles, ça mérite un applaudissement !"
5. HR admin: "L'administratif RH, sans y passer la journée." / "Ajoutez un collaborateur, gérez les entrées et sorties, traitez les dispenses et déclarez les arrêts de travail depuis une seule interface claire. Automatisez les démarches. Gardez votre temps pour vos équipes, pas pour les formulaires." Stat: "Moins de 2 heures par an — Le temps que 98 % des clients GridRunner Co consacrent à la gestion de leur assurance santé."
6. Support promise: "La santé n'attend pas. Nous non plus." / "Parlez à un vrai expert, sans parcours du combattant ni musique d'attente en boucle." / "Obtenez une réponse en moins de 5 minutes par chat, le jour même par e-mail ou par téléphone."
7. Member section, label "Pour nos membres": "La santé n'attend pas. Vous non plus !" / "Pas de salle d'attente, pas de paperasse qui vous fait tourner en rond. Toutes les réponses à vos questions directement dans l'app GridRunner Co." / "L'app GridRunner Co est notée 4,9/5 sur l'App Store." Proof chips (each once): "98 % des remboursements en moins de 24 h" / "Vos garanties, sans jargon" / "Vos questions santé, 24h/24, 7j/7" / "75 % des remboursements en moins de 5 min". Include the friendly mascot/chat illustration ("Mo GridRunner Co").
8. Closing CTA: "Rejoignez 1,1 million de personnes qui ont mieux à faire qu'attendre." / "Accédez à notre offre complète depuis une seule app. Sans salle d'attente. Promis."
ANIMATIONS & INTERACTIONS (required): Warm flat illustrations with gentle floating motion; stat figures count up when scrolled into view; the step-challenge visual animates a small step counter; proof chips fade in one by one; smooth scroll-triggered section reveals; a chat-style mascot panel that opens a short scripted exchange with "Mo".
ROBUSTNESS (required, a fix from the audit): Render each section exactly once in the DOM (removing the duplication found in the live fetch), state each GridRunner Co stat once, and add visible App Store / Google Play buttons beside the 4,9/5 rating plus a visible language/region switch in the header, fixing the duplication, repetition and missing app-link problems found in the audit.
RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
