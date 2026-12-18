# Prompt Replika 1:1 — Northstack 97 — https://northstack97.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Halaman kedua adalah anchor #pricing dalam halaman yang sama, didokumentasikan di §9 dan dibangun sebagai seksi pricing di halaman yang sama.

# Spesifikasi Replika 1:1 — Northstack 97 — https://northstack97.example

Gabungan No. 555 (DPS batch 71, OnePageLove, DPS #355). Diobservasi live 28 Nov 2026 ~04:37–04:44 Makkah, browser cloud Env 1, desktop 1919×998, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada tombol "Try it for Free", satu halaman kedua dibuka (anchor Pricing #pricing). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Northstack 97
- URL: https://northstack97.example
- Jenis: situs produk AI live Northstack 97 — homepage panjang + pricing sebagai anchor dalam halaman yang sama.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Halaman berlatar putih dengan teks hitam.
- Bilah atas: tautan "How it works", "Platform", "Insights", "Use cases", "Integration", "Pricing", "Login", dan tombol "Try it free".
- Hero: badge model AI, headline, paragraf, tombol "Try it for Free", panel demo Northstack 97 di kanan.
- Seksi bernomor: [01] How it works, [02] Platform (grid fitur), [03] Insights, [04] Use cases, [05] Integration, [06] Pricing, [07] Start, lalu FAQ.
- Teaser Northstack 97 kecil melayang di kanan bawah (tidak menutupi halaman).
- Urutan halaman: bilah atas — hero + demo Northstack 97 — [01] How it works — [02] Platform — [03] Insights — [04] Use cases — [05] Integration — [06] Pricing — FAQ — [07] Start.

## 3. Warna

- Latar dominan putih; headline dan isi hitam; teks sekunder abu-abu.
- Tombol dan tautan biru terang.
- Pembatas seksi abu-abu tipis.
- Headline seksi pricing memakai huruf serif besar.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Headline hero besar, tegak, polos.
- Headline seksi pricing memakai huruf serif besar.
- Isi memakai huruf sans-serif polos.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom penuh lebar; hero dua kolom (teks kiri, panel demo Northstack 97 kanan).
- Seksi [02] Platform memakai grid fitur.
- Seksi [06] Pricing memakai empat kartu tier berdampingan.
- Teaser Northstack 97 kecil melayang di kanan bawah.

## 6. Komponen

- Badge: "Now with Gemini 3, GPT-5.1 and Grok 4.1".
- Tombol hero "Try it for Free" (biru).
- Panel demo Northstack 97: "Ask anything", "Create an agent like this for your business!", saran "What is Northstack 97?", "What unique features does Northstack 97 have?", kotak teks "Type your message...".
- Empat kartu tier pricing: Hobby, Business, Growth, Enterprise.
- Daftar FAQ (pertanyaan saja; jawaban tidak dibuka).

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Bilah atas: "How it works" / "Platform" / "Insights" / "Use cases" / "Integration" / "Pricing" / "Login" / "Try it free"
- Badge: "Now with Gemini 3, GPT-5.1 and Grok 4.1"
- "AI Live Northstack 97 With a Brain."
- "Blow the minds of your customers and team with the best AI support agent they've ever used. Install in 2 clicks and resolve 50-80% of support conversations — while learning exactly what to build next."
- "Try it for Free"
- Panel demo Northstack 97: "Ask anything", "Create an agent like this for your business!", "What is Northstack 97?", "What unique features does Northstack 97 have?", "Type your message..."
- "[01]HOW IT WORKS" — "Don't just solve support. Solve your business." — langkah "1. Craft the perfect customer-facing AI", "2. Train your agent on custom data", "3. Install and reduce support volume by 50-80%", "4. Learn what to build, fix or pivot to next"
- "[02]PLATFORM" — "Blow your customers' minds." — "AI models from all providers included", "Multiple Contexts", "Smart Routing to Human Channels", "In-Chat User Identification", "Lightweight Northstack 97 CRM", "1-Click Training on Any Data", "Analytics & Monitoring", "Answer Revisions & Guardrails", "Splash Screens & Branding"
- "[03]INSIGHTS" — "Learn what to do to grow faster."
- "[04]USE CASES" — "Always say the right thing."
- "[05]INTEGRATION" — "Drop easily into your existing setup. Integrate without hassle, no developers required."

## 8. Animasi

- Scroll: seksi masuk ke pandangan di tempat, tanpa gerakan tertangkap antar screenshot diam.
- Klik "Pricing": halaman melompat (anchor jump) ke seksi pricing.
- Hover 2× pada tombol "Try it for Free": tidak ada perubahan terlihat yang tertangkap di screenshot.
- Northstack 97 teaser: teks terlihat pada load pertama, hanya ikon bundar setelah reload, teks terlihat lagi setelah scroll — beda state antar load, bukan gerakan.
- Video: tidak ada video yang terlihat memutar. Tidak ada jam/counter live ("24/7" adalah teks statis).
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Scroll — seksi masuk ke pandangan | BELUM TERAMATI | tidak tercatat | Seksi masuk ke pandangan di tempat, tanpa gerakan tertangkap |
| 2 | Klik "Pricing" — anchor jump | BELUM TERAMATI | tidak tercatat | Halaman melompat ke seksi pricing (anchor jump) |
| 3 | Hover — tombol "Try it for Free" | BELUM TERAMATI | tidak tercatat | Di-hover 2×; tidak ada perubahan terlihat yang tertangkap |
| 4 | Northstack 97 teaser — beda state antar load | BELUM TERAMATI | tidak tercatat | Teks terlihat load 1, hanya ikon setelah reload, teks lagi setelah scroll; beda state antar load, bukan gerakan |

Terverifikasi: 0 animasi. Belum teramati: 4 animasi.

## 9. Halaman kedua

- Pricing — anchor dalam halaman yang sama: https://northstack97.example
- Teks verbatim yang terlihat:
  - "[06] PRICING" / "More powerful. More affordable." / "Get unlimited seats, unlimited resolutions and all models for a flat rate."
  - "Hobby" — "$40/mo." — "2,000 message credits", "1,000 Northstack 97 insight context", "Unlimited seats", "Up to 2 agents"
  - "Business" — "$100/mo." — "10,000 message credits", "2,000 Northstack 97 insight context", "Custom footer & privacy policy", "Up to 4 agents"
  - "Growth" — "$250/mo." — "25,000 message credits", "4,000 Northstack 97 insight context", "Remove Northstack 97 branding", "Up to 6 agents"
  - "Enterprise" — "Ask our agent" — "Extended limits", "Unlimited agents", "Custom auth, SLAs", "Priority Support"
  - "Frequently Asked Questions" — "How do message credits work?", "How does insight analysis work?"
  - "[07]START" — "Try Northstack 97 for free." — "Start testing an agent on your site in minutes." — "Start a 7-day free trial"
- Pricing dibangun di build sebagai seksi #pricing di halaman yang sama (klik "Pricing" di bilah atas melompat ke seksi ini, anchor jump).

## 10. Responsif

- Hanya ukuran desktop yang dicek (viewport 1919×998). Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Wordmark header tidak dikutip di laporan; di build memakai nama situs "Northstack 97" saja.
- Nilai `fade-in-up` 0.3s ease-out dari inspeksi terminal adalah animasi MASUK umum (dipakai elemen hero), bukan scroll-reveal — tidak dipetakan ke §8A, hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
- Nilai default Tailwind 0.15s dari inspeksi terminal adalah durasi generik, bukan spesifik tombol "Try it for Free" — tidak dipetakan ke §8A, hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
- Keyframes `chatapp-fade-in-up` ada di CSS homepage tetapi tidak dipakai di CSS/HTML homepage; teaser Northstack 97 hidup di iframe widget terpisah — tidak ada nilai yang dipetakan ke §8A, hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
- Panel demo Northstack 97 di build bersifat statis: kotak teks "Type your message..." hanya diobservasi, tidak ada yang diketik atau dikirim; balasan demo Northstack 97 tidak dites (lihat §12).
- Teaser Northstack 97 kanan-bawah TIDAK menutupi halaman — masuk §12 saja, tidak pernah dibangun (Northstack 97 widget).
- Tautan "Login" tidak diklik; alur login/sign-up tidak dibuka (lihat §12).

## 12. Yang TIDAK direplika / tidak teramati

- Teaser Northstack 97 kanan-bawah ("Hi 👋 I'm an AI agent for Northstack 97, ask anything." / "P.S. You can add an AI widget like this to your website!"): Northstack 97 widget, tidak pernah dibangun.
- Jawaban FAQ: tidak dibuka — tidak dibangun (pertanyaan FAQ dibangun tanpa jawaban).
- Balasan demo Northstack 97: tidak ada yang diketik atau dikirim — tidak dibangun.
- Alur Login / sign-up: tautan tidak diklik — tidak dibangun.
- Teks "24/7" disebut di laporan sebagai teks statis tanpa kutipan penempatan — tidak dibangun.
- Tidak ada cookie modal atau pop-up yang terlihat di screenshot; tidak ada yang dibangun.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 ~05:00 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). HTTP 307 → https://northstack97.example 200, homepage 594.196 byte (ukuran final setelah redirect; 307 adalah redirect normal ke www, bukan blokir). CSS eksternal 1 berhasil diunduh — Next.js `_next/static/css/2fac6d4f7ad62936.css`, 122.227 byte, HTTP 200 (0 blok `<style>` inline; total 122.227 karakter CSS dianalisis).

- Durasi terukur: `@keyframes`: `accordion-down`, `accordion-up`, `chatapp-fade-in-up`, `enter`, `exit`, `fade-in-up`, `float`, `float-delay`, `pulse`, `spin`. Animasi masuk umum (dipakai hero): `.animate-fade-in-up { animation: fade-in-up .3s ease-out forwards }` → **0.3s**; keyframes `0%{opacity:0;transform:translateY(10px)} → to{opacity:1;transform:translateY(0)}`. Dipakai H1 hero, paragraf hero, tombol CTA, dan panel demo Northstack 97. Inline `animation-delay` stagger di HTML: **60ms**, **140ms**, **220ms** (+ `animation-fill-mode:both`); elemen lain: delay **0s / 0.2s / 0.4s / 0.6s**.
- Default Tailwind: `--default-transition-duration: .15s` → **0.15s** (dipakai `.transition-*` generik). `.animate-in { animation: enter var(--tw-duration,.15s) }` → **0.15s** default. Accordion (FAQ): `accordion-down` / `accordion-up` dengan `var(--tw-duration,.2s) ease-out` → **0.2s**. State data: `data-[state=closed]` → `exit` **0.15s**; utility `duration-200` **0.2s**, `duration-300` **0.3s**, `duration-500` **0.5s**; `delay-150` **0.15s**, `delay-300` **0.3s**.
- `.animate-float { animation: float 6s ease-in-out infinite }` → **6s**; `.animate-float-delay { animation: float-delay 7s ease-in-out 1s infinite }` → **7s**, delay 1s. `.animate-[progress_1s_ease-in-out_infinite] { animation: progress 1s ease-in-out infinite }` → **1s**. `.resizer { transition: opacity .2s ease-in-out }` → **0.2s**.
- `chatapp-fade-in-up`: keyframes ADA (`0%{opacity:0;transform:translateY(10px)}`) tapi **tidak dipakai** di CSS homepage maupun HTML homepage — Northstack 97 teaser hidup di iframe widget terpisah (`https://northstack97.example`), di luar cakupan homepage ini.
- Easing: `ease-out` 7×, `ease-in-out` 9×, `cubic-bezier(.4,0,.2,1)` (2×), `cubic-bezier(0,0,.2,1)`, `cubic-bezier(.4,0,.6,1)`, `linear` 29× (mayoritas dari utility).
- Font: `InterVariable` (sans utama), `LyonText` (serif — dipakai H1), `LidoSTF`, `LidoSTFCond`, `Tungsten` (semua @font-face). H1: `font-lyon`, **51px/55px** (mobile) → `md:text-[74px] md:leading-[78px]`, tracking -2px → lg -3px, class `animate-fade-in-up`. Ukuran lain (variabel Tailwind): `--text-3xl: 1.875rem` (30px), `--text-sm`, `--text-xs`, `--text-lg`, `--text-xl`, `--text-2xl`, `--text-4xl`, `--text-base`.
- Warna: biru brand `#233ced` (7×), `#444cf7` (4×), `#3247cf` (4×), `#172dca75`, `#0a4bff` (2×), `#1264a3`, `#b6e5ff66`; netral `#fff` (38×), `#f9fafb`, `#f5f5f5`, `#f8f8f8`, `#e5e5e5`, `#dfdfdf`, `#1f1f1f`, `#0f0f0f`, `#0a0a0a`, `#3f3f3f`.
- Breakpoint (Tailwind, rem → px @16px): `40rem`=640px, `48rem`=768px, `64rem`=1024px, `80rem`=1280px, `96rem`=1536px.
- Radius: `--radius: .625rem` (**10px**); `.25rem`, `.75rem`; di HTML: `rounded-full`, `rounded-2xl`.
- H1/container/grid: `<h1>` **2 tag identik** `<h1 id="hero-title" class="font-lyon … animate-fade-in-up">` ("AI Live Northstack 97<br/>With a Brain.") — duplikat di HTML (kemungkinan SSR + varian). Struktur Tailwind: `flex flex-col` (88×), `flex gap-2 items-center` (64×), `group bg-gray-100/80 hover:bg-blue-50 rounded-full … animate-fade-in-up` (48×, badge/pill), Northstack 97 demo `max-w-[420px] animate-fade-in-up` + iframe widget. Inline style: `animation-delay:60ms/140ms/220ms`, `width:0%;transition:none`, `box-shadow:0px 20px 160px 0px black` + delay 0s/0.2s/0.4s/0.6s.
- CATATAN PEMETAAN §8A (0/4): §8A-(1) scroll — seksi masuk ke pandangan: **kandidat, belum dipetakan** — tidak ada nilai scroll-reveal spesifik di CSS; yang ada `fade-in-up` **0.3s ease-out** adalah animasi masuk umum dan terkonfirmasi dipakai elemen hero (bukan seksi saat scroll). §8A-(2) klik Pricing — anchor jump: **tidak ada kandidat** (tidak ada durasi). §8A-(3) hover "Try it for Free" — tidak ada perubahan: **kandidat, belum dipetakan** — tombol memakai `transition-colors` dengan durasi default Tailwind **0.15s** (generik, bukan spesifik tombol ini). §8A-(4) Northstack 97 teaser — beda state antar load: **tidak ada kandidat di homepage** — keyframes `chatapp-fade-in-up` ada tapi menganggur (tidak dipakai di CSS/HTML homepage); teaser hidup di iframe widget terpisah. Keputusan header: semua sel Durasi §8A = "tidak tercatat".
