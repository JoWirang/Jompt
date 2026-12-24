// Smart suggestions for the Spec form and both Spec writers. Pure functions and
// small tables only, so the form can run them in the browser (no server cost)
// and the writers can reuse the same knowledge on the server.
//
// An "archetype" is a rough kind of site (a creator channel, a cafe, a
// freelancer portfolio...). From the words in the description we pick one and
// derive sensible pages, features, a main action, a mood for the colours and
// the questions worth asking when the owner told us very little.

export type SpecLang = "en" | "id";
export type L = readonly [string, string]; // [English, Indonesian]
export const pick = (l: L, lang: SpecLang): string => (lang === "id" ? l[1] : l[0]);

export type ArchetypeId =
  | "creator"
  | "food"
  | "shop"
  | "portfolio"
  | "pro"
  | "local"
  | "health"
  | "saas"
  | "education"
  | "travel"
  | "property"
  | "community"
  | "nonprofit"
  | "events"
  | "realestate"
  | "game"
  | "general";

export interface Mood {
  name: L;
  why: L;
  ink: string;
  bg: string;
  surface: string;
  muted: string;
  border: string;
  accent: string;
  accent2: string;
  heading: string; // free Google font
  body: string; // free Google font
  tags: string[]; // tones this palette suits (lower case)
  hints: string[]; // words in the description that point at this palette
}

export interface Archetype {
  id: ArchetypeId;
  label: L;
  words: string[]; // English and Indonesian words that point at this kind of site
  siteTypes: string[]; // template site types that suggest it when the text says nothing
  pages: string[];
  features: string[];
  goals: L[]; // "main thing visitors should do" ideas
  audiences: L[];
  tones: string[];
  mood: Mood | null; // null = no opinion, keep the template's palette
}

const m = (
  name: L,
  why: L,
  c: [ink: string, bg: string, surface: string, muted: string, border: string, accent: string, accent2: string],
  fonts: [heading: string, body: string],
  tags: string[] = [],
  hints: string[] = [],
): Mood => ({ name, why, ink: c[0], bg: c[1], surface: c[2], muted: c[3], border: c[4], accent: c[5], accent2: c[6], heading: fonts[0], body: fonts[1], tags, hints });

export const ARCHETYPES: Archetype[] = [
  {
    id: "creator",
    label: ["Creator or channel", "Kreator atau kanal"],
    words: ["youtube", "channel", "kanal", "creator", "kreator", "konten", "content", "vlog", "vlogger", "podcast", "streamer", "streaming", "tiktok", "influencer", "character", "characters", "karakter", "animation", "animasi", "cartoon", "kartun", "series", "serial", "episode", "episodes", "gamer", "youtuber", "subscribers"],
    siteTypes: ["Music, Film & Entertainment", "Art, Culture & Media"],
    pages: ["Home", "About", "Videos", "Contact"],
    features: ["Video / YouTube embed", "Social media links", "Newsletter signup", "Contact form"],
    goals: [
      ["Watch the latest videos", "Menonton video terbaru"],
      ["Subscribe to the channel", "Subscribe ke kanal"],
      ["Follow on social media", "Ikuti di media sosial"],
      ["Contact for collaborations or sponsorships", "Hubungi untuk kolaborasi atau sponsor"],
    ],
    audiences: [
      ["Fans and new viewers", "Penonton setia dan penonton baru"],
      ["Brands looking for collaborations", "Brand yang mencari kolaborasi"],
    ],
    tones: ["Playful", "Friendly", "Energetic"],
    mood: m(
      ["Playful and warm", "Ceria dan hangat"],
      ["A channel lives on personality, so the palette is bright and friendly and lets thumbnails and characters stand out.", "Sebuah kanal hidup dari kepribadiannya, jadi palet dibuat cerah dan ramah agar thumbnail dan karakter menonjol."],
      ["#1F1B2E", "#FFF8EE", "#FFFFFF", "#6B6478", "#EADFCF", "#E8472B", "#F5B700"],
      ["Fredoka", "Nunito"],
    ),
  },
  {
    id: "food",
    label: ["Food and drink", "Makanan dan minuman"],
    words: ["coffee", "cafe", "kopi", "kedai", "restaurant", "restoran", "food", "makanan", "bakery", "roti", "kue", "catering", "warung", "kuliner", "dessert", "tea", "teh", "minuman", "drink", "drinks", "bar", "bistro", "pizza", "burger", "noodle", "mie", "seafood", "bakso", "nasi"],
    siteTypes: ["Food & Drink"],
    pages: ["Home", "Menu", "About", "Gallery", "Contact"],
    features: ["Maps / locations", "WhatsApp chat button", "Testimonials / reviews", "Contact form"],
    goals: [
      ["Order online or visit the shop", "Pesan online atau datang ke tempat"],
      ["Reserve a table", "Reservasi meja"],
      ["Order through WhatsApp", "Pesan lewat WhatsApp"],
    ],
    audiences: [
      ["Students and young professionals nearby", "Mahasiswa dan pekerja muda di sekitar"],
      ["Families and groups of friends", "Keluarga dan kelompok teman"],
      ["Office workers on a lunch break", "Pekerja kantor saat makan siang"],
    ],
    tones: ["Warm", "Friendly", "Premium"],
    mood: m(
      ["Warm and appetising", "Hangat dan menggugah selera"],
      ["Food sites work best with warm, earthy colours that feel like the product: roast, crust, leaf.", "Situs makanan paling pas dengan warna hangat dan membumi yang terasa seperti produknya: sangrai, kerak roti, daun."],
      ["#2B1B12", "#FBF5EC", "#FFFFFF", "#75655A", "#E8DCCB", "#B4561F", "#3F6B4F"],
      ["DM Serif Display", "DM Sans"],
    ),
  },
  {
    id: "shop",
    label: ["Shop or products", "Toko atau produk"],
    words: ["shop", "store", "toko", "ecommerce", "e-commerce", "retail", "marketplace", "jualan", "produk", "product", "products", "olshop", "fashion", "clothing", "pakaian", "baju", "butik", "boutique", "sepatu", "shoes", "jewelry", "perhiasan", "gift", "hadiah", "merch", "merchandise", "handmade", "kerajinan", "sell", "sells", "selling", "menjual", "jual", "toys", "mainan", "skincare", "kosmetik", "cosmetics", "makeup", "beauty", "kecantikan"],
    siteTypes: ["Shopping & Retail", "Fashion & Beauty"],
    pages: ["Home", "Products", "About", "FAQ", "Contact"],
    features: ["Online shop", "Search", "Testimonials / reviews", "WhatsApp chat button"],
    goals: [
      ["Buy a product", "Membeli produk"],
      ["Order through WhatsApp", "Pesan lewat WhatsApp"],
      ["Join the list for new arrivals", "Gabung daftar untuk produk terbaru"],
    ],
    audiences: [
      ["Shoppers who find us on social media", "Pembeli yang menemukan kami di media sosial"],
      ["Gift buyers", "Pembeli hadiah"],
    ],
    tones: ["Friendly", "Premium", "Bold"],
    mood: m(
      ["Clean and confident", "Bersih dan percaya diri"],
      ["A shop needs the products to be the loudest thing on the page, so the surface stays clean with one confident accent.", "Toko butuh produk menjadi hal paling menonjol, jadi permukaan dibuat bersih dengan satu warna aksen yang tegas."],
      ["#14213D", "#FFFFFF", "#F6F6F3", "#5C6475", "#E6E6E0", "#D9411E", "#0F8B8D"],
      ["Plus Jakarta Sans", "Inter"],
    ),
  },
  {
    id: "portfolio",
    label: ["Portfolio", "Portofolio"],
    words: ["portfolio", "portofolio", "freelance", "freelancer", "photographer", "fotografer", "designer", "desainer", "illustrator", "ilustrator", "videographer", "artist", "seniman", "resume", "cv", "photography", "fotografi", "developer", "copywriter", "animator"],
    siteTypes: ["Portfolio"],
    pages: ["Home", "Portfolio", "About", "Contact"],
    features: ["Portfolio / gallery", "Contact form", "Social media links", "Testimonials / reviews"],
    goals: [
      ["Hire me for a project", "Menyewa saya untuk sebuah proyek"],
      ["View my work and get in touch", "Lihat karya saya lalu hubungi"],
      ["Book an intro call", "Jadwalkan panggilan perkenalan"],
    ],
    audiences: [
      ["Small businesses and startups that need design work", "Bisnis kecil dan startup yang butuh jasa desain"],
      ["Agencies looking for freelancers", "Agensi yang mencari freelancer"],
    ],
    tones: ["Minimal", "Premium", "Bold"],
    mood: m(
      ["Quiet editorial", "Editorial yang tenang"],
      ["A portfolio should step back and let the work speak: neutral paper tones, strong type and one sharp accent.", "Portofolio sebaiknya mengalah agar karya yang berbicara: nuansa kertas netral, tipografi kuat, dan satu aksen tajam."],
      ["#121212", "#F6F4EF", "#FFFFFF", "#5E5C57", "#E2DED5", "#2447E0", "#121212"],
      ["Instrument Serif", "Inter"],
    ),
  },
  {
    id: "pro",
    label: ["Professional services", "Jasa profesional"],
    words: ["agency", "agensi", "studio", "consulting", "konsultan", "consultant", "marketing", "branding", "law", "hukum", "lawyer", "pengacara", "accountant", "akuntan", "finance", "keuangan", "insurance", "asuransi", "b2b", "company", "perusahaan", "jasa", "service", "services", "bisnis", "business", "umkm", "notaris", "bank", "invest", "fintech"],
    siteTypes: ["Business & Services", "Agency & Studio", "Finance"],
    pages: ["Home", "Services", "About", "Contact"],
    features: ["Contact form", "Testimonials / reviews", "Booking / appointments"],
    goals: [
      ["Book a consultation", "Jadwalkan konsultasi"],
      ["Request a quote", "Minta penawaran"],
      ["Contact the team", "Hubungi tim"],
    ],
    audiences: [
      ["Small business owners", "Pemilik usaha kecil"],
      ["Decision makers at growing companies", "Pengambil keputusan di perusahaan yang berkembang"],
    ],
    tones: ["Professional", "Trustworthy", "Calm"],
    mood: m(
      ["Trustworthy and clear", "Tepercaya dan jelas"],
      ["Clients buy trust first, so the palette is calm and confident, with a blue accent and plenty of white space.", "Klien membeli kepercayaan lebih dulu, jadi palet dibuat tenang dan meyakinkan dengan aksen biru dan banyak ruang kosong."],
      ["#0F1B33", "#F7F8FB", "#FFFFFF", "#5B6478", "#DDE2EC", "#1B64D6", "#0F9E8E"],
      ["Manrope", "Inter"],
    ),
  },
  {
    id: "local",
    label: ["Local service", "Layanan lokal"],
    words: ["salon", "barber", "barbershop", "bengkel", "workshop", "laundry", "repair", "servis", "cleaning", "kebersihan", "spa", "massage", "pijat", "wedding", "florist", "bunga", "tailor", "jahit", "rental", "sewa", "carwash", "cuci", "photobooth", "studio foto", "kursus mengemudi", "locksmith"],
    siteTypes: ["Automotive"],
    pages: ["Home", "Services", "Pricing", "Gallery", "Contact"],
    features: ["Booking / appointments", "WhatsApp chat button", "Maps / locations", "Testimonials / reviews"],
    goals: [
      ["Book an appointment", "Buat janji"],
      ["Chat on WhatsApp", "Chat lewat WhatsApp"],
      ["Visit the shop", "Datang ke lokasi"],
    ],
    audiences: [
      ["People who live or work nearby", "Orang yang tinggal atau bekerja di sekitar"],
      ["Repeat customers booking again", "Pelanggan lama yang memesan lagi"],
    ],
    tones: ["Friendly", "Warm", "Professional"],
    mood: m(
      ["Fresh and friendly", "Segar dan ramah"],
      ["A local service wants to feel approachable and clean, so the palette is fresh teal with a warm amber highlight.", "Layanan lokal ingin terasa ramah dan bersih, jadi palet memakai hijau toska segar dengan sorotan amber hangat."],
      ["#11302B", "#F4FAF8", "#FFFFFF", "#587069", "#D8E8E3", "#0B8A7B", "#E39A0B"],
      ["Plus Jakarta Sans", "Inter"],
    ),
  },
  {
    id: "health",
    label: ["Health and wellness", "Kesehatan dan kebugaran"],
    words: ["health", "kesehatan", "clinic", "klinik", "fitness", "gym", "yoga", "wellness", "dokter", "doctor", "dental", "dentist", "gigi", "nutrition", "gizi", "therapy", "terapi", "pilates", "mental", "psikolog", "psychologist", "sehat", "healthy", "herbal", "jamu"],
    siteTypes: ["Health & Wellness"],
    pages: ["Home", "Services", "About", "FAQ", "Contact"],
    features: ["Booking / appointments", "Testimonials / reviews", "Maps / locations", "WhatsApp chat button"],
    goals: [
      ["Book a visit", "Buat janji kunjungan"],
      ["Try a first class", "Coba kelas pertama"],
      ["Ask a question on WhatsApp", "Tanya lewat WhatsApp"],
    ],
    audiences: [
      ["Adults looking for a trusted local provider", "Orang dewasa yang mencari penyedia lokal tepercaya"],
      ["Busy people who want an easy way to book", "Orang sibuk yang ingin cara mudah untuk memesan"],
    ],
    tones: ["Calm", "Trustworthy", "Friendly"],
    mood: m(
      ["Calm and reassuring", "Tenang dan menenangkan"],
      ["Health sites should feel calm and safe: soft greens, lots of air and no loud colours.", "Situs kesehatan perlu terasa tenang dan aman: hijau lembut, banyak ruang, tanpa warna yang mencolok."],
      ["#12312B", "#F3F8F6", "#FFFFFF", "#587069", "#D6E6E0", "#2A7F62", "#5BA8C7"],
      ["Outfit", "DM Sans"],
    ),
  },
  {
    id: "saas",
    label: ["App or software", "Aplikasi atau software"],
    words: ["saas", "software", "app", "apps", "aplikasi", "platform", "startup", "tool", "tools", "dashboard", "ai", "api", "mobile", "android", "ios", "tech", "teknologi", "website builder", "automation", "otomasi"],
    siteTypes: ["Tech & SaaS", "Mobile App"],
    pages: ["Home", "Pricing", "About", "FAQ", "Contact"],
    features: ["Pricing table", "User accounts / login", "App download links", "Newsletter signup"],
    goals: [
      ["Start a free trial", "Mulai uji coba gratis"],
      ["Download the app", "Unduh aplikasi"],
      ["Request a demo", "Minta demo"],
      ["Join the waitlist", "Gabung daftar tunggu"],
    ],
    audiences: [
      ["Small teams that want to save time", "Tim kecil yang ingin menghemat waktu"],
      ["Early adopters who like trying new tools", "Pengguna awal yang suka mencoba alat baru"],
    ],
    tones: ["Professional", "Bold", "Minimal"],
    mood: m(
      ["Modern and focused", "Modern dan fokus"],
      ["Software sites read as credible when they are crisp: cool neutrals, one vivid brand colour and a small supporting tone.", "Situs software terlihat kredibel saat tajam: netral dingin, satu warna merek yang hidup, dan satu warna pendukung kecil."],
      ["#17153B", "#F8F7FF", "#FFFFFF", "#5F5C85", "#E1DEF5", "#5140E8", "#0B9E8A"],
      ["Sora", "Inter"],
    ),
  },
  {
    id: "education",
    label: ["Education or courses", "Pendidikan atau kursus"],
    words: ["school", "sekolah", "course", "courses", "kursus", "education", "pendidikan", "bimbel", "kampus", "university", "belajar", "learning", "academy", "akademi", "training", "pelatihan", "class", "kelas", "tutor", "les", "mentor", "bootcamp", "teach", "teaches", "teaching", "lessons", "mengajar", "pelajaran"],
    siteTypes: ["Education"],
    pages: ["Home", "Services", "About", "FAQ", "Contact"],
    features: ["Pricing table", "Testimonials / reviews", "WhatsApp chat button", "Newsletter signup"],
    goals: [
      ["Enrol in a course", "Daftar kursus"],
      ["Book a free trial class", "Pesan kelas percobaan gratis"],
      ["Ask about programmes", "Tanya tentang program"],
    ],
    audiences: [
      ["Students and parents comparing options", "Pelajar dan orang tua yang membandingkan pilihan"],
      ["Working adults who want a new skill", "Pekerja dewasa yang ingin keterampilan baru"],
    ],
    tones: ["Friendly", "Trustworthy", "Energetic"],
    mood: m(
      ["Bright and encouraging", "Cerah dan menyemangati"],
      ["Learning sites should feel optimistic and approachable: a deep navy for trust with a sunny accent for energy.", "Situs belajar perlu terasa optimis dan ramah: biru tua untuk kepercayaan dengan aksen cerah untuk semangat."],
      ["#1B2A4A", "#FFFBF0", "#FFFFFF", "#5E6A85", "#EBE4D0", "#E2711D", "#2B7FD4"],
      ["Nunito", "Inter"],
    ),
  },
  {
    id: "travel",
    label: ["Travel and stays", "Wisata dan penginapan"],
    words: ["travel", "wisata", "hotel", "villa", "tour", "tours", "resort", "trip", "liburan", "homestay", "penginapan", "hostel", "camping", "pemandu", "guide", "tourism", "pariwisata"],
    siteTypes: ["Travel & Hotels"],
    pages: ["Home", "Services", "Gallery", "About", "Contact"],
    features: ["Booking / appointments", "Maps / locations", "Testimonials / reviews", "WhatsApp chat button"],
    goals: [
      ["Book a stay or trip", "Pesan penginapan atau perjalanan"],
      ["Ask for a quote", "Minta penawaran"],
      ["Plan a trip through WhatsApp", "Rencanakan perjalanan lewat WhatsApp"],
    ],
    audiences: [
      ["Couples and families planning a getaway", "Pasangan dan keluarga yang merencanakan liburan"],
      ["Groups of friends looking for an easy trip", "Kelompok teman yang mencari perjalanan mudah"],
    ],
    tones: ["Warm", "Premium", "Calm"],
    mood: m(
      ["Open and inviting", "Terbuka dan mengundang"],
      ["Travel sells a feeling of space, so the palette borrows sea and sand with a warm sunset highlight.", "Wisata menjual rasa lapang, jadi palet meminjam laut dan pasir dengan sorotan senja yang hangat."],
      ["#0B2B3B", "#F2F8FB", "#FFFFFF", "#527184", "#D7E6EE", "#0A7FA6", "#E8912D"],
      ["Playfair Display", "Inter"],
    ),
  },
  {
    id: "property",
    label: ["Architecture, interiors or construction", "Arsitektur, interior, atau konstruksi"],
    words: ["architect", "arsitek", "interior", "rumah", "contractor", "kontraktor", "renovation", "renovasi", "furniture", "furnitur", "construction", "konstruksi", "builder", "pembangunan", "desain interior"],
    siteTypes: ["Real Estate & Architecture"],
    pages: ["Home", "Portfolio", "Services", "About", "Contact"],
    features: ["Portfolio / gallery", "Contact form", "Maps / locations", "WhatsApp chat button"],
    goals: [
      ["Request a site visit", "Minta survei lokasi"],
      ["See projects and ask for a quote", "Lihat proyek dan minta penawaran"],
    ],
    audiences: [
      ["Homeowners planning a build or renovation", "Pemilik rumah yang merencanakan bangun atau renovasi"],
      ["Business owners fitting out a shop or office", "Pemilik usaha yang menata toko atau kantor"],
    ],
    tones: ["Premium", "Calm", "Minimal"],
    mood: m(
      ["Refined and grounded", "Elegan dan membumi"],
      ["Property and interiors read as high quality with stone, brass and deep green: restrained, tactile and timeless.", "Properti dan interior terkesan berkualitas dengan batu, kuningan, dan hijau tua: tertata, terasa nyata, dan tak lekang waktu."],
      ["#1E1E1E", "#F5F2EC", "#FFFFFF", "#6A655C", "#E3DDD1", "#8A6A3D", "#2F4B44"],
      ["Cormorant Garamond", "Inter"],
    ),
  },
  {
    id: "community",
    label: ["Community or club", "Komunitas atau klub"],
    words: ["community", "komunitas", "club", "klub", "organisasi", "organization", "church", "gereja", "masjid", "undangan", "meetup", "kelompok", "pesantren", "fans", "supporters", "alumni"],
    siteTypes: [],
    pages: ["Home", "About", "Events", "Gallery", "Contact"],
    features: ["Newsletter signup", "Social media links", "Maps / locations", "Contact form"],
    goals: [
      ["Join the community", "Bergabung dengan komunitas"],
      ["Register for the next event", "Daftar acara berikutnya"],
      ["Volunteer or help out", "Jadi relawan atau bantu"],
    ],
    audiences: [
      ["People who share the interest and live nearby", "Orang dengan minat yang sama yang tinggal di sekitar"],
      ["Members, friends and curious newcomers", "Anggota, teman, dan pendatang yang penasaran"],
    ],
    tones: ["Warm", "Energetic", "Friendly"],
    mood: m(
      ["Lively and welcoming", "Hidup dan ramah"],
      ["A community site should feel like an open door: warm, lively colours that say everyone is welcome.", "Situs komunitas perlu terasa seperti pintu terbuka: warna hangat dan hidup yang berkata semua orang diterima."],
      ["#2A1F3D", "#FFF7F2", "#FFFFFF", "#6E6280", "#F0DFD6", "#D9481F", "#5B4BD6"],
      ["Poppins", "Inter"],
    ),
  },
  {
    id: "realestate",
    label: ["Real estate or rentals", "Properti atau sewa"],
    words: ["real estate", "realestate", "properti", "property", "property agent", "estate agent", "makelar", "broker properti", "agen properti", "realtor", "listing", "listings", "for sale", "dijual", "for rent", "disewakan", "rumah dijual", "rumah disewakan", "apartment", "apartemen", "kost", "kos", "kontrakan", "perumahan", "housing", "tanah", "ruko"],
    siteTypes: [],
    pages: ["Home", "Listings", "About", "FAQ", "Contact"],
    features: ["Property listings", "Maps / locations", "WhatsApp chat button", "Contact form"],
    goals: [
      ["Book a viewing", "Jadwalkan kunjungan"],
      ["Browse the listings", "Lihat daftar properti"],
      ["Get a free valuation", "Minta penilaian gratis"],
    ],
    audiences: [
      ["Buyers and renters looking in a specific area", "Pembeli dan penyewa yang mencari di area tertentu"],
      ["Owners who want to sell or let", "Pemilik yang ingin menjual atau menyewakan"],
    ],
    tones: ["Trustworthy", "Professional", "Calm"],
    mood: m(
      ["Clear and trusted", "Jelas dan tepercaya"],
      ["A property site is a big decision, so it uses deep navy for trust, a clean white page for the photos and a warm brass accent for the call to action.", "Situs properti menyangkut keputusan besar, jadi memakai biru tua untuk kepercayaan, halaman putih bersih untuk foto, dan aksen kuningan hangat untuk ajakan bertindak."],
      ["#12233B", "#F7F8FA", "#FFFFFF", "#5A6678", "#DDE2EA", "#1F5FA8", "#C28A2B"],
      ["Plus Jakarta Sans", "Inter"],
    ),
  },
  {
    id: "nonprofit",
    label: ["Nonprofit or foundation", "Yayasan atau organisasi nirlaba"],
    words: ["nonprofit", "non-profit", "yayasan", "foundation", "charity", "donasi", "donation", "donations", "donate", "volunteer", "relawan", "ngo", "lsm", "panti", "zakat", "infaq", "sedekah", "wakaf", "fundraising", "galang dana", "social enterprise"],
    siteTypes: [],
    pages: ["Home", "About", "Programs", "Donate", "Gallery", "Contact"],
    features: ["Donations", "Newsletter signup", "Social media links", "Contact form"],
    goals: [
      ["Donate", "Berdonasi"],
      ["Volunteer with us", "Jadi relawan"],
      ["Support a programme", "Dukung sebuah program"],
    ],
    audiences: [
      ["Donors who want to know where their money goes", "Donatur yang ingin tahu ke mana dana mereka pergi"],
      ["People who want to volunteer or partner", "Orang yang ingin menjadi relawan atau mitra"],
    ],
    tones: ["Warm", "Trustworthy", "Calm"],
    mood: m(
      ["Calm and caring", "Tenang dan peduli"],
      ["Soft green and amber feel trustworthy and hopeful for foundations and charities, and stay readable for older donors.", "Hijau lembut dan amber terasa tepercaya dan penuh harapan untuk yayasan dan badan amal, serta tetap mudah dibaca oleh donatur yang lebih tua."],
      ["#1E2A32", "#F4F8F6", "#FFFFFF", "#566872", "#DCE7E2", "#2A7566", "#D68A1C"],
      ["Lora", "Inter"],
    ),
  },
  {
    id: "events",
    label: ["Event or conference", "Acara atau konferensi"],
    words: ["event", "events", "acara", "conference", "konferensi", "festival", "concert", "konser", "seminar", "webinar", "exhibition", "pameran", "expo", "wedding", "pernikahan", "wedding organizer", "gala", "summit", "hackathon", "marathon", "fun run", "lomba", "ticket", "tickets", "tiket"],
    siteTypes: [],
    pages: ["Home", "Schedule", "Tickets", "Gallery", "FAQ", "Contact"],
    features: ["Event registration / tickets", "Maps / locations", "Newsletter signup", "Social media links"],
    goals: [
      ["Get tickets", "Beli tiket"],
      ["Register for the event", "Daftar acara"],
      ["See the schedule", "Lihat jadwal"],
    ],
    audiences: [
      ["People deciding whether to come and what to expect", "Orang yang menimbang apakah akan datang dan apa yang akan terjadi"],
      ["Past attendees, speakers and sponsors", "Peserta sebelumnya, pembicara, dan sponsor"],
    ],
    tones: ["Energetic", "Bold", "Friendly"],
    mood: m(
      ["Festival bright", "Festival cerah"],
      ["An event site sells a date, so it needs energy: a deep midnight page with hot pink and yellow reads like a night out and keeps the date and the ticket button unmissable.", "Situs acara menjual sebuah tanggal, jadi perlu energi: halaman biru malam dengan merah muda dan kuning terasa seperti malam hiburan dan membuat tanggal serta tombol tiket tidak terlewat."],
      ["#FFF7E8", "#120E2B", "#1E1940", "#C2BBE0", "#2F2860", "#FF5C9A", "#FFD23F"],
      ["Bricolage Grotesque", "Inter"],
    ),
  },
  {
    id: "game",
    label: ["Game or interactive product", "Game atau produk interaktif"],
    words: ["game", "gameplay", "multiplayer", "puzzle", "chess", "catur", "permainan", "gim", "esport", "esports", "rpg", "moba", "strategy", "strategi", "heroes", "pahlawan", "pemain", "leaderboard", "arcade", "roblox", "minecraft"],
    siteTypes: ["Games & Sports"],
    pages: ["Home", "How to play", "Characters", "Videos", "Community", "About"],
    features: ["Video / YouTube embed", "Social media links", "Newsletter signup", "Contact form"],
    goals: [
      ["Play the game", "Mainkan gamenya"],
      ["Download the game", "Unduh gamenya"],
      ["Join the beta or waitlist", "Gabung beta atau daftar tunggu"],
      ["Join the community", "Gabung komunitas"],
    ],
    audiences: [
      ["Players who enjoy strategy and board-style games", "Pemain yang suka game strategi dan papan"],
      ["Friends who want a quick game to play together", "Teman-teman yang ingin main game singkat bersama"],
    ],
    tones: ["Playful", "Bold", "Energetic"],
    mood: m(
      ["Arcade bright", "Arcade cerah"],
      ["A game site should feel like play before it explains anything: a warm paper background, a punchy orange-red accent and a cool blue to keep it balanced.", "Situs game harus terasa seperti bermain sebelum menjelaskan apa pun: latar kertas hangat, aksen oranye-merah yang tegas, dan biru sejuk sebagai penyeimbang."],
      ["#1F1A2E", "#FBF8F1", "#FFFFFF", "#625C70", "#E8E1D2", "#D9481F", "#2D6CDF"],
      ["Bricolage Grotesque", "Inter"],
    ),
  },
  {
    id: "general",
    label: ["General site", "Situs umum"],
    words: [],
    siteTypes: [],
    pages: ["Home", "About", "Services", "Contact"],
    features: ["Contact form"],
    goals: [
      ["Get in touch", "Hubungi kami"],
      ["Learn more about what we do", "Pelajari lebih lanjut tentang kami"],
    ],
    audiences: [["The people who are most likely to need what you offer", "Orang-orang yang paling mungkin membutuhkan apa yang Anda tawarkan"]],
    tones: ["Friendly", "Professional", "Minimal"],
    mood: null,
  },
];

// ---------------------------------------------------------------------------
// Palettes. Each kind of site has a default mood (on the archetype) and a few
// alternatives. The writers pick the one that best fits the owner's tone and the
// words in the description, and break ties with the business name so two
// different businesses of the same kind do not always get the same colours.
// ---------------------------------------------------------------------------
const META: Record<ArchetypeId, { tags: string[]; hints: string[] }> = {
  creator: { tags: ["playful", "friendly", "energetic", "warm"], hints: ["funny", "lucu", "comedy", "kartun", "cartoon", "animation", "animasi", "characters", "karakter", "kids", "anak"] },
  food: { tags: ["warm", "friendly", "premium"], hints: ["coffee", "kopi", "bakery", "roti", "cafe", "kedai", "kue", "dessert", "tea", "teh"] },
  shop: { tags: ["minimal", "friendly", "professional", "bold"], hints: ["gadget", "elektronik", "electronics", "sport", "sepatu", "shoes", "streetwear"] },
  portfolio: { tags: ["minimal", "professional", "premium"], hints: ["designer", "desainer", "developer", "writer", "ux", "brand", "branding"] },
  pro: { tags: ["professional", "trustworthy", "calm"], hints: ["consulting", "konsultan", "consultant", "b2b", "umkm", "business", "bisnis"] },
  local: { tags: ["friendly", "warm", "professional"], hints: ["salon", "spa", "massage", "pijat", "workshop", "cleaning", "kebersihan"] },
  health: { tags: ["calm", "trustworthy", "friendly"], hints: ["health", "sehat", "healthy", "wellness", "nutrition", "gizi", "mental", "terapi", "therapy"] },
  saas: { tags: ["professional", "bold", "minimal"], hints: ["saas", "startup", "platform", "software", "tool", "tools", "team"] },
  education: { tags: ["friendly", "trustworthy", "energetic"], hints: ["course", "kursus", "school", "sekolah", "tutor", "les", "belajar", "learning"] },
  travel: { tags: ["warm", "premium", "calm"], hints: ["travel", "wisata", "tour", "trip", "liburan", "homestay", "penginapan"] },
  property: { tags: ["premium", "calm", "minimal"], hints: ["architect", "arsitek", "property", "properti", "real estate", "contractor", "kontraktor"] },
  community: { tags: ["warm", "energetic", "friendly"], hints: ["community", "komunitas", "club", "klub", "organisasi", "meetup"] },
  nonprofit: { tags: ["calm", "warm", "trustworthy"], hints: ["yayasan", "foundation", "charity", "donasi", "donation", "volunteer", "relawan", "panti", "ngo"] },
  events: { tags: ["bold", "energetic", "playful"], hints: ["festival", "konser", "concert", "conference", "expo", "pameran", "party"] },
  realestate: { tags: ["premium", "calm", "trustworthy"], hints: ["property", "properti", "apartment", "apartemen", "villa", "perumahan", "kost"] },
  game: { tags: ["playful", "bold", "energetic"], hints: ["kids", "anak", "puzzle", "arcade", "casual"] },
  general: { tags: [], hints: [] },
};
for (const a of ARCHETYPES) if (a.mood) Object.assign(a.mood, META[a.id]);

const E = (en: string, id: string): L => [en, id];
export const MORE_MOODS: Record<ArchetypeId, Mood[]> = {
  creator: [
    m(E("Fresh and sporty", "Segar dan sporty"), E("Green and orange on a pale mint page feels lively and healthy without being clinical.", "Hijau dan oranye di halaman mint pucat terasa hidup dan sehat tanpa terkesan klinis."), ["#0F2B22", "#F1FBF6", "#FFFFFF", "#4F6B60", "#D5EBDF", "#12804F", "#FF8A3D"], ["Baloo 2", "Nunito"], ["friendly", "energetic", "calm"], ["health", "healthy", "sehat", "fitness", "gym", "yoga", "food", "diet", "wellness", "olahraga"]),
    m(E("Electric and bold", "Elektrik dan tegas"), E("A dark page with violet and mint makes thumbnails and neon-bright art pop; it suits gaming and high-energy channels.", "Halaman gelap dengan ungu dan mint membuat thumbnail dan gambar cerah menonjol; cocok untuk gaming dan kanal berenergi tinggi."), ["#F6F3FF", "#14112B", "#201B40", "#B7B0D9", "#312A5C", "#8F73FF", "#2DE2C5"], ["Sora", "Inter"], ["bold", "energetic", "premium"], ["game", "gaming", "gamer", "esport", "tech", "music", "musik", "stream", "streamer"]),
    m(E("Sunny and soft", "Cerah dan lembut"), E("Butter yellow and sky blue feel kind and child-friendly.", "Kuning mentega dan biru langit terasa ramah dan ramah anak."), ["#26324A", "#FFFBEA", "#FFFFFF", "#667089", "#F1E8BF", "#2F7DE1", "#F2B705"], ["Fredoka", "Nunito"], ["playful", "friendly", "warm"], ["kids", "anak", "family", "keluarga", "edukasi", "education", "story", "dongeng"]),
  ],
  food: [
    m(E("Fresh and leafy", "Segar dan hijau"), E("Leaf green and citrus feel light, healthy and honest.", "Hijau daun dan jeruk terasa ringan, sehat, dan jujur."), ["#1D2B1A", "#F6FAF1", "#FFFFFF", "#5B6D55", "#DDE9D0", "#3F7F22", "#E8A33D"], ["Fraunces", "DM Sans"], ["calm", "friendly", "minimal"], ["salad", "healthy", "sehat", "vegan", "vegetarian", "juice", "organic", "organik", "smoothie"]),
    m(E("Bold and spicy", "Berani dan pedas"), E("Chilli red and gold on warm cream makes street food and comfort food look as good as it tastes.", "Merah cabai dan emas di krem hangat membuat makanan jalanan dan comfort food tampak sebaik rasanya."), ["#2A140D", "#FFF4EA", "#FFFFFF", "#7A5A4C", "#F0DCCB", "#C0301A", "#E89B00"], ["Bricolage Grotesque", "DM Sans"], ["bold", "energetic", "playful"], ["pedas", "spicy", "burger", "pizza", "bbq", "noodle", "mie", "bakso", "ayam", "chicken", "seafood", "street"]),
    m(E("Dark and moody", "Gelap dan berkarakter"), E("Copper and ember on a dark page feels intimate, like a late evening at the bar.", "Tembaga dan bara di halaman gelap terasa intim, seperti malam hari di bar."), ["#F4EDE4", "#14100D", "#211A15", "#BBAE9F", "#33291F", "#E0953A", "#C26B3F"], ["Playfair Display", "DM Sans"], ["premium", "bold"], ["cocktail", "bar", "steak", "wine", "fine dining", "whisky", "lounge", "night"]),
  ],
  shop: [
    m(E("Soft and elegant", "Lembut dan elegan"), E("Rose and champagne on a warm blush page feel personal and refined, good for beauty, fashion and gifts.", "Mawar dan sampanye di halaman blush hangat terasa personal dan elegan, cocok untuk kecantikan, fashion, dan hadiah."), ["#2B1F24", "#FBF6F3", "#FFFFFF", "#7A6870", "#EEDFD8", "#A33F66", "#B98B5E"], ["Cormorant Garamond", "Inter"], ["premium", "warm", "calm"], ["beauty", "kecantikan", "skincare", "makeup", "fashion", "butik", "jewelry", "perhiasan", "parfum"]),
    m(E("Bright and playful", "Cerah dan ceria"), E("Candy pink and blue keep things light for kids' items, gifts and merchandise.", "Merah muda permen dan biru membuat suasana ringan untuk barang anak, hadiah, dan merchandise."), ["#1E1B4B", "#FFFBEF", "#FFFFFF", "#6B6891", "#F2E8C8", "#E0385F", "#2F6FE0"], ["Poppins", "Nunito"], ["playful", "energetic", "bold"], ["kids", "anak", "toy", "mainan", "gift", "hadiah", "merch", "merchandise", "stationery"]),
    m(E("Earthy and handmade", "Membumi dan buatan tangan"), E("Clay and sage on natural paper tones tell a craft story.", "Tanah liat dan hijau sage di warna kertas alami menceritakan kisah kerajinan."), ["#2B2118", "#F7F1E8", "#FFFFFF", "#74655A", "#E7DAC8", "#9A5B2E", "#4F6F52"], ["DM Serif Display", "DM Sans"], ["warm", "calm", "friendly"], ["handmade", "kerajinan", "craft", "tenun", "batik", "ceramic", "keramik", "organic", "natural"]),
  ],
  portfolio: [
    m(E("Dark and cinematic", "Gelap dan sinematik"), E("A near-black page lets photos and film stills glow.", "Halaman hampir hitam membuat foto dan cuplikan film bersinar."), ["#F2F0EA", "#0E0E10", "#1A1A1D", "#A8A59E", "#2B2B2F", "#FF6A3D", "#F2F0EA"], ["Space Grotesk", "Inter"], ["bold", "premium"], ["photographer", "fotografer", "videographer", "film", "motion", "animator", "cinematic", "3d"]),
    m(E("Warm paper", "Kertas hangat"), E("Terracotta and deep teal on warm paper suit illustrators, writers and anyone with a hand-made feel.", "Terakota dan hijau toska tua di kertas hangat cocok untuk ilustrator, penulis, dan karya dengan nuansa buatan tangan."), ["#231A12", "#F3EBDD", "#FFFBF2", "#6D5F52", "#E2D6C3", "#B03E15", "#1F4E5F"], ["Fraunces", "Inter"], ["warm", "friendly", "playful"], ["illustrator", "ilustrator", "artist", "seniman", "writer", "penulis", "copywriter", "art"]),
  ],
  pro: [
    m(E("Deep and authoritative", "Dalam dan berwibawa"), E("Ink navy with antique gold reads as established and careful: good for law, accounting and finance.", "Biru tinta dengan emas antik terkesan mapan dan teliti: cocok untuk hukum, akuntansi, dan keuangan."), ["#1B1F3A", "#F5F3EE", "#FFFFFF", "#5E6079", "#E3DFD3", "#9A6A12", "#1B1F3A"], ["Playfair Display", "Inter"], ["premium", "professional", "trustworthy"], ["law", "hukum", "lawyer", "pengacara", "notaris", "accountant", "akuntan", "insurance", "asuransi", "finance", "keuangan", "bank", "invest"]),
    m(E("Modern and sharp", "Modern dan tajam"), E("White space, ink and one hot accent suit agencies and creative studios that want to look current.", "Ruang putih, tinta, dan satu aksen panas cocok untuk agensi dan studio kreatif yang ingin tampil terkini."), ["#101828", "#FFFFFF", "#F4F5F7", "#5B6270", "#E4E7EC", "#D92D4A", "#5B3FD0"], ["Space Grotesk", "Inter"], ["bold", "minimal", "playful"], ["agency", "agensi", "branding", "marketing", "creative", "kreatif", "studio", "design", "desain", "digital"]),
  ],
  local: [
    m(E("Clean and bright", "Bersih dan cerah"), E("Crisp blue and orange say tidy, quick and reliable.", "Biru tegas dan oranye berarti rapi, cepat, dan bisa diandalkan."), ["#1B2B4B", "#FFFFFF", "#F3F6FB", "#566380", "#DDE5F2", "#2159D6", "#E8600F"], ["Plus Jakarta Sans", "Inter"], ["professional", "minimal", "friendly"], ["laundry", "cleaning", "kebersihan", "repair", "servis", "bengkel", "ac", "plumbing", "carwash", "cuci"]),
    m(E("Warm and homey", "Hangat dan akrab"), E("Terracotta and pine on warm cream feel welcoming for salons, florists and tailors.", "Terakota dan hijau pinus di krem hangat terasa ramah untuk salon, toko bunga, dan penjahit."), ["#3B2A20", "#FFF6EC", "#FFFFFF", "#7B6455", "#F0DFCC", "#C24E15", "#2F7D6B"], ["DM Serif Display", "DM Sans"], ["warm", "friendly", "premium"], ["salon", "barber", "florist", "bunga", "jahit", "tailor", "wedding", "spa", "pijat"]),
  ],
  health: [
    m(E("Calm blue", "Biru tenang"), E("Soft blue and aqua feel clean and trustworthy for clinics and dental care.", "Biru lembut dan aqua terasa bersih dan tepercaya untuk klinik dan perawatan gigi."), ["#12283A", "#F2F7FB", "#FFFFFF", "#506679", "#D8E6F0", "#2A62A8", "#3BA99C"], ["Outfit", "Inter"], ["calm", "trustworthy", "professional"], ["dental", "dentist", "gigi", "doctor", "dokter", "clinic", "klinik", "hospital", "rumah sakit", "pediatric"]),
    m(E("Active and energetic", "Aktif dan bertenaga"), E("Orange and teal bring movement for gyms and training studios.", "Oranye dan toska membawa gerak untuk gym dan studio latihan."), ["#14213D", "#F7F7F2", "#FFFFFF", "#596277", "#E3E3D8", "#D9441A", "#1F8F83"], ["Barlow Condensed", "Inter"], ["energetic", "bold", "playful"], ["gym", "fitness", "olahraga", "sport", "crossfit", "boxing", "running", "training"]),
    m(E("Warm sand wellness", "Wellness pasir hangat"), E("Sand, clay and sage feel restful, good for spas, yoga and herbal care.", "Pasir, tanah liat, dan sage terasa menenangkan, cocok untuk spa, yoga, dan perawatan herbal."), ["#33261B", "#FAF5EE", "#FFFFFF", "#7A6A5B", "#EBE0D1", "#8A5A3A", "#6B8F71"], ["Cormorant Garamond", "DM Sans"], ["warm", "premium", "calm"], ["spa", "massage", "pijat", "yoga", "pilates", "herbal", "jamu", "meditation", "aromatherapy"]),
  ],
  saas: [
    m(E("Dark and technical", "Gelap dan teknis"), E("A dark interface-like page with blue and violet suits developer tools and AI products.", "Halaman gelap ala antarmuka dengan biru dan ungu cocok untuk alat developer dan produk AI."), ["#E6EDF3", "#0D1117", "#161B22", "#9AA7B6", "#263042", "#4C9AFF", "#A371F7"], ["Space Grotesk", "Inter"], ["bold", "premium", "minimal"], ["ai", "api", "developer", "devtools", "dashboard", "automation", "otomasi", "code", "open source", "game", "gameplay", "multiplayer", "chess", "esport"]),
    m(E("Friendly and rounded", "Ramah dan membulat"), E("Warm orange with blue feels approachable for everyday apps.", "Oranye hangat dengan biru terasa mudah didekati untuk aplikasi sehari-hari."), ["#1F2937", "#FFF9F2", "#FFFFFF", "#667085", "#F0E6D8", "#D9531E", "#2563EB"], ["Poppins", "Nunito"], ["friendly", "playful", "warm"], ["habit", "notes", "catat", "todo", "planner", "mobile", "kids", "family"]),
    m(E("Fintech green", "Hijau fintech"), E("Deep green and royal blue signal money that is safe and organised.", "Hijau tua dan biru royal menandakan uang yang aman dan teratur."), ["#0B2A24", "#F4FBF8", "#FFFFFF", "#4E6F66", "#D6ECE4", "#0B7A5C", "#1D4ED8"], ["Manrope", "Inter"], ["trustworthy", "professional", "calm"], ["finance", "keuangan", "expense", "pengeluaran", "payment", "pembayaran", "fintech", "invoice", "budget", "tabung", "invest"]),
  ],
  education: [
    m(E("Calm and studious", "Tenang dan fokus"), E("Indigo and green keep a serious subject calm and readable.", "Indigo dan hijau menjaga topik serius tetap tenang dan mudah dibaca."), ["#1B2A4A", "#F6F8FC", "#FFFFFF", "#56627F", "#DCE3F1", "#3A55C8", "#0E9F75"], ["Lora", "Inter"], ["calm", "professional", "trustworthy"], ["university", "kampus", "academy", "akademi", "research", "bootcamp", "certification", "sertifikasi"]),
    m(E("Playful for kids", "Ceria untuk anak"), E("Coral and sky blue on a soft yellow page feel safe and fun for younger learners.", "Koral dan biru langit di halaman kuning lembut terasa aman dan menyenangkan bagi pelajar muda."), ["#2B2A4C", "#FFFBEA", "#FFFFFF", "#6A6990", "#F1E7BB", "#E04F4F", "#2F8EE5"], ["Fredoka", "Nunito"], ["playful", "energetic", "friendly"], ["kids", "anak", "tk", "sd", "paud", "playgroup", "children", "preschool"]),
  ],
  travel: [
    m(E("Tropical and lush", "Tropis dan rimbun"), E("Jungle green and mango suit camping, hiking and eco stays.", "Hijau hutan dan mangga cocok untuk berkemah, mendaki, dan penginapan ramah lingkungan."), ["#0D2B22", "#F3FAF5", "#FFFFFF", "#506E62", "#D5EADC", "#0B8A5F", "#E89200"], ["Outfit", "Inter"], ["energetic", "friendly", "calm"], ["camping", "trekking", "gunung", "hiking", "eco", "ecotourism", "adventure", "petualangan", "diving", "surf"]),
    m(E("Sunset and warm", "Senja dan hangat"), E("Terracotta and plum evoke golden hour for villas and beach resorts.", "Terakota dan plum membangkitkan suasana senja untuk vila dan resor pantai."), ["#3A1F14", "#FFF5EC", "#FFFFFF", "#7E6455", "#F2DFCD", "#C9461A", "#7A3E9D"], ["Playfair Display", "DM Sans"], ["warm", "premium"], ["villa", "resort", "bali", "beach", "pantai", "honeymoon", "island", "pulau", "sunset"]),
    m(E("Quiet luxury", "Mewah yang tenang"), E("Slate and brass on warm stone feel calm and upscale for boutique hotels.", "Abu kebiruan dan kuningan di batu hangat terasa tenang dan berkelas untuk hotel butik."), ["#1F2933", "#F7F5F0", "#FFFFFF", "#5F6B76", "#E4E0D6", "#3A6573", "#A78143"], ["Cormorant Garamond", "Inter"], ["premium", "minimal", "calm"], ["hotel", "boutique", "butik", "luxury", "mewah", "spa resort"]),
  ],
  property: [
    m(E("Modern and crisp", "Modern dan tegas"), E("Cool white, graphite and teal suit new developments and apartments.", "Putih dingin, grafit, dan toska cocok untuk pengembangan baru dan apartemen."), ["#111827", "#F7F8F9", "#FFFFFF", "#566070", "#E3E6EA", "#0C6B63", "#E08A00"], ["Manrope", "Inter"], ["minimal", "professional", "bold"], ["apartment", "apartemen", "developer", "perumahan", "cluster", "kost", "coworking"]),
    m(E("Warm timber", "Kayu hangat"), E("Walnut and moss green feel tactile for interiors and renovation.", "Cokelat kenari dan hijau lumut terasa nyata untuk interior dan renovasi."), ["#2A1E14", "#F8F1E7", "#FFFFFF", "#74655A", "#E8DAC6", "#9B4F27", "#566F57"], ["DM Serif Display", "DM Sans"], ["warm", "friendly", "calm"], ["interior", "furniture", "furnitur", "renovation", "renovasi", "kontraktor", "contractor", "kitchen"]),
  ],
  community: [
    m(E("Calm and caring", "Tenang dan peduli"), E("Soft green and amber feel trustworthy for foundations, charities and congregations.", "Hijau lembut dan amber terasa tepercaya untuk yayasan, badan amal, dan jemaat."), ["#1E2A32", "#F4F8F6", "#FFFFFF", "#566872", "#DCE7E2", "#2A7566", "#D68A1C"], ["Lora", "Inter"], ["calm", "warm", "trustworthy"], ["yayasan", "foundation", "charity", "donasi", "donation", "volunteer", "relawan", "church", "gereja", "masjid", "pesantren", "panti"]),
    m(E("Bold and festival", "Berani dan meriah"), E("Midnight with hot pink and yellow makes events and clubs feel like a night out.", "Biru malam dengan merah muda dan kuning membuat acara dan klub terasa seperti malam hiburan."), ["#FFF7E8", "#120E2B", "#1E1940", "#C2BBE0", "#2F2860", "#FF5C9A", "#FFD23F"], ["Bricolage Grotesque", "Inter"], ["bold", "energetic", "playful"], ["festival", "konser", "concert", "conference", "meetup", "club", "party", "music", "musik", "run", "marathon"]),
  ],
  nonprofit: [
    m(E("Warm earth", "Tanah hangat"), E("Terracotta and sage on cream feel human and grounded for community-led causes.", "Terakota dan hijau sage di krem terasa manusiawi dan membumi untuk gerakan berbasis komunitas."), ["#2B1F1A", "#FBF6EF", "#FFFFFF", "#6B5C52", "#EADFD1", "#B5472E", "#3D7A6B"], ["Fraunces", "DM Sans"], ["warm", "friendly", "calm"], ["community", "komunitas", "children", "anak", "panti", "desa", "village"]),
    m(E("Hopeful sky", "Langit penuh harapan"), E("Clear blue with a sunny accent feels open and optimistic for education, health and environment causes.", "Biru jernih dengan aksen cerah terasa terbuka dan optimis untuk misi pendidikan, kesehatan, dan lingkungan."), ["#13243A", "#F4F9FD", "#FFFFFF", "#546579", "#D9E6F2", "#1F6FB5", "#E58A2B"], ["Plus Jakarta Sans", "Inter"], ["calm", "trustworthy", "friendly"], ["education", "pendidikan", "health", "kesehatan", "environment", "lingkungan", "beasiswa", "scholarship"]),
  ],
  events: [
    m(E("Elegant evening", "Malam elegan"), E("Deep plum with champagne gold feels celebratory and refined for weddings, galas and award nights.", "Ungu tua dengan emas sampanye terasa meriah dan elegan untuk pernikahan, gala, dan malam penghargaan."), ["#F6EFE6", "#1D1220", "#2A1B2E", "#CDBFC9", "#3F2A44", "#D9B25F", "#C46A8A"], ["Cormorant Garamond", "Inter"], ["premium", "bold", "warm"], ["wedding", "pernikahan", "gala", "award", "dinner", "premium", "luxury", "mewah"]),
    m(E("Fresh conference", "Konferensi segar"), E("White with teal and violet keeps a talk-heavy programme clean, modern and easy to scan.", "Putih dengan toska dan ungu menjaga program penuh sesi tetap bersih, modern, dan mudah dipindai."), ["#10222B", "#F6FAFB", "#FFFFFF", "#52666F", "#D8E5EA", "#0E7C86", "#6B4FD8"], ["Sora", "Inter"], ["professional", "minimal", "energetic"], ["conference", "konferensi", "summit", "seminar", "webinar", "hackathon", "meetup", "tech", "teknologi"]),
  ],
  realestate: [
    m(E("Warm home", "Rumah yang hangat"), E("Terracotta and sand on a soft cream page feel like a home you could live in, good for houses and family rentals.", "Terakota dan pasir di halaman krem lembut terasa seperti rumah yang bisa ditinggali, cocok untuk rumah dan sewa keluarga."), ["#2A1D16", "#FBF6EE", "#FFFFFF", "#6D5D52", "#EBDFD0", "#B4552B", "#2E6F63"], ["Fraunces", "DM Sans"], ["warm", "friendly", "calm"], ["rumah", "house", "home", "family", "keluarga", "kost", "kontrakan"]),
    m(E("Modern slate", "Slate modern"), E("Cool slate and a bright teal feel current and sharp for apartments, offices and investment property.", "Slate sejuk dan toska cerah terasa terkini dan tegas untuk apartemen, kantor, dan properti investasi."), ["#0F1B26", "#F5F8FA", "#FFFFFF", "#506172", "#DAE3EA", "#0B7F8F", "#E0A12B"], ["Sora", "Inter"], ["professional", "premium", "minimal"], ["apartment", "apartemen", "office", "kantor", "investment", "investasi", "ruko", "commercial"]),
  ],
  game: [
    m(E("Board and wood", "Papan dan kayu"), E("Walnut and teal on warm paper suit chess-like and board-style games: it looks tactile and thoughtful.", "Cokelat kenari dan toska di kertas hangat cocok untuk game bergaya catur dan papan: terasa nyata dan penuh pikiran."), ["#2A1D14", "#F6EFE3", "#FFFBF2", "#6F6154", "#E4D6C0", "#8A5230", "#1F7A6B"], ["Fraunces", "DM Sans"], ["warm", "premium", "calm"], ["chess", "catur", "board", "papan", "strategy", "strategi", "tactics", "taktik"]),
    m(E("Night arena", "Arena malam"), E("A dark page with violet and gold makes characters and effects glow; it suits competitive and fantasy games.", "Halaman gelap dengan ungu dan emas membuat karakter dan efek bersinar; cocok untuk game kompetitif dan fantasi."), ["#F2F0FF", "#12101F", "#1D1A33", "#B4AED6", "#2E2A4F", "#8F73FF", "#FFC857"], ["Sora", "Inter"], ["bold", "premium", "energetic"], ["esport", "esports", "moba", "rpg", "fantasy", "fantasi", "dungeon", "battle", "arena", "multiplayer"]),
    m(E("Candy pop", "Permen ceria"), E("Bubblegum pink and sky blue on cream keep a casual game light and friendly.", "Merah muda permen dan biru langit di krem menjaga game kasual tetap ringan dan ramah."), ["#2B2150", "#FFF9EE", "#FFFFFF", "#6A5F8A", "#F1E5CC", "#D63A74", "#2F7DE1"], ["Fredoka", "Nunito"], ["playful", "friendly", "energetic"], ["casual", "kasual", "kids", "anak", "puzzle", "mobile", "match", "cute", "lucu"]),
  ],
  general: [
    m(E("Clean blue", "Biru bersih"), E("Blue on white is the safe, readable default for almost any service.", "Biru di atas putih adalah pilihan aman dan terbaca untuk hampir semua layanan."), ["#101828", "#FFFFFF", "#F4F6FA", "#566074", "#E2E6EE", "#1B5FD1", "#0E9F8E"], ["Manrope", "Inter"], ["professional", "minimal", "trustworthy"], []),
    m(E("Warm neutral", "Netral hangat"), E("Cream and terracotta feel human and approachable.", "Krem dan terakota terasa manusiawi dan mudah didekati."), ["#2A2118", "#FAF6F0", "#FFFFFF", "#74675A", "#EBE1D3", "#B9490F", "#2F6E70"], ["DM Serif Display", "DM Sans"], ["warm", "friendly", "premium"], []),
    m(E("Bold dark", "Gelap dan tegas"), E("A near-black page with amber and sky blue feels confident and modern.", "Halaman hampir hitam dengan amber dan biru langit terasa percaya diri dan modern."), ["#F4F4F2", "#0F1115", "#1A1D23", "#A9ADB5", "#2A2E36", "#FFB400", "#4CC9F0"], ["Space Grotesk", "Inter"], ["bold", "premium"], []),
  ],
};

// A small stable number from a string, so the same business always gets the same pick.
function seedOf(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 1000) / 1000;
}

export interface MoodPick {
  primary: Mood;
  alternatives: Mood[];
  fromTemplate: boolean; // true when there is no cue at all and the template palette should lead
}

// The palettes that suit a kind of site: its default plus the extra ones.
export const moodPool = (arch: Archetype): Mood[] => [...(arch.mood ? [arch.mood] : []), ...MORE_MOODS[arch.id]];

// What the form writes into the colours box when someone taps a suggested palette.
export const PALETTE_PREFIX = "Palette: ";

// Find a palette by the name the form wrote ("Palette: Fresh and sporty").
export function moodByName(arch: Archetype, name: string): Mood | null {
  const want = name.trim().toLowerCase();
  const all = [...moodPool(arch), ...ARCHETYPES.flatMap((a) => moodPool(a)), ...Object.values(MORE_MOODS).flat()];
  return all.find((x) => x.name[0].toLowerCase() === want || x.name[1].toLowerCase() === want) ?? null;
}

// Every palette that suits this kind of site, best first. The owner's tone counts
// most, words in the description next, then the kind of site's default, and
// finally the business name (so different businesses of the same kind are not
// all coloured the same). `cue` says whether anything actually pointed at one.
const isDarkBg = (hex: string): boolean => {
  const n = parseInt(hex.replace("#", ""), 16);
  return (n >> 16) + ((n >> 8) & 255) + (n & 255) < 240;
};

export function rankMoods(arch: Archetype, tone: string, text: string, seed: string): { ranked: Mood[]; cue: boolean } {
  const pool = moodPool(arch);
  const toneWords = wordsOf(tone);
  const hay = ` ${wordsOf(text).join(" ")} `;
  const s = seedOf(seed || text);
  const scored = pool.map((mood, i) => {
    let score = 0;
    for (const t of mood.tags) if (toneWords.some((w) => w === t || (t.startsWith(w) && w.length > 3))) score += 3;
    for (const h of mood.hints) if (hay.includes(` ${h} `) || (h.length > 4 && hay.includes(` ${h}`))) score += 2;
    // A dark page, or a palette made for one niche (kids, spicy food, gyms), is a strong
    // choice: it only leads when the tone or the subject points at it.
    if (score === 0 && (isDarkBg(mood.bg) || (mood.hints.length > 0 && !(i === 0 && arch.mood)))) score -= 1.5;
    if (i === 0 && arch.mood) score += 0.4; // the default leads when nothing else speaks
    // jitter shifted per option so the seed spreads picks over the pool
    score += ((s * (i + 3) * 7.31) % 1) * 0.9;
    return { mood, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return { ranked: scored.map((x) => x.mood), cue: toneWords.length > 0 || scored.some((x) => x.score >= 2) };
}

export function chooseMood(arch: Archetype, tone: string, text: string, seed: string): MoodPick {
  const { ranked, cue } = rankMoods(arch, tone, text, seed);
  return { primary: ranked[0], alternatives: ranked.slice(1, 3), fromTemplate: arch.id === "general" && !cue };
}

export const archetypeOf = (id: ArchetypeId): Archetype => ARCHETYPES.find((a) => a.id === id) ?? ARCHETYPES[ARCHETYPES.length - 1];

const wordsOf = (s: string) => s.toLowerCase().split(/[^a-z0-9À-ɏ]+/).filter((w) => w.length > 1);

// Words that hint at a kind of site only weakly, so a clearer word wins a tie.
const WEAK = new Set(["game", "business", "bisnis", "service", "services", "jasa", "company", "perusahaan", "umkm", "studio", "bank", "tech", "teknologi", "tool", "tools", "content", "konten", "club", "bar", "guide", "art", "seni", "rental", "sewa", "class", "kelas", "event", "events", "acara", "product", "products", "produk", "developer", "platform", "mobile", "marketing", "creative", "kreatif", "teach", "teaches", "teaching", "sell", "sells", "selling", "menjual", "jual", "toys", "mainan"]);

// Drop "for <who>" tails ("an app for freelancers that scans receipts") so the
// audience does not decide what kind of site it is.
const withoutAudience = (s: string) => s.replace(/\b(for|untuk|bagi)\b[^.,;!?\n]*/gi, " ");

// The kind of site the text describes. `siteType` (from the chosen template) is
// only a fallback when the words say nothing, so a creator channel built on a
// finance template is still treated as a creator channel. When two kinds score
// the same, the one named first in the text wins.
function scoreKinds(text: string): { id: ArchetypeId; score: number; at: number }[] {
  const hay = ` ${wordsOf(withoutAudience(text)).join(" ")} `;
  const out: { id: ArchetypeId; score: number; at: number }[] = [];
  for (const a of ARCHETYPES) {
    let score = 0;
    let firstAt = Infinity;
    for (const w of a.words) {
      let at = hay.indexOf(` ${w} `);
      if (at < 0 && w.length > 4) at = hay.indexOf(` ${w}`);
      if (at >= 0) {
        score += w.includes(" ") ? 2 : WEAK.has(w) ? 0.5 : 1;
        firstAt = Math.min(firstAt, at);
      }
    }
    if (score > 0) out.push({ id: a.id, score, at: firstAt });
  }
  // Highest score first; when two tie, the one named first in the text.
  return out.sort((x, y) => y.score - x.score || x.at - y.at);
}

export function detectArchetype(text: string, siteType?: string | null): ArchetypeId {
  const top = scoreKinds(text)[0];
  if (top) return top.id;
  if (siteType) {
    const hit = ARCHETYPES.find((a) => a.siteTypes.includes(siteType));
    if (hit) return hit.id;
  }
  return "general";
}

// A second kind the text clearly also describes ("a bakery that also teaches baking classes"):
// it must score at least 1.5 on its own and at least half of the main kind. Weak, single-word
// hints never make a site "mixed".
// It also needs a cue that the owner offers both ("also", "as well", "plus", "sekaligus"...), and the main
// kind must be one where another subject is only a topic: a foundation for schools is still a foundation.
const BOTH_CUE = /\b(also|as well|plus|besides|in addition|sekaligus|selain itu|juga|serta|dan juga)\b/i;
const TOPIC_KINDS = new Set<ArchetypeId>(["nonprofit", "community", "events", "creator", "game", "general"]);
export function detectSecondary(text: string, primary: ArchetypeId): ArchetypeId | null {
  if (TOPIC_KINDS.has(primary) || !BOTH_CUE.test(text)) return null;
  const all = scoreKinds(text);
  const top = all.find((x) => x.id === primary)?.score ?? all[0]?.score ?? 0;
  const next = all.find((x) => x.id !== primary && x.id !== "general");
  if (!next || next.score < 1.5 || next.score < top * 0.5) return null;
  return next.id;
}

// Common Indonesian function words. Two or more hits means the text is Indonesian.
const ID_WORDS = new Set(["yang", "dan", "untuk", "dengan", "adalah", "kami", "saya", "kita", "dari", "ini", "itu", "atau", "juga", "bisa", "ada", "tidak", "sebuah", "menjual", "membuat", "usaha", "toko", "jasa", "kedai", "pelanggan", "karakter", "kanal", "konten", "harga", "murah", "terbaik", "mereka", "para", "tentang", "di", "ke", "pada"]);
export function looksIndonesian(text: string): boolean {
  let hits = 0;
  for (const w of wordsOf(text)) if (w.length > 2 && ID_WORDS.has(w)) hits += 1;
  return hits >= 2;
}

// "Indonesian", "Bahasa Indonesia", "Indonesian and English", "id" ... -> "id"; everything else "en".
export function siteLang(language: string): SpecLang {
  return /indones|bahasa|^id\b/i.test(language) ? "id" : "en";
}
export const isBilingual = (language: string): boolean => /indones|bahasa/i.test(language) && /english|inggris|bilingual|dua bahasa/i.test(language);

export function textOf(parts: (string | undefined)[]): string {
  return parts.filter(Boolean).join(" . ");
}

export const TONES: { value: string; label: L }[] = [
  { value: "Friendly", label: ["Friendly", "Ramah"] },
  { value: "Professional", label: ["Professional", "Profesional"] },
  { value: "Playful", label: ["Playful", "Ceria"] },
  { value: "Warm", label: ["Warm", "Hangat"] },
  { value: "Premium", label: ["Premium", "Premium"] },
  { value: "Minimal", label: ["Minimal", "Minimalis"] },
  { value: "Bold", label: ["Bold", "Berani"] },
  { value: "Calm", label: ["Calm", "Tenang"] },
  { value: "Energetic", label: ["Energetic", "Energik"] },
  { value: "Trustworthy", label: ["Trustworthy", "Tepercaya"] },
];

// Quick colour choices. "" means "like the template" (the default: its colours and typefaces);
// MATCH_TOPIC_COLORS asks for a palette that fits the subject instead.
export const KEEP_TEMPLATE_COLORS = "Keep the template's colours";
export const MATCH_TOPIC_COLORS = "Match my topic";
export const COLOR_CHOICES: { id: string; label: L; value: string; swatch: string[] }[] = [
  { id: "keep", label: ["Like the template", "Seperti template"], value: "", swatch: [] },
  { id: "match", label: ["Match my topic", "Sesuai topik saya"], value: MATCH_TOPIC_COLORS, swatch: [] },
  { id: "earthy", label: ["Warm and earthy", "Hangat dan membumi"], value: "warm brown, cream and caramel", swatch: ["#B4561F", "#FBF5EC"] },
  { id: "fresh", label: ["Fresh green", "Hijau segar"], value: "fresh green and white", swatch: ["#2A7F62", "#F3F8F6"] },
  { id: "calm", label: ["Calm blue", "Biru tenang"], value: "calm blue and white", swatch: ["#1B64D6", "#F7F8FB"] },
  { id: "bold", label: ["Bold and dark", "Gelap dan tegas"], value: "dark navy and bright yellow, dark background", swatch: ["#F5B700", "#0F1B33"] },
  { id: "playful", label: ["Playful and bright", "Ceria dan cerah"], value: "coral red and sunny yellow on cream", swatch: ["#E8472B", "#F5B700"] },
  { id: "pastel", label: ["Soft pastel", "Pastel lembut"], value: "soft pink and lavender pastel", swatch: ["#F4B6C8", "#C9B8F0"] },
];

export const LANGUAGE_CHOICES: { value: string; label: L }[] = [
  { value: "English", label: ["English", "Inggris"] },
  { value: "Indonesian (Bahasa Indonesia)", label: ["Bahasa Indonesia", "Bahasa Indonesia"] },
  { value: "Indonesian and English (bilingual, with a language switcher)", label: ["Both (switcher)", "Keduanya (ada pilihan bahasa)"] },
];

export interface Preset {
  id: string;
  label: L;
  businessName: L;
  description: L;
  audience: L;
  goal: L;
  pages: string[];
  features: string[];
  tone: string;
}

export const PRESETS: Preset[] = [
  {
    id: "coffee",
    label: ["Coffee shop", "Kedai kopi"],
    businessName: ["Kopi Senja", "Kopi Senja"],
    description: [
      "A small specialty coffee shop in Bandung that roasts its own beans and sells them online. We want people to see the menu, find the shop and order beans.",
      "Kedai kopi spesialti kecil di Bandung yang menyangrai biji kopinya sendiri dan menjualnya online. Kami ingin orang bisa melihat menu, menemukan lokasi, dan memesan biji kopi.",
    ],
    audience: ["Students and young professionals nearby", "Mahasiswa dan pekerja muda di sekitar"],
    goal: ["Order beans online or visit the shop", "Pesan biji kopi online atau datang ke kedai"],
    pages: ["Home", "Menu", "About", "Contact"],
    features: ["Online shop", "Maps / locations", "Contact form"],
    tone: "Warm",
  },
  {
    id: "channel",
    label: ["YouTube channel", "Kanal YouTube"],
    businessName: ["Faljo & Momoy", "Faljo & Momoy"],
    description: [
      "Two animated characters who make short, funny videos about healthy everyday life on YouTube. The site introduces the characters and sends people to the latest videos.",
      "Dua karakter animasi yang membuat video pendek yang lucu tentang hidup sehat sehari-hari di YouTube. Situs ini memperkenalkan karakternya dan mengarahkan orang ke video terbaru.",
    ],
    audience: ["Young viewers who like light, funny content", "Penonton muda yang suka konten ringan dan lucu"],
    goal: ["Watch the latest videos", "Menonton video terbaru"],
    pages: ["Home", "About", "Videos", "Contact"],
    features: ["Video / YouTube embed", "Social media links", "Contact form"],
    tone: "Playful",
  },
  {
    id: "designer",
    label: ["Freelance designer", "Desainer freelance"],
    businessName: ["Studio Rani", "Studio Rani"],
    description: [
      "A freelance brand and web designer who helps small businesses look professional online. The site shows selected projects and makes it easy to start a project.",
      "Desainer brand dan web freelance yang membantu bisnis kecil tampil profesional secara online. Situs menampilkan proyek pilihan dan memudahkan orang memulai proyek.",
    ],
    audience: ["Small business owners who need a brand or a website", "Pemilik usaha kecil yang butuh brand atau website"],
    goal: ["Hire me for a project", "Menyewa saya untuk sebuah proyek"],
    pages: ["Home", "Portfolio", "About", "Contact"],
    features: ["Portfolio / gallery", "Contact form", "Testimonials / reviews"],
    tone: "Minimal",
  },
  {
    id: "store",
    label: ["Online store", "Toko online"],
    businessName: ["Rumah Tenun", "Rumah Tenun"],
    description: [
      "An online store that sells handmade woven bags and home decor made by small craft groups across Indonesia.",
      "Toko online yang menjual tas tenun dan dekorasi rumah buatan tangan dari kelompok pengrajin kecil di seluruh Indonesia.",
    ],
    audience: ["Gift buyers and people who like handmade goods", "Pembeli hadiah dan pecinta barang buatan tangan"],
    goal: ["Buy a product", "Membeli produk"],
    pages: ["Home", "Products", "About", "FAQ", "Contact"],
    features: ["Online shop", "WhatsApp chat button", "Testimonials / reviews"],
    tone: "Premium",
  },
  {
    id: "clinic",
    label: ["Clinic or studio", "Klinik atau studio"],
    businessName: ["Klinik Sehat Bersama", "Klinik Sehat Bersama"],
    description: [
      "A neighbourhood family clinic with two doctors and a dental room. Patients should be able to see services and opening hours and book a visit.",
      "Klinik keluarga di lingkungan dengan dua dokter dan satu ruang gigi. Pasien bisa melihat layanan dan jam buka lalu membuat janji kunjungan.",
    ],
    audience: ["Families living nearby", "Keluarga yang tinggal di sekitar"],
    goal: ["Book a visit", "Buat janji kunjungan"],
    pages: ["Home", "Services", "About", "FAQ", "Contact"],
    features: ["Booking / appointments", "Maps / locations", "WhatsApp chat button"],
    tone: "Calm",
  },
  {
    id: "app",
    label: ["App or SaaS", "Aplikasi atau SaaS"],
    businessName: ["Catatku", "Catatku"],
    description: [
      "A simple expense tracking app for freelancers that scans receipts and builds a monthly summary. The site explains how it works and gets people to sign up for early access.",
      "Aplikasi pencatat pengeluaran sederhana untuk freelancer yang memindai struk dan membuat ringkasan bulanan. Situs menjelaskan cara kerjanya dan mengajak orang mendaftar akses awal.",
    ],
    audience: ["Freelancers and solo business owners", "Freelancer dan pemilik usaha perorangan"],
    goal: ["Join the waitlist", "Gabung daftar tunggu"],
    pages: ["Home", "Pricing", "FAQ", "Contact"],
    features: ["Pricing table", "Newsletter signup", "App download links"],
    tone: "Professional",
  },
  {
    id: "course",
    label: ["Course or school", "Kursus atau sekolah"],
    businessName: ["Bimbel Cerdas", "Bimbel Cerdas"],
    description: [
      "A small tutoring centre for high school students with weekly classes in maths and English. Parents want to see the programmes, prices and teachers.",
      "Bimbingan belajar kecil untuk siswa SMA dengan kelas mingguan matematika dan bahasa Inggris. Orang tua ingin melihat program, harga, dan pengajarnya.",
    ],
    audience: ["Parents and high school students", "Orang tua dan siswa SMA"],
    goal: ["Book a free trial class", "Pesan kelas percobaan gratis"],
    pages: ["Home", "Services", "Pricing", "Team", "Contact"],
    features: ["Pricing table", "WhatsApp chat button", "Testimonials / reviews"],
    tone: "Friendly",
  },
];

// What the form should offer for the words typed so far.
export interface Suggestion {
  archetype: Archetype;
  secondary: Archetype | null; // a second kind the text also describes, if any
  pages: string[];
  features: string[];
  goals: L[];
  audiences: L[];
  tones: string[];
}

export function suggestFor(text: string, siteType?: string | null): Suggestion {
  const archetype = archetypeOf(detectArchetype(text, siteType));
  const sec = detectSecondary(text, archetype.id);
  const secondary = sec ? archetypeOf(sec) : null;
  const { pages, features } = defaultsFor(archetype, secondary);
  return { archetype, secondary, pages, features, goals: archetype.goals, audiences: archetype.audiences, tones: archetype.tones };
}

// The pages and features a site of this kind starts with. A mixed site keeps its own and takes the
// two best pages and one feature of the second kind.
export function defaultsFor(archetype: Archetype, secondary: Archetype | null): { pages: string[]; features: string[] } {
  const pages = [...archetype.pages];
  const features = [...archetype.features];
  if (secondary) {
    for (const p of secondary.pages.filter((p) => !pages.includes(p) && p !== "Home").slice(0, 2)) pages.splice(Math.max(1, pages.length - 1), 0, p);
    const f = secondary.features.find((f) => !features.includes(f) && f !== "Contact form");
    if (f) features.push(f);
  }
  return { pages, features };
}

// Main-action label for a button, taken from the owner's own goal text when we
// can read it, otherwise from the kind of site.
const CTA_RULES: { re: RegExp; label: L }[] = [
  { re: /\bplay\b|main(kan)?\b|bermain/i, label: ["Play now", "Main sekarang"] },
  { re: /subscribe|langganan/i, label: ["Subscribe", "Subscribe"] },
  { re: /youtube|watch|tonton|video/i, label: ["Watch on YouTube", "Tonton di YouTube"] },
  { re: /whatsapp|\bwa\b/i, label: ["Chat on WhatsApp", "Chat lewat WhatsApp"] },
  { re: /waitlist|daftar tunggu|early access|akses awal/i, label: ["Join the waitlist", "Gabung daftar tunggu"] },
  { re: /free trial|uji coba|coba gratis/i, label: ["Start free trial", "Mulai uji coba gratis"] },
  { re: /enrol|enroll|daftar kursus|daftar kelas/i, label: ["Enrol now", "Daftar sekarang"] },
  { re: /donat|sumbang|infaq|sedekah|zakat/i, label: ["Donate now", "Donasi sekarang"] },
  { re: /ticket|tiket|rsvp|register for|daftar acara/i, label: ["Get tickets", "Beli tiket"] },
  { re: /viewing|survei|survey|site visit|kunjungan lokasi/i, label: ["Book a viewing", "Jadwalkan kunjungan"] },
  { re: /book|reserv|appointment|janji|jadwal|pesan meja/i, label: ["Book now", "Pesan sekarang"] },
  { re: /order|buy|purchase|shop|beli|pesan|belanja/i, label: ["Order now", "Pesan sekarang"] },
  { re: /quote|penawaran|konsultasi|consult/i, label: ["Get a quote", "Minta penawaran"] },
  { re: /hire|project|proyek|sewa/i, label: ["Start a project", "Mulai proyek"] },
  { re: /demo/i, label: ["Request a demo", "Minta demo"] },
  { re: /download|unduh|install/i, label: ["Download the app", "Unduh aplikasi"] },
  { re: /sign.?up|register|daftar|join|gabung|bergabung|trial|coba/i, label: ["Get started", "Mulai sekarang"] },
  { re: /visit|datang|kunjung|location|lokasi|find us/i, label: ["Find us", "Temukan kami"] },
  { re: /donat|support|dukung/i, label: ["Support us", "Dukung kami"] },
  { re: /contact|hubungi|touch|collab|kolaborasi/i, label: ["Get in touch", "Hubungi kami"] },
];

export function ctaLabel(goal: string, arch: Archetype, lang: SpecLang): string {
  const find = (g: string) => CTA_RULES.find((r) => r.re.test(g))?.label;
  const hit = (goal ? find(goal) : undefined) ?? find(arch.goals[0][0]) ?? (["Get in touch", "Hubungi kami"] as const);
  return pick(hit, lang);
}
