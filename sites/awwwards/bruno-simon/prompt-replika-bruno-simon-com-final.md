# Henrik Solberg East — Drivable 3D Portfolio (1:1 Replica Prompt)

## Role
You are a creative front-end developer who builds game-like portfolios: a dusk world seen from an isometric camera, a small car, and a dense settings-and-achievements menu.

## Goal
Replicate the look and flow of a one-address portfolio belonging to the fictional developer Henrik Solberg East: a loading screen, a camera flight, the idle scene, the "W" start, and the menu overlay. One `index.html`. The 3D world is represented by labelled image placeholders on a CSS stage, not by real 3D. English copy verbatim.

## Rules
- Copy text exactly, keeping the typo "Vist" and the missing period after "Witness a cataclysm".
- No header, nav bar, prices, login or cookie banner. "cookies" appears only inside the achievements list.
- Effects that were never observed (second red button, speaker, menu buttons, keys other than "W") do nothing.
- Shorten the loading wait to about a second. Colours in words; generic fonts; no external requests.

---

# Replica Specification

## §1 Identity
Tab title starts as "Henrik Solberg East's" and becomes "Henrik Solberg East          🚗   🌳         " once the scene has loaded.

## §2 Loading and camera flight
Near-black screen with a faint purple gradient. Then a slow descent: first a dark grid floor with small purple crosses and a glowing ring, then the whole scene.

## §3 Idle scene
Dusk, dark purple ground with a glowing purple grid. A red-pink jeep with orange headlights sits on a glowing white-purple circular platform. Around it: purple trees, orange street lamps, lit orange lanterns, a wooden bridge over blue water, and big blue 3D letters "…Henrik Solberg East" half-buried in spiky grass at the bottom. The only on-screen text is a white handwritten "CLICK TO START" with a curved arrow to the car and a small speaker icon under it. Two small red square buttons top-right: menu, and a location/person icon.

## §4 Start
Scrolling moves the camera closer. Clicking the car changes nothing. Pressing "W" zooms close, turns the platform into a glowing orange ring and bursts pink and purple particles above the car.

## §5 Menu overlay
Dark panel over the world. A top row of eight icon buttons without labels (home, settings, gamepad, trophy, film, compass, help, close). A photo-like picture on the left: the jeep on its glowing circle under a pink blossom tree beside a bench and a lamp. On the right, narrow hand-lettered headings and rounded body text.

**"Henrik Solberg East'S HOME"**: "Welcome!" / "My name is Henrik Solberg East, and I'm a creative developer (mostly for the web)." / "This is my portfolio. Please drive around to learn more about me and discover the many secrets of this world." / "And don't break anything!"

**"Options"**: Audio; Quality "High"; "I'm stuck!" Respawn; Reset; Renderer "WebGL"; Server "Offline".

**Control tabs**: "Mouse Keyboard", "Mobile Tablet", "Gamepad". Keyboard list: "WASD or ARROWS — Move around", "SHIFT — Boost", "CTRL LEFT or B — Brake", "SPACE — Jump", "ENTER — Interact", "M — Map", "L — Mute", "T — Post a whisper", "R — Respawn", "NUM KEYS / NUM PAD — Activate hydraulics", "LEFT CLICK (DRAG) — Move camera", "H — Honk".

**"Achievements — 0/38"**, then "Rewards" (six locked buttons), then the list:
1. I’m going on an adventure! — Get out of the landing area. 0/1
2. Traveler — Vist every area. 1/13
3. But can you fix the wifi? — Check every project in the projects area. 0/8
4. I'm a bit of a scientist myself — Check every project in the lab area. 0/13
5. Wake & bake — Accept 1 cookies. 0/1
6. Making some dough — Accept 10 cookies. 0/10
7. So baked right now — Accept 100 cookies. 0/100
8. Crumb Counter — Accept 1000 cookies. 0/1000
9. It's About Sending A Message — Post a whisper. 0/1
10. Under the sea — Go make friend with the fishes. 0/1
11. Turtle — Get upside down. 0/1
12. Teeth first — Do a front flip and land on your 4 wheels. 0/1
13. Flip of faith — Do a back flip and land on your 4 wheels. 0/1
14. Lowrider — Use the vehicle suspensions. 0/4
15. Honk — Honk me like one of your french driver. 0/10
16. Grand Boom Thunder Sir Kaboom — Blow up every explosive crate. 0/20
17. Limit the sky — Reach 15 meters high. 3/15
18. Right then, off to the lanes — Accomplished a strike. 0/1
19. Do not disturb — Knock down the latrine. 0/1
20. Participation medal — Finish a race. 0/1
21. ZOOM-ZAP! — Finish a race in less than 30s. 0/1
22. Early Bird gets the Worm — Make it to the leaderboard. 0/1
23. Don’t you have work to do? — Spend a full day cycle here in one go. 0/1
24. Baby step — Drive 1km. 0/1
25. Are we there yet? — Drive 10km. 0/10
26. Honey, I’m home! — Drive 100km. 0/100
27. One for the god of Chaos — Sacrifice yourself into the altar. 0/1
28. Witness me! — Witness a cataclysm 0/1
29. First flakes of the season! — Witness snowy weather. 0/1
30. Puddle season is here — Witness a rainy weather. 0/1
31. 1.21 Gigawatts! — Get hit by a lightning. 0/1
32. Gamer instinct — What did you expect? A treasure? 0/1
33. You’re my only fan — Spawn a fan. 0/1
34. Clean your room — Put back everything as it was. 0/1
35. Revolution! — Tear that statue down. 0/1
36. Up up down down… — You know the rest. 0/1
37. It's not a bug, it's a feature — Access the debug UI. 0/1
38. Hacker — This one can’t be achieved. 0/1

Button "Reset achievements".

**"Circuit"**: "Server currently offline. Scores can't be saved." / "No score yet today".

**"Leave a whisper"**: "Whispers are messages left by visitors." / "Everyone can see them", "New whispers remove old ones (max 30)", "One whisper per user", "Choose a flag", "No slur!", "Max 30 characters" / "Server currently offline" / text box "Your message".

**"Behind the scene"**: "Thank you for visiting my portfolio! If you are curious about the stack and how I built this project, here’s everything you need to know."
- "Tri.js": "is the library I’m using to render this 3D world. It was created by mr.noodle …, followed by hundreds of awesome developers, one of which being Tovan … who added TSL, enabling the use of both WebGL and WebGPU, making this portfolio possible."
- "Tri.js Voyage": "If you want to learn Tri.js, I got you covered with this huge course. It contains everything you need to start building awesome stuff with Tri.js (and much more)."
- "Devlogs": "I’ve been making devlogs since the very start of this portfolio and you can find them all on my video channel."
- "Source code": "The code is available on CodeHarbor under MIT license. Even the modelling files are there, so have fun! For security reasons, I’m not sharing the server code, but the portfolio works without it."
- "Musics": "The music you hear was made especially for this portfolio by the awesome Maraby … . They are now under CC0 license, meaning you can do whatever you want with them! Download them here."
- "Some more links": "Physics library ⇒ Foilkit", "Audio library ⇒ Bellow.js", "Fonts ⇒"

Signature "— Henrik Solberg East".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Dark loading screen | load | verified (duration shortened) |
| 2 | Slow descending camera flight | reload | verified |
| 3 | Glowing rings around the platform | load | verified |
| 4 | Camera moves closer | scroll | verified |
| 5 | Close zoom, orange ring, particle burst | key "W" | verified |
| 6 | Menu overlay opens | red menu button | verified |
| 7 | Click the car: nothing | click | verified |

No durations were recorded; use gentle stand-ins. With `prefers-reduced-motion`, skip the flight and the particles.

## Responsive
Only desktop was checked. On phones the menu becomes one column.

## What Does Not Exist
Header, nav, prices, login, cookie banner, labels on the menu icons, any sent form.

## Build
One `index.html`; a CSS stage scaled as the camera; `#menu` hash for the overlay.

## Verify
- "W" changes the platform to orange once and bursts particles.
- Menu opens, scrolls and closes.
- No external requests.
