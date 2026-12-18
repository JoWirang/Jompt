# Spesifikasi Replika 1:1 — Broadsheet Press — https://broadsheetpress.example

Gabungan No. 585 (DPS batch 77, CSSDA; DPS #385). Diobservasi live 28 Nov 2026, browser cloud, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada tombol "Start" dan kartu karakter, reload 1×, satu halaman kedua dibuka (/characters, internal). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie notice yang terlihat.

## 1. Identitas

- Nama situs: Broadsheet Press (logo "NO18™", digambar sebagai "NO18").
- URL: https://broadsheetpress.example
- Jenis: situs profil musik — mengurutkan selera musik ke 16 tipe; homepage panjang + halaman kedua /characters internal.
- Bahasa: Inggris (nav bahasa: "JA", "EN", "KO", "ZH").
- Tidak ada login gate atau age gate; tidak ada cookie notice yang terlihat.

## 2. Struktur

- Halaman berlatar hitam dengan teks putih, warna cerah per karakter (ungu, biru, hijau, pink, kuning), tombol "Start" hijau terang.
- Urutan halaman: nav atas — hero karakter full-screen (auto-rotating) — grid karakter — "HOW TO PLAY" (carousel tiga langkah) — "HOW TO READ THE CODE" (kartu slider) — footer dengan jam live dan logo raksasa "NO18™".

## 3. Warna

- Latar hitam; teks putih.
- Warna cerah per karakter — ungu, biru, hijau, pink, kuning.
- Tombol "Start" hijau terang.
- H1 terlihat dalam blok highlight ungu dan biru di samping "Broadsheet Press".
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Nama karakter memakai huruf besar tebal.
- Isi memakai huruf kecil polos.
- Logo "NO18™" (digambar sebagai "NO18").
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Hero full-screen dengan karakter besar dan kode tipe.
- Grid karakter (kartu-kartu tipe).
- "HOW TO PLAY" sebagai carousel horizontal tiga langkah.
- "HOW TO READ THE CODE" sebagai kartu-kartu slider dengan bar segmen.
- Footer dengan jam live dan logo raksasa.

## 6. Komponen

- Nav atas: "JA", "EN", "KO", "ZH", "Start".
- Logo "NO18™" / "Broadsheet Press".
- Hero carousel karakter dengan progress bar "Time until the next type".
- Grid karakter: The Shimmer BCDT, The Observer MCST, The Socialite BEDA, The Night Owl MEDT, The Late-Nighter MCDT, The Introspective MCSA.
- "HOW TO PLAY" — tiga langkah bernomor 01/02/03.
- "HOW TO READ THE CODE" — kartu slider DANCEABILITY dan ACOUSTICNESS (masing-masing "40%").
- Tombol "Start" dan tautan "See all characters".
- Footer: "Music Profile by Broadsheet Press", jam live, "Home", "Characters", "Privacy Policy", "Terms", "Credits", "© 2026 Broadsheet Press", logo raksasa "NO18™".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- H1: "Your taste in music, sorted into 16 types" (terlihat dalam blok highlight ungu dan biru di samping "Broadsheet Press")
- Logo: "NO18™" / "Broadsheet Press" (logo digambar sebagai "NO18")
- "SATURDAY, NOVEMBER 28, 2026" / "The Observer" / "THE OBSERVER" / "TYPE / MCST" (load pertama); setelah reload hero menunjukkan "The Late–Nighter" / "TYPE / MCDT"
- Sub-copy: "We turn the songs and artists you love into one of 16 music types."
- Nav: "JA", "EN", "KO", "ZH", "Start"
- "The Shimmer BCDT" / "The Observer MCST" / "The Socialite BEDA" / "The Night Owl MEDT" / "The Late-Nighter MCDT" / "The Introspective MCSA"
- "HOW TO PLAY" / "Three steps to play"
- "01" / "Search for songs and artists you love" / "Press "Start" and type a name. Search by artist or by song."
- "02" / "Pick songs and run the analysis" / "Pick five or more songs or a playlist [terpotong]"
- "03" / "Meet your type, [terpotong] the card" [terpotong]
- "HOW TO READ THE CODE" / "Four axes, four letters"
- "Move the handle to see what kind of songs listeners at each end tend to play." [terpotong]
- "DANCEABILITY" — "You tend to play songs to sit with and listen closely." / "S" / "Still" / "40%"
- "ACOUSTICNESS" — "You tend to play acoustic songs that let live instruments ring." / "A" / "Acoustic" / "40%"
- "Start" / "See all characters"
- Footer: "Music Profile by Broadsheet Press" / "Nov.28,2026 06:04:55" dan kemudian "Nov.28,2026 06:06:30" / "Home", "Characters", "Privacy Policy", "Terms", "Credits" / "© 2026 Broadsheet Press" / logo raksasa footer "NO18™"

## 8. Animasi

- Waktu: carousel karakter hero berputar otomatis (The Observer → The Socialite → The Late-Nighter → The Neon Kid → The Concertgoer/The Storyteller) + progress bar "Time until the next type" terisi.
- Scroll: kartu grid karakter slide/fade in.
- Scroll: langkah "HOW TO PLAY" geser horizontal dalam carousel.
- Scroll: slider "HOW TO READ THE CODE" — bar segmen terisi + nilai muncul (DANCEABILITY 40%, ACOUSTICNESS 40%).
- Waktu: jam footer tick per detik ("06:04:55" → "06:06:30").
- Hover tombol "Start"/kartu karakter: tidak ada perubahan jelas.
- Tidak ada durasi animasi yang terukur dari observasi browser — durasi terisi hanya dari inspeksi terminal untuk baris 1 di §8A.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Waktu — carousel karakter hero berputar otomatis + progress bar "Time until the next type" terisi | Terverifikasi | 650ms (0.65 detik), cubic-bezier(.65,.05,.2,1); fade 0.6 detik ease-out (interval rotasi tetap tidak tercatat) | Transisi pergantian karakter; interval rotasi tidak terpetakan |
| 2 | Scroll — kartu grid karakter slide/fade in | Terverifikasi | tidak tercatat | Kartu grid karakter |
| 3 | Scroll — langkah "HOW TO PLAY" geser horizontal dalam carousel | Terverifikasi | tidak tercatat | Carousel langkah |
| 4 | Scroll — slider "HOW TO READ THE CODE": bar segmen terisi + nilai muncul (DANCEABILITY 40%, ACOUSTICNESS 40%) | Terverifikasi | tidak tercatat | Nilai dibangun settled 40% |
| 5 | Waktu — jam footer tick per detik ("06:04:55" → "06:06:30") | Terverifikasi | tidak tercatat | Jam JS nyata, tick per detik; tanggal "SATURDAY, NOVEMBER 28, 2026" via JS |
| 6 | Hover — tombol "Start"/kartu karakter | BELUM | tidak tercatat | Tidak ada perubahan jelas |

Terverifikasi: 5 animasi. Belum teramati: 1 animasi.

## 9. Halaman kedua

- "See all characters" — https://broadsheetpress.example
- Intro: "The 16 types split into four groups by the first two letters of the code (MC / BC / ME / BE), then by the last two. Pick a type to see how its code reads and the songs it tends to play."
- Grid: "MC · The Whisper" — "The Observer" "MCST", "The Late–Nighter" "MCDT", "The Introspective" "MCSA", "The Grown-up" "MCDA"; "BC · The Hum" — "The Daydreamer" "BCST", "The Shimmer" "BCDT", "The Storyteller" "BCSA", "The Weekender" "BCDA"; "ME · The Growl" — "The Connoisseur", "The Night Owl", "The Sentimentalist", "The Passionate" (kode di bawah fold, [terpotong]).
- Halaman kedua ini dibangun di build sebagai view kedua (klik "See all characters" / "Characters"; tautan kembali ke homepage).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Logo "NO18™" (digambar sebagai "NO18") — di build logo dibangun sebagai teks "NO18™".
- Tanggal "SATURDAY, NOVEMBER 28, 2026" + footer "Nov.28,2026 06:04:55" — tanggal/jam live, dibangun JS nyata (tanggal live format "WEEKDAY, MONTH DD, YYYY" huruf besar; jam footer live format "Mon.D,YYYY HH:MM:SS" tick per detik).
- Carousel hero (§8A baris 1, Terverifikasi): transisi pergantian karakter 650ms (0.65 detik), cubic-bezier(.65,.05,.2,1) + fade 0.6 detik ease-out; interval rotasi otomatis TETAP tidak tercatat — di build rotasi memakai interval stand-in 8 detik yang tidak diklaim sebagai nilai terukur; progress bar "Time until the next type" terisi mengikuti interval stand-in itu; dicatat di laporan-beda.
- Slider "HOW TO READ THE CODE" (§8A baris 4, Terverifikasi, tidak tercatat): di build bar segmen dibangun terisi settled 40% untuk DANCEABILITY dan ACOUSTICNESS; nilai VALENCE dan ENERGY tidak dibangun (§12).
- "See The Observer" adalah tautan tersembunyi (slide carousel off-screen) — tidak dipakai; "See all characters" dipakai sebagai halaman kedua.
- Jam footer (§8A baris 5): dibangun JS nyata, tick per detik.
- Hover "Start"/kartu karakter (§8A baris 6, BELUM): tidak ada perubahan jelas — di build tidak ada hover state khusus.
- Tidak ada video yang main; tidak ada form yang diisi; tidak ada harga.

## 12. Yang TIDAK direplika / tidak teramati

- Kode grup ME (The Connoisseur, The Night Owl, The Sentimentalist, The Passionate) di bawah fold [terpotong] — tidak dibangun, tidak dilengkapi.
- Grup BE tidak terlihat — tidak dibangun.
- Langkah "HOW TO PLAY" 02 "Pick five or more songs or a playlist [terpotong]" + 03 "Meet your type, [terpotong] the card" — terpotong; bagian terpotong tidak dibangun dan tidak dilengkapi.
- "Move the handle to see what kind of songs listeners at each end tend to play." [terpotong] — bagian terpotong tidak dilengkapi.
- Nilai slider VALENCE dan ENERGY TIDAK tertangkap — tidak dibangun.
- Tidak ada cookie notice, pop-up newsletter, atau chat widget yang terlihat; tidak ada yang dibangun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 (cara Moy: curl homepage 1× + unduh CSS + bedah python3). Homepage HTTP 200, 208.537 byte. File CSS: 3 file Next.js — `/_next/static/chunks/07ucm9_waylbt.css` (125.592 byte), `/_next/static/chunks/1ep_4y16je2pw.css` (31.832 byte), `/_next/static/chunks/3oesyot7p22gs.css` (895 byte). Inline `<style>`: 0 blok. Banyak timing ada sebagai inline `style=""` di HTML (221 atribut). File mentah hanya di `/tmp/ohako-cek/` dan sudah dihapus setelah selesai.

- Durasi (file CSS): 1s (5×), 2s (1×), 5s (1×), 120s (1×), 2.6s (1×), 350ms (1×), 600ms (1×), 1.3s (1×), 3.4s (1×), 2.4s (1×), 3.2s (1×), 90ms (1×); utilitas Tailwind .15s/.2s/.3s/.5s/.7s/.35s/.6s.
- Durasi (inline style HTML, yang berulang): `transform 650ms cubic-bezier(.65,.05,.2,1)` (16×, gambar karakter carousel); `clip-path 520ms cubic-bezier(0.22, 0.8, 0.25, 1)` (5×, wipe tombol); `transform 260ms cubic-bezier(.34,1.56,.5,1), opacity 160ms` (4×); `transform 420ms cubic-bezier(.34,1.7,.5,1), opacity 160ms` (4×); `left 150ms, right 150ms` (4×); `transform 380ms cubic-bezier(.22,.8,.25,1)` (3×); `transform 600ms cubic-bezier(.22,.8,.25,1), filter 480ms, opacity 480ms` (3×); `left 460ms cubic-bezier(0.22, 0.8, 0.25, 1) 70ms, right 420ms cubic-bezier(0.34, 1.25, 0.5, 1)` (1×, elemen `left: 0%; right: 75%`). Abaikan `2711s` (3×) — itu nilai `transition-delay`/angka lain di SVG/data, bukan durasi animasi (tidak dipakai sebagai durasi).
- Easing: ease (30×), ease-out (13×), linear (12×), ease-in-out (6×), cubic-bezier(.2,.8,.2,1) (3×), cubic-bezier(.22,1,.36,1) (3×), cubic-bezier(.2,.7,.2,1) (2×), cubic-bezier(.34,1.5,.5,1) / (.34,1.9,.5,1) / (.34,1.56,.5,1) / (.34,1.7,.5,1) / (.34,1.8,.5,1) (2× masing-masing); inline: cubic-bezier(.65,.05,.2,1), cubic-bezier(0.22, 0.8, 0.25, 1), cubic-bezier(.34,1.25,.5,1).
- @keyframes (32 nama): `ohako-spin` — `animation: 3.4s linear infinite ohako-spin` (`to { transform: rotate(360deg) }`, dipakai `.ohako-record-spin`); `ohako-eye-look` — `animation: 5s ease-in-out infinite ohako-eye-look` (translate mata -9px/4px, 8px/-5px); `ohako-thumb-bob` — `2.6s ease-in-out infinite` (rotate -4deg→5deg, translateY -6%); `ohako-marquee` — `animation: 120s linear infinite ohako-marquee` / `ohako-marquee var(--s) linear infinite` (`to { transform: translate(-50%) }`); `ohako-attract-in` — `.7s ease-out both` (`0% { opacity: 0; transform: scale(1.03) }`); `ohako-fade-in` — `.6s ease-out both` (`.ohako-carousel-fade`), juga `.2s ease-out both` (backdrop drawer); `ohako-menu-pop` — `.34s cubic-bezier(.34,1.56,.5,1) both`; `ohako-sticker-land` — `.6s cubic-bezier(.22,1,.36,1) both`; `ohako-drawer-in` — `.3s cubic-bezier(.22,1,.36,1) both`; `ohako-emblem-draw` — `1s cubic-bezier(.22,1,.36,1) .1s both` + `ohako-emblem-fill .5s ease-out .85s both` + `ohako-emblem-stroke-out .3s ease-out 1.3s both`; `ohako-wipe-grow` (clip-path circle); `ohako-wave-pulse`; `ohako-run-x` / `ohako-run-face-r` / `ohako-run-face-l` / `ohako-run-bob` (`.32s ease-in-out infinite alternate`, durasi `--run` variabel); `ohako-analyze-wipe` — `.6s cubic-bezier(.7,0,.2,1) both`; `ohako-analyze-in` — `.35s ease-out .4s both`; `search-row-in` — `.42s cubic-bezier(.2,.8,.2,1) both`; `sticker-stick` — `1s cubic-bezier(.3,.7,.3,1) .2s both`; `sticker-sheen` — `1s ease-out .2s both`; `title-boing` — `1s cubic-bezier(.22,.8,.3,1) both`; `crate-drop` — `.52s cubic-bezier(.3,1.4,.5,1) both`; `dz-small` — `2.4s step-end infinite`; `badge-pop` — `.5s cubic-bezier(.34,1.7,.5,1) both`; `ohako-tag-in` / `ohako-tag-out` / `ohako-tag-label`; `spin`, `pulse` (Tailwind).
- Font: `--font-jakarta` ("jakarta" + "jakarta Fallback"); heading `.font-heading` / `h1–h6` → `var(--font-heading)`; galeri: `var(--font-jakarta), "Sawarabi Slice", sans-serif` (dan "Chocolate Classical Sans", "PingFang TC", "Noto Sans TC", "Microsoft JhengHei" untuk zh-TW); "Yellowtail" (2×); `--font-mono` / `--font-sans` var.
- Warna: `--brand` hijau terang `#39FF14` (24× `#39FF14` + 23× `#39ff14`, `@property --brand { initial-value: #39ff14 }`); latar `#0a0a0a` (11×), `#1b1b1b`, `#0d0d0d`, `#2a2a2a`, `#1a1a1a`, `#161616`; per karakter: `#BF5FFF` (ungu), `#00A4FF` (biru), `#AF93FF`; `#fff`, `#666666` / `#666`; hitam alpha `#0000001a/#0000004d/#00000080/#0006`.
- Breakpoint: min-width 40rem (640px) (3×), 380px / 410px (2×), 350px / 360px / 429px / 359px / 48rem / 64rem / 80rem (1×); `(hover:hover)` (5×), `(hover:hover) and (min-width:640px)` (1×), `(orientation:portrait)` (1×), `prefers-reduced-motion: reduce` (12×).
- Border-radius: 0 (2×), 6px (2×), 8px (2×, tombol CTA), 16px (2×), .25rem, 1.1rem, 1.25rem, 1.5rem, 1.75rem, 2px, `var(--radius-2xl)` / `var(--radius-3xl)`.
- Ukuran teks: H1: `text-[clamp(1.35rem,7.2vw,2rem)]` (varian mobile) dan desktop `text-[clamp(2.4rem,min(6.2vw,calc(var(--hh)*0.17)),4.8rem)]` / `clamp(2.2rem,4.8vw,3.4rem)`; H1 di HTML memakai `--brand` sebagai background highlight (`background-color: var(--brand, #39FF14)`). Body: `var(--text-sm/base/lg/xl/2xl/3xl/4xl/5xl/6xl/7xl)`; heading section "How to play"/"How to read the code": `text-[clamp(1.4rem,2.6vw,2.2rem)]`. Slider: input `type="range" min="0" max="100" value="30"` (DANCEABILITY, `aria-valuetext` "40%" — nilai tampilan 40%, value input 30). Grid karakter: `grid-template-columns: repeat(4, minmax(0, 1fr))` (inline).
- CATATAN PEMETAAN §8A: (1) Waktu — carousel karakter hero berputar otomatis + progress bar "Time until the next type" terisi → Terverifikasi, tidak tercatat. TERPETAKAN (transisi pergantian saja): gambar karakter inline `transition: transform 650ms cubic-bezier(.65,.05,.2,1)` (16×, tiap karakter) + `.ohako-carousel-fade { animation: .6s ease-out both ohako-fade-in; }` — selector carousel persis, efek fade/slide antar karakter — diisi ke §8A: 650ms (0.65 detik), cubic-bezier(.65,.05,.2,1); fade 0.6 detik ease-out. Tidak terpetakan: interval rotasi otomatis dan durasi pengisian progress bar — teks "Time until the next type" TIDAK ada di HTML yang diunduh (dirender JS) dan tidak ada durasi interval di CSS — interval rotasi tetap "tidak tercatat" di §8A. (2) Scroll — kartu grid karakter slide/fade in → kandidat: `ohako-attract-in` .7s ease-out both (opacity 0, scale 1.03 → 1) dan inline `transform 600ms cubic-bezier(.22,.8,.25,1), filter 480ms, opacity 480ms` (3×) — pola fade/slide generik, tetapi selector-nya tidak terikat eksplisit ke kartu grid karakter. (3) Scroll — langkah "HOW TO PLAY" geser horizontal → kandidat: `ohako-fade-in` .6s ease-out both dan transisi inline 380ms/600ms di atas — tidak ada selector khusus carousel langkah di CSS yang diunduh, jadi kandidat. (4) Scroll — slider "HOW TO READ THE CODE" → kandidat: inline `transition: left 460ms cubic-bezier(0.22, 0.8, 0.25, 1) 70ms, right 420ms cubic-bezier(0.34, 1.25, 0.5, 1)` pada elemen `left: 0%; right: 75%` (segmen bar) — polanya cocok dengan bar segmen yang terisi, tetapi elemennya tidak berlabel DANCEABILITY/ACOUSTICNESS di HTML, jadi kandidat, bukan TERPETAKAN. (5) Waktu — jam footer tick per detik → tidak terpetakan: tidak ada durasi tick (1s) di CSS; jam digerakkan JS. (6) Hover tombol "Start"/kartu karakter → BELUM. Kandidat (catatan saja): wipe hover tombol inline `clip-path 520ms cubic-bezier(0.22, 0.8, 0.25, 1)` (5×, `background-color: #0a0a0a; clip-path: circle(0px at 0px 0px)`) + `transform 260ms cubic-bezier(.34,1.56,.5,1), opacity 160ms` — efek hover memang ada di CSS, tetapi observasi tidak melihat perubahan jelas, jadi tidak dipetakan sebagai durasi baris ini.
