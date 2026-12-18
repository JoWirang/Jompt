# Prompt Replika 1:1 — Traceline 70 — https://traceline70.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi ("git clonehttps://traceline70.example" tanpa spasi, "✓ready onhttps://traceline70.example"). Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi. Nilai kandidat `.reveal` 0.8s pada bagian 11 adalah kandidat, bukan pemetaan 1:1 — §8A tetap "tidak tercatat".
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di bagian 12 spesifikasi TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.

# Spesifikasi Replika 1:1 — Traceline 70 — https://traceline70.example

Gabungan No. 531 (DPS batch 67, OnePageLove). Diobservasi live 28 Nov 2026 ~03:45–03:56 Makkah, browser cloud Env 1, desktop 1919×998, homepage dimuat 2×, scroll penuh, hover 2×, 1 halaman kedua (Builder, anchor #builder). Teks HANYA dari screenshot (bukan page data). Tidak ada modal cookie di situs ini. Tidak ada harga di homepage mana pun. Curl cross-check (28 Nov ~03:58): HTTP 200; 'Traceline 70'=1, 'Create Traceline 70'=1.

## 1. Identitas

- Nama situs: Traceline 70
- URL: https://traceline70.example
- Jenis: situs produk builder drag-and-drop open-source untuk mockup Traceline 70 (wireframe dan sketchpad yang bisa dicetak dan digambar dengan pensil), satu homepage + builder sebagai anchor di halaman yang sama.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

Urutan seksi homepage: header sticky — hero + strip preview lembar kertas — "WHY IT WORKS" (3 kartu fitur) — strip "90-second workflow" — "STARTING POINTS" (grid kartu) — "WORKFLOW" (3 langkah + gambar lembar tercetak) — "TRY IT NOW" (builder tertanam, anchor #builder) — "BUILT FOR" (4 kartu) — "OPEN SOURCE" (panel terminal) — "FREQUENTLY ASKED" (FAQ accordion) — CTA akhir — footer.

## 3. Warna

Kata-kata saja (described, no hex published):

- Latar halaman krem hangat / off-white; teks tubuh hampir hitam.
- Label kecil huruf kapital oranye-merah berjarak; judul besar huruf tebal gelap, dengan kata "actually hold." berwarna oranye-merah.
- Tombol utama (CTA) oranye-merah solid membulat dengan teks putih; tombol sekunder putih dengan outline tipis gelap.
- Panel terminal gelap dengan teks hijau pucat / putih; tombol kuning "Save as PDF" di dalam builder.
- Thumbnail lembar template berupa lembar kertas putih dengan gambar garis abu-abu halus di atas latar pucat.
- Tidak ada kode hex yang dicatat; tidak ada nama font yang dicatat di bagian deskriptif ini.

## 4. Tipografi

- Judul besar huruf tebal gelap; kata "actually hold." oranye-merah.
- Label seksi kecil huruf kapital oranye-merah berjarak ("WHY IT WORKS", "STARTING POINTS", "WORKFLOW", "TRY IT NOW", "BUILT FOR", "OPEN SOURCE", "FREQUENTLY ASKED").
- Teks tubuh gelap; teks tombol dan label kartu lebih kecil dari judul.
- Tidak ada nama font yang dicatat di bagian deskriptif ini.

## 5. Layout

- Header sticky (logo kiri, link navigasi tengah, tombol oranye kanan) yang tetap terlihat saat scroll.
- Hero di tengah, dengan strip preview lebar berisi lembar-lembar kertas di bawahnya.
- Fitur 3 kartu; starting-points berupa grid kartu bernomor; workflow 3 langkah dengan gambar lembar tercetak kecil; builder tertanam; built-for 4 kartu; open-source dengan panel terminal; FAQ accordion; CTA akhir; footer.
- Gambar: lima thumbnail "Traceline 70 mockup sheet" (lembar putih dengan gambar garis device-frame) dan sketsa device kecil di dalam builder; semua termuat.

## 6. Komponen

- Header: logo "Traceline 70", navigasi "Features" "Templates" "Builder" "How it works" "Open source" "FAQ", tombol "Open the builder".
- Tombol: "Open the builder" (header, hero, CTA akhir), "Star on GitHub", "Start building — it's free", "View on GitHub", "Contribute a frame →", "View source".
- Builder tertanam: panel "Traceline 70", tombol "Save as PDF", tab "DESKTOP" "MOBILE" "WEARABLE & XR" "LARGE SCREENS" (sebagian terlihat), label pill "Drag device frames" "Arrange layouts" "Export PDF", "Drag, drop & design" / "your document — free.", "No signup required. Works right here.", "Start Building Right Here"; kanvas menampilkan outline frame ponsel dan jam di atas lembar bertitik.
- Panel terminal (gelap): teks verbatim seperti di bagian 7.
- FAQ accordion: 1 pertanyaan terbuka, 5 pertanyaan tertutup.
- Footer: kolom "PRODUCT", "SOURCE", "STAY IN TOUCH".

## 7. Konten/teks

### 7.1 Header

- "Traceline 70" | "Features" "Templates" "Builder" "How it works" "Open source" "FAQ" | "Open the builder"

### 7.2 Hero

- "Builder now live — drag, drop, print →"
- "Create Traceline 70" / "you can actually hold."
- "Drag device frames onto your canvas, arrange your layout, export as PDF, and print. A free open-source drag-and-drop builder for wireframes and sketchpads you can sketch on with a pencil."
- "Open the builder →" "Star on GitHub"
- "Free to use • MIT licensed • No signup"

### 7.3 WHY IT WORKS

- "WHY IT WORKS" | "Designed around how you actually think." | "Most tools make you fight to get started. The drag-and-drop builder gives you device frames and blank sketchpads — so you can start shaping ideas in seconds, not after a tutorial."
- "Drag-and-drop builder" / "Assemble your layout in seconds." / "Drop device frames, sketchpads and component blocks onto your canvas. Resize, rearrange and annotate" [terpotong, tidak dilengkapi]
- "Portrait & Landscape" / "Print in any orientation." / "Switch between portrait and landscape — your layout fits the page perfectly either way."
- "Built in the open" / "Fork it. Extend it. Make it yours." / "Add new device frames, sketchpad styles, or component sheets. PRs welcome."

### 7.4 Strip 90-second workflow

- "90-second workflow" / "Drag. Export. Print. Repeat." / "01" "Drag your device frames onto the canvas" / "02" "Add content, notes, and annotations" / "03" "Export PDF, print, sketch, ship" | "PRINT READY" "SHEET 03" "featured"

### 7.5 STARTING POINTS

- "STARTING POINTS" | "Pick a frame. Make it yours." | "Choose from eight device frames as your starting point — or drag in multiple and build a full flow."
- "01" "Phone" "4 layouts" "Portrait, landscape & multi-frame storyboards."
- "02" "Tablet" "3 layouts" "Portrait, landscape and split-view variants."
- "04" "Browser" "6 layouts" "Window chrome, tabs, modals, blank canvas."
- "05" "Smart watch" "3 layouts" "Round, rect and complication-grid frames."
- "06" "Sketchpad" "dot · grid · lined" "Blank canvases at 5mm and 8mm spacing." — di screenshot, kata "Sketchpad" dan "dot · grid · lined" pada kartu ini saling bertumpuk (lihat bagian 11).
- Kartu "03" tidak pernah terlihat di screenshot mana pun (lihat bagian 12).
- "Start building — it's free" "No signup required."

### 7.6 WORKFLOW

- "WORKFLOW" | "Three steps. Real fast." | "From blank canvas to something you can hold in sixty seconds."
- "01" "~ 30 SEC" "Open & build." "No install, no signup. Open the builder in your browser, drag your device frames onto the canvas, an" [terpotong, tidak dilengkapi]
- "02" "~ AS LONG AS IT TAKES" "Build your layout." "Drop in device frames, component blocks and sketchpads. Annotate, resize, rearrange. Stay rough — th" [terpotong, tidak dilengkapi]
- "03" "~ 1 MIN" "Export, print & iterate." "Export as PDF, print on A4 or Letter, sketch over it with a pencil. Photograph the best ideas, share" [terpotong, tidak dilengkapi]
- "my-mockup.pdf" "→ ready to print"

### 7.7 TRY IT NOW (builder)

- "TRY IT NOW" | "Build your mockup." | "Drag device frames onto the canvas, arrange your layout, and export as a print-ready PDF. No signup required."

### 7.8 BUILT FOR

- "BUILT FOR" | "Anyone who designs before they build."
- "Product designers" "Build ten directions in the app before opening Figma. Decide what's worth the pixels."
- "Founders & PMs" "Walk into a meeting with three printed flows you made in minutes. Walk out with a decision."
- "Workshop hosts" "Build custom workshop sheets in minutes. Drag in your device frames, print, run the session."
- "Educators" "Have students create their own layouts in the builder, then sketch on them. Structure first, pixels" [terpotong, tidak dilengkapi]

### 7.9 OPEN SOURCE

- "OPEN SOURCE" | "Built in public. Yours to remix." | "Traceline 70 is MIT-licensed and built in the open. Fork the builder, add new device frames or" [terpotong, tidak dilengkapi]
- "View on GitHub" "Contribute a frame →"
- Panel terminal, verbatim:
  - "bash"
  - "~/projects$git clonehttps://traceline70.example" (dirender tanpa spasi yang terlihat setelah "clone")
  - "Cloning into 'printable-mockups'..."
  - "remote: Enumerating objects: 1,204, done."
  - "~/projects$cd printable-mockups"
  - "~/projects/printable-mockups$npm install"
  - "added 42 packages in 3.1s"
  - "~/projects/printable-mockups$npm run dev"
  - "✓ready onhttps://traceline70.example"
  - "~/projects/printable-mockups$"

### 7.10 FREQUENTLY ASKED

- "FREQUENTLY ASKED" | "Questions, answered."
- "Is it really free?" (terbuka) "Yes — MIT-licensed, no signup, no email. Open the builder, create your mockup, export and print. Use" [terpotong, tidak dilengkapi]
- Pertanyaan tertutup (jawabannya tidak pernah terlihat, lihat bagian 12): "Do I need to install anything?" "What paper size should I print on?" "Can I contribute new device frames or components?" "Why not just use Figma?" "Where can I send feedback?"

### 7.11 CTA akhir

- "Your idea. Your layout. Start building." | "Drag, arrange, export, print. The builder gives you device-accurate frames you can fill in seconds —" [terpotong, tidak dilengkapi] | "Open the builder — free" "View source"

### 7.12 Footer

- "Traceline 70" | "A drag-and-drop builder for Traceline 70 UI Traceline 70, wireframe templates and sketchpads. Free, open-sou" [terpotong, tidak dilengkapi] | "All systems printing" "·" "v1.0"
- "PRODUCT" "Features" "Templates" "How it works" "FAQ"
- "SOURCE" "GitHub repo" "Open issues" "Releases" "MIT license"
- "STAY IN TOUCH" "Star the repo to get template release updates." "Star on GitHub"
- "hello@traceline70.example"
- "© 2026 Traceline 70 · MIT license · Made by Alex Adam" | "Privacy" "Terms" "GitHub"

## 8. Animasi

- Scroll: seksi fade/slide masuk saat memasuki viewport — efek fade-in; durasi tidak tercatat.
- Sticky header: header tetap menempel di atas saat scroll — state posisi, bukan animasi gerak; durasi tidak berlaku.
- Hover (dites 2× pada "Open the builder" dan "Star on GitHub"): tidak ada perubahan warna, ukuran, atau bayangan yang terlihat di screenshot.
- Builder overlay: dua panah dashed kuning dengan label pill ("Drag device frames", "Arrange layouts", "Export PDF") di atas preview builder — statis di screenshot; tidak ada gerak yang tertangkap.
- Tidak ada animasi looping yang terlihat di homepage.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Scroll: seksi/kartu fade/slide masuk saat memasuki viewport | Terverifikasi | tidak tercatat | Efek fade/slide terlihat saat scroll. Kandidat terminal: `.reveal` / `rise` 0.8s cubic-bezier(.2,.7,.2,1) dari translateY(12px) + opacity 0 — BUKAN pemetaan 1:1: di HTML statis class `.reveal` hanya menempel pada 7 elemen hero dan animasinya berjalan saat load; pemicu scroll tidak terkonfirmasi dari kode. Lihat bagian 11. |
| 2 | Sticky header tetap menempel di atas saat scroll | BELUM TERAMATI | tidak tercatat | Header terlihat tetap menempel saat scroll; ini state posisi, bukan animasi gerak — durasi tidak berlaku; tidak dihitung sebagai animasi terverifikasi. |
| 3 | Hover tombol hero ("Open the builder", "Star on GitHub") | BELUM TERAMATI | tidak tercatat | Dites 2×; tidak ada perubahan warna, ukuran, atau bayangan yang terlihat di screenshot. |
| 4 | Builder overlay: panah dashed + label pill ("Drag device frames", "Arrange layouts", "Export PDF") | BELUM TERAMATI | tidak tercatat | Statis di screenshot; tidak ada gerak yang tertangkap. |

Terverifikasi: 1 animasi. Belum teramati: 3 animasi.

## 9. Halaman kedua

Builder adalah anchor di halaman yang sama, bukan halaman terpisah: https://traceline70.example ("TRY IT NOW" / "Build your mockup." / "Drag device frames onto the canvas, arrange your layout, and export as a print-ready PDF. No signup required."). Panel builder tertanam menampilkan: "Traceline 70", "Save as PDF", "DESKTOP", "MOBILE", "WEARABLE & XR", "LARGE SCREENS" (sebagian terlihat), "Drag device frames" "Arrange layouts" "Export PDF", "Drag, drop & design" / "your document — free.", "No signup required. Works right here.", "Start Building Right Here". Kanvas builder menampilkan outline frame ponsel dan jam di atas lembar bertitik. Tidak ada login, tidak ada form, tidak ada harga pada tampilan ini.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Kandidat durasi fade/slide (bukan pemetaan 1:1): inspeksi terminal menemukan satu-satunya aturan fade/slide, `.reveal` / `rise` 0.8s cubic-bezier(.2,.7,.2,1) dari opacity 0 + translateY(12px), delay 80–580ms; tetapi di HTML statis class `.reveal` hanya menempel pada 7 elemen hero dan animasinya berjalan saat load (tidak ada IntersectionObserver / pemicu scroll di source homepage). Build memakai 0.8s sebagai nilai kandidat untuk reveal scroll, dengan disclosure ini; §8A tetap "tidak tercatat".
- Kontradiksi internal, dicatat dua arah tanpa direkonsiliasi:
  - Judul strip berbunyi "90-second workflow", sementara subjudul workflow berbunyi "From blank canvas to something you can hold in sixty seconds." — keduanya dicatat apa adanya.
  - Teks starting-points berbunyi "Choose from eight device frames as your starting point", sementara kartu starting-points yang terlihat bernomor 01, 02, 04, 05, 06 (kartu "03" tidak pernah terlihat — lihat bagian 12). Jumlah kartu yang terlihat tidak disamakan dengan angka delapan di teks.
- Stand-in di build: lima thumbnail lembar dan sketsa device di builder diganti placeholder berlabel "[GAMBAR]"; kanvas builder digambar ulang dengan outline sederhana (bukan frame asli); gambar lembar tercetak kecil pada workflow diganti placeholder berlabel.
- Pada kartu "06" Sketchpad, kata "Sketchpad" dan "dot · grid · lined" saling bertumpuk di screenshot asli; di build keduanya ditampilkan berurutan tanpa tumpukan (rendering build, bukan klaim atas tampilan asli).
- Teks yang ditandai [terpotong, tidak dilengkapi] ditampilkan di build apa adanya sampai bagian yang terlihat, tanpa dilengkapi.
- Tab builder ("DESKTOP", "MOBILE", "WEARABLE & XR", "LARGE SCREENS") tidak diklik saat observasi; di build tab ditampilkan statis sebagai label, tanpa pergantian tampilan.
- Hover tombol hero tidak menunjukkan perubahan di situs asli; di build tombol juga tidak berubah saat hover.

## 12. Yang TIDAK direplika/tidak teramati

- Kartu "03" starting-points: tidak pernah terlihat di screenshot mana pun (jatuh di antara dua langkah scroll), sehingga tidak dikutip dan tidak dibangun.
- Jawaban 5 pertanyaan FAQ yang tertutup ("Do I need to install anything?", "What paper size should I print on?", "Can I contribute new device frames or components?", "Why not just use Figma?", "Where can I send feedback?"): tidak pernah terlihat di screenshot; hanya pertanyaannya yang dibangun, tanpa jawaban.
- Tidak ada modal cookie, pop-up newsletter/diskon, atau chat widget yang terlihat di screenshot; tidak ada yang direplika di build.
- Tidak ada harga di homepage; build tidak menampilkan harga.
- Builder dimuat di situs asli via iframe ./app/index.html — iframe tersebut tidak diinspeksi terminal (di luar homepage); build hanya mereplika panel builder seperti yang terlihat di screenshot.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://traceline70.example — dicek terminal 28 Nov 2026 ~04:10 Makkah, homepage HTTP 200, 53.158 byte.
- CSS: 0 file eksternal. Situs memakai Tailwind via CDN (`src="https://traceline70.example"`, library generik — bukan CSS situs) + 2 blok `<style>` inline di HTML (7.051 + 938 karakter). Tidak ada `tailwind.config` inline. Builder dimuat via iframe `./app/index.html` — tidak diinspeksi (di luar homepage).
- H1: "Create Traceline 70 you can actually hold." (satu-satunya `<h1>`). Ukuran H1: `text-[44px] sm:text-[64px] lg:text-[88px]`, class `.display-lg` (`letter-spacing: -.04em; line-height: .95`); subjudul hero 17px / lg 19px; label `.eyebrow` 11px; FAQ summary 17px; tombol 14.5px.
- Container: `max-w-[1280px]` (10×, pembungkus utama), `max-w-[1080px]`, hero `max-w-[1000px]`; grid Tailwind `grid-cols-1/2/3/4/5/12`; header sticky (`lg:sticky`).
- Font: Onest (body, `font-family: Onest, system-ui, sans-serif`, weights 300–800 via Google Fonts) + JetBrains Mono (label `.eyebrow`, avatar).
- Warna (token `:root`): `--bg: #FBFAF7`, `--ink: #0A0A0A`, `--accent: #E85D1F`, `--line: #ECEAE3`; gradien tombol `#f26a2a → #e85d1f`; panel gelap terminal + teks hijau pucat.
- Radius: tombol 10px, `.bento` 20px, `.tpl-card` 16px, `.sheet` 14px, pill/chip/chev 999px.
- Breakpoint: `@media (max-width: 640px)` (overlay builder), `@media (max-width: 1023px)` (`.lg-only` disembunyikan).
- Easing: `cubic-bezier(.2,.7,.2,1)` (dominan), `ease`, `ease-in-out`, `linear` (marq).
- Durasi terukur (dari `<style>` inline):
  - `.reveal` — `animation: rise .8s cubic-bezier(.2,.7,.2,1) forwards`, dari `opacity: 0; transform: translateY(12px)` ke tampak; delay `.d1`–`.d6` = 80 / 160 / 240 / 340 / 460 / 580 ms.
  - Tombol `.btn` — `transition: transform .2s cubic-bezier(.2,.7,.2,1), box-shadow .2s, background .2s`; hover `translateY(-1px)`.
  - Kartu `.bento` / `.tpl-card` — hover `transition: transform 240ms cubic-bezier(.2,.7,.2,1), box-shadow 240ms`, hover `translateY(-2px)`.
  - FAQ chevron — `transition: transform 240ms ease, background 240ms`; saat terbuka `rotate(45deg)`.
  - Nav link — `transition: color .2s`; tab — `transition: all .2s`.
  - Loop: `float-a` 7s, `float-b` 8s (delay .5s), `float-c` 6.5s (delay 1s), `float-d` 7.5s (delay .3s), `float-e` 6s (delay .8s), semua `ease-in-out infinite` (gerak naik-turun ±8–12px + rotasi); `marq` 40s linear infinite; `blink` (opacity 1↔0); `pulseScale` (scale 1→1.04) — keyframes ada, tetapi **tidak ada pemakaian `pulseScale`/`marq` di class HTML** (hanya keyframes).
  - Keyframes: `float-a/b/c/d/e`, `rise`, `marq`, `blink`, `pulseScale`.

### Pemetaan §8A — 531

| # | Animasi (laporan observasi) | Durasi/easing terukur |
|---|-----------------------------|-----------------------|
| (1) | Scroll: seksi fade/slide masuk | **KANDIDAT saja, BUKAN pemetaan 1:1**: `.reveal` / `rise` 0.8s `cubic-bezier(.2,.7,.2,1)`, dari `translateY(12px)` + `opacity: 0`, delay 80–580ms. Satu-satunya aturan fade/slide di file. Caveat: di HTML statis class `.reveal` hanya menempel pada 7 elemen hero dan animasinya berjalan saat load (tidak ada IntersectionObserver / pemicu scroll di source homepage); tidak ada aturan fade-scroll terpisah untuk seksi bawah yang ditemukan. Jadi nilai 0.8s adalah durasi gerakan fade/slide yang terverifikasi, tetapi pemicu scroll-nya tidak terkonfirmasi dari kode. §8A tetap "tidak tercatat". |
| (2) | Sticky header | Tidak ada durasi — state posisi (`lg:sticky`), bukan animasi. |
| (3) | Hover tombol hero tanpa perubahan terlihat | Konsisten: hanya `translateY(-1px)` + bayangan dalam 0.2s — perubahan sangat kecil, wajar tak tertangkap screenshot. Tidak dipetakan sebagai durasi §8A. |
| (4) | Builder overlay (panah dashed + pill) statis | Tidak ada durasi — tidak ada aturan animasi untuk overlay di CSS. |

**Durasi §8A yang berhasil dipetakan: 0 dari 4 — tidak ada; baris 1 memakai nilai kandidat 0.8s yang di-disclose di §11 spec, §8A tetap "tidak tercatat".**
