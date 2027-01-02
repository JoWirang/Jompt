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
      hop(0.35);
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
        hop(0.7);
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
    hop(1.4);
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
        hop(0.8);
      }
      ideaAt = now + NEXT_IDEA;
    }
    if (ideaUntil && now > ideaUntil) {
      ideaUntil = 0;
      focus = null;
      speak(null);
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
    view.draw({ ...pose, yaw: pose.yaw + shake, roll: pose.roll + wiggle, squash: pose.squash + Math.sin(now / 620) * 0.008 });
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
      if (m === "hop" || m === "wave") hop(0.9);
      if (m === "happy" || m === "cheer") {
        happyUntil = now + (m === "cheer" ? 2000 : 900);
        hop(m === "cheer" ? 1.5 : 0.7);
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
        hop(0.6);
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
      hop(1.3);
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
