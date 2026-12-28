// The search-result title and description of a template page. They open with what people search for
// ("Dark restaurant website prompt"); the template's own made-up name, which nobody searches, comes after.
// A business word is only used when the record's own words back it up, because siteType is sometimes a guess.
import type { PromptRecord } from "./prompts";

type Rule = [noun: string, words: RegExp];

// Narrow words, most specific first, read from the tags alone.
const FROM_TAGS: Record<string, Rule[]> = {
  "Agency & Studio": [
    ["branding studio", /\bbranding (studio|agency)\b/],
    ["design studio", /\bdesign studio\b/],
    ["creative studio", /\bcreative studio\b/],
    ["creative agency", /\bcreative agency\b/],
    ["digital agency", /\bdigital agency\b/],
    ["agency", /\bagency\b/],
    ["studio", /\bstudio\b/],
  ],
  "Tech & SaaS": [
    ["developer tool", /\bdeveloper tools?\b/],
    ["AI SaaS", /\bai\b/],
  ],
  Portfolio: [
    ["product designer portfolio", /\bproduct design(er)?\b/],
    ["developer portfolio", /\bdeveloper\b/],
    ["photography portfolio", /\b(photography portfolio|photographer)\b/],
    ["designer portfolio", /\bdesigner\b/],
  ],
  "Shopping & Retail": [
    ["furniture store", /\bfurniture\b/],
    ["lighting store", /\blighting\b/],
    ["streetwear store", /\bstreetwear\b/],
    ["shoe store", /\b(footwear|sneakers)\b/],
    ["jewelry store", /\b(jewellery|jewelry)\b/],
  ],
  "Art, Culture & Media": [
    ["museum", /\bmuseum\b/],
    ["exhibition", /\bexhibitions?\b/],
    ["magazine", /\bmagazine\b/],
    ["typeface", /\b(typeface|type tester|variable font)\b/],
  ],
  "Business & Services": [
    ["law firm", /\blaw firm\b/],
    ["nonprofit", /\b(nonprofit|foundation|charity)\b/],
    ["consulting", /\b(consulting|consultancy)\b/],
    ["engineering", /\bengineering\b/],
    ["recruitment", /\brecruitment\b/],
    ["manufacturing", /\bmanufacturing\b/],
  ],
  Finance: [
    ["venture capital", /\bventure (capital|fund)\b/],
    ["fintech", /\bfintech\b/],
    ["family office", /\bfamily office\b/],
  ],
  "Fashion & Beauty": [
    ["jewelry", /\b(jewellery|jewelry)\b/],
    ["skincare", /\bskincare\b/],
    ["fragrance", /\bfragrance\b/],
    ["beauty", /\bbeauty\b/],
    ["fashion", /\b(fashion|menswear|womenswear|streetwear)\b/],
  ],
  "Food & Drink": [
    ["restaurant", /\b(restaurant|bistro)\b/],
    ["cafe", /\bcafe\b/],
    ["winery", /\bwinery\b/],
    ["wine", /\bwine\b/],
    ["bakery", /\bbakery\b/],
    ["brewery", /\bbrewery\b/],
    ["coffee", /\b(coffee|cold brew)\b/],
  ],
  "Real Estate & Architecture": [
    ["real estate", /\b(real estate|homes|apartments|residential)\b/],
    ["architecture", /\barchitect\w*/],
    ["interior design", /\b(interior design|interiors)\b/],
  ],
  "Music, Film & Entertainment": [
    ["film production", /\b(film production|production company|film studio)\b/],
    ["festival", /\bfestival\b/],
    ["music", /\bmusic\b/],
    ["film", /\b(film|cinema)\b/],
  ],
  "Health & Wellness": [
    ["dental clinic", /\bdental clinic\b/],
    ["clinic", /\bclinic\b/],
    ["supplement", /\bsupplements?\b/],
    ["mental health", /\bmental health\b/],
    ["fitness", /\b(fitness|gym|kickboxing)\b/],
    ["healthcare", /\b(healthcare|telehealth)\b/],
  ],
  Education: [
    ["online course", /\bcourses?\b/],
    ["school", /\bschool\b/],
  ],
  "Games & Sports": [
    ["game", /\b(games?|arcade)\b/],
    ["gym", /\b(gym|fitness)\b/],
    ["sports", /\bsports?\b/],
  ],
  "Travel & Hotels": [
    ["hotel", /\b(hotels?|resort)\b/],
    ["travel", /\b(travel|tours?|destinations?|retreat)\b/],
  ],
};

// Otherwise the type's general word, if the name, tags or the prompt's "a fictional ..." line support it.
const GENERAL: Record<string, Rule> = {
  "Agency & Studio": ["agency", /\b(agency|studio|branding|design|creative|marketing)\b/],
  "Tech & SaaS": ["SaaS", /\b(saas|software|app|platform|tools?|api|tech|ai|cloud|data|developers?)\b/],
  Portfolio: ["portfolio", /\b(portfolio|designer|developer|artist|photographer|freelance|personal)\b/],
  "Shopping & Retail": ["online store", /\b(e commerce|ecommerce|shop|store|retail|shopping|products?|goods|supply|commerce)\b/],
  "Art, Culture & Media": ["art and culture", /\b(arts?|culture|media|gallery|artists?|museum|archive|story|journal|magazine)\b/],
  "Business & Services": ["business", /\b(business|services?|corporate|company|firm|consulting|agency)\b/],
  Finance: ["finance", /\b(finance|financial|bank|banking|payments?|invest\w*|wallet|capital|money|fintech|trading|insurance)\b/],
  "Fashion & Beauty": ["fashion and beauty", /\b(fashion|beauty|apparel|wear|clothing|label|atelier|cosmetics?|skin|hair)\b/],
  "Food & Drink": ["food and drink", /\b(food|drinks?|restaurant|kitchen|cafe|coffee|bar|bakery|wine|tea|chocolate|snacks?|bistro)\b/],
  "Real Estate & Architecture": ["real estate", /\b(estate|property|properties|building|construction|housing|residenc\w*|tower|villa|homes?)\b/],
  "Music, Film & Entertainment": ["entertainment", /\b(entertainment|music|film|show|artists?|events?|theatre|concert|games?)\b/],
  "Health & Wellness": ["health and wellness", /\b(health|wellness|wellbeing|care|medical|therapy)\b/],
  Education: ["education", /\b(education|learning|school|courses?|academy|university|study|lessons?|teach\w*)\b/],
  "Games & Sports": ["games and sports", /\b(games?|sports?|play\w*|team|club|league|race|racing)\b/],
  "Travel & Hotels": ["travel", /\b(travel|trip|stay|booking|hospitality|journey|hotels?)\b/],
  Automotive: ["automotive", /\b(automotive|cars?|motors?|vehicles?|hypercar|racing|garage|tyres?|tires?|bikes?|bicycle|motorcycle)\b/],
  "Mobile App": ["mobile app", /\b(mobile|app)\b/],
};

// Tags that only say which gallery the site came from or what kind of page it is.
const NOT_A_FEATURE = new Set(
  "awwwards cssda lapa siteinspire godly onepagelove landbook landing-pages landing-page portfolio saas design e-commerce ecommerce homepage blog responsive motion replica".split(" "),
);

// "Name — tagline" without the tagline.
export const shortName = (title: string) => title.split(/\s+[—–|]\s+/)[0].trim() || title;

// keepTagline: another template has the same short name, so the tagline is what tells them apart.
export function templateSeo(r: PromptRecord, keepTagline = false): { title: string; heading: string; description: string } {
  const name = keepTagline ? r.title : shortName(r.title);
  const tags = r.tags.filter((t) => !NOT_A_FEATURE.has(t));
  const tagText = tags.join(" / ").replace(/-/g, " ").toLowerCase();
  const fictional = r.prompt.slice(0, 1500).match(/\b(?:a|an) fictional ([^.;:()\n]{3,90})/i)?.[1] ?? "";
  const allText = `${r.title} / ${r.tags.join(" / ").replace(/-/g, " ")} / ${fictional}`.toLowerCase();

  const type = r.siteType ?? "";
  const general = GENERAL[type];
  const noun = FROM_TAGS[type]?.find(([, words]) => words.test(tagText))?.[0] ?? (general?.[1].test(allText) ? general[0] : "");

  const style = r.style || "Free";
  const heading = `${style} ${noun ? `${noun} ` : ""}website prompt: ${name}`;

  const features = tags
    .map((t) => t.replace(/-/g, " "))
    .filter((t) => t !== noun)
    .slice(0, 3)
    .join(", ");
  const kind = `${style.toLowerCase()} ${noun ? `${noun} ` : ""}website`;
  const description = `Free AI prompt to build ${/^[aeiou]/.test(kind) ? "an" : "a"} ${kind} like ${name}.${features ? ` Features: ${features}.` : ""} Copy it into your AI coding tool.`;

  return { title: `${heading} | Jompt`, heading, description };
}
