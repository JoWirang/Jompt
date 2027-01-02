// How a template card moves (styles in globals.css, "Templates shown as browser windows"):
// it arrives, its screenshot takes a tour of the site while the mouse is on it (on touch screens:
// while it is in the middle of the screen), and the window leans with the mouse.
// Tours and arrivals are drawn by chance, so no two cards next to each other move alike.
// Only transforms and opacity move, so it stays smooth on phones.
let arriving: IntersectionObserver | undefined;
let middle: IntersectionObserver | undefined;

const between = (a: number, b: number) => a + Math.random() * (b - a);
const side = () => (Math.random() < 0.5 ? -1 : 1);
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const SMOOTH = "cubic-bezier(.45, 0, .25, 1)";

function shuffled<T>(list: readonly T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Dealt like cards from a shuffled pile: everything comes up once before anything comes up again.
function pile<T>(list: readonly T[]) {
  let left: T[] = [];
  let last: T | undefined;
  return () => {
    if (!left.length) {
      left = shuffled(list);
      if (left[left.length - 1] === last) left.unshift(left.pop()!);
    }
    return (last = left.pop()!);
  };
}

// ---- the screenshot's tour ----------------------------------------------------

type Pose = { x: number; y: number; r: number; s: number };
type Step = { ms: number; to: Pose; ease?: string };
type Room = { w: number; v: number; h: number }; // window width and height, screenshot height

const HOME: Pose = { x: 0, y: 0, r: 0, s: 1 };

// A pose that never shows the edge of the screenshot. `across` runs -1..1 from one side to the other,
// `down` 0..1 from the top of the page to its end, `s` is the zoom and `r` the tip in degrees.
function at({ w, v, h }: Room, s: number, across = 0, down = 0, r = 0): Pose {
  const lift = (w / 2) * Math.sin((Math.abs(r) * Math.PI) / 180);
  const reach = Math.max(0, s * h - v);
  return { s, r, x: across * ((s - 1) / 2) * w, y: -Math.min(Math.max(down * reach, lift), Math.max(0, reach - lift)) };
}

const MOVES: Record<string, (room: Room) => Step[]> = {
  // Down the page, and a breather there.
  scroll: (room) => {
    const to = at(room, 1, 0, between(0.45, 1));
    return [{ ms: 1900, to }, { ms: 500, to }];
  },
  // In close on one side, then on a little.
  zoom: (room) => {
    const s = between(1.24, 1.38);
    const a = side() * between(0.5, 1);
    const d = between(0, 0.12);
    return [{ ms: 1200, to: at(room, s, a, d) }, { ms: 1100, to: at(room, s + 0.05, a * 0.4, d) }];
  },
  // Across, from one side to the other.
  sweep: (room) => {
    const s = between(1.18, 1.3);
    const a = side();
    const d = between(0, 0.25);
    return [{ ms: 900, to: at(room, s, a, d) }, { ms: 2000, to: at(room, s, -a, d) }];
  },
  // From a top corner to the other side, further down.
  diagonal: (room) => {
    const s = between(1.2, 1.3);
    const a = side();
    return [{ ms: 900, to: at(room, s, a) }, { ms: 2100, to: at(room, s, -a, between(0.35, 0.75)) }];
  },
  // Tipped one way, then the other.
  tip: (room) => {
    const r = side() * between(2.5, 4.5);
    return [{ ms: 1000, to: at(room, 1.24, 0, 0.08, r) }, { ms: 1300, to: at(room, 1.24, 0, 0.08, -r) }];
  },
  // A quick push in.
  punch: (room) => {
    const to = at(room, between(1.34, 1.46), between(-0.6, 0.6), between(0, 0.1));
    return [{ ms: 420, to, ease: "cubic-bezier(.2, .9, .3, 1)" }, { ms: 800, to }];
  },
  // Quick glances left and right.
  glance: (room) => {
    const a = side();
    return [{ ms: 450, to: at(room, 1.15, a) }, { ms: 600, to: at(room, 1.15, -a) }, { ms: 550, to: at(room, 1.15, a * 0.6) }];
  },
};
const NAMES = Object.keys(MOVES);
const nextOpening = pile(NAMES);

const css = (p: Pose) => `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) rotate(${p.r.toFixed(2)}deg) scale(${p.s.toFixed(3)})`;

// A new tour each time: the card's own opening move, then two more in any order, and home again.
function tour(shot: HTMLElement, opening: string): Animation | undefined {
  const view = shot.parentElement;
  if (!view || !shot.offsetHeight) return;
  const room: Room = { w: view.clientWidth, v: view.clientHeight, h: shot.offsetHeight };
  // A screenshot no taller than the window has nowhere to scroll to.
  const can = (name: string) => name !== "scroll" || room.h - room.v > room.v * 0.25;
  const others = shuffled(NAMES.filter((n) => n !== opening && can(n)));
  const first = can(opening) ? opening : others.pop()!;
  const steps = [first, ...others.slice(0, 2)].flatMap((name) => MOVES[name](room));
  steps.push({ ms: 900, to: HOME });

  const tempo = between(0.85, 1.2);
  let from = HOME;
  const timed = steps.map((step) => {
    // A long way down takes longer, so that it never whips past.
    const ms = (step.ms + Math.min(1600, Math.abs(step.to.y - from.y) * 2)) * tempo;
    from = step.to;
    return { ...step, ms };
  });
  const total = timed.reduce((sum, step) => sum + step.ms, 0);
  let passed = 0;
  const frames: Keyframe[] = [{ transform: css(HOME), offset: 0, easing: timed[0].ease ?? SMOOTH }];
  timed.forEach((step, i) => {
    passed += step.ms;
    frames.push({ transform: css(step.to), offset: i === timed.length - 1 ? 1 : passed / total, easing: timed[i + 1]?.ease ?? SMOOTH });
  });
  return shot.animate(frames, { duration: total, iterations: Infinity, delay: 150 });
}

const openings = new WeakMap<Element, string>();
const tours = new WeakMap<Element, Animation>();

function play(card: Element, on: boolean) {
  card.classList.toggle("is-live", on);
  const shot = card.querySelector<HTMLImageElement>(".tcard-shot");
  if (!shot?.animate) return;
  const running = tours.get(card);
  if (on) {
    if (running) return;
    if (!shot.complete) {
      shot.addEventListener("load", () => card.classList.contains("is-live") && play(card, true), { once: true });
      return;
    }
    const started = tour(shot, openings.get(card) ?? NAMES[0]);
    if (started) tours.set(card, started);
  } else if (running) {
    // Glide back from wherever the tour had got to, instead of jumping.
    const from = getComputedStyle(shot).transform;
    running.cancel();
    tours.delete(card);
    if (from !== "none") shot.animate([{ transform: from }, { transform: "none" }], { duration: 600, easing: "cubic-bezier(.22, 1, .36, 1)" });
  }
}

// ---- arriving ------------------------------------------------------------------

const nextEntry = pile([
  "translate(-12px, 14px) rotate(-4deg) scale(.9)",
  "translate(12px, 14px) rotate(4deg) scale(.9)",
  "translateY(44px)",
  "scale(.8)",
  "scale(1.07)",
  "perspective(700px) rotateY(34deg) scale(.92)",
  "perspective(700px) rotateY(-34deg) scale(.92)",
  "perspective(700px) rotateX(-32deg) scale(.94)",
]);

// `arrive`: come in when first scrolled to (not for a card this visit has already seen).
export function moveCard(card: HTMLElement, arrive: boolean): () => void {
  if (still()) return () => {};
  if (!openings.has(card)) openings.set(card, nextOpening());
  card.style.setProperty("--tilt", `${(side() * between(0.5, 1.4)).toFixed(2)}deg`);
  if (arrive && card.getBoundingClientRect().top > window.innerHeight) {
    card.style.setProperty("--enter", nextEntry());
    card.classList.add("is-waiting");
    arriving ??= new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.remove("is-waiting");
          arriving?.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -6% 0px" },
    );
    arriving.observe(card);
  }
  const done = () => {
    arriving?.unobserve(card);
    card.classList.remove("is-waiting");
    play(card, false);
  };
  if (window.matchMedia("(hover: none)").matches) {
    middle ??= new IntersectionObserver((entries) => entries.forEach((e) => play(e.target, e.isIntersecting)), { rootMargin: "-42% 0px -42% 0px" });
    middle.observe(card);
    return () => {
      middle?.unobserve(card);
      done();
    };
  }
  const enter = () => play(card, true);
  const leave = () => play(card, false);
  const lean = (e: PointerEvent) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--rx", `${((0.5 - (e.clientY - r.top) / r.height) * 7).toFixed(2)}deg`);
    card.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width - 0.5) * 9).toFixed(2)}deg`);
  };
  card.addEventListener("pointerenter", enter);
  card.addEventListener("pointerleave", leave);
  card.addEventListener("pointermove", lean, { passive: true });
  return () => {
    card.removeEventListener("pointerenter", enter);
    card.removeEventListener("pointerleave", leave);
    card.removeEventListener("pointermove", lean);
    done();
  };
}

// ---- the screenshots round the cat on the home page ------------------------------

// Each one wanders its own way at its own pace, and holds still under the pointer.
export function driftShot(el: HTMLElement): () => void {
  if (still() || !el.animate) return () => {};
  const rest = { translate: "0px 0px", rotate: "0deg", easing: "ease-in-out" };
  const stops = Array.from({ length: 2 + Math.floor(Math.random() * 3) }, () => ({
    translate: `${between(-13, 13).toFixed(1)}px ${between(-14, 10).toFixed(1)}px`,
    rotate: `${between(-3.2, 3.2).toFixed(2)}deg`,
    easing: "ease-in-out",
  }));
  const drift = el.animate([rest, ...stops, rest], { duration: between(2200, 3200) * (stops.length + 1), iterations: Infinity });
  const hold = () => drift.pause();
  const go = () => drift.play();
  el.addEventListener("pointerenter", hold);
  el.addEventListener("pointerleave", go);
  return () => {
    drift.cancel();
    el.removeEventListener("pointerenter", hold);
    el.removeEventListener("pointerleave", go);
  };
}
