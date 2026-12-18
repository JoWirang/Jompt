# Spesifikasi Replika 1:1 — Kestrel Studio Systems — https://kestrelstudiosystems.example

Gabungan No. 881 (DPS batch 137, SiteInspire; DPS #681). Diobservasi live 29 Nov 2026 ~14:32 Makkah, browser cloud Env 1, desktop, homepage dimuat 2×, scroll atas-bawah, hover 2×, halaman kedua Regesto. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada tombol cookie yang diklik. FULL. Tidak ada banner cookie yang terlihat. §8A: 1/2 Terverifikasi.

## 1. Ringkasan

- Nama situs: Kestrel Studio Systems
- URL: https://kestrelstudiosystems.example
- Jenis: Studio arsitektur (Italia) — portofolio proyek tempat kerja, riset, dan produksi.
- Bahasa: Italia.
- Page title homepage: tidak tercatat di laporan.
- Homepage pada dasarnya satu foto hero + strip intro; scroll memperbesar foto, bukan menampilkan section/footer lain.
- Load pertama gambar hero masih loading saat ditangkap (lihat §11).
- Tidak ada login gate atau age gate; tidak ada modal cookie yang terlihat.

## 2. Struktur

- Header tetap kuning-hijau pucat: "Kestrel Studio Systems", "Selezione lavori", "Regesto", "+".
- Strip intro putih di bawah header.
- Satu foto dusk fullscreen gedung kantor (foto hero).
- Slide homepage menampilkan slide 1 "Uffici tecnici Boffi" dengan angka 1–4.
- Halaman kedua Regesto (internal): filter + tabel proyek.
- Footer Regesto: "Kestrel Studio Systems ©2025", "P. IVA 02619050136", "hello@kestrelstudiosystems.example", "+39 031 608216", "VIA MILANO, 11 22045 LAMBRUGO (CO)", "PRIVACY POLICY", "WEBSITE ATTO".
- Urutan halaman: header — strip intro — foto hero (slide 1).

## 3. Warna & Tipografi

- Header kuning-hijau pucat, strip intro putih, teks hitam, foto dusk biru-abu.
- Tipografi: sans-serif polos kapital kecil di header, teks body polos kecil.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal HANYA ada di section INSPEKSI TERMINAL di akhir file ini dan di prompt final.
- Tidak ada nama font yang dicatat di observasi browser; nama font terukur dari inspeksi terminal HANYA ada di section INSPEKSI TERMINAL di akhir file ini dan di prompt final.

## 4. Header

- Header tetap kuning-hijau pucat.
- Kiri: "Kestrel Studio Systems".
- Navigasi: "Selezione lavori", "Regesto".
- Kanan: "+".
- Hover "Selezione lavori" (ronde 1): tidak ada perubahan terlihat di screenshot, tanpa underline atau menu.
- Hover "Regesto" (ronde 2): tidak ada perubahan terlihat.

## 5. Hero

- Satu foto dusk fullscreen gedung kantor.
- Strip intro putih: "Dal 1980 lo Kestrel Studio Systems progetta con la massima attenzione i luoghi del lavoro, della ricerca e della produzione."
- Slide 1: "Uffici tecnici Boffi" dengan angka "1", "2", "3", "4".
- Tidak ada pergantian slide teramati — dibangun slide 1 + §11.
- Foto hero = dibangun dengan slow zoom (Ken Burns) + §11 (durasi tidak tercatat; stand-in 10 detik/siklus, lihat §11).
- Scroll memperbesar foto, bukan menampilkan section/footer lain (lihat §11).

## 6. Section demi section

- Strip intro (putih): "Dal 1980 lo Kestrel Studio Systems progetta con la massima attenzione i luoghi del lavoro, della ricerca e della produzione."
- Foto hero (fullscreen): gedung kantor saat dusk, foto biru-abu.
- Slide 1: "Uffici tecnici Boffi", angka "1", "2", "3", "4".
- Tidak ada section homepage lain atau footer homepage yang tertangkap — scroll hanya memperbesar foto.

## 7. Teks Verbatim

- Header: "Kestrel Studio Systems", "Selezione lavori", "Regesto", "+".
- Strip intro: "Dal 1980 lo Kestrel Studio Systems progetta con la massima attenzione i luoghi del lavoro, della ricerca e della produzione."
- Slide 1: "Uffici tecnici Boffi", "1", "2", "3", "4".
- Regesto — filter: "ALL", "TIPOLOGIA", "TUTTE LE TIPOLOGIE", "ANNO", "TUTTI GLI ANNI", "LUOGO", "TUTTI I LUOGHI", "STATO", "TUTTI GLI STATI".
- Regesto — heading tabel: "PROGETTO", "COMMITTENTE", "LUOGO", "ANNO", "TIPOLOGIA", "STATO".
- Regesto — baris yang terlihat: "2026 — Uffici direzionali a uso strumentale", "Boffi S.p.A.", "Lentate sul Seveso (MB)", "Terziario", "In corso"; "2026 — Nuova sede produttiva", "Industria", "In corso"; "2026 — Nuova abitazione monofamiliare", "Privato", "Arosio (CO)", "Residenza", "In corso"; "2026 — Uffici tecnici", "Terziario", "Completato"; "1981 — Nuova casa unifamiliare", "Privato", "Lambrugo (CO)", "Residenza", "Completato".
- Footer Regesto: "Kestrel Studio Systems ©2025", "P. IVA 02619050136", "hello@kestrelstudiosystems.example", "+39 031 608216", "VIA MILANO, 11 22045 LAMBRUGO (CO)", "PRIVACY POLICY", "WEBSITE ATTO".

## 8. Animasi & Interaksi

- Hover "Selezione lavori": tidak ada perubahan terlihat.
- Hover "Regesto": tidak ada perubahan terlihat.
- Foto hero: slow zoom/reframing teramati (framing lebih lebar setelah hover "Regesto" dibanding sebelumnya, tanpa scroll di antaranya).
- Scroll: foto membesar saat halaman di-scroll.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Waktu, dan juga scroll | Foto hero | Slow zoom/reframing — foto membesar dan reframe | Terverifikasi | tidak tercatat | Framing lebih lebar setelah hover "Regesto" dibanding sebelumnya, tanpa scroll di antaranya — slow zoom tertangkap dua state pada posisi scroll yang sama; TIDAK ADA FILL terminal (tidak ada scale/keyframes zoom/timer di CSS/JS — tidak ada pemetaan) |
| 2 | Scroll | Foto hero | Zoom foto saat halaman di-scroll | BELUM | tidak tercatat | Gerak hanya ditentukan posisi scroll; TIDAK ADA FILL terminal (tidak ada transform/scroll-linked animation di CSS/JS) |

Terverifikasi: 1/2. BELUM: 1.

## 9. Halaman Kedua

- "Regesto" (https://kestrelstudiosystems.example) adalah halaman internal.
- Dibangun sebagai view dalam file yang sama (klik "Regesto" menampilkan view tabel proyek).
- Isi view Regesto: filter "ALL", "TIPOLOGIA", "TUTTE LE TIPOLOGIE", "ANNO", "TUTTI GLI ANNI", "LUOGO", "TUTTI I LUOGHI", "STATO", "TUTTI GLI STATI"; heading tabel "PROGETTO", "COMMITTENTE", "LUOGO", "ANNO", "TIPOLOGIA", "STATO"; baris-baris seperti di §7; footer Regesto seperti di §7.
- Sel pada baris yang tidak tertangkap di laporan (mis. COMMITTENTE dan LUOGO pada baris "2026 — Nuova sede produttiva" dan "2026 — Uffici tecnici") dibiarkan kosong di build — tidak dilengkapi (lihat §11).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Perbedaan & Catatan

- Homepage pada dasarnya satu foto hero + strip intro; scroll memperbesar foto, bukan menampilkan section/footer lain — build mengikuti itu (tidak ada section/footer homepage tambahan).
- Foto hero = dibangun dengan slow zoom (Ken Burns). STAND-IN: build butuh angka waktu untuk zoom — dipakai stand-in zoom lambat 10 detik/siklus. Nilai "10 detik/siklus" dinyatakan di sini, di §11 prompt final, dan di laporan-beda; §8A r1 tetap "tidak tercatat" (tidak ada pemetaan terminal).
- Slide homepage menampilkan slide 1 "Uffici tecnici Boffi" dengan angka 1–4; tidak ada pergantian slide teramati — build menampilkan slide 1 saja; angka 2–4 tidak mengganti slide.
- Halaman kedua Regesto (internal) → dibangun sebagai view (tabel proyek) dalam file yang sama.
- Load pertama gambar hero masih loading saat ditangkap — build menampilkan placeholder berlabel, bukan foto asli.
- Sel tabel Regesto yang tidak tertangkap di laporan dibiarkan kosong — tidak dilengkapi.
- Tidak ada kontradiksi yang tercatat.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Cookie & Data

- Tidak ada banner cookie atau teks cookie terlihat di homepage; footer Regesto hanya menampilkan link "PRIVACY POLICY".
- Tidak ada banner cookie yang direplika di build.
- Teks di spesifikasi ini HANYA dari screenshot observasi browser; tidak ada teks dari page data / text view yang dikutip sebagai copy teramati.
- Tidak ada data pribadi yang dikumpulkan.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Diukur 29 Nov 2026 ~14:37 Makkah (curl + bedah CSS/JS). Homepage HTTP 200, 40.801 byte. H1: `<h1 class="header-title">Kestrel Studio Systems</h1>`. Tidak ada inline `style=""` di homepage. File diinspeksi: `main.css` (21.463 B, 200), `templates/home.css` (3.334 B, 200), `site.js` (2.729 B), `templates/home.js` (2.339 B).

### Warna token (`:root`)

- `--background: #FEFDFC`, `--text: #000000`, `--accent: #F2FF90`, `--accent-about: #F2FF90`.

### Font

- `Suisse, sans-serif` — `@font-face` "Suisse": `SuisseIntl-Semibold.woff2` (weight 600), `SuisseIntl-Bold.woff2` (weight 700), `font-display: swap`.
- Ukuran: `--font-size: 16px`, `--font-height: 20px`, `--font: 600 16px/20px`, `--font-bold: 700 16px/20px`, `--font-small: 600 10px/12px`, `--font-small-bold: 700 10px/12px`.

### Grid / layout / breakpoint / radius

- `--grid-template-columns: repeat(8,1fr)` → `repeat(12,1fr)` di `(width > 700px)`; `--gap: 0.25rem`; `--padding-side: 1rem` → `1.25rem` di `(width > 700px)`.
- `.home` grid 12 kolom, `grid-template-rows: auto auto 1fr` (≤800px) / `auto 1fr` (>800px).
- Breakpoint: 700 / 800 / 850 / 1100 / 1200px, plus `@media (hover:hover)`.
- Radius: tidak ada (`border-radius` 0 kemunculan).

### Transisi / keyframes / slider

- Transisi global (reset `*` di main.css): `transition-delay: 0ms`, `transition-duration: 150ms`, `transition-property: none`, `transition-timing-function: ease-out`.
- Keyframes: hanya `marquee` di home.css — `animation: marquee 45s linear infinite` pada `.about div`, hanya `@media (width <= 800px)` (mobile); `from { transform: translateX(0) } to { transform: translateX(-100%) }`.
- Slider: `.slide { position: absolute; inset: 0; transition-property: opacity; }`, `.slide:not(.slide-active) { opacity: 0; pointer-events: none; }` — tidak ada `transition-duration` sendiri di home.css, jadi durasi efektifnya mengikuti reset global: opacity 150ms ease-out.
- `.slide-image { height: 100%; object-fit: cover; object-position: center; pointer-events: none; }`.
- Tidak ada `scale(` di main.css maupun home.css (0 kemunculan), tidak ada keyframes zoom, tidak ada `object-position` beranimasi.

### JS

- `home.js` — slider hanya klik nomor / tombol prev-next / swipe Hammer (`swipeleft`/`swiperight`); tidak ada `setInterval`/`setTimeout`, tidak ada autoplay, tidak ada scroll listener.
- `site.js` — toggle About/mobile, filter proyek, custom cursor mengikuti `mousemove`; juga tidak ada scroll listener, tidak ada timer.

### Pemetaan §8A

- r1 — Foto hero, slow zoom/reframing (Terverifikasi, durasi tidak tercatat) → TIDAK ADA PEMETAAN. Tidak ada durasi transisi/animasi zoom di CSS/JS. Tidak ada `scale()`, tidak ada keyframes zoom, tidak ada timer yang menggerakkan foto, dan tidak ada scroll handler yang mengubah transform gambar.
- r2 — Zoom foto terkait scroll (BELUM) → TIDAK ADA PEMETAAN. Tidak ada transform/scroll-linked animation di CSS/JS; scroll hanya menggerakkan halaman (`#home { overflow-y: scroll; }`).
- Kandidat (bukan baris §8A, jangan jadi fill): crossfade antar slide — opacity `150ms` ease-out (durasi dari reset global + `transition-property: opacity` di `.slide`) — ini pergantian slide, bukan zoom; laporan menyebut tidak ada pergantian slide teramati. Marquee intro `45s linear infinite` (mobile ≤800px saja) — bukan baris §8A.
- **Fill TERPETAKAN: tidak ada.**
