"use client";
import Link from "next/link";
import type { ComponentProps } from "react";
import { askToRestore } from "@/lib/view-memory";

// A crumb on the detail page that leads back to a list ("Home", "Templates").
// When the visitor came from that list, it comes back as it was: the same
// cards, in the same place (see lib/view-memory.ts). Otherwise it is a plain link.
export default function ListLink({ ns, onClick, ...props }: { ns: string } & ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented && e.button === 0 && !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) askToRestore(ns);
      }}
    />
  );
}
