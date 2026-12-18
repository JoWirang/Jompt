# MetricFlow Nine — Community App Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds playful SaaS product landing pages with exact fidelity, including truncated text fragments and widget mockups.

## Goal
Build a 1:1 replica of MetricFlow Nine (metricflownine.example), a fictional group-space app with widgets, as one `index.html`: the home page plus the Widgets overlay (the second "page", which keeps the same URL). Observed in a live browser on 29 Nov 2026 (two loads, full scroll, two hovers, Widgets overlay, final reload); CSS and JS dissected by terminal on 30 Nov 2026.

## Rules
- Copy is verbatim. Fragments marked [truncated] stay truncated; never complete them.
- The hero heading's second word was blank on load 1 and "groups" on load 2. The terminal found a rotating list ["peoples","groups","friends","clubs","team","classroom","league"] changing every 1.92s with a 520ms slide (cubic-bezier(0.22, 1, 0.36, 1)) and 300ms opacity; animate it, starting on "groups", and keep it static under reduced motion.
- The hero phone mockup (a vector animation in the source, no interval in code) cycles rating card → "Flow" poster → chat; use a 4s-per-frame stand-in.
- Widgets overlay: backdrop rgba(0,0,0,.80) fading in over .25s ease; panel scales from .95 and rises 8px over .3s cubic-bezier(0.34, 1.56, 0.64, 1); closed by "×".
- The download panel "IPhone" / "Mac Desktop" is sticky bottom-left throughout the scroll.
- No cookie banner, no video. Imagery as CSS gradients and labelled placeholders. Generic font stacks (measured stand-ins: Ferry Sans for text, Gauge Mono for nav pill labels). Support `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Fictional brand "MetricFlow Nine". Pale grey page (#f3f4f6 / #f9fafb), black text and buttons (#0a0a0a / #1a1a1a), white cards, borders #e5e7eb / #d1d5dc. Bright yellow phone mockup; widget cards in blue, pink and black; red calendar highlight. Large bold plain sans headings, smaller sans body, small grey-blue body text, small monospaced labels in the nav pills. Breakpoint 960px.

## §2 Header
Logo "MetricFlow Nine"; nav pills "SNEAK PEEK", "Login", "Widgets", "Download", "Memo", "Join Waitlist" (black button). Hovering "Join Waitlist" or "Widgets" produces no visible change.

## §3 Hero
Heading "Make a space for your" + rotating word. Subheading "Groups are more than just chat threads. MetricFlow Nine is the space you've always wanted to gather, connect, and actually do things together." Yellow phone mockup: "9:41", "Rewatch Regroup", "Felix 16:29 NEVER SUBTITLES", "okay someone suggest!", "Mara 16:29 CRIES EVERY TIME", "what about Flow again?", "there's no dialogue and it still / wrecked me", poster "Flow", "SPECTACULAR. / WILL RESONATE WITH KIDS THE WORLD OVER"; chat frame "Thea 16:29 HOST", "rate glass town before sunday", "I have strong feelings and need to know if I'm alone", "Jonah rated The Glass Town 4 Stars", "Jonah 16:29 CINEMAAAAAA". Sticky panel "IPhone" "Mac Desktop".

## §4 Rewatch rating + calendar
"Rate this rewatch and we can discuss what" / "everyone thinks in our next meet" [truncated], "Rate", "I have strong feelings and need to" [truncated]; calendar "June" "2026" "S M T W T F S" "31 1 2 3 4 5 6".

## §5 Own your weird little space
"Own your weird little space!" "This isn't a channel in someone else's app." "Get your own address, fill it with your stuff, even charge rent." Swear jar card: "SWEAR JAR" "83 Swears" "reset" [truncated]; "Corwin Lassiter" "Just now" "36"; "Ash Tamsin" "2h ago" "13".

## §6 Feature tiles
"Your Domain" — "Every space has an address people can find. This one shouldn't be any different". "Widget Tiles" — "Lil' apps that interact with your chat and make your space useful and fun". "Members Only" "$12 / month" "Join". "Paid Spaces" "COMING SOON" — "Create a members-only space and automate membership. Make a space worth building".

## §7 Make your space useful
"Add widgets to your space and help everyone do things. Widgets live in their own drawer next to your chat so they can never get lost with the stream." Chips "Confirm head count for a game" "Collect money for an event" "Make decisions amongst chatter" "Clear todo list for everyone". Score card "FC Eastbank" "3-2" "vs" "Westgate United" "4-1" "Sunday, Apr 26" "3:00 PM"; chat "Marcus CAP 6:31 PM" "who's in for sunday?" "tap playing on the car ✌ need 8 minimum"; "Brooke TREASURER 6:31 PM" "fall dues are posted, due july 3" [truncated].

## §8 Make widgets for each other
Chat fragments: "and someone bring a pump, both balls are flat", "that like united's gonna be after sunday", "you can see teh breakdown be" [truncated], "Maddie LIL 6:31 PM" "oof okay, paying now before I s" [truncated]. Heading "Make widgets for each other" + "Describe something silly and it's in your widget drawer within minutes, usable by everyone. AI should help you make things, not chime in on your conversations." Horoscope cards: "Sarah" "Leo" "Your natural leadership shines today. Take charge of the new project, but remember to listen." "Syncs with Gemini"; "David" "Gemini" "Your intuition is a superpower right now. Trust your gut on the new hire."; "Maya" "Leo" "Communication is flowing. Lead the retro, your energy will" [truncated]; "James" "Leo" "Focus on the micro interactions. The magic is hiding in the details" [truncated].

## §9 Make your space fun
"Every space you make will be different. Set the background, drop in stickers, upload your own reactions, and change your name tag in that group." Tiles: "Background" "Set a photo, a color, or a gradient behind everything in the space"; "Stickers" "COMING SOON" "Pin stickers anywhere in your space and drag them around whenever"; "Inside Jokes" "Upload custom emojis and GIFs that are fitting for the group"; "Name Tags" "Add a name tag, make it silly (or helpful), give yourself some extra flair". Chat "Marcus" "G.O.A.T." "10:38 AM" "ready when you are".

## §10 It's widgets all the way down
"Widgets are what make your space more than just a chat. Vibe code silly trinkets / or productive tools. They're always within reach for all your peoples." "Make Something Special" "Generate best quotes from our chat". "Widget Studio" (diagonal shimmer, 4s ease-in-out 1s infinite) "Our Studio turns what you imagine into a lil' app / that lives in a simple tile". Studio chat: "You" "make me a to don't list" "Planned for 23s" "Thinking" "Working out how the crossed-off state should render"; "Noah Wilson" "make it so all the items added are crossed off". "Collaborate" "Work on a widget with a friend. This is actually / how groups want to use AI together".

## §11 The Nursery
"The Nursery" "The Nursery 2026 Season Pass" "May 3 - Oct 1" "Public Records" "Buy Now · $296.68"; "Yesteryear" "Cleo Vane Hartley" "Pass" "Read it" [truncated]; "Files" "Qs for" [truncated].

## §12 Rules tiles
"Ready Mades" "Select from a number of our pre-made widgets that you can grab off the shelf". "Integrate" "Plug in the apps you already use and make your space do even more". "Your space your rules" "Want a single chat or multiple rooms? What about video chat or stick with text only? You decide what goes into your space". "Mountain Top" "# Engineering" "# Design" "# Growth and C..." [truncated]; "Rooms" "Create rooms to organize topics in this chat"; "Video Chat" "Start video calls in this chat".

## §13 Footer
"Join the waitlist" "We're rolling out slowly so we can be high-touch with everyone. If you're / absolutely dying to use this, shoot me a quick email." "hello@metricflownine.example"; input "I want a space for my..." + "Join". Card "Birthday Bash". "Announcement" card summarised: a courtyard get-together, 4pm Saturday, bring snacks and drinks. "©MetricFlow Nine 2026" "Privacy Policy" "Terms of Service".

## §14 Widgets overlay
"×"; "The Nursery" "The Nursery 2026 Season Pass" "May 2 - Oct 11" "Public Records" "Buy Now · $264.68"; "Announcement" "Jory Maddox" "Office closed this Friday for the holiday 🏖" "All deadlines originally due Friday are pushed to Monday" "ENJOY!"; "Links" "3 Links · 2m ago" "Lantern Podcast" "Soundwell" "Competitor pricing page" "Ledgerline" "Instant Huddle Call" "huddle.example" "Jace Bramwell, league champi…" [truncated] "The Sideline Daily"; "June" "2026" "Jun 17" "Northside Run - 4 miles" "7PM - Linden Park" "Jun 22" "Monday Nite Owls - 8 miles" "8PM - Fairmont Park"; "Todo" "5 tasks · 2m ago" "Finish the report draft" "Review budget" "Book flights" "Pickup groceries" "Send invoice"; score card "FC Eastbank" … "Harborview Park Pier 5 (HVP), Harborview Field South (HVP-FS)" "Playing" "Maybe".

## §8A Motion Table
| # | Element | Trigger | Duration / Easing | Status |
|---|---|---|---|---|
| 1 | Phone mockup cycles rating card → "Flow" poster → chat | Time | not recorded (4s/frame stand-in) | Verified |
| 2 | Hero second word rotates | Load | 1.92s interval; 520ms cubic-bezier(0.22, 1, 0.36, 1); opacity 300ms | Not verified in one load (mapped from code) |
| 3 | Join Waitlist hover | Hover | none | Not observed (no change) |
| 4 | Widgets link hover | Hover | none | Not observed (no change) |
| 5 | Widgets overlay opens | Click | backdrop .25s ease; panel .3s cubic-bezier(0.34, 1.56, 0.64, 1) | Not verified (mapped from code) |
| 6 | Mockup/cards change on scroll | Scroll | not recorded | Not verified |

## Responsive
Only desktop was observed. Under 960px stack two-column rows into one column, shrink the phone mockup, and wrap the nav pills.

## What Does Not Exist
Cookie banner, video in the build, prices other than "$12 / month" and the two Nursery passes, destinations for "SNEAK PEEK", "Login", "Download", "Memo", "Join Waitlist" (not clicked).

## Build
One `index.html`, inline CSS and JS, Widgets overlay in the same file, sticky download panel, no external requests.

## Verify
Every quoted string appears once in its section; truncated fragments remain truncated; overlay opens from "Widgets" and closes with "×" or Escape; no `http` URL in the file; motion stops under `prefers-reduced-motion`.
