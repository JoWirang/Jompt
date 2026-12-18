// Decides what the visitor wants from one typed message, with plain keyword rules in English
// and Indonesian (no AI): find a template, check a Spec, ask about tokens, ask a question...
import { hasSearchableTerms, parseQuery } from "./facets";
import { FAQ_VOCAB, matchFaq, type FaqId } from "./faq";
import { closeEnough, stem, tokens } from "./text";

export type Intent =
  | { kind: "greet" }
  | { kind: "thanks" }
  | { kind: "help" }
  | { kind: "status" }
  | { kind: "tokens" }
  | { kind: "makeSpec" }
  | { kind: "surprise" }
  | { kind: "more" }
  | { kind: "faq"; id: FaqId }
  | { kind: "search" };

const words = (s: string) => s.split(" ").filter(Boolean);

const GREET = new Set(words("hi hello hey halo hai hallo helo hola yo oi p assalamualaikum selamat good sup hei"));
const THANKS = words("thanks thank thx tq makasih terimakasih terima mksh trims makasi mantap sip oke ok okay noted nice great keren");
const SPEC = words("spec specs spek prd dokumen document documents");
const STATUS = words(
  "status progress track tracking done ready finished finish complete completed selesai jadi siap sudah udah belum masih still generating " +
    "generated waiting wait nunggu menunggu stuck macet lama slow proses processing diproses latest terbaru check cek lihat riwayat history",
);
const STRONG_STATUS = words("status progress tracking track riwayat history");
const MINE = words("my saya ku punyaku milikku kita our");
const HOW = words("how bagaimana gimana cara");
const MAKE = words("make create generate build buat bikin buatkan membuat bikinin start mulai");
const TOKEN = words("token tokens saldo kredit credit credits balance kuota");
const HAVE = words("left remaining tersisa sisa sisanya balance saldo have punya many");
const BUY = words("buy beli purchase topup top up isi bayar pay price harga pricing");
const SURPRISE = words("surprise random acak lucky inspire inspiration inspirasi bored recommend recommendation rekomendasi rekomendasikan suggest saran sembarang");
const MORE = words("more another other others else different next again lagi lain lainnya berikutnya selanjutnya");
const HELP = words("help bantuan menu options opsi commands perintah");
// Done / stuck wording that is enough on its own ("is it done?", "masih generating?").
const PROGRESS = words("generating stuck done ready finished selesai jadi macet proses processing nunggu menunggu waiting");
const QUESTION = words("what whats how why can could do does is are where when who which should apa apakah bagaimana gimana kenapa mengapa berapa bisa bisakah dimana kapan siapa mana");

// Does the sentence contain one of these words (also with a small typo, and in a stemmed form)?
function has(toks: string[], list: string[]): boolean {
  return toks.some((t) => {
    const s = stem(t);
    return list.some((w) => w === t || stem(w) === s || (t.length >= 6 && w.length >= 6 && closeEnough(t, w)));
  });
}

export function isQuestion(text: string, toks: string[]): boolean {
  return text.includes("?") || (toks.length > 0 && QUESTION.includes(toks[0]));
}

// Words that name an intent rather than a template; they must not be taken for a brand name.
const INTENT_VOCAB = new Set(
  [...GREET, ...THANKS, ...SPEC, ...STATUS, ...TOKEN, ...HAVE, ...BUY, ...SURPRISE, ...HELP, ...MAKE, ...MORE, "pagi", "siang", "sore", "malam", "ganti", "bahasa"].map(stem),
);

// Words that belong to the helper itself (intents and FAQ topics), never to be completed into a site type.
export const isHelperWord = (w: string): boolean => INTENT_VOCAB.has(stem(w)) || FAQ_VOCAB.has(stem(w));

export function classify(text: string, opts: { specEnabled: boolean; expectSearch?: boolean }): Intent {
  const toks = tokens(text);
  if (toks.length === 0) return { kind: "help" };
  const parsed = parseQuery(text, { isWord: isHelperWord });
  const joined = toks.join(" ");
  // What the sentence says about templates: a site type, style, category, gallery, or a word that
  // is not one of the helper's own keywords (so "halo" and "pricing" are not brand names).
  const content = parsed.words.filter((w) => !INTENT_VOCAB.has(stem(w)) && !FAQ_VOCAB.has(stem(w)));
  const facets = parsed.types.length + parsed.styles.length + parsed.categories.length + parsed.galleries.length;
  const searchable = facets + content.length > 0;
  const asked = isQuestion(text, toks);
  const faq = matchFaq(text);

  // A short hello.
  if (toks.length <= 4 && GREET.has(toks[0]) && !parsed.types.length && content.length === 0 && (toks[0] === "selamat" || !parsed.styles.length)) return { kind: "greet" };
  if (toks.length <= 5 && has(toks, THANKS) && !searchable && !has(toks, SPEC)) return { kind: "thanks" };

  // "show me more", "another one", "yang lain": the next templates of the last search.
  if (toks.length <= 4 && has(toks, MORE) && !searchable) return { kind: "more" };

  const specWord = has(toks, SPEC);
  const howTo = has(toks, HOW) && has(toks, MAKE);
  // "how long does a spec take" is a question about timing, not a request to look at a Spec.
  const duration = /(how long|how fast|berapa lama|berapa menit|seberapa lama)/.test(joined);
  const aboutTopic = Boolean(faq && faq.score >= 2 && asked);

  if (opts.specEnabled) {
    // "status of my spec", "is my spec done?", "spec saya udah jadi belum", "is it still generating", or just "status".
    const statusWord = has(toks, STATUS);
    const mine = has(toks, MINE);
    const progress = has(toks, PROGRESS);
    if (
      !howTo &&
      !duration &&
      !aboutTopic &&
      ((specWord && (statusWord || mine)) ||
        (toks.length <= 3 && has(toks, STRONG_STATUS)) ||
        (statusWord && mine && toks.length <= 6 && !searchable) ||
        (progress && toks.length <= 6 && !searchable))
    ) {
      return { kind: "status" };
    }
    // "how many tokens do I have", "sisa token saya".
    if (has(toks, TOKEN)) {
      if (has(toks, BUY) && !has(toks, HAVE)) return { kind: "faq", id: "tokens" };
      if (has(toks, HAVE) || mine) return { kind: "tokens" };
      return { kind: "faq", id: "tokens" };
    }
    if (specWord && has(toks, MAKE) && !howTo && !asked) return { kind: "makeSpec" };
    // Just the word "spec": say what it is.
    if (specWord && toks.length <= 2 && !searchable) return { kind: "faq", id: "spec" };
  }

  // Looking for something to be inspired by, with nothing specific in mind.
  if (has(toks, SURPRISE) && !searchable) return { kind: "surprise" };
  if (toks.length <= 3 && has(toks, HELP) && !searchable) return { kind: "help" };
  if (/(what can you do|apa (yang )?(bisa|dapat)|kamu bisa apa|bisa apa aja|what do you do for me)/.test(joined)) return { kind: "help" };

  // Questions about the site itself. A sentence that names a site type and is not a question is a
  // search ("live preview hotel", "free portfolio template").
  if (faq && !(opts.expectSearch && searchable)) {
    const strong = faq.score >= 2;
    if ((strong || faq.score >= 1) && (asked || !searchable)) return { kind: "faq", id: faq.id };
  }

  return { kind: "search" };
}
