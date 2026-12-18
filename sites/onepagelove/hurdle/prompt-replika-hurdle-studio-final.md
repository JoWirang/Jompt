# Spesifikasi Replika 1:1 — Index Weekly Lab

- **URL:** https://indexweeklylab.example
- **JENIS SITUS:** Situs studio desain — strategy, brand, dan product design
- **Tanggal observasi:** 29 Nov 2026 ~15:16 Makkah (tugas browser 15:03–15:16, cloud Env 1; homepage dimuat 2×, scroll penuh, hover 2×, halaman kedua dibuka, reload akhir 1×)
- **Sumber:** laporan inspeksi batch-143-dps-onepagelove (laporan-inspeksi-batch-143-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

## 1. Ringkasan

- Situs studio desain satu halaman dengan hero langit biru cerah setinggi viewport penuh di dalam panel membulat, di dalam bingkai halaman putih; header sticky; strip logo marquee; dua kartu work besar; intro services; lima kartu service putih berjajar; section penutup besar dengan link footer.
- §8A parent: 2/7 — r1 strip logo bergeser ke kiri sendiri Terverifikasi; r2 awan hero berubah bentuk/posisi Terverifikasi; r3 heading hero tidak ada di load pertama BELUM; r4 hover tint "Contact" BELUM; r5 hover reveal "EXPLORE STRATEGY →" BELUM; r6 header sticky BELUM; r7 hover tanpa perubahan BELUM.

## 2. Struktur

- Satu halaman utama (homepage: https://indexweeklylab.example) + halaman kedua internal Work (https://indexweeklylab.example) → dibangun sebagai view terpisah di file yang sama.
- Urutan homepage dari atas ke bawah: header "Index Weekly Lab®", "Services", "Work", "Contact" → hero langit biru → "TRUSTED & RECOMMENDED BY" + strip logo → "Selected work" (kartu Buildplus, Pludoo) → heading services (terpotong di tepi atas) + "Explore our services" → lima kartu service (Strategy, Brand, Website, Product, Development) → footer ("Let's work together", "Let's collaborate", "Privacy policy", "Cookie policy", "© Index Weekly Lab Studio 2026. All rights reserved.").

## 3. Warna & Tipografi

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Warna: hero biru langit cerah dengan awan putih dan teks putih; kartu putih; teks hitam di atas putih di bawah hero; teks tombol biru-abu pucat.
- Tipografi: huruf sangat besar, tebal, membulat, rapat untuk heading hero; huruf kecil polos untuk body dan tombol.
- Tidak ada nama font atau kode hex yang dipublikasikan di section ini.

## 4. Atas halaman (header)

- Header sticky di atas hero: wordmark "Index Weekly Lab®" dan nav "Services", "Work", "Contact".
- Di halaman Work, setelah scroll melewati hero biru, header berubah menjadi teks hitam di atas putih.
- Saat scroll, teks header menumpuk heading services (wordmark "Index Weekly Lab" duduk melintasi garis heading) — lihat §11.
- Di replika header dibangun fixed + §11.

## 5. Hero

- "Strategy, brand, and product design for teams ready to grow."
- "Take your next leap with us. A design studio with over 10 years of experience crafting delightful user experiences for start-ups, founders and established brands."
- "Work with us"
- Hero langit biru setinggi viewport penuh dalam panel membulat di dalam bingkai halaman putih, dengan awan putih.
- Heading hero tidak ada di screenshot pertama load 1, muncul di load berikutnya — di replika heading dibangun hadir (state akhir), lihat §11.

## 6. Section demi section

### 6.1 TRUSTED & RECOMMENDED BY

- Label "TRUSTED & RECOMMENDED BY" dengan strip logo berulang: "Buildplus", "Product Hunt", "pludoo", "Combinator", "LADDER".
- Strip logo bergeser ke kiri sendiri secara kontinu (§8A r1 Terverifikasi, 100 detik/loop).

### 6.2 Selected work

- "Selected work"
- "Buildplus" / "2026" / "Product design for a construction fintech, making job profit clear in real time." (tag "Product", "Mobile", "Web app")
- "Pludoo" / "2025" / "A cross-border payments brand that doesn't read like a bank." (tag "Brand", "Web", "Launch")
- Di replika tiap kartu work memakai blok placeholder berlabel untuk gambar (lihat §11).

### 6.3 Services

- Awal heading services terpotong di tepi atas viewport: "[cut] and technology, to build systems that flex as your future unfolds." — awal heading ini terpotong di tepi atas viewport yang tertangkap.
- "Explore our services"
- Lima kartu service:
  - "Strategy" — "Direction before pixels. Research, workshops, and competitive audits turn fuzzy goals into a brief the whole team can move on."
  - "Brand" — "More than a logo. We build the identity, voice, and guidelines as one system, so every new asset sta" [terpotong di screenshot]
  - "Website" — "Marketing sites that earn the click. Clear messaging, fast-loading journeys, and a CMS your team can" [terpotong di screenshot]
  - "Product" — "Software people actually want to use. We design the flows, screens, and design system, then validate" [terpotong di screenshot]
  - "Development" — "Code that ships, not decks. Designers and engineers work side by side, so what goes live matches wha" [terpotong di screenshot]
- Hanya kartu "Website" yang menampilkan link "EXPLORE" tanpa hover; kartu lain menampilkan link "EXPLORE … →" saat di-hover (teramati: "EXPLORE STRATEGY →" muncul di kartu Strategy saat hover).

### 6.4 Footer

- "Let's work together"
- "Let's collaborate"
- "Privacy policy", "Cookie policy"
- "© Index Weekly Lab Studio 2026. All rights reserved."

## 7. Teks Verbatim

- "Index Weekly Lab®", "Services", "Work", "Contact"
- "Strategy, brand, and product design for teams ready to grow."
- "Take your next leap with us. A design studio with over 10 years of experience crafting delightful user experiences for start-ups, founders and established brands."
- "Work with us"
- "TRUSTED & RECOMMENDED BY", "Buildplus", "Product Hunt", "pludoo", "Combinator", "LADDER"
- "Selected work"
- "Buildplus" / "2026" / "Product design for a construction fintech, making job profit clear in real time." / "Product", "Mobile", "Web app"
- "Pludoo" / "2025" / "A cross-border payments brand that doesn't read like a bank." / "Brand", "Web", "Launch"
- "[cut] and technology, to build systems that flex as your future unfolds."
- "Explore our services"
- "Strategy" — "Direction before pixels. Research, workshops, and competitive audits turn fuzzy goals into a brief the whole team can move on."
- "Brand" — "More than a logo. We build the identity, voice, and guidelines as one system, so every new asset sta" [terpotong di screenshot]
- "Website" — "Marketing sites that earn the click. Clear messaging, fast-loading journeys, and a CMS your team can" [terpotong di screenshot]
- "Product" — "Software people actually want to use. We design the flows, screens, and design system, then validate" [terpotong di screenshot]
- "Development" — "Code that ships, not decks. Designers and engineers work side by side, so what goes live matches wha" [terpotong di screenshot]
- "EXPLORE STRATEGY →", "EXPLORE WEBSITE →"
- "Let's work together", "Let's collaborate", "Privacy policy", "Cookie policy", "© Index Weekly Lab Studio 2026. All rights reserved."
- Halaman kedua (§9): "The work we do, and the teams we do it with.", "SELECTED WORK", "All", "Product", "Mobile", "Web app", "Brand", "Web", "Launch"

## 8. Animasi & Interaksi

- Strip logo "TRUSTED & RECOMMENDED BY" bergeser ke kiri sendiri secara kontinu (§8A r1 Terverifikasi).
- Awan hero berubah bentuk dan posisi antar capture pada posisi scroll yang sama (§8A r2 Terverifikasi).
- Heading hero tidak ada di screenshot pertama load 1 dan hadir di load berikutnya (§8A r3 BELUM — beda antar load, tanpa mid-transition tertangkap).
- Hover "Contact": pill putih mengambil tint abu-abu ringan (§8A r4 BELUM — colour swap tanpa gerak).
- Hover kartu "Strategy": "EXPLORE STRATEGY →" muncul di bawah kartu itu saja (§8A r5 BELUM — reveal tanpa slide/fade teramati).
- Header sticky yang tetap di atas dan berubah warna (§8A r6 BELUM — sticky/fixed).
- Hover "Work with us" dan kartu "Buildplus": tanpa perubahan terlihat (§8A r7 BELUM).
- Tidak ada loader/preloader, video, slideshow (selain marquee logo), jam, atau mouse-follow yang teramati.

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Auto | Strip logo "TRUSTED & RECOMMENDED BY" | Logo bergeser ke kiri sendiri secara kontinu | Terverifikasi | 100 detik/loop | Strip bergeser sekitar satu lebar logo antar capture beberapa detik pada posisi scroll yang sama. Marquee JS/CSS asli 100 detik/loop, linear, infinite, translate 0 → -50% |
| 2 | Auto | Awan hero | Massa awan berubah bentuk dan posisi | Terverifikasi | tidak tercatat | Berubah antar capture pada posisi scroll yang sama. Terminal-only: shader WebGL kontinu, laju ~12 px/detik di viewport 1600 px (speed default 2); bentuk berubah via noise flow; tanpa durasi loop tetap — laju saja, bukan durasi loop |
| 3 | Load | Heading hero | Entrance heading — heading tidak ada di load pertama | BELUM | tidak tercatat | Beda antar load, tanpa mid-transition tertangkap. Terminal-only: hero-copy delay 0,55 detik + durasi 0,45 detik, blur 14px→0 + fade (easeOut); H1 tambahan fade 0,3 detik — bukan fill, status BELUM tetap |
| 4 | Hover | Pill "Contact" | Tint abu-abu ringan pada pill putih | BELUM | tidak tercatat | Colour swap tanpa gerak. Terminal-only: tidak ada aturan hover/transition pada pill di kode; satu-satunya durasi warna terdekat adalah transition-colors 0,2 detik milik header, bukan pill — bukan fill, status BELUM tetap |
| 5 | Hover | Kartu "Strategy" | "EXPLORE STRATEGY →" muncul di bawah kartu | BELUM | tidak tercatat | Reveal tanpa slide/fade teramati. Terminal-only: transition-all 0,3 detik, cubic-bezier(0.22,1,0.36,1), translate + fade — bukan fill, status BELUM tetap |
| 6 | Scroll | Header sticky | Header tetap di atas dan berubah warna | BELUM | tidak tercatat | Sticky/fixed. Terminal-only: navbar transition-colors 0,2 detik untuk perubahan warna (sticky/fixed sendiri tanpa durasi) — bukan fill, status BELUM tetap |
| 7 | Hover | "Work with us" dan kartu "Buildplus" | Tanpa perubahan terlihat | BELUM | tidak tercatat | Terminal-only: tidak ada aturan animasi/hover yang relevan ditemukan — bukan fill, status BELUM tetap |

Terdokumentasi: 2 gerakan Terverifikasi. Belum teramati: 5 gerakan/elemen.

## 9. Halaman Kedua

- Halaman: Work — https://indexweeklylab.example ("Work - Index Weekly Lab") — INTERNAL → dibangun sebagai view terpisah di file yang sama.
- Tampilan tertangkap: "The work we do, and the teams we do it with.", "SELECTED WORK", filter "All", "Product", "Mobile", "Web app", "Brand", "Web", "Launch", dengan baris full-width "Buildplus" dan "Pludoo".
- Di halaman itu header sticky berubah menjadi teks hitam di atas putih setelah scroll melewati hero biru.

## 10. Responsif

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. Perbedaan & Catatan

- Heading hero tidak ada di screenshot pertama load 1, muncul di load berikutnya; reload akhir: heading hadir segera, konten lain identik. Di replika heading dibangun hadir (state akhir). Entrance 0,45 detik + delay 0,55 detik hanya ada di kode (section INSPEKSI TERMINAL); baris §8A r3 tetap BELUM.
- Awan hero: di replika awan dibangun drift lambat dengan laju ~12 px/detik (terukur dari kode) via gerak kontinu; durasi loop tetap "tidak tercatat" karena shader WebGL asli tidak punya durasi loop tetap.
- Marquee logo: di replika dibangun sebagai marquee JS/CSS asli 100 detik/loop (linear, infinite).
- Header sticky menumpuk heading services saat scroll (wordmark "Index Weekly Lab" duduk melintasi garis heading) → di replika header dibangun fixed; perilaku menumpuk ini dicatat apa adanya.
- Hanya kartu "Website" yang menampilkan link "EXPLORE" tanpa hover → di replika link "EXPLORE WEBSITE →" terlihat default di kartu Website, kartu lain menampilkan link "EXPLORE … →" saat hover.
- Awal heading services terpotong di tepi atas viewport ("[cut] and technology, to build systems that flex as your future unfolds.") → di replika fragmen dibangun terlihat apa adanya, tidak dilengkapi.
- Gambar kartu work: di replika memakai blok placeholder berlabel, bukan gambar asli.
- Warna di build memakai nama warna CSS (skyblue, white, black, lightgrey, dimgrey) sebagai aproksimasi dari observasi visual (hero biru langit, awan putih, teks putih, kartu putih, teks hitam).
- Stand-in di replika: marquee logo 100 detik/loop adalah nilai asli terukur (bukan stand-in); drift awan memakai laju terukur ~12 px/detik (bukan stand-in durasi); placeholder gambar berlabel dipakai untuk gambar kartu work.
- Halaman kedua Work (INTERNAL) dibangun sebagai view terpisah di file yang sama; header berubah hitam-di-putih setelah hero dibangun di view tersebut.
- Mengklik "Work" pertama kali dilaporkan tidak bernavigasi, tetapi pembacaan baru kemudian menunjukkan URL sebagai /work (navigasi satu halaman).
- Tidak ada banner cookie / modal; tidak ada yang diklik untuk cookie.

## 12. Cookie & Data

- Cookie: tidak ada modal cookie dan tidak ada strip cookie yang muncul di load, scroll, atau hover mana pun. Satu-satunya kata privasi yang terlihat adalah link footer "Privacy policy" dan "Cookie policy"; tidak ada teks strip untuk dikutip.
- Data: tidak ada teks yang dikutip dari page data saja — semua teks di atas terbaca di screenshot.
- Cek silang curl parent (29 Nov ~15:18 Makkah): homepage HTTP 200, 227.675 byte ("Index Weekly Lab" 20×).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://indexweeklylab.example — dicek terminal 29 Nov 2026 ~15:25 Makkah, homepage HTTP 200, 227.675 B, 0,86 detik, final URL https://indexweeklylab.example (tanpa redirect; cek silang parent: 200, 227.675 B, "Index Weekly Lab" 20×).
- Stack: Next.js (Turbopack), Tailwind, framer-motion, WebGL (canvas awan).
- File CSS yang dibedah: `/_next/static/immutable/chunks/3m8-7zg3jnreq.css` (200, 154.736 B, Tailwind + custom); `/_next/static/immutable/chunks/1ajw3xtnmijix.css` (200, 991 B); 17 chunk JS diunduh (yang relevan: `0ssi2kr2bezdo.js` hero/marquee/services, `1u5150ftt_cju.js` awan WebGL + pill, `16qn1fr2knjlr.js` navbar, `1rozydr6omgex.js` definisi pill).
- Logo marquee: inline style `animation: carousel-marquee 100s linear infinite; width: max-content`; keyframes (styled-jsx di JS): `@keyframes carousel-marquee { 0% { transform: translate(0) } to { transform: translate(-50%) } }` → **100 detik per loop**, linear, infinite.
- Awan hero (canvas WebGL, shader prosedural, bukan CSS): `drift = uTime * (0.004 + uSpeed * 0.004) + uMorph * 0.06`; default `CLOUDS_DIAL_DEFAULTS = { sky: "Midday", speed: 2, fullness: 1, intensity: .5, size: .75 }` → pada speed 2: **0,012 unit/detik**; komentar di kode: *"at the default speed dial (2) a wisp moves ~12px/s on a 1600px viewport"*. Loop `requestAnimationFrame`, `uTime` diakumulasi dalam detik. Gerak kontinu tanpa durasi loop tetap (posisi di-wrap dengan `mod`). Noise flow: `vec2(uTime * 0.010 + uMorph * 0.35, -uTime * 0.006 - uMorph * 0.2)` — bentuk awan juga berubah perlahan seiring waktu.
- Entrance hero-copy: framer-motion `initial: { opacity: 0, filter: "blur(14px)" }` → `animate: { opacity: 1, filter: "blur(0px)" }`, `transition: { delay: .55, duration: .45, ease: "easeOut" }` → **delay 0,55 detik + durasi 0,45 detik**. H1 sendiri juga `transition-opacity duration-300 ease-out` (0,3 detik, mulai `opacity-0`, dilepas saat `d.ready`).
- Sky-stage fade: `initial: { opacity: 0 }` → `animate: { opacity: 1 }`, `transition: { duration: .7, ease: "easeOut" }` → 0,7 detik.
- Marquee logo muncul: `hero-logo-marquee` motion.div `initial: { opacity: 0 }` → `animate: { opacity: 1 }`, `transition: { delay: .55, duration: .45, ease: "easeOut" }`.
- Section reveal (whileInView, mis. heading services): `initial: { opacity: 0, y: 48 }` → `whileInView: { opacity: 1, y: 0 }`, `viewport: { once: true, amount: .12 }`, `transition: { duration: .7, ease: "easeOut" }` → 0,7 detik.
- Route transition: `.route-content { transition: opacity .36s cubic-bezier(.65,0,.35,1) }`; saat covering: `opacity .46s cubic-bezier(.22,1,.36,1)`.
- Header/navbar: `transition-colors duration-200` (0,2 detik).
- Service-card "EXPLORE" reveal: `translate-y-1.5 opacity-0` → `group-hover:translate-y-0 group-hover:opacity-100`, `transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]` → **0,3 detik**, cubic-bezier(.22,1,.36,1), translate + fade.
- Work tile image: `transition-transform duration-500 group-hover:scale-[1.02]` (0,5 detik); tag work: `transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]` + `transitionDelay: 70*i ms` per tag.
- Toast: `hurdle-toast-in .48s cubic-bezier(.16,1,.3,1) both`, `hurdle-toast-out .28s cubic-bezier(.7,0,.84,0) both`, `hurdle-toast-fade .2s both`.
- Keyframes lain (Tailwind): `spin` (rotate 360°), `pulse` (opacity .5 di 50%), `enter`/`exit` (default 0,15 detik), `accordion-down`/`accordion-up` (0,2 detik, ease-out).
- **Tidak ada** aturan hover/transition pada tombol pill "Contact" — class pill (`PRIMARY_PILL_CLASS`) hanya `inline-flex h-11 ... rounded-full bg-white px-5 text-[15px] ... text-[lab(63%_-6.24_-15.45)]`, tanpa `hover:`/`transition`. Satu-satunya durasi warna di header adalah `transition-colors duration-200` milik elemen header itu sendiri.
- Font: GeistSans (sans) + GeistMono (mono), via `font-family: 'GeistSans', 'GeistSans Fallback'` / `'GeistMono', ui-monospace, ...`.
- Warna (palet langit WebGL, `SKY_PALETTE_DEFAULTS`): Midday (default): top `#6fb4ec`, mid `#a9d3f5`, bot `#bddef5`, tint `#ffffff`. Mode "Live" memilih palet per jam: Pre-dawn `#3d4468/#5b5787/#b07f97`, Sunrise `#93a5cd/#eed3b7/#f5bb86`, Morning `#8abbec/#bcd9f5/#e8f3fc`, Afternoon `#7cb2e2/#b9d4ec/#f0e6cf`, Sunset `#5a6ca6/#d9a3ab/#f7b06e`, Dusk `#2e2d59/#6f4f7e/#d97a50`.
- Breakpoint: Tailwind `40rem / 48rem / 64rem / 80rem / 96rem`, plus `@media (min-width: 1400px)`; `prefers-reduced-motion: reduce` menonaktifkan route transition.
- Radius: `--radius: .5rem`; `--radius-xl: .75rem`, `--radius-2xl: 1rem`, `--radius-3xl: 1.5rem`; `rounded-full` praktis tak hingga. Sky-stage: `rounded-2xl`, `inset-3`.
- Ukuran teks: H1 hero `text-[12vw] md:text-[5.6vw] leading-[0.92] tracking-[-0.04em] font-medium max-w-[800px] text-white`. Navbar `h-[77px]`, pill `h-11 px-5 text-[15px]`.
- Pemetaan ke §8A (parent 2/7):
  - r1 — strip logo bergeser ke kiri sendiri — TERPETAKAN — `carousel-marquee 100s linear infinite`, translate 0 → -50% → **100 detik/loop** (fill §8A).
  - r2 — awan hero berubah bentuk/posisi — TERPETAKAN — shader WebGL, drift = uTime·(0,004+uSpeed·0,004); speed default 2 → ~12 px/detik di viewport 1600 px; bentuk berubah via noise flow `uTime·0,010 / -uTime·0,006`; kontinu, tanpa durasi loop tetap → **mekanisme + laju terukur (bukan durasi loop; tidak ada angka loop yang bisa diisi selain laju)**.
  - r3 — heading hero tidak ada di load pertama — TERPETAKAN — hero-copy: delay 0,55 detik + durasi 0,45 detik, blur 14px→0 + fade (easeOut); H1 tambahan fade 0,3 detik; sky-stage fade 0,7 detik → **0,45 detik (+delay 0,55 detik)**. **Status §8A tetap BELUM (keputusan parent) — nilai ini terminal-only, bukan fill.**
  - r4 — hover tint "Contact" — terminal-only — tidak ada aturan hover/transition pada pill di kode; satu-satunya durasi warna terdekat adalah `transition-colors duration-200` milik header, bukan pill → **tetap BELUM (mekanisme tint tidak ditemukan di kode)**.
  - r5 — hover reveal "EXPLORE STRATEGY →" — TERPETAKAN — `transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]`, translate-y-1.5 + opacity 0 → 0/100 → **0,3 detik**. **Status §8A tetap BELUM (keputusan parent) — nilai ini terminal-only, bukan fill.**
  - r6 — header sticky (berubah warna) — TERPETAKAN — navbar `transition-colors duration-200` → **0,2 detik untuk perubahan warna (sticky/fixed sendiri tanpa durasi)**. **Status §8A tetap BELUM (keputusan parent) — nilai ini terminal-only, bukan fill.**
  - r7 — hover tanpa perubahan ("Work with us", kartu Buildplus) — terminal-only — tidak ada aturan animasi/hover yang relevan ditemukan → **tetap BELUM**.
