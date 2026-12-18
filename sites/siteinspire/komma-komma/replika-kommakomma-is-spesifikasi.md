# Spesifikasi Replika 1:1 — Fieldnotes 16 — https://fieldnotes16.example

Gabungan No. 887 (DPS #687, batch 138, SiteInspire). Diobservasi live 29 Nov 2026 ~14:18–14:31 Makkah (tugas browser, cloud Env 1, desktop). Homepage dimuat 2× (load awal + reload), di-scroll penuh atas-bawah, hover 2× pada elemen interaktif utama, satu halaman kedua dibuka (Merla) dan di-reload. Tidak ada form yang diisi, tidak ada login, tidak ada kontrol cookie yang diklik.

## 1. Ringkasan

- Nama situs: Fieldnotes 16
- URL: https://fieldnotes16.example
- Jenis: studio desain / branding yang berbasis di Reykjavik, Islandia — "Small by design" (studio desain merek dan web).
- Bahasa: Inggris (dengan nama proyek berbahasa Islandia).
- Tidak ada login gate atau age gate; ada kotak cookie kanan bawah yang tidak menutupi konten utama (lihat §12).

## 2. Struktur

- Preloader (tanda koma hitam besar di latar abu pucat) di tiap load, lalu homepage.
- Header, hero poster berlatar hijau lumut, daftar Featured Projects, Services, testimoni, "Featured in:", footer dengan jam live.
- Halaman kedua: Merla (halaman proyek).
- Urutan halaman: preloader — header — hero poster — featured projects — services — testimoni — featured in — footer.

## 3. Warna & Tipografi (kata-kata saja, described, no hex published)

- Hijau lumut, abu pucat, hitam, putih, dengan aksen merah (tag "Merla" dan state hover tombol call).
- Headline memakai sans-serif polos besar; body dan label memakai sans-serif polos lebih kecil.
- Tidak ada nama font yang dicatat di observasi browser; tidak ada kode hex yang dicatat di observasi browser. Nama font dan nilai hex terukur dari inspeksi terminal HANYA ada di section INSPEKSI TERMINAL di akhir dokumen ini dan di prompt final, bukan di bagian deskriptif spesifikasi ini.

## 4. Header

- Kiri: "Fieldnotes 16" (hitam) dan "Fieldnotes 16" (abu pucat).
- Tengah: "Work", "Services", "About", "Contact".
- Kanan: tombol "Book a call" (hitam, teks putih).
- Hover 2×: "Book a call" berubah dari hitam ke merah-oranye (terulang di ronde 2, jadi bisa diulang); "VIEW PROJECT" — tidak ada perubahan terlihat.

## 5. Hero

- Berlatar hijau lumut, poster miring besar untuk "Merla" di tengah.
- Headline kiri bawah: "You" / "quote" (abu) / "We only design what's important." (hitam, besar).
- Teks kecil di poster: "Built and based in Reykjavik, Iceland. Small by design" dan "Issue 01 Merla is a Radio Frequ-ency Identification system used to identify wares from up to 10m distan-ce." (ter-hyphen dan terpotong di teks kecil poster, dikutip persis seperti terlihat).

## 6. Section demi section

### 6.1 Featured Projects

- Heading: "Featured Projects".
- Daftar proyek: "Merla", "Hanna Stina", "Dagsins", "Tölum íslensku", "Perla".
- Untuk Merla: "An RFID inventory platform that counts a warehouse in seconds instead of days, with the brand and site to match." dan tag hitam "Click to view ↗".
- Poster featured berubah saat halaman di-scroll (Merla, lalu "TÖLUM ÍSLENSKU" dengan "Tölum íslensku is a modern tool for learning Icelandic." dan "VIEW PROJECT ↗") — §8A baris 2, BELUM (ditentukan posisi scroll).
- Hover ronde 2: "Merla" di daftar proyek — tidak ada perubahan terlihat (baris sebagian tertutup kotak cookie).
- Klik link daftar "Merla" sendiri tidak navigasi; tombol "View selected work" yang navigasi ke halaman Merla (lihat §11).

### 6.2 Services

- Heading: "What we do".
- "(01) Brand Strategy" (terbuka, dengan paragraf "Before we design anything, we figure out what matters. We define your positioning, values, and voice so every decision after it has a clear direction."), "(02) Brand Identity", "(03) Brand Presence", "(04) Website Design", "(05) Website Development".

### 6.3 Testimoni

- Heading: "What our clients say" dengan counter "01/03", kemudian "03/03".
- Kutipan diawali "”They took our rough idea for a better reception experience and turned it into a polished, practical" (terpotong di tepi kanan, dikutip sampai potongan).
- Counter berubah bersamaan dengan scroll, tidak teramati maju sendiri (§8A baris 4, BELUM).

### 6.4 Featured in

- "Featured in:" dengan tanda laurel "OSMO", "GSAP", "Site of Sites", "W.".

### 6.5 Footer

- "Do you have a project in mind? Let's turn your vision into a seamless digital experience, built with precision and designed to impress."
- "Have an idea? Book a call"
- Kolom "Menu / Home / Work / Services / About / Contact", "Socials / LinkedIn / Instagram / Behance", "Contact / hello@fieldnotes16.example / +354 771 1000", "Local time / Reykjavík, Iceland / 11:23 GMT" (jam live — nilai yang teramati saat observasi; di build jam berjalan live, lihat §11).
- "© 2025 Fieldnotes 16 All rights reserved." dan "Fieldnotes 16" raksasa terpotong di paling bawah.
- Celah abu pucat kosong besar muncul antara testimoni dan footer saat scroll (lihat §11).

## 7. Teks Verbatim

Semua teks di bawah ini verbatim dari screenshot (bukan page data):

- Header: "Fieldnotes 16" / "Fieldnotes 16" / "Work" / "Services" / "About" / "Contact" / "Book a call".
- Hero: "You" / "quote" / "We only design what's important." / "Built and based in Reykjavik, Iceland. Small by design" / "Issue 01 Merla is a Radio Frequ-ency Identification system used to identify wares from up to 10m distan-ce."
- Featured Projects: "Featured Projects" / "Merla" / "Hanna Stina" / "Dagsins" / "Tölum íslensku" / "Perla" / "An RFID inventory platform that counts a warehouse in seconds instead of days, with the brand and site to match." / "Click to view ↗" / "TÖLUM ÍSLENSKU" / "Tölum íslensku is a modern tool for learning Icelandic." / "VIEW PROJECT ↗" / "View selected work".
- Services: "What we do" / "(01) Brand Strategy" / "Before we design anything, we figure out what matters. We define your positioning, values, and voice so every decision after it has a clear direction." / "(02) Brand Identity" / "(03) Brand Presence" / "(04) Website Design" / "(05) Website Development".
- Testimoni: "What our clients say" / "01/03" / "03/03" / "”They took our rough idea for a better reception experience and turned it into a polished, practical".
- Featured in: "Featured in:" / "OSMO" / "GSAP" / "Site of Sites" / "W.".
- Footer: "Do you have a project in mind? Let's turn your vision into a seamless digital experience, built with precision and designed to impress." / "Have an idea? Book a call" / "Menu" / "Home" / "Work" / "Services" / "About" / "Contact" / "Socials" / "LinkedIn" / "Instagram" / "Behance" / "Contact" / "hello@fieldnotes16.example" / "+354 771 1000" / "Local time" / "Reykjavík, Iceland" / "11:23 GMT" / "© 2025 Fieldnotes 16 All rights reserved." / "Fieldnotes 16".
- Halaman kedua Merla: "Merla" / "CLIENT Merla" / "CATEGORY Brand, Web & Platform Development" / "YEAR 2026" / "SCOPE Identity, Web, Product, Development" / "Visit Site".

## 8. Animasi & Interaksi

- Preloader (tanda koma di latar abu) muncul di tiap load, lalu homepage (§8A baris 1, BELUM — loader, dikecualikan; TIDAK dibangun).
- Poster featured berganti saat scroll (§8A baris 2, BELUM).
- Jam footer live: "11:22 GMT" berubah ke "11:23 GMT" antar screenshot dalam satu sesi (§8A baris 3, Terverifikasi — dibangun sebagai jam JS ASLI).
- Counter testimoni "01/03" ke "03/03" berubah bersamaan dengan scroll (§8A baris 4, BELUM).
- Hover "Book a call": hitam ke merah-oranye, instan (§8A baris 5, BELUM).

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load halaman | Tanda koma di latar abu (preloader) | Loader fullscreen, lalu homepage | BELUM | tidak tercatat | Loader, dikecualikan |
| 2 | Scroll | Poster hero dan nama proyek featured | Poster dan nama berganti | BELUM | tidak tercatat | Perubahan ditentukan posisi scroll |
| 3 | Otomatis / waktu | Jam footer "11:22 GMT" → "11:23 GMT" | Nilai menit maju | Terverifikasi | Tick 1 detik | FILL TERPETAKAN dari terminal: setInterval 1e3 = 1000 ms (1 detik); format HH:MM GMT, zona Atlantic/Reykjavík |
| 4 | Tidak jelas, berubah saat scroll | Counter testimoni "01/03" → "03/03" | Angka maju | BELUM | tidak tercatat | Perubahan bersamaan dengan scroll, tidak teramati maju sendiri |
| 5 | Hover | Tombol "Book a call" | Hitam ke merah-oranye, instan | BELUM | tidak tercatat | Hover tanpa gerak |

Terverifikasi: 1 animasi. BELUM: 4 animasi.

## 9. Halaman Kedua

- Merla — https://fieldnotes16.example — dibuka dari tombol "View selected work" (bukan dari link daftar "Merla" — link daftar tidak navigasi).
- Judul raksasa "Merla", baris meta: "CLIENT Merla", "CATEGORY Brand, Web & Platform Development", "YEAR 2026", "SCOPE Identity, Web, Product, Development", gambar hero hijau lumut dengan poster, dan tombol "Visit Site".
- Halaman kedua ini dibangun di build sebagai view atas di file index.html yang sama (klik "View selected work" membuka view Merla; kembali ke homepage dari view Merla). Hanya bagian yang teramati yang dibangun.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Perbedaan & Catatan

- Jam footer (§6.5, §8A baris 3, Terverifikasi): dibangun di build sebagai jam JS ASLI — `Intl.DateTimeFormat` zona Atlantic/Reykjavík, format "HH:MM GMT", tick tiap 1 detik (nilai TERPETAKAN dari terminal: `setInterval(e, 1e3)`). Nilai "11:23 GMT" adalah nilai yang teramati saat observasi; jam di build menampilkan waktu Reykjavík yang sedang berjalan, jadi angkanya mengikuti waktu nyata, bukan terpaku di 11:23.
- Preloader (§8A baris 1, BELUM): TIDAK dibangun (preseden 606/608/616 — loader tidak dibangun).
- Ganti proyek featured saat scroll (§6.1, §8A baris 2, BELUM): dibangun sebagai pergantian poster yang ditentukan posisi scroll (poster Merla lalu poster "TÖLUM ÍSLENSKU" saat bagian featured di-scroll ke tampilan) — tanpa durasi/interval; bukan autoplay.
- Counter testimoni (§6.3, §8A baris 4, BELUM): dibangun sebagai counter statis "01/03" — angka "03/03" tercatat di spek sebagai nilai yang teramati saat scroll, tetapi tidak dibangun sebagai auto-advance (tidak teramati maju sendiri).
- Hover "Book a call" (§4, §8A baris 5, BELUM): dibangun sebagai instant swap hitam ke merah-oranye tanpa durasi transisi, sesuai observasi. KONFLIK terminal-only (BUKAN fill): kode situs menganimasi hover ini (`.button-043__bg-hover`, `transform .525s` + `background-color .45s`), sementara observasi mencatat perubahan instan tanpa gerak — nilai kode TIDAK dipakai untuk mengisi §8A dan tidak dipakai di build; konflik ini dicatat di sini dan di laporan-beda.
- Link daftar "Merla" tidak bernavigasi (§6.1, §9): di build, baris daftar "Merla" bukan tautan; yang membuka view Merla adalah tombol "View selected work".
- Kotak cookie menutupi sebagian baris proyek bawah (§12): di build kotak cookie tidak dibangun, sehingga baris proyek bawah tampil penuh — perbedaan ini dicatat; teks cookie hanya di §12.
- Celah abu pucat kosong besar antara testimoni dan footer (§6.5): dibangun apa adanya sebagai bidang abu pucat kosong di build.
- Warna hijau lumut, abu pucat, dan merah-oranye pada build memakai warna bernama umum (darkolivegreen, gainsboro/lightgray, orangered) sebagai aproksimasi — bukan nilai terukur; nilai terukur hanya ada di section INSPEKSI TERMINAL.
- Halaman kedua Merla (§9): hanya bagian yang teramati yang dibangun (judul, meta, hero, tombol "Visit Site"); tombol "Visit Site" tidak bernavigasi ke situs eksternal di build (halaman kedua eksternal tidak dibangun).
- Tidak ada stand-in durasi di situs ini (jam footer memakai nilai TERPETAKAN 1 detik, bukan stand-in).
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Cookie & Data

- Kotak kanan bawah, tidak menutupi konten utama: "COOKIE PREFERENCES" / "We use cookies to improve your browsing experience. You can accept or decline cookies, and change your preferences at any time. By clicking "Accept", you agree to our use of cookies in accordance with our Cookie Policy." dengan tombol "Reject All", "Save Preferences", dan "Accept All". Tidak ada yang diklik.
- Kotak cookie TIDAK dibangun di build (teksnya hanya di section ini, sesuai aturan). Kotak itu menutupi sebagian baris proyek bawah di situs asli (lihat §11).
- Tidak ada data lain yang dikutip dari page data sebagai copy teramati.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~14:37–14:50 Makkah (cara Moy: curl homepage 1× dengan browser user-agent + unduh CSS utama + chunk JS yang relevan + bedah python3/grep; file mentah di /tmp/komma-komma-cek, dihapus setelah selesai). Homepage HTTP 200, 2.396.536 byte (termasuk JSON GLTF inline ~2,3 MB). CSS utama `_astro/index.Dzr5X42Y.css` (35.745 byte), JS `Layout…js` (28.633 byte), `Header…js` (5.568 byte), chunk dinamis `home.DE_7j5JT.js` (6.910 byte) dan `footer-parallax.BVgO3vqG.js` (5.917 byte) — keduanya diunduh karena jam footer ternyata hidup di chunk footer-parallax.

- **Warna token:** hex di index.css hanya `#fff`, `#0000`, `#0000001f`, `#13131329`, `#13131380` — warna situs memakai CSS var (`--color-onyx`, `--color-alabaster-grey`, `--color-strawberry`, dll; nilai hex var tidak tercetak di potongan yang dibaca). Tombol "Book a call" (`.button-043`): `--button-043-color-background: var(--color-onyx)`; `--button-043-hover-color-background: var(--color-strawberry)`.
- **Font:** `var(--font-mono)` (index.css); HTML memakai class `font-SFPro`.
- **Ukuran teks:** `6px`, `.625rem`, `.875rem`, `14px`, `1rem`, `2.75rem`, plus banyak `clamp(...)` (mis. `clamp(.78rem,.85vw,.92rem)`, `clamp(3rem,4vw,4.25rem)`).
- **Breakpoint:** `max-width: 420px`, `639px`, `700px`, `720px`, `767px`, `900px`, `1023px`; `min-width: 640px`, `1024px`; `max-height: 720px`; `hover: hover` / `prefers-reduced-motion`.
- **Radius:** `.125em`, `.25em`, `.5rem`, `.65em`, `.65rem`, `999px`, `100%`, `var(--button-043-border-radius)`.
- **Grid:** `display: grid` 13×. `position: fixed` 1×; `position: sticky` 0×.
- **Durasi (index.css):** `background-color .15s ease`; `opacity .15s/.2s/.3s ease`; `box-shadow .2s var(--button-043-ease-focus)`; `transform .525s var(--button-043-ease-hover)`; `background-color .45s cubic-bezier(.625,.05,0,1)`; `color .35s/.2s ease`; `transform .5s cubic-bezier(.16,1,.3,1)`; `font-weight .35s ease`. Keyframes: `services-section-dot` — `animation: services-section-dot 1.15s ease-in-out infinite` (dot section Services).
- **Easing tombol:** `--button-043-ease-hover: cubic-bezier(.625, .05, 0, 1)`; `--button-043-ease-focus: cubic-bezier(.32, .72, 0, 1)`.
- **Jam footer (PRIORITAS) — ditemukan di `footer-parallax.BVgO3vqG.js`:** elemen HTML `<span data-footer-live-time>18:02 GMT</span>` (nilai awal hasil render server); kode `new Intl.DateTimeFormat("en-GB", {timeZone: "Atlantic/Reykjavik", hour: "2-digit", minute: "2-digit", hour12: false, timeZoneName: "short"})` → format "HH:MM GMT"; tick `window.setInterval(e, 1e3)` — **1e3 = 1000 ms = 1 detik** (nilai ditulis persis `1e3` di kode; JANGAN dibaca 100 detik); update hanya bila nilai berubah (`dataset.footerLiveTimeValue !== i`); titik dua `:` dibungkus `<span class="site-footer__time-colon">`. Tidak ada `setInterval`/`setTimeout` di `home.js`; di `layout.js`/`header.js` juga tidak ada kode jam (0 kemunculan "live-time"/"GMT").

**Pemetaan §8A:**
- r1 — preloader = TIDAK ADA NILAI TERUKUR di file yang diunduh. Markup loader ada di HTML (`data-load-wrap`, `class="loader"`, `loader__panel-fill`, `loader__logo`), dan `layout.js` melepas `data-initial-loader`; tapi kata "loader" 0× di `index.css` — gaya loader kemungkinan ada di chunk CSS lain yang tidak diunduh. Tidak ada durasi preloader yang terukur di sini.
- r2 — ganti proyek featured saat scroll = TIDAK ADA NILAI. Tidak ada interval/timer untuk pergantian featured di chunk yang dibaca; pergantian ditentukan scroll (konsisten BELUM).
- r3 — jam footer live = TERPETAKAN. `setInterval(e, 1e3)` = tick tiap **1000 ms (1 detik)**, format `Intl.DateTimeFormat` en-GB, zona `Atlantic/Reykjavik`, `HH:MM` + nama zona singkat ("GMT"). Cocok persis dengan observasi (11:22 → 11:23 GMT antar screenshot). Ini satu-satunya pemetaan TERPETAKAN di situs ini. FILL §8A: tick 1 detik.
- r4 — counter testimoni 01/03 → 03/03 = TIDAK ADA NILAI. Markup counter ada (`<p class="testimonials__counter">…01</span>/03`), tombol prev/next ada (`data-testimonials-prev/next`), tapi tidak ditemukan timer auto-advance di chunk yang dibaca.
- r5 — hover "Book a call" hitam → merah-oranye = KANDIDAT (konflik dengan observasi, terminal-only, BUKAN fill). Kode MENGANIMASI hover: `.button-043__bg-hover` (`background: var(--color-strawberry)`, `transform: translate3d(0,175%,0) rotate(15deg)` → 0 saat hover) dengan `transition: transform .525s var(--button-043-ease-hover)` (cubic-bezier(.625,.05,0,1)), plus `background-color .45s cubic-bezier(.625,.05,0,1)` di tempat lain. Observasi mencatat perubahan instan tanpa gerak — bertentangan dengan kode. Nilai ada tapi belum tentu cocok; jangan isi §8A dari sini tanpa verifikasi ulang. Durasi §8A tetap "tidak tercatat".
