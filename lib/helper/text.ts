// Text helpers for the cat helper's keyword understanding (English and Indonesian).
// Pure functions, no I/O: they run in the browser (what the visitor typed) and on the
// server (the template ranking), so both read a sentence the same way.

// Lowercase, accents removed, everything that is not a letter or digit becomes a space.
export function norm(s: string): string {
  return s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function tokens(s: string): string[] {
  const n = norm(s);
  return n ? n.split(" ") : [];
}

// Words that carry no meaning for a search (English + Indonesian).
const STOP = new Set(
  (
    "a an the and or of for to in on at by with from into about as is are am be been it its this that these those " +
    "i me my mine we our you your he she they them his her their there here some any all more most very really just " +
    "can could would should will shall may might do does did done have has had having get got want wants wanted need needs needed " +
    "like looking look find show give make made please pls kindly hey hi hello thanks thank also too so if then than but not no yes " +
    "what which who whom whose when where why how one ones thing things something anything " +
    "yang dan atau di ke dari untuk dengan pada dalam oleh ini itu ada adalah saya aku gue gw kami kita kamu anda dia mereka " +
    "mau ingin pengen pingin butuh perlu cari carikan carikanlah tolong dong deh nih sih ya yah aja saja juga lagi udah sudah " +
    "buat buatkan bikin bikinin bikinkan tunjukkan tampilkan kasih berikan punya jadi bisa bisakah apa apakah siapa kapan " +
    "bagaimana gimana kenapa mengapa berapa mana dimana banyak sangat paling lebih seperti kayak semacam sebuah suatu para " +
    "tentang soal dong lah kah pun nya"
  ).split(" "),
);

// Words that are true of every template, so matching on them says nothing.
const GENERIC = new Set(
  (
    "template templates website websites web site sites page pages design designs designed idea ideas inspiration " +
    "example examples sample samples good nice best cool beautiful great awesome amazing pretty " +
    "contoh desain tampilan situs halaman laman bagus keren cantik indah terbaik rekomendasi referensi inspirasi " +
    "free gratis prompt prompts layout look looks style gaya theme tema ui ux"
  ).split(" "),
);

export const isStop = (w: string) => STOP.has(w);
export const isGeneric = (w: string) => GENERIC.has(w);

// Light stemming so "restaurants" meets "restaurant" and "tokonya" meets "toko".
export function stem(w: string): string {
  if (w.length > 5 && /(nya|lah|kah)$/.test(w)) return w.slice(0, -3);
  if (w.length > 4 && w.endsWith("ies")) return w.slice(0, -3) + "y";
  if (w.length > 4 && w.endsWith("es") && /(ch|sh|x|s|z)es$/.test(w)) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss") && !w.endsWith("us")) return w.slice(0, -1);
  return w;
}

// Optimal-string-alignment distance (counts a swap of two neighbours as one typo), giving up
// early once it is certain to be more than `max`.
export function editDistance(a: string, b: string, max: number): number {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const n = a.length;
  const m = b.length;
  let prev2: number[] = [];
  let prev: number[] = Array.from({ length: m + 1 }, (_, j) => j);
  for (let i = 1; i <= n; i++) {
    const cur: number[] = [i];
    let rowMin = i;
    for (let j = 1; j <= m; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2] + 1);
      cur[j] = v;
      if (v < rowMin) rowMin = v;
    }
    if (rowMin > max) return max + 1;
    prev2 = prev;
    prev = cur;
  }
  return prev[m];
}

// How many typos a word of this length may contain and still count as "the same word".
export function typoBudget(len: number): number {
  if (len <= 4) return 0;
  if (len <= 7) return 1;
  return 2;
}

export function closeEnough(a: string, b: string): boolean {
  const budget = Math.min(typoBudget(a.length), typoBudget(b.length));
  return budget > 0 && editDistance(a, b, budget) <= budget;
}
