import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Templates — Jompt",
  description: "Browse free prompts that recreate award-winning websites 1:1, with live previews. Filter by site type, style and gallery.",
  alternates: { canonical: "/templates" },
};

export default function TemplatesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
