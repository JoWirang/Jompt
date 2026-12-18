# Mateo Cruz Craft — Long-Form Personal Essay Portfolio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds editorial, reading-first personal sites 1:1: one narrow column, generous white space, a scroll-driven focus effect and a quiet pill navigation.

## Goal
Rebuild the Mateo Cruz Craft site (https://mateocruzcraft.example), a German designer now at Kindling who also advises and invests, as one self-contained `index.html`: a single long essay of 14 chapters with a large portrait, a fixed bottom navigation pill with a progress ring, and no footer.

## Rules
1. Copy text verbatim (curly apostrophes included). The Halden paragraph in "The beginning" is cut off in the observation: reproduce it as far as recorded and never complete it.
2. Keep numbers and dates exactly: "seventeen", "twenty-two", "In 2022", "more than twenty-five founders and teams", "In 2025", "London, November 2026".
3. Add nothing: no footer, no copyright line, no email or social links, no work grid, no contact form, no top progress bar, no cookie banner, no photo-credit caption, no loader.
4. Colours are described only (no hex published): white page, black for headings, the active paragraph, the margin dot and pill text, medium grey for text not yet reached (replica: #000000, #8a8a8a, #c4c4c4 for far text). The portrait has a dark brown / black ground with warm skin tones.
5. No font name is published: a clean sans-serif throughout (not serif). Hero H1 large, bold, centred, sentence case; H2s large, bold, centred, smaller than the hero; body regular, left-aligned, narrow centred column, generous line spacing.
6. The portrait is copyrighted: draw a stand-in with CSS gradients (dark ground, warm face and hand shapes). The signature is a handwritten-style inline SVG, not typed text.
7. The essay must stay fully readable without JavaScript; the focus effect is an enhancement with a contrast floor and a visible "Focus effect: on/off" control. With `prefers-reduced-motion`, turn the focus effect and portrait growth off.
8. No video, no audio, no external files or fonts.

---

# Replica Specification

## §1 Identity
Mateo Cruz Craft — personal essay site. English. Light theme only. No login. Top control "Skip to content" (a control, not a menu). Portrait alt text: "Mateo Cruz Craft, smiling, his chin resting on his hand, against a dark background"; portrait control "View the photo larger" (opens an enlarged view; Escape closes it).

## §2 Hero
Centred H1 "Mateo Cruz Craft is a German designer." in a tall, mostly empty white viewport; the portrait peeks in at the bottom edge as a small rounded rectangle.

## §3 Intro (no heading; pill label "Early life")
- "I think my love for design began long before I knew what design was."
- "I grew up in Germany, in a family where creativity was simply part of everyday life. My family worked in fashion — my mother, father and sister, all in their own ways, were designers. Our home was full of fabrics, drawings and conversations about how things were made. It was never framed as something special. It simply was how we lived."
- "Some of my earliest memories are of visiting galleries and art fairs with my grandmother, Ilka. She introduced me to art at a very young age, taking me to see exhibitions in our town and beyond. She didn’t teach me with words so much as by example — showing me how to look slowly, how to notice colour and composition, and how to feel something from a work."
- "I didn’t always understand what I was looking at. But I remember how certain objects, rooms, and images stayed with me. I started to notice how a well-chosen detail could change the way something felt. Even then, I was drawn to the quiet power of good design."
- "Looking back, I think that’s where my curiosity began. I wanted to understand why some things stayed with you and others didn’t. Why certain spaces felt calm and others felt chaotic. Why a particular object could make you smile without you knowing why."
- "Today, I collect art myself. Some of the works in my collection once belonged to her. I like to think of them as a continuation of the conversations we started when I was small."
- "I didn’t have a name for any of it then. I was simply paying attention."

## §4 The beginning
- "At seventeen, my curiosity took me to Redwood Bay, California."
- "I had started working on Snapline, a photo-sharing app, and wanted to see what it meant to build a company. I didn’t know it at the time, but that decision would shape everything that came after."
- "I was young and had a great deal to learn. Moving to California gave me the chance to meet people who had already built companies, taken risks, and learned from their own failures. I began to see what was possible if I was willing to put in the work."
- "I learned an extraordinary amount, much of it through mistakes. I learned that enthusiasm isn’t a substitute for discipline, and that good ideas need the right people around them to grow."
- "Snapline didn’t become the company I once hoped it would. But it gave me something more lasting: the conviction that I wanted to spend my life building things, and the humility that comes from trying."
- "Along the way, I was accepted to Halden University, an opportunity I was incredibly grateful for. But I chose a different path."
- The Halden paragraph is cut off in the observation: do not complete it.

## §5 Finding my place in design
- "Over time, I realized that the part of building products I loved most was design."
- "During my time in California, I met Pieter Hale, who was working on an idea that would eventually become Routely."
- "I joined Routely as its first employee and lead designer. We were trying to make discovering and sharing places feel effortless and delightful."
- "I still remember how exciting it was to see something we had created reach people around the world."
- "Those years taught me that good design is never just about making something beautiful. It’s about understanding people and their motivations."
- "I began to see design as a way of translating that understanding into something tangible. Something that could improve how people experience the world."
- "Pieter became a close friend, and our shared interest in meeting interesting people and learning from them eventually led to something new: Short Espresso together."

## §6 Building at scale
- "That curiosity eventually led me to Rapidcart, where I joined as the first designer at twenty-two."
- "It was an intense period. We were building quickly, learning in public, and watching a small idea become something much larger."
- "Working closely with the founders, I helped shape the first version of the app and the early experience of the product."
- "Speed can be exhilarating, but it also tests what you believe about your craft. I learned to make decisions quickly, and to hold on to the details that mattered most."
- "Perhaps most importantly, I learned that design isn’t something a company adds at the end. At its best, it’s woven into how a company thinks."

## §7 Creating Bloomwork
- "After years of helping build other people’s companies, I wanted to create something of my own again."
- "In 2022, I co-founded Bloomwork with Johanna Vell, a design studio built around a simple belief: ambitious founders deserve design partners who care as much as they do."
- "We had the privilege of working with more than twenty-five founders and teams. Each project brought new challenges, new industries, and new people to learn from."
- "What I loved most was getting close to the people behind the companies. Understanding what they wanted to build and why it mattered to them."
- "Building a studio also challenged me in ways design work alone never had. I had to learn about leadership, hiring, and what it takes to build a culture."
- "Eventually, I reached a point where I needed to reconsider how I wanted to spend my time and energy."
- "That chapter taught me to take my ambitions seriously, but not to confuse them with my identity. Some of the best work comes from knowing when to move on."

## §8 Investing in people
- "One of the most rewarding parts of my journey has been meeting people who see possibilities where others see obstacles."
- "Over time, I began investing in and supporting early-stage companies, including Kindling, Fira, Zinnober and others."
- "I’ve never been drawn to investing purely as a financial exercise. What interests me is the person behind the idea — their curiosity, their persistence, their vision."
- "In 2025, I became a Scout for Cedarline Capital. It felt like a natural extension of something I’ve always enjoyed: meeting founders early and helping them think through what they’re building."
- "Some of the most meaningful relationships in my life began with a conversation about an unfinished idea."

## §9 A new chapter
- "In 2025, I joined Kindling."
- "I had first become involved with the company as an investor. But the more time I spent with the founders, the more I wanted to be part of what they were building."
- "The idea behind the company immediately resonated with me: making it possible for more people to turn their ideas into reality."
- "I’ve spent much of my life working at the intersection of creativity and technology. Kindling felt like a place where those two worlds could come together."
- "There’s something wonderfully circular about it. Years after moving to Redwood Bay to build my first product, I had come to a company helping others do the same."
- "I still believe the most exciting technology is the kind that gives people more room to be human."

## §10 Following my curiosity
- "I’ve never been particularly good at limiting myself to just one thing. And I don’t think I ever want to be."
- "Over the years, my interests have taken me from technology to art, architecture, fashion, hospitality and beyond."
- "I’ve always been fascinated by people who care deeply about their craft. People who devote themselves to getting the details right."
- "Alongside my work at Kindling, I spend time advising and collaborating with a small circle of people and companies I admire."
- "I’m also exploring ideas of my own. One is a dream I’ve carried for some time: creating a hotel. A place where design, hospitality, and attention to detail come together."
- "There are other experiments, too. Some small, some ambitious, and some that may never become more than ideas."
- "I’ve come to realize that not everything needs a business case or a clearly defined purpose. Sometimes the value is simply in the exploration."
- "I don’t think curiosity is something you should ever outgrow."

## §11 Writing, speaking and sharing
- "Over the years, I’ve discovered how much I enjoy sharing what I learn."
- "I’ve had opportunities to speak at events such as Thaw, TechDispatch, and Builders Forum, and to exchange ideas with people from all over the world."
- "I enjoy those conversations as much as the work itself. Hearing how someone else sees the world often changes how I see it, too."
- "Together with Pieter, I started Short Espresso, a podcast built around conversations with people whose stories and ideas interest us. It’s given us a chance to learn from people we might never have met otherwise."
- "Writing has become another way for me to explore my thoughts. Sometimes I write about design, sometimes about the people and ideas that inspire me."
- "I don’t write because I have all the answers. Quite the opposite. Putting a thought into words often reveals how much I still have to learn."

## §12 Personal projects
- "Some of the things I care about most begin quietly, without a plan to turn them into a company."
- "One of them is Letters from Mateo Cruz Craft, a personal writing project I’ve been thinking about for a long time."
- "The idea is to write letters to people who have inspired me. People who have shaped the way I think, work, and see the world."
- "I’ve often thought about how much we carry with us from the people we meet, and how rarely we take the time to say thank you."
- "I hope these letters become a small way of doing that. Of paying attention, expressing gratitude, and celebrating the people who make life richer."

## §13 Mateo Cruz Craft Foundation
- "My sister Hella has inspired me to think more deeply about what it means to create opportunities for others."
- "Through her experiences in East Africa, she brought perspectives into my life that were very different from my own."
- "Together with our brother Jonas, we’ve been exploring the Mateo Cruz Craft Foundation, an ambition to support people and communities in building better futures for themselves."
- "I feel fortunate to have had the freedom to follow my interests, take risks, and find people who believed in me."
- "We’re at the beginning, and there’s a great deal we still want to learn. But the intention is simple: to give back, in whatever way we can."

## §14 What design means to me
- "When people ask me what design means to me, I find it surprisingly difficult to give a short answer."
- "I’ve come to think of design as the composition of a feeling."
- "Every object, space, product, or interaction creates an experience. And every detail contributes to how that experience feels."
- "In that sense, I sometimes think of design as being a little like a symphony. Every element has a role to play, and the whole is greater than the sum of its parts."
- "A beautiful typeface can’t compensate for an experience that doesn’t make sense. A thoughtful interaction can’t rescue a product that doesn’t respect its users."
- "I believe the smallest details often reveal the greatest respect for the people who will use what we create."
- "But design also asks something of us. To listen. To question our assumptions. To notice what others might miss."
- "Sometimes I think back to those days with my grandmother Ilka, walking through galleries without knowing exactly what I was looking at, only that it mattered."
- "I still don’t have a perfect explanation. Perhaps that’s why I keep looking."

## §15 To be continued
- "I don’t know exactly what I’ll be doing ten years from now. I hope I never become too certain."
- "Looking back, I realize that some of the most meaningful things in my life were never part of a plan. They happened because I followed my curiosity, said yes to an opportunity, or met the right person at the right time."
- "What I do know is that I want to keep making things, learning from people who see the world differently, and building things that help others do the same."
- "There’s still so much I want to learn, so many people I want to meet, and so many things I dream of creating."
- "If you’ve made it this far, thank you for taking the time to get to know me."
- "I hope our paths cross someday."
- Sign-off, three centred lines: "To be continued," / handwritten signature image "Mateo Cruz Craft" / "London, November 2026"

## §16 Credits
- "Looking back, I realize how much of my story has been shaped by the people I’ve met along the way."
- "People who believed in me, challenged my thinking, shared their knowledge, opened doors, and inspired me to keep going."
- "Some have been part of my journey for years. Others for only a brief moment. But each has left something with me."
- "I wouldn’t be where I am today without their kindness and generosity."
- "To all of them, thank you. More than you know."
## §17 Fixed navigation pill and Back to top
Bottom-centre pill, visible throughout, showing the current section name and a small circular progress ring that fills with scroll. Clicking it expands a centred white rounded panel listing, in order: "Mateo Cruz Craft", "Early life", "The beginning", "Finding my place in design", "Building at scale", "Creating Bloomwork", "Investing in people", "A new chapter", "Following my curiosity", "Writing, speaking and sharing", "Personal projects", "Mateo Cruz Craft Foundation", "What design means to me", "To be continued", "Credits", with a black dot on the current item and a close "×" top right; clicking again collapses it. The label sometimes lags one section behind (quirk of the original: keep a small lag). A circular "Back to top" arrow button sits bottom-right (behaviour unverified; replica scrolls to top).

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Hero word highlight | scroll | First word(s) black, the rest grey; words turn black one by one as scrolling starts; reversible | verified live |
| 2 | Portrait growth | scroll | Small rounded rectangle grows and rises to the centre, lower edge fading into white; reversible | verified live |
| 3 | Paragraph focus | scroll | Paragraph below the reading line is grey and slightly blurred, turns black and sharp at the centre, previous one fades back to grey; reversible | verified live |
| 4 | Margin dot | scroll | Small black dot in the left margin marks the current paragraph | verified live |
| 5 | Pill label + progress ring | scroll | Label follows the section in view (with lag), ring fills | verified live |
| 6 | Pill expand / collapse | click | Full 15-item list with current-item dot and "×" | verified live |
| 7 | Portrait enlarge | click | Enlarged view of the portrait; Escape closes it | verified live (earlier pass) |
| 8 | Continuous motion, parallax, scramble text, loader | — | none observed | do not build |

No durations or easings were recorded; the replica uses short (about 0.3–0.4 s) transitions.

## Responsive
Only desktop (1919×998) was observed. Fallback: the column is fluid with 22px side padding under 700px, the margin dot moves inside the padding, the pill stays bottom-centre.

## What Does Not Exist
Header menu, logo, CTA, footer, email, social links, work index, cards, colour blocks, accent colour, carousel, video, marquee, cookie banner, reading-progress bar at the top.

## Build
One `index.html`, inline CSS and JS. Scroll handling with `requestAnimationFrame`; focus state set by distance from the viewport centre; pill label updated with a short delay to keep the lag quirk.

## Verify
14 chapters in order with verbatim copy; Halden paragraph not completed; two underlined "Short Espresso" links; sign-off on three centred lines with a drawn signature; pill lists 15 items; essay readable with JS off; no footer; no external requests.
