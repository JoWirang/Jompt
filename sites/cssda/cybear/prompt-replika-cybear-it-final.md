# Spesifikasi Replika 1:1 — Ridgeline Collective World — https://ridgelinecollective.example

Gabungan No. 631 (DPS batch 87, CSSDA; DPS #431). Diobservasi live 28 Nov 2026, browser cloud Environment 1, desktop, homepage dimuat 2×, scroll penuh 4× (naik-turun), hover 2×, halaman kedua "Enter the world →" (view internal, URL tetap). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Cookie strip kecil terlihat di tengah halaman, tidak ada tombolnya yang diklik.

## 1. Identitas

- Nama situs: Ridgeline Collective
- URL: https://ridgelinecollective.example
- Jenis: satu view layar penuh + view meadow 3D internal (URL tetap), satu halaman.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; cookie strip kecil terlihat di tengah halaman.

## 2. Struktur

- Satu view layar penuh saja — scroll tidak membuka section apa pun.
- Kanan atas: "Italiano".
- Tengah: beruang kartun besar, dengan "Ridgeline Collective" tertulis di layar kecil di perutnya.
- Di bawah beruang: heading, tombol, dan catatan suara.
- Klik "Enter the world →" mengganti view ke meadow 3D yang lebar (URL tetap).
- Urutan halaman: "Italiano" — beruang — heading — tombol "Enter the world →" — "Best with the sound on"; view kedua: meadow 3D dengan beruang kecil di tengah.

## 3. Warna

- Adegan meadow 3D hijau pucat dan krem.
- Beruang kartun besar berwarna cokelat di tengah.
- Huruf bulat gelap di atas latar pucat.
- Tombol pill gelap.
- Hover tombol memunculkan outline oranye hangat di sekeliling tombol gelap.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Heading "The world of Ridgeline Collective is ready!" memakai huruf bulat gelap besar.
- "Ridgeline Collective" kecil tertulis di layar di perut beruang.
- "Italiano" kecil di kanan atas.
- "Best with the sound on" kecil di bawah tombol.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu view penuh mengisi seluruh viewport; scroll 4× naik-turun tidak mengubah apa-apa.
- Beruang di tengah, heading dan tombol di bawahnya.
- View kedua (meadow): pemandangan lebar dengan jalan setapak, pepohonan, pagar, air terjun, sungai dan jembatan, roket di kiri, dan beruang kecil di tengah.

## 6. Komponen

- Kanan atas: "Italiano".
- Tengah: beruang kartun besar cokelat; layar kecil di perutnya bertuliskan "Ridgeline Collective".
- Heading: "The world of Ridgeline Collective is ready!"
- Tombol pill gelap: "Enter the world →".
- Di bawah tombol: "Best with the sound on".
- View kedua: meadow 3D — jalan setapak, pepohonan, pagar, air terjun, sungai dan jembatan, roket di kiri, beruang kecil di tengah; satu-satunya teks yang terbaca "Ridgeline Collective" kecil di perut beruang; papan penunjuk (signpost) di adegan itu tidak terbaca.
- Cookie strip: kotak kecil di tengah halaman (lihat §12).

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Kanan atas: "Italiano"
- Perut beruang: "Ridgeline Collective"
- Heading: "The world of Ridgeline Collective is ready!"
- Tombol: "Enter the world →"
- Di bawah tombol: "Best with the sound on"
- View kedua: "Ridgeline Collective" (kecil, di perut beruang)

## 8. Animasi

- Tidak ada animasi yang terukur di layar; durasi "tidak tercatat".
- Hover 1 — "Enter the world →": outline oranye hangat muncul di sekeliling tombol gelap (perubahan warna, tanpa gerak).
- Hover 2 — "Italiano": tidak ada perubahan warna atau bentuk yang terlihat di screenshot, hanya kursor berubah jadi pointer.
- Klik "Enter the world →": view berganti ke meadow 3D; tukar view instan, transisi tidak teramati.
- Scroll: tidak ada efek — 4× scroll penuh naik-turun membiarkan view yang sama tidak berubah.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Efek | Status | Durasi | Catatan |
|-----|--------|--------|------|--------|--------|---------|
| 1 | Hover | Tombol "Enter the world →" | Outline oranye muncul di sekeliling tombol | BELUM | tidak tercatat | Perubahan warna, tanpa gerak |
| 2 | Hover | "Italiano" | Tanpa perubahan | BELUM | tidak tercatat | Hanya kursor berubah jadi pointer |
| 3 | Klik | Tombol "Enter the world →" | Ganti view ke meadow 3D (URL tetap) | BELUM | tidak tercatat | Tukar view instan, transisi tidak teramati |
| 4 | Scroll | Seluruh halaman | Tidak ada efek | BELUM | tidak tercatat | Satu view penuh, 4× scroll tidak berubah |

Terverifikasi: 0 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- "Enter the world →" diklik sebagai halaman kedua. URL tidak berubah — tetap https://ridgelinecollective.example — tetapi view berubah ke meadow 3D yang lebar: jalan setapak, pepohonan, pagar, air terjun, sungai dan jembatan, roket di kiri, dan beruang kecil di tengah.
- Satu-satunya teks yang terbaca di view itu adalah "Ridgeline Collective" kecil di perut beruang; papan penunjuk (signpost) di adegan itu tidak terbaca.
- View meadow ini dibangun di build sebagai view kedua di file index.html yang sama (klik "Enter the world →" mengganti view; tidak ada navigasi kembali yang teramati).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Tidak ada baris §8A yang Terverifikasi untuk situs ini (0/4) — tidak ada fill durasi, tidak ada stand-in.
- "Best with the sound on" — build TANPA audio (nol elemen audio); teks dibangun apa adanya sebagai catatan saja.
- Gambar beruang sempat di-flag unavailable oleh pengecekan gambar browser (220 × 312 piksel, di posisi beruang, pada kedua load homepage), meskipun beruang terlihat di screenshot — build memakai placeholder berlabel seperti biasa; gambar asli tidak bisa dipakai.
- Cookie strip kecil di tengah halaman — teksnya hanya di §12, TIDAK dibangun di build.
- Papan penunjuk (signpost) di view meadow tidak terbaca — tidak dibangun; hanya "Ridgeline Collective" kecil di perut beruang yang dibangun di view kedua.
- Tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- Cookie strip (kotak kecil di tengah halaman) — TIDAK dibangun; teksnya: "Will you help us see how the world is used? With your consent we use Google Analytics." / "Yes, that's fine" / "No, thanks" / "Cookie policy". Tidak ada tombolnya yang diklik.
- Papan penunjuk (signpost) di view meadow — tidak terbaca di screenshot — tidak dibangun.
- Bentuk Italia tombol di HTML statis ("Entra nel mondo", dari inspeksi terminal) — bukan yang teramati di browser — tidak dibangun; yang dibangun "Enter the world →" seperti teramati.
- Elemen intro logo dan adegan arcade/meadow dari CSS terminal (intro logo, animasi rt-*, cp-*, hc-*, wd-coin, arcload) — tidak teramati di screenshot observasi homepage — tidak dibangun.
- Tidak ada teks yang terpotong di situs ini — semua teks terlihat sepenuhnya terbaca.
- Tidak ada banner cookie selain strip kecil di atas; tidak ada newsletter pop-up atau chat widget yang terlihat.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 (cara Moy: curl homepage + bedah CSS + python3). Homepage HTTP 200, 91.131 byte, ~1,45 detik. URL terminal: https://ridgelinecollective.example (tanpa www). Tidak ada `<h1>` di HTML; teks "The world of Ridgeline Collective" 0× dan "Enter the world" 0× (JS-rendered — konsisten dengan cek silang curl laporan observasi). Di HTML yang ada bentuk Italia "Entra nel mondo" (tombol `#btn-enter`, class `start enter`). Satu-satunya heading di HTML: `<h2 id="final-title">`.

- CSS: 0 file eksternal — satu blok `<style>` inline 72.207 karakter. 0 file JS eksternal (aplikasi satu file). 14 atribut inline style (variabel `--c:var(--a1)` dst, tanpa durasi).
- Durasi / easing / keyframes (27 @keyframes): tombol "Enter the world" (`.start`): `transition:transform .15s ease,box-shadow .15s ease`; `.start:hover{transform:translateY(-2px)}`; cincin di sekeliling tombol `.start::after{animation:start-ring 2.4s ease-out 1.2s infinite}` (`@keyframes start-ring`: scale .96→1.12, opacity .9→0). Ganti view: `.splash-only,.explore-only{transition:opacity .45s ease,visibility .45s}`; `.app .top{transition:opacity .7s ease}`, `.app .bottom{transition:opacity .7s ease,visibility .45s}`; `.poster{transition:opacity .5s ease}`; area 3D `transition:transform .5s cubic-bezier(.2,.8,.2,1)`. Intro logo: `.intro-logo.show .il-wrap{animation:il-pop 1s cubic-bezier(.2,1.35,.45,1) forwards,il-show .07s linear forwards}`; `::after{animation:il-shine 1.3s ease-in-out 1.7s forwards}`; `.intro-logo.hide .il-wrap{animation:il-out .85s ease-in forwards}`. Lainnya: `callout-pop .34s cubic-bezier(.3,1.7,.5,1)`, `coach-pulse 1.6s ease-out infinite`, `coach-pull 1.6s ease-in-out infinite`, `load-slide 1.1s ease-in-out infinite alternate`, `film-dot 1.2s ease-in-out infinite`, `lead-glow 1.6s ease-in-out infinite`, `rt-fly 2s .3s cubic-bezier(.45,.05,.4,1) both`, `rt-pop .5s 2.15s cubic-bezier(.3,1.6,.5,1) both`, `rt-wave 1.3s infinite` (delay 0s/.2s/.4s), `rt-tw 2.4s ease-in-out infinite`, `rt-bob 1.8s ease-in-out infinite`, `rt-flk .16s linear infinite alternate`, `rt-puff 1.4s ease-in-out infinite`, `hc-pulse .9s ease`, `hc-coin .7s ease`, `cp-rays 2.6s ease-out forwards`, `cp-spin 1.5s cubic-bezier(.2,.9,.3,1) forwards`, `cp-cap .5s .35s ease-out forwards` / `.3s ease forwards`, `cp-fade .35s ease forwards`, `wd-coin 2.4s ease-in-out infinite`, `arcload 1.1s linear infinite`. Transisi umum: `.15s` (10×), `.3s` (8×), `.5s` (6×), `.45s` (5×), `.25s` (5×), `.08s` (4×). `prefers-reduced-motion:reduce` ada (13 blok).
- Font: @font-face `Figtree` (3×), `Antonio` (1×). `font-family` terpakai: `"Figtree"`, `var(--font-ui)`, `"Antonio"`.
- Warna (token): `--fg:#2b211b`, `--accent:#7a4a24`, `--focus:#c0682a` (oranye-cokelat), `--muted:#5b4d43`; hex terbanyak `#fff` (51×), `#2b211b` (14×), `#d2436e` (8×), `#ffe14d` (8×), `#ef7d2d` (7×), `#e8348e` (7×), `#fffdf8` (6×).
- Breakpoint: `max-width:560px` (3×), `420px` (3×), `380px`, `600px`, `640px` (2×), `720px`; `max-height:500px` (3×); `max-aspect-ratio:4/5`.
- Border-radius: `50%` (26×), `999px` (24×), `12px` (13×), `14px`, `18px`, `22px`, `16px`, `8px`.
- Ukuran teks: `.start` 18px/1 (min-height 56px, radius 999px); `.sub` 15px; `.hint` 14px; `.hud-title` 19px; font-size terbanyak 14px, 13px, 15px, 12.5px, 16px.
- CATATAN PEMETAAN §8A (0/4 — semua BELUM, tidak ada yang dipetakan): r1 hover "Enter the world →" outline oranye — KANDIDAT: `.start` punya `transition:transform .15s ease,box-shadow .15s ease` + hover `translateY(-2px)`, dan cincin `start-ring 2.4s ease-out 1.2s infinite` + outline fokus `--focus:#c0682a`. JANGAN dipetakan: barisnya BELUM (observasi: perubahan warna tanpa gerak), dan outline oranye yang teramati tidak sama dengan transisi `.15s` ini. r2 hover "Italiano" — tidak ada nilai terkait di CSS (tombol `.lang-btn` tanpa transisi hover sendiri). Bukan kandidat. r3 klik "Enter the world →" ganti view ke meadow 3D — KANDIDAT: fade ganti view `.45s` / `.5s` / `.7s ease` ada di CSS. JANGAN dipetakan: barisnya BELUM (observasi: tukar view instan, transisi tidak teramati). r4 scroll — tidak ada efek scroll di CSS yang relevan. Bukan kandidat. Terminal-only (elemen tidak teramati di screenshot): intro logo `il-pop 1s` / `il-shine 1.3s` / `il-out .85s`, `start-ring 2.4s`, seluruh animasi `rt-*` / `cp-*` / `hc-*` / `wd-coin` / `arcload` (adegan dalam meadow/arcade, tidak teramati di observasi homepage).
