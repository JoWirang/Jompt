# Specification — Kestrel Works 81 (Personal Site)

Site: https://kestrelworks81.example. Visual observation 29 Nov 2026; terminal inspection 29 Nov 2026 (OK — homepage 2,356 bytes, a website-builder error page; 3 CSS files, 23,047 bytes).

## §1 Summary
- No redirect. Tab title "Reconnect Your Domain | Sitebloom".
- No cookie banner, modal, pop-up, sign-in wall, bot check or captcha. The page shown is the fictional builder Sitebloom's "domain not connected" placeholder, not the real personal site.
- Fits one viewport; nothing to scroll; nothing sticks.
- H1 "This domain isn't connected to a site" — the only heading.
- No products, testimonials, footer, postal address, phone or email.
- 0 video, 0 iframe, 0 images in the listing and in raw HTML.
- No motion observed; static page.

## §2 Pages
/, /pricing, /about, /blog, /contact, /careers — all the identical placeholder.

## §3 Homepage
White background; bold black "SITEBLOOM" top left; pill "Create a Website" top right; H1; paragraphs "If this domain is yours, head to the Domains page in your Sitebloom dashboard." and "Dreaming of your own domain? Claim one now on Sitebloom."; black button "Get a Domain"; colourful illustration on the right (dark-green rounded square with a pale-green padlock, blue wave with a white magnifier, yellow square with red globe lines, pale-green pill with a padlock and "WWW.DOMAIN", coral circle with a yellow cursor arrow).

## §4 Colour and Type
Colours are visual estimates (white, black, dark green, blue, yellow, coral). The source uses a wide grotesque, a builder house sans and display, and a serif; the build uses generic stacks.

## §5 Motion
No keyframes or animations in the CSS. Transitions: background-color .2s ease with color .2s ease; background-color .3s ease; color .3s ease with border-color .3s ease. One position:fixed rule exists for the builder's header/footer provider but no fixed element was seen. No reduced-motion rules in the source.

## §6 Notes
- Wholesale replacement candidate: if the real site becomes reachable, rebuild from its real content.
- Raw HTML contains no placeholder text (rendered by a script bundle); the build follows the browser listing.
- No prices; no currency strings.
