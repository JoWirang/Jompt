// Cuts a Build prompt into messages to send one after another: first everything that holds for the
// whole site, then one message per page. It reads the Markdown, so it works for any saved Spec whose
// Build prompt marks its pages with "PAGE <name> (<path>)" lines. Pure; runs in the browser.

export interface Step {
  page: string | null; // null for the first message (design system and rules)
  text: string;
}

export function buildPrompt(markdown: string): string | null {
  const at = markdown.search(/^##\s+Build prompt/im);
  const m = (at >= 0 ? markdown.slice(at) : "").match(/```[a-z]*\n([\s\S]*?)```/);
  return m ? m[1].trim() : null;
}

export function buildSteps(markdown: string): Step[] {
  const prompt = buildPrompt(markdown);
  if (!prompt) return [];
  const first = prompt.search(/^PAGE .+\(\/[^)]*\)/m);
  const after = prompt.search(/^FEATURES$/m);
  if (first < 0 || after < first) return [];
  const pages = prompt.slice(first, after).split(/^(?=PAGE )/m).map((p) => p.trim()).filter(Boolean);
  if (pages.length < 2) return [];
  const base = `${prompt.slice(0, first).trim()}\n\n${prompt.slice(after).trim()}\n\nThe pages come in separate messages. For now set up only the design tokens, fonts, header, footer and navigation, then wait.`;
  return [
    { page: null, text: base },
    ...pages.map((p, i) => ({
      page: p.match(/^PAGE (.+?) \(\//)?.[1] ?? `${i + 1}`,
      text: `Build this page next. Keep the design system, header and footer exactly as set up, every section in order, the copy word for word.\n\n${p}`,
    })),
  ];
}
