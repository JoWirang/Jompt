// How a template card moves (styles in globals.css, "Templates shown as browser windows"):
// it arrives, its screenshot takes a tour of the site while the mouse is on it (on touch screens:
// while the whole preview is on screen), and the window leans with the mouse. Every movement of the
// tour starts from the whole preview. Tours and arrivals are drawn by chance, so no two cards next
// to each other move alike. Only transforms and opacity move, so it stays smooth on phones.
let arriving: IntersectionObserver | undefined;
let seen: IntersectionObserver | undefined;
const settling = new WeakMap<Element, number>();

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

// A pose that never shows past the edge of the screenshot. `across` runs -1..1 from one side to the other,
// `down` 0..1 from the top to the bottom, `s` is the zoom and `r` the tip in degrees.
function at({ w, v, h }: Room, s: number, across = 0, down = 0, r = 0): Pose {
  const x = across * ((s - 1) / 2) * w;
  // A wide picture sits in the middle of the frame: zoom about its own middle.
  if (h < v * 0.9) return { s, r, x, y: -((s - 1) * h) / 2 };
  const lift = (w / 2) * Math.sin((Math.abs(r) * Math.PI) / 180);
  const reach = Math.max(0, s * h - v);
  return { s, r, x, y: -Math.min(Math.max(down * reach, lift), Math.max(0, reach - lift)) };
}

const MOVES: Record<string, (room: Room) => Step[]> = {
  // Close up at the top, then down the page.
  scroll: (room) => {
    const s = between(1.35, 1.55);
    const end = at(room, s, 0, 1);
    return [{ ms: 900, to: at(room, s) }, { ms: 2200, to: end }, { ms: 300, to: end }];
  },
  // In close on one spot, then a little further.
  zoom: (room) => {
    const s = between(1.32, 1.5);
    const a = side() * between(0.4, 1);
    const d = between(0, 1);
    return [{ ms: 1200, to: at(room, s, a, d) }, { ms: 1100, to: at(room, s + 0.08, a * 0.8, d) }];
  },
  // Across, from one side to the other.
  sweep: (room) => {
    const s = between(1.25, 1.4);
    const a = side();
    const d = between(0.15, 0.85);
    return [{ ms: 900, to: at(room, s, a, d) }, { ms: 2000, to: at(room, s, -a, d) }];
  },
  // From a top corner to the opposite bottom one.
  diagonal: (room) => {
    const s = between(1.28, 1.42);
    const a = side();
    return [{ ms: 900, to: at(room, s, a) }, { ms: 2100, to: at(room, s, -a, 1) }];
  },
  // Tipped one way, then the other.
  tip: (room) => {
    const r = side() * between(2.5, 4.5);
    return [{ ms: 1000, to: at(room, 1.24, 0, 0.5, r) }, { ms: 1300, to: at(room, 1.24, 0, 0.5, -r) }];
  },
  // A quick push in.
  punch: (room) => {
    const to = at(room, between(1.45, 1.65), between(-0.7, 0.7), between(0.1, 0.9));
    return [{ ms: 420, to, ease: "cubic-bezier(.2, .9, .3, 1)" }, { ms: 800, to }];
  },
  // Quick glances left and right.
  glance: (room) => {
    const a = side();
    return [{ ms: 450, to: at(room, 1.2, a, 0.5) }, { ms: 600, to: at(room, 1.2, -a, 0.5) }, { ms: 550, to: at(room, 1.2, a * 0.6, 0.5) }];
  },
};
const NAMES = Object.keys(MOVES);
const nextOpening = pile(NAMES);

const css = (p: Pose) => `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) rotate(${p.r.toFixed(2)}deg) scale(${p.s.toFixed(3)})`;

// A new tour each time: the card's own opening move, then two more in any order. Before every move the
// whole preview holds still for a moment, and after it the screenshot comes back to it.
function tour(shot: HTMLElement, opening: string): Animation | undefined {
  const view = shot.parentElement;
  if (!view || !shot.offsetHeight) return;
  const room: Room = { w: view.clientWidth, v: view.clientHeight, h: shot.offsetHeight };
  const others = shuffled(NAMES.filter((n) => n !== opening)).slice(0, 2);
  const steps = [opening, ...others].flatMap((name) => [{ ms: 900, to: HOME }, ...MOVES[name](room), { ms: 800, to: HOME }]);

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
    window.clearTimeout(settling.get(card));
    settling.delete(card);
    play(card, false);
  };
  const view = card.querySelector(".tcard-view");
  if (view && window.matchMedia("(hover: none)").matches) {
    // Starts once the whole preview has come to rest on screen (below the header), stops when much of it has left.
    seen ??= new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const of = e.target.closest(".tcard");
          if (!of) return;
          const share = e.intersectionRect.height / Math.min(e.boundingClientRect.height, e.rootBounds?.height ?? window.innerHeight);
          if (share >= 0.97) {
            // Only once it stays there: not while the page is still settling or being flicked past.
            if (!settling.has(of)) settling.set(of, window.setTimeout(() => play(of, true), 400));
          } else {
            window.clearTimeout(settling.get(of));
            settling.delete(of);
            if (share < 0.6) play(of, false);
          }
        }),
      { rootMargin: "-56px 0px 0px 0px", threshold: Array.from({ length: 41 }, (_, i) => i / 40) },
    );
    seen.observe(view);
    return () => {
      seen?.unobserve(view);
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
