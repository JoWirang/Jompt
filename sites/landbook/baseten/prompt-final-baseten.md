Bangun ulang website OrbitDesk Craft agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — OrbitDesk Craft

- URL: https://orbitdeskcraft.example
- Jenis situs: Platform inferensi / training / eksekusi AI
- Tanggal observasi: 27 Nov 2026 (06:36–06:41 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali, di-scroll dari atas ke bawah; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: OrbitDesk Craft
- URL: https://orbitdeskcraft.example
- Jenis situs: Platform AI inference / training / execution
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (06:36–06:41 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage scrolling panjang. /pricing termuat penuh, /blog termuat penuh, /careers redirect ke /resources/careers/, /about redirect ke /resources/careers/ (TIDAK ADA halaman About terpisah), /contact 404 tanpa redirect.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (tanpa redirect) |
| Pricing | /pricing/ | Termuat penuh |
| About | /about | Redirect ke /resources/careers/ — TIDAK ADA halaman About terpisah |
| Blog | /blog/ | Termuat penuh |
| Contact | /contact/ | 404 ("No deployments here"), URL tidak berubah, TIDAK ADA footer/form |
| Careers | /resources/careers/ | Redirect dari /careers, termuat penuh |

- Header HANYA di atas (TIDAK permanently fixed): hilang saat scroll ke bawah, muncul saat kembali ke atas. Dropdown Products dan Resources TIDAK dibuka — JANGAN bangun konten dropdown.
- TIDAK ADA loader/spinner. TIDAK ADA dialog cookie di halaman mana pun.

## §3. DESAIN GLOBAL

- Latar putih, teks sans-serif hitam, frame/border titik-titik abu-abu halus di tepi kiri dan kanan halaman.
- Aksen pastel: hijau pucat, pink pucat, lilac, biru pucat, peach.
- Tombol persegi hitam dengan segitiga putih kecil mengarah ke kanan; tombol sekunder putih/outline.
- Judul besar sans-serif hitam; label section huruf kapital kecil.

## §4. HEADER (HOMEPAGE)

- Header putih di atas halaman, TIDAK fixed: wordmark "OrbitDesk Craft" + pixel-block (teks saja) di kiri; menu Products (dropdown), Security, Research, Resources (dropdown), Customers, Pricing, Models + Docs; kanan "Log in" (pale green-grey) dan "Get started" (hitam). TIDAK diklik.
- Header menghilang saat scroll ke bawah dan muncul kembali saat kembali ke atas.

## §5. HOMEPAGE

### Hero
- H1 "The open frontier is built on OrbitDesk Craft" (letter-by-letter reveal saat load; "T" dari "The" dan "t" dari "frontier" sempat samar/tidak ada di beberapa screenshot — tertangkap di tengah siklus).
- Subheadline diringkas: platform untuk membangun di frontier terbuka.
- Tombol "Start building" (hitam) dan "Talk to an engineer" (putih/outline). TIDAK diklik.
- Strip tab produk: Dedicated Inference, Model APIs (terpilih default), Training, Sandboxes, Grid. Panel terpilih: "Model APIs — Production-ready APIs for frontier models on day zero." Hanya panel Model APIs yang dibangun; tab lain TIDAK diklik dan TIDAK terverifikasi.
- Visual hero besar beranimasi: grid isometrik pastel (tile pink/lilac/hijau pucat/biru/peach) + blok 3D pink/ungu berlabel "Model APIs" / "PLAYGROUND" / "MODEL LIBRARY" (nama model berputar: Nemotron, DeepSeek, Kimi, Muse, GLM) + blok metrik (panel berlabel + animasi CSS bergilir): metrik GLM "300 tok/s, 0.2s" → Nemotron "570 tok/s, 0.15s" → DeepSeek "1000 tok/s, 0.85s"; angka tengah 12.5k → 9.6k → 12.6k requests/min; prompt Playground "Summarize this article" → "Write a launch tagline". Durasi TIDAK ditiming.
- 5 swatch warna kecil di kiri bawah visual; tile logo pelanggan tumpang tindih di kanan bawah: ABRIDGE, Canva, Cognition (teks saja).

### Logo pelanggan
- 2 baris, 15 nama (tile pastel, teks saja): Abridge, Canva, Cognition, Coinbase, Cursor, Datadog, Duolingo, Harvey, HubSpot, Jump Trading, Lovable, Navan, Ramp, Vercel, Wayfair. Beberapa tile kosong/loading di capture pertama, terisi setelah reload.

### Statement
- H2 "Scale beyond the frontier with intelligence that is durable: data you own, costs you can control, and compute that scales with you." + paragraf diringkas.

### Our Products
- H2 "Built for every AI workload" + 5 tab yang sama (Dedicated Inference terpilih default). Panel: "Scale custom models with performance tuned to your workload." + kutipan Brian Lamattina, VP of Engineering (terpotong di tampilan) + "Explore Dedicated Inference" (TIDAK diklik) + visual "cube city" isometrik di atas grid hijau pucat + blok hijau kode ".yaml GLM-5.3 Dedicated in…" (panel berlabel). Hanya panel Dedicated Inference yang dibangun; tab lain TIDAK terverifikasi.

### Outcomes
- H2 "Keep serving when it matters most." + "Deliver 99.99% uptime with resilient infrastructure, multi-cloud capacity, and failover to keep you running." + label "OUTCOMES" + tab Reliability (terpilih) / Capacity / Latency / Performance / Developer velocity. Panel Reliability: OpenEvidence (AI-powered medical-information search), kutipan Zachary Ziegler, Co-Founder and CTO (awal saja) + "Read customer story" (TIDAK diklik) + statistik "END-TO-END LATENCY 160ms", "FASTER DEPLOYMENTS 6x" + kutipan HubSpot di teks halaman. Hanya panel Reliability yang dibangun; tab lain TIDAK terverifikasi.

### Blog preview
- Label "READ MORE ON THE BLOG" + 3 kartu (panel berlabel, TIDAK diklik): "Building multi-cloud capacity management at OrbitDesk Craft" oleh William Lau, Colin McGrath, Phil Howes, Rachel Rapp; "Latent delivers pharmaceutical search with 99.999% uptime on OrbitDesk Craft"; "How Zed is reimagining the code editor from the ground up".

### Final CTA
- H2 "Built to scale. Ready to serve." + tombol "Start deploying" / "Talk to an engineer" (TIDAK diklik) + statistik UPTIME 99.99%, CLOUD PROVIDERS 20+, DAILY INFERENCE CALLS 16B+.

## §6. FOOTER

- Footer gelap (hijau hampir hitam): heading "The open frontier is built on OrbitDesk Craft" + 4 kolom PRODUCTS / RESOURCES / LEGAL / DEVELOPER (TIDAK diklik) + "All systems normal" + GitHub / LinkedIn / X + wordmark "OrbitDesk Craft" putih raksasa terpotong (teks saja) + "© 2026 OrbitDesk Craft".
- TIDAK ADA alamat pos / email / telepon di footer — JANGAN karang.

## §7. PRICING (pricing.html — dari /pricing/)

- Judul browser sama dengan judul generik homepage. H1 "Pricing that scales with you. From your first token to your trillionth." + subtext diringkas.
- 2 kartu: "PAY AS YOU GO — Start building today" (Usage-based pricing; Scale up or down anytime; Access across the OrbitDesk Craft platform; tombol "View pricing") dan "PRODUCTION SCALE — Secure capacity for production" (Volume discounts; Reserved and priority compute; Capacity planning and custom terms; tombol "Talk to us"). TIDAK diklik.
- Tabel harga persis (dolar per 1 juta token kecuali dinyatakan lain — tulis "$" saja):
  - Model APIs — bison-1 $0.10 input; groundhog-1 $0.035; mammoth-1 $0.10; elephant-1 $0.035; joey-1 $0.01 (cached/output "—"); Beam $0.40 / $0.04 cached / $1.20 output; Muse Spark Open $1.25 / $0.15 / $4.25; GLM-5.3 $1.40 / $0.14 / $4.40; GLM-5.3 Fast $2.10 / $0.21 / $6.60; Kimi K3 $3.00 / $0.30 / $15.00; DeepSeek V4.1 Flash $0.30 / $0.007 / $1.20.
  - Dedicated Inference compute — T4 16 GiB VM $0.01052/min (~$0.6312/jam); L4 24 GiB VRAM $0.01414 ($0.8484/jam); A10G 24 GiB VM $0.02012 ($1.2072/jam); A100 80 GiB VRAM $0.06667 ($4.00/jam); H100 MIG 40 GiB VRAM $0.0625 ($3.75/jam); H100 80 GiB VRAM $0.10833 ($6.50/jam); B200 180 GiB VRAM $0.16633 ($9.98/jam); CPU 1x2 $0.00058/min ($0.0348/jam) sampai 16x64 $0.01382/min ($0.8292/jam).
  - Training "Serverless Loops" "20% off for limited time", mis. GLM-5.3 prefill $3.02, prefill cached $0.60, sample $9.72, train $11.66.
  - Sandboxes runtime — CPU $0.0655 / vCPU / jam; Memory $0.0211 / GiB RAM / jam; Snapshots $0.20 / GiB / bulan; Volumes $0.16 / GiB / bulan; Images stored $0.045 / GiB / bulan; Builds "same price as a sandbox".
- Penutup "Secure capacity and pricing" + "Start deploying" / "Talk to an engineer" (TIDAK diklik). TIDAK ADA form.

## §8. BLOG (blog.html — dari /blog/)

- Judul browser sama dengan judul generik homepage. Label "BLOG" + H1 "Inference engineering".
- Artikel featured "How we secure 100+ clusters across 20+ clouds" (Security; ilustrasi blok isometrik — panel berlabel; penulis Stephen Day, Hao Wu).
- Kartu samping: "Open-weight models beat the closed frontier on legal tasks with Harvey" (News), "Meet bison-1 and groundhog-1, frontier American decision models" (AI Models), "OrbitDesk Craft is now available on Microsoft Foundry" (News).
- Kotak pencarian "FIND A POST" (field "Search" + "Submit search" — TIDAK digunakan; replika tampilkan field non-fungsional).
- Filter "BY CATEGORY": All, Research, Inference optimizations, Security, AI engineering, Infrastructure, News, Community, AI models, Product, Foundations (TIDAK diklik).
- Kartu artikel lebih lanjut: "Least-privilege access for inference workloads", "Deploy private Hugging Face models without sharing your access token", "Post-train your own medical ASR model to outperform the frontier", "Deferred tool loading: Make your agent 62.5% cheaper without changing your model or harness", "Improved controls for the new era of cyberattacks".
- Tombol "Load more" (TIDAK diklik) + CTA penutup "Bring open models to production today." + "Get started" (TIDAK diklik).
- Beberapa thumbnail kecil masih placeholder hijau pucat saat capture. TIDAK ADA form lain.

## §9. 404 (404.html — dari /contact)

- Halaman 404 di /contact/ (URL tidak berubah, tanpa redirect). Judul browser sama dengan judul generik homepage.
- Hanya header standar + region 404 — TIDAK ADA footer dan TIDAK ADA form.
- Teks 404 verbatim: heading "No deployments here", body "This page may have moved, or the URL might be off.", tombol "Back to home" (TIDAK diklik).
- Visual: halaman putih dengan frame border titik-titik + watermark "404 404 404…" raksasa sangat samar berulang di atas dan bawah.

## §10. CAREERS (careers.html — dari /careers → /resources/careers/)

- Judul browser "Careers at OrbitDesk Craft". H1 "Inference will be the largest market ever created".
- 3 foto tim besar (berlabel "Hackathon", 8 gambar di region — panel berlabel) + label "JOIN US" + H2 yang dimulai "The future won't be a few massive models built by a handful of labs. It'll be millions of specialize[d]…" + teks diringkas.
- Section "Open Roles" + kotak pencarian "Find a role" + "Submit search" (TIDAK digunakan).
- Filter "BY DEPARTMENT" (All, Engineering, Sales, Design, Marketing, Security, Talent, Solutions Architecture, People, Data and Analytics, Finance, Revenue Operations, Compute, G&A, Product, Legal) dan "BY LOCATION" (All, San Francisco, Toronto, New York, Montreal, Seattle, Remote, London, EMEA, Santa Clara, Westlake) (TIDAK diklik).
- 112 tautan role, mis. "Software Engineer - Dedicated Inference", "Forward Deployed Engineer", "Site Reliability Engineer", "Base Labs Research Scientist", "Account Executive - AI Native", "Brand Designer", "Security Engineer", "Product Manager, Inference Platform" — masing-masing lokasi + label "Apply" (TIDAK diklik).
- TIDAK ADA field application form di halaman listing. /about juga redirect ke halaman ini — TIDAK ADA halaman About terpisah.

## §11. FORMULIR

- TIDAK ADA form yang terisi/dikirim di situs ini selama observasi. Kotak pencarian blog dan careers hanya ditampilkan non-fungsional.

## §12. CATATAN & ANOMALI

- Header TIDAK permanently fixed (hilang saat scroll ke bawah, muncul saat kembali ke atas) — replika pakai header non-fixed.
- Dropdown Products dan Resources TIDAK dibuka — isinya TIDAK terverifikasi dan TIDAK dibangun.
- Hanya panel tab terpilih yang dibangun di hero (Model APIs), Our Products (Dedicated Inference), dan Outcomes (Reliability); panel tab lain TIDAK terverifikasi.
- Beberapa tile logo pelanggan kosong/loading di capture pertama, terisi setelah reload.
- Beberapa thumbnail blog masih placeholder hijau pucat saat capture.
- Animasi hero (metrik bergilir + letter-by-letter reveal) TIDAK ditiming durasinya.
- /about redirect ke /resources/careers/ (juga tujuan /careers) — TIDAK ADA halaman About terpisah.
- /contact adalah 404 tanpa footer dan tanpa form.
- Harga ditulis dengan "$" saja, tanpa kode mata uang tiga huruf.


### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Visual hero isometrik bergilir (metrik + Model Library + prompt Playground) | Load otomatis | Metrik bergilir GLM 300 tok/s ke Nemotron 570 tok/s ke DeepSeek 1000 tok/s; angka tengah 12.5k ke 9.6k ke 12.6k requests/min; prompt Playground berganti | 0.3s ease-out (panel reveal); interval gilir tidak ada di CSS | Terverifikasi |
| 2 | Headline hero letter-by-letter reveal | Load | Huruf muncul satu per satu; huruf T dari The dan t dari frontier sempat samar | 0.2s–0.3s ease-out (reveal); stagger per huruf tidak ada di CSS | Terverifikasi |
| 3 | Header hilang saat scroll ke bawah, muncul saat kembali ke atas | Scroll | Header menghilang lalu muncul kembali | 0.5s cubic-bezier(.22,1,.36,1) (header revealing) | Terverifikasi |
| 4 | Tile logo pelanggan kosong lalu terisi setelah reload | Load / reload | Tile blank lalu terisi | Tidak ditiming | Terverifikasi |
| 5 | Tab produk berganti panel | Klik tab | Panel berganti (Dedicated Inference / Model APIs / Training / Sandboxes / Grid) | 0.3s ease-out (panel reveal) | BELUM terverifikasi |
| 6 | Tab Outcomes berganti panel | Klik tab | Panel berganti (Reliability / Capacity / Latency / Performance / Developer velocity) | 0.3s ease-out (panel reveal) | BELUM terverifikasi |
| 7 | Tab dan kartu blog preview | Klik | Kartu artikel terbuka | 0.3s ease-out (card-in) | BELUM terverifikasi |
| 8 | Hover tombol dan tautan | Hover | Keadaan hover tidak diuji | 0.2–0.4s ease-out / 0.4s cubic-bezier(.75,0,.1,.99) | BELUM terverifikasi |
| 9 | Video autoplay di hero | Tidak ada pemicu | Tidak ada video autoplay di situs | 0 <video> di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 4 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://orbitdeskcraft.example — dicek terminal 27 Nov 2026, homepage 255.610 byte, CSS 5 file, total 325.813 karakter (+ 34.778 karakter inline di homepage = 360.591 karakter total).
- Font: Beausite Classic (Clear / Medium / Regular — file woff2 BeausiteClassic_Clear-s.p.1hfaax--6drv3.woff2, BeausiteClassic_Medium-s.p.1s_bc2_if7kcb.woff2, BeausiteClassic_Regular-s.p.2scan0keztda4.woff2) + Geist Mono Regular. Variabel: --beausite:"beausite", "beausite Fallback", Arial, sans-serif.
- Warna token: --color-black #000000, #08090c, #242424, #ffffff; pastel --color-green #19E76E, --color-pink #FFA9FD, --color-lightGreen #D7FACE, --color-lightPink #F4E7F2, --color-lightBlue #D4EBFF, --color-gold #FFBE4D, --color-lightGold #FFEDC4, --color-blue #3DA6FF, --color-darkBlue #0065AD.
- Prompt box / elemen utama: tidak ada prompt box; header .hqRQYa_header[data-state=revealing] transition transform 0.5s cubic-bezier(.22,1,.36,1); H1 .aHQAWq_heading, font Beausite, 56px / clamp(3.5rem,7.6cqw,6.5rem) = 56–104px, line-height 1, letter-spacing -.02em/-.03em.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
| Panel reveal (hero/panel) | 0.3s | ease-out | .G20tUW_panel / .mqeW9a_panel / .EUNeWW_panel — animation .3s ease-out panel-reveal (opacity 0→1) |
| Kartu reveal | 0.2s | ease-out | @media (prefers-reduced-motion:no-preference) — animation .2s ease-out ybiTEG_reveal-card (opacity + translateY 6px→0) |
| Card-in | 0.3s | ease-out | .ruDdUW_card — animation .3s ease-out both ruDdUW_card-in |
| Blink (kursor) | 1s | steps(2,jump-none) infinite | .Ua8AtW_blinking — animation 1s steps(2,jump-none) infinite Ua8AtW_blink (opacity 1→0) |
| Header muncul kembali | 0.5s | cubic-bezier(.22,1,.36,1) | .hqRQYa_header[data-state=revealing] — transition transform .5s |
| Hover / transisi umum | 0.16–0.4s | ease-out / cubic-bezier(.75,0,.1,.99) | transition background-color .16s/.2s/.3s/.4s ease-out; cubic-bezier(.75,0,.1,.99) 23× |
| Video | 0 <video> di HTML mentah | — | homepage.html |
- Layout & mobile: breakpoint min-width 801px (desktop, 481×), max-width 800.98px (mobile), 1025px, 1200px; grid-gutter .625rem/1.5rem; H1 56px / clamp 56–104px; prefers-reduced-motion: reduce 53 aturan.
- Yang BELUM TERAMATI: interval pergiliran metrik hero (JS, tidak ada di CSS); durasi loader (tidak ada loader di situs — konsisten dengan observasi); durasi tile logo pelanggan terisi (tidak ada aturan khusus di CSS); kelas marquee ada di CSS (._5sJn8a_marquee) tapi tanpa keyframe durasi.
