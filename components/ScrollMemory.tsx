"use client";
import { useScrollMemory } from "@/lib/view-memory";

// Keeps the scroll position of a static page (the home page) so Back from a
// detail page returns to where the visitor was. Renders nothing. Put it after
// the components that restore their own cards (lib/view-memory.ts).
export default function ScrollMemory({ ns }: { ns: string }) {
  useScrollMemory(ns, true);
  return null;
}
