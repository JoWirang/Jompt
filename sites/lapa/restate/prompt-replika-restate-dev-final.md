# Prompt Final Replika 1:1 — Clearway 32

- **URL:** https://clearway32.example
- **JENIS SITUS:** DevTools / dokumentasi produk (landing page + halaman Pricing)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-22-lapa (laporan-inspeksi-batch-22.md) + replika-restate-dev-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website Clearway 32 (https://clearway32.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca. Teks yang TERPOTONG di spesifikasi tetap terpotong — jangan dilengkapi. Statistik "120K+ active deployments" muncul DUA kali (pertama dan terakhir) di teks halaman yang ditangkap — tampilkan duplikasinya apa adanya, jangan "perbaiki" jadi 4 item. Footer "©2026 Clearway 32. All rights reserved." di-render TANPA spasi setelah "©2026" — salin persis begitu.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Harga plan, nilai estimator default, dan angka tabel perbandingan disalin persis seperti di spesifikasi. Estimator TIDAK diubah — tampilkan nilai default apa adanya.
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi. Dialog cookie ADA di spesifikasi (muncul pada load kedua, dibiarkan terbuka) — tampilkan persis seperti di spesifikasi. Bar pengumuman biru ADA di spesifikasi — tampilkan di atas setiap halaman. TIDAK ADA age gate — jangan tambahkan.
5. JANGAN TAMBAH TEKS. Jawaban FAQ homepage TERTUTUP — jangan karang jawabannya. Kutipan testimoni Pinterest dan Airbnb TERPOTONG — jangan karang kutipannya. Catatan "What is an action?" dan penutup "Need help deciding?" TERPOTONG — jangan lengkapi.
6. JANGAN UBAH MODEL INTERAKSI. Hero adalah ilustrasi game STATIS dengan prompt "Press space to start"; game tidak dimulai. Carousel testimoni punya kontrol Previous/Next tapi tidak diklik. FAQ adalah accordion tertutup. Tab kode "TypeScript" terpilih; tab "Java" tidak diklik. Tab deployment "Clearway 32 Cloud" terpilih; tab "Bring Your Own Cloud" tidak diklik.
7. JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini banyak halaman: homepage + halaman Pricing sebagai view terpisah dalam satu file (navigasi "Pricing" berpindah ke view Pricing; footer identik di kedua view). Jangan jadikan satu halaman panjang; jangan tambah halaman.
8. JANGAN PINDAH ELEMEN. Teks yang aslinya di sebuah section tetap di section itu, bukan di footer. Dialog cookie menutupi tepi kanan kartu Enterprise di halaman Pricing — catat itu di laporan beda.
9. JANGAN UBAH BERAT FONT. Kalau aslinya medium, jangan dibuat extra-bold — font yang terlalu berat akan memecah kata dan mengubah layout.
10. JANGAN BEKUKAN ANIMASI TRANSIEN. Animasi yang teramati di §8A harus tetap berjalan di build (dialog cookie muncul pada load kedua; ilustrasi hero tetap statis seperti aslinya — game tidak dimulai).
11. ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Deskripsikan foto/ilustrasi asli sedetail mungkin; kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
12. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
13. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata; kalau tidak terpublikasi tulis "described, no hex published".
14. Durasi/easing animasi HANYA kalau teramati; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik.
15. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Clearway 32

- **URL:** https://clearway32.example
- **JENIS SITUS:** DevTools / dokumentasi produk (landing page + halaman Pricing)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×, Asia/Riyadh)
- **Sumber:** laporan inspeksi batch-22-lapa (laporan-inspeksi-batch-22.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Clearway 32
- URL: https://clearway32.example
- Judul tab: "Clearway 32 | The Durable Runtime for your Agents and Backends"
- Jenis situs: DevTools / landing page produk open source (homepage + halaman Pricing)
- Tanggal observasi: 26 Nov 2026

## 2. PETA SITUS

- Banyak halaman. Homepage (https://clearway32.example) + halaman kedua Pricing (https://clearway32.example).
- Halaman utama yang ditiru dulu: homepage + halaman Pricing.
- Menu header: "Docs", "Use Cases", "Clearway 32 Cloud", "Pricing", "Company" (dengan chevron bawah), "Blog" — isi di balik link-link ini (selain Pricing) BELUM TERAMATI (tidak dibuka saat observasi).
- Halaman di balik login: link "Login" ada di header tapi tidak diklik — isi di baliknya BELUM TERAMATI. Tidak ada paywall yang teramati.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar biru-abu sangat pucat untuk sebagian besar halaman.
- Heading biru gelap; teks body lebih kecil abu gelap.
- Aksen dan tombol biru terang.
- Header pill dan footer arang gelap/hitam, teks putih.
- Kartu putih.
- Bar pengumuman di paling atas biru terang, teks putih, tombol "Read more" putih.
- Ilustrasi hero scene game pixel retro warna-warni: hijau, kuning pucat, biru.

## 4. TIPOGRAFI

(described, no font names published)

- Heading besar, tebal, biru gelap.
- Teks body lebih kecil, bobot regular, abu gelap.
- Logo "Clearway 32" huruf kecil putih di header.
- Blok kode dengan huruf gaya monospace (keluarga generik monospace).
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Bar pengumuman biru terang di paling atas setiap halaman ("Clearway 32 announces $20M Series A" + tombol putih "Read more" + tombol "X" (Dismiss announcement)); bar ini dibiarkan apa adanya, tidak ditutup; masih terlihat di atas screenshot selama scroll.
- Di bawahnya header pill membulat arang gelap, di tengah; logo di kiri, menu di tengah/kanan, tombol "Talk to us" (pill abu gelap) dan "Login" (pill putih) di kanan. Header pill sticky (tetap terlihat di atas di setiap screenshot yang di-scroll).
- Hero: teks di tengah, dua tombol di bawahnya, ilustrasi lebar bergaya scene game pixel/arcade retro di bawah tombol.
- Section demi section dari atas ke bawah, kartu putih, tabel perbandingan, blok kode, baris statistik, carousel testimoni, FAQ (accordion tertutup), CTA penutup, footer arang gelap.
- Dialog cookie kanan bawah muncul pada load kedua (setelah reload) dan tetap terlihat di halaman Pricing juga; dialog TIDAK ditutup dengan Accept — dibiarkan terbuka persis seperti tampil; dialog menutupi bagian kanan bawah halaman Pricing (tepi kanan kartu Enterprise) di screenshot.
- Tidak ada age gate.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://clearway32.example)
1. Bar pengumuman biru ("Clearway 32 announces $20M Series A" + "Read more" + "X")
2. Header pill arang gelap (logo + "Docs", "Use Cases", "Clearway 32 Cloud", "Pricing", "Company", "Blog" + ikon GitHub "4.7k" + "Talk to us" + "Login")
3. Hero ("Agent-native durable execution" / "for anything you build." + sub-teks + "Get Started" + "Read the docs" + ilustrasi game pixel retro + "Clearway 32 Mode" / "Press space to start" + navigasi titik di tepi kanan)
4. Strip logo "TRUSTED BY TEAMS AT" ("SAP Roche Shopify MongoDB PAVE TELUS BELL Air Liquide Delos FLEX Roche SAP")
5. "Clearway 32 vs. the alternative" — "The difference is durable execution" (tabel perbandingan 3 kolom)
6. "Build what you want. The right way." — "Everything you need to build reliable, agentic systems" (6 building block + daftar bernomor 01–06)
7. Seksi kode "Durable execution. Just code." (tab "TypeScript" / "Java" + blok kode + tombol "Quickstart" dan "Docs" + catatan di bawah kode)
8. Baris statistik ("120K+ active deployments", "99.99% uptime", "38ms median latency", "2.5M+ workflows executed daily", "120K+ active deployments" — item pertama dan terakhir berulang) + diagram "Clearway 32 Cloud" terhubung ke "Clearway 32 Server" + caption "Clearway 32 Cloud — The fastest way to run Clearway 32. Deploy in minutes, scale to millions."
9. "Why teams choose Clearway 32" — "Why teams choose Clearway 32" — "Built for developers who want to ship reliable software without the overhead." (3 kartu)
10. Carousel testimoni "Loved by developers" / "What they're saying" ("Testimonials carousel", "Group 3 of 21", tombol Previous/Next)
11. FAQ "Frequently asked questions" (6 pertanyaan, jawaban tertutup)
12. CTA penutup "Ready to build something that never breaks?" / "Start building with Clearway 32 today. Free tier, no credit card required." ("Get Started" + "Talk to Sales")
13. Footer arang gelap ("The Durable Runtime for your Agents and Backends" + "©2026 Clearway 32. All rights reserved." + kolom PRODUCT / COMPANY / LEGAL / RESOURCES)

### Halaman kedua — Pricing (https://clearway32.example)
1. Bar pengumuman biru (sama seperti homepage) + header pill (sama)
2. Heading "Simple usage-based pricing" — "Simple pricing for durable execution. Start free, scale efficiently."
3. Tab model deployment: "Clearway 32 Cloud — Fully managed SaaS" (terpilih) dan "Bring Your Own Cloud — Deployed in your VPC"
4. Lima kartu plan (Free / Starter / Business / Premium / Enterprise)
5. Estimator "Estimate your monthly cost — Describe your workload and we'll recommend the most cost-effective plan."
6. Tabel perbandingan "Compare plans — Unsure which plan to choose? — Contact sales"
7. "Volume discounts" (4 baris)
8. Seksi "What is an action? — Durable actions are the basic unit of accounting in Clearway 32 Cloud." (8 item + catatan terpotong)
9. FAQ halaman Pricing (tertutup, hanya baris pertama tiap jawaban terlihat; satu jawaban lengkap)
10. Penutup "Need help deciding?" (terpotong) + "Ready to get started? — Create your first Clearway 32 environment and start building innately resilient apps. — Get Started for Free — Explore Clearway 32 Cloud"
11. Footer identik dengan homepage
12. Dialog cookie kanan bawah tetap terlihat (menutupi tepi kanan kartu Enterprise)

## 7. PER SECTION

### 7.1 Bar pengumuman
- Bar biru terang di paling atas di setiap halaman: "Clearway 32 announces $20M Series A" dengan tombol putih "Read more" dan tombol "X" (Dismiss announcement) — dibiarkan apa adanya, tidak ditutup.

### 7.2 Header
- Header pill membulat arang gelap, di tengah. Logo di kiri: kotak biru membulat dengan tanda panah ganda putih, diikuti "Clearway 32" huruf kecil putih.
- Link menu berurutan: "Docs", "Use Cases", "Clearway 32 Cloud", "Pricing", "Company" (dengan chevron bawah), "Blog".
- Lalu ikon GitHub dengan teks "4.7k", tombol pill abu gelap "Talk to us", dan tombol pill putih "Login".
- Tidak ada ikon search, cart, atau bahasa.
- Header pill tetap terlihat di atas di setiap screenshot yang di-scroll (sticky); bar pengumuman biru juga masih terlihat di atas screenshot selama scroll.

### 7.3 Hero
- Latar biru-abu sangat pucat. Tengah: heading biru gelap besar "Agent-native durable execution" (kata "durable execution" muncul di baris kedua), lalu baris besar kedua dengan biru-abu lebih muda "for anything you build."
- Sub-teks: "Clearway 32 is the open source runtime for agentic AI and long-running backends. Build with less code, recover from any failure, and deploy to your cloud or ours."
- Dua tombol: biru solid "Get Started" dan putih outline "Read the docs".
- Di bawah, ilustrasi lebar bergaya scene game pixel/arcade retro: bukit hijau dengan bangunan putih di kanan, pohon pinus gelap di kiri, matahari kuning pucat, sprite karakter kecil, helikopter kuning, label angka mengambang "502", "422", "500", bentuk bintang kecil, dan bar gelap di kiri bawah bertuliskan "Clearway 32 Mode" dengan "Press space to start" dan "Clearway 32" di kanan bawah.
- Baris titik kecil di tepi kanan menunjukkan beberapa slide/langkah hero (berlabel di halaman sebagai navigasi untuk showcase game).
- Game tidak dimulai (Space tidak ditekan), jadi tidak ada gameplay yang teramati.

### 7.4 Strip logo
- "TRUSTED BY TEAMS AT" — "SAP", "Roche", "Shopify", "MongoDB", "PAVE", "TELUS", "BELL", "Air Liquide", "Delos", "FLEX", "Roche", "SAP" (strip mengulang logo; teks strip lengkap seperti tertangkap adalah "SAP Roche Shopify MongoDB PAVE TELUS BELL Air Liquide Delos FLEX Roche SAP").

### 7.5 "Clearway 32 vs. the alternative"
- "Clearway 32 vs. the alternative" — "The difference is durable execution" — tabel perbandingan dengan tiga kolom: "Clearway 32" / "Bare-metal agents" / "Workflow engines".
- Baris "Crash recovery": "Automatic" / "Manual, error-prone" / "Automatic".
- Baris "Code": "Just code" / "Just code" / "DSL / orchestration language".
- Baris "Agent-native": "Yes" / "Yes" / "No".
- Baris "Workflow logic": "In your code" / "In your code" / "Locked into a DSL".
- Baris "State": "Managed" / "DIY state management" / "Managed".
- Baris "Observability": "Built-in" / "Logs only" / "Built-in".

### 7.6 "Build what you want. The right way."
- "Build what you want. The right way." — "Everything you need to build reliable, agentic systems" — enam building block dalam dua kolom:
  - "Durable execution — Retry-safe, crash-proof workflows that complete every step, exactly once."
  - "Durable state — State that survives crashes, restarts, and deploys — no databases to babysit."
  - "Stateful agents — Agents with memory, retries, and orchestration built in."
  - "Messaging — Fire-and-forget messages, scheduled tasks, and event-driven workflows."
  - "Async processing — Event handlers, queues, and scheduled jobs that scale with you."
  - "Scheduled tasks — Cron-like scheduling with durable guarantees."
- Daftar bernomor di sampingnya: "01 Durable execution", "02 Durable state", "03 Stateful agents", "04 Messaging", "05 Async processing", "06 Scheduled tasks".

### 7.7 Seksi kode
- "Durable execution. Just code." — "Write your code, add a few lines, and let Clearway 32 handle the rest. If your process crashes, your workflow resumes exactly where it left off — no work lost, no retries to write."
- Tab untuk "TypeScript" dan "Java" (TypeScript ditampilkan terpilih).
- Blok kode yang ditampilkan (verbatim, seperti ter-render):
  - "import * as Clearway 32 from '@Clearway 32/sdk';"
  - "// This runs once"
  - "const result = await ctx.run(() => processPayment(order));"
  - "// Then continues exactly where it stopped — no duplicate charges"
  - "// This is a function you call — it can sleep, retry, and recover"
  - "await ctx.sleep('1 day');"
  - "await ctx.run(() => deliver(order));"
- Tombol "Quickstart" dan "Docs" ada di bawah tab (di struktur halaman).
- Catatan di bawah kode: "Durable execution lets you write straightforward code and rely on Clearway 32 to make it resilient."
- Teks kode di tampilan otomatis sebagian terpotong dengan elipsis; baris yang dikutip di sini adalah yang terbaca di screenshot — jangan lengkapi baris lain.

### 7.8 Baris statistik + diagram
- Baris statistik: "120K+ active deployments", "99.99% uptime", "38ms median latency", "2.5M+ workflows executed daily", "120K+ active deployments" (item pertama dan terakhir BERULANG di teks halaman yang ditangkap — catat duplikasinya apa adanya, jangan "perbaiki" jadi 4 item).
- Diagram menampilkan "Clearway 32 Cloud" terhubung ke "Clearway 32 Server" dan ke layanan, dengan caption "Clearway 32 Cloud — The fastest way to run Clearway 32. Deploy in minutes, scale to millions."

### 7.9 "Why teams choose Clearway 32"
- "Why teams choose Clearway 32" — "Why teams choose Clearway 32" — "Built for developers who want to ship reliable software without the overhead."
- Tiga kartu:
  - "Open source — Clearway 32 is Apache 2.0 licensed, with a transparent roadmap and a community that ships fast."
  - "Production-ready — SOC 2 Type II certified, with 99.99% uptime and enterprise-grade support."
  - "Developer-first — No DSLs, no YAML, no lock-in. Just code, with the tools you already use."

### 7.10 Carousel testimoni
- Heading "Loved by developers" dan "What they're saying" (carousel berlabel "Testimonials carousel" dengan "Group 3 of 21" ditampilkan di satu tampilan; tombol Previous/Next tidak diklik).
- Kutipan yang tertangkap lengkap dari teks halaman:
  - "Clearway 32 gives us a solid foundation for durable, distributed execution that just works — and that's the only reliable way to build agents at scale." — Simon Reymann, Staff Engineer, Roche
  - "Clearway 32 lets us build AI agents that fail fast, retry smart, and always recover — exactly what real-world autonomy demands." — Jan van Hoecke, Lead AI Engineer, Delos
  - "A small but mighty team. Clearway 32's support is second to none." — Jonathan Ouellet, Staff Engineer, Shopify
- Plus kartu tambahan di carousel yang teksnya TERPOTONG di tampilan otomatis, termasuk kartu yang diatribusikan ke "Senior Software Engineer, Pinterest" dan satu ke "Staff Software Engineer, Airbnb" yang teks kutipannya tidak sepenuhnya terbaca — JANGAN karang kutipannya.

### 7.11 FAQ (homepage)
- "Frequently asked questions" — pertanyaan yang didaftar:
  - "What is durable execution?"
  - "How does Clearway 32 handle failures?"
  - "Do I need to learn a new language?"
  - "Can I self-host Clearway 32?"
  - "Is Clearway 32 open source?"
  - "How does pricing work?"
- Jawaban TERTUTUP/tidak diperluas di tampilan (tidak diklik) — JANGAN karang jawabannya.

### 7.12 CTA penutup (homepage)
- "Ready to build something that never breaks?" / "Start building with Clearway 32 today. Free tier, no credit card required."
- Tombol: biru "Get Started" dan putih "Talk to Sales".

### 7.13 Footer
- Latar arang gelap/hitam, teks putih.
- Baris atas: "The Durable Runtime for your Agents and Backends" dan "©2026 Clearway 32. All rights reserved." (di-render TANPA spasi setelah "©2026" — salin persis begitu).
- Kolom "PRODUCT" — "Documentation", "Clearway 32 Cloud", "Pricing".
- Kolom "COMPANY" — "About", "Careers", "Contact".
- Kolom "LEGAL" — "Terms", "Privacy", "DPA", "Imprint".
- Kolom "RESOURCES" — "What is durable execution?", "What is an agent runtime?", "Clearway 32 vs Temporal", "Clearway 32 Trust Center (SOC 2 certified)" (dengan gambar badge "SOC 2 Certified"), "Clearway 32 on GitHub", "Clearway 32 on X", "Clearway 32 on LinkedIn", "Clearway 32 on YouTube", "Clearway 32 Discord community", "Clearway 32 Slack community".

### 7.14 Halaman kedua — Pricing (https://clearway32.example)
- Heading "Simple usage-based pricing" — "Simple pricing for durable execution. Start free, scale efficiently."
- Tab model deployment: "Clearway 32 Cloud — Fully managed SaaS" (terpilih) dan "Bring Your Own Cloud — Deployed in your VPC".
- Lima kartu plan:
  - "Free — Free — Kick the tires and build your first resilient app. — 100k actions included — Get Started"
  - "Starter — $75 per month — For small production workloads and side projects. — 5M actions included — Get Started"
  - "Business — $300 per month — For teams running Clearway 32 in production. — 20M actions included — Get Started" (badge "Most popular")
  - "Premium — $1,000 per month — Higher throughput, longer retention, volume discounts. — 50M actions included — Get Started"
  - "Enterprise — Custom — Custom volume, dedicated support, security & legal review. — Custom volume included — Contact Sales"
- Estimator: "Estimate your monthly cost — Describe your workload and we'll recommend the most cost-effective plan."
- Nilai default yang ditampilkan:
  - Textbox "Durable function calls / month" "1,000,000" (range slider "10k" sampai "10B+", tombol cepat "1M", "5M", "10M", "50M", "100M")
  - Textbox "Avg. intermediate actions / call" "3" (range "0" sampai "10k"; catatan "Steps, RPC / sends, promises & futures, sleeps, awakeables.")
  - "Total actions / month" — "≈1.9 actions/sec avg"
  - Textbox "Virtual Object state" "2" "GB" (range "1GB" sampai "100GB")
  - Hasil: "Recommended plan — Starter", "Estimated cost — $75 / month", "Starter base — $75", "Comfortably within the plan's included actions and storage."
- Input estimator TIDAK diubah (tidak ada pengisian form selain membaca nilai default).
- Tabel perbandingan "Compare plans — Unsure which plan to choose? — Contact sales":
  - "Included Actions — 100k actions / 5M actions / 20M actions / 50M actions / Custom"
  - "Additional Actions — n/a / $25 / million / $25 / million / $15 / million (Volume Discounts) / Custom"
  - "Throughput (burst) — 10 actions/sec (100 actions/sec) / 50 actions/sec (500 actions/sec) / 200 actions/sec (1,000 actions/sec) / 500 actions/sec (2,000 actions/sec) / Up to 100,000s actions/sec"
  - "Included Virtual Object Storage ($0.5 per added GB/month) — 1 GB / 5 GB / 20 GB / 50 GB / Custom"
  - "History Retention — 1 day / 3 days / 7 days / 30 days / Custom"
  - "Support — Community (Discord / Slack) / Community (Discord / Slack) / Email (Business Hours) / Dedicated Slack Channel (Business hours, 2h response) / Enterprise Support (P0 24/7, 30 min response)"
  - "SLAs — best effort / 99.9% / 99.9% / 99.9% (99.99% multi-AZ) / 99.99%"
  - "Client-side Encryption — Yes" di semua plan
  - "HIPAA BAA available — Not included / Not included / + $300 / + $300 / Yes"
  - "Multi-AZ redundancy — Not included / Not included / + $200 / + $500 / Yes"
  - "OTEL exports — Not included / Not included / Yes / Yes / Yes"
  - "SAML SSO / SCIM — Not included / Not included / Not included / Yes / Yes"
  - "Security review, MSA, legal redlining — Not included / Not included / Not included / Not included / Yes"
- "Volume discounts — up to 50M — Included in Premium Plan; 50M – 100M — $15 / 1M actions; 100M – 200M — $10 / 1M actions; 200M+ — Contact us — Contact sales".
- Seksi "What is an action? — Durable actions are the basic unit of accounting in Clearway 32 Cloud." dengan item:
  - "Function invocation — Initial call"
  - "Function completion — Return statement"
  - "Intermediate step — ctx.run(...)"
  - "Awaiting event — ctx.awakeable() / ctx.resolveAwakeable()"
  - "Durable sleep — ctx.sleep()"
  - "RPC / Message — ctx.client() / ctx.sendClient()"
  - "Durable Promises — ctx.promise()"
  - "State access — ctx.set() / ctx.get()"
  - Catatan: "Durable actions that contain data payloads (e.g., steps, RPC, state) consume one action per started…" (TERPOTONG — jangan lengkapi).
- FAQ di halaman ini (tertutup, hanya baris pertama yang terlihat — salin hanya baris pertama tiap jawaban dari laporan, jangan lengkapi):
  - "What's the difference between Clearway 32 Cloud and BYOC? — Clearway 32 Cloud is a fully-managed SaaS that we host and operate for you. Bring Your Own Cloud (BYOC)…"
  - "Is there a free tier? — Yes. The Free plan includes 100k durable actions per month with community support, so you can build an…"
  - "How does billing work? — Pricing is usage-based on durable actions. Each plan includes a monthly allotment of actions; usage…"
  - "What happens if I exceed my plan's limits? — Throughput is rate-limited per plan, with burst headroom. Actions above your included amount are bil…"
  - "Can I self-host Clearway 32? — Absolutely. Clearway 32 is open source under a permissive license that allows production use — you can run the Clearway 32 server yourself for free. See the documentation to get started. For a managed deployment in your own cloud, choose BYOC above."
  - "Do you offer discounts for high volume or startups? — Yes — higher tiers include volume discounts, and Enterprise pricing is fully custom. If you're a sta… — get in touch."
- Penutup: "Need help deciding? — Excited about Clearway 32 but still wondering what option fits best? Looking for specific details on ent… — Contact Sales" (TERPOTONG) + "Ready to get started? — Create your first Clearway 32 environment and start building innately resilient apps. — Get Started for Free — Explore Clearway 32 Cloud".
- Footer identik dengan homepage.

### 7.15 Dialog cookie
- Dialog cookie kanan bawah muncul pada load kedua (setelah reload) dan tetap terlihat di halaman Pricing juga.
- Verbatim: heading "We use cookies" — "We use analytics to understand how our site is used. Until you accept, we store nothing on your device and use no identifiers; we may collect anonymous, aggregated signals that can't identify you. Accept to enable full analytics. You can change your choice at any time."
- Tombol: biru "Accept", biru "Reject", putih "Manage preferences", dan link "Privacy Policy" di bawah.
- Dialog TIDAK ditutup dengan Accept — dibiarkan terbuka persis seperti tampil; dialog menutupi bagian kanan bawah halaman Pricing (tepi kanan kartu Enterprise) di screenshot.

## 8. KOMPONEN & INTERAKSI

- Bar pengumuman biru tampil di atas setiap halaman; tombol "X" (Dismiss announcement) tidak diklik — bar dibiarkan apa adanya.
- Header pill sticky: tetap terlihat di atas saat scroll; bar pengumuman biru juga masih terlihat di atas screenshot selama scroll.
- Hero adalah ilustrasi game statis dengan prompt "Press space to start"; game tidak dimulai (Space tidak ditekan), jadi tidak ada gerakan gameplay yang teramati.
- Navigasi titik di tepi kanan hero menunjukkan beberapa slide/langkah hero (showcase game) — tidak diklik.
- Carousel testimoni ("Testimonials carousel", "Group 3 of 21") punya kontrol Previous/Next tapi tidak diklik.
- FAQ homepage: 6 pertanyaan, jawaban tertutup/tidak diperluas (tidak diklik).
- FAQ Pricing: tertutup, hanya baris pertama tiap jawaban terlihat (tidak diklik); satu jawaban ("Can I self-host Clearway 32?") lengkap dari laporan.
- Tab kode "TypeScript" / "Java" (TypeScript ditampilkan terpilih) — tab "Java" tidak diklik.
- Tab model deployment Pricing: "Clearway 32 Cloud — Fully managed SaaS" (terpilih) dan "Bring Your Own Cloud — Deployed in your VPC" — tab BYOC tidak diklik.
- Estimator Pricing: input TIDAK diubah; nilai default ditampilkan apa adanya.
- Dialog cookie muncul pada load kedua; TIDAK ditutup dengan Accept — dibiarkan terbuka.
- Link yang tujuannya belum teramati (tidak dibuka/diklik): "Docs", "Use Cases", "Clearway 32 Cloud", "Company", "Blog", "Login", "Read more" (bar pengumuman), "Talk to us", "Get Started", "Read the docs", "Quickstart", "Docs", "Talk to Sales", "Contact Sales", "Get Started for Free", "Explore Clearway 32 Cloud", semua link footer.
- Tidak ada age gate.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Ilustrasi hero game pixel retro (statis; prompt "Press space to start" tampil, game tidak dimulai) | Hero — homepage | Terverifikasi | tidak tercatat |
| 2 | Bar pengumuman biru "Clearway 32 announces $20M Series A" tampil di atas setiap halaman (tidak ditutup) | Load — semua halaman | Terverifikasi | tidak tercatat |
| 3 | Dialog cookie muncul pada load kedua, kanan bawah; dibiarkan terbuka | Load kedua — homepage + Pricing | Terverifikasi | tidak tercatat |
| 4 | Carousel testimoni "Testimonials carousel" ("Group 3 of 21") dengan kontrol Previous/Next (tidak diklik) | Seksi testimoni — homepage | Terverifikasi | tidak tercatat |
| 5 | Gerakan gameplay hero (game tidak dimulai; Space tidak ditekan) | Hero — homepage | BELUM TERAMATI | tidak tercatat |
| 6 | Efek klik tab "Java" di seksi kode dan tab "Bring Your Own Cloud" di Pricing | Klik — seksi kode / Pricing | BELUM TERAMATI | tidak tercatat |
| 7 | Animasi masuk teks section saat scroll (fade/slide) | Scroll — homepage | BELUM TERAMATI | tidak tercatat |
| 8 | Efek hover pada tombol/link dan durasi kemunculan dialog cookie | Hover / load kedua | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 4 gerakan. Belum teramati: 4 gerakan/elemen.

## 9. ALUR

1. Buka homepage (https://clearway32.example) → bar pengumuman biru + header pill arang gelap → hero ("Agent-native durable execution" / "for anything you build." + sub-teks + "Get Started" + "Read the docs" + ilustrasi game pixel retro, game tidak dimulai) → strip logo "TRUSTED BY TEAMS AT" → "Clearway 32 vs. the alternative" (tabel 3 kolom) → "Build what you want. The right way." (6 building block + daftar 01–06) → seksi kode "Durable execution. Just code." (tab TypeScript terpilih + blok kode 7 baris + "Quickstart" / "Docs") → baris statistik (5 item, item pertama dan terakhir berulang) + diagram "Clearway 32 Cloud" → "Why teams choose Clearway 32" (3 kartu) → carousel testimoni ("Group 3 of 21") → FAQ (6 pertanyaan tertutup) → CTA penutup → footer.
2. Pada load kedua (reload) dialog cookie muncul di kanan bawah dan dibiarkan terbuka; bar pengumuman tidak ditutup.
3. Buka halaman Pricing (https://clearway32.example) → "Simple usage-based pricing" → tab "Clearway 32 Cloud" terpilih → 5 kartu plan → estimator (nilai default, tidak diubah) → tabel "Compare plans" → "Volume discounts" → "What is an action?" (8 item + catatan terpotong) → FAQ Pricing (tertutup, baris pertama saja) → penutup "Need help deciding?" (terpotong) + "Ready to get started?" → footer identik; dialog cookie tetap terlihat menutupi tepi kanan kartu Enterprise.
4. Alur klik "Docs", "Use Cases", "Clearway 32 Cloud", "Company", "Blog", "Login", "Read more", "Talk to us", "Get Started", "Read the docs", "Quickstart", "Docs", "Talk to Sales", "Contact Sales", tab "Java", tab "Bring Your Own Cloud", kontrol Previous/Next carousel, accordion FAQ, tombol dialog cookie ("Accept" / "Reject" / "Manage preferences"): BELUM TERAMATI (tidak diklik / tidak dibuka).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- TIDAK ADA age gate di situs ini.
- TIDAK ADA ikon search, cart, atau bahasa di header.
- TIDAK ADA video autoplay di homepage (hero adalah ilustrasi game statis; game tidak dimulai).
- TIDAK ADA jawaban FAQ yang terbuka di tampilan (semua tertutup).
- TIDAK ADA alamat email, nomor telepon, atau alamat pos di footer yang ditangkap.
- TIDAK ADA form yang diisi (input estimator tidak diubah; tidak ada pengisian form).
- TIDAK ADA transaksi / pembelian.

## 12. YANG BELUM PASTI

- Kartu testimoni tambahan di carousel (diatribusikan ke "Senior Software Engineer, Pinterest" dan "Staff Software Engineer, Airbnb") — teks kutipannya tidak sepenuhnya terbaca / terpotong di tampilan otomatis; JANGAN karang.
- Jawaban 6 FAQ homepage tertutup dan tidak dibaca — JANGAN karang.
- Jawaban FAQ Pricing hanya baris pertama yang terlihat (kecuali "Can I self-host Clearway 32?" yang lengkap) — JANGAN lengkapi.
- Catatan penutup "What is an action?" terpotong di tengah kalimat ("…consume one action per started…") — JANGAN lengkapi.
- Penutup Pricing "Need help deciding?" terpotong di tengah kalimat ("…Looking for specific details on ent…") — JANGAN lengkapi.
- Teks kode di tampilan otomatis sebagian terpotong dengan elipsis; hanya 7 baris yang dikutip di laporan yang terbaca di screenshot — jangan lengkapi baris lain.
- Pada load pertama, 8 gambar dilaporkan pending/loading tidak lengkap saat diambil sampel; pada reload kedelapan gambar ter-decode dan ilustrasi hero tampil penuh.
- Isi di balik link yang tidak dibuka ("Docs", "Use Cases", "Clearway 32 Cloud", "Company", "Blog", "Login", "Read more", "Talk to us", "Get Started", "Read the docs", "Quickstart", "Docs", "Talk to Sales", "Contact Sales", semua link footer) BELUM TERAMATI.
- Efek klik tab "Java", tab "Bring Your Own Cloud", kontrol Previous/Next carousel, accordion FAQ, dan tombol dialog cookie BELUM TERAMATI.
- Durasi semua animasi: tidak tercatat — jangan karang milidetik.
- Statistik "120K+ active deployments" muncul dua kali (pertama dan terakhir) di teks halaman yang ditangkap — duplikasi dicatat apa adanya, bukan kesalahan ketik spek.

# INSTRUKSI BUILD

- Build: SATU file mandiri `index.html` (inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar) yang mereplika HOMEPAGE (https://clearway32.example) dengan halaman Pricing (https://clearway32.example) sebagai view terpisah dalam satu file (navigasi "Pricing" berpindah ke view Pricing; footer identik di kedua view).
- Bar pengumuman biru di paling atas setiap view: "Clearway 32 announces $20M Series A" + tombol putih "Read more" + tombol "X" (Dismiss announcement) — dibiarkan apa adanya (data-dead, tidak menutup).
- Header pill arang gelap sticky: logo kotak biru + "Clearway 32" huruf kecil putih; menu "Docs", "Use Cases", "Clearway 32 Cloud", "Pricing", "Company" (chevron), "Blog"; ikon GitHub "4.7k"; "Talk to us" (pill abu gelap); "Login" (pill putih). Semua link menu kecuali "Pricing" diberi data-dead (tidak dibuka saat observasi).
- Hero: latar biru-abu sangat pucat; heading biru gelap "Agent-native durable execution" (baris kedua "durable execution") + baris kedua lebih muda "for anything you build."; sub-teks; tombol biru "Get Started" dan putih outline "Read the docs" (data-dead); ilustrasi game pixel retro sebagai panel berwarna dengan deskripsi scene + label angka "502", "422", "500" + bar gelap "Clearway 32 Mode" / "Press space to start" / "Clearway 32" di kanan bawah + titik navigasi di tepi kanan (data-dead, game tidak dimulai — ilustrasi tetap statis).
- Strip logo "TRUSTED BY TEAMS AT" dengan teks strip lengkap "SAP Roche Shopify MongoDB PAVE TELUS BELL Air Liquide Delos FLEX Roche SAP" (duplikasi dicatat apa adanya).
- Tabel perbandingan "Clearway 32 vs. the alternative" (3 kolom, 6 baris) persis seperti spesifikasi.
- "Build what you want. The right way." — 6 building block + daftar bernomor 01–06.
- Seksi kode: "Durable execution. Just code." + tab "TypeScript" (terpilih) / "Java" (data-dead) + blok kode 7 baris verbatim (huruf gaya monospace generik) + tombol "Quickstart" dan "Docs" (data-dead) + catatan di bawah kode.
- Baris statistik: 5 item termasuk duplikasi "120K+ active deployments" di awal dan akhir + diagram "Clearway 32 Cloud" → "Clearway 32 Server" + caption.
- "Why teams choose Clearway 32" — 3 kartu verbatim.
- Carousel testimoni: heading "Loved by developers" / "What they're saying", label "Testimonials carousel", "Group 3 of 21", tombol Previous/Next (data-dead, tidak diklik); 3 kutipan lengkap verbatim + kartu Pinterest dan Airbnb ditampilkan sebagai terpotong (teks tidak dikarang).
- FAQ homepage: 6 pertanyaan sebagai accordion tertutup (jawaban tidak dikarang — tampilkan pertanyaan saja, jawaban BELUM TERAMATI).
- CTA penutup "Ready to build something that never breaks?" + tombol biru "Get Started" dan putih "Talk to Sales" (data-dead).
- Footer arang gelap: "The Durable Runtime for your Agents and Backends" + "©2026 Clearway 32. All rights reserved." (tanpa spasi setelah "©2026") + kolom PRODUCT / COMPANY / LEGAL / RESOURCES (semua link data-dead; badge "SOC 2 Certified" ditulis sebagai teks).
- View Pricing: heading "Simple usage-based pricing" + tab "Clearway 32 Cloud — Fully managed SaaS" (terpilih) / "Bring Your Own Cloud — Deployed in your VPC" (data-dead) + 5 kartu plan (badge "Most popular" di Business) + estimator dengan nilai default (textbox "1,000,000", "3", "2" "GB", hasil "Recommended plan — Starter", "Estimated cost — $75 / month", "Starter base — $75", "Comfortably within the plan's included actions and storage."; input tidak interaktif mengubah hasil — tampilkan nilai default) + tabel "Compare plans" (13 baris) + "Volume discounts" (4 baris) + "What is an action?" (8 item + catatan terpotong) + FAQ Pricing (pertanyaan + baris pertama jawaban saja; jawaban "Can I self-host Clearway 32?" lengkap) + penutup "Need help deciding?" (terpotong) + "Ready to get started?" + footer identik.
- Dialog cookie: muncul pada load kedua (setelah reload) di kanan bawah, di kedua view; verbatim heading "We use cookies" + teks + tombol biru "Accept", biru "Reject", putih "Manage preferences", link "Privacy Policy"; tombol-tombol data-dead (dialog TIDAK ditutup dengan Accept — dibiarkan terbuka; di view Pricing dialog menutupi tepi kanan kartu Enterprise).
- Teks blok kode: keluarga generik monospace; heading/body: sans-serif generik. Warna hanya nama warna CSS deskriptif (white, black, darkslategray, steelblue, royalblue, lightsteelblue, gainsboro, dimgrey, green, gold, palegoldenrod, darkgreen, forestgreen, seagreen, skyblue, lightgreen, khaki, darkkhaki) — TANPA kode hex, TANPA rgba()/rgb(), TANPA nama font.
- TIDAK ADA age gate — jangan tambahkan.

# CATATAN VERIFIKASI

- §8A spek ↔ prompt final: IDENTIK (byte-per-byte).
- Verifikasi build terhadap spesifikasi: node --check pada JS inline, nol kode hex, nol rgba/rgb, nol nama font, verbatim spot-check di spek DAN build.
- Perbedaan yang diketahui (tanpa aset eksternal): ilustrasi hero game pixel retro dan diagram "Clearway 32 Cloud" diganti panel berwarna + deskripsi teks; badge "SOC 2 Certified" ditulis sebagai teks; foto tidak ada di situs ini yang perlu diganti.
- Lihat replika-restate-dev-laporan-beda.md untuk daftar perbedaan lengkap.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://clearway32.example — dicek terminal 27 Nov 2026.
- Homepage: 200  homepage: 486324 byte.
- CSS eksternal: 4 href di homepage; 4 file, total 245333 karakter.
- Font: {'Inter': 7, 'JetBrains Mono': 6, 'inherit': 4, 'var(--font-heading)': 3, 'var(--font-inter)': 2, 'var(--font-jetbrains-mono)': 2, 'Inter Fallback': 1, 'Inter,Inter Fallback': 1, 'JetBrains Mono Fallback': 1, 'JetBrains Mono,JetBrains Mono Fallback': 1}
- Token transisi: --default-transition-duration:.15s; --default-transition-timing-function:cubic-bezier(.4, 0, .2, 1); --cc-modal-transition-duration:.25s; --cc-modal-transition-duration:0s}}.cc--darkmode{--cc-bg:#161a1c; --cc-modal-transition-duration:.35s; --cc-modal-transition-duration:.35s
- Token warna --ds-*: tidak ada
- Hex tersering: {'#0000': 39, '#fff': 28, '#001880': 19, '#0000001a': 19, '#14151a': 15, '#364153': 13, '#f5f8fc': 9, '#e5e7eb': 8, '#2064fa': 8, '#1a45ff': 8, '#101828': 7, '#000': 6}
- Elemen utama / inline style transition di HTML: 0 ; H1 class: ['text-5xl md:text-6xl tracking-tight text-brand-blue text-balance']
- Durasi classes: {'100': 1, '200': 1, '300': 1, '500': 1, '700': 1}
- Durasi di deklarasi transition/animation (frekuensi): {'150ms': 9, '250ms': 6, '300ms': 5, '200ms': 4, '500ms': 3, '400ms': 2, '0ms': 2, '350ms': 2, '100ms': 1, '700ms': 1, '2400ms': 1, '40000ms': 1, '45000ms': 1, '25000ms': 1, '1400ms': 1, '1000ms': 1}
- Easing kata: {'linear': 41, 'ease': 24, 'ease-in-out': 6, 'ease-out': 5} ; cubic-bezier tersering: {'cubic-bezier(0, 0, .2, 1)': 2, 'cubic-bezier(.4, 0, .2, 1)': 2, 'cubic-bezier(.25,1,.5,1)': 2, 'cubic-bezier(.22,1,.36,1)': 2, 'cubic-bezier(.4, 0, .6, 1)': 1, 'cubic-bezier(.8,0,1,1)': 1, 'cubic-bezier(0,0,.2,1)': 1}
- @keyframes (21): beamPulse, bounce, boxGlow, cloud-scroll, cursorLoop, fadeIn, laneVisible1, laneVisible2, laneVisible3, logo-scroll-seamless, marquee, packetFlow, ping, pulse, shimmer, spin, splide-loading, typewriterLoop1, typewriterLoop2, typewriterLoop3, typing
- Keyframes + durasi pasangan: beamPulse=durasi tidak terpasang di shorthand; bounce=durasi tidak terpasang di shorthand; boxGlow=durasi tidak terpasang di shorthand; cloud-scroll=45000ms; cursorLoop=durasi tidak terpasang di shorthand; fadeIn=300ms,500ms; laneVisible1=durasi tidak terpasang di shorthand; laneVisible2=durasi tidak terpasang di shorthand; laneVisible3=durasi tidak terpasang di shorthand; logo-scroll-seamless=25000ms; marquee=40000ms; packetFlow=durasi tidak terpasang di shorthand; ping=durasi tidak terpasang di shorthand; pulse=durasi tidak terpasang di shorthand; shimmer=durasi tidak terpasang di shorthand; spin=durasi tidak terpasang di shorthand; splide-loading=1000ms; typewriterLoop1=durasi tidak terpasang di shorthand; typewriterLoop2=durasi tidak terpasang di shorthand; typewriterLoop3=durasi tidak terpasang di shorthand; typing=1400ms
- Breakpoint min-width px: {'424': 2, '512': 2, '640': 8, '768': 3, '992': 1, '1024': 4, '1280': 2, '1536': 2} ; max-width px: {'639': 1, '640': 2, '768': 1}
- Border-radius tersering: {'0': 9, '.75rem': 6, 'var(--cc-btn-border-radius)': 6, '.5rem': 4, 'var(--radius-xl)': 4, '50%': 3, '.3125rem': 2, '.375rem': 2, '3px': 2, 'var(--cc-modal-border-radius)': 2} ; font-size tersering: {'.875em': 7, '.9em': 5, '.888889em': 5, 'var(--text-xl)': 4, '14px': 4, 'inherit': 3, 'var(--text-5xl)': 3, '.8125rem': 3, 'var(--text-base)': 3, 'var(--text-lg)': 3}
- Container max-w-[...]: {'720px': 9, 'calc(100%-2.5rem)': 6, '80px': 4, '93px': 2, '124px': 2, '82px': 2, '109px': 2, '60px': 2} ; grid: {'grid-cols-1': 8, 'grid-cols-2': 4, 'lg:grid-cols-3': 4, 'md:grid-cols-4': 2, 'md:grid-cols-3': 2, 'md:grid-cols-2': 2, 'lg:grid-cols-2': 1, 'lg:grid-cols-5': 1}
- File font *_Variable*.woff2: ['../media/StackSansHeadline_VariableFont_wght-s.p.0-70exa7tdmah.woff2', '../media/StackSansNotch_VariableFont_wght-s.p.2o4olx9v8qxue.woff2', '/_next/static/media/StackSansHeadline_VariableFont_wght-s.p.0-70exa7tdmah.woff2', '/_next/static/media/StackSansNotch_VariableFont_wght-s.p.2o4olx9v8qxue.woff2']
- Class responsif di HTML: sm:, md:, lg:, xl: — mobile: tercatat via class sm:, md:, lg:, xl:
- Judul <title>: Clearway 32 | The Durable Runtime for your Agents and Backends
- CATATAN TAMBAHAN: keyframes `marquee` 40s dan `logo-scroll-seamless` 25s dan `cloud-scroll` 45s adalah strip logo/awan — TIDAK ada baris §8A untuk strip logo/marquee di situs ini, jadi tidak dipakai untuk §8A. `splide-loading` 1000ms adalah spinner loading carousel (bukan transisi carousel §8A baris 4). `typing` 1400ms / `fadeIn` 300ms/500ms tidak terikat ke baris §8A tertentu.
