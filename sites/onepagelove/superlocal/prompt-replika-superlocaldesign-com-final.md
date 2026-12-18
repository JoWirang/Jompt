# Prompt Replika 1:1 — Chronicle Nine Lab — https://chronicleninelab.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace).
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.

# Spesifikasi Replika 1:1 — Chronicle Nine Lab — https://chronicleninelab.example

Gabungan No. 524 (DPS batch 65, OnePageLove). Diobservasi live 28 Nov 2026 (~03:07–03:19 Makkah). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka ("Mint your coin", /en/acunar). Tidak ada form yang diisi, tidak ada login, tidak ada kontrol cookie yang diklik. Headline huruf titik-titik adalah tipografi grafis (bukan teks HTML — headline + "circulate" 0× di HTML mentah dan di semua 18 chunk JS); drafting memakai teks yang terlihat di screenshot.

## 1. Identitas

- Nama situs: Chronicle Nine Lab
- URL: https://chronicleninelab.example (redirect dari chronicleninelab.example)
- Jenis: situs Chronicle Nine Lab desain, satu homepage + halaman kedua "Mint your coin".
- Bahasa: Inggris (halaman kedua memakai sebagian kata Spanyol: "Setiembre", "MINT NO. ABIERTA").
- Tidak ada login gate atau age gate. Tidak ada banner cookie yang teramati di homepage.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Hero bergradien abu-abu ke oranye dengan tekstur halftone bertitik; teks putih/oranye/ungu; navigasi berupa pill.
- Headline besar bertitik; tanggal jadwal berhuruf outline bertitik; pita hari jadwal putih/oranye.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat di bagian ini (nilai terukur hanya di section INSPEKSI TERMINAL pada prompt final).

## 3. Header dan navigasi

- Nav berupa pill: "sprlcl" (pill hitam), "Lineup", "Schedule", "Packs" (pill putih), "Mint your coin" (pill lilac/pink).
- Hover pill "Mint your coin": tidak ada perubahan jelas yang tertangkap di screenshot.
- Hover pill "Lineup": pill berubah oranye dan membesar.

## 4. Hero

- "Chronicle Nine Lab 2026" bertitik di kiri bawah; "07-12 SEPTEMBER" di kanan bawah; gugus titik-titik hitam kecil membentuk satu bentuk di tengah.
- Headline besar bertitik: "THE BEST IDEAS ARE MADE TO CIRCULATE." — pada satu screenshot saat reveal tengah berjalan, headline terbaca sebagai "HE ES I EA AR" / "LA E" (artefak reveal, BUKAN teks berbeda); headline dibangun lengkap.
- Pada tampilan lain terbaca: "07-12 September 2026" dan "Third edition of Chronicle Nine Lab design Chronicle Nine Lab."

## 5. Isi homepage

### 5.1 Interlude foto

- Foto-foto bundar melayang (floating circular photographs), tidak ada teks yang terbaca di viewport itu.
- Foto-foto bundar melayang/bergerak pelan (drift) saat load/scroll.

### 5.2 "Schedule"

- "07.09 Monday" berhuruf outline bertitik, "16:00hs" / "Workshop: Light on what's on show" / "Tríos x TATú (UY)" / "Universal".
- "08.09 Tuesday" pada pita oranye.
- "10.09 Thursday", "09:00" / "Workshop Letras Ltda.", "10:00" / "The world cannot be understood…", "14:00" / "Creating small worlds…", "18:00" / "Open studio: FROM".
- "11.09 Friday".
- Pita hari jadwal berubah warna (putih/oranye) saat masuk pandangan.
- Daftar nama lineup tidak tertangkap secara terbaca di screenshot mana pun (lihat §12).

### 5.3 "Packs"

- Tiga kartu putih:
  - "Chronicle Nine Lab" / "$5.600" / "$7.000" / "save $1.400"
  - "Chronicle Nine Lab + Workshop" / "$8.400" / "$10.500" / "save $2.100"
  - "Chronicle Nine Lab + Workshop + Open studio" / "$8.600" / "$10.800" / "save $2.200"
- "Buy pack" (pada kartu tengah).
- Baris benefit tiap kartu tidak tertangkap secara terbaca di screenshot (lihat §12).

### 5.4 "Partners" / "Sponsors"

- "Partners", "Sponsors", dan logo/kata melingkar: "casiopea lab", "Montevideo Shopping", "Chronicle Nine Lab", "LA HOGUERA", "Espacio de Arte Contemporáneo", "/slantls", "FROM:".

## 6. Footer

- "The best ideas are made to circulate.", "Chronicle Nine Lab", "07-12 September 2026", "Montevideo, Uruguay".
- "Lineup", "Schedule", "Packs", "Mint your coin", "Instagram", "Behance", "LinkedIn", "Spotify", "Instagram (IG)".
- "© 2026 Chronicle Nine Lab", "Terms and conditions", "Privacy policy".
- Gambar koin emas di area ini bertuliskan "LA CONFERENCIA DE DISEÑO" / "INTERNACIONAL DE URUGUAY".

## 7. Halaman kedua — "Mint your coin" (https://chronicleninelab.example)

- Gradien abu-abu ke lilac, koin emas besar dengan potret, "URUGUAY · 2026", "07 - 12 SETIEMBRE".
- Bertitik: "07-12" / "Setiembre", "Chronicle Nine Lab" / "2026".
- Kolom "Your name" / "It goes with your coin", "Choose image".
- "A small copy of your photo is used once to carve the portrait and is not kept. The coin gets a public link."
- Bertitik: "MINT YOUR COIN" dan "MINT NO. ABIERTA".
- Form dibangun statis, tidak diisi; potret koin diganti placeholder.

## 8. Animasi

- Saat scroll: huruf headline bertitik dan koin emas assemble/reveal; koin membesar dan bergerak.
- Saat load/scroll: foto bundar melayang/drift di section interlude.
- Saat scroll: pita hari jadwal berubah warna (putih/oranye) saat masuk pandangan.
- Hover pill "Lineup": pill berubah oranye dan membesar.
- Hover pill "Mint your coin": tidak ada perubahan jelas yang tertangkap.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Hover pill "Mint your coin" — tidak ada perubahan jelas | Hover, nav | BELUM TERAMATI (tidak ada perubahan jelas tertangkap) | tidak tercatat |
| 2 | Hover pill "Lineup" — pill berubah oranye dan membesar | Hover, nav | BELUM TERAMATI (dibangun sebagai hover state di build; nilai terminal tetap terminal-only) | tidak tercatat |
| 3 | Scroll/hero: huruf headline bertitik + koin emas assemble/reveal, koin membesar dan bergerak | Scroll, hero | Terverifikasi | load-rise 0,8 detik cubic-bezier(.22,.9,.28,1) + koin pop 0,4 detik / pill pop 0,26 detik cubic-bezier(.16,1.16,.3,1) (stagger 60/120 ms) |
| 4 | Foto bundar melayang/drift di interlude | Load/scroll, interlude foto | Terverifikasi | tidak tercatat |
| 5 | Pita hari jadwal berubah warna (putih/oranye) saat masuk pandangan | Scroll, Schedule | BELUM TERAMATI (nilai terminal tetap terminal-only) | tidak tercatat |

Terdokumentasi: 2 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage: nav pill — hero ("THE BEST IDEAS ARE MADE TO CIRCULATE." + "Chronicle Nine Lab 2026" + "07-12 SEPTEMBER") — interlude foto bundar — Schedule — Packs — Partners/Sponsors — footer (koin emas). Halaman kedua "Mint your coin" (/en/acunar): koin emas + form statis.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Headline dibangun LENGKAP "THE BEST IDEAS ARE MADE TO CIRCULATE."; tampilan reveal "HE ES I EA AR" / "LA E" adalah artefak reveal, bukan teks berbeda, dan tidak direplika sebagai teks.
- Hover pill "Lineup" dibangun sebagai hover state (oranye + membesar) memakai nilai CSS terukur dari inspeksi terminal; §8A baris 2 TETAP BELUM TERAMATI dan durasinya tidak masuk §8A — kontradiksi ini dicatat apa adanya: nilai hover pill ada di CSS situs (font-size 0.34s / background-color + color 0.22s, lihat section INSPEKSI TERMINAL pada prompt final), tetapi status §8A baris 2 tetap BELUM TERAMATI sesuai keputusan drafting.
- Reveal headline + koin di build memakai nilai terukur baris 3 (load-rise 0,8 detik + koin pop 0,4 detik / pill pop 0,26 detik, stagger 60/120 ms).
- Foto bundar melayang memakai durasi stand-in 3s yang diungkap di sini, di laporan-beda, dan di komentar CSS build; §8A tetap "tidak tercatat".
- Pita hari jadwal dibangun dengan warna yang teramati (pita "08.09 Tuesday" oranye, sisanya putih) tanpa animasi perubahan warna; §8A baris 5 tetap BELUM TERAMATI dan nilai terminal 0,45s tidak masuk §8A.
- Dua judul workshop dikutip dengan "…" persis seperti di laporan observasi ("The world cannot be understood…", "Creating small worlds…"); judul lengkapnya tidak terbaca (lihat §12).
- Potret pada koin (halaman Mint your coin dan koin emas footer) diganti placeholder berlabel; foto asli tidak tersedia.
- Form "Mint your coin" dibangun statis dan tidak diisi.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Nama-nama lineup TIDAK tertangkap secara terbaca di screenshot mana pun — tidak dikutip, tidak dikarang.
- Baris benefit kartu pack TIDAK tertangkap secara terbaca di screenshot — tidak dikutip, tidak dikarang.
- Judul lengkap "The world cannot be understood…" dan "Creating small worlds…" tidak terbaca di screenshot; hanya bentuk dengan "…" seperti di laporan yang dikutip.
- Tidak ada banner cookie, pop-up, atau chat widget yang teramati di situs ini.
- Kontradiksi (dicatat apa adanya di kedua sisi, tidak didamaikan):
  - "07-12 SEPTEMBER" (hero) vs "07-12 September 2026" (tampilan lain) vs "07 - 12 SETIEMBRE" (halaman Mint your coin) — ketiganya seperti yang teramati.
  - "HE ES I EA AR" / "LA E" (headline saat reveal) vs "THE BEST IDEAS ARE MADE TO CIRCULATE." (headline lengkap) — yang pertama adalah artefak reveal, bukan teks berbeda.
  - Nilai hover pill Lineup ada di CSS situs (0.34s/0.22s) vs status §8A baris 2 BELUM TERAMATI — keduanya dicatat apa adanya.
  - Nilai perubahan warna pita ada di CSS situs (0,45s ease-out) vs status §8A baris 5 BELUM TERAMATI — keduanya dicatat apa adanya.
- Nilai terminal lain yang tidak masuk §8A (hanya di section INSPEKSI TERMINAL pada prompt final): marquee 40s, nav-drop 0,7s, breathe-gold 26s / breathe-ice 22s, pase-latido 1,35s, pill-logo-loop 6s, arrow-draw 0,16s, loading-dot 1,1s.
## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://chronicleninelab.example — dicek terminal 28 Nov 2026 (~03:30 WIB), homepage HTTP 200, **473.827 byte**, 24 `<script>`, 0 `<img>` di HTML mentah, **877 atribut inline `style`**, 0 blok `<style>` (Next.js).
- CSS: **2 file** — `07txo-wha-b-t.css` **61.432 byte**, `19rhlcx2srev9.css` **457 byte** (hanya `transition-duration:1ms`). Total **61.889 byte**.
- H1: `Chronicle Nine Lab 2026`, class `sr-only` (disembunyikan visual).
- Font: **fontSans = RST Reactor** (semibold 600 + bold 700, woff2, `font-display:swap`); **fontDisplay = Plata** (variable, woff2, `font-display:swap`); fallback Arial; mono `var(--font-mono)`, `var(--font-plata)`, `var(--font-rst-reactor)`.
- Warna token: `--foreground:#1a1302`, `--color-white:#fff`, `--silver:#bcbcbc`, `--gold:#ffb948` (emas), `--copper:#ff661a` (oranye), `--ice:#97ebff`, `--patina:#dd8dff` (ungu, nilai awal `--pase-color`), `--background:var(--silver)`.
- Radius: `.25rem`, `.5rem`, `50%`, `999px`, `var(--radius-lg)`, `var(--radius-4xl)`.
- Ukuran teks: `--text-base:1rem`, `--text-2xl:1.5rem`, `--text-3xl:1.875rem`, `--text-4xl:2.25rem`; hero kicker `min(4.5rem, calc(6.1vw - .207rem))`; hero body 1.5rem/2rem; statement 2rem/3.5rem; nama 2.625rem / `clamp(1.25rem,6.15vw,2rem)`; hari jadwal `--text-day:3.25rem` / `7.5rem` (min 1.375rem/1.5rem); pill `--text-pill:1rem`, hover `--text-pill-hover:1.72975rem` (desktop) / 1rem; credit `.8125rem`; bar 1.25rem/2rem. Latar huruf raksasa `.pase-fondo`: `font-size:30.3vh`, `line-height:.96`.
- Breakpoint: 40rem, 48rem, 53.75em, 64rem, 80rem, 90em, 96rem, 120em; `hover:hover` / `hover:none`; `prefers-reduced-motion:reduce` / `no-preference`.
- Grid: `repeat(12,minmax(0,1fr))`, `repeat(3,minmax(0,1fr))`, `1fr 1fr`, `1fr 22rem`, `2fr 1fr 1fr`, `947fr 493fr`.
- Keyframes: `arrow-draw`, `breathe-gold`, `breathe-ice`, `load-rise`, `loading-dot`, `marquee`, `nav-drop`, `pase-latido`, `pase-moneda-pop`, `pase-moneda-pop-fuera`, `pase-pill-fuera`, `pase-pill-pop`, `pill-logo-loop`, `pulse`, `spin`.
- Nilai animasi terukur: `marquee` **40s linear infinite** (`--marquee-dur`, default 40s; keyframe `to{transform:translate(-50%)}`); `load-rise` **0.8s cubic-bezier(.22,.9,.28,1) backwards** (`.load-rise`, `0%{translate:0 118%}→to{translate:0}`); `nav-drop` **0.7s cubic-bezier(.22,.9,.28,1) backwards** (`.pill`, `0%{translate:0 -250%}`); `pase-moneda-pop` **0.4s cubic-bezier(.16,1.16,.3,1) backwards** (`.pase-moneda-item`, `0%{opacity:0; transform:translateY(.75rem) scale(.55)}→to{opacity:1; transform:none}`); `pase-pill-pop` **0.26s cubic-bezier(.16,1.16,.3,1) backwards** (`.pase-menu-colores .pase-colores`, `0%{opacity:0; transform:scale(.8)}`); `pase-pill-fuera` **0.18s ease-in .16s forwards**; `pase-latido` **1.35s ease-in-out infinite** (`.pase-latido`, opacity 1↔.42); `breathe-gold` **26s ease-in-out infinite** (`.glow-gold`, gradien emas bergerak); `breathe-ice` **22s ease-in-out infinite** (`.glow-ice`); `pill-logo-loop` **6s linear infinite**; `arrow-draw` **0.16s ease-out backwards** (delay `calc(var(--turno) * .26s)`); `loading-dot` **1.1s ease-in-out infinite alternate**; stagger: delay `calc(var(--i,0) * 60ms)`, `calc(var(--i) * .12s)`, `calc(var(--turno) * 1.1s)`.
- Transisi hover pill: `.pill:hover` → `font-size` **0.34s cubic-bezier(.34,1.3,.48,1)**, `background-color` **0.22s**, `color` **0.22s** (`.pill` memakai `transition:font-size .34s cubic-bezier(.34,1.3,.48,1),background-color .22s,color .22s`).
- Transisi warna pita: `.pase-hoja-color{transition:--pase-color .45s ease-out}`; `@property --pase-color{syntax:"<color>"; initial-value:#dd8dff}`.
- Pemetaan §8A (hanya baris 3 yang masuk §8A; nilai baris 2 dan 5 tetap terminal-only):
  - (1) Hover pill "Mint your coin" tanpa perubahan jelas — **tidak tercatat pasti** (aturan hover pill umum ada, tapi observasi mencatat tanpa perubahan jelas untuk pill ini; tidak dipaksakan).
  - (2) Hover pill Lineup berubah oranye + membesar — **font-size 0.34s cubic-bezier(.34,1.3,.48,1); background-color 0.22s; color 0.22s** (`.pill:hover`; membesar = font-size 1rem→1.72975rem via `--text-pill-hover`; oranye = `--copper:#ff661a` / `--sec`). Nilai ini TETAP TERMINAL-ONLY, tidak masuk §8A; §8A baris 2 tetap BELUM TERAMATI.
  - (3) Scroll: huruf headline bertitik + koin emas assemble/reveal, koin membesar dan bergerak — **load-rise 0.8s cubic-bezier(.22,.9,.28,1) backwards**; **pase-moneda-pop 0.4s cubic-bezier(.16,1.16,.3,1) backwards**; **pase-pill-pop 0.26s cubic-bezier(.16,1.16,.3,1) backwards**; stagger `calc(var(--i,0) * 60ms)` dan `calc(var(--i) * .12s)`. Nilai ini MASUK §8A baris 3.
  - (4) Load/scroll: foto bundar melayang/drift — **tidak tercatat untuk drift-nya** (tidak ada keyframe translate/drift khusus foto bundar yang teridentifikasi; kandidat terdekat: `breathe-gold` 26s, `breathe-ice` 22s, `pase-latido` 1.35s, `pill-logo-loop` 6s).
  - (5) Scroll: pita hari jadwal berubah warna (putih/oranye) saat masuk pandangan — **`--pase-color` 0.45s ease-out**; nilai awal `#dd8dff` (patina/ungu); token warna pita: emas `#ffb948`, oranye `#ff661a`, ice `#97ebff`, silver `#bcbcbc`. Nilai ini TETAP TERMINAL-ONLY, tidak masuk §8A; §8A baris 5 tetap BELUM TERAMATI.
- Catatan curl: "Chronicle Nine Lab 2026" 1× di HTML; headline + footer "circulate" 0× di HTML + SEMUA 18 chunk JS (HTTP 200 semua, ~2 MB total) — headline huruf titik-titik adalah tipografi grafis (SVG/gambar), bukan teks HTML.
