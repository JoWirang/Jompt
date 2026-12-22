// Offline check of the cat helper's brain: what it understands from a typed sentence (English and
// Indonesian), which template facets it picks, and that the ranking returns sensible results from
// the real catalog. No network, no AI.
//   npm run helper:check
import { classify, isHelperWord, type Intent } from "../lib/helper/intent";
import { parseQuery } from "../lib/helper/facets";
import { findTemplates } from "../lib/helper/find";

let failed = 0;
const fail = (msg: string) => {
  failed++;
  console.error("FAIL", msg);
};

// ---- Intent --------------------------------------------------------------------------------
const intents: [string, string][] = [
  ["hi", "greet"], ["halo", "greet"], ["hello there", "greet"], ["selamat pagi", "greet"],
  ["thanks!", "thanks"], ["makasih ya", "thanks"], ["terima kasih", "thanks"],
  ["help", "help"], ["what can you do?", "help"], ["kamu bisa apa", "help"],
  ["status of my spec", "status"], ["is my spec done?", "status"], ["status", "status"], ["spec saya udah jadi belum", "status"],
  ["my specs", "status"], ["cek progress spec", "status"], ["is it still generating", "status"], ["spek ku sampai mana", "status"],
  ["how many tokens do i have", "tokens"], ["sisa token saya", "tokens"], ["token balance", "tokens"], ["saldo token", "tokens"],
  ["buy tokens", "faq:tokens"], ["beli token", "faq:tokens"], ["how much is a token pack", "faq:tokens"], ["pricing", "faq:tokens"],
  ["make a spec", "makeSpec"], ["buatkan spec", "makeSpec"], ["i want to create a spec", "makeSpec"],
  ["how do i make a spec?", "faq:makeSpec"], ["cara buat spec", "faq:makeSpec"],
  ["what is a spec", "faq:spec"], ["apa itu spec", "faq:spec"],
  ["how long does a spec take", "faq:time"], ["berapa lama spec dibuat", "faq:time"],
  ["are the prompts free?", "faq:free"], ["apakah gratis", "faq:free"],
  ["what is jompt", "faq:what"], ["apa itu jompt?", "faq:what"],
  ["how do i use a prompt", "faq:usePrompt"], ["cara pakai prompt", "faq:usePrompt"], ["where do i paste the prompt", "faq:usePrompt"],
  ["why are brands replaced", "faq:swap"], ["can i get a refund", "faq:refund"], ["how do i contact you", "faq:contact"],
  ["can i change the language", "faq:language"], ["ganti bahasa", "faq:language"], ["what does live preview mean", "faq:live"],
  ["how do i sign in", "faq:account"], ["can i download my spec", "faq:download"], ["is my data safe?", "faq:privacy"],
  ["surprise me", "surprise"], ["acak dong", "surprise"], ["recommend something", "surprise"],
  ["show me more", "more"], ["another one", "more"], ["yang lain", "more"], ["lagi dong", "more"],
  ["where is my spec", "status"], ["specs", "faq:spec"], ["my spec is taking too long", "status"], ["how long does my spec take", "faq:time"],
  ["can i download my spec", "faq:download"], ["is my data safe?", "faq:privacy"], ["can you tell me about tokens", "faq:tokens"],
  ["how to make a coffee shop website", "search"], ["what templates do you have for finance?", "search"], ["free landing page templates", "search"],
  ["template restoran yang gelap", "search"], ["cari template portofolio fotografer", "search"], ["sushi restaurant", "search"], ["law firm", "search"],
  ["dark portfolio for a photographer", "search"], ["toko kopi", "search"], ["i need a landing page for my saas", "search"],
  ["free portfolio template", "search"], ["restaurant", "search"], ["something minimal for a bakery", "search"],
  ["aplikasi mobile keuangan", "search"], ["adcker", "search"], ["live preview hotel", "search"], ["blog", "search"],
];
const label = (i: Intent) => (i.kind === "faq" ? `faq:${i.id}` : i.kind);
for (const [text, want] of intents) {
  const got = label(classify(text, { specEnabled: true }));
  if (got !== want) fail(`intent "${text}": wanted ${want}, got ${got}`);
}
// With Specs switched off nothing about Specs may be treated as a status check.
if (label(classify("status of my spec", { specEnabled: false })) === "status") fail("status must not appear when Specs are off");

// ---- Facets --------------------------------------------------------------------------------
const facets: [string, { types?: string[]; styles?: string[]; categories?: string[]; galleries?: string[]; live?: boolean; words?: string[] }][] = [
  ["dark portfolio for a photographer", { types: ["Portfolio"], styles: ["Dark"] }],
  ["toko kopi minimalis", { types: ["Food & Drink"], styles: ["Minimal"] }],
  ["i need a landing page for my saas startup", { types: ["Tech & SaaS"], categories: ["Landing Pages"] }],
  ["restaraunt", { types: ["Food & Drink"] }],
  ["porfolio gelap", { types: ["Portfolio"], styles: ["Dark"] }],
  ["bold colorful fashion shop", { types: ["Fashion & Beauty"], styles: ["Bold"] }],
  ["retro game", { types: ["Games & Sports"], styles: ["Retro"] }],
  ["awwwards agency", { types: ["Agency & Studio"], galleries: ["awwwards"] }],
  ["mobil", { types: ["Automotive"] }],
  ["aplikasi mobile", { types: ["Mobile App"] }],
  ["klinik gigi", { types: ["Health & Wellness"] }],
  ["hotel with live preview", { types: ["Travel & Hotels"], live: true }],
  ["online store for sneakers", { types: ["Fashion & Beauty", "Shopping & Retail"] }],
  ["sekolah bahasa inggris", { types: ["Education"] }],
  ["dashboard", { categories: ["Dashboards"] }],
];
for (const [text, want] of facets) {
  const p = parseQuery(text);
  for (const k of ["types", "styles", "categories", "galleries"] as const) {
    const w = want[k] ?? [];
    for (const v of w) if (!p[k].includes(v)) fail(`facets "${text}": ${k} should include ${v}, got ${JSON.stringify(p[k])}`);
  }
  if (want.live !== undefined && p.live !== want.live) fail(`facets "${text}": live should be ${want.live}`);
}
const typo = parseQuery("restaraunt");
if (!typo.fixed.some((f) => f.to === "restaurant")) fail("a typo should be reported as read as its real word");
if (parseQuery("mobil").fixed.length) fail('"mobil" is a real word, not a typo of "mobile"');

// ---- Short forms, slang and cut-off words ----------------------------------------------------
// Each one must reach the same site type or category as the full word, in English and Indonesian.
const short: [string, { type?: string; category?: string; style?: string }][] = [
  // portfolio
  ["porto", { type: "Portfolio" }], ["Porto", { type: "Portfolio" }], ["portofolio", { type: "Portfolio" }], ["portopolio", { type: "Portfolio" }],
  ["portf", { type: "Portfolio" }], ["portfo", { type: "Portfolio" }], ["portfol", { type: "Portfolio" }], ["prtfl", { type: "Portfolio" }],
  ["porto gelap", { type: "Portfolio", style: "Dark" }], ["dark porto fotografer", { type: "Portfolio", style: "Dark" }], ["porto minimalis", { type: "Portfolio", style: "Minimal" }],
  // food
  ["resto", { type: "Food & Drink" }], ["rstrn", { type: "Food & Drink" }], ["rumah makan", { type: "Food & Drink" }], ["kafe", { type: "Food & Drink" }],
  ["ngopi", { type: "Food & Drink" }], ["resto gelap", { type: "Food & Drink", style: "Dark" }], ["restau", { type: "Food & Drink" }], ["warkop", { type: "Food & Drink" }],
  // shopping
  ["ecom", { type: "Shopping & Retail", category: "E-Commerce" }], ["ecomm", { type: "Shopping & Retail" }], ["e-com", { type: "Shopping & Retail" }],
  ["olshop", { type: "Shopping & Retail", category: "E-Commerce" }], ["ol shop", { type: "Shopping & Retail" }], ["d2c", { type: "Shopping & Retail" }],
  // page kinds
  ["lp", { category: "Landing Pages" }], ["lpage", { category: "Landing Pages" }], ["onepager", { category: "Landing Pages" }], ["landingpage", { category: "Landing Pages" }],
  ["lp saas", { type: "Tech & SaaS", category: "Landing Pages" }], ["dash", { category: "Dashboards" }], ["dashbord", { category: "Dashboards" }], ["dshbrd", { category: "Dashboards" }],
  ["sass", { type: "Tech & SaaS" }], ["web app", { type: "Tech & SaaS" }], ["dev", { type: "Tech & SaaS" }],
  // apps
  ["hp", { type: "Mobile App" }], ["apk", { type: "Mobile App" }], ["aplikasi hp", { type: "Mobile App" }], ["appstore", { type: "Mobile App" }],
  // education, health, business, property
  ["edu", { type: "Education" }], ["univ", { type: "Education" }], ["uni", { type: "Education" }], ["smk", { type: "Education" }], ["edtech", { type: "Education" }],
  ["fitnes", { type: "Health & Wellness" }], ["spa", { type: "Health & Wellness" }], ["rs", { type: "Health & Wellness" }],
  ["compro", { type: "Business & Services" }], ["company profile", { type: "Business & Services" }], ["biz", { type: "Business & Services" }], ["lawfirm", { type: "Business & Services" }],
  ["nikah", { type: "Business & Services" }], ["wo", { type: "Business & Services" }], ["pt", { type: "Business & Services" }],
  ["realestate", { type: "Real Estate & Architecture" }], ["archi", { type: "Real Estate & Architecture" }], ["apart", { type: "Real Estate & Architecture" }],
  // other
  ["nft", { type: "Finance" }], ["fintec", { type: "Finance" }], ["bola", { type: "Games & Sports" }], ["gim", { type: "Games & Sports" }],
  ["auto", { type: "Automotive" }], ["mag", { category: "Content & Media" }], ["vila", { type: "Travel & Hotels" }], ["jalan jalan", { type: "Travel & Hotels" }],
  ["mono", { style: "Minimal" }], ["lux", { style: "Modern" }],
];
for (const [text, want] of short) {
  const p = parseQuery(text);
  if (want.type && !p.types.includes(want.type)) fail(`short form "${text}": type should include ${want.type}, got ${JSON.stringify(p.types)}`);
  if (want.category && !p.categories.includes(want.category)) fail(`short form "${text}": category should include ${want.category}, got ${JSON.stringify(p.categories)}`);
  if (want.style && !p.styles.includes(want.style)) fail(`short form "${text}": style should include ${want.style}, got ${JSON.stringify(p.styles)}`);
  if (p.words.length) fail(`short form "${text}": nothing should be left over as a brand word, got ${JSON.stringify(p.words)}`);
}
// A longer phrase explains its own words: "company profile" is business, not a portfolio.
if (parseQuery("company profile").types.includes("Portfolio")) fail('"company profile" must not be a portfolio');
if (parseQuery("coffee shop").types.includes("Shopping & Retail")) fail('"coffee shop" must not be retail');
// Real words and brand names are left as typed, not completed into something else.
for (const w of ["city", "park", "host", "camp", "sort", "well", "turn", "slash", "spark"]) {
  if (parseQuery(w).fixed.length) fail(`"${w}" is a real word and must not be changed, got ${JSON.stringify(parseQuery(w).fixed)}`);
}
// Words about the helper itself are never completed into a site type.
for (const w of ["account", "status", "refund", "tokens"]) if (parseQuery(w, { isWord: isHelperWord }).types.length) fail(`"${w}" must not become a site type`);
for (const [text, want] of [["porto", "search"], ["lp", "search"], ["hp", "search"], ["resto", "search"], ["dash", "search"], ["uni", "search"], ["wo", "search"], ["account", "faq:account"]] as const) {
  const got = label(classify(text, { specEnabled: true }));
  if (got !== want) fail(`intent "${text}": wanted ${want}, got ${got}`);
}

// ---- Ranking against the real catalog ---------------------------------------------------------
async function main() {
  const search = async (q: string) => findTemplates(q, { limit: 5 });
  const cafe = await search("coffee shop");
  if (cafe.total < 20 || !cafe.items.every((c) => c.siteType === "Food & Drink" || c.siteType === "Shopping & Retail")) fail("coffee shop should return food/retail templates");
  const dark = await search("dark portfolio");
  if (!dark.items.every((c) => c.siteType === "Portfolio")) fail("dark portfolio should only return portfolios");
  if (!dark.items.some((c) => c.style === "Dark")) fail("dark portfolio should show dark ones first");
  const typoHit = await search("restaraunt");
  if (typoHit.total < 20) fail("a typo of restaurant should still find food templates");
  const brand = await search("adker"); // typo of adcker
  if (brand.items[0]?.slug !== "adcker") fail(`adker should find adcker, got ${brand.items[0]?.slug}`);
  const id = await search("toko kopi");
  if (id.total < 20) fail("Indonesian toko kopi should find templates");
  const live = await search("live preview hotel");
  if (!live.items.length || !live.items[0].built) fail("live preview hotel should lead with a live template");
  if (dark.fit < 20 || dark.fit >= dark.total) fail(`dark portfolio: fit ${dark.fit} should be below total ${dark.total}`);
  // The same short forms must find real templates of the right kind, not a handful of odd ones.
  for (const [q, type] of [["porto", "Portfolio"], ["portf", "Portfolio"], ["resto", "Food & Drink"], ["ecom", "Shopping & Retail"], ["olshop", "Shopping & Retail"], ["hp", "Mobile App"], ["compro", "Business & Services"], ["dev", "Tech & SaaS"]] as const) {
    const r = await search(q);
    // "Mobile App" became a small type when the Mobbin screens were removed.
    if (r.total < (type === "Mobile App" ? 1 : 20)) fail(`"${q}" found only ${r.total} templates`);
    if (!r.items.slice(0, 5).every((c) => c.siteType === type)) fail(`"${q}" should lead with ${type}, got ${r.items.map((c) => c.siteType).join(", ")}`);
    if (!r.understood.fixed.length) fail(`"${q}" should say how it was read`);
  }
  // Words the catalog itself uses are brand names or real words: never "corrected" into another word.
  for (const w of ["stack", "sound", "color", "account"]) {
    const r = await search(w);
    if (r.understood.fixed.length) fail(`"${w}" must not be changed, got ${JSON.stringify(r.understood.fixed)}`);
  }
  const lp = await search("lp saas");
  if (!lp.items.length || !lp.items.every((c) => c.siteType === "Tech & SaaS")) fail("lp saas should lead with SaaS templates");
  const nothing = await search("zzqxv");
  if (nothing.total !== 0) fail("gibberish should find nothing");
  const page2 = await findTemplates("saas", { limit: 5, offset: 5 });
  const page1 = await search("saas");
  if (page1.items.some((a) => page2.items.some((b) => a.slug === b.slug))) fail("paging should not repeat templates");
  for (const q of ["dark portfolio", "toko kopi", "bank"]) {
    const t0 = Date.now();
    await search(q);
    if (Date.now() - t0 > 200) fail(`search "${q}" took ${Date.now() - t0} ms`);
  }

  console.log(failed ? `\n${failed} check(s) failed` : "helper:check ok");
  process.exit(failed ? 1 : 0);
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
