# Prompt Replika 1:1 — Oakhaven Studio House — https://oakhavenstudiohouse.example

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
9. Halaman kedua yang eksternal didokumentasikan saja (URL), TIDAK dibangun. Halaman kedua internal (section Pricing, anchor halaman sama) didokumentasikan di §9 dan dibangun sebagai section/second view di file yang sama.

# Spesifikasi Replika 1:1 — Oakhaven Studio House — https://oakhavenstudiohouse.example

Gabungan No. 598 (DPS batch 80, CSSDA; DPS #398). Diobservasi live 28 Nov 2026, browser cloud, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada tombol "Sign up for free" dan nav "Features", satu halaman kedua dibuka (klik "Pricing", scroll ke section pricing di halaman yang sama). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Strip cookie kecil non-covering terlihat di kiri bawah dan TIDAK diklik.

## 1. Identitas

- Nama situs: Oakhaven Studio House
- URL: https://oakhavenstudiohouse.example
- Jenis: landing page aplikasi all-in-one untuk freelancer, satu homepage panjang + section pricing (anchor, halaman sama).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; strip cookie kecil non-covering terlihat (tidak diklik).

## 2. Struktur

- Header nav; hero headline berputar; "What is Oakhaven Studio House"; pil pain-point; contoh workspace; copy-paste tax; banner import; fitur; section project-stage; testimoni; pricing; roadmap; ready/FAQ/changelog di bawah (tidak tercapture).
- Urutan halaman: header — hero — What is Oakhaven Studio House — pain-point pills — workspace sample — copy-paste tax — import banner — fitur — roadmap — pricing.

## 3. Warna

- Latar putih pucat / abu pucat, hijau limau, oranye/peach, hijau sage, biru pucat, dan kuning, dengan lingkaran dan busur geometris.
- Headline hitam tebal.
- "Save 17%" memakai tulisan hijau.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Headline memakai huruf sans-serif bulat tebal hitam.
- "What is Oakhaven Studio House" memakai huruf tulisan tangan.
- Body memakai huruf sans-serif kecil polos.
- "Save 17%" memakai huruf tulisan tangan hijau.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom penuh lebar; hero di atas dengan headline berputar.
- Section-section bertumpuk vertikal; contoh workspace berupa kartu besar.
- Section pricing berada di halaman yang sama (anchor).

## 6. Komponen

- Header: "Oakhaven Studio House", "Why Oakhaven Studio House", "Features", "Pricing", "Sign up for free".
- Hero: headline berputar, sub-headline, label "EDITS", "TIME MANAGEMENT", "COMMUNICATION", "INVOICES".
- Pil pain-point (11 pil).
- Contoh workspace: sapaan, time tracker, upcoming meetings, total aktivitas, recent recordings, kartu tour "1 of 9".
- Copy-paste tax: daftar harga aplikasi lain + total.
- Banner import: "Move in without leaving anything behind".
- Fitur "2/6 Keep clients in the loop".
- Roadmap: "The roadmap", kartu "01 Live" dan kartu berikutnya.
- Pricing: "One Plan. Everything included.", toggle Monthly/Yearly, "$12 / month", "What's included".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Header: "Oakhaven Studio House", "Why Oakhaven Studio House", "Features", "Pricing", "Sign up for free"
- Headline hero (berputar, 5 varian): "One app for your proposals", "One app for your time tracking", "One app for your QA rounds", "One app for your clients", "One app for your client calls"
- Sub-headline: "The all-in-one app for freelancers. Like a personal manager, it keeps your clients, calls, tasks and hours connected."
- Label: "EDITS", "TIME MANAGEMENT", "COMMUNICATION", "INVOICES"
- "What is Oakhaven Studio House"
- "Oakhaven Studio House helps freelance designers and developers manage their entire workflow in one app. There's less to organize and more time to do the work."
- "Every project follows a familiar loop. Oakhaven Studio House keeps it moving, so you don't have to think about what comes next."
- "Too many things pulling you away", "from the work that actually matters"
- Pil: "Forgot to start the timer", "Where's that file?", "How long was that call?", "Did I send that invoice?", "What changed last round?", "Following up. Again.", "Is this profitable?", ""Just one more change"", "Where's that client task?", "Chasing feedback", "Did I log those hours?"
- Workspace: "Rise and shine, Maya", "Time tracker", "Project", "Start", "Upcoming meetings: 3 Dec Thu, Component workshop with Northwind 10:00 – 11:00, Weekly sync with Harbor & Vale 15:30 – 16:00", "Total this month 100 activities", "Recent recordings: Design system kickoff with Northwind Nov 28, 2026 · 4:45 – 5:23, 38 min", "Booking flow walkthrough Nov 27, 2026 · 16:10, 4 min", "Weekly sync with Harbor & Vale Nov 26, 2026 · 15:30 – 16:01, 31 min", "Logo options, round two Nov 25, 2026 · 12:40, 2 min", "1 of 9, Your call notes are ready, Oakhaven Studio House recorded the meeting and wrote the notes. Open them with Review. Next", "Recording notes ready, Design system kickoff with Northwind, Review"
- Copy-paste tax: "the copy-paste tax", "Your workflow shouldn't cost this much", "HoneyBook $348/yr", "Harvest $108/yr", "Superwhisper $85/yr", "Otter $100/yr", "$1,156+ a year", "6+ logins", "you keep them in sync", "Your whole stack, in one app", "Everything on it, connected."
- Import: "Move in without leaving anything behind", "Bring your recordings, meeting notes, docs and hours with you — dates, projects and links intact. Import twice, get no duplicates.", "Try it free for 14 days"
- Fitur: "2/6 Keep clients in the loop", "Give clients one place to follow progress, review deliverables, and share feedback.", "Project progress", "Deliverables & files", "Feedback & approvals", "Shared project updates"
- Roadmap: "The roadmap", "01 Live: Clients, projects and task boards.", "Time tracking, timesheets and reports.", "Call and screen recording on Mac. No bot.", "AI notes, tasks and search across calls.", "Income goals and deal pipeline."
- Pricing: "One Plan. Everything included.", "Monthly [toggle] Yearly Save 17%", "Monthly plan", "$12 / month", "What's included", "Unlimited projects, clients & time tracking", "Meeting and screen recording with AI summaries", "Dictation in any app on your Mac", "Tasks, invoices & client management", "AI assistant to manage your workflow", "Try it free for 14 days"

## 8. Animasi

- Load: loader persentase naik ke 100% ("090 %", "100 %") — indikator loading.
- Otomatis: headline hero kata berputar (proposals / time tracking / QA rounds / clients / client calls).
- Hover tombol "Sign up for free": jadi hijau limau (tukar warna, tanpa gerakan).
- Hover item nav "Features": tampak lebih tebal (hover state).
- Scroll: section slide/fade in + kartu miring saat masuk view.
- Klik "Pricing": smooth scroll ke section pricing.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat" kecuali yang diisi dari inspeksi terminal di §8A.

### 8A. Tabel per-animasi

1. Load — loader persentase naik ke 100% — BELUM — tidak tercatat — loading indicator, bukan gerakan terverifikasi.
2. Otomatis — headline hero — kata berputar (proposals / time tracking / QA rounds / clients / client calls) — Terverifikasi — tidak tercatat — kata berputar tertangkap di nilai berbeda.
3. Hover — tombol "Sign up for free" — jadi hijau limau — BELUM — tidak tercatat — tukar warna, tanpa gerakan.
4. Hover — item nav "Features" — tampak lebih tebal — BELUM — tidak tercatat — hover state, tanpa gerakan.
5. Scroll — section-section — konten slide/fade in + kartu miring saat masuk view — Terverifikasi — 0.6 detik — section slide/fade in dan kartu miring saat masuk view.
6. Klik — "Pricing" — smooth scroll ke section pricing — Terverifikasi — tidak tercatat — smooth scroll ke section pricing di halaman yang sama.

Terverifikasi: 3 animasi. BELUM: 3 animasi.

## 9. Halaman kedua

- Pricing — anchor di halaman yang sama (second view, bukan navigasi): diklik "Pricing" di header, halaman smooth scroll ke section pricing.
- Isi pricing: "One Plan. Everything included.", "Monthly [toggle] Yearly Save 17%", "Monthly plan", "$12 / month", "What's included", 5 butir, "Try it free for 14 days" (lihat §7 untuk teks lengkap).
- Section pricing ini dibangun di build sebagai section/second view di file yang sama (klik "Pricing" smooth scroll ke sana).
- Tidak ada halaman lain yang dibuka.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Loader persentase naik ke 100% (§8A BELUM) adalah indikator loading — di build TIDAK direplika sebagai counter live; homepage tampil dalam keadaan sudah dimuat.
- Headline hero berputar 5 varian (§8A baris 2, Terverifikasi, durasi tidak tercatat) — di build kata berputar otomatis dengan interval stand-in 3 detik, diungkap di sini dan di laporan-beda, bukan nilai terukur situs.
- Hover "Sign up for free" jadi hijau limau (§8A baris 3, BELUM) dan hover "Features" lebih tebal (§8A baris 4, BELUM) — keduanya dibangun sebagai tukar state instan tanpa durasi transisi (tanpa gerakan, sesuai observasi).
- Durasi §8A baris 5 (0.6 detik) adalah nilai TERUKUR dari inspeksi terminal dan dipakai di build untuk reveal section/kartu saat masuk view.
- Toggle Monthly/Yearly di pricing: harga Yearly TIDAK teramati (hanya "$12 / month" untuk Monthly) — toggle dibangun sebagai kontrol statis dengan Monthly aktif; tidak ada harga Yearly yang dikarang.
- Kartu tour "1 of 9" adalah indikator langkah tour, BUKAN counter — dibangun sebagai teks statis.
- "176 freelancers" TIDAK teramati di screenshot — hanya ada di luar observasi; tidak dibangun (§12).
- H1 di HTML adalah `<h1 class="sr-only">` berisi "Oakhaven Studio House, the all-in-one app for freelancers" (dari inspeksi terminal); headline visual yang terlihat adalah headline berputar di §7 — keduanya tercatat apa adanya.
- "Oakhaven Studio House" (5×), "Save 17%", dan "copy-paste tax" ditemukan di HTML homepage oleh curl; headline berputar, "$12 / month", dan "176 freelancers" tidak ditemukan (0×) — konten JS-rendered; observasi screenshot berlaku.

## 12. Yang TIDAK direplika / tidak teramati

- Strip cookie kecil di kiri bawah: "We use cookies to keep the site working and to see how it's used. Privacy Policy" dengan tombol "OK" — TIDAK diklik; teks strip hanya di sini, TIDAK dibangun di build.
- Testimoni — tidak tercapture di screenshot, tidak dibangun.
- FAQ — tidak tercapture di screenshot, tidak dibangun.
- Changelog — tidak tercapture di screenshot, tidak dibangun.
- Footer — tidak tercapture di screenshot, tidak dibangun.
- "176 freelancers" — tidak teramati di screenshot, tidak dibangun.
- Item atas daftar copy-paste-tax ("[terpotong] $132/yr", "[terpotong] $384/yr") — nama aplikasinya terpotong di layar, tidak dibangun.
- Heading "Everything around your [terpotong]" — terpotong, tidak dibangun.
- Fitur "3/6 [terpotong] … you can take on more" — heading sebagian tertutup strip cookie, tidak dibangun.
- Baris roadmap "No fake launch dates. Just [terpotong] the actual plan." — terpotong, tidak dibangun.
- Butir roadmap "Client portal for approvals and fi[terpotong]" — terpotong, tidak dibangun.
- Tidak ada pop-up newsletter atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 369.949 byte, 1,38 dtk. CSS: TIDAK ada file stylesheet eksternal — 4 blok `<style>` inline di HTML (total 114.456 karakter, termasuk Tailwind). Script: `/_astro/Layout.astro_astro_type_script_index_0_lang.CYij4Z1e.js`.

- Durasi/easing: `--smooth:cubic-bezier(.76, 0, .24, 1)`; `--color-ease:.4s ease-out`; `cubic-bezier(.65,0,.35,1)` (5×), `cubic-bezier(.84, 0, .16, 1)` (2×), `cubic-bezier(.3,1.3,.4,1)` (1×), `cubic-bezier(.4, 0, .2, 1)` (1×); `ease` 7×, `ease-out` 5×, `linear` 9×. Transisi bernama: `.nav_body` `background-color .5s ease, border-radius .5s ease, width .9s var(--smooth)`; `.nav_body.is-active` `background-color .5s,border-color .5s,border-radius .5s`; `.cookies_ok` `background-color .3s,color .3s`; `.distraction_photo` `opacity .6s`; `.stack_app` `box-shadow .4s ease-out`; `.features_body` / `.faq_body` `grid-template-rows .6s cubic-bezier(.65,0,.35,1)`; `.features_toggle` / `.faq_toggle` `rotate .6s cubic-bezier(.65,0,.35,1)`; `.pricing_option` `opacity .3s ease-out`; `.pricing_knob` `translate .45s cubic-bezier(.3,1.3,.4,1)`; `.pricing_sheet` `background-color .5s ease-out`; `.pricing_price` `opacity .4s ease-out`; `.testimonials_oval` `scale .3s var(--smooth)`; `.faq_answer` `opacity .4s,translate .6s cubic-bezier(.65,0,.35,1)`; utilitas Tailwind `.duration-300{transition-duration:.3s}`, `.transition-duration:.15s`.
- @keyframes (1): hanya `dash-cta-pulse` — `animation:3.8s infinite dash-cta-pulse` (`.dash-cta_ring` delay `-.95s`, `-1.9s`, `-2.85s`).
- Font: `@font-face` `Saans VF-1156b2189454d62c` (sans utama), `Geist Mono-c001706f58ecc7d6` (mono), `Caveat VF-0210161fb4759c28` (tulisan tangan); fallback `Arial` / `Courier New`; `font-family:var(--font-body) / var(--font-hand) / var(--font-mono)`, `SF Mono,Menlo,Monaco,monospace`.
- Warna (token `:root`): `--color-grey:#f0f0f0`, `--color-black:#000`, `--color-white:#fff`, `--color-main:#c4f041` (hijau limau), `--color-lime-light:#e0f661`, `--color-coral:#fa8e66`, `--color-apricot:#f3bd77`, `--color-sky:#bce6fa`, `--color-steel:#9ec3d5`, `--color-sage:#aac2aa`; hex lain terbanyak `#1c1c1a`, `#ff6e6e`, `#e8e8e3`, `#d2d2d2`, `#e2e2e2`; `#547354` (teks `Save 17%` `.pricing_save`).
- Breakpoint: `width<=479px` (dominan, 57× `screen and (width<=479px)`), `width<=1023px` (37×), `width>=1024px`, `width<=767px`, `width<=1024px`, `width>=479px`, `width>=1023px`, `(width>=1024px) and (height<=899px)`, plus `(hover:hover)`, `(hover:none) and (pointer:coarse)`, `prefers-reduced-motion:reduce`.
- Border-radius: `--radius:calc(var(--spacing) * 20)` (testimonials; `* 14` di mobile); `.rounded-full{border-radius:2147483647px}`; `12px`, `18px`, `50%`, `999px`, `calc(20 * var(--spacing))` (5×); hero shapes `border-radius:100% 0 0 100%`, `100% 0`, `44.7%` (sudut).
- Ukuran teks: `.h1{font-size:calc(100 * var(--spacing-head))}` (desktop), `calc(82 * var(--spacing))` ≤1023px, `calc(42 * var(--spacing))` ≤479px; `.h2{font-size:calc(74 * var(--spacing-head))}`; `.h3{font-size:calc(54 * var(--spacing-head))}`; `.text-lg{font-size:clamp(16px, 20 * var(--spacing), 24px)}`; `.text-body{font-size:clamp(12.6px, 14 * var(--spacing), 15.4px)}`; `.counter{font-size:calc(270 * var(--spacing))}` (170× ≤1023px, 160× ≤479px); body `calc(14–34 * var(--spacing))`.
- Inline style (201 atribut): mayoritas `grid-column:N;grid-row:N` pada `.hero-el_cell` (grid hero) + `--cols:21`, `aspect-ratio: 113/27`; tidak ada inline style durasi/warna.
- H1 / container / grid: H1 `<h1 class="sr-only">` isi `Oakhaven Studio House, the all-in-one app for freelancers` (judul visual ada di `.hero_title` ×11, `.hero_title-char` — huruf digerakkan via variabel `--enter/--leave`); `.container` 17×; `.grid` 24×, `.main-grid` 4×, `.hero_grid` 1×; `.hero{--nav-bar:76.4;--hero-gap:80;…}`.
- CATATAN PEMETAAN §8A: (1) Load — loader persentase naik ke 100% → BELUM (loading indicator). TIDAK TERPETAKAN: `.loader_box,.loader_logo,.loader_right,.loader_counter{visibility:hidden}` dan `.loader.is-ready …{visibility:visible}` — hanya visibility, TIDAK ada `transition`/`animation`/durasi untuk loader maupun counter di CSS. Hitungan persentase JS. (2) Otomatis — headline hero kata berputar → Terverifikasi. TIDAK TERPETAKAN: `.hero_title-char{font-variation-settings:"wght" calc((var(--enter,0) + var(--leave,0)) * 200 + 600);transform:scale(…) rotate(…)}` — digerakkan variabel `--enter/--leave` (JS), TIDAK ada `transition`/`animation`/durasi di CSS untuk pergantian kata. Tidak ada keyframes rotasi kata. (3) Hover "Sign up for free" — jadi hijau limau → BELUM. TIDAK TERPETAKAN: tombol memakai `.btn_text` / `.btn_bg-solid` (`--progress` + `clip-path`, tanpa durasi); tidak ada `transition` pada selector `.btn*` untuk perubahan warna hover. Kandidat (BUKAN tombol ini): `.nav_body{transition:background-color .5s ease, …}` — itu container nav, bukan tombol sign-up; `.cookies_ok{transition:background-color .3s,color .3s}` — itu tombol cookie. (4) Hover "Features" — tampak lebih tebal → BELUM. TIDAK TERPETAKAN: `.nav_link{font-variation-settings:"wght" 500;…}` tanpa `transition`; nav memakai `data-module="WeightHover"` (JS). Tidak ada durasi hover di CSS untuk item nav ini. (5) Scroll — section slide/fade in + kartu miring saat masuk view → Terverifikasi. TERPETAKAN, 1 nilai (diisi §8A): `.distraction_photo{opacity:0;transition:opacity .6s}` (`.distraction_photo.is-ready` — foto muncul saat siap/masuk view). KANDIDAT (bukan bukti scroll-reveal): `.faq_answer{opacity:0;translate:0 calc(12 * var(--spacing));transition:opacity .4s,translate .6s cubic-bezier(.65,0,.35,1)}` dan `.features_body/.faq_body{transition:grid-template-rows .6s cubic-bezier(.65,0,.35,1)}` — itu buka-tutup accordion/FAQ, bukan reveal saat scroll; `.testimonials_oval{transition:scale .3s var(--smooth)}` — hover/skala testimonial; `.stack_app{transition:box-shadow .4s ease-out}`. Tidak ada aturan `reveal`/`is-in` scroll umum dengan durasi di CSS (hanya `--reveal-edge` mask berbasis `--progress` JS). (6) Klik "Pricing" — smooth scroll ke section pricing → Terverifikasi. TIDAK TERPETAKAN: tidak ada `scroll-behavior:smooth` di CSS; yang ada hanya `.lenis [data-lenis-prevent]{overscroll-behavior:contain}` — Lenis (JS smooth-scroll) terdeteksi, tapi durasi smooth-scroll TIDAK ada di CSS.
