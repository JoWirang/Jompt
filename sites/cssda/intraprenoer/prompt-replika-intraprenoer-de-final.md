# Spesifikasi Replika 1:1 — Meridian Studio — https://meridianstudio.example

Gabungan No. 577 (DPS batch 76, CSSDA; DPS #377). Diobservasi live 28 Nov 2026, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada "Experiments", reload 1×, satu halaman kedua dibuka ("Learn more" → dialog di halaman yang sama). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Meridian Studio (judul di daftar "Meridian Studio"; halaman "Farewell").
- URL: https://meridianstudio.example
- Jenis: situs perpisahan konsultan (farewell letter) satu halaman panjang, scroll-driven, transisi siang→malam, dengan dialog "Learn more" di halaman yang sama.
- Bahasa: Inggris (halaman /en/; ada pengalih bahasa "DE").
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Hero langit kuning dengan matahari oranye bermata dan headline putih melengkung "Farewell".
- Transisi scroll siang→malam (langit kuning → biru gelap, matahari tenggelam, bintang muncul).
- Section Experiments (carousel kartu + filter).
- Surat perpisahan panjang dalam chapter bertanggal dengan kolase foto.
- Wordmark bawah (terpotong).
- Halaman sangat panjang dan scroll-driven; beberapa scroll tetap di dalam satu sticky section.

## 3. Warna

- Langit kuning terang, matahari oranye bulat, awan putih.
- Langit malam biru gelap saat di-scroll.
- Section bawah krem dan off-white, teks hitam polos.
- Headline putih besar melengkung, label kecil kapital.
- Kartu foto multicolour.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Headline "Farewell" huruf putih besar melengkung.
- Teks isi hitam polos.
- Label kecil kapital.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom, halaman panjang scroll-driven dengan sticky section.
- Top bar: wordmark kiri, tautan tengah/kanan, pengalih bahasa.
- Hero sticky dengan transisi siang→malam.
- Experiments: filter di atas, kartu berjajar (carousel).
- Surat: chapter bertanggal dengan kartu teks + kolase foto.

## 6. Komponen

- Top bar: "Meridian Studio", "Experiments", "Story", "About us", "More", "DE".
- Cloud badge: "Meridian Studio becomes part of HRpepper in 2027" / "Learn more →".
- Matahari oranye bulat dengan dua mata putih.
- Filter Experiments: "All", "Time", "Collaboration", "Places", "Network".
- Kartu Experiments: "4-Day Week", "Roles, not hierarchies", "Zero email", "Culture Book" — masing-masing dengan "Read more →".
- Chapter surat: "Brief", "2012", "2013 – 2017", "2018 – 2020", "2020 – 2022", "2023 – 2024", "2025 – 2026", "Now", "Thanks", "Us three".
- Dialog HRpepper (second view, halaman sama).
- Wordmark bawah (terpotong "NTRAPRE…").

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Top bar: "Meridian Studio" / "Experiments" / "Story" / "About us" / "More" / "DE"
- Headline: "Farewell"
- Cloud badge: "Meridian Studio becomes part of HRpepper in 2027" / "Learn more →"
- "We're closing this chapter — but not the story."
- "Experiments"
- "What if we tried out work on ourselves first?"
- Filter: "All" / "Time" / "Collaboration" / "Places" / "Network"
- Kartu: "4-Day Week" / "Roles, not hierarchies" / "Zero email" / "Culture Book" — masing-masing "Read more →"
- Surat perpisahan: "DEAR EVERYONE WHO WAS PART OF IT," / "this is our farewell letter. After fourteen years, Meridian Studio ends as an independent consultancy. Before we tell you what comes next, we want to tell you what it was like. With everything that worked. And with everything that went wrong."
- Chapter: "Brief" / "2012" / "2013 – 2017" / "2018 – 2020" / "2020 – 2022" / "2023 – 2024" / "2025 – 2026" / "Now" / "Thanks" / "Us three"
- "2018-2020" / "Holidays at number one in the work charts."
- Dialog: "Meridian Studio becomes part of HRpepper" / "On 1 January 2027 our consulting business becomes part of the renowned Berlin transformation consultancy HRpepper." / ""We're the new ones!" That's what it said on our website and our business cards in the early years. In 2012 we" (terpotong di view)
- Wordmark bawah: "NTRAPRE…" (terpotong)

## 8. Animasi

- Scroll dari hero: langit kuning berubah ke biru gelap malam, bintang muncul, horizon putih melengkung, matahari tenggelam.
- Scroll: bentuk blur bergerak/membesar, kartu Experiments miring dan melebar ke samping.
- Scroll surat perpisahan: kartu dan kolase foto bergeser/susun ulang saat chapter berganti.
- Hover "Experiments" 2×: highlight pill pucat muncul di belakang tautan.
- Klik "Learn more": dialog terbuka di atas halaman yang meredup.
- Tidak ada durasi animasi yang terukur dari observasi browser — durasi terisi hanya dari inspeksi terminal untuk baris 2 dan baris 3 di §8A.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Scroll day→night — langit kuning→biru gelap, matahari tenggelam, bintang | Terverifikasi | tidak tercatat | Transisi scroll-linked; tidak ada satu durasi CSS |
| 2 | Scroll — bentuk blur bergerak/membesar + kartu Experiments miring/melebar | Terverifikasi | 0.9 detik, cubic-bezier(.65,0,.35,1) | Transisi transform kartu; morph saat ganti 0.9 detik |
| 3 | Scroll surat perpisahan — kartu + kolase foto bergeser/susun ulang per chapter | Terverifikasi | 1.1 detik, cubic-bezier(.16,1,.3,1), delay 0.42 detik; veil 0.5 detik ease | Teks chapter masuk dari translateY(40px), opacity 0, blur 8px; veil pergantian chapter 0.5 detik ease |
| 4 | Hover "Experiments" — highlight pill pucat | BELUM | tidak tercatat | Hover state |
| 5 | Klik "Learn more" — dialog terbuka | BELUM | tidak tercatat | Dialog terbuka di atas halaman yang meredup |

Terverifikasi: 3 animasi. Belum: 2 animasi.

## 9. Halaman kedua

- Dialog "Learn more" — halaman sama (bukan alamat baru): klik "Learn more" di cloud badge membuka dialog di atas homepage yang meredup; dialog ditutup dan hero kembali.
- Isi dialog: "Meridian Studio becomes part of HRpepper" / "On 1 January 2027 our consulting business becomes part of the renowned Berlin transformation consultancy HRpepper." / ""We're the new ones!" That's what it said on our website and our business cards in the early years. In 2012 we" (terpotong di view).
- Dialog ini dibangun di build sebagai view kedua (dialog overlay di file yang sama; tombol tutup kembali ke hero).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Chapter "2018 – 2020" (penanda chapter, en dash berspasi) vs "2018-2020" (teks di bagian surat, hyphen tanpa spasi) — keduanya dicatat apa adanya.
- Surat perpisahan: hanya teks pembuka surat dan chapter "2018-2020" ("Holidays at number one in the work charts.") yang terlihat lengkap di screenshot; isi chapter akhir hanya sebagian terlihat.
- Heading footer tidak teramati — tidak dikutip dan tidak dibangun.
- Wordmark bawah terpotong "NTRAPRE…" — dikutip apa adanya, tidak dilengkapi.
- Heading lengkap hero ("Farewell" + kemungkinan teks lain) tidak sepenuhnya terlihat di screenshot — hanya "Farewell" yang dikutip sebagai headline.
- §8A baris 1 (Terverifikasi, tidak tercatat): transisi day→night adalah scroll-linked (JS mengatur variabel --night/--hold dan opasitas .sun-dusk); tidak ada satu durasi CSS untuk transisi itu — nilai terkait (gradien malam, fill 0.8 detik, sun-spin 160/100 detik, sun-sink 2.6 detik ikon panah) hanya kandidat, bukan durasi transisi; keyframe sun-sink adalah animasi ikon panah, BUKAN matahari hero. Di build transisi diimplementasikan sebagai scroll-linked (tanpa durasi tetap).
- §8A baris 2: kartu Experiments — transisi transform 0.9 detik, cubic-bezier(.65,0,.35,1); morph saat ganti (shape-morph) 0.9 detik. Bentuk blur (keyframe fl-move/fl-rot, bg-enter) didefinisikan tapi pemakaiannya tidak ditemukan di CSS — kandidat, belum pasti.
- §8A baris 3: teks chapter masuk 1.1 detik, cubic-bezier(.16,1,.3,1), delay 0.42 detik; veil pergantian chapter 0.5 detik ease. Keyframe shelf-l/shelf-r (foto kolase) didefinisikan tapi pemakaiannya tidak ditemukan di CSS — kandidat untuk kolase foto, belum pasti.
- §8A baris 4 (BELUM): nilai terminal (background 200ms, cubic-bezier(.34,.8,.34,1)) TIDAK diisi ke §8A — baris berstatus BELUM, durasi tetap "tidak tercatat"; di build hover diimplementasikan sebagai hover state tanpa durasi.
- §8A baris 5 (BELUM): nilai terminal (sheet-in 0.7 detik + sheet-settle 1.25 detik, backdrop 0.45 detik ease) TIDAK diisi ke §8A — baris berstatus BELUM, durasi tetap "tidak tercatat"; di build dialog dibuka sebagai overlay tanpa durasi terukur.
- Foto kartu Experiments dan kolase foto surat: di build diganti placeholder berlabel "[Gambar] ..." karena foto asli tidak tersedia sebagai aset; dicatat di laporan-beda.
- Tidak ada video yang main; tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- Heading footer tidak teramati — tidak dikutip dan tidak dibangun.
- Wordmark bawah terpotong "NTRAPRE…" — tidak dilengkapi.
- Isi lengkap chapter akhir surat perpisahan hanya sebagian terlihat — tidak dilengkapi dan tidak dibangun.
- Heading lengkap hero selain "Farewell" tidak sepenuhnya terlihat — tidak dilengkapi.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 716.504 byte. CSS: satu inline `<style>` besar (225.551 byte) + `assets/fonts/fonts-start.css` (14.705 byte, HTTP 200). Satu-satunya JS eksternal: `matter-0.19.0.min.js` (fisika). 112 atribut inline `style`.

- Variabel durasi/easing global (di `:root`): `--dur-fast: 350ms`, `--spring-fast: cubic-bezier(.42,1.67,.21,.9)`; `--dur: 500ms`, `--spring: cubic-bezier(.38,1.21,.22,1)`; `--dur-slow: 650ms`, `--spring-slow: cubic-bezier(.39,1.29,.35,.98)`; `--dur-e-fast: 150ms`, `--effect-fast: cubic-bezier(.31,.94,.34,1)`; `--dur-e: 200ms`, `--effect: cubic-bezier(.34,.8,.34,1)`; `--dur-e-slow: 300ms`, `--effect-slow: cubic-bezier(.34,.88,.34,1)`; `--flip-ease: cubic-bezier(.65,0,.35,1)` (komentar CSS: "Umdrehen, 900ms").
- Durasi (paling sering): `.3s` (37×), `.35s` (27×), `.2s` (26×), `.5s` (25×), `.7s` (22×), `.4s` (22×), `.45s` (14×), `.9s` (14×), `.25s` (12×), `.6s` (12×); durasi panjang: `1.2s` (7×), `1.6s` (6×), `3.4s` (4×), `4.5s` (2×), `6s` (4×).
- Easing: `ease` (103×), `linear` (46×), `ease-in-out` (22×), `cubic-bezier(.3,1.5,.5,1)` (27×), `cubic-bezier(.16,1,.3,1)` (16×), `cubic-bezier(.34,.88,.34,1)` (10×), `cubic-bezier(.3,1.6,.5,1)` (8×), `cubic-bezier(.2,1,.3,1)` (6×), `cubic-bezier(.2,.8,.3,1)` (5×), `cubic-bezier(.34,1.56,.64,1)` (4×), plus varian spring lain.
- @keyframes (65): `m-doze`, `m-wake`, `o-blink`, `o-blink-now`, `o-pop`, `pop-up`, `li-blink`, `shape-morph`, `bg-enter`, `fl-move`, `fl-rot`, `star-blink`, `finger`, `sun-spin`, `sun-flicker`, `tk-i`, `tk-t`, `tk-a`, `tk-p`, `sun-sink`, `pill-float`, `sh-veil`, `sh-text-in`, `shelf-l`, `shelf-r`, `wheel-in`, `wheel-out`, `sheet-in`, `sheet-settle`, `sheet-out`, `bd-in`, `bd-out`, `sm-bob`, `lt-hop`, `lt-write`, `lt-bob`, `lt-blink`, `lt-sway`, `lt-lid`, `lt-peek`, `lt-peek2`, `lt-spin`, `lt-frei`, `lt-tick`, `snd-ask`, `lt-hi`, `lt-nwc`, `lt-nwh`, `lt-orbitf`, `lt-blinkdot`, `sat-spin`, `sat-wave`, `gt-bob`, `lp-fall`, `lp-fall2`, `lg-in`, `lg-out`, `tx-pulse`, `lt-wave`, `lt-blink2`, `more-shine`, `more-ring`.
- Font: `Fraunces` (headline "Farewell", serif), `Urbanist` (sans), `Blinker`, `PT Serif`, `Oliver` (cursive), `Google Sans Flex`, `Noto Serif` (+ SC/JP/Devanagari). `@font-face` di `fonts-start.css`: Blinker, Fraunces, Google Sans Flex, Noto Serif, PT Serif, Urbanist.
- Warna (paling sering): `#24201D` (74×, teks utama), `#fff` (26×), `#000` (21×), `#7087FF` (15×), `#FFDC4E` (12×, kuning langit), `#FFFDF8` (12×), `#FC5555` (8×), `#68E4AF` (8×), `#F6F3EF` (8×), `#245B9B` (7×), `#FFAB46` (6×), `#FFF4C6` (6×), `#E72B37` (6×). Gradien malam `.sun-dusk`: `#0B1026` → `#141B3D` → `#232C55`.
- Breakpoint: `@media (max-width: 379px / 380px / 420px / 460px / 480px / 520px / 560px / 599px / 600px / 640px / 699px / 700px / 759px / 760px / 800px / 820px / 860px / 899px / 900px / 1000px / 1400px)`, `@media (min-width: 700px / 720px / 861px / 1800px / 2200px / 2900px)`, `(hover: none)`, `(pointer: coarse)`, `(prefers-reduced-motion: reduce/no-preference)`, `(prefers-color-scheme: dark)`, `print`, `(max-height: 700px / 860px)`.
- Border-radius: `999px` (38×), `50%` (38×), `14px` (10×), `18px` (8×), `28px` (7×), `16px` (6×), `22px` (5×), `99px` (5×), `10px`/`30px`/`12px` (4×), `6px` (3×); variabel `--r-l`, `--r-m`.
- Ukuran teks: body `17px / line-height 1.55`; H1 `.hero-title` `clamp(3.1rem, 8.6vw, 6rem)`, line-height `.92`, letter-spacing `-.045em`, font-weight 800; huruf "Farewell" (SVG `.sun-word text`) `font-size: 250px`, Fraunces, font-weight 420; caption hero `.sun-cap-t` `clamp(1.45rem, 2.6vw, 2.3rem)`.
- Struktur kunci: hero `.sun-stage` dengan variabel `--night: 110svh`, `--hold: 85svh`; `.sun-dusk` (gradien malam, `opacity: 0` awal); `.sun-star` (bintang, `animation: star-blink var(--b) ease-in-out infinite var(--bd)` — nilai `--b`/`--bd` dibuat JS acak per bintang, template `4–10s` / delay `0–8s`); `.sun-rays i` `sun-spin 160s linear infinite` dan `100s linear infinite reverse` + `sun-flicker 6s ease-in-out infinite`; `.sun-down svg` `sun-sink 2.6s cubic-bezier(.45,0,.55,1) infinite`; `.sun-head path` `transition: fill .8s cubic-bezier(.34,.88,.34,1)`; `.sun-pill` (badge "Learn more", `pill-float 6s ease-in-out infinite`); grid `.more-menu` `repeat(3, ...)`; `.cell .card` `transition: transform .9s var(--flip-ease)`.
- CATATAN PEMETAAN §8A: (1) scroll day→night → kandidat saja: transisi scroll-linked (JS mengatur variabel `--night`/`--hold` dan opasitas `.sun-dusk`); TIDAK ADA satu durasi CSS untuk transisi scroll itu — tetap "tidak tercatat" di §8A. Nilai terkait (kandidat, bukan durasi transisi): gradien malam `.sun-dusk` `#0B1026 → #141B3D → #232C55`; `.sun-head path` `fill .8s cubic-bezier(.34,.88,.34,1)`; sinar matahari `sun-spin 160s / 100s linear infinite` + `sun-flicker 6s ease-in-out infinite`; ikon panah bawah `sun-sink 2.6s cubic-bezier(.45,0,.55,1) infinite`; bintang `star-blink` durasi acak JS 4–10s, `ease-in-out infinite`. Keyframe `sun-sink` adalah animasi ikon panah, BUKAN matahari hero — jangan dipetakan sebagai durasi tenggelamnya matahari. (2) scroll bentuk blur + kartu Experiments → TERPETAKAN (kartu): `.cell .card { transition: transform .9s var(--flip-ease) }` dengan `--flip-ease: cubic-bezier(.65,0,.35,1)`; morph saat ganti: `.cell .card.is-morphing { animation: shape-morph .9s var(--flip-ease) forwards }` — diisi ke §8A: 0.9 detik, cubic-bezier(.65,0,.35,1). Bentuk blur: keyframe `fl-move`/`fl-rot` dan `bg-enter` (scale .35 → 1, blur 14px → 0) DIDEFINISIKAN tapi tidak ditemukan pemakaiannya di CSS inline (kemungkinan dipakai via JS/inline style) — kandidat, belum pasti. Pita warna: `.color-band` `background-color .7s var(--flip-ease)` — kandidat. (3) scroll surat perpisahan → TERPETAKAN: `.sh-slide.is-entering .sh-text > * { animation: sh-text-in 1.1s cubic-bezier(.16,1,.3,1) .42s both }` (dari `translateY(40px)`, opacity 0, blur 8px); veil pergantian chapter `.sh-slide.is-leaving::before { animation: sh-veil .5s ease both }` — diisi ke §8A: 1.1 detik, cubic-bezier(.16,1,.3,1), delay 0.42 detik; veil 0.5 detik ease. Keyframe `shelf-l`/`shelf-r` (foto jatuh/rotasi 62deg) didefinisikan tapi pemakaiannya tidak ditemukan di CSS — kandidat untuk kolase foto, belum pasti. (4) hover "Experiments" → TERPETAKAN di terminal: `.nav a { transition: background var(--dur-e) var(--effect) }` + `.nav a:hover { background: var(--t1) }` — background 200ms, cubic-bezier(.34,.8,.34,1) — TAPI TIDAK diisi ke §8A: baris berstatus BELUM, durasi tetap "tidak tercatat" di §8A. (5) klik "Learn more" dialog → TERPETAKAN di terminal: `dialog.sheet[open] { animation: sheet-in .7s cubic-bezier(.2,1.15,.3,1), sheet-settle 1.25s cubic-bezier(.3,1.25,.4,1) }` (dari `translateY(60px) scale(.9)`, opacity 0) dan backdrop `dialog.sheet::backdrop { animation: bd-in .45s ease }` (blur 12px); tutup: `sheet-out .34s cubic-bezier(.4,0,1,1)`, backdrop `bd-out .38s ease` — TAPI TIDAK diisi ke §8A: baris berstatus BELUM, durasi tetap "tidak tercatat" di §8A.
