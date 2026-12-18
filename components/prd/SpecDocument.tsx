"use client";
import { Fragment, useMemo, useState, type ReactNode } from "react";
import { useT } from "@/components/Lang";
import { copyText } from "@/lib/clipboard";

// Shows a Spec as a readable page instead of raw Markdown. The Markdown is
// parsed here, in the visitor's browser, into plain React elements (no HTML is
// ever injected), so it costs the server nothing and is safe for any model output.

type Block =
  | { t: "h"; level: number; text: string; id?: string }
  | { t: "p"; text: string }
  | { t: "quote"; text: string }
  | { t: "hr" }
  | { t: "code"; text: string }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "list"; items: ListItem[]; ordered: boolean };
interface ListItem {
  text: string;
  children: Block[];
}

const LIST_RE = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;
const splitRow = (line: string) =>
  line
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((c) => c.trim());

function parse(md: string): Block[] {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  let sec = 0;
  const blocks: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i += 1;
      continue;
    }
    const fence = line.match(/^\s*```/);
    if (fence) {
      const buf: string[] = [];
      i += 1;
      while (i < lines.length && !/^\s*```/.test(lines[i])) buf.push(lines[i++]);
      i += 1;
      blocks.push({ t: "code", text: buf.join("\n") });
      continue;
    }
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      const level = h[1].length;
      blocks.push({ t: "h", level, text: h[2].trim(), id: level === 2 ? `sec-${(sec += 1)}` : undefined });
      i += 1;
      continue;
    }
    if (/^\s*([-*_])\1{2,}\s*$/.test(line)) {
      blocks.push({ t: "hr" });
      i += 1;
      continue;
    }
    if (line.trim().startsWith("|") && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1])) {
      const head = splitRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) rows.push(splitRow(lines[i++]));
      blocks.push({ t: "table", head, rows });
      continue;
    }
    if (/^\s*>/.test(line)) {
      const buf: string[] = [];
      while (i < lines.length && /^\s*>/.test(lines[i])) buf.push(lines[i++].replace(/^\s*>\s?/, ""));
      blocks.push({ t: "quote", text: buf.join(" ") });
      continue;
    }
    if (LIST_RE.test(line)) {
      const buf: string[] = [];
      while (i < lines.length && lines[i].trim() && (LIST_RE.test(lines[i]) || /^\s{2,}\S/.test(lines[i]))) buf.push(lines[i++]);
      blocks.push(parseList(buf));
      continue;
    }
    const buf: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,4}\s|\s*```|\s*>|\s*\|)/.test(lines[i]) &&
      !LIST_RE.test(lines[i])
    )
      buf.push(lines[i++].trim());
    blocks.push({ t: "p", text: buf.join(" ") });
  }
  return blocks;
}

function parseList(lines: string[]): Block {
  const first = lines[0].match(LIST_RE) as RegExpMatchArray;
  const base = first[1].length;
  const ordered = /\d/.test(first[2]);
  const items: ListItem[] = [];
  let sub: string[] = [];
  const flush = () => {
    if (sub.length && items.length) {
      const nested = parse(sub.map((l) => l.slice(Math.min(l.length - l.trimStart().length, base + 2))).join("\n"));
      items[items.length - 1].children.push(...nested);
    }
    sub = [];
  };
  for (const l of lines) {
    const m = l.match(LIST_RE);
    if (m && m[1].length <= base) {
      flush();
      items.push({ text: m[3], children: [] });
    } else if (items.length) sub.push(l);
  }
  flush();
  return { t: "list", items, ordered };
}

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
function inline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\)|\*[^*\s][^*]*\*)/g);
  return parts.map((p, k) => {
    if (!p) return null;
    if (p.startsWith("**") && p.endsWith("**") && p.length > 4) return <strong key={k}>{inline(p.slice(2, -2))}</strong>;
    if (p.startsWith("`") && p.endsWith("`") && p.length > 2) {
      const v = p.slice(1, -1);
      return (
        <code key={k} className="rounded bg-neutral-100 px-1 py-0.5 font-mono text-[0.85em] text-[#171717]">
          {HEX.test(v) && <span aria-hidden="true" className="mr-1 inline-block h-3 w-3 translate-y-0.5 rounded-sm border border-black/15" style={{ background: v }} />}
          {v}
        </code>
      );
    }
    const link = p.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      const ok = /^(https?:\/\/|mailto:|\/)/i.test(link[2]);
      return ok ? (
        <a key={k} href={link[2]} className="underline underline-offset-2" target={link[2].startsWith("/") ? undefined : "_blank"} rel="noopener noreferrer">
          {link[1]}
        </a>
      ) : (
        <Fragment key={k}>{link[1]}</Fragment>
      );
    }
    if (p.startsWith("*") && p.endsWith("*") && p.length > 2) return <em key={k}>{p.slice(1, -1)}</em>;
    return <Fragment key={k}>{p}</Fragment>;
  });
}

function CodeBlock({ text }: { text: string }) {
  const t = useT();
  const [done, setDone] = useState(false);
  return (
    <div className="my-4 overflow-hidden rounded-lg border border-[#EBEBEB] bg-neutral-50">
      <div className="flex justify-end border-b border-[#EBEBEB] bg-white/60 px-2 py-1.5">
        <button
          type="button"
          onClick={async () => {
            if (await copyText(text)) {
              setDone(true);
              setTimeout(() => setDone(false), 1500);
            }
          }}
          className="min-h-9 rounded-md border border-[#EBEBEB] bg-white px-3 py-1 text-xs font-medium text-[#171717] hover:border-[hsl(0,0%,79%)] coarse:min-h-10"
        >
          {done ? t("r.copied") : t("r.copyBlock")}
        </button>
      </div>
      <pre className="max-h-[32rem] overflow-auto overscroll-contain whitespace-pre-wrap break-words p-4 font-mono text-[12.5px] leading-relaxed text-[#171717]">{text}</pre>
    </div>
  );
}

function renderBlocks(blocks: Block[], nested = false): ReactNode {
  return blocks.map((b, k) => {
    switch (b.t) {
      case "h": {
        if (b.level === 1) return null; // the page already shows the title
        if (b.level === 2)
          return (
            <h2 key={k} id={b.id} className="mt-10 scroll-mt-24 border-b border-[#EBEBEB] pb-2 text-xl font-semibold text-[#171717]">
              {inline(b.text)}
            </h2>
          );
        if (b.level === 3) return <h3 key={k} className="mt-7 text-base font-semibold text-[#171717]">{inline(b.text)}</h3>;
        return <h4 key={k} className="mt-5 text-sm font-semibold text-[#171717]">{inline(b.text)}</h4>;
      }
      case "p":
        return <p key={k} className={`${nested ? "mt-1" : "mt-3"} text-[15px] leading-relaxed text-neutral-800`}>{inline(b.text)}</p>;
      case "quote":
        return <blockquote key={k} className="mt-3 border-l-2 border-[#171717] pl-4 text-[15px] italic text-neutral-700">{inline(b.text)}</blockquote>;
      case "hr":
        return <hr key={k} className="my-6 border-[#EBEBEB]" />;
      case "code":
        return <CodeBlock key={k} text={b.text} />;
      case "table":
        return (
          <div key={k} className="mt-4 overflow-x-auto rounded-lg border border-[#EBEBEB] max-sm:border-0">
            <table className="block w-full border-collapse text-left text-[13.5px] sm:table sm:min-w-[32rem]">
              <thead className="max-sm:sr-only bg-neutral-50">
                <tr>
                  {b.head.map((c, j) => (
                    <th key={j} className="border-b border-[#EBEBEB] px-3 py-2 font-semibold text-[#171717]">{inline(c)}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="max-sm:block">
                {b.rows.map((r, j) => (
                  <tr key={j} className="align-top max-sm:mb-3 max-sm:block max-sm:overflow-hidden max-sm:rounded-lg max-sm:border max-sm:border-[#EBEBEB]">
                    {r.map((c, m) => (
                      <td
                        key={m}
                        data-label={b.head[m] ? b.head[m].replace(/[*_`]/g, "") : undefined}
                        className="border-t border-[#EBEBEB] px-3 py-2 leading-relaxed text-neutral-800 max-sm:block max-sm:border-t-0 max-sm:py-1.5 max-sm:first:bg-neutral-50 max-sm:first:pt-2.5 max-sm:first:font-semibold max-sm:before:block max-sm:before:text-[11px] max-sm:before:font-medium max-sm:before:uppercase max-sm:before:tracking-wide max-sm:before:text-neutral-500 max-sm:before:content-[attr(data-label)] max-sm:first:before:hidden"
                      >
                        {inline(c)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case "list": {
        const Tag = b.ordered ? "ol" : "ul";
        return (
          <Tag key={k} className={`${nested ? "mt-1.5" : "mt-3"} space-y-1.5 pl-5 text-[15px] leading-relaxed text-neutral-800 ${b.ordered ? "list-decimal" : "list-disc"} marker:text-neutral-400`}>
            {b.items.map((it, j) => (
              <li key={j}>
                {inline(it.text)}
                {it.children.length > 0 && renderBlocks(it.children, true)}
              </li>
            ))}
          </Tag>
        );
      }
    }
  });
}

export default function SpecDocument({ markdown }: { markdown: string }) {
  const t = useT();
  const [raw, setRaw] = useState(false);
  const blocks = useMemo(() => parse(markdown), [markdown]);
  const toc = blocks.filter((b): b is Extract<Block, { t: "h" }> => b.t === "h" && b.level === 2);
  const tab = (on: boolean) =>
    `min-h-9 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors coarse:min-h-10 ${on ? "bg-[#171717] text-white" : "text-neutral-600 hover:text-[#171717]"}`;
  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg border border-[#EBEBEB] bg-white p-0.5" role="tablist">
          <button role="tab" aria-selected={!raw} onClick={() => setRaw(false)} className={tab(!raw)}>
            {t("r.formatted")}
          </button>
          <button role="tab" aria-selected={raw} onClick={() => setRaw(true)} className={tab(raw)}>
            {t("r.raw")}
          </button>
        </div>
      </div>
      {raw ? (
        <pre className="mt-4 whitespace-pre-wrap break-words rounded-xl border border-[#EBEBEB] bg-white p-5 font-mono text-[13px] leading-relaxed text-[#171717] md:p-8">{markdown}</pre>
      ) : (
        <article className="mt-4 rounded-xl border border-[#EBEBEB] bg-white p-5 md:p-8">
          {toc.length > 1 && (
            <nav aria-label={t("r.contents")} className="-mt-1 mb-2 flex flex-wrap gap-2">
              {toc.map((h) => (
                <a key={h.id} href={`#${h.id}`} className="inline-flex min-h-9 items-center rounded-full border border-[#EBEBEB] px-3.5 py-1 text-xs text-neutral-700 hover:border-[hsl(0,0%,79%)] hover:text-[#171717] coarse:min-h-10">
                  {h.text.replace(/^\d+\.\s*/, "")}
                </a>
              ))}
            </nav>
          )}
          {renderBlocks(blocks)}
        </article>
      )}
    </div>
  );
}
