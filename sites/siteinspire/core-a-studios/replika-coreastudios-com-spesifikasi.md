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
