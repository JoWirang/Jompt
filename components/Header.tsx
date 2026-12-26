"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import JomptMark from "@/components/JomptMark";
import AuthButtons from "@/components/AuthButtons";
import { LangToggle, useT } from "@/components/Lang";

const link =
  "transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:text-black";
// No display class here: the bar button adds "hidden sm:inline-flex" and the phone menu adds "inline-flex",
// because two display utilities in one class list fight and the later one in the stylesheet wins.
const GITHUB = "https://github.com/JoWirang/Jompt";
const solid =
  "min-h-10 items-center rounded-lg bg-[#171717] px-3.5 py-2 text-sm font-medium text-white transition-opacity duration-150 hover:opacity-85";

// `accounts` tells whether sign-in exists (decided on the server from the
// PRD flag); the text switches between English and Indonesian in the browser.
// `soon` = the Spec generator is "coming soon": nobody can start a Spec or buy tokens,
// so visitors see "Browse templates" instead of Sign in / Sign up, and only people who
// are already signed in get the account button (their saved Specs and tokens stay).
//
// Phones (under 768 px) get a menu button instead of the inline links. Under
// 640 px the sign-in buttons live in that menu too, so the bar only holds the
// logo, the language switch and the menu button and nothing wraps at 320 px.
export default function Header({ accounts, soon = false }: { accounts: boolean; soon?: boolean }) {
  const t = useT();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const root = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  // One session check for the whole header (the buttons and the menu share it).
  useEffect(() => {
    if (!accounts) return;
    let live = true;
    fetch("/api/auth/session")
      .then((r) => (r.ok ? r.json() : null))
      .then((s) => live && setSignedIn(Boolean(s && s.user)))
      .catch(() => live && setSignedIn(false));
    return () => {
      live = false;
    };
  }, [accounts]);

  // Close the menu after navigating, on Escape, and on a tap outside it.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const onDown = (e: Event) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const ask = (mode: "signin" | "signup") => {
    window.dispatchEvent(new CustomEvent("jompt:signin", { detail: { mode } }));
    setOpen(false);
  };
  const row =
    "flex min-h-12 items-center border-b border-[#EBEBEB] px-4 text-base text-[#171717] transition-colors hover:bg-white";

  return (
    <header ref={root} className="relative border-b border-[#EBEBEB] bg-[#FAFAFA]">
      <a href="#main" className="skip-link">
        {t("nav.skip")}
      </a>
      <div className="mx-auto flex h-16 max-w-[1264px] 2xl:max-w-[1480px] items-center justify-between gap-3 px-4 md:px-6">
        <div className="flex min-w-0 items-center gap-8">
          <Link
            href="/"
            aria-label={t("nav.home")}
            className="-mx-1 flex shrink-0 items-center px-1 py-2 transition-opacity duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:opacity-80"
          >
            <JomptMark height={28} priority />
          </Link>
          <nav aria-label={t("nav.menu")} className="hidden items-center gap-6 text-sm text-[#171717] md:flex">
            <Link className={link} href="/templates">
              {t("nav.templates")}
            </Link>
            <Link className={link} href="/#faq">
              {t("nav.faq")}
            </Link>
            <Link className={link} href="/pricing">
              {t("foot.pricing")}
            </Link>
            <a className={link} href={GITHUB} target="_blank" rel="noopener noreferrer">
              {t("nav.github")}
            </a>
          </nav>
        </div>
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <LangToggle compact />
          {accounts && !(soon && !signedIn) ? (
            <AuthButtons signedIn={signedIn} />
          ) : (
            <Link href="/templates" className={`${solid} hidden sm:inline-flex`}>
              {t("n.browse")}
            </Link>
          )}
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={t(open ? "nav.menuClose" : "nav.menuOpen")}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#EBEBEB] bg-white text-[#171717] transition-colors hover:border-[hsl(0,0%,79%)] md:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              {open ? (
                <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              ) : (
                <path d="M3 5h12M3 9h12M3 13h12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label={t("nav.menu")}
          className="dropdown-anim absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-[#EBEBEB] bg-[#FAFAFA] shadow-lg md:hidden"
        >
          <Link href="/templates" className={row} onClick={() => setOpen(false)}>
            {t("nav.templates")}
          </Link>
          <Link href="/#faq" className={row} onClick={() => setOpen(false)}>
            {t("nav.faq")}
          </Link>
          <Link href="/pricing" className={row} onClick={() => setOpen(false)}>
            {t("foot.pricing")}
          </Link>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" className={row} onClick={() => setOpen(false)}>
            {t("nav.github")}
          </a>
          {accounts && !(soon && !signedIn) ? (
            signedIn ? (
              <Link href="/account" prefetch={false} className={`${row} font-medium sm:hidden`} onClick={() => setOpen(false)}>
                {t("a.title")}
              </Link>
            ) : (
              <div className="flex gap-2 p-4 sm:hidden">
                <button
                  type="button"
                  onClick={() => ask("signin")}
                  className="min-h-11 flex-1 rounded-lg border border-[#EBEBEB] bg-white px-3 text-sm font-medium text-[#171717]"
                >
                  {t("nav.signIn")}
                </button>
                <button
                  type="button"
                  onClick={() => ask("signup")}
                  className="min-h-11 flex-1 rounded-lg bg-[#171717] px-3 text-sm font-medium text-white"
                >
                  {t("nav.signUp")}
                </button>
              </div>
            )
          ) : (
            <div className="p-4 sm:hidden">
              <Link href="/templates" className={`${solid} inline-flex w-full justify-center`} onClick={() => setOpen(false)}>
                {t("n.browse")}
              </Link>
            </div>
          )}
        </nav>
      )}
    </header>
  );
}
