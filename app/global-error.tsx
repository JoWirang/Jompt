"use client";
import { useEffect, useState } from "react";
import { isStaleDeployError, reloadOnce } from "@/lib/stale-deploy";

// Last line of defence: replaces the whole page when something above the route level throws
// (the root layout, the header). It cannot use the site's stylesheet or language provider, which
// may be the very thing that failed to load, so it carries its own inline styles and picks
// English or Indonesian from the saved choice or the browser language.
const TEXT = {
  en: {
    updating: "Updating to the latest version…",
    title: "Something went wrong",
    p: "The page could not be shown. Reloading usually fixes it.",
    stale: "Jompt was just updated. Reload the page to get the latest version.",
    reload: "Reload page",
  },
  id: {
    updating: "Memperbarui ke versi terbaru…",
    title: "Terjadi kesalahan",
    p: "Halaman tidak dapat ditampilkan. Biasanya memuat ulang menyelesaikannya.",
    stale: "Jompt baru saja diperbarui. Muat ulang halaman untuk mendapatkan versi terbaru.",
    reload: "Muat ulang halaman",
  },
} as const;

export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  const stale = isStaleDeployError(error);
  const [reloading, setReloading] = useState(stale);
  const [lang, setLang] = useState<"en" | "id">("en");

  useEffect(() => {
    console.error(error);
    try {
      const saved = localStorage.getItem("jompt-lang");
      setLang(saved === "id" || saved === "en" ? saved : navigator.language.toLowerCase().startsWith("id") ? "id" : "en");
    } catch {
      // storage blocked: stay with English
    }
    if (stale && !reloadOnce()) setReloading(false);
  }, [error, stale]);

  const s = TEXT[lang];
  return (
    <html lang={lang}>
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#fafafa",
          color: "#171717",
          fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        <main style={{ maxWidth: 440, padding: 24, textAlign: "center" }} role="alert">
          <h1 style={{ fontSize: 24, lineHeight: "32px", margin: "0 0 12px" }}>{reloading ? s.updating : s.title}</h1>
          {!reloading && <p style={{ fontSize: 16, lineHeight: "24px", margin: "0 0 28px", color: "#525252" }}>{stale ? s.stale : s.p}</p>}
          {!reloading && (
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                minHeight: 44,
                padding: "0 22px",
                border: 0,
                borderRadius: 8,
                background: "#171717",
                color: "#fff",
                fontSize: 14,
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              {s.reload}
            </button>
          )}
        </main>
      </body>
    </html>
  );
}
