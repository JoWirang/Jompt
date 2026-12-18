"use client";
import { useEffect } from "react";
import { isStaleDeployError, reloadOnce } from "@/lib/stale-deploy";

// Catches the "old page, new deployment" failures that React's error boundaries do not see: a
// chunk import that fails inside an event handler or a timer, and uncaught ChunkLoadErrors.
// Reloads once to get the current version (see lib/stale-deploy.ts; files that fail to load
// are handled earlier still, by STALE_BOOT_SCRIPT in the page head). Renders nothing.
export default function StaleDeployGuard() {
  useEffect(() => {
    const onRejection = (e: PromiseRejectionEvent) => {
      if (isStaleDeployError(e.reason)) reloadOnce();
    };
    const onError = (e: ErrorEvent) => {
      if (isStaleDeployError(e.error ?? e.message)) reloadOnce();
    };
    window.addEventListener("unhandledrejection", onRejection);
    window.addEventListener("error", onError);
    return () => {
      window.removeEventListener("unhandledrejection", onRejection);
      window.removeEventListener("error", onError);
    };
  }, []);
  return null;
}
