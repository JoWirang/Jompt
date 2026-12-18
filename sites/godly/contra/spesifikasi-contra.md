# SPESIFIKASI REPLIKA — Velora Press (#690, Godly, batch 138)

## 1. IDENTITAS
- Situs: Velora Press — https://velorapress.example (tanpa redirect)
- Nomor: #690 (fase 2 Godly)
- Folder: `godly/Velora Press/`
- Judul tab homepage: "Velora Press - A professional network for the jobs and skills of the future" (saat scroll ke feed proyek, alamat berubah in-page ke https://velorapress.example dan judul berubah menjadi "Velora Press - The network for creative intelligence."; setelah reload judul kembali ke judul awal)

## 2. RINGKASAN
Velora Press adalah jaringan profesional untuk pekerjaan dan skill kreatif masa depan. Homepage menampilkan hero "Get more creative" dengan pencarian "How can I help you?", bar tab "Projects"/"People" + filter yang sticky, section "TRENDING TOPICS", "Verified studios", dan beberapa feed proyek ("Projects we love", Framer, AI, Brand design, Video editor, Standout projects). /pricing menampilkan paket Free dan Pro; /about dan /contact adalah halaman 404; /blog menampilkan "The Contrarian – Blog"; /careers menampilkan "Join the future of work".

## 3. STRUKTUR NAVIGASI
- Announcement bar: TIDAK ADA di homepage maupun atas sub-halaman.
- Header homepage: logo "Velora Press", tautan "Payments", "Partnerships", "Velora Press Labs", "Post a job", tombol "Sign up" (pill gelap), "Log in". Sticky secara visual — header tetap terlihat di atas di setiap screenshot saat scroll ke footer.
- Bar sticky kedua (homepage saja): di bawah header, tab "Projects" / "People" dengan filter "Featured", "Web developers", "Brand designers", "Video editors", "Graphic designers", "Photographers", "UI/UX designers", "Motion designers", "Social media managers", "Writers", "Podcasters", "Music & audio producers" — juga tetap terlihat saat scroll.
- Header sub-page: Pricing, Blog, Careers menampilkan "Payments", "Partnerships", "Velora Press Labs", "Sign up", "Log in"; Pricing dan Careers TIDAK menampilkan tombol "Post a job" di tampilan atas. Halaman 404 (/about, /contact) menampilkan header minimal: logo, "Post a job", "Sign Up", "Log In" saja.
- Footer: kolom FOR INDEPENDENTS: "Velora Press Pro", "Manage freelance projects", "Get verified as an expert", "Engage in the community", "Find jobs", "Get discovered", "Sign contracts", "Send invoices", "Commission-free", "Payments", "Digital products", "Gumroad alternative", "Lemon Squeezy alternative", "Polar alternative"; FOR COMPANIES: "For companies", "Manage team projects", "Share hiring workspace", "Post jobs", "Discover contractors", "Sign contracts", "Approve invoices", "Global payments & tax compliance"; USE CASES: "For companies", "For freelancers", "For partners", "For agencies", "For VCs"; RESOURCES: "Velora Press MCP", "Events", "Challenges", "Partnerships", "Case study: Figma", "Velora Press Labs", "Creative Human Data", "Human Creativity Benchmark", "Research", "Project-based hiring calculator", "Guide to flexible hiring", "Guide for agencies", "Creator tools awards", "Customer stories", "Blog", "FAQs for freelancers", "FAQs for companies", "Referrals"; HIRE FREELANCERS: "Explore all", "Top independents", "Design", "Engineering", "Marketing", "Music & audio", "Social media", "Video & animation", "Product", "Business consulting & HR", "Other"; COMPANY: "Mission", "Careers", "Terms & conditions", "Privacy policy", "Cookie policy"; CONTACT: "Contact support". Baris bawah: "© 2026 velorapress.example Inc", "Created with ♡ by Erin Horner, Adriano Reis, & Dylan Campbell.", badge "SOC 2 Type 2", enam tautan sosial ikon saja (tanpa label teks).

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #fff (89×), #0e8696 (teal, 39×), #262320 (37×), #000, #f2f4f7, #efefef, #6a57e3 (ungu, 16×), #14171f, #cfcfcf, #fcfcfc.
- Font (terminal): "GT Standard VF" (woff2 GT-Standard-VF-latin), "GT Standard L", "GT Standard M", "GT Standard Mono", "Inter Variable", "Inter", "SF Pro Display".
- Ukuran teks tersering (terminal): 14px (7×), 16px, 12px, 19px, 20px. Radius tersering: 4px (5×), 8px, 6px, 28px (kelas tombol), .3rem. Grid 13×, flex 74× di CSS.
- TIDAK ADA breakpoint @velorapress max-width/min-width di file CSS utama (responsif lewat mekanisme lain — dicatat jujur).
- Durasi transition (terminal): .1s (8×), .15s (4×), .2s (4×), .5s (4×), .14s/.18s/.16s/.12s/.22s; shorthand: all .15s ease-in-out, all .15s ease-out, all .14s ease-in, all .2s ease-in-out, all .1s ease-in/out, all .175s ease-out, all .25s.
- Keyframe (terminal): bounce, correctionAppShimmer, discoverCardBarShrink, discoverCardIconSlideIn, evalPreviewCtaPulse, evalVoteGlow, fadeIn, fadeOut, glow, glowSmall, goatBurstLeft/Right/TopLeft/TopRight, heartBurstLeft/Right/TopLeft/TopRight, indyLoader, jobFieldRevealIn, loadingIndicatorMotion, marquee, marqueeTranslation, opacity, orbAqua/Blue/Green/Purple/Red/Yellow, popIn, portfolioImportPulse, pulse, rainbowTextRevealAnimation, revealLeftToRightAlternate, rewardsBadgePulse, rotate, rotateBackground, teardown, toastEnter, toastExit, toolCallShimmer, width.
- Animasi (terminal): fadeIn .2s ease-in-out, .5s ease-in-out fadeIn, .6s cubic-bezier(.19,1,.22,1) fadeIn, .15s ease-out fadeIn, .12s ease-out fadeIn, .125s popIn, .3s cubic-bezier(.21,1.02,.73,1) forwards toastEnter, .5s cubic-bezier(.34,1.56,.64,1) forwards heartBurst*, .6s ease-out forwards goatBurst*.
- Easing tersering (terminal): ease-out (229×), linear (167×), ease-in (95×), cubic-bezier(.22,1,.36,1) (16×), ease (14×), cubic-bezier(.4,0,.2,1) (8×).
- Elemen mentah: 5 <video> (lihat §12), 0 <iframe>, 1 "loader" di CSS (keyframe indyLoader), 0 "spinner"; sticky 8×, fixed 8× di CSS.
- H1 (terminal, HTML mentah): "Get more creative" + "Projects we love" (2×). H1 lain di laporan ("Web design projects using Framer", "AI projects", "Brand design projects", "Video editor projects", "Standout projects") dirender JS — tidak ada di HTML mentah; build mengikuti laporan.

## 5. URUTAN SECTION HOMEPAGE
1. Hero — H1 "Get more creative"; copy "The network for creative intelligence." dan, di bawah area pencarian, "The largest network of 1.5M+ independent creative experts."; kolom teks "How can I help you?" dengan tombol "Let's go" (ditampilkan disabled di teks halaman); tombol saran "Find the best brand designers", "Get paid commission-free", "Best creative for your project/brief". Dua gambar hero besar mengapit copy di load pertama; saat navigasi ulang setelah reload, gambar sisi dilaporkan gagal load dan tampil sebagai area kosong.
2. H2 "TRENDING TOPICS" + tautan "View community". Kartu: "4K for Seedance 2.5 Challenge" — "$7.5K Prize"; "Retro Futurism" — "871 Contributors", "199 Posts"; "Brand Designer" — "28K Contributors", "47K Posts"; "Midjourney" — "7.5K Contributors", "5.3K Posts"; "tastetest" — "10K Contributors", "5.9K Posts"; "Replit" — "2.5K Contributors", "1.3K Posts"; "Figma" — "41K Contributors", "96K Posts"; "Rive" — "6.7K Contributors", "2.8K Posts"; "ChatGPT" — "18K Contributors", "30K Posts".
3. H2 "Verified studios" — "Hand-picked independent studios with a proven track record of quality and results." Studio: "Mark Vassilevskiy" — "$2M+ Earned", "76x Hired", "5.0 Rating", "Premium Launch Videos for Startups"; "Daniel G Bright" — "$1M+ Earned", "93x Hired", "4.9 Rating", "Brand identity and websites for tech & AI startups"; "Daksh Aswall" — "$500k+ Earned", "40x Hired", "5.0 Rating", "Creative Director".
4. H1 "Projects we love" — "Standout projects making waves around the web". Proyek: "El Migrante", "LOUDWATER", "Web Design & Shopify Development · Supplement brand", "Pierpoint".
5. H2 "Find the right creative for your next project" — "Post a job for free – creatives apply directly." Tombol "Post a job for free".
6. H1 "Web design projects using Framer" — "The best modern websites built on the leading web design tool, Framer". Copy (ringkasan): Framer digambarkan sebagai tool terdepan untuk mendesain dan mempublikasikan website modern, memungkinkan siapa pun membangun website tanpa kode. Tombol "Hire experts" dan "Learn more about Framer". Proyek: "Nourish Colorfully", "ICEBOX Bar", "STUDIO EDIITT".
7. H1 "AI projects" — "New projects from the best AI creators".
8. H1 "Brand design projects" — "Bold visual identities and creative direction for brands".
9. H1 "Video editor projects" — "Creative video edits from the best editors on Velora Press".
10. H1 "Standout projects" — "More projects we love", diikuti tombol "Explore projects", lalu footer.

## 6. HARGA
- Homepage: "$7.5K Prize"; "$2M+ Earned"; "$1M+ Earned"; "$500k+ Earned".
- /pricing: Free — "$0 / month"; Pro — "$199 / year", "Save 43%", "or $29/month". Tabel compare: komisi "0%" untuk kedua paket, "0% + payment processing fee" untuk penarikan dana, "$0" vs "$99 / year" untuk additional user dan additional portfolio, "0%" untuk extra services, "$16.58 / month" (label barisnya tidak jelas terbaca di tampilan atas — lihat §12).
- Harga ditampilkan dengan "$" saja; laporan mengidentifikasi mata uangnya sebagai US dollar. Di build, harga ditulis apa adanya dengan "$" (tidak ada token "USD" di build).

## 7. PER SECTION
- Hero: lihat §5 item 1.
- Footer: lihat §3.
- Loader/spinner: TIDAK terlihat di load mana pun. Gambar sempat dilaporkan pending di load pertama, tetapi tidak ada spinner atau teks loading di screenshot.
- Cookie dialog/pop-up: TIDAK ADA di homepage maupun atas sub-halaman — tidak ada banner cookie, teks persetujuan, modal, atau pop-up, dan tidak ada yang ditutup.
- Video: TIDAK terlihat. Tidak ada video player, tombol play, atau status autoplay/muted/loop yang terlihat di homepage (termasuk saat scroll ke footer) maupun atas sub-halaman.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header (sticky) | position:sticky 8×, position:fixed 8× di CSS; durasi tidak tercatat | tidak tercatat | terverifikasi |
| 3 | Bar tab/filter (sticky) | position:sticky 8×, position:fixed 8× di CSS; durasi tidak tercatat | tidak tercatat | terverifikasi |
| 4 | Fade-in (fadeIn) | fadeIn .2s–.6s ease-in-out ada di CSS | ease-in-out | terverifikasi |
| 5 | Tombol / hover (transition) | all .15s ease-in-out; all .15s ease-out ada di CSS | ease-in-out; ease-out | terverifikasi |
| 6 | Toast (toastEnter) | .3s cubic-bezier(.21,1.02,.73,1) toastEnter ada di CSS; toast tidak terlihat di observasi | cubic-bezier(.21,1.02,.73,1) | BELUM terverifikasi |
| 7 | Marquee | keyframe marquee/marqueeTranslation ada di CSS; marquee tidak terlihat di observasi browser | tidak tercatat | BELUM terverifikasi |
| 8 | Video (5 <video> raw HTML) | 5 <video> di HTML mentah (4 poster-only + 1 autoplay dengan src); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 9 | Loader/spinner | keyframe indyLoader ada di CSS; loader/spinner tidak terlihat di observasi browser | tidak tercatat | BELUM terverifikasi |
| 10 | Modal/cookie | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Header tetap di atas viewport saat homepage di-scroll.
- Bar tab "Projects"/"People" + filter juga tetap di bawah header saat scroll.
- Alamat berubah in-page ke https://velorapress.example dan judul tab berubah ke "Velora Press - The network for creative intelligence." saat scroll ke feed proyek; setelah reload judul kembali ke judul awal.
- Gambar load progresif di load pertama (pending lalu decoded); saat navigasi ulang setelah reload, 16 gambar dilaporkan gagal load dan tampil kosong.
- Tidak ada gerakan lain yang terlihat: tidak ada video autoplay, carousel, marquee, elemen berputar, pop-up, atau elemen animasi lain di screenshot mana pun.

## 9. SUBPAGE
- /pricing → velorapress.example TIDAK ada H1 di tampilan atas; heading utama di level 3: "Upgrade and earn even more". Copy (ringkasan): halaman menyajikan Velora Press Pro sebagai cara untuk earn lebih, dengan pembayaran commission-free, exposure lebih, dan tool lebih baik. Kartu: "Free" — "$0 / month", "Get started for free"; "Pro" — "$199 / year", "Save 43%", "or $29/month", "Get Pro". Fitur Pro: "0% commission", "Boosted project recommendations", "Boosted search", "10 portfolios, 8 services", "Hire me and commission-free digital product sales", "Access to paid Challenges, Contests, and the Jobs board", "Profile verified checkmark", "Verified Expert program eligibility", "Access to Velora Press Labs and AI projects". Di bawahnya H2 "Compare plans" dengan tabel fee di §6.
- /about → velorapress.example halaman 404, bukan halaman About. Teks: "404", "Uh oh. This page doesn't exist.", "Back to home", "Not finding what you're looking for?" dan "Shoot us a message." Tidak ada harga, tidak ada H1. Judul tab "Page not found".
- /blog → velorapress.example TIDAK ada H1 di tampilan atas; heading yang ditampilkan "The Contrarian – Blog" (level 6). Artikel featured: "March 31, 2026 · 2 min read", "Introducing Velora Press Labs" — dirangkum sebagai lab data dan evaluasi frontier pertama untuk creative AI, didukung jaringan 1.5M+ independent creative experts Velora Press. Kontrol: "Topics" dan kolom pencarian "Find an article". Tidak ada harga. Judul tab "Velora Press Blog | The Contrarian".
- /contact → velorapress.example 404 yang identik dengan /about: "404", "Uh oh. This page doesn't exist.", "Back to home", "Not finding what you're looking for?" dan "Shoot us a message." Tidak ada harga, tidak ada H1. Judul tab "Page not found".
- /careers → velorapress.example H1 "Join the future of work". Copy: "Velora Press was started by independents who were tired of outdated networks that were blind to the needs of digital professionals. Join our global team and help build the future of work." Dua foto tim di kanan, dengan corner mark hitam. Strip benefit di bawah tampilan atas: "Flexible-first culture" — "Build the future of work with us!"; "Healthcare for employees" — "100% health coverage for US full-time employees, 100% health coverage for Canada full-time employees"; "Well equipped" — "Reimbursements for everything you need to do your best work." Benefit lain yang disebut di teks halaman: "Competitive salary and equity", "Generous vacation policy", "No meeting Wednesdays". Tidak ada harga. Tiga peran tercantum di teks halaman di bawah viewport atas ("Strategic Project Lead", NYC in-office dan SF hybrid, keduanya "Full-Time", dan "Creative Studio Partnerships", NYC in-office, "Full-Time") — tidak di-scroll sehingga tidak terverifikasi di screenshot atas dan TIDAK dibangun.

## 10. FOOTER
- Lihat §3 (7 kolom, baris bawah "© 2026 velorapress.example Inc", "Created with ♡ by Erin Horner, Adriano Reis, & Dylan Campbell.", badge "SOC 2 Type 2", enam tautan sosial ikon saja).

## 11. ALUR PENGGUNA
- Homepage → hero (pencarian "How can I help you?" / "Let's go") → TRENDING TOPICS → Verified studios → feed proyek → "Explore projects" → footer.
- /pricing: "Upgrade and earn even more" → pilih Free ("Get started for free") atau Pro ("Get Pro") → "Compare plans".
- /about dan /contact: 404 → "Back to home" / "Shoot us a message."
- /careers: "Join the future of work" → benefit → (peran di bawah viewport tidak terverifikasi).

## 12. YANG BELUM PASTI
- 5 elemen <video> di HTML mentah (4 poster-only velorapress.example, loop muted playsInline; 1 autoplay dengan src) TIDAK terlihat sebagai player di browser. TIDAK dibangun sebagai video; hanya dicatat di sini dan dibangun sebagai panel berlabel.
- Apakah loader/spinner singkat muncul di bawah interval antara navigasi dan screenshot — tidak ada yang terlihat, tetapi kilatan di bawah satu detik tidak bisa dikesampingkan.
- Apakah dialog cookie muncul di region/browser/state signed-in lain — tidak ada yang muncul di sesi ini.
- Apakah header secara teknis "sticky" di kode — hanya diverifikasi visual (tetap di atas saat scroll); terminal menemukan position:sticky 8× dan position:fixed 8× di CSS, tetapi aturan mana yang mengikat header tidak dipastikan.
- Apakah video ada lebih dalam di situs, saat hover, atau di halaman proyek — tidak ada yang terlihat di homepage atau atas sub-halaman.
- Apakah fade-in halus atau animasi scroll terjadi antar screenshot, atau durasi animasi apa pun — durasi tidak diukur saat observasi; nilai di §8A hanya dari CSS terukur.
- Label baris persis untuk "$16.58 / month" di tabel compare pricing, dan teks penuh beberapa baris terpotong (mis. paragraf "Generous vacation policy").
- Nama platform di balik enam tautan sosial ikon saja di footer — tidak ada label teks.
- Apakah /about atau /contact ada di URL lain (mis. via tautan footer "Mission" atau "Contact support") — hanya URL persis yang diuji dan tautan tidak diklik.
- Konten di bawah viewport atas kelima sub-halaman — hanya atasnya yang teramati.
- Apakah gambar hero yang gagal load saat navigasi ulang bersifat transient atau persisten — di kunjungan pertama gambar load (pending lalu decoded).
- H1 counts: 7/0/0/0/0/1 (index/pricing/about/blog/contact/careers — homepage punya 7 H1 menurut laporan; /pricing, /about, /blog, /contact tidak punya H1; /careers 1).
- §8A counts: 10 baris (4V/5B/1X); sel Durasi/Easing terisi: 11.
