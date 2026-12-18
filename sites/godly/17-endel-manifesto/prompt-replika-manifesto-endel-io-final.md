# Nocturne 80 — Wellbeing Technology Manifesto (1:1 Replica Prompt)

## Role
Rebuild the observed long-scroll manifesto microsite as one self-contained page, using fictional identity Nocturne 80 and inline SVG/CSS line art.

## Goal
Keep the stark black-and-white page, compact outlined logo, menu/SHARE controls, live hero headline, Find Out reveal, eight sequential statement beats, restrained white line-art motifs, and footer.

## Rules
- Use this prompt and `replika-manifesto-endel-io-spesifikasi.md`; no browsing or copying of source artwork.
- Fictional brand `Nocturne 80`. No original brand/domain, real founder, real person name or social destination. Refer to the quotation author as `A media theorist wrote in 1968:` and omit attribution in the quote itself. Keep 1968.
- English only. Black page with white text and line art only; generic sans-serif. Do not add hex-color values or named font dependencies in prose.
- One long, scrollable page. Header logo, menu and SHARE controls remain non-functional because their behavior was not observed. `Find Out` reveals the manifesto text inline without changing URL or scrolling.
- Eight scroll-revealed animation blocks, each with the visible statement text and a different simple line-art motif from the observed motif set. Mapping of particular motifs/text to exact blocks is unverified; use the ordered grouping in this spec as a transparent approximation. Modest continuous decorative line motion may exist only inside blocks; honor reduced-motion by freezing motifs and showing all text.
- Keep all five recorded truncations exactly as displayed; never finish their sentences. No audio, cookie banner, form, newsletter, external social links, media, or analytics.
- Footer link labels are displayed without external href targets except the local PDF stand-in link; do not invent social or canonical addresses.
- Single self-contained `index.html`, inline CSS and JS, no network requests.

---

# Replica Specification

## §1 Identity and colors
Fictional `Nocturne 80`, a single-page wellbeing technology manifesto. Inherently dark; black background throughout with white text and white line art only. Plain sans-serif. No custom font, external asset or named person/company.

## §2 Header and hero
Header: white outlined rounded-square mark with three horizontal bars at upper left; menu glyph and `SHARE` at upper right. Both controls are inert. Hero is black, small label `Nocturne 80`, large headline `Our bodies and minds are not fit for the new world we live in`, and `Find Out` button with down arrow. Hero remains still on load. Clicking Find Out reveals the complete statement sequence in place, no navigation, scroll or URL change.

## §3 Statement beats and line art
Eight near-fullscreen black sections with white line illustration and white text. Observed line-art motif set (per-beat assignment not verified): profile head with radiating lines, starburst, rounded capsule shapes, filled/outlined circles, wavy line, short dashes. Use the following sequential grouping only as a documented approximation:

1. `Our bodies and minds are not fit for the new world we live in`; `Information overload is destroying our psyche`; `Anxiety and depression rates are at an all-time high. Lack of sleep is destroying our health. Two-th…`
2. `Mindfulness practices help greatly to deal with those problems`; `But mindfulness alone is not the answer`
3. `In 1968, a media theorist wrote:`; `"We're forcing the new media to do the work of the old. We're witnessing a clash of cataclysmic proportions between two great technologies."`; `This has never been truer than today.`
4. `We need new technology to help our bodies and brains adapt to the new world`; `We're using ultra-modern devices — wireless, wearables, sensors — to deliver static mindfulness content…`
5. `Nocturne 80 is a tech-aided bodily function`; `It is designed to enhance our natural capabilities, create a private environment to reduce stress, a…`; `None of the essential bodily functions require manual activation: your breathing, heart rate, sleep, …`
6. `Human evolution through technology`; `Great technology is indistinguishable from magic. We are fusing science, art, and technology to bring…`
7. `We need the technology that makes our lives better without us having to do anything`; `We're working on that`
8. `Welcome to the future`

Keep the five sentence cutoffs verbatim; do not complete. Header/menu/SHARE and eight unlabeled animation structures are represented as non-interactive visual controls only; do not invent button behavior.

## §4 Footer
Closing `Be the first to see the future with us`; text-only social labels `Instagram`, `Twitter`, `LinkedIn`, `Facebook`; fictional brand text `nocturne80.example`; `2020`; local link label `Nocturne 80.pdf` pointing to `#` because the original download target was not recorded. No email, address, copyright, or credit.

## §5 Motion and interaction evidence
Hero is still at load. Scrolling reveals statements one by one and line art; line art had subtle continuous movement and changed crop/position with scroll. No measured duration/easing and no pinning/parallax confirmed. Find Out reveals all text in page without navigation. Hover produces no visible change. One of eight unlabeled animation controls was clicked and produced no clear jump; behavior of remaining seven unknown, so they are non-interactive. No loader, video, marquee, counter or rotating text. Menu/SHARE untested and inert. No audio.

## §6 Responsive and exclusions
Desktop was observed; tablet/mobile not verified. Scale content responsively for legibility without adding new sections or copy. No form, popup, cookie banner, signup, login, subscription, commerce, external embed, source site link, or actual PDF asset.

## Build and verify
One inline HTML page; title `Nocturne 80`; no `<h1>` requirement was not verified in live text and visual branding can use a semantic hero heading. Test Find Out reveals all content in-place, scroll sequence, reduced-motion fallback, text truncations, no external requests or real names/domain, and inert header controls.
