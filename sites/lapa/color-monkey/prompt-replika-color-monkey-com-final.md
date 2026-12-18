# Prompt Replika 1:1 — Rule & Space 42 (rulespace42.example)

Replika situs Rule & Space 42 (gabungan No. 422) secara 1:1 dari spesifikasi di bawah ini. Ikuti spesifikasi persis apa adanya: teks verbatim termasuk typo, warna dideskripsikan dengan kata-kata (jangan karang kode hex atau nama font), durasi animasi hanya yang terukur ("tidak tercatat" bila tidak terukur), jangan tambah elemen yang tidak ada di spesifikasi, jangan replika banner cookie/privasi atau pop-up (teksnya hanya ada di §12 spesifikasi). Nilai CSS terukur (durasi, easing, font, token warna) ada di section INSPEKSI TERMINAL di bawah — nilai itu berasal dari file CSS situs, bukan karangan.

---
# Spesifikasi Replika 1:1 — Rule & Space 42 (rulespace42.example)

- Nomor gabungan: 422 (DPS-500 #222)
- Sumber: Lapa
- Jenis: Studio pengecatan sepeda / custom bike paint (Belanda, NL/EN/FR).
- URL: https://rulespace42.example
- Diobservasi live: 27 November 2026 (batch 45, sekitar 19:11–19:31 UTC / 22:11–22:31 Asia/Riyadh). Homepage dimuat 2× (load awal + reload), scroll atas-bawah dan kembali, hover 2× pada elemen kunci, satu halaman kedua dibuka (Projecten — https://rulespace42.example). Tidak ada formulir yang diisi, tidak ada login yang dicoba, tidak ada banner cookie yang diterima atau ditutup.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Rule & Space 42
- Deskripsi: studio pengecatan sepeda — "Bij Rule & Space 42 maken we van jouw fiets een kunstwerk."
- Bahasa tampilan: Belanda (dengan pilihan NL/EN/FR).
- Judul halaman: "Rule & Space 42" (logo tulisan tangan).

## 2. Peta Situs

- Homepage: https://rulespace42.example
- Halaman kedua yang dibuka: Projecten — https://rulespace42.example
- Navigasi: email "hello@rulespace42.example" (kiri, dengan "COLOR" dalam huruf pelangi), "NL EN FR" dan "MENU +" (kanan); tautan footer "Spuiten", "Projecten", "Over ons", "Contact".

## 3. Header & Navigasi

- Bar ticker oranye bergulir di paling atas; di bawahnya header hitam dengan email "hello@rulespace42.example" (dengan "COLOR" dalam huruf pelangi) di kiri dan "NL", "EN", "FR" plus "MENU +" di kanan.
- Teks ticker persis tidak terbaca karena bergerak — hanya §12; yang terkonfirmasi sebagai isi ticker adalah "hello@rulespace42.example" (berulang di ticker).
- Hover (masing-masing 2×): hover "SPUITEN" dan "BEKIJK PROJECTEN" tidak menghasilkan perubahan yang terlihat jelas (lihat §8A #4).
- "MENU" hanya di-hover, tidak diklik — overlay menu TIDAK dibuka (lihat §12); tidak ada menu terbuka yang dibangun.

## 4. Hero

- Latar gelap; tiga foto besar sepeda balap yang dicat berdampingan.
- Logo "Rule & Space 42" gaya tulisan tangan di tengah atas.
- Tombol: "SPUITEN" dan "BEKIJK PROJECTEN".
- Loading: load pertama — layar hitam polos hanya dengan ticker oranye di atas, lalu setelah menunggu sekitar 4 detik foto-foto hero dan teks muncul. Reload berperilaku sama (layar hitam, lalu hero). Pada beberapa paint, browser melaporkan beberapa gambar gagal dimuat/tidak tersedia dan menampilkan kotak hitam di tempat foto sepeda seharusnya; pada scroll berikutnya gambar yang sama termuat dan terlihat.

## 5. Bagian Homepage

- "KUNST OP WIELEN" — paragraf: "Bij Rule & Space 42 maken we van jouw fiets een kunstwerk. Met onze expertise in spuitwerk transformeren we jouw fiets tot een uniek meesterwerk dat perfect past bij jouw stijl en persoonlijkheid." [terpotong — paragraf berlanjut di luar tampilan teks yang terlihat; tidak dilengkapi].
- Strip horizontal kata-kata layanan: "DESIGN", "SPUITEN", "POLIJSTEN", "ASSEMBLEREN".
- "HOE HET WERKT" — bagian proses. Laporan observasi menyebut bagian ini "HET PROCES" — penyebutan itu TIDAK ADA di HTML statis (pencarian "HET PROCES" = 0 hasil; yang benar-benar ada adalah "HOE HET WERKT", judul menu + tombol, 3× di HTML, dengan tautan /proces) dan hanya dicatat di §12; build memakai "HOE HET WERKT". Isi teks bagian ini tidak dikutip verbatim dalam laporan — jangan dikarang (lihat §12).
- "OVER ONS" — isi teks bagian ini tidak dikutip verbatim dalam laporan — jangan dikarang (lihat §12).
- Review besar: "★★★★★", "DANKZIJ JULLIE ZIET MIJN FIETS ER ONGELOOFLIJK UIT!".
- "WAT ONZE KLANTEN ZEGGEN".
- "VEELGESTELDE VRAGEN" — bagian FAQ; jawaban-jawaban FAQ [terpotong] di tampilan teks dan tidak dikutip — jangan dilengkapi (lihat §12).
- Blok kontak "START JOUW PROJECT", tombol "NEEM CONTACT OP".
- Beberapa paragraf panjang [terpotong] di tampilan teks dan tidak dikutip selain heading-heading di atas.

## 6. Projecten (Halaman Kedua)

- URL: https://rulespace42.example
- Layout: header hitam dan ticker oranye yang sama, lalu grid lebar penuh foto-foto sepeda besar (tiga kolom), dengan tile yang di-hover tampak terang dan tile lain meredup, serta caption besar di bawah tile yang di-hover.
- Teks verbatim: "KOM OP TEGEN KANKER – GEERT DE VLIEGER", "hello@rulespace42.example", "NL", "EN", "FR", "MENU", "Wij gebruiken cookies", "AANPASSEN", "WEIGEREN", "ACCEPTEREN".
- Judul-judul proyek pada tile lain tidak terbaca sebagai teks (hanya muncul saat hover) dan tidak dikutip — jangan dikarang (lihat §12).
- Animasi: efek hover terang/redup di atas (lihat §8A #5); durasi tidak tercatat.

## 7. Footer

- Footer hitam dengan logo, navigasi, alamat, dan tautan sosial.
- Teks verbatim: "Rule & Space 42" (logo), "Spuiten", "Projecten", "Over ons", "Contact", "Paleizenstraat 153", "B-1030 Schaarbeek", "Brussel", "hello@rulespace42.example", "+32 475 29 70 33", "BTW BE 0757.727.347", "© Rule & Space 42 — All rights reserved".

## 8. Animasi & Interaksi

- Load: layar hitam lalu hero muncul (sekitar 4 detik) — keterlambatan muat, bukan fade terukur; durasi tidak tercatat (lihat §8A #1).
- Otomatis: ticker oranye — teks bergeser/bergerak horizontal; pemicu: load halaman; elemen: bar atas; efek: teks bergeser horizontal; durasi tidak tercatat (lihat §8A #2).
- Scroll: foto-foto proyek dan heading fade/slide in saat masuk viewport; pemicu: scroll; efek: foto dan teks fade/slide ke dalam tampilan; durasi tidak tercatat (lihat §8A #3).
- Hover "SPUITEN" dan "BEKIJK PROJECTEN" (masing-masing 2×): tidak ada perubahan yang terlihat jelas; durasi tidak tercatat (lihat §8A #4).
- Hover tile grid (halaman Projecten): tile yang di-hover menjadi terang, tile lain meredup; pemicu: hover; elemen: tile foto proyek; efek: perubahan kecerahan/redup; durasi tidak tercatat (lihat §8A #5).
- Tidak ada animasi looping lain selain ticker yang teramati.
- Banner cookie muncul kembali saat reload (teks hanya §12, tidak dibangun).

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Load: layar hitam lalu hero muncul (~4 detik) — keterlambatan muat, bukan fade terukur | Load, seluruh halaman | BELUM TERAMATI | tidak tercatat |
| 2 | Otomatis: ticker oranye — teks bergeser/bergerak horizontal | Otomatis, bar atas | TERVERIFIKASI | tidak tercatat |
| 3 | Scroll: foto proyek + heading fade/slide saat masuk viewport | Scroll, foto + heading | TERVERIFIKASI | tidak tercatat |
| 4 | Hover "SPUITEN"/"BEKIJK PROJECTEN": tidak ada perubahan terlihat | Hover, tombol hero | BELUM TERAMATI | tidak tercatat |
| 5 | Hover tile grid (halaman Projecten): tile terang, tile lain meredup (perubahan kecerahan tanpa gerakan terukur) | Hover, grid Projecten | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 2. Belum teramati: 3.

## 9. Warna & Tipografi

- Latar dan header hitam; ticker oranye terang dan tombol aksen oranye; teks krem/putih pucat; logo script gaya tulisan tangan berwarna putih; heading bagian huruf kapital condensed sangat tebal berwarna krem pucat; body sans-serif kecil yang bersih. Tidak ada kode warna atau nama font yang diberikan di sini.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet (kode hex dan nama font) ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan. Perhatian: oranye ticker + tombol TIDAK terukur sebagai hex dari terminal (nilai variabel merek tidak ada di CSS yang dibedah) — jangan karang.

## 10. Halaman Kedua — Projecten

- URL: https://rulespace42.example (lihat §6 untuk seluruh teks).
- Animasi di sana: efek hover terang/redup pada tile; durasi tidak tercatat.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Ticker oranye di build memakai animasi geser horizontal dengan durasi 20 detik per siklus sebagai stand-in simulasi — nilai asli tidak tercatat (tidak ada keyframes/durasi ticker di CSS situs; gerakan digerakkan JS/GSAP).
- Scroll reveal di build memakai transisi opacity + transform 600ms ease-out sebagai stand-in simulasi — nilai asli tidak tercatat (tidak ada animasi scroll-reveal di CSS situs; kemungkinan digerakkan GSAP ScrollTrigger).
- Layar hitam saat load di build: hero muncul setelah jeda singkat (layar hitam dengan ticker saja) — meniru keterlambatan muat yang teramati; jeda itu BUKAN durasi animasi dan §8A #1 tetap "tidak tercatat".
- Hover tile grid di build: tile yang di-hover menjadi terang, tile lain meredup — perubahan keadaan instan tanpa transisi, sesuai observasi (perubahan kecerahan tanpa gerakan terukur).
- Hover "SPUITEN"/"BEKIJK PROJECTEN" di build tidak memberi perubahan terlihat, sesuai observasi.
- Foto-foto sepeda di build berupa blok placeholder netral berlabel (tidak ada foto asli); tile Projecten yang diberi caption adalah "KOM OP TEGEN KANKER – GEERT DE VLIEGER" (satu-satunya judul tile yang terkonfirmasi).
- Banner cookie TIDAK dibangun (lihat §12).
- Semua tombol/tautan data-dead (tidak berfungsi); tidak ada elemen audio di build.

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Banner cookie — HANYA §12, TIDAK di build. Teks verbatim: "Wij gebruiken cookies", tombol "AANPASSEN", "WEIGEREN", "ACCEPTEREN". Banner berada di kanan bawah sepanjang kunjungan dan muncul kembali saat reload; dibiarkan tak tersentuh, tidak diterima atau ditutup.
- Nama bagian "HET PROCES" menurut laporan — HANYA §12, TIDAK dipakai sebagai heading. Frasa "HET PROCES" tidak ada di HTML statis (0 hasil); yang benar-benar ada adalah "HOE HET WERKT" (judul menu + tombol, 3× di HTML) dengan tautan /proces. Build memakai "HOE HET WERKT".
- Overlay menu TIDAK dibuka (tombol "MENU" hanya di-hover, tidak diklik) — BELUM TERAMATI; tidak ada menu terbuka yang dibangun.
- Teks ticker persis tidak terbaca (bergerak) — BELUM TERAMATI; jangan dikarang. Yang terkonfirmasi sebagai isi ticker hanyalah "hello@rulespace42.example" (berulang di ticker).
- Paragraf panjang dan jawaban FAQ [terpotong] di tampilan teks — BELUM TERAMATI, tidak dilengkapi.
- Isi teks bagian "HOE HET WERKT" dan "OVER ONS" tidak dikutip verbatim dalam laporan — BELUM TERAMATI, tidak dikarang.
- Judul proyek di tile Projecten lain hanya muncul saat hover — BELUM TERAMATI, tidak dikarang.
- Halaman "SPUITEN" tidak dibuka — BELUM TERAMATI.
- Beberapa foto gagal dimuat pada beberapa paint (kotak hitam di tempat foto) — perilaku loading browser, bukan animasi.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://rulespace42.example — dicek terminal 27 Nov 2026 ~22:40–23:00 Makkah, homepage 64.578 byte, HTTP 200, 1 file CSS (108.548 karakter, CSS shared Webflow + utilitas Relume, sebagian besar generik, bukan khusus halaman ini) + 5 blok `<style>` inline (924 + 947 + 261 + 3.728 + 228 karakter). Total CSS yang dibedah: ~113.600 karakter.
- Font: **neue-haas-grotesk-display, sans-serif** (×24) — heading/body utama; **Humane, Impact, sans-serif** (×12) — huruf condensed raksasa (display); **stratos, sans-serif** (×5); **Rolest, Arial, sans-serif** (×3, + `@font-face`: Rolest, Humane); **webflow-icons** (×2) — font ikon Webflow.
- Warna token (hex): 63 unik, 204 kemunculan — sebagian besar token default Webflow/Relume, bukan palet khusus situs ini. Teratas: `#0000` ×30 (transparan), `#fff` ×24, `#000` ×9, `#0000001a` ×8, `#fff0` ×8, `#d8d6ce` ×8 (krem), `#3898ec` ×7 (biru default Webflow), `#222` ×7, `#ddd` ×6, `#ccc` ×5, `#0f1316` ×4, `#fafafa` ×3. Variabel warna merek (Relume): `--base-color-brand--tomato`, `--base-color-brand--emerald`, `--base-color-brand--risd-blue`, `--base-color-brand--saffron` — **nilai hex variabel-variabel ini tidak ada di file CSS yang dibedah** (didefinisikan di tempat lain / JS Webflow). Oranye ticker + tombol karenanya **tidak terukur sebagai hex dari terminal** — jangan karang.
- Durasi & easing (terukur dari CSS):
  | Elemen / konteks | Durasi | Easing | Sumber |
  |---|---|---|---|
  | `transition: background-color .1s, color .1s` | **100ms** | — | file CSS shared |
  | `transition: transform .2s cubic-bezier(.19,1,.22,1)` | **200ms** | cubic-bezier(.19,1,.22,1) | file CSS shared |
  | `transition: all .3s` | **300ms** | — | file CSS shared |
  | `transition: color .4s cubic-bezier(.645,.045,.355,1)` | **400ms** | cubic-bezier(.645,.045,.355,1) | file CSS shared |
  | `transition-duration: .55s` | **550ms** | — | file CSS shared |
  | `animation: .8s linear infinite spin` (utilitas Webflow generik) | **800ms**/siklus, infinite | linear | file CSS shared |
  | Blok inline 1 (menu): `.menu-link:hover .menu-link-heading` — `transition-delay: 0.1s` (**100ms**), `transition: transform 0.4s var(--cubic-default)` | **400ms** (delay 100ms) | var(--cubic-default) — nilainya tidak terdefinisi di CSS yang dibedah | blok `<style>` inline |
  | Blok inline 1 (menu): `.text-link::after` — `transition: transform 0.4s var(--cubic-default)` (underline menu) | **400ms** | var(--cubic-default) | blok `<style>` inline |
  | Blok inline 4 (kartu): `transition: opacity 0.3s` pada konten kartu aktif/nonaktif | **300ms** | — | blok `<style>` inline |
  | Blok inline 0, 2, 3: **tidak ada durasi** (blok 3 hanya definisi warna `#4d65ff` + aturan sembunyi responsif) | — | — | blok `<style>` inline |
- Easing lain: `cubic-bezier(.645,.045,.355,1)` ×8; `cubic-bezier(.19,1,.22,1)` ×3; `cubic-bezier(.65,.05,0,1)` ×3; `cubic-bezier(.215,.61,.355,1)` ×1; `linear` ×2 (spin).
- Keyframes (1): `spin` — putar 360°, **800ms linear infinite** (utilitas Webflow generik).
- **Ticker oranye:** elemen ticker memakai class `section-marquee` / `service_marquee` di HTML, tetapi **tidak ada keyframes marquee/ticker di file CSS maupun di blok inline** — gerakannya digerakkan JS (GSAP 3.12.5 + ScrollTrigger + Lenis dimuat di halaman; file JS situs `color-monkey.1eb83d8d.55436351014e5ca6.js` hanya 1.627 byte dan tidak berisi definisi marquee). **Durasi/kecepatan ticker tidak terukur dari terminal.**
- Layout: breakpoint `@media screen and (max-width: 767px)` ×4; `(max-width: 479px)` ×4; `(max-width: 991px)` ×3; `(min-width: 768px)` ×1 (skala Webflow standar). Radius: `0` ×7, `.25rem` ×5, `.125rem` ×3, `50%` ×2, `100%` ×1, `3px` ×1, `2px` ×1, `.5rem` ×2, `1rem` ×1, `100px` ×1, `100rem` ×2, `200rem` ×1, `100vw` ×1. Ukuran teks: `1.125rem` ×9, `1rem` ×7, `14px` ×6, `1.25rem` ×6, `6.25rem` ×6, `.875rem` ×5, `18px` ×4, `2rem` ×4, `1.5rem` ×3, `15rem` ×3 (display raksasa), `5rem` ×3, `24px` ×2, `3rem` ×2, `.75rem` ×2, `2em`, `1em`. H1: tidak ada `<h1>` dengan teks headline yang terisolasi di HTML (heading besar memakai class display `Humane`); aturan `.heading-style-h1` ada di CSS (ukuran mengikuti skala `6.25rem`/`15rem` — tidak bisa dipastikan mana yang dipakai hero, jangan dipaksakan). Container: `max-width: 1600px` ×4, `80rem` ×3, `940px` ×1 (standar Webflow `.w-container`). Grid: `display: grid` ×28; `grid-template-columns: 1fr 1fr` ×18, `1fr` ×12, `1fr 1fr 1fr` ×5, `1fr 1fr 1fr 1fr` ×1. Inline style: 20 atribut `style=` di homepage; tidak ada yang berisi `transition`/`animation` (hanya posisi/ukuran).
- Kaitan dengan §8A:
  - §8A #1 (load: layar hitam lalu hero muncul ~4 detik) — BELUM TERAMATI, tetap tidak tercatat. Tidak ada durasi preloader/reveal di CSS; ~4 detik adalah keterlambatan muat, bukan animasi terukur.
  - §8A #2 (otomatis: ticker oranye bergeser horizontal) — TERVERIFIKASI, tetap tidak tercatat. Ticker terkonfirmasi ada (`section-marquee`/`service_marquee`), tapi **tidak ada durasi/kecepatan di CSS** (digerakkan GSAP/JS) — jangan karang angka.
  - §8A #3 (scroll: foto proyek + heading fade/slide) — TERVERIFIKASI, tetap tidak tercatat. Tidak ada animasi scroll-reveal di CSS (transisi yang ada hanya 100–550ms untuk hover/warna, bukan reveal). Scroll reveal kemungkinan digerakkan GSAP ScrollTrigger (JS) — durasi tidak terukur dari terminal.
  - §8A #4 (hover "SPUITEN"/"BEKIJK PROJECTEN": tanpa perubahan) — BELUM TERAMATI, tetap tidak tercatat. Konsisten — tidak ada transisi hover yang terikat spesifik ke kedua tombol itu di CSS.
  - §8A #5 (hover tile Projecten: tile terang, lain meredup) — BELUM TERAMATI, tetap tidak tercatat. Kandidat kasar: transisi opacity kartu **300ms** (blok inline 4) adalah satu-satunya durasi opacity kartu di CSS — tapi tidak terbukti terikat ke efek brighten/dim tile Projecten → jangan dipaksakan; tetap "tidak tercatat".
  - Di luar §8A: hover menu besar — heading menu bergeser `transform 0.4s` (delay 100ms), underline link `transform 0.4s`; spin utilitas **800ms** linear infinite (tidak terpakai sebagai efek terlihat di homepage).
- CEK FABRIKASI (terminal): "KUNST OP WIELEN" ✅ ada (teks heading di HTML). "hello@rulespace42.example" ✅ ada. "hello@rulespace42.example" ✅ ada. "Wij gebruiken cookies" ✅ ada. "SPUITEN" / "BEKIJK PROJECTEN" ✅ ada. ⚠️ **"HET PROCES" TIDAK ADA di HTML statis.** Pencarian case-insensitive untuk frasa "HET PROCES" = 0 hasil; kata "PROCES" hanya muncul di URL `/proces` dan nama class, sementara teks yang benar-benar ada adalah **"HOE HET WERKT"** (judul menu + tombol, 3× di HTML). Daftar heading h1–h3 di HTML hanya: "KUNST OP WIELEN", "Ready to start?", "WAAROM KIES …" — tidak ada "HET PROCES". **Drafting: jangan pakai "HET PROCES" sebagai heading; pakai "HOE HET WERKT" yang terkonfirmasi, dan "HET PROCES" hanya §12.** Teks ticker persis memang tidak bisa diverifikasi (bergerak + tidak ada di CSS) — konsisten dengan catatan laporan sendiri (§12).

---

## GENERATION PROMPT

Bangun replika 1:1 situs Rule & Space 42 sebagai satu file `index.html` mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar/video/audio) dari spesifikasi di atas. Tampilkan halaman berlatar hitam: bar ticker oranye di paling atas dengan teks "hello@rulespace42.example" berulang yang bergeser horizontal (animasi 20 detik per siklus sebagai stand-in simulasi — nilai asli tidak tercatat); header hitam dengan "hello@rulespace42.example" di kiri dan "NL EN FR" plus "MENU +" di kanan (tanpa menu terbuka); hero dengan logo tulisan tangan "Rule & Space 42" di tengah atas, tiga foto sepeda placeholder besar berdampingan, dan tombol "SPUITEN" dan "BEKIJK PROJECTEN" (tanpa perubahan saat hover); bagian "KUNST OP WIELEN" dengan paragraf verbatim + penanda [terpotong]; strip kata layanan "DESIGN / SPUITEN / POLIJSTEN / ASSEMBLEREN"; bagian "HOE HET WERKT" (BUKAN "HET PROCES"); bagian "OVER ONS"; review "★★★★★" + "DANKZIJ JULLIE ZIET MIJN FIETS ER ONGELOOFLIJK UIT!"; "WAT ONZE KLANTEN ZEGGEN"; "VEELGESTELDE VRAGEN" (heading saja, tanpa jawaban yang dikarang); blok "START JOUW PROJECT" + tombol "NEEM CONTACT OP"; bagian Projecten di bawahnya (grid tiga kolom tile placeholder, tile yang di-hover terang dan tile lain meredup secara instan, caption "KOM OP TEGEN KANKER – GEERT DE VLIEGER" di bawah tile yang di-hover); footer hitam dengan logo "Rule & Space 42", tautan "Spuiten / Projecten / Over ons / Contact", "Paleizenstraat 153", "B-1030 Schaarbeek", "Brussel", "hello@rulespace42.example", "+32 475 29 70 33", "BTW BE 0757.727.347", "© Rule & Space 42 — All rights reserved". JANGAN bangun banner cookie ("Wij gebruiken cookies" / AANPASSEN / WEIGEREN / ACCEPTEREN — hanya §12). Semua teks verbatim dari spesifikasi, huruf kapital ditulis persis huruf besar (jangan pakai CSS text-transform). Warna memakai nama warna CSS deskriptif (bukan kode hex); font memakai keluarga generik sans-serif.
