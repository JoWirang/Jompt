# Laporan Beda — kinetixopsnorth.example (spesifikasi vs build)

- **URL:** https://kinetixopsnorth.example → https://kinetixopsnorth.example
- **Tanggal:** 26 Nov 2026
- **Sumber:** replika-nooks-ai-spesifikasi.md (ditulis dari laporan inspeksi batch-20) vs index.html (build 1:1, satu file mandiri)
- **Catatan:** spek ditulis langsung dari laporan inspeksi batch-20; tidak ada karangan yang perlu diperbaiki dari draf sebelumnya.

## 1. Yang sama persis (verbatim di spek dan di build)

- Header pill hitam sticky: logo "KinetixOps North"; menu "Platform" (chevron dropdown), "Resources" (chevron dropdown), "Research", "Careers", "Pricing"; tombol pill putih "SIGN IN" + pill pink terang "BOOK A DEMO".
- Hero: badge "G2 4.8" + lima bintang + "1,700+ REVIEWS"; headline "Revenue infrastructure for reps and agents"; sub-teks terpotong "Put revenue agents to work across every motion. Every lead worked, every deal moved, every account c…" (tidak dilengkapi); tombol "START A DEMO" + "BOOK A DEMO"; foto wanita tersenyum berambut hitam pendek memakai jaket hoodie beige, latar cokelat hangat; ticker "KinetixOps North secures $500M and introduces Node" (berulang).
- Kontradiksi jumlah review dicatat kedua sisi di spek ("1,700+ REVIEWS" vs "Rated 4.8 out of 5 from more than 1,500 reviews"); build menampilkan badge "1,700+ REVIEWS" seperti di hero.
- Logos: "TRUSTED BY THE BEST GTM TEAMS" + 24 logo pelanggan lengkap (Cognition, Notion, Vercel, HubSpot, Intercom, Deel, Greenhouse, Cursor, Seismic, Demandbase, Drata, Spring Health, Replit, Rippling, CyberArk, Akamai, Mimecast, Vanta, ClickUp, Airtable, Clay, GitLab, Pendo, Toast).
- Workflows: "Revenue agents that work every workflow" + "1/5"; 5 kartu bernomor lengkap dengan judul, sub-judul, teks, dan stat (01 "20% faster speed to lead", 02 "3x more meetings", 03 "10hrs saved per rep per week", 04 "50% faster ramp"); kartu 05 "AGENTS THAT DELIVER" TANPA stat terpisah — tidak dikarang; tiap kartu link "READ MORE"; kartu aktif gelap/hitam, yang lain pucat/putih.
- Outcomes: "Agents that deliver. Numbers that prove it." ("prove it." pink); kartu pucat "Customers rate KinetixOps North the leader in AI-powered selling" + badge G2; kartu foto wanita pirang tersenyum latar cokelat; kartu logo "Seismic"; 6 statistik ("up 22% Team quotas" + teks awal "Our customers see up to 22% higher team quota attainment, turning more reps into consistent performers.", "up 50% Book sizes", "up 25% Average ACV increase", "30%" tanpa label karangan, "120% Low-performer attainment", "40% Faster ramp time").
- Testimoni "KIND WORDS": 3 orang lengkap dengan peran dan stat (Victoria Loewenstern "+31% MEETINGS", Jacob Fernow "100% REPS AT QUOTA", Emma Culver "30% FASTER RAMP"); ketiga kutipan tetap terpotong seperti di laporan.
- Research (homepage): kartu hitam membulat dengan grid titik pink; "KinetixOps North Research"; teks terpotong tidak dilengkapi; "1/4"; 4 foto peneliti (berbaju pink, hijau gelap, berjaket biru, berbaju putih); link "Discover KinetixOps North Research".
- Technology: "Technology that powers the agents" + teks terpotong; 3 kartu loop (Execution, Context, Learning) dengan teks lengkap masing-masing.
- CTA: "Ready to put revenue agents to work?" + tombol "BOOK A DEMO" / "START A DEMO".
- Footer hitam: wordmark "KinetixOps North" pink raksasa; "Revenue agents that actually work."; kolom PRODUCTS (AI Sequencing, AI Dialer, Signals and Intelligence, AI Coaching), RESOURCES (Blog, Customer Stories, Guides and Resources, Events, Partner Program), COMPANY (Wall of Love, Pricing, Careers, About, Sign in), Legal (TERMS OF SERVICE, PRIVACY POLICY, COOKIE POLICY, TRUST CENTER, RESPONSIBLE DISCLOSURE); "© KinetixOps North AI 2026" + "SITE BY OFF+BRAND".
- Halaman Research (view terpisah): header transparan di atas latar hitam + grid pink menyala; "KinetixOps North Research" (pink) / "On the frontier of what revenue agents can do." (putih); teks kanan "Engineering and research that pushes revenue infrastructure further, faster, with competitive results."; "The companies redefining software are redefining revenue with KinetixOps North." + 24 logo yang sama; "THE LATEST FROM THE LAB" ("Teaching AI to understand the way people think" / "SEP 14, 2026"; "Building an agent swarm for engineering" / "Narahari Bharadwaj"; link disabled "Read Sales agents that actually work"); "The hard problems behind agents that actually work"; "WHAT WE'RE EXPLORING" (paragraf terpotong + 4 topik riset lengkap + kontrol "Previous research topic", "Next research topic", "Go to slide 1 of 4" … "Go to slide 4 of 4"); "UPDATES AND INSIGHTS" ("How we're challenging what's possible with revenue agents" + 4 artikel Sep 2026 lengkap dengan penulis dan tanggal); teks link keempat artikel sama persis "Read Introducing KinetixOps North AI Assistant: Frontier AI for GTM Teams" (disabled) — dicatat sebagai ketidakcocokan template/label; "The Persuasion Frontier" (paragraf terpotong); penutup "Build AI that works in the real world" (teks terpotong) + "EXPLORE OPEN ROLES"; footer identik.
- Cookie banner: teks lengkap verbatim + tombol "Accept" (pink), "Cookie Policy", "Preferences"; tidak diklik Accept.
- Widget chat: "KinetixOps North AI Agent" + teks lengkap + tombol "Show me the demo", "SCHEDULE A MEETING", "START DEMO", kotak pesan, "PRIVACY STATEMENT", pertanyaan saran "Can I see an agent writing an email?"; ditutup dengan X-nya sendiri; pill "Ask me how KinetixOps North drives results" tersisa.

## 2. Yang disederhanakan / diwakili di build

- **Foto diganti placeholder teks.** Semua foto (hero, kartu outcome, 4 foto peneliti) tampil sebagai kotak berlabel deskripsi, bukan gambar asli.
- **Ticker berjalan.** Di aslinya ticker berjalan di kanan bawah hero; di build, ticker berjalan dalam strip penuh di bawah hero (animasi CSS translate). Teks dan pengulangan sama.
- **Kartu workflow aktif.** Di aslinya kartu aktif bergeser/mengembang saat scroll; di build, kartu aktif (01 default) gelap/hitam dan bisa diganti dengan klik; fade-in saat masuk viewport (IntersectionObserver). Efeknya setara secara kasar, bukan replika gerak 1:1.
- **Carousel topik riset.** Di build, kontrol previous/next mengganti topik dan penanda "Go to slide N of 4"; di aslinya perilaku klik kontrol tidak diamati secara detail (hanya keberadaan kontrol dan struktur carousel yang teramati).
- **Cookie banner: penyembunyian disimulasikan lewat scroll.** Di aslinya banner tidak terlihat di bawah halaman setelah scroll dan tidak tampil lagi setelah reload tanpa diklik; di build, banner bersembunyi setelah scroll > 300px. Tombol "Accept" / "Cookie Policy" / "Preferences" di build tidak melakukan apa-apa (tidak pernah diklik saat observasi).
- **Widget chat: penutupan direplika, pembukaan ulang tidak.** Di aslinya chat ditutup dengan X-nya dan pill tersisa; di build, mengklik X menutup chat dan memunculkan pill. Mengklik pill di build tidak melakukan apa-apa (perilaku klik pill tidak teramati).
- **Link yang tujuannya belum teramati diberi `data-dead`.** "Platform", "Resources", "Careers", "Pricing", "SIGN IN", "BOOK A DEMO", "START A DEMO", "READ MORE" tiap kartu, "EXPLORE OPEN ROLES", link footer, dan tombol cookie banner tidak mengarah ke mana-mana saat diklik — sesuai observasi (tidak ada yang diklik/dibuka).
- **Header Research transparan.** Di aslinya header halaman Research transparan di atas latar hitam; di build, header pill hitam yang sama dipakai di kedua view (header sticky tetap di atas). Ini penyederhanaan build; struktur dan isi halaman Research tetap sesuai spek.

## 3. Asumsi build yang tidak tercatat di laporan (dicatat, bukan diklaim sebagai fakta asli)

- **Tampilan heading outcomes "thatprove it".** Laporan mencatat teks halaman menampilkannya sebagai "thatprove it" tanpa spasi yang terlihat di satu tampilan, di samping bentuk normal "prove it.". Build menampilkan bentuk normal "prove it." (dengan "prove it." pink); varian "thatprove it" dicatat di spek §7.5 dan di sini, bukan dirender sebagai teks utama.
- **Penempatan teks "Rated 4.8 out of 5 from more than 1,500 reviews".** Laporan mencatat teks ini tampil "di tempat lain" di halaman tanpa menyebut di seksi mana. Build menampilkannya sebagai baris rating di kartu G2 seksi outcomes, di samping badge "G2 4.8" — penempatan ini adalah asumsi build agar kedua angka kontradiksi (1,700+ vs 1,500) sama-sama terlihat di build.
- **Urutan grid logo.** Laporan mendaftar 24 logo berurutan dalam grid 3 baris × 8 kolom; build menampilkannya dalam urutan yang sama.
- **Label "30%".** Build menampilkan "30%" dengan label "Label tidak sepenuhnya terbaca" — label itu adalah catatan build, bukan teks halaman.

## 4. Yang BELUM TERAMATI (tidak ada di spek maupun di build)

- Sub-teks hero lengkap, sub-teks workflows lengkap, ketiga kutipan testimoni lengkap, teks seksi Research dan Technology lengkap, paragraf "WHAT WE'RE EXPLORING", "The Persuasion Frontier", dan teks penutup Research — semuanya terpotong, tidak dilengkapi di mana pun.
- Label statistik outcome "30%" — tidak dikarang.
- Stat terpisah kartu workflow 05 — tidak dikarang.
- Isi dropdown "Platform" dan "Resources" — tidak dibuka, tidak ada di build selain sebagai link mati.
- Isi di balik "SIGN IN", "BOOK A DEMO", "START A DEMO", "READ MORE", "Discover KinetixOps North Research", "EXPLORE OPEN ROLES" — tidak dibuka, tidak ada di build selain sebagai link mati.
- Harga — tidak ada yang teramati di homepage; halaman Pricing tidak dibuka.
- Durasi / easing animasi: ticker berita terukur dari inspeksi terminal (40 detik, lihat §8A baris 1); sisanya "tidak tercatat" di spek dan prompt.

## 5. Ringkasan

- Spek dan build cocok pada semua teks verbatim, struktur seksi, 24 logo, 5 kartu workflow, 6 statistik outcome, 3 testimoni, halaman Research lengkap (4 topik + 4 artikel), footer, cookie banner, dan widget chat.
- Perbedaan yang ada adalah penyederhanaan teknis yang wajar (foto jadi placeholder teks, ticker dalam strip penuh, aktivasi kartu workflow lewat klik, carousel topik lewat tombol, banner bersembunyi saat scroll) dan dua catatan build yang dicatat jujur di atas (tampilan "thatprove it", label "30%").
- Tidak ada konten karangan di spek maupun di build.
