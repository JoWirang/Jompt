# Spesifikasi Replika 1:1 — RelayFlow 15 — https://relayflow15.example

Gabungan No. 904 (DPS batch 141, OnePageLove). Diobservasi live 29 Nov 2026 ~15:13 Makkah, browser cloud, desktop, homepage dimuat 2× (load pertama dan reload), scroll penuh, hover 2×, satu halaman kedua dibuka, final reload. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie yang diklik. FULL. §8A 0/2.

## §1 Ringkasan

- Nama situs: RelayFlow 15
- URL: https://relayflow15.example
- Jenis: situs personal/link-in-bio developer.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate.
- Halaman gelap satu viewport: kolom tengah sempit, avatar kartun, nama besar, pill warna, kartu proyek, dock ikon mengambang di bawah tengah yang FIXED.

## §2 Struktur

Urutan halaman dari atas ke bawah:

- Avatar kartun melingkar (anak laki-laki berbaju oranye), lalu "RelayFlow 15" putih besar tebal.
- Section "/about": teks perkenalan + pill [Health] [Crypto] [AI] + kalimat hobi.
- Section "/socials": pill "Twitter", "GitHub", "LinkedIn" berikon.
- Section "/projects": dua kartu berdampingan — kartu gradient oranye "Copilot for Canvas UGC" dan kartu gelap "Kwizz AI, Scio Labs & 4 more".
- Bawah tengah: "Imprint   Privacy Policy" abu-abu kecil.
- Dock pill gelap mengambang di bawah tengah: ikon home, sparkle, X, GitHub, LinkedIn, pemisah, ikon matahari.

## §3 Warna & Tipografi

- Warna (dalam kata-kata saja, tanpa hex): latar nyaris hitam; teks putih tebal untuk nama; teks body abu terang; pill hijau gelap, ungu gelap, dan kuning-zaitun gelap; satu kartu proyek gradient oranye terang; satu kartu proyek gelap; dock pill gelap.
- Tipografi (dalam kata-kata saja, tanpa nama font): sans-serif tebal putih besar untuk nama; sans-serif abu terang untuk body; teks kecil abu untuk label section.
- Tidak ada kode hex atau nama font yang dicatat di observasi browser; nilai hex dan font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di akhir file ini.

## §4 Header

- Tidak ada header/navigasi terpisah.

## §5 Hero

- Avatar kartun melingkar di tengah atas: anak laki-laki berbaju oranye (dibangun sebagai placeholder [GAMBAR] + deskripsi, lihat §11).
- "RelayFlow 15" putih besar tebal di bawah avatar.

## §6 Section demi section

- "/about" — "Hey, I'm a fullstack developer and founder based in Germany." / "I have been building software in [Health] [Crypto] [AI] for over a decade after completing my computer science degree." (Health di pill hijau gelap, Crypto di pill ungu gelap, AI di pill kuning-zaitun gelap) / "When I'm not shipping products, I enjoy [icon] cooking with my wife, play with our [icon] toddler, and slice some [icon] balls over the net."
- "/socials" — pill "Twitter", "GitHub", "LinkedIn" berikon.
- "/projects" — kartu gradient oranye "Copilot for Canvas UGC" dengan "✳ viral.app" dan panah link eksternal; kartu gelap "Kwizz AI, Scio Labs & 4 more" dengan "Earlier projects" dan chevron, dengan garis bayangan kartu bertumpuk di bawahnya.
- Footer: "Imprint   Privacy Policy" abu-abu kecil di tengah bawah.
- Dock bawah tengah FIXED: pill gelap dengan ikon home, sparkle, X, GitHub, LinkedIn, pemisah, dan ikon matahari. Dock tetap di bawah tengah saat halaman di-scroll (§8A baris 2, BELUM).

## §7 Teks Verbatim

Semua teks di bawah ini verbatim dari screenshot (urutan atas-bawah, lihat §5–§6 untuk penempatan lengkap):

- "RelayFlow 15"
- "/about" / "Hey, I'm a fullstack developer and founder based in Germany." / "I have been building software in [Health] [Crypto] [AI] for over a decade after completing my computer science degree." / "When I'm not shipping products, I enjoy [icon] cooking with my wife, play with our [icon] toddler, and slice some [icon] balls over the net."
- "/socials" / "Twitter" / "GitHub" / "LinkedIn"
- "/projects" / "Copilot for Canvas UGC" / "✳ viral.app" / "Kwizz AI, Scio Labs & 4 more" / "Earlier projects"
- "Imprint   Privacy Policy"

Teks halaman kedua Privacy Policy ada di §9.

## §8 Animasi & Interaksi

- Hover kartu oranye "viral.app" (ronde 1): border glow terang muncul di sekeliling kartu — §8A baris 1, BELUM.
- Hover pill "Twitter" lalu kartu "Earlier projects" (ronde 2): pill Twitter mendapat highlight border terang yang sama, dan kartu "Earlier projects" mendapat highlight border terang yang sama. Tanpa perubahan warna, ukuran, atau teks, dan tanpa panel yang muncul — §8A baris 1, BELUM.
- Scroll: dock bawah tetap di tengah bawah — §8A baris 2, BELUM (fixed, bukan animasi berdurasi).
- Anomali: pemeriksaan gambar browser tiga kali melaporkan gambar avatar (tengah atas) gagal load/decode, meskipun avatar jelas terlihat di screenshot yang sama. Konten identik di load pertama, kedua, dan final reload.

### §8A Daftar per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Hover | Kartu proyek dan pill sosial | Border glow terang muncul | BELUM | tidak tercatat | Glow = ring/border dengan transition 0,3 detik di kode — nilai 0,3 detik DITOLAK sebagai fill §8A oleh parent; status BELUM tetap |
| 2 | Scroll | Dock ikon bawah | Tetap di tengah bawah saat halaman di-scroll | BELUM | tidak tercatat | Dock position fixed (bawah 16 px / 24 px bila tinggi ≥800 px, z-40); fixed, bukan animasi berdurasi |

Terverifikasi: 0 animasi. BELUM: 2 animasi.

## §9 Halaman Kedua

- Halaman kedua: https://relayflow15.example — INTERNAL (domain sama). Dibangun sebagai view di file yang sama.
- Layout tiga kolom: sidebar kiri "← relayflow15.example", "Socials" (Twitter, GitHub, LinkedIn), "Projects" (viral.app, More projects), dan di bawah "Imprint / Privacy Policy"; konten tengah "Privacy Policy" — "How relayflow15.example processes personal data."; sidebar kanan "On this page" berisi Controller, Hosting, Analytics, No Other Tracking, Contact by Email, Your Rights, Right to Object. Dock bawah mengambang juga ada di halaman ini.
- "Controller" — "The controller responsible for data processing on this website is RelayFlow 15 ventures UG (haftungsbeschränkt), Ernst-Haeckel-Platz 5/6, 07745 Jena, Germany, represented by the managing director RelayFlow 15 Zollmann. Email: hello@relayflow15.example"
- "Hosting" — "This website is hosted by Vercel Inc. (440 N Barranca Ave #4133, Covina, CA 91723, USA). When you visit the website, Vercel processes technical data such as your IP address, the requested page, date and time, referrer, and browser information to deliver the website and to protect it against abuse. These server logs are deleted automatically after a short period."
- "Analytics" — "To understand how the website is used, we use PostHog (PostHog Inc., USA). The data is stored on servers in the European Union (Frankfurt). No cookies are set and nothing is stored on your device. Each page load gets a random, temporary identifier that is discarded when you close or reload the page."

## §10 Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## §11 Perbedaan & Catatan

- Avatar kartun dibangun sebagai placeholder berlabel [GAMBAR] + deskripsi (anak laki-laki berbaju oranye, melingkar) — satu file, tanpa aset eksternal. Avatar dilaporkan gagal load/decode di observasi meskipun terlihat; placeholder dicatat di sini.
- Hover glow kartu proyek dan pill sosial dibangun sebagai highlight border terang yang muncul saat hover (§8A baris 1, BELUM). Nilai terminal 0,3 detik DITOLAK sebagai fill — Durasi tetap "tidak tercatat"; nilai itu hanya tercatat di section INSPEKSI TERMINAL. Build memakai swap instan tanpa transition agar tidak mengarang durasi.
- Dock bawah dibangun FIXED di tengah bawah (§8A baris 2, BELUM), hadir di homepage maupun di view Privacy Policy.
- Halaman kedua Privacy Policy dibangun sebagai top view di file yang sama; teks "No cookies are set and nothing is stored on your device." adalah copy halaman dan dibangun apa adanya.
- "Imprint" di footer tidak dibuka di observasi — tidak dibangun, hanya dicatat di sini.
- Tidak ada stand-in berdurasi di build — semua Durasi §8A "tidak tercatat".
- Cek silang curl parent: homepage HTTP 200, 88.242 B, "RelayFlow 15" 43× — situs terkonfirmasi hidup.

## §12 Cookie & Data

- Tidak ada banner cookie, strip, atau modal yang muncul di homepage maupun halaman Privacy Policy di load mana pun. Halaman Privacy Policy sendiri menyatakan "No cookies are set and nothing is stored on your device." dan memiliki section "No Other Tracking" di daftar isinya.
- Tidak ada data dari page-data/text view yang dipakai sebagai copy teramati; semua teks di §7 dan §9 berasal dari screenshot.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~15:30 Makkah (cara Moy: curl homepage + unduh CSS/JS + bedah python3). Homepage HTTP 200, 88.242 B, 0,62 dtk, `text/html; charset=utf-8`. File yang dibedah: `/_next/static/immutable/chunks/125sivfdugpno.css` (200, 3.605 B, font Geist) + `2zpnyja9-u1kq.css` (200, 138.337 B, Tailwind + Fumadocs); HTML inline `<style>` (nprogress). 12 chunk JS homepage tidak dibedah penuh — nilai hover/dock sudah terukur dari kelas di HTML + CSS.

- Durasi hover (r1): kartu proyek + pill sosial memakai `transition-shadow duration-300` = 0,3 detik (`group-hover:ring-4 group-hover:ring-offset-1` — ring/border glow muncul); teks pill `transition-colors` (durasi default Tailwind 0,15 detik); kartu "Earlier projects" `motion-safe:transition-[translate,opacity] motion-safe:duration-300 motion-safe:ease-out` (0,3 detik) untuk bayangan kartu bertumpuk (`translate-y-3 opacity-60`, `translate-y-1.5 opacity-90`); ikon dock `transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110` (0,3 detik, scale 1,10); tombol tema (ikon matahari) `transition-[rotate,scale,color] duration-500 group-hover:rotate-45` (0,5 detik, putar 45°); toggle `motion-safe:transition-[scale] motion-safe:duration-150 motion-safe:active:scale-[0.985]` (0,15 detik); teks "Earlier projects" `transition-colors duration-200` (0,2 detik).
- Keyframes di CSS: `pulse` (2 detik, `cubic-bezier(.4,0,.6,1)`, infinite — dipakai komponen loading, bukan elemen §8A), `enter`/`exit` (durasi default 0,15 detik, variabel `--tw-enter-*`), `fd-dialog-in/out` 0,3 detik `cubic-bezier(.16,1,.3,1)`, `fd-popover-in/out` 0,1 detik ease, `fd-fade-in/out` 0,3 detik ease. Tidak ada animasi yang dipakai elemen homepage §8A.
- Perangkap desimal: "15s" di grep mentah = artefak `.15s` (0,15 detik). Tidak ada durasi 15 detik.
- Font: `Geist` / `Geist Mono` (+ fallback `Geist Fallback`/`Geist Mono Fallback`); default `ui-sans-serif, system-ui, sans-serif`.
- Warna: latar gelap `#191c1e` (lab 10,1%), `#0a0a0a`, `#121212`, `#141414`, `#171717`; `--primary: #222` (terang) / `#f9f9f9` (gelap); aksen `#00c758`, `#0ac864`, `#0eb4641a`, `#007261`, `#038b66`; coral (ring) `ring-coral-400/30` (token Tailwind, nilai hex tidak diekstrak — tidak dicari lebih jauh karena bukan §8A).
- Breakpoint: 380 px, 500 px, `40rem` (640 px), `64rem` (1024 px), `80rem` (1280 px), `96rem` (1536 px), `min-height: 800px`, `min-width: 800px`.
- Radius: `--radius` (token), `.25rem`, `.3125rem`, `.375rem`, 2 px, 5 px, `calc(var(--radius) ± 4/8/12px)`; pill `2147483647px` (fully rounded).
- Ukuran teks: nama besar (kelas display, tidak diekstrak angkanya dari HTML — tidak ada `font-size` eksplisit di markup, memakai skala Tailwind); token di CSS: `.6875rem` (11 px), `.8125rem` (13 px), `.875rem` (14 px), `.9375rem` (15 px), `1.125rem` (18 px), `1.25em`–`1.42857em`.
- Inline style: 13 atribut `style` di HTML (sebagian besar di dalam payload RSC, bukan gaya visual homepage); `<style>` blok: 1 — nprogress: spinner `animation: nprogress-spinner 400ms linear infinite` (0,4 detik, putar 360°), bar 2 px fixed top.
- Sticky/fixed: dock bawah = `fixed inset-x-0 bottom-[max(16px,env(safe-area-inset-bottom))] z-40 flex justify-center` (naik jadi 24 px pada `hsm`, min-height 800 px). Tidak ada `sticky` pada elemen homepage.
- CATATAN PEMETAAN §8A:
  - r1 (hover, kartu proyek + pill sosial, border glow, BELUM): TERPETAKAN — glow = `group-hover:ring-4` + `ring-offset-1` dengan `transition-shadow duration-300` (0,3 detik, easing default); pill teks `transition-colors` 0,15 detik. Mekanisme + durasi cocok dengan yang teramati (glow muncul tanpa gerak lain). **Nilai 0,3 detik DITOLAK sebagai fill §8A oleh parent — Durasi r1 tetap "tidak tercatat".**
  - r2 (scroll, dock bawah tetap di tengah bawah, BELUM): terminal-only — dock `position: fixed` (bottom 16 px / 24 px ≥800 px tinggi, z-40); fixed, bukan animasi berdurasi. Status BELUM tetap.
- Fill: tidak ada — semua Durasi §8A tetap "tidak tercatat".
