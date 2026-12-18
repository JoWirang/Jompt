# FINAL PROMPT — Beacon Labs Plus (#806, Batch 162)

Replicate the Beacon Labs Plus online art gallery website (beaconlabsplus.example, redirects to beaconlabsplus.example) as a static 6-page replica: index, pricing, about, blog, contact, careers. All copy must come from the visual inspection report. Do not invent copy. Where the report says something was not recorded, build a note panel saying so instead of inventing.

## CRITICAL SCOPE NOTE

The site uses an entry splash ("CLICK TO ENTER") with a loading percentage. During live observation the splash covered the viewport and could not be scrolled past — the content below the splash was NEVER seen visually. All copy below the splash comes from the page structure behind the splash (structure-derived, not visually verified). Every page of the replica must carry a visible note panel stating this.

All five sub-paths (/pricing, /about, /blog, /contact, /careers) redirect to the same homepage. Each sub-page therefore replicates the homepage content, with a note panel stating the requested URL redirected to beaconlabsplus.example and no separate page exists.

## DESIGN

- White background with faint beige cloud-like shading (#f0eeed, #f0ede6, #d3d3d3 on #fff). Brown "CLICK TO ENTER" button.
- Fonts: Canela Light / Canela Regular for body; "Love" (serif display) for H1/H2/H3. H1: 15rem desktop / 4.5rem mobile, line-height 80% / 88.9%, letter-spacing -.064em, uppercase.
- Breakpoint: max-width 1023px / min-width 1024px. Border radius: 50%, .375rem.
- No images: every artwork is a labelled text panel, never an `<img>`. No video elements (0 in raw HTML). No inline `<script>`; external script src only.

## SPLASH (first screen, every page)

White splash, faint beige cloud shading. Top: "the Beacon Labs Plus". Headline: "Out of Love for Art". Brown button: "CLICK TO ENTER" (clicking hides the splash and reveals the page). Bottom: loading percentage "100%". Note: observed loading rose 0% → 80% → 92% → 100% (duration not recorded).

## HEADER

"MENU", "CATALOGUE", "CART (0)", "CONTACT", "AED", "AED د.إ", sound button.

## HOMEPAGE CONTENT (structure-derived — annotate as such)

- H1: "VISUAL ARTS & DESIGN".
- Hero labels: "VISUAL ARTS & DESIGN", "ONLINE GALLERY", "SHOP NOW", "the gallery", "Enter", "and", "your Space,", "Balance", "INSTAGRAM", "WHATSAPP", "©2026 ALL RIGHTS RESERVED", "Beacon Labs Plus", "“17 — “26".
- Intro (summarised, not verbatim): Beacon Labs Plus is a gallery for quiet collectors — contemporary art and hand-shaped objects; permanence as luxury.
- Founder: Yulia Kim — "FOUNDER".
- Catalogue heading: "CATALOGUE/CATALOGUE/" (shown twice, as a repeating ticker strip).
- Catalogue works (H3 + price, each as a labelled panel):
  - "No. 247" — AED 52500
  - "Magnolia" — AED 16900
  - "Allegory of Patience (Note d'archive)" — AED 16000
  - "Fusion of Energy" — PRICE BY ENQUIRY
  - "Infinite tenderness" — AED 21500
- Contact section: "FIND NEW CREATIONS FOR YOUR", "SPACE", "IF YOU HAVE ANY QUESTIONS SEND US A MESSAGE", "Avg. response 12 hours". Form: name, email, phone, role (buyer/designer/artist), what you are looking for, "SUBMIT", terms agreement, "Terms of Use", "Privacy Policy".
- Contact details: +971 (50) 516 71 17, hello@beaconlabsplus.example.
- Block: "Beacon Labs Plus", "Art and interiors", "Dubai, UAE", "beaconlabsplus.example", figures "59", "00", "01", "02", "Dubai" — the purpose of the figures was not verified; add a note panel saying so.
- FAQ: heading "FREQUENTLY", "ASKED", "QUESTIONS"; selector "Buyers questions" / "Artists questions". Six questions (answers summarised):
  - "01. WHAT IS THE PAYMENT PROCESS?" — orders processed 2–5 business days after placement and payment.
  - "02. GUARANTEED REFUNDS, NO MATTER WHAT?" — full refund within 14 calendar days of delivery.
  - "03. WHAT ARE MY PAYMENT OPTIONS?" — Visa and MasterCard.
  - "04. HOW DOES DELIVERY WORK? HOW LONG?" — most artworks are outside the UAE at ordering, so international delivery may take time.
  - "05. CAN I SWAP THE ARTWORK?" — artworks can be swapped if not the right fit.
  - "06. WHAT IS THE ARTWORK RETURN POLICY?" — exchanges require artworks unused and in the condition received.
  Closing: invitation to email, "CONTACT US". Form success message (H3 in structure): "Your submission has been sent!".
- Footer: "E-MAIL" hello@beaconlabsplus.example, "PHONE" +971 (50) 516 71 17, "SOCIAL" Instagram, Whatsapp, "Newsletter" + "SEND", "@beaconlabsplus Beacon Labs Plus ONLINE ART GALLERY", "PRIVACY POLICY", "TERMS OF USE".

## SUB-PAGES

pricing, about, blog, contact, careers: same homepage content + H1 "VISUAL ARTS & DESIGN" + redirect note panel. No separate content exists.

## NOT BUILT

No cookie banner (none observed; 0 "cookie" in raw HTML). No testimonials. No video/iframe. No other prices.

## ANIMATION

Ticker marquee on the catalogue heading strip: 12s linear infinite (also 20s and 80s/90s/100s/110s variants measured in CSS). Loading bar animation: bar .4s ease infinite alternate. Transitions: transform .6s / opacity .4s, easing cubic-bezier(.31,.13,.11,1) (--default-ease). Preloader: sticky, 100vh/100lvh.

## §8A

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Splash loading % | loading % terlihat naik 0/80/92/100; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Ticker marquee | ticker 12s linear infinite; ticker 20s linear infinite; ticker var(--ticker-duration) linear infinite (80s/90s/100s/110s inline) | linear | terverifikasi |
| 3 | Animasi bar | animation bar .4s ease infinite alternate ada di CSS | ease | terverifikasi |
| 4 | Animasi blink | animation blink 2s var(--default-ease) infinite ada di CSS | cubic-bezier(.31,.13,.11,1) | terverifikasi |
| 5 | Animasi pulsation | animation pulsation 2.4s var(--default-ease) infinite ada di CSS | cubic-bezier(.31,.13,.11,1) | terverifikasi |
| 6 | Transitions | transition transform .6s / opacity .4s var(--default-ease) ada di CSS | cubic-bezier(.31,.13,.11,1) | terverifikasi |
| 7 | Preloader | preloader sticky 100vh/100lvh (terverifikasi di CSS); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 8 | Gambar homepage | final sampled state 6 decoded, 0 unavailable (terverifikasi observasi); sempat transient pending/unavailable | tidak tercatat | terverifikasi |
| 9 | Hover fill | transition fill .4s var(--default-ease) ada di CSS | cubic-bezier(.31,.13,.11,1) | terverifikasi |
| 10 | Splash menutupi viewport saat scroll | splash fixed/sticky, konten tidak pernah terlihat (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |

§8A: 10 baris — 8V / 2B / 0X. Filled: 14/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Site: Nuxt. Homepage 166,628 bytes (beaconlabsplus.example). 13 CSS files, 58,233 characters, plus 43 inline `<style>` blocks (75,469 characters). Downloaded 28 Nov 2026; nothing blocked.
- Fonts: Adieu, Canela Light, Canela Regular, Love. H1/H2/H3 font-family: Love regular. H1 font-size: 15rem desktop / 4.5rem mobile; line-height 80% / 88.8888888889%; letter-spacing -.064em; text-transform uppercase.
- Easing: --default-ease = cubic-bezier(.31,.13,.11,1) (defined in inline styles).
- Animations in CSS: bar .4s ease infinite alternate; blink 2s var(--default-ease) infinite; pulsation 2.4s var(--default-ease) infinite; ticker 12s linear infinite; ticker 20s linear infinite; ticker var(--ticker-duration) linear infinite — --ticker-duration values found inline in HTML: 80s, 90s, 100s, 110s.
- Transitions: transform .6s, opacity .4s, transform .4s, fill .4s, padding .6s — all var(--default-ease).
- Breakpoints: max-width 1023px (135×), min-width 1024px.
- Colors: #fff, #f0eeed, #f0ede6, #d3d3d3.
- Border radius: 50% (6×), .375rem.
- Preloader: .preloader sticky, height 100vh / 100lvh, margin-bottom -100lvh, z-index var(--z-preloader); .preloader-wrapper.hidden opacity 0, visibility hidden.
- Raw HTML: 0 `<video>`, 0 iframe, 0 "cookie"; "loader" 23× = preloader classes (.preloader, .preloader-wrapper).
- Raw H1 = browser H1 ("Visual Arts & Design").

## H1 COUNTS

1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
