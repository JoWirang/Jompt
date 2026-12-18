// Knowledge that makes a Spec specific to the kind of site: where each fact the
// owner gives belongs, the questions visitors really ask, what to prepare and
// the technical details that differ from kind to kind. Pure data, no logic.
import type { ArchetypeId, L } from "./suggest";

// ---------------------------------------------------------------- where a fact goes

// A fact that has no page of its own is shown in a block on the best page that exists.
export interface Place {
  pages: string[]; // the first of these that is in the sitemap; Home when none is
  title: string; // the block's name in the Spec
  purpose: string;
  headline: L;
  layout: string;
  label: string; // "Item 1: ..." prefix for list facts
  max?: number;
  unless?: string[]; // skip when one of these pages exists: its own builder already shows the fact
  replaces?: string[]; // the page's generic block on the same subject, which this one takes the place of
}

export const PLACE: Partial<Record<ArchetypeId, Record<string, Place>>> = {
  creator: {
    about: { pages: ["About"], title: "Who is behind it", purpose: "Put a face and a voice behind the channel.", headline: ["Who makes this", "Siapa di balik ini"], layout: "text", label: "Line" },
    cadence: { pages: ["Videos", "Home"], title: "Upload rhythm", purpose: "Tell newcomers when to expect the next video.", headline: ["New videos, on a rhythm", "Video baru, dengan ritme"], layout: "text", label: "Line" },
  },
  food: {
    order: { pages: ["Menu", "Contact", "Home"], title: "How to order", purpose: "Make the ordering route obvious.", headline: ["How to order", "Cara memesan"], layout: "text", label: "Way" },
  },
  shop: {
    difference: { pages: ["About", "Home"], title: "What makes it different", purpose: "Give a reason to buy here and not elsewhere.", headline: ["Why shop with us", "Mengapa belanja di sini"], layout: "text", label: "Reason" },
  },
  portfolio: {
    services: { pages: ["About", "Home"], unless: ["Services"], title: "What I do", purpose: "Say plainly what can be hired.", headline: ["What I can do for you", "Yang bisa saya kerjakan untuk Anda"], layout: "cards", label: "Service", max: 5 },
    availability: { pages: ["Contact", "Home"], title: "Availability", purpose: "Tell visitors whether and when to expect a reply and a start.", headline: ["Working with me", "Bekerja dengan saya"], layout: "text", label: "Line" },
  },
  pro: {
    clients: { pages: ["Portfolio", "About", "Home"], title: "Who we work with", purpose: "Show the kind of client the firm serves.", headline: ["Who we work with", "Siapa yang kami layani"], layout: "text", label: "Client" },
    people: { pages: ["Team", "About"], replaces: ["The people"], title: "The people", purpose: "Put faces and credentials behind the service.", headline: ["The people you will meet", "Orang yang akan Anda temui"], layout: "cards", label: "Person", max: 5 },
  },
  local: {
    booking: { pages: ["Contact", "Services", "Home"], title: "How booking works", purpose: "Remove the doubt about how to get a slot.", headline: ["How to book", "Cara memesan"], layout: "text", label: "Way" },
  },
  health: {
    people: { pages: ["Team", "About"], replaces: ["The people"], title: "The care team", purpose: "Show who will treat the visitor and their qualifications.", headline: ["Who will look after you", "Siapa yang merawat Anda"], layout: "cards", label: "Person", max: 5 },
    visit: { pages: ["FAQ", "Services", "Home"], title: "Your first visit", purpose: "Calm the nerves of a first-time patient.", headline: ["What to expect on your first visit", "Yang perlu diketahui pada kunjungan pertama"], layout: "steps", label: "Step", max: 5 },
    booking: { pages: ["Contact", "Home"], title: "How to book", purpose: "Make booking a visit clear.", headline: ["How to book a visit", "Cara membuat janji"], layout: "text", label: "Way" },
  },
  saas: {
    problem: { pages: ["Home"], title: "The problem it solves", purpose: "Name the pain in the visitor's words.", headline: ["The problem we fix", "Masalah yang kami selesaikan"], layout: "text", label: "Line" },
    pricing: { pages: ["Pricing"], replaces: ["Plans"], title: "Plans from the owner", purpose: "The owner's own plans and prices, shown in the plan cards.", headline: ["Plans and prices", "Paket dan harga"], layout: "pricing", label: "Plan", max: 4 },
  },
  education: {
    teachers: { pages: ["Team", "About", "Home"], title: "The teachers", purpose: "Show who teaches and why they are trusted.", headline: ["Meet the teachers", "Kenali para pengajar"], layout: "cards", label: "Teacher", max: 5 },
    schedule: { pages: ["Services", "Contact", "Home"], title: "Class schedule", purpose: "Let parents and students plan around the schedule.", headline: ["When classes run", "Kapan kelas berlangsung"], layout: "list", label: "Class", max: 6 },
  },
  travel: {
    includes: { pages: ["Services", "Home"], title: "What is included", purpose: "Remove surprises about the price.", headline: ["What is included", "Yang sudah termasuk"], layout: "list", label: "Item", max: 8 },
    booking: { pages: ["Contact", "FAQ", "Home"], title: "How to book", purpose: "Make booking and paying clear.", headline: ["How to book", "Cara memesan"], layout: "text", label: "Way" },
  },
  property: {
    process: { pages: ["About", "FAQ", "Services", "Home"], title: "How a project runs", purpose: "Show the path from survey to handover.", headline: ["From first visit to handover", "Dari survei hingga serah terima"], layout: "steps", label: "Step", max: 6 },
    area: { pages: ["About", "Contact", "Home"], title: "Where we work", purpose: "Tell visitors whether you cover their area.", headline: ["Where we work", "Wilayah kerja kami"], layout: "text", label: "Area" },
  },
  community: {
    about: { pages: ["About", "Home"], title: "Who we are", purpose: "Say what the group stands for and who it is for.", headline: ["What the group is about", "Tentang apa grup ini"], layout: "text", label: "Line" },
  },
  nonprofit: {
    impact: { pages: ["Home", "About"], title: "Our impact", purpose: "Show real numbers so donors can see what their gift does.", headline: ["What your support has done", "Yang telah dicapai berkat dukungan Anda"], layout: "cards", label: "Number", max: 4 },
    legal: { pages: ["About", "Contact", "Home"], title: "Registration and transparency", purpose: "Build trust: who is legally responsible and where reports are published.", headline: ["Open and accountable", "Terbuka dan akuntabel"], layout: "text", label: "Line" },
    volunteer: { pages: ["Donate", "Programs", "Contact", "Home"], unless: ["Donate"], title: "Volunteer", purpose: "Give people who prefer time over money a way in.", headline: ["Give your time", "Sumbangkan waktu Anda"], layout: "text", label: "Way" },
  },
  events: {
    when: { pages: ["Home"], title: "Date and place", purpose: "Make the date, city and venue unmissable.", headline: ["When and where", "Kapan dan di mana"], layout: "text", label: "Line" },
    speakers: { pages: ["Schedule", "Home"], title: "Speakers and guests", purpose: "Show who is on stage; names draw people in.", headline: ["Who is on stage", "Siapa yang tampil"], layout: "cards", label: "Guest", max: 8 },
  },
  realestate: {
    areas: { pages: ["About", "Listings", "Home"], title: "Areas we cover", purpose: "Say where the agent works so out-of-area visitors do not waste time.", headline: ["Where we find homes", "Di mana kami mencarikan rumah"], layout: "text", label: "Area" },
    people: { pages: ["Team", "About"], replaces: ["The people"], title: "The agents", purpose: "Put a named person behind each enquiry.", headline: ["Meet the agents", "Kenali para agen"], layout: "cards", label: "Agent", max: 5 },
    process: { pages: ["FAQ", "About", "Home"], title: "How buying or renting works", purpose: "Walk through the steps so a first-time buyer is not afraid.", headline: ["How it works, step by step", "Cara kerjanya, langkah demi langkah"], layout: "steps", label: "Step", max: 6 },
  },
  general: {
    proof: { pages: ["About", "Home"], title: "Proof", purpose: "Back the claims with something real.", headline: ["Proof, not promises", "Bukti, bukan janji"], layout: "cards", label: "Proof", max: 4 },
    different: { pages: ["About", "Home"], title: "What is different", purpose: "Say why choose this over the alternatives.", headline: ["What makes this different", "Apa yang membedakan"], layout: "text", label: "Line" },
  },
};

// ---------------------------------------------------------------- questions visitors really ask

export const FAQS: Record<ArchetypeId, L[]> = {
  game: [
    ["Is it free to play?", "Apakah gratis dimainkan?"],
    ["Which devices does it run on?", "Berjalan di perangkat apa saja?"],
    ["How do I learn the rules?", "Bagaimana cara mempelajari aturannya?"],
    ["Where do I find other players?", "Di mana saya menemukan pemain lain?"],
    ["How do I report a bug or a cheater?", "Bagaimana melaporkan bug atau pemain curang?"],
  ],
  creator: [
    ["How often do you upload?", "Seberapa sering kalian mengunggah?"],
    ["Where can I watch?", "Di mana saya bisa menonton?"],
    ["Can I suggest a topic or an episode?", "Boleh mengusulkan topik atau episode?"],
    ["How can a brand work with you?", "Bagaimana merek bisa bekerja sama?"],
    ["Can I share or reuse your clips?", "Boleh membagikan atau memakai ulang klip kalian?"],
  ],
  food: [
    ["Where are you and when are you open?", "Di mana lokasinya dan kapan buka?"],
    ["Can I order ahead or reserve a table?", "Bisa pesan di muka atau reservasi meja?"],
    ["Do you have vegetarian, vegan or halal options?", "Ada pilihan vegetarian, vegan, atau halal?"],
    ["Do you deliver, and how far?", "Apakah ada pengantaran, dan sejauh mana?"],
    ["Can you cater a group or an event?", "Bisa melayani kelompok atau acara?"],
  ],
  shop: [
    ["How long does delivery take?", "Berapa lama pengirimannya?"],
    ["Which payment methods do you accept?", "Metode pembayaran apa saja yang diterima?"],
    ["Can I return or exchange an item?", "Bisa retur atau tukar barang?"],
    ["How do I choose the right size or variant?", "Bagaimana memilih ukuran atau varian yang tepat?"],
    ["How do I track my order?", "Bagaimana melacak pesanan saya?"],
  ],
  portfolio: [
    ["What kind of projects do you take on?", "Proyek seperti apa yang Anda terima?"],
    ["How much does a project cost?", "Berapa biaya sebuah proyek?"],
    ["How long does a project take?", "Berapa lama sebuah proyek berjalan?"],
    ["What do you need from me to start?", "Apa yang Anda butuhkan dari saya untuk memulai?"],
    ["Do you work with clients outside your city?", "Apakah menerima klien dari luar kota?"],
  ],
  pro: [
    ["What happens in a first call?", "Apa yang terjadi di panggilan pertama?"],
    ["How is the work priced?", "Bagaimana pekerjaan ini dihargai?"],
    ["How long does it usually take?", "Biasanya berapa lama prosesnya?"],
    ["What do you need from us to begin?", "Apa yang Anda butuhkan dari kami untuk mulai?"],
    ["Who will actually do the work?", "Siapa yang akan mengerjakannya?"],
  ],
  local: [
    ["Do I need to book, or can I walk in?", "Perlu reservasi, atau boleh langsung datang?"],
    ["How much does it cost?", "Berapa biayanya?"],
    ["Where are you and when are you open?", "Di mana lokasinya dan kapan buka?"],
    ["How can I pay?", "Bagaimana cara membayar?"],
    ["What if I need to cancel or reschedule?", "Bagaimana jika saya perlu membatalkan atau menjadwal ulang?"],
  ],
  health: [
    ["How do I book a first visit?", "Bagaimana membuat janji kunjungan pertama?"],
    ["What should I bring?", "Apa yang perlu dibawa?"],
    ["Do you accept insurance or BPJS?", "Apakah menerima asuransi atau BPJS?"],
    ["What are your opening hours?", "Jam berapa buka?"],
    ["Is my information kept private?", "Apakah data saya dijaga kerahasiaannya?"],
  ],
  saas: [
    ["Is there a free plan or trial?", "Apakah ada paket gratis atau uji coba?"],
    ["How does billing work, and can I cancel any time?", "Bagaimana penagihannya, dan bisakah berhenti kapan saja?"],
    ["Is my data safe?", "Apakah data saya aman?"],
    ["Can I import data from another tool?", "Bisakah mengimpor data dari alat lain?"],
    ["How do I get help?", "Bagaimana cara mendapat bantuan?"],
  ],
  education: [
    ["Who are the classes for?", "Kelas ini untuk siapa?"],
    ["How much does it cost and what is included?", "Berapa biayanya dan apa yang termasuk?"],
    ["Can we try a class first?", "Bisakah mencoba satu kelas dulu?"],
    ["How are classes scheduled?", "Bagaimana jadwal kelasnya?"],
    ["What if a student misses a session?", "Bagaimana jika siswa tidak hadir?"],
  ],
  travel: [
    ["What is included in the price?", "Apa saja yang termasuk dalam harga?"],
    ["How do I book and pay?", "Bagaimana cara memesan dan membayar?"],
    ["What is the cancellation policy?", "Bagaimana kebijakan pembatalan?"],
    ["How do I get there?", "Bagaimana cara menuju ke sana?"],
    ["What are the check-in and check-out times?", "Jam check-in dan check-out kapan?"],
  ],
  property: [
    ["How does a project start?", "Bagaimana sebuah proyek dimulai?"],
    ["How long does it take?", "Berapa lama pengerjaannya?"],
    ["How is the work priced?", "Bagaimana biayanya dihitung?"],
    ["Do you handle permits?", "Apakah mengurus perizinan?"],
    ["Is there a warranty after handover?", "Apakah ada garansi setelah serah terima?"],
  ],
  community: [
    ["Who can join?", "Siapa yang boleh bergabung?"],
    ["Is it free?", "Apakah gratis?"],
    ["How often do you meet?", "Seberapa sering bertemu?"],
    ["How can I volunteer or speak?", "Bagaimana menjadi relawan atau pembicara?"],
    ["How can a company sponsor an event?", "Bagaimana perusahaan bisa menjadi sponsor?"],
  ],
  nonprofit: [
    ["Where does my donation go?", "Ke mana donasi saya disalurkan?"],
    ["Will I get a receipt?", "Apakah saya mendapat bukti donasi?"],
    ["How can I give by bank transfer or QRIS?", "Bagaimana berdonasi lewat transfer bank atau QRIS?"],
    ["Can I volunteer instead?", "Bolehkah saya menjadi relawan saja?"],
    ["How can my company partner with you?", "Bagaimana perusahaan saya bermitra dengan Anda?"],
  ],
  events: [
    ["When and where is it?", "Kapan dan di mana acaranya?"],
    ["How do I get tickets, and can I get a refund?", "Bagaimana mendapat tiket, dan bisakah refund?"],
    ["What is the schedule?", "Bagaimana jadwalnya?"],
    ["How do I get there, and where can I park?", "Bagaimana menuju lokasi, dan di mana parkirnya?"],
    ["Can I speak, exhibit or sponsor?", "Bolehkah saya tampil, membuka stan, atau menjadi sponsor?"],
  ],
  realestate: [
    ["How do I book a viewing?", "Bagaimana menjadwalkan kunjungan?"],
    ["Are the prices negotiable?", "Apakah harga bisa dinegosiasikan?"],
    ["What costs come on top of the price?", "Biaya apa saja di luar harga?"],
    ["How does buying or renting work, step by step?", "Bagaimana proses membeli atau menyewa, langkah demi langkah?"],
    ["Can I list my own property with you?", "Bisakah saya menitipkan properti saya?"],
  ],
  general: [
    ["How do I get started?", "Bagaimana cara memulai?"],
    ["How much does it cost?", "Berapa biayanya?"],
    ["How long does it take?", "Berapa lama prosesnya?"],
    ["How can I pay?", "Bagaimana cara membayar?"],
    ["Who can I ask if I have another question?", "Siapa yang bisa saya tanya jika ada pertanyaan lain?"],
  ],
};

// ---------------------------------------------------------------- what to prepare, and technical care

// Added to the content checklist (section 8) for this kind of site.
export const ALSO_NEED: Partial<Record<ArchetypeId, string[]>> = {
  game: ["Store, download or play links for each platform, and the minimum device or browser.", "Art for each hero or character, a logo, and permission for any music or sound used."],
  creator: ["The channel link, channel art and a list of the best five videos with titles.", "Sponsor or business email, if brands should be able to write to you."],
  food: ["Menu with prices, categories and dietary tags; photos of the best five dishes.", "Opening hours (including holidays), address, and delivery apps or ordering numbers."],
  shop: ["Product photos on a plain background plus one in-use photo per product.", "Delivery areas and cost, return rules and the payment methods you accept."],
  portfolio: ["Three to six projects with the brief, your role, the result and good images.", "A one-paragraph bio, a photo, your rates or a starting price, and when you are free."],
  pro: ["Service descriptions with who each is for, typical price or range and timeline.", "Licences, certifications or client names you are allowed to show."],
  local: ["Services with price and duration, opening hours and address with a map link.", "Booking method (WhatsApp, phone, an app) and the cancellation rule."],
  health: ["Practitioner names, qualifications and licence numbers (show only what is true and allowed).", "Services, opening hours, insurance or BPJS information and what a first visit involves."],
  saas: ["Three screenshots or a short screen recording of the product.", "Plan names, prices, what each includes, and the sign-up or demo link."],
  education: ["Programmes with level, duration, schedule and price; teacher names and short bios.", "Photos of classes (with consent from parents) and trial class rules."],
  travel: ["Room or package list with price, what is included and photos of each.", "Check-in and check-out times, cancellation rule, address and directions."],
  property: ["Three to six finished projects with location, year, size and photos.", "How a project runs and the areas you serve."],
  community: ["Next event: date, place, who it is for and the registration link.", "Photos from earlier events (with permission) and the group's chat link."],
  nonprofit: ["Legal name, registration number and a one-line description of how funds are used.", "Where donations go: bank account name and number, QRIS image or payment-link, and who confirms receipt.", "At least one real impact number with its year, and photos taken with consent."],
  events: ["Date, start time, venue address and time zone.", "Ticket types, prices, sale dates, refund rule and the ticketing link or payment method.", "Speaker or artist list with photos and a one-line bio each."],
  realestate: ["Each listing: photos, price, address or area, size, bedrooms, status and a contact.", "Your agency name, licence number if applicable and the areas you serve."],
};

export const TECH: Partial<Record<ArchetypeId, string[]>> = {
  game: ["Add `WebSite` (and `VideoGame` if it fits) structured data. Load the trailer on click and never autoplay sound.", "If the game itself needs login, link out to it; keep the marketing site free of accounts."],
  creator: ["Use `VideoObject` structured data for embedded videos and the privacy-friendly YouTube domain; give every video page its own Open Graph image.", "Keep the latest-video feed cached for a few minutes so the page stays fast."],
  food: ["Add `Restaurant` (or `CafeOrCoffeeShop`) structured data with hours, address, menu URL and price range, so the place appears properly in search.", "Show hours and address as text as well as in the map."],
  shop: ["Add `Product` and `Offer` structured data (price, currency, availability) to each product page.", "Keep the cart after a reload, show stock honestly and send an order confirmation by email."],
  portfolio: ["Serve project images as WebP or AVIF in two sizes; give each case study its own title and description.", "Put the enquiry route in the header on every page."],
  pro: ["Add `ProfessionalService` or `LocalBusiness` structured data and track enquiry-form conversions as one named event.", "Make the phone or WhatsApp link tappable."],
  local: ["Add `LocalBusiness` structured data with hours; use `tel:` and `wa.me` links so a tap starts a call or chat.", "Keep the address and hours in text, not only in an image."],
  health: ["Do not make medical claims the practice cannot prove; show registration or licence numbers where the law requires them.", "Do not collect health details in the contact form; ask people to call for those. Add `MedicalClinic` structured data."],
  saas: ["Add `SoftwareApplication` structured data; keep the marketing site separate from the app so a release does not slow it down.", "Show a cookie banner only if non-essential cookies are used."],
  education: ["Add `EducationalOrganization` or `Course` structured data.", "Show student photos only with the parents' written consent."],
  travel: ["Add `LodgingBusiness` or `TouristAttraction` structured data with address, hours and price range.", "Give every photo a caption that names the room or place."],
  property: ["Show the contact route on every page; keep project images light with fixed dimensions.", "Mark each project with its location in text so it can be found in search."],
  community: ["Add `Event` structured data for upcoming events and remove it when they pass.", "Show attendee photos only with permission."],
  nonprofit: ["Take donations through a payment provider or a bank-transfer / QRIS instruction; never put card fields on the page. Show the account name exactly as registered.", "Send a thank-you message with a receipt after each donation and publish a short privacy note for donors and volunteers.", "Add `NGO` or `Organization` structured data with the registration number."],
  events: ["Add `Event` structured data (start date, venue, ticket offers). Show the countdown in the event's own time zone.", "Offer an 'Add to calendar' file; mark sold-out and past states clearly; hand ticket payment to a ticketing service or payment gateway."],
  realestate: ["Add `RealEstateListing` structured data (price, address, availability) to each listing.", "Set each listing's status (available, reserved, sold) in one place; show rental prices per month and sales prices in full, with the currency."],
};

// ---------------------------------------------------------------- a goal that only this kind has

export const KIND_GOAL: Partial<Record<ArchetypeId, { goal: string; target: string; why: string; how: string }>> = {
  game: { goal: "Learn the rules", target: "50% of visitors who open How to play reach its last step", why: "A player who understands the rules plays. If half drop out in the middle, the page is too long or the steps are unclear, so this number tells you exactly where to cut.", how: "Step-reached events on the How to play page" },
  creator: { goal: "Subscribers from the site", target: "2% of visitors press Subscribe or open the channel within 90 days", why: "The site exists to turn a visitor into a follower. 2% of 1,000 visits is 20 new followers a month that the video platform alone would not have sent.", how: "Click events on subscribe and channel links" },
  food: { goal: "Visits and orders", target: "5% of mobile visitors tap directions, call or order within 90 days", why: "People look up a food place on their phone minutes before they go. 5% of 1,000 mobile visits is 50 people deciding to come or order.", how: "Taps on directions, phone and order links" },
  shop: { goal: "Add to cart", target: "6% of product views add the item to the cart, and 40% of carts reach payment", why: "Browsing alone sells nothing. 6% add-to-cart and 40% checkout are common starting points for small shops and show whether the page or the checkout is the weak spot.", how: "Add-to-cart and checkout-started events ÷ product views" },
  portfolio: { goal: "Good enquiries", target: "2% of visitors send an enquiry that includes a budget and a deadline", why: "A message with a budget and a deadline can be answered and priced. Asking for both filters out idle questions, and 20 of those from 1,000 visits is a full pipeline.", how: "Form submissions that include both fields" },
  pro: { goal: "Requests for a first call", target: "1.5% of visitors request a call or consultation", why: "Services are bought slowly and carefully. 1.5% of 1,000 visits is 15 serious conversations a month, which is plenty for a small firm.", how: "Call-request form submissions and call-link taps" },
  local: { goal: "Booking requests", target: "4% of mobile visitors tap book, call or WhatsApp", why: "Local customers decide quickly on their phone. 4% of 1,000 mobile visits is 40 booking attempts a month.", how: "Taps on booking, phone and WhatsApp links" },
  health: { goal: "First-visit bookings", target: "3% of visitors book or ask about a first visit", why: "Patients compare a few clinics before calling. 3% of 1,000 visits is 30 people choosing you over the others.", how: "Booking form submissions and phone or WhatsApp taps" },
  saas: { goal: "Sign-ups that activate", target: "3% of visitors start a trial or sign up, and 25% of those complete the first key action", why: "A sign-up that never uses the product is not a customer. Measuring both shows whether the site promises the right thing.", how: "Sign-up events and the first key in-app event" },
  education: { goal: "Trial-class requests", target: "3% of visitors request a trial class or more information", why: "Parents and students try before they commit. 3% of 1,000 visits is 30 families a month, and trial-to-enrolment can then be tracked.", how: "Form submissions and WhatsApp taps on the trial button" },
  travel: { goal: "Booking enquiries", target: "2% of visitors ask about dates or book", why: "A stay is a bigger decision than a meal. 2% of 1,000 visits is 20 enquiries, enough to fill a small property in a quiet month.", how: "Enquiry form submissions and booking-link taps" },
  property: { goal: "Site-visit requests", target: "1% of visitors request a site visit or a quote", why: "Building or renovating is a large, rare decision. 1% of 1,000 visits is 10 serious requests a month.", how: "Site-visit form submissions and WhatsApp taps" },
  community: { goal: "Members who join", target: "5% of visitors join the group or register for the next event", why: "A community needs steady new members. 5% of 1,000 visits is 50 joins, enough to keep the group alive.", how: "Clicks on the join link and event registrations" },
  nonprofit: { goal: "Donations and volunteers", target: "1.5% of visitors donate and 0.5% sign up to volunteer", why: "Giving is a trust decision. 1.5% of 1,000 visits is 15 gifts and 0.5% is 5 volunteers a month, a realistic start for a small foundation that shows where the money goes.", how: "Completed donations ÷ visitors, and volunteer-form submissions" },
  events: { goal: "Ticket sales", target: "4% of visitors reach the ticket link, and early-bird sells out by the date you set", why: "An event has a deadline, so sales pace matters more than traffic. Tracking the ticket click-through shows early whether the page persuades.", how: "Clicks on the ticket button and completed ticket orders" },
  realestate: { goal: "Viewing requests", target: "2% of visitors request a viewing or message about a listing", why: "A property is a big purchase, but most serious buyers ask early. 2% of 1,000 visits is 20 viewing requests a month.", how: "Viewing-form submissions and WhatsApp taps on a listing" },
};
