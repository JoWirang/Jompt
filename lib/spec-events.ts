// A tiny browser-side message between the Spec form and the cat helper, so the cat can tell a
// visitor that a Spec is being written (or is ready) while they browse other pages.
// Nothing leaves the browser: the form says what happened, the cat listens.
export const SPEC_EVENT = "jompt:spec";

export type SpecEventDetail =
  | { state: "start"; template: string }
  // `handoff` is true when the form opens the finished Spec itself (the visitor is still on it).
  | { state: "done"; id: string; template: string; handoff: boolean }
  // `charged` is false when the request was turned down before a token was taken (not signed in, no tokens left...).
  // `onPage` is true while the visitor is still on the form, which shows the error itself.
  | { state: "failed"; template: string; charged: boolean; onPage: boolean };

export function emitSpecEvent(detail: SpecEventDetail): void {
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent<SpecEventDetail>(SPEC_EVENT, { detail }));
}
