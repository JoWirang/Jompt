# Prompt — Northstar Ledger (tokenized private-market finance)

## Role
Build a self-contained, accessible static-site recreation from the supplied observations.

## Goal
Create a long, black-and-white institutional-finance landing page with an abstract gate hero, sector and process content, observed scroll reveals, and white footer.

## Rules
Follow the identity, sanitization, interaction, asset and copy requirements below. Do not use source company identity, real people, source artwork or unobserved behaviors.

## Replica Specification

Rebuild the observed single-page institutional-finance landing page using the fictional brand **Northstar Ledger**. Retain its black/white editorial hierarchy, hero, long-scroll content, stat reveals, sector list, comparison cards and contrasting white footer. Use only this prompt and `replika-titangatequity-com-spesifikasi.md`.

## Privacy and content rules
- Do not use the source company, domain, acronym/mark, social handle, maker credit, real people, or any source-brand-specific wordmark. Fictional stand-in brand: Northstar Ledger, with NL as the textual brand mark.
- Preserve non-identifying supplied copy and all specified truncations. Replace only brand/person/domain/identity references. Use `Northstar Ledger` for company-name text and `@northstarledger` as a fictional display handle, not a live social link.
- Keep black background with white text and pale blue-grey accents; white footer with black/grey type. No invented hex values or font-family names in the specification prose; implementation may use system sans-serif and neutral CSS values.
- All navigation remains in-page. `VISION` targets `#vision`; the other destinations were not tested, so map them only to matching sections when available. CTA destinations were not observed; render accessible inert controls. Do not invent forms, contact details, figures, pricing, real links, login, cookie banner, or popup.
- The comparison's change mechanism was not observed: present the four items together with the observed `01 / 04` marker, but do not implement an invented carousel.
- Ticker motion was not observed: render a static repeated line. Keep the hero still after its entrance. Implement observed scroll-revealed headings, the Artificial Intelligence highlight and count-up stats; honor reduced motion by showing final content immediately and disabling motion.
- Replace source image with a CSS-only abstract blue-grey gate structure, no image dependency or caption.
- One self-contained `index.html`, inline CSS/JS, no external resources or network calls.

## Page content and sequence
1. Brief black loader with small NL mark, then hero.
2. Header: NL wordmark; VISION / OPPORTUNITIES / PIONEERS / MANIFESTO; REQUEST ACCESS.
3. Hero: A CLOSED NETWORK; h1 `A New Class of Ownership`; `Access to the world's most coveted companies.`; REQUEST ACCESS / FOR PIONEERS / The Next Move; SCROLL TO EXPLORE; abstract gate artwork at right.
4. Static repeated `THE GATE IS OPEN.` ticker.
5. `Invitation Only.` / `Unmatched access to the / world's most coveted opportunities.` / `Where others invest in the obvious, we explore what lies behind closed doors.`
6. `Elite Private Market Opportunities. Tokenized.` / `One-of-a-kind access to the epitome of private market opportunities, once reserved for institutions.` / `Compounding wealth, seamlessly.`; then `our vision`, `Northstar Ledger`, `@northstarledger`, and `There are paths in the world that can’t be seen — only sensed. Where others invest in the obvious, we explore what lies behind closed doors.`
7. `Unseen Possibilities.` and `Institutional-Grade Protection.` Body: `Private markets were designed to exclude, even those within. Opacity, risk & insider walls were once`; `We / redefine / reconstruct / reconfigure / the standards once taken for granted.`; `Through blockchain verification, secure SPV structures, and thepower of decentralization, every deal`. Text below Unseen Possibilities was not observed; do not add.
8. `Backing the Titans That Redefine Entire Industries`; `SPECIALIZING IN TECHNOLOGY THAT SHAPES THE FUTURE`; eight sectors exactly: Artificial Intelligence, Financial Technology, Space Exploration, Enterprise Infrastructure, Healthcare, Biotech, Next-Gen Defense, Cybersecurity; statuses `Initializing...`, `Access Denied`, `Initializing...`. Highlight Artificial Intelligence in pale blue on scroll.
9. `Access That Speaks for Itself`; two stats from initial `0%` and `+0%` to `100%` and `+250%` on scroll, with captions `Of our selected opportunities delivered positive returns over the last 12 months` and `Average performance of our selection over the last 12 months`. Preserve this observed count-up sequence, not a claim of verified financial performance.
10. `What’s Off Limits, We Make Possible.` Body: `Beyond access, we create access, positioning you in the world’s most sought-after companies with unm`.
11. `From Selection to Legacy.` Four numbered steps: `01 Selection — We find you.`; `02 Alignment — Onboarding process to align capital, vision, and opportunity.`; `03 Access — Gain entry to elite opportunities, secured and tokenized.`; `04 Compounding — Your wealth compounds seamlessly while we carry the weight.`
12. Comparison section marker `01 / 04`, four pairs shown together: `Enforcement vs Empty Promises` / `Smart contracts enforce execution. If a deal dies, funds return instantly.`; `Stewardship vs Neglect` / `Every member is sovereign. Direct response, personal care, white-glove stewardship`; `Flexibility vs One-Size-Fits-All` / `We bend the market to your will. Bespoke allocations, liquidity pathways, access to “impossible” companies.`; `Liquidity vs Captivity` / `Liquidity is engineered. Immediate exits, alternative pathways, seamless peer-to-peer trading.` Include `The Old World` with the four recorded statements about vanished deals, ghosted support, lack of customization, and years waiting for IPOs, verbatim in the specification.
13. Admission typography: `ADMISSION` / `>>>` / `INTO` / `_` / `NL` / `[25]` / `IS` / `_` / `NOT` / `[?]` / `REQUESTED` / `It is Granted.` Body: `We quietly identify and forge alliances with extraordinary individuals of serious capital, those rar`; `Every member iscultivated with intention.Each relationship is personal, each experience designed as`; `One individual of true caliber outweighs a thousand of the ordinary.`; `Inside NL,trustis absolute,collaborationis constant, andwealthis not fleeting butgenerational.`; `This is not simply an investment circle. It is a network of Titans, chosen and bound together to sha`.
14. White footer: oversized clipped `NL`; `A Privilege.` / `Beyond Reach.`; `NL will never be open to the world, and it was never meant to be. Those inside live the results.`; `Those outside will only see the shadows.`; `NORTHSTAR LEDGER`; `©2026 Northstar Ledger`; `ALL RIGHTS RESERVED`; `MADE BY`; use fictional studio label `NORTHLINE STUDIO` in place of the source maker credit.

## Acceptance
Single responsive page; no source identity, real links, real contact, external requests, fabricated carousel behavior or extra copy. `VISION` navigates to the invitation section. Every other unverified control remains inert and keyboard-accessible. Reduced-motion mode reveals all content and final stat values without animation.
