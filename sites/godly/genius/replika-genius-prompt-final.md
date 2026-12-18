# Final Replica Prompt — Margin Journal Works

- Website URL: https://marginjournalworks.example
- SITE TYPE: Music news & lyrics media (blog/media), multi-page
- Observation date: Thursday 26 Nov 2026, 09:34–09:36 +03 (Asia/Riyadh), live desktop observation by Agot (follow-up observation; partly completed before the browser became unavailable and the task was retired)
- Note: all hex values in this document are visual estimates, not values taken from a stylesheet.
- Single source of truth: `~/workspace/replika-website-270/inspeksi-visual-batch16-2026-11-26.md` (Margin Journal Works section). If a text fetch contradicts the inspection report, THE REPORT WINS.

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and Modern Web Design Trends, able to analyze and rebuild a website so it matches the original exactly 1:1.

# GOAL

Rebuild the Margin Journal Works website (https://marginjournalworks.example) so it is EXACTLY 1:1 with the original — appearance, text, numbers, colors, layout, components, animations, and behavior — without adding, changing, or "improving" anything.

# GROUND RULES — READ BEFORE STARTING

1. This is a replica task, not an audit. Record facts, then rebuild from those facts.
2. Work in 5 phases in order: KNOW THE SITE TYPE → OBSERVE → SPECIFY → BUILD → VERIFY. Do not build before observation is done and the specification is written.
3. Follow what EXISTS on the site. Margin Journal Works is a multi-page media/lyrics site: homepage (news grid + charts + videos + community), About (annotated page), article list (blog), song lyrics page, user profile, Jobs (annotated page), artist page, and a 404 page.
4. What is copied is the DESIGN + CONTENT of the site itself (text, numbers, images, structure). The replica is for learning and design reference only, not for publication as another product.
5. Copy text VERBATIM. Do not paraphrase, summarize, change capitalization, or fix typos. Do not change numbers, prices, or dates. Do not add any section, page, text, button, form, popup, cookie banner, newsletter, badge, or decoration that is not in the specification. Do not change the interaction model. If a detail is uncertain, pick the version closest to the original, do NOT invent it, and record it under NOT YET CERTAIN.
6. Prices: write prices exactly as observed — "$" only, no ISO currency code. Do NOT write "USD" anywhere in the build (HTML/CSS/JS). The $83 / $80 / $16 / $35 figures on the song page are THIRD-PARTY ADVERTISEMENTS, not Margin Journal Works prices — label them "third-party ad" and do NOT put them on the pricing page.
7. NO preview files. Do not generate any images. Real photos are replaced with labelled placeholder panels.
8. NO `<video>` tag anywhere in the build — video/audio are replicated as labelled panels (the Apple Music audio bar 4:34 is not played; the "Gabriel Jacoby" video thumbnail is not clicked).
9. Lyrics for "Ako ang bagyo": quote only short strings from the inspection report; do NOT copy the full lyrics.

# PHASE 0 — SITE TYPE & SITEMAP

- Site type: music news & lyrics media with community annotations.
- Multi-page site. Pages to replicate:
  - Homepage — https://marginjournalworks.example → `index.html`
  - About — https://marginjournalworks.example redirects to https://marginjournalworks.example → `about.html`
  - Blog / article list — https://marginjournalworks.example redirects to https://marginjournalworks.example → `articles.html`
  - Lyrics page — https://marginjournalworks.example → `song.html`
  - Pricing — https://marginjournalworks.example redirects to https://marginjournalworks.example → `pricing.html` (ANOMALY: this is NOT a pricing page — it is a user profile, "@marginjournalworks 0")
  - Jobs — https://marginjournalworks.example redirects to https://marginjournalworks.example → `jobs.html` (open roles live on the external Margin Journal Works board https://marginjournalworks.example — external labelled link only, not a full replica)
  - Contact — https://marginjournalworks.example redirects to https://marginjournalworks.example → `contact.html` (ANOMALY: this is NOT a contact page — it is an artist page for the indie electronic trio "Contact"; real contact goes through Zendesk https://marginjournalworks.example — replicated as a labelled panel in `contact.html`)
  - 404 — not-found page → `not-found.html`
- Partly dynamic content: chart view counts change live (No. 1 "Ako ang bagyo" 710.9K → 711.3K between observation sessions) and third-party ad material rotates. Values in the replica are a snapshot from observation time.
- Video: no `<video>` element on any page opened; only video thumbnails with a play triangle (not clicked) and an Apple Music audio bar (not played). No map, 3D, or other embeds observed. No multi-language version or dark/light mode observed.
- Nothing behind sign-in was opened; sign-in was not clicked.

# PHASE 1 — OBSERVATION (facts recorded, verbatim)

## Loader

- NO loader was visible on arrival; the page went straight to the yellow header. Duration: not recorded.

## Header / navigation

- Yellow header, black text: logo "Margin Journal Works"; nav "Get Verified", "Charts", "Videos", "Promote Your Music"; "Sign Up" button; search box "Search lyrics & more". Black ad strip above the header.
- The header on the SONG page is pale blue/grey, NOT yellow.
- Form: header search only — "Search" field (required) and "Search" button; not filled during observation.

## Homepage

- NO hero H1, subtext, or conventional hero button was visible. The top area is a news grid. The only H1 found is in the footer: "Margin Journal Works is the world's biggest collection of song lyrics and musical knowledge".
- News grid, lead: "RAYE Announces Worldwide Screening Of 'THIS SYMPHONY MAY CONTAIN HOPE.'" — "The concert film screens at more than 750 cinemas globally on December 13.", "by Ken Partridge", "Nov. 25, 2026"; also "'Grand Theft Auto VI: The Album' Just Got 4 More Songs", "Arin Ray & Jordan Ward Delivered The Goods At Margin Journal Works Open Mic Live Presented by Rabanne 1 Million…", "6LACK Explores The Complexities Of Love With New Song "WWYG (Where Would You Go)"".
- "CHARTS" — "SONGS / ALL GENRES / TODAY", filters "Songs", "Albums", "Artists", "Lyrics", "All", "Rap", "Electronic", "Rock", "Country", "R&B", "Pop", "Day", "Week", "Month", "All Time"; No. 1 "Ako ang bagyo LYRICS", "SHEAN", "711.3K" (latest observed value; earlier 710.9K — live value changes); No. 2 "Last Christmas LYRICS", "Wham!", "6.1M"; No. 7 "Creep LYRICS", "Radiohead", "14.9M"; "LOAD MORE" button (not clicked).
- "VIDEOS" / "Margin Journal Works ORIGINAL SERIES" — "OpenMic", "Gabriel Jacoby Performs "be alright" Live" — "Watch him perform the song on the latest episode of 'Open Mic.'", "by Margin Journal Works", "Nov. 24, 2026". Video items are links/thumbnails, not clicked, so autoplay, play button, and duration are not recorded. No `<video>` element listed.
- "LATEST" / "MOST RECENT NEWS" (same items repeated, plus "Molly Santana Breaks Down The Meaning Of "A Girl Is A Gun"", "TOMORROW X TOGETHER Annotate Their PERFECT STORM EP On Margin Journal Works").
- "COMMUNITY" — "Margin Journal Works'S COMMUNITY OF CONTRIBUTORS POWERS THE WORLD'S BIGGEST COLLECTION OF SONG LYRICS AND MUSICAL KNOWLEDGE", links "JOIN OUR COMMUNITY" and "LEARN HOW Margin Journal Works WORKS", "TOP SCHOLARS TODAY", "IQ EARNED TODAY", No. 1 "SmashBeezy", "EDITOR", "28,203".
- Footer (black): H1 above; social links "Margin Journal Works on Facebook", "Margin Journal Works on X", "Margin Journal Works on Instagram", "Margin Journal Works on Snapchat", "Margin Journal Works on TikTok", "Margin Journal Works on YouTube"; two link columns including "About Margin Journal Works", "Contributor Guidelines", "Press", "Advertise", "Privacy Policy", "Do Not Sell My Personal Information", "DSA Contact Information", "Licensing", "Jobs", "Developers", "Copyright Policy", "Contact Us", "Security", "Sign In"; copyright "© 2026 ML Margin Journal Works Holdings, LLC", "Terms of Use"; "VERIFIED ARTISTS • ALL ARTISTS: A B C … Z #"; "HOT SONGS: AKO ANG BAGYO • ALFAAZ • LAST CHRISTMAS • CREEP • HONG KONG • VIEW ALL". No street address, email, or phone shown in the footer.
- Prices/currency: nothing visible anywhere on the homepage — no plan, tier, price, $/€/£, or currency code.
- Cookie banner / pop-up / modal: none visible on the homepage during the visit; nothing clicked.
- Some third-party ads were removed by Chrome with "This ad used too many resources for your device, so Chrome removed it."

## About

- Opened as https://marginjournalworks.example redirected to https://marginjournalworks.example title "Margin Journal Works – About Margin Journal Works | Margin Journal Works".
- H1: "About Margin Journal Works"; "Track 1 on Guides", "Aug. 27, 2009", "1,932,133 views" / "1.9M Views", "782 Contributors", "260" pyongs.
- H2 "About Margin Journal Works Lyrics"; text begins "Margin Journal Works celebrates More Than The Music—the lyrics, the stories behind the songs, and the creative con…" (truncated during observation); links "Margin Journal Works sizzle", "How Margin Journal Works Works: Our Contributor Guide", "Margin Journal Works on YouTube", "Margin Journal Works on TikTok", "Margin Journal Works on Instagram", "Margin Journal Works on 𝕏 (Twitter)", "Margin Journal Works on Facebook", "Margin Journal Works on Snapchat", "Margin Journal Works on Discord".
- "About" / "Song Bio", Q&A titled "Q&A" — "Find answers to frequently asked questions about the song and explore its deeper meaning"; first question "Where are the headquarters of marginjournalworks.example located?" — answer "Brooklyn, New York City."; "Are we allowed to make changes in the lyrics?"; "How do I delete my account?" — "You can delete your account by emailing to hello@marginjournalworks.example". Numbered "Guides" list follows (e.g. "How Margin Journal Works Works", "Community Policy & Moderation Guidelines", "Margin Journal Works FAQ", "How to Get Verified on Margin Journal Works"). Buttons "Ask a question", "Add a comment", "Sign Up And Drop Knowledge 🤓" / "Sign Up". No prices and no form fields visible on this page.

## Blog / article list

- https://marginjournalworks.example redirects to https://marginjournalworks.example Title: "All Articles | Margin Journal Works". No H1 other than the footer H1 "Margin Journal Works is the world's biggest collection of song lyrics and musical knowledge"; page heading: "ALL ARTICLES". Layout: white page, framed article cards, no images visible in the cards. First card: "NOV 25TH, 2026", "RAYE Announces Worldwide Screening Of 'THIS SYMPHONY MAY CONTAIN HOPE.'", "The concert film screens at more than 750 cinemas globally on December 13.", "KEN PARTRIDGE"; "NOV 24TH, 2026", "6LACK Explores The Complexities Of Love With New Song "WWYG (Where Would You Go)"", "It comes off his forthcoming 'Vault 6' collection."; "NOV 24TH, 2026", "Gabriel Jacoby Performs "be alright" Live", "Watch him perform the song on the latest episode of 'Open Mic.'", "Margin Journal Works"; "NOV 24TH, 2026", "'Grand Theft Auto VI: The Album' Just Got 4 More Songs". Pagination at the bottom: "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "…", "781", "Next". No prices. No `<video>` element; article cards are links, not clicked. No cookie banner / pop-up / modal / form visible; header search only. No animation observed; durations not recorded.

## Pricing (user profile "@marginjournalworks 0")

- https://marginjournalworks.example redirects to https://marginjournalworks.example There is NO pricing page, plan, tier, or price. This URL points to a user profile. Title: "Pricing | Margin Journal Works". H1: "@marginjournalworks 0". Text: "Pricing is keeping quiet for now"; "Featured", "0 Followers", "0 Following". "STATS": "0 ANNOTATIONS", "0 SUGGESTIONS", "0 TRANSCRIPTIONS", "0 QUESTIONS", "0 ANSWERS", "0 PYONGS"; "TOP ACCOMPLISHMENTS", "RANK", "ARTIST", "ARTIST IQ", "Nothing here."; "PRICING'S CONTRIBUTIONS", "ALL CONTRIBUTIONS", "Looks like Pricing doesn't have any contributions." Prices/currency: none — no $, €, £, or currency code. Yellow header and black footer as on the homepage. No `<video>`; no play button or duration — not recorded. No cookie banner / pop-up / modal / form visible. Header search only ("Search"). Ads (not site content): top banner "Discover exclusive deals to Jeddah", "Book now"; bottom "SAMSUNG", "اكتشف الآن".

## Contact (artist page "Contact" + real Zendesk contact)

- (a) https://marginjournalworks.example redirects to https://marginjournalworks.example This is NOT a contact page: it is an artist page for the indie electronic trio "Contact". Title: "Contact | Margin Journal Works". H1: "Contact 126", "@CONTACT", "Featured", "6 Followers", "0 Following", "SHOW ALL SONGS CONTACT APPEARS ON". Bio: "Indie electronic trio CONTACT make dark, melodic orchestral pop with an '80s post-punk influence."; "Based around the talents of vocalist producer Matt Rhoades, drummer Austin Bryant and bassist keyboardist John Maxwell Mellino…"; contributions "Gravekeeper", "AUGUST 18, 2017", "Margin Journal Works Annotation 1 contributor", "VERIFIED BY Contact". No prices. No `<video>`. No cookie banner or form.
- (b) The real "Contact Us" footer link is /feedback/new, redirected to https://marginjournalworks.example — "Submit a request – Margin Journal Works Help Center". White Zendesk page, only the black "Margin Journal Works" logo; breadcrumb "Margin Journal Works Help Center > Submit a request". H1: "Submit a request". Text: "We're here to help! Please let us know what's going on by selecting the appropriate reason from the dropdown menu. We'll get back to you as soon as we can." Form (not filled): only one dropdown, showing "-"; no name, email, subject, or message fields visible before a reason is selected (dropdown not opened). Footer: "Powered by Zendesk". No prices. No video. No cookie banner / pop-up / modal visible. No address, email, or phone on this page.

## Careers / Jobs

- "Jobs" in the footer is /jobs, redirected to https://marginjournalworks.example Title: "Margin Journal Works – Jobs at Margin Journal Works | Margin Journal Works". H1: "Jobs at Margin Journal Works", "Margin Journal Works", "1 Viewer", "923.2K Views" (page text: "923,159 views"), "99" pyongs, "946 Contributors". Yellow cover with "Margin Journal Works"; text: "As the premier global database of lyrics and artist-focused content, Margin Journal Works's mission is to celebrate More Than The Music—the lyrics, the stories behind the songs, and the creative connections that… Read More ↓". H2: "Passionate about The Music & More?" — "Join the team behind the world's premier lyrics and artist-focused platform, where we celebrate the stories, craft, and creative connections that drive culture for 100M+ music fans every month. Explore our open roles and help us spotlight the artists shaping music culture, in their own words." "our open roles" links to https://marginjournalworks.example (opened, see below). No job list, salary, or price on the Margin Journal Works page itself. Video thumbnail (not clicked): top right "Gabriel Jacoby "be alright" (Live Performance) | Ope…" with a play triangle; no `<video>` element on the page, duration not recorded. No cookie banner, pop-up, or form; header search and "Sign Up" only.
- External Margin Journal Works board: title "Jobs at Margin Journal Works", H1 "Current openings at", search box "Search", "1 job", "Business Development", "Senior Account Director, Brand Partnerships, East", "New York City, New York", "Powered by Margin Journal Works". No salary/price shown. No application started.

## Lyrics page — "Ako ang bagyo"

- https://marginjournalworks.example (opened from the homepage chart No. 1 link "1 Ako ang bagyo LYRICS SHEAN 69 711.3K"): Title: "SHEAN – Ako ang bagyo Lyrics | Margin Journal Works Lyrics". H1: "Ako ang bagyo", artist "SHEAN", "Producers Corrgtd & Pao Lofranco", "Oct. 2, 2026", "40 Viewers", "702.9K Views" ("702,901 views"), "18 Contributors", "Pyong (2 pyongs)". Cover art: blue scribble background, seated figure, "ako ang bagyo", star logo "SHEAN". The header on this page is pale blue/grey, not yellow. H2: "Ako ang bagyo Lyrics". Lyrics section (quote only short strings — do NOT copy the full lyrics): "[Verse 1]", "Pinaikutan mo 'ko, sumunod mundo ko nahilo", "Hindi ko inakalang lalaki", annotated line (grey highlight, link): "Bumigat ang kalungkutan, mga luha 'di napigilan Hanggang ngayo'y bumubuhos pa rin"; "[Pre-Chorus]", "Matakot na kayo", "Ako, ako ang bagyo"; "[Chorus]", "Kulimlim ng langit sa inyong dalawa Bulong ko sa hangin, "Sana 'di kayo masaya"", "Sa tibay ng bahay na titirhan niyo Tatangayin ko bawat yero"; "[Verse 2]", "[Bridge]", "[Outro]", "Dahil ako, ako ang bagyo". "You might also like": "Mahal Magmahal Esremborak", "Na Para Bang Mariah Deborah", "Totoong tayo Jin DC". "About" / "Song Bio": "This song bio is unreviewed", "1 contributor", "This track explores the perspective of a partner abandoned for another person after giving their all", "Driven by deep heartbreak and betrayal, the narrator assumes the force of a storm ("bagyo"). They ch…" (truncated); buttons "upvote", "+8", "downvote", "Pyong (0 pyongs)", "Share", "Post this Song on Facebook", "Tweet this Song", "Embed". "Q&A": "Find answers to frequently asked questions about the song and explore its deeper meaning", "Ask a question", folded questions "Who produced "Ako ang bagyo" by SHEAN?", "When did SHEAN release "Ako ang bagyo"?", "Who wrote "Ako ang bagyo" by SHEAN?". "Credits": "Released on October 2, 2026", "Producers Corrgtd & Pao Lofranco", "Writer SHEAN", "Mastering Engineer Corrgtd", "Mixing Engineer Corrgtd", "Arranger Pao Lofranco", "Distributor Symphonic Distribution", "Lyricist SHEAN", "Composer SHEAN", "Copyright © SHEAN", "Phonographic Copyright ℗ SHEAN"; "Ako ang bagyo Translations", "SHEAN - Ako ang bagyo (English Translation) by Margin Journal Works English Translations"; "Tags": "Pop", "Pinoy Indie", "Independent", "Singer-Songwriter", "P-Pop", "Philippines", "Filipino", "Indie Pop", "Expand". "Comments", "Add a comment", status "Loading"; "Sign Up And Drop Knowledge 🤓", "Margin Journal Works is the ultimate source of music knowledge, created by scholars like you who share facts and i…" (truncated), "Sign Up" button. Video/audio: no `<video>` element on the page. Two unclicked players/thumbnails: (i) top-right video thumbnail "Gabriel Jacoby "be alright" (Live Performance) | Ope…" with a play triangle, duration not recorded; (ii) sticky Apple Music bar at the bottom: "Listen to the full song, plus over 100 million others, with Apple Music", "PLAY THE FULL SONG" button, "TERMS APPLY", "LOG IN", "Ako ang bagyo", "SHEAN", "0:00", "-4:34" — duration 4:34, not played, autoplay not recorded. Prices/currency: no Margin Journal Works price. Only THIRD-PARTY AD listings (not site prices): "$83", "$80", "$16", "$35", each with "Buy now", e.g. "Vintage Optimus Karaoke Machine Dual Cassette RadioShack 199…", "JYX 65BT Karaoke Machine Portable Bluetooth Speaker 2 Wirele…", "NEW Tozo Light Purple A1 True Stereo BT 5.3 Wireless In-Ear …", "Exodus LP by Bob Marley & The Wailers vinyl 1981 VG+ ILPS949…", "View all listings", "Sell your gear & get listed here!", "What is Outbrain?".

## Overall — prices / video / forms / animation

- PRICES/CURRENCY: No Margin Journal Works price, plan, tier, subscription, or salary on any page opened (homepage, About, /pricing, /blog, /contact, Jobs, Margin Journal Works, song page). The only $ amounts visible are third-party ad listings on the song page ($83, $80, $16, $35).
- VIDEO: No `<video>` element listed on any page opened. Only unclicked thumbnails with play triangles and the unplayed Apple Music audio bar (4:34) on the song/Jobs pages; autoplay and other durations not recorded.
- COOKIE BANNER / POP-UP / MODAL / FORM: No cookie/consent banner, pop-up, or modal visible on any page in either session, and none clicked. Forms seen, none filled: header search ("Search") on Margin Journal Works pages; Zendesk "Submit a request" dropdown ("-"); Margin Journal Works job search ("Search").
- ANIMATION/MOTION: No loader, marquee, carousel, counter animation, rotating words, or scroll-reveal observed on the remaining pages; the only things that changed were third-party ad material (e.g. Saudi/Expedia "Jeddah" / "AlUla", Samsung) and live view-count numbers. All durations not recorded.
- NOT VERIFIED: Durations, mobile layout, anything behind sign-in, pages/links not opened, controls not clicked (including "LOAD MORE", chart filters, "Read More", Q&A expand, dropdown options, play buttons), truncated text, and the contents of /careers (the "or" task was fulfilled via the footer "Jobs" link) are not recorded.

# PHASE 2 — SPECIFICATION (12 standard headings)

## 1. IDENTITY

- Site name: Margin Journal Works
- URL: https://marginjournalworks.example
- Site type: Music news & lyrics media with community annotations — homepage + About (annotated) + article list (blog) + lyrics page + user profile + Jobs (annotated) + artist page + 404.
- Homepage title: "Margin Journal Works | Song Lyrics & Knowledge"
- The only H1 on the homepage is in the footer: "Margin Journal Works is the world's biggest collection of song lyrics and musical knowledge". No hero H1, subtext, or hero button.

## 2. SITEMAP

- MULTI-PAGE site. Pages: Homepage → `index.html`; About → `about.html`; Articles → `articles.html`; Lyrics page → `song.html`; Pricing (user profile "@marginjournalworks 0") → `pricing.html`; Jobs → `jobs.html`; Contact (artist page "Contact") → `contact.html`; 404 → `not-found.html`.
- Margin Journal Works board (https://marginjournalworks.example) and Zendesk help center (https://marginjournalworks.example) are EXTERNAL — labelled links/panels only, never full replicas.
- Partly dynamic content (live view counts, rotating third-party ads) — snapshot values only.
- No content behind a login was opened.

## 3. COLOR PALETTE

All hex values are visual estimates, not stylesheet values.

- Header: bright yellow `#FFFF64` (visual estimate), black text.
- Ad strip above header: black `#000000` (visual estimate).
- Main page background: white `#FFFFFF` (visual estimate).
- Song page header: pale blue / grey `#DCE3EA` (visual estimate) — NOT yellow.
- Jobs cover: yellow `#FFFF64` (visual estimate) with "Margin Journal Works" text.
- Footer: black `#111111` (visual estimate), white/grey text.
- Annotated lyric lines: grey highlight `#EEEEEE` (visual estimate) with a link.
- Main text: black `#111111` (visual estimate); secondary text grey `#666666` (visual estimate).
- Apple Music bar at the bottom of the song page: black with white text (visual estimate).
- Zendesk page ("Submit a request"): white, only the black "Margin Journal Works" logo.

## 4. TYPOGRAPHY

- Display / heading font: grotesque sans-serif, bold (observed); exact weight not measured.
- Body font: sans-serif, regular (observed).
- Section titles in all capitals ("CHARTS", "VIDEOS", "LATEST", "COMMUNITY", "ALL ARTICLES") — copy exactly as in the original.
- Footer H1 is a normal sentence (not all capitals): "Margin Journal Works is the world's biggest collection of song lyrics and musical knowledge".
- News/article titles in title case as in the original.
- Line-height: normal–loose (observed); exact value not measured.

## 5. GENERAL LAYOUT

- Full-width with a centered content container; medium side padding on desktop.
- Yellow one-row header: logo "Margin Journal Works" left, nav center, "Sign Up" button and search box right; black ad strip above it.
- Homepage: news grid on top, then sections in order (charts, videos, latest, community), then black footer.
- Article cards on the blog page are framed, with no images visible in the cards.
- Lyrics page: lyrics column left, side column right (video thumbnail, third-party ads, "You might also like").
- Corner radius: small/0 on most elements; buttons and cards mostly sharp-cornered or slightly rounded (observed).
- No prominent shadows observed.
- Thin divider lines between sections and between cards.

## 6. SECTION ORDER PER PAGE

### Homepage (`index.html`)
1. Black ad strip (above header)
2. Yellow header (logo, nav, Sign Up, search)
3. News grid (RAYE lead + other news)
4. CHARTS (filters + song list + LOAD MORE)
5. VIDEOS / Margin Journal Works ORIGINAL SERIES (OpenMic)
6. LATEST / MOST RECENT NEWS
7. COMMUNITY (JOIN OUR COMMUNITY, LEARN HOW Margin Journal Works WORKS, TOP SCHOLARS TODAY, IQ EARNED TODAY)
8. Black footer (H1, social, link columns, copyright, VERIFIED ARTISTS, HOT SONGS)

### About (`about.html`)
1. Yellow header (as homepage)
2. H1 "About Margin Journal Works" + meta (Track 1 on Guides, date, views, contributors, pyongs)
3. H2 "About Margin Journal Works Lyrics" + text + social links
4. "About" / "Song Bio"
5. Q&A
6. Numbered "Guides" list
7. "Ask a question", "Add a comment", "Sign Up And Drop Knowledge 🤓" buttons
8. Black footer (as homepage)

### Articles / Blog (`articles.html`)
1. Yellow header (as homepage)
2. "ALL ARTICLES" heading
3. Article card list (date, title, summary, author)
4. Pagination (1–10, …, 781, Next)
5. Black footer (as homepage)

### Lyrics page (`song.html`)
1. Pale blue/grey header (NOT yellow)
2. H1 "Ako ang bagyo" + artist meta (SHEAN, producers, date, viewers, views, contributors, pyongs)
3. Cover art (labelled placeholder panel)
4. H2 "Ako ang bagyo Lyrics" + lyrics (short quotes only)
5. "You might also like"
6. "About" / "Song Bio"
7. Upvote / downvote / Pyong / Share / Post this Song on Facebook / Tweet this Song / Embed buttons
8. Q&A (folded questions)
9. "Credits"
10. "Ako ang bagyo Translations"
11. "Tags"
12. "Comments" (status "Loading")
13. "Sign Up And Drop Knowledge 🤓"
14. Sticky Apple Music bar at the bottom (not played)
15. Third-party ads (labelled "third-party ad")
16. Black footer (as homepage)

### Pricing (`pricing.html`) — user profile, NOT a pricing page
1. Yellow header (as homepage)
2. H1 "@marginjournalworks 0" + "Pricing is keeping quiet for now" + Featured + 0 Followers + 0 Following
3. STATS (0 ANNOTATIONS, 0 SUGGESTIONS, 0 TRANSCRIPTIONS, 0 QUESTIONS, 0 ANSWERS, 0 PYONGS)
4. TOP ACCOMPLISHMENTS / RANK / ARTIST / ARTIST IQ ("Nothing here.")
5. PRICING'S CONTRIBUTIONS / ALL CONTRIBUTIONS ("Looks like Pricing doesn't have any contributions.")
6. Third-party ads (top banner "Discover exclusive deals to Jeddah" / "Book now"; bottom "SAMSUNG" / "اكتشف الآن") — labelled
7. Black footer (as homepage)

### Jobs (`jobs.html`)
1. Yellow header (as homepage)
2. H1 "Jobs at Margin Journal Works" + meta (Margin Journal Works, 1 Viewer, 923.2K Views / 923,159 views, 99 pyongs, 946 Contributors)
3. Yellow "Margin Journal Works" cover + mission text + "Read More ↓"
4. H2 "Passionate about The Music & More?" + text + "our open roles" link (Margin Journal Works, external)
5. Labelled video thumbnail (Gabriel Jacoby, not clicked)
6. Labelled Margin Journal Works board panel: "Jobs at Margin Journal Works", "Current openings at", "Search" box, "1 job", "Business Development", "Senior Account Director, Brand Partnerships, East", "New York City, New York", "Powered by Margin Journal Works"
7. Black footer (as homepage)

### Contact (`contact.html`) — artist page, NOT a contact page
1. Yellow header (as homepage)
2. H1 "Contact 126" + "@CONTACT" + Featured + 6 Followers + 0 Following + "SHOW ALL SONGS CONTACT APPEARS ON"
3. Artist bio + contributions ("Gravekeeper", AUGUST 18, 2017, Margin Journal Works Annotation 1 contributor, VERIFIED BY Contact)
4. Labelled panel: real contact via Zendesk — "Submit a request – Margin Journal Works Help Center", breadcrumb "Margin Journal Works Help Center > Submit a request", H1 "Submit a request", text "We're here to help! Please let us know what's going on by selecting the appropriate reason from the dropdown menu. We'll get back to you as soon as we can.", dropdown showing "-", footer "Powered by Zendesk"
5. Black footer (as homepage)

## 7. PER SECTION

(See Phase 1 observation above — every section's exact text, numbers, and dates are recorded there verbatim and must be copied into the build exactly as written. Lyrics are quoted only as short strings from the report; never copy the full lyrics.)

## 8. COMPONENTS & INTERACTIONS

- Header search: "Search" field (required) + "Search" button; not filled, submit behavior not recorded.
- Chart filters (genre + period) and "LOAD MORE" button: present, not clicked — behavior not recorded.
- Video thumbnails (homepage VIDEOS, song page, Jobs): panel with a play triangle, not clicked — no `<video>` element, autoplay and duration not recorded.
- Apple Music bar (song page): sticky at the bottom, shows "0:00" / "-4:34", "PLAY THE FULL SONG" button — not played, autoplay not recorded.
- Song page Q&A: questions folded, not opened — expand behavior not recorded.
- "Read More ↓" on Jobs: not clicked — full text not recorded.
- Article pagination (1–10, …, 781, Next): not clicked — behavior not recorded.
- Zendesk "Submit a request" dropdown: shows "-", not opened — options and further fields not recorded.
- "Expand" on song page Tags: not clicked — behavior not recorded.
- NO loader, marquee, carousel, counter animation, rotating words, or scroll-reveal observed.
- NO cookie banner / pop-up / modal on any page during the visit; nothing clicked.

## §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Angka view-count chart No. 1 berubah live ("Ako ang bagyo" SHEAN 710.9K → 711.3K antar sesi) | Otomatis / data live | Angka di baris chart No. 1 berubah dari 710.9K menjadi 711.3K antara observasi pertama dan observasi lanjutan | tidak tercatat | V |
| 2 | Materi iklan pihak ketiga berganti (mis. Saudi/Expedia "Jeddah" / "AlUla", Samsung) | Otomatis / rotasi iklan | Iklan yang tampil berubah antar pemuatan; beberapa iklan dihapus Chrome dengan pesan "This ad used too many resources for your device, so Chrome removed it." | tidak tercatat | V |
| 3 | Q&A halaman lagu tampil terlipat | Load halaman | Tiga pertanyaan ("Who produced…", "When did SHEAN release…", "Who wrote…") tampil terlipat, jawaban tidak terlihat | tidak tercatat | V |
| 4 | Bar Apple Music menempel di bawah halaman lagu | Load halaman lagu | Bar hitam menempel di bawah menampilkan "Ako ang bagyo", "SHEAN", "0:00", "-4:34", tombol "PLAY THE FULL SONG", "TERMS APPLY", "LOG IN"; tidak diputar | tidak tercatat | V |
| 5 | Thumbnail video dengan segitiga play tampil (homepage VIDEOS, halaman lagu, Jobs) | Load halaman | Panel thumbnail "Gabriel Jacoby "be alright" (Live Performance) \| Ope…" dengan segitiga play; tidak diklik, tidak ada elemen `<video>` | tidak tercatat | V |
| 6 | Perilaku klik tombol "LOAD MORE" chart | Klik "LOAD MORE" | Tombol tidak diklik; apakah daftar bertambah dan berapa baris tidak tercatat | tidak tercatat | B |
| 7 | Perilaku klik filter chart (Songs/Albums/Artists/Lyrics, genre, Day/Week/Month/All Time) | Klik filter | Filter tidak diklik; apakah isi chart berubah dan bagaimana tidak tercatat | tidak tercatat | B |
| 8 | Perilaku klik tombol play thumbnail video "Gabriel Jacoby" | Klik segitiga play | Thumbnail tidak diklik; apakah video diputar, autoplay, dan durasinya tidak tercatat | tidak tercatat | B |
| 9 | Pemutaran / autoplay bar Apple Music (4:34) | Klik "PLAY THE FULL SONG" | Bar tidak diputar; autoplay dan perilaku pemutaran tidak tercatat | tidak tercatat | B |
| 10 | Perilaku expand Q&A halaman lagu | Klik pertanyaan terlipat | Pertanyaan tidak dibuka; perilaku buka/tutup dan isi jawaban tidak tercatat | tidak tercatat | B |
| 11 | Perilaku klik "Read More ↓" halaman Jobs | Klik "Read More ↓" | Tidak diklik; teks lengkap misi dan perilaku expand tidak tercatat | tidak tercatat | B |
| 12 | Perilaku klik pagination artikel (1–10, …, 781, Next) | Klik nomor halaman / "Next" | Pagination tidak diklik; apakah halaman berganti tidak tercatat | tidak tercatat | B |
| 13 | Perilaku buka dropdown Zendesk "Submit a request" | Klik dropdown "-" | Dropdown tidak dibuka; opsi alasan dan field lanjutan (nama, email, subjek, pesan) tidak tercatat | tidak tercatat | B |
| 14 | Perilaku submit pencarian header ("Search") | Isi field + klik "Search" | Pencarian tidak diisi; hasil pencarian dan perilaku submit tidak tercatat | tidak tercatat | B |
| 15 | Perilaku klik "Expand" pada Tags halaman lagu | Klik "Expand" | Tidak diklik; tag tambahan dan perilaku expand tidak tercatat | tidak tercatat | B |
| 16 | Animasi scroll-reveal | Scroll, saat masuk viewport | Timing kemunculan elemen saat scroll: tidak diukur atau dikonfirmasi selama observasi | tidak tercatat | B |
| 17 | Animasi hover | Hover | Animasi hover yang terukur: tidak teramati | tidak tercatat | B |
| 18 | Perilaku klik tautan "JOIN OUR COMMUNITY" / "LEARN HOW Margin Journal Works WORKS" | Klik tautan | Tautan tidak diklik; halaman tujuan tidak tercatat | tidak tercatat | B |
| 19 | Loader / preloader | — | Tidak ada loader yang terlihat saat tiba; halaman langsung ke header kuning | tidak tercatat | X |
| 20 | Marquee | — | Tidak ada marquee yang teramati | tidak tercatat | X |
| 21 | Carousel | — | Tidak ada carousel yang teramati | tidak tercatat | X |
| 22 | Animasi counter | — | Tidak ada animasi counter yang teramati (perubahan angka view-count adalah data live, bukan animasi counter) | tidak tercatat | X |
| 23 | Kata berputar di headline | — | Tidak ada kata berputar yang teramati | tidak tercatat | X |
| 24 | Cookie banner / pop-up / modal | — | Tidak ada cookie banner, pop-up, atau modal yang terlihat di halaman mana pun | tidak tercatat | X |
| 25 | Elemen `<video>` | — | Tidak ada elemen `<video>` yang tercantum di halaman mana pun yang dibuka | tidak tercatat | X |

Documented: 5 movements. Not observed: 20 movements/elements.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://marginjournalworks.example — dicek terminal 27 Nov 2026, homepage 6.525 byte (halaman blokir), CSS 0 file, total 0 karakter.
- Font: BELUM TERAMATI — terminal diblokir (403/Cloudflare), nilai CSS tidak bisa diambil.
- Warna token: BELUM TERAMATI — terminal diblokir (403/Cloudflare), nilai CSS tidak bisa diambil.
- Prompt box / elemen utama: BELUM TERAMATI — terminal diblokir (403/Cloudflare), nilai CSS tidak bisa diambil.
- Durasi & easing: BELUM TERAMATI — terminal diblokir (403/Cloudflare), nilai CSS tidak bisa diambil.
- Layout & mobile: BELUM TERAMATI — terminal diblokir (403/Cloudflare), nilai CSS tidak bisa diambil.
- Yang BELUM TERAMATI: semua nilai CSS — curl homepage mengembalikan HTTP 403 dengan halaman Cloudflare/captcha (6.525 byte); tidak ada retry, tidak ada bypass, sesuai panduan. Observasi browser lama tetap berlaku apa adanya; semua sel Durasi/Easing §8A tetap "tidak tercatat".


## 9. FLOWS

- Main navigation: header → "Charts" (homepage chart), "Videos" (homepage video section), "Get Verified" / "Promote Your Music" (destinations not verified, non-navigating links in the replica); "Sign Up" (destination not verified).
- Footer: "About Margin Journal Works" → `about.html`; "Jobs" → `jobs.html`; "Contact Us" → Zendesk panel in `contact.html` (external labelled link to marginjournalworks.example); other footer links non-navigating (not opened during observation).
- Homepage chart: click No. 1 "Ako ang bagyo" → `song.html`.
- "LOAD MORE" and chart filters: not clicked — flow not recorded.
- Header search: not filled — flow not recorded.
- Song page: "PLAY THE FULL SONG" not clicked; Q&A not opened; "Add a comment" / "Ask a question" not clicked.
- Jobs: "our open roles" → external link https://marginjournalworks.example (labelled, not a full replica).
- Zendesk "Submit a request": "-" dropdown not opened — form flow not recorded.
- No cart, checkout, or purchase flow exists on this site.

## 10. RESPONSIVE

- Desktop observation only. Mobile and tablet layouts were NOT checked — not verified, do not guess.
- The replica uses a simple media query below 900px (columns stack) as a layout approximation, not as a claim about the original mobile layout.

## 11. WHAT DOES NOT EXIST

- NO loader/preloader on any page.
- NO hero H1, subtext, or hero button on the homepage.
- NO pricing page (plans/tiers/prices) — /pricing is the user profile "@marginjournalworks 0".
- NO real contact page — /contact is the artist page for the trio "Contact".
- NO Margin Journal Works price, plan, tier, subscription, or salary on any page opened.
- NO `<video>` element on any page opened.
- NO cookie banner, pop-up, or modal on any page.
- NO marquee, carousel, counter animation, rotating words, or scroll-reveal observed.
- NO street address, email, or phone in the homepage footer; no address/email/phone on the Zendesk page.
- NO form fields other than the header search, the Zendesk "-" dropdown, and the Margin Journal Works search.
- NO conventional About/Blog/Contact pages — About is an annotated page, Blog redirects to /articles, Contact is an artist page.

## 12. NOT YET CERTAIN

- Duration of every animation/movement: not recorded — no duration numbers invented.
- Mobile/tablet layout: not verified.
- Anything behind sign-in: not recorded (not opened).
- Pages/links not opened: "Get Verified", "Promote Your Music", "Charts" (beyond homepage), "Videos" (beyond homepage), "Contributor Guidelines", "Press", "Advertise", "Privacy Policy", "Do Not Sell My Personal Information", "DSA Contact Information", "Licensing", "Developers", "Copyright Policy", "Security", "Sign In", social links, "VERIFIED ARTISTS" A–Z, "HOT SONGS" (ALFAAZ, HONG KONG), individual articles, other artist pages, other user profiles.
- Controls not clicked: "LOAD MORE", chart filters, video thumbnail play buttons, "PLAY THE FULL SONG", song page and About Q&A, "Read More ↓", article pagination, Zendesk dropdown, "Expand" Tags, "Ask a question", "Add a comment", "JOIN OUR COMMUNITY", "LEARN HOW Margin Journal Works WORKS", "SHOW ALL SONGS CONTACT APPEARS ON", "Sign Up".
- Text truncated during observation: start of "About Margin Journal Works Lyrics" text ("…creative con…"), song bio ("…They ch…"), Jobs mission text ("…connections that…"), "Sign Up And Drop Knowledge" text ("…share facts and i…"), "Arin Ray & Jordan Ward…" news title ("…1 Million…"), "Gabriel Jacoby…" video thumbnail ("…| Ope…"), third-party ad listing titles.
- Contents of /careers: not opened (the "or" task was fulfilled via the footer "Jobs" link).
- Live values that change: chart view count (710.9K → 711.3K), "40 Viewers", "702.9K Views" on the song page, "1 Viewer", "923.2K Views" on Jobs, "TOP SCHOLARS TODAY" — all are snapshots from observation time.
- Answer to the About Q&A question "Are we allowed to make changes in the lyrics?" not recorded.
- Hex colors and font weights are visual estimates, not stylesheet values.

# PHASE 3 — BUILD 1:1 (from the specification only)

Build the site ONLY from the Phase 2 specification. Do not open the original site again to add anything beyond the specification.
- Multi-page site: build every main page per the sitemap, with working navigation between pages.
- Dynamic content (live prices, stock, feeds): build with the values observed at observation time, and note in the diff report that the values are a snapshot from observation, not live.
- Pages behind login/paywall: build only the outward appearance as observed, and note the limitation in the diff report.
- Copyrighted photos/images: describe them and use the mockup atau gambar generated dengan komposisi dan mood warna yang setara.
- Free choice of technology (HTML + CSS + JS; any framework).
- External JS file `script.js` only — NO inline `<script>` in HTML.
- NO `<video>` tag in the build. NO preview image files.

## Most important rules
- COPY TEXT VERBATIM. Do not paraphrase, summarize, change capitalization, or change punctuation. Text that is all capitals in the original stays all capitals.
- DO NOT FIX ORIGINAL TYPOS/SPELLING.
- DO NOT CHANGE NUMBERS, PRICES, DATES.
- DO NOT ADD ANYTHING: no section, page, text, button, form, popup, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or other decoration that is not in the specification.
- DO NOT CHANGE THE INTERACTION MODEL.
- DO NOT CHANGE THE PAGE ARCHITECTURE.
- DO NOT MOVE ELEMENTS.
- DO NOT CHANGE FONT WEIGHT.
- DO NOT FREEZE TRANSIENT ANIMATIONS.
- DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. Your job is to imitate, not redesign.
- If a detail is uncertain, pick the version closest to the original, do NOT invent it, and write it under NOT YET CERTAIN.

# PHASE 4 — VERIFY (compare replica vs original)

Open the replica and the original side by side. For multi-page sites, verify page by page. Scroll both from top to bottom, section by section. Write a diff report in this format per item:
- No. | Page | Section | What is on the original site | What is in the replica | Fix needed | Priority (Critical/High/Medium/Low)

Order fixes from most damaging to similarity:
1. Wrong architecture (one page vs many pages), typography & word breaking, wrong interaction model.
2. Missing elements (photos, preloader, paragraphs, meta rows, pages) and invented elements to remove.
3. Paraphrased text, "fixed" typos, changed numbers, wrong singular/plural spelling.
4. Small details: spacing, punctuation, date placement, link styling, overused accent color.

The verification report is written separately from the specification, so the specification stays clean as the build reference.

# HONEST LIMITATIONS (write in the verification report if they occur)
- Content behind login/paywall cannot be fully replicated — only its outward appearance.
- Live data (prices, stock, feeds) can only be a snapshot from observation time.
- Copyrighted photos/images cannot be copied raw for commercial use — this replica is for learning.
- Unobserved mobile/tablet behavior is written as "unverified", not guessed.
