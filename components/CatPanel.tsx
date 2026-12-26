"use client";
import AnimatedCat, { type CatMood } from "@/components/AnimatedCat";
import LiquidMorph, { reducedMotion as prefersReducedMotion, type MorphPhase } from "@/components/LiquidMorph";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { useOpt, useT } from "@/components/Lang";
import type { K, OptGroup } from "@/lib/i18n";
import { faqEntry, type FaqId } from "@/lib/helper/faq";
import { classify, type Intent } from "@/lib/helper/intent";
import type { HelperCard, HelperFound } from "@/lib/helper/types";
import { GALLERIES } from "@/lib/prompts";

// The chat panel of the Jompt cat. Everything it "knows" comes from keyword rules in
// lib/helper (English and Indonesian), the catalog search at /api/helper/search and the
// visitor's own Spec status at /api/prd/status. No AI is called anywhere.
//
// Messages keep translation keys instead of finished sentences, so flipping the EN/ID switch
// re-words the whole conversation.

type Vars = Record<string, string | number>;
// What the cat says about tokens: the pack on sale (only when buy is true), the free tokens every account gets,
// and the Discord bonus (0 = not promoted, no invite link).
export type Pack = { tokens: number; price: string; free: number; bonus: number; buy: boolean };
type Label = { k: K; v?: Vars } | { opt: OptGroup; value: string } | { raw: string };
type Body = { k: K; v?: Vars } | { found: { n: number; live: number; what: Label[] } };

type Action =
  | { do: "find" }
  | { do: "status" }
  | { do: "tokens" }
  | { do: "surprise" }
  | { do: "more" }
  | { do: "help" }
  | { do: "ask"; q: string }
  | { do: "refine"; add: string }
  | { do: "faq"; id: FaqId }
  | { do: "spec"; slug: string; idea: string }
  | { do: "signin" };
interface Chip {
  label: Label;
  action: Action;
}

interface Msg {
  id: number;
  from: "user" | "bot";
  user?: Label;
  lines?: Body[];
  notes?: Body[];
  cards?: HelperCard[];
  links?: { href: string; label: Label }[];
  spec?: boolean; // shows the live Spec status list
  liveHead?: boolean; // its first line follows the live status ("1 Spec is being written" / "Nothing is being written")
  tokensLine?: boolean; // shows the token balance under the Spec list
  chips?: Chip[];
  mood?: CatMood; // how the cat in the header reacts to this answer (else worked out from the answer)
}

interface SpecStatus {
  signedIn: boolean;
  tokens: number | null;
  generating: { id: string; slug: string | null; template: string | null; age: number }[];
  recent: { id: string; title: string; slug: string; template: string | null; age: number }[];
  failed: { id: string; slug: string | null; template: string | null; age: number }[];
  at: number; // when this answer arrived (ages are counted from here)
}

interface SearchCtx {
  q: string;
  next: number; // offset of the next page
  total: number;
}

export interface Notice {
  n: number; // changes with every notice
  kind: "ready" | "failed";
}

// Site-type chips: what the visitor sees, and the English words the search is run with.
const TYPE_CHIPS: [string, string][] = [
  ["Portfolio", "portfolio"],
  ["Food & Drink", "restaurant"],
  ["Tech & SaaS", "saas"],
  ["Shopping & Retail", "online store"],
  ["Mobile App", "mobile app"],
  ["Agency & Studio", "agency"],
  ["Health & Wellness", "health"],
];

const SPEC_TOPICS = new Set<FaqId>(["spec", "makeSpec", "tokens", "download"]);

// How the cat reacts to an answer: happy about results, sorry about none, cheering for a ready Spec.
function moodFor(m: Omit<Msg, "id">): CatMood | null {
  if (m.from !== "bot") return null;
  if (m.mood) return m.mood;
  const keys = (m.lines ?? []).map((l) => ("k" in l ? l.k : ""));
  if (keys.includes("bot.spec.readyMsg")) return "cheer";
  if (keys.some((k) => k === "bot.spec.failMsg" || k === "bot.none" || k === "bot.unsure" || k === "bot.searchFail" || k === "bot.noMore")) return "oops";
  if (m.cards && m.cards.length > 0) return "happy";
  if (keys.some((k) => k === "bot.thanks" || k === "bot.hi2")) return "happy";
  return null;
}

const delay = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const bubble = "max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed";
const chipCls =
  "min-h-9 rounded-full border border-[#EBEBEB] bg-white px-3.5 py-1.5 text-[13px] text-[#171717] transition-colors hover:border-[hsl(0,0%,79%)] disabled:opacity-50 coarse:min-h-11";
const linkCls =
  "inline-flex min-h-9 items-center text-[13px] font-medium text-[#171717] underline underline-offset-2 coarse:min-h-11";

export default function CatPanel({
  open,
  onClose,
  specEnabled,
  specSoon = false,
  pack,
  notice,
  onNoticeHandled,
  onWriting,
  anchor,
}: {
  open: boolean;
  onClose: () => void;
  specEnabled: boolean;
  specSoon?: boolean; // "coming soon": Spec questions get one honest answer and a link to the sample Spec
  pack: Pack;
  notice: Notice | null;
  onNoticeHandled: () => void;
  onWriting: (writing: boolean) => void;
  anchor: () => DOMRect | null; // the cat button, where the liquid opens from and closes into
}) {
  const t = useT();
  const opt = useOpt();
  const router = useRouter();

  const nextId = useRef(0);
  const mk = (m: Omit<Msg, "id">): Msg => ({ id: ++nextId.current, ...m });

  const mainChips = useCallback(
    (skip?: Action["do"]): Chip[] => {
      const all: Chip[] = [
        { label: { k: "bot.q.find" }, action: { do: "find" } },
        ...(specEnabled ? [{ label: { k: "bot.q.status" } as Label, action: { do: "status" } as Action }] : []),
        { label: { k: "bot.q.surprise" }, action: { do: "surprise" } },
        specEnabled || specSoon
          ? { label: { k: "bot.q.how" }, action: { do: "faq", id: "makeSpec" } }
          : { label: { k: "bot.q.what" }, action: { do: "faq", id: "what" } },
        { label: { k: "bot.q.use" }, action: { do: "faq", id: "usePrompt" } },
      ];
      return all.filter((c) => c.action.do !== skip).slice(0, 4);
    },
    [specEnabled, specSoon],
  );

  const [msgs, setMsgs] = useState<Msg[]>(() => [
    { id: ++nextId.current, from: "bot", lines: [{ k: specEnabled ? "bot.hello" : "bot.hello2" }], chips: mainChips() },
  ]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<SpecStatus | null>(null);
  const [tick, setTick] = useState(0);
  const [phone, setPhone] = useState(false);
  const [vv, setVv] = useState<{ top: number; height: number } | null>(null);
  const statusRef = useRef<SpecStatus | null>(null);
  const ctxRef = useRef<SearchCtx | null>(null);
  const expectSearch = useRef(false);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const busyRef = useRef(false);

  // The cat in the header: one move at a time (cleared after a moment), and "think" while a search runs.
  const [cue, setCue] = useState<{ mood: CatMood; n: number } | null>(null);
  const cueTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const react = useCallback((mood: CatMood) => {
    clearTimeout(cueTimer.current);
    const n = ++nextId.current;
    setCue({ mood, n });
    cueTimer.current = setTimeout(() => setCue((c) => (c && c.n === n ? null : c)), 1500);
  }, []);
  useEffect(() => () => clearTimeout(cueTimer.current), []);

  // ---- opening and closing: the liquid (components/LiquidMorph.tsx) ----------------------------
  const sectionRef = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<MorphPhase>("closed");
  const [early, setEarly] = useState(false); // the liquid is nearly full: the content may show
  const phaseRef = useRef<MorphPhase>("closed");
  phaseRef.current = phase;
  useLayoutEffect(() => {
    const now = phaseRef.current;
    if (open) {
      if (now === "open" || now === "opening") return;
      setPhase(prefersReducedMotion() ? "open" : "opening");
    } else {
      if (now === "closed" || now === "closing") return;
      setPhase(prefersReducedMotion() ? "closed" : "closing");
    }
  }, [open]);
  useEffect(() => {
    if (phase === "closing" || phase === "closed") setEarly(false);
  }, [phase]);
  const arrived = useCallback((to: "open" | "closed") => setPhase((p) => (to === "open" ? (p === "opening" ? "open" : p) : p === "closing" ? "closed" : p)), []);
  const reveal = phase === "open" || (phase === "opening" && early);

  const push = useCallback(
    (m: Omit<Msg, "id">) => {
      setMsgs((list) => [...list.slice(-39), { id: ++nextId.current, ...m }]);
      const mood = moodFor(m);
      if (mood) react(mood);
    },
    [react],
  );
  const pushUser = useCallback((label: Label) => push({ from: "user", user: label }), [push]);
  // Only the newest Spec list stays live; an older one would show the same numbers twice.
  const retireSpecLists = useCallback(
    () =>
      setMsgs((list) =>
        list.map((m) => (m.spec ? { ...m, spec: false, liveHead: false, tokensLine: false, notes: undefined, links: undefined, lines: [{ k: "bot.spec.updated" }] } : m)),
      ),
    [],
  );

  // ---- layout: phones get a full-height sheet that follows the on-screen keyboard -------------
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setPhone(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (!open || !phone || !window.visualViewport) return;
    const v = window.visualViewport;
    const sync = () => setVv({ top: v.offsetTop, height: v.height });
    sync();
    v.addEventListener("resize", sync);
    v.addEventListener("scroll", sync);
    return () => {
      v.removeEventListener("resize", sync);
      v.removeEventListener("scroll", sync);
      setVv(null);
    };
  }, [open, phone]);

  // The cat waves when the panel's content shows.
  useEffect(() => {
    if (reveal) react("wave");
  }, [reveal, react]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    // Typing at once is handy on a computer; on a phone it would only raise the keyboard.
    if (!window.matchMedia("(pointer: coarse)").matches) inputRef.current?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    const el = logRef.current;
    if (el && open) el.scrollTo({ top: el.scrollHeight, behavior: reducedMotion() ? "auto" : "smooth" });
  }, [msgs, pending, open, status]);

  // ---- Spec status -----------------------------------------------------------------------------
  const loadStatus = useCallback(async (poll: boolean): Promise<SpecStatus | null> => {
    const res = await fetch(`/api/prd/status${poll ? "?poll=1" : ""}`, { cache: "no-store" });
    if (!res.ok) throw new Error(String(res.status));
    // Signed out the server only says { signedIn: false }; fill in the rest.
    const j = (await res.json()) as Partial<SpecStatus>;
    const next: SpecStatus = { signedIn: Boolean(j.signedIn), tokens: j.tokens ?? null, generating: j.generating ?? [], recent: j.recent ?? [], failed: j.failed ?? [], at: Date.now() };
    statusRef.current = next;
    setStatus(next);
    return next.signedIn ? next : null;
  }, []);

  const generating = status?.generating.length ?? 0;
  useEffect(() => onWriting(generating > 0), [generating, onWriting]);

  // While something is being written and the panel is open: re-check every few seconds, and
  // say so in the chat when it finishes. (The form also tells the cat directly; this covers a
  // Spec started in another tab or on another device.)
  useEffect(() => {
    if (!open || generating === 0) return;
    const started = Date.now();
    const clock = setInterval(() => setTick((n) => n + 1), 1000);
    const poll = setInterval(async () => {
      if (Date.now() - started > 6 * 60_000) return;
      const prev = statusRef.current;
      try {
        const next = await loadStatus(true);
        if (!prev || !next || next.generating.length > 0) return;
        if (next.recent.some((d) => !prev.recent.some((p) => p.id === d.id))) {
          retireSpecLists();
          push({ from: "bot", lines: [{ k: "bot.spec.readyMsg" }], spec: true, chips: mainChips("status") });
        } else if (next.failed.some((f) => !prev.failed.some((p) => p.id === f.id))) {
          retireSpecLists();
          push({ from: "bot", lines: [{ k: "bot.spec.failMsg" }], spec: true, chips: mainChips("status") });
        }
      } catch {
        // try again on the next beat
      }
    }, 5000);
    return () => {
      clearInterval(clock);
      clearInterval(poll);
    };
  }, [open, generating > 0, loadStatus, push, mainChips, retireSpecLists]); // eslint-disable-line react-hooks/exhaustive-deps

  // The Spec form told the cat that a Spec finished (or failed) while the visitor was elsewhere.
  useEffect(() => {
    if (!notice) return;
    let alive = true;
    (async () => {
      try {
        await loadStatus(false);
      } catch {
        // the message below still helps
      }
      if (!alive) return;
      retireSpecLists();
      push({
        from: "bot",
        lines: [{ k: notice.kind === "ready" ? "bot.spec.readyMsg" : "bot.spec.failMsg" }],
        spec: true,
        chips: mainChips("status"),
      });
      onNoticeHandled();
    })();
    return () => {
      alive = false;
    };
  }, [notice]); // eslint-disable-line react-hooks/exhaustive-deps

  // ---- answers ---------------------------------------------------------------------------------
  // A short pause before a local answer, so the chat feels like a conversation.
  const think = useCallback(async (ms = 380) => {
    setPending(true);
    if (!reducedMotion()) await delay(ms);
  }, []);

  const say = useCallback(
    async (m: Omit<Msg, "id" | "from">, ms?: number) => {
      await think(ms);
      push({ from: "bot", ...m });
      setPending(false);
    },
    [think, push],
  );

  const answerFaq = useCallback(
    async (id: FaqId) => {
      if (!specEnabled && SPEC_TOPICS.has(id)) {
        await say(
          specSoon
            ? { lines: [{ k: "bot.f.soon" }], links: [{ href: "/prd/new", label: { k: "bot.l.sample" } }], chips: mainChips("faq") }
            : { lines: [{ k: "bot.f.noSpec" }], chips: mainChips() },
        );
        return;
      }
      const f = faqEntry(id);
      const chips: Chip[] =
        id === "makeSpec" || id === "spec"
          ? [
              { label: { k: "bot.q.find" }, action: { do: "find" } },
              { label: { k: "bot.q.status" }, action: { do: "status" } },
            ]
          : id === "tokens"
            ? [
                { label: { k: "bot.q.tokens" }, action: { do: "tokens" } },
                { label: { k: "bot.q.find" }, action: { do: "find" } },
              ]
            : mainChips("faq");
      // Spec is free for now: the token answer says so (and mentions the Discord bonus when there is one).
      const free = id === "tokens" && !pack.buy;
      await say({
        lines: [{ k: free ? (pack.bonus > 0 ? "bot.f.tokensFreeDc" : "bot.f.tokensFree") : f.answer, v: { tokens: pack.tokens, price: pack.price, free: pack.free, bonus: pack.bonus } }],
        links: free ? [{ href: "/account#buy", label: { k: "bot.l.free" } }] : f.link ? [{ href: f.link.href, label: { k: f.link.label } }] : undefined,
        chips,
      });
    },
    [say, mainChips, pack, specEnabled, specSoon],
  );

  const showStatus = useCallback(
    async (tokensOnly: boolean) => {
      if (!specEnabled) {
        await say(
          specSoon
            ? { lines: [{ k: "bot.f.soon" }], links: [{ href: "/prd/new", label: { k: "bot.l.sample" } }], chips: mainChips("status") }
            : { lines: [{ k: "bot.spec.off" }], chips: mainChips() },
        );
        return;
      }
      setPending(true);
      try {
        const st = await loadStatus(false);
        if (!st) {
          setPending(false);
          push({ from: "bot", lines: [{ k: "bot.spec.signin" }], chips: [{ label: { k: "bot.q.signin" }, action: { do: "signin" } }, ...mainChips("status").slice(0, 2)] });
          return;
        }
        const noneAtAll = st.generating.length + st.recent.length + st.failed.length === 0;
        const chips: Chip[] = [
          { label: { k: tokensOnly ? "bot.q.status" : "bot.q.refresh" }, action: { do: "status" } },
          { label: { k: "bot.q.find" }, action: { do: "find" } },
        ];
        const low = st.tokens !== null && st.tokens <= 0;
        const links: Msg["links"] = low ? [{ href: "/account#buy", label: { k: pack.buy ? "bot.l.buy" : "bot.l.free" } }] : tokensOnly ? [{ href: "/account", label: { k: "bot.l.account" } }] : undefined;
        setPending(false);
        if (tokensOnly) {
          push({ from: "bot", tokensLine: true, lines: [], links, chips });
        } else if (noneAtAll) {
          push({ from: "bot", lines: [{ k: "bot.spec.none" }], tokensLine: true, links, chips: [{ label: { k: "bot.q.find" }, action: { do: "find" } }, { label: { k: "bot.q.how" }, action: { do: "faq", id: "makeSpec" } }] });
        } else {
          retireSpecLists();
          push({ from: "bot", liveHead: true, spec: true, tokensLine: true, notes: st.generating.length ? [{ k: "bot.spec.hint" }] : undefined, links, chips });
        }
      } catch {
        setPending(false);
        push({ from: "bot", lines: [{ k: "bot.spec.err" }], chips: [{ label: { k: "bot.q.refresh" }, action: { do: "status" } }] });
      }
    },
    [specEnabled, specSoon, say, mainChips, loadStatus, push, retireSpecLists, pack.buy],
  );

  const showCards = useCallback(
    (data: HelperFound, q: string, firstPage: boolean) => {
      const p = data.understood;
      const what: Label[] = [
        ...p.types.map((v): Label => ({ opt: "type", value: v })),
        ...p.styles.map((v): Label => ({ opt: "style", value: v })),
        ...p.categories.map((v): Label => ({ raw: v })),
        ...p.galleries.map((v): Label => ({ raw: GALLERIES.find((g) => g.key === v)?.name ?? v })),
        ...p.words.map((v): Label => ({ raw: v })),
      ].slice(0, 4);
      if (what.length === 0) what.push({ raw: q.slice(0, 40) });

      const shown = data.offset + data.items.length;
      ctxRef.current = { q, next: shown, total: data.total };

      const lines: Body[] = firstPage
        ? [{ found: { n: data.fit > 0 ? data.fit : data.total, live: data.fit > 0 ? 0 : data.liveInTotal, what } }]
        : [data.offset >= data.fit ? { k: "bot.moreLoose", v: { n: data.items.length } } : { k: "bot.moreResults", v: { n: data.items.length } }];

      const chips: Chip[] = [];
      if (shown < data.total) chips.push({ label: { k: "bot.q.more" }, action: { do: "more" } });
      if (!p.live && data.liveInTotal > 0 && data.liveInTotal < data.total) chips.push({ label: { k: "bot.q.live" }, action: { do: "refine", add: "live" } });
      if (p.types.length && p.styles.length === 0) {
        for (const s of ["Dark", "Minimal", "Bold"].slice(0, 2)) chips.push({ label: { opt: "style", value: s }, action: { do: "refine", add: s.toLowerCase() } });
      }
      if (specEnabled && data.items[0]) chips.push({ label: { k: "bot.q.makeSpec", v: { title: data.items[0].title } }, action: { do: "spec", slug: data.items[0].slug, idea: q } });

      push({
        from: "bot",
        lines,
        notes: p.fixed.slice(0, 1).map((f): Body => ({ k: "bot.fixed", v: { from: f.from, to: f.to } })),
        cards: data.items,
        links: data.href ? [{ href: data.href, label: data.hrefTotal != null ? { k: "bot.seeAll", v: { n: data.hrefTotal } } : { k: "bot.seeAllNo" } }] : undefined,
        chips: chips.slice(0, 5),
      });
    },
    [push, specEnabled],
  );

  const typeChips = (): Chip[] => TYPE_CHIPS.slice(0, 6).map(([type, q]) => ({ label: { opt: "type", value: type }, action: { do: "ask", q } }));

  const runSearch = useCallback(
    async (q: string, offset = 0) => {
      setPending(true);
      try {
        const sp = new URLSearchParams({ q, limit: "5" });
        if (offset) sp.set("offset", String(offset));
        const res = await fetch(`/api/helper/search?${sp}`);
        if (!res.ok) throw new Error(String(res.status));
        const data = (await res.json()) as HelperFound;
        setPending(false);
        if (data.items.length === 0 && offset === 0) {
          ctxRef.current = null;
          const nothingRead = !data.understood.types.length && !data.understood.styles.length && !data.understood.words.length;
          push({
            from: "bot",
            lines: [nothingRead ? { k: "bot.unsure" } : { k: "bot.none", v: { q: q.slice(0, 60) } }],
            notes: data.understood.fixed.slice(0, 1).map((f): Body => ({ k: "bot.fixed", v: { from: f.from, to: f.to } })),
            chips: [...typeChips().slice(0, 4), { label: { k: "bot.q.surprise" }, action: { do: "surprise" } }],
          });
          return;
        }
        showCards(data, q, offset === 0);
      } catch {
        setPending(false);
        push({ from: "bot", lines: [{ k: "bot.searchFail" }], chips: mainChips() });
      }
    },
    [push, showCards, mainChips],
  );

  const runSurprise = useCallback(async () => {
    setPending(true);
    try {
      const seed = Math.floor(Math.random() * 20) + 1;
      const res = await fetch(`/api/helper/search?random=1&seed=${seed}&limit=4`);
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { items: HelperCard[] };
      setPending(false);
      push({
        from: "bot",
        lines: [{ k: "bot.surprise" }],
        cards: data.items,
        links: [{ href: "/templates?live=1", label: { k: "bot.l.live" } }],
        chips: [{ label: { k: "bot.q.surprise" }, action: { do: "surprise" } }, { label: { k: "bot.q.find" }, action: { do: "find" } }],
      });
    } catch {
      setPending(false);
      push({ from: "bot", lines: [{ k: "bot.searchFail" }], chips: mainChips() });
    }
  }, [push, mainChips]);

  const runMore = useCallback(async () => {
    const ctx = ctxRef.current;
    if (!ctx) {
      await say({ lines: [{ k: "bot.noMoreYet" }], chips: typeChips() });
      return;
    }
    if (ctx.next >= ctx.total) {
      await say({ lines: [{ k: "bot.noMore" }], chips: [...typeChips().slice(0, 3), { label: { k: "bot.q.surprise" }, action: { do: "surprise" } }] });
      return;
    }
    await runSearch(ctx.q, ctx.next);
  }, [say, runSearch]);

  const openSpecForm = useCallback(
    async (slug: string, idea: string) => {
      const target = `/prd/new?template=${encodeURIComponent(slug)}&idea=${encodeURIComponent(idea.slice(0, 1500))}`;
      let signedIn = true;
      try {
        const res = await fetch("/api/auth/session");
        const s = res.ok ? await res.json() : null;
        signedIn = Boolean(s && s.user);
      } catch {
        // let the Spec page ask for sign-in itself
      }
      if (signedIn) {
        router.push(target);
        if (phone) onClose();
      } else {
        // The header owns the sign-in popup; it returns to the Spec form afterwards.
        window.dispatchEvent(new CustomEvent("jompt:signin", { detail: { callbackUrl: target, mode: "signup" } }));
      }
    },
    [router, phone, onClose],
  );

  const handle = useCallback(
    async (intent: Intent, q: string) => {
      switch (intent.kind) {
        case "greet":
          return say({ lines: [{ k: "bot.hi2" }], chips: mainChips() });
        case "thanks":
          return say({ lines: [{ k: "bot.thanks" }], chips: mainChips() });
        case "help":
          return say({ lines: [{ k: specEnabled ? "bot.help" : "bot.help2" }], chips: mainChips() });
        case "status":
          return showStatus(false);
        case "tokens":
          return showStatus(true);
        case "makeSpec":
          expectSearch.current = true;
          return say({ lines: [{ k: "bot.makeSpec" }], chips: typeChips().slice(0, 4) });
        case "surprise":
          return runSurprise();
        case "more":
          return runMore();
        case "faq":
          return answerFaq(intent.id);
        default:
          return runSearch(q);
      }
    },
    [say, mainChips, showStatus, runSurprise, runMore, answerFaq, runSearch, specEnabled],
  );

  const sendText = useCallback(
    async (raw: string) => {
      const q = raw.trim().slice(0, 200);
      if (!q || busyRef.current) return;
      busyRef.current = true;
      try {
        pushUser({ raw: q });
        setInput("");
        const intent = classify(q, { specEnabled, expectSearch: expectSearch.current });
        expectSearch.current = false;
        await handle(intent, q);
      } finally {
        busyRef.current = false;
        setPending(false);
      }
    },
    [handle, pushUser, specEnabled],
  );

  const act = useCallback(
    async (chip: Chip) => {
      if (busyRef.current) return;
      const a = chip.action;
      if (a.do === "spec") {
        void openSpecForm(a.slug, a.idea);
        return;
      }
      if (a.do === "signin") {
        window.dispatchEvent(new CustomEvent("jompt:signin", { detail: { mode: "signin" } }));
        return;
      }
      busyRef.current = true;
      try {
        pushUser(chip.label);
        expectSearch.current = false;
        switch (a.do) {
          case "find":
            expectSearch.current = true;
            await say({ lines: [{ k: "bot.ask" }], chips: typeChips() });
            break;
          case "status":
            await showStatus(false);
            break;
          case "tokens":
            await showStatus(true);
            break;
          case "surprise":
            await runSurprise();
            break;
          case "more":
            await runMore();
            break;
          case "help":
            await say({ lines: [{ k: specEnabled ? "bot.help" : "bot.help2" }], chips: mainChips() });
            break;
          case "faq":
            await answerFaq(a.id);
            break;
          case "ask":
            await runSearch(a.q);
            break;
          case "refine": {
            const base = ctxRef.current?.q;
            await runSearch(base ? `${base} ${a.add}` : a.add);
            break;
          }
          default:
            break;
        }
      } finally {
        busyRef.current = false;
        setPending(false);
      }
    },
    [pushUser, say, showStatus, runSurprise, runMore, answerFaq, runSearch, openSpecForm, mainChips, specEnabled],
  );

  // ---- drawing -----------------------------------------------------------------------------------
  const label = (l: Label): string => ("k" in l ? t(l.k, l.v) : "opt" in l ? opt(l.opt, l.value) : l.raw);
  const body = (b: Body): string => {
    if ("k" in b) return t(b.k, b.v);
    const f = b.found;
    const what = f.what.map(label).join(" · ");
    const head = f.n === 1 ? t("bot.foundOne", { what }) : t("bot.found", { n: f.n.toLocaleString(), what });
    return f.live > 0 && f.n > 1 ? `${head} ${t("bot.liveOf", { live: f.live.toLocaleString() })}` : head;
  };

  const ageText = (sec: number): string => {
    const s = Math.max(0, Math.round(sec));
    if (s < 45) return t("bot.t.now");
    if (s < 3600) return t("bot.t.min", { n: Math.max(1, Math.round(s / 60)) });
    if (s < 86400) return t("bot.t.hour", { n: Math.round(s / 3600) });
    return t("bot.t.day", { n: Math.round(s / 86400) });
  };
  const clock = (sec: number): string => {
    const s = Math.max(0, Math.floor(sec));
    return s < 60 ? t("bot.t.sec", { n: s }) : t("bot.t.minsec", { m: Math.floor(s / 60), s: s % 60 });
  };

  const specList = () => {
    if (!status) return null;
    void tick; // re-draws every second while something is being written
    const since = (Date.now() - status.at) / 1000;
    const rows: React.ReactNode[] = [];
    for (const g of status.generating) {
      rows.push(
        <li key={`g${g.id}`} className="flex items-start gap-2.5 rounded-xl border border-[#EBEBEB] bg-[#FAFAFA] px-3 py-2.5">
          <span className="mt-1 h-3.5 w-3.5 shrink-0 animate-spin rounded-full border-2 border-[#171717] border-t-transparent" aria-hidden="true" />
          <span className="min-w-0">
            <span className="block text-[13px] font-medium">{t("bot.spec.writing", { time: clock(g.age + since) })}</span>
            <span className="block truncate text-xs text-neutral-500">{g.template ? t("bot.spec.based", { template: g.template }) : t("bot.spec.yours")}</span>
          </span>
        </li>,
      );
    }
    for (const f of status.failed) {
      rows.push(
        <li key={`f${f.id}`} className="flex items-start gap-2.5 rounded-xl border border-[#EBEBEB] bg-[#FAFAFA] px-3 py-2.5">
          <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-neutral-300 text-[10px] font-bold text-white" aria-hidden="true">!</span>
          <span className="min-w-0">
            <span className="block text-[13px] font-medium">{f.template ?? t("bot.spec.yours")}</span>
            <span className="block text-xs text-neutral-500">{t("bot.spec.failed")}</span>
          </span>
        </li>,
      );
    }
    for (const d of status.recent.slice(0, status.generating.length ? 2 : 3)) {
      rows.push(
        <li key={`d${d.id}`}>
          <Link
            href={`/prd/${d.id}`}
            prefetch={false}
            className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-[#EBEBEB] bg-white px-3 py-2.5 transition-colors hover:border-[hsl(0,0%,79%)]"
          >
            <span className="flex min-w-0 items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green-600 text-[10px] font-bold text-white" aria-hidden="true">✓</span>
              <span className="min-w-0">
                <span className="block truncate text-[13px] font-medium">{d.title}</span>
                <span className="block text-xs text-neutral-500">{t("bot.spec.ready", { when: ageText(d.age + since) })}</span>
              </span>
            </span>
            <span className="shrink-0 text-xs font-medium underline underline-offset-2">{t("bot.spec.open")}</span>
          </Link>
        </li>,
      );
    }
    return <ul className="mt-2 space-y-2">{rows}</ul>;
  };

  const tokenLine = () => {
    if (!status) return null;
    const n = status.tokens;
    const text = n === null ? t("bot.spec.tokensNone") : n <= 0 ? t("bot.spec.tokens0") : n === 1 ? t("bot.spec.tokens1") : t("bot.spec.tokensN", { n });
    return <p className="mt-2 text-xs text-neutral-600">{text}</p>;
  };

  const closeOnPhone = () => {
    if (phone) onClose();
  };

  const lastIndex = msgs.length - 1;
  const style = phone && vv ? { top: vv.top, height: vv.height } : undefined;

  return (
    <>
    <LiquidMorph phase={phase} panel={sectionRef} anchor={anchor} onArrive={arrived} onReveal={() => setEarly(true)} />
    <section
      ref={sectionRef}
      role="dialog"
      aria-label={t("bot.title")}
      hidden={phase === "closed"}
      data-liquid={phase === "opening" || phase === "closing"}
      data-reveal={reveal}
      style={style}
      className="cat-panel fixed z-[60] flex flex-col overflow-hidden border border-[#EBEBEB] bg-white shadow-2xl max-sm:inset-x-0 max-sm:bottom-0 max-sm:top-0 sm:bottom-24 sm:right-4 sm:h-[min(620px,calc(100dvh-8rem))] sm:w-[390px] sm:rounded-2xl print:hidden"
    >
      <header className="flex items-center gap-3 border-b border-[#EBEBEB] bg-white px-4 py-3">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#171717]">
          <AnimatedCat size={26} mood={pending ? "think" : (cue?.mood ?? (generating > 0 ? "work" : "idle"))} pulse={cue?.n ?? 0} lift={4} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold leading-tight text-[#171717]">{t("bot.title")}</p>
          <p className="truncate text-xs text-neutral-500">{t(specEnabled ? "bot.sub" : "bot.sub2")}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t("bot.close")}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-neutral-600 transition-colors hover:bg-[#FAFAFA] hover:text-[#171717] coarse:h-11 coarse:w-11"
        >
          <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </header>

      <div ref={logRef} role="log" aria-live="polite" aria-relevant="additions" className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-[#FAFAFA] px-3.5 py-4">
        {msgs.map((m, i) => {
          if (m.from === "user") {
            return (
              <div key={m.id} className="fade-in-soft flex justify-end">
                <p className={`${bubble} break-words bg-[#171717] text-white`}>
                  <span className="sr-only">{t("bot.you")}: </span>
                  {m.user ? label(m.user) : ""}
                </p>
              </div>
            );
          }
          const isLast = i === lastIndex;
          return (
            <div key={m.id} className="fade-in-soft flex items-start gap-2">
              <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#171717]" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/jompt-cat-white.svg" alt="" width={17} height={17} className="h-[17px] w-[17px]" />
              </span>
              <div className="min-w-0 flex-1">
                {(m.lines?.length || m.notes?.length || m.spec || m.tokensLine || m.liveHead) && (
                  <div className={`${bubble} border border-[#EBEBEB] bg-white text-[#171717]`}>
                    {m.liveHead && status && <p>{t(!status.generating.length ? "bot.spec.idle" : status.generating.length === 1 ? "bot.spec.headOne" : "bot.spec.headMany", { n: status.generating.length })}</p>}
                    {m.lines?.map((b, k) => (
                      <p key={k} className="whitespace-pre-line break-words">
                        {body(b)}
                      </p>
                    ))}
                    {m.cards && m.cards.length > 0 && (
                      <ul className="mt-2.5 space-y-2">
                        {m.cards.map((c, ci) => (
                          <li key={c.slug} className={isLast ? "pop-in" : undefined} style={isLast ? { animationDelay: `${120 + ci * 70}ms` } : undefined}>
                            <Link
                              href={`/templates/${c.slug}`}
                              prefetch={false}
                              onClick={closeOnPhone}
                              aria-label={t("bot.card.open", { title: c.title })}
                              className="flex min-h-14 items-center gap-3 rounded-xl border border-[#EBEBEB] bg-white p-2 transition-colors hover:border-[hsl(0,0%,79%)]"
                            >
                              <span className="relative h-12 w-[68px] shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                                {c.img ? (
                                  // eslint-disable-next-line @next/next/no-img-element
                                  <img src={c.img} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
                                ) : (
                                  <span className="flex h-full w-full items-center justify-center text-sm font-semibold text-neutral-400">{c.title.slice(0, 1)}</span>
                                )}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-[13px] font-medium text-[#171717]">{c.title}</span>
                                <span className="block truncate text-xs text-neutral-500">
                                  {c.siteType ? opt("type", c.siteType) : ""}
                                  {c.siteType && c.style ? " · " : ""}
                                  {c.style ? opt("style", c.style) : ""}
                                </span>
                                {c.built && <span className="mt-0.5 inline-block rounded-full bg-green-50 px-1.5 py-0.5 text-[10px] font-medium text-green-700">{t("tag.live")}</span>}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                    {m.spec && specList()}
                    {m.notes?.map((b, k) => (
                      <p key={k} className="mt-2 text-xs text-neutral-500">
                        {body(b)}
                      </p>
                    ))}
                    {m.tokensLine && tokenLine()}
                    {m.links && m.links.length > 0 && (
                      <div className="mt-1.5 flex flex-wrap gap-x-4">
                        {m.links.map((l) => (
                          <Link key={l.href} href={l.href} onClick={closeOnPhone} className={linkCls}>
                            {label(l.label)}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                {isLast && !pending && m.chips && m.chips.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {m.chips.map((c, k) => (
                      <button key={k} type="button" onClick={() => void act(c)} className={`${chipCls} pop-in`} style={{ animationDelay: `${160 + k * 55}ms` }}>
                        {label(c.label)}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
        {pending && (
          <div className="flex items-start gap-2">
            <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#171717]" aria-hidden="true">
              <AnimatedCat size={17} mood="think" blink={false} lift={3} />
            </span>
            <p className={`${bubble} border border-[#EBEBEB] bg-white`} role="status">
              <span className="sr-only">{t("bot.typing")}</span>
              <span className="inline-flex items-center gap-1" aria-hidden="true">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-neutral-400" style={{ animationDelay: `${d * 120}ms` }} />
                ))}
              </span>
            </p>
          </div>
        )}
      </div>

      <form
        onSubmit={(e: FormEvent) => {
          e.preventDefault();
          void sendText(input);
        }}
        className="flex items-center gap-2 border-t border-[#EBEBEB] bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      >
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t("bot.placeholder")}
          aria-label={t("bot.placeholder")}
          enterKeyHint="send"
          autoComplete="off"
          maxLength={200}
          className="min-h-11 min-w-0 flex-1 rounded-xl border border-[#EBEBEB] bg-white px-3.5 py-2 text-sm text-[#171717] outline-none focus:border-[#171717]"
        />
        <button
          type="submit"
          disabled={pending || !input.trim()}
          aria-label={t("bot.send")}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#171717] text-white transition-opacity hover:opacity-85 disabled:opacity-40"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </form>
    </section>
    </>
  );
}
