<div align="center">

<a href="https://jompt.my.id">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/jompt-logo-white.svg">
    <img src="public/brand/jompt-logo.svg" alt="Jompt" width="320">
  </picture>
</a>

### One prompt, one result.

A free, open-source catalog of **2,800+ prompts that recreate award-winning websites**.<br>
Copy a prompt, paste it into your AI website builder, and get the design.

[![License: MIT](https://img.shields.io/badge/License-MIT-171717?style=flat-square)](LICENSE)
[![Prompts](https://img.shields.io/badge/prompts-2%2C800%2B-171717?style=flat-square)](https://jompt.my.id/templates)
[![Next.js 15](https://img.shields.io/badge/Next.js-15-171717?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-171717?style=flat-square)](CONTRIBUTING.md)

[**Live site**](https://jompt.my.id) · [**Browse templates**](https://jompt.my.id/templates) · [**Pricing**](https://jompt.my.id/pricing) · [**Report a bug**](https://github.com/JoWirang/Jompt/issues/new/choose)

<br>

<img src="docs/assets/mosaic.webp" alt="A grid of eight website designs from the Jompt catalog" width="100%">

</div>

<br>

## What is Jompt?

Jompt (Jo + prompt) is a catalog of **1:1 website-replication prompts**. Each prompt is a long, structured
specification of one website that was observed live on an award gallery: its layout, colour palette,
typography, sections, components and motion. Paste it into an AI website generator and it rebuilds that
design.

Every prompt ships with the website it generates, shown right next to it, so you can see what you are
going to get before you copy anything.

- **Free.** No account, no paywall. Copy any prompt and use it.
- **Full prompts, not excerpts.** Each one is a detailed spec you can read, and rewrite to make it yours.
- **See the result first.** A live, scrollable preview sits next to every prompt.
- **Find what you need.** Search, filter by site type, style or gallery, or shuffle for inspiration.
- **English and Indonesian.** The whole interface switches with one toggle. The prompts are in English.

## How it works

1. **Browse** the [catalog](https://jompt.my.id/templates) and open a template.
2. **Look** at the live preview. It is the site that the prompt generates.
3. **Copy** the full prompt and paste it into the AI website generator you use.
4. **Make it yours** by editing the prompt itself: change the identity, palette, copy or sections, then
   generate again. The prompts are detailed on purpose, so this works.

<div align="center">
<img src="docs/assets/home.webp" alt="The Jompt home page with the template search box and a row of template cards" width="49%">
<img src="docs/assets/detail.webp" alt="A template page with a live preview in a browser frame and a Copy Full Prompt button" width="49%">
</div>

## The catalog

Prompts come from eight award and inspiration galleries.

| Gallery | Prompts | Gallery | Prompts |
| --- | --- | --- | --- |
| Godly | 380+ | CSSDA | 360+ |
| OnePageLove | 370+ | Landbook | 360+ |
| Awwwards | 370+ | Lapa | 350+ |
| SiteInspire | 330+ | Mobbin | 300+ |

Site types range from Tech & SaaS, Agency & Studio and Portfolio to Fashion, Finance, Food & Drink,
Education, Games and more. Styles are Modern, Bold, Dark, Retro and Minimal.

### What is inside a prompt

Every prompt follows the same structure:

> Role · Goal · Rules · Identity · Site map · Colour palette · Typography · General layout · Section order ·
> Per-section spec · Components & interactions (with an animation table) · Flows · Responsive ·
> What does not exist · Build · Verify

Prompts are written by **Agot** and **Tole**, and Jompt keeps them verbatim.

## Spec: a plan for your own website

Prompts are free. If you want a plan for **your own** idea, the optional **Spec** generator turns any
template into a Spec for your business, with draft copy for each section and a ready-to-paste build
prompt.

- **Coming soon:** the Spec generator is being finished and is shown as a preview with a sample Spec.
  Once it opens, every new account gets one free Spec token and more are sold as a small one-time pack, see
  [Pricing](https://jompt.my.id/pricing). Tokens do not expire.
- Sign in with Google, fill a short form, and download the result as Markdown.

## Project structure

```
app/                 Next.js App Router pages and API routes (search, previews, Spec, payments)
components/          UI, including PreviewSite.tsx, the live preview renderer
lib/                 Prompt types and store, i18n strings, Spec generator, payments, helpers
data/prompts/        Catalog manifest and one JSON shard per gallery
sites/<gallery>/     One folder per site: prompt, spec and the generated index.html
public/              Brand assets, card thumbnails and original-site screenshots
scripts/             Importer, thumbnail and preview tooling
docs/                Setup guides, including the Spec generator and the cat helper
```

Search lives at `GET /api/prompts?q=&gallery=&category=&style=&sort=&page=` and returns
`{ items, total, page, perPage, totalPages }`. The UI only talks to the `PromptStore` interface in
`lib/prompts.ts`, so the JSON store can be swapped for a database later.

### Add prompts

```bash
npm run import-prompts -- <folder-with-prompt.md> [gallery]
```

The importer reads every `**/prompt.md`, takes metadata from its header, dedupes by slug, writes 100
records per shard and never overwrites existing previews.

## Usage notes

Prompts reuse only the **design language** of the original sites: layout, rhythm, typography, colour and
motion. The generated previews do not carry the original brand, logo, text or photos, and photos are
replaced with mockups or illustrations. Please do not use another site's brand, copy or imagery for
commercial work.

Jompt is not affiliated with any of the sites or galleries it references. Their names and trademarks belong
to their owners. If you own a site and want it removed, open an issue or use the
[contact page](https://jompt.my.id/contact).

## Contributing

Issues and pull requests are welcome. Read [`CONTRIBUTING.md`](CONTRIBUTING.md) first. For security
problems, see [`SECURITY.md`](SECURITY.md).

If Jompt is useful to you, a ⭐ on the repo helps more people find it.

## Credits

- Prompts: **Agot** and **Tole**
- Design measurement of the Jompt interface: **Moy**
- Project: **Jo** ([@RifalJO](https://github.com/RifalJO))
- Built with the help of [Claude](https://claude.ai) by Anthropic

## License

[MIT](LICENSE) © 2026 RifalJO
