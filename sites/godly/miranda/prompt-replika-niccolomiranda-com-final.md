# Prompt Replika 1:1 — Freja Lind One — https://frejalindone.example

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
# Spesifikasi Replika 1:1 — Freja Lind One — https://frejalindone.example

Gabungan No. 343 (DPS batch 29, Godly). Diobservasi live 27 Nov 2026 (16:22–16:36 UTC). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Work, via "ALL WORK!"). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner atau pop-up yang teramati di situs ini pada tampilan mana pun.

## 1. Identitas

- Nama situs: Freja Lind One (Niccolò Freja Lind One).
- URL: https://frejalindone.example
- Jenis: situs portofolio interaktif (paper-portfolio / koran), satu homepage panjang + halaman kedua Work.
- Bahasa: Inggris (dengan nama proyek dan beberapa label dalam bahasa lain).
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar kertas bertekstur krem; teks dan garis hitam; pita hitam dengan "Freja Lind One" krem pucat; tag "NEW" oranye-merah; huruf drop-cap "A" hitam besar di awal teks about.
- Gaya blackletter / old-English untuk "The Freja Lind One Portfolio"; serif condensed tebal besar untuk heading seperti "THE WORK OF" dan "LET'S TALK!"; sans-serif kecil polos untuk label seperti "TIP: DRAG THE IMAGE SIDEWAYS" dan "AWARDS".
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Bar atas: "Amsterdam, NL" di kiri atas, "The Freja Lind One Portfolio" di tengah (blackletter / old-English), ikon menu hamburger dua garis di kanan atas.
- Menu hamburger TIDAK dibuka — isinya tidak tercatat.
- Tautan "ALL WORK!" di baris koran atas.

## 4. Hero

- Baris koran tiga kolom di bawah bar atas, lalu pita hitam raksasa dengan "Freja Lind One" dalam huruf krem pucat besar, terpotong di tepi kanan.
- Teks placeholder "Background Image" terlihat menggantikan gambar di baris atas (gambar tidak termuat pada momen itu).
- Tidak ada animasi load-in berwaktu yang terukur.

## 5. Isi homepage

Teks verbatim homepage, berurutan seperti di halaman: "Amsterdam, NL" ; "The Freja Lind One Portfolio" ; "AVRO|KO" ; "NEW" ; "2023" ; "ALL WORK!" ; "WOW CONCEPT" ; "NEW" ; "2023" ; "Background Image" ; "Freja Lind One" ; "THE" ; "WORK" ; "OF" ; "2023 —" ; "TIP: DRAG THE IMAGE SIDEWAYS" ; "Books of Ye" ; "NEW" ; "2022" ; "AvroKO" ; "NEW" ; "2023" ; "WOW Concept" ; "NEW" ; "2023" ; "Thinkers" ; "2022" ; "The Roger Hub" ; "NEW" ; "2023" ; "Cobo" ; "2022" ; "Argor-Heraeus" ; "2022" ; "Prada Employees" ; "2022" ; "THE NEWSPAPER" ; "NICCOLÒ Freja Lind One" ; "is an" ; "Italian Interactive" ; "Designer" ; "Amsterdam based. He worked as a Front-end Developer and Designer for the digital agency" ; "“A QUEST”" ; "and currently as a Freelance with selected international" ; "brands & studios." ; "MORE ABOUT ME" ; "NICCOLÒ" ; "Freja Lind One©" ; "The Freja Lind One Portfolio" ; "Amsterdam, NL" ; "Amsterdam, NL" ; "Issue 01 —" ; "2023" ; "Amsterdam, NL" ; "AWARDS" ; "Site of the Day" ; "x12" ; "AWWWARDS" ; "Site of the Day" ; "x04" ; "CSSDA" ; "Site of the Month" ; "x01" ; "Site of the Day" ; "x03" ; "FWA" ; "Honoree" ; "x01" ; "AWWWARDS" ; "Developer Award" ; "x07" ; "AWWWARDS" ; "Honorable Mention" ; "x12" ; "AWWWARDS" ; "Mobile Excellence" ; "x01" ; "AWWWARDS" ; "Best UI" ; "x01" ; "AWWWARDS" ; "Site of the Day" ; "x02" ; "THE FWA" ; "Site of the Day" ; "x02" ; "CSSDA" ; "Site of the Month" ; "x01" ; "CSSDA" ; "THEY SAY..." ; "Niccolò's work is so" ; "damn good..." ; "he's one of the best frontend developers in the game." ; "The way he crafts websites is a work of art." ; "NICCOLÒ Freja Lind One" ; "I could not be happier with the" ; "final product and the process. Niccolò is truly a talented individual. I recommend him highly and look forward to the next project with him!" ; "JOSHUA DAVIS" ; "One of the most passionate and talented designers I have ever worked with." ; "GORKEM CETIN" ; "Niccolò is a" ; "brilliant developer whose attention to detail and passion for web design make him stand out from the crowd." ; "NICCOLÒ Freja Lind One" ; "He is a" ; "hard worker and I think he is a great addition to any team, as he is a team player and a great communicator." ; "GIUSEPPE MARZO" ; "If you're looking for a" ; "talented developer and designer who delivers results, look no further than Niccolò." ; "MATTHEW SMITH" ; "THE" ; "WORK" ; "OF" ; "2023 —" ; "TIP: DRAG THE IMAGE SIDEWAYS" ; "Books of Ye" ; "NEW" ; "2022" ; "AvroKO" ; "NEW" ; "2023" ; "WOW Concept" ; "NEW" ; "2023" ; "Thinkers" ; "2022" ; "The Roger Hub" ; "NEW" ; "2023" ; "Cobo" ; "2022" ; "Argor-Heraeus" ; "2022" ; "Prada Employees" ; "2022" ; "LET'S TALK!" ; "Are you looking for an" ; "eye-catching design? Let's" ; "create something great" ; "together." ; "Email Me" ; "AVAILABILITY –" ; "February 2022" ; "Let's create" ; "something together" ; "Email Me" ; "Let's create" ; "something together" ; "Email Me" ; "Freja Lind One©" ; "Legal" ; "TWITTER · INSTAGRAM · DRIBBBLE · BEHANCE".

Perhatikan ejaan seperti ditampilkan, termasuk "DRIBBBLE" dengan tiga B, "LET'S TALK!", "Freja Lind One©", dan "NICCOLÒ" dengan aksen grave.

### 5.1 Carousel karya

- Tiga carousel karya di homepage, masing-masing berlabel "TIP: DRAG THE IMAGE SIDEWAYS".
- Proyek carousel pertama: "Books of Ye" (NEW, 2022), "AvroKO" (NEW, 2023), "WOW Concept" (NEW, 2023), "Thinkers" (2022), "The Roger Hub" (NEW, 2023), "Cobo" (2022), "Argor-Heraeus" (2022), "Prada Employees" (2022).
- Carousel ketiga mengulang daftar proyek yang sama.
- Gambar termuat berselang-seling di lingkungan observasi: saat load pertama 5 gambar ter-decode dan 2 masih pending; di tampilan berikutnya 7 gambar dilaporkan tidak tersedia di satu momen lalu ter-decode lagi.

### 5.2 Koran dan about

- Section koran: "THE NEWSPAPER" ; "NICCOLÒ Freja Lind One" ; "is an" ; "Italian Interactive" ; "Designer" ; "Amsterdam based. He worked as a Front-end Developer and Designer for the digital agency" ; "“A QUEST”" ; "and currently as a Freelance with selected international" ; "brands & studios." ; "MORE ABOUT ME".
- Huruf drop-cap "A" hitam besar di awal teks about.
- "NICCOLÒ" ; "Freja Lind One©" ; "The Freja Lind One Portfolio" ; "Amsterdam, NL" ; "Amsterdam, NL" ; "Issue 01 —" ; "2023" ; "Amsterdam, NL".

### 5.3 Awards

- "AWARDS" ; "Site of the Day" ; "x12" ; "AWWWARDS" ; "Site of the Day" ; "x04" ; "CSSDA" ; "Site of the Month" ; "x01" ; "Site of the Day" ; "x03" ; "FWA" ; "Honoree" ; "x01" ; "AWWWARDS" ; "Developer Award" ; "x07" ; "AWWWARDS" ; "Honorable Mention" ; "x12" ; "AWWWARDS" ; "Mobile Excellence" ; "x01" ; "AWWWARDS" ; "Best UI" ; "x01" ; "AWWWARDS" ; "Site of the Day" ; "x02" ; "THE FWA" ; "Site of the Day" ; "x02" ; "CSSDA" ; "Site of the Month" ; "x01" ; "CSSDA".

### 5.4 Testimoni

- "THEY SAY..." dengan lima kutipan dan nama: "Niccolò's work is so" ; "damn good..." ; "he's one of the best frontend developers in the game." ; "The way he crafts websites is a work of art." ; "NICCOLÒ Freja Lind One" ; "I could not be happier with the" ; "final product and the process. Niccolò is truly a talented individual. I recommend him highly and look forward to the next project with him!" ; "JOSHUA DAVIS" ; "One of the most passionate and talented designers I have ever worked with." ; "GORKEM CETIN" ; "Niccolò is a" ; "brilliant developer whose attention to detail and passion for web design make him stand out from the crowd." ; "NICCOLÒ Freja Lind One" ; "He is a" ; "hard worker and I think he is a great addition to any team, as he is a team player and a great communicator." ; "GIUSEPPE MARZO" ; "If you're looking for a" ; "talented developer and designer who delivers results, look no further than Niccolò." ; "MATTHEW SMITH".
- Kartu testimoni bertumpuk horizontal.

### 5.5 Footer

- "LET'S TALK!" ; "Are you looking for an" ; "eye-catching design? Let's" ; "create something great" ; "together." ; "Email Me" ; "AVAILABILITY –" ; "February 2022".
- Blok "Let's create" ; "something together" ; "Email Me" berulang tiga kali.
- "Freja Lind One©" ; "Legal" ; "TWITTER · INSTAGRAM · DRIBBBLE · BEHANCE".

## 6. Footer

- Sama seperti 5.5: "LET'S TALK!" — "Email Me" (×3) — "AVAILABILITY –" "February 2022" — "Freja Lind One©" — "Legal" — "TWITTER · INSTAGRAM · DRIBBBLE · BEHANCE".

## 7. Halaman kedua — Work (https://frejalindone.example)

- Sidebar kiri dengan ikon hamburger, "The Freja Lind One Portfolio" tertulis vertikal, dan "Amsterdam, NL" tertulis vertikal di bawah.
- Area utama: "FEATURED" dan "WORK" sebagai huruf krem pucat besar di blok hitam; gambar perangko dengan sunburst oranye, tanda tangan, dan teks "NAME Niccolò Freja Lind One" dan "DATE 12/10/1995".
- Teks pengantar: "As an artisan, I like to start from raw matter and give life to an iconic product that makes your brand stand out — starting from a Visual Strategy that guide the client's vision to reality." (perhatikan "that guide" seperti ditampilkan).
- Di kanan, kolom-kolom vertikal, satu per proyek, dengan nama proyek tertulis vertikal dalam serif hitam besar, tag "NEW" oranye dan tahun di bawah bila ada: "WOW CONCEPT" / "NEW" / "2023"; "THE ROGER HUB" / "NEW" / "2023"; "AVRO|KO" / "NEW" / "2023"; "COBO©" / "2022"; "THINKERS" / "2022"; dan kolom-kolom selanjutnya untuk proyek-proyek lain.
- Daftar proyek lengkap di halaman ini: WOW Concept (2023, New), The Roger Hub (2023, New), AvroKO (2023, New), Cobo (2022), Thinkers (2022), Argor-Heraeus (2022), Om Swami (2022), The Books of Ye (2022), Prada Employees (2022), The Hiring Chain (2021), Aquerone (2021), Sal Parasuco (2021), Edoardo Smerilli (2020), Chiara Luzzana (2020), Loftgarten (2020), Déplacé Maison (2019), plus item "Coming Out – July 2023", "Unexpected Time is a classic-furitistic gamification web experience showcasing the lost history & cu…" (perhatikan "furitistic" seperti ditampilkan, terpotong dengan "…"), lalu "LET'S TALK!" / "Are you looking for an" / "eye-catching design? Let's" / "create something great" / "together." / "EmailMe" / "AVAILABILITY –" / "February 2022".
- Di screenshot halaman ini, 31 gambar dilaporkan tidak tersedia dan kolom proyek tampil sebagai kolom krem kosong dengan hanya nama vertikal, tag "NEW", dan tahun yang terlihat — gambar proyeknya sendiri tidak tampil di tangkapan itu.

## 8. Animasi

- Transisi halaman: mengklik "ALL WORK!" tidak bernavigasi sekaligus — layar pertama menjadi hampir seluruhnya hitam, dengan tepi kertas sobek terlihat di bawah bar atas, dan halaman Work (https://frejalindone.example) muncul setelah menunggu sekitar 5 detik; durasi transisi persis dalam ms adalah "not recorded".
- Section muncul saat halaman di-scroll; tidak ada durasi fade atau slide yang teramati atau terukur, jadi timing scroll-reveal adalah "not recorded".
- Hover pada kartu karya "AvroKO" tidak menghasilkan perubahan terlihat di screenshot (tidak ada zoom, overlay, atau gerakan yang teramati).
- Carousel karya berlabel "TIP: DRAG THE IMAGE SIDEWAYS" dan kartu testimoni bertumpuk horizontal, menandakan kontrol drag, tapi percobaan drag menyamping pada carousel atas tidak menghasilkan gerakan teramati: percobaan drag pointer timeout dengan hasil tidak diketahui dan carousel berada di posisi yang sama sesudahnya, jadi gerakan drag tidak terverifikasi di sini.
- Blok footer "Let's create something together / Email Me" yang berulang dan carousel karya yang berulang adalah seperti tercantum di atas, bukan animasi.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Page transition to Work (black screen + torn-paper edge) | Click "ALL WORK!", homepage | Terverifikasi | tidak tercatat |
| 2 | Scroll reveal of sections | Scroll, whole homepage | BELUM TERAMATI (sections appeared as scrolled into view; no fade or slide duration observed or measured) | tidak tercatat |
| 3 | Work carousel drag ("TIP: DRAG THE IMAGE SIDEWAYS") | Drag, work carousel | BELUM TERAMATI (drag attempt timed out with unknown outcome; carousel in same position afterwards) | tidak tercatat |
| 4 | Hover work card ("AvroKO") | Hover, work carousel card | BELUM TERAMATI (no visible change observed) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage: bar atas "Amsterdam, NL" / "The Freja Lind One Portfolio" / hamburger — baris koran tiga kolom — pita hitam "Freja Lind One" — carousel karya 1 — section koran — section about — carousel karya 2 — awards — carousel testimoni — carousel karya 3 — footer "LET'S TALK!". Halaman kedua Work: sidebar vertikal — "FEATURED" / "WORK" di blok hitam — gambar perangko — teks pengantar — kolom-kolom proyek vertikal — "LET'S TALK!".

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Gambar karya, foto, dan gambar perangko diganti placeholder berlabel (bukan gambar asli); pada halaman Work, kolom proyek tampil sebagai kolom krem kosong dengan nama vertikal + tag "NEW" + tahun, sesuai tangkapan observasi (31 gambar tidak tersedia).
- Transisi halaman ke Work di build memakai jeda generik singkat (layar hitam lalu halaman Work); durasi persis transisi asli tidak tercatat — pengamatan hanya mencatat halaman Work muncul setelah menunggu sekitar 5 detik.
- Carousel karya di build tampil sebagai deretan horizontal yang bisa di-scroll (overflow), tanpa gerakan drag yang diklaim; gerakan drag tidak terverifikasi.
- Deskripsi proyek yang terpotong dengan "…" tetap terpotong; tidak dilengkapi.
- Menu hamburger tidak dibuka saat observasi — isinya tidak tercatat.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Deskripsi proyek dalam struktur halaman terpotong dengan "…" (contoh: "WOW Concept is a the world’s first concept store based in Madrid revolutionizing retail with a dynam…" dan "As an artisan, I like to start from raw matter and give life to an iconic product that makes your br…") — potongan itu seperti ditampilkan di halaman, tidak dilengkapi, dan tidak masuk build (hanya data halaman).
- Menu hamburger tidak dibuka, jadi isinya tidak tercatat.
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.
- Gambar yang berselang-seling gagal termuat/ter-decode di lingkungan observasi dicatat apa adanya pada momen tiap tangkapan; isi gambar yang tidak tampil tidak dikarang.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://frejalindone.example — dicek terminal 27 Nov 2026, homepage 67.777 byte, CSS 2 file, total 93.368 karakter + 15 blok `<style>` inline 13.026 karakter.
- Font: **Canopee**, **Domaine Display**, **Editorial New**, **Germgoth** (+ webflow-icons) — @font-face di `miranda-paper-portfolio.webflow.1c78bb630.min.css`.
- Warna token (data terukur, hanya untuk teks prompt — jangan dipakai di build): `#1d1d1b` 40×, `#cdc6be` 36×, `#fff` 15×, `#000` 11×, `#ddd` 6×, `#222` 6× (webflow.css); inline: `#96B59F` 4× (doodle hijau), `#1D1D1B`, `#CDC6BE`, `#69645f`. Token `--ds-...` / `--v0-...`: tidak tercatat.
- Elemen utama: tidak ada form/prompt box; tidak ada inline `style="...transition..."` di HTML. H1 di HTML mentah (4): menu "Index" / "Work" / "About" (`<h1 class="menu-title m1/m2/m3">`) + head "Freja Lind One" (`<h1 class="head h">`). Bukan Tailwind — tidak ada class `max-w-[...]` / `grid-cols-*`.
- Durasi & easing:

| Elemen / nilai | Durasi | Easing | Sumber |
|---|---|---|---|
| `.marquee--inner`: bettermarquee (hover: pause) — AKTIF | 4s linear infinite | linear | inline `<style>` |
| `animation: marquee 8s linear infinite` — DICOMMENT di CSS, TIDAK AKTIF; keyframes `marquee` ada tapi tidak dipakai | 8s (tidak aktif) | linear | inline `<style>` |
| `#app`: opacity | 1s | ease-out | inline `<style>` |
| `.doodle-hover` (headline): stroke-dashoffset | 600ms | cubic-bezier(0.785, 0.135, 0.15, 0.86) | inline `<style>` |
| spin | .8s linear infinite | linear | `webflow.css` |
| all / background-color / color / letter-spacing / transform / opacity / width | .1s–.5s | ease-in-out / cubic-bezier(.65,0,.35,1) / cubic-bezier(.645,.045,.355,1) | `webflow.css` |
| `@keyframes`: spin (webflow); marquee + bettermarquee (inline; bettermarquee = translate3d(0,0,0)→(-30%,0,0)) | — | — | `webflow.css` + inline |
| `--default-transition-duration` | tidak tercatat | — | — |

- Layout & mobile: Breakpoint 479px / 767px / 991px (webflow), 992px / 1440px (inline). Font-size tersering (vw-based): 4vw 13×, 6vw 12×, 2vw 10×, 3vw 9×, 5vw 7×, 14px 6×, 4.5vw, 8vw, 1.5vw, 18px, 1.2vw, 11vw. Border-radius: 50% 5×, 3px 2×, 10px 1×, 100% 1×.
- Yang BELUM TERAMATI: `prefers-reduced-motion`: tidak ada; file `locomotive-scroll.min.css` (1.367 karakter) adalah library Locomotive Scroll, bukan tema situs — nilainya tidak dipakai sebagai nilai situs.
- Catatan untuk §8A: marquee aktif adalah **bettermarquee 4s**, bukan `marquee 8s` (yang 8s dicomment dan tidak dipakai). Nilai bettermarquee 4s dan doodle-hover 600ms TIDAK dipetakan ke baris §8A mana pun — browser tidak pernah melihat marquee atau doodle-hover bergerak di layar — keduanya tetap di section terminal ini saja. Opacity `#app` 1s ease-out juga BUKAN durasi transisi halaman ke Work — durasi transisi itu tetap "tidak tercatat".
