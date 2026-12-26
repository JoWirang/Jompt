// What a good Spec needs to know about each kind of site, and which pages and
// features make sense for it. Pure functions and small tables only (like
// suggest.ts), so the form can use them in the browser to ask the right
// follow-up questions and show how strong the brief is, and both writers can
// use the same logic on the server.
//
//  - NEEDS: the few real facts a site of this kind cannot do without
//    (a game needs its rules and heroes; a cafe needs a menu and hours).
//  - readiness(): a 0-100 score of how well the brief covers them.
//  - reconcile(): drops pages and features that do not belong to this kind
//    of site (no food Menu or Booking for a game) and swaps in the ones that do.
//  - For every missing fact there is a concrete example the Spec can use,
//    clearly marked "Example - replace", so no page is left empty.
import type { ArchetypeId, L, SpecLang } from "./suggest";
import { ARCHETYPES, pick } from "./suggest";

export interface Need {
  key: string; // stored in PrdInput.facts
  ask: L; // the question
  ph: L; // an example of a real answer, shown in the empty field
  example: L; // what stands in until the owner answers, as told to the AI writer (lists: one item per line)
  show?: L; // the words a visitor would read instead, when `example` only describes them
  weight: number;
  long?: boolean; // several lines expected
  list?: boolean; // the answer is a list, one item per line
  seen?: RegExp; // the owner's other text already answers it
}

const need = (key: string, ask: L, ph: L, example: L, weight: number, o: Partial<Pick<Need, "long" | "list" | "seen" | "show">> = {}): Need => ({ key, ask, ph, example, weight, ...o });

const URL_RE = /https?:\/\/[^\s)"']+|\bwww\.[^\s)"']+|\b[a-z0-9-]+\.(?:com|id|co\.id|net|org|io|app|gg|tv|me|dev|link|store)\b(?:\/[^\s)"']*)?/i;
const EMAIL_RE = /[\w.+-]+@[\w-]+\.[\w.-]+/;
const PHONE_RE = /(?:\+?62|\b0)8\d[\d\s-]{7,12}\d/;
const HANDLE_RE = /(?:^|\s)@[\w.]{3,}/;
const HOURS_RE = /\b\d{1,2}[:.]\d{2}\s*(?:-|–|to|sampai|s\/d)\s*\d{1,2}[:.]\d{2}|\b(?:buka|open|jam buka|opening hours)\b[^.]{0,40}\d/i;
const ADDRESS_RE = /\bjl\.?\s|\bjalan\b|\bstreet\b|\bst\.\s|\broad\b|\bno\.\s?\d|maps\.app|goo\.gl\/maps|google\.[a-z.]+\/maps/i;

const DATE_RE = /\b\d{1,2}\s?(?:jan|feb|mar|apr|may|mei|jun|jul|aug|agu|sep|oct|okt|nov|dec|des)[a-z]*\b|\b(?:jan|feb|mar|apr|may|mei|jun|jul|aug|agu|sep|oct|okt|nov|dec|des)[a-z]*\s\d{1,2}\b|\b\d{1,2}[/.-]\d{1,2}[/.-]\d{2,4}\b|\b20\d\d\b/i;
const PRICE_RE = /\b(?:rp|idr)\s?\d|\d+\s?(?:k|rb|ribu|jt|juta)\b|\bfree\b|\bgratis\b/i;

// Two needs every kind shares.
const CONTACT = need(
  "contact",
  ["How should people reach you? One is enough: a WhatsApp number, an email or a social handle.", "Bagaimana orang menghubungi Anda? Satu saja cukup: nomor WhatsApp, email, atau akun sosial."],
  ["WhatsApp +62 8xx… or hello@yourname.com", "WhatsApp +62 8xx… atau halo@namaanda.com"],
  ["Contact details in the footer and on the Contact page (example: hello@yourdomain.com).", "Detail kontak di footer dan halaman Kontak (contoh: halo@domainanda.com)."],
  8,
  { show: ["hello@yourdomain.com", "halo@domainanda.com"], seen: new RegExp(`${EMAIL_RE.source}|${PHONE_RE.source}|${HANDLE_RE.source}|whatsapp|\\bwa\\b|telegram|discord`, "i") },
);
const ASSETS = need(
  "assets",
  ["What logo, pictures or art do you already have?", "Logo, gambar, atau karya apa yang sudah Anda punya?"],
  ["Logo, 10 photos, a 30-second video", "Logo, 10 foto, video 30 detik"],
  ["Freely licensed photos or original artwork that fit the subject, until your own arrive.", "Foto berlisensi bebas atau ilustrasi asli yang sesuai, sampai foto Anda sendiri ada."],
  8,
);

const GENERAL_LINK = (en: string, id: string, phEn: string, phId: string, exEn: string, exId: string, w = 12): Need =>
  need("link", [en, id], [phEn, phId], [exEn, exId], w, { seen: URL_RE });

export const NEEDS: Record<ArchetypeId, Need[]> = {
  game: [
    GENERAL_LINK(
      "Where can people play it? Paste the link (website, app store or game page).",
      "Di mana orang bisa memainkannya? Tempel tautannya (situs, toko aplikasi, atau halaman game).",
      "https://play.yourgame.com or a Play Store link",
      "https://play.gameanda.com atau tautan Play Store",
      "The Play now button opens a link you set in one place (example: https://example.com/play).",
      "Tombol Main sekarang membuka tautan yang Anda atur di satu tempat (contoh: https://example.com/play).",
      18,
    ),
    need(
      "rules",
      ["What are the 3 to 5 basic rules? One per line.", "Apa 3 sampai 5 aturan dasarnya? Satu per baris."],
      ["Each player picks a hero\nHeroes move in different ways\nDefeat the other side's leader to win", "Setiap pemain memilih satu pahlawan\nPahlawan bergerak dengan cara berbeda\nKalahkan pemimpin lawan untuk menang"],
      ["Pick a hero from the roster\nTake turns moving on the board\nEvery hero moves and attacks in its own way\nDefeat the opposing leader to win", "Pilih satu pahlawan dari daftar\nBergiliran menggerakkan pahlawan di papan\nSetiap pahlawan bergerak dan menyerang dengan caranya sendiri\nKalahkan pemimpin lawan untuk menang"],
      16,
      { long: true, list: true },
    ),
    need(
      "heroes",
      ["Name 3 to 6 heroes or characters and what makes each one different. One per line: Name — what it does.", "Sebutkan 3 sampai 6 pahlawan atau karakter dan apa yang membedakannya. Satu per baris: Nama — kemampuannya."],
      ["Blaze — fast, attacks in a straight line\nTerra — slow, protects its neighbours", "Blaze — cepat, menyerang lurus\nTerra — lambat, melindungi sekitarnya"],
      ["Hero 1 — the all-rounder, easy to start with\nHero 2 — fast, strikes from a distance\nHero 3 — slow but strong, protects the team", "Pahlawan 1 — serba bisa, mudah untuk memulai\nPahlawan 2 — cepat, menyerang dari jauh\nPahlawan 3 — lambat tapi kuat, melindungi tim"],
      14,
      { long: true, list: true },
    ),
    need(
      "platform",
      ["Where can it be played, and is it free?", "Di mana game ini bisa dimainkan, dan apakah gratis?"],
      ["In the browser and on Android, free to play", "Di browser dan Android, gratis dimainkan"],
      ["Playable in a web browser (platforms and price to be confirmed).", "Bisa dimainkan di browser web (platform dan harga menyusul)."],
      8,
      { show: ["Play it in your web browser.", "Mainkan di browser web."] },
    ),
    need(
      "community",
      ["Is there a community link (Discord, WhatsApp group, Instagram)?", "Apakah ada tautan komunitas (Discord, grup WhatsApp, Instagram)?"],
      ["https://discord.gg/yourserver", "https://discord.gg/servernanda"],
      ["The Community page links to a group you set later (example: a Discord invite).", "Halaman Komunitas menautkan ke grup yang Anda atur nanti (contoh: undangan Discord)."],
      6,
      { seen: /discord|chat\.whatsapp|t\.me\/|telegram|instagram\.com|tiktok\.com|grup whatsapp|whatsapp group/i },
    ),
    CONTACT,
    ASSETS,
  ],
  creator: [
    GENERAL_LINK(
      "What is your channel link?",
      "Apa tautan kanal Anda?",
      "https://youtube.com/@yourchannel",
      "https://youtube.com/@kanalanda",
      "The Watch button opens the channel link you set once (example: https://youtube.com/@yourchannel).",
      "Tombol Tonton membuka tautan kanal yang Anda atur sekali (contoh: https://youtube.com/@kanalanda).",
      16,
    ),
    need(
      "featured",
      ["Which 3 videos or series should come first? One per line: title — what it is.", "Video atau serial mana yang harus tampil pertama? Satu per baris: judul — isinya."],
      ["Episode 1 — how it all started\nThe funny compilation", "Episode 1 — awal mula semuanya\nKompilasi lucu"],
      ["Series 1 — the one to start with\nSeries 2 — the funniest one\nSeries 3 — the newest", "Serial 1 — yang cocok untuk memulai\nSerial 2 — yang paling lucu\nSerial 3 — yang terbaru"],
      14,
      { long: true, list: true },
    ),
    need(
      "about",
      ["Who or what is behind the channel? One line per host or character: Name — one line.", "Siapa atau apa di balik kanal ini? Satu baris per pengisi atau karakter: Nama — satu kalimat."],
      ["Rina — host and editor\nMochi — the mascot", "Rina — pembawa acara dan editor\nMochi — maskot"],
      ["Host or character 1 — one line about them\nHost or character 2 — one line about them", "Pengisi atau karakter 1 — satu kalimat tentang mereka\nPengisi atau karakter 2 — satu kalimat tentang mereka"],
      10,
      { long: true, list: true, show: ["The host — presents the videos\nThe sidekick — joins in on the fun", "Pembawa acara — memandu setiap video\nRekan setia — ikut meramaikan"] },
    ),
    need(
      "cadence",
      ["How often do you upload?", "Seberapa sering Anda mengunggah?"],
      ["Every Friday", "Setiap Jumat"],
      ["New videos on a regular schedule (confirm the real one).", "Video baru sesuai jadwal rutin (pastikan jadwal sebenarnya)."],
      6,
      { show: ["New videos on a regular schedule.", "Video baru sesuai jadwal rutin."] },
    ),
    CONTACT,
    ASSETS,
  ],
  food: [
    need(
      "menu",
      ["List 5 to 8 menu items with prices. One per line: item — price.", "Tuliskan 5 sampai 8 menu beserta harga. Satu per baris: menu — harga."],
      ["Es kopi susu — 18k\nNasi goreng — 25k", "Es kopi susu — 18rb\nNasi goreng — 25rb"],
      ["Signature item — price to add\nBest seller — price to add\nSomething light — price to add\nA drink — price to add", "Menu andalan — harga menyusul\nMenu terlaris — harga menyusul\nPilihan ringan — harga menyusul\nMinuman — harga menyusul"],
      18,
      { long: true, list: true, seen: /\b(?:rp|idr)\s?\d|\d+\s?(?:k|rb|ribu)\b/i, show: ["House special — price on request\nBest seller — price on request\nSomething light — price on request\nCold drink — price on request", "Menu andalan — tanya harga\nMenu terlaris — tanya harga\nCamilan ringan — tanya harga\nMinuman dingin — tanya harga"] },
    ),
    need(
      "hours",
      ["What are your opening hours?", "Jam buka Anda?"],
      ["Daily 08:00–22:00", "Setiap hari 08.00–22.00"],
      ["Opening hours shown in the header area and footer (hours to confirm).", "Jam buka tampil di area header dan footer (jam menyusul)."],
      10,
      { seen: HOURS_RE, show: ["Every day, 09:00–21:00", "Setiap hari, 09.00–21.00"] },
    ),
    need(
      "address",
      ["What is the full address, and do you have a Google Maps link?", "Apa alamat lengkapnya, dan apakah ada tautan Google Maps?"],
      ["Jl. Braga 12, Bandung — https://maps.app.goo.gl/…", "Jl. Braga 12, Bandung — https://maps.app.goo.gl/…"],
      ["Address and a Get directions button (address to add).", "Alamat dan tombol Petunjuk arah (alamat menyusul)."],
      10,
      { seen: ADDRESS_RE, show: ["12 Example Street, Your City", "Jl. Contoh No. 12, Kota Anda"] },
    ),
    need(
      "order",
      ["How do people order or reserve?", "Bagaimana orang memesan atau reservasi?"],
      ["WhatsApp +62…, GoFood, or just walk in", "WhatsApp +62…, GoFood, atau langsung datang"],
      ["A WhatsApp order button with a pre-filled message (number to add).", "Tombol pesan WhatsApp dengan pesan terisi (nomor menyusul)."],
      10,
      { show: ["Order by WhatsApp or at the counter.", "Pesan lewat WhatsApp atau langsung di kasir."] },
    ),
    CONTACT,
    ASSETS,
  ],
  shop: [
    need(
      "products",
      ["List 3 to 8 products with prices. One per line: product — price.", "Tuliskan 3 sampai 8 produk beserta harga. Satu per baris: produk — harga."],
      ["Canvas tote — 85k\nCeramic mug — 60k", "Tote bag kanvas — 85rb\nMug keramik — 60rb"],
      ["Best-selling product — price to add\nNew arrival — price to add\nGift idea — price to add", "Produk terlaris — harga menyusul\nProduk baru — harga menyusul\nIde hadiah — harga menyusul"],
      18,
      { long: true, list: true, seen: /\b(?:rp|idr)\s?\d|\d+\s?(?:k|rb|ribu)\b/i, show: ["Best seller — price on request\nNew arrival — price on request\nGift pick — price on request", "Produk terlaris — tanya harga\nProduk baru — tanya harga\nPilihan hadiah — tanya harga"] },
    ),
    GENERAL_LINK(
      "Where do people buy today (marketplace, Instagram, WhatsApp)? Paste the link.",
      "Di mana orang membeli saat ini (marketplace, Instagram, WhatsApp)? Tempel tautannya.",
      "https://shopee.co.id/yourshop",
      "https://shopee.co.id/tokoanda",
      "The Shop now button opens the marketplace or WhatsApp link you set once.",
      "Tombol Belanja sekarang membuka tautan marketplace atau WhatsApp yang Anda atur sekali.",
      10,
    ),
    need(
      "delivery",
      ["How do delivery, payment and returns work?", "Bagaimana pengiriman, pembayaran, dan retur berjalan?"],
      ["JNE and J&T, bank transfer or e-wallet, returns if damaged", "JNE dan J&T, transfer bank atau e-wallet, retur jika rusak"],
      ["A short delivery, payment and returns page (details to confirm).", "Halaman singkat pengiriman, pembayaran, dan retur (detail menyusul)."],
      10,
      { show: ["We confirm delivery time, payment options and returns before you pay.", "Waktu kirim, cara bayar, dan retur kami pastikan sebelum Anda membayar."] },
    ),
    need(
      "difference",
      ["What makes your products different (material, origin, maker)?", "Apa yang membuat produk Anda berbeda (bahan, asal, pembuat)?"],
      ["Hand-printed on organic cotton in Yogyakarta", "Dicetak tangan di katun organik di Yogyakarta"],
      ["One line on what makes the products special (to confirm).", "Satu kalimat tentang keistimewaan produk (menyusul)."],
      6,
      { show: ["Each item is checked before it is sent to you.", "Setiap barang diperiksa sebelum dikirim ke Anda."] },
    ),
    CONTACT,
    ASSETS,
  ],
  portfolio: [
    need(
      "work",
      ["Pick 3 to 6 projects. One per line: title — what you did and the result.", "Pilih 3 sampai 6 proyek. Satu per baris: judul — yang Anda kerjakan dan hasilnya."],
      ["Kopi Senja rebrand — logo and packaging, sales up", "Rebrand Kopi Senja — logo dan kemasan, penjualan naik"],
      ["Project 1 — the brief, what I did, the result\nProject 2 — the brief, what I did, the result\nProject 3 — the brief, what I did, the result", "Proyek 1 — brief, yang saya kerjakan, hasilnya\nProyek 2 — brief, yang saya kerjakan, hasilnya\nProyek 3 — brief, yang saya kerjakan, hasilnya"],
      18,
      { long: true, list: true, show: ["A recent project — what was needed and how it turned out\nA second project — the challenge and the solution\nA third project — from first sketch to delivery", "Proyek terbaru — kebutuhannya dan hasil akhirnya\nProyek kedua — tantangan dan solusinya\nProyek ketiga — dari sketsa awal sampai selesai"] },
    ),
    need(
      "services",
      ["What do you offer (for example logos, websites, photography)?", "Apa yang Anda tawarkan (misalnya logo, situs web, fotografi)?"],
      ["Brand identity, packaging, social media design", "Identitas merek, kemasan, desain media sosial"],
      ["Service 1\nService 2\nService 3", "Layanan 1\nLayanan 2\nLayanan 3"],
      10,
      { long: true, list: true, show: ["One-off projects\nOngoing work\nAdvice and review", "Proyek sekali jalan\nKerja sama rutin\nKonsultasi dan ulasan"] },
    ),
    need(
      "availability",
      ["Are you taking projects, and what is a typical budget or timeline?", "Apakah Anda menerima proyek, dan berapa anggaran atau waktu yang umum?"],
      ["Booking from January, projects from Rp 5 million", "Menerima proyek mulai Januari, proyek mulai Rp 5 juta"],
      ["A note that you are open for new projects (timing and budget to confirm).", "Catatan bahwa Anda menerima proyek baru (waktu dan anggaran menyusul)."],
      6,
      { show: ["Open to new projects. Tell me your timing and budget.", "Menerima proyek baru. Ceritakan jadwal dan anggaran Anda."] },
    ),
    GENERAL_LINK(
      "Where can people see more of your work (Behance, Instagram, Drive)?",
      "Di mana orang bisa melihat lebih banyak karya Anda (Behance, Instagram, Drive)?",
      "https://behance.net/yourname",
      "https://behance.net/namaanda",
      "A See more work link that you set once.",
      "Tautan Lihat karya lainnya yang Anda atur sekali.",
      8,
    ),
    CONTACT,
    ASSETS,
  ],
  pro: [
    need(
      "services",
      ["List your 3 to 4 main services, one line each: service — who it is for.", "Tuliskan 3 sampai 4 layanan utama, satu baris masing-masing: layanan — untuk siapa."],
      ["Bookkeeping — small shops\nTax filing — freelancers", "Pembukuan — toko kecil\nLapor pajak — freelancer"],
      ["Service 1 — the problem it solves and for whom\nService 2 — the problem it solves and for whom\nService 3 — the problem it solves and for whom", "Layanan 1 — masalah yang diselesaikan dan untuk siapa\nLayanan 2 — masalah yang diselesaikan dan untuk siapa\nLayanan 3 — masalah yang diselesaikan dan untuk siapa"],
      18,
      { long: true, list: true, show: ["Advice — when you need a clear answer\nHands-on work — we handle it for you\nRegular support — help that continues", "Konsultasi — saat Anda butuh jawaban jelas\nPengerjaan — kami yang menangani\nPendampingan rutin — bantuan yang berlanjut"] },
    ),
    need(
      "clients",
      ["Which kinds of clients do you work with, and one result you may show (with permission)?", "Klien seperti apa yang Anda layani, dan satu hasil yang boleh ditampilkan (dengan izin)?"],
      ["Family-run shops; cut month-end closing from 5 days to 2", "Toko keluarga; mempercepat tutup buku dari 5 hari jadi 2"],
      ["A short 'who we help' line and one example result (to confirm and get permission for).", "Satu kalimat 'siapa yang kami bantu' dan satu contoh hasil (perlu dikonfirmasi dan diminta izinnya)."],
      10,
      { show: ["We work with people and small businesses who want things done properly.", "Kami membantu perorangan dan usaha kecil yang ingin semuanya dikerjakan dengan benar."] },
    ),
    need(
      "people",
      ["Who are the 1 to 3 people clients will meet? One per line: name — role.", "Siapa 1 sampai 3 orang yang akan ditemui klien? Satu per baris: nama — peran."],
      ["Dewi Lestari — founder", "Dewi Lestari — pendiri"],
      ["Name — role and one line\nName — role and one line", "Nama — peran dan satu kalimat\nNama — peran dan satu kalimat"],
      8,
      { long: true, list: true, show: ["Team lead — your first point of contact\nSpecialist — does the detailed work", "Ketua tim — kontak pertama Anda\nSpesialis — mengerjakan detailnya"] },
    ),
    GENERAL_LINK(
      "How can a new client start (call, form, calendar link)?",
      "Bagaimana klien baru memulai (telepon, formulir, tautan kalender)?",
      "https://cal.com/yourname",
      "https://cal.com/namaanda",
      "A Book a first conversation button that opens a link you set once.",
      "Tombol Jadwalkan percakapan pertama yang membuka tautan yang Anda atur sekali.",
      10,
    ),
    CONTACT,
    ASSETS,
  ],
  local: [
    need(
      "services",
      ["List your main services with prices or 'from' prices. One per line.", "Tuliskan layanan utama beserta harga atau harga mulai dari. Satu per baris."],
      ["Haircut — from 50k\nColouring — from 200k", "Potong rambut — mulai 50rb\nPewarnaan — mulai 200rb"],
      ["Most asked service — price to add\nSecond service — price to add\nThird service — price to add", "Layanan paling dicari — harga menyusul\nLayanan kedua — harga menyusul\nLayanan ketiga — harga menyusul"],
      18,
      { long: true, list: true, seen: /\b(?:rp|idr)\s?\d|\d+\s?(?:k|rb|ribu)\b/i, show: ["Our most popular service — price on request\nQuick service — price on request\nFull service — price on request", "Layanan paling dicari — tanya harga\nLayanan cepat — tanya harga\nLayanan lengkap — tanya harga"] },
    ),
    need(
      "hours",
      ["What are your opening hours?", "Jam buka Anda?"],
      ["Mon–Sat 09:00–18:00", "Sen–Sab 09.00–18.00"],
      ["Opening hours in the header area and footer (hours to confirm).", "Jam buka di area header dan footer (jam menyusul)."],
      10,
      { seen: HOURS_RE, show: ["Monday to Saturday, 09:00–18:00", "Senin sampai Sabtu, 09.00–18.00"] },
    ),
    need(
      "address",
      ["What is the full address, and do you have a Google Maps link?", "Apa alamat lengkapnya, dan apakah ada tautan Google Maps?"],
      ["Jl. Merdeka 5, Surabaya — https://maps.app.goo.gl/…", "Jl. Merdeka 5, Surabaya — https://maps.app.goo.gl/…"],
      ["Address and a Get directions button (address to add).", "Alamat dan tombol Petunjuk arah (alamat menyusul)."],
      10,
      { seen: ADDRESS_RE, show: ["12 Example Street, Your City", "Jl. Contoh No. 12, Kota Anda"] },
    ),
    need(
      "booking",
      ["How do customers book today?", "Bagaimana pelanggan memesan saat ini?"],
      ["WhatsApp +62…, or walk in", "WhatsApp +62…, atau langsung datang"],
      ["A WhatsApp booking button with a pre-filled message (number to add).", "Tombol pesan WhatsApp dengan pesan terisi (nomor menyusul)."],
      10,
      { show: ["Book by WhatsApp or just walk in.", "Pesan lewat WhatsApp atau langsung datang."] },
    ),
    CONTACT,
    ASSETS,
  ],
  health: [
    need(
      "services",
      ["Which services do you offer and who is each one for? One per line.", "Layanan apa yang Anda tawarkan dan untuk siapa? Satu per baris."],
      ["Dental check-up — adults and children\nBraces consultation — teenagers", "Pemeriksaan gigi — dewasa dan anak\nKonsultasi behel — remaja"],
      ["Service 1 — who it is for\nService 2 — who it is for\nService 3 — who it is for", "Layanan 1 — untuk siapa\nLayanan 2 — untuk siapa\nLayanan 3 — untuk siapa"],
      16,
      { long: true, list: true, show: ["Check-up — for a routine visit\nConsultation — talk through a concern\nFollow-up — for returning visitors", "Pemeriksaan — untuk kunjungan rutin\nKonsultasi — bicarakan keluhan Anda\nKontrol ulang — untuk yang pernah datang"] },
    ),
    need(
      "people",
      ["Who are the practitioners? One per line: name — qualification (only ones you can document).", "Siapa para praktisinya? Satu per baris: nama — kualifikasi (hanya yang bisa dibuktikan)."],
      ["Dr. Ayu Pratama — general dentist", "drg. Ayu Pratama — dokter gigi umum"],
      ["Name — role (qualification to confirm)\nName — role (qualification to confirm)", "Nama — peran (kualifikasi menyusul)\nNama — peran (kualifikasi menyusul)"],
      12,
      { long: true, list: true, show: ["Practitioner — looks after your visit\nAssistant — helps you prepare and book", "Praktisi — menangani kunjungan Anda\nAsisten — membantu persiapan dan janji temu"] },
    ),
    need(
      "visit",
      ["What are the opening hours and the address?", "Apa jam buka dan alamatnya?"],
      ["Mon–Sat 09:00–17:00, Jl. Sehat 8, Medan", "Sen–Sab 09.00–17.00, Jl. Sehat 8, Medan"],
      ["Opening hours, address and a map (details to add).", "Jam buka, alamat, dan peta (detail menyusul)."],
      10,
      { seen: new RegExp(`${HOURS_RE.source}|${ADDRESS_RE.source}`, "i"), show: ["Monday to Saturday, 09:00–17:00, 12 Example Street", "Senin sampai Sabtu, 09.00–17.00, Jl. Contoh No. 12"] },
    ),
    need(
      "booking",
      ["How do patients or clients book?", "Bagaimana pasien atau klien membuat janji?"],
      ["WhatsApp +62…, or a booking link", "WhatsApp +62…, atau tautan reservasi"],
      ["A Book a visit button that opens WhatsApp or a booking link you set once.", "Tombol Buat janji yang membuka WhatsApp atau tautan reservasi yang Anda atur sekali."],
      10,
      { show: ["Book by WhatsApp and we will confirm your time.", "Buat janji lewat WhatsApp dan kami konfirmasi waktunya."] },
    ),
    CONTACT,
    ASSETS,
  ],
  saas: [
    need(
      "problem",
      ["What problem does it solve, in one sentence, and for whom?", "Masalah apa yang diselesaikannya, dalam satu kalimat, dan untuk siapa?"],
      ["Helps small shops send invoices in under a minute", "Membantu toko kecil mengirim tagihan dalam kurang dari semenit"],
      ["One sentence in the form: helps [who] do [task] in less time.", "Satu kalimat berbentuk: membantu [siapa] melakukan [tugas] lebih cepat."],
      16,
      { show: ["It takes the busywork out of a task you repeat every week.", "Mengurangi kerja berulang dari tugas yang Anda lakukan setiap minggu."] },
    ),
    need(
      "features",
      ["What are the 3 most important things it does? One per line.", "Apa 3 hal terpenting yang dilakukannya? Satu per baris."],
      ["Create an invoice from a template\nSend it by WhatsApp\nSee who has paid", "Buat tagihan dari templat\nKirim lewat WhatsApp\nLihat siapa yang sudah membayar"],
      ["Main feature — the task it removes\nSecond feature — what it connects to\nThird feature — what you see afterwards", "Fitur utama — tugas yang dihilangkan\nFitur kedua — apa yang terhubung\nFitur ketiga — apa yang terlihat sesudahnya"],
      14,
      { long: true, list: true, show: ["Quick setup — start without a long form\nOne clear view — see what needs attention\nEasy sharing — send results to your team", "Penyiapan cepat — mulai tanpa formulir panjang\nSatu tampilan jelas — lihat yang perlu ditangani\nMudah dibagikan — kirim hasilnya ke tim"] },
    ),
    GENERAL_LINK(
      "Where do people sign up or try it (app link, waitlist form)?",
      "Di mana orang mendaftar atau mencobanya (tautan aplikasi, formulir daftar tunggu)?",
      "https://app.yourproduct.com/signup",
      "https://app.produkanda.com/daftar",
      "The main button opens a sign-up or waitlist link you set once.",
      "Tombol utama membuka tautan pendaftaran atau daftar tunggu yang Anda atur sekali.",
      14,
    ),
    need(
      "pricing",
      ["Is there a free plan, a trial or a waitlist? Any price already set?", "Apakah ada paket gratis, uji coba, atau daftar tunggu? Apakah harga sudah ditetapkan?"],
      ["Free for 10 invoices a month, Pro 99k", "Gratis 10 tagihan per bulan, Pro 99rb"],
      ["A waitlist form until pricing is set.", "Formulir daftar tunggu sampai harga ditetapkan."],
      8,
      { show: ["Pricing is coming soon. Join the list and we will tell you first.", "Harga segera diumumkan. Daftar dan Anda kami kabari lebih dulu."] },
    ),
    CONTACT,
    ASSETS,
  ],
  education: [
    need(
      "programmes",
      ["Which classes or programmes do you teach? One per line: name — level, length, price.", "Kelas atau program apa yang Anda ajarkan? Satu per baris: nama — tingkat, durasi, harga."],
      ["English for kids — ages 6–10, 3 months, 350k/month", "Bahasa Inggris anak — usia 6–10, 3 bulan, 350rb/bulan"],
      ["Programme 1 — level, length and price to add\nProgramme 2 — level, length and price to add", "Program 1 — tingkat, durasi, dan harga menyusul\nProgram 2 — tingkat, durasi, dan harga menyusul"],
      18,
      { long: true, list: true, show: ["Beginner class — for a first start\nIntermediate class — build on the basics\nExam preparation — focused practice", "Kelas pemula — untuk yang baru mulai\nKelas lanjutan — memperkuat dasar\nPersiapan ujian — latihan terarah"] },
    ),
    need(
      "teachers",
      ["Who teaches? One per line: name — subject or experience.", "Siapa yang mengajar? Satu per baris: nama — mata pelajaran atau pengalaman."],
      ["Pak Budi — maths, 10 years", "Pak Budi — matematika, 10 tahun"],
      ["Name — subject and one line\nName — subject and one line", "Nama — mata pelajaran dan satu kalimat\nNama — mata pelajaran dan satu kalimat"],
      10,
      { long: true, list: true, show: ["Lead teacher — teaches the core classes\nAssistant teacher — helps small groups", "Pengajar utama — mengampu kelas inti\nAsisten pengajar — mendampingi kelompok kecil"] },
    ),
    need(
      "schedule",
      ["When do classes run, and is there a free trial?", "Kapan kelas berlangsung, dan apakah ada kelas percobaan gratis?"],
      ["Weekdays 15:00–18:00; first class free", "Hari kerja 15.00–18.00; kelas pertama gratis"],
      ["A schedule block and a trial-class button (details to confirm).", "Blok jadwal dan tombol kelas percobaan (detail menyusul)."],
      8,
      { show: ["Classes run on weekday afternoons. Ask us about a trial class.", "Kelas berlangsung sore hari kerja. Tanyakan soal kelas percobaan."] },
    ),
    GENERAL_LINK(
      "Where should people sign up or ask (form, WhatsApp, link)?",
      "Di mana orang harus mendaftar atau bertanya (formulir, WhatsApp, tautan)?",
      "https://wa.me/62…",
      "https://wa.me/62…",
      "The Enrol button opens WhatsApp or a form link you set once.",
      "Tombol Daftar membuka WhatsApp atau tautan formulir yang Anda atur sekali.",
      8,
    ),
    CONTACT,
    ASSETS,
  ],
  travel: [
    need(
      "offers",
      ["What do you offer? One per line: room, package or tour — 'from' price.", "Apa yang Anda tawarkan? Satu per baris: kamar, paket, atau tur — harga mulai dari."],
      ["Garden villa — from 650k/night", "Villa taman — mulai 650rb/malam"],
      ["Room or package 1 — from price to add\nRoom or package 2 — from price to add", "Kamar atau paket 1 — harga mulai dari menyusul\nKamar atau paket 2 — harga mulai dari menyusul"],
      18,
      { long: true, list: true, show: ["A stay for two — price on request\nA family package — price on request", "Menginap berdua — tanya harga\nPaket keluarga — tanya harga"] },
    ),
    need(
      "where",
      ["Where is it, and how do people get there?", "Di mana lokasinya, dan bagaimana cara menuju ke sana?"],
      ["Ubud, 45 minutes from the airport", "Ubud, 45 menit dari bandara"],
      ["Address, a map and a short how-to-get-here note (to add).", "Alamat, peta, dan catatan singkat cara menuju lokasi (menyusul)."],
      10,
      { seen: ADDRESS_RE, show: ["12 Example Street, Your City. Ask us for the easiest route.", "Jl. Contoh No. 12, Kota Anda. Tanyakan rute termudah kepada kami."] },
    ),
    need(
      "includes",
      ["What is included (breakfast, transfer, guide)?", "Apa saja yang termasuk (sarapan, antar-jemput, pemandu)?"],
      ["Breakfast and airport pick-up", "Sarapan dan jemput bandara"],
      ["An 'included' list for each offer (items to confirm).", "Daftar 'sudah termasuk' untuk tiap penawaran (item menyusul)."],
      8,
      { show: ["Ask us what is included with each option.", "Tanyakan apa saja yang termasuk di tiap pilihan."] },
    ),
    need(
      "booking",
      ["How do guests book?", "Bagaimana tamu memesan?"],
      ["WhatsApp +62… with dates", "WhatsApp +62… dengan tanggal"],
      ["A WhatsApp enquiry button with dates pre-filled (number to add).", "Tombol tanya via WhatsApp dengan tanggal terisi (nomor menyusul)."],
      10,
      { show: ["Send your dates by WhatsApp and we will confirm.", "Kirim tanggal Anda lewat WhatsApp dan kami konfirmasi."] },
    ),
    CONTACT,
    ASSETS,
  ],
  property: [
    need(
      "projects",
      ["List 3 to 6 projects. One per line: name — location, size, year.", "Tuliskan 3 sampai 6 proyek. Satu per baris: nama — lokasi, luas, tahun."],
      ["Rumah Asri — Bekasi, 120 m², 2024", "Rumah Asri — Bekasi, 120 m², 2024"],
      ["Project 1 — location, size, year to add\nProject 2 — location, size, year to add\nProject 3 — location, size, year to add", "Proyek 1 — lokasi, luas, tahun menyusul\nProyek 2 — lokasi, luas, tahun menyusul\nProyek 3 — lokasi, luas, tahun menyusul"],
      18,
      { long: true, list: true, show: ["A family home — design and build\nA renovation — more room and more light\nA small commercial space — fit-out", "Rumah keluarga — desain dan bangun\nRenovasi — ruang lebih lega dan terang\nRuang usaha kecil — penataan interior"] },
    ),
    need(
      "process",
      ["What are the stages from first visit to handover?", "Apa saja tahapan dari kunjungan pertama sampai serah terima?"],
      ["Survey, design, permit, build, handover", "Survei, desain, izin, bangun, serah terima"],
      ["Four to five stages with what the client decides at each one (to confirm).", "Empat sampai lima tahap dengan keputusan klien di setiap tahap (menyusul)."],
      8,
      { show: ["Survey, design, agreement, building and handover.", "Survei, desain, kesepakatan, pembangunan, dan serah terima."] },
    ),
    need(
      "area",
      ["Which areas and kinds of projects do you take on?", "Area dan jenis proyek apa yang Anda kerjakan?"],
      ["Houses and renovations around Jabodetabek", "Rumah dan renovasi di sekitar Jabodetabek"],
      ["A line on service area and project size (to confirm).", "Satu kalimat tentang area layanan dan ukuran proyek (menyusul)."],
      8,
      { show: ["We take on homes and small commercial spaces. Ask if we cover your area.", "Kami mengerjakan rumah dan ruang usaha kecil. Tanyakan apakah wilayah Anda terjangkau."] },
    ),
    GENERAL_LINK(
      "How should clients request a site visit (form, WhatsApp, link)?",
      "Bagaimana klien meminta kunjungan lokasi (formulir, WhatsApp, tautan)?",
      "https://wa.me/62…",
      "https://wa.me/62…",
      "A Request a site visit button that opens a form or WhatsApp link you set once.",
      "Tombol Minta kunjungan lokasi yang membuka formulir atau tautan WhatsApp yang Anda atur sekali.",
      10,
    ),
    CONTACT,
    ASSETS,
  ],
  community: [
    need(
      "next",
      ["What is the next event or meeting (date, place)?", "Apa acara atau pertemuan berikutnya (tanggal, tempat)?"],
      ["Sat 14 Feb, 10:00, Taman Menteng", "Sab 14 Feb, 10.00, Taman Menteng"],
      ["An 'Next event' card with date, place and register button (details to add).", "Kartu 'Acara berikutnya' dengan tanggal, tempat, dan tombol daftar (detail menyusul)."],
      18,
      { show: ["Monthly meetup — date and place to be announced", "Temu bulanan — tanggal dan tempat segera diumumkan"] },
    ),
    GENERAL_LINK(
      "How do people join (link, form, group chat)?",
      "Bagaimana orang bergabung (tautan, formulir, grup chat)?",
      "https://chat.whatsapp.com/…",
      "https://chat.whatsapp.com/…",
      "The Join button opens a group link or form you set once.",
      "Tombol Gabung membuka tautan grup atau formulir yang Anda atur sekali.",
      14,
    ),
    need(
      "about",
      ["Why does the group exist, in two sentences?", "Mengapa kelompok ini ada, dalam dua kalimat?"],
      ["We run on Saturdays to make morning runs friendlier", "Kami berlari setiap Sabtu agar lari pagi lebih ramah"],
      ["A two-sentence 'why we exist' note in the group's own voice (to write).", "Dua kalimat 'mengapa kami ada' dengan suara kelompok sendiri (perlu ditulis)."],
      8,
      { show: ["We meet to share what we love. Newcomers are welcome.", "Kami berkumpul untuk berbagi hal yang kami sukai. Pendatang baru disambut."] },
    ),
    need(
      "past",
      ["Do you have photos or notes from a past event?", "Apakah ada foto atau catatan dari acara sebelumnya?"],
      ["12 photos from the January meetup", "12 foto dari pertemuan Januari"],
      ["A small photo grid from a freely licensed source, until your own photos arrive.", "Kisi foto kecil dari sumber berlisensi bebas, sampai foto Anda sendiri ada."],
      6,
      { show: ["Photos from our last meetup", "Foto dari pertemuan terakhir kami"] },
    ),
    CONTACT,
    ASSETS,
  ],
  nonprofit: [
    need(
      "programs",
      ["List your 2 to 4 programmes. One per line: name — who it helps and what it does.", "Tuliskan 2 sampai 4 program Anda. Satu per baris: nama — siapa yang dibantu dan apa yang dilakukan."],
      ["Little Readers — weekly reading classes for 40 children\nClean Water — wells for two villages", "Si Kecil Membaca — kelas baca mingguan untuk 40 anak\nAir Bersih — sumur untuk dua desa"],
      ["Programme 1 — who it helps and what it does\nProgramme 2 — who it helps and what it does\nProgramme 3 — who it helps and what it does", "Program 1 — siapa yang dibantu dan apa yang dilakukan\nProgram 2 — siapa yang dibantu dan apa yang dilakukan\nProgram 3 — siapa yang dibantu dan apa yang dilakukan"],
      18,
      { long: true, list: true, show: ["Learning support — help for children who need it\nCommunity care — practical help for families\nVolunteer days — join in and help", "Bantuan belajar — untuk anak yang membutuhkan\nKepedulian warga — bantuan nyata untuk keluarga\nHari relawan — ikut turun membantu"] },
    ),
    GENERAL_LINK(
      "Where do people donate (payment link, campaign page, bank transfer page)?",
      "Di mana orang berdonasi (tautan pembayaran, halaman kampanye, halaman transfer bank)?",
      "https://donate.yourcause.org",
      "https://donasi.yayasananda.org",
      "The Donate button opens a payment page or a transfer-details page you set once.",
      "Tombol Donasi membuka halaman pembayaran atau halaman rincian transfer yang Anda atur sekali.",
      16,
    ),
    need(
      "impact",
      ["What is one result or number you can document, and may you show it?", "Apa satu hasil atau angka yang bisa Anda dokumentasikan, dan boleh ditampilkan?"],
      ["Since 2021: 120 children reading at grade level (from our own reports)", "Sejak 2021: 120 anak membaca sesuai tingkat kelas (dari laporan kami sendiri)"],
      ["One documented result with its source and date (to confirm; never an estimate).", "Satu hasil terdokumentasi lengkap dengan sumber dan tanggalnya (menyusul; jangan perkiraan)."],
      10,
      { show: ["Our results will be published here as we document them.", "Hasil kegiatan akan kami tampilkan di sini begitu tercatat."] },
    ),
    need(
      "legal",
      ["Is it a registered foundation or organisation, and can you show the registration?", "Apakah ini yayasan atau organisasi terdaftar, dan bisakah Anda menunjukkan bukti pendaftarannya?"],
      ["Registered foundation, decree no. … (Kemenkumham)", "Yayasan terdaftar, SK no. … (Kemenkumham)"],
      ["A short transparency note about status and registration (details to confirm).", "Catatan transparansi singkat tentang status dan pendaftaran (detail menyusul)."],
      8,
      { show: ["Registration details and reports will be published here.", "Data pendaftaran dan laporan akan ditampilkan di sini."] },
    ),
    need(
      "volunteer",
      ["How can people volunteer or partner with you?", "Bagaimana orang bisa menjadi relawan atau bermitra dengan Anda?"],
      ["Fill in a short form; we meet new volunteers monthly", "Isi formulir singkat; kami bertemu relawan baru setiap bulan"],
      ["A short 'get involved' block with a form or message link (to confirm).", "Blok singkat 'ikut terlibat' dengan formulir atau tautan pesan (menyusul)."],
      6,
      { show: ["Join one of our activities. Send us a message and we will tell you how.", "Ikut salah satu kegiatan kami. Kirim pesan dan kami jelaskan caranya."] },
    ),
    CONTACT,
    ASSETS,
  ],
  events: [
    need(
      "when",
      ["When and where is it? Date, time and venue.", "Kapan dan di mana? Tanggal, waktu, dan tempat."],
      ["Sat 14 March 2027, 09:00–17:00, Balai Kota, Bandung", "Sabtu 14 Maret 2027, 09.00–17.00, Balai Kota, Bandung"],
      ["Date, time and venue in the hero and in a sticky info bar (details to add).", "Tanggal, waktu, dan tempat di hero dan di bilah info yang menempel (detail menyusul)."],
      16,
      { seen: DATE_RE, show: ["Date and venue to be announced.", "Tanggal dan tempat segera diumumkan."] },
    ),
    GENERAL_LINK(
      "Where do people get tickets or register (ticket platform, form, WhatsApp)?",
      "Di mana orang membeli tiket atau mendaftar (platform tiket, formulir, WhatsApp)?",
      "https://tickets.yourevent.com",
      "https://tiket.acaraanda.com",
      "The Get tickets button opens a ticketing or registration link you set once.",
      "Tombol Beli tiket membuka tautan tiket atau pendaftaran yang Anda atur sekali.",
      16,
    ),
    need(
      "schedule",
      ["What is the programme? One per line: time — session.", "Apa susunan acaranya? Satu per baris: waktu — sesi."],
      ["09:00 — Doors open\n10:00 — Opening talk\n13:00 — Workshops", "09.00 — Pintu dibuka\n10.00 — Pembukaan\n13.00 — Lokakarya"],
      ["Opening — time to add\nMain session — time to add\nWorkshop or performance — time to add\nClosing — time to add", "Pembukaan — jam menyusul\nSesi utama — jam menyusul\nLokakarya atau pertunjukan — jam menyusul\nPenutup — jam menyusul"],
      14,
      { long: true, list: true, show: ["Opening — time to be announced\nMain session — time to be announced\nWorkshop or performance — time to be announced\nClosing — time to be announced", "Pembukaan — jam segera diumumkan\nSesi utama — jam segera diumumkan\nLokakarya atau pertunjukan — jam segera diumumkan\nPenutup — jam segera diumumkan"] },
    ),
    need(
      "speakers",
      ["Who are the speakers, performers or hosts? One per line: name — role.", "Siapa pembicara, pengisi acara, atau pembawanya? Satu per baris: nama — peran."],
      ["Dr. Sari Wulandari — keynote\nBand Senja — closing set", "Dr. Sari Wulandari — keynote\nBand Senja — penampilan penutup"],
      ["Name — role and one line\nName — role and one line\nName — role and one line", "Nama — peran dan satu kalimat\nNama — peran dan satu kalimat\nNama — peran dan satu kalimat"],
      10,
      { long: true, list: true, show: ["Guest speaker — to be announced\nHost — to be announced\nPerformer — to be announced", "Pembicara tamu — segera diumumkan\nPembawa acara — segera diumumkan\nPengisi acara — segera diumumkan"] },
    ),
    need(
      "price",
      ["What ticket types and prices are there, or is it free?", "Apa saja jenis dan harga tiketnya, atau gratis?"],
      ["Early bird 150k, regular 200k, students free", "Early bird 150rb, reguler 200rb, pelajar gratis"],
      ["Two ticket cards with what each includes (names and prices to add).", "Dua kartu tiket dengan apa yang termasuk (nama dan harga menyusul)."],
      8,
      { seen: PRICE_RE, show: ["Regular ticket — price to be announced\nEarly ticket — price to be announced", "Tiket reguler — harga segera diumumkan\nTiket early bird — harga segera diumumkan"] },
    ),
    CONTACT,
    ASSETS,
  ],
  realestate: [
    need(
      "listings",
      ["List 3 to 6 properties. One per line: title — type, area, size, price.", "Tuliskan 3 sampai 6 properti. Satu per baris: judul — jenis, area, luas, harga."],
      ["Rumah Asri — house, Bekasi, 120 m², Rp 1.2 billion", "Rumah Asri — rumah, Bekasi, 120 m², Rp 1,2 miliar"],
      ["Listing 1 — type, area, size and price to add\nListing 2 — type, area, size and price to add\nListing 3 — type, area, size and price to add", "Properti 1 — jenis, area, luas, dan harga menyusul\nProperti 2 — jenis, area, luas, dan harga menyusul\nProperti 3 — jenis, area, luas, dan harga menyusul"],
      18,
      { long: true, list: true, show: ["A family house — price on request\nA city apartment — price on request\nA plot of land — price on request", "Rumah keluarga — tanya harga\nApartemen di kota — tanya harga\nSebidang tanah — tanya harga"] },
    ),
    GENERAL_LINK(
      "How should people ask about a listing or book a viewing (WhatsApp link, form)?",
      "Bagaimana orang bertanya tentang properti atau menjadwalkan kunjungan (tautan WhatsApp, formulir)?",
      "https://wa.me/62…",
      "https://wa.me/62…",
      "The Book a viewing button opens a WhatsApp or form link you set once.",
      "Tombol Jadwalkan kunjungan membuka tautan WhatsApp atau formulir yang Anda atur sekali.",
      12,
    ),
    need(
      "areas",
      ["Which areas and types of property do you cover?", "Area dan jenis properti apa yang Anda tangani?"],
      ["Houses and apartments in South Jakarta and Depok", "Rumah dan apartemen di Jakarta Selatan dan Depok"],
      ["A line on the areas and property types covered (to confirm).", "Satu kalimat tentang area dan jenis properti yang ditangani (menyusul)."],
      8,
      { show: ["Houses, apartments and land. Ask us about your area.", "Rumah, apartemen, dan tanah. Tanyakan wilayah Anda kepada kami."] },
    ),
    need(
      "people",
      ["Who is the agent or team? One per line: name — role, licence if any.", "Siapa agen atau timnya? Satu per baris: nama — peran, lisensi jika ada."],
      ["Budi Santoso — senior agent, 8 years", "Budi Santoso — agen senior, 8 tahun"],
      ["Name — role (licence or experience to confirm)\nName — role (licence or experience to confirm)", "Nama — peran (lisensi atau pengalaman menyusul)\nNama — peran (lisensi atau pengalaman menyusul)"],
      8,
      { long: true, list: true, show: ["Agent — your contact for viewings", "Agen — kontak Anda untuk jadwal melihat"] },
    ),
    need(
      "process",
      ["What are the steps from first viewing to handover, and what do you charge?", "Apa tahapan dari kunjungan pertama sampai serah terima, dan berapa biaya Anda?"],
      ["Viewing, offer, legal check, signing, handover; fee is 2% paid by the seller", "Kunjungan, penawaran, pengecekan legal, penandatanganan, serah terima; biaya 2% dibayar penjual"],
      ["Four to five steps and a fees note (to confirm).", "Empat sampai lima langkah dan catatan biaya (menyusul)."],
      6,
      { show: ["Viewing, offer, paperwork, signing and handover. Ask us about fees.", "Melihat, menawar, mengurus dokumen, tanda tangan, dan serah terima. Tanyakan soal biaya."] },
    ),
    CONTACT,
    ASSETS,
  ],
  general: [
    need(
      "offer",
      ["What exactly do you offer? Three things, one per line.", "Apa persisnya yang Anda tawarkan? Tiga hal, satu per baris."],
      ["Handmade candles\nGift sets\nCustom orders", "Lilin buatan tangan\nSet hadiah\nPesanan khusus"],
      ["Offer 1 — one line\nOffer 2 — one line\nOffer 3 — one line", "Penawaran 1 — satu kalimat\nPenawaran 2 — satu kalimat\nPenawaran 3 — satu kalimat"],
      18,
      { long: true, list: true, show: ["Our main offer\nA smaller option\nCustom requests", "Penawaran utama kami\nPilihan yang lebih ringkas\nPermintaan khusus"] },
    ),
    GENERAL_LINK(
      "What is the one link the main button should open?",
      "Tautan apa yang harus dibuka tombol utama?",
      "https://wa.me/62…",
      "https://wa.me/62…",
      "The main button opens a link you set once.",
      "Tombol utama membuka tautan yang Anda atur sekali.",
      12,
    ),
    need(
      "proof",
      ["What is one fact or result you can show (years in business, clients, something documented)?", "Apa satu fakta atau hasil yang bisa Anda tunjukkan (lama usaha, klien, sesuatu yang terdokumentasi)?"],
      ["Open since 2019, 300 orders shipped", "Berdiri sejak 2019, 300 pesanan terkirim"],
      ["One true fact in the intro (to confirm).", "Satu fakta yang benar di bagian pengantar (menyusul)."],
      8,
      { show: ["We will add real results here as we document them.", "Hasil nyata akan kami tambahkan di sini begitu tercatat."] },
    ),
    need(
      "different",
      ["What makes you different, in one sentence?", "Apa yang membedakan Anda, dalam satu kalimat?"],
      ["Everything is made to order in small batches", "Semuanya dibuat sesuai pesanan dalam jumlah kecil"],
      ["A one-line difference statement (to write).", "Satu kalimat pembeda (perlu ditulis)."],
      6,
      { show: ["We keep things simple and clear.", "Kami membuat semuanya sederhana dan jelas."] },
    ),
    CONTACT,
    ASSETS,
  ],
};

// ---------------------------------------------------------------- short names

// A few words for each need, for the quality meter and the checklist.
const LABELS: Record<string, L> = {
  link: ["The main link", "Tautan utama"], rules: ["The basic rules", "Aturan dasar"], heroes: ["Heroes and what they do", "Pahlawan dan kemampuannya"],
  platform: ["Where it runs and the price", "Platform dan harga"], community: ["Community link", "Tautan komunitas"], contact: ["A way to contact you", "Cara menghubungi Anda"],
  assets: ["Logo and pictures", "Logo dan gambar"], featured: ["Videos or series to feature", "Video atau serial unggulan"], about: ["Who is behind it", "Siapa di baliknya"],
  cadence: ["Upload schedule", "Jadwal unggah"], menu: ["Menu with prices", "Menu beserta harga"], hours: ["Opening hours", "Jam buka"],
  address: ["Address and map", "Alamat dan peta"], order: ["How people order", "Cara memesan"], products: ["Products with prices", "Produk beserta harga"],
  delivery: ["Delivery and returns", "Pengiriman dan retur"], difference: ["What makes it different", "Yang membedakan"], work: ["Projects to show", "Proyek untuk ditampilkan"],
  services: ["Services", "Layanan"], availability: ["Availability and budget", "Ketersediaan dan anggaran"], clients: ["Clients and one result", "Klien dan satu hasil"],
  people: ["The people", "Orang-orangnya"], booking: ["How to book", "Cara memesan jadwal"], problem: ["The problem it solves", "Masalah yang diselesaikan"],
  features: ["Key features", "Fitur utama"], pricing: ["Pricing or waitlist", "Harga atau daftar tunggu"], programmes: ["Programmes", "Program"],
  teachers: ["Teachers", "Pengajar"], schedule: ["Schedule and trial", "Jadwal dan uji coba"], offers: ["Rooms or packages", "Kamar atau paket"],
  where: ["Location and directions", "Lokasi dan arah"], includes: ["What is included", "Yang termasuk"], projects: ["Projects to show", "Proyek untuk ditampilkan"],
  process: ["The process", "Prosesnya"], area: ["Area served", "Area layanan"], next: ["The next event", "Acara berikutnya"], past: ["Past event photos", "Foto acara lalu"],
  offer: ["What you offer", "Yang Anda tawarkan"], proof: ["One true fact", "Satu fakta yang benar"], different: ["What makes you different", "Yang membedakan Anda"],
  visit: ["Hours and address", "Jam buka dan alamat"],
  programs: ["Programmes", "Program"], impact: ["One documented result", "Satu hasil terdokumentasi"], legal: ["Registration and status", "Status dan pendaftaran"],
  volunteer: ["How to volunteer", "Cara menjadi relawan"], when: ["Date, time and venue", "Tanggal, waktu, dan tempat"], speakers: ["Speakers or performers", "Pembicara atau pengisi acara"],
  price: ["Ticket types and prices", "Jenis dan harga tiket"], listings: ["Listings with prices", "Properti beserta harga"], areas: ["Areas you cover", "Area yang Anda layani"],
};
const LINK_LABELS: Partial<Record<ArchetypeId, L>> = {
  game: ["Link to play", "Tautan untuk bermain"], creator: ["Channel link", "Tautan kanal"], shop: ["Where to buy", "Tempat membeli"], portfolio: ["Link to more work", "Tautan karya lainnya"],
  pro: ["How to start", "Cara memulai"], saas: ["Sign-up link", "Tautan pendaftaran"], education: ["Where to sign up", "Tempat mendaftar"], property: ["Site-visit request", "Permintaan kunjungan"],
  community: ["Group link", "Tautan grup"], general: ["Main action link", "Tautan aksi utama"],
  nonprofit: ["Donation link", "Tautan donasi"], events: ["Ticket or sign-up link", "Tautan tiket atau pendaftaran"], realestate: ["How to enquire", "Cara bertanya"],
};
export const labelOf = (kind: ArchetypeId, n: Need): L =>
  (n.key === "link"
    ? LINK_LABELS[kind]
    : kind === "community" && n.key === "about"
      ? (["Why the group exists", "Mengapa kelompok ini ada"] as L)
      : kind === "events" && n.key === "schedule"
        ? (["The programme", "Susunan acara"] as L)
        : kind === "realestate" && n.key === "people"
          ? (["Who the agent is", "Siapa agennya"] as L)
          : undefined) ??
  LABELS[n.key] ??
  n.ask;

// ---------------------------------------------------------------- facts

export interface FactsInput {
  businessName?: string;
  description: string;
  audience?: string;
  goal?: string;
  content?: string;
  extra?: string;
  facts?: Record<string, string>;
}

const clean = (s: string | undefined) => (s ?? "").replace(/\s+/g, " ").trim();
const allText = (r: FactsInput): string =>
  [r.businessName, r.description, r.audience, r.goal, r.content, r.extra, ...Object.values(r.facts ?? {})].map(clean).filter(Boolean).join(" \n ");

// Text the owner wrote about themselves, without the facts block (used to detect cues).
const ownerText = (r: FactsInput) => [r.businessName, r.description, r.audience, r.goal, r.content, r.extra].map(clean).filter(Boolean).join(" \n ");

export const firstUrl = (s: string): string => (s.match(URL_RE)?.[0] ?? "").replace(/[.,;]+$/, "");
export const firstContact = (s: string): string => s.match(EMAIL_RE)?.[0] ?? s.match(PHONE_RE)?.[0] ?? (s.match(HANDLE_RE)?.[0] ?? "").trim();

export interface NeedState {
  need: Need;
  have: boolean;
  value: string; // the owner's answer ("" when missing)
  items: string[]; // the answer split into lines, when it is a list
}

const splitItems = (v: string): string[] =>
  v
    .split(/\r?\n|;/)
    .map((x) => x.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, "").trim())
    .filter(Boolean)
    .slice(0, 10);

// Letters and digits only, so line breaks and capitals do not hide a copy.
const bare = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");

export function needStates(r: FactsInput, kind: ArchetypeId): NeedState[] {
  const text = ownerText(r);
  const told = bare(r.description ?? "");
  return (NEEDS[kind] ?? NEEDS.general).map((n) => {
    let value = (r.facts?.[n.key] ?? "").trim();
    let have = value.length >= 3;
    if (!have && n.key === "link") {
      value = firstUrl(text);
      have = value.length > 0;
    } else if (!have && n.key === "contact") {
      value = firstContact(text);
      have = value.length > 0 || Boolean(n.seen?.test(text));
    } else if (!have && n.seen?.test(text)) {
      have = true; // the description already covers it, but we have no clean value to quote
    }
    // A paragraph of the description pasted into a field is still the owner's rough notes: one line, to
    // be rewritten, never quoted on a page.
    if (value.length > 110 && /[.!?]\s/.test(value) && told.includes(bare(value))) return { need: n, have, value: value.replace(/\s*\n\s*/g, " "), items: [] };
    return { need: n, have, value: have ? value : "", items: n.list && value ? splitItems(value) : [] };
  });
}

// ---------------------------------------------------------------- readiness

export type Grade = "thin" | "fair" | "strong";
export interface Readiness {
  score: number; // 0-100
  grade: Grade;
  missing: { need: Need; gain: number }[]; // most valuable first
  haveCount: number;
  total: number;
}

const wordCount = (s: string | undefined) => (s ?? "").split(/\s+/).filter(Boolean).length;

export function readiness(r: FactsInput, kind: ArchetypeId): Readiness {
  const states = needStates(r, kind);
  const sumW = states.reduce((a, s) => a + s.need.weight, 0) || 1;
  const NEED_POINTS = 64;
  const w = wordCount(r.description);
  const descPts = Math.min(20, Math.round((Math.min(w, 35) / 35) * 20));
  const audPts = clean(r.audience).length >= 4 ? 8 : 0;
  const goalPts = clean(r.goal).length >= 4 ? 8 : 0;
  const gains = states.map((s) => ({ need: s.need, have: s.have, gain: Math.round((s.need.weight / sumW) * NEED_POINTS) }));
  const needPts = gains.filter((g) => g.have).reduce((a, g) => a + g.gain, 0);
  const score = Math.max(0, Math.min(100, descPts + audPts + goalPts + needPts));
  const grade: Grade = score >= 75 ? "strong" : score >= 45 ? "fair" : "thin";
  return {
    score,
    grade,
    missing: gains.filter((g) => !g.have).sort((a, b) => b.gain - a.gain).map((g) => ({ need: g.need, gain: g.gain })),
    haveCount: states.filter((s) => s.have).length,
    total: states.length,
  };
}

export const GRADE_LABEL: Record<Grade, L> = {
  thin: ["Needs more detail", "Perlu lebih banyak detail"],
  fair: ["Good start", "Awal yang baik"],
  strong: ["Strong brief", "Brief yang kuat"],
};

// ---------------------------------------------------------------- pages and features that fit

// Words in the owner's own text that make an otherwise odd page or feature right.
const CUES: Record<string, RegExp> = {
  Menu: /\bmenu\b|\bfood\b|\bdrinks?\b|\bmakan|\bminum|\bkafe\b|\bcafe\b|restoran|restaurant|\bkopi\b|coffee/i,
  Products: /\bproducts?\b|produk|\bmerch|\bstore\b|\bshop\b|\btoko\b|\bjual|\bsell|\bbuy\b|\bbeli\b/i,
  Services: /\bservices?\b|layanan|\bjasa\b|consult|konsultasi|\bclients?\b|\bklien\b/i,
  Pricing: /\bpric(?:e|es|ing)\b|\bharga\b|\bpaket\b|\bplans?\b|subscription|langganan|premium|\bpaid\b|berbayar|\$\s?\d|\brp\.?\s?\d/i,
  Portfolio: /portfolio|portofolio|case stud|\bprojects?\b|\bproyek\b/i,
  Careers: /\bcareers?\b|\bkarier\b|\bhiring\b|lowongan|recruit/i,
  Team: /\bteam\b|\btim\b|\bfounders?\b|\bdevelopers?\b|\bstudio\b/i,
  "Booking / appointments": /\bbook(?:ing|ings)?\b|appointment|reservasi|reservation|janji temu|\bjadwal\b/i,
  "Online shop": /\bshop\b|\bstore\b|\btoko\b|\bjual|\bsell|checkout|\bcart\b|keranjang|\bmerch/i,
  "Pricing table": /\bpric(?:e|es|ing)\b|\bharga\b|\bpaket\b|\bplans?\b|subscription|langganan|premium/i,
  "Maps / locations": /\baddress\b|\balamat\b|\blocation\b|\blokasi\b|\bmap\b|\bpeta\b|\boutlet\b|\bbranch\b|\bcabang\b|\boffline\b|\bvisit\b/i,
  "User accounts / login": /\blogin\b|\bsign ?in\b|\baccount\b|\bakun\b|\bmember/i,
  "App download links": /\bapp\b|\baplikasi\b|play store|app store|\bandroid\b|\bios\b/i,
  Gallery: /\bgallery\b|\bgaleri\b|\bphotos?\b|\bfoto\b/i,
  Events: /\bevents?\b|\bacara\b|\bturnamen|tournament|\bmeetup\b/i,
  Videos: /\bvideos?\b|youtube|\btrailer\b|\bgameplay\b/i,
};

interface Unfit {
  pages: Record<string, string>; // page -> why it does not fit (English)
  features: Record<string, string>;
  core: string[]; // pages that fit best, used when an unfit page is swapped out
}
const NONE: Unfit = { pages: {}, features: {}, core: [] };

const UNFIT: Partial<Record<ArchetypeId, Unfit>> = {
  game: {
    pages: {
      Menu: "a game has no food or price menu",
      Services: "a game offers play, not services",
      Products: "there is no catalogue of goods to browse",
      Pricing: "there are no plans to compare yet",
      Portfolio: "a game page shows heroes and gameplay, not client work",
      Careers: "recruiting is not what visitors come for",
    },
    features: {
      "Booking / appointments": "nobody books a time slot to play a game",
      "Online shop": "no checkout is needed unless the game sells items",
      "Pricing table": "no plans to compare unless the game has paid tiers",
      "Maps / locations": "a game is played online; no map is needed",
    },
    core: ["How to play", "Characters", "Community", "Updates", "About", "Videos"],
  },
  creator: {
    pages: { Menu: "a channel has no menu", Pricing: "a channel has no plans to compare", Careers: "visitors come to watch, not to apply" },
    features: { "Booking / appointments": "nobody books a slot to watch videos", "Pricing table": "no plans to compare", "Maps / locations": "a channel is not tied to a place" },
    core: ["Videos", "About", "Community", "Contact"],
  },
  saas: {
    pages: { Menu: "a software product has no menu" },
    features: { "Booking / appointments": "a product page asks for sign-ups, not time slots", "Maps / locations": "software is not tied to a place" },
    core: ["Pricing", "FAQ", "About", "Contact"],
  },
  food: {
    pages: { Portfolio: "a food place shows a menu and photos, not client projects", Services: "visitors look for a menu, not services", Pricing: "prices belong on the menu" },
    features: { "Pricing table": "prices belong on the menu", "User accounts / login": "most food places do not need accounts", "App download links": "no app was mentioned" },
    core: ["Menu", "Gallery", "Contact", "About"],
  },
  shop: {
    pages: { Menu: "a shop lists products, not a menu", Portfolio: "a shop shows products, not client projects", Services: "visitors come for products" },
    features: { "Booking / appointments": "customers buy rather than book", "Pricing table": "prices belong on each product" },
    core: ["Products", "FAQ", "Contact", "About"],
  },
  portfolio: {
    pages: { Menu: "a portfolio has no menu", Careers: "visitors come to see work and hire, not to apply" },
    features: { "Online shop": "no checkout is needed unless you sell items", "Pricing table": "pricing is discussed per project" },
    core: ["Portfolio", "About", "Contact", "Services"],
  },
  pro: {
    pages: { Menu: "a service business has no menu" },
    features: { "Online shop": "no checkout is needed for a service business" },
    core: ["Services", "About", "Contact", "FAQ"],
  },
  local: {
    pages: { Menu: "this is not a food place, so no menu is needed", Videos: "visitors come to book, not to watch" },
    features: { "User accounts / login": "customers book rather than sign in" },
    core: ["Services", "Gallery", "Contact", "About"],
  },
  health: {
    pages: { Menu: "a clinic has no menu", Products: "a clinic lists services", Portfolio: "client work is not shown in this kind of practice" },
    features: { "Online shop": "no checkout is needed", "Pricing table": "prices are discussed per case" },
    core: ["Services", "Team", "FAQ", "Contact"],
  },
  education: {
    pages: { Menu: "a school has no menu", Portfolio: "visitors look for programmes, not client work" },
    features: { "Maps / locations": "only needed for in-person classes" },
    core: ["Services", "Team", "FAQ", "Contact"],
  },
  travel: {
    pages: { Menu: "a stay is described by rooms and packages", Portfolio: "visitors look for places and rooms" },
    features: { "User accounts / login": "guests ask or book rather than sign in" },
    core: ["Services", "Gallery", "FAQ", "Contact"],
  },
  property: {
    pages: { Menu: "a property business has no menu", Products: "projects are shown in the portfolio" },
    features: { "Online shop": "no checkout is needed" },
    core: ["Portfolio", "About", "FAQ", "Contact"],
  },
  nonprofit: {
    pages: { Menu: "a foundation has no menu", Products: "support is given as a donation, not bought from a shop", Pricing: "donations are not priced like plans", Portfolio: "a foundation shows programmes and impact, not client work", Careers: "volunteering matters more here than jobs" },
    features: { "Online shop": "no checkout is needed; donations are handled separately", "Booking / appointments": "supporters give or sign up, they do not book slots", "Pricing table": "donations are not priced like plans" },
    core: ["Programs", "Donate", "About", "Gallery"],
  },
  events: {
    pages: { Menu: "an event site shows a schedule, not a menu", Services: "visitors look for the programme and tickets", Portfolio: "an event shows its programme, not client work", Careers: "visitors come to attend, not to apply", Products: "tickets are the only thing sold" },
    features: { "Online shop": "tickets are enough; no shop is needed", "Booking / appointments": "attendees register or buy tickets instead", "User accounts / login": "a ticket link is simpler than accounts" },
    core: ["Schedule", "Tickets", "FAQ", "Gallery"],
  },
  realestate: {
    pages: { Menu: "a property agent has no menu", Products: "listings are shown on the Listings page", Portfolio: "listings take the place of a portfolio", Services: "visitors look for properties first", Pricing: "prices belong on each listing", Careers: "visitors come to find a property" },
    features: { "Online shop": "no checkout is needed", "Pricing table": "prices belong on each listing", "User accounts / login": "enquiries are simpler than accounts" },
    core: ["Listings", "About", "FAQ", "Contact"],
  },
  community: {
    pages: { Menu: "a community has no menu", Products: "visitors come to join", Services: "visitors come to join", Pricing: "joining is the action" },
    features: { "Online shop": "no checkout is needed", "Booking / appointments": "people register for events, not book slots", "Pricing table": "joining is the action" },
    core: ["Events", "About", "Gallery", "Contact"],
  },
};

export interface Adjustment {
  item: string;
  kind: "page" | "feature" | "add";
  why: string;
  swappedFor?: string;
}
export interface Plan {
  pages: string[];
  features: string[];
  adjustments: Adjustment[];
}

// Drop pages and features that do not fit this kind of site (unless the owner's
// own words call for them) and swap each dropped page for one that does.
export function reconcile(r: FactsInput & { pages: string[]; features: string[] }, kind: ArchetypeId, secondary: ArchetypeId | null = null): Plan {
  const rules = UNFIT[kind] ?? NONE;
  const text = ownerText(r);
  // A mixed site keeps whatever the second kind also needs ("a bakery that teaches classes" keeps Services).
  const second = secondary ? ARCHETYPES.find((a) => a.id === secondary) : undefined;
  const wanted = (item: string) => (CUES[item] ? CUES[item].test(text) : false) || Boolean(second?.pages.includes(item) || second?.features.includes(item));
  const adjustments: Adjustment[] = [];
  const pages: string[] = [];
  for (const p of r.pages) {
    const why = rules.pages[p];
    if (why && !wanted(p)) adjustments.push({ item: p, kind: "page", why });
    else pages.push(p);
  }
  for (const a of adjustments) {
    if (a.kind !== "page") continue;
    const target = rules.core.find((c) => !pages.includes(c) && !r.pages.includes(c));
    if (target) {
      pages.push(target);
      a.swappedFor = target;
    }
  }
  const features: string[] = [];
  for (const f of r.features) {
    const why = rules.features[f];
    if (why && !wanted(f)) adjustments.push({ item: f, kind: "feature", why });
    else features.push(f);
  }
  // A contact form needs a page to live on.
  if (features.includes("Contact form") && !pages.includes("Contact")) {
    pages.push("Contact");
    adjustments.push({ item: "Contact", kind: "add", why: "you chose a contact form and it needs a page to live on" });
  }
  // When pages were swapped, put them in the order that suits this kind of site (the suggested order first).
  if (adjustments.some((a) => a.kind === "page" || a.kind === "add")) {
    const order = ARCHETYPES.find((a) => a.id === kind)?.pages ?? [];
    const rank = (p: string) => (order.includes(p) ? order.indexOf(p) : 100);
    pages.sort((a, b) => (a === "Home" ? -1 : b === "Home" ? 1 : rank(a) - rank(b)));
  }
  return { pages, features, adjustments };
}

// ---------------------------------------------------------------- helpers for the writers

export const EXAMPLE_TAG = "Example — replace";
// The sample a visitor reads: never a description of what should be there.
export const exampleOf = (n: Need, lang: SpecLang): string => pick(n.show ?? n.example, lang);
export const askOf = (n: Need, lang: SpecLang): string => pick(n.ask, lang);

// The needs of a kind as a map, so a writer can ask for one by key.
export function stateMap(states: NeedState[]): Record<string, NeedState> {
  return Object.fromEntries(states.map((s) => [s.need.key, s]));
}

// For a mixed site: every fact of the second kind the owner already answered, plus the two it
// most needs that the first kind does not already ask for.
export function crossNeeds(r: FactsInput, kind: ArchetypeId, secondary: ArchetypeId | null): NeedState[] {
  if (!secondary || secondary === kind) return [];
  const own = new Set(NEEDS[kind].map((n) => n.key));
  const skip = new Set(["contact", "assets", "link"]);
  const all = needStates(r, secondary).filter((st) => !own.has(st.need.key) && !skip.has(st.need.key));
  const answered = all.filter((st) => st.have && st.value);
  const missing = all.filter((st) => !st.have).sort((a, b) => b.need.weight - a.need.weight).slice(0, 2);
  return [...answered, ...missing].slice(0, 4);
}

export { allText as factsText };
