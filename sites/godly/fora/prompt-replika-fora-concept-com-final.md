# Prompt Replika 1:1 — Baseline Studio Group — https://baselinestudiogroup.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace). Nama font dan token hex di section INSPEKSI TERMINAL adalah data terukur dari inspeksi terminal — hanya untuk teks prompt, JANGAN disalin ke build.
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Durasi/easing di tabel 8A HANYA dari section INSPEKSI TERMINAL; bila nilainya tidak ada di sana atau tidak dapat dipetakan pasti ke animasi tersebut, tulis "tidak tercatat".

---

# Spesifikasi Replika 1:1 — Baseline Studio Group — https://baselinestudiogroup.example

Gabungan No. 336 (DPS batch 28, Godly). Diobservasi live 27 Nov 2026, 19:22–19:42 Makkah (Environment 1). Homepage dimuat 2× (load awal + reload), di-scroll, hover 2× pada elemen kunci, satu halaman kedua dibuka (Work). Tidak ada form yang diisi, tidak ada login, tidak ada tombol like/aksi yang diklik, dan tidak ada cookie banner yang diterima. Tidak ada cookie banner yang muncul di situs ini.

## 1. Identitas

- Nama situs: Baseline Studio Group
- URL: https://baselinestudiogroup.example
- Jenis: situs agensi (Strategy & Communication), homepage satu viewport + halaman Work.
- Bahasa: Inggris dan Jerman (teks Jerman di homepage dan halaman Work).
- Tidak ada login gate atau age gate; tidak ada cookie banner yang terlihat.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar putih; wordmark serif hitam sangat besar "FO" di atas "RA".
- Blok solid rust / oranye terbakar; blok lilac-pink pucat; blok teal gelap ("Say hi!") di halaman Work.
- Teks sans-serif hitam kecil di sudut-sudut tile kanan atas; teks body hitam di latar putih.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Tidak ada bar header terpisah di homepage; navigasi ada di bar footer putih tipis di bawah grid: kiri "Baseline Studio Group Strategy and Communication", tengah "Follow on Instagram", kanan "About Team Work Contact".
- Tautan logo "Baseline Studio Group Strategy and Communication"; tautan "Follow on Instagram"; tautan nav "About", "Team", "Work", "Contact".
- Di halaman Work, header/footer yang sama berulang; kolom kiri (wordmark besar "FO RA" di atas blok "Say hi!" teal gelap) tetap diam sementara kolom kanan di-scroll.

## 4. Hero

- Tidak ada hero terpisah; homepage adalah grid 3 kolom × 2 baris dalam satu viewport penuh (viewport 1919×998, tanpa scroll terlihat), ditambah bar footer putih tipis.
- Tile kiri atas: serif hitam sangat besar "FO" di atas "RA" di latar putih.
- Tile tengah atas: blok solid rust / oranye terbakar.
- Tile kanan atas: putih, dengan teks sans-serif hitam kecil di sudut-sudutnya (lihat §5).
- Tile kiri bawah: foto warna pria berambut gelap dengan jenggot/kumis tipis di latar langit biru pucat.
- Tile tengah bawah: blok lilac-pink pucat dengan gambar persegi kecil di kiri bawah.
- Tile kanan bawah: foto gelas minum berisi minuman warna-warni (merah, biru pucat, ungu, hijau) dan kuas cat di permukaan pucat.
- Saat load pertama keempat gambar masih pending dan grid tampak putih kosong; saat load kedua (reload) keempat gambar ter-decode.

## 5. Isi homepage

- Teks terlihat, verbatim: "Baseline Studio Group" ; "Baseline Studio Group Strategy and Communication" (heading; ditampilkan sebagai "ForaStrategy and Communication" di struktur halaman — lihat §12) ; "Follow on Instagram" ; "About" ; "Team" ; "Work" ; "Contact" ; "Wer wir sind" ; "Doing it FOR A reason." ; "Erfahren Sie mehr" (dengan panah kanan dalam lingkaran) ; "RAUM" ; "FÜR" ; "KAMPAGNEN" / "ERLEBNISSE" / "GEDANKEN" / "ENTDECKUNGEN" — hanya satu dari empat kata ini yang tampil pada satu waktu di tengah tile kanan atas (lihat §8) ; "Strategy & Communication" ; "Wien & Berlin" ; "Meet our Team" (pil putih kecil dengan titik hitam, di atas foto) ; "Newsfeed" ; "Einladung zu KUNST SCHAUEN im Ersten…" — terpotong seperti tampil di layar; judul lengkapnya tidak terlihat ; "Mehr lesen" (bergaris bawah) ; "Our Projects" (pil putih kecil dengan titik hitam, di atas foto).
- Footer, berulang: "Baseline Studio Group Strategy and Communication" / "Follow on Instagram" / "About Team Work Contact".
- Tidak ada harga, cookie banner, atau pop-up yang terlihat.
- Tile "Wer wir sind / Doing it FOR A reason. / Erfahren Sie mehr" adalah tautan (seluruh tile, tercantum dua kali di struktur halaman); tile "Meet our Team" adalah tautan/tombol; tile "Newsfeed / Einladung zu KUNST SCHAUEN im Ersten… / Mehr lesen" adalah tautan/tombol; tile "Our Projects" adalah tautan/tombol.

## 6. Footer

- Bar footer putih tipis: kiri "Baseline Studio Group Strategy and Communication", tengah "Follow on Instagram", kanan "About Team Work Contact".
- Footer yang sama berulang di halaman Work.

## 7. Halaman kedua — Work (https://baselinestudiogroup.example "Work • Baseline Studio Group")

- Kolom kiri: wordmark serif hitam besar "FO RA", lalu blok teal gelap dengan "Say hi!" dan tautan bergaris bawah "Wir freuen uns von dir zu hören!".
- Kolom kanan: heading "Casestudies", lalu daftar panjang 35 entri termasuk klien berulang. Entri, nama dan baris layanan seperti ditampilkan (beberapa baris layanan terpotong oleh ekstraksi browser dan tidak dilengkapi di sini):
  1. "Meinklang — Markenstrategie, Markenidentität und Rebrush — Mehr lesen"
  2. "VIVAMAYR — Markenidentität und Rebrush — Mehr lesen"
  3. "European Forum Alpbach — Konzeption, Umsetzung Design-Anwendungen — Mehr lesen"
  4. "elfra — Rebranding, Layout- und Katalogkonzept — Mehr lesen"
  5. "PROSPECT News — Rebranding und Website-Relaunch — Mehr lesen"
  6. "Hannah Zach — Entwicklung Markenidentität und Branding — Mehr lesen"
  7. "Weinviertel Tourismus — Layout- und Magazinkonzept — Mehr lesen"
  8. "Arbeiterkammer Oberösterreich — Strategie und Beratung — Mehr lesen"
  9. "Österreichischer Frauenring — Entwicklung Rebranding und Webdesign — Mehr lesen"
  10. "Dachverband der autonomen Frauen- und Mädchenberatungsstellen — Weiterentwicklung Markenidentität und Rebranding — Mehr lesen"
  11. "faund Social Dating Club — Für Österreichs ersten Social-Dating-Club faund entwickeln wir eine Markenidentität und übersetzen s…" (terpotong)
  12. "Wiener Lokalbahnen — Konzeption und Umsetzung der Job-Kampagne — Mehr lesen" (muncul dua kali)
  13. "OETHG im neuen Licht — Konzeption und Umsetzung eines neuen Corporate Designs der OETHG — Mehr lesen"
  14. "Open Future Lab — Brand Strategy, Branding, Graphic Design, Concept, laufende Kommunikation und Communications Strateg…" (terpotong)
  15. "European Forum Alpbach — CI-Erweiterung, Strategie, Umsetzung Design-Anwendungen — Mehr lesen" (entri kedua)
  16. "THE: SORORITY — Re-Branding — Mehr lesen"
  17. "PARLAW — Re-Branding — Mehr lesen"
  18. "Weinviertel Tourismus — Konzept, Redaktion, Design, Produktion — Mehr lesen" (entri kedua)
  19. "wienerberger architectum — Redaktion, Design, Produktion — Mehr lesen"
  20. "HOLZMAGAZIN — Eigenverlag, Redaktion, Design, Produktion, Anzeigenverkauf, Abomanagement, Newsletter M…" (terpotong)
  21. "relevant. — Konzept, Design, Illustration, Produktion — Mehr lesen"
  22. "Dr. Maria Starmühler — Branding, Design, Programmierung — Mehr lesen"
  23. "In Worten — Konzept, Naming, Webdesign, Produktion — Mehr lesen"
  24. "GS1 Austria Sonderpublikation — Design, Produktion — Mehr lesen"
  25. "relevant. Website — Leistung: Konzept, Design, Programmierung — Mehr lesen"
  26. "PROSPECT — Konzeption, Redaktion, Design, Produktion, Anzeigenverkauf, Newslettermanagement — Mehr lesen"
  27. "HOLZMAGAZIN Online — Redaktion, Design, Anzeigenverkauf, Newsletter — Mehr lesen"
  28. "Baseline Studio Group OOO — Branding, Eventplanung, Produktion — Mehr lesen"
  29. "VDIK — Re-Branding, Design, Produktion — Mehr lesen"
  30. "Kanzlei Preisinger — Re-Branding — Mehr lesen"
  31. "FIBO — Strategie, Beratung, Content Produktion — Mehr lesen"
  32. "Woman Life Freedom — Konzept, Design — Mehr lesen"
  33. "Niederösterreichischer Holzbaupreis — Design, Produktion — Mehr lesen"
  34. "MA20 — Konzept, Design, Illustration — Mehr lesen"
  35. "Wiener Lokalbahnen — Konzeption und Umsetzung der Job-Kampagne — Mehr lesen" (kemunculan kedua)
- Footer di Work sama seperti homepage.

## 8. Animasi

- Kata tengah tile putih kanan atas berputar otomatis saat load, looping, melalui "KAMPAGNEN", "ERLEBNISSE", "GEDANKEN", "ENTDECKUNGEN". Pada satu tangkapan kata itu terpotong di tengah perubahan — "ENTDECKUNGEN" tampil terpotong di atas garisnya — menandakan slide vertikal/clip reveal, bukan ganti instan. Durasi dan interval antar kata: tidak tercatat.
- Gambar case-study besar di halaman Work muncul sangat blur lalu menajam saat load/scroll — efek loading progresif blur-ke-tajam, bukan animasi berwaktu; durasi: tidak tercatat.
- Hover, diulang 2x, pada tile "Wer wir sind / Doing it FOR A reason." dan tile "Our Projects": tidak menghasilkan gerakan, fade, atau slide terlihat di screenshot setelah hover. Panah dalam lingkaran di samping "Erfahren Sie mehr" tidak tampak bergerak.
- Scroll: homepage tidak punya konten yang bisa di-scroll di viewport teramati; di Work, scroll menggerakkan kolom case-study kanan sementara kolom kiri tetap diam. Tidak ada fade/slide-in saat scroll yang teramati.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Rotating centre word in top-right white tile ("KAMPAGNEN" / "ERLEBNISSE" / "GEDANKEN" / "ENTDECKUNGEN"), vertical slide/clip reveal — word caught clipped mid-change | Automatic on load, looping, top-right tile | Terverifikasi | tidak tercatat |
| 2 | Case-study images blur-to-sharp on Work page load/scroll | Load/scroll, Work page | BELUM TERAMATI (progressive loading effect, not a timed animation) | tidak tercatat |
| 3 | Hover on tiles ("Wer wir sind / Doing it FOR A reason.", "Our Projects") | Hover, homepage tiles | BELUM TERAMATI (no movement, fade or slide visible in screenshots after hover) | tidak tercatat |
| 4 | Scroll on homepage / Work page (fixed left column, scrolling right column) | Scroll | BELUM TERAMATI (no fade/slide-in observed; layout behaviour, not motion) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage (grid satu viewport): klik "Work" di bar footer — halaman Work (kolom kiri tetap, kolom kanan di-scroll, 35 entri case study, tiap entri bertautan "Mehr lesen"); klik tile "Wer wir sind / Doing it FOR A reason. / Erfahren Sie mehr" — halaman About (tidak dibuka browser); klik "Meet our Team" — halaman Team (tidak dibuka browser); klik "Our Projects" — halaman Work; klik "Newsfeed / Einladung zu KUNST SCHAUEN im Ersten… / Mehr lesen" — artikel newsfeed (tidak dibuka browser).

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Durasi dan interval rotasi kata (§8A No. 1) tidak tercatat — tidak ada keyframes/durasi di CSS (animasi digerakkan JS, atribut `data-keen-slider`); build memakai interval dan transisi slide simulasi agar rotasi berfungsi, dan interval itu BUKAN durasi terukur (lihat laporan beda).
- Nilai terminal hover video 0.4s dan underline 0.15s/0.3s hanya ada di section INSPEKSI TERMINAL pada prompt.md — browser tidak melihat gerakan hover apa pun, jadi nilai itu tidak dipetakan ke baris §8A mana pun dan tidak ada efek hover yang direplika di build.
- Foto-foto (pria berjanggut, gelas minuman warna-warni, gambar persegi kecil di tile lilac, gambar case-study Work) tidak direplika sebagai gambar — build memakai blok placeholder warna netral tanpa teks, karena file mandiri tanpa aset eksternal.
- Baris layanan case-study yang terpotong dengan "…" tetap terpotong; judul "Einladung zu KUNST SCHAUEN im Ersten…" tetap terpotong seperti tampil di layar.
- Penempatan persis teks "Wer wir sind / Doing it FOR A reason. / Erfahren Sie mehr", "Strategy & Communication", dan "Wien & Berlin" di dalam tile kanan atas mengikuti laporan (tile kanan atas berisi teks-teks sudut tersebut); laporan tidak memetakan tiap teks ke sudut tile secara satu-per-satu.
- Saat load pertama gambar masih pending dan grid tampak putih kosong — build menampilkan grid lengkap sekaligus (tidak mereplika keadaan pending).

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Heading tampil sebagai "Baseline Studio Group Strategy and Communication" di layar, tetapi ditampilkan sebagai "ForaStrategy and Communication" (tanpa spasi) di struktur halaman — bentuk terlihat dipakai di build, varian struktur dicatat di sini saja.
- Tidak ada cookie banner yang terlihat di situs ini pada tampilan mana pun.
- Di halaman Work, kolom kiri tetap diam sementara kolom kanan di-scroll — perilaku layout, bukan animasi (§8A No. 4 BELUM TERAMATI).

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://baselinestudiogroup.example — dicek terminal 27 Nov 2026, homepage 190.199 byte, CSS 1 file (`index.css`, 36.710 byte), total 36.709 karakter.
- Font: **Theinhardt** + **'Theinhardt Medium'** — @font-face woff2 di HTML: `/assets/fonts/Theinhardt-Regular.woff2`, `/assets/fonts/Theinhardt-Medium.woff2`.
- Warna token: `#000` 4×, `#fff` 4×, `#9ca3af` 2×, rust `#a9553c` 1× / `#a04d35` 1×, lilac `#ddbdea` 1× / `#d6b1e5` 1×, teal gelap `#245752` 1× / `#1c4944` 1×, `#e5e5e5` 1×, `#f2f2f2` 1×. Token `--ds-...` / `--v0-...`: tidak tercatat.
- Prompt box / elemen utama: tidak ada form/prompt box; tidak ada inline `style="...transition..."` di HTML.
- Durasi & easing:

| Nilai | Sumber |
|---|---|
| `.hover-img video`: transition all **0.4s ease-out** | `index.css` |
| underline link (garis 1px, translateX(105%)): transition all **0.15s ease-out** (3×) | `index.css` |
| `.richtext-link a:hover::after` + underline: transition all **0.3s ease-out** (2×) | `index.css` |
| class Tailwind `duration-150`: transition-duration **150ms** (1×) | `index.css` |
| class Tailwind `duration-300`: transition-duration **300ms** (2×) | `index.css` |
| easing tersering: `ease-out` (6×); `linear` 2×; cubic-bezier: tidak ada | `index.css` |
| `@keyframes`: TIDAK ADA — tidak ada animation shorthand di CSS | — |
| `--default-transition-duration` | tidak tercatat |

- Layout & mobile: Tailwind — `max-w-66vw` (23×), `grid-cols-3` (2×), prefix `md:` 126×, `sm:`/`lg:`/`xl:`/`2xl:` 0. Breakpoint: min-width **900px** (7×). Font-size via variabel: `--fontsize-1: 5.4rem`, `--fontsize-2: 3.5rem`, `--fontsize-3: 2.8rem`, `--fontsize-4: 2.3rem`, `--fontsize-5: 2rem`, `--fontsize-6: 1.9rem`, `--fontsize-7: 1.8rem`, `--fontsize-8: 1.5rem`; tersering dipakai `var(--fontsize-4)` 5×, `var(--fontsize-8)` 4×. Border-radius: 100vw (3×), 0 (2×), 5px (2×), 9999px (1×).
- Yang BELUM TERAMATI: H1 ada 1 — **"Baseline Studio Group Strategy and Communication"** (`<h1><span class="font-bold">Baseline Studio Group</span> Strategy and Communication</h1>`, tanpa class di h1); durasi rotasi kata KAMPAGNEN/ERLEBNISSE/GEDANKEN/ENTDECKUNGEN — tidak ada keyframes/durasi di CSS, animasi digerakkan JS (atribut `data-keen-slider` ada di CSS); durasi efek blur-ke-tajam gambar Work — hanya utilitas blur Tailwind, tanpa durasi; `prefers-reduced-motion`: tidak ada.

---
