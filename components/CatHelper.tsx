"use client";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import AnimatedCat, { type CatMood } from "@/components/AnimatedCat";
import Cat3D from "@/components/cat3d/Cat3D";
import { useT } from "@/components/Lang";
import type { Notice, Pack } from "@/components/CatPanel";
import { SPEC_EVENT, type SpecEventDetail } from "@/lib/spec-events";

// The chat panel (and the keyword brain it uses) loads the first time the cat is opened, so
// the cat costs a visitor almost nothing until they ask for it.
const loadPanel = () => import("@/components/CatPanel");
// While the code arrives (first open on a slow connection) the cat button shows a ring instead.
const CatPanel = dynamic(loadPanel, { ssr: false, loading: () => null });

const BUBBLE_KEY = "jompt-cat-bubble";

// A small floating Jompt cat in the corner of every page. It opens a chat panel that finds
// templates (keyword search, English and Indonesian, no AI) and tells signed-in visitors how
// their Specs are doing. This part is only the button: its dots (a Spec is being written, a
// new message) and a one-time greeting. See components/CatPanel.tsx for the conversation.
export default function CatHelper({
  specEnabled,
  specSoon = false,
  pack,
}: {
  specEnabled: boolean;
  specSoon?: boolean; // the Spec generator is "coming soon": the cat explains it and links to the sample
  pack: Pack;
}) {
  const t = useT();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false); // the panel has been opened at least once
  const [chunk, setChunk] = useState(false); // the panel's code has arrived
  const [writing, setWriting] = useState(false);
  const [unread, setUnread] = useState(0);
  // One move at a time (cheer, wave...), cleared after a moment; between moves the cat shows what is going on.
  const [cue, setCue] = useState<{ mood: CatMood; n: number } | null>(null);
  const cueTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [bubble, setBubble] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  // The corner cat is the 3D one, except on the Spec form (small and out of the way there). It waits
  // while the home page's big cat is on screen, and the flat cat stands in without WebGL.
  const [heroCat, setHeroCat] = useState(false);
  const [three, setThree] = useState(false);
  const [wanted, setWanted] = useState(false);
  const noticeCount = useRef(0);
  const openRef = useRef(false);
  openRef.current = open;

  const close = useCallback(() => {
    setOpen(false);
    button.current?.focus();
  }, []);
  const toggle = () => {
    setBubble(false);
    setLoaded(true);
    if (!chunk) void loadPanel().then(() => setChunk(true));
    setOpen((v) => !v);
    setUnread(0);
  };
  const react = useCallback((mood: CatMood) => {
    clearTimeout(cueTimer.current);
    const n = ++noticeCount.current;
    setCue({ mood, n });
    cueTimer.current = setTimeout(() => setCue((c) => (c && c.n === n ? null : c)), 1500);
  }, []);
  useEffect(() => () => clearTimeout(cueTimer.current), []);
  // Where the liquid starts and ends: the button's centre, at its true size (it may be mid-hover or scaled).
  const anchor = useCallback((): DOMRect | null => {
    const b = button.current;
    if (!b) return null;
    const r = b.getBoundingClientRect();
    const w = b.offsetWidth;
    return new DOMRect(r.left + r.width / 2 - w / 2, r.top + r.height / 2 - w / 2, w, w);
  }, []);
  const handled = useCallback(() => setNotice(null), []);
  const onWriting = useCallback((w: boolean) => setWriting(w), []);

  // The big 3D cat on the home page opens the same chat.
  const toggleRef = useRef(toggle);
  toggleRef.current = toggle;
  useEffect(() => {
    const onOpen = () => toggleRef.current();
    window.addEventListener("jompt:cat-open", onOpen);
    return () => window.removeEventListener("jompt:cat-open", onOpen);
  }, []);

  useEffect(() => {
    const onHero = (e: Event) => setHeroCat((e as CustomEvent<boolean>).detail);
    window.addEventListener("jompt:hero-cat", onHero);
    // Give the home page's cat a moment to say it is there before loading a second one.
    const timer = setTimeout(() => setWanted(true), 900);
    return () => {
      window.removeEventListener("jompt:hero-cat", onHero);
      clearTimeout(timer);
    };
  }, []);

  // A Spec started, finished or failed in this tab (the Spec form says so).
  useEffect(() => {
    if (!specEnabled) return;
    const onSpec = (e: Event) => {
      const d = (e as CustomEvent<SpecEventDetail>).detail;
      if (!d) return;
      if (d.state === "start") {
        setWriting(true);
        react("hop");
        return;
      }
      setWriting(false);
      // The form opens a finished Spec itself while the visitor is still on it; otherwise the cat tells them.
      const tell = d.state === "done" ? !d.handoff : d.charged && !d.onPage;
      if (!tell) return;
      setNotice({ n: ++noticeCount.current, kind: d.state === "done" ? "ready" : "failed" });
      if (!openRef.current) setUnread((u) => u + 1);
      react(d.state === "done" ? "cheer" : "oops");
    };
    window.addEventListener(SPEC_EVENT, onSpec);
    return () => window.removeEventListener(SPEC_EVENT, onSpec);
  }, [specEnabled, react]);

  // A one-time hello a few seconds after the first page of a visit.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(BUBBLE_KEY) === "1";
    } catch {
      // storage blocked: the hello simply shows once per page load
    }
    if (seen) return;
    const show = setTimeout(() => {
      if (openRef.current) return;
      setBubble(true);
      react("wave");
      try {
        sessionStorage.setItem(BUBBLE_KEY, "1");
      } catch {
        // see above
      }
    }, 4500);
    const hide = setTimeout(() => setBubble(false), 10000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [react]);

  // What the cat is doing: a move that just happened, else something steady that shows the state.
  const mood: CatMood = cue?.mood ?? (writing ? "work" : unread > 0 ? "nudge" : "idle");

  // A notice that arrived before the panel existed is picked up when it first opens.
  const mountPanel = loaded || notice !== null;

  // The Spec form keeps a sticky action bar at the bottom on phones: lift the cat above it.
  const onSpecForm = pathname?.startsWith("/prd/new");
  const use3D = !onSpecForm && wanted;
  const solid = use3D && three; // the 3D cat is what is shown
  const onTemplate = pathname?.startsWith("/templates/");

  return (
    <>
      {mountPanel && (
        <CatPanel open={open} onClose={close} specEnabled={specEnabled} specSoon={specSoon} pack={pack} notice={notice} onNoticeHandled={handled} onWriting={onWriting} anchor={anchor} />
      )}

      {bubble && !open && !(solid && onTemplate) && (
        <div
          className={`cat-corner fade-in-soft fixed right-4 z-[55] flex max-w-[min(260px,calc(100vw-6.5rem))] items-start gap-2 rounded-2xl rounded-br-md border border-[#EBEBEB] bg-white py-2.5 pl-3.5 pr-2 text-[13px] leading-snug text-[#171717] shadow-lg print:hidden ${
            onSpecForm ? "bottom-[8.25rem] md:bottom-[5.5rem]" : solid ? "bottom-[6.25rem] md:bottom-[7.5rem]" : "bottom-[5.5rem]"
          }`}
        >
          <button type="button" onClick={toggle} className="min-h-9 text-left">
            {t("bot.bubble")}
          </button>
          <button
            type="button"
            onClick={() => setBubble(false)}
            aria-label={t("bot.close")}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-neutral-500 hover:text-[#171717]"
          >
            <svg width="12" height="12" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}

      {use3D && (
        <div className="cat-corner cat3d-dock" data-open={open}>
          <Cat3D variant="corner" mood={mood} paused={heroCat} onAlive={setThree} />
        </div>
      )}

      <button
        ref={button}
        type="button"
        onClick={toggle}
        // Start fetching the panel as soon as a visitor reaches for the cat, so the first open feels instant.
        onPointerEnter={() => void loadPanel()}
        onFocus={() => void loadPanel()}
        onTouchStart={() => void loadPanel()}
        aria-label={t(open ? "bot.close" : "bot.open")}
        aria-expanded={open}
        title={t("bot.title")}
        className={`cat-corner group fixed z-[55] inline-flex items-center justify-center rounded-full print:hidden max-sm:transition-[transform,opacity,visibility] max-sm:duration-300 max-sm:data-[open=true]:pointer-events-none max-sm:data-[open=true]:invisible max-sm:data-[open=true]:scale-50 max-sm:data-[open=true]:opacity-0 ${
          solid
            ? "bottom-2 right-2 h-[76px] w-[76px] md:h-24 md:w-24"
            : `right-4 h-14 w-14 bg-[#171717] shadow-lg ring-2 ring-white transition-transform duration-150 hover:scale-105 active:scale-95 ${onSpecForm ? "bottom-[6.25rem] md:bottom-4" : "bottom-4"}`
        }`}
        data-open={open}
      >
        {/* The cat leans toward the pointer on hover; its moves are in AnimatedCat. */}
        {!solid && (
          <span className="block transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:-rotate-6">
            <AnimatedCat size={34} mood={mood} pulse={cue?.n ?? 0} pop lift={5} />
          </span>
        )}
        {open && !chunk && (
          <span className="absolute -inset-1 animate-spin rounded-full border-2 border-[#171717] border-t-transparent" aria-hidden="true" />
        )}
        {writing && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-white bg-amber-400" />
          </span>
        )}
        {!writing && unread > 0 && (
          <span
            className="absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full border-2 border-white bg-green-600 px-0.5 text-[9px] font-bold text-white"
            role="status"
            aria-label={t("bot.unread")}
          >
            {unread}
          </span>
        )}
      </button>
    </>
  );
}
