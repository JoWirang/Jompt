"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { signIn } from "next-auth/react";
import { Tx, useT } from "@/components/Lang";

type Mode = "signin" | "signup";

// Header buttons plus the sign-in / sign-up popup: a centered frosted-glass
// panel over a blurred page. Google is the only sign-in method, so both tabs
// lead to the same button; sign-up just says what a new account gets.
export default function AuthButtons({ signedIn }: { signedIn: boolean | null }) {
  const t = useT();
  const [mode, setMode] = useState<Mode | null>(null);
  const [busy, setBusy] = useState(false);
  // Where to land after Google sign-in when another part of the page opened
  // the popup (the home page "Make a Spec" link); null = stay on this page.
  const [returnTo, setReturnTo] = useState<string | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  // Other components ask for the popup with window.dispatchEvent(new CustomEvent(
  // "jompt:signin", { detail: { callbackUrl, mode } })).
  useEffect(() => {
    const onAsk = (e: Event) => {
      const d = (e as CustomEvent<{ callbackUrl?: string; mode?: Mode }>).detail ?? {};
      const url = d.callbackUrl;
      setReturnTo(url && url.startsWith("/") && !url.startsWith("//") ? url : null);
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setMode(d.mode === "signin" ? "signin" : "signup");
    };
    window.addEventListener("jompt:signin", onAsk);
    return () => window.removeEventListener("jompt:signin", onAsk);
  }, []);

  const open = (m: Mode) => (e: React.MouseEvent<HTMLElement>) => {
    opener.current = e.currentTarget;
    setReturnTo(null);
    setMode(m);
  };
  const close = useCallback(() => {
    setMode(null);
    setBusy(false);
    opener.current?.focus();
  }, []);

  useEffect(() => {
    if (!mode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("button[data-google]")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [mode, close]);

  async function google() {
    setBusy(true);
    try {
      await signIn("google", { callbackUrl: returnTo ?? window.location.pathname + window.location.search });
    } catch {
      setBusy(false);
    }
  }

  if (signedIn) {
    return (
      <Link
        href="/account"
        prefetch={false}
        className="hidden min-h-10 items-center rounded-lg bg-[#171717] px-3.5 py-2 text-sm font-medium text-white transition-opacity duration-150 hover:opacity-85 sm:inline-flex"
      >
        {t("a.title")}
      </Link>
    );
  }

  const tab = (m: Mode, label: string) => (
    <button
      type="button"
      role="tab"
      aria-selected={mode === m}
      onClick={() => setMode(m)}
      className={`min-h-10 flex-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
        mode === m ? "bg-white/80 text-[#171717] shadow-sm" : "text-neutral-600 hover:text-[#171717]"
      }`}
    >
      {label}
    </button>
  );

  return (
    <>
      <div className="hidden items-center gap-2 sm:flex">
        <button
          type="button"
          onClick={open("signin")}
          className="min-h-10 whitespace-nowrap rounded-lg border border-[#EBEBEB] bg-white px-3.5 py-2 text-sm font-medium text-[#171717] transition-all duration-150 hover:border-[hsl(0,0%,79%)]"
        >
          {t("nav.signIn")}
        </button>
        <button
          type="button"
          onClick={open("signup")}
          className="min-h-10 whitespace-nowrap rounded-lg bg-[#171717] px-3.5 py-2 text-sm font-medium text-white transition-opacity duration-150 hover:opacity-85"
        >
          {t("nav.signUp")}
        </button>
      </div>

      {mode &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-neutral-900/30 p-4 backdrop-blur-md"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <div
              ref={panel}
              role="dialog"
              aria-modal="true"
              aria-label={mode === "signin" ? t("nav.signIn") : t("auth.create")}
              className="my-auto w-full max-w-sm rounded-2xl border border-white/50 bg-white/90 p-6 shadow-[0_8px_40px_rgba(0,0,0,0.18)] supports-[backdrop-filter]:bg-white/55 supports-[backdrop-filter]:backdrop-blur-2xl supports-[backdrop-filter]:backdrop-saturate-150"
            >
              <div className="flex items-start justify-between">
                <h2 className="text-xl font-bold text-[#171717]">
                  {mode === "signin" ? t("auth.welcome") : t("auth.create")}
                </h2>
                <button
                  type="button"
                  onClick={close}
                  aria-label={t("auth.close")}
                  className="-mr-2 -mt-2 rounded-lg p-3 text-neutral-500 transition-colors hover:bg-white/70 hover:text-[#171717]"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              <div role="tablist" className="mt-4 flex gap-1 rounded-xl bg-black/5 p-1">
                {tab("signin", t("nav.signIn"))}
                {tab("signup", t("nav.signUp"))}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-neutral-700">
                {mode === "signin" ? t("auth.signInP") : t("auth.signUpP")}
              </p>

              <button
                data-google
                type="button"
                onClick={google}
                disabled={busy}
                className="mt-5 flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl border border-white/70 bg-white/80 px-4 py-2.5 text-sm font-medium text-[#171717] shadow-sm transition-colors hover:bg-white disabled:opacity-60"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                  <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z" />
                  <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18z" />
                  <path fill="#FBBC05" d="M3.97 10.72A5.4 5.4 0 0 1 3.68 9c0-.6.1-1.18.29-1.72V4.95H.96A9 9 0 0 0 0 9c0 1.45.35 2.83.96 4.05l3.01-2.33z" />
                  <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z" />
                </svg>
                {busy ? t("auth.opening") : t("l.google")}
              </button>

              <p className="mt-4 text-center text-xs text-neutral-500">
                <Tx
                  k="auth.agree"
                  vars={{
                    terms: (
                      <Link href="/terms" onClick={close} className="underline underline-offset-2">
                        {t("foot.terms")}
                      </Link>
                    ),
                    privacy: (
                      <Link href="/privacy" onClick={close} className="underline underline-offset-2">
                        {t("auth.privacy")}
                      </Link>
                    ),
                  }}
                />
              </p>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
