// The text of a <script type="application/ld+json"> tag. JSON.stringify leaves "<" as it is, so a value such as
// "</script>" (a template title, for example) would close the tag and run as HTML. "\u003c" means the same in JSON.
export function jsonLdText(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
