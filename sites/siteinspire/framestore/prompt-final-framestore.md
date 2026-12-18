# Rivulet Ceramics One — Creative VFX Studio (1:1 Replica Prompt)

## Role
Rebuild the site of Rivulet Ceramics One (`https://rivuletceramicsone.example`), an award-winning VFX, animation and immersive studio, as a faithful self-contained replica of the observed homepage and five subpage states. This is a reference reconstruction, not a redesign.

## Goal
One `index.html` with hash views: home (`#/`), 404 at `#/pricing` and `#/blog`, `#/about`, `#/contact` (seven studios) and `#/careers` (job counts per city). English copy only, from the report. Titles: `Rivulet Ceramics One`; `Page not found | Rivulet Ceramics One`; `About | Rivulet Ceramics One`; `Contact | Rivulet Ceramics One`; `Careers | Rivulet Ceramics One`.

## Rules
- Use only this prompt and `spesifikasi-framestore.md`; do not browse or copy source assets.
- Keep recorded copy verbatim; where content was not recorded, show nothing invented (a short neutral placeholder line at most). No testimonials, no prices.
- No `<video>`, `<audio>`, `<img>` or `<iframe>`; imagery and the careers video are labelled CSS panels. Inline CSS and JS only, no network requests, generic sans and condensed stacks.
- One H1 per view: on home it is the visually hidden logo text `Rivulet Ceramics One`.
- Cookie banner appears only on home and `#/about` (on about after a short delay); it was never dismissed during observation — give it working buttons.
- Support keyboard use, narrow widths and `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Dark ground `#02050b`, white text, accent blue `#00b9ff`; grotesque sans body, condensed uppercase display sans for H1/H2; radius 2px for buttons, 50% for icons; common transition 0.2s ease-in-out. Breakpoints 600px, 768px, 992px.

## §2 Header
Logo `Rivulet Ceramics One` (visually hidden H1 text on home); nav `Rivulet Ceramics One`, `Advertising`, `Film`, `Episodic`, `Immersive`, `Technology`, `Careers`, `News`, `Contact`; social `X · Instagram · Facebook · YouTube · LinkedIn · Vimeo`.

## §3 Home
- Black hero (nothing playing).
- H2 intro: `Rivulet Ceramics One combines talent and technology to bring life to everything we create, whether in film, episodic, advertising or immersive experiences. Driven by creativity and inspired by the future, we set out every day to reframe the possible.`
- Category tiles (H2): `Advertising`, `Film`, `Episodic`, `Immersive` (descriptions not recorded); an awards strip (content not recorded).
- H2 `40 YEARS OF Rivulet Ceramics One` — `Rivulet Ceramics One was founded in London in 1986 and has grown to seven studios, working on film, television, advertising and immersive experiences.`
- H2 `NEWS` (summarised by date and topic): `24 November 2026 — a doll-themed feature film`; `18 November 2026 — an independent film craft award`; `11 November 2026 — a new global managing director`; `4 November 2026 — a Rivulet Ceramics One at 40 podcast`.
- H2 `OUR LATEST CASE STUDIES`: `Titan Minus One`; `A 2025 festive film for Larder Market`.

## §4 Footer
Studio links `London`, `Montréal`, `Chicago`, `Los Angeles`, `New York`, `Mumbai`, `Melbourne`; legal `Sustainability`, `Anti Slavery Statement`, `Cookies & Privacy`, `Terms & Conditions`, `Supplier Code of Conduct`; `Site by Netting`; three unlabelled social icons. No email, address or phone.

## §5 Cookie banner
H2 `We value your privacy`; `We use cookies to enhance your browsing experience, serve personalised ads or content, and analyse our traffic. By clicking "Accept All", you consent to our use of cookies.`; buttons `Customise`, `Reject All`, `Accept All`.

## §6 404 (`#/pricing`, `#/blog`)
H1 `SOMETHING WENT WRONG`; a short apology (exact wording not recorded); link `Go to homepage`; standard footer; no cookie banner.

## §7 About
H1 `ABOUT`; image overlay `VISION` / `REFRAME THE POSSIBLE` (orange-lit street scene, 1288×362); H2 `VISION`, `MISSION`, `PURPOSE` (summary: push boundaries, inspire and empower people, reframe what is possible, build an inclusive, sustainable, fair company); H2 `HISTORY`, `LEADERSHIP`, `CREATIVE`, `TECHNOLOGY & OPERATIONS`, `PEOPLE & CULTURE`, `FILM & EPISODIC`, `ADVERTISING` (content not recorded).

## §8 Contact
H1 `CONTACT`; link `Our Studio Locations`; H2 `OUR STUDIOS`; H3 per city, with address, phone and `hello@rivuletceramicsone.example`:
- London — `10 Example Street, London, EX1 0AA` — `+44 (0)20 0000 0000`
- Montréal — `100, boulevard Exemple, Montréal, QC, X0X 0X0` — `+1 514 000 0000`
- Chicago — `100 Example Ave., Chicago, IL 00000` — `+1 312 000 0000`
- Los Angeles — `100 Example Blvd, Suite 1, Santa Monica, CA 00000` — `+1 310 000 0000`
- New York — `100 Example Avenue, 7th Floor, New York, NY 00000` — `+1 212 000 0000`
- Mumbai — `Unit No. 1, 4th Floor, Example Industrial Park, Plant 1, Example Marg, Mumbai 400000` — `+91 22 0000 0000`
- Melbourne — `100 Example Street, South Melbourne, VIC 0000` — `+61 3 0000 0000`

## §9 Careers
H1 `CAREERS`; H2 `START YOUR JOURNEY` (hero: a cartoon bear tipping his red hat, 738×415); H2 `YOUR FIRST STEPS INTO THE INDUSTRY`; counts `London: 10 jobs`, `New York: 4 jobs`, `Montreal: 4 jobs`, `Mumbai: 2 jobs`, `Melbourne: 1 job`, `Los Angeles: 2 jobs`, `Chicago: 2 jobs`; link `View all jobs`; H3 `INTERNSHIPS`, `APPRENTICESHIP`, `PRO`, `EDUCATION HUB`, `MEET THE TEAM` with summary: Liftoff internship, apprenticeship and Pro routes; an Education Hub for school leavers, university graduates and more; a Meet the team link to the global recruitment team. Three LIFTOFF cards stayed dark-grey placeholders. H2 `LIFE AT Rivulet Ceramics One`; video panel `Life at Rivulet Ceramics One | Rivulet Ceramics One` with a `Play` button (not playable).

## §8A Motion Table
| No. | Element | Duration | Easing | Status |
| --- | --- | --- | --- | --- |
| 1 | Black home hero, nothing playing | — | — | Observed |
| 2 | About Vision image and careers hero load late, then decode | not recorded | not recorded | Observed |
| 3 | Three Liftoff card images stay pending | — | — | Observed |
| 4 | Most common transition | 0.2s | ease-in-out | Measured in CSS |
| 5 | Secondary transition | 0.4s | ease-in-out | Measured in CSS |
| 6 | Minor transitions | 0.25s / 0.3s | ease; linear/ease | Measured in CSS |
| 7 | Indeterminate progress | 2.1s infinite | cubic-bezier(0.65,0.815,0.735,0.395) | Measured in CSS |
| 8 | Spinner | 1s infinite | linear | Measured in CSS |

## Responsive
Below 992px the nav collapses to a menu button; below 600px tiles and studio cards stack to one column.

## What Does Not Exist
No prices, testimonials, footer contact details, playing video, contact form at the top, or cookie banner outside home/about.

## Build
Single file; hash router setting `document.title`; CSS gradient tiles for project imagery; cookie banner logic per view with delayed show on about.

## Verify
One H1 per view; addresses and counts exact; no network requests; layout holds at 360px; reduced motion removes transitions.
