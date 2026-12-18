# Prompt Replika 1:1 — Folio System Digital (foliosystemdigital.example)

Replika situs Folio System Digital (gabungan No. 396) secara 1:1 dari spesifikasi di bawah ini. Ikuti spesifikasi persis apa adanya: teks verbatim termasuk typo, warna dideskripsikan dengan kata-kata (jangan karang kode hex atau nama font), durasi animasi hanya yang terukur ("tidak tercatat" bila tidak terukur), jangan tambah elemen yang tidak ada di spesifikasi, jangan replika banner cookie/privasi atau pop-up (teksnya hanya ada di §12 spesifikasi). Nilai CSS terukur (durasi, easing, font, token warna) ada di section INSPEKSI TERMINAL di bawah — nilai itu berasal dari file CSS situs, bukan karangan.

---
# Spesifikasi Replika 1:1 — Folio System Digital (foliosystemdigital.example)

- Nomor gabungan: 396 (DPS-500 #196)
- Sumber: Godly
- Jenis: Perusahaan hardware — kamera untuk anak (produk pertama: Obscura, kamera yang mengubah gambar menjadi cerita bergerak). Satu halaman panjang.
- URL: https://foliosystemdigital.example
- Diobservasi live: 27 November 2026, 21:09–21:32 Asia/Riyadh (batch 40, Environment 1 + Environment 2 untuk pemeriksaan silang bila disebut). Homepage dimuat 2×, di-scroll penuh atas-bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Blog).
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Folio System Digital
- Deskripsi: perusahaan hardware untuk kreativitas manusia; produk pertamanya Obscura, kamera untuk anak yang mengubah gambar menjadi cerita bergerak.
- Judul halaman (page title): "Folio System Digital — Hardware for human creativity".
- Bahasa tampilan: Inggris.

## 2. Peta Situs

- Homepage: https://foliosystemdigital.example
- Halaman kedua yang dibuka: Blog — https://foliosystemdigital.example
- Navigasi header: logo (tautan "Home"), "Home", "Blog".

## 3. Header & Navigasi

- Bar navigasi atas: gambar logo di kiri (logo juga tautan "Home"), "Home" / "Blog" di kanan, garis merah tipis di bawah header.
- Gambar logo di kiri atas TIDAK PERNAH ter-render secara terlihat di screenshot; browser melaporkannya sebagai pending, dan di halaman Blog sebagai gagal dimuat (failed to load).
- Hover (2× pada "Home", "Blog", "Play video", tombol panah newsletter): tidak ada perubahan terlihat di screenshot mana pun — tanpa underline, perubahan warna, perubahan ukuran, atau gerakan.
- Tidak ada banner cookie dan tidak ada pop-up yang muncul pada kedua pemuatan.

## 4. Hero

- Judul besar (headline), verbatim: "Hardware for human creativity".
- Subjudul, verbatim: "Our first product is Obscura: a camera for children that turns drawings into moving stories. It listens to how a child sees the world — and answers back."
- Di bawah headline, hampir seluruh viewport adalah latar pucat kosong, dengan hanya strip gambar tipis yang terlihat rendah di halaman; strip itu tumbuh lebih tinggi saat scrolling (lihat §8).
- Saat load pertama, header dan headline muncul sekaligus, tetapi hampir seluruh viewport di bawah headline kosong (latar pucat), dengan hanya strip gambar tipis terlihat; beberapa gambar masih dilaporkan loading/pending. Konten baru muncul saat scrolling.

## 5. Bagian Homepage

Urutan dari atas ke bawah:

- Hero (lihat §4).
- Bagian gambar-gambar kecil: "The AI age needs something different.", "Everyday objects — a chair, a plant, a cup — become characters in a child's story. They appear in their art, not just their play." — disertai sebaran ilustrasi gambar-gambar kecil benda sehari-hari.
- Bagian foto: foto besar anak perempuan muda memegang kamera, dengan headline dan paragraf panjang di kanannya. Headline, verbatim: "A window into their world". Paragraf, verbatim: "Obscura is a camera for children, designed to capture their imagination in the moment they see it." [kalimat ini dipulihkan dari screenshot pertama dan tampilan teks halaman; tampilan teks halaman memotong kalimat ini pada kata "designed"]
- Paragraf panjang, verbatim: "What looks ordinary to us, a child sees as full of possibility. A street corner becomes a stage. A garden wall becomes a gate to somewhere else. Obscura is built to see the world the way children already do."
- Paragraf, verbatim: "Adults see what is there. Children see what could be. That is the perspective Obscura is built to protect."
- Paragraf besar, verbatim: "Children imagine, and Obscura is listening."
- Bagian langkah, dengan heading, verbatim: "And it works like this." — empat langkah bernomor:
  - "1", "A child makes a drawing", "It starts with pen and paper, not a screen."
  - "2", "They show Obscura their drawing", "Obscura photographs the drawing and reads the marks the child made."
  - "3", "The drawing moves", "Obscura animates the drawing in its viewfinder, turning still lines into living stories."
  - "4", "It is ready to play", "The animation plays back for the child to watch, share, and make again."
- Paragraf, verbatim: "The present comes first.", "We believe in tactile things. Buttons, weight, one clear purpose. Obscura keeps children in the room, in the moment, and in control."
- Gambar tinggi anak dengan kamera di jalan kota saat senja, dengan headline (pemakaian kedua), verbatim: "A window into their world", dan teks, verbatim: "Obscura begins in the real world, where a child's imagination already lives.", plus tombol "Play video".
- Bagian galeri gambar, verbatim: "And then, in the drawing, everything begins to move." — disertai galeri kecil gambar-gambar.
- Bagian menuju produk, verbatim: "We're taking Obscura from prototype to product.", "A handful of working devices exist today. They are being tested by children, not in labs. And we're using what we learn to build the next version.", dengan tiga tautan: "Watch: Ink", "Read: A first Obscura story", "See the Obscura drawings".
- Bagian founder, verbatim: "Meet the founders" — tiga profil founder (lihat §6).
- Newsletter: teks "Join our news—" [terpotong di layar — baris yang terlihat berakhir pada "news—" tanpa kelanjutan yang terlihat], plus tombol panah melingkar tanpa label teks yang terlihat.
- Footer (lihat §7).
- Halaman ini luar biasa panjang, dengan rentang kosong yang besar di antara bagian-bagian.

## 6. Founder

Tiga profil founder, verbatim:

- "Kaan Kayganacı" — "Kaan has spent fifteen years designing the interfaces people actually want to use. As CPO of Aircam, he built the company's AI image editor, and, as founder of OVO, he helped design one of Turkey's most-used apps. Now he is building a camera that puts a child's imagination first."
- "Emre Kayganacı" — "Emre designs objects people keep. FABA+, his screen-free storyteller, is in over 480,000 homes, and his work for Nothing sold out in five minutes. His products have won global design awards."
- "Emre Çolakoğlu" — "Emre builds the systems underneath it all. He has led AI products for Robinhood and Midas. He builds AI that widens what a person can do without deciding what they do." [bagian pertama kalimat Robinhood terpotong di tampilan teks halaman; redaksi di atas sesuai yang dibaca di screenshot]

## 7. Footer

- Teks footer, verbatim: "Folio System Digital", "hello@foliosystemdigital.example" (tautan mail), "Home", "Blog".

## 8. Animasi & Interaksi

- Scroll: saat scrolling, teks yang tadinya abu-abu sangat pucat menggelap kata demi kata menjadi hitam, dan strip gambar tipis tumbuh lebih tinggi; bagian-bagian memudar masuk dari pucat ke kekuatan penuh. Perubahan ini terikat pada posisi scroll, bukan pada waktu, dan berbalik saat scrolling kembali ke atas. Durasi: tidak tercatat.
- Scroll: profil founder dan area "Meet the founders" — sebuah gambar besar dan teks founder muncul/memudar masuk saat bagian itu memasuki viewport. Durasi: tidak tercatat.
- Hover (2× pada masing-masing): "Home", "Blog", "Play video", tombol panah newsletter — tidak ada perubahan terlihat di screenshot mana pun; tanpa underline, perubahan warna, perubahan ukuran, atau gerakan. Ini perubahan status instan tanpa gerakan, bahkan tanpa perubahan terlihat sama sekali.
- Load: gambar hero dan gambar founder dilaporkan pending untuk waktu yang lama dan baru muncul setelah scrolling; tidak ada animasi loader yang terlihat — ini pemuatan lambat, bukan animasi yang dirancang.
- Tidak ada animasi otomatis, tidak ada animasi looping, dan tidak ada video bergerak yang teramati di homepage selama kedua pemuatan. Tombol "Play video" TIDAK diklik, sehingga apakah video diputar tidak bisa diperiksa.
- Reload: aksi reload mencapai batas waktunya dan tampilan harus dibaca ulang; saat dibaca ulang, halaman berada di posisi scroll tengah yang sama seperti sebelum reload ("A window into their world" terlihat, sisanya kosong pucat) — posisi scroll dipertahankan. Kembali ke atas dengan tombol Home memulihkan tampilan hero; strip gambar hero kembali hanya berupa strip tipis di bawah headline.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Paragraf panjang + strip gambar hero — teks memudar dari abu pucat ke hitam kata per kata, strip tumbuh lebih tinggi, section fade-in | Scroll, homepage | TERVERIFIKASI | tidak tercatat |
| 2 | Profil founder + area "Meet the founders" — gambar besar + teks muncul/fade-in saat masuk viewport | Scroll, bagian founder | TERVERIFIKASI | tidak tercatat |
| 3 | Hover Home / Blog / Play video / panah newsletter: tidak ada perubahan terlihat | Hover 2×, header + tombol | BELUM TERAMATI (perubahan status instan tanpa gerakan, bahkan tanpa perubahan terlihat) | tidak tercatat |
| 4 | Load: gambar hero + founder pending lama, muncul setelah scroll — slow loading, bukan animasi | Load, homepage | BELUM TERAMATI (pemuatan lambat, bukan animasi) | tidak tercatat |
| 5 | Otomatis: tidak ada animasi otomatis/loop/video bergerak | Homepage, kedua pemuatan | BELUM TERAMATI (tidak ada yang teramati) | tidak tercatat |

Terverifikasi: 2. Belum teramati: 3.

## 9. Warna & Tipografi

- Halaman pucat hangat yang sangat terang (off-white hangat), teks gelap hampir hitam, dengan garis merah terang tipis di bawah header.
- Heading sangat besar, tebal, huruf sans-serif polos dengan spasi baris rapat. Teks isi lebih kecil, berat reguler, abu-abu-hitam gelap, gaya sans-serif polos. Label bagian kecil ditulis dengan huruf kapital kecil.
- Foto jalanan gelap, dengan warna ilustrasi hijau tua, oranye, ungu, dan biru. Bagian founder dan newsletter memakai latar pucat dan teks gelap yang sama.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet (kode hex dan nama font) ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan.

## 10. Halaman Kedua — Blog

- URL: https://foliosystemdigital.example
- Header, verbatim: "Home", "Blog", "X".
- Heading, verbatim: "Stories from the studio".
- Satu-satunya artikel yang terdaftar:
  - Judul artikel, verbatim: "Imagination, kept ahead of the machine"
  - Ringkasan artikel, verbatim: "Why we started Folio System Digital, what we believe AI should become, and why Obscura begins with a child's way of seeing."
  - Tanggal, verbatim: "July 2026"
- Ilustrasi artikel (seorang anak memotret makhluk khayalan mirip naga merah di jalanan pada malam hari) ter-render di halaman ini.
- Gambar logo header dilaporkan gagal dimuat di halaman ini.
- Footer, verbatim: "Folio System Digital", "hello@foliosystemdigital.example", "Home", "Blog".
- Animasi di halaman Blog: tidak ada yang teramati — judul dan artikel tampil statis saat tiba dan saat scrolling; tidak ada gerakan yang terlihat.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Tombol "Play video" TIDAK diklik — video tidak dibangun di replika; hanya tombolnya yang dibangun (data-dead).
- Teks newsletter "Join our news—" terpotong di layar — dibangun persis seperti yang terlihat ("Join our news—"), JANGAN dilengkapi.
- Gambar logo header tidak pernah ter-render — di build, logo dibangun sebagai placeholder (kotak netral bertuliskan "Folio System Digital" sebagai pengganti gambar logo yang tidak terlihat).
- Foto dan ilustrasi (sebaran gambar benda sehari-hari, foto anak memegang kamera, foto jalanan saat senja, galeri gambar) dibangun sebagai kotak placeholder netral di build, tanpa gambar — gambar asli tidak bisa dipakai di file mandiri.
- Efek scroll-linked di build digerakkan oleh posisi scroll (JavaScript membaca posisi scroll dan mengatur opasitas/tinggi strip secara langsung, tanpa transisi berdurasi waktu) — karena efek aslinya terikat posisi scroll dan berbalik saat scroll ke atas; durasi §8A tetap "tidak tercatat".
- Tautan "Home" / "Blog" di build adalah data-dead (tidak menavigasi ke halaman Blog); konten Blog dicatat di §10 dan tidak dibangun sebagai halaman kedua yang terpisah.
- Tautan "Watch: Ink", "Read: A first Obscura story", "See the Obscura drawings" data-dead di build.
- Reload mempertahankan posisi scroll di situs asli — perilaku ini dicatat di §8 dan §12, bukan sesuatu yang dibangun sebagai fitur.

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Diskrepansi varian H1: HTML statis yang disajikan ke curl memakai H1 "A camera / for their story", sementara yang ter-render di browser observasi adalah headline "Hardware for human creativity" (frasa ini muncul 8× di HTML sebagai title/meta). Teks verbatim laporan observasi adalah yang otoritatif — headline di spesifikasi dan build memakai "Hardware for human creativity"; varian "A camera / for their story" dicatat di sini saja dan TIDAK dipakai untuk "mengoreksi" laporan.
- Tidak ada banner cookie dan tidak ada pop-up yang muncul di situs ini selama observasi.
- Nilai durasi terminal (hero reveal 850ms, showcase 900ms/1200ms/700ms, fm-rise 450/550ms — lihat section INSPEKSI TERMINAL pada prompt final) adalah animasi masuk satu arah (forwards, dipicu saat masuk viewport), sedangkan gerakan yang teramati terikat posisi scroll dan reversibel — nilai-nilai itu TIDAK dimasukkan ke sel Durasi §8A, dan semua durasi §8A tetap "tidak tercatat".
- Reload mempertahankan posisi scroll (lihat §8) — dicatat di sini karena build satu file tidak mereplika perilaku reload browser.
- Foto/ilustrasi yang pending lama saat load adalah pemuatan lambat, bukan animasi — dicatat di §8A baris 4.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://foliosystemdigital.example — dicek terminal 27 Nov 2026 ~21:43–21:50 Makkah, homepage 44.774 byte, HTTP 200, 2 file CSS, total 46.255 karakter (`/_next/static/immutable/chunks/2y8baav2u4x3o.css` 8.273 karakter; `/_next/static/immutable/chunks/3lf49k0n_e_tb.css` 37.982 karakter). Tidak ada blok `<style>` inline. Atribut `style=` di HTML: 12, tidak ada yang berisi transition/animation.
- Font: `--font-display: "Messina Sans Web", "Helvetica Neue", Helvetica, Arial, sans-serif`; `--font-ui: "Yetson Sans", ...`; `--font-serif: "Albaro Text", Georgia, "Times New Roman", serif`. `@font-face`: Messina Sans Web, Yetson Sans, Albaro Text. Pemakaian: `var(--font-display)` ×19, `var(--font-ui)` ×11, `var(--font-serif)` ×3.
- Warna token (15 unik, 31 kemunculan): `#f3f2e9` ×4 (latar pale) + varian alpha `#f3f2e9eb` ×4, `#f3f2e9e6` ×2; teks gelap `#1c1b17` ×2, `#191816` ×2, `#232220` ×2 (+ varian alpha `#1c1b1766`, `#1c1b172e`, `#1c1b1759`); `#dfded5` ×2, `#e5e4d9`, `#fffef9` ×2; `#c2402a` ×2 (garis merah di bawah header); `#000` ×2, `#00000040`.
- Durasi (rentang terukur 50ms–1200ms; token mentah → ms, jumlah, konteks):
  | Token | ms | × | Dipakai di |
  |---|---|---|---|
  | `50ms` | 50 | 3 | delay mask-reveal--1, fm-rise img--text |
  | `.1s` | 100 | 1 | delay caption formats |
  | `.15s` | 150 | 4 | delay (caption showcase, cta, fm-rise) |
  | `.2s` | 200 | 6 | transisi hover/draw (draw-pencil, draw-color) |
  | `.25s` | 250 | 2 | draw-gallery download btn |
  | `.3s` | 300 | 7 | delay mask-reveal--2, close/draw-gallery btn, flow-dock |
  | `.35s` | 350 | 20 | paling sering — warna/filter/opacity/modal (sc-play, draw-actions, draw-modal, topbar bg) |
  | `.4s` | 400 | 1 | site-header transform |
  | `.45s` | 450 | 18 | topbar nav/logo/form, fm-rise label/caption |
  | `.5s` | 500 | 7 | topbar bg transform, sc-player, cta input fade, delay sc-mask--meet |
  | `.55s` | 550 | 8 | topbar slide, fm-rise img, cta icon delay |
  | `.7s` | 700 | 3 | sc-rise caption + delay sc-mask--pico |
  | `.72s` | 720 | 1 | delay sc-mask--pico |
  | `.75s` | 750 | 1 | delay cta input fade |
  | `.8s` | 800 | 2 | sc-mask inner (meet/pico) |
  | `.85s` | 850 | 3 | hero reveal mask-open + tilt-rise |
  | `.9s` | 900 | 3 | sc-media showcase + cta-grow |
  | `1.05s` | 1050 | 2 | delay caption showcase |
  | `1.2s` | 1200 | 1 | sc-media-img (scale gambar showcase) |
- Rincian penting:
  - Hero reveal saat load (class `.fonts-in`): `animation: .85s cubic-bezier(.22,1,.36,1) forwards tilt-rise` dan `mask-open`, delay 50ms (baris 1) dan `.3s` (baris 2). Animasi load judul ini TIDAK ada padanannya di §8A (laporan tidak mencatat animasi load judul).
  - Showcase saat masuk viewport (class `.sc-in`): media `.9s` (`sc-media`), gambar di dalamnya `1.2s` (`sc-media-img`), caption `.7s` delay `1.05s` (`sc-rise` / `sc-rise-centered`), tombol play `.7s` delay `.15s` (`sc-play-in`), mask `.8s` delay `.5s`/`.72s` (`tilt-rise`).
  - Formats: `fm-rise` `.45s`/`.55s` dengan delay berjenjang 0 / 50ms / `.15s` / `.2s` / `.3s` / `.35s` / `.45s`.
  - CTA/newsletter: `cta-grow-canvas`/`cta-grow-flow` `.9s` delay `.15s`, input `cta-fade` `.5s` delay `.75s`, ikon `cta-icon` `.5s` delay `.55s`.
  - Topbar/header: transform `.45s`–`.55s`, warna/filter `.35s`.
  - Hover/komponen kecil: `.2s`–`.35s` (draw-pencil, draw-color, draw-modal, sc-play).
- Easing: `cubic-bezier(.22,1,.36,1)` ×49 — satu-satunya easing di seluruh CSS, dipakai di semua transisi dan animasi. Tidak ada `ease`, `linear`, atau `steps`.
- Keyframes (13): `tilt-rise` (`to { transform: none }`); `mask-open` (`clip-path: inset(0 0 .18em)` pada 0–82% → `inset(0)`); `sc-media` (opacity 0 + `clip-path: inset(14% 10%)` → opacity 1 + `inset(0)`); `sc-media-img` (`transform: scale(1.12)` → `none`); `sc-rise` (opacity 0 + `translateY(28px)` → opacity 1 + `none`); `sc-rise-centered` (opacity 0 + `translate(-50%, 28px)` → opacity 1 + `translate(-50%)`); `sc-play-in` (opacity 0 + `translateY(28px)` → opacity 1); `fm-rise` (opacity 0 + `translateY(12px)` → opacity 1 + `none`); `fm-rise-soft` (sama, berakhir di opacity `.7`); `cta-grow-canvas` (width 96px, left 708px → width 516px, left 498px); `cta-grow-flow` (max-width 116px → 516px); `cta-fade` (opacity 0 → 1); `cta-icon` (opacity 0 + `translate(-10px)` → opacity 1 + `none`).
- Kaitan dengan §8A (PERINGATAN — nilai-nilai ini TIDAK dimasukkan ke sel Durasi §8A):
  - §8A #1 (scroll: paragraf + strip gambar hero memudar kata per kata, strip tumbuh, section fade-in) — kandidat durasi `sc-media` 900ms + `sc-media-img` 1200ms + `sc-rise` 700ms (delay 1050ms) adalah animasi masuk-viewport untuk showcase/media/caption, dipicu class `.sc-in`. Di CSS animasi ini satu arah (`forwards`, dipicu saat masuk viewport), sedangkan yang teramati terikat posisi scroll dan berbalik saat scroll ke atas. Jadi 900/1200/700ms adalah durasi animasi masuknya, BUKAN durasi efek scroll-linked itu sendiri. Efek "teks menggelap kata per kata" tidak punya durasi waktu di CSS (tidak ada `background-clip`/scroll-progress di CSS — 0 kemunculan "scroll" di CSS). §8A #1 tetap "tidak tercatat".
  - §8A #2 (scroll: founder fade-in) — kandidat `fm-rise` 450/550ms berjenjang atau `sc-rise` 700ms; tidak bisa dipastikan mana yang dipakai blok founder, jangan dipaksakan. §8A #2 tetap "tidak tercatat".
  - §8A #3 (hover Home/Blog/Play video/panah newsletter: tanpa perubahan) — CSS punya transisi topbar (`nav a` transform 450ms, logo/filter 350ms), tapi observasi tidak melihat perubahan apa pun — konsisten dengan transisi yang tidak menghasilkan perubahan visual. Tetap "tidak tercatat".
  - §8A #4 (load: gambar pending lama) — slow loading, bukan animasi CSS. Tetap "tidak tercatat".
  - §8A #5 (otomatis: tidak ada) — konsisten — tidak ada animasi `infinite` di CSS. Tetap "tidak tercatat".
- Breakpoint: `@media (max-width: 767px)` ×7; `(min-width: 768px)` ×5; `(min-width: 1200px)` ×2; `(max-width: 1100px)`, `(max-width: 700px)`, `(min-width: 640px)`, `(min-width: 1024px)` masing-masing ×1; `@media (prefers-reduced-motion: reduce)` ×1 — di dalamnya semua animasi mask/scroll dimatikan (`animation: none`, `clip-path: none`, `transition: none`).
- Radius: `50px` ×15, `50%` ×9, `8px` ×5, `2px` ×2, `12px` ×2, `20px` ×1, `60px` ×1.
- Ukuran teks: H1 48px (dasar) → 72px → 128px (breakpoint besar); body 13px ×7, 12px, 14px, 15px, 17px ×5; heading 26px ×4, 28px, 34px, 40px ×3, 46px, 48px, 56px, 72px, 80px ×3, 88px, 128px, 140px, 150px ×2, 183.321px ×2 (display besar); 11px, 16px, 19px, 22px ×2.
- H1 – container – grid: H1 `<h1 class="hero__title">` — teks statis "A camera / for their story" (lihat catatan varian di §12 spesifikasi); `font-size: 48px`, `letter-spacing: -.04em`, `line-height: .99`, `font-weight: 400`; 72px dan 128px di breakpoint besar. Grid: `display: grid` ×6; `repeat(3, 1fr)` ×2, `repeat(2, 1fr)`, `1fr`, `minmax(0,1fr) auto minmax(0,1fr)`, `repeat(2, minmax(0,480px))`, `1fr minmax(0,522px)`, `544fr 219fr 444fr`; gallery grid 2 kolom ≤1100px, 1 kolom ≤700px. Lebar komponen: max-width 480px, 516px (form CTA), 715px; `min(280px, 90vw)`; `calc(100vw - 24px)`.
- Inline style: 12 atribut `style=` di homepage, tidak ada yang berisi transition/animation/opacity/transform. Semua animasi ada di file CSS.
- Catatan varian: H1 di HTML statis berbunyi "A camera / for their story", sementara frasa "Hardware for human creativity" muncul 8× di HTML (title/meta). HTML yang disajikan ke curl kemungkinan varian yang berbeda dari yang ter-render di browser observasi; nilai CSS di atas berasal dari HTML/CSS yang disajikan ini. Teks laporan observasi tetap otoritatif untuk spesifikasi dan build.

---

## GENERATION PROMPT

Bangun replika 1:1 situs Folio System Digital sebagai satu file `index.html` mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar/video/audio) dari spesifikasi di atas. Tampilkan satu halaman scroll yang sangat panjang dengan latar pucat hangat dan teks gelap: header dengan placeholder logo + "Home" / "Blog" + garis merah tipis di bawahnya; hero "Hardware for human creativity" + subjudul Obscura + strip gambar tipis (placeholder) yang tumbuh lebih tinggi saat scrolling; bagian gambar-gambar kecil, foto anak memegang kamera (placeholder) + "A window into their world" + paragraf-paragraf verbatim; "Children imagine, and Obscura is listening."; "And it works like this." dengan 4 langkah bernomor; "The present comes first."; gambar jalanan saat senja (placeholder) + "Obscura begins in the real world, where a child's imagination already lives." + tombol "Play video" (hanya tombol, tanpa video); "And then, in the drawing, everything begins to move." + galeri gambar (placeholder); "We're taking Obscura from prototype to product." + tiga tautan data-dead; "Meet the founders" dengan tiga profil verbatim; newsletter "Join our news—" persis terpotong + tombol panah melingkar tanpa label; footer "Folio System Digital", "hello@foliosystemdigital.example", "Home", "Blog". Semua teks verbatim dari spesifikasi, huruf kapital ditulis persis huruf besar (jangan pakai CSS text-transform). Efek scroll-linked (teks menggelap kata per kata + strip tumbuh + section/founder fade-in) digerakkan oleh posisi scroll via JavaScript (tanpa durasi waktu) dan berbalik saat scroll ke atas; durasi §8A tetap "tidak tercatat". Jangan tambah elemen yang tidak ada di spesifikasi. Warna memakai nama warna CSS deskriptif (bukan kode hex); font memakai keluarga generik sans-serif.
