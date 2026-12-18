# SPESIFIKASI REPLIKA — Stackline Collective

- URL: https://stacklinecollective.example
- Jenis situs: Company profile / landing page SaaS — platform frontline performance (AI + manusia) untuk tim customer experience
- Tanggal observasi: 27 Nov 2026 (01:22–01:27 +03); homepage dibuka, di-reload sekali, dan di-scroll dari atas ke bawah section demi section; kelima path dibuka langsung di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Stackline Collective
- URL: https://stacklinecollective.example
- Jenis situs: Company profile / landing page SaaS — platform frontline performance untuk manusia dan AI
- Tanggal observasi: 27 Nov 2026 (01:22–01:27 +03), viewport desktop 1919×998
- Judul halaman: homepage "Stackline Collective"; /about "About — Stackline Collective"; /contact "Let's Talk — Stackline Collective"; /pricing, /blog dan /careers "Page Not Found — Stackline Collective"

## §2. PETA SITUS

Homepage + /about dan /contact yang termuat; /pricing, /blog dan /careers 404 dengan template yang identik.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| About | /about | Termuat |
| Contact | /contact | Termuat (screenshot akhir tab gagal diambil — konten dari load awal) |
| Pricing | /pricing | 404 ("Page not found.") |
| Blog | /blog | 404 (identik dengan /pricing) |
| Careers | /careers | 404 (identik dengan /pricing) |

- Dialog cookie ada di struktur halaman ("This website stores cookies on your computer…", dengan "Cookies settings", "Accept", "Decline") — tidak terlihat di screenshot homepage, terlihat sebagai kartu putih di tengah atas dengan tombol "Accept" kuning di tab /about, /blog, /pricing dan /careers; dibiarkan tidak disentuh.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar utama, header pill |
| Hitam | #111111 | Teks utama, wordmark footer raksasa |
| Kuning pucat | #F2E8A0 | Logo mark melingkar, tombol cookie "Accept" |
| Abu-abu muda | #F2F2F2 | Pill, kartu, placeholder logo trusted |
| Abu-abu teks | #666666 | Body/teks sekunder |
| Hitam foto | #1A1A1A | Latar hero full-bleed (panel berlabel di replika) |

## §4. TIPOGRAFI

- Heading serif besar dengan kata tunggal dalam italic ("better", "found.", "loop", "answered."); label uppercase sans-serif kecil dan teks pill; body/tautan sans-serif abu-abu yang lebih kecil; waktu kantor footer gaya monospaced kecil; wordmark footer serif sangat besar.
- Nama font dan kode hex persis tidak terverifikasi; hex adalah perkiraan visual.

## §5. LAYOUT UMUM

- Layout lebar dan lapang, terpusat, dengan header pill mengambang, hero lebar penuh besar, ruang putih besar, dan carousel horizontal untuk stories dan insights.
- Header sticky/floating: bar pill putih dengan logo mark melingkar kuning pucat di kiri, nav "Products", "In Practice", "Insights", "Customers", "Company" (semua dengan panah dropdown kecuali "Customers"), dan di kanan "Sign In" dan "Get a Demo" dalam tombol pill putih terpisah.

## §6. URUTAN SECTION PER HALAMAN

Homepage: header pill → hero (frame foto/video jalanan + pill frasa berputar + headline "Every customer experience, better than the last." + tombol "Get a Demo") → trusted-by ("Trusted by 200+ enterprise CX teams globally." + ~28 placeholder logo) → platform ("The frontline performance platform for humans and AI" + role pill + tab Perform/Analyze/Evolve) → success stories (carousel + kartu statistik) → event (Innovation Summit) → FAQ (6 pertanyaan) → insights (carousel 12 kartu) → roles and industries → final CTA ("Close the loop in frontline customer service delivery" + field email + "Submit") → footer (kolom + jam kantor + wordmark raksasa "Stackline Collective").
/about: hero foto (dua orang bekerja di laptop di samping tanaman monstera besar — panel berlabel di replika) + "Illuminating new possibilities in the world of work." + "Book a Demo" → "ABOUT US" + "Every conversation, better than the last" → didirikan 2017 → "What we care about" (4 item) → "Hear from our team." (carousel "7 / 15") → "Keep up with our news." (carousel "19 / 48") → penutup "Let's make every customer conversation better than the last." + "Get a Demo" → footer.
/contact: "Transform your frontline customer services." + 3 poin → Contact Form (field "Business email address" + tombol "Get a Demo" yang dinonaktifkan) → "Hear the success stories from professionals like you." + "View Customer Stories" + carousel success-stories → footer.
/pricing, /blog, /careers: halaman 404 identik — "404" + "Page not found." + "Sorry, the page you're looking for can't be found. It may have been moved, removed, or the address might be incorrect." + tombol "Home" dan "Get a Demo" + "Or explore these popular pages: Perform, Analyze, Evolve, Contact, Insights" + footer standar.

## §7. PER SECTION

- Hero: frame foto/video full-bleed — pemandangan jalanan: seorang wanita berjalan, mobil putih melintas di depan dengan motion blur, bangunan berbalut ivy di belakang (panel berlabel + animasi CSS ringan di replika, BUKAN tag video — tidak dapat ditentukan apakah video atau foto diam). Headline serif putih di tengah: "Every customer experience, better than the last." ("better" dalam italic). Di atasnya pill kecil yang menampilkan kata-kata berputar, dalam urutan halaman: "AI AGENTS READY", "GAPS CLOSED", "CALLS RESOLVED", "SKILLS HONED", "CONVERSATIONS COACHED". Satu tombol pill outline di tengah: "Get a Demo".
- Trusted-by: "Trusted by 200+ enterprise CX teams globally." Di bawahnya grid longgar berisi sekitar 28 placeholder logo kecil abu-abu berbentuk persegi panjang membulat — gambar dilaporkan pending dan tidak pernah di-decode dalam sesi ini, jadi tidak ada nama perusahaan yang terbaca atau terverifikasi; replika memakai 28 panel placeholder abu-abu tanpa nama perusahaan.
- Platform: heading "The frontline performance platform for humans and AI". Role pill di atasnya: "TECHNOLOGY LEADER", "CUSTOMER SERVICE LEADER", "SALES ENABLEMENT LEADER", "QUALITY ASSURANCE LEADER", "DEVELOPMENT LEADER". Tiga tab besar — "Perform", "Analyze", "Evolve" — tab aktif dalam serif italic hitam besar, yang lain abu-abu. Deskripsi singkat (diringkas): Perform — mempersiapkan orang untuk menyelesaikan setiap percakapan pelanggan pertama kali, setiap saat; Analyze — memahami setiap percakapan, melatih skill yang tepat dan membuktikan apa yang berubah; Evolve — "Automate high-volume conversations and workflows with AI agents you can trust, trained to the same standard of exellence as your people." [sic — ejaan asli]. Tombol: "Explore Perform", "Explore Analyze", "Explore Evolve". Area gambar besar di kiri section ini (916×916) tetap kosong/pending di setiap screenshot — replika memakai panel berlabel.
- Success stories: heading "Success stories from the customer experience teams." Tombol: "View Customer Stories". Carousel horizontal kartu abu-abu muda, masing-masing dengan tautan "Learn more". Nama orang + industri + pertanyaan/kutipan: Clara Hale (Business & Consumer Services) — "I love to see the confidence level of our new hires."; Elian Wrenn (Travel & Hospitality) — "What impact has Stackline Collective made?"; Rowan Hart (Telecommunications) — "How do you prepare people for conversations they've never had before?"; Tessa Fern (Financial Services) — "Why does investing in human performance matter?"; Jules Harlow — "Why is Stackline Collective the right choice?"; Silas Bram (Healthcare & Insurance) — "Why do you consider Stackline Collective an innovative company?"; Kai Lund (Healthcare & Insurance) — "How has working with Stackline Collective been?"; Mira Holt (BPO Services) — "In what ways does Stackline Collective strengthen your brand experience?". Kartu statistik di carousel yang sama: "100% Routine calls handled by Evolve" (Joel Fane, Vice President, Revenue & Technology, Travel & Hospitality); "60+ sec Reduction in average handling time." (Sadie Lorn, Instructional Designer); "$3M Savings" (Business & Consumer Services — LawnCrest mengurangi waktu onboarding 50%, menghemat lebih dari $3M); "32% decreased employee attrition" (Financial Services). Foto kartu tetap kosong/pending di screenshot — panel berlabel di replika.
- Event: label "EVENT", heading "Join our much anticipated Innovation Summit." Tombol: "View Event". Teks pendukung (diringkas): Summit 2027 mengeksplorasi customer experience, agentic learning dan desain AI agent, diselenggarakan di Harbor Reserve Hotel di Lakeview, FL. Gambar latar full-bleed tetap kosong/pending di screenshot — panel berlabel di replika.
- FAQ: heading "Your questions answered." Enam pertanyaan, masing-masing dengan tombol "+": "Who uses Stackline Collective?"; "What are Stackline Collective's security certifications?"; "Do we have to buy all three products?"; "How long until we see results?"; "How is this different from what we already have?"; "What does Stackline Collective do?". Jawaban (diringkas, bukan dikutip penuh): ditujukan untuk pemimpin training, quality/compliance, service, sales enablement dan teknologi; SOC 2, dengan dukungan PCI, HIPAA dan GDPR, transkrip di-redact dan akses berbasis peran; tidak — setiap produk berdiri sendiri, sebagian besar mulai dengan Perform; sebagian besar pelanggan melihat pergerakan terukur dalam satu kuartal; Stackline Collective memegang satu definisi skill bersama di training, QA dan pengukuran; dan ia adalah "the frontline performance platform for humans and AI", dengan latihan sebelum percakapan live, evaluasi terhadap standar pelanggan sendiri, dan AI agent yang dibangun/diukur sama seperti manusia.
- Insights: heading "Discover our insights." Tombol: "View Insights" dan panah previous/next. Carousel 12 kartu berbeda (berulang dalam loop), masing-masing dengan label kategori: "2027 Stackline Collective Innovation Summit" (Events); "Starting With the End: Why Stackline Collective Rebranded" (Announcements); "How to Evaluate AI Simulation Training for Financial Services" (Guides & Reports); "How to Evaluate AI Simulation Training Software for Healthcare" (Guides & Reports); "A World Where Humans + AI Work as One" (Guides & Reports); "The Visibility Gap: Why Front-Line Supervisors Need More Than a Scoreboard" (Articles); "Stackline Collective Ranks No. 238 on the 2026 Meridian Technology Fast 500™, Marking Three Consecutive Years of Recognition" (Announcements); "Full Circle: An Executive Dinner for Learning Leaders" (Events); "How to evaluate AI agents for regulated contact centers: a buyer's guide" (Articles); "Stackline Collective Joins SkillsForward 2030 to Help Upskill 100,000 Banking and Fintech Professionals in GenAI Disciplines" (Announcements); "The 4 learning principles that build lasting frontline skills" (Articles); "Stackline Collective Unveils New Vision Built on One Simple Question for Human and AI Customer Service: Did the Problem Get Solved?" (Announcements). Gambar kartu tetap kosong/pending di screenshot — panel berlabel di replika.
- Roles and industries: heading "Explore Roles and Industries." Roles: "DEVELOPMENT LEADER", "QUALITY ASSURANCE LEADER", "SALES ENABLEMENT LEADER", "CUSTOMER SERVICE LEADER", "TECHNOLOGY LEADER". Industries: "FINANCIAL SERVICES", "BPO SERVICES", "BUSINESS & CONSUMER SERVICES", "HEALTHCARE & INSURANCE", "TELECOMMUNICATIONS", "TRAVEL & HOSPITALITY".
- Final CTA dan footer: area putih yang sebagian besar kosong dengan tombol "Get a Demo" samar, lalu heading "Close the loop in frontline customer service delivery" dengan field "Email address" dan tombol "Submit" (tidak diisi atau dikirim). Waktu kantor ditampilkan pada 22:24 UTC: "PALO ALTO, USA 02:24 PM", "DENVER, USA 03:24 PM", "GURUGRAM, IN 03:54 AM", "MONTEVIDEO, UY 07:24 PM". Kolom footer: Products — Perform, Analyze, Evolve; Resources — Insights, Customers, Events, Summit; Company — About, Glossary, Contact, Privacy & Terms; Socials — YouTube, LinkedIn. Wordmark serif hitam raksasa "Stackline Collective" memenuhi bagian paling bawah, terpotong tepi viewport.
- /about: foto hero dua orang bekerja di laptop di samping tanaman monstera besar (panel berlabel di replika), heading "Illuminating new possibilities in the world of work.", tombol "Book a Demo". Di bawah: "ABOUT US", heading "Every conversation, better than the last", teks (diringkas): didirikan 2017, mengklaim pengalaman coaching frontline terbanyak dibanding perusahaan mana pun di dunia, untuk brand large enterprise, dengan pengakuan dari Northgate Research, Halden Learning Group, ReviewGrid dan Meridian; "Trusted by 200+ enterprise CX leaders globally."; "What we care about" dengan empat item "THE RETURN ON UPSKILLING", "EVERY CLIENT'S SUCCESS", "ALIGNED INTERESTS", "RESPONSIBLE AI"; carousel "Hear from our team." (ditampilkan sebagai "7 / 15", dengan Mara Joss, Yash Kerr dan Pavel Brook terlihat di data halaman); carousel insights "Keep up with our news." ("19 / 48"); heading penutup "Let's make every customer conversation better than the last." dan "Get a Demo", lalu footer standar.
- /contact: heading "Transform your frontline customer services.", teks (diringkas) bergabung dengan 200+ klien CX enterprise, dengan tiga poin "Confident frontline", "Definitive results", "Holistic product suite". "Contact Form" dengan field "Business email address" dan tombol "Get a Demo" yang dinonaktifkan (tidak diisi atau dikirim), diikuti "Hear the success stories from professionals like you.", "View Customer Stories" dan carousel success-stories yang sama, lalu footer standar.
- Harga: TIDAK ADA daftar harga, harga langganan atau harga mata uang di mana pun; tidak ada halaman pricing (404). Satu-satunya angka uang adalah "$3M" — "$3M Savings" untuk LawnCrest, dideskripsikan menghemat lebih dari $3M dan mengurangi waktu onboarding 50% — diulang di carousel homepage dan di /contact. Angka "$3M" adalah angka hasil klien, BUKAN harga — jangan tampilkan sebagai harga. Angka lain bukan uang: "100%", "60+ sec", "32%", "50%", "200+", "100,000" profesional, dan "No. 238" (Meridian Technology Fast 500).

## §8. KOMPONEN & INTERAKSI

- Pill hero berganti di antara lima frasa (AI AGENTS READY → GAPS CLOSED → CALLS RESOLVED → SKILLS HONED → CONVERSATIONS COACHED); durasi pergantian tidak ditiming.
- Tab platform berubah dari Perform ke Analyze ke Evolve saat halaman di-scroll; tombol "Explore Perform" / "Explore Analyze" / "Explore Evolve" tidak diklik.
- Carousel success-stories dan insights mengulang kartunya dalam loop; kontrol previous/next tidak digunakan; autoplay tidak ditiming.
- FAQ accordion dengan tombol "+" — tidak diklik untuk dibuka; jawaban dibaca dari data halaman.
- Fading/blanking yang dipicu scroll: banyak gambar dilaporkan pending dan tetap kosong sementara teks tampil.
- Load pertama homepage maupun reload awalnya menampilkan viewport putih kosong sepenuhnya sebelum hero tampil; apakah itu loader atau rendering lambat tidak dapat ditentukan.
- Dialog cookie: ada di struktur halaman; terlihat sebagai kartu putih di tengah atas dengan tombol "Accept" kuning di tab /about, /blog, /pricing dan /careers; dibiarkan tidak disentuh.
- Referensi "Verifying…" / Cloudflare muncul di struktur halaman di bawah homepage dan halaman kontak.
- Tidak ada video autoplay yang terlihat bermain; hero bisa jadi video atau foto diam — tidak dapat ditentukan dari screenshot diam.
- Tidak ada loader atau teks spinner yang terlihat.

## §9. ALUR

- Tidak ada form yang diisi atau dikirim (form email footer, form kontak). Tidak ada alur lain.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Tampilan mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada daftar harga, harga langganan atau harga mata uang di build (angka "$3M" adalah hasil klien, bukan harga).
- Tidak ada halaman /pricing, /blog atau /careers yang termuat (ketiganya 404).
- Tidak ada logo trusted-by yang teridentifikasi (gambar tidak pernah ter-decode).
- Tidak ada video autoplay yang terlihat bermain di build.
- Tidak ada alur sign-in, pembelian, form terkirim atau checkout di halaman ini.

## §12. YANG BELUM PASTI

- Apakah hero itu video atau foto diam, perilaku loader yang tepat, dan timing animasi apa pun tidak terverifikasi.
- Tidak ada tautan atau tombol yang diklik, jadi tidak ada tujuan navigasi yang terverifikasi di luar lima URL yang dibuka langsung: dropdown header (Products, In Practice, Insights, Company) tidak dibuka; "Sign In", "Get a Demo", "Book a Demo", "View Event", "View Insights", "View Customer Stories", setiap "Learn more", dan semua tautan footer tidak diklik.
- Accordion FAQ tidak diklik untuk dibuka — jawabannya dibaca dari data halaman.
- Logo trusted-by tidak diidentifikasi, karena tidak pernah tampil terbaca.
- Screenshot akhir tab kontak tidak dapat diambil (error baca berulang); konten /contact di atas berasal dari load awal.
- Durasi loader dan semua durasi gerakan tidak ditiming.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Pill hero berganti 5 frasa | Page load | Pill berganti AI AGENTS READY → GAPS CLOSED → CALLS RESOLVED → SKILLS HONED → CONVERSATIONS COACHED — di replika rotasi dengan JS | tidak tercatat | V |
| 2 | Tab platform Perform/Analyze/Evolve berubah saat scroll | Scroll | Tab aktif berubah dari Perform ke Analyze ke Evolve saat halaman di-scroll — di replika tab berubah saat scroll dan bisa diklik | tidak tercatat | V |
| 3 | Carousel success-stories mengulang kartu dalam loop | Page load | Kartu carousel berulang dalam loop — di replika carousel bisa digeser dengan panah | tidak tercatat | V |
| 4 | Carousel insights mengulang kartu dalam loop | Page load | 12 kartu berulang dalam loop — di replika carousel bisa digeser dengan panah | tidak tercatat | V |
| 5 | Fading/blanking yang dipicu scroll | Scroll | Banyak gambar dilaporkan pending dan tetap kosong sementara teks tampil — di replika panel berlabel tampil dengan reveal saat scroll | tidak tercatat | V |
| 6 | Dialog cookie terlihat di tab sub-halaman | Page load | Kartu putih di tengah atas dengan tombol 'Accept' kuning terlihat di tab /about, /blog, /pricing dan /careers — di replika dialog ditampilkan di halaman sub, dibiarkan tidak disentuh | tidak tercatat | V |
| 7 | Viewport putih kosong sebelum hero tampil | Page load | Load pertama maupun reload awalnya menampilkan viewport putih kosong sebelum hero tampil — apakah loader atau rendering lambat tidak dapat ditentukan | tidak tercatat | B |
| 8 | Hero: video atau foto diam | Page load | Frame hero menampilkan mobil motion-blur; tidak dapat ditentukan apakah video autoplay atau foto diam dari screenshot diam | video hero terverifikasi di HTML mentah (loop+muted+playsinline; autoplay tidak ada di markup — diputar via JS), durasi klip tidak tercatat | B |
| 9 | Accordion FAQ dibuka (+) | Klik | Accordion tidak diklik untuk dibuka — jawaban dibaca dari data halaman | 600ms cubic-bezier(0.625, 0.05, 0, 1) (.accordion-css__item-bottom, grid-template-rows) | B |
| 10 | Kontrol previous/next carousel | Klik | Kontrol tidak digunakan saat observasi | tidak tercatat | B |
| 11 | Logo trusted-by ter-decode | Page load | Sekitar 28 logo tetap samar/kosong — tidak ada nama perusahaan yang terbaca | tidak tercatat | B |
| 12 | Jam kantor footer live | Page load | Waktu kantor ditampilkan (22:24 UTC); apakah jam berjalan live tidak terverifikasi | tidak tercatat | B |
| 13 | Timing autoplay carousel | Page load | Autoplay carousel tidak ditiming | tidak tercatat | B |
| 14 | Teks loader / spinner | Page load | TIDAK ADA loader atau teks spinner yang terlihat | tidak tercatat | X |
| 15 | Video autoplay di hero (terkonfirmasi bermain) | Page load | TIDAK ADA video yang terlihat bermain saat observasi | video hero terverifikasi di HTML mentah (loop+muted+playsinline; autoplay tidak ada di markup — diputar via JS), durasi klip tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 7 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.
