# GridRunner Digital — Pre-Launch Landing Page for a Real-World Quest App (1:1 Replica Prompt)

## Role
You are a senior creative front-end developer who builds dark, scroll-driven app landing pages with floating 3D-feeling card fields, giant high-contrast serif headlines and chapter-based storytelling.

## Goal
Build a 1:1 replica of the GridRunner Digital landing page, a fictional pre-launch iOS self-improvement app that turns real-world quests into RPG-style stats. One long page told in chapters, a floating quest-card field in the hero, a waitlist email field at the end.

## Rules
- Copy text verbatim: keep "A chance To …" (capital "To"), "Forty-eight hours", "Not 24", "0:18", "+12", and the different stat orders in body text versus display.
- Exactly three quest cards (no fourth); no waitlist submit button (only the email field); no menu, no cookie banner, no extra CTA in the hero beyond the header pill; no copyright line in the footer.
- The hero card field is scroll-driven (cards float and tilt as you scroll), NOT a click carousel.
- The quest-clock section is NOT a numbered chapter (never label it "Chapter 02").
- "YOUR EMAIL" is vertical lettering and stays vertical.
- Replace imagery (totem renders, card backs) with generated CSS compositions of similar mood; no external images, no `<video>`.
- Respect `prefers-reduced-motion`: static cards, no scroll tilt, no count-ups.

---

# Replica Specification

## §1 Identity
- Name: **GridRunner Digital**. Pre-launch iOS app, waitlist only. Tagline: "Real-world quests, every day". Description: branding and a scroll-driven 3D experience for an app that turns real-world quests into RPG stats.

## §2 Site Map
Home plus two legal pages (Privacy, Terms; contents not observed, keep as `#` links). No navigation menu. Footer email "hello@gridrunnerdigital.example".

## §3 Colour Palette
| Token | Value | Use |
|---|---|---|
| `--bg` | `#182124` | Very dark slate ground |
| `--fg` | `#F2F0F0` | Off-white text |
| `--lilac` | `#CDBDF2` | "Join Waitlist" pill, lilac card |
| `--yellow` | `#F2D544` | Yellow card, checker back |
| `--red` | `#D8402F` | Red card |
| `--white` | `#FFFFFF` | White card |
| `--brown` | `#6B4A3A` | Floral card-back motif |

## §4 Typography
(1) Giant high-contrast display serif (stand-in "Playfair Display" / "Bodoni Moda") for "RECLAIM YOUR LIFE" and chapter headlines — never an extra-bold sans. (2) Bold sans-serif for quest card titles (stand-in "Inter" 700). (3) Small clean sans for body and labels.

## §5 General Layout
One long page, section by section. Header single row: logo "GridRunner Digital" left, strapline centred, pill "Join Waitlist" right. Hero: title over a field of floating quest cards. Chapters labelled "About … — Chapter 0N" except the quest-clock section.

## §6 Section Order
Loader → Header + Hero → About Problem — Chapter 01 → Quest-clock (no number) → About Journey — Chapter 03 → About Voice Feedback — Chapter 04 → About Totems — Chapter 05 → About Stats — Chapter 06 → About Guilds — Chapter 07 → Get in early — Chapter 08 → Footer.

## §7 Per-Section Spec
### Loader
A percentage shown on load ("87%" was the only value seen) before the hero appears. Keep it to ~1.2s in the build.
### Header
Logo "GridRunner Digital"; strapline "One real-world quest a day. Four stats that go up when you do things out in the world."; pill "Join Waitlist" (pale lilac).
### Hero
Title "RECLAIM YOUR LIFE". Floating cards, each showing "0:18" and "+12":
- "The Wind Shifters — Sit in silence for 10 minutes. No podcast, no music, no phone. Just wherever you are."
- "The Temperers of Steel — Leave your phone in another room for the next 2 hours. Out of reach, out of mind. Two hours to find out what your hands do without it."
- "The Brotherhood of Tale — Do something with your hands today that isn't typing. Cook, fix, draw, build. Make one thing the screen had nothing to do with."
Card backs have patterns (yellow/black checker, red/orange geometric, lilac with a brown floral).
### About Problem — Chapter 01
"EVERYONE'S OUT LIVING. YOU'RE WATCHING THEM DO IT ON A SCREEN." Body: "Same week, over and over, until you can't tell them apart. You keep meaning to do the thing, go to the place, become the person, and somehow it's always next week. The loop is comfortable, which is the problem, because comfortable is how a whole year slips by with nothing in it worth remembering."
### Quest-clock (no chapter number)
"Quest accepted. Clock's running." / "QUEST ACCEPTED. CLOCK'S RUNNING." / "Now there's a clock on it. Forty-eight hours to go do the thing, because 'later' is how every one of these dies." / "Not 24, since a day is too easy to lose to work or weather or a bad mood. Two days gives you room to fit it into a real life, and keeps it tight enough that you can't quietly let it slide. The clock is there to turn someday into this week." A clock graphic (CSS ring) counts down.
### About Journey — Chapter 03
"IT STARTS AS ONE QUEST. IT RARELY STAYS THAT WAY." Sub: "No promises. Just what tends to happen when you show up." Five numbered chances:
01 "A chance To end up at someone's table. You went out to do one small thing. Six hours later you're somewhere you didn't plan, with people you didn't know this morning."
02 "A chance To be the only one out there. No one watching, no one to tell. Just you, somewhere you'd normally never be at this hour."
03 "A chance To find the place you'd have walked past. A street you never turn down. A door you never tried. It was there the whole time."
04 "A chance To find the scary thing was nothing. The thing you'd been putting off for weeks took four minutes. Then it was just done."
05 "A chance To come home with something to tell. Not a screenshot. An actual thing that happened, that you were in the middle of."
### About Voice Feedback — Chapter 04
"TELL FUTURE SELF AND SEEKERS AFTER WHAT WAS THAT LIKE?" Sub: "Leave a voice for yourself and for others". Pills "Easy / Medium / Hard". Body 1: "The quest fades by tomorrow. What you felt right after doing it doesn't. Say it out loud while it's fresh, thirty seconds or three minutes, and you've got it forever. It's how a thing you did becomes a thing you remember." Body 2: "Before you start, hear what other people said about this one. After you're done, leave yours for whoever gets it next. Same quest, a hundred different nights. Yours will be the best one." Line: "You can make it longer, right?"
### About Totems — Chapter 05
"DUCK / THE KNIGHT — Took an oath nobody asked for. Honor in full armor, waddling in anyway." "(1) SIX TOTEMS. ONE'S YOURS." "You pick one when you start. It levels up as you do, and it's the face you wear the whole way. Pick the one you're trying to become." Totems: Duck, Cat, Bear, Rat, Frog, Penguin (only Duck has a title).
### About Stats — Chapter 06
"EVERY QUEST LANDS SOMEWHERE." Body: "Point at the part of yourself you want to build, and the quests you take pile up there. Strength, intellect, charisma, wisdom. Some land exactly where you aimed. Some surprise you. Either way, it adds up into someone you weren't last month." Attribution: "Charisma, from The Wind Shifters. Strength, from The Temperers of Steel. Wisdom, from The Keepers of Time. Intellect, from The Brotherhood of Tale." Stats shown: Charisma 0, Strength 0, Wisdom 0, Intellect 0.
### About Guilds — Chapter 07
Small: "Join a guild. Or start one." Large: "PICK YOUR GUILDS. THEY DEFINE YOUR QUESTS". Body: "A GUILD IS A CORNER OF GridRunner Digital BUILT AROUND ONE THING. Getting strong. Getting out more. Slowing down. Making stuff. Join the ones that fit the life you want, and that's where your daily quests start coming from. Or make your own, for your city, your crew, whatever you're into, and pull others in. Nobody's ranked. You just get to see you're not the only one out here."
### Get in early — Chapter 08
"Stop meaning to. Start doing." "We're still building GridRunner Digital, and we're letting the first group in when it's ready. Leave your email and you'll be near the front of the line." Field with vertical label "YOUR EMAIL"; line "Early access · No card, no spam".
### Footer
"Made by Studio Haven", "Privacy", "Real Life Happens Offline", "hello@gridrunnerdigital.example", "Terms", "Join Waitlist". No copyright.

## §8 Components & Interactions
- Loader percentage.
- Hero cards drift, float and tilt with scroll (parallax in 3D).
- Chapter sections reveal as they enter.
- Difficulty pills, totem choice, stat counters: simple hover / selected states (behaviour was not observed).
- No submit flow.

### §8A Interaction table
| ID | Element | Trigger | Effect | Timing |
|---|---|---|---|---|
| 1 | Loader | load | Percentage then hero | ~1.2 s stand-in |
| 2 | Hero cards | scroll | Float / tilt in depth | scroll-linked |
| 3 | Chapters | scroll | Fade-up reveal | .7s |
| 4 | Clock ring | in view | Counts down | linear |

## Responsive
Not verified on the original. Below 768px: stack the header, show one card at a time.

## What Does Not Exist
No navigation menu, no pricing, no login, no popup, no cookie banner, no newsletter, no video / audio, no language or theme toggle, no hero CTA other than the pill.

## Build
One self-contained `index.html`, inline CSS / JS, CSS card compositions; Privacy and Terms as `#` links.

## Verify
- Three cards only; "Chapter 02" appears nowhere.
- Verbatim copy including "A chance To".
- Hero cards move with scroll.
