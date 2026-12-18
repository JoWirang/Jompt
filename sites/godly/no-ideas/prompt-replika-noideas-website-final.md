# Prompt Replika 1:1 — No Type & Grid Works — https://typegridworks.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace). Nama font dan token hex di section INSPEKSI TERMINAL adalah data terukur dari inspeksi terminal — hanya untuk teks prompt, JANGAN disalin ke build.
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Durasi/easing di tabel 8A HANYA dari section INSPEKSI TERMINAL; bila nilainya tidak ada di sana atau tidak dapat dipetakan pasti ke animasi tersebut, tulis "tidak tercatat".

---

# Spesifikasi Replika 1:1 — No Type & Grid Works — https://typegridworks.example

Gabungan No. 352 (DPS batch 31, Godly). Diobservasi live 27 Nov 2026 (17:02–17:12 UTC / 20:02–20:12 +03). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada "Info" dan "Index", satu halaman kedua dibuka (Info, https://typegridworks.example). Tidak ada form yang diisi, tidak ada login, tidak ada tombol like/aksi yang diklik, tidak ada banner cookie yang diterima atau ditutup.

## 1. Identitas

- Nama situs: Type & Grid Works
- URL: https://typegridworks.example
- Jenis: entertainment / design studio, tumpukan vertikal panel proyek + halaman Info.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada banner cookie yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Panel hitam, panel abu-abu lavender pucat dan kuning, huruf putih di atas hitam, huruf hitam di atas panel pucat.
- Huruf polos, tebal, tegak, membulat dan chunky untuk wordmark raksasa; teks kecil polos untuk judul, penghitung, dan header.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Header tetap: kiri "No Type & Grid Works"; kanan "Info, Index, Shop".
- Tautan header "No Type & Grid Works", "Info", "Index", "Shop"; per proyek, tombol "Previous slide", "Next slide", dan "Info".
- Tidak ada tombol menu, tidak ada pencarian.

## 4. Hero

- Tidak ada hero terpisah; layar pertama adalah panel hitam dengan wordmark raksasa "No Type & Grid Works" yang ditampilkan terbalik (diputar 180°).

## 5. Isi homepage

- Tumpukan vertikal panel proyek setinggi satu layar, satu proyek per layar. Setiap panel punya area berwarna besar, judul proyek di kiri atas, penghitung slide di kanan bawah ("1of11" dan seterusnya), dan tombol kecil "Info" di kiri bawah. Tidak ada footer yang terlihat di homepage. Scroll berpindah dari satu panel proyek ke panel berikutnya.
- Di homepage, satu-satunya teks yang terlihat jelas di screenshot adalah wordmark raksasa "No Type & Grid Works" yang ditampilkan terbalik (diputar 180°) pada panel hitam saat load pertama, dan pada panel yang di-scroll kemudian: "Shot Ready" "1 of 16" "Info" dan header "No Type & Grid Works" "Info" "Index" "Shop".
- Judul-judul proyek yang ada di konten halaman (sebagian besar panel tetap dalam keadaan "loading" dan gambarnya tidak pernah ter-decode, sehingga sebagian besar judul tidak terlihat di layar): "Figma Config Zine" (1of11), "Frere-Jones Type Specimen" (1of7), "Design Harder" (1of11), "Shot Ready" (1of16), "The Kaplans" (1of3), "Wings by Paul McCartney" (1of12), "Frere-Jones Type" (1of7), "Book Covers", dan panel-panel yang masih ditandai loading: "Dumbo Open Studios 2026", "Artadia", "Lou Reed", "Flatiron", "Parsons Lecture Series", "Morgentstern's", "Wieden+Kennedy Dossier", "Digit-al Exercises", "Zach Vitale", "Dumbo Open Studios 2025", "WKNY", "SESAMY Agency", "Good Buys", "I Can Cook Vegan", "Verso Books", "The Baffler Merch", "Vespucci Group", "Dumbo Open Studios 2024", "Widow Jane", "Dumbo Open Studios 2023", "Saint Gaudens Memorial", "Verso Book Club", "Art in DUMBO", "Plant Grow Harvest", "Sackville", "The Baffler Newsletters".
- Setiap panel juga punya tombol "Previous slide" dan "Next slide" serta tombol "Info" (tertutup).

## 6. Footer

- Tidak ada footer yang terlihat di homepage.

## 7. Halaman kedua — Info, https://typegridworks.example

- Latar putih, teks hitam. Semua teks terlihat, verbatim: Header "No Type & Grid Works" "Info" "Index" "Shop" (dengan "Info" ditampilkan terbalik). "We Make Design" / "No Type & Grid Works is a Brooklyn-based design practice specializing in cultural projects and brand identities." / "Services" / "Art Direction" / "Graphic Design" / "Motion Design" / "Type Design" / "Web Development" / "Creative Strategy" / "Contact" / "General inquiries" / "hello@typegridworks.example" / "New business" / "hello@typegridworks.example" / "Instagram" / "Are.na" / "Vimeo" / "X" / "YouTube" / "Clients" / "The Baffler" / "Verso Books" / "Figma" / "NYU" / "Wieden+Kennedy" / "New York Philharmonic" / "Nike" / "Paul McCartney" / "Flatiron" / "Parsons" / "The New School" / "Google" / "Museum of Arts and Design" / "MoMA" / "Barnes & Noble" / "Verso Book Club" / "Brooklyn Public Library" / "DUMBO Improvement District" / "Abrams Books" / "Saint-Gaudens National Historical Park" / "Art in DUMBO" / "Friends" / "Humberto Ocha" / "Luna Adler" / "Niko Courtelis" / "Philip DiBello" / "News" / "The Baffler x Humberto Ochoa Merch" / "The Baffler" / "Shop" / "The Baffler x Humberto Ochoa Merch Tee" / "Shop" / "Dumbo Open Studios 2026 Identity" / "View Project" / "NYCxDesign Awards Shortlist" / "Humberto Ochoa x No Type & Grid Works Collab" / "Instagram" / "No Type & Grid Works: Zine" / "The Baffler x No Type & Grid Works Zine" / "Shop" / "Humberto Ochoa" / "Figma Config 2025" / "Art Direction" / "Figma Config 2025" / "View Project" / "Dumbo Open Studios 2025" / "View Project" / "Figma Config 2025 Keynote" / "Art Direction" / "Figma Config 2025" / "View Project" / "Figma Config 2025" / "Keynote" / "Humberto Ochoa x No Type & Grid Works" / "News" / "Dumbo Open Studios 2025" / "Identity" / "View Project" / "Figma Config 2025 Zine" / "Shop" / "Want to receive news? Subscribe to our monthly newsletter. Enter your e-mail and click subscribe." / "Subscribe" / "© 2026 No Type & Grid Works" / "For art submissions @typegridworks.biz" / "hello@typegridworks.example" / "No Type & Grid Works" / "Privacy" / "Terms" / "Instagram" / "Are.na" / "Vimeo" / "X" / "YouTube".
- Perlu dicatat situs itu sendiri mengeja teman "Humberto Ocha" di daftar Friends dan "Humberto Ochoa" di item News, dan menulis "For art submissions @typegridworks.biz" dengan spasi sebelum @.
- Animasi di halaman Info: tidak ada yang teramati; tautan header "Info" yang terbalik adalah satu-satunya keadaan flip yang terlihat di sana, durasi tidak tercatat.
- Formulir newsletter tidak diisi.

## 8. Animasi

- (a) PERUBAHAN KEADAAN FLIP/ROTASI: logo "No Type & Grid Works" terlihat terbalik (180°) pada panel hitam pertama dan sekali lagi terbalik di header setelah scroll ke panel "Shot Ready", dan di halaman Info tautan header "Info" ditampilkan terbalik. Keadaan terbalik teramati; rotasi dalam gerakan TIDAK teramati, jadi tidak ada gerakan yang diklaim selain perubahan orientasi, dan pemicu pastinya (load, scroll, atau keadaan hover/aktif) tidak bisa diisolasi. Status: **BELUM**. Durasi: tidak tercatat.
- (b) Scroll berpindah antar panel proyek setinggi satu layar — panel-panel berubah saat halaman di-scroll (gerakan scroll biasa, bukan animasi berwaktu). Tidak ada gerakan lain yang teramati: tidak ada loop, tidak ada fade, tidak ada slide saat load atau hover. Hover "Info" dan "Index" dua kali tidak menghasilkan gerakan terlihat di screenshot berikutnya. Perubahan instan saja: tidak ada yang teramati dengan jelas. Status: **BELUM**.
- (c) Load pertama dan reload identik: layar hitam dengan wordmark raksasa "No Type & Grid Works" terbalik; tidak ada loader, spinner, pop-up, atau banner cookie yang terlihat. Gambar-gambar proyek tidak pernah ter-decode di browser ini (0 ter-decode, 1 pending sepanjang waktu); panel-panel tampil sebagai warna solid, dan sebagian besar panel proyek tetap ditandai "loading" di konten halaman bahkan setelah menunggu 8 detik dan men-scroll. Scroll satu halaman ke bawah dari atas menghasilkan layar yang sepenuhnya hitam. Status: **BELUM** (tidak ada gerakan load yang teramati).
- CSS situs punya ticker 8s linear infinite, project-info in/out 350ms, dan index-list fade-in 400ms — TIDAK SATU PUN jelas milik keempat baris §8A di atas, jadi semuanya hanya tercatat di section INSPEKSI TERMINAL pada prompt.md dan tidak diisi ke §8A.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Logo "No Type & Grid Works" terbalik 180° (flip/rotasi) | Load/scroll, panel hitam pertama dan header | BELUM TERAMATI (keadaan terbalik teramati; rotasi dalam gerakan TIDAK teramati; pemicu tidak bisa diisolasi) | tidak tercatat |
| 2 | Scroll berpindah antar panel proyek setinggi satu layar | Scroll, homepage | BELUM TERAMATI (gerakan scroll biasa, bukan animasi berwaktu) | tidak tercatat |
| 3 | Hover "Info" dan "Index" | Hover, header | BELUM TERAMATI (tidak ada gerakan terlihat) | tidak tercatat |
| 4 | Load: layar hitam dengan wordmark raksasa "No Type & Grid Works" terbalik | Load, homepage | BELUM TERAMATI (tidak ada loader, spinner, fade, atau gerakan yang tertangkap) | tidak tercatat |

Terdokumentasi: 0 animasi. Belum teramati: 4 animasi.

## 9. Alur

Homepage: tumpukan panel proyek setinggi satu layar — scroll berpindah antar panel — tombol "Previous slide"/"Next slide" per panel — tombol "Info" per panel — tautan header "Info" membuka halaman Info. Halaman Info: teks studio, layanan, kontak, klien, teman, berita, formulir newsletter, footer.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Logo tampil terbalik 180° seperti teramati (keadaan, bukan animasi): wordmark raksasa di panel hitam pertama ditampilkan terbalik; tautan header "Info" di halaman Info ditampilkan terbalik. Tidak ada rotasi dalam gerakan di build — §8A tetap BELUM TERAMATI.
- Nilai CSS ticker 8s linear infinite, project-info in/out 350ms, dan index-list fade-in 400ms hanya ada di section INSPEKSI TERMINAL pada prompt.md — tidak satu pun jelas milik baris §8A, jadi tidak direplika sebagai animasi di build dan tidak diisi ke §8A.
- Gambar-gambar proyek tidak pernah ter-decode di browser observasi — panel-panel di build tampil sebagai warna solid (hitam, abu-abu lavender pucat, kuning) tanpa gambar apa pun. Pemetaan warna per panel tidak terekam di laporan — build memakai palet yang tercatat secara bergantian; panel pertama hitam sesuai layar hitam yang teramati saat scroll satu halaman ke bawah.
- Sebagian besar panel tetap ditandai "loading" di konten halaman — di build, panel-panel itu menampilkan judulnya dengan tanda "loading" seperti tercatat, tanpa penghitung slide (penghitung untuk panel-panel itu tidak terekam).
- Laporan menulis penghitung sebagai "1of11" dan seterusnya, tetapi untuk "Shot Ready" menulis "1 of 16" (dengan spasi) — build memakai format "1of11" secara konsisten untuk semua panel berjudul, sesuai deskripsi penghitung di layout; perbedaan penulisan ini dicatat di sini, bukan disamarkan.
- Tombol "Info" per panel tertutup/tidak teramati perilakunya — di build tombol itu tampil tetapi data-dead.
- Tautan header "Index" dan "Shop" tidak menunjukkan tujuan yang teramati — di build keduanya tautan data-dead.
- Tombol "Previous slide"/"Next slide" mengubah angka penghitung slide (perubahan keadaan tanpa gerakan) — perilaku tombol itu sendiri tidak teramati bergerak di sesi; perubahan angka adalah fungsi tombol yang evidente.
- Formulir newsletter di halaman Info tidak diisi di sesi observasi — di build, kolom email dan tombol "Subscribe" tampil tetapi tidak mengirim apa pun.
- Wordmark raksasa di panel pertama mengikuti CSS terukur (rotateX(180deg), hover rotateX(0), transition: none — lihat section INSPEKSI TERMINAL): di build, hover pada wordmark membaliknya tegak seketika tanpa gerakan. Ini perubahan keadaan instan, bukan animasi — §8A baris 1 tetap BELUM TERAMATI karena rotasi dalam gerakan tidak teramati di browser.
- Keadaan header "No Type & Grid Works" yang terbalik setelah scroll ke panel "Shot Ready" teramati tetapi pemicunya tidak bisa diisolasi — di build header tetap tegak; keadaan terbalik itu tidak direplika sebagai perilaku scroll.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Nilai CSS dari inspeksi terminal (lihat section INSPEKSI TERMINAL pada prompt.md): ticker 8s linear infinite (`index-ticker`, translate(0) → translate(-50%)); project-info in/out 350ms; index-list fade-in 400ms ease-out; transisi opacity .4s/.5s ease-out, text-shadow .2s ease-out, transform .35s, background-color .45s, color .45s, transition-duration .15s. Tidak satu pun jelas milik baris §8A — hanya tercatat di section terminal.
- Tidak ada banner cookie yang teramati di situs ini pada tampilan mana pun.
- Tidak ada harga di situs ini.
- Situs itu sendiri mengeja "Humberto Ocha" di daftar Friends dan "Humberto Ochoa" di item News, dan menulis "For art submissions @typegridworks.biz" dengan spasi sebelum @ — keduanya disalin verbatim di build.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://typegridworks.example — dicek terminal 27 Nov 2026, homepage **208.985 byte**, CSS **1 file**, total **27.182 karakter** (`/_next/static/chunks/9715bd3eabd17d8c.css`, 27.181 byte; Next.js/Tailwind).
- Font: **abcDiatype** (Medium 500, `ABCDiatype_Medium-s.p.9dc18390.woff2`, `font-display:swap`) + fallback `abcDiatype Fallback` (local Arial, ascent-override 96.35%). Token: `--font-body: var(--font-abc-diatype), Arial, Helvetica Neue, Helvetica, sans-serif`; font sistem cadangan: `system-ui, ui-sans-serif, sans-serif` dan `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace`.
- Warna token: `--background: #fff`, `--foreground: #333`; `body:has(#homepage) / #index / #book-covers` background `#000`; `body:has(#info)` background `#fff` dengan `transition: background-color .45s`. Hex lain: `#000` (20×), `#fff` (17×), `#ff4400` (1×), `#ff0` (1×), `#9ca3af` (3×), `#e5e7eb` (1×), `#3b82f680` (1×).
- Elemen utama / inline: 40 atribut inline `style="` di HTML, **tidak ada** yang berisi transition. H1: **tidak ada `<h1>` di HTML mentah** (0×; `<h2>` juga 0× — judul di-render JS/React). Teks splash besar: `.splash-overlay-text` `font-size: 24vw`, `line-height: .8`, `letter-spacing: -1.2vw`, `color: #fff`, `transform: rotateX(180deg)`, `transition: none`; hover `transform: rotateX(0)`; varian mobile `font-size: 35vw`.
- Durasi & easing (semua dari `9715bd3eabd17d8c.css`):

| Elemen / animasi | Durasi | Easing | Sumber |
|---|---|---|---|
| `project-info-full-in` / `project-info-full-out` (`animation: .35s forwards …`) | **350 ms** (`.35s` = 0,35 detik, BUKAN 35s) | default (tanpa easing tertulis) | CSS |
| `index-list-fade-in` (`animation: .4s ease-out forwards …`) | **400 ms** | ease-out | CSS |
| `index-ticker` (`animation: 8s linear infinite …`, keyframes `translate(0)` → `translate(-50%)`) | **8000 ms**, linear, infinite | linear | CSS |
| Transisi: `opacity .4s ease-out`, `opacity .5s ease-out`, `text-shadow .2s ease-out`, `transform .35s` (tanpa easing), `background-color .45s`, `color .45s`, `transition-duration: .15s` (1×) | 150 / 200 / 350 / 400 / 450 / 500 ms | ease-out (4×), `cubic-bezier(.4,0,.2,1)` (1×), linear (2×) | CSS |
| Keyframes: `index-list-fade-in`, `index-ticker`, `project-info-full-in`, `project-info-full-out` | — | — | CSS |

- Layout & mobile:
  - Teks: `--font-size-body: 14px`, `--line-height-body: 20px`; `.type-primary` `font-size: var(--type-primary-size)` = **3.3vw**, line-height 1.05, letter-spacing -.01em; `.type-secondary` **2vw**, line-height 1.1.
  - Breakpoint: `@media (max-width:800px)` 9×, `@media (min-width:768px)` 3×, `@media (min-width:801px)` 2×, `@media (min-width:640px)` 1×, `@media (min-width:1024px)` 1×, `@media (min-width:1280px)` 1×, `@media (min-width:1536px)` 1×.
  - Radius: `.25rem` (1×), `9999px` (1×) — hampir tidak ada radius.
  - Container/grid: `max-w-[80%]` (panel info carousel, `py-[1.3%] px-[2%]`), `max-w-full`; tidak ada class `grid-cols-*` di HTML mentah.
- Yang BELUM TERAMATI: H1/H2 tidak ada di HTML mentah (di-render JS); `prefers-reduced-motion` tidak ada (0 aturan); grid kolom tidak tercatat.
- **Pemetaan ke §8A: TIDAK ADA nilai di atas yang jelas milik keempat baris §8A.** Ticker 8s linear infinite, project-info in/out 350ms, dan index-list fade-in 400ms tidak dapat dipetakan pasti ke flip logo, scroll panel, hover, atau load. Semua durasi §8A tetap "tidak tercatat". Satu-satunya nilai CSS yang dipakai di build sebagai keadaan (bukan animasi): `.splash-overlay-text` `transform: rotateX(180deg)`, hover `rotateX(0)`, `transition: none` — perubahan keadaan instan saat hover, bukan gerakan.

## GENERATION PROMPT

Bangun SATU file `index.html` mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview) yang mereplika situs No Type & Grid Works persis mengikuti spesifikasi di atas. Header tetap ("No Type & Grid Works" kiri; "Info, Index, Shop" kanan); tumpukan vertikal panel proyek setinggi satu layar — panel pertama hitam dengan wordmark raksasa "No Type & Grid Works" terbalik 180° (rotateX(180deg), hover membaliknya tegak seketika tanpa gerakan, sesuai CSS terukur); panel-panel proyek sebagai warna solid dengan judul di kiri atas, penghitung slide di kanan bawah, tombol "Previous slide"/"Next slide" (mengubah angka penghitung tanpa gerakan) dan tombol "Info" kecil di kiri bawah; panel-panel loading menampilkan judul dengan tanda "loading" tanpa penghitung; klik "Info" di header membuka tampilan halaman Info berlatar putih dengan seluruh teks verbatim (tautan header "Info" ditampilkan terbalik) dan formulir newsletter yang tidak mengirim apa pun; "Index" dan "Shop" tautan data-dead. Nol kode hex, nol rgba, nol nama font di font-family (hanya keluarga generik), nol elemen audio, nol text-transform — teks kapital ditulis kapital literal. Teks di build hanya copy situs, tanpa catatan/meta Bahasa Indonesia.
