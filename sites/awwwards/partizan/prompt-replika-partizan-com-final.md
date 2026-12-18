# Final Replica Prompt 1:1 — Civic Press

- **URL:** https://civicpress.example
- **SITE TYPE:** Film / video production company — Civic Press
- **Observation date:** 27 Nov 2026, 15:16–15:31 +03 (Asia/Riyadh), Env 1 (live browser, loaded twice)
- **Source:** DPS batch 12 inspection report (laporan-inspeksi-batch-12-dps.md) + replika-partizan-com-spesifikasi.md
- **Colours & fonts note:** colours and fonts are described in words only; no hex code or font name is published (described, no hex published).

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and rebuilding websites to be exactly 1:1 identical to the original.

# GOAL

Rebuild the website Civic Press at https://civicpress.example to be EXACTLY 1:1 identical to the original site — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "fixing" anything. Build ONLY from the specification below. Do not open the original site again to "add more" beyond the specification.

# GROUND RULES

1. COPY TEXT VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is originally all capitals stays all capitals. Teks kapital ditulis LITERAL huruf besar di HTML — JANGAN pakai CSS text-transform.
2. DO NOT FIX ORIGINAL TYPOS/SPELLING OR CONTRADICTIONS. "TAILOR SWIF" stays "TAILOR SWIF" (not SWIFT); "COPENHAGEN OPEN 2024" stays as observed; the work-filter years "2025" and "2026" stay alongside the About page dates 1986/1991 — these are different kinds of dates, not a contradiction to reconcile.
3. DO NOT CHANGE NUMBERS, DATES, OR COUNTERS. Copy numbers exactly as in the specification (13 work tiles, "2025", "2026", "1986", "1991", "5 detik" is a wait time, not a duration).
4. DO NOT ADD ANYTHING: no extra section, page, text, button, form, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or any decoration not in the specification. The cookie banner ("THIS SITE USES COOKIES." / "ACCEPT" / "PREFERENCES") is §12 only — do NOT build it. The homepage footer was NOT observed — do NOT invent a footer.
5. DO NOT CHANGE THE INTERACTION MODEL. The hero fades/blur-in after reload; work tiles fade in on scroll; hovering a work tile darkens it and shows the large white serif overlay (director name + small capitals client/title), which disappears on hover-off; header links show no visible change on hover; the hero and tile videos show "Unable to play media" in the observation browser, so their autoplay/loop behaviour is BELUM TERAMATI — keep video areas as labelled placeholders that never play.
6. DO NOT CHANGE THE PAGE ARCHITECTURE. Homepage plus a second About view in the same file. No login flow, no form submission, no purchase. The "DIRECTORS", "CONTACT", and "WORLD +" pages were not opened — do not build them.
7. DO NOT MOVE ELEMENTS. Keep the section order exactly as in §6 of the specification.
8. DO NOT CHANGE FONT WEIGHT. If the original is plain, do not make it extra-bold.
9. DO NOT FREEZE TRANSIENT ANIMATIONS — and do not invent them either. The verified animations are: the hero fade/blur-in after reload; the work-tile fade-in on scroll; the tile darkening + overlay appearing on hover. Header-link hover, video autoplay/loop, and the first-load blank white frame are BELUM TERAMATI — do not animate them as if verified.
10. DO NOT REPLACE PHOTOS CARELESSLY. Work tiles and the hero video are labelled placeholders, never invented images. The award logos are text names, never invented logo images.
11. DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. Your job is to imitate, not to redesign.
12. NEVER invent a hex colour code or a font name. Colours and fonts are word descriptions only; when not published, write "described, no hex published".
13. Animation durations ONLY when observed; otherwise write "tidak tercatat" — do not invent milliseconds. In this site NO duration was measured ("5 detik" is a wait time, not a measured duration).
14. What is BELUM TERAMATI stays BELUM TERAMATI — do not fill it with guesses. The video autoplay/loop behaviour stays unrecorded; the homepage footer stays unrecorded; the "DIRECTORS", "CONTACT", and "WORLD +" pages stay unrecorded.
15. THE SPELLING stays as-is: "TAILOR SWIF", "COPENHAGEN OPEN 2024".
16. NO AUDIO IN THE BUILD. No audio element, no autoplay.

# SPECIFICATION

# Spesifikasi Replika 1:1 — Civic Press

- **URL:** https://civicpress.example
- **JENIS SITUS:** Perusahaan produksi film / video (production company) — Civic Press
- **Tanggal observasi:** 27 Nov 2026, 15:16–15:31 +03 (Asia/Riyadh), Env 1 (live browser, load 2×)
- **Sumber:** laporan inspeksi DPS batch 12 (laporan-inspeksi-batch-12-dps.md) — bagian Site 2 (No. 257)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Civic Press
- URL: https://civicpress.example
- Jenis situs: Perusahaan produksi — iklan, film, video musik, dan dunia imersif
- Tanggal observasi: 27 Nov 2026
- Judul tab: "Home | Civic Press"
- Kedua load berhasil; tidak ada error; rendering lambat/tidak andal di browser observasi (lihat §7.1 dan §12); tidak ada form yang diisi; tidak ada login yang dicoba.

## 2. PETA SITUS

- Homepage: https://civicpress.example
- Halaman kedua yang dibuka: About — https://civicpress.example (teks kunci dicatat di §7.5)
- Navigasi header: "WORK", "DIRECTORS", "ABOUT", "CONTACT" | logo tengah "Civic Press" | "INSTAGRAM", "LINKEDIN", "WORLD +".
- Tidak ada footer / baris copyright homepage yang tercapai atau terlihat saat scroll yang dilakukan — teks footer homepage TIDAK dikutip di sini (lihat §7.4 dan §12).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar putih; teks hitam di header dan daftar karya.
- Tile karya: foto / still video penuh warna.
- Overlay hover besar: teks serif putih di atas foto yang digelapkan.
- Wordmark: sans hitam tebal huruf kecil ("Civic Press").
- Heading halaman About: serif elegan besar.
- Hero setelah reload: frame gradient gelap yang sangat blur dengan kata "Civic Press" kecil gelap di bawah.
- Tidak ada warna lain yang tercatat di laporan.

## 4. TIPOGRAFI

(described, no font names published)

- Wordmark: sans tebal huruf kecil ("Civic Press").
- Overlay hover tile: serif putih besar untuk nama sutradara; kapital kecil untuk klien dan judul.
- Heading halaman About: serif elegan besar.
- Body: teks polos.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Top bar di atas: "WORK" "DIRECTORS" "ABOUT" "CONTACT" di kiri, logo "Civic Press" di tengah, "INSTAGRAM" "LINKEDIN" "WORLD +" di kanan.
- Hero: "Civic Press Classics" dengan kontrol "CLOSE CLOSE" (teks halaman; tidak andal terlihat di screenshot).
- Filter karya: "New at Civic Press" dan tahun "2025" "2026".
- Grid karya: 13 tile berurutan (direktur — klien — judul).
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://civicpress.example)
1. Top bar — "WORK" "DIRECTORS" "ABOUT" "CONTACT" | "Civic Press" | "INSTAGRAM" "LINKEDIN" "WORLD +"
2. Hero — "Civic Press Classics" + kontrol "CLOSE CLOSE" (teks halaman; tidak andal terlihat di screenshot)
3. Filter karya — "New at Civic Press", tahun "2025" "2026"
4. Grid karya — 13 tile (direktur — klien — judul)
5. (Tidak ada footer yang tercapai/terlihat — grid karya berlanjut selama scroll yang dilakukan)

### Halaman kedua — About (https://civicpress.example)
- Top bar (sama) / "OUR NETWORK" "US" "UK" "FRANCE" "WORLD" / "We are Civic Press." / 3 paragraf / "Welcome to Civic Press." / "Awards" + logo penghargaan (lihat §7.5).

## 7. PER SECTION

### 7.1 Hero
- "Civic Press Classics" dengan kontrol "CLOSE CLOSE", dan pengantar work-grid — teks ini ada di teks halaman, tetapi tidak andal terlihat di screenshot.
- Load pertama: screenshot blank putih sementara teks halaman sudah ada — video/gambar hero belum render di browser observasi (observasi lingkungan, bukan klaim situs mati).
- Setelah reload + 5 detik: frame gradient gelap yang sangat blur dengan kata "Civic Press" kecil gelap di bawah muncul — fade/blur-in lambat dari video hero (lihat §8A). "5 detik" adalah waktu tunggu yang teramati, BUKAN durasi terukur.

### 7.2 Filter karya
- "New at Civic Press"
- Tahun: "2025" "2026"

### 7.3 Grid karya — 13 tile
Tile dalam urutan tampil di halaman, masing-masing direktur — klien — judul:

| No. | Direktur | Klien | Judul |
| --- | --- | --- | --- |
| 1 | — | — | Civic Press Classics |
| 2 | Michel Gondry | Levi's | The Greatest Story Ever Worn |
| 3 | Henry Scholfield | Dua Lipa | Houdini |
| 4 | Michel Gondry | FedEx | Tall Tales of True Deliveries: The Delivery |
| 5 | Henry Scholfield | Dua Lipa | Training Season |
| 6 | Emile Sornin | Burberry | The Tale of Thomas Burberry |
| 7 | Nicolas Caillier | Tennis | COPENHAGEN OPEN 2024 |
| 8 | Alessandro Di Felice | BTS | THE CITY - LONDON |
| 9 | Hasan K | A$AP Rocky | TAILOR SWIF |
| 10 | Antoine Bardou-Jacquet | Orange | Big Bang |
| 11 | David Wilson | Metronomy | The Look |
| 12 | Alicia Herbiet | Air | All I Need |
| 13 | Camille & Jean-Baptiste | Vogue | The Grand Finale |

- Hover pada tile karya (2×): tile menggelap dan overlay serif putih besar muncul dengan nama sutradara (mis. "David Wilson") dan, dalam kapital kecil, klien dan judul (mis. "METRONOMY" / "THE LOOK"); saat hover-off overlay menghilang (lihat §8A).
- Hover pada link header: tidak ada perubahan yang terlihat di tampilan yang diobservasi.
- Video hero dan tile menampilkan "Unable to play media" di page data, dan sebagian besar tile tampil sebagai foto diam — ini kegagalan memutar di lingkungan observasi, BUKAN pernyataan bahwa situs tidak punya video.

### 7.4 Footer homepage
- TIDAK ADA footer / baris copyright yang tercapai atau terlihat dalam scroll homepage yang dilakukan (grid karya berlanjut selama scroll); karena itu tidak ada teks footer yang dikutip untuk homepage.
- Jangan karang footer di replika.

### 7.5 Halaman kedua — About (https://civicpress.example)
- Judul tab: "About | Civic Press".
- Navigasi: "WORK" "DIRECTORS" "ABOUT" "CONTACT" "INSTAGRAM" "LINKEDIN" "WORLD +".
- "OUR NETWORK" "US" "UK" "FRANCE" "WORLD"
- "We are Civic Press."
- "Civic Press launched in Paris 1986 and expanded into the UK and US in 1991. We tell stories that shape culture and reimagine how people see the world. From commercials to cinema, music videos to immersive worlds, our work is driven by craft and creative ambition."
- "We are a collection of creatives with diverse backgrounds that champion bold ideas and move seamlessly across formats and genres, delivering work that’s both visually sharp and strategically sound. Collaboration is our language; originality, our standard."
- "Recognized worldwide for creative excellence, Civic Press’s work has earned Cannes Lions, D&AD Pencils, VMAs, Emmys, BAFTAs, Grammys, Webbys and more. With offices in London, Los Angeles, Paris, and partners around the globe, we have a history of launching world-class talent and a legacy of culture-defining work."
- "Welcome to Civic Press."
- "Awards" — diikuti logo penghargaan: Festival de Cannes, Cannes Lions, The Clio Awards, Annecy Festival, D&AD, 1.4, British Arrows, Ciclope, Emmys, Grammy Awards, Shark Awards Kinsale, shots awards 2024, UK Music Video Awards, YDA, VMA Video Music Awards.

## 8. KOMPONEN & INTERAKSI

- Hero: load pertama blank putih (video/gambar belum render); setelah reload + 5 detik, frame gradient gelap sangat blur dengan kata "Civic Press" kecil gelap di bawah muncul — slow fade/blur-in video hero.
- Scroll: tile karya fade in saat memasuki viewport.
- Hover tile karya (2×): tile menggelap + overlay serif putih besar (nama sutradara + kapital kecil klien/judul); hilang saat hover-off.
- Hover link header: tidak ada perubahan yang terlihat.
- Video hero dan tile: "Unable to play media" di page data — autoplay/loop tidak dapat teramati andal di browser ini.
- Cookie banner: "THIS SITE USES COOKIES." / "ACCEPT" / "PREFERENCES" — dibiarkan apa adanya, tidak diterima/ditolak; hanya dicatat di §12, TIDAK direplika di build.
- Tidak ada form yang diisi; tidak ada login yang dicoba; tidak ada pembelian yang diselesaikan.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Hero fade/blur-in: setelah reload + 5 detik, frame gradient gelap yang sangat blur dengan kata "Civic Press" kecil gelap di bawah muncul | Page load / reload — hero | Terverifikasi | tidak tercatat |
| 2 | Tile karya fade in saat memasuki viewport | Scroll — grid karya | Terverifikasi | tidak tercatat |
| 3 | Tile menggelap dan overlay serif putih besar muncul (nama sutradara + kapital kecil klien/judul); overlay menghilang saat hover-off | Hover 2× — tile karya | Terverifikasi | tidak tercatat |
| 4 | Hover link header — tidak ada perubahan yang terlihat | Hover — top bar | BELUM TERAMATI | tidak tercatat |
| 5 | Video hero dan tile autoplay/loop — "Unable to play media" di page data; tidak teramati andal di browser ini | Load / scroll — hero dan tile | BELUM TERAMATI | tidak tercatat |
| 6 | Load pertama blank putih — video/gambar hero belum render (observasi lingkungan, bukan animasi yang terverifikasi) | Page load — hero | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 3 gerakan. Belum teramati: 3 gerakan/elemen.

## 9. ALUR

- Load → (load pertama) screenshot blank putih sementara teks sudah ada → reload + 5 detik: frame gradient gelap blur dengan "Civic Press" kecil muncul (fade/blur-in hero) → scroll ke bawah: filter "New at Civic Press" / "2025" "2026" → grid 13 tile (fade in saat masuk viewport) → hover tile: tile menggelap + overlay nama sutradara/klien/judul muncul.
- Klik "ABOUT" membuka halaman About ("We are Civic Press." + 3 paragraf + "Welcome to Civic Press." + "Awards" + 16 logo penghargaan).
- Hover link header: tidak ada perubahan. Video tidak memutar di browser observasi ("Unable to play media").
- Cookie banner dibiarkan apa adanya (tidak diterima/ditolak); footer homepage tidak tercapai.

## 10. RESPONSIF

- Hanya satu ukuran desktop yang diobservasi (viewport/screenshot 1919 x 998); tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- Tidak ada footer / baris copyright homepage yang teramati.
- Tidak ada autoplay video yang teramati andal di browser observasi.
- Tidak ada form yang diisi, login, atau pembelian yang diselesaikan saat observasi.
- Tidak ada cookie banner yang direplika di build (banner hanya di §12).

## 12. YANG BELUM PASTI

- Perilaku autoplay/loop video hero dan tile — "Unable to play media" di page data pada browser observasi; perilaku video asli tidak teramati andal.
- Durasi / easing semua animasi: tidak tercatat (tidak ada durasi yang terukur di observasi ini; "5 detik" pada fade/blur-in hero adalah waktu tunggu, bukan durasi terukur).
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Isi halaman "DIRECTORS", "CONTACT", dan "WORLD +" — tidak dibuka saat observasi; jangan ditebak.
- Teks cookie banner hanya dicatat di sini (§12): "THIS SITE USES COOKIES." / "ACCEPT" / "PREFERENCES" — banner tidak diterima/ditolak dan tidak direplika di build.
- Catatan (dicatat apa adanya, bukan kontradiksi): filter karya mencantumkan tahun "2025" dan "2026", sementara halaman About mendata perusahaan ke 1986/1991 — ini jenis tanggal yang berbeda, bukan kontradiksi.
- Ejaan dipertahankan verbatim: "TAILOR SWIF" (bukan SWIFT), "COPENHAGEN OPEN 2024".

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://civicpress.example — dicek terminal 27 Nov 2026, homepage 157.450 byte, CSS 0 href double-quote (`<link>` pakai single-quote; dicek ulang manual): `app.a215b9.css` 44.267 byte, total 44.267 karakter.
- Font: `GT America Standard` (6×), `Teodor, serif` (3×).
- Warna token: tidak ada token `--color` bernama; hex tersering: #0000 (14×), #000 (6×), #fff (4×), #3b82f680 (2×).
- Elemen utama / inline style: inline `style="...transition..."` 0. Tidak ada `<h1>` di homepage mentah. Grid `grid-cols-24` (3×), `grid-cols-2` (3×), `xl:grid-cols-16` (2×), `grid-cols-16` (2×). Tidak ada form.
- Durasi & easing: `transition-duration: .6s` (4×), `.15s` (3×), `.3s` (3×), `.25s` (1×); transition shorthand `.5s` (3×); easing `cubic-bezier(.4,0,.2,1)` (8×), `ease-out` (7×), `cubic-bezier(.23,1,.32,1)` (5×); `@keyframes marquee` (1×) — dipakai `.marquee-w{animation: marquee var(--marquee-duration) linear infinite paused}` — nilai `--marquee-duration` TIDAK ditemukan di CSS (kemungkinan di-set inline/JS) → durasi marquee tidak terukur dari terminal.
- Layout & mobile: breakpoint 768/1024/1200/2560 px; radius 1rem (6×), .5rem; font-size 3.2rem, 1rem, 2.3rem; prefix `md:` (91×), `lg:` (16×), `xl:` (382×).
- Yang BELUM TERAMATI: fade/blur-in hero, fade-in tile, overlay hover — tidak ada nilai CSS yang jelas → §8A tetap "tidak tercatat" semua.
