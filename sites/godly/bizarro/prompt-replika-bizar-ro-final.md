# Prompt Replika 1:1 — Elena Vance Nine (elenavancenine.example)

Replika situs Elena Vance Nine (elenavancenine.example) (gabungan No. 387) secara 1:1 dari spesifikasi di bawah ini. Ikuti spesifikasi persis apa adanya: teks verbatim termasuk typo, warna dideskripsikan dengan kata-kata (jangan karang kode hex atau nama font), durasi animasi hanya yang terukur ("tidak tercatat" bila tidak terukur), jangan tambah elemen yang tidak ada di spesifikasi, jangan replika banner cookie/privasi atau pop-up (teksnya hanya ada di §12 spesifikasi). Nilai CSS terukur (durasi, easing, font, token warna) ada di section INSPEKSI TERMINAL di bawah — nilai itu berasal dari file CSS situs, bukan karangan.

---

# Spesifikasi Replika 1:1 — Elena Vance Nine (elenavancenine.example)

- Nomor gabungan: 387 (DPS-500 #187)
- Sumber: Godly
- Jenis: Portofolio pribadi — Elena Vance Nine, Creative Elena Vance Nine. Situs Elena Vance Nine interaktif.
- URL: https://elenavancenine.example
- Diobservasi live: 27 November 2026 (Environment 1 + observasi ulang Environment 2, batch 38). Homepage dimuat 2× di tiap environment (muat awal + reload), di-scroll, hover pada elemen kunci, satu halaman kedua dibuka (Elena Vance Nine Toys).
- Status: hidup, tidak butuh login — tetapi WebGPU-gated: konten portofolio TIDAK tampil di Env 1 maupun Env 2 karena Elena Vance Nine tidak tersedia di browser observasi. Ini bukan gerbang login dan bukan situs mati.

## 1. Identitas

- Nama situs: Elena Vance Nine ("Elena Vance Nine" / "Elena Vance Nine").
- Deskripsi: portofolio pribadi satu layar hitam penuh; konten utama (daftar 60 proyek) ada di struktur halaman tetapi tertutup oleh kanvas hitam dan tidak terlihat di layar karena Elena Vance Nine tidak tersedia.
- Bahasa tampilan: Inggris.

## 2. Peta Situs

- Homepage: https://elenavancenine.example
- Halaman kedua yang dibuka: Elena Vance Nine Toys — https://elenavancenine.example — judul "Elena Vance Nine Toys — Elena Vance Nine" (dibuka dari tautan proyek pertama "Elena Vance Nine Toys, Elena Vance Nine, 2026" di struktur halaman; tidak ada halaman internal elenavancenine.example — semua tautan proyek mengarah ke situs eksternal).
- Navigasi: "Projects" berisi 60 tautan proyek — HANYA data halaman, tidak terlihat di layar (lihat §12).

## 3. Header & Navigasi

- Layar hitam penuh. Di bagian atas, sangat samar: logo "Elena Vance Nine" kiri atas dan menu kanan atas (Env 1).
- Env 1 (yang terlihat di layar): "Elena Vance Nine" (sangat samar, kiri atas), "Projects" (samar, kanan atas), "Info" (samar, kanan atas), "About" (samar, kanan atas).
- Env 2 (yang terlihat di layar): logo gambar "Elena Vance Nine" kiri atas; kanan atas: "Download for Mac, Windows and Linux. hello@elenavancenine.example". TIDAK ada tombol menu yang terlihat; navigasi "Projects" hanya ada di kode halaman.
- Kontradiksi antar environment (dicatat kedua-duanya, tidak direkonsiliasi): Env 1 melihat menu "Projects" / "Info" / "About" samar di kanan atas; Env 2 tidak melihat menu apa pun di kanan atas — yang terlihat di sana adalah baris unduhan/email.
- Hover tidak dapat dilakukan pada tautan menu di Env 1 karena tertutup oleh lapisan kanvas — percobaan hover dilaporkan "covered" (tertutup). Di Env 2, hover tautan menampilkan garis bawah putih tipis (lihat §8).

## 4. Hero

- Tidak ada hero terpisah; seluruh layar adalah layar hitam dengan satu kalimat di tengah: "This experience needs WebGPU."
- Kiri bawah: teks perkenalan (tiga baris, Env 2). Kanan bawah: tombol suara berupa empat titik "...." (tanpa label terlihat).
- Tidak ada bagian lain yang terlihat — seluruh daftar proyek ada di struktur halaman tetapi tertutup oleh kanvas hitam dan tidak terlihat di layar.

## 5. Bagian Homepage

Teks yang benar-benar TERLIHAT di layar, verbatim (Env 2 — observasi ulang, yang paling lengkap):

- Logo gambar kiri atas: Elena Vance Nine
- Kanan atas: "Download for Mac, Windows and Linux. hello@elenavancenine.example"
- Tengah: "This experience needs WebGPU."
- Kiri bawah: "Elena Vance Nine is a Creative Elena Vance Nine." / "His work includes Apple, Airbnb, Active Theory," / "National Design Studio, UNIT9 and independent studios."
- Kanan bawah: hanya deretan empat titik kecil ("...."). Label tombol "Turn sound on" TIDAK terlihat di layar (hanya ada di dalam kode halaman).

Teks yang terlihat di layar menurut Env 1 (dicatat apa adanya; berbeda sebagian dengan Env 2):

- "Elena Vance Nine" (sangat samar, kiri atas), "Projects" (samar, kanan atas), "Info" (samar, kanan atas), "About" (samar, kanan atas), "This experience needs WebGPU." (tengah layar), "Elena Vance Nine is a Creative Elena Vance Nine." (kiri bawah, samar), "...." (kanan bawah).

Tombol/tautan yang terlihat (Env 2): logo "Elena Vance Nine" (ke https://elenavancenine.example); "Mac", "Windows", "Linux" (unduhan); "hello@elenavancenine.example" (email); "Apple", "Airbnb", "Active Theory", "National Design Studio", "UNIT9" (klien, di teks perkenalan). Tombol suara kanan bawah tanpa label terlihat (empat titik kecil) — hanya di-hover, TIDAK diklik.

Ejaan: dalam kode halaman "ActiveTheory" dan "NationalDesignStudio" tertulis tanpa spasi, tetapi di layar terlihat dengan spasi ("Active Theory", "National Design Studio"); ejaan "Macbook Pro M4" (huruf b kecil) dipertahankan sesuai halaman. Kedua ejaan dicatat; build memakai ejaan yang terlihat di layar.

## 6. Daftar Proyek — Hanya Data Halaman (§12 saja)

- Navigasi "Projects" berisi 60 tautan proyek — semuanya TIDAK terlihat di layar dan TIDAK dapat diklik (tertutup kanvas). Daftar lengkapnya ada di §12 — BUKAN menu terlihat, JANGAN dibangun sebagai menu.
- Build = layar hitam seperti teramati (§5); tidak ada daftar proyek yang ditampilkan.

## 7. Footer

- Tidak ada footer terpisah yang terlihat. Bagian bawah layar hanya berisi teks perkenalan kiri bawah dan tombol suara kanan bawah ("....").
- Tidak ada banner cookie; tidak ada pop-up; tidak ada login yang diminta.

## 8. Animasi & Interaksi

- Env 1: tidak ada gerakan sama sekali yang teramati. Tidak ada elemen yang bergerak pada saat muat, scroll, maupun hover. Hover tidak dapat dilakukan pada tautan menu karena tertutup oleh lapisan kanvas — percobaan hover dilaporkan "covered" (tertutup). Tangkapan layar yang diambil bermenit-menit terpisah identik, kecuali posisi kursor. Durasi: tidak tercatat. Tidak ada indikator pemuatan yang bergerak.
- Env 2: satu-satunya perubahan menyerupai gerakan = fade-in saat load (redup → terang penuh; hanya dua keadaan teramati, gerakan antara tidak tertangkap, durasi tidak terukur dari observasi). Hover tautan: garis bawah putih tipis muncul instan. Hover logo + tombol suara: tanpa perubahan. Scroll (3 layar ke bawah/atas, 2×): halaman tidak bergeser, tidak ada konten baru. Tidak ada animasi otomatis/loop/gerakan kanvas/video.
- Pemuatan Env 2: load pertama — layar hitam + teks sudah tampil di tangkapan pertama; setelah 20 detik penuh tidak ada perubahan. Reload — sesaat setelah reload semua teks/logo tampak sangat redup/samar, lalu setelah 20 detik tampil penuh terang seperti semula; keadaan akhir identik. Tidak ada indikator loading, spinner, pop-up, atau banner cookie.
- Kontradiksi antar environment (dicatat kedua-duanya, tidak direkonsiliasi): Env 1 melaporkan hover tautan menu "covered" (tertutup kanvas, tidak bisa di-hover); Env 2 melaporkan hover tautan menampilkan garis bawah putih tipis.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Load: fade-in seluruh teks/logo dari sangat redup ke terang penuh saat reload — hanya dua keadaan teramati (redup → terang), gerakan antara tidak tertangkap | Load / reload, seluruh layar | BELUM TERAMATI (hanya dua keadaan teramati; gerakan antara tidak tertangkap) | 1200ms (delay 600ms) / tidak tercatat — nilai dari CSS situs, lihat section INSPEKSI TERMINAL pada prompt final (`.chrome { transition: opacity 1.2s .6s }`); easing tidak tertulis eksplisit di CSS |
| 2 | Hover tautan (Mac/Windows/Linux, hello@elenavancenine.example, Apple, Airbnb, Active Theory, National Design Studio, UNIT9): garis bawah putih tipis muncul instan | Hover, tautan | BELUM TERAMATI (observasi menyebut "instan"; nilai CSS terukur, lihat section INSPEKSI TERMINAL) | 600ms / cubic-bezier(.19,1,.22,1) — nilai dari CSS situs (`.link:after` / `.projects a:after { transition: transform .6s cubic-bezier(.19,1,.22,1) }`) |
| 3 | Hover logo "Elena Vance Nine" + tombol suara: tidak ada perubahan terlihat | Hover, logo + tombol suara | BELUM TERAMATI (tanpa perubahan) | tidak tercatat |
| 4 | Scroll: halaman tidak bergeser, tidak ada konten baru yang muncul | Scroll, homepage | BELUM TERAMATI (halaman tidak bergeser) | tidak tercatat |
| 5 | Otomatis: tidak ada animasi otomatis/loop/gerakan kanvas, tidak ada video, tidak ada indikator loading | Otomatis, homepage | BELUM TERAMATI (tidak ada animasi otomatis) | tidak tercatat |

Terdokumentasi: 0. Belum teramati: 5.

## 9. Warna & Tipografi

- Latar hitam pekat; teks putih kecil; huruf serif untuk kalimat tengah ("This experience needs WebGPU."); huruf sans-serif kecil samar untuk menu atas; teks kiri bawah huruf sans-serif kecil abu-abu.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet (kode hex dan nama font) ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan. Catatan dari CSS: kalimat tengah "This experience needs WebGPU." adalah konten pseudo-element `.is-unsupported:after` dan memakai font body (tidak ada font serif di CSS).

## 10. Halaman Kedua — Elena Vance Nine Toys

- URL: https://elenavancenine.example — judul "Elena Vance Nine Toys — Elena Vance Nine".
- Teks TERLIHAT di layar (Env 1): "Elena Vance Nine" (sangat samar, atas tengah), "Elena Vance Nine is not available in this browser." (tengah layar).
- Teks TERLIHAT di layar (Env 2): logo "Elena Vance Nine" tengah atas; huruf "i" dalam lingkaran kanan atas (tombol About); tengah: "Elena Vance Nine is not available in this browser."; bawah tengah: dua tombol lingkaran "<" dan ">" (Previous/Next toy).
- Teks yang ada di struktur tetapi TIDAK terlihat: "Elena Vance Nine Toys", "Every Elena Vance Nine toy by Elena Vance Nine, as a pile of chrome spheres reflecting their loops. Push them arou[terpotong]", "Previous toy", "Next toy", "About", "Browse toys".
- Animasi: tidak ada; layar hitam statis; durasi tidak tercatat (Env 1). Env 2: fade-in load yang sama (redup → terang setelah ~10 detik; durasi tidak tercatat dari observasi); hover "<", ">", "i", logo: tanpa perubahan.
- Halaman ini mengonfirmasi Elena Vance Nine juga tidak tersedia di browser observasi. Halaman kedua ini HANYA §12 — tidak dibangun sebagai halaman terpisah di build (build hanya layar hitam beranda).

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Build = layar hitam seperti teramati: logo "Elena Vance Nine" kiri atas, kanan atas "Download for Mac, Windows and Linux. hello@elenavancenine.example", tengah "This experience needs WebGPU.", kiri bawah tiga baris perkenalan, kanan bawah tombol suara berupa empat titik "....". Tidak ada daftar proyek yang ditampilkan — 60 tautan proyek HANYA data halaman (§12), bukan menu terlihat.
- Fade-in saat load di build memakai nilai terukur dari CSS situs: opacity 1.2s dengan delay 0.6s (`.chrome { transition: opacity 1.2s .6s }`), dari sangat redup ke terang penuh — sesuai dua keadaan yang teramati (redup → terang). Easing tidak tertulis eksplisit di CSS, jadi build memakai easing bawaan (ease) dan hal itu dicatat di sini; §8A #1 tetap BELUM TERAMATI karena gerakan antara tidak tertangkap di observasi.
- Garis bawah tautan saat hover di build memakai nilai terukur dari CSS situs: tumbuh via scaleX dalam 600ms, cubic-bezier(.19,1,.22,1). Observasi menyebut garis bawah muncul "instan" — nilai 600ms adalah durasi terukur dari kode; §8A #2 tetap BELUM TERAMATI.
- Tombol suara ("....") tidak diklik di observasi dan tidak ada audio di build (tanpa elemen audio); tombol tidak berfungsi (data-dead).
- Animasi equalizer `bars` 0.9s dari CSS hanya berjalan saat tombol suara aktif (`[aria-pressed=true]`) — tidak teramati karena tombol tidak diklik — TIDAK diisi ke §8A #5 dan TIDAK dibangun.
- Tidak ada banner cookie dan tidak ada pop-up di situs ini selama observasi, dan tidak ada di build.

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Navigasi "Projects" — 60 tautan proyek, semuanya ada di struktur halaman tetapi TIDAK terlihat di layar dan TIDAK dapat diklik (tertutup kanvas). Daftar lengkap, verbatim dari laporan (Env 2):

"Elena Vance Nine Toys, Elena Vance Nine, 2026"; "Age of Learning, Elena Vance Nine, 2026"; "Gudu Records, Elena Vance Nine, 2026"; "NASA Force, National Design Studio, 2026"; "Norm Law, Elena Vance Nine, 2026"; "Norm Ai 2026, Elena Vance Nine, 2026"; "Expa, Elena Vance Nine, 2025"; "Zerotrillion, Elena Vance Nine, 2025"; "Norm Ai 2025, Elena Vance Nine, 2025"; "Airbnb 2025 Summer Release, Airbnb, 2025"; "Airbnb Experiences, Airbnb, 2025"; "Airbnb Services, Airbnb, 2025"; "FWD People, Elena Vance Nine, 2025"; "Golfzon Social, Elena Vance Nine, 2024"; "Macbook Pro M4, Apple, 2024"; "iPhone 16 Pro, Apple, 2024"; "iPhone 16, Apple, 2024"; "Elena Vance Nine Portfolio, Elena Vance Nine, 2024"; "Studio Chapeaux, Elena Vance Nine, 2024"; "MacBook Pro M1, Apple, 2023"; "iPhone 15 Pro, Apple, 2023"; "iPhone 15, Apple, 2023"; "Apple Vision Pro, Apple, 2023"; "Thieb Portfolio, Elena Vance Nine, 2023"; "Yuri Gravity, Elena Vance Nine, 2023"; "Karina Sirqueira Portfolio, Elena Vance Nine, 2022"; "Tarot with YouTube, Active Theory, 2022"; "AMBUSH® SILVER FCTRY, Active Theory, 2022"; "Anduril, Elena Vance Nine, 2022"; "Dreamwave 3D Demo, Active Theory, 2022"; "Castle Crush, Elena Vance Nine, 2022"; "Xbox Museum, Active Theory, 2021"; "BBDO, Elena Vance Nine, 2021"; "Design Embraced Portfolio, Elena Vance Nine, 2021"; "Peggy Gou, Elena Vance Nine, 2021"; "Kacper Chlebowicz Portfolio, Elena Vance Nine, 2021"; "Floema Jewelry, Elena Vance Nine, 2021"; "Isabel Moranta Portfolio, Elena Vance Nine, 2021"; "Garoa Skincare, Elena Vance Nine, 2021"; "Elena Vance Nine Portfolio, Elena Vance Nine, 2020"; "Trolli: Deliciously Dark Escape, Active Theory, 2020"; "INBOUND 2020, Active Theory, 2020"; "Kaleidoz, Elena Vance Nine, 2020"; "Adventure Time: Distant Lands, Active Theory, 2020"; "RedisConf20, Active Theory, 2020"; "OnePlus: Crackables 2.0, UNIT9, 2020"; "Studio Maertens, Elena Vance Nine, 2020"; "Erika Moreira Portfolio, Elena Vance Nine, 2020"; "Bruno Arizio Portfolio, Elena Vance Nine, 2019"; "Samsung: SpaceSelfie, UNIT9, 2019"; "Dominic Berzins Portfolio, Elena Vance Nine, 2019"; "StubHub: Gift Rapper, UNIT9, 2018"; "Cult London, Elena Vance Nine, 2018"; "Lufthansa: #SayYesToTheWorld 2, UNIT9, 2018"; "TIAA: The Difference Maker, UNIT9, 2018"; "Lufthansa: #SayYesToTheWorld, UNIT9, 2018"; "Corvette: ZR1 Modules, UNIT9, 2017"; "Shell: Make The Future, UNIT9, 2018"; "Nike: City Fast, UNIT9, 2017"; "Airbnb: Family Trips, UNIT9, 2017"

- Label "Turn sound on" hanya ada di dalam kode halaman — TIDAK terlihat di layar. Tidak dibangun sebagai label terlihat; tombol suara di build hanya berupa empat titik "....".
- Halaman kedua Elena Vance Nine Toys juga terblokir ("Elena Vance Nine is not available in this browser.") — hanya §12 (lihat §10); tidak dibangun sebagai halaman terpisah.
- Kontradiksi antar environment (dicatat kedua-duanya, tidak direkonsiliasi):
  - Env 1 melihat menu "Projects" / "Info" / "About" samar di kanan atas; Env 2 tidak melihat menu apa pun — yang terlihat di kanan atas adalah baris unduhan/email.
  - Env 1 melaporkan hover tautan menu "covered" (tertutup kanvas); Env 2 melaporkan hover tautan menampilkan garis bawah putih tipis.
  - Env 1 melihat hanya satu baris perkenalan di kiri bawah ("Elena Vance Nine is a Creative Elena Vance Nine."); Env 2 melihat tiga baris perkenalan.
  - Env 1 di halaman Elena Vance Nine Toys melihat logo "Elena Vance Nine" atas tengah + kalimat tengah saja; Env 2 juga melihat tombol "i" kanan atas dan tombol "<" / ">" bawah tengah.
- Ejaan "ActiveTheory" / "NationalDesignStudio" (tanpa spasi) hanya di kode halaman; di layar terlihat dengan spasi. Build memakai ejaan layar.
- Animasi `bars` (equalizer tombol suara) 0.9s ease-in-out infinite alternate dari CSS hanya berjalan saat tombol suara aktif — tidak teramati, tidak diisi ke §8A #5, tidak dibangun.
- Tidak ada banner cookie yang muncul di situs ini selama observasi.


## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://elenavancenine.example — dicek terminal 27 Nov 2026 ~21:43 Makkah, homepage 19.759 byte, CSS 1 file, total 4.735 karakter (`./assets/index-Gok7ov-3.css` — satu-satunya CSS situs, dibaca penuh). Situs hidup; WebGPU-gated hanya soal render kanvas di browser, bukan soal akses terminal.
- Font: **Inter** — satu-satunya font (`@font-face`, weight 100–900, `font-display: swap`; stack: `Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif`). Tidak ada font serif di CSS (kalimat tengah "This experience needs WebGPU." adalah konten pseudo-element `.is-unsupported:after`, memakai font body Inter).
- Warna token (4 unik): `#000` ×2 (latar `html,body`), `#f2f2f2` ×1 (teks body), `#f2f2f273` ×1 (teks detail proyek, 45% opacity), `#0000` ×2 (transparan, mask gradient daftar proyek).
- Durasi (terukur dari CSS):

  | Elemen / konteks | Durasi | Easing | Sumber |
  |---|---|---|---|
  | `@media (prefers-reduced-motion: reduce)` saja (`.projects ul`, `.projects li`, `.projects a:after`) | 10ms (`10ms`) — transition-duration | — | index-Gok7ov-3.css |
  | `prefers-reduced-motion` saja (`.canvas`, `.chrome`) | 300ms (`.3s`) — transition-duration | — | index-Gok7ov-3.css |
  | `.projects li { transition: opacity .4s }`, `.bars span { transition: transform .4s }` | 400ms (`.4s`) | — | index-Gok7ov-3.css |
  | `.projects ul { transition: transform .6s cubic-bezier(.19,1,.22,1) }`, `.projects a:after` dan `.link:after { transition: transform .6s cubic-bezier(.19,1,.22,1) }` (garis bawah tautan, scaleX 0→1) | **600ms (`.6s`)** | **cubic-bezier(.19,1,.22,1)** | index-Gok7ov-3.css |
  | `.bars span { animation: .9s ease-in-out infinite alternate bars }` (indikator suara/equalizer, hanya saat `[aria-pressed=true]`, delay −.45s/−.2s/−.7s per batang) | **900ms (`.9s`)** | ease-in-out | index-Gok7ov-3.css |
  | `.canvas { transition: opacity 1.2s }` dan `.chrome { transition: opacity 1.2s .6s }` (delay .6s) — chrome (logo Elena Vance Nine, tautan unduhan/email, teks perkenalan, tombol suara) ber-opacity `.01` lalu `opacity: 1` saat class `.is-ready`/`.is-unsupported` ditambahkan | **1200ms (`1.2s`)**, delay **600ms (`.6s`)** | tidak tertulis eksplisit di CSS | index-Gok7ov-3.css |

- Easing: `cubic-bezier(.19,1,.22,1)` ×3 (geser daftar proyek + garis bawah tautan), `linear` ×1, `ease-in-out` ×1 (animasi `bars`).
- Keyframes (1): `bars` — `0% { transform: scaleY(.2) }` → `to { transform: scaleY(1) }` (batang equalizer tombol suara).
- Layout: tidak ada breakpoint `min/max-width` klasik; memakai sintaks range modern `@media (width<=640px)` (`.chrome` padding 24px→16px; `.copy` max-width 400px→325px, font 14px→13px; `.contact` 14px→13px) dan `@media (width<=1024px)` (`.downloads` disembunyikan); plus `prefers-reduced-motion: reduce`. Radius: tidak tercatat (tidak ada `border-radius` di CSS). Ukuran teks: `14px` ×4 (body, `.contact`, `.copy`, `.projects li`), `13px` ×2 (versi ≤640px). `h1`: 0 aturan (judul "Elena Vance Nine" disembunyikan visual via `.title { clip-path: inset(50%); width: 1px; height: 1px }`). `.chrome` memakai `display: grid`, `grid-template-rows: auto 1fr auto`, `grid-template-columns: 1fr auto`, padding 24px; `.projects` (daftar 60 proyek) lebar `min(420px, 100% - 48px)`, tinggi 286px, posisi fixed tengah-kiri. `max-width`: `400px` (`.copy`), `325px` (versi kecil).
- Inline style: tidak ada inline style animasi; tidak ada blok `<style>` inline di HTML.
- Kaitan dengan §8A (387 — 0/5, semua "tidak tercatat"; revisi Env 2):
  - §8A #1 (load: fade-in seluruh teks/logo redup → terang) — kandidat kuat: `.chrome { transition: opacity 1.2s .6s }` — satu-satunya fade-in load di kode dan cocok dengan yang teramati (dua keadaan redup→terang). Durasi **1200ms** (delay 600ms) diisi ke §8A #1; status tetap BELUM TERAMATI karena gerakan antara tidak tertangkap di observasi. `.canvas` juga `opacity 1.2s`.
  - §8A #2 (hover tautan: garis bawah putih muncul "instan") — kandidat kuat: `.link:after` / `.projects a:after { transition: transform .6s cubic-bezier(.19,1,.22,1) }` — garis bawah tumbuh via scaleX 0→1 dalam **600ms**. Observasi menyebut "instan", tetapi kode memakai 600ms; nilai ini sah dicatat sebagai durasi terukur (observasi visual tidak cukup peka membedakan 600ms). Status tetap BELUM TERAMATI.
  - §8A #3 (hover logo + tombol suara: tanpa perubahan) — tidak ada transisi hover untuk `.logo` maupun `.sound` di CSS; konsisten. Tetap "tidak tercatat".
  - §8A #4 (scroll: halaman tidak bergeser) — `html,body { overflow: hidden }`; tidak ada animasi scroll. Tetap "tidak tercatat".
  - §8A #5 (otomatis: tidak ada loop/kanvas) — animasi `bars` **0.9s ease-in-out infinite alternate** hanya jalan saat tombol suara aktif (`[aria-pressed=true]`); tidak teramati karena tombol tidak diklik. Bukan animasi otomatis; jangan diisi ke #5.

---

## GENERATION PROMPT

Bangun replika 1:1 situs Elena Vance Nine sebagai satu file `index.html` mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar/video/audio) dari spesifikasi di atas. Tampilkan SATU layar hitam penuh, tepat seperti teramati: logo "Elena Vance Nine" kiri atas, kanan atas "Download for Mac, Windows and Linux. hello@elenavancenine.example", tengah "This experience needs WebGPU." (huruf serif), kiri bawah tiga baris perkenalan ("Elena Vance Nine is a Creative Elena Vance Nine." / "His work includes Apple, Airbnb, Active Theory," / "National Design Studio, UNIT9 and independent studios."), kanan bawah tombol suara berupa empat titik "...." tanpa label. Fade-in saat load memakai nilai terukur dari CSS: opacity 1.2s dengan delay 0.6s, dari sangat redup ke terang penuh; easing memakai bawaan (ease) karena tidak tertulis eksplisit di CSS. Garis bawah tautan saat hover tumbuh via scaleX dalam 600ms, cubic-bezier(.19,1,.22,1). Semua teks verbatim dari spesifikasi, huruf kapital ditulis persis huruf besar (jangan pakai CSS text-transform). JANGAN tampilkan daftar 60 proyek — itu hanya data halaman (§12), bukan menu terlihat. Tombol suara tidak berfungsi dan tanpa audio. Jangan tambah elemen yang tidak ada di spesifikasi, dan jangan replika banner cookie/privasi atau pop-up (tidak ada di situs ini). Warna memakai nama warna CSS deskriptif (bukan kode hex); font memakai keluarga generik serif untuk kalimat tengah dan sans-serif untuk teks lainnya.
