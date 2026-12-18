# Spesifikasi Replika 1:1 — Note & Type West — https://notetypewest.example

Gabungan No. 875 (DPS batch 135, SiteInspire; DPS #475). Diobservasi live 29 Nov 2026, browser cloud, desktop, homepage dimuat 2× (load pertama dan reload). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie yang diklik. PARTIAL — grup cookie #32: modal Cookiebot by Usercentrics menutupi halaman pada load 2, observasi dihentikan (tanpa scroll, hover, halaman kedua, final reload). §8A 0/1.

## §1 Ringkasan

- Nama situs: Note & Type West
- URL: https://notetypewest.example
- Jenis: merek/desain Note & Type West (produk, retailer, cerita).
- Bahasa: Inggris (dengan pilihan EN / DE).
- Tidak ada login gate atau age gate.
- PARTIAL: yang tertangkap hanya load 1 (hero bersih) — header, "Note & Type West", "EST. 1975", "Design by Tradition. Note & Type West by Heart." Load 2 tertutup modal cookie yang tidak diklik; scroll, hover, halaman kedua, dan final reload tertunda menunggu keputusan Jo.

## §2 Struktur

Urutan halaman dari atas ke bawah (yang tertangkap di load 1):

- Header: "Products", "Retailers", "Stories", "About", "Contact", "EN / DE".
- Hero layar penuh: foto/video burung camar di atas atap Note & Type West, teks tengah "Note & Type West", "EST. 1975", "Design by Tradition. Note & Type West by Heart."
- Bagian bawah hero / section lain: TIDAK tertangkap (scroll tidak dilakukan karena observasi dihentikan di load 2).
- Load 2: halaman di belakang modal cookie tampak redup/blur; tidak ada yang diklik.

## §3 Warna & Tipografi

- Warna (dalam kata-kata saja, tanpa hex): hero berupa foto/video burung camar di atas atap Note & Type West; teks tengah gelap/terang di atas foto (kontras dengan langit dan atap).
- Tipografi (dalam kata-kata saja, tanpa nama font): "Note & Type West" huruf kapital besar di tengah hero; "EST. 1975" kecil; "Design by Tradition. Note & Type West by Heart." sebagai tagline.
- Tidak ada kode hex atau nama font yang dicatat di observasi browser; nilai hex dan font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## §4 Header

- Satu baris di atas hero.
- Link: "Products", "Retailers", "Stories", "About", "Contact".
- Pilihan bahasa: "EN / DE".
- Tidak ada logo teks terpisah yang tertangkap selain nama di tengah hero.
- Hover header: TIDAK teramati (observasi dihentikan sebelum hover) — tertunda, §11.

## §5 Hero

- Layar penuh: foto/video burung camar di atas atap Note & Type West.
- Teks tengah: "Note & Type West".
- Di bawahnya: "EST. 1975".
- Tagline: "Design by Tradition. Note & Type West by Heart."
- Posisi burung camar BERBEDA antara screenshot load 1 dan load 2 — diduga video hero yang bergerak, tapi tidak ada durasi yang terukur (§8A baris 1, BELUM).
- Load 1: layar putih kosong dulu, hero muncul setelah ~15 detik.
- Build: hero dibangun sebagai placeholder video berlabel (§11).

## §6 Section demi section

- Hero: satu-satunya section yang tertangkap (lihat §5).
- Section di bawah hero: TIDAK tertangkap — scroll tidak dilakukan karena observasi dihentikan di load 2 (modal cookie). Tertunda menunggu keputusan Jo.
- Footer: TIDAK tertangkap.

## §7 Teks Verbatim

Semua teks di bawah ini verbatim dari screenshot load 1 (hero bersih):

- Header: "Products" / "Retailers" / "Stories" / "About" / "Contact" / "EN / DE"
- Hero: "Note & Type West" / "EST. 1975" / "Design by Tradition. Note & Type West by Heart."

Teks modal cookie TIDAK termasuk di sini — teks modal hanya dicatat di §12.

## §8 Animasi & Interaksi

- Load: layar putih kosong, hero muncul setelah ~15 detik — BELUM.
- Video hero diduga: posisi burung camar berbeda antara screenshot load 1 dan load 2 — BELUM (belum terukur, tidak ada durasi video/loop yang tercatat).
- Scroll, hover, halaman kedua: TIDAK teramati — observasi dihentikan di load 2.

### §8A Daftar per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load | Video hero (burung camar di atas atap Note & Type West) | Diduga video bergerak — posisi camar berbeda antara screenshot load 1 dan load 2; blank putih ~15 detik sebelum hero muncul | BELUM | tidak tercatat | Belum terukur; durasi video/loop tidak tercatat; kandidat terminal hero fade opacity 0,8 detik saat videoLoaded adalah mekanisme kemunculan hero setelah video siap, bukan durasi video — BUKAN fill, JANGAN isi |

Terverifikasi: 0 animasi. BELUM: 1 animasi.

## §9 Halaman Kedua

- TIDAK dibuka. Observasi dihentikan di load 2 karena modal cookie menutupi halaman; tidak ada klik pada halaman kedua.
- Tidak ada halaman kedua yang dibangun di build. Halaman kedua tertunda menunggu keputusan Jo (grup cookie #32).

## §10 Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## §11 Perbedaan & Catatan

- PARTIAL — grup cookie #32: modal Cookiebot by Usercentrics menutupi halaman pada load 2; tidak ada tombol yang diklik, observasi dihentikan tanpa scroll, hover, halaman kedua, dan final reload. Draft memakai yang tertangkap di load 1 (header + hero); scroll + hover + halaman kedua tertunda menunggu keputusan Jo.
- Video hero diduga (posisi camar berbeda antar screenshot) — build memakai placeholder video berlabel "Video placeholder — burung camar di atas atap Note & Type West" + §8A baris 1 tetap BELUM, durasi "tidak tercatat". Tidak ada stand-in berdurasi di build.
- Load 1: layar putih kosong, hero muncul setelah ~15 detik — jeda muat TIDAK direplika sebagai animasi (waktu load, bukan animasi terukur).
- Modal cookie TIDAK dibangun (aturan keras: banner/modal cookie tidak pernah di build); teks modal hanya di §12.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba; tidak ada yang diklik pada modal cookie.
- Kontradiksi: tidak ada kontradiksi antara observasi browser dan inspeksi terminal yang memengaruhi draft. Cek silang curl parent: homepage HTTP 200, 170.580 B, "Note & Type West" 10× — situs terkonfirmasi hidup. Inspeksi terminal jalan normal (observasi browser PARTIAL tidak menghalangi curl/CSS): hero memakai `<mux-video>` (Mux player), tidak ada tag `<video>` mentah.

## §12 Cookie & Data

- Modal Cookiebot by Usercentrics — TIDAK dibangun (aturan keras). Teks modal yang terlihat di screenshot load 2 (dicatat, tidak diklik): "Cookiebot by Usercentrics" / tab "Consent" / "Details" / "About" / heading "This website uses cookies" / body "We use cookies to personalise content and ads, to provide social media features and to analyse our traffic. We also share information about your use of our site with our social media, advertising and analytics partners who may combine it with other information that you've provided to them or that they've collected from your use of their services." / kategori "Necessary" / "Preferences" / "Statistics" / "Marketing" / tombol "DENY" / "ALLOW SELECTION" / "ALLOW ALL". Halaman di belakang modal tampak redup/blur.
- Tidak ada data dari page-data/text view yang dipakai sebagai copy teramati; semua teks di §7 berasal dari screenshot load 1.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~14:01 Makkah (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 170.580 byte (170.573 karakter). Platform: Astro. Inspeksi terminal jalan normal (observasi browser PARTIAL tidak menghalangi curl/CSS). Cek silang curl parent 29 Nov ~13:53: "Note & Type West" 10× — situs terkonfirmasi hidup.

- CSS dibedah: `OrganizationSchema.css` 53.301 byte + `SectionsBuilder.css` 16.434 byte. Total CSS dibedah: 69.737 byte.
- HTML: tidak ada tag `<video>` mentah — hero memakai `<mux-video>` (Mux player) dengan toggle `videoLoaded ? 'opacity-100' : 'opacity-0'`.
- Durasi / animasi:
  - Hero media fade: `transition: opacity .8s var(--ease-custom-in-out)` (2× — status `opacity: 0` → `opacity: .5`/`opacity: 1`) — diterapkan pada media hero saat `videoLoaded`. `--ease-custom-in-out: cubic-bezier(.165, .84, .44, 1)`.
  - `animation: sweep calc(var(--width)*20ms) infinite alternate ease-in-out` — pada `.sweep` dengan `--width: 1000` → 20.000 ms (20 detik) per arah, infinite alternate. Keyframes `sweep`: translate horizontal (marquee/sweep). Elemen pemakainya tidak teramati di screenshot hero (terminal-only).
  - `animation: .3s ease-out forwards border-link-in` / `border-link-out` — animasi underline link (garis 300% lebar).
  - `transition: transform .25s cubic-bezier(0, 0, .25, 1)`; `transition: transform .3s ease-out, opacity .3s ease-in`; `transition: stroke-dashoffset .3s ease-out, stroke-opacity .3s ease-in`; `transition: all .3s`; `transition: opacity .2s linear`; `transition: opacity .15s ease`; `transition: border-color .15s ease`.
  - Keyframes: `card-reveal` (opacity 0 + translateY(1rem) → opacity 1 + translateY(0); dipakai inline pada menu: `animation: card-reveal 0.5s var(--ease-custom-in-out) both` saat `menuOpen`), `sweep`, `border-link-in`, `border-link-out`.
  - Easing: `--ease-in-out: cubic-bezier(.4, 0, .2, 1)`; default Tailwind `cubic-bezier(.4, 0, .2, 1)`, durasi default `.15s`.
  - Inline HTML: `setTimeout` 0 dan 200 ms; `setInterval` 2500 ms (konteks tidak dipetakan — terminal-only).
- Font (persis):
  - Display: `"ABC Arizona Flare", serif` (`--font-flare`); sans: `"ABC Arizona Sans", sans-serif` (`--font-sans`); mono: ui-monospace stack.
  - @font-face 20× — file `.otf` (bukan woff2): `ABCArizonaFlare-Thin/Light/Regular/Medium/Bold` (+ Italic) dan `ABCArizonaSans-Thin/Light/Regular/Medium/Bold` (+ Italic), di `/fonts/ABC%20Arizona%20Flare/` dan `/fonts/ABC%20Arizona%20Sans/`.
- Warna (token, persis): `--chalk-white: #faf8f4`, `--charcoal-gray: #504c4c`, `--dark-sky-blue: #bde1f4`, `--onyx: #161614`, `--onyx-muted: #16161480`, `--sand-gray: #e4e0dc`, `--error: #a8392d`, `--black: #000`, `--white: #fff`. Hex lain: `#9fc9e4`, `#beb8b2`, `#827c78`, `#a57a4b`, `#0078a8`, `#e4e0dccc`, `#1616144d`.
- Layout / breakpoint / radius / font-size:
  - Grid: `--grid-cols: 6` (mobile) / `12` (desktop); `--grid-gutter: 1.25rem`; kolom `--cols-1` s.d. `--cols-24` (calc dari `--single-column-in-vw`).
  - Breakpoint: 40rem, 48rem (3×), 64rem (3×), 80rem, 96rem, 1024px (3×), 1023.98px.
  - Border-radius: `0` (2×), `.25rem`, `3px`, `4px`, `5px`, `12px` — praktis tajam.
  - Font-size: `var(--text-base)` (5×), `var(--text-sm)` (4×), `var(--text-2xl)` (3×), `var(--text-xl/3xl/4xl)` (2×), `13px`, `22px`, `12px`, `10px`, `1.08333em`; fluid: `max(16px, calc(16px + 16*var(--zoom-amount)*(100vw - 1440px)/1440))`.
  - Max-width: `40rem`/`48rem`/`64rem`/`80rem`/`96rem` (skala Tailwind).
  - Grid: `repeat(2, minmax(0, 1fr))`, `repeat(var(--grid-cols), 1fr)`, `repeat(12, minmax(0, 1fr))`, `repeat(3/5, minmax(0, 1fr))`, `var(--cols-4) 1fr var(--cols-4)`.
  - H1: `<h1 class="uppercase flex flex-col items-center sr-only">` (tersembunyi, sr-only).
  - Hero: `s-fullscreen-hero ... relative h-svh min-h-screen overflow-hidden`, `aspect-9/16 lg:aspect-video`.
  - Inline style `transition` di HTML: tidak ada (0); inline `animation`: 1× (menu `card-reveal 0.5s`).
- CATATAN PEMETAAN §8A:
  - r1 (video hero diduga — BELUM): kandidat: hero media fade `transition: opacity` 0,8 detik, cubic-bezier(.165, .84, .44, 1) saat `videoLoaded` (mux-video `opacity-0` → `opacity-100`). Ini mekanisme kemunculan hero setelah video siap. Bukan TERPETAKAN: blank ~15 detik yang teramati adalah waktu load; durasi video/loop tidak terukur; tidak ada mid-state fade yang tertangkap. → JANGAN isi §8A.
  - Nilai lain (sweep 20 detik, border-link 0,3 detik, card-reveal 0,5 detik, setInterval 2500 ms) → terminal-only (elemennya tidak teramati / tidak ada baris §8A yang cocok; 875 hanya punya 1 baris §8A).
  - Fill TERPETAKAN: tidak ada. Fill kandidat: r1 (0,8 detik).
