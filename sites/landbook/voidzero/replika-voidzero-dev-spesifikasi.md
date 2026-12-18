# Spesifikasi Replika 1:1 — Cinder Works Craft

- **URL:** https://cinderworkscraft.example
- **JENIS SITUS:** Company profile / landing page (dev-tools — JavaScript toolchain company)
- **Tanggal observasi:** 25 Nov 2026, 18:53–18:55 WIB (live browser, 3 load termasuk 2 reload)
- **Sumber:** laporan inspeksi batch-01-landbook (laporan-inspeksi-batch-01.md, section 6)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Cinder Works Craft
- URL: https://cinderworkscraft.example
- Jenis situs: Company profile / landing page (dev-tools — JavaScript toolchain company)
- Tanggal observasi: 25 Nov 2026
- Catatan: Cinder Works Craft adalah pengganti Audyr di batch 1 (Audyr tidak teramati di live browser).

## 2. PETA SITUS

- Banyak halaman.
- Halaman utama: homepage (https://cinderworkscraft.example)
- Halaman kedua: Blog (https://cinderworkscraft.example) — dicapai dari nav "Blog".
- Halaman About: ada di nav, TIDAK dibuka — BELUM TERAMATI.
- Tautan "Void ↗" di nav: tujuannya tidak tercatat di laporan — BELUM TERAMATI.
- Halaman di balik login: tidak ada dinding sign-in / login di mana pun; tidak ada sign-in yang dicoba.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Dominan background putih dengan teks hampir hitam.
- Satu section besar hampir hitam (Open Source) dan satu section hitam (newsletter).
- Announcement banner: gradient ungu kiri memudar ke oranye-merah kanan, teks putih.
- Gradient ungu-biru dan light streak diagonal untuk imagery produk / cover.
- Warna aksen per produk: ungu untuk Vite+, ungu gelap untuk Vite, hijau untuk Vitest, oranye-merah untuk Rolldown, teal untuk Oxc.
- Chart Stats: garis ungu dengan fill ungu pucat (Vite); hijau saat Vitest dipilih.
- Dot hijau pada pill "running" di hero.

## 4. TIPOGRAFI

(described, no font names published)

- Heading: sans-serif grotesque besar, rapat, tebal.
- Body: sans-serif regular lebih kecil.
- Label dan snippet kode: monospace.
- Label "oss": lowercase, abu-abu, gaya monospace.
- Nama font tidak terlihat di halaman, jadi tidak ditulis.

## 5. LAYOUT UMUM

- Header sticky putih dengan white space lega dan border tipis di bawah.
- Hero di tengah: pill kecil, headline dua baris, subheadline, ilustrasi isometrik besar di bawah.
- Section Open Source: panel bundar besar hampir hitam, layout tiga kolom (list produk kiri, teks tengah, terminal kanan).
- Section Mission: panel bundar abu-abu hangat / off-white pucat, tengah.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://cinderworkscraft.example)
1. Announcement banner
2. Header (sticky)
3. Hero
4. Trusted by
5. Open Source
6. Stats
7. Mission
8. Featured resources & updates
9. Newsletter
10. Footer

### Halaman Blog (https://cinderworkscraft.example)
1. Header (putih, sama seperti homepage — tanpa announcement banner)
2. Artikel featured + dua kartu kecil
3. "All articles" + filter kategori + kotak Search
4. Daftar artikel (baris kartu horizontal)
5. Pagination
6. Newsletter (sama seperti homepage)
7. Footer (sama seperti homepage)

## 7. PER SECTION

### 7.1 Announcement banner
- Band gradient lebar penuh di atas header: ungu kiri memudar ke oranye-merah kanan.
- Teks putih verbatim: "Cinder Works Craft IS JOINING CLOUDFLARE" dengan "→" kecil dan tombol close "×" putih di tepi kanan.
- Layout: satu baris di tengah.

### 7.2 Header (sticky, putih)
- Kiri: wordmark "VOID(Ø)" hitam tebal (Ø adalah O dicoret).
- Tengah: "Open Source ⌄", "Blog", "About", "Void ↗".
- Kanan: empat ikon sosial abu-abu kecil (GitHub, X, Discord, Bluesky).
- Sans-serif bersih, white space lega, border tipis di bawah.

### 7.3 Hero
- Pill kecil di atas headline: "prod server" (abu-abu) / "running" (dot hijau + teks).
- Headline verbatim: "The JavaScript / Tooling Company" — "Script" dan "Company" gradient ungu-biru, sisanya hitam; sans-serif tebal sangat besar, di tengah, dua baris.
- Subheadline verbatim: "Making JavaScript developers more productive than ever before." — lebih kecil, abu-abu, di tengah.
- Di bawah: ilustrasi isometrik besar slab putih / abu-abu bertumpuk (seperti platform berlapis) dengan slab outline dotted melayang di atas, slab glossy berwarna di tengah, dan label produk di garis leader dotted — kiri: "VITE+", "VITE", "OXC"; kanan: "VITEST", "ROLLDOWN".
- Tidak ada tombol CTA di hero (BELUM TERAMATI — tidak ada yang terlihat).

### 7.4 Trusted by
- Label kecil abu-abu di tengah, verbatim: "Trusted by the world's best software teams".
- Di bawah, satu baris wordmark perusahaan abu-abu: Shopify, OpenAI, Framer, Linear, Hugging Face, Cloudflare, Mercedes-Benz — set yang sama berulang (duplikat di halaman), mengindikasikan marquee looping, tapi gerakan horizontal tidak terkonfirmasi jelas dari screenshot still.
- Satu logo (Mercedes-Benz, tengah) tampak lebih besar / tebal di satu tampilan.

### 7.5 Open Source (section gelap)
- Panel bundar besar hampir hitam.
- Label kecil "oss" (lowercase, abu-abu, gaya monospace).
- Heading verbatim: "Open Source" — putih tebal besar.
- Subheadline verbatim: "We are the creators, maintainers, and contributors of some of the most critical infrastructure projects in the JavaScript ecosystem."
- Layout: tiga kolom — kiri list vertikal lima tombol produk (Vite+, Vite, Vitest, Rolldown, Oxc, masing-masing logo berwarna); tengah teks produk aktif; kanan screenshot terminal / kode besar di background gradient berwarna.
- Tiap baris produk: label small caps, heading, paragraf, link "Explore …", dan (kecuali Vite+) GitHub stars + contributors.

#### 7.5.1 VITE+
- Heading: "The unified toolchain for the web".
- Teks: "Vite+ is the entry point to web application development that manages your runtime, package manager, and frontend toolchain."
- Badge "new".
- Terminal (verbatim): "$ vp create acme-web --template react-ts / ◇ Scaffolded acme-web with React + TypeScript / · Node 22.15.1 pnpm 10.17.0 / ✓ Dependencies installed in 1.1s / → Next: cd acme-web && vp dev".
- Visual kanan: gradient ungu / biru dengan tile 3D hitam berlogo Vite+.

#### 7.5.2 VITE
- Heading: "The build tool for the web".
- Teks: "Vite is the default choice for single-page web applications and the foundation for fullstack frameworks like Astro, Nuxt, SvelteKit and more."
- 83.9k stars, 1,390 contributors.
- Terminal: "VITE v7.1.5 ready in 159 ms", "→ Local: https://cinderworkscraft.example", "→ Network: use --host to expose", "→ press h + enter to show help", "11:20:35 pm [vite] (client) hmr update /src/Header".

#### 7.5.3 VITEST
- Heading: "The next-generation test runner".
- Teks: "Vitest is a feature-rich test runner that understands your Vite config, is Jest-compatible, and works out-of-the-box with TypeScript & ESM."
- 17.4k stars, 844 contributors.
- Terminal: test lulus, "Test Files 20 passed (20)", "Tests 642 passed (642)", "Start at 16:28:06", "Duration 1.24s (transform 649ms, setup 42ms, collect 2.69s, tests 358ms…", "PASS Waiting for file changes...".
- Visual kanan: gradient hijau.

#### 7.5.4 ROLLDOWN
- Heading: "The blazing fast JavaScript bundler".
- Teks: "Rolldown is a Rust-based bundler with Rollup-compatible API, and esbuild-equivalent performance & feature set. It also powers Vite version 8 and above."
- 14.0k stars, 243 contributors.
- Code pane: "import { defineConfig } from 'rolldown'; export default defineConfig({ input: 'src/main.js', output: { format: 'esm', …".
- Visual kanan: gradient oranye / merah.

#### 7.5.5 OXC
- Heading: "The fastest JavaScript language toolchain".
- Teks: "Oxc is the foundation of our unified toolchain. It includes linter (oxlint), formatter (oxfmt), parser, resolver, transformer, and minifier, all with state-of-the-art performance."
- 23.4k stars, 489 contributors.
- Visual kanan: gradient teal / turquoise dengan tile hitam "/formatter".

### 7.6 Stats (section terang)
- Heading verbatim: "Trusted by millions of developers around the world".
- Subheading: "Total downloads".
- Tombol selector proyek berbunyi "Vite Downloads" (dengan dropdown).
- Line chart di bawah dengan timeline "April 2020 – Today".
- Tiga blok stat: "Weekly NPM downloads", "GitHub Stars", "Contributors".
- Nilai setelah data termuat, untuk Vite — total 9,061,151,873; "262.8M + Weekly NPM downloads"; "83.9K + GitHub Stars"; "1.4K + Contributors"; chart garis ungu naik curam ke kanan dengan fill ungu pucat.
- Setelah selector diganti ke Vitest: total 4,672,971,243; "179.7M + Weekly NPM downloads"; "17.4K + GitHub Stars"; "844 + Contributors"; chart redraw hijau; timeline "December 2021 – Today".

### 7.7 Mission
- Panel bundar abu-abu hangat / off-white pucat, tengah.
- Heading verbatim: "Our mission is to make the next generation of JavaScript developers more productive than ever before" — teks hitam besar, tengah.
- Di bawah, pill button kecil: "Learn more".
- Di bawahnya strip backers: teks kiri "Backed by the very best in the dev tools space." dan empat wordmark investor abu-abu / gelap: "Accel" (serif), "peak xv", "SUNFLOWER CAPITAL", "Amplify".

### 7.8 Featured resources & updates
- Kolom kiri: heading verbatim: "Featured resources & updates", pill button "All Resources", dan snippet kode monospace kecil: "js / resources / .filter(i => i.collection === "featured") / .filter(i => i.postedBy === "Cinder Works Craft") / .filter(i => i.articles.length === 8)".
- Kanan: carousel kartu horizontal (8 item). Tiap kartu: setengah atas terbagi — kiri panel hampir hitam dengan "2026 . <month>" dan "Tales from the Void" + tag "new", kanan gambar light-streak diagonal ungu / biru dengan logo (Ø) kotak bundar hitam; setengah bawah putih dengan "// UPDATES" atau "// ANNOUNCEMENTS" monospace abu-abu kecil dan judul.
- Kartu terlihat:
  - "Tales from the Void: October 2026 Recap"
  - "Tales from the Void: September 2026 Recap"
  - "Announcing Vite+ 1.0"
  - "Tales from the Void: August 2026 Recap"
  - "Tales from the Void: July 2026 Recap"
  - "Tales from the Void: June 2026 Recap"
  - "Announcing Vite+ Beta"
  - "Tales from the Void: May 2026 Recap"
- Di bawah kartu, 8 dot navigasi dan counter ("Item 4 of 8" dst).

### 7.9 Newsletter (section hitam)
- Dua kolom. Kiri, heading verbatim: "Interested in the future of Javascript tooling?" (catatan: "Javascript" s kecil, seperti tampil) — putih tebal besar.
- Kanan: subheading "Subscribe to our monthly newsletter", field email placeholder "Your email address" dan tombol putih "Subscribe".
- Di bawah, banner light-streak diagonal ungu / biru lebar dengan logo (Ø) kotak bundar hitam di tengah.

### 7.10 Footer (putih)
- Kiri wordmark besar "VOID(Ø)" dengan gambar / logo kecil di bawahnya.
- Tiga kolom link: "PRODUCT" (Void), "OSS" (Vite+, Vite, Vitest, Rolldown, Oxc), "COMPANY" (Blog, About, Branding, Terms of Service, Privacy Policy, Acceptable Use Policy), "SOCIAL" (GitHub, X.com, Discord, YouTube, Bluesky).
- Baris bawah verbatim: "© 2026 Cinder Works Craft Inc.All Rights Reserved." (tanpa spasi setelah titik, seperti tampil).

### 7.11 Halaman Blog (https://cinderworkscraft.example)
- Header / footer putih sama seperti homepage (tanpa announcement banner).
- Atas: artikel featured besar di kiri — "Tales from the Void: October 2026 Recap", kategori "// UPDATES", author "Alexander Lichter" dengan avatar, tanggal "NOV 5, 2026" — dan dua kartu kecil di kanan: "Tales from the Void: September 2026 Recap" (OCT 6, 2026) dan "Announcing Vite+ 1.0" (SEP 28, 2026, cover: streak ungu / biru dengan "VITE+ 1.0 Release").
- Di bawah, heading "All articles" dengan pill kategori "// CATEGORIES: All, Announcements, Customers, Ecosystem, Updates" dan kotak "Search..." di kanan.
- Baris artikel berupa kartu horizontal: cover kiri, label "// ANNOUNCEMENTS", judul, baris avatar author, tanggal di kanan monospace.
- Klik "Announcements" memfilter list ke post announcement saja (10 di halaman 1):
  - "Announcing Vite+ 1.0" (SEP 28, 2026)
  - "Announcing Vite+ Beta" (JUL 2, 2026)
  - "Cinder Works Craft is Joining Cloudflare" (tanggal tidak tercatat di laporan)
  - "Announcing Rolldown 1.0" (MAY 7, 2026)
  - "Announcing Vite+ Alpha" (MAR 13, 2026)
  - "Announcing Rolldown 1.0 RC" (JAN 22, 2026)
  - "Announcing Oxlint Type-Aware Linting Alpha" (DEC 8, 2025)
  - "Vite 8 Beta: The Rolldown-powered Vite" (DEC 3, 2025)
  - "Announcing Oxfmt Alpha" (DEC 1, 2025)
  - "Cinder Works Craft Raises $12.5M Series A" (OCT 30, 2025)
- Pagination: "Previous Page" (disabled), "Page 1", "Page 2", "Next Page".
- Catatan: saat load pertama cover image berupa placeholder abu-abu gelap dan selesai loading beberapa detik kemudian.
- Blok newsletter dan footer yang sama seperti homepage ada di bawah.

## 8. KOMPONEN & INTERAKSI

- Announcement banner: klik "×" menghilangkan banner dan header / halaman bergeser ke atas. Berfungsi.
- Nav "Open Source": diklik lalu di-hover — tidak ada panel dropdown yang muncul di sesi ini (elemen punya atribut haspopup, tapi tidak ada menu terlihat di screenshot / konten setelah kedua aksi). BELUM TERAMATI apakah terbuka di device / kondisi lain.
- Open Source: klik tombol produk (mis. "Vitest") scroll halus ke baris Vitest dan highlight "Vitest" di list kiri (putih / hijau) sementara yang lain meredup abu-abu — scroll-spy list, bukan tab. Berfungsi.
- Stats selector: diklik — menu floating putih terbuka berisi Vite (tercentang), Vite+, Vitest, Rolldown, Oxc, masing-masing dengan logo. Pilih "Vitest" menutup menu, tombol berubah jadi "Vitest Downloads", chart redraw hijau dengan total Vitest (4,672,971,243) dan timeline (December 2021 – Today). Berfungsi.
- Resources carousel: klik dot 5 — carousel geser kiri menampilkan kartu Agustus / Juli / Juni, dot 5 terisi hitam, counter berubah jadi "Item 5 of 8". Berfungsi. Carousel juga autoplay (lihat 8A).
- Newsletter: "Subscribe" dengan field email kosong tidak submit; bubble validasi native browser muncul di bawah field, verbatim: "Please fill out this field." (dengan ikon warning oranye). Tidak ada email dimasukkan, tidak ada subscription.
- Blog: filter "Announcements" berfungsi (list menjadi 10 post announcement di halaman 1).
- Tidak ada accordion, toggle, atau filter lain selain yang tercantum di homepage.
- Tidak ada animasi hover yang teramati jelas.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Ilustrasi slab hero fade in — visual hero blank putih beberapa detik lalu fade in bertahap | Load halaman — Hero | Terverifikasi | tidak tercatat |
| 2 | Hero product cycle otomatis — slab glossy berwarna, logo di tengah, caption di bawah, dan label hitam terisi berganti produk berurutan (Vite+ ungu, Vite "build tool", Rolldown oranye, Oxc teal, Vitest hijau "test runner") | Otomatis, tanpa klik — Hero | Terverifikasi | tidak tercatat |
| 3 | Stats count-up / data load — semua angka "0" lalu count up ke total 9,061,151,873, tiga stat terisi, line chart ungu menggambar sendiri | Masuk view — section Stats | Terverifikasi | tidak tercatat |
| 4 | Resources carousel autoplay — dot aktif maju sendiri (4 → 6 → 7 → 8 → 1), looping kembali ke slide 1 | Otomatis saat scroll / menunggu — Featured resources | Terverifikasi | tidak tercatat |
| 5 | Carousel slide saat dot diklik — carousel geser kiri, dot terisi hitam, counter berubah ("Item 5 of 8") | Klik dot navigasi — Featured resources | Terverifikasi | tidak tercatat |
| 6 | Chart redraw saat selector proyek diganti — chart redraw hijau, total dan timeline berubah | Klik selector Stats — section Stats | Terverifikasi | tidak tercatat |
| 7 | Scroll-spy Open Source — list kiri highlight produk yang barisnya sedang di view; klik produk scroll halus ke barisnya | Scroll / klik produk — section Open Source | Terverifikasi | tidak tercatat |
| 8 | Marquee baris logo trusted-by — set logo duplikat mengindikasikan marquee looping, gerakan horizontal tidak terkonfirmasi jelas | Otomatis — Trusted by | BELUM TERAMATI | tidak tercatat |
| 9 | Dropdown nav "Open Source" | Klik / hover nav — Header | BELUM TERAMATI | tidak tercatat |
| 10 | Tombol CTA hero | Hero | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 7 gerakan. Belum teramati: 3 gerakan/elemen.

## 9. ALUR

1. Klik "×" pada announcement banner → banner hilang, header / halaman bergeser ke atas.
2. Klik tombol produk Open Source (mis. "Vitest") → scroll halus ke baris produk itu, highlight di list kiri berubah.
3. Klik selector proyek Stats → menu floating terbuka → pilih "Vitest" → menu menutup, tombol menjadi "Vitest Downloads", chart redraw hijau, total 4,672,971,243, timeline "December 2021 – Today".
4. Klik dot 5 carousel resources → carousel geser kiri (kartu Agustus / Juli / Juni), dot 5 terisi hitam, counter "Item 5 of 8".
5. Klik "Subscribe" newsletter dengan field email kosong → tidak submit; bubble validasi native "Please fill out this field." muncul.
6. Halaman Blog: klik "Announcements" → list terfilter ke 10 post announcement di halaman 1.
7. Alur dropdown nav "Open Source": BELUM TERAMATI (tidak terbuka saat klik / hover di sesi ini).
8. Alur subscription newsletter yang sukses: BELUM TERAMATI (tidak diuji).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada loader / preloader yang muncul di ketiga load (tanpa spinner, teks loading, atau logo splash).
- Tidak ada tombol CTA di hero (tidak ada yang terlihat).
- Tidak ada dinding sign-in / login di mana pun.
- Tidak ada harga, plan, atau elemen checkout di halaman ini.
- Tidak ada accordion, toggle, atau filter lain selain yang tercantum di homepage.

## 12. YANG BELUM PASTI

- Dropdown nav "Open Source": BELUM TERAMATI (tidak terbuka saat klik / hover di sesi ini; tidak diketahui apakah terbuka di device / kondisi lain).
- Gerakan marquee baris logo trusted-by: BELUM TERAMATI (gerakan horizontal kontinu tidak terkonfirmasi jelas dari screenshot still).
- Tombol CTA hero: BELUM TERAMATI (tidak ada yang terlihat).
- Halaman About dan artikel individual: BELUM TERAMATI (tidak dibuka).
- Subscription newsletter yang sukses: BELUM TERAMATI (hanya validasi field kosong yang teruji).
- Tujuan tautan "Void ↗" di nav: BELUM TERAMATI (tidak tercatat di laporan).
- Tanggal artikel "Cinder Works Craft is Joining Cloudflare" di list Announcements: tidak tercatat di laporan.
- Nama font dan kode warna: tidak ditulis karena tidak terlihat di halaman.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Durasi / easing semua animasi: tidak tercatat.
