# Velora 793 — online one-on-one tutoring homepage plus English-tutors listing (1:1 Replica Prompt)

## Role
You are a front-end builder who recreates an observed web page exactly, as one static file, from the specification below.

## Goal
Build one self-contained `index.html` replicating the Velora 793 homepage (velora793.example) and, as a second view in the same file, its "English tutors" listing page (/en/online/english-tutors), opened from the footer link "English Tutors". All UI text is English and must be reproduced verbatim as quoted below. Observed live on 28 Nov 2026, desktop, homepage loaded twice (same result), scrolled down and back, hovered twice, second page visited. Text comes from screenshots only. No form was filled and no login was made.

## Rules
- Use every quoted UI string verbatim, including the truncated ones; show truncated text truncated, never complete it.
- Colours in words: bright pink hero and pink buttons, white page background, bold black headings, a green accent on tutor video thumbnails. Measured terminal values (reference only): ink near-black `#121117`, white `#FFFFFF`, muted grey `#6A697C`, border grey `#DCDCE5`, brand pink `#FF7AAC`, deep pink `#D13D76`, light pink `#FFE5F0`, green `#067560`.
- Typography: large bold sans-serif headings, small plain body text. Use a generic sans-serif stack (e.g. system-ui, -apple-system, "Segoe UI", Arial, sans-serif). Measured heading sizes: 48px, 64px on wide screens.
- No external resources of any kind: no web fonts, images, scripts, iframes, video or audio. Draw icons with inline SVG or CSS. Photos (hero image, tutor video thumbnails) become labelled placeholders.
- Links and buttons with no in-file target get `data-dead` and do nothing. Only the logo, the footer "English Tutors" link and a back control switch views.
- Header is sticky at the top while scrolling.
- Unobserved motion must stay unbuilt; every §8A row is NOT VERIFIED, with duration "not recorded". Terminal-only values are candidates, not fills, and there are no stand-in values for this site.
- Respect `prefers-reduced-motion: reduce` (disable any transition).
- Do NOT build: the small cookie box at bottom left, any newsletter pop-up or chat widget (none observed), the contents behind the "Find tutors ∨" menu, or footer content beyond the links listed.
- Prices are in SAR (geo Makkah at observation) and "Show 47,326 tutors" is a live number; build them as seen.

---

# Replica Specification

## §1 Identity
- Site name: Velora 793; URL: velora793.example.
- Kind: online private-lesson site — one-on-one tutors for languages and other subjects, priced per lesson.
- Language: English; the language/currency picker shows "English, SAR".
- No login gate or age gate.

## §2 Page order
Ukraine banner — header — hero — "Popular tutors by subject" — "Learn a language, whatever your level or language goal" — testimonial carousel — "How Velora 793 works" — "Why learn with Velora 793" — "Velora 793 for business" — "Learn languages for every situation" — "Take a free online English test" — "Get the app" — footer.

## §3 Top banner and header
- Banner: "Velora 793 stands with Ukraine and its people" / "Join us" / "×".
- Header, one row, white, sticky: "Velora 793", "Find tutors ∨", "For business", "Become a tutor", "Proven Progress" — right side: "English, SAR", "Help", "Log In" — button "Download the app".

## §4 Hero
- Full-width pink background; text on the left, image on the right.
- H1 (observed): "Learn a language. Live it."
- "Take one-on-one lessons with expert online tutors"; language picker "English"; button "Find your tutor".
- "Your first lesson is" "backed by our 100% Satisfaction Guarantee"; "Try another tutor for free or get a refund".
- Rating: "★ 4.8" "Excellent" "TrustMeter".
- Hero image text (placeholder): "1, 2, 3, GO!" and "HANGOUT WITH TUTORS".
- H1 contradiction (record both, do not reconcile): the static HTML H1 is "Learn with a tutor who turns lessons into real progress." while the observed hero is "Learn a language. Live it." Build the observed one.

## §5 Subjects and levels
- "Popular tutors by subject" as a row of chips: "English tutors" "French tutors" "Spanish tutors" "Math tutors" "German tutors" "Chinese tutors" "Italian tutors" "Portuguese tutors" "Physics tutors" "Arabic tutors" "Japanese tutors" "Korean tutors".
- "Learn a language, whatever your level or language goal" / "From beginners to advanced learners, Velora 793 helps you reach your language goals with personalized lessons."

## §6 Testimonial carousel
- One centred quote with three dots below: "96% of learners say practicing with a real person is very important to their progress." (top of the sentence was cut off in view) / "From the 2025 Velora 793 Efficiency Study" / "● ● ●". Only one slide was seen.

## §7 How it works, why, business, situations, test, app
- "How Velora 793 works", three numbered steps in a row:
  - "1." "Find your tutor" "Browse tutors by rating, price, language, and availability. Find the right one for your goals and start your journey today."
  - "2." "Start learning" "Book a trial lesson to meet your tutor, set your goals, and start your journey towards fluency."
  - "3." "Keep progressing" "Subscribe to a plan that fits your schedule and keep improving with personalized lessons, AI-powered tools and real-time feedback."
- "Why learn with Velora 793", four feature cards: "Lessons that fit you" "Private lessons with expert tutors" — "Custom pricing" "Find a tutor by price and quality" — "Real people, real progress" "Learn to speak with confidence with a real person" — "Flexible scheduling" "Schedule lessons at a time that works for you".
- "Velora 793 for business": "Language learning for businesses" / "Want to upskill your team? Try corporate language training, or Velora 793 Business for employee development." / "Learn more" / "For business".
- "Learn languages for every situation": "Online English lessons" "Online Spanish lessons" "Online French lessons" "Online German lessons" "Online Italian lessons" "Online Japanese lessons".
- "Take a free online English test" / "Test my English level" — "Get the app" / "Get the Velora 793 app".

## §8 Footer
Several columns on white:
- "About us" — "Who we are" "How it works" "Velora 793 reviews" "Velora 793 app" "Proven progress platform" "Velora 793 community guidelines" "Work at Velora 793!" "Status" "Velora 793's Learning Research" "We stand with Ukraine" "Media kit" "Affiliate program".
- "For students" — "Velora 793 Blog" "Questions and Answers" "Student discount" "Refer a friend" "Test your English for free" "Test your vocab" "Velora 793 discounts" "Velora 793 Subscription" "English Tutors" (opens the second view).
- "For tutors" — "Become an online tutor" "Teach English online" "Teach French online" "Teach Spanish online" "Teach German online" "See all online tutoring jobs".
- "For companies" — "Corporate language training" "Corporate English training" "Corporate Spanish training" "Corporate training blog" "Resource center" "English level test for companies" "Francization for businesses program" "Language training for employee relocation".
- "Support" — "Need any help?"; "Contacts" — "USA" "1200 Harbor Lane, Suite 300, Northfield, MA, 02400".
- "Velora 793 social" — "Friendsy" "Snapgram" "Vidstream" "Careerlink" "Clipdance"; "Apps".
- "© 2012-2026 Velora 793 Inc." "Legal Center" "Privacy Policy" "Cookie Policy" "Legal Notice".

## §9 Second view — English tutors
- H1: "Online English tutors & teachers for private classes".
- "Looking for an online English tutor? Velora 793 is the leading online" [truncated] "Read more".
- "Get a personalized choice of tutors by answering a few quick questions" — "English" "Find your tutor" — "Show 47,326 tutors".
- Filters: "I want to learn English" "Goal Select your goal..." "Focus areas Select your focus area..." "Price per lesson SAR10–150+" "Also speaks" "Country of birth" "Tutor categories" "Select availability" "Sort tutors by Our top …".
- "English tutors ideal for your goals and schedule".
- Tutor cards seen:
  - "Omar K." "Super Tutor" "Professional" "SAR165" "50-min lesson" "4.9 ★" "370 reviews" "58 students" "19091 lessons" "Speaks English (Native)" "Goal-Focused" "Certified LEXA, TESTA, PTX, FLX, CAX, CPX Instructor | Business & Conversational English Expert | 15+ Years Experience — Hi! I'm Omar, a…" [truncated] "Learn more" "Book trial lesson" "Send message".
  - "Yusuf H." "Super Tutor" "Professional" "SAR68" "50-min lesson" "5 ★" "23 reviews" "47 students" "1427 lessons" "Speaks English (Proficient), Arabic (Native)" "Struggling with OXT/LEXA? Dr. Yusuf (MD, Psychiatrist, Northbridge -CELTX Tutor ) | 7+ yrs Experience | 100+ Students Passed | Personalized…" [truncated] "Super popular. Booked 40+ times recently".
  - "Tariq L." "SAR90" "50-min lesson".
  - Hero tutor "Dylan P." "Super Tutor" "200 lessons" "4.9" "84 reviews".
- Return to the homepage from the logo or navigation.

## §10 Not replicated / not observed
- Cookie box text, for reference only: "Velora 793 uses cookies according to the settings of your browser. Detailed information can be found in the" "Cookie Policy" "Close" — not built, not clicked.
- Real hero photo and tutor video thumbnails — labelled placeholders.

## §11 Terminal inspection (reference only)
- Static homepage HTTP 200, about 1.39 MB; 3 external CSS files plus 9 inline style blocks.
- Durations found: `.3s` 6×, `.15s` 4×, `.2s` 4×, `0.2s` 3×, `1s` 2×, `1.5s` 2× (flicker, infinite), `30s` 2× (marquee, linear infinite), `220ms` 2×, `0.9s` 1×. 18 transition and 10 animation declarations.
- Keyframes: appear/disappear, opacity in/out, dialog slide in/out, spinner rotate, skeleton flicker (opacity 1→.3→1), marquee (translateX 0→-50%).
- Easing: `linear` 28×, `ease` 8×, `cubic-bezier(.46,.17,.58,.87)`, `cubic-bezier(.25,0,.5,1.3)`, `cubic-bezier(0.22,1,0.36,1)`.
- Inline scroll-reveal styles: durations 300/400/600ms, delays 0–500ms. No autoplay or timers in the HTML.
- Breakpoints: 880px, 700px, 1200px, 400px, 1900px, 781px, 960px, 640px.
- Radii: 0, 2px, 4px, 6px, 8px, 16px, 300px (pill). Text sizes: 16px, 24px, 32px, 48px, 64px.
- Containers: max-width 1280px and 1440px.
- None of these values is mapped to a §8A row: marquee, reveal and skeleton classes are absent from the static HTML or belong to other elements.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | White header stays pinned at the top (sticky, not motion) | Scroll | NOT VERIFIED | not recorded |
| 2 | Footer link "Careerlink" turns pink and underlined (colour change, not motion) | Hover | NOT VERIFIED | not recorded |
| 3 | Footer link "English Tutors": no visible change | Hover | NOT VERIFIED | not recorded |
| 4 | Tutors-page hero images blank on first view, then loaded (loading, not animation) | Load / scroll | NOT VERIFIED | not recorded |
| 5 | Testimonial carousel ("96% of learners…", 3 dots): only one slide seen | Scroll | NOT VERIFIED | not recorded |

Verified: 0. Not verified: 5.

## Responsive
Only desktop was checked; other sizes are not verified. Let rows wrap on narrow screens (chips, steps and cards stack).
