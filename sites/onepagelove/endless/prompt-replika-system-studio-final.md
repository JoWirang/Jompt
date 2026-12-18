# Spesifikasi Replika 1:1 — Dispatch Press Prime — https://dispatchpressprime.example

Gabungan No. 901 (DPS batch 141, OnePageLove). Diobservasi live 29 Nov 2026 ~15:13 Makkah, browser cloud, desktop, homepage dimuat 2× (load pertama dan reload), scroll penuh, hover 2×, satu halaman kedua dibuka, final reload. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie yang diklik. FULL. §8A 0/4.

## §1 Ringkasan

- Nama situs: Dispatch Press Prime (System)
- URL: https://dispatchpressprime.example
- Jenis: situs studio desain eksperimental satu layar.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate.
- Homepage satu layar saja: latar putih polos, teks kecil hitam di tengah, kata raksasa outline "O SYSTEM" terpotong di tepi bawah. Tanpa header, navigasi, menu, atau footer.

## §2 Struktur

Urutan halaman dari atas ke bawah:

- Homepage: dua blok teks kecil hitam di tengah, lalu kata raksasa outline "O SYSTEM" di kaki layar, terpotong di tepi kiri, kanan, dan bawah.
- Tidak ada section lain: scroll ke bawah (dua page-scroll dan End) dan Home tidak menampilkan apa-apa lagi; layar yang sama kembali setiap kali.

## §3 Warna & Tipografi

- Warna (dalam kata-kata saja, tanpa hex): latar putih polos; teks hitam kecil; kata raksasa outline tipis dengan opacity redup.
- Tipografi (dalam kata-kata saja, tanpa nama font): sans-serif kecil di tengah; kata display raksasa outline tipis.
- Tidak ada kode hex atau nama font yang dicatat di observasi browser; nilai hex dan font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di akhir file ini.

## §4 Header

- Tidak ada header/navigasi di homepage.

## §5 Hero

- Latar putih polos.
- Blok teks pertama: "System is an experimental design studio making identity, software and objects."
- Blok teks kedua: "Our flagship product is Patch, a gen-z take on an application blocker." ("Patch" adalah link, bergaris bawah.)
- Di kaki layar: kata raksasa outline "O SYSTEM" — huruf "O" kiri dan huruf "M" kanan terpotong di tepi viewport, huruf-huruf terpotong di tepi bawah.

## §6 Section demi section

- Tidak ada section lain di homepage.
- Halaman kedua Patch ada di §9.

## §7 Teks Verbatim

Semua teks di bawah ini verbatim dari screenshot (urutan atas-bawah, lihat §5 untuk penempatan lengkap):

- Homepage: "System is an experimental design studio making identity, software and objects." / "Our flagship product is Patch, a gen-z take on an application blocker." / "O SYSTEM"
- Halaman kedua Patch: lihat §9.

## §8 Animasi & Interaksi

- Hover "Patch" (ronde 1 dan ronde 2, diselingi hover ke ruang kosong putih): tidak ada perubahan terlihat — tanpa perubahan warna, ukuran, garis bawah, tooltip, atau panel; layout halaman tetap identik — §8A baris 3, BELUM.
- Scroll di halaman Patch: gambar dan teks samping miring dan warp dalam perspektif dengan rainbow fringe di tepinya saat scroll — §8A baris 1, BELUM (scroll-driven).
- Header halaman Patch tetap di atas saat konten di-scroll — §8A baris 4, BELUM.
- Anomali load: di load pertama kata raksasa "O SYSTEM" hanya tampak sepotong tipis di tepi bawah; di load kedua dan final reload huruf outline penuh terlihat di posisi yang sama — §8A baris 2, BELUM.

### §8A Daftar per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Scroll | Gambar dan teks samping halaman Patch | Miring/warp perspektif dengan rainbow fringe saat scroll | BELUM | tidak tercatat | Scroll-driven: transform dihitung dari posisi scroll, bukan dari durasi waktu; tidak ada durasi waktu yang bisa dipetakan |
| 2 | Load halaman | Kata raksasa "O SYSTEM" di homepage | Tampak lebih tinggi di screenshot belakangan daripada di screenshot load pertama | BELUM | tidak tercatat | Tidak terulang di reload, sebab tidak pasti; tidak ada mekanisme entrance/animasi di homepage yang menjelaskannya |
| 3 | Hover | Link "Patch" | Tanpa perubahan terlihat | BELUM | tidak tercatat | Satu-satunya aturan hover homepage menghilangkan garis bawah, tanpa transition (swap instan) |
| 4 | Scroll | Header halaman Patch | Tetap di atas saat konten di-scroll | BELUM | tidak tercatat | Sticky/fixed, bukan animasi berdurasi |

Terverifikasi: 0 animasi. BELUM: 4 animasi.

## §9 Halaman Kedua

- Halaman kedua: https://dispatchpressprime.example — INTERNAL (domain sama). Dibangun sebagai view di file yang sama.
- Header sticky: dot hitam solid + "SYSTEM" di kiri atas, "2026" di atas "Patch" di tengah atas, dan di kanan atas intro "Patch is an app blocker with a body. A small silicone object you tap your phone against to lock your apps. We designed the product, brand, app and how it shows up in the world." plus, dalam teks kecil abu-abu, "Product design / Industrial design / Branding".
- Gambar-gambar besar: kotak hitam dengan kotak putih bergerigi dan "patch" dalam huruf kecil bulat putih; kotak abu-abu terang dengan grid 4×4 lingkaran menyatu, ber-caption "The logo mark is built up of sixteen circles, set four by four and fused into one. The bulges where they meet echo the device's scalloped edges. The same curves that make Patch easy to grip in the hand."; dan foto tangan memegang objek Patch bergerigi merah-oranye.
- Di bawah "Product": "Patch is moulded from soft silicone with an NFC chip and magnet baked inside." / "Tap your phone to lock your apps, tap again to unlock. It's designed to help people focus without noise." / "We wanted the shape to be small, fun, grippable and hard to forget."
- Diagram konstruksi berlabel "Magnet", "NFC" dan "50mm", ber-caption "Patch is built from a moulded silicone body, 50 by 50 mm. A passive NFC antenna sits at the centre with a magnet seated in its core. It's designed to sit and grip any surface."
- Panel hitam berisi daftar kata termasuk "Simple. Safe. Pillowy. Gripp…", "Bubbly. Texture…", "Memorable. Play…", "Colorful. Bold…", "Iconic. Loud…", "Bulbous. Geo…", "Symmetric…" (terpotong di tepi kanan).

## §10 Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## §11 Perbedaan & Catatan

- Kata raksasa "O SYSTEM" dibangun apa adanya: huruf "O" kiri dan "M" kanan terpotong di tepi viewport dan huruf-huruf terpotong di tepi bawah, seperti di situs asli. Anomali load pertama (hanya sepotong tipis terlihat) TIDAK direplika — build menampilkan huruf outline penuh, karena tidak ada mekanisme entrance yang terukur dan penyebabnya tidak tercatat.
- Gambar dan teks samping halaman Patch yang miring/warp saat scroll (§8A baris 1, BELUM, scroll-driven) dibangun STATIS, tanpa tilt/warp dan tanpa rainbow fringe — tidak ada durasi waktu yang bisa dipakai.
- Header halaman Patch dibangun sticky/fixed seperti teramati (§8A baris 4, BELUM).
- Hover link "Patch" dibangun tanpa perubahan gerak (§8A baris 3, BELUM); aturan hover yang menghilangkan garis bawah dibangun apa adanya.
- Panel hitam daftar kata dibangun verbatim apa adanya, termasuk potongan di tepi kanan ("Simple. Safe. Pillowy. Gripp…", dst.) — truncation dipertahankan.
- Gambar-gambar halaman Patch (kotak hitam bergerigi, grid lingkaran, foto tangan memegang objek) dibangun sebagai placeholder berlabel [GAMBAR] + deskripsi, karena build satu file tanpa aset eksternal.
- Tidak ada stand-in berdurasi di build — semua Durasi §8A "tidak tercatat".
- Cek silang curl parent: homepage HTTP 200, 10.643 B, "System" 7× — situs terkonfirmasi hidup. Halaman kedua Patch juga di-curl terminal: HTTP 200, 41.400 B.

## §12 Cookie & Data

- Tidak ada banner cookie, strip, modal, atau teks privasi yang terlihat di homepage maupun halaman Patch di load mana pun.
- Tidak ada data dari page-data/text view yang dipakai sebagai copy teramati; semua teks di §7 dan §9 berasal dari screenshot.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~15:30 Makkah (cara Moy: curl homepage + unduh CSS/JS + bedah python3). Homepage HTTP 200, 10.643 B, 0,48 dtk, `text/html; charset=utf-8`. Halaman kedua Patch `/work/patch` juga di-curl (200, 41.400 B). File yang dibedah: `/assets/styles-4C6a1p3Q.css` (200, 10.593 B, Tailwind v4); JS bundle `/assets/main-BWmCtFS0.js` (200, 413.753 B) + `/assets/index-q_AaMplx.js` (985 B, komponen homepage).

- Durasi: TIDAK ADA `transition`/`animation`/`@keyframes` di CSS maupun di HTML homepage (0 kemunculan). Satu-satunya nilai durasi di CSS adalah default Tailwind: `--default-transition-duration: .15s` (0,15 detik), `.duration-300 { transition-duration: .3s }` (0,3 detik), `--ease-out: cubic-bezier(0,0,.2,1)` — tetapi tidak satu pun dipakai di homepage (kelas `duration-300`/`transition-*` tidak muncul di `home.html` maupun `patch.html`; string `transition-opacity duration-300 ease-out` hanya ada di bundle JS, dipakai komponen gambar/lazy-load, bukan elemen §8A).
- Perangkap desimal: "15s" yang sempat muncul di grep mentah adalah artefak `.15s` (0,15 detik), BUKAN 15 detik. Tidak ada durasi 15 detik.
- Easing: `--ease-out: cubic-bezier(0,0,.2,1)` (default Tailwind, tidak terpakai di homepage).
- Font: `ABCCameraPlain` / `ABCCamera` (WOFF2 `ABCCameraPlainVariable`, `ABCCameraVariable` di-preload); fallback `ui-sans-serif, system-ui, sans-serif`; mono `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`. Variabel `--font-heading`, `--font-mono`.
- Warna (token Tailwind di CSS): `#000`, `#fff`, `#969696`, `#ff3b30`, `#ffa600`. Homepage sendiri: `bg-white text-black`, teks `text-gray-12`, logo raksasa `opacity-30` (opacity 0,3, SVG outline).
- Breakpoint: `@media(min-width:48rem)` (768 px), `@media(min-width:64rem)` (1024 px), `@media(hover:hover)`.
- Radius: `.25rem` (4 px), `0`.
- Ukuran teks: body homepage `text-[14px] leading-[1.5]`, container `max-w-[288px]`; ukuran lain di CSS: 13 px, 14 px, 15 px, `text-base` (1 rem).
- Inline style: 0. `<style>` blok: 0.
- Sticky/fixed: kelas utilitas `.fixed`, `.md:fixed`, `.md:sticky` ada di CSS. Di `patch.html` dipakai: header `md:fixed` + elemen `md:sticky` (top-0, z-20) — konsisten dengan header Patch sticky yang teramati. Homepage tidak memakai keduanya.
- Scroll-driven (r1): di `patch.html` ada 10× `data-curtain-text` + 26× `data-media-anchor`; di bundle JS ada `rotateX`/`rotateY` yang digerakkan `scrollY` (transform dihitung dari posisi scroll, bukan dari durasi waktu). Tidak ada `scroll-timeline`/`view-timeline`/`@keyframes`. Jadi tilt/warp memang scroll-driven — tidak ada durasi waktu yang bisa dipetakan.
- Anomali load-1 (r2): tidak ada mekanisme entrance/animasi di homepage yang menjelaskan "O SYSTEM" naik — tidak ada `transition`/`animation`/`opacity` beranimasi pada SVG logo (hanya `opacity-30` statis). Penyebab tetap tidak tercatat.
- CATATAN PEMETAAN §8A:
  - r1 (scroll, gambar + teks samping Patch, tilt/warp + rainbow fringe, BELUM): terminal-only — terkonfirmasi scroll-driven (transform rotateX/rotateY dari `scrollY` di JS, tanpa durasi waktu). Tidak ada angka durasi; status BELUM tetap.
  - r2 (load, "O SYSTEM" lebih tinggi di screenshot belakangan, BELUM): tidak tercatat — tidak ada animasi/transition apa pun di homepage yang bisa menjelaskan; penyebab tetap tidak diketahui.
  - r3 (hover, link "Patch", tanpa perubahan, BELUM): terminal-only — satu-satunya aturan hover homepage adalah `.hover\:no-underline:hover { text-decoration-line: none }` (hilangkan underline, tanpa `transition`, jadi swap instan 0 detik). Konsisten dengan "tanpa perubahan" yang teramati (perubahan underline saja, tanpa gerak).
  - r4 (scroll, header Patch sticky, BELUM): terminal-only — header memakai `md:fixed` + elemen `md:sticky` (top-0, z-20) pada ≥768 px; sticky/fixed, bukan animasi berdurasi. Status BELUM tetap.
- Fill: tidak ada — semua Durasi §8A tetap "tidak tercatat".
