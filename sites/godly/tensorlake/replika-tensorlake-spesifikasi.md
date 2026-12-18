# Spesifikasi Replika — LatticeCore Plus

- URL situs: https://latticecoreplus.example
- JENIS SITUS: SaaS / AI infrastructure — multi-halaman
- Tanggal observasi: 26 Nov 2026 (observasi live desktop oleh Agot, 09:21–09:25 +03)
- Tanggal build: 26 Nov 2026
- Catatan: semua nilai hex adalah perkiraan visual (tidak tercatat dari stylesheet asli).

## 1. IDENTITAS

- Nama situs: LatticeCore Plus (ditulis "LatticeCore Plus" di judul tab dan beberapa teks situs)
- URL: https://latticecoreplus.example
- Jenis situs: SaaS / AI infrastructure — sandboxes untuk AI agents (multi-halaman)
- Tanggal observasi: Kamis 26 Nov 2026, 09:21–09:25 +03, browser desktop, Environment 1
- Judul tab homepage: "LatticeCore Plus — Sandboxes for AI Agents"

## 2. PETA SITUS

Banyak halaman. Halaman utama yang ditiru:

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | https://latticecoreplus.example | HOME (header) |
| Pricing | https://latticecoreplus.example | PRICING (header/footer) |
| Blog | https://latticecoreplus.example | BLOG (header/footer) |
| Careers | https://latticecoreplus.example | CAREERS (header/footer) |
| Docs (pengantar sandboxes) | https://latticecoreplus.example | DOCS (header) |
| About | https://latticecoreplus.example | Tidak tertaut di header/footer; dibuka langsung → 404 polos |
| Contact | https://latticecoreplus.example | Tidak tertaut; dibuka langsung → 404 polos |

Halaman di balik sign-in ("DASHBOARD →") tidak dibuka dan tidak ditiru isinya. Link yang tidak dibuka: "TERMS", "PRIVACY", "DPA", "TRUST", "FAQ", "STATUS PAGE", post blog individual, sub-halaman Docs, link GitHub/Slack.

## 3. PALET WARNA

Perkiraan visual dari tampilan desktop (hex TIDAK tercatat dari stylesheet — perkiraan saja):

- Latar utama: gelap, mendekati hitam — perkiraan `#0A0A0B`
- Teks utama: putih / abu-abu sangat terang — perkiraan `#F2F2F2`
- Teks sekunder: abu-abu — perkiraan `#9A9AA0`
- Aksen hijau (indikator "● RUNNING", bar vertikal di bawah footer): hijau terang — perkiraan `#22C55E`
- Garis pemisah: abu-abu gelap — perkiraan `#26262A`
- Panel/kartu: abu-abu sangat gelap — perkiraan `#141416`

## 4. TIPOGRAFI

- Font display (H1 dan judul section): sans-serif grotesque, tebal sedang (medium/bold teramati), huruf besar-kecil campuran; H1 hero "Composable infrastructure for agents."
- Font isi: sans-serif regular, ukuran sedang, rata kiri.
- Font mono/label: monospace untuk label kecil huruf kapital (mis. "EXECUTION ENVIRONMENTS", "BENCHMARKS", "REMOTE DEV · WALKTHROUGH"), teks terminal, dan baris kode.
- Label section: huruf kapital semua, ukuran kecil, dengan pemisah "·" (mis. "HARBOR · EVALS & RL").
- Line-height: tidak tercatat.

## 5. LAYOUT UMUM

- Layout container terpusat dengan lebar maksimum (tidak tercatat persis); konten rata kiri di dalam container.
- Header satu baris: logo kiri, nav tengah, CTA kanan.
- Section berurutan vertikal dari atas ke bawah, dipisah garis tipis / jarak antar-section.
- Radius sudut: kecil (panel dan tombol cenderung kotak / radius kecil) — tidak tercatat persis.
- Footer: beberapa kolom link + baris brand/copyright + bar vertikal hijau di bawah footer.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://latticecoreplus.example)
1. Header/nav
2. Hero (H1, subtext, 3 tombol, tab kode + terminal)
3. "POWERING WORLD CLASS TEAMS" (logo pelanggan)
4. "EXECUTION ENVIRONMENTS" — "Give your agent a computer."
5. "BENCHMARKS" — "The fastest sandbox file system."
6. "HARBOR · EVALS & RL" — "Harbor integration for agents evals and RL rollouts."
7. "ORCHESTRATION" — "Sandbox-native orchestration for agents."
8. "REMOTE DEV" — "SSH in from any machine. The sandbox is your dev environment too." (termasuk panel walkthrough "REMOTE DEV · WALKTHROUGH ● 0:45")
9. "Sandbox integrations for the agents and harnesses you already run."
10. "BACKED BY" (Redpoint Ventures, Amplify Partners)
11. "DEPLOY & TRUST" — "Serverless developer experience in your cloud."
12. "THE SANDBOX DIGEST" (newsletter)
13. CTA akhir — "Ship agents faster with LatticeCore Plus."
14. Footer

### Pricing (https://latticecoreplus.example)
1. Header/nav
2. H1 "Find a plan to power your agentic solution."
3. Tabel plan (Free / Usage Credits / Pro / Enterprise)
4. Paket kredit (Credit packs)
5. Tarif meteran (metered rates)
6. GPU (NVIDIA H100)
7. Kalkulator pricing (interaktif)
8. FAQ Pricing (accordion)
9. H2 akhir "Start free. Add credits when you scale."
10. Footer

### Blog (https://latticecoreplus.example)
1. Header/nav
2. H1 "Engineering log." + subtext + statistik (EDITION Q4 · 2026, POSTS 51, AUTHORS 18)
3. Toggle "Switch to paper mode" / "DARK"
4. Post unggulan
5. Filter kategori
6. Daftar post + tombol "LOAD OLDER POSTS →"
7. Newsletter ("One dispatch per month from the LatticeCore Plus team — no spam.")
8. Footer (dengan kolom tambahan "PRODUCTS")

### Careers (https://latticecoreplus.example)
1. Header/nav
2. H1 "Build the OS for agentic applications." + "JOIN THE TEAM · HIRING · 2026" + statistik (OPEN ROLES 2, HQ SF, TEAM Global, REMOTE OK Yes)
3. "§01 · THE MISSION"
4. "§02 · WHAT WE'VE BUILT"
5. Benefit (termasuk "$200 / month stipend")
6. Stack teknologi
7. Daftar peran (001, 002)
8. Langkah hiring
9. Kontak (hello@latticecoreplus.example)
10. Footer

### Docs (https://latticecoreplus.example)
1. Header/nav Docs
2. H1 "Sandbox and Orchestration Infrastructure for Agents" + intro
3. Tab atas (Sandboxes, GitHub Actions, Cloud Volumes, Git Repositories, Orchestrate, Platform Features, API Reference, FAQ)
4. Contoh kode "tl sbx create"
5. "Ask a question" + tombol "Send message" (disabled) + "Was this page helpful?" (Yes/No)

### About / Contact
- Keduanya 404 polos: "This page could not be found."

## 7. PER SECTION

### 7.1 Homepage — Header/nav
- Logo: "LatticeCore Plus"
- Nav: "HOME", "BLOG", "PRICING", "CAREERS", "DOCS", "Community" (dropdown: "GitHub", "Slack community"), "TALK TO FOUNDER", "DASHBOARD →"

### 7.2 Homepage — Hero
- H1: "Composable infrastructure for agents."
- Subtext: "Isolated sandboxes, hosted Git, and a versioned filesystem for deploying agent harnesses, running RL rollouts and evals, and building CI that scales."
- Tombol hero: "GET STARTED FOR FREE →", "BOOK A DEMO", "COPY SETUP FOR MY AGENTS"
- Tab kode: "PYTHON sandbox.py", "TYPESCRIPT sandbox.ts", "CLI ~ $ LatticeCore Plus"
- Baris kode: "$ npm i @tensorlakeai/LatticeCore Plus", "GET API KEY →"
- Terminal hero: indikator "● RUNNING" dan baris cek:
  - "✓ sandbox created sbx_rhcj28c · LatticeCore Plus/ubuntu-minimal · 460 ms"
  - "✓ npm install (143 pkgs) · 1.7 s"
  - "✓ npm run build · compiled in 4.8 s"

### 7.3 Homepage — "POWERING WORLD CLASS TEAMS"
- Logo pelanggan: "Datadog", "Bespoke Labs", "Continual", "Fleet AI", "Indent.com", "Hercules", "Core Automation"

### 7.4 Homepage — "EXECUTION ENVIRONMENTS"
- Judul: "Give your agent a computer."
- Teks: "POSIX directory mounts and hosted Git so your agents never lose the work they produce."
- Poin: "A versioned filesystem you mount like a disk.", "Managed Git that scales to millions of repos.", "Store anything an agent produces. Version all of it." ("Generated code", "Generated artifacts", "Documents", "Session memory")
- Poin: "Suspend, resume, and copy a whole machine." ("Pause on idle. Wake in a second.", "Fork a running VM, memory and all.")

### 7.5 Homepage — "BENCHMARKS"
- Judul: "The fastest sandbox file system."
- Sub-label: "SQLite benchmark — 2 vCPU, 4 GB RAM, 100k inserts"
- Baris benchmark (persis):
  - "LatticeCore Plus 2.45s 1.0×"
  - "VERCEL 3.00s 1.2×"
  - "E2B 3.92s 1.6×"
  - "MODAL 4.66s 1.9×"
  - "DAYTONA 5.51s 2.2×"
- Metrik: "FSYNC 4.1×", "SEQ WRITE 2.8×", "RAND READ 1.9×", "COLD START 84ms"

### 7.6 Homepage — "HARBOR · EVALS & RL"
- Judul: "Harbor integration for agents evals and RL rollouts."
- Poin: "Run your Docker image, unchanged", "Pre-published, boots in seconds", "Snapshot & scale rollouts", "1.7× faster than the next best provider."

### 7.7 Homepage — "ORCHESTRATION"
- Judul: "Sandbox-native orchestration for agents."
- Teks: "Once sandbox usage turns into a real application, Orchestrate coordinates it."

### 7.8 Homepage — "REMOTE DEV"
- Judul: "SSH in from any machine. The sandbox is your dev environment too."
- Poin: "PORTABLE IDENTITY", "SUSPEND ON IDLE", "STATE SURVIVES RESUME", "PTY OVER WEBSOCKET"
- Panel walkthrough (BUKAN video): "REMOTE DEV · WALKTHROUGH" "● 0:45" menampilkan layar VS Code ("VISUAL STUDIO CODE", "OPENING REMOTE…"). Tidak ada tombol play yang tercantum atau diklik; "0:45" hanya label yang ditampilkan, bukan durasi pemutaran yang terverifikasi.

### 7.9 Homepage — Integrasi
- Judul: "Sandbox integrations for the agents and harnesses you already run."
- Daftar: "Claude Managed Agents", "Harbor", "Scale AI AgentEnv", "OpenCode", "Crabbox", "Devin Outposts", "Cursor Cloud Agents", "DeepSeek Harness"

### 7.10 Homepage — "BACKED BY"
- "Redpoint Ventures", "Amplify Partners"

### 7.11 Homepage — "DEPLOY & TRUST"
- Judul: "Serverless developer experience in your cloud."
- Label: "COMPLIANCE SOC 2 · HIPAA"
- Teks: "Bring LatticeCore Plus into your cloud.", "Security built for agentic workflows." ("Firecracker isolation", "Tracing & observability", "SOC 2 Type II · HIPAA")

### 7.12 Homepage — "THE SANDBOX DIGEST" (newsletter)
- Judul: "THE SANDBOX DIGEST"
- Teks: "Subscribe for release notes, benchmarks, deep dives.", "ONE DISPATCH PER MONTH · NO SPAM"
- Form: textbox placeholder "hello@latticecoreplus.example" (wajib) dan tombol "SUBSCRIBE →" (tidak diisi)

### 7.13 Homepage — CTA akhir
- Judul: "Ship agents faster with LatticeCore Plus."
- Kode: "$ pip install LatticeCore Plus", "# or: npm i @tensorlakeai/LatticeCore Plus"
- Tombol: "GET STARTED FOR FREE →", "READ THE DOCS"

### 7.14 Homepage — Footer
- Logo "LatticeCore Plus"
- Baris: "[ LatticeCore Plus INC. ] HQ: SF / TEAM: GLOBAL_" (dengan kursor berkedip/garis bawah)
- Copyright: "© 2026 LatticeCore Plus INC. ALL RIGHTS RESERVED."
- Kolom "DEVELOPERS": "DOCS", "FAQ", "STATUS PAGE", "GITHUB"
- Kolom "COMPANY": "BLOG", "PRICING", "CAREERS"
- Kolom "LEGAL": "TRUST", "TERMS", "PRIVACY", "DPA"
- Bar vertikal hijau di bawah footer.
- Tidak ada alamat jalan, email, atau telepon di footer.

### 7.15 Pricing — H1 dan plan
- Judul tab: "Pricing — LatticeCore Plus"
- H1: "Find a plan to power your agentic solution."
- Label halaman: "COMPARE PLANS · ALL PRICES IN USD" (frasa ini dikutip di spesifikasi/laporan saja; TIDAK ditulis di build)
- Plan:
  - "Free" — "$0" "FOREVER" ("1 sandbox at a time", "1 vCPU · 1 GB RAM · 10 GB disk", "Up to 2 hours")
  - "Usage Credits" — "$5" "STARTING CREDIT PACK" ("$5–$20 prepaid packs", "500–2,000 CUs · $0.01 per CU")
  - "Pro" "MOST POPULAR" — "$250" "PER BILLING CYCLE" ("INCLUDES 25,000 CU ($250 OF USAGE) PER BILLING CYCLE. ADDITIONAL USAGE IS BILLED AT $0.01 PER CU")
  - "Enterprise" — "Custom" "QUOTE"
- Paket kredit: "$5" "500 CUS", "$10" "1,000 CUS", "$20" "2,000 CUS"; "1 CU = $0.01"
- Tarif meteran: Active CPU "$0.07" (on-demand) / Pro "$0.042" per core-hour; "1 GB RAM" "$0.015" / "$0.009" per jam; Disk "$0.0002" / "$0.0001" per GB-jam; Snapshot storage "$0.07" per GB-bulan.
- GPU: "NVIDIA H100" "$3.95" "PER GPU-HOUR"
- Tidak ada harga € atau £ yang terlihat.

### 7.16 Pricing — Kalkulator
- Input (nilai default yang ditampilkan): "Sandbox sessions per month" 3000, "Average session length" 25 (menit), "vCPU per sandbox" 2 core, "RAM per sandbox" 4GB, "Disk per sandbox" 20GB, "CPU actively executing" 30%, "Snapshots retained" 0GB.
- Hasil default yang ditampilkan: "ON-DEMAND · TOTAL $132.50" "13,250CU", "PRO · TOTAL $250.00" "7,900CU".
- Slider memperbarui total saat diubah (slider tidak diubah saat observasi).

### 7.17 Pricing — FAQ dan H2 akhir
- FAQ Pricing — tombol accordion, mis. "How do Usage Credits work? +", "What does Pro include? +" (jawaban tidak dibuka saat observasi)
- Email FAQ: "hello@latticecoreplus.example"
- H2 akhir: "Start free. Add credits when you scale."

### 7.18 Blog
- Judul tab: "Engineering Log — The LatticeCore Plus Blog"
- H1: "Engineering log."
- Subtext: "Dispatches from the LatticeCore Plus runtime team — how we build the sandbox layer under five million agent workloads…" (terpotong di tampilan)
- Statistik: "EDITION Q4 · 2026", "POSTS 51", "AUTHORS 18"
- Toggle: "Switch to paper mode" / "DARK" (tidak diklik)
- Post unggulan: "A sandbox that holds a whole environment", "OCT 14, 2026", "6 MIN READ", "Shanshan Wang"
- Filter: "ALL [23]", "ENGINEERING [22]", "RESEARCH [0]", "PRODUCT [1]", "COMPANY [0]", "COMMUNITY BUILDS [28]"
- Tombol: "LOAD OLDER POSTS →" (tidak diklik)
- Newsletter blog: "One dispatch per month from the LatticeCore Plus team — no spam."
- Footer blog menambahkan kolom "PRODUCTS" ("SANDBOXES", "TOOL EXEC", "RL ENVS", "ORCHESTRATION", "BYOC") dan baris "© 2026 LatticeCore Plus INC.", "BUILT IN SF · SHIPPED GLOBALLY"
- Satu-satunya harga di Blog: "37¢ per Batch" di judul sebuah community-build (judul lengkap tidak tercatat).

### 7.19 Careers
- Judul tab: "Careers — LatticeCore Plus"
- H1: "Build the OS for agentic applications."
- Label: "JOIN THE TEAM · HIRING · 2026"
- Statistik: "OPEN ROLES 2", "HQ SF", "TEAM Global", "REMOTE OK Yes"
- "§01 · THE MISSION" — "Unlock your data — wherever it lives."
- "§02 · WHAT WE'VE BUILT" — "A compute engine from the ground up, in Rust."
- Benefit termasuk: "$200 / month stipend" (daftar benefit lengkap tidak tercatat)
- Stack: "RUST · FIRECRACKER · S3 · POSTGRES · TYPESCRIPT · PYTHON · REACT · KUBERNETES"
- Peran: "001 Senior Product Engineer", "002 Distributed Systems Engineer", keduanya "ENGINEERING REMOTE FULL-TIME APPLY →"
- Langkah hiring: "Intro call 20 MIN", "Technical deep-dive 90 MIN", "Team & values 2 HRS", "Offer 72 HRS"
- Kontak: "hello@latticecoreplus.example"

### 7.20 Docs (pengantar sandboxes)
- Judul tab: "LatticeCore Plus Documentation"
- H1: "Sandbox and Orchestration Infrastructure for Agents"
- Intro: "LatticeCore Plus provides isolated MicroVM sandboxes that boot in hundreds of milliseconds…" (terpotong)
- Tab atas: "Sandboxes", "GitHub Actions", "Cloud Volumes", "Git Repositories", "Orchestrate", "Platform Features", "API Reference", "FAQ"
- Contoh kode: "tl sbx create"
- Form: textbox "Ask a question", tombol "Send message" (disabled), tombol "Yes" / "No" di bawah "Was this page helpful?"
- Tidak ada harga di halaman itu.

### 7.21 About / Contact — 404
- https://latticecoreplus.example → "404" polos / "This page could not be found."
- https://latticecoreplus.example → "404" polos yang sama / "This page could not be found."
- Tidak ada form kontak di URL itu.

## 8. KOMPONEN & INTERAKSI

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Indikator "● RUNNING" di terminal hero | Otomatis saat halaman dimuat | Indikator hijau "● RUNNING" terlihat di terminal hero | 1.6s ease-in-out infinite (run-pulse, CSS) | V |
| 2 | Baris cek terminal muncul berurutan | Otomatis saat halaman dimuat | Baris cek tampil: "✓ sandbox created sbx_rhcj28c · LatticeCore Plus/ubuntu-minimal · 460 ms", "✓ npm install (143 pkgs) · 1.7 s", "✓ npm run build · compiled in 4.8 s" | tidak tercatat | V |
| 3 | Kursor berkedip / garis bawah di footer | Otomatis / waktu berjalan | Kursor berkedip di "[ LatticeCore Plus INC. ] HQ: SF / TEAM: GLOBAL_" | 1s steps(2, jump-none) infinite (tlblink, CSS) | V |
| 4 | Bar vertikal hijau di bawah footer | Otomatis / statis | Bar vertikal hijau terlihat di bawah footer | tidak tercatat | V |
| 5 | Section muncul saat scroll (scroll-reveal) | Scroll, saat masuk viewport | Section muncul saat scroll | tidak tercatat | V |
| 6 | Slider kalkulator Pricing memperbarui total | Mengubah slider | Slider memperbarui total saat diubah (slider tidak diubah saat observasi; perilaku pembaruan tercatat dari laporan) | tidak tercatat | V |
| 7 | Toggle blog "Switch to paper mode" / "DARK" | Klik toggle | Toggle ada di Blog; tidak diklik saat observasi; perubahan mode belum terverifikasi | tidak tercatat | B |
| 8 | Accordion FAQ Pricing buka/tutup | Klik pertanyaan / tombol "+" | Tombol accordion mis. "How do Usage Credits work? +", "What does Pro include? +" ada; tidak dibuka saat observasi; isi jawaban belum terverifikasi | tidak tercatat | B |
| 9 | Tab kode hero PYTHON / TYPESCRIPT / CLI berganti konten | Klik tab | Tab "PYTHON sandbox.py", "TYPESCRIPT sandbox.ts", "CLI ~ $ LatticeCore Plus" ada; tidak diklik saat observasi; isi panel tiap tab belum terverifikasi | tidak tercatat | B |
| 10 | Filter blog + tombol "LOAD OLDER POSTS →" | Klik filter / tombol | Filter "ALL [23]", "ENGINEERING [22]", "RESEARCH [0]", "PRODUCT [1]", "COMPANY [0]", "COMMUNITY BUILDS [28]" dan tombol "LOAD OLDER POSTS →" ada; tidak diklik saat observasi; hasil filter dan artikel tambahan belum terverifikasi | tidak tercatat | B |
| 11 | "Ask a question" Docs + tombol "Send message" + "Yes" / "No" | Ketik / klik | Textbox "Ask a question", tombol "Send message" (disabled), tombol "Yes" / "No" di bawah "Was this page helpful?" ada; tidak digunakan saat observasi | tidak tercatat | B |
| 12 | Tombol "COPY SETUP FOR MY AGENTS" | Klik tombol | Tombol ada di hero; tidak diklik saat observasi; apakah teks tersalin belum terverifikasi | tidak tercatat | B |
| 13 | Dropdown nav "Community" | Klik / hover | Dropdown "Community" ("GitHub", "Slack community") ada; tidak dibuka saat observasi | tidak tercatat | B |
| 14 | Form newsletter (SUBSCRIBE →) | Submit form | Textbox "hello@latticecoreplus.example" + tombol "SUBSCRIBE →" ada; tidak diisi/dikirim saat observasi | tidak tercatat | B |
| 15 | Durasi / easing semua animasi | — | Semua durasi animasi tidak tercatat / tidak diukur saat observasi | Sebagian terukur — lihat INSPEKSI TERMINAL (kursor 1s, dot RUNNING 1.6s, wordmark 40s); sisanya tidak tercatat | B |
| 16 | Loader / preloader | — | Tidak ada loader di halaman mana pun yang dibuka | tidak tercatat | X |
| 17 | Marquee logo / teks berjalan | — | Tidak ada marquee yang teramati | tidak tercatat | X |
| 18 | Carousel / slider konten | — | Tidak ada carousel yang teramati | tidak tercatat | X |
| 19 | Animasi counter angka | — | Tidak ada counter beranimasi yang teramati | tidak tercatat | X |
| 20 | Kata berputar di headline | — | Tidak ada kata berputar yang teramati di headline mana pun | tidak tercatat | X |
| 21 | Elemen video / autoplay / tombol play video | — | Tidak ada elemen <video> di homepage atau halaman lain yang dibuka; walkthrough hanya panel berlabel "REMOTE DEV · WALKTHROUGH ● 0:45" | tidak tercatat | X |
| 22 | Cookie banner / pop-up / modal | — | Tidak ada cookie banner, pop-up, atau modal yang terlihat di halaman mana pun yang dibuka | tidak tercatat | X |

Terdokumentasi: 6 gerakan. Belum teramati: 16 gerakan/elemen.

### 8B. Komponen lain
- Tab kode hero: hanya baris "$ npm i @tensorlakeai/LatticeCore Plus" yang tercatat; isi panel PYTHON/TYPESCRIPT tidak tercatat.
- Accordion FAQ Pricing: hanya 2 pertanyaan tercatat; jawaban tidak dibuka.
- Kalkulator Pricing: 7 input + hasil default tercatat; rumus dihitung dari tarif meteran teramati (lihat laporan beda).
- Blog: hanya 1 post unggulan tercatat; daftar post lain di bawah filter tidak tercatat.
- Foto asli diganti panel placeholder berlabel di replika.
- Walkthrough "REMOTE DEV" direplikasi sebagai panel berlabel, BUKAN tag video.

## 9. ALUR

1. Newsletter (homepage/blog): ketik email di textbox "hello@latticecoreplus.example" → klik "SUBSCRIBE →" (tidak dikirim saat observasi; alur setelah submit tidak tercatat).
2. Kalkulator Pricing: ubah slider/input (sessions, durasi, vCPU, RAM, disk, % CPU aktif, snapshot) → total ON-DEMAND dan PRO diperbarui.
3. FAQ Pricing: klik pertanyaan accordion → jawaban terbuka (tidak dibuka saat observasi).
4. Docs: ketik di "Ask a question" → klik "Send message" (disabled) → klik "Yes"/"No" di "Was this page helpful?" (tidak digunakan saat observasi).
5. Navigasi: header HOME/BLOG/PRICING/CAREERS/DOCS dan footer menaut antar-halaman; "DASHBOARD →" menuju area sign-in (tidak dibuka).

## 10. RESPONSIF

- Hanya desktop yang diobservasi (screenshot 1919×998). Layout mobile/tablet: tidak tercatat.
- Replika memakai layout responsif sederhana (grid menyusut, nav membungkus) tanpa klaim sama dengan mobile asli.

## 11. YANG TIDAK ADA

- Tidak ada loader/preloader — tidak dibuat.
- Tidak ada elemen video — tidak ada tag video di build.
- Tidak ada cookie banner / pop-up / modal — tidak dibuat.
- Tidak ada marquee, carousel, counter beranimasi, atau kata berputar — tidak dibuat.
- Tidak ada harga di homepage atau Blog (kecuali "37¢ per Batch" di judul community-build).
- Tidak ada halaman About atau Contact yang berfungsi — keduanya 404 polos di situs asli; replika memakai not-found.html.
- Tidak ada halaman di balik sign-in (Dashboard), Terms, Privacy, DPA, Trust, FAQ, Status Page — tidak dibangun.
- Tidak ada file preview — atas perintah Jo 25 Nov 2026, preview tidak lagi digenerate.

## 12. YANG BELUM PASTI

- Semua durasi/easing animasi: tidak tercatat.
- Isi panel tab kode hero PYTHON dan TYPESCRIPT: tidak tercatat (hanya label tab).
- Jawaban accordion FAQ Pricing: tidak dibuka.
- Daftar post blog selain post unggulan; isi post individual: tidak dibuka.
- Daftar benefit Careers lengkap: hanya "$200 / month stipend" yang tercatat.
- Paragraf section yang terpotong di tampilan teks browser (subtext Blog, intro Docs, beberapa paragraf section): kata-kata penuh persis tidak terverifikasi.
- Layout mobile/tablet: tidak tercatat.
- Apa pun di balik sign-in / "DASHBOARD →": tidak tercatat.
- Nilai hex warna dan berat font pasti: hanya perkiraan visual.
- Link yang tidak dibuka: "TERMS", "PRIVACY", "DPA", "TRUST", "FAQ", "STATUS PAGE", sub-halaman Docs, link GitHub/Slack.
