// Offline check of the instant Spec writer across every kind of site, with a thin
// answer and a rich one for each, plus a mixed site, an unknown subject and an
// Indonesian one. It fails when the kind is misread, when a page or feature does not
// fit, when a fact the owner gave does not appear in the Spec, or when a thin brief
// leaves an empty section instead of a marked example.
//   npm run spec:matrix             (prints a table)
//   npm run spec:matrix -- --write  (also writes every Spec to /tmp/matrix)
import { mkdirSync, writeFileSync } from "node:fs";
import { analyseBrief } from "../lib/prd/brief";
import { EXAMPLE_TAG } from "../lib/prd/subject";
import { detectArchetype, detectSecondary, suggestFor, type ArchetypeId } from "../lib/prd/suggest";
import { assembleParts, instantAnswer, parsePart, partsPrompts, placements, planParts } from "../lib/prd/ai-parts";
import { prepareSpec, writeTemplatePrd } from "../lib/prd/template-writer";
import { cleanPrdInput, PRD_FEATURES, PRD_PAGE_OPTIONS, type PrdInput, type PrdTemplateInfo } from "../lib/prd/types";

const tpl: PrdTemplateInfo = {
  slug: "sample", title: "Sample Reference", category: "Misc", siteType: "Misc", style: "Bold",
  palette: { accent: "#6D28D9", accent2: "#6D28D9", bg: "#F5F2EB", ink: "#141414", muted: "#52525B", surface: "#ECE9E1", chip: "#EFEFEF" },
  sectionTypes: ["hero", "stats", "features", "grid", "steps", "cta"],
  prompt: "reference prompt",
};

interface Row { kind: ArchetypeId; name: string; thin: string; rich: string; facts: Record<string, string> }
const ROWS: Row[] = [
  { kind: "game", name: "MC Gogo", thin: "An online game like chess, but with heroes that each play differently.",
    rich: "An online game like chess, but with heroes that each play differently. Two players, a 6x6 board, about ten minutes a match. Free to play in the browser and on Android.",
    facts: { link: "https://mcgogo.example/play", rules: "Each player picks three heroes\nHeroes take turns on a 6x6 board\nA hero moves by its own pattern\nCapture the rival king to win", heroes: "Blaze — fast, attacks in a straight line\nTerra — slow, protects its neighbours\nWisp — jumps over other heroes", platform: "Web browser and Android, free to play", community: "https://discord.gg/mcgogo", contact: "hello@mcgogo.example" } },
  { kind: "creator", name: "Faljo and Momoy", thin: "A YouTube channel with two cartoon characters that make funny videos.",
    rich: "A YouTube channel with two cartoon characters, Faljo and Momoy, that make funny videos about healthy living for families. New video every Friday.",
    facts: { link: "https://youtube.com/@faljomomoy", featured: "Healthy Snacks Challenge\nMomoy tries yoga\nFaljo cooks without sugar", about: "Made by two friends in Jakarta who draw and voice every episode.", cadence: "A new video every Friday at 5 pm", contact: "collab@faljomomoy.example" } },
  { kind: "food", name: "Kopi Senja", thin: "A small coffee shop in Bandung that roasts its own beans.",
    rich: "A small specialty coffee shop in Bandung that roasts its own beans, serves breakfast and sells beans online. Regulars come for the cold brew.",
    facts: { menu: "Cold brew — Rp 28.000\nEs kopi susu — Rp 22.000\nNasi goreng kampung — Rp 35.000", hours: "Every day 07.00 - 21.00", address: "Jl. Braga No. 12, Bandung", order: "Order by WhatsApp 0812 3456 7890 or walk in", contact: "0812 3456 7890" } },
  { kind: "shop", name: "Batik Nusa", thin: "An online store selling handmade batik clothes.",
    rich: "An online store selling handmade batik shirts and dresses from Solo, shipped across Indonesia. Every piece is made by one of eight local artisans.",
    facts: { link: "https://batiknusa.example", products: "Kemeja Parang — Rp 285.000\nDress Kawung — Rp 340.000\nSyal Mega Mendung — Rp 120.000", delivery: "Ships from Solo in 2 days with JNE or SiCepat; 7-day exchange for size", difference: "Every piece is hand-drawn by one named artisan", contact: "@batiknusa" } },
  { kind: "portfolio", name: "Studio Rani", thin: "Freelance graphic designer portfolio.",
    rich: "Freelance brand and graphic designer who helps small food businesses look professional, working from Yogyakarta with clients across Indonesia.",
    facts: { link: "https://ranistudio.example", work: "Kopi Tuku rebrand\nWarung Ibu packaging\nBakso Sari logo", services: "Logo and brand identity\nPackaging\nSocial media kit", availability: "Taking two new projects from January", contact: "rani@studio.example" } },
  { kind: "pro", name: "Hartono & Partners", thin: "A law firm that helps small businesses with contracts.",
    rich: "A law firm in Jakarta that helps small businesses with contracts, company registration and employment disputes, with fixed-fee packages.",
    facts: { link: "https://hartono.example/consult", services: "Company registration\nContract review\nEmployment disputes", clients: "Mostly small restaurants, retail shops and startups", people: "Budi Hartono — founding partner, 15 years\nSiti Rahma — associate, employment law", contact: "info@hartono.example" } },
  { kind: "local", name: "Pangkas Rapi", thin: "A barbershop in Surabaya.",
    rich: "A neighbourhood barbershop in Surabaya with three barbers, offering haircuts, beard trims and hot towel shaves. Walk-ins welcome, bookings preferred on weekends.",
    facts: { services: "Haircut — Rp 50.000\nBeard trim — Rp 30.000\nHot towel shave — Rp 45.000", hours: "Mon-Sat 09.00 - 20.00", address: "Jl. Raya Darmo 45, Surabaya", booking: "Book by WhatsApp at least a day ahead", contact: "0813 1111 2222" } },
  { kind: "health", name: "Klinik Sehat Bersama", thin: "A family dental clinic with two dentists.",
    rich: "A family dental clinic in Malang with two dentists, a hygienist and a children's room. Patients book online or by phone.",
    facts: { services: "Check-up and cleaning\nFillings\nBraces consultation", people: "drg. Ayu Lestari — general dentist\ndrg. Bima Prakoso — orthodontics", visit: "Arrive 10 minutes early\nBring your ID and any x-rays\nWe explain the plan and the cost before treatment", booking: "WhatsApp or the booking form", contact: "0812 9999 0000" } },
  { kind: "saas", name: "Catatku", thin: "A SaaS tool that tracks invoices for freelancers.",
    rich: "A web app for freelancers that scans receipts and invoices and builds a monthly summary and tax estimate. Free for the first 20 receipts a month.",
    facts: { link: "https://catatku.example/signup", problem: "Freelancers lose hours every month sorting receipts and chasing unpaid invoices.", features: "Scan a receipt with your phone\nMonthly summary by client\nTax estimate", pricing: "Free — 20 receipts a month\nPro — Rp 49.000 a month", contact: "help@catatku.example" } },
  { kind: "education", name: "Bimbel Cerdas", thin: "An English course for kids.",
    rich: "A small tutoring centre for high school students with weekly classes in maths and English. Parents want to see the programmes, prices and teachers.",
    facts: { link: "https://bimbelcerdas.example/trial", programmes: "Maths grade 10-12\nEnglish conversation\nUTBK preparation", teachers: "Ibu Sari — maths, 8 years\nMr. Tom — English, native speaker", schedule: "Mon, Wed, Fri 16.00 - 18.00", contact: "0812 7777 8888" } },
  { kind: "travel", name: "Villa Teduh", thin: "A small villa in Ubud for weekend stays.",
    rich: "A two-bedroom villa with a pool in Ubud, five minutes from the rice fields, for couples and small families.",
    facts: { offers: "Entire villa — Rp 1.800.000 a night\nExtra bed — Rp 200.000", where: "Ubud, Bali, 10 minutes from the centre", includes: "Breakfast for four\nPool and garden\nAirport pickup on request", booking: "Message us on WhatsApp with your dates", contact: "0812 3333 4444" } },
  { kind: "property", name: "Griya Karya", thin: "A building contractor that does home renovation.",
    rich: "A building contractor in Semarang that renovates homes and builds new ones, from the first survey to handover, with a one-year warranty.",
    facts: { link: "https://griyakarya.example/survey", projects: "Rumah Pak Andi — renovation, 2024\nRuko Jalan Pandanaran — new build, 2023", process: "Free site survey\nQuote and drawings\nBuild with weekly updates\nHandover and warranty", area: "Semarang and nearby towns within 60 km", contact: "0812 5555 6666" } },
  { kind: "community", name: "Minggu Pagi Runners", thin: "A running club that meets every Sunday.",
    rich: "A free running club in Bandung that meets every Sunday morning at Gasibu. All paces welcome, from walkers to 10k runners.",
    facts: { link: "https://chat.whatsapp.com/minggupagi", next: "Sun 14 Dec — Gasibu, 06.00 — 5k easy\nSun 21 Dec — Dago, 06.00 — hill session", about: "Started by four friends in 2022; now about 120 members.", past: "Fun Run 2025 — 300 runners\nCharity run for the library", contact: "@minggupagirun" } },
  { kind: "nonprofit", name: "Yayasan Cahaya Anak", thin: "A foundation that helps street children go to school.",
    rich: "A foundation in Bandung that helps street children go back to school with scholarships, learning centres and meals. Run by volunteers since 2018.",
    facts: { link: "https://cahayaanak.example/donasi", programs: "Scholarships — school fees for 120 children\nLearning centre — free afternoon classes\nMeal programme — hot lunch on school days", impact: "320 children back in school since 2018\n95% finish the school year", legal: "Registered as Yayasan No. AHU-0001234; yearly report published every March", volunteer: "Volunteer teachers on Saturday mornings; sign up by WhatsApp", contact: "halo@cahayaanak.example" } },
  { kind: "events", name: "Nusa Fest", thin: "A two-day music festival in Jakarta.",
    rich: "A two-day indie music festival in Jakarta with twenty bands, food stalls and an art market. Held every October at Gelora.",
    facts: { link: "https://nusafest.example/tickets", when: "17-18 October 2026, Gelora Bung Karno, Jakarta", schedule: "Day 1 16.00 — Doors open\nDay 1 19.00 — Headliner set\nDay 2 15.00 — Art market opens", speakers: "Hindia\nTulus\nFSTVLST", price: "Early bird — Rp 250.000 until 31 July\nRegular — Rp 350.000\nVIP — Rp 800.000", contact: "tix@nusafest.example" } },
  { kind: "realestate", name: "Rumah Kita Agen", thin: "A property agent selling houses in Bekasi.",
    rich: "A property agency in Bekasi that sells and rents houses and apartments, with eight agents and viewings every day.",
    facts: { link: "https://rumahkita.example/viewing", listings: "Rumah 3KT Jatiasih — Rp 1,2 M\nApartemen 2KT Summarecon — Rp 4,5 jt/bulan\nRuko Harapan Indah — Rp 2,8 M", areas: "Bekasi, Jatiasih, Harapan Indah", people: "Dewi — Jatiasih area\nAgus — apartments", process: "Choose a listing\nBook a viewing\nNegotiate\nSign and hand over", contact: "0812 8888 9999" } },
  { kind: "general", name: "Acme", thin: "We do stuff for people.",
    rich: "We help small teams in Surabaya keep their shared files in order with a monthly review and a short onboarding session.",
    facts: { link: "https://acme.example", offer: "Monthly review\nOnboarding session", proof: "Used by 14 teams since 2024", different: "We fix the habits, not just the folders", contact: "hi@acme.example" } },
];

const base = { templateSlug: "sample", audience: "", goal: "", colors: "", tone: "", content: "", extra: "", language: "English" };
const make = (row: Row, rich: boolean): PrdInput => {
  const text = `${row.name} ${rich ? row.rich : row.thin}`;
  const sug = suggestFor(text);
  const c = cleanPrdInput({ ...base, businessName: row.name, description: rich ? row.rich : row.thin, pages: sug.pages, features: sug.features, facts: rich ? row.facts : {}, ...(rich ? { audience: "Customers who find us online and nearby", goal: "Get in touch" } : {}) });
  if (typeof c === "string") throw new Error(`${row.name}: ${c}`);
  return c as PrdInput;
};

let failed = 0;
const fail = (id: string, msg: string) => { failed += 1; console.error(`FAIL [${id}] ${msg}`); };
const write = process.argv.includes("--write");
if (write) mkdirSync("/tmp/matrix", { recursive: true });

const table: string[] = [];
const OTHER_MENU = new Set<ArchetypeId>(["food"]);
for (const row of ROWS) {
  const out: Record<string, { md: string; score: number; pages: string[] }> = {};
  for (const rich of [false, true]) {
    const tag = `${row.kind}${rich ? "+rich" : "+thin"}`;
    const input = make(row, rich);
    const kind = detectArchetype(`${input.businessName} ${input.description} ${input.goal}`);
    if (kind !== row.kind) fail(tag, `read as ${kind}, expected ${row.kind}`);
    const b = analyseBrief(input, tpl);
    const md = writeTemplatePrd(input, tpl).markdown;
    out[rich ? "rich" : "thin"] = { md, score: b.ready.score, pages: b.input.pages };
    if (write) writeFileSync(`/tmp/matrix/${row.kind}-${rich ? "rich" : "thin"}.md`, md);

    // structure
    let at = -1;
    for (const h of ["## 1.", "## 2.", "## 3.", "## 4.", "## 5.", "## 6.", "## 7.", "## 8.", "## 9.", "## 10.", "## 11.", "## Build prompt"]) {
      const i = md.indexOf(h, at + 1);
      if (i < 0) { fail(tag, `missing or out of order: ${h}`); break; }
      at = i;
    }
    if (/undefined|NaN|\[object|\{[a-zA-Z]+\}/.test(md)) fail(tag, "undefined, NaN or an unfilled placeholder in the output");
    if (/hide until|until the owner supplies|owner defines this page/i.test(md)) fail(tag, `hides content or falls back to a generic page: ${md.match(/hide until[^.]*|until the owner supplies[^.]*|owner defines this page[^.]*/i)?.[0]}`);
    const heads = [...md.matchAll(/\*\*Headline:\*\* “([^”]+)”/g)].map((m) => m[1]);
    const dup = heads.find((h, i) => heads.indexOf(h) !== i);
    if (dup) fail(tag, `headline repeated: ${dup}`);

    // the parallel writer: the parts cover every page once, the shared plan carries every fact, and the
    // instant text survives a round trip through the answer format (what the reader makes of an answer
    // that is exactly right is exactly the instant Spec)
    {
      const kit = prepareSpec(input, tpl);
      for (const pl of kit.plans) {
        const titles = pl.sections.map((s) => s.title.toLowerCase());
        const twin = titles.find((x, i) => x !== "hero" && titles.some((y, j) => j !== i && y !== "hero" && (y.startsWith(x) || x.startsWith(y))));
        if (twin) fail(tag, `the ${pl.page} page has two sections with the same subject: “${twin}”`);
      }
      const parts = planParts(kit, input);
      const covered = parts.flatMap((p) => p.pages);
      for (const p of kit.plans) if (covered.filter((x) => x === p.page).length !== 1) fail(tag, `parallel: page "${p.page}" is written ${covered.filter((x) => x === p.page).length} times`);
      const keys = parts.flatMap((p) => p.keys);
      if (keys.length !== 10 || new Set(keys).size !== 10) fail(tag, `parallel: sections written ${keys.length} times`);
      if (parts.length > 5) fail(tag, `parallel: ${parts.length} parts is more than the connections a Worker keeps open`);
      const parsed = Object.fromEntries(parts.map((p) => [p.id, parsePart(kit, p, instantAnswer(kit, p))]));
      const back = assembleParts(kit, parsed);
      if (back.notes.length) fail(tag, `parallel: an exact answer needed repairs: ${back.notes.slice(0, 3).join(" | ")}`);
      if (back.result.markdown !== kit.render().markdown) {
        const a = back.result.markdown.split("\n");
        const b2 = kit.render().markdown.split("\n");
        const i = a.findIndex((l, k) => l !== b2[k]);
        fail(tag, `parallel: round trip differs at line ${i + 1}: «${a[i]?.slice(0, 120)}» vs «${b2[i]?.slice(0, 120)}»`);
      }
      if (rich) for (const f of placements(kit)) if (!f.page) fail(tag, `parallel: the owner's fact “${f.label}” has no page in the shared plan`);
      const prompts = partsPrompts(input, tpl);
      const common = prompts[0].user[0];
      if (prompts.some((x) => x.user[0] !== common)) fail(tag, "parallel: the shared block differs between parts");
      for (const p of kit.plans) if (!common.includes(`### ${p.page} (`)) fail(tag, `parallel: page "${p.page}" is not in the shared plan`);
      if (prompts.some((x) => /## Build prompt/.test(x.user.join("\n")))) fail(tag, "parallel: a part is asked to write the Build prompt");
      if (prompts.filter((x) => x.part.withReference).length !== 1) fail(tag, "parallel: the design reference should go to exactly one part");
    }

    // the Build prompt is rendered as the page, so it holds no notes to the owner
    if (/Suggested:/.test(md.slice(md.indexOf("## Build prompt")))) fail(tag, "the Build prompt carries a Suggested: note to the owner");

    // every page of the plan has its own section in section 5
    const sec5 = md.slice(md.indexOf("## 5."), md.indexOf("## 6."));
    for (const p of b.input.pages) if (!new RegExp(`### ${p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} \\(`).test(sec5)) fail(tag, `page "${p}" has no section in section 5`);
    // pages that do not fit this kind
    if (!OTHER_MENU.has(row.kind) && b.input.pages.includes("Menu")) fail(tag, "a Menu page on a site that sells no food");
    if (row.kind !== "shop" && row.kind !== "food" && b.input.features.includes("Online shop")) fail(tag, "Online shop feature on a site that does not sell online");
    if (b.input.pages.length < 4) fail(tag, `only ${b.input.pages.length} pages`);

    if (!rich) {
      if (b.ready.grade !== "thin" && row.kind !== "general") {
        // a thin answer should usually read as thin; flag a thin brief that scored as strong
        if (b.ready.score >= 75) fail(tag, `a one-line brief scored ${b.ready.score}`);
      }
      if (!md.includes(EXAMPLE_TAG)) fail(tag, "a thin brief has no marked example content");
    } else {
      // every fact the owner gave appears in the Spec, word for word (first 28 characters of its first line)
      for (const [k, v] of Object.entries(row.facts)) {
        const first = v.split("\n")[0].trim().slice(0, 28);
        if (!md.includes(first)) fail(tag, `fact "${k}" (“${first}”) is not in the Spec`);
      }
      if (b.ready.score < 75) fail(tag, `a rich brief scored only ${b.ready.score} (strong starts at 75)`);
    }
  }
  if (out.rich.score <= out.thin.score) fail(row.kind, `rich (${out.rich.score}) does not beat thin (${out.thin.score})`);
  table.push(`${row.kind.padEnd(10)} thin ${String(out.thin.score).padStart(3)}  rich ${String(out.rich.score).padStart(3)}  pages: ${out.rich.pages.join(", ")}`);
}

// ---- a mixed site, an unknown subject, an Indonesian one ----
{
  const text = "Roti Manis a bakery in Medan that also teaches baking classes for beginners and sells cakes online";
  const input = cleanPrdInput({ ...base, businessName: "Roti Manis", description: "A bakery in Medan that also teaches baking classes for beginners and sells cakes online.", pages: suggestFor(text).pages, features: suggestFor(text).features }) as PrdInput;
  const kind = detectArchetype(text);
  const sec = detectSecondary(text, kind);
  const b = analyseBrief(input, tpl);
  const md = writeTemplatePrd(input, tpl).markdown;
  if (kind !== "food") fail("mixed", `main kind ${kind}, expected food`);
  if (!sec) fail("mixed", "no second kind found");
  if (!b.secondary || !/Mixed site/.test(md)) fail("mixed", "the Spec does not say it is a mixed site");
  if (b.secondary && !b.input.pages.some((p) => !b.archetype.pages.includes(p))) fail("mixed", "no page was added for the second side");
  // The second side's facts reach the Spec too.
  const withFacts = cleanPrdInput({ ...base, businessName: "Roti Manis", description: "A bakery in Medan that also teaches baking classes for beginners and sells cakes online.", pages: suggestFor(text).pages, features: suggestFor(text).features, facts: { programmes: "Baking basics — 4 weeks — Rp 450.000\nCake decorating — 2 days — Rp 300.000", teachers: "Chef Lina — pastry, 12 years" } }) as PrdInput;
  const md2 = writeTemplatePrd(withFacts, tpl).markdown;
  if (!md2.includes("Baking basics — 4 weeks")) fail("mixed+facts", "the second side's programmes are not in the Spec");
  if (!md2.includes("Chef Lina")) fail("mixed+facts", "the second side's teachers are not in the Spec");
  if (write) writeFileSync("/tmp/matrix/mixed.md", md);
  table.push(`mixed      ${kind} + ${sec}  pages: ${b.input.pages.join(", ")}`);
}
{
  const input = cleanPrdInput({ ...base, businessName: "Kayu Kecil", description: "We make wooden toys for children from reclaimed timber and sell them at weekend markets.", pages: ["Home", "About", "Contact"], features: ["Contact form"] }) as PrdInput;
  const b = analyseBrief(input, tpl);
  const md = writeTemplatePrd(input, tpl).markdown;
  if (!/## 11\./.test(md) || /undefined|NaN/.test(md)) fail("unknown", "unusual subject broke the Spec");
  if (write) writeFileSync("/tmp/matrix/unknown.md", md);
  table.push(`unknown    read as ${b.archetype.id}, score ${b.ready.score}  pages: ${b.input.pages.join(", ")}`);
}
{
  const input = cleanPrdInput({ ...base, businessName: "Warung Bu Tini", description: "Warung makan rumahan di Yogyakarta yang menjual nasi gudeg dan es teh. Buka setiap hari dari pagi.", language: "Indonesian (Bahasa Indonesia)", pages: suggestFor("warung makan").pages, features: suggestFor("warung makan").features }) as PrdInput;
  const md = writeTemplatePrd(input, tpl).markdown;
  if (!/Beranda|Kirim pesan|Hubungi/.test(md)) fail("indonesian", "no Indonesian copy");
  if (write) writeFileSync("/tmp/matrix/indonesian.md", md);
  table.push(`indonesian ${analyseBrief(input, tpl).archetype.id}`);
}

// ---- no order to a builder may end up as words on the page ----
// Without AI the headline, text, buttons and lines of a section are built as they stand, so every one
// of them has to read as something a visitor would see. Every kind, every page, both languages.
const ORDER = new RegExp(
  [
    String.raw`\bthe owner\b|\bowner's\b|\b(?:to confirm|to add|to write)\b`,
    String.raw`\b(?:one|two|three|four|five|six|eight)(?: or (?:two|three|four))?(?: to (?:three|four|five|six|eight))?(?: short| real| suggested)? (?:cards?|blocks?|rows?|sentences?|paragraphs?|quotes?|columns?)\b`,
    String.raw`\bper (?:card|row|column|session|option|programme|feature|plan|type)\b|\bcards? with\b`,
    String.raw`\b(?:embedded|lightbox|lazy|lazily|grid|sticky|placeholder|loaded on click|accent colour|in plain words|in a few lines)\b`,
    String.raw`(?:^|[.!?] )(?:show the|show a|embed|display|hide|mark|include|describe|sematkan|tampilkan|jelaskan|tambahkan)\b`,
    String.raw`\b(?:menyusul|pemilik sendiri|suara pemilik|dari pemilik|perlu dikonfirmasi|perlu ditulis|satu kartu|satu blok|satu kalimat|dua atau tiga|tiga sampai|kartu dengan|tersemat|dimuat)\b`,
  ].join("|"),
  "i",
);
{
  const orders = new Set<string>();
  let read = 0;
  const pages = [...PRD_PAGE_OPTIONS.filter((p) => p !== "Home"), "Press"];
  for (const row of ROWS)
    for (const language of ["English", "Indonesian (Bahasa Indonesia)"])
      for (let at = 0; at < pages.length; at += 8)
        for (const format of ["multi-page", "one-page"]) {
          const c = cleanPrdInput({ ...base, businessName: row.name, description: row.thin, language, format, pages: ["Home", ...pages.slice(at, at + 8)], ownPages: true, features: [...PRD_FEATURES], ownFeatures: true });
          if (typeof c === "string") throw new Error(`${row.name}: ${c}`);
          for (const plan of prepareSpec(c as PrdInput, tpl).plans)
            for (const sec of plan.sections)
              for (const line of [sec.headline, sec.copy, sec.cta, ...(sec.extra ?? [])]) {
                if (!line) continue;
                read += 1;
                if (ORDER.test(line)) orders.add(`${row.kind} / ${plan.page} / ${sec.title}: ${line}`);
              }
        }
  for (const x of [...orders].slice(0, 40)) fail("page words", x);
  if (orders.size > 40) fail("page words", `…and ${orders.size - 40} more`);
  if (read < 1000) fail("page words", `only ${read} lines were read`);
  console.log(`page words: ${read} lines read, ${orders.size} read as an order to the builder`);
}

console.log(table.join("\n"));
if (failed) { console.error(`${failed} matrix check(s) failed`); process.exit(1); }
console.log("all matrix checks passed");
