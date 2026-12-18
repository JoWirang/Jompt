# Prompt Replika 1:1 — Chronicle Nine Press — https://chronicleninepress.example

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

# Spesifikasi Replika 1:1 — Chronicle Nine Press — https://chronicleninepress.example

Gabungan No. 364 (DPS batch 33, Godly). Diobservasi live 27 Nov 2026. Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada baris proyek, satu halaman kedua dibuka (Info). Tidak ada form yang diisi, tidak ada login, tidak ada tombol like/aksi yang diklik, tidak ada tombol cookie yang dipakai.

## 1. Identitas

- Nama situs: Chronicle Nine Press
- URL: https://chronicleninepress.example
- Jenis: situs studio (duo seniman dan desainer), satu homepage + halaman Info/About.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; ada pemberitahuan cookie di bagian bawah halaman (dibiarkan utuh, teksnya hanya di bagian 12).

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar putih, teks hitam, abu-abu pucat untuk baris tabel yang tidak di-hover.
- Titik hitam dan titik cokelat-krem di kanan atas pada tampilan hero.
- Tombol "Yes" hitam pada pemberitahuan cookie.
- Huruf serif elegan yang besar untuk hero "Chronicle Nine Press", sans-serif polos untuk tabel dan badan teks.
- Saat hover baris proyek: baris yang di-hover berubah menjadi hitam, semua baris lain berubah menjadi abu-abu pucat, dan satu foto proyek besar muncul di tengah di atas tabel.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Header atas: "Chronicle Nine Press" (bergaris bawah) dan "Info" di kiri atas; dua titik kecil (satu hitam, satu cokelat-krem) di kanan atas pada tampilan hero.
- Header "Chronicle Nine Press / Info" tetap terlihat saat menggulir tabel (header sticky — posisi, bukan animasi).
- Tautan header "Chronicle Nine Press" dan "Info"; setiap judul proyek adalah tautan; setiap baris memiliki tautan "Download presskit" (tidak diklik); judul kolom yang bisa diurutkan "Chronicle Nine Press", "Client/Collaborator", "Case", "Year ↓".
- Tombol cookie "Yes", "No", "More", dan "Imprint" (tidak dipakai).

## 4. Hero

- Hero serif raksasa "Chronicle Nine Press".
- Sub-baris: "Chronicle Nine Press is an artist and design duo working across the fields of industrial- and object design, space and creative direction."

## 5. Isi homepage

- Tabel proyek yang bisa diurutkan dengan judul kolom "Chronicle Nine Press" / "Client/Collaborator" / "Case" / "Year ↓" / "Presskit", dengan 27 baris dari 2019 sampai 2025. Setiap baris juga menampilkan "Download presskit".

| No. | Proyek | Client/Collaborator | Case | Year |
| 1 | Chronicle Nine Press at Maison | Maison&Objet | Product Design | 2025 |
| 2 | Waiting Room | Maison&Objet | Product Design | 2025 |
| 3 | Welcome Home | Amelie Pichard | Product Design | 2025 |
| 4 | Bottone | Bottone | Product Design | 2024 |
| 5 | Zooom Rug | Other Circle | Product Design | 2024 |
| 6 | Concept Office | J.P. Morgan | Product Design | 2024 |
| 7 | Endless Garden | Form | Product Design | 2023 |
| 8 | Traktor Chair | The Office | Product Design | 2023 |
| 9 | FARM | Hofgut Rimpertsweiler | Product Design | 2023 |
| 10 | The Room I walk the line | Forma Gallery | Product Design | 2023 |
| 11 | Stair Shelf | Bienale Sindelfingen | Product Design | 2023 |
| 12 | Material Matters | Sight Unseen | Product Design | 2023 |
| 13 | Please Stand Up | GoodSessions | Product Design | 2022 |
| 14 | Zooom Rug | Dopo Space | Product Design | 2022 |
| 15 | Workshop Collect. | East End Customs | Product Design | 2022 |
| 16 | One Dollar Glasses | MIK | Product Design | 2021 |
| 17 | Stair Shelf | Galerie Fruchthalle | Product Design | 2021 |
| 18 | Hold On | Galerie Kernweine | Product Design | 2021 |
| 19 | Stair Shelf | Fonadzione Kenta | Product Design | 2021 |
| 20 | Concept Office | GoodSessions | Product Design | 2021 |
| 21 | Endless Garden | Designwanted | Product Design | 2021 |
| 22 | The Office | Raw Senses | Product Design | 2021 |
| 23 | EN312 | Ukurant | Product Design | 2021 |
| 24 | EN312 | The Lost Graduation Show | Product Design | 2021 |
| 25 | Concept Office | Form | Product Design | 2021 |
| 26 | One Dollar Glasses | Make me! | Product Design | 2019 |
| 27 | Werkstatthaus | StirPad | Product Design | 2019 |

- Hover baris proyek (di-hover 2×): baris yang di-hover berubah menjadi hitam sementara semua baris lain berubah menjadi abu-abu pucat, dan satu foto proyek besar di tengah muncul di atas tabel. Perubahan warna dan kemunculan gambar itu instan dalam tangkapan layar — tidak ada gerakan slide, fade, atau gerakan lain yang tertangkap.
- Satu gambar pratinjau proyek masih memuat saat pertama kali diambil gambarnya selama menggulir.
- Tidak ada blok footer terpisah selain tabel dan pemberitahuan cookie.

## 6. Footer

- Tidak ada blok footer terpisah selain tabel dan pemberitahuan cookie.

## 7. Halaman kedua — Info / About (https://chronicleninepress.example)

Dibuka dengan mengklik "Info". Teks yang terlihat, verbatim (termasuk typo persis seperti yang ditampilkan):

"Chronicle Nine Press is an artist and design duo working across the fields of industrial- and object design, space and creative direction. By bridging and blending different subjects and fields of practice, Chronicle Nine Press conceptually explores the environmental and contextual aspect of design today and creates transformative and humorous interventions." / "Not only thinking in objects but systems, Chronicle Nine Press investigates and illuminates the larger context of everyday objects, ranging from production and distribution systems to ecological cycles and material research." / "Services" / "Industrial Design" / "Space" / "Creativ & Art Direction" [sic — "Creativ" seperti yang ditampilkan] / "Concept & Strategy" / "Consultancy & Research" / "Slected Clients" [sic] / "Nils Holger Moormann" / "Hugo Boss" / "Magazin" / "Bottone" / "IBA 27" / "GK-Software" / "Exhibitions" / "Year" / "Chronicle Nine Press at Maison @Maison&Objet (Paris, FR)" / "2025" / "Design Disco Club @Pli office (Paris, FR)" / "2025" / "Welcome Home by Amelie Pichard (Paris, FR)" / "2025" / "Past Exhibitions" / "Zooom Rug @Other Circle (Copenhagen, DNK)" / "2025" / "Shifting Objects - Shifting Values (Copenhagen, DNK)" / "2025" / "Farm Group @Dopo Space (Milan, ITA)" / "2025" / "Traktor Chair @Salone di Aschau (Aschau, GER)" / "2024" / "Zooom Rug @Dopo Space (Milan, ITA)" / "2024" / "Bottone @Voo Space( Berlin, GER)" / "2024" / "The Office @Raw Senses (Zürich, CH)" / "2023" / "FARM @Hofgut Rimpertsweiler (Salem, GER)" / "2023" / "The Room I walk the line @Forma Gallery (Berlin, GER)" / "2023" / "No Nightlife @Wagenhallen Stuttgart (Stuttgart, GER)" / "2023" / "EN312 @Ukurant (Copenhagen, DNK)" / "2023" / "EN312 @GoodSessions (Brussels, BEL)" / "2023" / "Stair Shelf @Bienale Sindelfingen (Sindelfingen, GER)" / "2023" / "Waiting Room @Junge Kunst (Sindelfingen, GER)" / "2023" / "Workshop Collect. @East end customs (Stuttgart, GER)" / "2023" / "Please Stand Up @GoodSessions (Marseille, FR)" / "2022" / "Stair Shelf @Gallerie Fruchthalle (Rastatt, GER)" / "2022" / "Please Stand Up @GoodSessions (Brussels, BEL)" / "2022" / "Hold On @Galerie Kernweine (Stuttgart, GER)" / "2021" / "Stair Shelf @Art Basel (Basel, CH)" / "2021" / "Material Matters @Sight Unseen (Berlin, GER)" / "2021" / "Stair Shelf @Fonadzione Kenta (Milan, ITA)" / "2021" / "EN312 @The Lost Graduation Show (Milan, ITA)" / "2021" / "One Dollar Glasses @MIK, (Ludwigsburg, GER)" / "2019" / "One Dollar Glasses @make me! (Warsaw, POL)" / "2019" / "+" (expander untuk past exhibitions, tidak diklik) / "Awards" / "Rising Talent Award @Maison & Objet (Paris, FR)" / "2025" / "Archiproducts design awards Winner (Milan, ITA)" / "2023" / "Wirtschaftspreis (Sindelfingen, GER)" / "2023" / "Deutscher Designer Club Award (Frankfurt, GER)" / "2021" / "German Design Award, Nominee (Frankfurt, GER)" / "2021" / "Ein&Zwanzig Award, Shortlist (Frankfurt, GER)" / "2021" / "AED Neuland Award, Special Mention (Stuttgart, GER)" / "2021" / "Mia Seeger Award (Stuttgart, GER)" / "2019" / "Interprint Award (Łódź, POL)" / "2019" / "Paradyz Award (Łódź, POL)" / "2019" / "Office" / "Chronicle Nine Press" / "Gaisburgstraße 12B" / "70182 Stuttgart" / "Contact" / "hello@chronicleninepress.example" / "+49 (0) 15229631 485" / "@chronicleninepress.Chronicle Nine Press" / "Selected Press" / "Chronicle Nine Press @AD-Best Of Germany 2023 – Hold On @Archiproducts – Werkstatthaus @Form 297 – Studio Visit @Good Session – Werkstatthaus @StirPad – Newcomer @AD Germany – Werkstatthaus@ Sightunseen – Endless Garden @designwanted – Endless Garden @stylepark – Endless Garden @americanhardwood – Concept Office @MD Mag – Concept Office @AD Germany – Concept Office @Sight Unseen – Concept Office @Baunetz-id – Concept Office @Designboom – Concept Office @Stuttgarter Zeitung – The One Dollar Glasses @ designwanted – The One Dollar Glasses @Designboom – Hold On @Material Report Raumprobe – 266 Weltverbessernde Projekte @Deutscher Designer Club" / "Workshops, Lectures, Events" / "Endless Bread @Hofgut Rimpertsweiler (workshop)" / "2023" / "DDCAST @Deutscher Designer Club (podcast)" / "2021" / "Antropofago @Base Milan (podcast)" / "2021" / "Chronicle Nine Press @HBK Saar (online lecture)" / "2021" / "One Dollar Glasses @ABK Stuttgart (workshop)" / "2019" / "©H-O 2025 V1.2-DE" / "Imprint".

Animasi di halaman ini: tidak ada yang teramati; halaman berupa daftar-daftar statis, dan expander "+" tidak diklik. Durasi: tidak tercatat.

## 8. Animasi

- Hover, diulang dua kali pada "IBA Markers" (baris pertama) dan "Deconstructing Icons": baris yang di-hover berubah menjadi hitam sementara semua baris lain berubah menjadi abu-abu pucat, dan satu foto proyek besar di tengah muncul di atas tabel (untuk "Deconstructing Icons", foto kemeja/kain biru pucat yang kusut). Perubahan warna dan kemunculan gambar itu instan dalam tangkapan layar — tidak ada gerakan slide, fade, atau gerakan lain yang tertangkap; durasi tidak tercatat.
- Scroll: tabel bergulir normal; header "Chronicle Nine Press / Info" tetap terlihat saat menggulir tabel (header sticky — posisi, bukan animasi).
- Load: tanpa loader, tanpa gerakan intro; lambatnya muat ulang adalah pemuatan, bukan animasi. Tidak ada yang berputar atau berulang.
- Perubahan keadaan instan (tidak dihitung sebagai animasi): perubahan warna baris hitam/abu-abu saat hover.
- Semua durasi: tidak tercatat.
- Nilai CSS semua transisi .5s ease dan fadeIn 1s hanya ada di section INSPEKSI TERMINAL pada prompt.md — browser tidak melihat gerakan fade/slide saat hover, jadi nilai itu tidak dipetakan ke baris §8A mana pun dan tidak direplika sebagai animasi di build.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Hover baris proyek: baris yang di-hover berubah menjadi hitam, semua baris lain berubah menjadi abu-abu pucat, satu foto proyek besar muncul di tengah di atas tabel | Hover, baris proyek di tabel homepage | BELUM TERAMATI (perubahan warna dan kemunculan gambar instan, tanpa gerakan slide, fade, atau gerakan lain yang tertangkap) | tidak tercatat |
| 2 | Scroll: tabel bergulir normal | Scroll, homepage | BELUM TERAMATI (guliran normal, tidak ada gerakan yang dipicu guliran) | tidak tercatat |
| 3 | Load: halaman tampil tanpa loader dan tanpa gerakan intro | Load, homepage | BELUM TERAMATI (tanpa loader, tanpa gerakan intro; lambatnya muat ulang adalah pemuatan, bukan animasi) | tidak tercatat |
| 4 | Header "Chronicle Nine Press / Info" tetap terlihat saat menggulir tabel | Scroll, header homepage | BELUM TERAMATI (header sticky — posisi, bukan animasi) | tidak tercatat |

Terdokumentasi: 0 animasi. Belum teramati: 4 animasi.

## 9. Alur

Homepage: hero "Chronicle Nine Press" — tabel proyek 27 baris — hover baris (baris hitam, baris lain abu-abu pucat, foto pratinjau muncul di tengah) — klik judul proyek (tautan, tidak diklik di sesi ini) — klik "Download presskit" (tidak diklik di sesi ini) — klik judul kolom untuk mengurutkan — klik "Info" (halaman Info/About). Halaman Info: daftar Services, Slected Clients, Exhibitions, Past Exhibitions, Awards, Office, Contact, Selected Press, Workshops/Lectures/Events; expander "+" tidak diklik.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Nilai CSS semua transisi .5s ease dan fadeIn 1s hanya ada di section INSPEKSI TERMINAL pada prompt.md — browser tidak melihat gerakan fade/slide saat hover, jadi nilai itu tidak dipetakan ke baris §8A mana pun dan tidak direplika sebagai animasi di build. Hover di build tampil instan, tanpa transisi.
- Foto pratinjau proyek saat hover diganti blok placeholder netral (tanpa aset eksternal, tanpa gambar) — build tidak memakai gambar apa pun.
- Bagian hover di laporan menyebut baris "IBA Markers" dan "Deconstructing Icons" yang tidak ada di daftar 27 baris — disalin apa adanya seperti di laporan, jangan diubah/dilengkapi.
- Judul proyek adalah tautan dan "Download presskit" adalah tautan — keduanya tidak diklik di sesi observasi; di build keduanya tautan data-dead.
- Muat ulang sempat timeout sekali saat halaman masih stabil dan browser memulihkan posisi guliran — dicatat seperti teramati, bukan sebagai cacat halaman.
- Tidak ada harga di situs ini.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Pemberitahuan cookie, verbatim (dibiarkan utuh): "This website uses cookies. If you continue to use the website, we will assume that you agree." / "Yes" / "No" / "More" / "Imprint".
- Nilai CSS (lihat section INSPEKSI TERMINAL pada prompt.md): semua transisi .5s ease; anomali verbatim `transition:height 200 ease` (tanpa satuan `ms`/`s` pada `200` — tertulis begitu di file CSS; jangan "diperbaiki" jadi 200ms); `animation:cookies_fadeIn__UmzCF 1s ease` (banner cookie, 1 detik) dan `animation:project_fadeIn__km7GT 1s linear` (wrapper proyek, 1 detik). Browser tidak melihat gerakan fade/slide apa pun — nilai ini tidak direplika sebagai animasi di build.
- Expander "+" di halaman Info tidak diklik.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://chronicleninepress.example — dicek terminal 27 Nov 2026 ~20:20 Makkah, homepage 112.474 byte (HTTP 200), CSS 2 file, 21.408 karakter.
  - `_next/static/css/29108b0e478e6308.css` (5.526 byte).
  - `_next/static/css/bb7e776c72ced7a1.css` (15.880 byte).
- Font: **Monument-Regular** (sans, body) + **Monument-Medium** (judul landing). `@font-face`: Monument-Medium, Monument-Regular, swiper-icons. Body: `font-family:Monument-Regular,sans-serif; font-size:20px`.
- Warna token (`:root`): `--bg-color:#fff`, `--primary-color:#000`; aksen `--bg-color:#af7653` (cokelat tanah — dipakai pada satu konteks); `--swiper-theme-color:#007aff`; hex: `#000` (6×), `#fff` (2×), `#af7653` (1×).
- Durasi & easing:
  - `transition:top .5s ease` (2× — wrapper daftar proyek + wrapper mobile), `transition:height .5s ease` (wrapper proyek aktif), `transition:opacity .5s ease` (landing wrapper) — **500 ms ease adalah transisi situs ini**.
  - Anomali verbatim di CSS situs: `transition:height 200 ease` (tanpa satuan `ms`/`s` pada `200` — tertulis begitu di file CSS; jangan "diperbaiki" jadi 200ms).
  - Animasi: `animation:cookies_fadeIn__UmzCF 1s ease` (banner cookie, 1 detik) dan `animation:project_fadeIn__km7GT 1s linear` (wrapper proyek, 1 detik).
  - Keyframes: cookies_fadeIn__UmzCF, project_fadeIn__km7GT. Easing: hanya `ease` (6×) — tidak ada cubic-bezier di CSS situs.
  - Swiper (library): `transition-property:transform` / `transform,height` — tanpa durasi eksplisit di CSS ini.
- Radius: hanya `50%` (1×) — praktis tanpa radius. Border: `--border:1.5px solid` (1.5px, bukan 1px).
- Ukuran teks: body 20px; `h1,h2,p` 22.5px (line-height 22px); `@media print` 17pt/19pt. Variabel teks kecil: `--XSfontSize:13px` (line-height 16px, default/desktop) → **11px** (line-height 13px) pada `max-width:1100px`. Judul landing `.landing_wrapper__hpRdn h1`: **15vw**, letter-spacing -.5vw, Monument-Medium; ada aturan kedua **25vw** (line-height 22vw, text-align center, width 100vw) — pemetaan breakpoint aturan kedua tidak terpetakan persis dari CSS.
- Layout & mobile: breakpoint **hanya 1100px dan 1580px** (`@media screen and (max-width:1100px)` 7×; `max-width:1580px` 1×). Margin token: `--margin-S:8px`, `--margin-M:30px`, `--margin-L:390px` (default) → 250px (≤1100px), `--margin-XL:600px`. `max-width:1100px` dipakai sebagai lebar pemutus layout; tidak ada `max-width` container px lain.
- H1/container/grid: **tidak ada `<title>` dan tidak ada `<h1>`/`<h2>` di HTML mentah** (Next.js, konten di-render JS — `<div id="__next">` + chunk JS). H1 landing hanya ada di CSS (`landing_wrapper__hpRdn h1`). Inline `style="...transition..."`: 0. Tidak ada class `max-w-[...]` / `grid-cols-*`.
- Yang BELUM TERAMATI: judul halaman (tidak ada `<title>` di HTML mentah); H1 tidak tercatat dari terminal; pemetaan breakpoint aturan landing 25vw.
- Pemetaan ke §8A: browser TIDAK melihat gerakan fade/slide saat hover, jadi nilai .5s ease dan fadeIn 1s di atas TIDAK dipetakan ke baris §8A mana pun — semua durasi §8A tetap "tidak tercatat". Nilai cookies_fadeIn 1s milik banner cookie yang tidak direplika.

---

## GENERATION PROMPT

Bangun replika 1:1 situs Chronicle Nine Press sebagai satu file `index.html` mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar/video/audio) dari spesifikasi di atas. Tampilkan homepage desktop (header sticky "Chronicle Nine Press" bergaris bawah + "Info" di kiri atas, dua titik kecil hitam dan cokelat-krem di kanan atas, hero serif raksasa "Chronicle Nine Press", sub-baris deskripsi, tabel proyek 27 baris dengan judul kolom "Chronicle Nine Press" / "Client/Collaborator" / "Case" / "Year ↓" / "Presskit" dan tautan "Download presskit" di tiap baris) dan halaman kedua Info/About sebagai view terpisah dalam file yang sama (klik "Info" menampilkannya; semua teks verbatim termasuk typo "Creativ" dan "Slected Clients"). Semua teks verbatim dari spesifikasi, huruf kapital ditulis persis huruf besar (jangan pakai CSS text-transform). Hover baris proyek: baris yang di-hover berubah hitam, baris lain abu-abu pucat, blok placeholder foto proyek muncul di tengah — semuanya INSTAN tanpa transisi (situs ini jujur statis, §8A 0/4; jangan pakai nilai CSS .5s ease atau fadeIn 1s untuk animasi apa pun). Judul kolom bisa diklik untuk mengurutkan tabel. Jangan replika pemberitahuan cookie. Jangan tambah elemen yang tidak ada di spesifikasi. Warna memakai nama warna CSS deskriptif (bukan kode hex); font memakai keluarga generik serif untuk hero dan sans-serif untuk tabel/badan teks.
