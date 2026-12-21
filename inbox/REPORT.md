# Inbox import report (2026-12-21)

- Imported: **273**
- Replaced (remakes that overwrote the old template of the same site): **0**
- Duplicates (already in the catalog or twice in the inbox, removed): **2**
- Rejected (fix and push again, see below): **5**
- Catalog size: 3839 -> 4112

Imported per gallery: awwwards 87, cssda 53, godly 4, landbook 63, lapa 28, onepagelove 38

## Rejected

Each file was moved to `inbox/_rejected/<gallery>/<slug>.md` with a `.reasons.txt` next to it. Fix it and push it to `inbox/<gallery>/<slug>.md` again.

- `awwwards/blocky-arcade-studio.md`
  - `brand-in-prompt`: The prompt still contains the original name "arcade". Replace it with the fictional brand.
- `awwwards/nico-vale-portfolio.md`
  - `bad-title`: Title must be 2-80 characters.
- `cssda/dr-grigoriak.md`
  - `brand-in-prompt`: The prompt still contains the original name "plastic". Replace it with the fictional brand.
  - `brand-in-prompt`: The prompt still contains the original name "surgeon". Replace it with the fictional brand.
- `cssda/q2.md`
  - `bad-slug`: File name "q2" is not a valid slug: use 3-60 lowercase letters, digits and single hyphens.
- `onepagelove/glucoline-diabetes-guide.md`
  - `brand-in-prompt`: The prompt still contains the original name "diabetes". Replace it with the fictional brand.

## Not replaced

- `cssda/jeton.md` would replace `jeton`, but it is a bespoke rebuilt template, its preview is built from the old prompt. Tell Jo if it should still be replaced.
- `onepagelove/aleksandar-tasevski.md` would replace `aleksandar-tasevski`, but it is a bespoke rebuilt template, its preview is built from the old prompt. Tell Jo if it should still be replaced.

## Duplicates

- `cssda/jeton.md` is the same site as `jeton`
- `onepagelove/aleksandar-tasevski.md` is the same site as `aleksandar-tasevski`

## Site type was guessed with low confidence

Add `siteType:` to the header to set it yourself.

- `lumen-palm-kit` -> Automotive

## Warnings (imported anyway)

- `aerlume-heavy-basics` `no-hex`: No hex colour values (#RRGGBB) found; palettes should be given as hex.
- `amberroom-live-review` `unknown-site-type`: siteType "SaaS" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Tech & SaaS".
- `cardforge-preview-images` `no-hex`: No hex colour values (#RRGGBB) found; palettes should be given as hex.
- `cinderline-studio` `unknown-site-type`: siteType "Studio" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Agency & Studio".
- `citron-meadow-studio` `unknown-site-type`: siteType "Studio" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Agency & Studio".
- `fernlight-coaching` `unknown-site-type`: siteType "Landing Page" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was guessed instead.
- `fizz-parade-drinks` `no-hex`: No hex colour values (#RRGGBB) found; palettes should be given as hex.
- `hearthloom-rugs` `no-hex`: No hex colour values (#RRGGBB) found; palettes should be given as hex.
- `lullhaven-sleep` `unknown-site-type`: siteType "E-commerce" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Shopping & Retail".
- `lumen-palm-kit` `unknown-site-type`: siteType "Landing Page" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was guessed instead.
- `maren-vale-portfolio` `no-hex`: No hex colour values (#RRGGBB) found; palettes should be given as hex.
- `marigold-folk-studio` `unknown-site-type`: siteType "Studio" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Agency & Studio".
- `nocturne-grid` `unknown-site-type`: siteType "Agency" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Agency & Studio".
- `nouria` `unknown-site-type`: siteType "SaaS" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Tech & SaaS".
- `partnermint-app-growth` `unknown-site-type`: siteType "SaaS & Software" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Tech & SaaS".
- `pinlight-city-lists` `unknown-site-type`: siteType "SaaS" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Tech & SaaS".
- `pippa-fixes-typos` `unknown-site-type`: siteType "SaaS" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Tech & SaaS".
- `quiet-cup-matcha` `no-hex`: No hex colour values (#RRGGBB) found; palettes should be given as hex.
- `recta-handbags` `no-hex`: No hex colour values (#RRGGBB) found; palettes should be given as hex.
- `serein-head-spa` `no-hex`: No hex colour values (#RRGGBB) found; palettes should be given as hex.
- `swatchwell` `no-hex`: No hex colour values (#RRGGBB) found; palettes should be given as hex.
- `swatchwell` `unknown-site-type`: siteType "SaaS & Tools" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Tech & SaaS".
- `umbra-cold-brew` `phone`: A phone number was found; use a fictional one.
- `vesper-row-residences` `unknown-site-type`: siteType "Architecture & Interiors" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Real Estate & Architecture".
- `wetpaper-studio` `no-hex`: No hex colour values (#RRGGBB) found; palettes should be given as hex.
- `dirty-hands` `unknown-site-type`: siteType "Art" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Art, Culture & Media".
- `spiritus` `unknown-site-type`: siteType "Music" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Music, Film & Entertainment".
- `embernote` `no-hex`: No hex colour values (#RRGGBB) found; palettes should be given as hex.
- `hirehaven` `no-hex`: No hex colour values (#RRGGBB) found; palettes should be given as hex.
- `hirehaven` `unknown-site-type`: siteType "SaaS & Tools" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Tech & SaaS".
- `steadfast-ventures` `no-hex`: No hex colour values (#RRGGBB) found; palettes should be given as hex.
- `stillhour-focus-clock` `no-hex`: No hex colour values (#RRGGBB) found; palettes should be given as hex.
- `canopyline-artists` `unknown-site-type`: siteType "Agency" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Agency & Studio".
- `emberline-studio` `unknown-site-type`: siteType "Agency" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Agency & Studio".
- `halloway-fern` `phone`: A phone number was found; use a fictional one.
- `hollow-briar-chronicle` `unknown-site-type`: siteType "Art & Culture" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Art, Culture & Media".
- `lantern-ledger-giving` `unknown-site-type`: siteType "SaaS Landing" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Tech & SaaS".
- `northforge-workspace` `unknown-site-type`: siteType "SaaS Landing" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Tech & SaaS".
- `pagefold-studio` `unknown-site-type`: siteType "Landing Page" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was guessed instead.
- `pearlwick-dental` `phone`: A phone number was found; use a fictional one.
- `pearlwick-dental` `unknown-site-type`: siteType "Healthcare" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Health & Wellness".
- `saba-store` `unknown-site-type`: siteType "E-commerce" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Shopping & Retail".
- `seabass-vinyl` `unknown-site-type`: siteType "Music" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Music, Film & Entertainment".
- `simmer-and-sketch` `unknown-site-type`: siteType "Editorial" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Art, Culture & Media".
- `twigperch-studio` `no-hex`: No hex colour values (#RRGGBB) found; palettes should be given as hex.
- `twigperch-studio` `unknown-site-type`: siteType "Agency" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Agency & Studio".
- `vellmar-atelier` `unknown-site-type`: siteType "Agency" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Agency & Studio".
- `vestmo-furniture` `unknown-site-type`: siteType "E-commerce" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Shopping & Retail".
- `atelier-loop-design-subscription` `unknown-site-type`: siteType "Agency" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Agency & Studio".
- `burrowlight-motion` `phone`: A phone number was found; use a fictional one.
- `clearbrook-water-networks` `no-hex`: No hex colour values (#RRGGBB) found; palettes should be given as hex.
- `clearbrook-water-networks` `phone`: A phone number was found; use a fictional one.
- `cobalt-cabin-year-review` `no-hex`: No hex colour values (#RRGGBB) found; palettes should be given as hex.
- `dotfield-halftone-editor` `no-hex`: No hex colour values (#RRGGBB) found; palettes should be given as hex.
- `emberfall-meet-the-studio` `no-hex`: No hex colour values (#RRGGBB) found; palettes should be given as hex.
- `emberfall-meet-the-studio` `unknown-site-type`: siteType "Gaming" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Games & Sports".
- `hushlinen-voice-journal` `phone`: A phone number was found; use a fictional one.
- `kernel-mobile-plan` `no-hex`: No hex colour values (#RRGGBB) found; palettes should be given as hex.
- `kernel-mobile-plan` `external-urls`: Links to real sites in the prompt: join.kernel-mobile.example.. Prefer .example addresses.
- `keycap-atlas` `no-hex`: No hex colour values (#RRGGBB) found; palettes should be given as hex.
- `luca-moretti` `phone`: A phone number was found; use a fictional one.
- `mira-solen-portfolio` `external-urls`: Links to real sites in the prompt: harbour-configurator.example.. Prefer .example addresses.
- `shut-the-open-pens` `no-hex`: No hex colour values (#RRGGBB) found; palettes should be given as hex.
- `shut-the-open-pens` `unknown-site-type`: siteType "Nonprofit" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Business & Services".
- `thumbprint-reels` `unknown-site-type`: siteType "E-commerce" is not one of: Business & Services, Food & Drink, Shopping & Retail, Agency & Studio, Art, Culture & Media, Portfolio, Games & Sports, Tech & SaaS, Finance, Real Estate & Architecture, Music, Film & Entertainment, Fashion & Beauty, Automotive, Health & Wellness, Travel & Hotels, Education, Mobile App. It was mapped to "Shopping & Retail".
