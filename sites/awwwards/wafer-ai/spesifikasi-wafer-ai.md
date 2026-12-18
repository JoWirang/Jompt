# SPESIFIKASI REPLIKA — beaconstack.example

- URL: https://beaconstack.example
- Jenis situs: Company profile / landing page perusahaan infrastruktur AI (optimasi inferensi LLM) — banyak halaman
- Tanggal observasi: 27 Nov 2026 (03:10–03:13 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, di-scroll dari atas ke bawah; kelima path dibuka langsung di tab terpisah — observasi visual live desktop oleh observer via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: beaconstack.example ("BeaconStack")
- URL: https://beaconstack.example
- Jenis situs: Company profile / landing page perusahaan infrastruktur AI — optimasi inferensi LLM (continual inference, kernel, serving stack)
- Tanggal observasi: 27 Nov 2026 (03:10–03:13 +03), viewport desktop 1919×998
- Judul halaman: homepage "Inference that keeps getting better | BeaconStack"; /blog "Blog | BeaconStack"; /pricing, /about, /contact "404 | BeaconStack"; /careers redirect ke "BeaconStack Jobs" (Hirepost)

## §2. PETA SITUS

Banyak halaman. Homepage + /blog termuat; /careers redirect off-site ke papan lowongan Hirepost; /pricing, /about, /contact 404 dengan template yang sama.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| Pricing | /pricing | 404 ("Page not found") |
| About | /about | 404 (identik dengan /pricing) |
| Blog | /blog | Termuat (halaman hitam, 25 post) |
| Contact | /contact | 404 (identik dengan /pricing) |
| Careers | /careers | REDIRECT off-site ke https://beaconstack.example ("BeaconStack Jobs") |

- Header: bar pengumuman pill hitam "BeaconStack raises $40M in Series A funding" + "Learn more"; nav pill gelap mengambang: mark melingkar "BeaconStack", "Product" (dropdown), "Company" (dropdown), "Blog", toggle bulan/tema, tombol pill putih "Open App". Nav tetap terlihat saat scrolling. Dropdown tidak dibuka; item dropdown dari teks halaman: Product — "Ways to run", "Cases", "Dedicated", "Pricing"; Company — "Team", "Careers", "Manifesto", "Brand Assets", "Events"; plus "Blog" dan "Open App".
- Footer (hitam): kolom PRODUCT (Pricing, Cases, Blog), COMPANY (Team, Careers, Manifesto, Brand Assets, Events, Info for AI), SOCIAL (Codehub, Linkline, Chirp), LEGAL (Privacy Policy, Terms of Service, Service Level Agreement, Security), kotak "Have questions? We'd be happy to chat. Email hello@beaconstack.example — Need help? Contact support", "© 2026 BeaconStack. All rights reserved." dengan badge kecil "SOC2 TYPE 2" dan ACLAA, wordmark "BeaconStack" raksasa bertitik/halftone, strip awan piksel oranye/abu-abu di paling bawah.
- Label "NG S25" dari penugasan TIDAK terlihat di halaman mana pun yang dikunjungi.
- Tidak ada dialog cookie yang terlihat di halaman mana pun yang dikunjungi.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hijau sage / teal pucat | #D8E8DC | Hero, section "Four ways to run", CTA akhir |
| Hitam | #0A0A0A | Section testimonials, Dedicated, Technology, blog, halaman 404 |
| Oranye | #FF7A1A | Pita awan piksel, aksen kecil |
| Putih | #FFFFFF | Kartu, tombol, teks di atas hitam |
| Abu-abu | #888888 | Body copy kecil, metadata |

- Perlakuan bertitik/halftone berulang dipakai untuk wordmark "BeaconStack" dan "404".

## §4. TIPOGRAFI

- Sans-serif bersih di seluruh halaman: headline sangat besar tebal, label huruf kapital kecil (mis. "DEDICATED", "BeaconStack TECHNOLOGY"), angka/label kecil yang tampak monospace di panel performa (mis. "230 TOK/S", "FUSED / TUNED / RE-TUNED / ADAPTED"), body copy abu-abu yang lebih kecil.
- Nama font dan nilai hex persis tidak terverifikasi.

## §5. LAYOUT UMUM

- Layout lebar dan terpusat, dengan headline display besar, spacing besar, kartu membulat dan tombol/nav berbentuk pill.
- Homepage bergantian hijau sage pucat (hero, "Four ways to run", CTA akhir) dengan section hitam/gelap (testimonials, Dedicated, Technology).
- Blog hitam di seluruh halaman. Halaman 404 hitam polos dengan "404" putih bertitik. Careers (Hirepost) putih polos dengan teks gelap dan metadata abu-abu.

## §6. URUTAN SECTION PER HALAMAN

- Homepage: bar pengumuman → nav pill → hero → strip TOK/S → testimonials/customers (gelap) → baris logo pelanggan → Dedicated (gelap) → "Four ways to run" → Technology (gelap) → final CTA → footer.
- /blog: heading "BeaconStack Blog Posts" → tautan pill Codehub/Linkline/X → grid 2 kolom 25 post → footer.
- /careers (Hirepost): heading "Open Positions(10)" → filter → daftar 10 peran → footer "Powered by Hirepost".
- Halaman 404 (×3: /pricing, /about, /contact): "404" besar bertitik/halftone → "Page not found" → tautan "Back to Main". Tanpa header/footer.

## §7. PER SECTION

### Homepage — bar pengumuman + nav

- Bar pengumuman pill hitam di paling atas: "BeaconStack raises $40M in Series A funding" dengan "Learn more".
- Nav pill gelap mengambang: mark melingkar "BeaconStack", "Product" (dropdown), "Company" (dropdown), "Blog", toggle bulan/tema, tombol pill putih "Open App". Nav tetap terlihat saat scrolling.

### Homepage — hero

- Latar hijau sage/teal pucat, pita awan piksel oranye/abu-abu di sepanjang tepi bawah.
- Label kecil "50T+ TOKENS OF CONTINUAL INFERENCE", headline sangat besar "Inference that keeps getting better", sub-copy "BeaconStack learns how your workload behaves and continuously optimizes the serving stack for better performance, reliability, and efficiency."
- Tombol: gelap "Bring us your workload" dan terang "Start building" dengan panah.
- Di bawah hero, strip tiga kolom: "engine tuned — 230 TOK/S", "kernels fused — 315 TOK/S", "traffic re-tuned — 400 TOK/S". Strip statis di screenshot; tidak ada animasi hitung yang ditiming.

### Homepage — testimonials / customers (gelap)

- Area kutipan berputar dengan kontrol "Pause" dan "Next" dan empat kutipan yang terlihat di teks halaman — dari Hale Brennan (Co-founder & CTO, Lumen Health), Jordan Fielding (Northgate Accelerator — "BeaconStack is absolutely crushing Monolith Chips on latency!"), Bram Golding (Brightpath — "lowered our inference costs by 50%") dan Bluetide Cloud × BeaconStack (kasus "11.33× faster on Ardent" untuk Orca 2.5).
- Kutipan tidak teramati benar-benar berganti — auto-rotation tidak terverifikasi.
- Di bawahnya, baris logo pelanggan dengan kontrol "Pause logo animation", menampilkan nama "Evergrove Labs" dan "Linzo" yang berulang. Gerakan marquee tidak teramati.

### Homepage — Dedicated (gelap)

- Label "DEDICATED", heading "The inference your product actually needs", copy "Bring us your model, traffic shape, and latency target. BeaconStack tunes the full stack to your workload and keeps optimizing after it goes live."
- Angka besar "400 TOK/S", dan empat kartu:
  - "Tailored to your traffic" ("Your real request mix drives batching, caching, routing, and decoding decisions", dengan angka-angka kecil "0.71 0.84 0.66 0.92 1.08 0.96 1.14 1.02 0.23 0.31 0.18 0.27").
  - "The whole stack searched" ("Model, decoding, engine, kernels, and hardware are tuned together against the outcome you care about").
  - "Reliable by design" ("Every candidate must preserve correctness and meet your reliability targets before it can ship").
  - "Never finished optimizing" ("When traffic shifts, models update, or new hardware lands, BeaconStack measures again and adapts"), dengan panel grafik garis berlabel "FUSED / TUNED / RE-TUNED / ADAPTED" dan "380/s".

### Homepage — "Four ways to run on BeaconStack."

- Empat kartu:
  - "Serverless" ("Pay per token for open models through an standard chat-compatible API."; tombol "Start building"). "Pay per token" tanpa angka — TIDAK ADA tabel harga (URL /pricing adalah 404).
  - "Reserved" ("Reserve throughput for predictable traffic, backed by an uptime SLA."; tombol "Talk to sales").
  - "Dedicated" ("An isolated endpoint tuned to your model and traffic, with performance targets in your SLA."; tombol "Bring us your workload").
  - "Batch" dengan tag "Coming soon" ("Asynchronous inference for large offline jobs."; tombol "Join the waitlist").

### Homepage — Technology (gelap)

- Label "BeaconStack TECHNOLOGY", heading "Why across-the-stack optimization matters", copy "The fastest setup is rarely a single switch. Kernel choices, serving-engine behavior, batching, quantization, hardware, and traffic shape all push on each other".
- Tiga langkah bernomor: "01 Find the Bottlenecks" ("The agent profiles the stack to see whether latency or throughput is coming from scheduling, decoding, kernels, memory pressure, or hardware fit."), "02 Try Many Paths" ("The agent generates candidate configurations across batching, decoding, quantization, engines, kernels, and hardware, and measures each one"), "03 Ship the Measured Winner" ("Deploy the fastest configuration on the target stack and continue profiling production traffic to identify bottlenecks as load, models, and hardware evolve").
- Grafik "BeaconStack" besar bertitik/halftone, dan grid empat kartu berjudul "An agent reasoning across interacting layers" / "Real performance is not won at a single layer":
  - "Heterogeneous by design" ("Model, decoding, engine, kernels, and hardware are tuned together against the outcome you care about"; chip "Verdant V200/V300", "Ardent A350X/A355X", "Cloudyard Trainer", "Searchwell TPUs").
  - "Custom kernels per traffic shape" ("Write fused ops, attention paths, GEMM variants, and decode kernels tuned to the model shape and hardware target"; chip "VCL", "ACL", "Tridex", "CKI").
  - "Engine configs per workload" ("Auto-tune serving engines for the specific model, traffic shape, memory pressure, and latency target"; chip "Scheduler", "KV cache", "Runtime").
  - "Decode strategy search" ("Compare speculative decoding, FP8 and FP4 quantization formats, batching strategies, and expert sharding for MoE models"; chip "Speculative Decode", "FP8/FP4", "Batching", "Expert Sharding").

### Homepage — final CTA + footer

- Label "YOUR WORKLOAD, OPTIMIZED", heading "Find the fastest configuration for your workload", copy "Bring your model and real traffic. BeaconStack profiles the full serving stack and deploys only verified improvements.", tombol "Bring us your workload".
- Footer hitam (lihat §2). Tidak ada foto orang yang terlihat di homepage; visual berupa pita awan piksel, grafik "BeaconStack" bertitik/halftone, grafik garis dan panel angka kecil — diagram/panel berlabel bukan foto.

### /blog

- Halaman gelap/hitam, heading "BeaconStack Blog Posts", tautan pill "Codehub", "Linkline", "Chirp".
- Grid dua kolom berisi 25 post, bertanggal 14 July 2025 sampai 1 September 2026, masing-masing kartu dengan gambar lukisan/artwork (panel berlabel di replika), penulis, tanggal, judul dan excerpt.
- Kartu pertama yang terlihat: "BeaconStack Raises $40M Series A to Build AI That Optimizes AI" (Emil Anders, September 1, 2026); "Is memory the moat? Running Orca K3 at ~952 tok/s/node…" (Ivo Yen, July 31, 2026); "Performance per dollar is getting faster and cheaper" (Ivo Yen, July 3, 2026 — "How we served Lumen-5.2 on Ardent A355X at 2626 tok/s/node and 213 tok/s single stream at over 2x lower cost than previous-gen flagship GPUs."); "The Inference Alpha: Maximizing Frontier Models on Ardent" (Bala Varma and BeaconStack Team, June 10, 2026); dan, tertua, "Introducing Chip Benchmark…" dan "Unlocking Ardent MI300X for High-Throughput, Low-Cost LLM Inference" (keduanya BeaconStack Team, July 14, 2025).
- Judul lain yang terlihat: "Announcing our Seed Round" (April 14, 2026 — "BeaconStack has raised $4 million in seed funding led by Half Century Ventures"), "Introducing KernelYard", "Workspaces: GPU Compute for Your Coding Agent", "Introducing the BeaconStack Extension for popular code editors".
- Footer hitam yang sama dengan homepage.
- Angka "$40M" (pendanaan Series A) dan "$4 million" (seed) adalah angka pendanaan, BUKAN harga.

### /careers (redirect off-site ke Hirepost)

- /careers redirect ke https://beaconstack.example judul "BeaconStack Jobs". Halaman mula-mula tampak putih kosong, lalu termuat sebagai papan lowongan Hirepost putih polos.
- Heading "Open Positions(10)", filter Department, Employment, Location dan Location Type, dan catatan "No filters applied".
- Semua 10 peran adalah San Francisco, Full time, On-site: Engineering (4) — "Member of Technical Staff", "Member of Technical Staff, Deployed", "Member of Technical Staff, Platform", "Member of Technical Staff, Security"; Go To Market (2) — "Account Executive, AI Native", "Developer Advocate"; Operations (4) — "Compliance Lead", "Head of Finance", "Head of Talent", "Operations, Compute".
- Snippet gaji "$250K" ditampilkan untuk "Member of Technical Staff", dengan "Offers generous equity. Fully covered medical, dental and vision. Daily lunch and dinner." dan "$1K/month housing stipend for employees living in San Francisco. Unlimited PTO." dalam snippet peran itu.
- Angka "$350-450K OTE" hanya muncul di teks halaman careers saat load pertama (tampaknya snippet Account Executive) dan TIDAK terkonfirmasi di screenshot atau tampilan daftar bersih — JANGAN ditampilkan sebagai fakta terverifikasi.
- Footer: "Powered by Hirepost", "Privacy Policy", "Security", "Vulnerability Disclosure".

### Halaman 404 (×3: /pricing, /about, /contact)

- Halaman hitam dengan "404" besar bertitik/halftone, heading "Page not found" dan tautan "Back to Main". Tidak ada header, footer, harga atau konten lain yang terlihat.

## §8. KOMPONEN & INTERAKSI

- Carousel testimoni: kontrol "Pause" dan "Next" terlihat; kutipan tidak teramati benar-benar berganti — auto-rotation tidak terverifikasi. Replika pakai carousel manual dengan kontrol Pause/Next, jangan klaim autoplay.
- Marquee logo pelanggan: kontrol "Pause logo animation" terlihat; gerakan marquee tidak teramati atau ditiming — replika pakai marquee CSS dengan kontrol Pause, jangan klaim gerakan terverifikasi.
- Strip hero "230 / 315 / 400 TOK/S" dan grafik "380/s" statis di screenshot; tidak ada animasi hitung yang ditiming.
- Halaman careers sempat menampilkan layar putih kosong sebelum kontennya muncul; delay tidak ditiming.
- Dropdown header (Product / Company) tidak dibuka; toggle bulan/tema tidak dipakai.
- Tidak ada loader/spinner yang terlihat. Tidak ada video autoplay. Tidak ada efek hover yang dites.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Kontrol Pause/Next carousel testimoni | Page load | Area kutipan berputar dengan kontrol 'Pause' dan 'Next' terlihat | 0.62s cubic-bezier(.33,.02,.16,1) (slide kutipan, --quote-slide-ms) | Terverifikasi |
| 2 | Carousel testimoni auto-rotate | Otomatis | Kutipan tidak teramati benar-benar berganti; auto-rotation tidak terverifikasi | 9s (interval rotasi kutipan, --quote-interval default, quote-ring) | BELUM terverifikasi |
| 3 | Kontrol 'Pause logo animation' | Page load | Baris logo pelanggan dengan kontrol 'Pause logo animation' terlihat | 40s linear infinite (marquee logo yang dijeda kontrol Pause, marquee-scroll) | Terverifikasi |
| 4 | Marquee logo bergerak | Otomatis | Gerakan marquee tidak teramati atau ditiming | 40s linear infinite (marquee-scroll) | BELUM terverifikasi |
| 5 | Animasi hitung strip hero TOK/S | Page load | Strip '230 / 315 / 400 TOK/S' statis di screenshot; tidak ada animasi hitung yang ditiming | 8s linear infinite, paused di CSS (traffic-node/traffic-translate, digerakkan JS) | BELUM terverifikasi |
| 6 | Animasi grafik '380/s' | Page load | Grafik garis 'FUSED / TUNED / RE-TUNED / ADAPTED' statis di screenshot | 8s linear infinite (curve-fused/tuned/retuned/adapted/signal) | BELUM terverifikasi |
| 7 | Halaman careers blank putih sebelum konten | Page load | Halaman careers sempat putih kosong sebelum papan Hirepost termuat; delay tidak ditiming | tidak tercatat | Terverifikasi |
| 8 | Animasi scroll | Scroll | Section muncul saat di-scroll; tidak ada animasi scroll yang ditiming atau diverifikasi terpisah | tidak tercatat | BELUM terverifikasi |
| 9 | Efek hover | Hover | Hover tidak dites saat observasi | 0.2s ease-out (opacity/transform) | BELUM terverifikasi |
| 10 | Loader / spinner | Page load | TIDAK ADA loader atau spinner yang terlihat saat load awal atau reload | tidak tercatat | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 6 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §9. ALUR

- Tidak ada form, keranjang atau checkout yang teramati. Tombol "Start building", "Talk to sales", "Bring us your workload", "Join the waitlist" tidak diklik — tujuannya tidak terverifikasi.
- /careers: filter Department/Employment/Location/Location Type (tidak diklik) → daftar 10 peran.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Tampilan mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- TIDAK ADA tabel harga — "Pay per token" tanpa angka; URL /pricing adalah 404.
- Tidak ada harga token atau angka mata uang lain selain angka pendanaan ("$40M" Series A, "$4 million" seed) dan snippet gaji careers ("$250K", "$1K/month housing stipend") — semuanya BUKAN harga produk.
- Tidak ada form kontak di /contact — /contact adalah 404. Satu-satunya detail kontak yang terlihat adalah hello@beaconstack.example di footer.
- Tidak ada foto orang di homepage.
- Tidak ada loader/spinner yang terlihat. Tidak ada dialog cookie yang terlihat.
- Tidak ada video autoplay.

## §12. YANG BELUM PASTI

- Auto-advance carousel testimoni, gerakan marquee logo, animasi counter hero, animasi scroll dan hover state tidak ditiming atau diverifikasi sebagai bergerak — hanya keberadaan kontrol Pause/Next-nya.
- Angka "$350-450K OTE" hanya dari teks halaman (tidak terkonfirmasi di screenshot) — tidak ditampilkan sebagai fakta terverifikasi.
- Isi post blog individual dan deskripsi/gaji pekerjaan (selain snippet "$250K" dan "$1K/month") tidak dibuka — tidak terverifikasi.
- Label "NG S25" tidak terlihat di halaman mana pun yang dikunjungi.
- Tujuan tautan header/footer ("Pricing", "Product", "Company", "Open App", "Bring us your workload", "Start building", "Back to Main", tautan post blog dan pekerjaan) tidak terverifikasi dengan mengklik.
- Halaman 404 tidak di-scroll melampaui viewport pertama.
- Nama font, nilai warna persis, dan perilaku mobile tidak terverifikasi.
