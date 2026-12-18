# Tomasz Novak Digital — Studio Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding a small audio-visual studio portfolio exactly as observed.

## Goal
Build one self-contained index.html replicating Tomasz Novak Digital (tomasznovakdigital.example) as it rendered during observation: an unstyled-looking page (white background, default serif, blue underlined links) with a header, a 31-item Works list, Profile, Contact, one sample project and a 404 message.

## Rules
- Copy text verbatim; keep capitals and punctuation.
- Inline CSS/JS only; no external fonts, images, iframes, video or libraries. Generic serif stack.
- Thumbnails are grey / coloured placeholder blocks; the project media is a labelled panel, not a video.
- No form, search, sign-in, cookie banner, loader or prices.
- Respect prefers-reduced-motion.

---

# Replica Specification

## §1 Identity
- Brand: Tomasz Novak Digital — studio working at the intersection of audio-visual performances, moving images and interactive installations. English.
- Observed palette: white #FFFFFF, black #000000, link blue #0000EE, thumbnail grey #808080. Measured stylesheet (not rendered): black #000000 bg, grey #808080 text, #BFBFBF, #404040.
- Type: default serif as observed; stylesheet used a neo-grotesque sans stack.

## §2 Header
Top list "Tomasz Novak Digital", "Contact", "Profile", "Works"; then H1 "Tomasz Novak Digital" followed by "Works", "Profile", "Contact". No buttons.

## §3 Works list
31 linked projects, each with a grey and a coloured thumbnail and a title, in order: "THE BOX NOVASTAR 360°", "TEASER", "FIZZCO TABLE MAPPING", "AV NEW PASSAGE CONFIGURATOR", "AUTOPARK FIND NEW PASSAGE MULTITOUCH GAME", "AV LOUNGE DESIGN", "NYC FASHION WEEK DIGITAL COUTURE", "AV WELCOMING TUNNEL", "AV THINK BLUE", "ÇAMTEPE TELEVISION TOWER", "ZIRAN 150TH", "D-PRIME CHANNEL ID", "SAMIR INTERFORM 2013", "FUTURESCAPE OPENING TITLES", "ARCHITECTURAL PRESENTATION | ASTARA RAILWAY STATION", "SAMIR FURNITURE INTERHOME EXPO.", "FIZZCO 125TH YEARS EXHIBITION", "AUGMENTED STRUCTURES V.01", "PRINTAX PRINT MUSEUM", "CONTINENTAL LEAGUE A/V PERFORMANCE", "EPIPHANEIA", "YENIKÖY TRANSFER POINT / ARCHEO PARK", "AUGMENTED STRUCTURES V.02", "M.A.N", "ABSOLVE KIYIKENT BOTTLE", "AUGMENTING SPATIALITY", "SAMIR FURNITURE EXPO", "MERMER PARK HOLOGRAPHIC FASHION SHOW", "MERMER PARK ROCKET MAPPING", "MERMER PARK IMMERSIVE ROOM", "TRIAD 25TH YEAR EXHIBITION".

## §4 Profile
"We work at the intersection of audio-visual performances, moving images and interactive installations." / "We are a multidisciplinary team with members from communication design, fine arts, architecture, moving images, computer science and engineering." / "We are always looking for new collaborators. Contact us through hello@tomasznovakdigital.example if you are interested." Link "LOAD MORE IMAGES".

## §5 Contact
"If you would like to discuss a possible project, learn more about us or any of the projects on our website, please get in touch. Also note that we are based in Kıyıkent and it is 03:05 pm here, now." (static time). "CLICK TO OPEN IN MAP SERVICE"; ADDRESS "Örnek Mahallesi, Kuyu Yokuşu No 00/00" "00000 Kıyı, Kıyıkent TURKEY"; TELEPHONE "+00 000 555 01 00"; EMAIL "hello@tomasznovakdigital.example"; VIMEO, FACEBOOK, TWITTER with handles on .example domains. No form.

## §6 Sample project
"We were commissioned to produce 360 degree immersive infinity room to Novastar Ireland for their product launch Nova S8." Meta: TITLE "The Box NOVASTAR 360°", CLIENT "NOVASTAR", COMMISSIONER "Slingshot", AGENCY "Tomasz Novak Digital", LOCATION "Dublin, Ireland". Empty embedded media panel. "SHARE FACEBOOK TWITTER".

## §7 404
"The page you are looking for has not been found. Please take a minute and browse our site to find what you are looking for." No "404" number.

## §8 Footer
"Tomasz Novak Digital", "©2013", "+00 000 555 0100", "hello@tomasznovakdigital.example", "Contact", "Profile", "Works".

## §8A Motion Table
| Element | Trigger | Animation | Duration | Easing |
|---|---|---|---|---|
| Coloured thumbnail | hover | opacity in (out 3s) | 0.5s | cubic-bezier(0.25,1,0.25,1) |
| Links | hover | color | 0.5s | cubic-bezier(0.25,1,0.25,1) |
| Thumbnail image | load | opacity | 1s | cubic-bezier(0.25,1,0.25,1) |
No loader, video, carousel, marquee or counter.

## Responsive
Only desktop observed; single column reflows naturally.

## What Does Not Exist
No prices, search, sign-in, CTA button, contact form, cookie banner, loader, video, blog or job list.

## Build
Single index.html with sections Works, Profile, Contact, Project and 404 reachable by anchors.

## Verify
31 works with two thumbnails each, profile text, contact blocks, project meta, 404 sentence, footer.
