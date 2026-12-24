// Spec writer that builds the whole document from the form answers, the chosen
// template and a few kinds of site it knows well. It runs instantly, costs
// nothing and always produces the same ten sections as the AI writer: real draft
// copy in the site language, goals with a reason, a colour plan with checked
// contrast, and a build prompt that stands on its own.
import { designDigest, norm, type Blueprint } from "./blueprint";
import { analyseBrief, type Brief } from "./brief";
import { HOME, NOUNS } from "./copy";
import { isProse, NO_AI_TELLS, type ReferenceLook } from "./reference";
import { ALSO_NEED, FAQS, KIND_GOAL, PLACE, TECH } from "./depth";
import { round1 } from "./palette";
import { carryPrevious, foldIntoOnePage, keepFacts, shapeSections } from "./shape";
import { MATCH_TOPIC_COLORS, pick, type ArchetypeId, type L, type SpecLang } from "./suggest";
import { EXAMPLE_TAG, GRADE_LABEL, exampleOf, labelOf, stateMap } from "./subject";
import { BUILDERS, type PrdInput, type PrdResult, type PrdTemplateInfo } from "./types";

export type BodyKey = "overview" | "goals" | "users" | "sitemap" | "features" | "design" | "content" | "tech" | "launch" | "suggestions";

// The instant writer's pieces, so another writer can replace some of them and still get the
// same page back: the page plans, the text of each numbered section, and a renderer that
// puts them together and builds the Build prompt from whatever page plans it is handed.
export interface SpecKit {
  brief: Brief;
  plans: PagePlan[];
  shared: { header: string; footer: string };
  body: Record<BodyKey, string>;
  ctaClose: string;
  onePage: boolean; // one scrolling page instead of several
  art?: string; // the art direction of an earlier version, kept by a revision
  layoutText: (layoutKey: string) => string;
  render: (over?: { plans?: PagePlan[]; body?: Partial<Record<BodyKey, string>>; art?: string }) => PrdResult;
}

// The structured form of a finished Spec, saved with it so that it can be revised later.
export interface SpecData {
  v: 2;
  input: PrdInput; // the answers as used, with whatever the plan of the site worked out
  kind: ArchetypeId;
  second: ArchetypeId | null;
  pages: PagePlan[];
  body: Record<BodyKey, string>;
  art?: string;
  palette: string;
  ref?: ReferenceLook; // the template's colours and typefaces, as the plan read them
  business?: string;
  audience?: string;
  like?: 1; // written since "no colour wish" means "like the template"
}

export interface PrepareOptions {
  blueprint?: Blueprint; // the planned pages and sections (see blueprint.ts)
  previous?: SpecData; // the version being revised
}

export interface Sec {
  title: string;
  purpose: string;
  headline?: string;
  copy?: string;
  cta?: string;
  extra?: string[];
  layout: string;
  look?: string; // how the plan wants this section composed
}
export interface PagePlan {
  page: string;
  path: string;
  label: string; // nav label in the site language
  seoTitle: string;
  seoDesc: string;
  sections: Sec[];
}

const PATHS: Record<string, string> = {
  Home: "/", About: "/about", Services: "/services", Products: "/products", Portfolio: "/portfolio", Pricing: "/pricing",
  Blog: "/blog", Contact: "/contact", FAQ: "/faq", Careers: "/careers", Menu: "/menu", Gallery: "/gallery", Team: "/team",
  Videos: "/videos", Events: "/events", "How to play": "/how-to-play", Characters: "/characters", Community: "/community", Updates: "/updates",
  Listings: "/listings", Donate: "/donate", Programs: "/programs", Schedule: "/schedule", Tickets: "/tickets",
};
const NAV: Record<string, L> = {
  Home: ["Home", "Beranda"], About: ["About", "Tentang"], Services: ["Services", "Layanan"], Products: ["Products", "Produk"],
  Portfolio: ["Portfolio", "Portofolio"], Pricing: ["Pricing", "Harga"], Blog: ["Blog", "Blog"], Contact: ["Contact", "Kontak"],
  FAQ: ["FAQ", "FAQ"], Careers: ["Careers", "Karier"], Menu: ["Menu", "Menu"], Gallery: ["Gallery", "Galeri"], Team: ["Team", "Tim"],
  Videos: ["Videos", "Video"], Events: ["Events", "Acara"], "How to play": ["How to play", "Cara bermain"], Characters: ["Characters", "Karakter"],
  Community: ["Community", "Komunitas"], Updates: ["Updates", "Kabar terbaru"],
  Listings: ["Listings", "Daftar properti"], Donate: ["Donate", "Donasi"], Programs: ["Programs", "Program"], Schedule: ["Schedule", "Jadwal"], Tickets: ["Tickets", "Tiket"],
};

// Which section types of the reference template can stand in for a kind of block.
const COMPAT: Record<string, string[]> = {
  hero: ["hero"],
  intro: ["about", "showcase", "features"],
  cards: ["features", "grid", "products", "list"],
  grid: ["grid", "products", "showcase", "list"],
  steps: ["steps", "list"],
  proof: ["testimonials"],
  cta: ["cta", "newsletter"],
  pricing: ["pricing", "table"],
  faq: ["faq", "list"],
  form: ["newsletter", "features"],
  list: ["list", "table", "features"],
  text: ["about", "showcase"],
};
const TYPE_DESC: Record<string, string> = {
  hero: "hero block", features: "feature cards", stats: "numbers strip", grid: "card grid", steps: "numbered steps",
  cta: "closing call-to-action band", testimonials: "quote cards", pricing: "plan cards", faq: "accordion", showcase: "large showcase panel",
  products: "product grid", list: "list rows", table: "comparison table", marquee: "scrolling text strip", newsletter: "signup band",
  about: "text-and-image split", chart: "chart panel", bars: "bar panel", phone: "phone mock-up panel", game: "tile grid", tokens: "token table",
};

// Plain description of each kind of block, so the build prompt stands on its own.
const GENERIC: Record<string, string> = {
  hero: "large headline, one supporting line, the main button and one strong visual",
  intro: "short text beside an image",
  cards: "three cards in a row (stacked on phones), each with a title and a short text",
  grid: "responsive grid of image cards with a title",
  steps: "numbered steps in a row (stacked on phones)",
  proof: "quote cards with a name",
  cta: "full-width band with a headline and one button",
  pricing: "plan cards side by side, the recommended one highlighted",
  faq: "accordion of questions",
  form: "one grouped form card",
  list: "stacked rows with a title and a detail",
  text: "narrow, comfortable text column",
  showcase: "one large feature panel",
};

const bullet = (items: (string | undefined | false)[], indent = ""): string =>
  items.filter((i): i is string => Boolean(i)).map((i) => `${indent}- ${i}`).join("\n");
const or = (v: string, fallback: string) => (v && v.trim() ? v.trim() : fallback);
const lower1 = (s: string) => (s ? s.charAt(0).toLowerCase() + s.slice(1) : s);

// The answers as the plan of the site completes them. The owner's own words win on a first Spec;
// in a revision the change they asked for wins.
function applyBlueprint(raw: PrdInput, bp: Blueprint, revising: boolean): PrdInput {
  const prefer = (own: string, planned?: string) => (revising ? planned || own : own || planned || "");
  return {
    ...raw,
    pages: bp.pages.map((p) => p.name),
    ownPages: true,
    features: bp.features?.length && (revising || !raw.ownFeatures) ? bp.features : raw.features,
    ownFeatures: revising || Boolean(raw.ownFeatures) || Boolean(bp.features?.length),
    format: bp.format ?? raw.format,
    colors: prefer(raw.colors, bp.colors),
    tone: prefer(raw.tone, bp.tone),
    language: revising ? bp.language || raw.language : raw.language,
    facts: revising ? { ...raw.facts, ...bp.facts } : { ...bp.facts, ...raw.facts },
  };
}

export function prepareSpec(raw: PrdInput, t: PrdTemplateInfo, opts: PrepareOptions = {}): SpecKit {
  const bp = opts.blueprint;
  const previous = opts.previous;
  const planned = bp ? applyBlueprint(raw, bp, Boolean(previous)) : raw;
  // A Spec from before the template's colours were the default keeps its topic palette when revised.
  const given = previous && !previous.like && !planned.colors ? { ...planned, colors: MATCH_TOPIC_COLORS } : planned;
  const ref = bp?.ref ?? previous?.ref;
  const business = bp?.business || previous?.business;
  const audienceHint = bp?.audience || previous?.audience;
  const b = analyseBrief(given, t, { kind: bp?.kind ?? previous?.kind, second: bp && bp.second !== undefined ? bp.second : previous?.second, ref, audience: audienceHint });
  const input = b.input; // pages and features already fitted to this kind of site
  const lang: SpecLang = b.lang;
  const T = (en: string, id: string) => (lang === "id" ? id : en);
  const L_ = (l: L) => pick(l, lang);
  const name = input.businessName;
  const arch = b.archetype;
  const nouns = NOUNS[arch.id];
  const home = HOME[arch.id];
  // One label for the main action everywhere: a page with five wordings of one button reads as unsure.
  const ctaClose = b.cta;

  // ---------- the owner's facts, or an example marked as such ----------
  // Facts of a mixed site's second side are looked up the same way as the main kind's.
  const S = stateMap([...b.states, ...b.cross.filter((c) => !b.states.some((x) => x.need.key === c.need.key))]);
  const real = (key: string): boolean => Boolean(S[key]?.have && S[key]?.value);
  // The items for a list-type fact: the owner's own lines, or the example lines in the site language.
  const items = (key: string): { list: string[]; real: boolean } => {
    const st = S[key];
    if (!st) return { list: [], real: false };
    // Rough sentences become one tidy line each, never one raw paragraph.
    if (st.have && st.value && isProse(st.value)) {
      return { list: st.value.split(/(?<=[.!?])\s+/).map((x) => x.replace(/[.\s]+$/, "")).filter(Boolean).map((x) => x.charAt(0).toUpperCase() + x.slice(1)), real: true };
    }
    if (st.have && st.value) return { list: st.items.length ? st.items : st.value.split(/\s*\n\s*/).filter(Boolean), real: true };
    return { list: exampleOf(st.need, lang).split("\n").filter(Boolean), real: false };
  };
  const one = (key: string): { text: string; real: boolean } => {
    const r = items(key);
    return { text: r.list.join("; "), real: r.real };
  };
  const tag = (isReal: boolean) => (isReal ? "" : ` *(${EXAMPLE_TAG})*`);
  const lines = (key: string, label: string, max = 6): string[] => {
    const r = items(key);
    return r.list.slice(0, max).map((x, i) => `${label} ${i + 1}: “${x}”${tag(r.real)}`);
  };
  const link = S.link?.have ? S.link.value : "";
  // Orders taken on WhatsApp need no other link: the main button opens a chat with the number given.
  const chat = !link && input.features.includes("WhatsApp chat button") ? (S.contact?.value ?? "").match(/(?:\+?62|\b0)8[\d\s-]{7,14}\d/)?.[0] : undefined;
  const waLink = chat ? `https://wa.me/${chat.replace(/\D/g, "").replace(/^0/, "62")}` : "";
  const linkNote = (what: string) =>
    link ? `${what} opens ${link}.` : waLink ? `${what} opens a WhatsApp chat (${waLink}).` : `${what} opens a link the owner sets in one place. ${EXAMPLE_TAG}: https://example.com.`;

  const fill = (s: string) =>
    s
      .replace(/\{name\}/g, name)
      .replace(/\{one\}/g, b.firstSentence)
      .replace(/\{offerOne\}/g, L_(nouns.offerOne))
      .replace(/\{offer\}/g, L_(nouns.offer));

  // How the reference template lays out this kind of block (shown in the Spec).
  const layout = (kind: string): string => {
    const hit = (COMPAT[kind] ?? []).find((ty) => t.sectionTypes.includes(ty));
    return hit ? `the reference's "${hit}" section (${TYPE_DESC[hit] ?? hit})` : `${GENERIC[kind] ?? kind}; keep the reference's card style, spacing and type scale`;
  };

  const nav = (p: string) => L_(NAV[p] ?? [p, p]);
  const pages = input.pages.includes("Home") ? input.pages : ["Home", ...input.pages];
  const has = (f: string) => input.features.includes(f);
  const hasPage = (p: string) => pages.includes(p);

  // ---------- page plans ----------
  const seoDescFor = (extra: string) => `${b.firstSentence}. ${extra}`.slice(0, 158);

  // Which fact fills the "special" block of the home page, and which page it links to.
  const SPECIAL_KEY: Partial<Record<typeof arch.id, string>> = {
    game: "rules", creator: "featured", food: "menu", shop: "products", portfolio: "work", pro: "services", local: "services",
    health: "services", saas: "features", education: "programmes", travel: "offers", property: "projects", general: "offer",
    community: "next", nonprofit: "programs", events: "schedule", realestate: "listings",
  };
  const SPECIAL_PAGE: Partial<Record<typeof arch.id, string>> = { community: "Events", nonprofit: "Programs", events: "Schedule", realestate: "Listings", game: "How to play", creator: "Videos", food: "Menu", shop: "Products", portfolio: "Portfolio", property: "Portfolio", pro: "Services", local: "Services", health: "Services", education: "Services", travel: "Services" };
  const SERVICE_KEY: Partial<Record<typeof arch.id, string>> = { portfolio: "services", pro: "services", local: "services", health: "services", education: "programmes", travel: "offers", general: "offer", saas: "features" };
  const linkOrExample = (key: string, label: string): string => {
    const o = one(key);
    return real(key) ? `${label} opens ${o.text}.` : `${label} opens a link the owner sets in one place. ${EXAMPLE_TAG}: ${o.text}`;
  };

  const homeSecs = (): Sec[] => {
    const out: Sec[] = [
      { title: "Hero", purpose: "Say who this is for and make the main action obvious.", headline: fill(L_(home.hero.h)), copy: fill(L_(home.hero.sub)), cta: b.cta, extra: [linkNote(`Main button “${b.cta}”`), `Secondary link: “${T("See how it works", "Lihat caranya")}” scrolls to the next section.`], layout: "hero" },
      { title: "Introduction", purpose: "Explain the offer in two or three sentences.", headline: fill(L_(home.intro.h)), copy: fill(L_(home.intro.d)), layout: "intro" },
      {
        title: "Three reasons to stay", purpose: "Give three scannable reasons, each one concrete.", headline: undefined,
        extra: home.values.map((v, i) => `Card ${i + 1} — **${fill(L_(v.t))}**: ${fill(L_(v.d))}`), layout: "cards",
      },
      { title: pick(home.special.title, "en"), purpose: `${pick(home.special.purpose, "en")}`, headline: fill(L_(home.special.h)), copy: fill(L_(home.special.d)), extra: [...(SPECIAL_KEY[arch.id] ? lines(SPECIAL_KEY[arch.id]!, arch.id === "game" ? "Step" : "Item", 4) : []), ...(hasPage(SPECIAL_PAGE[arch.id] ?? "About") ? [`Link: “${T("See all", "Lihat semua")}” to the ${SPECIAL_PAGE[arch.id] ?? "About"} page.`] : [])], layout: "grid" },
    ];
    if (arch.id === "game" && hasPage("Characters"))
      out.push({ title: "Heroes preview", purpose: "Show the cast so a visitor sees what makes the game different.", headline: T("The heroes at a glance", "Para pahlawan sekilas"), copy: T("Three hero cards with art, name and one line each, and a link to all of them.", "Tiga kartu pahlawan dengan gambar, nama, dan satu kalimat, serta tautan ke semuanya."), extra: [...lines("heroes", "Card", 3), `Link: “${T("See all heroes", "Lihat semua pahlawan")}” to the Characters page.`], layout: "cards" });
    // The game's rules already appear above, so a second three-step strip would only repeat them.
    if (!(arch.id === "game" && hasPage("How to play")))
      out.push({ title: "How it works", purpose: "Lower the effort of the first step.", headline: fill(L_(home.steps.h)), extra: home.steps.items.map((s, i) => `Step ${i + 1} — **${fill(L_(s.t))}**: ${fill(L_(s.d))}`), layout: "steps" });
    if (has("Testimonials / reviews")) out.push({ title: "Social proof", purpose: "Show that real people have used it. Hide the block until at least three real quotes exist.", headline: fill(L_(home.proof.h)), copy: fill(L_(home.proof.d)), layout: "proof" });
    if (arch.id === "game" && hasPage("Community"))
      out.push({ title: "Community strip", purpose: "Show that other people play too and give them a place to meet.", headline: T("You do not have to play alone", "Tidak harus bermain sendirian"), copy: T("A short invitation with the group link and one line on what happens there.", "Ajakan singkat dengan tautan grup dan satu kalimat tentang apa yang terjadi di sana."), cta: T("Join the community", "Gabung komunitas"), extra: [linkOrExample("community", "Button")], layout: "cta" });
    if (has("Contact form") && !hasPage("Contact")) out.push(contactForm());
    out.push({ title: "Closing call to action", purpose: "Offer the main action once more, in different words.", headline: fill(L_(home.closing.h)), copy: fill(L_(home.closing.d)), cta: ctaClose, layout: "cta" });
    return out;
  };

  const aboutSecs = (): Sec[] => [
    { title: "Hero", purpose: "Set the tone for the story.", headline: T(`About ${name}`, `Tentang ${name}`), copy: T(`The story behind ${name}, who is involved and what you can expect.`, `Cerita di balik ${name}, siapa saja yang terlibat, dan apa yang bisa Anda harapkan.`), layout: "hero" },
    { title: "Story", purpose: "Tell the story in the owner's own voice (two or three short paragraphs).", headline: arch.id === "game" ? T("Why we made it", "Mengapa kami membuatnya") : T("The story so far", "Cerita sejauh ini"), copy: arch.id === "game" ? T("Two or three short paragraphs in the maker's own voice: how the idea started, what makes the game different and where it goes next.", "Dua atau tiga paragraf singkat dengan suara pembuatnya: bagaimana idenya bermula, apa yang membuat game ini berbeda, dan ke mana arahnya.") : T("Two or three short paragraphs in the owner's own voice: why this exists, what it stands for and what a visitor can expect.", "Dua atau tiga paragraf singkat dengan suara pemilik sendiri: mengapa ini ada, apa yang dipegang, dan apa yang bisa diharapkan pengunjung."), layout: "text" },
    arch.id === "game"
      ? {
          title: "What we want from the game", purpose: "Say what the makers are aiming for. Draft only: edit so each line is true.", headline: T("What we are aiming for", "Yang ingin kami capai"),
          extra: [
            `**${T("Easy to start", "Mudah dimulai")}** — ${T("a new player understands the basics in a minute.", "pemain baru memahami dasarnya dalam semenit.")} *(${EXAMPLE_TAG})*`,
            `**${T("Rewarding to master", "Seru untuk dikuasai")}** — ${T("every hero has depth to discover.", "setiap pahlawan punya kedalaman untuk ditemukan.")} *(${EXAMPLE_TAG})*`,
            `**${T("Fair for everyone", "Adil untuk semua")}** — ${T("skill decides the match, not luck or spending.", "keterampilan yang menentukan, bukan keberuntungan atau uang.")} *(${EXAMPLE_TAG})*`,
          ], layout: "cards",
        }
      : {
      title: "Principles", purpose: "Three short principles that make the voice concrete. Draft only: edit so each one is true.", headline: T("What we care about", "Yang kami pedulikan"),
      extra: [
        `**${T("Clear", "Jelas")}** — ${T("we say plainly what we offer and what it involves.", "kami menyampaikan apa adanya apa yang kami tawarkan dan apa yang terlibat.")}`,
        `**${T("Careful", "Teliti")}** — ${T("we do things properly and say so when something needs more time.", "kami mengerjakan dengan benar dan berkata jujur bila butuh waktu lebih.")}`,
        `**${T("Close", "Dekat")}** — ${T("you can reach a real person when you need to.", "Anda bisa menghubungi orang sungguhan saat membutuhkan.")}`,
      ], layout: "cards",
    },
    arch.id === "creator"
      ? { title: "The characters", purpose: "Introduce each character without inventing biographies the owner has not written.", headline: T("Meet the characters", "Kenali karakternya"), copy: T("One card per character: artwork, name and one line in the owner's words.", "Satu kartu per karakter: gambar, nama, dan satu kalimat dari pemiliknya."), layout: "cards" }
      : { title: "The people", purpose: "Put faces to the name to build trust.", headline: T(`The people behind ${name}`, `Orang-orang di balik ${name}`), copy: T("A photo, a name, a role and one line for each person.", "Foto, nama, peran, dan satu kalimat untuk tiap orang."), layout: "cards" },
    { title: "Closing call to action", purpose: "Send interested visitors to the main action.", headline: T("Want to know more?", "Ingin tahu lebih banyak?"), copy: T("Get in touch or take the next step. Questions are always welcome.", "Hubungi kami atau ambil langkah berikutnya. Pertanyaan selalu diterima."), cta: ctaClose, layout: "cta" },
  ];

  const servicesSecs = (): Sec[] => [
    { title: "Hero", purpose: "Frame the services by what they do for the visitor.", headline: T("What we offer", "Yang kami tawarkan"), copy: T("A clear look at each service, who it is for and how to get started.", "Gambaran jelas tiap layanan, untuk siapa, dan cara memulainya."), layout: "hero" },
    { title: "Service list", purpose: "One block per service with enough detail to decide.", headline: T("Our services", "Layanan kami"), copy: T("Each block: name, who it is for, what is included, a price or 'from' price and a button.", "Tiap blok berisi nama, untuk siapa, apa yang termasuk, harga atau harga mulai dari, dan tombol."), extra: [...lines(SERVICE_KEY[arch.id] ?? "", "Block", 5), ...(b.secondary && SERVICE_KEY[b.secondary.id] && SERVICE_KEY[b.secondary.id] !== SERVICE_KEY[arch.id] ? lines(SERVICE_KEY[b.secondary.id]!, "Block", 4) : [])], layout: "cards" },
    {
      title: "Process", purpose: "Show what happens after the visitor says yes.", headline: T("What happens next", "Apa yang terjadi selanjutnya"),
      extra: [
        `Step 1 — **${T("Tell us what you need", "Ceritakan kebutuhan Anda")}**: ${T("a short message or form.", "pesan atau formulir singkat.")}`,
        `Step 2 — **${T("Get a clear plan", "Terima rencana yang jelas")}**: ${T("what is included, how long it takes and the cost.", "apa yang termasuk, berapa lama, dan biayanya.")}`,
        `Step 3 — **${T("We get to work", "Kami mulai bekerja")}**: ${T("with updates at agreed points.", "dengan kabar di titik yang disepakati.")}`,
      ], layout: "steps",
    },
    { title: "Closing call to action", purpose: "Offer the main action after the details.", headline: T("Not sure which one fits?", "Belum yakin mana yang cocok?"), copy: T("Tell us what you need and we will suggest a starting point.", "Ceritakan kebutuhan Anda dan kami sarankan titik awalnya."), cta: ctaClose, layout: "cta" },
  ];

  const productsSecs = (): Sec[] => [
    { title: "Hero", purpose: "Introduce the collection.", headline: T("The collection", "Koleksi kami"), copy: T("Everything in one place, with clear photos and prices.", "Semuanya di satu tempat, dengan foto dan harga yang jelas."), layout: "hero" },
    { title: "Product grid", purpose: "Browse quickly.", headline: T("All products", "Semua produk"), copy: T("Cards with photo, name, price and a quick view. Show a sold-out label instead of hiding items.", "Kartu dengan foto, nama, harga, dan tampilan cepat. Tampilkan label habis, jangan sembunyikan item."), extra: [...lines("products", "Product", 6), has("Search") ? "Search box and category filters above the grid." : "Category filters above the grid."], layout: "grid" },
    { title: "Featured", purpose: "Highlight one item or a set.", headline: T("Staff favourites", "Pilihan kami"), copy: T("One or two products with a short note on why they are worth a look.", "Satu atau dua produk dengan catatan singkat mengapa layak dilihat."), layout: "intro" },
    { title: "Delivery and returns", purpose: "Remove the biggest doubts before checkout.", headline: T("Delivery and returns", "Pengiriman dan retur"), copy: T("How long delivery takes, which couriers are used, how to pay and how returns work, in plain words.", "Berapa lama pengiriman, kurir yang dipakai, cara membayar, dan cara retur, dengan bahasa sederhana."), extra: arch.id === "shop" && S.delivery ? [`Delivery and payment: “${one("delivery").text}”${tag(real("delivery"))}`] : undefined, layout: "text" },
    { title: "Closing call to action", purpose: "Offer help before the visitor leaves.", headline: T("Questions before you buy?", "Ada pertanyaan sebelum membeli?"), copy: T("Message us and we will help you choose.", "Kirim pesan dan kami bantu memilih."), cta: ctaClose, layout: "cta" },
  ];

  const portfolioSecs = (): Sec[] => [
    { title: "Hero", purpose: "Set the quality bar.", headline: T("Selected work", "Karya pilihan"), copy: T("A few projects I am proud of, with the problem and the result for each.", "Beberapa proyek yang saya banggakan, masing-masing dengan masalah dan hasilnya."), layout: "hero" },
    { title: "Project grid", purpose: "Browse the work as large images.", headline: T("Projects", "Proyek"), copy: T("Large images in a consistent crop with title and one line. Filter by type if there are more than eight.", "Gambar besar dengan potongan konsisten, judul, dan satu baris. Beri filter jenis bila lebih dari delapan."), extra: lines(arch.id === "property" ? "projects" : "work", "Project", 6), layout: "grid" },
    { title: "Project page", purpose: "Tell one project in detail.", headline: T("Case study layout", "Susunan studi kasus"), extra: [T("The problem", "Masalahnya"), T("What I did", "Yang saya kerjakan"), T("The result", "Hasilnya"), T("Credits and tools", "Kredit dan alat")].map((x) => `Block: ${x}`), layout: "text" },
    ...(has("Testimonials / reviews") ? [{ title: "Client words", purpose: "Back the work with a voice from outside.", headline: T("What clients say", "Klien bercerita"), copy: T("Two or three real quotes with name and role, shown with permission.", "Dua atau tiga kutipan nyata dengan nama dan peran, ditampilkan dengan izin."), layout: "proof" }] : []),
    { title: "Closing call to action", purpose: "Invite the visitor to start.", headline: T("Have a project in mind?", "Punya proyek dalam pikiran?"), copy: T("Tell me about it. I reply with next steps.", "Ceritakan pada saya. Saya balas dengan langkah berikutnya."), cta: ctaClose, layout: "cta" },
  ];

  const pricingSecs = (): Sec[] => [
    { title: "Hero", purpose: "Set expectations for how pricing works.", headline: T("Clear pricing", "Harga yang jelas"), copy: T("What each option includes, so you can choose without guessing.", "Apa yang termasuk di tiap pilihan, jadi Anda bisa memilih tanpa menebak."), layout: "hero" },
    { title: "Plans", purpose: "Compare two to four options. Names and prices come from the owner.", headline: T("Choose a plan", "Pilih paket"), extra: ["One card per option with name, price, what is included and a button.", "Highlight the recommended option with the accent colour and a label."], layout: "pricing" },
    { title: "Comparison", purpose: "Let careful buyers compare details.", headline: T("Compare the details", "Bandingkan detailnya"), copy: T("A table with one row per feature and one column per plan.", "Tabel dengan satu baris per fitur dan satu kolom per paket."), layout: "pricing" },
    { title: "Pricing questions", purpose: "Answer the money questions before they are asked.", headline: T("Questions about pricing", "Pertanyaan soal harga"), copy: T("What happens after the trial, how to change plans, how payment and refunds work.", "Apa yang terjadi setelah masa coba, cara pindah paket, serta cara pembayaran dan pengembalian dana."), layout: "faq" },
    { title: "Closing call to action", purpose: "Convert once the doubts are answered.", headline: T("Ready when you are", "Siap kapan pun Anda siap"), cta: b.cta, layout: "cta" },
  ];

  const blogSecs = (): Sec[] => [
    { title: "Hero", purpose: "Introduce what the blog covers.", headline: T("Notes and news", "Catatan dan kabar"), copy: T("Short articles about what we do and what we have learned.", "Artikel singkat tentang apa yang kami kerjakan dan pelajari."), layout: "hero" },
    { title: "Article list", purpose: "Browse posts.", headline: T("Latest articles", "Artikel terbaru"), copy: T("Cards with cover, title, date and a two-line excerpt; load more after twelve.", "Kartu dengan sampul, judul, tanggal, dan kutipan dua baris; muat lagi setelah dua belas."), layout: "grid" },
    { title: "Article page", purpose: "Make reading comfortable.", headline: T("Reading layout", "Tampilan membaca"), copy: T("A narrow reading column (about 70 characters), a table of contents for long posts and a related-posts strip.", "Kolom baca sempit (sekitar 70 karakter), daftar isi untuk tulisan panjang, dan deretan tulisan terkait."), layout: "text" },
    ...(has("Newsletter signup") ? [{ title: "Newsletter", purpose: "Keep readers coming back.", headline: T("Get new posts by email", "Dapatkan tulisan baru lewat email"), copy: T("One field, one button and a promise not to spam.", "Satu kolom, satu tombol, dan janji tidak mengirim spam."), cta: T("Subscribe", "Berlangganan"), layout: "cta" }] : []),
  ];

  const contactForm = (): Sec => ({
    title: "Contact form", purpose: "Let visitors send a message.", headline: T("Send a message", "Kirim pesan"),
    extra: [
      `${T("Fields", "Kolom")}: “${T("Your name", "Nama Anda")}”, “${T("Email address", "Alamat email")}”, “${T("Your message", "Pesan Anda")}”`,
      `${T("Submit button", "Tombol kirim")}: “${T("Send message", "Kirim pesan")}”`,
      `${T("Privacy note", "Catatan privasi")}: “${T("Your details are only used to reply to your message.", "Data Anda hanya dipakai untuk membalas pesan Anda.")}”`,
      `${T("Success", "Berhasil")}: “${T("Thanks, your message has been sent.", "Terima kasih, pesan Anda sudah terkirim.")}”`,
      `${T("Error", "Gagal")}: “${T("Your message could not be sent. Please try again.", "Pesan Anda belum terkirim. Silakan coba lagi.")}”`,
    ], layout: "form",
  });

  const contactSecs = (): Sec[] => {
    const secs: Sec[] = [
      { title: "Intro", purpose: "Say how and how fast you reply.", headline: T("Get in touch", "Hubungi kami"), copy: T("Send a message and we will get back to you. For quick questions, messaging is usually fastest.", "Kirim pesan dan kami akan membalas. Untuk pertanyaan cepat, kirim pesan biasanya paling cepat."), layout: "hero" },
    ];
    if (has("Contact form") || !has("WhatsApp chat button")) secs.push(contactForm());
    secs.push({ title: "Direct details", purpose: "Offer the quick routes.", headline: T("Prefer to message directly?", "Lebih suka kirim pesan langsung?"), copy: T("Show the WhatsApp number, email and social links the owner provides, each as a tap-to-open link.", "Tampilkan nomor WhatsApp, email, dan tautan sosial dari pemilik, masing-masing sebagai tautan sekali ketuk."), extra: [real("contact") ? `Contact: ${one("contact").text}` : `Contact: ${one("contact").text} *(${EXAMPLE_TAG})*`], layout: "list" });
    if (has("Maps / locations") || ["food", "local", "health", "travel"].includes(arch.id))
      secs.push({
        title: "Location and hours", purpose: "Help people find and visit.", headline: T("Find us", "Temukan kami"),
        copy: T("Address, opening hours and an embedded map with a 'Get directions' button.", "Alamat, jam buka, dan peta tertanam dengan tombol 'Petunjuk arah'."),
        extra: [S.address ? `Address: ${one("address").text}${tag(real("address"))}` : "", S.hours ? `Opening hours: ${one("hours").text}${tag(real("hours"))}` : "", S.where ? `Where: ${one("where").text}${tag(real("where"))}` : ""].filter(Boolean),
        layout: "list",
      });
    return secs;
  };

  const faqSecs = (): Sec[] => [
    { title: "Hero", purpose: "Invite questions.", headline: T("Questions, answered", "Pertanyaan yang sering ditanyakan"), copy: T("The things people ask us most.", "Hal-hal yang paling sering ditanyakan."), layout: "hero" },
    {
      title: "Questions", purpose: "Draft questions that people really ask about this kind of site; the owner writes the answers (under 50 words each).", headline: undefined,
      extra: FAQS[arch.id].map((q) => `Question: “${L_(q)}”`), layout: "faq",
    },
    { title: "Still unsure", purpose: "Catch the unanswered.", headline: T("Did not find your answer?", "Belum menemukan jawabannya?"), copy: T("Send us your question and we will reply.", "Kirim pertanyaan Anda dan kami akan membalas."), cta: T("Ask a question", "Ajukan pertanyaan"), layout: "cta" },
  ];

  const careersSecs = (): Sec[] => [
    { title: "Hero", purpose: "Explain why people join.", headline: T(`Work with ${name}`, `Bekerja bersama ${name}`), copy: T("A short note on the team, the way we work and what we look for.", "Catatan singkat tentang tim, cara kerja kami, dan yang kami cari."), layout: "hero" },
    { title: "Open roles", purpose: "List the roles that are open.", headline: T("Open roles", "Posisi terbuka"), copy: T("Title, type, location and a link to the full description. Show a friendly note when no role is open.", "Judul, jenis, lokasi, dan tautan ke deskripsi lengkap. Tampilkan catatan ramah bila belum ada posisi."), layout: "list" },
    { title: "How to apply", purpose: "Make applying easy.", headline: T("How to apply", "Cara melamar"), copy: T("Send a short message and a link to your work or CV.", "Kirim pesan singkat dan tautan ke karya atau CV Anda."), cta: T("Apply", "Lamar"), layout: "cta" },
  ];

  const menuSecs = (): Sec[] => [
    { title: "Hero", purpose: "Whet the appetite.", headline: T("The menu", "Menu kami"), copy: T("Everything we serve, with prices.", "Semua yang kami sajikan, lengkap dengan harga."), layout: "hero" },
    { title: "Menu list", purpose: "Browse by category.", headline: T("Choose a category", "Pilih kategori"), copy: T("Sticky category tabs. Each item: photo, name, one line, price and dietary tags.", "Tab kategori yang menempel. Tiap item: foto, nama, satu baris, harga, dan tanda diet."), extra: lines("menu", "Menu item", 8), layout: "list" },
    { title: "Notes", purpose: "Cover allergens and ordering.", headline: T("Good to know", "Perlu diketahui"), copy: T("Allergen note, how to order and any opening-hours limits for certain items.", "Catatan alergen, cara memesan, dan batas jam untuk menu tertentu."), layout: "text" },
    { title: "Closing call to action", purpose: "Turn browsing into an order or a visit.", headline: T("Hungry yet?", "Sudah lapar?"), cta: ctaClose, layout: "cta" },
  ];

  const gallerySecs = (): Sec[] => [
    { title: "Hero", purpose: "Introduce the pictures.", headline: T("Gallery", "Galeri"), copy: T("A look around, one photo at a time.", "Melihat-lihat, satu foto demi satu foto."), layout: "hero" },
    { title: "Photo grid", purpose: "Browse photos and open them larger.", headline: undefined, copy: T("A grid with a lightbox, captions and keyboard arrows. Load images lazily.", "Grid dengan lightbox, keterangan, dan panah keyboard. Muat gambar secara lazy."), layout: "grid" },
  ];

  const teamSecs = (): Sec[] => [
    { title: "Hero", purpose: "Introduce the people.", headline: T("The people", "Orang-orangnya"), copy: T("Who you will meet and what each person does.", "Siapa yang akan Anda temui dan apa yang dikerjakan masing-masing."), layout: "hero" },
    { title: "Team cards", purpose: "Show each person.", headline: undefined, copy: T("Photo, name, role and one line each. Optional link to a profile.", "Foto, nama, peran, dan satu kalimat. Tautan profil bersifat opsional."), layout: "cards" },
  ];

  const videosSecs = (): Sec[] => {
    const game = arch.id === "game";
    return [
      { title: "Hero", purpose: "Send people straight to the videos.", headline: game ? T("Watch it played", "Tonton permainannya") : T("All videos", "Semua video"), copy: game ? T("Trailers, tutorials and match replays in one place.", "Trailer, tutorial, dan rekaman pertandingan di satu tempat.") : T("Pick a series or start with the newest.", "Pilih serial atau mulai dari yang terbaru."), layout: "hero" },
      { title: game ? "Trailer" : "Latest video", purpose: game ? "Let a visitor see the game in motion before they play." : "Play without leaving the page.", headline: game ? T("The one-minute trailer", "Trailer satu menit") : T("Newest upload", "Unggahan terbaru"), copy: game ? T("An embedded player (loaded on click, with a thumbnail first) for the trailer or the clearest gameplay clip.", "Pemutar tersemat (dimuat saat diklik, thumbnail lebih dulu) untuk trailer atau klip gameplay yang paling jelas.") : T("An embedded player (loaded on click, with a thumbnail first) for the newest video.", "Pemutar tersemat (dimuat saat diklik, thumbnail lebih dulu) untuk video terbaru."), extra: game ? [`${EXAMPLE_TAG}: use the trailer or the best match recording once it exists.`] : undefined, layout: "showcase" },
      { title: game ? "Tutorials and replays" : "Series", purpose: game ? "Help new players learn by watching." : "Help new viewers choose where to start.", headline: game ? T("Learn by watching", "Belajar sambil menonton") : T("Browse by series", "Jelajahi per serial"), copy: game ? T("One card per tutorial or replay with a cover, a one-line description and a link.", "Satu kartu per tutorial atau rekaman dengan sampul, deskripsi satu baris, dan tautan.") : T("One card per series or playlist with a cover, a one-line description and a link to YouTube.", "Satu kartu per serial atau playlist dengan sampul, deskripsi satu baris, dan tautan ke YouTube."), extra: arch.id === "creator" ? lines("featured", "Series", 4) : undefined, layout: "grid" },
      { title: "Subscribe", purpose: "Turn a watch into a follow.", headline: T("Never miss the next one", "Jangan lewatkan yang berikutnya"), cta: T("Subscribe", "Subscribe"), layout: "cta" },
    ];
  };

  const eventsSecs = (): Sec[] => [
    { title: "Hero", purpose: "Show what is happening.", headline: T("Events", "Acara"), copy: T("What is coming up and what we did before.", "Apa yang akan datang dan apa yang telah kami lakukan."), layout: "hero" },
    { title: "Upcoming events", purpose: "Give a clear next step.", headline: T("The next gatherings", "Pertemuan berikutnya"), copy: T("Date, place, short description and a register button; sold-out and past states are marked.", "Tanggal, tempat, deskripsi singkat, dan tombol daftar; status penuh dan lewat diberi tanda."), cta: T("Register", "Daftar"), extra: arch.id === "community" ? lines("next", "Event", 3) : undefined, layout: "list" },
    { title: "Past events", purpose: "Show the community in action.", headline: T("Looking back", "Menengok ke belakang"), copy: T("Photos from earlier events.", "Foto dari acara sebelumnya."), extra: arch.id === "community" ? lines("past", "Past event", 4) : undefined, layout: "grid" },
  ];

  const howToPlaySecs = (): Sec[] => [
    { title: "Hero", purpose: "Tell a new visitor they can learn the game in a minute.", headline: T(`Learn ${name} in a minute`, `Pelajari ${name} dalam semenit`), copy: T("The basic rules in a few short steps, then straight into a match.", "Aturan dasarnya dalam beberapa langkah singkat, lalu langsung bermain."), cta: b.cta, extra: [linkNote(`Button “${b.cta}”`)], layout: "hero" },
    { title: "The rules", purpose: "Explain the game in three to five steps a first-time player can follow.", headline: T("How a match works", "Cara kerja satu pertandingan"), copy: T("One numbered step per rule, each with a small picture or looping clip.", "Satu langkah bernomor per aturan, masing-masing dengan gambar kecil atau klip berulang."), extra: lines("rules", "Step", 6), layout: "steps" },
    { title: "Watch a match", purpose: "Show one real match so the rules click.", headline: T("See a match in action", "Lihat pertandingan berjalan"), copy: T("A short gameplay clip (loaded on click) or an animated board that walks through one turn.", "Klip gameplay singkat (dimuat saat diklik) atau papan animasi yang menunjukkan satu giliran."), extra: [`${EXAMPLE_TAG}: use the best recording of a real match once it exists.`], layout: "showcase" },
    { title: "First-match tips", purpose: "Lower the fear of losing the first game.", headline: T("Your first match", "Pertandingan pertama Anda"), extra: [
      `Tip 1: “${T("Start with a hero that is easy to read, then try the others.", "Mulai dengan pahlawan yang mudah dipahami, lalu coba yang lain.")}” *(${EXAMPLE_TAG})*`,
      `Tip 2: “${T("Watch how the other side's heroes move before you commit.", "Perhatikan gerak pahlawan lawan sebelum Anda memutuskan.")}” *(${EXAMPLE_TAG})*`,
      `Tip 3: “${T("Lose a few matches. Every hero takes a couple of tries.", "Kalah beberapa kali itu wajar. Setiap pahlawan butuh beberapa kali percobaan.")}” *(${EXAMPLE_TAG})*`,
    ], layout: "cards" },
    { title: "Where to play", purpose: "End on the action, with the platform stated.", headline: T("Ready to play?", "Siap bermain?"), copy: `${one("platform").text}${real("platform") ? "" : ` (${EXAMPLE_TAG})`}`, cta: ctaClose, extra: [linkNote(`Button “${ctaClose}”`)], layout: "cta" },
  ];

  const charactersSecs = (): Sec[] => [
    { title: "Hero", purpose: "Introduce the cast.", headline: T("Meet the heroes", "Kenali para pahlawan"), copy: T("Every hero plays differently. Find the one that suits you.", "Setiap pahlawan bermain berbeda. Temukan yang cocok untuk Anda."), layout: "hero" },
    { title: "Hero cards", purpose: "One card per hero, with what makes it different.", headline: undefined, copy: T("Artwork, name, a one-line strength and a difficulty tag (easy, medium, hard). Open a card for the full moves.", "Gambar, nama, satu kalimat kekuatan, dan tanda tingkat kesulitan (mudah, sedang, sulit). Buka kartu untuk melihat semua gerakan."), extra: lines("heroes", "Hero", 8), layout: "cards" },
    { title: "Which hero suits you", purpose: "Help a first-time player choose.", headline: T("Not sure who to pick?", "Bingung memilih?"), copy: T("A short guide: if you like fast play, try the quick heroes; if you like planning, try the slow, strong ones.", "Panduan singkat: jika suka bermain cepat, coba pahlawan yang gesit; jika suka merencanakan, coba yang lambat tapi kuat."), extra: [`${EXAMPLE_TAG}: match the guide to the real heroes once they are listed.`], layout: "list" },
    { title: "Closing call to action", purpose: "Send the visitor into a match.", headline: T("Found your hero?", "Sudah menemukan pahlawan Anda?"), cta: ctaClose, layout: "cta" },
  ];

  const communitySecs = (): Sec[] => [
    { title: "Hero", purpose: "Welcome people to the players.", headline: T("Play with others", "Main bersama yang lain"), copy: T("Find other players, share your best matches and ask for tips.", "Temukan pemain lain, bagikan pertandingan terbaik, dan minta tips."), layout: "hero" },
    { title: "Where to join", purpose: "Give one clear place to join.", headline: T("Join the group", "Gabung ke grup"), copy: T("One button to the main community space and a line on what happens there.", "Satu tombol ke ruang komunitas utama dan satu kalimat tentang apa yang terjadi di sana."), cta: T("Join the community", "Gabung komunitas"), extra: [linkOrExample("community", "Button")], layout: "cta" },
    { title: "Player showcase", purpose: "Show that people really play.", headline: T("Matches worth watching", "Pertandingan yang layak ditonton"), copy: T("A grid of screenshots or clips sent in by players, shown only with their permission.", "Kotak tangkapan layar atau klip kiriman pemain, ditampilkan hanya dengan izin mereka."), layout: "grid" },
    { title: "Community rules", purpose: "Set the tone so newcomers feel safe.", headline: T("Keep it friendly", "Tetap ramah"), copy: T("Three short house rules: be kind, no cheating, no spoilers for others' matches.", "Tiga aturan singkat: bersikap baik, tidak curang, tidak membocorkan pertandingan orang lain."), extra: [`${EXAMPLE_TAG}: the owner confirms the real rules.`], layout: "text" },
  ];

  const updatesSecs = (): Sec[] => [
    { title: "Hero", purpose: "Show the game is alive.", headline: T("What is new", "Apa yang baru"), copy: T("News, new heroes and changes to the game.", "Kabar, pahlawan baru, dan perubahan pada game."), layout: "hero" },
    { title: "Latest posts", purpose: "List the newest updates.", headline: T("Latest updates", "Pembaruan terbaru"), copy: T("Cards with date, title and a two-line summary; newest first.", "Kartu dengan tanggal, judul, dan ringkasan dua baris; yang terbaru di atas."), extra: [`${EXAMPLE_TAG}: the first post can announce the site itself.`], layout: "grid" },
    ...(has("Newsletter signup") ? [{ title: "Newsletter", purpose: "Let players hear about updates.", headline: T("Get updates by email", "Dapatkan kabar lewat email"), cta: T("Subscribe", "Berlangganan"), layout: "cta" }] : []),
  ];

  const listingsSecs = (): Sec[] => [
    { title: "Hero", purpose: "Let a visitor start browsing at once.", headline: T("Find your next place", "Temukan tempat berikutnya"), copy: T("Homes and rentals you can see today, with clear prices and photos.", "Rumah dan sewaan yang bisa dilihat hari ini, dengan harga dan foto yang jelas."), layout: "hero" },
    { title: "Filters", purpose: "Narrow the list to what fits.", headline: T("Narrow it down", "Persempit pilihan"), copy: T("Area, type (house, apartment, land, shop), for sale or for rent, price range and bedrooms. Filters work on a phone and keep their state in the address.", "Area, jenis (rumah, apartemen, tanah, ruko), dijual atau disewakan, rentang harga, dan kamar tidur. Filter berfungsi di ponsel dan tersimpan di alamat halaman."), layout: "form" },
    { title: "Listing cards", purpose: "Show enough to decide whether to open a listing.", headline: undefined, copy: T("One card per property: main photo, price (per month for rentals), area, bedrooms, size and a status tag (available, reserved, sold). Sold listings stay visible but dimmed.", "Satu kartu per properti: foto utama, harga (per bulan untuk sewa), area, kamar tidur, luas, dan label status (tersedia, dipesan, terjual). Listing terjual tetap tampil tetapi diredupkan."), extra: lines("listings", "Listing", 6), layout: "grid" },
    { title: "Listing detail", purpose: "Answer every question a serious buyer has on one page.", headline: T("Everything about one property", "Semua tentang satu properti"), extra: [T("Photo gallery with a lightbox", "Galeri foto dengan lightbox"), T("Price, size, bedrooms, bathrooms, certificate and year", "Harga, luas, kamar tidur, kamar mandi, sertifikat, dan tahun"), T("Map with the area (not the exact door for privacy)", "Peta area (bukan pintu persis, demi privasi)"), T("Agent contact and a “Book a viewing” button that names the property", "Kontak agen dan tombol “Jadwalkan kunjungan” yang menyebut nama properti")].map((x) => `Block: ${x}`), layout: "text" },
    { title: "Closing call to action", purpose: "Catch visitors who did not find a match.", headline: T("Did not find it?", "Belum menemukan yang cocok?"), copy: T("Tell us what you are looking for and we will message you when it comes up.", "Ceritakan yang Anda cari dan kami kabari saat ada yang cocok."), cta: ctaClose, layout: "cta" },
  ];

  const donateSecs = (): Sec[] => [
    { title: "Hero", purpose: "Say what a gift does, in one sentence.", headline: T("Your gift, at work", "Donasi Anda, bekerja nyata"), copy: T("Choose an amount and see what it does. Every gift is acknowledged and every rupiah is reported.", "Pilih jumlah dan lihat dampaknya. Setiap donasi dikonfirmasi dan setiap rupiah dilaporkan."), cta: b.cta, layout: "hero" },
    { title: "Amounts", purpose: "Make giving a quick choice with a clear result for each amount.", headline: T("Choose an amount", "Pilih jumlah donasi"), copy: T("Three suggested amounts plus “another amount”, each with one line on what it pays for. A one-time or monthly switch.", "Tiga jumlah yang disarankan plus “jumlah lain”, masing-masing dengan satu kalimat tentang untuk apa dananya. Pilihan sekali atau bulanan."), extra: [`Amount 1: “Rp 50.000” — “${T("one meal for a family for a week", "makanan untuk satu keluarga selama seminggu")}” *(${EXAMPLE_TAG})*`, `Amount 2: “Rp 150.000” — “${T("school supplies for one child for a term", "perlengkapan sekolah untuk satu anak selama satu semester")}” *(${EXAMPLE_TAG})*`, `Amount 3: “Rp 500.000” — “${T("a health check for ten people", "pemeriksaan kesehatan untuk sepuluh orang")}” *(${EXAMPLE_TAG}: set the real figures)*`], layout: "pricing" },
    { title: "Ways to give", purpose: "Show every way to give and what happens next, so no one gives up halfway.", headline: T("How to give", "Cara berdonasi"), copy: T("Bank transfer (account name exactly as registered), QRIS and a payment link if used. After giving, a thank-you page says how the receipt is sent.", "Transfer bank (nama rekening persis seperti terdaftar), QRIS, dan tautan pembayaran bila ada. Setelah berdonasi, halaman terima kasih menjelaskan cara bukti donasi dikirim."), extra: [linkOrExample("link", "Button")], layout: "list" },
    { title: "Where it goes", purpose: "Answer the first donor question: where does my money go?", headline: T("Where your money goes", "Ke mana dana Anda pergi"), copy: T("A simple split (for example programmes, operations, reserve) with percentages, and a link to the latest report.", "Pembagian sederhana (misalnya program, operasional, cadangan) dengan persentase, dan tautan ke laporan terbaru."), extra: [`${EXAMPLE_TAG}: the owner supplies the real split and the report link.`], layout: "cards" },
    { title: "Volunteer instead", purpose: "Give a route to people who prefer time to money.", headline: T("Prefer to give time?", "Lebih suka menyumbang waktu?"), copy: real("volunteer") ? one("volunteer").text : `${one("volunteer").text} (${EXAMPLE_TAG})`, cta: T("Volunteer", "Jadi relawan"), layout: "cta" },
  ];

  const programsSecs = (): Sec[] => [
    { title: "Hero", purpose: "Show the work, not the organisation.", headline: T("What we do", "Yang kami kerjakan"), copy: T("Each programme in plain words: who it helps, what changes and how to take part.", "Setiap program dengan bahasa sederhana: siapa yang dibantu, apa yang berubah, dan cara terlibat."), layout: "hero" },
    { title: "Programme cards", purpose: "One block per programme with a goal and progress.", headline: undefined, copy: T("Each card: photo, name, who it helps, the goal and how far along it is, and a “Support this” button.", "Setiap kartu: foto, nama, siapa yang dibantu, target dan kemajuannya, serta tombol “Dukung program ini”."), extra: lines("programs", "Programme", 5), layout: "cards" },
    { title: "A story", purpose: "Make one person's change concrete (with their consent).", headline: T("One story", "Satu kisah"), copy: T("A short story with a photo, told in the person's own words, only with written consent.", "Kisah singkat dengan foto, dengan kata-kata orang itu sendiri, hanya dengan persetujuan tertulis."), extra: [`${EXAMPLE_TAG}: the owner chooses a real story.`], layout: "showcase" },
    { title: "Closing call to action", purpose: "Turn interest into support.", headline: T("Help it continue", "Bantu agar terus berjalan"), cta: ctaClose, layout: "cta" },
  ];

  const scheduleSecs = (): Sec[] => [
    { title: "Hero", purpose: "Say when and where in the first line.", headline: T("The programme", "Rangkaian acara"), copy: `${one("when").text}${real("when") ? "" : ` (${EXAMPLE_TAG})`}`, cta: b.cta, extra: [linkNote(`Button “${b.cta}”`)], layout: "hero" },
    { title: "Timetable", purpose: "Show what happens and when, grouped by day.", headline: T("Who, what and when", "Siapa, apa, dan kapan"), copy: T("One row per session: time, title, room and speaker. Day tabs; “Add to calendar” per session.", "Satu baris per sesi: waktu, judul, ruangan, dan pembicara. Tab per hari; “Tambahkan ke kalender” per sesi."), extra: lines("schedule", "Session", 8), layout: "list" },
    { title: "Venue and travel", purpose: "Remove the practical worries.", headline: T("Getting there", "Menuju lokasi"), copy: T("Address, map, public transport, parking and the nearest hotels.", "Alamat, peta, transportasi umum, parkir, dan hotel terdekat."), extra: [`${EXAMPLE_TAG}: the owner supplies the venue details.`], layout: "text" },
    { title: "Closing call to action", purpose: "Send people to the tickets.", headline: T("Be there", "Jangan lewatkan"), cta: ctaClose, layout: "cta" },
  ];

  const ticketsSecs = (): Sec[] => [
    { title: "Hero", purpose: "Make the choice and the deadline clear.", headline: T("Get your ticket", "Dapatkan tiket Anda"), copy: T("Pick a ticket type. Early prices end on a set date.", "Pilih jenis tiket. Harga awal berakhir pada tanggal tertentu."), layout: "hero" },
    { title: "Ticket types", purpose: "Let visitors compare ticket types at a glance.", headline: T("Choose a ticket", "Pilih tiket"), copy: T("One card per type: name, price, what is included, how many are left and a buy button. Sold-out types stay visible.", "Satu kartu per jenis: nama, harga, yang termasuk, sisa jumlah, dan tombol beli. Jenis yang habis tetap tampil."), extra: lines("price", "Ticket", 4), layout: "pricing" },
    { title: "Before you buy", purpose: "Answer the questions that stop a purchase.", headline: T("Good to know", "Perlu diketahui"), copy: T("Refund and transfer rules, age limits, what is not allowed inside and how the ticket reaches you.", "Aturan refund dan pengalihan, batas usia, hal yang tidak boleh dibawa, dan cara tiket sampai ke Anda."), extra: [`${EXAMPLE_TAG}: the owner confirms the real rules.`], layout: "faq" },
    { title: "Closing call to action", purpose: "Offer the main action once more.", headline: T("Ready?", "Siap?"), cta: ctaClose, layout: "cta" },
  ];

  // Any page the writer has no special layout for: a clear, honest outline rather than a wrong one.
  const customSecs = (p: string): Sec[] => [
    { title: "Hero", purpose: `Introduce the ${p} page.`, headline: p, copy: T(`A short line on what ${p} is about.`, `Satu kalimat tentang isi halaman ${p}.`), layout: "hero" },
    { title: "Content", purpose: `The owner decides what ${p} holds.`, headline: p, extra: [`${EXAMPLE_TAG}: the owner defines this page; keep it to one idea and one button.`], layout: "text" },
    { title: "Closing call to action", purpose: "Send visitors on to the main action.", headline: T("Ready?", "Siap?"), cta: ctaClose, layout: "cta" },
  ];

  const BUILD: Record<string, () => Sec[]> = {
    "How to play": howToPlaySecs, Characters: charactersSecs, Community: communitySecs, Updates: updatesSecs,
    Home: homeSecs, About: aboutSecs, Services: servicesSecs, Products: productsSecs, Portfolio: portfolioSecs, Pricing: pricingSecs,
    Blog: blogSecs, Contact: contactSecs, FAQ: faqSecs, Careers: careersSecs, Menu: menuSecs, Gallery: gallerySecs, Team: teamSecs,
    Videos: videosSecs, Events: eventsSecs,
    Listings: listingsSecs, Donate: donateSecs, Programs: programsSecs, Schedule: scheduleSecs, Tickets: ticketsSecs,
  };

  const homeTitle = `${name} | ${business || (arch.id === "general" ? T("Official website", "Situs resmi") : L_(arch.label))}`;
  // A fact with no page of its own gets a block on the best page that exists (see depth.ts).
  const placedOn = (page: string): { sec: Sec; replaces?: string[] }[] => {
    const table = { ...(b.secondary ? PLACE[b.secondary.id] ?? {} : {}), ...(PLACE[arch.id] ?? {}) };
    const out: { sec: Sec; replaces?: string[] }[] = [];
    for (const [key, pl] of Object.entries(table)) {
      if (!S[key]) continue;
      if (pl.unless?.some((u) => pages.includes(u))) continue;
      const target = pl.pages.find((pg) => pages.includes(pg)) ?? "Home";
      if (target !== page) continue;
      const st = S[key];
      const listy = Boolean(st.need.list);
      const r = items(key);
      out.push({
        replaces: pl.replaces,
        sec: {
          title: pl.title,
          purpose: pl.purpose,
          headline: L_(pl.headline),
          copy: listy ? undefined : `${r.list.join("; ").replace(/\s*\n\s*/g, "; ")}${r.real ? "" : ` *(${EXAMPLE_TAG})*`}`,
          extra: listy ? lines(key, pl.label, pl.max ?? 6) : undefined,
          layout: pl.layout,
        },
      });
    }
    return out;
  };
  const withPlaced = (page: string, secs: Sec[]): Sec[] => {
    const add = placedOn(page);
    if (!add.length) return secs;
    // A block that replaces the page's generic one on the same subject takes its place; the rest go before the closing block.
    const base = [...secs];
    const append: Sec[] = [];
    for (const a of add) {
      const at = a.replaces ? base.findIndex((x) => a.replaces!.includes(x.title)) : -1;
      if (at >= 0) base[at] = a.sec;
      else append.push(a.sec);
    }
    if (!append.length) return base;
    const last = base[base.length - 1];
    return last && last.layout === "cta" ? [...base.slice(0, -1), ...append, last] : [...base, ...append];
  };
  const slugOf = (p: string, i: number) => p.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || `page-${i + 1}`;
  const built: PagePlan[] = pages.map((p, i) => {
    const standard = withPlaced(p, (BUILD[p] ?? (() => customSecs(p)))());
    const planned = bp?.pages.find((x) => norm(x.name) === norm(p))?.sections ?? [];
    const sections = shapeSections(standard, planned, { name, cta: b.cta, ctaClose });
    return {
      page: p,
      path: PATHS[p] ?? `/${slugOf(p, i)}`,
      label: nav(p),
      seoTitle: p === "Home" ? homeTitle : `${nav(p)} | ${name}`,
      seoDesc: p === "Home" ? seoDescFor(T(`Learn more and ${lower1(b.cta)}.`, `Pelajari lebih lanjut dan ${lower1(b.cta)}.`)) : `${(sections[0]?.copy ?? sections[0]?.headline ?? "").slice(0, 150)}`,
      sections,
    };
  });
  const onePage = (bp?.format ?? input.format) === "one-page";
  const shaped = onePage ? foldIntoOnePage(built) : built;
  // A revision keeps the text it already has; then nothing the owner told us may be missing.
  const plans = keepFacts(previous ? carryPrevious(shaped, previous.pages) : shaped, [...b.states, ...b.cross]);

  // One page has no other pages to link to: the header scrolls to its sections instead.
  const anchors = onePage ? (plans[0]?.sections ?? []).filter((s) => NAV[s.title] && s.title !== "Home").map((s) => L_(NAV[s.title]!)).slice(0, 5) : [];
  const navLabels = onePage ? (anchors.length >= 2 ? anchors : []) : plans.map((p) => p.label);
  const navText = onePage
    ? navLabels.length
      ? `${T("navigation that scrolls to", "navigasi yang menggulir ke")}: ${navLabels.map((l) => `“${l}”`).join(", ")}`
      : T("a few short links that scroll to the main sections", "beberapa tautan singkat yang menggulir ke bagian utama")
    : `${T("navigation", "navigasi")}: ${navLabels.map((l) => `“${l}”`).join(", ")}`;
  const social = has("Social media links");
  const shared = {
    header: `${T("Wordmark", "Wordmark")} “${name}” (${T("links to Home", "tertaut ke Beranda")}); ${navText}; ${T("button", "tombol")} “${b.cta}”.`,
    footer: `“${name}”; ${T("the same navigation", "navigasi yang sama")}; ${T("contact details and social links the owner provides", "detail kontak dan tautan sosial dari pemilik")}; ${T("small print", "teks kecil")}: “© ${new Date().getFullYear()} ${name}”.`,
  };

  // ---------- section 2: goals ----------
  const goalRows: { goal: string; target: string; why: string; how: string }[] = [
    {
      goal: `${b.cta} — main action`,
      target: "8% of visitors use the main button within 90 days",
      why: "The page has one clear action, shown twice. At 1,000 visits a month, 8% is 80 actions: enough to see a pattern. It is a starting target, so replace it with your real figure after 30 days.",
      how: "Click events on the main button ÷ unique visitors",
    },
    ...(KIND_GOAL[arch.id] ? [KIND_GOAL[arch.id]!] : []),
    ...(hasPage("Contact") || has("Contact form") || has("WhatsApp chat button") || has("Booking / appointments") ? [{
      goal: "Enquiries",
      target: "3% of visitors send a message or tap a contact link within 90 days",
      why: "Enquiries are rarer than clicks. 3% of 1,000 visits is 30 messages a month, a volume a small team can answer personally.",
      how: "Form submissions + contact-link taps ÷ unique visitors",
    }] : [{
      goal: "Return visits",
      target: "15% of visitors come back within 30 days",
      why: "A site only builds a relationship if people return. 15% of 1,000 visitors is 150 people who chose to come back, a sign the content is worth a second look.",
      how: "Returning-visitor share in your analytics tool",
    }]),
    {
      goal: "Speed on phones",
      target: "Largest Contentful Paint of 2.5 s or less for 75% of mobile visits",
      why: "2.5 s is the 'good' threshold in Google's Core Web Vitals, and most visitors arrive on a phone.",
      how: "PageSpeed Insights field data or the host's web-vitals report",
    },
    {
      goal: "Attention",
      target: "At least 40% of visitors scroll past the first screen",
      why: "If fewer people scroll, the headline or image is not holding attention and the hero needs to change first, before anything else.",
      how: "Scroll-depth event at 50% of the page height",
    },
  ];
  const goals = `| Goal | Target | Why this number | How to measure |\n|---|---|---|---|\n${goalRows
    .map((r) => `| ${r.goal} | ${r.target} | ${r.why} | ${r.how} |`)
    .join("\n")}`;

  // ---------- section 3: personas ----------
  const personaPage = (["game", "food", "nonprofit", "events", "realestate", "community"].includes(arch.id) ? SPECIAL_PAGE[arch.id] : arch.id === "shop" ? (hasPage("FAQ") ? "FAQ" : "Products") : "About") ?? "About";
  const personaTarget = hasPage(personaPage) ? personaPage : hasPage("About") ? "About" : pages[Math.min(1, pages.length - 1)];
  const personas = [
    {
      who: `**The main visitor** — ${b.audience}.`,
      steps: [
        `Arrives from ${pick(nouns.source, "en")}.`,
        "Reads the headline and understands in five seconds what this is.",
        `Looks at “${L_(home.special.title)}”.`,
        `Presses “${b.cta}”.`,
      ],
    },
    {
      who: `**The careful first-timer** — ${pick(nouns.second, "en")}.`,
      steps: [
        "Opens the home page and scans the three reasons to stay.",
        `Goes on to “${nav(personaTarget)}” to ${pick(nouns.secondAct, "en")}.`,
        "Comes back to the home page.",
        `Presses “${ctaClose}”.`,
      ],
    },
    ...(hasPage("Contact")
      ? [{
          who: `**Someone with a question** — wants a direct answer before deciding.`,
          steps: [
            "Opens the contact page from the header.",
            `Picks the quickest route: ${has("WhatsApp chat button") ? "WhatsApp" : "the form"}.`,
            "Sees a clear confirmation.",
            "Gets a reply and continues.",
          ],
        }]
      : []),
  ];

  // ---------- section 4: sitemap ----------
  const sitemap = plans
    .map((p) => `- **${p.page}** (\`${p.path}\`${lang === "id" ? `, menu label “${p.label}”` : ""}) — ${onePage ? "one scrolling page: " : ""}${p.sections.slice(0, onePage ? 12 : 3).map((s) => s.title.toLowerCase()).join(", ")}.`)
    .join("\n");

  const adjustNote = b.plan.adjustments.length
    ? `\n**Fitted to a ${pick(arch.label, "en").toLowerCase()}.** The page and feature choices were checked against what this kind of site needs. ${b.plan.adjustments
        .map((a) =>
          a.kind === "add"
            ? `The “${a.item}” page was added because ${a.why}.`
            : `${a.kind === "page" ? `The “${a.item}” page` : `“${a.item}”`} was left out because ${a.why}${a.swappedFor ? `, and “${a.swappedFor}” takes its place` : ""}.`,
        )
        .join(" ")} If you do need one of them, say so in section 11 and it goes back in.\n`
    : "";

  // ---------- section 5: pages ----------
  const renderSec = (s: Sec, i: number) =>
    [
      `${i + 1}. **${s.title}**`,
      `   - **Purpose:** ${s.purpose}`,
      s.headline ? `   - **Headline:** “${s.headline}”` : "",
      s.copy ? `   - **Copy:** “${s.copy}”` : "",
      s.cta ? `   - **Button:** “${s.cta}”` : "",
      ...(s.extra ?? []).map((e) => `   - ${e}`),
      s.look ? `   - **Layout:** ${s.look}` : `   - **Template layout:** ${layout(s.layout)}`,
    ]
      .filter(Boolean)
      .join("\n");
  const pagesMdFor = (ps: PagePlan[]) =>
    ps.map((p) => `### ${p.page} (\`${p.path}\`)\n\n${p.sections.map(renderSec).join("\n\n")}`).join("\n\n");

  // ---------- section 6: features ----------
  const FEATURE_SPEC: Record<string, string[]> = {
    "Contact form": ["The form asks only for the fields its page section lists; a name and one way to reply are required and checked again on the server.", "Shows a loading state, blocks double submits and shows a clear success or error message.", "Messages reach the owner's email or a form service; a honeypot field and rate limiting stop spam; nothing sensitive is logged to analytics."],
    "Booking / appointments": ["Visitors say which service, date and time they want and the owner confirms; opening hours and free slots are never invented.", "A confirmation message is shown and sent by email or WhatsApp.", "The owner can see and cancel bookings (or an embedded booking service handles this)."],
    "Online shop": ["Product catalogue with variants, a cart and checkout through a local payment gateway.", "Order confirmation by email and an order number the customer can quote.", "Stock count per product, with a sold-out state instead of a dead link."],
    "Blog / news": ["Posts are written in Markdown or a simple CMS, with title, date, cover and excerpt.", "Each post has its own title and description for search and sharing.", "List page paginates or loads more after twelve posts."],
    "Portfolio / gallery": ["A grid of images with consistent crops and a lightbox that works by keyboard.", "Images are lazy-loaded and sized to avoid layout shift.", "Each item can link to a detail page."],
    "Pricing table": ["Plan cards with a highlighted recommended plan and a clear price period.", "Every plan has its own button.", "Prices are editable in one place, not scattered through the code."],
    "Newsletter signup": ["One email field with a consent line; double opt-in if the provider supports it.", "Subscribers are sent to a mailing-list provider; no list is kept in the page code.", "Success and error states are announced to screen readers."],
    "User accounts / login": ["Sign in with email or Google; sessions expire sensibly.", "A profile page and protected pages for members.", "Password reset or magic link if email sign-in is used."],
    "Multi-language": ["A visible language switcher that remembers the choice.", "Every page and its metadata exist in each language with matching URLs.", "The default language follows the browser, with a manual override."],
    "WhatsApp chat button": ["A floating button on every page that opens WhatsApp with a pre-filled message.", "The number is stored once in a setting, in international format.", "The button never covers important controls on small screens."],
    "Maps / locations": ["An embedded map with the address, loaded on interaction to save weight.", "A 'Get directions' link that opens the visitor's map app.", "Address and opening hours also appear as text, not only in the map."],
    "Testimonials / reviews": ["Quote cards with first name and, if allowed, a photo.", "The block is hidden until at least three real quotes exist.", "Each quote is stored with the date and the permission to show it."],
    "Video / YouTube embed": ["The newest video is embedded with a thumbnail first and loaded on click (no heavy player on page load).", "Embeds use the privacy-friendly domain and have a text link below.", "The channel or video URL is one setting the owner can change."],
    "Social media links": ["Icons with text labels link to each profile and open in a new tab.", "Links appear in the footer and on the contact page.", "Only accounts the owner supplies are shown."],
    "App download links": ["Store badges link to the right store by device.", "Links come from settings, not hard-coded.", "A QR code is shown on desktop only."],
    Donations: ["Suggested amounts plus a free amount, a one-time or monthly choice, and a plain statement of what each amount does.", "Payment goes through a payment provider, a bank-transfer instruction or QRIS; the site never stores card details.", "A thank-you page and an emailed receipt after each gift; the owner can export donations as a list."],
    "Event registration / tickets": ["Ticket types with price, what is included, remaining count and a sold-out state.", "Checkout by a ticketing service or a payment gateway; each buyer gets a confirmation with a ticket or QR code by email.", "A refund and transfer rule is visible before payment; the owner can export the attendee list."],
    "Property listings": ["Each listing has photos, price (per month for rentals), area, size, bedrooms and a status of available, reserved or sold.", "Filters for area, type and price work on a phone and keep their state in the address.", "A message button on every listing names the property; the owner can change a status in one place."],
    Search: ["A search field that filters by name and category as the visitor types.", "A clear 'no results' state with suggestions.", "Search works without a page reload and by keyboard."],
  };
  const globalFeatures = [
    { n: "Global navigation", ac: [onePage ? "The header stays usable while scrolling and its links jump to their section." : `The wordmark links to Home; ${navLabels.join(", ")} are reachable from every page.`, "The current page is marked visibly and with aria-current.", "On narrow screens the menu collapses into a button that works by keyboard."] },
    { n: `Main action: “${b.cta}”`, ac: ["The button appears in the header, in the hero and in the closing block, as a solid button with the same label.", link ? `It opens ${link}, stored once as a setting.` : `It opens a link stored once as a setting (${EXAMPLE_TAG}: https://example.com).`, "Every use is tracked as one named event."] },
    { n: "Responsive layout", ac: ["No horizontal scrolling at 320 px wide.", "Multi-column blocks stack into one column on phones; tap targets are at least 44 × 44 px.", "Text scales with the viewport without breaking the layout."] },
  ];
  // A feature the owner named themselves still gets criteria that can be tested.
  const criteria = (f: string): string[] =>
    FEATURE_SPEC[f] ?? [`“${f}” works from start to finish as described, on phones and desktop.`, "It has clear loading, empty, success and error states.", "It works by keyboard and is labelled for screen readers; anything it saves is checked on the server."];
  const featuresMd = [...globalFeatures.map((f) => ({ n: f.n, ac: f.ac })), ...input.features.map((f) => ({ n: f, ac: criteria(f) }))]
    .map((f, i) => `${i + 1}. **${f.n}**\n   - Acceptance criteria:\n${bullet(f.ac, "     ")}`)
    .join("\n");

  // ---------- section 7: design ----------
  const p = b.palette;
  const tk = p.tokens;
  const tokenRows: [string, string, string][] = [
    ["--color-ink", tk.ink, "Headings and body text"],
    ["--color-bg", tk.bg, "Page background"],
    ["--color-surface", tk.surface, "Cards and form fields"],
    ["--color-muted", tk.muted, "Secondary text and captions"],
    ["--color-border", tk.border, "Dividers and field borders"],
    ["--color-accent", tk.accent, `Buttons and highlights (button label: ${p.onAccent})`],
    ["--color-accent-text", p.accentText, "Links and small accent text"],
    ["--color-accent-2", tk.accent2, "Secondary highlights, tags and illustrations"],
  ];
  const tokensMd = `| Token | Hex | Use |\n|---|---|---|\n${tokenRows.map(([k, h, u]) => `| \`${k}\` | \`${h}\` | ${u} |`).join("\n")}`;
  const checksMd = p.checks.map((c) => `${c.label}: ${round1(c.ratio)}:1 ${c.pass ? "✓" : "(below target, adjust before launch)"}`).join("; ");
  const style = t.style || "Modern";
  const likeTemplate = p.mode === "template";
  const borrowedFonts = Boolean(ref?.heading && p.heading === ref.heading);
  const fontNote = p.headingKind === "serif" ? "a serif for headlines gives warmth and authority" : p.headingKind === "display" ? "a rounded display face gives personality" : "a clean sans keeps it modern and readable";

  const altsMd = p.alternatives.length
    ? `\n- **Alternative palettes** (equally readable, in case the main one is not quite right; swap all of an option's tokens together):\n\n| Option | Background | Text | Accent | Secondary | Fonts |\n|---|---|---|---|---|---|\n${p.alternatives
        .map((a) => `| **${a.name}**: ${a.why} | \`${a.tokens.bg}\` | \`${a.tokens.ink}\` | \`${a.tokens.accent}\` (label ${a.onAccent}) | \`${a.tokens.accent2}\` | ${a.heading} + ${a.body} |`)
        .join("\n")}\n`
    : "";

  const designMd = `**Design translation.** The finished site should look like the reference (“${t.title}”, ${style.toLowerCase()} style): its header, hero composition, layout rhythm, grid, type scale, picture placement and motion${likeTemplate ? ", colours included" : ""}. ${likeTemplate ? "" : "Only the colours change, to follow your choice or your subject. "}Every brand name, line of copy and picture from the reference is replaced with yours (${or(input.tone, "no tone given")}).

- **Mood:** ${p.moodName}. ${p.why}
- **Colour tokens**${p.mode === "owner" ? " (built from the owner's colours)" : likeTemplate ? " (the template's palette)" : p.picked ? " (the palette you picked)" : " (suggested for the subject)"}:

${tokensMd}

- **Contrast:** ${checksMd}.${altsMd}
- **Typography:** **${p.heading}** for headings and **${p.body}** for body text and controls, ${borrowedFonts ? "the reference's typefaces or the closest free Google Fonts" : `both free on Google Fonts (${fontNote})`}. Headline size, weight and letter spacing follow the reference; body 16–18 px with a 1.6 line height.
- **Spacing and shape:** follow the reference for container width, corner radius, borders, shadows and section rhythm; at least 16 px side padding on phones.
- **Imagery:** pictures sit where the reference puts them, at its sizes and crops. Photos worth supplying: ${nouns.imagery} Add descriptive alt text; mark decorative images as decorative.
- **Motion:** the reference's motion, kept smooth (150–250 ms unless it says otherwise); honour \`prefers-reduced-motion: reduce\` by removing non-essential movement.
- **Responsive rules:** Mobile first. Stack columns on phones, keep the main button reachable without scrolling, keep text off the screen edge, and test at 320, 375, 768 and 1280 px.`;

  // ---------- section 8: content checklist ----------
  const need: string[] = [];
  const supplied = input.content ? `You said you already have: ${input.content}.` : "";
  if (has("Contact form")) need.push("The email address that should receive messages.");
  if (has("WhatsApp chat button")) need.push("WhatsApp number in international format (for example +62…), and the opening message.");
  if (has("Maps / locations") && !S.address && !S.visit && !S.where) need.push("Full address, opening hours and a Google Maps link.");
  if (has("Online shop")) need.push("Product list with photos, variants, prices, stock, weight and delivery options; the payment methods you accept.");
  if (has("Booking / appointments")) need.push("Services with durations, available days and hours, and how far ahead people can book.");
  if (has("Video / YouTube embed") && arch.id !== "creator") need.push("The channel or video URL to embed.");
  if (social) need.push("Links to your social profiles.");
  if (has("Testimonials / reviews")) need.push("At least three real quotes, each with the person's permission.");
  if (has("Newsletter signup")) need.push("The mailing-list tool you use (or choose one) and the consent wording.");
  if (has("Pricing table")) need.push("Plan names, prices and what each plan includes.");
  for (const x of ALSO_NEED[arch.id] ?? []) need.push(x);
  if (b.secondary) for (const x of (ALSO_NEED[b.secondary.id] ?? []).slice(0, 1)) need.push(`For the ${pick(b.secondary.label, "en").toLowerCase()} side: ${lower1(x)}`);
  need.push("Anything the site must not say (legal, medical or other claims).");

  const gotIt = b.states.filter((x) => x.have);
  const stillNeeded = b.states.filter((x) => !x.have);
  const stateMd = `**Brief strength: ${b.ready.score}/100 (${pick(GRADE_LABEL[b.ready.grade], "en").toLowerCase()}).** ${
    stillNeeded.length
      ? `The facts below are still missing. Until you send them, this Spec uses a sample in their place, marked *(${EXAMPLE_TAG})*, so every page already works.`
      : "Every fact this kind of site needs is covered."
  }

${[
    ...gotIt.map((x) => `- ✓ **${pick(labelOf(arch.id, x.need), "en")}** — got it${x.value ? `: “${x.value.replace(/\s*\n\s*/g, " / ").slice(0, 140)}”` : " (covered in your description)"}.`),
    ...stillNeeded.map((x) => `- ○ **${pick(labelOf(arch.id, x.need), "en")}** — ${pick(x.need.ask, "en")} *Sample used meanwhile:* “${exampleOf(x.need, lang).replace(/\n/g, " / ").slice(0, 160)}”`),
  ].join("\n")}`;
  const crossMd = b.secondary && b.cross.length
    ? `\n\n**Because this site also covers ${pick(b.secondary.label, "en").toLowerCase()}:**\n\n${b.cross
        .map((x) => `- ${x.have ? "✓" : "○"} **${pick(labelOf(b.secondary!.id, x.need), "en")}** — ${x.have ? `got it${x.value ? `: “${x.value.replace(/\s*\n\s*/g, " / ").slice(0, 140)}”` : ""}` : `${pick(x.need.ask, "en")} *Sample used meanwhile:* “${exampleOf(x.need, lang).replace(/\n/g, " / ").slice(0, 160)}”`}.`)
        .join("\n")}`
    : "";
  const contentMd = `${supplied ? `${supplied}\n\n` : ""}${stateMd}${crossMd}\n\n**Also needed, depending on the features you chose:**\n\n${bullet(need)}`;

  // ---------- section 9: technical ----------
  const techMd = `- **Stack:** Next.js with TypeScript and Tailwind CSS, static pages where possible. Content lives in one easy-to-edit file or folder. Works on any modern host (for example Cloudflare, Vercel or Netlify).
- **Integrations:** ${[
    has("Contact form") ? "form endpoint or form service with spam protection" : "",
    has("Online shop") ? "a payment gateway for your country" : "",
    has("Booking / appointments") ? "a booking tool or a small bookings table" : "",
    has("Newsletter signup") ? "a mailing-list provider" : "",
    has("Maps / locations") ? "an embedded map" : "",
    has("Video / YouTube embed") ? "YouTube embeds (privacy mode)" : "",
    has("User accounts / login") ? "an auth provider" : "",
  ].filter(Boolean).join("; ") || "none beyond hosting"}. Keep secret keys on the server only.
- **SEO:** Unique title and description per page.
${plans.map((pp) => `  - ${pp.page}: title “${pp.seoTitle}”; description “${pp.seoDesc}”`).join("\n")}
  Add canonical URLs, Open Graph and Twitter cards, a sitemap.xml and a favicon from the owner's logo.${lang === "id" ? " Set <html lang=\"id\">." : ""}
- **Accessibility:** Semantic landmarks and one h1 per page; visible focus; keyboard-operable menu and forms; labels tied to fields; errors announced; contrast as in section 7; alt text for meaningful images.
- **Performance:** Optimise and lazy-load images below the fold, reserve image dimensions, subset fonts with \`font-display: swap\`, ship little JavaScript, and aim for the goals in section 2 (LCP ≤ 2.5 s on mobile).
${(TECH[arch.id] ?? []).concat(b.secondary ? (TECH[b.secondary.id] ?? []).slice(0, 1) : []).map((x) => `- **${pick(arch.label, "en")}:** ${x}`).join("\n")}${(TECH[arch.id] ?? []).length ? "\n" : ""}- **Analytics:** A privacy-friendly tool. Events: page view, “${b.cta}” click (by position: header, hero, closing), contact-link taps, form start, form success, form error, scroll depth 50%. Never record what visitors type.`;

  // ---------- section 10: launch ----------
  const launchMd = `1. **Gather content and assets** (owner): everything in section 8; decide the answers to section 11.
2. **Design** (designer or AI builder): the home page first, then the other pages, with the tokens above.
3. **Build** (developer or AI builder): pages, shared header and footer, the features in section 6, metadata.
4. **Quality check** (both): phones and desktop, keyboard only, forms end to end, broken links, speed, reduced motion.
5. **Owner review:** read all copy aloud, confirm every claim is true, confirm prices and contact details.
6. **Launch and measure:** publish, confirm analytics events fire, then review the goals in section 2 at day 30 and day 90.`;

  // ---------- section 11: suggestions and questions ----------
  const sugMd = `**Suggested additions** (not in the pages above unless noted; accept or drop each one):

${bullet(b.ideas.map((i) => `**Suggested:** ${i}.`))}

**Open questions.** ${b.thin ? "The answers were short, so these will sharpen the Spec most." : "These would sharpen the Spec further."} Where the Spec had to assume something, it says what:

${b.questions.map((q, i) => `${i + 1}. ${q.q}\n   - *Assumed here:* ${q.assumed}`).join("\n")}`;

  // ---------- overview ----------
  const goalPhrase = input.goal ? lower1(input.goal) : lower1(pick(arch.goals[0], "en"));
  const overview = `${name} is ${[8, 11, 18].includes(plans.length) ? "an" : "a"} ${onePage ? "one" : plans.length}-page ${pick(arch.label, "en").toLowerCase()} website. The main thing a visitor should be able to do: ${goalPhrase}.

- **In the owner's words:** ${input.description.replace(/\s+/g, " ").trim()}
- **Audience:** ${b.audience}${input.audience ? "" : " (suggested; confirm with the owner)"}
- **Primary action:** ${b.cta}${input.goal ? (input.goal.trim().toLowerCase() === b.cta.toLowerCase() ? "" : ` — ${input.goal}`) : " (suggested; no main action was given)"}
- **Positioning in one line:** the ${pick(arch.label, "en").toLowerCase()} site for “${b.audience}”, built around one action: “${b.cta}”.
${b.secondary ? `- **Mixed site:** mainly a ${pick(arch.label, "en").toLowerCase()}, with a clear ${pick(b.secondary.label, "en").toLowerCase()} side. The sitemap keeps the pages both sides need, and section 8 asks for the facts of both.\n` : ""}- **Design reference:** “${t.title}” (${t.siteType ?? t.category}, ${style.toLowerCase()} style).
- **Voice:** ${or(input.tone, "clear and friendly")}. **Site language:** ${input.language}${b.bilingual ? " (every string needs both versions)" : ""}.
- **How complete the brief was:** ${b.ready.score}/100 (${pick(GRADE_LABEL[b.ready.grade], "en").toLowerCase()}).${b.ready.missing.length ? ` Biggest gaps: ${b.ready.missing.slice(0, 3).map((m) => lower1(pick(labelOf(arch.id, m.need), "en"))).join(", ")}. Samples marked *(${EXAMPLE_TAG})* fill them until you reply.` : ""}`;

  // ---------- build prompt ----------
  // Notes to the owner ("**Suggested:** ...") belong in the Spec, never in the text a builder renders as the page.
  const noNotes = (v: string) => v.replace(/\s*\*\*Suggested:\*\*[\s\S]*$/, "").trim();
  const extrasFor = (s: Sec) =>
    (s.extra ?? [])
      .filter((e) => !/^\*\*[^*]+\*\*\s*:?\s*[“"]?\s*\*\*Suggested:\*\*/.test(e) && !/^\*\*Suggested:\*\*/.test(e))
      .map((e) => noNotes(e).replace(/\*\*/g, "").replace(/ \*\((.*?)\)\*/g, " ($1)"));
  const buildPagesFor = (ps: PagePlan[]) => ps
    .map((pp) => {
      const secs = pp.sections
        .map((s, i) => {
          const rows = [
            s.headline && noNotes(s.headline) ? `Headline: “${noNotes(s.headline)}”` : "",
            s.copy && noNotes(s.copy) ? `Text: “${noNotes(s.copy)}”` : "",
            s.cta ? `Button: “${s.cta}”` : "",
            ...extrasFor(s),
            `Layout: ${noNotes(s.look || GENERIC[s.layout] || s.layout)}`,
          ].filter(Boolean);
          return `${i + 1}. ${s.title}\n${rows.map((r) => `   ${r}`).join("\n")}`;
        })
        .join("\n");
      return `PAGE ${pp.page} (${pp.path}) — title “${pp.seoTitle}”\n${secs}`;
    })
    .join("\n\n");

  const digest = designDigest(t.prompt, t.title) || `${t.style || "Modern"} style${t.sectionTypes.length ? `; sections seen: ${t.sectionTypes.join(", ")}` : ""}.`;
  const builder = BUILDERS.find((x) => x.id === input.builder) ?? BUILDERS[0];
  const cleanArt = (art?: string) => (art ? art.replace(/```+/g, "").trim() : "");
  const sampleTag = lang === "id" ? "contoh" : "sample";
  const referenceLook = `${t.screenshot ? `Screenshot of the reference: ${t.screenshot}\nIf you can open images, look at it first and match its composition, proportions and colour balance. Ignore any cookie banner in it.\n` : ""}The notes below describe the reference website, which belongs to another business. Reproduce its header, hero composition, layout, type scale, picture placement and motion as closely as you can, with this business's words and pictures. Use the look only: never its name, logo, copy or photos, and leave out cookie banners and video players. Where the notes disagree with the colours and fonts above, the ones above win.

${digest}`;

  const buildPromptFor = (ps: PagePlan[], art?: string) => `Build a polished, responsive ${onePage ? "one-page" : `${ps.length}-page`} website for “${name}”.
What the business does, in the owner's own rough notes (understand them; never paste them on the page): “${input.description.replace(/\s+/g, " ").trim()}”
Audience: ${b.audience}. Main action: “${b.cta}”. Voice: ${or(input.tone, "clear and friendly")}. All visitor-facing copy is in ${input.language}${b.bilingual ? " with a language switcher; provide both versions" : ""}.
${builder.note}
Do not invent facts: no made-up reviews, numbers, prices, addresses, awards, biographies or promises. Where a line says "${EXAMPLE_TAG}", build it as real-looking sample content that the owner can edit in one place, without printing those words, and leave a code comment saying it is a sample. A sample phone number, email address or street address also carries a small “(${sampleTag})” tag on the page and is not a link.

DESIGN SYSTEM
Colours: ink ${tk.ink}; background ${tk.bg}; surface ${tk.surface}; muted text ${tk.muted}; border ${tk.border}; accent ${tk.accent} (button label ${p.onAccent}); accent for links ${p.accentText}; secondary accent ${tk.accent2}.
Fonts: ${p.heading} for headings, ${p.body} for body (Google Fonts, with system fallbacks).
Container width, corner radius, borders, header height, headline size, section spacing and motion: as REFERENCE LOOK describes; where it says nothing, a 1200 px container, an 8 px spacing scale, small radius, no shadows and 150–250 ms transitions. Respect prefers-reduced-motion.

REFERENCE LOOK — the site must look like this
${referenceLook}
${art ? `\nART DIRECTION\n${cleanArt(art)}\n` : ""}
PICTURES
The site must look finished. Put pictures where the reference puts them, at its sizes and crops. Use the owner's photos if they are supplied; otherwise use freely licensed photographs that fit each section, saved into the project and listed in one content file so they can be swapped. If you cannot fetch images, draw original full-size artwork in SVG or CSS. Never show grey placeholder boxes, photo numbers or captions about a missing picture.

DO NOT
${NO_AI_TELLS}
In the lists below, “·” separates items and “—” separates an item's name from its description: lay them out as separate elements and do not print those characters.

SHARED PARTS
Header: ${shared.header}
Footer: ${shared.footer}

${buildPagesFor(ps)}

FEATURES
${[...globalFeatures.map((f) => `- ${f.n}: ${f.ac[0]}`), ...input.features.map((f) => `- ${f}: ${criteria(f)[0]}`)].join("\n")}

QUALITY
Mobile first and no horizontal scroll at 320 px. Semantic HTML, one h1 per page, visible focus, labelled form fields with accessible errors, alt text, AA contrast. Lazy-load images below the fold and reserve their size. Unique title and meta description per page, canonical URLs, Open Graph tags, sitemap and favicon. Privacy-friendly analytics for the main button, contact taps and form events; never record what visitors type. With Tailwind CSS v4, keep your own element resets (h1–h6, p, a) inside @layer base: outside a layer they silently override the spacing and colour utilities.
${input.content ? `\nThe owner already has: ${input.content}\n` : ""}${input.extra ? `\nAlso: ${input.extra}\n` : ""}
HOW TO WORK
Set up the design tokens, fonts, header and footer first. Then build ${onePage ? "the sections from top to bottom" : "one page at a time, in the order above"}, keeping every section in order with its copy word for word. Before you finish, look at every page at 360 px and 1280 px wide: compare the header, hero and section rhythm with REFERENCE LOOK, and check that the space between headings, text and buttons is really there.
Deliver complete, production-quality code with every page, the shared components and working interactions.`;

  // The instant text of every numbered section. The parallel AI writer swaps in its own text
  // for any of them, and anything it could not write stays as it is here.
  const body: Record<BodyKey, string> = {
    overview,
    goals: `These are starting targets, each with the reasoning behind it. Replace them with your real numbers after the first 30 days.\n\n${goals}`,
    users: personas.map((ps) => `- ${ps.who}\n${ps.steps.map((s, i) => `  ${i + 1}. ${s}`).join("\n")}`).join("\n\n"),
    sitemap: onePage
      ? `${sitemap}\n\nThe header holds links that scroll to the sections${navLabels.length ? ` (${navLabels.join(" · ")})` : ""} and the main button. The footer repeats them.\n${adjustNote}`
      : `${sitemap}\n\nHeader navigation on every page: ${navLabels.join(" · ")}. The wordmark links to Home. The footer repeats the same links.\n${adjustNote}`,
    features: featuresMd,
    design: designMd,
    content: contentMd,
    tech: techMd,
    launch: launchMd,
    suggestions: sugMd,
  };

  // A revision keeps the text it has, except where the change made it untrue (other pages, colours or features).
  const paletteKey = [tk.ink, tk.bg, tk.surface, tk.muted, tk.border, tk.accent, tk.accent2, p.heading, p.body].join(" ");
  if (previous) {
    const list = (x: string[]) => x.map(norm).sort().join(" ");
    const samePages = list(previous.pages.map((x) => x.page)) === list(plans.map((x) => x.page));
    const sameFeatures = list(previous.input.features) === list(input.features);
    for (const k of Object.keys(body) as BodyKey[]) {
      if ((k === "sitemap" || k === "tech") && !samePages) continue;
      if (k === "design" && previous.palette !== paletteKey) continue;
      if ((k === "features" || k === "content") && !sameFeatures) continue;
      body[k] = previous.body[k] ?? body[k];
    }
  }
  const keptArt = previous && previous.palette === paletteKey ? previous.art : undefined;

  const assemble = (ps: PagePlan[], bd: Record<BodyKey, string>, art?: string): string => {
    const b_ = (k: BodyKey) => bd[k].replace(/\s+$/, "");
    return `# Website Spec — ${name}

## 1. Overview

${b_("overview")}

## 2. Goals and success metrics

${b_("goals")}

## 3. Users and key journeys

${b_("users")}

## 4. Sitemap

${b_("sitemap")}

## 5. Pages and sections

All visitor-facing draft copy is in ${input.language}. Draft copy is a starting point: edit it so every statement is true for ${name}. Header and footer are defined once and shared by all pages.

### Shared on every page

1. **Header and navigation** — ${shared.header}
2. **Footer** — ${shared.footer}

${pagesMdFor(ps)}

## 6. Features and functional requirements

${b_("features")}

## 7. Design direction

${b_("design")}${art ? `\n\n**Art direction**\n\n${cleanArt(art)}` : ""}

## 8. Content checklist

${b_("content")}

## 9. Technical notes

${b_("tech")}

## 10. Launch plan

${b_("launch")}

## 11. Suggestions and open questions

${b_("suggestions")}

## Build prompt

Paste this into your AI website builder. If it struggles with a long prompt, send it in steps: first everything up to the first PAGE block, then one PAGE block per message.

\`\`\`text
${buildPromptFor(ps, art)}
\`\`\`
`;
  };

  return {
    brief: b,
    plans,
    shared,
    body,
    ctaClose,
    onePage,
    art: keptArt,
    layoutText: layout,
    render: (over = {}) => {
      const pagesOut = over.plans ?? plans;
      const bodyOut = { ...body, ...(over.body ?? {}) };
      const art = over.art ?? keptArt;
      const data: SpecData = { v: 2, input, kind: arch.id, second: b.secondary?.id ?? null, pages: pagesOut, body: bodyOut, art, palette: paletteKey, ref, business, audience: audienceHint, like: 1 };
      return { title: `${name} — website Spec`, markdown: assemble(pagesOut, bodyOut, art), data };
    },
  };
}

export function writeTemplatePrd(raw: PrdInput, t: PrdTemplateInfo): PrdResult {
  return prepareSpec(raw, t).render();
}

export type { Brief };
