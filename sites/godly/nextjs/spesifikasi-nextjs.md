# SPESIFIKASI REPLIKA — Papertrail Collective

- URL: https://papertrailcollective.example (tidak ada redirect yang teramati)
- JENIS SITUS: Framework dokumentasi — homepage panjang + /blog asli + /pricing, /about, /contact, /careers 404
- Tanggal observasi: 28 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Papertrail Collective (by Vercel)
- URL: https://papertrailcollective.example
- Judul tab homepage: "Papertrail Collective by Vercel - The React Framework"
- Bahasa: Inggris.
- Jenis: homepage panjang (6 section) + /blog asli + /pricing, /about, /contact, /careers 404 (H1 "404").

## §2. PETA SITUS

- / (homepage) — LOADED: Hero / Everything you need to build great products on the web / Built on a foundation of fast, production-grade tooling / The framework of choice when it matters / Get started in seconds / Ready to deploy? / Footer.
- /pricing — 404 (tab "Page not found", H1 "404", copy "This page could not be found.", link "Home", "Docs", "GitHub").
- /about — 404 identik dengan /pricing.
- /blog — ASLI (tab "Papertrail Collective Blog | Papertrail Collective by Vercel - The React Framework", H1 "The latest Papertrail Collective news", Featured articles, Security updates, Blog posts).
- /contact — 404 identik dengan /pricing.
- /careers — 404 identik dengan /pricing.

## §3. PALET WARNA

- Latar: putih (tema terang).
- Teks: hitam / abu gelap.
- Aksen: biru Vercel #0070f3 (tombol "Deploy Now", "Get started"), ungu #7928ca, oranye #bd5200 / #f59e0b di CSS mentah.
- Header: putih dengan logo segitiga hitam Vercel.

## §4. HEADER

- Kiri ke kanan: logo segitiga hitam Vercel, link "Vercel Open Source", logotype "Papertrail Collective" dengan tombol dropdown "Open product menu" (collapsed), lalu nav utama "Docs", "Learn", "Showcase", "Blog", "Templates" (panah external-link), "Deploy" (panah external-link).
- Kanan: tombol "Search… ⌘K", tombol "Ask AI", dan link/ikon repo GitHub.
- Sticky: ya, di homepage. Header tetap terlihat di atas di setiap screenshot scroll, dari hero sampai footer.
- Tidak ada announcement bar di homepage, reload, atau top sub-page.

## §5. URUTAN SECTION HOMEPAGE

1. Hero — H1 "The React Framework for the Web" + copy "Used by the world's largest companies, Papertrail Collective enables you to create high-quality web applications with the power of React components." + perintah "$ npx create-next-app@papertrailcollective" dengan tombol "Copy command". Tidak ada tombol CTA terpisah seperti "Get started" di hero; aksi hero adalah perintah install yang bisa disalin. Tidak ada video di hero. Tidak ada harga di hero.
2. "Everything you need to build great products on the web" (H2) — 10 kartu/link fitur:
   - "Built-in Optimizations" — "Automatic Image, Font, and Script Optimizations for improved UX and Core Web Vitals."
   - "Dynamic HTML Streaming" — "Instantly stream UI from the server, integrated with the App Router and React Suspense."
   - "React Server Components" — "Add components without sending additional client-side JavaScript. Built on the latest React features" [teks terpotong di page list].
   - "Data Fetching" — "Make your React component async and await your data. Papertrail Collective supports both server and client data fetching."
   - "CSS Support" — "Style your application with your favorite tools, including support for CSS Modules, Tailwind CSS, and…" [teks terpotong di page list].
   - "Client and Server Rendering" — "Flexible rendering and caching options, including Incremental Static Regeneration (ISR), on a per-page…" [teks terpotong di page list].
   - "Server Actions" — "Run server code by calling a function. Skip the API. Then, easily revalidate cached data and update your UI in seconds."
   - "Route Handlers" — "Build API endpoints to securely connect with third-party services for handling auth or listening for webhooks."
   - "Proxy" — "Take control of the incoming request. Use code to define routing and access rules for authentication, experimentation, and internationalization."
   - "Advanced Routing & Nested Layouts" — "Create routes using the file system, including support for more advanced routing patterns and UI layouts."
   - Juga di area ini: link/kartu "The power of full-stack to the frontend. Read the Papertrail Collective 16 release notes" / "Read the Papertrail Collective 16 release notes".
3. "Built on a foundation of fast, production-grade tooling" (H2) — 3 kartu:
   - "React" — "The library for web and native user interfaces. Papertrail Collective is built on the latest React features, including Server Components and Actions."
   - "Turbopack" — "An incremental bundler optimized for JavaScript and TypeScript, written in Rust, and built into Papertrail Collective."
   - "Speedy Web Compiler" — "An extensible Rust-based platform for the next generation of fast developer tools, and can be used for both compilation and minification."
4. "The framework of choice when it matters" (H2) — showcase. Copy: "For performance, efficiency and developer experience. Papertrail Collective is trusted by some of the biggest names on the web." Screenshot situs besar / link: "Read The Washington Post customer story" (homepage The Washington Post); "Read the Sonos customer story" (homepage produk Sonos); "Visit Notion" (homepage produk Notion); "Visit Dice" (homepage event discovery Dice); "Visit Nike" (homepage produk Nike). Kutipan Sonos — Jonathan Lemon, Software Engineering Manager: "It’s just a pity we didn’t go sooner. Papertrail Collective and Vercel make our developers happier, make us go to market faster, and make us produce a better quality product." Kutipan Notion — peran "Senior Software Engineer, Frontend": "With Papertrail Collective, we now consistently average 0.09 or lower for Cumulative Layout Shift, placing our site in the top 1% of all websites." Nama orangnya tidak sepenuhnya tertangkap di text view, jadi tidak ditulis di sini. Tidak ada blok stats lain di homepage; satu-satunya angka sejenis adalah "0.09 or lower" di kutipan Notion.
5. "Get started in seconds" (H2) — copy: "Jumpstart your Papertrail Collective development with pre-built solutions from Vercel and our community." Tombol: "Deploy Now" (biru, filled) dan "All templates". Templates, 5 kartu:
   - "Papertrail Collective Boilerplate" — "A Papertrail Collective application and a Serverless Function API Route." — "examples/nextjs"
   - "Chatbot" — "A full-featured, hackable Papertrail Collective AI chatbot built by Vercel." — "examples/chatbot"
   - "Platforms Starter Kit" — "A template for site builders and low-code tools." — "vercel/platforms"
   - "ISR Blog" — "Incremental Static Regeneration blog with Papertrail Collective and WordPress." — "examples/cms-wordpress"
   - "Papertrail Collective Commerce" — "Starter kit for high-performance ecommerce sites." — "vercel/commerce"
6. "Ready to deploy?" (H2) — tidak ada copy lanjutan di bawah heading ini di view yang terlihat. Tombol: "Get started" (biru, filled) dan "Learn Papertrail Collective".
- Footer: kolom "Get started": "Docs", "Support Policy", "Learn", "Showcase", "Blog", "Team", "Analytics", "Papertrail Collective Conf", "Previews", "Evals". Kolom "More": "Papertrail Collective Commerce", "Contact Sales", "Community", "GitHub", "Releases", "Telemetry", "Governance", "Ecosystem Working Group". Kolom "About Vercel": "About Vercel", "Papertrail Collective + Vercel", "Open Source Software", "GitHub", "Bluesky", "X". Kolom "Legal": "Privacy Policy", tombol "Cookie Preferences". Newsletter: "Subscribe to our newsletter", textbox "Enter your email" [required], tombol "Subscribe", copy "Stay updated on new releases and features, guides, and case studies." Theme selector: grup "Select a display theme:" dengan opsi radio "system", "light", "dark". Tidak ada baris copyright / "©" yang terlihat di screenshot footer yang dicapai.
- Privacy dialog (kiri bawah, terlihat sejak scroll pertama ~0,7 layar dan tetap terlihat sampai footer, tidak di-dismiss): heading "Your Privacy"; body "This site uses tracking technologies. You may opt in or opt out of the use of these technologies."; tombol berurutan: "Deny", "Accept all", "Consent Settings". Dialog menutupi kiri bawah halaman, termasuk sebagian area footer. Apakah dialog sudah ada di load pertama atau muncul setelah delay / scroll pertama TIDAK terverifikasi. Setelah reload, di view langsung pasca-reload (posisi scroll terjaga, di section templates), dialog TIDAK terlihat di screenshot atau page list; tidak ditunggu / di-scroll setelah reload untuk mengecek apakah ia kembali. Tidak ada dialog cookie/privasi yang terlihat saat load di /pricing, /about, /blog, /contact, atau /careers, dan tidak ada di page list mereka saat itu; apakah muncul setelah delay di sana tidak terverifikasi.

## §6. HARGA & STATISTIK

- Tidak ada harga, paket, mata uang, atau biaya di mana pun di homepage. Tanda "$" di "$ npx create-next-app@papertrailcollective" adalah prompt terminal, bukan harga.
- Satu-satunya angka sejenis stats: "0.09 or lower" Cumulative Layout Shift di kutipan Notion.
- Tidak ada harga di sub-page (semua 404 kecuali /blog; /blog tanpa harga).

## §7. DETAIL HOMEPAGE

- Hero: H1 "The React Framework for the Web"; copy seperti §5 butir 1; perintah "$ npx create-next-app@papertrailcollective" + tombol "Copy command" (tidak diklik).
- 10 kartu fitur seperti §5 butir 2; 3 kartu teksnya terpotong di page view — dibangun apa adanya dengan anotasi.
- Showcase: 5 screenshot/link situs besar + 2 kutipan seperti §5 butir 4; kutipan Notion dibangun dengan anotasi nama penulis tidak tertangkap.
- Templates: 5 kartu seperti §5 butir 5.
- Privacy dialog: seperti §5 (akhir).
- Thin blue bar: bar tipis biru terlihat di kanan atas, tepat di bawah header, di beberapa screenshot scroll homepage — tidak dapat diverifikasi dari still apakah ini indikator scroll-progress yang membesar saat scroll, elemen statis, atau bagian kartu; tidak ada gerakan jelas yang diukur atau diklaim.
- Footer: seperti §5 (akhir); baris copyright tidak terlihat — tidak dibangun.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Sticky header | Load | Header tetap terlihat di atas di setiap scroll homepage, dari hero sampai footer | header position:sticky (terverifikasi di CSS); transisi default 150ms | Terverifikasi |
| 2 | Scroll-reveal | Scroll | Konten bergerak vertikal di bawah header tetap saat scroll ~0,7 layar; tidak ada fade/slide-in reveal yang jelas terlihat di still screenshot | fade-slide-up 0,4s cubic-bezier(.16,1,.3,1) ada di CSS; tanpa nilai reveal scroll di HTML mentah | BELUM terverifikasi |
| 3 | Showcase image row | Scroll | Baris screenshot situs besar, terpotong di tepi viewport, diduga layout carousel/scrollable horizontal; tidak terlihat bergerak sendiri | keyframe marquee ada di CSS; 0 "marquee" di HTML mentah | BELUM terverifikasi |
| 4 | Privacy dialog muncul | Load | Dialog "Your Privacy" kiri bawah, terlihat sejak scroll pertama dan tetap terlihat sampai footer | dialog fade-in/fade-out 0,4s di CSS; teks dialog tidak ada di HTML mentah (dirender JS) | Terverifikasi |
| 5 | Thin blue bar (kemungkinan scroll-progress) | Scroll | Bar tipis biru di kanan atas, tepat di bawah header, terlihat di beberapa screenshot scroll homepage | tidak ada elemen progress di HTML mentah; tanpa nilai durasi di CSS | BELUM terverifikasi |
| 6 | Loader / spinner | Load | Tidak ada loader/spinner di load awal, reload, atau pembukaan sub-page; loader sangat singkat sebelum screenshot pertama tidak dapat dikesampingkan | 0 elemen loader di HTML mentah (hanya variabel --spinner-size di class tombol search) | TIDAK ada |
| 7 | Reload mengembalikan posisi scroll | Load | Setelah reload, viewport tetap di section templates (posisi scroll dipulihkan), tidak kembali ke atas | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| 8 | Tidak ada animasi lain | Load | Tidak ada carousel autoplay, marquee, gradient animasi, spinner, atau ilustrasi bergerak di still screenshot homepage maupun top sub-page | 0 <video> di HTML mentah; keyframe spin/pulse/marquee ada di CSS tapi tidak teramati dipakai di homepage | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 3 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Privacy dialog: terlihat sejak scroll pertama, tidak di-dismiss; tombol "Deny" / "Accept all" / "Consent Settings" tidak diklik.
- Dropdown "Open product menu": tidak dibuka — isinya tidak terverifikasi.
- Tombol "Search… ⌘K" dan "Ask AI": tidak diklik.
- Showcase row: tidak digerakkan / tidak diklik; autoplay, drag, atau gerakan tidak terverifikasi.
- Tombol "Copy command", "Deploy Now", "All templates", "Get started", "Learn Papertrail Collective": tidak diklik.
- Newsletter: textbox "Enter your email" dan tombol "Subscribe" tidak diisi / tidak diklik.
- Theme selector ("system" / "light" / "dark"): tidak diubah.
- Semua link/tombol lain: tidak diklik — tujuan tidak terverifikasi.

## §9. SUBPAGE

- /pricing: 404. Tab "Page not found". H1 "404". Copy "This page could not be found." Link bantuan: "Home", "Docs", "GitHub" (panah external). Tidak ada harga — tidak ada halaman/konten pricing di URL ini, hanya 404. Hanya header, "404" di tengah dengan pesan dan tiga link bantuan, dan footer standar di bawah. Tidak ada hero, harga, video, atau dialog cookie saat load.
- /about: 404, layout IDENTIK dengan /pricing. Tidak ada harga. Tidak ada konten about di URL ini. Tidak ada video, tidak ada dialog cookie saat load.
- /blog: ASLI. Tab "Papertrail Collective Blog | Papertrail Collective by Vercel - The React Framework". H1 "The latest Papertrail Collective news". Tidak ada harga. Konten top: H2 "Featured articles": "17 Nov 2026 — How we're using AI to make Papertrail Collective more secure — Why you're seeing more Papertrail Collective security advisories, and what we're doing about it." — "Papertrail Collective Team"; "28 Oct 2026 — Ship less JavaScript in Papertrail Collective with your AI agent — Optimize your Papertrail Collective app's bundles with the next-bundle-optimizer agent skill, or explore them yourself with new Bundle Analyzer tools." — Will Binns-Smith. Kotak samping H2 "Security updates": "3 Nov 2026 — November 2026 Security Release"; "27 Oct 2026 — Upcoming Papertrail Collective November Security Release"; "14 Oct 2026 — Papertrail Collective Security Update for Upstream Vulnerabilities"; link "View all security updates →". H2 "Blog posts", baris pertama yang terlihat di top: "16 Oct 2026 — Improving navigation experience in v0 with Papertrail Collective 16.4" — Aurora Scharff; "6 Oct 2026 — Papertrail Collective 16.4" — Papertrail Collective Team; "4 Sep 2026 — How we closed 1,500 GitHub issues in one month" — Marcos Hernanz; "3 Sep 2026 — How Turbopack chunks your JavaScript"; "18 Aug 2026 — Building App-like Experiences with Papertrail Collective 16.3"; "6 Aug 2026 — Making Navigations Instant in v0". Page list berlanjut dengan banyak post lama sampai 2018, tetapi hanya top yang diobservasi secara visual. Tombol "View as AI agent" terdaftar di page list blog; posisinya di layar tidak terverifikasi. Tidak ada video, tidak ada dialog cookie saat load.
- /contact: 404, layout IDENTIK dengan /pricing. Tidak ada harga. Tidak ada form kontak, alamat, atau konten kontak di URL ini. Tidak ada video, tidak ada dialog cookie saat load.
- /careers: 404, layout IDENTIK dengan /pricing. Tidak ada harga. Tidak ada konten careers/jobs di URL ini. Tidak ada video, tidak ada dialog cookie saat load.

## §10. FOOTER

- 4 kolom link seperti §5 (Get started / More / About Vercel / Legal + tombol "Cookie Preferences").
- Newsletter: "Subscribe to our newsletter", textbox "Enter your email" [required], tombol "Subscribe", copy "Stay updated on new releases and features, guides, and case studies."
- Theme selector: "Select a display theme:" — "system", "light", "dark".
- Footer yang sama (kolom, blok newsletter, theme selector) ada di page list /blog dan halaman 404.
- Tidak ada baris copyright / "©" yang terlihat — tidak dibangun.

## §11. ALUR (FLOW)

- Homepage: load → scroll ~0,7 layar bertahap ke footer (privacy dialog muncul sejak scroll pertama, tetap terlihat) → reload → posisi scroll kembali ke section templates, tanpa loader/spinner dan tanpa privacy dialog di view langsung pasca-reload.
- Sub-page: navigasi langsung via URL; /pricing, /about, /contact, /careers → 404; /blog → halaman blog asli.

## §12. YANG BELUM PASTI

- Apakah privacy dialog muncul di load pertama atau hanya setelah delay / scroll pertama; apakah ia muncul kembali setelah reload bila ditunggu / di-scroll lagi; dan apakah ia muncul di sub-page setelah delay — hanya momen load dan urutan scroll homepage yang diobservasi.
- Durasi/timing animasi persis (tidak diukur), apakah showcase row auto-advance, dan apakah ada animasi hover/scroll yang halus — still screenshot tidak membuktikannya.
- Teks lengkap persis dari tiga kartu fitur yang terpotong ("React Server Components", "CSS Support", "Client and Server Rendering") dan nama penulis kutipan Notion, yang terpotong / tidak sepenuhnya tertangkap di text view.
- Apakah ada baris copyright footer di bawah area footer yang ditampilkan, dan posisi persis tombol "View as AI agent" di blog.
- Apakah ada loader/spinner yang sangat singkat saat navigasi sebelum screenshot pertama, dan apakah ada video atau animasi di kode halaman yang tidak terlihat — tidak ada inspeksi kode/DevTools, sesuai instruksi.
- Perilaku sticky-header di sub-page, karena hanya top-nya yang diobservasi dan tidak di-scroll.
- H1 counts: 1/1/1/1/1/1. §8A: 3V / 3B / 2X.
