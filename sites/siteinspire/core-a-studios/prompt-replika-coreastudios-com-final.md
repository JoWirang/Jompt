# Spesifikasi Replika 1:1 — Monolith Atelier Digital

- **URL:** https://monolithatelierdigital.example (redirect ke https://monolithatelierdigital.example)
- **JENIS SITUS:** Studio produksi video / VFX (portofolio studio)
- **Tanggal observasi:** 29 Nov 2026 ~13:51 Makkah (tugas browser 13:26–13:51, cloud Env 1; homepage dimuat 2×, scroll penuh — scroll vertikal menggerakkan carousel horizontal — hover 2×, halaman kedua Info dibuka, reload akhir 1×)
- **Sumber:** laporan inspeksi batch-134-dps-siteinspire (laporan-inspeksi-batch-134-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan di luar section INSPEKSI TERMINAL (described, no hex published).

## 1. Ringkasan

- Nama situs: Monolith Atelier Digital
- URL: https://monolithatelierdigital.example (redirect ke https://monolithatelierdigital.example)
- Jenis situs: studio produksi video full-service berbasis di Seoul, Korea Selatan — portofolio proyek VFX / produksi / post-production.
- Tanggal observasi: 29 Nov 2026
- Struktur halaman: header ("Monolith Atelier Digital" kiri; ikon list/grid tengah; pill "Info" kanan) — menu vertikal kiri ("CA", "VFX", "Updates", "Work", "Team", "Directors") — carousel horizontal kartu proyek (tiap kartu: judul, klien, tahun) — bottom bar persisten ("Kr" "En" kiri; jam Korea dengan titik pink/merah kanan). Tidak ada footer konvensional yang terlihat di screenshot.
- Halaman kedua: Info — mula-mula overlay, lalu URL sendiri https://monolithatelierdigital.example setelah reload.

## 2. Struktur

- Banyak halaman (homepage + halaman Info).
- Halaman utama: homepage (https://monolithatelierdigital.example)
- Halaman kedua: Info (https://monolithatelierdigital.example) — dibuka sebagai overlay lalu URL sendiri setelah reload; dibangun sebagai view.
- Urutan homepage (atas ke bawah): header — menu vertikal kiri — carousel horizontal kartu proyek — bottom bar persisten dengan jam Korea.
- Tidak ada footer konvensional (lihat §11).

## 3. Warna & Tipografi

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar homepage: hitam.
- Teks: putih.
- Stills proyek: warna fotografis yang diredam.
- Panel Info: gradasi pelangi (pink, ungu, biru, hijau, kuning).
- Titik di samping jam Korea: pink/merah.
- Tipografi: judul tebal, kapital, sans-serif yang padat; label kecil sans-serif polos.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 4. Header

- Kiri: "Monolith Atelier Digital".
- Tengah: ikon tampilan list / grid.
- Kanan: pill "Info".
- Hover Grid: tombol mendapat highlight abu-abu — instant swap, tanpa gerak (§8A r3 BELUM).
- Hover Info: tidak ada perubahan terlihat (§8A r4 BELUM).

## 5. Hero

- Tidak ada hero terpisah — halaman langsung menampilkan carousel horizontal kartu proyek yang digerakkan oleh scroll vertikal.
- Kartu proyek bergeser dan membesar mengikuti posisi scroll — continuous scroll-position-determined, reversible (§8A r2 BELUM — parent DEMOTE T→BELUM; preseden 710 r5 / 712 r10 / 847 r2).
- Replika membangun carousel sebagai strip horizontal kartu proyek (panel statis, bisa di-scroll horizontal); geser scroll-driven TIDAK dianimasikan (lihat §11).

## 6. Section demi section

### 6.1 Menu vertikal kiri

- Teks verbatim: "CA" (logo), "VFX", "Updates", "Work", "Team", "Directors".

### 6.2 Carousel kartu proyek

- Tiap kartu: judul proyek, klien, tahun. Stills proyek tampak sangat blur di screenshot — replika memakai placeholder berlabel "[GAMBAR]" (lihat §11).
- Kartu verbatim (judul, klien, tahun):
  - "CRUSH “SEESAW” (FEAT. IU) MV" "P NATION" "2026"
  - "DON’T MIND MY CLAWS" "Genspark" "2026"
  - "JANGIN" "2026"
  - "MADE FOR THIS MOMENT" "Riot Games" "2026"
  - "MOOSE KNUCKLES" "2026"
  - "TENZ SIGNATURE EDITION" "Pulsar" "2025"
  - "GOLDWIN" "SOON Global Production - Production Service" "2026"
  - "YUKI CHIBA – SHINPAI MUYOU" "Riot Games" "2025"
  - "LG HOME" "LG Electronics" "2024"
  - "LG HOME" "LG Electronics" "2025" (kartu kedua dengan judul yang sama, tahun berbeda — verbatim keduanya, lihat §11)
  - "THE FINAL CLIMB" "Riot Games" "2026"
  - "EARN EVERYTHING" "Riot Games" "2026"
  - "FIGHT FOR GLORY" "Riot Games" "2026"
  - "BITE MARKS" "Riot Games" "2025"
  - "SKIN BY SHERIN" "Girl in Blue" "Fight Gravity - Production Service" "2026"
  - "GIORGIO ARMANI CROSSROADS" "Giorgio Armani" "2022"
  - "THE YEAR THAT WAS…" "Riot Games" "2024"
  - "THE OUTLAW" "Riot Games" "2024"
  - "THE CROWN, THE GLORY" "Riot Games" "2025"

### 6.3 Bottom bar (persisten)

- Kiri: "Kr" "En".
- Kanan: jam Korea dengan titik pink/merah — "KR 07:35:13 PM" (load pertama) / "KR 07:36:19 PM" (load kedua).
- Jam adalah jam JS hidup yang maju tiap detik (§8A r1 Terverifikasi — FILL terminal: tick 1 detik / 1000 ms, kode `1e3`).
- Replika membangun jam JS ASLI yang tick tiap 1 detik di bottom bar.

## 7. Teks Verbatim

Semua teks yang dikutip di §4–§6 adalah verbatim dari screenshot. Teks halaman Info (halaman kedua) dikutip lengkap di §9.

- "Monolith Atelier Digital", "Info", "Work", "VFX", "Updates", "Team", "Directors", "Kr", "En", "KR 07:35:13 PM" / "KR 07:36:19 PM".
- Kartu proyek: "CRUSH “SEESAW” (FEAT. IU) MV" "P NATION" "2026"; "DON’T MIND MY CLAWS" "Genspark" "2026"; "JANGIN" "2026"; "MADE FOR THIS MOMENT" "Riot Games" "2026"; "MOOSE KNUCKLES" "2026"; "TENZ SIGNATURE EDITION" "Pulsar" "2025"; "GOLDWIN" "SOON Global Production - Production Service" "2026"; "YUKI CHIBA – SHINPAI MUYOU" "Riot Games" "2025"; "LG HOME" "LG Electronics" "2024" (dan kartu "LG HOME" kedua bertahun 2025); "THE FINAL CLIMB" "Riot Games" "2026"; "EARN EVERYTHING" "Riot Games" "2026"; "FIGHT FOR GLORY" "Riot Games" "2026"; "BITE MARKS" "Riot Games" "2025"; "SKIN BY SHERIN" "Girl in Blue" "Fight Gravity - Production Service" "2026"; "GIORGIO ARMANI CROSSROADS" "Giorgio Armani" "2022"; "THE YEAR THAT WAS…" "Riot Games" "2024"; "THE OUTLAW" "Riot Games" "2024"; "THE CROWN, THE GLORY" "Riot Games" "2025".

## 8. Animasi & Interaksi

- Jam Korea di bottom bar: teks maju tiap detik (07:35:13 → 07:36:19) — jam JS hidup (§8A r1 Terverifikasi, FILL: tick 1 detik / 1000 ms).
- Carousel scroll-driven: kartu bergeser/membesar mengikuti posisi scroll — continuous scroll-position-determined (§8A r2 BELUM — parent DEMOTE T→BELUM).
- Hover Grid: highlight abu-abu — instant swap (§8A r3 BELUM).
- Hover Info: tidak ada perubahan (§8A r4 BELUM).
- Setelah reload akhir, halaman Info me-render sangat blur/pudar di screenshot, teks hanya samar terbaca — transition state, tanpa gerak terukur (§8A r5 BELUM).

### 8A. Tabel per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Otomatis (timer) | Jam Korea di bottom bar | Teks jam maju tiap detik (07:35:13 → 07:36:19) — jam JS hidup | Terverifikasi | 1 detik | FILL TERPETAKAN dari terminal: `window.setInterval(..., 1e3)` pada elemen `[data-live-time]` — 1e3 = 1000 ms = 1 detik. Build jam JS asli tick 1 detik. |
| 2 | Scroll vertikal | Kartu carousel proyek | Kartu bergeser dan membesar mengikuti posisi scroll | BELUM | tidak tercatat | Parent DEMOTE T→BELUM: gerak ditentukan posisi scroll (continuous, reversible), bukan animasi berdurasi; preseden 710 r5 / 712 r10 / 847 r2. Tidak ada interval/durasi yang cocok di terminal. |
| 3 | Hover | Tombol Grid view | Tombol mendapat highlight abu-abu | BELUM | tidak tercatat | Instant swap, tanpa gerak. |
| 4 | Hover | Pill Info | Tidak ada perubahan terlihat | BELUM | tidak tercatat | Tidak ada perubahan terlihat. |
| 5 | Reload halaman | Halaman Info | Halaman me-render sangat blur/pudar, teks hanya samar terbaca | BELUM | tidak tercatat | Transition state, tanpa gerak terukur. Animasi `drift` 18s pada `.gradient-blob:after` (panel gradasi Info) hanya terminal-only — elemen itu tidak teramati sebagai gerak di screenshot; jangan masuk §8A. |

Terdokumentasi: 1 gerakan Terverifikasi. Belum teramati: 4 gerakan/elemen.

## 9. Halaman Kedua

- Info — mula-mula overlay, lalu URL sendiri https://monolithatelierdigital.example setelah reload; dibangun sebagai view.
- Teks verbatim halaman Info:
  - "Close"
  - "Services"
  - "Full Scale Production" — "Monolith Atelier Digital offers a roster of Directors and DOPs, backed by a fully stocked equipment warehouse with top-tier cinema and lighting gear for productions of any scale."
  - "Post Production" — "We provide in-house post-production with experienced editors across all formats. For CGI and VFX, our sister company SYLAS brings high-end capabilities to the table."
  - "Creative Direction" — "Beyond production, we frequently lead the creative direction of our projects—helping shape campaign ideas that align with your goals and budget, then bringing them to life from start to finish"
  - "Production Services" — "Our bilingual in-house line producers can support every aspect of your shoot—from sourcing locations and securing permits to assembling crews and renting equipment."
  - "Contact" — "hello@monolithatelierdigital.example" — "47, Tojeong-ro 11-gil, Mapo-gu, Seoul, 04075"
  - "Let's work together" — "We are an English speaking full service video production studio based in Seoul, South Korea that handles projects all over Asia. We handle production fixing, full scale productions and post production. We have worked with brands from all over the world to tell their story in Korean, and Korean brands to tell their story to the world."
  - "2013 - 2026 Monolith Atelier Digital" "Instagram →" "LinkedIn →"
- Panel Info memakai gradasi pelangi (pink, ungu, biru, hijau, kuning).
- Setelah reload akhir halaman Info tertangkap dalam keadaan blur/pudar (§8A r5 BELUM) — replika menampilkan Info dalam keadaan tajam; keadaan blur dicatat di sini, bukan dibangun.

## 10. Responsif

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.

## 11. Perbedaan & Catatan

- Carousel horizontal digerakkan scroll vertikal — replika membangunnya sebagai strip horizontal kartu proyek (panel statis, bisa di-scroll horizontal); geser scroll-driven TIDAK dianimasikan (§8A r2 BELUM — parent demote; gerak ditentukan posisi scroll, bukan durasi).
- Info = overlay lalu URL sendiri /info — replika membangun Info sebagai view yang dibuka dari pill "Info" dan ditutup dengan "Close".
- "LG HOME" muncul DUA kali (kartu 2024 dan kartu 2025) — verbatim keduanya; ini bukan duplikasi kesalahan drafter, melainkan dua kartu berbeda di situs asli.
- Tidak ada footer konvensional — tidak ada footer yang terlihat di screenshot; replika tidak membangun footer karangan.
- Bottom bar jam Korea = jam JS asli yang tick tiap 1 detik (§8A r1 Terverifikasi, FILL 1 detik / 1000 ms dari terminal) — bukan teks statis.
- Stills proyek blur di screenshot — replika memakai placeholder berlabel "[GAMBAR]" untuk tiap still; bukan gambar asli.
- Halaman Info tertangkap blur/pudar setelah reload akhir (§8A r5 BELUM) — replika menampilkan Info tajam; keadaan blur dicatat di §8A/§9, bukan dibangun sebagai efek.
- Nilai terminal untuk baris BELUM (transisi .4s/.45s/.85s, `drift` 18s pada gradient-blob Info, `pulse` 3s, dan lain-lain) TIDAK mengisi §8A dan TIDAK dipakai sebagai durasi animasi di replika — nilai lengkapnya hanya ada di section INSPEKSI TERMINAL.
- Tidak ada kontradiksi isi lain yang tercatat di situs ini.

## 12. Cookie & Data

- Tidak ada banner, strip, modal, atau dialog cookie/persetujuan yang terlihat di screenshot mana pun di situs ini; tidak ada kontrol cookie yang diklik.
- Tidak ada login yang dilakukan dan tidak ada form yang diisi.
- Cek silang curl parent (29 Nov 2026): HTTP 200, 81.813 byte — situs hidup. Tidak ada teks tambahan yang diambil dari data halaman (page data) sebagai copy teramati; semua teks di atas berasal dari screenshot.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://monolithatelierdigital.example — dicek terminal 29 Nov 2026 ~14:00 Makkah, homepage HTTP 200, 81.813 byte (81.767 karakter). Final URL https://monolithatelierdigital.example (redirect dari monolithatelierdigital.example).
- CSS dibedah: 11 file, total 81.828 karakter: `/_astro/SiteLayout.BrmSNgcF.css` — 69.123 byte (HTTP 200); 10 blok `<style>` inline — 3.990 + 796 + 2.461 + 776 + 768 + 792 + 776 + 788 + 784 + 776 karakter.
- JS: chunk `/_astro/SiteLayout.astro_astro_type_script_index_0_lang.D7YWOdJZ.js` (269.632 byte, HTTP 200) — dicek untuk interval jam Korea. 2 chunk JS lain + 1 script eksternal (withcabin) tidak dibedah (bukan sumber durasi).
- H1: tidak ada tag `<h1>` di homepage.
- Jam Korea (JS, chunk SiteLayout): elemen `<div class="live-time uppercase" data-live-time …>` di-update oleh `window.setInterval(()=>{let e=document.querySelector('[data-live-time]');e&&Nv(e)},1e3)` — **1e3 = 1000 ms = 1 detik** (nilai ditulis apa adanya sebagai `1e3` di kode). Tick jam tiap 1 detik, terkonfirmasi dari kode.
- Durasi/easing (CSS): `transition-duration` eksplisit: 0.4s (4×), 0.45s (4×). Transisi umum: `box-shadow .3s` (7×), `all .2s` (3×), `width .2s` (3×), `opacity .4s` (3×), `opacity .6s` (2×), `transform .4s` (2×), `transform .4s ease-in-out`, `transform .85s cubic-bezier(.65,0,.35,1), opacity .85s cubic-bezier(.65,0,.35,1)` (1×), `height .35s cubic-bezier(.4,0,.2,1), width .35s cubic-bezier(.4,0,.2,1)` (1×), `opacity .4s ease-in-out, transform .4s ease-in-out` (1×), `background-color .4s, color .4s` (1×), `transform .25s` (1×). Easing: linear (16×), cubic-bezier(0.25,0.1,0.25,1) (8×), ease-in-out (5×), cubic-bezier(.4,0,.2,1) (2×), cubic-bezier(.65,0,.35,1) (2×).
- Keyframes (14): `drift` — `.gradient-blob:after { animation: 18s ease-in-out infinite alternate drift }` (translate −3%,−2% scale(1) → translate 3%,2% scale(1.12)); `pulse` — `3s infinite pulse`; `plyr-progress` — `1s linear infinite`; `plyr-fade-in` (.3s), `plyr-popup` (.2s); Astro view-transition `astroFadeIn/astroFadeOut/astroSlideFromRight/astroSlideFromLeft/astroSlideToRight/astroSlideToLeft`, `page-fade-in/page-fade-out` (durasi tidak tertulis di CSS — dari Astro default, tidak tercatat).
- Font: Lausanne Regular (5×), RecordDisc-Black (5×), RecordDisc-Regular (3×), Lausanne Italic (2×), RecordDisc-BlackItalic (2×), RecordDisc-Italic (2×), Noto Sans KR (2×). File woff2 (7): `twklausannepan-400`, `twklausannepan-400italic`, `RecordDisc-Black`, `RecordDisc-BlackItalic`, `RecordDisc-Italic`, `RecordDisc-Regular`, `NotoSansKR-VF` — semua di `/_astro/`.
- Warna: hex terbanyak: #0000 (64×), #fff (29×), #23282f26/#23282f33 (18×), #00b2ff (17×), #f3f1e2 (17×), #161515 (11×), #4a5464 (6×), #728197 (4×). Token Plyr: `--plyr-color-main: #f3f1e2`, `--plyr-video-control-color: #f3f1e2`, `--loading-overlay-tint: #16151533`.
- Breakpoint @media: tidak ada breakpoint @media di CSS yang dibedah (0) — layout memakai grid + ukuran tetap; catatan: ini hasil bedah CSS homepage saja.
- Border-radius: 2.5px (6×), 100% (5×), 100px (4×), 4px (3×), 8px (3×), 26px (1×), 50% (1×).
- Font-size: 24px (10×), 13px (8×), 16px (6×), 32px (4×), 48px (3×), 64px (1×), 15px/18px/21px (2× masing-masing).
- Layout: grid `repeat(12,1fr)` (1×), `repeat(6,1fr)` (1×), `repeat(4,1fr)` (1×); max-width: 120px (1×), 90px (1×), selebihnya none/100%.
- Pemetaan ke §8A:
  - r1 (jam Korea = Terverifikasi): **TERPETAKAN — tick 1 detik (1000 ms).** Sumber: chunk JS SiteLayout, `window.setInterval(..., 1e3)` pada elemen `[data-live-time]`. Nilai `1e3` ditulis apa adanya = 1000 ms = 1 detik. Cocok dengan observasi (07:35:13 → 07:36:19, maju tiap detik).
  - r2 (carousel scroll-driven = BELUM, demote parent): tidak dipetakan. Gerak carousel ditentukan posisi scroll, bukan durasi waktu; tidak ada interval/durasi yang cocok.
  - r3 (hover Grid = BELUM): tidak dipetakan.
  - r4 (hover Info = BELUM): tidak dipetakan.
  - r5 (Info blur setelah reload = BELUM): tidak dipetakan. Animasi `drift` 18s ease-in-out infinite alternate ada di `.gradient-blob:after` (panel gradasi Info) — elemen ini TIDAK teramati sebagai gerak di screenshot (yang teramati hanya state blur/fade) — **terminal-only**, jangan masuk §8A.
  - **Fill TERPETAKAN: 1 — 867 r1: tick jam 1 detik (1000 ms, kode `1e3`).**
