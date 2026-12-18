# SPESIFIKASI REPLIKA — Broadsheet Group

- URL: https://broadsheetgroup.example (tidak ada redirect yang teramati)
- JENIS SITUS: Link-in-bio — homepage panjang (11 section) + /pricing asli (redirect /s/pricing) + /about asli + /blog asli + /contact redirect /about/contact + /careers redirect /about/careers
- Tanggal observasi: 28 Nov 2026
- Catatan: hex adalah token CSS mentah.

## §1. IDENTITAS

- Nama situs: Broadsheet Group
- URL: https://broadsheetgroup.example
- Judul tab homepage: "Link in bio tool: Everything you are, in one simple link | Broadsheet Group"
- Bahasa: Inggris.
- Jenis: homepage panjang (11 section) + 5 sub-halaman asli/redirect.

## §2. PETA SITUS

- / (homepage) — LOADED: hero (H1 "A link in bio built for you.") + "Create and customize your Broadsheet Group in minutes" + "Share your Broadsheet Group anywhere you like!" + "Analyze your audience and keep them engaged" + "The only link in bio trusted by 70M+ creators" + 3 kartu (H3) + "The fast, friendly and powerful link in bio tool." + "As featured in…" + carousel testimoni (5 slide) + FAQ "Questions? Answered" (8 pertanyaan) + closing "Jumpstart your corner of the internet today" + footer.
- /pricing — redirect ke /s/pricing — ASLI (tab "Broadsheet Group Free, Starter, Pro and Premium Pricing", H1 "Pick your plan. Make it yours.").
- /about — ASLI (tab "About Broadsheet Group | The Broadsheet Group Story", H1 "Your whole online world in one place", eyebrow "ABOUT Broadsheet Group").
- /blog — ASLI (tab "Blog | Broadsheet Group", H1 "Broadsheet Group BLOG", "NOVEMBER 28, 2026").
- /contact — redirect ke /about/contact — ASLI (tab "Contact | Broadsheet Group", H1 "Contact us").
- /careers — redirect ke /about/careers — ASLI (tab "Careers at Broadsheet Group", H1 "Grow your career at Broadsheet Group.").

## §3. PALET WARNA

- Latar: putih; hero lime/chartreuse; section biru dan merah.
- Teks: gelap / hitam; H1 hijau gelap ("forest").
- Aksen token CSS: --color-canopy #43e660, --color-chartreuse #d2e823, --color-chalk #eff0ec, --color-charcoal #1b1d1a, --color-concrete #676b5f, --color-brick #b01806; announcement bar merah marun gelap; tombol hitam dan hijau gelap.
- Font (dari CSS mentah): LinkerSans VF, Archive Grotesk Variable, Anyface Variable, RoboFlex, RoboSerif; DX Mono, menckel, thisThat.

## §4. HEADER

- Header putih bentuk pill: logo/home link "Broadsheet Group*", "Solutions", "Features", "Integrations", "Resources", "Pricing", "Log in", tombol hitam "Sign up free". Link "Skip to main content" ada di struktur halaman.
- Sticky: bukan ya sederhana — header terlihat di atas, tetap terlihat setelah scroll 0,7 layar pertama, lalu TIDAK terlihat di screenshot tengah saat scroll ke bawah, dan terlihat lagi setelah reload di footer dan saat scroll kembali ke atas. Konsisten dengan hide-on-scroll-down dan kembali saat scroll-up / di atas, tetapi mekanisme pastinya tidak terverifikasi.
- Announcement bar (di atas header, bar merah marun gelap): "Amplify your YouTube on Broadsheet Group. Connect today." — "Connect today" link bergaris bawah. Kontrol dismiss "Dismiss banner" dengan "X" di kanan jauh. Catatan jujur: bar tidak terlihat di screenshot pertama saat load pertama; jelas terlihat setelah reload dan saat kembali ke atas. Tidak bisa dipastikan apakah bar sudah ada tapi belum ter-render di load pertama.

## §5. URUTAN SECTION HOMEPAGE

1. Hero — H1 "A link in bio built for you." Copy (ringkasan): lebih dari 70 juta orang memakai Broadsheet Group untuk link in bio; satu link membantu membagikan semua yang dibuat, dikurasi, dan dijual dari Instagram, TikTok, Twitter, YouTube, dan profil sosial lain. Kontrol: field username "broadsheetgroup.example" + tombol hijau gelap "Get started for free". Gambar kanan: carousel foto kreator bertumpuk vertikal, dengan caption di bawah gambar yang terlihat. Kreator yang terlihat di posisi yang sama di observasi berurutan, tanpa scroll: "Koa Sun. Lettering artist and illustrator.", "Nika and Fen. Founders of Pistachio Co.", "Zev Dante. Creator and musician.", "Myles Bonn. Host of the Perfect Persona podcast."
2. H2 "Create and customize your Broadsheet Group in minutes" — copy (ringkasan): bangun halaman dalam hitungan menit, pilih tema, tambah link, bagikan; ada penyebutan paket gratis. Link/tombol: "Start for free".
3. H2 "Share your Broadsheet Group anywhere you like!" — copy (ringkasan): satu link bekerja di profil sosial, website, pesan, dan QR code; channel yang disebut: Instagram, TikTok, WhatsApp. Tombol "Start for free".
4. H2 "Analyze your audience and keep them engaged" — copy (ringkasan): analytics dan tools untuk memahami klik, menumbuhkan audiens, dan menjaga follower tetap engaged. Tombol "Start for free".
5. H2 "The only link in bio trusted by 70M+ creators" — carousel logo. Nama yang terlihat: "Serena Gale", "Pharell Vane", "Olive Rodell", "LA Comets", "Pathfinder Outfitters", "Garry Vale", "Lana Del Mar", "Tate McRay", "Hana Kattar", "Charlie XYZ", "GP1", "HBX", "Sidney Sweeting", "Funky Clove", "Coldfront", "Billie Ellis".
6. Tiga kartu (H3, bukan H2): "Link in bio" — "Start with Broadsheet Group"; "Sell products and collect payments" — "Sell with Broadsheet Group"; "Sell your content" — "Sell with Broadsheet Group".
7. H2 "The fast, friendly and powerful link in bio tool." — diikuti "Explore all plans".
8. H2 "As featured in…" — nama yang terlihat: "The New Amsterdam Times", "Fortbes", "TEMPO", "Varietal", "TechBrunch", "Vogel", "GX", "Refinery31", "Mashup Daily", "BWC", "The Margin", "WIRELINE", "WWF Daily", "ELLA", "HYPEHOUND".
9. Carousel testimoni, "Slide 1 of 5", tombol "Previous" dan "Next". Hanya slide 1 yang terlihat di screenshot: "Rylan Lemmon", "Owner and operator of Ryla and Crew", kutipan "What I love about Broadsheet Group is that it is everything I need to grow my business." Nama lain di struktur halaman: "Jessa Hirsch" — "My Broadsheet Group is a big part of growing my audience."; "Olive Rodell"; "Charlie XYZ"; "Tony Hawke".
10. H2 "Questions? Answered" — FAQ, semua collapsed, jawaban tidak terlihat (tidak ada yang diklik). Pertanyaan persis: "Is Broadsheet Group the original link in bio tool?", "Can you get paid and sell things from a Broadsheet Group?", "Is Broadsheet Group safe to use on all of my social media profiles?", "What makes Broadsheet Group better than the other link in bio options?", "How can I drive more traffic to and through my Broadsheet Group?", "How many links should I have on my Broadsheet Group?", "Do I need a website to use Broadsheet Group?", "Where can I download the app?"
11. H2 "Jumpstart your corner of the internet today" — field username "broadsheetgroup.example" + tombol "Claim your Broadsheet Group".
- Footer: lihat §10.

## §6. HARGA & STATISTIK

- Homepage: tidak ada harga di section yang diobservasi.
- /pricing: "Starter" — "$7" "/mo", "Billed annually, or $9 monthly", tombol "Get started"; "Pro" — "$14" "/mo", "Billed annually, or $17 monthly", label "Recommended", tombol "Try free for 7 days"; "Premium" — "$30" "/mo", "Billed annually, or $35 monthly", tombol "Try free for 7 days". Paket "Free" dan "Teams and Enterprise" — "Plans from $49/mo." — terdaftar di bawah kartu top. Mata uang hanya "$"; tidak ada nama mata uang (mis. USD) yang dinyatakan di top view; angka "$0" untuk paket Free tidak terlihat di top view.
- Statistik: "70M+ creators" (lebih dari 70 juta orang memakai Broadsheet Group).

## §7. DETAIL HOMEPAGE

- Hero: H1 "A link in bio built for you."; field username "broadsheetgroup.example"; tombol "Get started for free" (hijau gelap); carousel foto kreator (4 caption persis di §5 butir 1).
- Cookie dialog (kiri bawah, fixed, muncul di homepage dan semua sub-page, bertahan saat scroll dan reload; tidak terlihat di 2 screenshot pertama homepage; terlihat sekitar langkah scroll ke-4): heading "We Value Your Privacy"; pemilih bahasa "English" (dropdown); teks: "We and our vendors use cookies and similar technologies to enhance your experience, analyze site traffic, personalize content, and deliver targeted advertising. We need your consent to use non-essential cookies. You can choose which categories to allow below. For more details, please see our Cookie Policy."; link "Cookie Policy"; tombol berurutan: "Accept all", "Reject all", "Customize my choices". Tidak di-dismiss. Dialog menutupi tepi kiri beberapa heading dan harga Starter di halaman pricing. Tidak ada pop-up lain.
- Loader/spinner: tidak ada yang terlihat di homepage atau sub-page. Sebagai gantinya blok warna solid besar muncul dulu — area hero lime kosong, lalu section biru dan merah — dengan banyak gambar dilaporkan masih loading ("pending") di view awal dan ter-decode belakangan.
- Video: tidak ada video player, tombol play, atau indikator autoplay/muted/loop yang terlihat di screenshot mana pun; tidak ada video yang terlihat diputar. Satu elemen video terdaftar di struktur homepage saat load pertama, berlabel "Unable to play media." dan disabled; tidak bisa ditemukan secara visual, konten/posisi/playback-nya tidak terverifikasi.
- Testimoni: hanya slide 1 yang terlihat (lihat §5 butir 9).
- FAQ: 8 pertanyaan, semua collapsed, jawaban TIDAK dibangun.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Carousel kreator hero | Load | Gambar + caption kreator berubah antar observasi tanpa scroll (Koa Sun, Nika and Fen, Zev Dante, Myles Bonn), gambar berikut sebagian terlihat di bawah | animasi home-hero-tower-left/up var(--hero-tower-duration) ease-in-out infinite di CSS; nilai durasi tower tidak tercatat (variabel) | Terverifikasi |
| 2 | Carousel logo "Trusted by" | Scroll | Logo berubah saat scroll; grup logo diduplikasi di struktur (strip looping) | marquee 20s linear infinite di CSS | Terverifikasi |
| 3 | Carousel testimoni | Load | "Slide 1 of 5" + tombol "Previous"/"Next"; hanya slide 1 yang terlihat | tanpa nilai durasi di CSS | Terverifikasi |
| 4 | Header hide/show saat scroll | Scroll | Header terlihat di atas, tetap setelah scroll pertama, tidak terlihat di tengah scroll ke bawah, terlihat lagi setelah reload di footer dan saat scroll ke atas | header position:sticky (terverifikasi di CSS); nav-panel-slide-in 0.32s cubic-bezier(.32,.72,0,1) di CSS | Terverifikasi |
| 5 | Cookie dialog tetap | Scroll | Dialog "We Value Your Privacy" kiri bawah tetap di tempat saat scroll, muncul lagi di tiap sub-page | teks cookie ada di HTML mentah (31×); tanpa nilai durasi di CSS | Terverifikasi |
| 6 | Progressive image loading | Load | Blok warna solid dulu (hero lime, lalu biru dan merah), lalu foto/ilustrasi muncul; banyak gambar pending di awal | 0 "loader"/"spinner" di HTML mentah; tanpa nilai durasi di CSS | Terverifikasi |
| 7 | Video ("Unable to play media.") | Load | 1 elemen video di struktur homepage, label "Unable to play media." dan disabled; tidak bisa ditemukan visual | 1 <video> di HTML mentah (loop, muted, playsInline, preload="none", tanpa autoplay) | BELUM terverifikasi |
| 8 | Announcement bar muncul | Load | Bar "Amplify your YouTube on Broadsheet Group. Connect today." tidak terlihat di screenshot pertama, jelas terlihat setelah reload dan saat kembali ke atas | tanpa nilai durasi di CSS | Terverifikasi |
| 9 | Carousel member-reviews /pricing | Load | Carousel di struktur /pricing: "1/5" + tombol "Previous review"/"Next review" (tidak di-scroll/diklik) | tanpa nilai durasi di CSS | BELUM terverifikasi |
| 10 | Loader / spinner | Load | Tidak ada loader/spinner yang terlihat di homepage atau sub-page | 0 "loader"/"spinner" di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 7 gerakan. Belum teramati: 2 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Cookie dialog: tidak di-dismiss; tombol "Accept all", "Reject all", "Customize my choices" tidak diklik; panel "Customize my choices" tidak dibuka.
- Field username "broadsheetgroup.example" (hero dan closing): tidak diisi.
- Tombol "Get started for free", "Start for free", "Claim your Broadsheet Group": tidak diklik.
- Carousel testimoni: tombol "Previous"/"Next" tidak diklik; hanya slide 1 yang terlihat.
- FAQ: pertanyaan tidak diklik; jawaban TIDAK dibangun.
- Announcement bar: kontrol "Dismiss banner" tidak diklik.
- Semua link/tombol lain: tidak diklik — tujuan tidak terverifikasi.

## §9. SUBPAGE

- /pricing: redirect ke /s/pricing. Tab "Broadsheet Group Free, Starter, Pro and Premium Pricing". Announcement bar: tidak ada di top. Header: header pill putih yang sama, dengan "Pricing" di-highlight. Loader/spinner: tidak ada. Cookie dialog: sama ("We Value Your Privacy"), menutupi sebagian kartu Starter. H1 "Pick your plan. Make it yours." Sub-copy: "Simple pricing with powerful features, cancel anytime." Harga persis (lihat §6). Carousel member-reviews di struktur halaman: "1/5" + tombol "Previous review"/"Next review" (tidak di-scroll/diklik).
- /about: ASLI. Tab "About Broadsheet Group | The Broadsheet Group Story". Announcement bar: tidak ada. Header: sama. Loader: tidak ada. Cookie dialog: sama. H1 "Your whole online world in one place", eyebrow "ABOUT Broadsheet Group". Copy (ringkasan): Broadsheet Group membawa semua yang dibuat, dibagikan, dan dijual ke satu tempat; lebih dari 70 juta kreator, bisnis, artis, podcaster, YouTuber, dan entrepreneur memakainya. Tombol "Start for free". Gambar kanan: kolase kartu konten kreator (podcast, profil Broadsheet Group, bunga, trainers, orang jongkok).
- /blog: ASLI. Tab "Blog | Broadsheet Group". Announcement bar: tidak ada. Header: sama. Loader: tidak ada. Cookie dialog: sama, menutupi kiri judul. H1 (di struktur halaman): "Broadsheet Group BLOG", tampil visual sebagai "Broadsheet Group / BLOG" bertumpuk sangat besar di latar lime, dengan "NOVEMBER 28, 2026" di kanan atas. Tidak ada hero copy atau tombol hero di top; kategori pill: "All", "Best Practices", "Creators", "How To", "Product News", "Success Stories", "Trends".
- /contact: redirect ke /about/contact. Tab "Contact | Broadsheet Group". Announcement bar: tidak ada. Header: sama. Loader: tidak ada. Cookie dialog: sama. H1 "Contact us". Copy persis: "Need to contact Broadsheet Group? Simply tap the button below for your options." Tombol/link "Contact Broadsheet Group" (pill pink). Tidak ada form kontak, alamat email, atau nomor telepon di top.
- /careers: redirect ke /about/careers. Tab "Careers at Broadsheet Group". Announcement bar: tidak ada. Header: sama. Loader: tidak ada. Cookie dialog: sama, menutupi kiri heading. H1 "Grow your career at Broadsheet Group." Copy diawali: "At Broadsheet Group, we’re empowering everyone with the tools to curate and grow their digital universe." Tombol/link "See open roles". Gambar kanan, latar biru gelap: tangan mengetik di keyboard putih, buku terbuka, dan earbuds di atas bentuk teal.

## §10. FOOTER

- Struktur footer yang sama di sub-page. Kolom berurutan: "PRODUCT" — "All Features", "Link in Bio", "Digital Products", "Broadsheet Group Shops", "Tools", "Compare", "Marketplace"; "COMPANY" — "About", "Careers", "Contact", "Newsroom", "What's New", "The Broadsheet Group Blog", "Social Good"; "COMMUNITY" — "Broadsheet Group for Enterprise", "2023 Creator Report", "Charities", "Creator Profile Directory", "Explore Templates"; "SUPPORT" — "Help Center", "Getting Started", "Broadsheet Group Pro", "Features & How-Tos", "Report a Violation"; "TRUST & LEGAL" — "Terms & Conditions", "Privacy Notice", "Cookie Notice", "Trust Center", "Cookies Preferences", "Transparency Report", "Law Enforcement Access Policy", "Human Rights".
- Bahasa: "English", dengan "Português (Brasil)" sebagai opsi.
- Link bawah: "Log in", "Get started for free", "Download on the App Store", "Get it on Google Play", link sosial "Broadsheet Group", "Threads", "TikTok", "Instagram", "Discord".
- Juga ditampilkan: gambar "Australian Aboriginal flag" dan "Torres Strait Islander Flag", dan acknowledgement: "We acknowledge the Traditional Custodians of the land on which our office stands, The Wurundjeri people of the Kulin Nation, and pay our respect to Elders past and present."

## §11. ALUR (FLOW)

- Homepage: load (announcement bar dan cookie dialog belum terlihat di 2 screenshot pertama; blok warna solid dulu) → scroll ~0,7 layar bertahap ke footer (header menghilang di tengah scroll; cookie dialog muncul sekitar langkah ke-4 dan tetap) → reload → bar dan header terlihat lagi di atas → sub-page via URL langsung.
- Sub-page: navigasi langsung via URL; /pricing → redirect /s/pricing; /about → asli; /blog → asli; /contact → redirect /about/contact; /careers → redirect /about/careers. Cookie dialog yang sama muncul di semua sub-page.

## §12. YANG BELUM PASTI

- Teks lengkap beberapa paragraf dan kutipan di mana dialog cookie menutupi tepi kiri, atau struktur halaman memotongnya — termasuk sebagian hero copy, copy "Create…", "Share…", "Analyze…", dan slide testimoni 2–5 (hanya slide 1 yang terlihat).
- Jawaban FAQ — semua pertanyaan collapsed dan tidak ada yang diklik.
- Apakah header secara teknis sticky, fixed, atau hide-on-scroll — visibilitasnya saat scroll ke bawah tidak konsisten seperti di §4.
- Apakah announcement bar dan cookie dialog sudah ada di detik pertama load — keduanya tidak terlihat di screenshot pertama homepage tapi terlihat belakangan dan setelah reload.
- Konten video, autoplay, muted, atau loop apa pun: satu elemen video "Unable to play media." tidak bisa ditemukan secara visual.
- Apakah carousel hero, logo, atau testimoni auto-advance berdasar timer, atau bergerak hanya saat scroll / seiring waktu — perubahan teramati antar observasi tapi durasi tidak diukur.
- Panel "Customize my choices" pada cookie — tidak dibuka.
- Mata uang di balik harga "$" di halaman pricing — tidak ada nama mata uang seperti USD yang dinyatakan di top view — dan angka "$0" untuk paket Free, yang tidak terlihat di top view.
- Konten di bawah top kelima sub-page, termasuk footernya secara detail — tidak di-scroll; dan layout mobile — tidak diobservasi.
- H1 counts: 1/1/1/1/1/1. §8A: 7V / 2B / 1X.
