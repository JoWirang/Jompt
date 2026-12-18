# Contributing to Jompt

Thanks for helping. Jompt is a free catalog of prompts that recreate award-winning websites, and it gets
better with every fixed prompt, preview and bug report.

## Ways to help

- **Report a problem.** A broken preview, a blank thumbnail, a prompt that misses a section, a bug on the
  site. Use the [issue templates](https://github.com/JoWirang/Jompt/issues/new/choose).
- **Improve a preview.** Rebuild a generated site in `sites/<gallery>/<slug>/index.html` so it matches its
  prompt more closely.
- **Fix the interface.** Accessibility, performance, small UI details, translations.
- **Suggest an idea.** Open a feature request and say what problem it solves.

For anything bigger than a small fix, open an issue first so we can agree on the approach before you spend
time on it.

## Set up

```bash
git clone --depth 1 https://github.com/JoWirang/Jompt.git
cd Jompt
npm ci
npm run dev          # http://localhost:3000
```

The catalog needs no configuration. Sign-in, payments and the Spec generator are optional; see
[`.env.example`](.env.example) and [`docs/custom-prd.md`](docs/custom-prd.md).

Before you open a pull request:

```bash
npm run build        # must pass
npm run lint
```

## Ground rules

**Prompts**

- Keep the structure of a prompt intact: Role, Goal, Rules, Identity, Site map, Colour palette,
  Typography, General layout, Section order, Per-section spec, Components & interactions, Flows,
  Responsive, What does not exist, Build, Verify. Do not drop sections to make a prompt shorter.
- Prompts are in English. Keep measurements, hex colours and URLs exact when you edit one.

**Generated previews**

- A preview may reuse only the **design language** of the original site: layout, rhythm, typography,
  colour and motion.
- It must not carry the original brand, logo, text or photos. Use a made-up brand and mockups or
  illustrations instead.
- Previews are self-contained: one `index.html`, no video, no external images, no cookie banner or loader,
  and they respect `prefers-reduced-motion`.

**Code**

- Jompt runs on Cloudflare Workers. A request has about 10 ms of CPU on the free plan, so keep
  request-time work small.
- Workers have no file system. Any server code that reads a repo file at request time must go through
  `readDataFile` in [`lib/files.ts`](lib/files.ts), and the file must be copied by
  `scripts/cloudflare-assets.mjs`. A plain `fs.readFile` works locally and breaks in production.
- Interface text lives in [`lib/i18n.ts`](lib/i18n.ts) as `[English, Indonesian]` pairs. Add both.
- Hosting notes for maintainers are in [`docs/cloudflare.md`](docs/cloudflare.md).
- Never commit secrets. `.env` files are ignored, keep it that way.

## Pull requests

1. Fork the repo and create a branch from `main`.
2. Keep the change focused: one fix or feature per pull request.
3. Write a short, clear commit message in the imperative ("Fix card thumbnail ratio").
4. Fill in the pull request template, and add a screenshot for any visual change.

By contributing you agree that your work is released under the [MIT License](LICENSE).

Please also read our [Code of Conduct](CODE_OF_CONDUCT.md).
