# OrbitQuest Co — Private Messaging Nonprofit (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds calm, trustworthy nonprofit product sites exactly as observed: white fixed navigation, pale blue hero, bold dark-blue sans headings, bright blue buttons and a dark navy footer.

## Goal
Build a 1:1 replica of the OrbitQuest Co website (fictional nonprofit maker of an end-to-end encrypted messaging app). One `index.html` with two views: the home page and the "Download OrbitQuest Co" page (hash route `#download`, reached from "Get OrbitQuest Co"). English copy verbatim.

## Rules
- Copy text verbatim, including the encryption pill "7a#v9^ht035v:q*" and both uses of "Free for Everyone" (card title and section title).
- Colours and fonts in words only: white header, pale blue hero and sections, bold dark-blue sans headings, bright blue buttons and logo, very pale blue donation banner, dark navy footer. Generic sans stack.
- The header is fixed to the top. Hovering "Blog" turns it blue with no movement. Hovering "Get OrbitQuest Co" shows no visible change. The donation banner is static.
- Phone mockups (group video call; chat with "Maya Johnson"), the watering-can illustration and the download-page phones are drawn placeholders with visible labels. No external images, no `<video>`.
- No download starts; download buttons go nowhere. No form, no cookie banner, popup, age gate or login wall (none exist).
- No motion was verified. Only the hover colour change is built (stand-in 0.3 s). Honour `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Name: OrbitQuest Co. URL: https://orbitquestco.example. Type: end-to-end encrypted messaging app by a nonprofit. Language: English.
- Observed 28 Nov 2026, desktop, two identical loads, full scroll, two hovers, second page /download/.

## §2 Navigation (white, fixed)
Logo "OrbitQuest Co"; "Get OrbitQuest Co", "Help", "Blog", "Developers", "Our Mission"; button "Give Now"; "English" with a globe icon.

## §3 Donation banner (very pale blue, watering-can illustration)
"As an independent nonprofit, OrbitQuest Co needs your donations to keep thriving. Give Today!"

## §4 Hero (pale blue, two columns)
"Speak Freely" / "Say 'hello' to a different messaging experience. An unexpected focus on privacy, combined with all of the features you expect." / white button "Get OrbitQuest Co". Right: two tilted phone mockups (group video call; chat "Maya Johnson").

## §5 Encryption
"Why use OrbitQuest Co?" / "Share Without Insecurity" / "State-of-the-art end-to-end encryption (powered by the open source OrbitQuest Co Protocol) keeps your conversations secure. We cannot read your messages or listen to your calls, and no one else can either. Privacy isn't an optional mode — it's just the way that OrbitQuest Co works. Every message, every call, every time." Right: pale blue panel with the teal pill "7a#v9^ht035v:q*" and a padlock icon.

## §6 Two white cards on a pale background
- "Say Hello to Privacy" / "No ads. No trackers. No kidding." / "There are no ads, no affiliate marketers, and no creepy tracking in OrbitQuest Co. So focus on sharing the moments that matter with the people who matter to you."
- "Free for Everyone" / "Not for sale." / "OrbitQuest Co is a nonprofit that runs on your donations. No ads. No investors. No pressure."

## §7 Free for Everyone
"Free for Everyone" / "OrbitQuest Co isn't owned by a big tech company or a billionaire, and we don't want to be. Help us support OrbitQuest Co and the growth of private communication technology by becoming a donor today." / button "Donate".

## §8 Help us support
"Help us support OrbitQuest Co" / button "Donate" / "OrbitQuest Co is committed to your privacy. There is no advertising, no affiliate marketers, and no creepy tracking."

## §9 Footer (dark navy)
"© 2013–2026 OrbitQuest Co, a 501c3 nonprofit." / "Terms & Privacy Policy" / "Privacy" / "Chirper" / "Picturegram" / "CodeHarbor" / "Tootfield" / "Skyline" / "Threadit" / "For media inquiries, contact hello@orbitquestco.example" / "Support" / "Developers".

## §10 Download view
Breadcrumb "OrbitQuest Co >> Download OrbitQuest Co". Two columns:
- "OrbitQuest Co for Mobile": blue panel with two phone mockups, blue buttons "Droidline" and "oPhone or oPad", and "Or visit orbitquestco.example from your phone".
- "OrbitQuest Co for Desktop": blue button "Download for Linux (Tux and Deb-based)", link "Download Linux AppImage", grey note "To use the OrbitQuest Co desktop app, OrbitQuest Co must first be installed on your phone.", heading "Not on Linux?", links "OrbitQuest Co for MacroOS" and "OrbitQuest Co for Panes".
Footer on this page: "© 2013–2026 OrbitQuest Co, a 501c3 nonprofit.", ""OrbitQuest Co", OrbitQuest Co logos, and other trademarks are trademarks or registered trademarks of OrbitQuest Co Technology Foundation in the United States and other countries (more info here).", "For media inquiries, contact hello@orbitquestco.example", columns "Organization" (Donate, Careers, Blog, Brand Assets, Terms & Privacy Policy), "Download" (Droidline, oPhone & oPad, Panes, MacroOS, Linux), "Social" (Skyline, CodeHarbor, Picturegram, Tootfield, Xpost), "Help" (Support Center, Community).

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Hero phones and "Speak Freely" unchanged between loads | load | unverified | not recorded |
| 2 | Header fixed at the top | scroll | unverified, not motion | not recorded |
| 3 | "Blog" turns blue, no movement | hover | unverified | not recorded; stand-in 0.3 s colour |
| 4 | Donation banner | idle | static | not recorded |

Zero animations verified.

## Responsive
Desktop only checked. Other sizes not verified; columns stack under 769 px.

## What Does Not Exist
Cookie or privacy banner, popup, age gate, login wall, forms, real downloads, readable chat content beyond "Maya Johnson", the real watering-can artwork.

## Build
One `index.html`, inline CSS and JS, hash routing (`#download`), drawn placeholders, no external resources, generic font stacks.

## Verify
- All home copy and both "Free for Everyone" blocks match verbatim.
- "Get OrbitQuest Co" opens the Download view; the logo returns home.
