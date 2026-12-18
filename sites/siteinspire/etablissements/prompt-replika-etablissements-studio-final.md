# Tessa Mercer Craft — Design Studio Portfolio (1:1 Replica Prompt)

## Role
Rebuild Tessa Mercer Craft (`https://tessamercercraft.example`), a multidisciplinary design studio specialising in heritage-brand identity, as a faithful self-contained replica. This is a reference reconstruction, not a redesign.

## Goal
One `index.html` with two views: a single, non-scrolling homepage (header, one centred photograph, caption bottom left, circular monogram bottom right) and an INFO view (studio text, two-column CLIENTS list, CONTACT). Observed at 1919×998 desktop.

## Rules
- Use only this prompt and the companion specification; do not browse or copy source assets.
- Keep all copy verbatim. The central photograph is a labelled CSS placeholder.
- `PROJECTS` opened an external social photo app in a new tab during observation; build it as inert text, not a link or view.
- No counter such as `1 sur 14` was visible: do not build one.
- No video, audio, image files, external fonts, scripts or network requests. Generic serif / sans stacks only; inline CSS and JS only.
- No cookie banner, modal or loader (none observed). Support keyboard use and `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Pale cream background (`#f7f4ef`), dark brown ink (`#644530`); red appears only inside the photograph. Flowing handwritten-script logo; spaced small-caps bold sans for navigation (letter-spacing 0.16em, 10–12px); serif body; italic serif service list. No border radius anywhere.

## §2 Header
Fixed three-column grid (`1fr auto 1fr`): `INFO` left, script logo `Tessa Mercer Craft` centre (width about 180–230px), `PROJECTS` right. On the INFO view, `INFO` is underlined as the active page.

## §3 Central photograph
The only image: parcels wrapped in blue-grey paper on a blue-grey ground, with red lettering `VERNAY` on the wrapping and a small red stamp `LINVAL`. Stage inset about 25vw horizontally and 20vh vertically.

## §4 Caption and monogram
Bottom left: `LINVAL` in bold small caps, then italic serif `Art direction, Brand identity, Product design, Editorial design, Packaging, Photography`. Bottom right: a small circular monogram mark.

## §5 INFO view
Centred prose (max width 33em, 16–19px):
`Tessa Mercer Craft is a multidisciplinary design studio founded by Rémi Charlot in 2016. Specialised in the visual identity of heritage brands, the studio creates or revives enduring, timeless imagery. From its many inspirations, Tessa Mercer Craft draws a typographic rigour, the efficiency of symbols and a precise balance of colours.`

`CLIENTS`, two columns:
- Column 1: `Arcadia Hotels, Azure Regatta, Apothéa, Auberge Lamotte, Belaimé, Bussy, Maison Cartel, Cristallerie Saint-Lô, Cyrille, Cycles Volnay, Distillerie Louis Roche, Empreinte Nord, Flammèche, Fontaine Collection, Galeries Lafitte,`
- Column 2: `Hôtel Dalia, Hôtel Rochebrune, La Minerve, Lescaut, Le Couvent des Ormes, Linval, Maison Alef, Marin Montel, Orient Rail, Orsa, Pierre Yvonnet, Relais & Manoirs, Théâtre de la Porte St Vincent, Vanity Boom`

`CONTACT`: `hello@tessamercercraft.example` / `12, rue des Lilas — F00000`.

## §8A Motion Table
| No. | Trigger | Element | Motion | Status | Duration |
| --- | --- | --- | --- | --- | --- |
| 1 | Hover | Nav labels `INFO` / `PROJECTS` | Thin 1px underline appears (CSS draws it in from the left with scaleX) | Observed as instant | CSS: 0.4s cubic-bezier(0.23, 1, 0.32, 1) |

CSS-only values not observed as motion: slide crossfade 0.45s (0.2s under reduced motion), caption fade 0.225s, page fade 300ms ease-out, prose link opacity 0.2s.

## Responsive
Only desktop was checked. CSS breakpoints: 1439px, 1023px, 767px, 374px; stage inset shrinks to about 6vw/16vh on mobile and the caption widens to 75%.

## What Does Not Exist
No scrolling on the homepage, no slide counter, no projects view, no cookie banner, no h1 on the homepage, no animation keyframes.

## Build
Single `index.html`, hash views `#/` and `#/info`; cream full-viewport layout; CSS-drawn parcel photograph with `VERNAY` lettering and `LINVAL` stamp; underline-on-hover nav; a 300ms opacity fade between views (none under reduced motion).

## Verify
Homepage fits one viewport with no scroll; INFO view shows all text verbatim; PROJECTS is inert; no network requests; keyboard focus visible.
