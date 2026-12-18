# Spesifikasi Replika 1:1 — Iris Lindholm Systems — https://irislindholmsystems.example

Gabungan No. 903 (DPS batch 141, OnePageLove). Diobservasi live 29 Nov 2026 ~15:13 Makkah, browser cloud, desktop, homepage dimuat 2× (load pertama dan reload), scroll penuh, hover 2×, satu halaman kedua dibuka, final reload. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie yang diklik. FULL. §8A 3/6.

## §1 Ringkasan

- Nama situs: Iris Lindholm Systems
- URL: https://irislindholmsystems.example
- Jenis: situs portofolio desainer satu layar.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate.
- Satu viewport tetap: latar krem berbintik, jam New York live di kiri atas, monogram "UT" di tengah atas, disc pucat besar di tengah, headline besar tipis di bawah. Jam berdetak per menit, baris kedua headline berputar sendiri, disc terus berubah pola.

## §2 Struktur

Urutan halaman dari atas ke bawah:

- Bar atas: "NEW YORK" di atas jam live "07:06 AM EST" di kiri; monogram "UT" di tengah; lingkaran setengah hitam/setengah putih (theme toggle) di kanan.
- Tengah-kiri: "Iris Lindholm Systems"; tengah-kanan: "INDEX".
- Tengah: disc pucat besar.
- Bawah tengah-kanan: headline besar "Make your value clear." (baris pertama, lebih tebal) di atas baris kedua yang berputar ("Your product easier to use." / "Your partner in strategy, brand & digital." / "Clear foundations for emerging brands.").
- Tidak ada section lain: halaman satu viewport tetap — scroll ke bawah, End, dan Home tidak menampilkan section, footer, atau navigasi lain; layout tetap di tempat yang sama.

## §3 Warna & Tipografi

- Warna (dalam kata-kata saja, tanpa hex): latar krem pucat dengan bintik gelap halus di seluruh halaman; teks hitam; disc pucat; panel Index berlatar lavender-abu pucat.
- Tipografi (dalam kata-kata saja, tanpa nama font): sans-serif tipis besar untuk headline; sans-serif kecil berspasi lebar untuk label; monogram bergaya serif.
- Tidak ada kode hex atau nama font yang dicatat di observasi browser; nilai hex dan font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di akhir file ini.

## §4 Header

- Tidak ada header terpisah; bar atas adalah bagian dari satu viewport: kiri "NEW YORK" + jam live, tengah monogram "UT", kanan theme toggle (lingkaran setengah hitam/setengah putih).

## §5 Hero

- Latar krem berbintik halus.
- Kiri atas: "NEW YORK" di atas jam live yang pada load pertama membaca "07:06 AM EST".
- Tengah atas: monogram "UT" yang saling bertaut.
- Kanan atas: lingkaran kecil setengah hitam/setengah putih (theme toggle).
- Tengah-kiri: "Iris Lindholm Systems"; tengah-kanan: "INDEX".
- Tengah: disc pucat besar yang polanya terus berubah.
- Bawah tengah-kanan: headline besar tipis "Make your value clear." (baris pertama, lebih tebal) di atas "Your product easier to use." (baris kedua, lebih tipis).

## §6 Section demi section

- Tidak ada section lain di homepage — satu viewport tetap.
- View Index ada di §9.

## §7 Teks Verbatim

Semua teks di bawah ini verbatim dari screenshot (urutan atas-bawah, lihat §5 untuk penempatan lengkap). HANYA tiga frasa headline teramati yang dipakai — frasa ke-4 dan ke-5 dari kode situs TIDAK dibangun (lihat §11):

- "NEW YORK" / "07:06 AM EST" / "UT" / "Iris Lindholm Systems" / "INDEX"
- Headline baris 1: "Make your value clear."
- Headline baris 2 (tiga frasa teramati, berputar): "Your product easier to use." / "Your partner in strategy, brand & digital." / "Clear foundations for emerging brands."
- View Index: "WORK" / "Harmoni" / "TREPA"

## §8 Animasi & Interaksi

- Jam New York berdetak antar screenshot: 07:06 → 07:07 → 07:08 → 07:09 → 07:10 AM EST — §8A baris 1, Terverifikasi.
- Baris kedua headline berputar sendiri: "Your product easier to use." → "Your partner in strategy, brand & digital." → "Clear foundations for emerging brands." Berubah antar dua screenshot yang hanya dipisah hover (tanpa scroll/klik), dan tidak berubah selama jeda idle 20 detik, jadi intervalnya lebih dari 20 detik menurut observasi — §8A baris 2, Terverifikasi.
- Disc tengah terus berubah: disc pucat polos saat load, lalu pola mandala/kaleidoskop radial detail, lalu cincin bergelombang, lalu pola bintang, lalu cincin miring — polanya berbeda antar screenshot yang diambil selang beberapa detik tanpa scroll/klik — §8A baris 3, Terverifikasi.
- Headline dan disc reset saat reload: disc kembali polos pucat dan headline kembali ke frasa pertama.
- Hover "INDEX" (ronde 1): tanpa perubahan terlihat (tanpa garis bawah, perubahan warna, atau panel) — §8A baris 4, BELUM.
- Hover theme toggle lalu "Iris Lindholm Systems" (ronde 2): tanpa perubahan terlihat pada keduanya — §8A baris 4, BELUM.
- Klik "INDEX": panel sudah berada di tempatnya di screenshot setelah klik; tidak ada slide atau fade yang tertangkap saat transisi — §8A baris 5, BELUM.
- Monogram: tampilannya sedikit bervariasi antar screenshot dan pemeriksaan gambar browser dua kali melaporkan gambar logo gagal load/decode — §8A baris 6, BELUM (bukan gerak yang jelas).
- Anomali: heading di data teks underlying browser masih membaca "Your product easier to use." di satu view sementara screenshot jelas menampilkan "Your partner in strategy, brand & digital." — headline yang terlihat berputar sementara teks underlying tidak cocok; karena itu HANYA teks yang terlihat di screenshot yang dikutip di sini. Gambar logo dilaporkan gagal load/decode dalam dua pemeriksaan screenshot meskipun monogram terlihat di screenshot.

### §8A Daftar per-animasi

| No | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Waktu | Jam New York kiri atas | Nilai berubah menit demi menit | Terverifikasi | Tick 60 detik (satu update per batas menit) | Format persis "07:06 AM EST" dari Intl (America/New_York, 2-digit, hour12, timeZoneName short); berhenti saat tab tersembunyi; cocok dengan tick 07:06→07:10 yang teramati |
| 2 | Waktu | Baris kedua headline | Berputar antar frasa dengan sendirinya tanpa scroll/klik | Terverifikasi | Keluar 520 ms, masuk 1150 ms; stagger keluar 240 ms, masuk 440 ms. Interval antar langkah: tidak tercatat | Transisi huruf: keluar translateY(-0.3em) rotateX(42deg) blur 7px; masuk translateY(0.45em) rotateX(-62deg) blur 12px, delay awal 210 ms. Interval menurut kode ≈7,0–7,4 detik/langkah — BERTENTANGAN dengan observasi (>20 detik); interval §8A tetap "tidak tercatat", interval build memakai stand-in 7 detik di §11 |
| 3 | Waktu | Disc tengah (cymatics) | Pola morph terus-menerus tanpa scroll/klik | Terverifikasi | Morph 2,4 detik + hold 4,6 detik; siklus ≈7,0–7,4 detik/langkah (mode default converge: morph 1,3 detik + hold 3,2 detik) | Engine cymatics WebGL, 10 preset pola, easing easeInOut kubik; siklus yang sama dengan r2 (tiap next() mengganti pola + frasa) |
| 4 | Hover | "INDEX", theme toggle, "Iris Lindholm Systems" | Tanpa perubahan terlihat | BELUM | tidak tercatat | Tidak ada aturan hover pada label .side homepage; toggle hanya memutar disc 14 px selama 1,1 detik, monogram scale 1.04 (400 ms spring) — terlalu kecil/halus untuk tertangkap |
| 5 | Klik | Panel carousel Index | Muncul di tempat tanpa slide/fade tertangkap | BELUM | tidak tercatat | Panel MEMANG beranimasi di kode (buka 1150 ms, tutup 1100 ms) — observasi melewatkannya karena screenshot diambil setelah transisi selesai. Nilai 1150/1100 ms DITOLAK sebagai fill §8A oleh parent — Durasi tetap "tidak tercatat" |
| 6 | Load halaman | Monogram logo "UT" | Tampilan sedikit bervariasi antar screenshot + laporan decode gagal | BELUM | tidak tercatat | Variasi = transisi intro monogram (clip-path 1,9 detik + opacity 1,4 detik); logo 3D hanya untuk halaman About, fallback ke flat mark bila gagal — bukan gerak berulang |

Terverifikasi: 3 animasi. BELUM: 3 animasi.

## §9 Halaman Kedua

- Halaman kedua: Index — dibuka di tempat (klik "INDEX"), URL tidak berubah. Dibangun sebagai view di file yang sama.
- Panel carousel horizontal berlatar lavender-abu pucat.
- Kartu kiri adalah miniatur homepage (krem, monogram, disc berbintik, "Make your value clear. / Your product easier to use.").
- Kartu tengah berjudul "WORK" dan menampilkan thumbnail proyek termasuk gambar tirai teal, layar aplikasi pastel kecil, "Harmoni" di atas gradient biru, dan kartu hitam "TREPA".
- Kartu ketiga pucat terpotong di tepi kanan.
- Panel sudah berada di tempatnya di screenshot setelah klik; tidak ada slide atau fade yang tertangkap saat transisi (§8A baris 5, BELUM).

## §10 Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## §11 Perbedaan & Catatan

- Jam New York dibangun sebagai jam JS ASLI: format "07:06 AM EST" (HH:MM AM + zona EST, zona waktu America/New_York), tick 60 detik — satu update per batas menit (§8A baris 1, Terverifikasi, fill terminal).
- Headline rotator dibangun menggilir HANYA tiga frasa teramati ("Your product easier to use.", "Your partner in strategy, brand & digital.", "Clear foundations for emerging brands."), frasa pertama sebagai state awal, dengan durasi transisi fill §8A baris 2 (keluar 520 ms, masuk 1150 ms, stagger 240/440 ms).
- STAND-IN (satu-satunya di batch ini): interval rotator headline = 7 detik. Nilai ini diambil dari kode situs (≈7,0–7,4 detik/langkah: HOLD 4,6 + morph 2,4; mode default converge ≈7,4 detik; fallback tanpa WebGL 7000 ms). KONFLIK WAJIB DICATAT: observasi mencatat frasa headline tidak berubah selama idle 20 detik, jadi interval >20 detik menurut observasi — nilai kode dipakai sebagai pendekatan build, konflik dicatat jujur di sini. §8A baris 2 kolom Durasi tetap "tidak tercatat" untuk interval; stand-in ini hanya hidup di §11 dan di build.
- Frasa ke-4 ("Digital experiences that make your value clear.") dan ke-5 ("Sharper positioning for established brands.") ada di kode situs tetapi TIDAK teramati di screenshot — keduanya dicatat di sini dan TIDAK dibangun.
- Disc morphing dibangun dengan nilai fill §8A baris 3 (morph 2,4 detik + hold 4,6 detik, siklus ≈7,0–7,4 detik/langkah; mode default converge morph 1,3 detik + hold 3,2 detik). State pola teramati yang dibangun: disc pucat polos, mandala/kaleidoskop radial, cincin bergelombang, pola bintang, cincin miring.
- Panel Index dibangun sebagai view; transisinya dibangun instan (muncul di tempat) sesuai observasi (§8A baris 5, BELUM) — durasi kode 1150/1100 ms DITOLAK sebagai fill dan tidak dibangun.
- Monogram "UT" dilaporkan gagal load/decode tetapi terlihat di screenshot — build menggambarnya sebagai SVG/digambar, bukan gambar eksternal.
- Hover "INDEX", theme toggle, dan "Iris Lindholm Systems" dibangun tanpa perubahan terlihat (§8A baris 4, BELUM).
- Teks underlying page-data TIDAK dipakai: teks underlying tidak sama dengan headline yang terlihat — drafter hanya memakai 3 frasa dari screenshot.
- Tidak ada stand-in berdurasi lain di build — selain interval rotator 7 detik di atas, semua Durasi §8A lain "tidak tercatat".
- Cek silang curl parent: homepage HTTP 200, 21.726 B, "Iris Lindholm Systems" 5× — situs terkonfirmasi hidup.

## §12 Cookie & Data

- Tidak ada banner cookie, strip, modal, atau teks privasi yang terlihat di homepage maupun view Index di load mana pun.
- Tidak ada data dari page-data/text view yang dipakai sebagai copy teramati; semua teks di §7 dan §9 berasal dari screenshot.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 ~15:30 Makkah (cara Moy: curl homepage + unduh CSS/JS + bedah python3). Homepage HTTP 200, 21.726 B, 0,64 dtk, `text/html; charset=utf-8`. File yang dibedah: `css/site.css?v=20261119-performance-63` (200, 52.096 B); `js/main.js` (200, 7.928 B); `js/location-clock.js` (983 B); `js/roll.js` (861 B); `js/home.js` (9.576 B); `js/cymatics.js` (36.299 B); `js/reel.js` (4.131 B); `js/deck.js` (14.433 B).

- **Jam New York (r1):** `location-clock.js` — `Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', hour12: true, timeZoneName: 'short' })` → format persis "07:06 AM EST". Update via `setTimeout(update, 60000 - now.getSeconds()*1000 - now.getMilliseconds() + 30)` — satu update per batas menit (tick 60 detik), bukan tiap detik; tidak ada ticking saat tab tersembunyi (`document.hidden` → berhenti). Di HTML: `<time class="site-location__time" data-new-york-time>` (teks awal "Eastern Time", diisi JS).
- **Rotator headline + disc (r2/r3) — satu jam yang sama:** `home.js` — `CYCLE` 5 pola/frasa, disc (cymatics, WebGL) dan baris ke-2 headline berbagi satu siklus; tiap `next()` memicu `reel.go(k-1)`:
  - Siklus (kode, `home.js` + `cymatics.js`): `HOLD = 4.6` detik (pola beristirahat) + `morphTo(i, duration = 2.4)` detik (morph antar pola, easing `easeInOut` kubik) → ≈ 7,0 detik per langkah; siklus penuh 5 pola ≈ 35 detik. Mode default situs adalah converge (`converge: variant !== '1'`): morph dipersingkat jadi `min(2.4, C.out + 0.5) = 1,3` detik, `morph.end` sampai pasir kembali (maks. `C.out 0,8 + C.gather 3,4 = 4,2` detik), lalu `hold = CONVERGE.hold = 3,2` detik → ≈ 7,4 detik per langkah dalam mode default. Hold awal (intro converge): `CONVERGE.gather + 4 = 7,4` detik.
  - 5 frasa siklus (kode): (0) "Your product easier to use." (pola `aster`) → (1) "Your partner in strategy, brand & digital." (`sun`) → (2) "Clear foundations for emerging brands." (`star`) → (3) "Digital experiences that make your value clear." (`mark`, logo) → (4) "Sharper positioning for established brands." (`iris`). Observasi hanya menangkap 3 frasa pertama; frasa ke-4 dan ke-5 ada di kode tapi tidak teramati di screenshot.
  - Transisi huruf rotator (`reel.js`): keluar `duration: 520 ms`, `translateY(-0.3em) rotateX(42deg)`, `blur(7px)`, easing `cubic-bezier(.55, 0, .75, 0)`, stagger `SPREAD_OUT = 240 ms`; masuk `duration: 1150 ms`, `translateY(0.45em) rotateX(-62deg)`, `blur(12px)`, easing `cubic-bezier(.17, .67, .1, .99)` (= `--ease-fast`), delay awal 210 ms + stagger `SPREAD_IN = 440 ms`.
  - Fallback tanpa WebGL: `setInterval(..., 7000)` ms (7 detik) di `home.js` — rotator tetap jalan tiap 7 detik bila engine cymatics gagal.
  - **Konflik dengan observasi, dicatat jujur:** kode mengukur langkah ≈ 7–7,4 detik, sedangkan laporan observasi menyebut frasa "tidak berubah selama idle 20 detik" sehingga interval disimpulkan >20 detik. Kedua angka tidak bisa sama-sama benar untuk kondisi yang sama; kemungkinan engine sempat berhenti (tab tidak aktif/visible, atau intro belum selesai — `is-ready` baru setelah `wait(3200)` ms) saat jeda 20 detik itu, atau WebGL tidak jalan di environment observasi. Nilai kode (≈ 7 detik/langkah) dilaporkan apa adanya; keputusan akhir soal angka interval diserahkan ke parent.
  - Disc: 10 preset pola (`aster`, `lattice`, `bloom`, `mark`, `rings`, `cross`, `star`, `sun`, `weave`, `iris`); morph `easeInOut` kubik; `PUSH = 0.42` detik (lemparan pasir keluar); intro `reveal(2.2)` detik; `strike` saat pointer. Shiver kata headline: `duration: 560 ms`, `delay: i * 18 ms`, easing linear.
- **Panel Index (r5):** `deck.js` — `openIndex`: durasi 1150 ms (900 ms bila `quick`), kartu samping 1270 ms + delay 100 ms + 60 ms × jarak dari kartu aktif, easing `cubic-bezier(.73, 0, 0, 1)` (= `--ease-slow`); `enter` (kembali ke halaman): 1100 ms (950 ms quick). CSS: `.index-backdrop { transition: opacity .9s var(--ease-slow) }` (membuka), `.25s linear .95s` (menutup). Jadi panel Index MEMANG beranimasi (zoom-out halaman jadi kartu, ~1,15 detik) — observasi tidak menangkap geraknya karena screenshot diambil setelah transisi selesai.
- **Hover (r4):** `.theme-toggle__disc { transition: rotate 1.1s var(--ease-slow) }`, hover memutar disc 180° (360° di tema terang); `.mark:hover { scale: 1.04 }` (durasi `--spring-dur: 400 ms`, spring `linear(...)` ζ ≈ 0,69); `.side` (label kiri/kanan: "Iris Lindholm Systems"/"INDEX") — hover TIDAK mengubah `.side` itu sendiri (tidak ada aturan hover untuk `.side` sebagai target; yang beranimasi `.ch__a/.ch__b` hanya di dalam link `.svc__links`/`.gate__mail`, bukan di label homepage). Konsisten dengan observasi: hover INDEX / toggle / "Iris Lindholm Systems" tanpa perubahan terlihat (rotasi disc toggle 1,1 detik terlalu halus/kecil untuk tertangkap — disc hanya 14 px).
- **Monogram (r6):** `.mark { transition: clip-path 1.9s var(--ease-slow) .1s, opacity 1.4s var(--ease-fast) .1s, filter 1.6s var(--ease-fast) .1s, scale var(--spring-dur) var(--spring), translate .95s var(--ease-fast) }`; saat intro `.mark { clip-path: inset(0 50% 0 50%); opacity: 0; filter: blur(8px) }` — monogram muncul lewat clip-path 1,9 detik + opacity 1,4 detik saat intro. Variasi tampilan antar screenshot = transisi intro, bukan gerak berulang. Logo 3D (`logo3d.js`, Three.js) dimuat on-demand untuk halaman About; bila gagal, "flat mark stands in" — konsisten dengan laporan "gagal load/decode" di browser observasi.
- **Intro (tambahan):** `main.js` — `await Promise.race([document.fonts.ready, wait(1500)])` (maks. 1,5 detik), `page.intro(650 ms)` untuk essay aktif, `wait(3200)` ms lalu `is-ready`; `.is-intro .w { transition: opacity 1.5s, filter 1.9s, transform 2s }` (headline masuk 1,5–2 detik, stagger 75 ms/kata); `.is-intro .side .ch__a { transition: transform 1.5s ... calc(.6s + var(--i) * 32ms) }`.
- **Tema:** `applyTheme` — `setTimeout(() => root.classList.remove('is-theming'), 1000)` ms; `.view { transition: background-color 1s var(--ease-faster), color 1s var(--ease-faster) }` (ganti tema 1 detik).
- Easing (token `--ease-*`): `--ease-slow: cubic-bezier(.73, 0, 0, 1)`; `--ease-fast: cubic-bezier(.17, .67, .1, .99)`; `--ease-faster: cubic-bezier(.19, 1, .22, 1)`; `--spring: linear(0, .0778, .2508, ...)` (ζ ≈ 0,69, overshoot 5%), `--spring-dur: 400 ms`.
- Font: `"Sohne", "Helvetica Neue", Helvetica, Arial, sans-serif` (satu-satunya keluarga font situs).
- Warna: terang `--bg: #f3f2ee`, `--fg: #0e0e0e` (oklch); gelap `#000`/`#fff`; aksen `#b43832` (merah bata, dipakai di `.gate__go`? — token di CSS), `#727274`, `#e2e1dc`, `#ececec` (index-bg), `#2d2d2d` (chip), `#171719`.
- Breakpoint: `@media (max-width: 720px), (max-aspect-ratio: 4/5)` (mobile), `@media (hover: hover) and (pointer: fine)`, `@media (pointer: fine)`, `@media (prefers-reduced-motion: reduce)`.
- Radius: 2 px, 7 px, 8 px, 10 px, 12 px, 14 px, 18 px, 26,326 px, 50%, 50 px, 99 px, 999 px.
- Ukuran teks: headline `--headline: clamp(28px, 3.627vw, 64px)` (28–64 px); label `--label: clamp(12px, 1.157vw, 20px)`; plate `--plate: clamp(260px, min(26.04vw, 40.29svh), 640px)`; teks lain 11–70 px.
- Inline style: 11 (`--d: 0..9`, delay stagger reveal). `<style>` blok: 0.
- Sticky/fixed: `.deck { position: fixed; inset: 0 }`, `.site-location { position: fixed }` (jam NY fixed kiri atas). Tidak ada `sticky`.
- Perangkap desimal: "25s/35s/45s/55s/75s/85s/95s" yang muncul di grep mentah adalah artefak dari "1.25s"/"1.35s" dst. (angka setelah titik desimal) — BUKAN durasi puluhan detik. Durasi terpanjang yang benar di CSS: 2 detik (intro headline), 1,9 detik (clip-path monogram).
- CATATAN PEMETAAN §8A:
  - r1 (time, jam New York, Terverifikasi): TERPETAKAN — format `Intl` persis "07:06 AM EST" (`America/New_York`, 2-digit, hour12, `timeZoneName: short`); update sekali per batas menit (tick 60 detik, `setTimeout(60000 - detik*1000 - ms + 30)`), berhenti saat tab tersembunyi. Cocok dengan tick 07:06→07:10 yang teramati.
  - r2 (time, headline baris 2 berputar, Terverifikasi): TERPETAKAN (mekanisme + transisi; interval dengan catatan) — rotator 5 frasa (kode), transisi keluar 520 ms / masuk 1150 ms + stagger 240/440 ms, easing di atas. Interval antar langkah menurut kode ≈ 7,0–7,4 detik (HOLD 4,6 + morph 2,4; mode default converge ≈ 7,4 detik; fallback no-WebGL 7000 ms) — bertentangan dengan kesimpulan observasi ">20 detik". Nilai kode dilaporkan apa adanya; parent yang memutuskan angka interval final.
  - r3 (time, disc tengah morphing, Terverifikasi): TERPETAKAN — engine cymatics WebGL: morph antar preset 2,4 detik (default converge 1,3 detik + gather s.d. 4,2 detik), hold 4,6 detik (converge 3,2 detik), easing `easeInOut` kubik; 10 preset pola; siklus yang sama dengan r2 (tiap `next()` mengganti pola + frasa). Cocok dengan pola yang terus berubah tanpa scroll/klik.
  - r4 (hover, INDEX/toggle/"Iris Lindholm Systems", tanpa perubahan, BELUM): terminal-only — tidak ada aturan hover pada label `.side` homepage; toggle hanya memutar disc 14 px selama 1,1 detik (180°/360°), monogram `scale: 1.04` (400 ms spring) — semuanya terlalu kecil/halus untuk tertangkap, konsisten dengan observasi. Status BELUM tetap.
  - r5 (klik, panel Index muncul tanpa slide/fade tertangkap, BELUM): TERPETAKAN — panel Index MEMANG beranimasi di kode: buka 1150 ms (kartu samping 1270 ms + delay 100 + 60×jarak), tutup/kembali 1100 ms, easing `cubic-bezier(.73,0,0,1)`; backdrop fade 0,9 detik. Observasi melewatkannya karena screenshot diambil setelah transisi selesai. Durasi 1150 ms terukur. **Nilai ini DITOLAK sebagai fill §8A oleh parent — Durasi r5 tetap "tidak tercatat".**
  - r6 (load, monogram bervariasi + laporan decode gagal, BELUM): terminal-only — variasi = transisi intro monogram (clip-path 1,9 detik + opacity 1,4 detik + filter 1,6 detik, delay 0,1 detik); logo 3D Three.js hanya untuk halaman About dan fallback ke flat mark bila gagal — menjelaskan laporan decode gagal. Bukan gerak berulang; status BELUM tetap.
- Fill: r1 (tick 60 detik), r2 (keluar 520 ms / masuk 1150 ms + stagger 240/440 ms; interval tetap "tidak tercatat"), r3 (morph 2,4 detik + hold 4,6 detik, siklus ≈7,0–7,4 detik/langkah; mode default converge morph 1,3 detik + hold 3,2 detik). r4, r5, r6 tetap BELUM, durasi "tidak tercatat".
