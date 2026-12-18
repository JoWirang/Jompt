Bangun ulang website Cairn Provisions 54 agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Cairn Provisions 54

- URL: https://cairnprovisions54.example (redirect ke https://cairnprovisions54.example)
- Jenis situs: Konsultan data engineering (boutique, Kraków, Polandia)
- Tanggal observasi: 27 Nov 2026, viewport desktop 1919×998; homepage discroll penuh lalu direload sekali; kelima path dibuka di tab terpisah (/about, /blog, /contact tidak discroll — hanya atas + teks halaman penuh) — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Cairn Provisions 54
- URL: https://cairnprovisions54.example (redirect ke https://cairnprovisions54.example)
- Jenis situs: Konsultan data engineering boutique — Snowflake, ClickHouse, Datadog
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026, viewport desktop 1919×998

## §2. PETA SITUS

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / → www | Termuat |
| Pricing | /pricing | 404 — TIDAK ADA halaman pricing |
| About | /about | Termuat |
| Blog | /blog | Termuat |
| Contact | /contact | Termuat |
| Careers | /careers | 404 — sama seperti /pricing |

- /pricing dan /careers 404 dengan pesan yang sama — replika memakai SATU 404.html bersama.
- Dialog cookie Cookiebot ada di SEMUA halaman dan TIDAK ditutup saat observasi — menutupi ~210–230 px bawah viewport, termasuk strip bawah footer.

## §3. DESAIN GLOBAL

- Hijau gelap (#0E3B2E perkiraan) untuk hero/about/header homepage; putih untuk header blog/contact dan section terang; aksen hijau terang (#3DDC84 perkiraan) untuk blok 3D hero; tombol putih dengan panah gelap (di header gelap) / tombol gelap dengan panah putih (di header putih).
- Tipografi sans-serif; headline besar; eyebrow huruf kapital kecil ("FIVE BUYER PAINS", "OUR APPROACH", "CASE STUDIES", "HOW WE WORK", "INDUSTRIES").
- Header sticky/fixed di homepage, /about, /blog, /contact. Di halaman 404 TIDAK ADA header/nav yang terlihat di screenshot — hanya pesan 404 + dialog cookie.

## §4. HEADER / NAVIGASI

- Homepage dan /about: latar hijau gelap, wordmark "Cairn Provisions 54" putih di kiri, teks nav putih, tombol "Book a call" putih dengan kotak panah gelap di kanan.
- /blog dan /contact: latar putih, wordmark "Cairn Provisions 54" gelap, teks nav gelap, tombol "Book a call" gelap dengan kotak panah putih.
- Label nav di semua halaman utama: "Home", "Cost measurement", "Services" (chevron dropdown), "Industries" (chevron dropdown), "Blog", "About" (chevron dropdown), "Book a call". Dropdown TIDAK dibuka — isinya tidak teramati.
- Di dua halaman 404 (/pricing, /careers) tidak ada header atau nav yang terlihat — hanya pesan 404 dan dialog cookie.

## §5. DIALOG COOKIE (SEMUA HALAMAN)

- Banner putih full-width fixed di bawah viewport, menutupi ~210–230 px bawah, termasuk strip bawah footer.
- Branding: ikon cookie dan "Cookiebot by Usercentrics".
- Heading: "This website uses cookies"
- Teks persis: "We use cookies for content, service improvement, ads personalisation, to provide social media features, and to analyse our traffic. We also share information about your use of our site with our social media, advertising and analytics partners who may combine it with other information that you've provided to them or that they've collected from your use of their services."
- Toggle kiri ke kanan: "Necessary" (on, biru, disabled/checked), "Preferences" (off), "Statistics" (off), "Marketing" (off). Tautan: "Show details >".
- Tombol kanan atas ke bawah, semua biru: "Allow all", "Allow selection", "Deny". TIDAK ADA yang diklik.
- Karena dialog tidak ditutup, konten footer di belakangnya tidak terlihat secara visual; strip bawah footer dicatat di §8 dari teks halaman saja.

## §6. HOMEPAGE — URUTAN SECTION

1. Hero (hijau gelap).
2. Strip bukti retail di bawah hero, dengan logo teknologi (Snowflake, ClickHouse, Datadog).
3. "FIVE BUYER PAINS" — "Five data problems we get hired to fix".
4. "ABOUT US" — intro singkat Cairn Provisions 54 + strip logo "Technology partners. Scroll to see all logos."
5. "OUR APPROACH" — "We only fix what we can measure" (Baseline / Root cause / Proof).
6. "TWO ENTRY OFFERS" — "Start with one defined problem and a measurable baseline" (Diagnosis / Measurement pilot).
7. "Senior expertise stays close to the work" (tanpa label eyebrow).
8. "CASE STUDIES" — "Every project leaves a number behind" (carousel, "1 / 4", tombol "Previous case study" dan "Next case study", tautan "See use cases").
9. "HOW WE WORK" — "You can stop after the first stage. We designed it that way." + grafik kanan "Stop" + ikon pause.
10. "The cost of bad data rarely appears on the balance sheet" (tanpa label eyebrow).
11. "Why does it matter? At a 3% net margin, operational waste equal to 1% of revenue can reduce annual profit by roughly one third".
12. "INDUSTRIES" — "Where data, operations, and regulation meet".
13. Closing CTA — "Start with one costly problem."
14. Newsletter — "Our perspective, straight to your inbox" (field email/tombol TIDAK terlihat — di belakang dialog cookie; form newsletter TIDAK terverifikasi).
15. Footer (hijau gelap).

## §7. HOMEPAGE — ISI PER SECTION

### Hero
- H1: "Your data should drive value. Not costs."
- Subheadline: "Data engineering and consulting for Snowflake and ClickHouse. We help companies speed up analytics, cut infrastructure costs and build data they can trust."
- Tombol/tautan: "Calculate the cost" (tombol putih dengan kotak panah gelap) dan "See our work" (tautan garis bawah).
- Gambar hero: blok 3D hijau terang, krem/off-white, dan hijau pucat di latar hijau gelap, di sisi kanan.
- Catatan teks halaman di bawah hero: "Unable to play media." — TIDAK ADA kontrol video atau video yang bermain di screenshot hero; apakah video dimaksudkan di sana tidak terverifikasi.
- Strip bukti di bawah hero: "A recent retail assessment identified an estimated $40,000 in monthly savings within six weeks, primarily through analysis of idle warehouse space and overlapping cloud pipelines." Logo di kanan: "snowflake", "ClickHouse", "DATADOG".

### Buyer pains
- Eyebrow: "FIVE BUYER PAINS". Heading: "Five data problems we get hired to fix".
- Tab (tidak diklik; hanya yang pertama terpilih/terlihat): "Late detection" (terpilih), "Fragmented data", "Conflicting numbers", "Unexplained spend", "Data not ready for AI".
- Panel terpilih "Late detection": "01", heading "Data failures become more expensive when they are discovered too late.", teks "We measure the cost and duration of failures before they are detected and resolved.", tautan "Real-time Monitoring & Anomaly Detection".
- Empat panel lain TIDAK dibuka — heading dan teksnya tidak terverifikasi.

### About / partners
- Eyebrow: "ABOUT US". Teks: "Cairn Provisions 54 is a boutique data engineering consultancy based in Kraków, Poland. We help enterprises reduce infrastructure costs, build reliable data platforms, and prepare data for AI."
- Strip logo berlabel di teks halaman: "Technology partners. Scroll to see all logos." Logo terlihat: Snowflake, ClickHouse, Datadog (Datadog tercantum dua kali di teks halaman — diduga logo duplikat di strip yang bergulir).

### Approach
- Eyebrow: "OUR APPROACH". Heading: "We only fix what we can measure".
- Teks: "We measure what your problem costs before we propose anything. If the savings will not cover the cost, we say so. The first step is a fixed-price assessment, not a transformation program."
- Tiga langkah: "Baseline" — "We establish where the problem starts, what it affects, and what it costs. You get the number and the reasoning behind it."; "Root cause" — "We identify what is driving the problem: architecture, workload, cost, data quality, or process. Until we know the cause, we do not recommend a solution."; "Proof" — "We measure the change on your data, in your environment. You keep the result and method; where implementation is included, it is built and tested by us."

### Entry offers
- Eyebrow: "TWO ENTRY OFFERS". Heading: "Start with one defined problem and a measurable baseline".
- Teks: "Start with a fixed-price assessment focused on one costly problem. Expand only if the findings justify further work."
- "Diagnosis" — "We start with interviews and an architecture review, using production data only if the agreed scope requires it." Tautan: "Read more".
- "Measurement pilot" — "One process or one source, with a working proof built in your cloud. You keep the result, method, and documentation." Tautan: "Read more".
- TIDAK ADA harga untuk kedua penawaran di homepage; TIDAK ADA angka "$" di section ini.

### Senior expertise
- Heading: "Senior expertise stays close to the work".
- Teks: "We build each delivery team around the problem, required skills, architecture, and scope."
- Baris tambahan: "We start with one defined problem, not a broad transformation program."; "We work with Snowflake, ClickHouse, and Datadog, and use other technologies where the workload requires it."; "We work alongside your IT team, under NDA and with access agreed for each stage."

### Case studies (carousel, 4 item; hanya item 1 yang terlihat terpilih)
- Eyebrow: "CASE STUDIES". Heading: "Every project leaves a number behind".
- Teks: "Some clients remain unnamed. We publish the industry, the situation, the measured result, and the case study."
- Counter: "1 / 4". Kontrol: "Previous case study", "Next case study" (tidak diklik). Tautan: "See use cases". Setiap kartu ada tautan "READ FULL STORY" (tidak diklik).
- 1 — "LOGISTICS & TRANSPORT" — "Sealand Liquids: ISO Tank Fleet Visibility and Utilization" — "Fleet utilization rose from 37% to 53% year on year and gross profit per tank-day by 21%, after tank-level profit visibility and better scheduling decisions." (Screenshot menunjukkan gambar kartu: kontainer tangki ISO oranye di kapal di laut.)
- 2 — "RETAIL" — "Sales Data Reconciliation and Cloud Cost Assessment for an International Retail Group" — "$40,000 in potential monthly cloud savings identified in a six-week assessment, seven CRM systems reconciled into one governed model, and product data restructured for AI and analytics."
- 3 — "FINANCE" — "Secure Data Sharing for an International Payments Technology Company" — "More than 4 TB shared across three core tables in one business day, with no duplicate storage and no added reporting latency."
- 4 — "MANUFACTURING" — "Migrating a Manufacturing and Retail Data Warehouse from Oracle to ClickHouse" — "Query performance and out-of-memory failures resolved on 20 years of sales data, with stable ETL across production changes."
- Kartu 2–4 dicatat dari teks halaman; gambarnya tidak semua terlihat di screenshot karena carousel tidak dimajukan.

### How we work
- Eyebrow: "HOW WE WORK". Heading: "You can stop after the first stage. We designed it that way."
- Teks: "The first stage gives you a decision, whether or not you continue with us."
- Tab (tidak diklik; hanya yang pertama terpilih): "Fixed-price assessment" (terpilih), "Decision based on evidence", "The knowledge stays with you".
- Teks tab terpilih: "Fixed-price assessment" — "We start with a fixed-price assessment focused on one costly problem. After that, you decide whether to continue."; "Decision based on evidence" — "If the findings do not justify further work, we stop rather than recommend work the evidence does not support."; "The knowledge stays with you" — "Code, documentation, and knowledge stay with your team. When the scope includes implementation, the work is delivered and documented by us." (Heading/teks panel dua tab yang tidak terpilih dari teks halaman; panelnya tidak dibuka.)
- Grafik di kanan section menampilkan panel gelap "Stop" + simbol pause; tidak ada animasi yang terkonfirmasi.

### Cost of bad data
- Heading: "The cost of bad data rarely appears on the balance sheet".
- Teks: "It appears elsewhere in the business:"
- "Wasted hours." — "Engineering time spent maintaining pipelines, reconciling reports, and fixing recurring failures."
- "Unexplained infrastructure costs." — "Cloud resources and platform contracts that cannot be clearly connected to workloads, owners, or business value."
- "Customer impact." — "Delayed or incorrect information that slows resolution and damages customer retention."
- Heading: "Why does it matter? At a 3% net margin, operational waste equal to 1% of revenue can reduce annual profit by roughly one third".
- Teks: "At a 3% net margin, operational waste equal to 1% of revenue can reduce annual profit by roughly one third."
- Teks lanjutan: "Our work starts by exposing that hidden invoice. Because the most expensive decision is the one nobody sees."
- Tautan/tombol: "Book a 30-minute call".

### Industries
- Eyebrow: "INDUSTRIES". Heading: "Where data, operations, and regulation meet".
- Tab (tidak diklik; hanya yang pertama terpilih): "Energy and EV" (terpilih), "Manufacturing", "Finance", "Retail and e-commerce", "Logistics and transport".
- Panel terpilih "Energy and EV": heading "For utilities, suppliers and charge point operators." Tautan: "Learn more". Empat panel industri lain TIDAK dibuka — heading dan teksnya tidak terverifikasi.

### Closing CTA + newsletter
- Heading: "Start with one costly problem."
- Teks: "We measure its cost and define the scope through a fixed-price assessment, then recommend what, if anything, to build."
- Tautan/tombol: "Book a 30-minute call" dan "Case studies".
- Heading newsletter: "Our perspective, straight to your inbox". TIDAK ADA field input, placeholder, atau tombol subscribe yang terlihat — area di bawah heading ini berada di belakang dialog cookie di screenshot.

## §8. FOOTER (hijau gelap; strip bawah di belakang dialog cookie, dicatat dari teks halaman)

- Pernyataan besar: "Cairn Provisions 54 IS A BOUTIQUE DATA ENGINEERING COMPANY. WE START BY MEASURING THE COST OF ONE PROBLEM, THEN RECOMMEND WHAT, IF ANYTHING, TO DO NEXT."
- Copyright: "© 2026 Cairn Provisions 54 P.S.A. ALL RIGHTS RESERVED."
- Baris legal: "Cairn Provisions 54 PROSTA SPÓŁKA AKCYJNA, AL. POWSTANIA WARSZAWSKIEGO 15, 31-539 KRAKÓW, POLAND · DISTRICT COURT FOR KRAKÓW-ŚRÓDMIEŚCIE IN KRAKÓW, 11TH COMMERCIAL DIVISION OF THE NATIONAL COURT REGISTER · KRS 0001141562 · NIP (TAX ID) 6751806936 · SHARE CAPITAL: PLN 153 250.00 PLN"
- Kolom footer: "Services" — "Data modeling & lineage", "Performance & cost optimization", "Real-time monitoring & anomaly detection", "Data platform migration & reconciliation", "AI data preparation & observability"; "Industries" — "Energy and EV", "Manufacturing", "Finance", "Retail and e-commerce", "Logistics and transport"; "Company" — "About", "How we work", "Technologies", "Blog", "Contact", "Case studies" (dengan "Case studies" juga tercantum sebagai heading kolom terpisah di teks halaman).
- Strip bawah (teks halaman saja; tidak terlihat di screenshot karena dialog cookie): "hello@cairnprovisions54.example", "LinkedIn", "X", "Facebook", "PRIVACY POLICY", "COOKIE SETTINGS", "CERTIFICATIONS AND PARTNERSHIPS", "CERTIFICATIONS". TIDAK ADA nomor telepon di footer. TIDAK ADA alamat selain baris legal di atas.
- Gambar logotype Cairn Provisions 54 besar muncul di footer (teks halaman: "Cairn Provisions 54 company logotype").

## §9. ABOUT (/about)

- Title: "About Cairn Provisions 54 | data engineering company". URL tetap https://cairnprovisions54.example Tanpa redirect.
- Hero (hijau gelap, blok 3D hijau/krem di kanan, gaya sama seperti hero homepage): headline "Business decisions first. Data platforms second." Subheadline: "Most companies collect more data than they can act on. We bring the business decision and the technology behind it into the same conversation. We quantify the business impact of the problem before we recommend what to build." Tombol: "Meet the founders".
- Baris di teks halaman: "A recent retail assessment identified an estimated $40,000 in monthly savings within six weeks, primarily through analysis of idle warehouse space and overlapping cloud pipelines."
- Section dalam urutan teks halaman: hero; "FOUNDERS" — "Two founders. Both sides of the problem." — "One of us has used data to run companies. The other builds the platforms that make data usable. Together, we bring the business and technology sides of a data problem into the same conversation."; "HOW WE DELIVER" — "Clear commitments. Reliable delivery." — "We agree the intended outcome, scope, responsibilities, and timeline for each stage before we start. We deliver against them and tell you early when something needs to change." dan "We do not promise what we cannot control. We make realistic commitments, keep our word, and take responsibility for what we deliver." dan "Accountability means owning the delivery, not promising outcomes beyond our control." Tautan: "See how an engagement runs"; "THE RULES" — "Open by default. Knowledge stays with you." — "An open method, clear economics, a fixed-price assessment, and a clear stopping condition. Code, documentation and knowledge are yours from day one. We do not build black boxes that only we can maintain." dan "We believe good consulting should leave the client stronger than when it started." dan "The full list of seven rules, together with what we need from you, sits on the engagement page." Tautan: "See the rules of engagement"; "CERTIFICATIONS & PARTNERSHIPS" — "Technology we know. Partnerships we stand behind." — "Our partnerships reflect the technologies we use in real projects, not logos we collect." dan "Credibility should be earned, not claimed. Every partnership, certification, and security milestone reflects where we actually are today." Sub-section: "Technology Partners" (tiga entri hanya tampil sebagai "Partner" di teks halaman — nama/logo mitra tidak terbaca), "Certifications" — "Snowflake Data Superhero 2025 — Bartłomiej Staszkiewicz", "Datadog Fundamentals, 2025 — Bartłomiej Staszkiewicz", "Security" — "ISO 27001 readiness", "Gap analysis completed", "Implementation in progress", "Audit planned for Q1 2027"; "Cairn Provisions 54 AT A GLANCE" — "Lean by design." — "No unnecessary management layers. No consulting overhead. No paying for people who do not need to be on the project. We build the team around the problem and put the right expertise where it creates value." — "Founded: December 2024", "Based: Kraków, Poland", "Reach: Poland · Europe, United States · MENA"; "Frequently asked questions" (lihat di bawah); closing CTA — "Start with one costly problem." — "Bring us one problem. We will define its cost and scope through a fixed-price assessment, then recommend what, if anything, to build. No large transformation program required." Tombol: "Book a 30-minute call"; newsletter "Our perspective, straight to your inbox"; footer (sama seperti homepage).
- Founders: "Grzegorz Hinc — CO-FOUNDER, BUSINESS & STRATEGY — Over twenty years in business, running companies and making decisions based on data." Tautan: "Learn more". "Bartłomiej Staszkiewicz — CO-FOUNDER, TECHNOLOGY & ARCHITECTURE — Ten years in data engineering and a graduate of AGH University of Kraków." Tautan: "Learn more". Foto founder tidak dideskripsikan di teks halaman dan tidak diverifikasi terpisah.
- Pertanyaan FAQ (accordion tidak diklik, hanya jawaban pertama terlihat di teks halaman): "How large is Cairn Provisions 54?" — "Cairn Provisions 54 is a boutique data engineering company led by two founders, supported by a core engineering team and specialists selected for each project."; "How do you handle larger projects?"; "What technologies do you work with?"; "What certifications and partnerships do you have?"; "Where is Cairn Provisions 54 based?" (jawaban empat terakhir tidak terlihat).
- TIDAK ADA harga di /about. Statistik: penghematan bulanan $40,000 (retail assessment), lebih dari dua puluh tahun (Grzegorz Hinc), sepuluh tahun data engineering (Bartłomiej Staszkiewicz), didirikan Desember 2024, audit ISO 27001 direncanakan Q1 2027.
- Halaman /about TIDAK discroll (hanya atas + teks halaman penuh yang diamati), jadi layout visual section bawahnya tidak terverifikasi di screenshot.

## §10. BLOG (/blog)

- Title: "Blog | Cairn Provisions 54". URL tetap https://cairnprovisions54.example Tanpa redirect. Header putih.
- Eyebrow: "PLATFORM ENGINEERING INSIGHTS". Headline: "Data Engineering Insights & Perspectives".
- Artikel featured: kategori "TECHNICAL", judul "Snowflake FinOps: How Do You Reduce Snowflake Costs Without Slowing the Business Down?", ringkasan "Snowflake FinOps starts with a simple fact: most Snowflake overspend comes from warehouses running with no one using them, compute sized for jobs that no longer exist and costs nobody owns. A Snowflake health check finds them in weeks, without new tools." Tautan: "READ FULL STORY". Gambar featured: latar gelap, snowflake, dan teks "Know where every credit goes".
- Tab filter (tidak diklik): "ALL", "MANUFACTURING", "ENERGY & EV", "LOGISTICS & TRANSPORT", "FINANCE", "RETAIL", "TECHNICAL".
- Artikel di bawah featured (9 total termasuk featured yang diulang sebagai item pertama list), masing-masing tautan "READ FULL STORY" (tidak diklik):
  1. "TECHNICAL" — "Snowflake FinOps: How Do You Reduce Snowflake Costs Without Slowing the Business Down?" (ringkasan sama seperti di atas).
  2. "FINANCE" — "Fraud Detection & Risk Management: Connecting Real-Time Decisions with the Bigger Picture" — "Explore how ClickHouse and Snowflake can support faster fraud decisions, historical risk analysis, and measurable improvements in financial services."
  3. "ENERGY & EV" — "From SCADA to Asset-Level Profitability" — "How energy companies connect SCADA, maintenance, metering and financial data to measure asset-level losses and improve operational decisions."
  4. "TECHNICAL" — "Snowflake, Databricks or ClickHouse? Price the workload before you pick the engine" — "The platform is rarely the mistake. The mistake is choosing it before anyone has written down how the workload behaves: how many people query at once, how fast they need an answer, and how many hours a day nothing runs at all. Those three numbers determine the bill for every engine below, and you can measure them in a week."
  5. "ENERGY & EV" — "A Common Language for the Grid Is Only the Beginning" — "OpenGrid promises validated, model-ready datasets for grid planning. Five questions, and one test, show whether your own data would pass."
  6. "ENERGY & EV" — "Poland's Energy Data Hub Goes Fully Live on 19 October. What Will It Show About Your Data?" — "On 19 October, the last Polish market participants moved to CSIRE. From then on, your metering and contract data is compared daily with everyone else's."
  7. "TECHNICAL" — "Extreme Observability in Agentic Systems: Answering ‘Why Did the AI Say That?’" — "How we use Langfuse with FastAPI AI engines and a Next.js platform to show what an agent reasoned, who asked what, and which approved prompt it used."
  8. "FINANCE" — "OKI Starts on 1 January. Will Your Numbers Match the Tax Office's?" — "Starting in 2027, Polish fund managers will be required to value OKI assets on a daily basis and submit the average values to the tax office. The difficult aspect is not the product but the data."
  9. "FINANCE" — "You Moved the Data to the Cloud. Who Owns the Numbers Now?" — "Cloud migration moves more than data. It also moves unresolved definitions, ownership questions, and reconciliation logic, often turning them into recurring cloud costs."
- Pagination di bawah list: "1", "2" (tidak diklik).
- TIDAK ADA tanggal publikasi dan TIDAK ADA nama author untuk artikel mana pun di screenshot atau teks halaman.
- Section penutup: "Start with one costly problem." — "We measure its cost and define the scope through a fixed-price assessment, then recommend what, if anything, to build." Tombol: "Book a 30-minute call". Lalu "Case studies", newsletter "Our perspective, straight to your inbox", dan footer yang sama seperti homepage.
- TIDAK ADA harga di /blog. Halaman /blog TIDAK discroll, jadi artikel di bawah layar pertama dicatat dari teks halaman, bukan dari screenshot.

## §11. CONTACT (/contact)

- Title: "Contact Cairn Provisions 54". URL tetap https://cairnprovisions54.example Tanpa redirect. Header putih.
- Eyebrow: "CONTACT US". Heading: "Get in touch".
- Teks intro: "For a fast response, give us a call or fill out and submit our simple quote form. We want to work with you to understand your project requirements and prepare a comprehensive proposal for your review."
- Form (tidak diisi/dikirim): sisi kanan, heading "Send a quick note and we'll get back to you within 1 business day." Field dan placeholder: "Your name" — placeholder "Jane Down"; "E-mail" — placeholder "hello@cairnprovisions54.example"; "Phone number" — pemilih bendera Amerika Serikat dan "+1"; "Company" — placeholder "Your company"; "Message" — placeholder "Your message". Di bawah form: "protected by reCAPTCHA", checkbox "I accept the Privacy Policy and agree to be contacted by the Cairn Provisions 54 team.", dan tombol gelap "Send message" dengan kotak panah.
- Kontak langsung: "Prefer to reach out directly?" — "hello@cairnprovisions54.example" (teks hijau). TIDAK ADA nomor telepon di halaman kontak di screenshot atau teks halaman.
- "FOUNDERS" — "Founders are directly accessible": "Grzegorz Hinc — CO-FOUNDER, BUSINESS & STRATEGY — Technical face of the boutique. Talks, LinkedIn presence, and hands-on architecture for high-throughput data platforms." — "hello@cairnprovisions54.example", "Grzegorz Hinc" (label LinkedIn di teks halaman). "Bartłomiej Staszkiewicz — CO-FOUNDER, TECHNOLOGY & ARCHITECTURE — Ten years in data engineering and a graduate of AGH University of Kraków." — "hello@cairnprovisions54.example", "Bartłomiej Staszkiewicz".
- FAQ: "Frequently asked questions" dengan lima pertanyaan yang sama seperti /about — "How large is Cairn Provisions 54?" (jawaban: "Cairn Provisions 54 is led by two founders, supported by a core engineering team and specialists selected for each project."), "How do you handle larger projects?", "What technologies do you work with?", "What certifications and partnerships do you have?", "Where is Cairn Provisions 54 based?" (accordion tidak diklik; jawaban empat terakhir tidak terlihat).
- Lalu newsletter "Our perspective, straight to your inbox" dan footer yang sama seperti homepage.
- TIDAK ADA harga di /contact. Halaman /contact TIDAK discroll, jadi section bawahnya dicatat dari teks halaman, bukan dari screenshot.

## §12. HALAMAN 404 BERSAMA (/pricing + /careers)

- TIDAK memuat halaman pricing dan TIDAK redirect: URL tetap https://cairnprovisions54.example dan judul tab browser "Not Found".
- Halaman: latar abu-abu muda, ikon dokumen/tanda seru gelap, heading "Page Not Found", teks "The page you are looking for doesn't exist or has been moved" (terbungkus dua baris di screenshot), dan tombol gelap "Go Home" (tidak diklik).
- TIDAK ADA header, TIDAK ADA pricing, TIDAK ADA harga, TIDAK ADA footer yang terlihat. Dialog cookie hadir seperti dijelaskan di §5.
- Pesan 404 persis: "Page Not Found" / "The page you are looking for doesn't exist or has been moved".
- /careers identik tampilannya dengan /pricing.

## §13. KOMPONEN & INTERAKSI

- Dialog cookie: banner fixed bawah, tampil di semua halaman; tombol "Allow all" / "Allow selection" / "Deny" tidak diklik saat observasi.
- Carousel case studies: hanya item 1 yang terlihat terpilih; kontrol Previous/Next tidak diklik.
- Tab (buyer pains, how we work, industries, filter blog): hanya panel/tab pertama yang terlihat; sisanya tidak dibuka.
- FAQ accordion: hanya jawaban pertanyaan pertama yang terlihat.
- Form kontak: tidak diisi/dikirim; reCAPTCHA tercantum.
- TIDAK ADA loader. TIDAK ADA gerakan/animasi yang terkonfirmasi dari screenshot.

## §14. RESPONSIF

- Hanya viewport desktop 1919×998 yang diamati. Perilaku tablet/mobile TIDAK terverifikasi.

## §15. YANG TIDAK ADA

- TIDAK ADA halaman pricing (404), TIDAK ADA halaman careers (404), TIDAK ADA loader, TIDAK ADA harga kecuali angka $40,000, TIDAK ADA nomor telepon di mana pun, TIDAK ADA header/nav di halaman 404.

## §16. YANG BELUM PASTI

- Isi dropdown menu (Services, Industries, About) — tidak dibuka.
- Heading/teks panel tab buyer pains 2–5, industri 2–5, "How we work" tab 2–3 — tidak dibuka.
- Gambar kartu carousel case studies 2–4 dan kontrol Previous/Next — tidak dimajukan.
- Jawaban FAQ selain pertanyaan pertama di /about dan /contact.
- Tab filter blog dan halaman 2; tanggal/author artikel blog.
- Tujuan tautan "Read more" / "READ FULL STORY" / "Learn more" / "See use cases" / "See how an engagement runs" / "See the rules of engagement".
- Tombol dialog cookie "Show details" dan persetujuan.
- Strip bawah footer (email kontak, tautan sosial, Privacy Policy, Cookie Settings, tautan Certifications) dan form newsletter — dicatat dari teks halaman saja, tidak terlihat secara visual karena dialog cookie; form newsletter itu sendiri tidak terverifikasi.
- Section bawah /about, /blog dan /contact — dicatat dari teks halaman; halaman-halaman itu tidak discroll.
- Animasi/gerakan dan durasi apa pun — tidak ada yang terkonfirmasi dari screenshot.
- Beberapa kalimat homepage terpotong di tampilan teks terstruktur; yang teks halaman penuhnya memberi kalimat lengkap dikutip di atas, yang tidak, dicatat terpotong.
- Nama mitra di "Technology Partners" /about hanya tampil sebagai "Partner" di teks halaman dan tidak terbaca.
- Apakah video dimaksudkan di hero ("Unable to play media." di teks halaman) — tidak terverifikasi dari screenshot.
### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Dialog cookie Cookiebot muncul di semua halaman | Load | Banner putih bawah menutupi ~210-230 px viewport, termasuk strip bawah footer | Tidak ditiming | Terverifikasi |
| 2 | Strip logo "Technology partners" bergeser horizontal | Scroll | Strip logo horizontal; tidak discroll saat observasi | Tidak terverifikasi | BELUM terverifikasi |
| 3 | Carousel case studies bergeser (Previous / Next) | Klik | Hanya item 1 terlihat; gambar item 2-4 tidak terverifikasi | Tidak terverifikasi | BELUM terverifikasi |
| 4 | Tab buyer pains berganti panel | Klik tab | Hanya panel "Late detection" terlihat; 4 panel lain tidak dibuka | Tidak terverifikasi | BELUM terverifikasi |
| 5 | Tab "How we work" berganti panel | Klik tab | Hanya panel pertama terlihat; 2 panel lain dari teks halaman | Tidak terverifikasi | BELUM terverifikasi |
| 6 | Tab industries berganti panel | Klik tab | Hanya panel "Energy and EV" terlihat; 4 panel lain tidak dibuka | Tidak terverifikasi | BELUM terverifikasi |
| 7 | Animasi reveal saat scroll | Scroll | Tidak ada gerakan yang terkonfirmasi dari screenshot | Tidak terverifikasi | BELUM terverifikasi |
| 8 | Loader / spinner saat load | Load | Tidak ada loader atau spinner | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 1 gerakan. Belum teramati: 6 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cairnprovisions54.example — dicek terminal 27 Nov 2026, homepage 176.886 byte, CSS 3 file, total 215.241 karakter (+ 10.322 karakter inline).
- Font: Suisse Intl (body + heading). File woff2: SuisseIntl-Regular.woff2, SuisseIntl-Medium.woff2 (CDN Webflow).
- Warna token: --green--950 #0a1f1a, --green--900 #0b3031, --green--875 #15362e, --green--600 #2f7a4d, --warm--75 #f5f3ee, --warm--50 #faf8f4, --sage--100 #dde1e0, aksen hijau #49d494.
- Prompt box / elemen utama: form kontak (tidak ada inline transition). Transisi umum 180ms/260ms/300ms/320ms cubic-bezier(.22,1,.36,1). Dropdown nav: hover delay 150ms (data-delay="150" di HTML).
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber (CSS/HTML) |
|---|---|---|---|
| Transisi umum (tombol, tautan, kartu) | 180ms / 260ms / 300ms | cubic-bezier(.22,1,.36,1) | webflow-main.min.css |
| Dropdown nav (hover delay) | 150ms | — | data-delay="150" di HTML |
| Spinner preloader (Swiper) | 1s linear infinite | linear | swiper-preloader-spin |
| Spin generik | 0.8s linear infinite | linear | spin |
| Animasi Lottie (approach) | 4s / 8,97s (durasi loop) | — | data-duration di HTML |
| Video hero | autoplay + muted + loop + playsInline terverifikasi | — | tag video id="hero" di HTML mentah |
- Layout & mobile: H1 .heading-85: 85px pada lebar 1440px ke atas / 55px lebar 991px ke bawah / 44px lebar 767px ke bawah / 40px lebar 479px ke bawah; nilai base (992-1439px) tertulis dua kali di file (55px dan 85px) — tidak dapat dipastikan tanpa render; breakpoint max-width 479/767/991px, min-width 1280/1440/1920px; prefers-reduced-motion ada (3 aturan); radius tersering 50% lalu 3px.
- Yang BELUM TERAMATI: durasi dialog cookie Cookiebot (style dimuat dari CDN Cookiebot, tidak ada di file yang terunduh); durasi geser carousel case studies (bukan slider Webflow — tidak ada data autoplay/delay di HTML); durasi ganti panel tab (buyer pains / how we work / industries); durasi reveal saat scroll (Webflow IX2, tidak ada durasi di CSS); durasi loader (tidak ada loader).
- Temuan penting: 1 tag video di HTML mentah — video hero id="hero" dengan autoplay + muted + loop + playsInline, data-src reverse2.mp4 (poster). Video hero autoplay TERVERIFIKASI, berbeda dari observasi browser yang mencatat "Unable to play media." dan hero tampak foto diam. Tidak ada baris §8A untuk video di tabel ini, jadi status §8A tidak diubah; perlu verifikasi ulang apakah video harus direplikasi.
