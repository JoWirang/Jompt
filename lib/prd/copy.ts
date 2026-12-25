// Draft website copy and wording for the instant Spec writer, in English and
// Indonesian. Everything here is deliberately factual: it explains and invites
// but never claims awards, numbers, reviews or prices the owner has not given.
// Every string here is read by a visitor of the finished site, so none of it may tell a builder what to
// make: that goes in a `note`. Placeholders: {name} business name, {one} the owner's own first sentence.
import type { ArchetypeId, L } from "./suggest";

export interface HomeCopy {
  hero: { h: L; sub: L };
  intro: { h: L; d: L };
  values: { t: L; d: L }[]; // three blocks
  special: { title: L; purpose: L; h: L; d: L; note: string }; // the block that fits this kind of site best; note: for the builder
  steps: { h: L; items: { t: L; d: L }[] };
  proof: { h: L; d: L; note?: string };
  closing: { h: L; d: L };
}

export interface Nouns {
  offer: L; // what visitors come for, plural
  offerOne: L;
  source: L; // where the typical visitor comes from
  second: L; // who the second persona is
  secondAct: L; // what they want
  imagery: string; // photo direction (English)
  motion: string; // extra motion note (English)
}

export const NOUNS: Record<ArchetypeId, Nouns> = {
  creator: {
    offer: ["videos", "video"],
    offerOne: ["video", "video"],
    source: ["a shared link, a video description or a search result", "tautan yang dibagikan, deskripsi video, atau hasil pencarian"],
    second: ["A brand or collaborator who wants to know who is behind the channel", "Brand atau kolaborator yang ingin tahu siapa di balik kanal ini"],
    secondAct: ["find a way to propose a collaboration", "menemukan cara untuk mengajukan kolaborasi"],
    imagery: "Use the creator's own artwork, character art and video thumbnails. Keep shapes round and colourful; crop thumbnails consistently at 16:9 and never use stock people to stand in for the creator.",
    motion: "Playful, slightly springy hover on cards and buttons (a small lift or wiggle) is welcome, but keep each effect under 300 ms and never auto-play video with sound.",
  },
  food: {
    offer: ["menu items", "menu"],
    offerOne: ["dish or drink", "hidangan atau minuman"],
    source: ["Google Maps, Instagram or a friend's recommendation", "Google Maps, Instagram, atau rekomendasi teman"],
    second: ["A first-time visitor deciding whether to come", "Pengunjung baru yang menimbang apakah mau datang"],
    secondAct: ["see the menu, the prices and where the place is", "melihat menu, harga, dan lokasi tempatnya"],
    imagery: "Real photos of the food, drinks and the room, shot in natural light and cropped consistently (4:3 or 1:1). Close-ups of texture work better than wide shots. Avoid generic stock food.",
    motion: "Gentle image zoom on hover (up to 4%) and soft fades for sections; nothing that delays reading the menu.",
  },
  shop: {
    offer: ["products", "produk"],
    offerOne: ["product", "produk"],
    source: ["Instagram, TikTok or a marketplace listing", "Instagram, TikTok, atau etalase marketplace"],
    second: ["A gift buyer who needs reassurance on quality, delivery and returns", "Pembeli hadiah yang butuh kepastian soal kualitas, pengiriman, dan retur"],
    secondAct: ["check delivery, payment and returns before buying", "memeriksa pengiriman, pembayaran, dan retur sebelum membeli"],
    imagery: "Product photos on a clean, consistent background plus a few lifestyle shots; show scale and detail. Every product gets at least three images (front, detail, in use) at the same aspect ratio.",
    motion: "Quick image swap on product hover, a subtle 'added to cart' confirmation and smooth drawer cart; keep all under 250 ms.",
  },
  portfolio: {
    offer: ["projects", "proyek"],
    offerOne: ["project", "proyek"],
    source: ["a referral, a social post or a search for the service", "rujukan, unggahan media sosial, atau pencarian jasa"],
    second: ["A hiring manager or agency comparing several people quickly", "Pemberi kerja atau agensi yang membandingkan beberapa orang dengan cepat"],
    secondAct: ["see the best work and the process within a minute", "melihat karya terbaik dan prosesnya dalam satu menit"],
    imagery: "The work itself is the imagery: large, uncropped project images with consistent framing and captions. Use a portrait of the owner on the About page only.",
    motion: "Restrained editorial motion: image reveal on scroll (fade and 12 px rise) and a slow cross-fade between project images.",
  },
  pro: {
    offer: ["services", "layanan"],
    offerOne: ["service", "layanan"],
    source: ["a search, a referral or a LinkedIn post", "pencarian, rujukan, atau unggahan LinkedIn"],
    second: ["A decision maker who needs proof before booking a call", "Pengambil keputusan yang butuh bukti sebelum memesan panggilan"],
    secondAct: ["see who is behind the service, how it works and what happens next", "melihat siapa di balik layanan, cara kerjanya, dan langkah berikutnya"],
    imagery: "Real team and workplace photos, simple diagrams for the process and, with permission, client logos. Avoid handshake and laptop stock photos.",
    motion: "Minimal: fade and short rise on sections, underline growth on links. Nothing decorative.",
  },
  local: {
    offer: ["services", "layanan"],
    offerOne: ["service", "layanan"],
    source: ["Google Maps, WhatsApp or a neighbour's recommendation", "Google Maps, WhatsApp, atau rekomendasi tetangga"],
    second: ["A repeat customer who just wants to book quickly", "Pelanggan lama yang hanya ingin memesan dengan cepat"],
    secondAct: ["book or message in two taps", "memesan atau mengirim pesan dalam dua ketukan"],
    imagery: "Real photos of the place, the team at work and finished results (before and after where it makes sense). Shoot in daylight; keep a consistent crop.",
    motion: "Light and friendly: soft hover lift on cards, a sticky booking button that stays still while scrolling.",
  },
  health: {
    offer: ["services", "layanan"],
    offerOne: ["service", "layanan"],
    source: ["a search for a nearby provider or a recommendation", "pencarian penyedia terdekat atau rekomendasi"],
    second: ["A nervous first-time patient or client who wants to know what to expect", "Pasien atau klien baru yang gugup dan ingin tahu apa yang akan terjadi"],
    secondAct: ["understand the first visit, the people and the cost", "memahami kunjungan pertama, orang-orangnya, dan biayanya"],
    imagery: "Warm, real photos of the space and the practitioners (with consent), soft natural light, no clinical stock images and no before-and-after promises.",
    motion: "Slow and calm: 200 to 300 ms fades, no sudden movement.",
  },
  saas: {
    offer: ["features", "fitur"],
    offerOne: ["feature", "fitur"],
    source: ["a search, a launch post or a friend's recommendation", "pencarian, unggahan peluncuran, atau rekomendasi teman"],
    second: ["A cautious team lead who wants to know it is safe and what it costs", "Ketua tim yang berhati-hati dan ingin tahu apakah aman dan berapa biayanya"],
    secondAct: ["check pricing, security and how to get started", "memeriksa harga, keamanan, dan cara memulai"],
    imagery: "Real product screenshots in a clean device frame, simple diagrams for the flow and one hero visual. No abstract stock 'technology' imagery.",
    motion: "Crisp interface motion: 150 to 200 ms hover states and one subtle hero animation that shows the product in use.",
  },
  education: {
    offer: ["programmes", "program"],
    offerOne: ["programme", "program"],
    source: ["a recommendation from a parent or friend, or a search", "rekomendasi dari orang tua atau teman, atau pencarian"],
    second: ["A parent comparing options for a child", "Orang tua yang membandingkan pilihan untuk anaknya"],
    secondAct: ["see the programmes, the teachers, the schedule and the price", "melihat program, pengajar, jadwal, dan harganya"],
    imagery: "Real photos of classes and teachers (with consent), bright and natural. Avoid staged stock students.",
    motion: "Cheerful but calm: gentle card lift on hover and short fades; no motion that competes with schedules and prices.",
  },
  travel: {
    offer: ["stays and trips", "penginapan dan perjalanan"],
    offerOne: ["stay or trip", "penginapan atau perjalanan"],
    source: ["a social post, a travel blog or a search for the destination", "unggahan media sosial, blog perjalanan, atau pencarian destinasi"],
    second: ["A planner comparing dates, prices and what is included", "Perencana yang membandingkan tanggal, harga, dan fasilitas"],
    secondAct: ["check availability, inclusions and how to book", "memeriksa ketersediaan, fasilitas, dan cara memesan"],
    imagery: "Large, real photos of the place at different times of day, with people in them where possible. Keep a consistent colour grade.",
    motion: "Slow, cinematic: gentle parallax-free image fades and a calm hero crossfade (paused for reduced motion).",
  },
  property: {
    offer: ["projects", "proyek"],
    offerOne: ["project", "proyek"],
    source: ["a referral, a social post or a search for the area", "rujukan, unggahan media sosial, atau pencarian area"],
    second: ["A client comparing two or three studios or developers", "Klien yang membandingkan dua atau tiga studio atau pengembang"],
    secondAct: ["see finished projects and understand the process and budget", "melihat proyek yang selesai serta memahami proses dan anggarannya"],
    imagery: "Large, well-lit photos of finished work with location and year in the caption. Floor plans or sketches add trust. No renders presented as real photos.",
    motion: "Slow, confident fades and image reveals; no bouncing or sliding UI.",
  },
  community: {
    offer: ["events", "acara"],
    offerOne: ["event", "acara"],
    source: ["a friend's invite, a social post or a group chat", "ajakan teman, unggahan media sosial, atau grup chat"],
    second: ["Someone curious about joining who wants to see what it is like", "Orang yang penasaran ingin bergabung dan melihat seperti apa suasananya"],
    secondAct: ["see photos, the next event and how to join", "melihat foto, acara berikutnya, dan cara bergabung"],
    imagery: "Real photos of people at past events (with consent), full of life and colour. Crop to faces, avoid empty rooms.",
    motion: "Lively but light: gentle hover lift and a short confetti-free celebration on sign-up success.",
  },
  game: {
    offer: ["heroes and game modes", "pahlawan dan mode permainan"],
    offerOne: ["hero or game mode", "pahlawan atau mode permainan"],
    source: ["a friend's invite, a video, a social post or an app store search", "ajakan teman, video, unggahan media sosial, atau pencarian di toko aplikasi"],
    second: ["A curious player who wants to know how the game works before trying it", "Pemain yang penasaran dan ingin tahu cara kerja game sebelum mencobanya"],
    secondAct: ["understand the rules in a minute and find where to play", "memahami aturan dalam semenit dan menemukan tempat bermain"],
    imagery: "Use real screenshots or short gameplay clips, hero and character art and the board or arena itself. Show the game in action in the first screen; never use generic stock gaming photos or fake player counts.",
    motion: "Playful, slightly springy hover on cards and the play button (small lift or tilt), a short hero-art reveal on load; keep each effect under 300 ms and never auto-play sound.",
  },
  nonprofit: {
    offer: ["programmes", "program"],
    offerOne: ["programme", "program"],
    source: ["a friend's recommendation, a social post or a news story", "rekomendasi teman, unggahan media sosial, atau berita"],
    second: ["A cautious donor who wants to know where the money goes", "Donatur berhati-hati yang ingin tahu ke mana dana disalurkan"],
    secondAct: ["see the programmes, who runs them and how donations are used", "melihat program, siapa yang menjalankannya, dan bagaimana donasi digunakan"],
    imagery: "Real photos of the work and the people it helps, taken with consent and shown with dignity (no pity shots, no stock). Show volunteers and staff at work, and caption each photo with the place and what is happening.",
    motion: "Calm and unhurried: soft fades and a gentle count-up for impact numbers (only real, documented ones); nothing that pressures the donor.",
  },
  events: {
    offer: ["sessions", "sesi"],
    offerOne: ["session", "sesi"],
    source: ["a social post, an invitation or a friend going", "unggahan media sosial, undangan, atau teman yang ikut"],
    second: ["A decision-maker comparing the programme, the speakers and the price", "Pengambil keputusan yang membandingkan program, pembicara, dan harga"],
    secondAct: ["check the date, the schedule and what the ticket includes", "memeriksa tanggal, jadwal, dan apa yang termasuk dalam tiket"],
    imagery: "Photos and short clips from the previous edition (real crowds, real stage), speaker portraits in one consistent style, and the venue. For a first edition use the venue and moodboard art, clearly not a past crowd.",
    motion: "Energetic but short: a countdown, a quick reveal of the date and sticky ticket button on mobile; keep every effect under 300 ms and respect reduced motion.",
  },
  realestate: {
    offer: ["listings", "properti"],
    offerOne: ["listing", "properti"],
    source: ["a marketplace listing, a social post or a referral", "iklan marketplace, unggahan media sosial, atau rujukan"],
    second: ["An owner who wants to sell or let and is comparing agents", "Pemilik yang ingin menjual atau menyewakan dan membandingkan agen"],
    secondAct: ["see how you work, what you have sold and how to get a valuation", "melihat cara kerja Anda, apa yang pernah terjual, dan cara mendapat penilaian"],
    imagery: "Bright, straight, real photos of every room and the street, taken at the same time of day, plus a floor plan where possible. Never use renders as photos and never use another property's pictures.",
    motion: "Quiet and quick: image carousels that work by swipe and arrow keys, a smooth filter update, no autoplay.",
  },
  general: {
    offer: ["services", "layanan"],
    offerOne: ["service", "layanan"],
    source: ["a search, a social post or a recommendation", "pencarian, unggahan media sosial, atau rekomendasi"],
    second: ["A cautious visitor who wants proof before reaching out", "Pengunjung yang berhati-hati dan ingin bukti sebelum menghubungi"],
    secondAct: ["understand who you are, what you offer and what happens next", "memahami siapa Anda, apa yang ditawarkan, dan apa langkah berikutnya"],
    imagery: "Real photos of the owner, the team and the work. Keep one consistent crop and colour treatment.",
    motion: "Subtle fades and short hover transitions, nothing that slows reading.",
  },
};

const home = (c: HomeCopy): HomeCopy => c;

export const HOME: Record<ArchetypeId, HomeCopy> = {
  creator: home({
    hero: { h: ["Meet {name}", "Kenalan dengan {name}"], sub: ["{one}. Start with the newest video and go from there.", "{one}. Mulai dari video terbaru dan lanjut dari sana."] },
    intro: { h: ["Who is behind the screen", "Siapa di balik layar"], d: ["Videos made with care, and the people behind them. Here is what to expect before you press play.", "Video yang dibuat dengan sungguh-sungguh, beserta orang di baliknya. Ini yang bisa Anda harapkan sebelum menekan play."] },
    values: [
      { t: ["Fresh videos", "Video segar"], d: ["The newest upload sits right here, so there is always something new to watch.", "Unggahan terbaru ada di sini, jadi selalu ada tontonan baru."] },
      { t: ["Pick a series", "Pilih serial"], d: ["Browse by topic or series if you would rather start somewhere specific.", "Jelajahi berdasarkan topik atau serial jika ingin mulai dari yang spesifik."] },
      { t: ["Follow along", "Ikuti terus"], d: ["Find {name} on social media for updates between videos.", "Temukan {name} di media sosial untuk kabar di sela video."] },
    ],
    special: { title: ["Latest video", "Video terbaru"], purpose: ["Give visitors something to watch without leaving the page.", "Memberi pengunjung sesuatu untuk ditonton tanpa meninggalkan halaman."], h: ["Press play on the newest one", "Putar yang terbaru"], d: ["The latest upload first, with a few older favourites right after it.", "Unggahan terbaru di urutan pertama, lalu beberapa favorit lama."], note: "The newest upload embedded, with two or three older favourites below it." },
    steps: { h: ["New here? Three easy ways in", "Baru di sini? Tiga cara mudah memulai"], items: [{ t: ["Watch one", "Tonton satu"], d: ["Start with the newest video.", "Mulai dari video terbaru."] }, { t: ["Meet the cast", "Kenali pemerannya"], d: ["Read who is who on the About page.", "Baca siapa saja mereka di halaman Tentang."] }, { t: ["Stay in touch", "Tetap terhubung"], d: ["Follow or subscribe so you do not miss the next one.", "Ikuti atau subscribe agar tidak ketinggalan yang berikutnya."] }] },
    proof: { h: ["What viewers say", "Kata penonton"], d: ["What viewers tell us after watching.", "Cerita penonton setelah menonton."] },
    closing: { h: ["Your next video is waiting", "Video berikutnya sudah menunggu"], d: ["Come back whenever you want a break, a laugh or something new to watch.", "Kembali kapan saja saat butuh jeda, tawa, atau tontonan baru."] },
  }),
  food: home({
    hero: { h: ["{name}, made to be shared", "{name}, untuk dinikmati bersama"], sub: ["{one}. See what is on the menu and find your way to us.", "{one}. Lihat menunya dan temukan jalan menuju kami."] },
    intro: { h: ["What we serve", "Apa yang kami sajikan"], d: ["Get to know {name}: what we make, how we make it and who we make it for.", "Kenali {name}: apa yang kami buat, bagaimana membuatnya, dan untuk siapa."] },
    values: [
      { t: ["On the menu", "Di menu"], d: ["See our dishes and drinks with photos and prices.", "Lihat hidangan dan minuman kami lengkap dengan foto dan harga."] },
      { t: ["Come by", "Mampir"], d: ["Address, opening hours and a map, so planning a visit takes seconds.", "Alamat, jam buka, dan peta, jadi merencanakan kunjungan hanya butuh beberapa detik."] },
      { t: ["Take it home", "Bawa pulang"], d: ["Order ahead, or ask us about delivery.", "Pesan lebih dulu, atau tanyakan soal pengantaran."] },
    ],
    special: { title: ["Best sellers", "Menu andalan"], purpose: ["Help first-time visitors choose.", "Membantu pengunjung baru memilih."], h: ["Not sure what to try?", "Bingung mau coba apa?"], d: ["A few favourites to help you choose.", "Beberapa favorit untuk membantu Anda memilih."], note: "Three to six favourites, each with a photo, a one-line description and a price." },
    steps: { h: ["Order in three steps", "Pesan dalam tiga langkah"], items: [{ t: ["Choose", "Pilih"], d: ["Browse the menu.", "Lihat menu."] }, { t: ["Order", "Pesan"], d: ["Order online, by message or at the counter.", "Pesan online, lewat pesan, atau di kasir."] }, { t: ["Enjoy", "Nikmati"], d: ["Pick it up, have it delivered or stay and sit down.", "Ambil sendiri, minta diantar, atau duduk dan nikmati di tempat."] }] },
    proof: { h: ["Kind words", "Kata mereka"], d: ["What our guests say, in their own words.", "Kata para tamu kami, apa adanya."] },
    closing: { h: ["Save a seat for us", "Sisakan satu kursi untuk kami"], d: ["Whether it is a quick takeaway or a long afternoon, the door is open.", "Entah sekadar bungkus cepat atau sore yang panjang, pintu kami terbuka."] },
  }),
  shop: home({
    hero: { h: ["{name}", "{name}"], sub: ["{one}. Browse the collection and find something for you.", "{one}. Jelajahi koleksinya dan temukan yang cocok untuk Anda."] },
    intro: { h: ["What you will find here", "Yang akan Anda temukan di sini"], d: ["Here is what we sell at {name}, where it comes from and why we chose it.", "Inilah yang kami jual di {name}, dari mana asalnya, dan mengapa kami memilihnya."] },
    values: [
      { t: ["Easy to browse", "Mudah dijelajahi"], d: ["Clear categories and filters so you reach the right {offerOne} fast.", "Kategori dan filter yang jelas agar Anda cepat sampai ke produk yang tepat."] },
      { t: ["Clear details", "Detail yang jelas"], d: ["Photos, sizes, materials and prices stated plainly on every product page.", "Foto, ukuran, bahan, dan harga tertulis jelas di setiap halaman produk."] },
      { t: ["Simple delivery and returns", "Pengiriman dan retur yang sederhana"], d: ["How shipping, payment and returns work, explained in one short page.", "Cara kerja pengiriman, pembayaran, dan retur, dijelaskan dalam satu halaman singkat."] },
    ],
    special: { title: ["Featured products", "Produk pilihan"], purpose: ["Put the strongest products in front of every visitor.", "Menampilkan produk terkuat di depan setiap pengunjung."], h: ["Start with these", "Mulai dari ini"], d: ["A good place to begin if you are new here.", "Titik awal yang pas kalau Anda baru pertama kali datang."], note: "Four to eight products with photo, name and price, best sellers first." },
    steps: { h: ["How ordering works", "Cara memesan"], items: [{ t: ["Pick", "Pilih"], d: ["Choose your product and options.", "Pilih produk dan variannya."] }, { t: ["Pay", "Bayar"], d: ["Check out with the payment method you prefer.", "Bayar dengan metode yang Anda suka."] }, { t: ["Receive", "Terima"], d: ["Track the parcel until it arrives.", "Pantau paket hingga tiba."] }] },
    proof: { h: ["From our customers", "Dari pelanggan kami"], d: ["What customers say after their order arrives.", "Kata pelanggan setelah pesanannya sampai."] },
    closing: { h: ["Something caught your eye?", "Ada yang menarik perhatian?"], d: ["The whole collection is a tap away, and questions are welcome before you buy.", "Seluruh koleksi hanya sejauh satu ketukan, dan Anda boleh bertanya sebelum membeli."] },
  }),
  portfolio: home({
    hero: { h: ["{name}", "{name}"], sub: ["{one}. Selected work below, and an easy way to start a project.", "{one}. Karya pilihan di bawah, dan cara mudah untuk memulai proyek."] },
    intro: { h: ["How I can help", "Bagaimana saya bisa membantu"], d: ["The work I do, who I do it for and what makes a good project.", "Pekerjaan yang saya lakukan, untuk siapa, dan proyek seperti apa yang cocok."] },
    values: [
      { t: ["Clear process", "Proses yang jelas"], d: ["From first call to delivery, you always know the next step.", "Dari panggilan pertama sampai selesai, Anda selalu tahu langkah berikutnya."] },
      { t: ["Work you can see", "Karya yang bisa dilihat"], d: ["Real projects with the problem, the work and the result.", "Proyek nyata beserta masalah, pengerjaan, dan hasilnya."] },
      { t: ["Easy to reach", "Mudah dihubungi"], d: ["A short form or a message, and you get a reply with next steps.", "Cukup formulir singkat atau pesan, lalu Anda menerima balasan dengan langkah berikutnya."] },
    ],
    special: { title: ["Selected work", "Karya pilihan"], purpose: ["Let the work make the argument.", "Membiarkan karya yang berbicara."], h: ["Recent projects", "Proyek terbaru"], d: ["A few pieces that show how I work.", "Beberapa karya yang menunjukkan cara saya bekerja."], note: "Three to six projects as large images with a one-line description each." },
    steps: { h: ["How a project runs", "Alur sebuah proyek"], items: [{ t: ["Talk", "Ngobrol"], d: ["We discuss the goal, the budget and the deadline.", "Kita bahas tujuan, anggaran, dan tenggat."] }, { t: ["Make", "Mengerjakan"], d: ["I share progress at agreed points.", "Saya membagikan progres di titik yang disepakati."] }, { t: ["Deliver", "Menyerahkan"], d: ["Final files and a short handover.", "File akhir dan serah terima singkat."] }] },
    proof: { h: ["Kind words from clients", "Kata klien"], d: ["What clients say about working together.", "Kata klien tentang bekerja sama."] },
    closing: { h: ["Have something in mind?", "Punya sesuatu dalam pikiran?"], d: ["Tell me a bit about it and I will reply with how we could work together.", "Ceritakan sedikit dan saya akan membalas dengan cara kita bisa bekerja sama."] },
  }),
  pro: home({
    hero: { h: ["{name}", "{name}"], sub: ["{one}. Learn how we work and book a first conversation.", "{one}. Pelajari cara kami bekerja dan jadwalkan percakapan pertama."] },
    intro: { h: ["What we do and who it is for", "Apa yang kami kerjakan dan untuk siapa"], d: ["The problems we solve and the people we solve them for.", "Masalah yang kami selesaikan dan siapa yang kami bantu."] },
    values: [
      { t: ["Clear scope", "Lingkup yang jelas"], d: ["You know what is included, what it costs and how long it takes before you commit.", "Anda tahu apa yang termasuk, biayanya, dan lamanya sebelum memutuskan."] },
      { t: ["A real person on the other side", "Orang sungguhan di seberang sana"], d: ["You work with named people you can meet, call and message.", "Anda bekerja dengan orang yang jelas namanya, bisa ditemui, ditelepon, dan dihubungi."] },
      { t: ["Steady communication", "Komunikasi yang teratur"], d: ["Regular updates at agreed points, with no surprises.", "Kabar berkala di titik yang disepakati, tanpa kejutan."] },
    ],
    special: { title: ["Services", "Layanan"], purpose: ["Show the main services by the problem they solve.", "Menampilkan layanan utama berdasarkan masalah yang diselesaikan."], h: ["Ways we can help", "Cara kami bisa membantu"], d: ["Each service starts with the problem you want solved.", "Setiap layanan berawal dari masalah yang ingin Anda selesaikan."], note: "Three to four services, each with the problem, the result and a link to learn more." },
    steps: { h: ["How we work together", "Cara kita bekerja sama"], items: [{ t: ["Discuss", "Diskusi"], d: ["A first conversation about goals and limits.", "Percakapan pertama tentang tujuan dan batasan."] }, { t: ["Plan", "Rencanakan"], d: ["A clear proposal with scope, timing and cost.", "Proposal jelas berisi lingkup, waktu, dan biaya."] }, { t: ["Deliver", "Jalankan"], d: ["Regular check-ins until the work is done.", "Pembaruan berkala sampai pekerjaan selesai."] }] },
    proof: { h: ["Trusted by clients", "Dipercaya klien"], d: ["What clients say about the work.", "Kata klien tentang hasil kerjanya."] },
    closing: { h: ["Let us talk it through", "Mari kita bicarakan"], d: ["A first conversation is a simple way to see whether we are a good fit.", "Percakapan pertama adalah cara sederhana untuk melihat apakah kita cocok."] },
  }),
  local: home({
    hero: { h: ["{name}, close to you", "{name}, dekat dengan Anda"], sub: ["{one}. See what we offer and book in a minute.", "{one}. Lihat layanan kami dan pesan dalam semenit."] },
    intro: { h: ["What we do", "Yang kami kerjakan"], d: ["What we do at {name} and the area we serve.", "Yang kami kerjakan di {name} dan area yang kami layani."] },
    values: [
      { t: ["Clear prices", "Harga yang jelas"], d: ["Know what you will pay for the most requested services.", "Ketahui biaya layanan yang paling sering ditanyakan."] },
      { t: ["Easy booking", "Pemesanan mudah"], d: ["Book online or message us, whichever you prefer.", "Pesan online atau kirim pesan, sesuai yang Anda suka."] },
      { t: ["Right around the corner", "Dekat dari mana saja"], d: ["Address, opening hours and a map so you can plan the trip.", "Alamat, jam buka, dan peta agar Anda bisa merencanakan perjalanan."] },
    ],
    special: { title: ["Services and prices", "Layanan dan harga"], purpose: ["Answer the first question every visitor has.", "Menjawab pertanyaan pertama setiap pengunjung."], h: ["What it costs", "Berapa biayanya"], d: ["Pick a service and book it in a few taps.", "Pilih layanan dan pesan dalam beberapa ketukan."], note: "Main services with prices or “from” prices (only those the owner gave) and a book button on each." },
    steps: { h: ["Booking in three steps", "Memesan dalam tiga langkah"], items: [{ t: ["Pick a service", "Pilih layanan"], d: ["Choose what you need.", "Pilih yang Anda butuhkan."] }, { t: ["Pick a time", "Pilih waktu"], d: ["Choose a slot that suits you.", "Pilih jadwal yang cocok."] }, { t: ["Come in", "Datang"], d: ["We confirm and you just show up.", "Kami konfirmasi dan Anda tinggal datang."] }] },
    proof: { h: ["What customers say", "Kata pelanggan"], d: ["What customers say after their visit.", "Kata pelanggan setelah berkunjung."] },
    closing: { h: ["We have a spot for you", "Ada tempat untuk Anda"], d: ["Book ahead or just drop a message and we will find a time.", "Pesan lebih dulu atau kirim pesan, dan kami carikan waktunya."] },
  }),
  health: home({
    hero: { h: ["Welcome to {name}", "Selamat datang di {name}"], sub: ["{one}. Learn what we offer and book a visit at a time that suits you.", "{one}. Pelajari layanan kami dan buat janji di waktu yang cocok untuk Anda."] },
    intro: { h: ["What to expect", "Apa yang bisa Anda harapkan"], d: ["Meet the people here and see how a first visit works.", "Kenali orang-orang di sini dan lihat bagaimana kunjungan pertama berlangsung."] },
    values: [
      { t: ["Clear services", "Layanan yang jelas"], d: ["Each service explained in plain language, including who it is for.", "Setiap layanan dijelaskan dengan bahasa sederhana, termasuk untuk siapa."] },
      { t: ["The people", "Orang-orangnya"], d: ["Get to know the practitioners you will meet.", "Kenali praktisi yang akan Anda temui."] },
      { t: ["Easy to book", "Mudah membuat janji"], d: ["Book online or send a message; opening hours and address are always one tap away.", "Buat janji online atau kirim pesan; jam buka dan alamat selalu satu ketukan saja."] },
    ],
    special: { title: ["Your first visit", "Kunjungan pertama Anda"], purpose: ["Take away the worry of the unknown.", "Menghilangkan kekhawatiran akan hal yang belum diketahui."], h: ["Your first visit, step by step", "Kunjungan pertama Anda, selangkah demi selangkah"], d: ["What to bring, how long it takes and what happens when you arrive.", "Apa yang perlu dibawa, berapa lama, dan apa yang terjadi saat Anda tiba."], note: "What to bring, how long it takes and what happens on arrival, using only what the owner gave." },
    steps: { h: ["How it works", "Cara kerjanya"], items: [{ t: ["Book", "Buat janji"], d: ["Choose a service and a time.", "Pilih layanan dan waktu."] }, { t: ["Visit", "Datang"], d: ["Meet the team and talk through what you need.", "Bertemu tim dan bicarakan kebutuhan Anda."] }, { t: ["Follow up", "Tindak lanjut"], d: ["Agree on the next step together.", "Sepakati langkah berikutnya bersama."] }] },
    proof: { h: ["Words from patients and clients", "Kata pasien dan klien"], d: ["What visitors say about their experience.", "Kata pengunjung tentang pengalaman mereka."] },
    closing: { h: ["We are here when you are ready", "Kami siap kapan pun Anda siap"], d: ["Book a visit, or send a question first. Either is fine.", "Buat janji, atau kirim pertanyaan dulu. Keduanya boleh."] },
  }),
  saas: home({
    hero: { h: ["{name}", "{name}"], sub: ["{one}. See how it works and get started in minutes.", "{one}. Lihat cara kerjanya dan mulai dalam hitungan menit."] },
    intro: { h: ["The problem we solve", "Masalah yang kami selesaikan"], d: ["See who {name} is for, what it replaces and what changes once you start.", "Lihat untuk siapa {name}, apa yang digantikannya, dan apa yang berubah setelah Anda mulai."] },
    values: [
      { t: ["Saves time", "Menghemat waktu"], d: ["Less time on the repetitive parts, more on the work that matters.", "Lebih sedikit waktu untuk hal berulang, lebih banyak untuk pekerjaan yang penting."] },
      { t: ["Easy to start", "Mudah dimulai"], d: ["Get going in a few short steps, without a long setup.", "Mulai dalam beberapa langkah singkat, tanpa penyiapan panjang."] },
      { t: ["Safe with your data", "Aman untuk data Anda"], d: ["We tell you plainly what is stored and who can see it.", "Kami jelaskan apa adanya data yang disimpan dan siapa yang bisa melihatnya."] },
    ],
    special: { title: ["Product in action", "Produk beraksi"], purpose: ["Show, do not just tell.", "Menunjukkan, bukan hanya bercerita."], h: ["See it in action", "Lihat cara kerjanya"], d: ["Watch the main task from start to finish.", "Lihat tugas utamanya dari awal sampai selesai."], note: "A real screenshot or a short looping demo of the main flow." },
    steps: { h: ["Up and running in three steps", "Berjalan dalam tiga langkah"], items: [{ t: ["Sign up", "Daftar"], d: ["Create your account.", "Buat akun Anda."] }, { t: ["Set up", "Atur"], d: ["Connect what you already use.", "Hubungkan yang sudah Anda pakai."] }, { t: ["Go", "Jalan"], d: ["Start with your first real task.", "Mulai dengan tugas nyata pertama."] }] },
    proof: { h: ["Early feedback", "Masukan awal"], d: ["What early users tell us.", "Kata pengguna awal kami."] },
    closing: { h: ["Try it with your own work", "Coba dengan pekerjaan Anda sendiri"], d: ["The quickest way to see if it fits is to use it once.", "Cara tercepat untuk tahu cocok atau tidak adalah dengan mencobanya sekali."] },
  }),
  education: home({
    hero: { h: ["Learn with {name}", "Belajar bersama {name}"], sub: ["{one}. See the programmes and try a first class.", "{one}. Lihat program kami dan coba kelas pertama."] },
    intro: { h: ["How we teach", "Cara kami mengajar"], d: ["How we teach at {name}, the levels we cover and who each class is for.", "Cara kami mengajar di {name}, tingkat yang tersedia, dan untuk siapa tiap kelas."] },
    values: [
      { t: ["Clear programmes", "Program yang jelas"], d: ["See the level, schedule, class size and price of each programme.", "Lihat tingkat, jadwal, ukuran kelas, dan harga tiap program."] },
      { t: ["Teachers you can meet", "Pengajar yang bisa Anda temui"], d: ["Get to know the people who teach.", "Kenali para pengajar."] },
      { t: ["Easy to start", "Mudah dimulai"], d: ["Ask a question, book a trial and join the next class.", "Ajukan pertanyaan, pesan percobaan, lalu ikut kelas berikutnya."] },
    ],
    special: { title: ["Programmes", "Program"], purpose: ["Help parents and students compare options.", "Membantu orang tua dan siswa membandingkan pilihan."], h: ["Find the right class", "Temukan kelas yang tepat"], d: ["Compare who each class is for, when it runs and what it costs.", "Bandingkan untuk siapa tiap kelas, kapan berlangsung, dan biayanya."], note: "One card per programme: who it is for, when it runs, how long and the price." },
    steps: { h: ["How to join", "Cara bergabung"], items: [{ t: ["Ask", "Tanya"], d: ["Message us with your questions.", "Kirim pesan dengan pertanyaan Anda."] }, { t: ["Try", "Coba"], d: ["Join a trial class.", "Ikut kelas percobaan."] }, { t: ["Enrol", "Daftar"], d: ["Choose a programme and start.", "Pilih program dan mulai."] }] },
    proof: { h: ["What students and parents say", "Kata siswa dan orang tua"], d: ["What students and parents tell us.", "Cerita dari siswa dan orang tua."] },
    closing: { h: ["Ready for the first class?", "Siap untuk kelas pertama?"], d: ["Ask a question or book a trial. We will help you pick the right level.", "Ajukan pertanyaan atau pesan percobaan. Kami bantu pilih tingkat yang tepat."] },
  }),
  travel: home({
    hero: { h: ["Come and stay with {name}", "Menginap dan berlibur bersama {name}"], sub: ["{one}. Look around and plan your dates.", "{one}. Lihat-lihat dan rencanakan tanggal Anda."] },
    intro: { h: ["The place", "Tentang tempatnya"], d: ["Where we are, what it feels like to be here and who enjoys it.", "Lokasi kami, suasananya, dan siapa yang biasanya menikmatinya."] },
    values: [
      { t: ["What is included", "Apa yang termasuk"], d: ["Rooms, packages or tours with exactly what each one includes.", "Kamar, paket, atau tur beserta rincian apa saja yang termasuk."] },
      { t: ["Getting here", "Menuju ke sini"], d: ["A map, travel times and the easiest ways to arrive.", "Peta, waktu tempuh, dan cara termudah untuk tiba."] },
      { t: ["Easy to ask", "Mudah bertanya"], d: ["Message us with your dates and we reply with options.", "Kirim tanggal Anda dan kami balas dengan pilihan."] },
    ],
    special: { title: ["Rooms or packages", "Kamar atau paket"], purpose: ["Let guests compare what they can book.", "Memudahkan tamu membandingkan pilihan yang bisa dipesan."], h: ["Choose your stay", "Pilih penginapan Anda"], d: ["Look at the photos, check what is included and pick yours.", "Lihat fotonya, cek apa saja yang termasuk, lalu pilih."], note: "Cards with photos, capacity, what is included and a “from” price." },
    steps: { h: ["Plan in three steps", "Rencanakan dalam tiga langkah"], items: [{ t: ["Choose", "Pilih"], d: ["Pick a room or a package.", "Pilih kamar atau paket."] }, { t: ["Ask", "Tanya"], d: ["Send your dates and group size.", "Kirim tanggal dan jumlah rombongan."] }, { t: ["Confirm", "Konfirmasi"], d: ["Receive options and confirm.", "Terima pilihan dan konfirmasi."] }] },
    proof: { h: ["From our guests", "Dari para tamu"], d: ["What guests remember from their stay.", "Kenangan para tamu selama di sini."] },
    closing: { h: ["Let us plan it with you", "Mari kami bantu merencanakannya"], d: ["Send your dates and we will suggest the best fit.", "Kirim tanggal Anda dan kami usulkan yang paling cocok."] },
  }),
  property: home({
    hero: { h: ["{name}", "{name}"], sub: ["{one}. See finished projects and ask for a visit.", "{one}. Lihat proyek yang telah selesai dan minta kunjungan."] },
    intro: { h: ["How we work", "Cara kami bekerja"], d: ["The projects we take on and how we approach them.", "Jenis proyek yang kami kerjakan dan cara kami menanganinya."] },
    values: [
      { t: ["Projects you can visit", "Proyek yang bisa dikunjungi"], d: ["See finished work with its location, size and year.", "Lihat hasil kerja yang sudah selesai beserta lokasi, ukuran, dan tahunnya."] },
      { t: ["A clear process", "Proses yang jelas"], d: ["From first survey to handover, in stages with clear decisions.", "Dari survei pertama sampai serah terima, bertahap dengan keputusan yang jelas."] },
      { t: ["Honest budgets", "Anggaran yang jujur"], d: ["We talk about cost early so there are no surprises.", "Kami membicarakan biaya sejak awal agar tidak ada kejutan."] },
    ],
    special: { title: ["Project gallery", "Galeri proyek"], purpose: ["Let finished work build trust.", "Membiarkan hasil kerja membangun kepercayaan."], h: ["Recent projects", "Proyek terbaru"], d: ["Open a project to see how it came together.", "Buka sebuah proyek untuk melihat prosesnya."], note: "Large photos with location, size and year; each links to a short case study." },
    steps: { h: ["From idea to handover", "Dari ide hingga serah terima"], items: [{ t: ["Survey", "Survei"], d: ["We visit and listen.", "Kami datang dan mendengarkan."] }, { t: ["Design and plan", "Desain dan rencana"], d: ["Drawings, schedule and budget.", "Gambar kerja, jadwal, dan anggaran."] }, { t: ["Build and hand over", "Bangun dan serah terima"], d: ["Regular updates until completion.", "Pembaruan berkala sampai selesai."] }] },
    proof: { h: ["Client words", "Kata klien"], d: ["What past clients say about working with us.", "Kata klien terdahulu tentang bekerja bersama kami."] },
    closing: { h: ["Let us see the space", "Mari kita lihat ruangnya"], d: ["Request a site visit and tell us a little about what you have in mind.", "Minta kunjungan lokasi dan ceritakan sedikit tentang yang Anda bayangkan."] },
  }),
  community: home({
    hero: { h: ["Join {name}", "Bergabung dengan {name}"], sub: ["{one}. See what is coming up and come along.", "{one}. Lihat apa yang akan datang dan ikut bergabung."] },
    intro: { h: ["Who we are", "Siapa kami"], d: ["Why {name} exists and who is welcome.", "Mengapa {name} ada dan siapa yang disambut."] },
    values: [
      { t: ["Come as you are", "Datang apa adanya"], d: ["Newcomers are welcome. Here is what to expect.", "Pendatang baru disambut. Ini yang bisa Anda harapkan."] },
      { t: ["What is next", "Apa berikutnya"], d: ["See what is coming up and save your place.", "Lihat acara berikutnya dan amankan tempat Anda."] },
      { t: ["See how it feels", "Rasakan suasananya"], d: ["Photos from past events show what it is like.", "Foto acara sebelumnya menggambarkan suasananya."] },
    ],
    special: { title: ["Next events", "Acara berikutnya"], purpose: ["Give visitors a concrete next step.", "Memberi pengunjung langkah berikutnya yang nyata."], h: ["Coming up", "Segera hadir"], d: ["Pick the one you would like to join.", "Pilih acara yang ingin Anda ikuti."], note: "Upcoming events with date, place and a register link." },
    steps: { h: ["How to join in", "Cara ikut serta"], items: [{ t: ["Say hello", "Sapa kami"], d: ["Message us or join the group.", "Kirim pesan atau masuk ke grup."] }, { t: ["Come along", "Datang"], d: ["Pick an event and show up.", "Pilih acara dan hadir."] }, { t: ["Get involved", "Terlibat"], d: ["Help out if you like.", "Bantu jika Anda mau."] }] },
    proof: { h: ["In their words", "Kata mereka"], d: ["What members say about being here.", "Kata anggota tentang ada di sini."] },
    closing: { h: ["There is a seat for you", "Ada tempat untuk Anda"], d: ["Come to the next one, or just say hello first.", "Datang ke acara berikutnya, atau sapa kami dulu."] },
  }),
  game: home({
    hero: { h: ["Play {name}", "Mainkan {name}"], sub: ["{one}. Learn the rules in a minute and jump into your first match.", "{one}. Pelajari aturannya dalam semenit dan langsung mainkan pertandingan pertama."] },
    intro: { h: ["What the game is about", "Tentang game ini"], d: ["What you do in {name}, what makes it different and who it is for.", "Apa yang dilakukan di {name}, apa yang membuatnya beda, dan untuk siapa."] },
    values: [
      { t: ["Easy to learn", "Mudah dipelajari"], d: ["The basic rules fit in a short list, so a new player can start in a minute.", "Aturan dasarnya muat dalam daftar singkat, jadi pemain baru bisa mulai dalam semenit."] },
      { t: ["Every hero plays differently", "Setiap pahlawan bermain berbeda"], d: ["Each character brings its own moves and tactics, so no two matches feel the same.", "Setiap karakter punya gerakan dan taktik sendiri, jadi tidak ada dua pertandingan yang sama."] },
      { t: ["Play with friends", "Main bersama teman"], d: ["Find the community, share your best matches and challenge someone new.", "Temukan komunitas, bagikan pertandingan terbaik, dan tantang orang baru."] },
    ],
    special: { title: ["How to play", "Cara bermain"], purpose: ["Let a new visitor understand the game before they commit.", "Membantu pengunjung baru memahami game sebelum mencoba."], h: ["Learn it in a minute", "Pelajari dalam semenit"], d: ["A few short steps, then you are ready for a match.", "Beberapa langkah singkat, lalu Anda siap bertanding."], note: "Three to five steps with a small picture or clip each, ending with a play button." },
    steps: { h: ["Start playing in three steps", "Mulai bermain dalam tiga langkah"], items: [{ t: ["Pick a hero", "Pilih pahlawan"], d: ["Choose the character whose style suits you.", "Pilih karakter yang gayanya cocok untuk Anda."] }, { t: ["Learn the moves", "Pelajari gerakannya"], d: ["Read the short rules or watch a quick video.", "Baca aturan singkatnya atau tonton video pendek."] }, { t: ["Play a match", "Mainkan pertandingan"], d: ["Jump in and play your first match.", "Langsung masuk dan mainkan pertandingan pertama."] }] },
    proof: { h: ["What players say", "Kata para pemain"], d: ["What players say after a match.", "Kata pemain setelah bertanding."], note: "Real player comments only, with permission; until there are three, show the number of heroes or modes instead." },
    closing: { h: ["Your first match is one tap away", "Pertandingan pertama Anda hanya satu ketukan lagi"], d: ["Pick a hero, learn the rules and see what you can do.", "Pilih pahlawan, pelajari aturannya, dan lihat apa yang bisa Anda lakukan."] },
  }),
  nonprofit: home({
    hero: { h: ["{name}", "{name}"], sub: ["{one}. See what we do and how you can help.", "{one}. Lihat apa yang kami lakukan dan bagaimana Anda bisa membantu."] },
    intro: { h: ["Why we exist", "Mengapa kami ada"], d: ["The need we saw, who we help and what changes because of it.", "Kebutuhan yang kami lihat, siapa yang kami bantu, dan apa yang berubah karenanya."] },
    values: [
      { t: ["What we do", "Yang kami kerjakan"], d: ["Our programmes, who they are for and where they run.", "Program kami, untuk siapa, dan di mana dijalankan."] },
      { t: ["Where donations go", "Ke mana donasi disalurkan"], d: ["How contributions are used and how we report back.", "Bagaimana sumbangan digunakan dan bagaimana kami melaporkannya."] },
      { t: ["Ways to help", "Cara membantu"], d: ["Give, volunteer or spread the word: pick what suits you.", "Berdonasi, jadi relawan, atau sebarkan kabar: pilih yang cocok untuk Anda."] },
    ],
    special: { title: ["Our programmes", "Program kami"], purpose: ["Show the work, so a visitor trusts it before they give.", "Menunjukkan pekerjaan kami agar pengunjung percaya sebelum berdonasi."], h: ["What your support makes possible", "Yang dimungkinkan oleh dukungan Anda"], d: ["See who each programme helps and how to take part.", "Lihat siapa yang dibantu tiap program dan cara ikut serta."], note: "One card per programme: who it helps, what it does and how to take part." },
    steps: { h: ["Three ways to take part", "Tiga cara ikut serta"], items: [{ t: ["Give", "Berdonasi"], d: ["Choose an amount and a programme.", "Pilih jumlah dan program."] }, { t: ["Volunteer", "Jadi relawan"], d: ["Offer your time and skills.", "Tawarkan waktu dan keahlian Anda."] }, { t: ["Share", "Bagikan"], d: ["Tell one person about our work.", "Ceritakan pekerjaan kami kepada satu orang."] }] },
    proof: { h: ["Impact and stories", "Dampak dan cerita"], d: ["Numbers and stories from our own work, shared with permission.", "Angka dan cerita dari kegiatan kami sendiri, dibagikan dengan izin."] },
    closing: { h: ["Be part of it", "Jadilah bagian dari ini"], d: ["Every contribution, big or small, goes to work you can see.", "Setiap sumbangan, besar atau kecil, menjadi pekerjaan yang bisa Anda lihat."] },
  }),
  events: home({
    hero: { h: ["{name}", "{name}"], sub: ["{one}. See the date, the programme and get your ticket.", "{one}. Lihat tanggal, program, dan dapatkan tiket Anda."] },
    intro: { h: ["What it is", "Tentang acara ini"], d: ["What happens, who it is for and what you take home.", "Apa yang terjadi, untuk siapa, dan apa yang bisa Anda bawa pulang."] },
    values: [
      { t: ["The programme", "Programnya"], d: ["Sessions, speakers and times laid out so you can plan your day.", "Sesi, pembicara, dan waktunya tersusun agar Anda bisa merencanakan hari."] },
      { t: ["The place", "Tempatnya"], d: ["Venue, how to get there and what is nearby.", "Lokasi, cara menuju ke sana, dan apa yang ada di sekitar."] },
      { t: ["Your ticket", "Tiket Anda"], d: ["What each ticket includes and how to get one.", "Apa yang termasuk di tiap tiket dan cara mendapatkannya."] },
    ],
    special: { title: ["Programme highlights", "Sorotan program"], purpose: ["Give a reason to come before the visitor reads the full schedule.", "Memberi alasan untuk datang sebelum pengunjung membaca jadwal lengkap."], h: ["What you will see", "Yang akan Anda lihat"], d: ["The sessions you will not want to miss.", "Sesi yang sayang untuk dilewatkan."], note: "Three or four headline sessions with time and speaker." },
    steps: { h: ["Get there in three steps", "Hadir dalam tiga langkah"], items: [{ t: ["Pick a ticket", "Pilih tiket"], d: ["Choose the ticket that fits.", "Pilih tiket yang cocok."] }, { t: ["Plan your day", "Rencanakan hari Anda"], d: ["Mark the sessions you want.", "Tandai sesi yang Anda inginkan."] }, { t: ["Show up", "Datang"], d: ["Bring your ticket and enjoy it.", "Bawa tiket Anda dan nikmati acaranya."] }] },
    proof: { h: ["What past guests said", "Kata tamu sebelumnya"], d: ["What guests said about earlier editions.", "Kata tamu tentang edisi sebelumnya."], note: "Real quotes from earlier editions only, with permission; leave the block out for a first edition." },
    closing: { h: ["Save your place", "Amankan tempat Anda"], d: ["Get your ticket and we will see you there.", "Ambil tiket Anda dan sampai jumpa di sana."] },
  }),
  realestate: home({
    hero: { h: ["Find your next place with {name}", "Temukan tempat berikutnya bersama {name}"], sub: ["{one}. Browse the listings and book a viewing.", "{one}. Lihat daftar properti dan jadwalkan kunjungan."] },
    intro: { h: ["How we work", "Cara kami bekerja"], d: ["The areas we know, what we handle and what you can expect from us.", "Area yang kami kenal, yang kami tangani, dan yang bisa Anda harapkan dari kami."] },
    values: [
      { t: ["Clear listings", "Daftar yang jelas"], d: ["Photos, size, price and location on every listing, with nothing hidden.", "Foto, ukuran, harga, dan lokasi di setiap properti, tanpa ada yang disembunyikan."] },
      { t: ["Honest advice", "Saran yang jujur"], d: ["We tell you what a property is and is not, and what the real costs are.", "Kami jelaskan apa adanya sebuah properti dan biaya sebenarnya."] },
      { t: ["Easy viewings", "Kunjungan yang mudah"], d: ["Pick a time or message us; we reply quickly with options.", "Pilih waktu atau kirim pesan; kami membalas cepat dengan pilihan."] },
    ],
    special: { title: ["Featured listings", "Properti pilihan"], purpose: ["Show the best current listings at once.", "Menampilkan properti terbaik saat ini sekaligus."], h: ["Available now", "Tersedia sekarang"], d: ["Open a property to see photos, price and size.", "Buka properti untuk melihat foto, harga, dan luasnya."], note: "Three to six listings with photo, price, size, location and a viewing button." },
    steps: { h: ["From search to keys", "Dari mencari hingga serah terima kunci"], items: [{ t: ["Browse", "Lihat-lihat"], d: ["Filter by area, type and budget.", "Saring berdasarkan area, jenis, dan anggaran."] }, { t: ["View", "Kunjungi"], d: ["See the place with us.", "Lihat propertinya bersama kami."] }, { t: ["Move in", "Pindah"], d: ["We help with the paperwork and handover.", "Kami bantu urusan dokumen dan serah terima."] }] },
    proof: { h: ["What clients say", "Kata klien"], d: ["What buyers, renters and owners say about us.", "Kata pembeli, penyewa, dan pemilik tentang kami."] },
    closing: { h: ["Let us find the right place", "Mari kami carikan tempat yang tepat"], d: ["Tell us the area and budget and we will send options.", "Beri tahu area dan anggaran, dan kami kirimkan pilihannya."] },
  }),
  general: home({
    hero: { h: ["{name}", "{name}"], sub: ["{one}. Learn what we do and how to get in touch.", "{one}. Pelajari apa yang kami lakukan dan cara menghubungi kami."] },
    intro: { h: ["What we do", "Apa yang kami lakukan"], d: ["What we offer, who it is for and why it matters.", "Apa yang kami tawarkan, untuk siapa, dan mengapa penting."] },
    values: [
      { t: ["Clear and simple", "Jelas dan sederhana"], d: ["What we offer, explained without jargon.", "Apa yang kami tawarkan, dijelaskan tanpa istilah rumit."] },
      { t: ["Made for you", "Dibuat untuk Anda"], d: ["We shape the work around what you actually need.", "Pekerjaan kami sesuaikan dengan kebutuhan Anda."] },
      { t: ["Easy to reach", "Mudah dihubungi"], d: ["Questions are welcome, and contact details are on every page.", "Silakan bertanya, detail kontak ada di setiap halaman."] },
    ],
    special: { title: ["What we offer", "Yang kami tawarkan"], purpose: ["Give visitors the main offering at a glance.", "Menampilkan penawaran utama sekilas."], h: ["Where to start", "Mulai dari mana"], d: ["Our main offers at a glance.", "Penawaran utama kami secara sekilas."], note: "Three short cards for the most important offers." },
    steps: { h: ["How it works", "Cara kerjanya"], items: [{ t: ["Get in touch", "Hubungi kami"], d: ["Tell us what you need.", "Ceritakan kebutuhan Anda."] }, { t: ["We plan", "Kami rencanakan"], d: ["We reply with a clear proposal.", "Kami balas dengan usulan yang jelas."] }, { t: ["We deliver", "Kami kerjakan"], d: ["We do the work and keep you updated.", "Kami mengerjakan dan terus memberi kabar."] }] },
    proof: { h: ["What others say", "Kata mereka"], d: ["What customers say about us.", "Kata pelanggan tentang kami."] },
    closing: { h: ["Let us start the conversation", "Mari mulai percakapan"], d: ["Send a message and we will get back to you.", "Kirim pesan dan kami akan menghubungi Anda kembali."] },
  }),
};

// Alternative wording for the same button, so the closing call to action does
// not repeat the hero button word for word.
export const CTA_CLOSE: Record<string, L> = {
  "Play now": ["Start your first match", "Mulai pertandingan pertama"],
  "Donate now": ["Give today", "Berikan hari ini"],
  "Get tickets": ["Save your seat", "Amankan kursi Anda"],
  "Book a viewing": ["Pick a viewing time", "Pilih waktu kunjungan"],
  "Subscribe": ["Subscribe now", "Subscribe sekarang"],
  "Watch on YouTube": ["Start with the latest video", "Mulai dari video terbaru"],
  "Chat on WhatsApp": ["Message us now", "Kirim pesan sekarang"],
  "Join the waitlist": ["Save my spot", "Amankan tempat saya"],
  "Start free trial": ["Try it free", "Coba gratis"],
  "Enrol now": ["Enrol today", "Daftar hari ini"],
  "Book now": ["Pick a time", "Pilih waktu"],
  "Order now": ["Place your order", "Buat pesanan Anda"],
  "Get a quote": ["Request your quote", "Minta penawaran Anda"],
  "Start a project": ["Tell me about your project", "Ceritakan proyek Anda"],
  "Request a demo": ["See it in action", "Lihat cara kerjanya"],
  "Download the app": ["Get the app", "Dapatkan aplikasinya"],
  "Get started": ["Join in", "Ikut bergabung"],
  "Find us": ["Plan your visit", "Rencanakan kunjungan Anda"],
  "Support us": ["Give your support", "Berikan dukungan Anda"],
  "Get in touch": ["Send a message", "Kirim pesan"],
};
