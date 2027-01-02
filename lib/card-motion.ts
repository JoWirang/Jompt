// How a template card moves (styles in globals.css, "Templates shown as browser windows"):
// it swings into place as it arrives, its screenshot takes a tour of the site while the mouse is on it
// (on touch screens: while it is in the middle of the screen), and the window leans with the mouse.
// Only classes and transforms, so it stays smooth on phones.
let arriving: IntersectionObserver | undefined;
let middle: IntersectionObserver | undefined;

function play(card: Element, on: boolean) {
  if (on) {
    card.classList.add("is-live");
    return;
  }
  if (!card.classList.contains("is-live")) return;
  const shot = card.querySelector<HTMLElement>(".tcard-shot");
  const from = shot ? getComputedStyle(shot).transform : "none";
  card.classList.remove("is-live");
  // Glide back from wherever the tour had got to, instead of jumping.
  if (shot && from !== "none") shot.animate?.([{ transform: from }, { transform: "none" }], { duration: 600, easing: "cubic-bezier(.22, 1, .36, 1)" });
}

// `arrive`: swing in when first scrolled to (not for a card this visit has already seen).
export function moveCard(card: HTMLElement, arrive: boolean): () => void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  if (arrive && card.getBoundingClientRect().top > window.innerHeight) {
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
  const arrived = () => {
    arriving?.unobserve(card);
    card.classList.remove("is-waiting");
  };
  if (window.matchMedia("(hover: none)").matches) {
    middle ??= new IntersectionObserver((entries) => entries.forEach((e) => play(e.target, e.isIntersecting)), { rootMargin: "-42% 0px -42% 0px" });
    middle.observe(card);
    return () => {
      arrived();
      middle?.unobserve(card);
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
    arrived();
    card.removeEventListener("pointerenter", enter);
    card.removeEventListener("pointerleave", leave);
    card.removeEventListener("pointermove", lean);
  };
}
