# Halcyon Co 98 — iOS Support Chat ("Date & Time") (1:1 Replica Prompt)

## Role
You are a UI designer and front-end engineer who rebuilds mobile app screens exactly as captured. You do not guess, add or "improve" anything that is not in the specification.

## Goal
Build ONE self-contained `index.html` (inline CSS only) that replicates the single iOS screen of "Halcyon Co 98" that Mobbin files under "Date & Time" (source: halcyonco98.example): a phone frame (about 390px wide, rounded corners) centred on a white page. The screen is a customer-support chat, NOT a date/time picker. All UI text stays in English, verbatim.

## Rules
- Exact replica, not a redesign. One H1: "Roda" (agent name, the largest text on screen).
- The status bar time is "9.41" with a DOT, not a colon.
- The draft text is built exactly with no final full stop; its continuation is NOT invented.
- Chat timestamps are text, NOT durations.
- Colours in words: light grey status bar; white chat area; black text; light grey pills and captions; bubbles with a white/light grey outline; small black round avatars with white marks; grey composer border, "+" and send arrow; dark grey/black home indicator. Generic clean sans-serif font stack.
- The small trainer shoe photo is built as a CSS colour panel (dark grey/black shoe silhouette on a light tile); no `<img>`.
- No `<video>`, `<audio>`, `<iframe>`, `<img>` or external resources.
- There is NO date/time picker, calendar, clock, bottom navigation/tab bar, back button, search field, call/video button, typing indicator or unread badge on the screen.
- Do NOT build Mobbin's page chrome (title, breadcrumb "Explore > Mobile > Screens", "Save"/"Copy", tags "Date & Time", "Badge", "Text Field", "Selecting & Choosing", "Uploading & Downloading", "See similar" pill, "Explore similar screens").
- Links/buttons with no observed target ("View our Privacy Policy.", "+", send, "×", chevron) get `data-dead` and do nothing.
- All motion is unobserved: do not invent animations; include a `prefers-reduced-motion` rule.

---

# Replica Specification

## §1 Screen structure
- Tall portrait iPhone screenshot with rounded top corners: light grey status bar at the very top; white chat area below. The only dates/times are chat timestamps.

## §2 Status bar and header
- Status bar: left "9.41" black, bold; right cellular signal bars, Wi-Fi fan icon and a nearly full battery, black. No notch, no Dynamic Island.
- Header row: "Chat" in small bold black text at the top left; a small down chevron (⌄) at the top right.

## §3 Conversation
- Centred, large and bold: "Roda" (H1).
- Below it, a small rounded light grey pill: "Today · 9.19 PM".
- Bubble 1 (white/light grey outline, rounded, centre-right; small black round Halcyon Co 98 avatar with a white logo mark at its lower left, outside the bubble): "Thanks for connecting with Halcyon Co 98. We're catching up with your messages and we'll be ready to help soon."
- Small grey caption, left-aligned under it: "Automated Process · 9.19 PM".
- Bubble 2 (same style; small black round avatar with a white "R"): "Welcome to Halcyon Co 98  Alex,  Roda! 🙌 Please let me know more about your concern for today and I am happy to look on to this for you. How are you today?" — 🙌 is the yellow raised-hands emoji at the start of the second line; keep "look on to this" and the double spaces around "Alex,".
- Small grey caption: "Roda · 9.20 PM".
- Centred, small grey, two lines: "Chats are monitored and recorded." / "View our Privacy Policy."
- A thin light grey vertical scrollbar on the right edge of the chat area, about half its height.

## §4 Composer
- A large rounded rectangle with a thin grey border, split by a horizontal line into an attachment area (top) and a text area (bottom).
- Attachment area: a small black circled "×" (remove) near the top centre and a small side-profile picture of a dark grey/black trainer shoe on the left (about a sixth of the screen width, low-resolution, no readable brand text).
- Text area draft: "Hi Roda! I would like to know more about Halcyon Co 98 Velora" (no final punctuation).
- Controls: outside the box at the lower left, a grey "+" in a faint circle; inside the box at the lower right, a grey up arrow (↑, send).
- Home indicator: a short dark grey/black bar centred at the very bottom, below the composer.

## §5 Text in reading order
- "9.41", "Chat", "Roda" (H1), "Today · 9.19 PM", bubble 1, "Automated Process · 9.19 PM", bubble 2, "Roda · 9.20 PM", "Chats are monitored and recorded.", "View our Privacy Policy.", "Hi Roda! I would like to know more about Halcyon Co 98 Velora".
- No prices or testimonials ("USD" ×0).

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
| --- | --- | --- | --- | --- |
| 1 | Status bar "9.41" (static text) | none | Unverified | not recorded |
| 2 | Header "Chat" (static) | none | Unverified | not recorded |
| 3 | Agent name "Roda" (static) | none | Unverified | not recorded |
| 4 | Message bubbles 1 + 2 (static) | none | Unverified | not recorded |
| 5 | "Chats are monitored and recorded." text (static) | none | Unverified | not recorded |
| 6 | Composer + draft "Hi Roda! …" (static) | none | Unverified | not recorded |
| 7 | Home indicator (static) | none | Unverified | not recorded |
| 8 | 0 `<video>` in the build | none | Verified | not applicable |
| 9 | prefers-reduced-motion rule present (nothing to reduce) | user setting | Verified | not applicable |
| 10 | Loader (none on screen) | none | Verified | not applicable |

## Responsive
- Only the phone capture was observed. Keep the portrait phone frame centred at any width and scale it down on narrow screens. It cannot be told from the image whether the draft was cut off in the source; build it as shown.
