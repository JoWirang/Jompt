# FINAL PROMPT — Velora 37 (#808, Batch 162)

Replicate the Velora 37 website (velora37.example) as a static 6-page replica: index, pricing, about, blog, contact, careers. All copy must come from the visual inspection report. Do not invent copy. Where the report says something was not recorded, build a note panel saying so instead of inventing.

## DESIGN

- Webflow blue: #1051b9, #3898ec, light blue #edf6fd, #5295e6; text #000 / #222 / #333; #ddd borders; white background.
- Fonts: Instrumentserif (serif display) for headings, Intertight (sans) for body, Arial/Helvetica fallback. Border radius: 50%, 4px, 3px. Webflow breakpoints: max-width 479 / 767 / 991, min-width 768.
- No images: every visual is a labelled text panel, never an `<img>`. No video elements (0 in raw HTML). No inline `<script>`; external script src only.

## HEADER (all pages)

"MENU" and "SCHEDULE A CALL".

## HOMEPAGE

- H1: "Velora 37".
- H2s: "OUR SERVICES", "SOLUTIONS FOR EVERY CAREER STAGE", "CONTACT US".
- Preloader/intro panel (top of page): blue gradient screen with a drawing ECG-style line and "Healthcare starts here." — build as a labelled intro panel with a pulsing dot (heartbeat 1s linear infinite).
- Hero: "Healthcare starts here." with the tagline "Financial clarity for doctors, dentists, and the people who care for all of us." and a "SCROLL DOWN" prompt.
- Intro copy (summarised): a fiduciary wealth-management firm built for the medical community, offering retirement, investment, tax, insurance and legacy planning; advice shaped around each client's story and family.
- Services (H3, 5), each pinned in turn on scroll:
  - "01 Retirement - It's not about when, it's about how."
  - "02 Investment - Clarity, not noise."
  - "03 Tax - Every dollar counts."
  - "04 Insurance - Helping you build immunity to uncertainty"
  - "05 Legacy - Your values, outliving you."
  Supporting copy summarised: retirement timing and income; disciplined diversified investing; tax-aware planning; insurance against uncertainty; legacy/estate planning.
- Further headlines: "RISK CAN'T BE ELIMINATED, BUT IT CAN BE UNDERSTOOD, MEASURED, AND ALIGNED WITH YOUR PURPOSE.", "Family First. Always.", "Your Story shapes the strategy" (large "STORY" graphic with a small "YOUR" marker).
- Career-stage cards (5, horizontal scroll): "Practice Owners", "Attending Physicians", "Residents & Fellows", "Program Coordinators", "Medical Students".
- Contact section: "LET'S TALK ABOUT YOUR NEXT CHAPTER", "CONTACT US". Form: "FULL NAME*", "E-MAIL*", "CAREER STAGE*" (showing "Practice Trustee"), service checkboxes "Retirement", "Investment", "Tax", "Insurance", "Legacy", "HOW DID YOU HEAR ABOUT US?", "TELL US ABOUT YOURSELF", "SCHEDULE A COLLABORATION SESSION" option, privacy-policy agreement, "SEND MESSAGE" button shown disabled. Contact details: hello@velora37.example, 866.694.6292.
- Footer: "Healthcare starts here.", links "About", "Services", "Why IWC", "Insurance Services Center", "Careers", "PRIVACY POLICY", "TERMS OF SERVICE", "ADMIN LOGIN", "LEGAL DISCLAIMER", "© 2026 Velora 37, LLC. ALL RIGHTS RESERVED.", "Site by Unify Agency".
- Cookie banner (bottom right, dismissible): "We value your privacy" + "Necessary cookies support the operation of this site, while analytics cookies are used only with your consent." Buttons "REJECT" / "ACCEPT".

## ABOUT

- Title: "About Velora 37". H1: "About IWC".
- H2s: "Our why", "OUR STORY", "meet the team", "Our Affiliates", "CONTACT US" (the last appears twice — desktop and mobile forms).
- Opening copy (summarised): since 2006 the firm has helped physicians and medical professionals build financial clarity, confidence and security, with planning built around care for patients and family. Note panel: at 1,919 px width the large intro line "SINCE 2006, WE'VE BEEN HELPING PHYSICIANS AND MEDICAL PROFESSIONALS BUILD CLARITY, CONF..." was clipped at the right edge of the viewport, partly behind the cookie banner.
- Stats: "2000 MEDICAL PROFESSIONALS SERVED", "180+ MILLION ASSETS UNDER MANAGEMENT", "2 PHYSICIANS TURNED ADVISORS", "100% FIDUCIARY STANDARD OF CARE".
- Story timeline (summarised): the idea began in fall 1997; the firm launched in 2006; a second advisor joined in 2014; the 100th physician family was reached in 2022; in 2025 the firm marked 25 years since the original idea.
- Team (name + role): Shayne Ruffing — "FOUNDER & CEO"; John Gallagher MD — "LEAD ADVISOR"; Kenneth Pye — "CHIEF COMPLIANCE OFFICER"; Justice Goracke — "LEAD CLIENT SUCCESS"; Lori Alvarado — "CLIENT SUCCESS LEAD"; Rob Morris — "ADVISOR"; Christine Prisk — "CLIENT SUCCESS"; Antonio Santoro — "CLIENT SUCCESS".
- Affiliates: "Charles Schwab", "Dimensional Fund Advisors".
- Founder video: a labelled panel with a "play video" control showing "Unable to play media." — not a video element.
- Contact form (same fields as homepage) at the bottom. Cookie banner as on homepage.

## CONTACT

- Title: "Velora 37 Contact". H1: "HERE FOR YOU, WHEREVER YOU ARE".
- H2s: "INSURANCE SERVICES CENTER", "IWC EAST", "IWC SOUTH", "IWC WEST", "CONTACT US".
- Large outline map of the United States behind the heading and office list (labelled panel).
- Offices: Insurance Services Center — "Tampa, FL", hours "MONDAY-FRIDAY 9:00 AM-5:00 PM EST"; IWC East — "Richmond, VA"; IWC South — "Orlando, FL"; IWC West — "Denver, CO". Each office has a "SCHEDULE A CALL" link, except the Insurance Services Center: "CONTACT THE IWC INSURANCE SERVICES CENTER".
- Contact details: hello@velora37.example, 866.694.6292, "LinkedIn". Same contact form as homepage, "SEND MESSAGE" disabled. Cookie banner as on homepage.

## 404 PAGES (pricing / blog / careers)

- Title: "Not Found". No H1. H2: "404". Text: "The page you are looking for doesn't exist or has been moved". Button: "HOME PAGE". Blue gradient with a large "404" and the site logo. No cookie banner.

## NOT BUILT

No prices anywhere (the pricing page itself is a 404). No testimonial text. The form verification element reading "Verification failed" (Cloudflare, in page content) is NOT built as a visible widget. The founder video is a labelled panel, not a video.

## ANIMATION

Preloader heartbeat: 1s linear infinite forwards. Spin: .8s linear infinite. Transitions: opacity .2s/.4s/.6s; background-color .4s; transform .4s. Easing: ease (12×), cubic-bezier(.645,.045,.355,1) (5×). Scroll-driven: pinned cross-fading intro sections (1/3, 2/3, 3/3), blurred logo moving, services pinning in turn, career-stage cards moving horizontally.

## §8A

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Preloader heartbeat | animation heartbeat 1s linear infinite forwards ada di HTML mentah | linear | terverifikasi |
| 2 | Garis ECG preloader (heartrate-path) | heartrate-path animation-play-state running (terverifikasi HTML mentah); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Spin | animation .8s linear infinite spin ada di CSS | linear | terverifikasi |
| 4 | Intro pinned cross-fade 1/3–3/3 | scroll-driven, intro maju 1/3, 2/3, 3/3 (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 5 | Kartu career-stage horizontal | kartu bergerak horizontal saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 6 | Service pinning | tiap service pin bergiliran saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 7 | Transisi opacity | transition opacity .2s/.4s/.6s ada di CSS | tidak tercatat | terverifikasi |
| 8 | Transisi background-color / transform | transition background-color .4s / transform .4s ada di CSS | tidak tercatat | terverifikasi |
| 9 | Gambar homepage | first load 7 pending lalu semua decoded; service 04 sempat 5 unavailable lalu decoded (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Logo blur bergerak (intro) | logo besar blur bergerak saat intro cross-fade (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |

§8A: 10 baris — 5V / 5B / 0X. Filled: 8/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Site: Webflow. Homepage 81,083 bytes. 1 CSS file, 199,872 characters, plus 7 inline `<style>` blocks (1,283 characters). Downloaded 28 Nov 2026; nothing blocked.
- Fonts: Instrumentserif, Intertight, Arial/Helvetica.
- Only animation shorthand in CSS: .8s linear infinite spin. Keyframes: spin only.
- Transitions: opacity .2s/.4s/.6s, background-color .4s, transform .4s. Easing: ease (12×), cubic-bezier(.645,.045,.355,1) (5×).
- Breakpoints (Webflow): max-width 479 / 767 / 991, min-width 768.
- Colors: #000, #fff, #ddd, #222, #edf6fd, #333, #3898ec, #1051b9, #5295e6.
- Border radius: 50% (9×), 4px, 3px.
- Preloader: a real `#preloader` element in HTML (preloader-bg.avif, `preloader__content`, `preloader__pulse`, `#preloader{display:block!important}`); `.preloader__pulse__runner` animation: heartbeat 1s linear infinite forwards; `#heartrate-path` animation-play-state running.
- Raw HTML: 0 `<video>`, 0 iframe; "cookie" 9×.
- Raw H1 = browser H1 ("Velora 37").

## H1 COUNTS

1/0/1/0/1/0 (index/pricing/about/blog/contact/careers).
