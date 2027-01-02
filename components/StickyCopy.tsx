"use client";
import { useEffect, useState } from "react";
import CopyButton from "@/components/CopyButton";

// Phones and tablets: once the copy button has scrolled out of sight, it follows along at the bottom,
// leaving the corner free for the cat.
export default function StickyCopy({ watchId, targetId, trackSlug }: { watchId: string; targetId: string; trackSlug: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = document.getElementById(watchId);
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, [watchId]);
  return (
    <div className="tpl-bar lg:hidden" data-on={on}>
      <CopyButton targetId={targetId} label="copy.full" trackSlug={trackSlug} className="min-h-12! w-full rounded-full! shadow-lg" />
    </div>
  );
}
