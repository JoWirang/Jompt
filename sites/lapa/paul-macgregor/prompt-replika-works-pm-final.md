# Prompt Replika 1:1 — Forma Studio Craft (formastudiocraft.example)

Replika situs Forma Studio Craft (gabungan No. 425) secara 1:1 dari spesifikasi di bawah ini. Ikuti spesifikasi persis apa adanya: teks verbatim termasuk typo, warna dideskripsikan dengan kata-kata (jangan karang kode hex atau nama font), durasi animasi hanya yang terukur ("tidak tercatat" bila tidak terukur), jangan tambah elemen yang tidak ada di spesifikasi, jangan replika banner cookie/privasi atau pop-up (teksnya hanya ada di §12 spesifikasi). Nilai CSS terukur (durasi, easing, font, token warna) ada di section INSPEKSI TERMINAL di bawah — nilai itu berasal dari file CSS situs, bukan karangan.

PERHATIAN: baris intro "Hello. I'm a UK based designer. I mostly design websites and digital products for big tech companies" dibangun HANYA di tampilan About, BUKAN di homepage (string itu ada di `js/views/about.js`, bukan di kode homepage). Judul proyek homepage BUKAN teks halaman — jangan karang judul proyek; bangun kolom foto hanya dengan teks di dalam foto yang terbaca.

---
# Spesifikasi Replika 1:1 — Forma Studio Craft (formastudiocraft.example)

- Nomor gabungan: 425 (DPS-500 #225)
- Sumber: Lapa
- Jenis: Portofolio personal seorang desainer berbasis UK ("Works — Forma Studio Craft").
- URL: https://formastudiocraft.example
- Diobservasi live: 27 November 2026 (batch 45, 19:11–19:31 UTC / 22:11–22:31 Asia/Riyadh). Homepage dimuat 2× (load awal + reload), di-scroll dari atas ke bawah dan kembali, hover 2× pada elemen kunci, satu halaman kedua dibuka (About — https://formastudiocraft.example). Tidak ada formulir yang diisi, tidak ada login yang dicoba, tidak ada banner cookie yang diterima atau ditutup.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Forma Studio Craft
- Deskripsi: portofolio personal yang sangat minimal; homepage berupa satu kolom panjang berisi foto-foto proyek yang sangat besar, hampir tanpa teks di antaranya.
- Bahasa tampilan: Inggris.
- Judul halaman: "Works — Forma Studio Craft" (dari `<title>` yang terkonfirmasi di terminal; judul ini tidak dikutip dalam laporan observasi).

## 2. Peta Situs

- Homepage: https://formastudiocraft.example
- Halaman kedua yang dibuka: About — https://formastudiocraft.example
- Navigasi: "Works" (kiri), "Index / About" (kanan).

## 3. Header & Navigasi

- Top bar: "Works" di kiri; "Index" dan "About" di kanan.
- Hover (masing-masing 2×): hover "About" memunculkan garis bawah; hover "Index" tidak menunjukkan perubahan yang jelas.

## 4. Hero

- Tidak ada hero teks di homepage. Viewport pertama menampilkan kolom putih kosong yang besar di kiri (teks intro dan gambar pertama sedang dimuat) dan foto-foto proyek besar.
- Baris intro "Hello. I'm a UK based designer. I mostly design websites and digital products for big tech companies" ada di teks halaman menurut laporan, tetapi TIDAK terlihat di tangkapan layar atas (tampaknya berada di luar viewport pertama / di luar layar). Baris ini TIDAK dibangun di homepage — baris ini milik halaman About (lihat §11 dan §6).

## 5. Bagian Homepage

- Homepage adalah satu kolom panjang berisi foto-foto proyek yang sangat besar, satu demi satu, hampir tanpa teks di antaranya: sebuah potret hitam-putih, sebuah foto "Polaroid", sebuah foto billboard Linear, sebuah foto mobil, sebuah foto Tumblr, dan seterusnya.
- Judul proyek homepage BUKAN teks halaman (judul-judul itu ada di dalam foto, sebagian besar tidak terbaca) — tidak ada satu pun judul proyek yang dikarang (lihat §12).
- Teks yang terlihat DI DALAM foto proyek (verbatim, hanya yang terbaca):
  - "Polaroid"
  - "Catherine Losing 01 28"
  - "Fix bugs. Ship code. Zero issues."
  - "Linear"
  - "API auth error" (di dalam layar yang difoto)
  - "Tumblr"
  - "We Are"
  - "S E [terpotong]" — sisa teks di dalam foto tidak terbaca dan tidak dikutip.
- Tidak ada harga, jumlah, atau nama proyek lain yang terlihat selain yang di atas.
- Tombol lingkaran hitam (panah, tanpa label) yang menempel di kanan bawah; panahnya berubah dari mengarah ke bawah menjadi mengarah ke atas setelah scroll.

## 6. About (Halaman Kedua)

- URL: https://formastudiocraft.example
- Layout: top bar yang sama, lalu layout dua kolom — kolom kiri putih kosong yang sempit dan kolom kanan lebar berisi bagian-bagian teks polos.
- Teks terlihat, verbatim:
  - "Works", "Index", "About"
  - "Hello. I'm a UK based designer. I mostly design websites and digital products for big tech companies"
  - "Clients"
  - "Airbnb, Banked, Citi, DeepMind, F37, Google, Linear, Microsoft, SuperHi, Tumblr, Twitter."
  - "Studios"
  - "Design Studio, Eight Inc, Koto, Nomad, R/GA."
  - "Books"
  - "Counterprint – Abstract Logos"
  - "Counterprint – Nature Logos"
  - "Gestalten – Dataflow"
  - "Laurence King – Numbers in Design"
  - "Visuelle – Edition 3"
  - "Shows"
  - "Aram Gallery – Unread Messages"
  - "Kemistry – US Election"
  - "Featured"
  - "Apple, Awwwards, BBC, Computer Arts, Design Week, Dezeen, Form Fifty Five, Hover States, It's Nice That, Offscreen, Site Inspire, The Guardian, US Senate, Visuelle, Wired."
  - "Contact"
  - "hello@formastudiocraft.example"
  - "Follow"
  - "Instagram, Savee, Threads, Twitter."
  - "Products"
  - "Easings, OnSite, RollCall."
- Animasi: tidak ada yang teramati di halaman About selain panah tombol scroll yang sama; durasi tidak tercatat.

## 7. Footer

- TIDAK ada teks footer yang terlihat di homepage — footer tidak dibangun (lihat §12). Halaman About juga tidak menampilkan footer dalam laporan.

## 8. Animasi & Interaksi

- Scroll / lazy loading: setiap foto proyek besar muncul/fade in saat masuk viewport; foto-foto di bawah halaman muncul saat di-scroll ke arahnya (lazy loading); durasi tidak tercatat.
- Scroll: tombol lingkaran hitam di kanan bawah — panahnya berubah dari mengarah ke bawah menjadi mengarah ke atas saat scroll; ini ganti ikon, tanpa gerakan terukur; durasi tidak tercatat.
- Hover (masing-masing 2×): "About" memunculkan garis bawah; "Index" tidak menunjukkan perubahan yang jelas; perubahan instan, tanpa gerakan terukur; durasi tidak tercatat.
- Load: kedua load instan — halaman putih, navigasi, dan foto-foto pertama muncul segera pada load awal maupun reload, tanpa preloader atau layar kosong.
- Tidak ada animasi looping, berurutan, atau mikro yang teramati selain yang di atas.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Scroll: foto proyek besar muncul/fade saat masuk viewport (lazy loading) | Scroll, tiap foto proyek | TERVERIFIKASI | tidak tercatat |
| 2 | Scroll: tombol bulat hitam kanan bawah — panah berubah bawah→atas saat scroll (ganti ikon, tanpa gerakan terukur) | Scroll ke bawah lalu ke atas, tombol kanan bawah | BELUM TERAMATI (ganti ikon, tanpa gerakan terukur) | tidak tercatat |
| 3 | Hover "About": garis bawah muncul; "Index": tidak ada perubahan jelas (perubahan instan, tanpa gerakan terukur) | Hover 2×, navigasi | BELUM TERAMATI (perubahan instan, tanpa gerakan terukur) | tidak tercatat |

Terdokumentasi: 1. Belum teramati: 2.

## 9. Warna & Tipografi

- Latar putih polos; teks hitam; foto hitam-putih dan foto berwarna penuh; tombol scroll lingkaran hitam di kanan bawah.
- Sans-serif bersih berbobot regular untuk navigasi dan baris intro; teks di dalam foto adalah bagian dari gambar.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet (kode hex dan nama font) ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan.

## 10. Halaman Kedua — About

- URL: https://formastudiocraft.example (lihat §6 untuk seluruh teks).
- Animasi di sana: tidak ada yang teramati selain panah tombol scroll yang sama.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Baris intro "Hello. I'm a UK based designer. I mostly design websites and digital products for big tech companies" dibangun HANYA di tampilan About, BUKAN di homepage. Alasannya (terkonfirmasi terminal): string itu TIDAK ADA di kode homepage (`home.html`, `js/works.js`, `js/views/index.js`) — string itu ada di `js/views/about.js` (view halaman About). Laporan sendiri mencatat baris itu "tidak terlihat di screenshot atas" dan "tampaknya di luar viewport pertama". Di homepage baris itu hanya dicatat §12.
- Judul proyek homepage BUKAN teks halaman — hanya teks yang ada di dalam foto yang dibangun, dan hanya yang terbaca ("Polaroid", "Catherine Losing 01 28", "Fix bugs. Ship code. Zero issues.", "Linear", "API auth error", "Tumblr", "We Are", "S E [terpotong]"). Sisa teks di dalam foto yang tidak terbaca tidak dikarang.
- Foto-foto proyek di build berupa placeholder netral (blok abu-abu) tanpa foto asli; homepage asli me-render 39 section gambar (terkonfirmasi di `js/views/index.js`), sedangkan build menampilkan kolom perwakilan berisi 7 placeholder foto — jumlah placeholder bukan klaim jumlah proyek asli.
- Tombol scroll di build: lingkaran hitam tetap di kanan bawah; panah mengarah ke bawah saat di atas halaman dan berubah menjadi panah ke atas setelah scroll; klik saat panah ke atas kembali ke atas halaman, klik saat panah ke bawah menggulir ke bawah. Perubahan panah instan (tanpa gerakan), sama seperti yang teramati.
- Scroll reveal di build memakai animasi fade 0,6 detik sebagai stand-in simulasi — nilai asli tidak tercatat (transisi opacity generik 200–600ms ada di CSS tapi tidak terikat spesifik ke foto proyek — lihat section INSPEKSI TERMINAL).
- Elemen screensaver melayang (`.screensaver`, `MoveLeftRight` 20000ms + `MoveUpDown` 16500ms — terukur di CSS) TIDAK dibangun di build, karena elemen itu tidak teramati dalam laporan observasi; hanya dicatat di section INSPEKSI TERMINAL dan §12.
- Tidak ada footer di build (tidak ada footer yang terlihat di homepage).
- Tautan "Index" adalah tautan data-dead di build (halaman Index tidak dibuka saat observasi — lihat §12).
- Tidak ada banner cookie di build (tidak ada yang teramati di situs asli).
- Semua tombol/tautan data-dead (tidak berfungsi); tidak ada elemen audio di build.

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- TIDAK ada footer yang terlihat di homepage — jangan dikarang.
- Judul proyek homepage BUKAN teks halaman (hanya teks di dalam foto, sebagian besar tidak terbaca) — jangan dikarang. Hanya teks di dalam foto yang terbaca yang dibangun (§5).
- Baris intro "Hello. I'm a UK based designer. I mostly design websites and digital products for big tech companies" tidak terlihat di tangkapan layar atas homepage (di luar viewport pertama) — baris itu dibangun sebagai teks di tampilan About saja; di homepage hanya dicatat di sini.
- Halaman Index tidak dibuka (hanya di-hover, tidak dibuka) — BELUM TERAMATI.
- TIDAK ada banner cookie yang teramati — jangan dibangun.
- Screensaver melayang (`.screensaver` 192×54px, `MoveLeftRight` 20s/siklus + `MoveUpDown` 16.5s/siklus, linear infinite) terukur di CSS situs tapi tidak teramati dalam laporan observasi — kemungkinan tidak terlihat/aktif saat observasi, atau hanya muncul saat idle. Tidak dibangun di build.
- Teks di dalam foto selain yang tercantum di §5 tidak terbaca di tangkapan layar — BELUM TERAMATI, tidak dikarang.
- Tidak ada harga, jumlah, atau nama proyek lain yang terlihat selain yang tercantum di §5.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://formastudiocraft.example — dicek terminal 27 Nov 2026 ~22:40–23:00 Makkah, homepage 9.045 byte, HTTP 200, 1 file CSS (`./css/works.css`, 27.674 karakter). Font Google: `Inter:wght@300;400` (link eksternal, bukan file CSS situs). Tidak ada blok `<style>` inline. Atribut `style=` di HTML: 0. **Homepage adalah shell SPA**: `<body>` hampir kosong (nav + container kosong), seluruh konten (intro, 39 section gambar) di-render JS dari `js/works.js` (15.493 byte) + `js/views/index.js` (14.546 byte) + view per proyek.
- Font: **Inter, sans-serif** ×3 — satu-satunya font situs (Google Fonts `Inter` weight 300 + 400). Tidak ada `@font-face` di `works.css`.
- Warna token (hex): 17 unik, 23 kemunculan: `#ffffff` ×3, `#11111f` ×3 (hitam pekat), **`#7856F5` ×2 (ungu — aksen)**, `#292935` ×2, `#99999a` ×1, `#f1f2f6` ×1, `#F9F7FF` ×1, `#F2EFFF` ×1, `#E5DEFF` ×1, `#F3F3F4` ×1, `#1C1835` ×1, `#211C41` ×1, `#312862` ×1, `#CFCFD2` ×1, `#11111a` ×1. (Variabel `--primary`, `--accent`, `--primary-light` dipakai luas; nilainya tidak terurai di file ini.)
- Durasi — token di `transition`/`animation`:
  | Token | ms | × | Dipakai di |
  |-------|----|---|------------|
  | `0.2s` | 200 | 1 | `transition: opacity 0.2s cubic-bezier(0.65,0.05,0.36,1)` |
  | `0.4s` | 400 | 1 | `transition: opacity 0.4s ease-in-out` |
  | `0.45s` | 450 | 2 | `transition: opacity 0.45s ease-in-out` |
  | `0.5s` | 500 | 4 | `transition: all 0.5s cubic-bezier(0.65,0.05,0.36,1)` (termasuk tombol `.fab`) |
  | `0.6s` | 600 | 4 | `transition: height 0.6s cubic-bezier(0.65,0.05,0.36,1), opacity 0.6s …` |
  | `16.5s` | 16500 | 1 | `animation: MoveUpDown 16.5s linear infinite` (`.screensaver-inner-container`) |
  | `20s` | 20000 | 1 | `animation: MoveLeftRight 20s linear infinite` (`.screensaver`) |
- Rincian penting:
  - Tombol scroll (`.fab`, fixed kanan bawah): `transform: translateY(88px)` (state tersembunyi) + `transition: all 0.5s cubic-bezier(0.65,0.05,0.36,1)` — **500ms** untuk muncul/hilang + ganti panah.
  - Screensaver: elemen `.screensaver` (192×54px) bergerak horizontal bolak-balik **20s**/siklus (`translateX(0)` → `translateX(calc(100vw - 188px))` di 50%), di dalamnya `.screensaver-inner-container` (58px) bergerak vertikal **16.5s**/siklus (`translateY(0)` → `translateY(calc(100vh - 54px))`) — elemen dekoratif yang melayang seperti screensaver DVD. Tidak ada padanannya di §8A (laporan tidak mencatat elemen bergerak ini — kemungkinan tidak terlihat/aktif saat observasi, atau hanya muncul saat idle).
  - Transisi opacity generik 200/400/450/600ms pada elemen intro/gambar (fade-in konten saat render/scroll — tidak terikat ke elemen spesifik bernama di CSS).
- Easing: `cubic-bezier(0.65,0.05,0.36,1)` ×5 (easing utama situs); `ease-in-out` ×6; `linear` ×2 (screensaver).
- Keyframes (2):
  | Nama | Isi |
  |------|-----|
  | `MoveUpDown` | `0%, 100% { transform: translateY(0) }` → `50% { transform: translateY(calc(100vh - 54px)) }` — **16.5s linear infinite** |
  | `MoveLeftRight` | `0%, 100% { transform: translateX(0) }` → `50% { transform: translateX(calc(100vw - 188px)) }` — **20s linear infinite** |
- Layout: breakpoint `@media only screen and (max-width: 1279px)` ×1; `(max-width: 1023px)` ×1; `(max-width: 767px)` ×1; `(max-width: 559px)` ×1; `(max-width: 439px)` ×1; `(max-height: 679px)` ×1; `(min-width: 1921px)` ×1; radius `0px` ×3, `28px` ×2, `30px` ×1; ukuran teks `28px` ×5, `20px` ×3, `24px` ×3, `40px` ×2, `48px` ×1, `100%` ×1 (intro/navigasi memakai 20–28px; tidak ada H1 raksasa — sesuai halaman yang hampir tanpa teks).
- H1: **tidak ada `<h1>` di homepage** (nav memakai `<button class="nav-item">Works</button>`; judul halaman hanya di `<title>Works - Forma Studio Craft</title>`).
- Container: `max-width: 640px` ×4, `1920px` ×2; `.wide-outer-container` / `.wide-inner-container` + keyline grid vertikal (7 kolom garis).
- Grid: `display: grid` ×0 — layout memakai kolom flex/lebar persen (`.intro-column` 50%).
- Inline style: 0 atribut `style=` di homepage; tidak ada `transition`/`animation` di `index.js` (animasi fade konten diatur lewat class CSS + JS, tanpa nilai inline).
- CEK FABRIKASI:
  - "Works" / "Index" / "About" (nav) ✅ ada di HTML. "hello@formastudiocraft.example" ✅ ada (di `js/views/about.js`).
  - ⚠️ **Baris intro "Hello. I'm a UK based designer. I mostly design websites and digital products for big tech companies" TIDAK ADA di kode homepage** — tidak ada di `home.html`, `js/works.js`, maupun `js/views/index.js` (view homepage, 39 section). String itu **ada di `js/views/about.js`** (view halaman About): `<p>Hello. I'm a UK based designer. I mostly design websites and digital products for big…`. Laporan sendiri mencatat baris itu "tidak terlihat di screenshot atas" dan "tampaknya di luar viewport pertama". Penjelasan paling mungkin: browser observasi menampilkan teks itu dari view About yang ikut termuat, atau laporan salah mengaitkannya ke homepage. **Drafting: baris intro itu SAH sebagai teks situs (ada di About), tapi JANGAN diletakkan di homepage — letakkan di halaman About; di homepage hanya §12.**
  - "Polaroid" / "Catherine Losing 01 28" ❌ tidak ada di kode — tetapi laporan sendiri menyatakan teks-teks itu **ada di dalam foto** (bukan teks halaman), jadi konsisten, **bukan flag karangan**. Daftar gambar homepage terkonfirmasi di `index.js` (`images/intro-circus-01.jpg`, `images/linear-31.jpg`, `images/intro-tumblr-01.jpg`, `images/f37-05.jpg`, dst.) — proyek Linear/Tumblr/Twitter/RollCall/DeepMind/F37/Easings/Koto terkonfirmasi sebagai rute di `works.js`.
- Kaitan dengan §8A:
  - §8A #1 (scroll: foto proyek besar muncul/fade saat masuk viewport, lazy loading) — TERVERIFIKASI, tetap tidak tercatat. Kandidat: transisi opacity generik **200/400/450/600ms** ada di CSS, tapi tidak ada yang terikat spesifik ke foto proyek (tidak ada class reveal bernama) → tetap "tidak tercatat"; drafting boleh mencatat kisaran 200–600ms sebagai kandidat kasar dengan catatan ini. Lazy loading terkonfirmasi (`loading: "lazy"` di JS render).
  - §8A #2 (scroll: tombol bulat hitam — panah berubah bawah→atas) — BELUM TERAMATI, tetap tidak tercatat. Kandidat kuat: `.fab` — `transition: all 0.5s cubic-bezier(0.65,0.05,0.36,1)` = **500ms** (muncul/hilang dengan `translateY(88px)`). Ganti ikon panahnya sendiri tidak punya durasi (ganti state), tapi gerakan tombolnya 500ms. Catatan: 500ms ini milik gerakan muncul/hilang tombol, BUKAN durasi ganti ikon panah — jangan dipaksakan ke §8A #2.
  - §8A #3 (hover "About": garis bawah muncul; "Index": tanpa perubahan) — BELUM TERAMATI, tetap tidak tercatat. Tidak ada aturan underline hover yang terisolasi untuk `.nav-item` di CSS (hanya `padding`/`border: 1px solid transparent`); transisi generik 500ms ada tapi tidak terbukti terpasang pada nav → jangan dipaksakan.
  - Di luar §8A: screensaver melayang — `MoveLeftRight` **20000ms**/siklus + `MoveUpDown` **16500ms**/siklus, keduanya `linear infinite` — terukur penuh, tapi tidak teramati di laporan; hanya dicatat di sini dan §12, tidak dibangun di build.

---

## GENERATION PROMPT

Bangun replika 1:1 situs Forma Studio Craft sebagai satu file `index.html` mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar/video/audio) dari spesifikasi di atas. Tampilkan halaman putih minimal: top bar "Works" kiri, "Index / About" kanan ("Index" data-dead; "About" mengarah ke tampilan About di file yang sama); homepage berupa satu kolom panjang berisi 7 placeholder foto proyek yang sangat besar (blok abu-abu netral) — potret hitam-putih, foto "Polaroid" (dengan teks di dalam foto "Polaroid" dan "Catherine Losing 01 28"), foto billboard Linear (dengan teks di dalam foto "Linear", "Fix bugs. Ship code. Zero issues.", "API auth error"), foto mobil, foto Tumblr (dengan teks di dalam foto "Tumblr", "We Are", "S E [terpotong]"), dan dua placeholder foto polos tambahan; JANGAN tulis judul proyek apa pun (judul proyek bukan teks halaman); JANGAN tampilkan baris intro di homepage; tombol lingkaran hitam tetap di kanan bawah — panah mengarah ke bawah saat di atas halaman, berubah menjadi panah ke atas setelah scroll (perubahan instan), klik saat panah ke atas kembali ke atas halaman dan klik saat panah ke bawah menggulir ke bawah; foto muncul/fade saat masuk viewport (animasi fade 0,6 detik sebagai stand-in simulasi — nilai asli tidak tercatat); tampilan About di bawahnya (layout dua kolom: kolom kiri putih kosong yang sempit, kolom kanan lebar berisi baris intro "Hello. I'm a UK based designer. I mostly design websites and digital products for big tech companies" + "Clients", "Studios", "Books", "Shows", "Featured", "Contact" + "hello@formastudiocraft.example", "Follow", "Products" dengan seluruh teks verbatim §6); TANPA footer; TANPA banner cookie; TANPA screensaver melayang. Hover "About" memunculkan garis bawah; hover "Index" tanpa perubahan. Semua teks verbatim dari spesifikasi, huruf kapital ditulis persis huruf besar (jangan pakai CSS text-transform). Warna memakai nama warna CSS deskriptif (bukan kode hex); font memakai keluarga generik sans-serif.
