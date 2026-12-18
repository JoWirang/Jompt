# Beacon Labs House — Family Office Voxel-World Site (1:1 Replica Prompt)

## Role
You are a senior creative front-end developer who builds playful scroll-driven 3D worlds: isometric voxel dioramas on a black ground, pixel logos, bilingual Japanese/English copy lying flat in the world.

## Goal
Build a 1:1 replica of the Beacon Labs House "No.10" site — the fictional family office of the founding family of Kitebright Co., Ltd., a fictional Japanese game maker. One `index.html`: an entry gate, a fixed left nav, and one continuous isometric voxel world travelled by scrolling, divided into four districts (Statement, Legacy, Philosophy, About). Copy verbatim.

## Rules
- The source renders everything in a WebGL canvas. Rebuild it with CSS 3D (isometric `rotateX/rotateZ` planes, cube divs, inline SVG) — no canvas library, no external files.
- Text in the world is chunky pixel lettering lying on the ground; fixed UI uses a small clean sans in grey/white.
- One English word in the Legacy body is hidden behind a voxel cube; keep it as "[…shi…]" — do not guess it.
- The splash advertises sound and shows a "Sound : On / Off" toggle; do not add any audio (no `<audio>`); the toggle only flips its active label.
- No footer, no contact block, no copyright, no form, no CTA besides "Enter →". After the last scene the world loops back to Statement (build: a "back to Statement" jump at the end).
- No hex codes or font names were published. Palette (described): black voxel ground with a dark grey checker, saturated red, bright yellow, sky blue, green, grey letters with tiny coloured pixel flecks. Generic font stacks only.
- Desktop observed only; on narrow screens fall back to a plain vertical scroll of the districts.

---

# Replica Specification

## §1 Identity
Pixel logo "N10". Site name "Beacon Labs House / No.10 / Beacon Labs House" (the page H1), "Since 2020".

## §2 Entry gate
Black screen with a faint dot grid; large pixel "N10" logo centre-right; small red/blue/yellow/green cubes scattered; dark grey pill button "Enter →". Copy: "This website contains sound." / "Please use your speakers or headphones to enjoy the experience to its fullest." Clicking Enter fades the gate out and reveals the world.

## §3 Fixed left nav (~150px)
"N10" logo in a thin grey frame; H1 block; "Since 2020"; links "Statement", "Legacy", "Philosophy", "About" (active: white bold; others dimmed grey; updates on scroll; click scrolls to the district); "View :" with two icons (isometric cube view active, top-down grid view — toggling flattens the world tilt); "Sound : On / Off" (On active).

## §4 Opening world
No overlay headline. Voxel city: yellow castle and red castle, blue river with a red bridge, green trees, grey road with tiny pixel people, red bus, white truck, yellow taxi, grey maze.

## §5 01 Statement
Grey bar label "01 STATEMENT". Headline (Japanese, giant voxel letters): "挑戦と、生きていく。" Sub-headline: "Dream. Leap. Live." English body: "In a world where there are many things we must protect, we must continue taking on challenges for the things that matter most to us. We will continue facing forward, taking on new challenges in order to pass down Kitebright's originality, its love of play, and its sense of challenge to the next generation. We at the Beacon Labs House will put our efforts toward a better future for the people of Japan, for the people of the world." Desert district: white elephant, panda, red fox, yellow lion with red mane, green cactus, blue pond, large red voxel sun, red "N10" banner, blue fountain.

## §6 02 Legacy
Headline (Japanese): "継承。そして使命。" Sub-headline: "Our Beacon Labs House journey - What we're about". English body: "In 1889, Fusaki Ashina began producing flower-pattern playing cards in Shimo-ku, Kayato. This was the beginning of Kitebright. Kitebright went on to inspire dreams and imagination in generations of children in Japan through its creation of many original entertainment and play products. Decades later, the company's third president, Hiro Ashina, took the helm. Through his fresh ideas paired with his ability to act boldly on his intuition, he transformed Kitebright into the globally acclaimed game maker that you know today. We are Kitebright's founding Beacon Labs House. We know the route our company followed on its journey to success, as well as the peaks and valleys of corporate life for Hiro and his predecessors. We know how the company's success was built on […shi…] and his evolution of thought and the expansion of the company's minds. We understand what was passed on to Hiro from his predecessors and what he eventually made of it. That's why we believe that it is our responsibility to pass down Hiro's passion through generations of society's future, generations of the world. While investing his wealth and wisdom in the leaders of tomorrow and beyond who will fearlessly tackle societal issues in order to build a brighter future for the world." Beach and city district: palm trees, crab, red octopus, red-white lighthouse, container ship, yellow crane, red lattice tower, rainbow, ferris wheel, "1889" spelled in voxel blocks.

## §7 03 Philosophy
Headline (Japanese): "4つの理念". Four principles beside grey voxel markers 1–4 with red/yellow/green/blue edges:
1. "We must continue the legacy that Hiro Ashina built around creativity, boundary pushing, foresight, and user-focused thinking."
2. "We must proactively take on the social challenges faced by the next generation and continuously produce innovations that break from conventional thinking."
3. "We must proactively make investments designed to tackle the social issues faced by Japan, so that we can connect with society by giving our wealth back to it."
4. "To expand the Beacon Labs House legacy, we must apply the assets we have inherited from our ancestors and pass on to the next generation, with the goal of making a lasting contribution to society."

## §8 04 About — activities
- "01. Business Incubation" / "アイデア・技術・事業開発": "Assets that have no meaning or purpose simply turn into cold, lifeless cash—and that is why we at the Beacon Labs House will continue to give meaning to our assets. The fortune built through the challenges taken on by our predecessors now allows us to take on new challenges of our own. Free from existing frameworks, we identify the seeds of ideas and technology and develop them into businesses. This is our challenge: working alongside the people who will lead the next generation to create new value."
- "02. Philanthropy" / "次世代への富と知見の還元": "It is our duty to never forget where our assets come from. They come from the money spent by people all over the world for time spent enjoying entertainment—with their children, friends, Beacon Labs House, or themselves. Understanding this background and never forgetting our gratitude and respect for its origins, we use our assets to give back to the next generation. Like Hiro Ashina before us, we support the leaders who take on the social issues of the next generation and encourage them in their endeavors. That is our mission."
- "03. Investment" / "投資活動(経営・資金支援)": "Our goal is to use our investments to drive innovation in Japan. By being more proactive in the companies we invest in, we will spark reform in Japan so that challenges to create new value are widely accepted. Using diverse investment styles unconstrained by conventional methods and the Beacon Labs House network, we will work with next-generation entrepreneurs to change society."
Visual: voxel towers, green dragon, red volcano with yellow lava, white pixel ghost; final snow scene with a giant grey "N10" frame, red "N10" banner, red house with white roof, skiers. Then loop to Statement.

## §8A Motion Table
| # | Trigger | Element | Effect | Status | Duration |
|---|---|---|---|---|---|
| 1 | scroll | camera / world | diagonal travel across the isometric world | verified | scroll-linked |
| 2 | click nav link | camera | fly to district (screen dark for seconds) | verified | not recorded (build: smooth scroll) |
| 3 | click "Enter →" | gate | dismiss gate | verified | not recorded (build: .6s fade) |
| 4 | scroll | nav active state | white bold on current district | verified | instant |
| 5 | end of world | loop | back to Statement | verified | — |
All motion is disabled or instant under `prefers-reduced-motion`.

## Responsive
Below 900px the nav becomes a top bar and the districts stack as flat (untilted) panels.

## What Does Not Exist
Footer, contact, forms, plain-text alternative view, audio file, HTML images.

## Build
Single self-contained `index.html`, inline CSS/JS, CSS 3D voxels, no external resources, generic fonts, `prefers-reduced-motion` respected.

## Verify
Gate closes; nav highlights and jumps; all four districts with verbatim copy; no external URLs.
