// How the 3D cat behaves. It watches what the visitor does (mouse or finger, the search box, the cards
// and chips marked data-cat-look), moves the cat to match, and now and then points something out by
// itself. It is not a chat: it only looks, reacts and shows one short line.
import { REST, type CatPose, type CatView } from "./engine";

export type CatSay = { text: string; href?: string } | null;

export type BrainOptions = {
  view: CatView;
  stage: HTMLElement; // the box the cat is drawn in
  say: (line: CatSay) => void;
  // What to say about the words in the search box (null: nothing found or the check failed).
  suggest?: (query: string) => Promise<CatSay>;
  // What to say after the visitor copied a prompt.
  copied?: () => CatSay;
  // Turns a data-cat-idea / data-cat-say value into words (it may be a dictionary key).
  words?: (value: string) => string;
};

export type CatMove = "idle" | "hop" | "cheer" | "oops" | "wave" | "happy" | "think" | "work" | "nudge";
export type Brain = {
  poke(): void;
  move(m: CatMove): void; // what the corner cat is going through (a Spec writing, a new message...)
  tell(line: CatSay): void; // something the page wants said now
  pause(on: boolean): void; // off screen: draw and say nothing
  stop(): void;
};

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const IDLE_AFTER = 3500; // ms without input before the cat looks around by itself
const FIRST_IDEA = 4500; // ms before it first points something out
const NEXT_IDEA = 11000;
const MAX_IDEAS = 4; // per visit, so it never nags
const TICK = 1 / 120; // s: the springs run in steps this small, so they move the same at any frame rate

// Things the cat does with its whole body, so it is more than a head that follows and hops.
type Gesture = "tilt" | "peek" | "wiggle" | "nod" | "wink" | "stretch" | "wave" | "lean" | "spin";
const LENGTH: Record<Gesture, number> = { tilt: 1400, peek: 1900, wiggle: 1300, nod: 900, wink: 900, stretch: 1100, wave: 1600, lean: 1700, spin: 1100 };
const BY_ITSELF: Gesture[] = ["tilt", "peek", "wiggle", "nod", "wink", "stretch", "wave", "lean"];

const smooth = (t: number) => {
  const v = clamp(t, 0, 1);
  return v * v * (3 - 2 * v);
};
const oneOf = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

// What a gesture adds to the pose, `u` of the way through it. Everything starts and ends at rest.
function gesturePose(name: Gesture, u: number, side: number): Partial<CatPose> {
  const e = smooth(u / 0.25) * smooth((1 - u) / 0.25);
  const swing = Math.sin(u * Math.PI * 2);
  const twice = Math.sin(u * Math.PI * 4);
  switch (name) {
    case "tilt":
      return { roll: 0.3 * side * e };
    case "peek":
      return { yaw: 0.6 * side * swing * e, x: 0.07 * side * swing * e };
    case "wiggle":
      return { x: 0.12 * twice * e, roll: -0.18 * twice * e, happy: e };
    case "nod":
      return { pitch: 0.24 * twice * e };
    case "wink":
      return { wink: side * e, roll: 0.16 * side * e };
    case "stretch":
      return { squash: -0.07 * swing * e };
    case "wave":
      return { paw: side * (2.7 + 0.8 * Math.sin(u * Math.PI * 8)) * e, roll: -0.12 * side * e };
    case "lean":
      return { x: 0.15 * side * e, roll: -0.22 * side * e, yaw: 0.22 * side * e };
    case "spin":
      return { spin: side * Math.PI * 2 * smooth(u) };
  }
}

export function startBrain({ view, stage, say, suggest, copied, words = (v) => v }: BrainOptions): Brain {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pose: CatPose = { ...REST };
  const vel = { yaw: 0, pitch: 0, roll: 0, eyeX: 0, eyeY: 0, lift: 0, squash: 0 };
  let point: { x: number; y: number } | null = null; // where the visitor's mouse or finger is
  let focus: Element | null = null; // a card or chip under the pointer, or the one the cat picked
  let typing: HTMLInputElement | null = null;
  let lastInput = performance.now();
  let blinkAt = lastInput + 1800;
  let happyUntil = 0;
  let pawUntil = 0;
  let pawSide = 1;
  let wander = { x: 0, y: 0, until: 0 };
  let ideaAt = lastInput + FIRST_IDEA;
  let ideaUntil = 0;
  let ideas = 0;
  let sayTimer: ReturnType<typeof setTimeout> | undefined;
  let searchTimer: ReturnType<typeof setTimeout> | undefined;
  let searchTurn = 0;
  let raf = 0;
  let last = performance.now();
  let visible = true;
  let paused = false;
  let mood: CatMove = "idle";
  let shakeUntil = 0;
  let act: { name: Gesture; start: number; side: number } | null = null;
  let lastMove: Gesture | null = null;
  let moveAt = lastInput + 2600; // when it next does something by itself
  const added = { yaw: 0, pitch: 0, roll: 0, x: 0, squash: 0, paw: 0, happy: 0, wink: 0 };

  const speak = (line: CatSay, ms = 0) => {
    clearTimeout(sayTimer);
    say(line);
    if (line && ms) sayTimer = setTimeout(() => say(null), ms);
  };
  const active = () => {
    lastInput = performance.now();
    ideaAt = lastInput + FIRST_IDEA;
    if (ideaUntil) {
      ideaUntil = 0;
      focus = null;
      speak(null);
    }
  };
  const hop = (power = 1) => {
    vel.lift += 2.6 * power;
    vel.squash -= 0.9 * power;
  };
  // A damped spring towards `to`: speed builds up and dies down, so a new target never makes the cat snap.
  const follow = (key: keyof typeof vel, to: number, stiffness: number, damping: number, dt: number) => {
    for (let left = dt; left > 0; left -= TICK) {
      const h = Math.min(TICK, left);
      vel[key] += (stiffness * (to - pose[key]) - damping * vel[key]) * h;
      pose[key] += vel[key] * h;
    }
  };

  const perform = (name: Gesture) => {
    const now = performance.now();
    // A spin is always finished: cutting it short would snap the cat back.
    if (still || (act?.name === "spin" && now - act.start < LENGTH.spin)) return;
    act = { name, start: now, side: Math.random() < 0.5 ? -1 : 1 };
    lastMove = name;
    moveAt = now + LENGTH[name] + 1500 + Math.random() * 2000;
  };

  // Where to look, as a turn of the head towards a point of the screen.
  const towards = (x: number, y: number) => {
    const r = stage.getBoundingClientRect();
    const dx = x - (r.left + r.width / 2);
    const dy = y - (r.top + r.height / 2);
    return { yaw: clamp(Math.atan2(dx, 520) * 0.85, -0.62, 0.62), pitch: clamp(Math.atan2(dy, 520) * 0.75, -0.34, 0.42) };
  };

  const onMove = (e: PointerEvent) => {
    point = { x: e.clientX, y: e.clientY };
    active();
  };
  const onTouch = (e: TouchEvent) => {
    const t = e.touches[0];
    if (!t) return;
    point = { x: t.clientX, y: t.clientY };
    active();
  };
  const onOver = (e: Event) => {
    const el = (e.target as Element).closest?.("[data-cat-look]") ?? null;
    if (el === focus) return;
    if (el) {
      active();
      focus = el;
      const text = el.getAttribute("data-cat-say");
      if (text) speak({ text: words(text), href: el.getAttribute("href") ?? undefined });
      happyUntil = performance.now() + 650;
      perform(oneOf(["tilt", "wink", "nod", "lean"] as Gesture[]));
    } else if (focus && !ideaUntil) {
      focus = null;
      speak(null);
    }
  };
  const onFocus = (e: Event) => {
    const el = e.target;
    if (el instanceof HTMLInputElement && (el.type === "search" || el.hasAttribute("data-cat-type"))) {
      typing = el;
      active();
      hop(0.4);
    }
  };
  const onBlur = (e: Event) => {
    if (e.target === typing) typing = null;
  };
  const onType = (e: Event) => {
    if (e.target !== typing || !typing) return;
    active();
    // A paw taps along, left and right.
    pawSide = -pawSide;
    pawUntil = performance.now() + 130;
    vel.squash += 0.16;
    const query = typing.value.trim();
    const turn = ++searchTurn;
    clearTimeout(searchTimer);
    speak(null);
    if (!suggest || query.length < 3) return;
    searchTimer = setTimeout(() => {
      void suggest(query).then((line) => {
        if (turn !== searchTurn || !line) return;
        speak(line, 9000);
        happyUntil = performance.now() + 900;
        perform("wiggle");
      });
    }, 650);
  };

  // A prompt was copied: the cat is pleased and says what to do with it.
  const onCopied = () => {
    if (paused) return;
    active();
    const line = copied?.();
    if (line) speak(line, 4500);
    happyUntil = performance.now() + 1600;
    hop(0.9);
    perform("spin");
  };

  const step = (now: number) => {
    raf = 0;
    const dt = clamp((now - last) / 1000, 0, 0.05);
    last = now;
    const idle = now - lastInput > IDLE_AFTER;

    // Nothing happening: point something out.
    if (idle && mood === "idle" && !typing && ideas < MAX_IDEAS && now > ideaAt) {
      const options = Array.from(document.querySelectorAll("[data-cat-idea]")).filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight;
      });
      if (options.length) {
        focus = options[Math.floor(Math.random() * options.length)];
        ideas++;
        ideaUntil = now + 4200;
        speak({ text: words(focus.getAttribute("data-cat-idea")!), href: focus.getAttribute("href") ?? undefined });
        happyUntil = now + 700;
        perform(oneOf(["wave", "tilt", "wiggle"] as Gesture[]));
      }
      ideaAt = now + NEXT_IDEA;
    }
    if (ideaUntil && now > ideaUntil) {
      ideaUntil = 0;
      focus = null;
      speak(null);
    }

    // Left alone, it keeps finding things to do: never the same twice in a row, now and then a full turn.
    if (idle && mood === "idle" && !typing && !focus && now > moveAt) {
      perform(Math.random() < 0.12 && lastMove !== "spin" ? "spin" : oneOf(BY_ITSELF.filter((g) => g !== lastMove)));
    }

    // Where the head wants to be.
    let want = { yaw: 0, pitch: 0 };
    let roll = 0;
    let calm = false; // looking around by itself: slower, lazier turns
    if (focus?.isConnected) {
      const r = focus.getBoundingClientRect();
      want = towards(r.left + r.width / 2, r.top + r.height / 2);
      roll = -want.yaw * 0.14;
    } else if (typing) {
      const r = typing.getBoundingClientRect();
      const caret = r.left + Math.min(r.width - 12, 8 + typing.value.length * 7.5);
      want = towards(caret, r.top + r.height / 2 + 160);
      roll = want.yaw * 0.1;
    } else if (!idle && point) {
      want = towards(point.x, point.y);
    } else {
      calm = true;
      if (now > wander.until) wander = { x: (Math.random() - 0.5) * 0.7, y: (Math.random() - 0.4) * 0.25, until: now + 1600 + Math.random() * 2200 };
      want = { yaw: wander.x, pitch: wander.y };
      roll = wander.x * 0.16;
    }

    const ease = (rate: number) => 1 - Math.exp(-rate * dt);
    // Moods that last: swaying while it thinks, a wiggle while something waits, a shake when it failed.
    if (mood === "think") want = { yaw: Math.sin(now / 260) * 0.25, pitch: -0.12 };
    if (mood === "work" && now > pawUntil + 110) {
      pawSide = -pawSide;
      pawUntil = now + 130;
      vel.squash += 0.1;
    }

    // Critically damped: the head and eyes ease in and out and never overshoot.
    const [k, c] = calm ? [30, 11] : [110, 21];
    follow("yaw", want.yaw, k, c, dt);
    follow("pitch", want.pitch, k, c, dt);
    follow("roll", roll, 60, 15.5, dt);
    follow("eyeX", want.yaw * 0.085, 260, 32, dt);
    follow("eyeY", -want.pitch * 0.085, 260, 32, dt);
    // A little bounce for hops and squashes.
    follow("lift", 0, 170, 21, dt);
    follow("squash", 0, 190, 20, dt);

    if (now > blinkAt) {
      if (now > blinkAt + 150) blinkAt = now + (Math.random() < 0.18 ? 140 : 2200 + Math.random() * 3200);
    }
    const inBlink = now > blinkAt && now <= blinkAt + 150;
    pose.blink += ((inBlink ? 1 : 0) - pose.blink) * ease(38);
    pose.happy += ((now < happyUntil ? 1 : 0) - pose.happy) * ease(18);
    pose.paw += ((now < pawUntil ? pawSide : 0) - pose.paw) * ease(30);

    // Every frame is drawn: skipping some while idle is what made it stutter.
    // Breathing, the wiggle and the shake are added for drawing only, so they do not feed the springs.
    const shake = now < shakeUntil ? Math.sin(now / 45) * 0.3 * Math.min(1, (shakeUntil - now) / 300) : 0;
    const wiggle = mood === "nudge" && now % 4500 < 600 ? Math.sin(now / 55) * 0.14 * Math.sin((Math.PI * (now % 4500)) / 600) : 0;
    // The gesture under way, eased so that swapping one for another does not jump.
    let add: Partial<CatPose> = {};
    if (act) {
      const u = (now - act.start) / LENGTH[act.name];
      if (u >= 1) act = null;
      else add = gesturePose(act.name, u, act.side);
    }
    for (const key of Object.keys(added) as (keyof typeof added)[]) added[key] += ((add[key] ?? 0) - added[key]) * ease(24);
    view.draw({
      ...pose,
      yaw: pose.yaw + shake + added.yaw,
      pitch: pose.pitch + added.pitch,
      roll: pose.roll + wiggle + added.roll,
      squash: pose.squash + Math.sin(now / 620) * 0.008 + added.squash,
      paw: Math.abs(added.paw) > Math.abs(pose.paw) ? added.paw : pose.paw,
      happy: Math.max(pose.happy, added.happy),
      wink: added.wink,
      x: added.x,
      spin: add.spin ?? 0, // not eased: a full turn ends where it began
    });
    if (visible && !paused && !document.hidden) raf = requestAnimationFrame(step);
  };
  const wake = () => {
    if (still || raf || !visible || paused || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(step);
  };

  const size = new ResizeObserver(() => {
    view.resize();
    view.draw(pose);
  });
  size.observe(stage);
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
    else speak(null);
  });
  sight.observe(stage);

  view.draw(pose);
  perform("wave"); // hello
  if (!still) {
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    document.addEventListener("visibilitychange", wake);
    document.addEventListener("input", onType);
  }
  document.addEventListener("pointerover", onOver, { passive: true });
  document.addEventListener("focusin", onFocus);
  document.addEventListener("focusout", onBlur);
  window.addEventListener("jompt:copied", onCopied);
  wake();

  return {
    move: (m) => {
      if (m === mood) return;
      mood = m;
      const now = performance.now();
      if (m === "hop") hop(0.9);
      if (m === "wave") perform("wave");
      if (m === "happy" || m === "cheer") {
        happyUntil = now + (m === "cheer" ? 2000 : 900);
        hop(m === "cheer" ? 1.1 : 0.4);
        perform(m === "cheer" ? "spin" : "wiggle");
      }
      if (m === "oops") shakeUntil = now + 700;
      if (m !== "idle" && m !== "wave") active(); // a hello does not put off what it wants to point out
    },
    tell: (line) => {
      if (paused) return;
      active();
      speak(line, 6000);
      if (line) {
        happyUntil = performance.now() + 700;
        perform(oneOf(["wiggle", "nod", "lean"] as Gesture[]));
      }
    },
    pause: (on) => {
      paused = on;
      if (on) {
        cancelAnimationFrame(raf);
        raf = 0;
        focus = null;
        speak(null);
      } else wake();
    },
    poke: () => {
      active();
      happyUntil = performance.now() + 1100;
      hop(0.8);
      perform(oneOf((["spin", "wiggle", "wink", "wave"] as Gesture[]).filter((g) => g !== lastMove)));
    },
    stop: () => {
      cancelAnimationFrame(raf);
      clearTimeout(sayTimer);
      clearTimeout(searchTimer);
      size.disconnect();
      sight.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      window.removeEventListener("touchmove", onTouch);
      document.removeEventListener("visibilitychange", wake);
      document.removeEventListener("input", onType);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("focusout", onBlur);
      window.removeEventListener("jompt:copied", onCopied);
    },
  };
}
