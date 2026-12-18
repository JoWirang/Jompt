# Spesifikasi Replika 1:1 — SyncHarbor 81 — https://syncharbor81.example

Gabungan No. 899 (DPS batch 140, OnePageLove). Diobservasi live 29 Nov 2026 ~14:26 Makkah, browser cloud, desktop, homepage dimuat 2× (load pertama dan reload), scroll penuh, hover 2×, satu halaman kedua dibuka, final reload. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie yang diklik. FULL. §8A 0/1.

## §1 Ringkasan

- Nama situs: SyncHarbor 81
- URL: https://syncharbor81.example
- Jenis: situs pribadi / blog seorang frontend software engineer (daftar tulisan).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate.
- Halaman putih, kolom tengah sempit; heading, baris intro dengan link bergaris bawah, tiga pill filter, daftar panjang link postingan dipisah garis tipis, dan tanda tangan tulisan tangan di bawah. Tanpa menu navigasi atau footer.

## §2 Struktur

Urutan halaman dari atas ke bawah:

- Heading: "SyncHarbor 81".
- Baris intro: "Frontend Software Engineer at Supabase based in Mallorca. You can find me on Twitter and GitHub." (link "Supabase", "Twitter", "GitHub" bergaris bawah).
- Tiga pill filter: "Thoughts", "Notes", "Bookmarks".
- Daftar panjang link postingan (20 item, lihat §7), dipisah garis tipis; sebagian item memakai subtitle abu di bawah judul.
- Tanda tangan tulisan tangan: "SyncHarbor 81".
- Elemen gambar potret tidak pernah muncul terlihat di screenshot mana pun (§11).

## §3 Warna & Tipografi

- Warna (dalam kata-kata saja, tanpa hex): latar putih, teks hitam, subtitle dan garis pemisah abu redup, pill berlatar abu sangat pucat.
- Tipografi (dalam kata-kata saja, tanpa nama font): sans-serif polos; heading medium-bold; teks intro medium; judul daftar medium reguler; subtitle lebih kecil abu redup; tanda tangan dalam script tulisan tangan kasual.
- Tidak ada kode hex atau nama font yang dicatat di observasi browser; nilai hex dan font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di akhir file ini.

## §4 Header

- Tidak ada header/navigasi terpisah; heading "SyncHarbor 81" adalah judul halaman di atas kolom.
- Tidak ada logo teks terpisah.

## §5 Hero

- Tidak ada hero terpisah; bagian atas halaman adalah heading + baris intro + pill filter (§2).

## §6 Section demi section

- Heading + intro: "SyncHarbor 81" / "Frontend Software Engineer at Supabase based in Mallorca. You can find me on Twitter and GitHub."
- Pill filter: "Thoughts", "Notes", "Bookmarks".
- Daftar postingan: 20 item, urutan persis seperti di §7.
- Penutup: tanda tangan tulisan tangan "SyncHarbor 81".
- Footer: tidak ada.

## §7 Teks Verbatim

Semua teks di bawah ini verbatim dari screenshot:

- Heading: "SyncHarbor 81"
- Intro: "Frontend Software Engineer at Supabase based in Mallorca. You can find me on Twitter and GitHub."
- Pill: "Thoughts" / "Notes" / "Bookmarks"
- Daftar postingan (berurutan):
  1. "iOS / React Native Tools"
  2. "Open PR Agent Skill"
  3. "Resources for Scaling your Supabase project"
  4. "code-review skill"
  5. "Ship Postgres Migrations to Supabase Prod Without Pain" — subtitle: "Schema changes break things. The goal is to make them boring."
  6. "Supabasito.png"
  7. "Vercel Build Error: ERR_PNPM_UNSUPPORTED_ENGINE Unsupported environment (bad pnpm and/or Node.js version)"
  8. "Personal Philosophy"
  9. "what to post on twitter"
  10. "2 years at Supabase"
  11. "Delete local branches older than 1 week"
  12. "ESP32 Captive Portal Wi-Fi Provisioning"
  13. "life changing sleeping advice"
  14. "Built a tool: PixelToSVG" — subtitle: "Easy and quick pixel to SVG tool to create icons."
  15. "Academic, Professional and Entrepreneurial success"
  16. "On using AI to code"
  17. "Supabase things you should know"
  18. "Podcasts"
  19. "it's better to do things without optimizing for anything than optimize for everything and do nothing"
  20. "testing video embeds and uploads!" — subtitle: "just testing a new feature for zenblog."
- Tanda tangan: "SyncHarbor 81"

Teks halaman kedua "2 years at Supabase" ada di §9.

## §8 Animasi & Interaksi

- Hover pill "Thoughts" (ronde 1): tidak ada perubahan terlihat.
- Hover "Supabase" (ronde 1): sudah bergaris bawah, tidak ada perubahan yang bisa dibedakan.
- Hover pill "Notes" (ronde 2): tidak ada perubahan terlihat.
- Hover "2 years at Supabase" (ronde 2): garis bawah muncul saat hover (garis bawah yang sama juga terlihat di "On using AI to code" saat kursor berhenti di baris itu selama scroll).
- Underline hover adalah instant swap — §8A baris 1, BELUM.

### §8A Daftar per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Hover | Link daftar postingan (20 link) dan pill filter (Thoughts, Notes, Bookmarks) | Garis bawah muncul saat hover | BELUM | tidak tercatat | Instant swap, tanpa gerak teramati; terminal: 20 link daftar memakai hover:underline tanpa transition; pill memakai transition-all .15s, tetapi text-decoration-line adalah properti diskrit sehingga garis bawah tetap snap on/off — tidak ada durasi terukur untuk underline itu sendiri |

Terverifikasi: 0 animasi. BELUM: 1 animasi.

## §9 Halaman Kedua

- Halaman kedua: "2 years at Supabase" — dibuka di tempat, URL sama (in-place, bukan domain lain), jadi dibangun sebagai view atas dalam file yang sama (§11).
- Teks yang terlihat di halaman kedua (verbatim dari screenshot):
  - "December 14, 2025"
  - Heading: "2 years at Supabase"
  - Area kartu putih besar (gambar masih loading/putih saat ditangkap) — placeholder berlabel di build (§11).
  - "Lessons learned"
  - Bullet 1: "The basics are boring and invisible, but non-negotiable: docs, stability, performance, observability, polishing."
  - Bullet 2: "Covering the basics requires focused work. Distractions make you forget them."
  - Bullet 3: "Learn to cut noise aggressively. Slack threads, channels, emails, notifications. Less noise equals more focused work. More focused work means the basics actually get done."
  - Bullet 4 (terpotong di tepi bawah layar saat observasi, hanya awalnya yang tertangkap): "Negative feedback is easy to fixate on. It often points to real pain, so it"

## §10 Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## §11 Perbedaan & Catatan

- Halaman kedua "2 years at Supabase" (URL sama, in-place) dibangun sebagai view atas dalam file yang sama; tautan kembali memakai teks "← SyncHarbor 81" (chrome build, bukan copy situs).
- Gambar kartu besar di halaman kedua masih loading/putih saat tangkapan pertama — build memakai placeholder berlabel "[GAMBAR] kartu besar — gambar masih loading/putih saat observasi".
- Bullet keempat halaman kedua terpotong di tepi bawah layar saat observasi — build menampilkan persis teks yang tertangkap, tanpa melanjutkan kalimatnya; sisanya tidak tercatat.
- Gambar potret tidak pernah muncul di screenshot mana pun — TIDAK dibangun dan TIDAK dikarang; tidak ada placeholder potret di build.
- Tanda tangan di situs asli adalah gambar (/signature.svg, lebar 100px) — build merendernya sebagai teks "SyncHarbor 81" bergaya tulisan tangan; ini aproksimasi media, bukan teks yang dikarang.
- Pill filter (Thoughts / Notes / Bookmarks) dibangun statis tanpa aksi klik — perilaku filter tidak teramati saat observasi, jadi tidak direplika.
- Underline hover dibangun sebagai garis bawah yang muncul seketika saat hover, tanpa transition — sesuai §8A baris 1 (BELUM, instant swap). Nilai terminal transition-all .15s pada pill tidak direplika sebagai animasi karena tidak berlaku untuk garis bawah (properti diskrit) dan tidak ada perubahan warna/latar yang teramati.
- Tidak ada stand-in berdurasi di build; durasi §8A "tidak tercatat".
- Kontradiksi: tidak ada kontradiksi antara observasi browser dan inspeksi terminal yang memengaruhi draft. Cek silang curl parent: homepage HTTP 200, 44.787 B, "SyncHarbor 81" 1× (HTML satu baris panjang) — situs terkonfirmasi hidup. Load 1, 2, dan final reload identik; tidak ada anomali di homepage.

## §12 Cookie & Data

- Tidak ada teks cookie/privasi terlihat di situs ini.
- Tidak ada data dari page-data/text view yang dipakai sebagai copy teramati; semua teks di §7 dan §9 berasal dari screenshot.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~14:37 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 44.787 B. Framework: Next.js + Tailwind (preflight + utilitas). CSS utama `/_next/static/chunks/0sr7mvhorcx0f.css` HTTP 200, 26.529 B. Chunk JS homepage diunduh (9 file, semua 200).

- Font: tanpa @font-face — font sistem saja: `font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji`; mono: `ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace`.
- Warna (token, persis): latar `bg-slate-50/70` = `#f8fafcb3`; teks `text-slate-800` = `rgb(30 41 59)`; pill `bg-slate-100` = `rgb(241 245 249)`; hover `text-blue-600` = `rgb(37 99 235)`.
- Tipografi terukur: header `text-xl` = `font-size:1.25rem;line-height:1.75rem`, `font-medium`; H1 `class=""` (mewarisi text-xl). Tanda tangan = gambar `/signature.svg` (lebar 100px), bukan teks.
- Layout: container `.container{max-width:42rem;margin-left:auto;margin-right:auto;padding-left:.75rem;padding-right:.75rem}` (aturan custom, menimpa default Tailwind 1400px); padding 1,5rem pada ≥768px.
- Radius: `--radius:.5rem`; pill `rounded-full` = `9999px`; `.3125rem` / `.375rem` / `1rem` juga ada.
- Breakpoint: 640px, 768px, 1400px.
- Keyframes: `enter` / `exit` (Tailwind animate-in: `opacity:var(--tw-enter-opacity,1)` + `translate3d/scale3d/rotate` via variabel) — utilitas `duration-200` (`.2s`) dan `duration-300` (`.3s`) ada di CSS tetapi 0× dipakai di homepage.
- Transition terukur: `.transition-all{transition-property:all;transition-duration:.15s;transition-timing-function:cubic-bezier(.4,0,.2,1)}`; `.transition-opacity` sama (`.15s`, cubic-bezier yang sama) — 0× dipakai di homepage.
- Hover underline: `.hover\:underline:hover{text-decoration-line:underline}`; link eksternal (Supabase/Twitter/GitHub) memakai `class="underline"` permanen.
- CATATAN PEMETAAN §8A:
  - r1 (underline hover — BELUM): TERPETAKAN — 23 anchor memakai `hover:underline`: 20 link daftar postingan (`/writing/...`, `class="py-3 px-3 text-slate-800 flex hover:underline"`) tanpa kelas transition/duration apa pun → garis bawah muncul/hilang seketika, konsisten dengan BELUM (instant swap); 3 pill filter (`class="text-slate-800 py-2 hover:underline transition-all"`) memakai `transition-all` = `.15s` cubic-bezier(.4,0,.2,1) pada properti `all`, tetapi `text-decoration-line` adalah properti diskrit (tidak bisa diinterpolasi), jadi garis bawah tetap snap on/off; hanya warna/latar yang bisa melunak selama .15s. Bukan durasi underline. Tidak ada durasi terukur untuk underline itu sendiri — pemetaan mendukung status BELUM.
  - Kandidat (bukan §8A, terminal-only): fade-in pill saat load (framer-motion, chunk `0g2bzugmxum3f.js`): pembungkus pill `<div style="opacity:0">` = `initial:{opacity:0}, animate:{opacity:1}, transition:{delay:.1}` — delay `0.1` detik; durasi tidak dinyatakan di kode (default library framer-motion). Bukan baris §8A (laporan hanya mencatat r1 underline), jadi hanya kandidat.
- Fill TERPETAKAN: tidak ada (r1 tetap BELUM, durasi "tidak tercatat").
