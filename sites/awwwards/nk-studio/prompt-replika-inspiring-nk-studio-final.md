# Prompt Final Replika 1:1 — Folio System (foliosystem.example)

- **URL:** https://foliosystem.example
- **JENIS SITUS:** Anniversary / Testimonial archive (arsip cerita inspirasi 20 tahun foliosystem.example)
- **Tanggal observasi:** 27 Nov 2026, 07:49–08:22 +03 (live browser Env 1, load 2×)
- **Sumber:** laporan inspeksi DPS batch-04-dps-awwwards (laporan-inspeksi-batch-04-dps.md) + replika-inspiring-nk-studio-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

# PERAN

Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, dan membangun ulang website agar sama persis 1:1 dengan aslinya.

# TUJUAN

Bangun ulang website Folio System (foliosystem.example) (https://foliosystem.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Bangun HANYA dari spesifikasi di bawah ini. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.

# ATURAN DASAR

1. SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca. Teks yang aslinya huruf kapital semua tetap huruf kapital semua.
2. JANGAN PERBAIKI TYPO/EJAAN ASLI.
3. JANGAN UBAH ANGKA, HARGA, TANGGAL. Angka disalin persis seperti di spesifikasi — termasuk "33", "0/33", "0% OF INSPIRATION SUMMED", "1:58 READING TIME".
4. JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup, banner cookie interaktif, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau hiasan lain yang tidak ada di spesifikasi.
5. JANGAN UBAH MODEL INTERAKSI. Kata headline hero reveal satu demi satu dengan blur menajam; kartu arsip melayang/berputar di ruang 3D; klik kartu yang terlihat (tengah) membuka detail testimoni; klik kartu yang tidak di tengah ditolak (tidak terlihat) — jangan dibuat bisa diklik.
6. JANGAN UBAH ARSITEKTUR HALAMAN. Situs ini SATU HALAMAN utama + tampilan detail testimoni (parameter URL) sebagai view terpisah di file yang sama.
7. JANGAN PINDAH ELEMEN.
8. JANGAN UBAH BERAT FONT. Kalau aslinya tipis, jangan dibuat tebal.
9. JANGAN BEKUKAN ANIMASI TRANSIEN. Kata hero harus reveal satu demi satu dengan blur menajam; latar aurora harus melayang pelan; kartu arsip harus melayang/berputar; kursor titik putih harus mengikuti pointer.
10. ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Deskripsikan foto portrait asli sedetail mungkin; kalau harus memakai pengganti, catat itu sebagai perbedaan di laporan verifikasi.
11. JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
12. JANGAN PERNAH mengarang kode hex warna atau nama font. Warna dan font hanya deskripsi kata-kata; kalau tidak terpublikasi tulis "described, no hex published".
13. Durasi/easing animasi HANYA kalau teramati; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik.
14. Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan. Nama lengkap di balik inisial kartu ("A.", "G.", "R.") JANGAN dilengkapi; gerakan pembukaan arsip JANGAN dikarang; tujuan tombol "ENG" dan navigasi "M…" JANGAN ditebak.
15. KONTRADIKSI DICATAT APA ADANYA DI KEDUA SISI. 33 cerita vs 35 entri kartu (termasuk duplikat "The beauty of the invisible" dua kali) vs "0% OF INSPIRATION SUMMED" — tulis apa adanya; duplikat JANGAN dihapus.

# SPESIFIKASI

# Spesifikasi Replika 1:1 — Folio System (foliosystem.example)

- **URL:** https://foliosystem.example
- **JENIS SITUS:** Anniversary / Testimonial archive (arsip cerita inspirasi 20 tahun foliosystem.example)
- **Tanggal observasi:** 27 Nov 2026, 07:49–08:22 +03 (live browser Env 1, load 2×)
- **Sumber:** laporan inspeksi DPS batch-04-dps-awwwards (laporan-inspeksi-batch-04-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Folio System
- URL: https://foliosystem.example
- Jenis situs: Anniversary / Testimonial archive (arsip cerita inspirasi 20 tahun foliosystem.example)
- Tanggal observasi: 27 Nov 2026
- Page title homepage: tidak tercatat di laporan inspeksi.
- Page title halaman kedua: "The beauty of the invisible / Folio System /foliosystem.example ®".

## 2. PETA SITUS

- Satu halaman utama + tampilan detail testimoni (parameter URL, bukan halaman terpisah).
- Halaman utama: homepage (https://foliosystem.example) — hero + arsip 3D (dibuka dari tombol "Explore the inspiration archive").
- Halaman kedua: detail testimoni (https://foliosystem.example) — dibuka dengan mengklik kartu "The beauty of the invisible — Patricia Pomies".
- Navigasi di tampilan detail: "Home", "M…", "Explore the inspiration archive", "ENG" — tujuan "M…": BELUM TERAMATI (terpotong di tampilan).
- Tombol bahasa "ENG": BELUM TERAMATI (tidak diklik).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Halaman: latar aurora hijau-teal sangat gelap dengan kilau mint pucat yang lembut.
- Hero: headline serif putih besar; label kecil sans-serif abu-abu pucat; tombol pill hijau mint pucat.
- Arsip: kartu-kartu gelap mengambang di ruang 3D gelap; kartu di tengah tajam di dalam lingkaran titik-titik tipis, kartu di luar tengah blur.
- Halaman detail testimoni: putih dengan teks serif hitam dan placeholder portrait lingkaran abu-abu kecil.
- Banyak gambar portrait tetap berupa placeholder abu-abu dan masih memuat saat diamati.

## 4. TIPOGRAFI

(described, no font names published)

- Headline hero serif besar berwarna putih.
- Label kecil sans-serif abu-abu pucat.
- Halaman detail testimoni: teks serif hitam.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Load pertama: layar putih polos lebih dari 10 detik, header dan tombol ada di dokumen tapi tidak terlihat di layar. Setelah reload, hero gelap akhirnya muncul. Load kedua juga lambat, tanpa loader, persentase, atau teks progres yang terlihat.
- Header: "Folio System" di kiri atas, "ENG" di kanan atas, dan tombol persegi putih kecil di kanan atas.
- Hero: headline serif besar, subteks, tombol "Explore the inspiration archive".
- Kiri bawah: label "SWIPE TO EXPLORE" dengan "YOUR SPARKS 0/33" di sampingnya.
- Arsip: ruang 3D gelap berisi kartu-kartu gelap mengambang; kartu tengah tajam dalam lingkaran titik-titik tipis.
- Detail testimoni: halaman putih, teks serif hitam, placeholder portrait lingkaran abu-abu.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://foliosystem.example)
1. Header — "Folio System", "ENG", tombol persegi putih kecil
2. Hero — "Before we Folio System others, we were Folio System.", subteks "Our journey through 33 Folio System stories…", tombol "Explore the inspiration archive", label "SWIPE TO EXPLORE" + "YOUR SPARKS 0/33"
3. Arsip 3D (setelah klik tombol) — kartu-kartu mengambang (35 entri tercatat di laporan, termasuk satu duplikat)

### Halaman detail testimoni (https://foliosystem.example)
1. "The beauty of the invisible", "Patricia Pomies", "FORMER CHIEF OPERATING OFFICER AT GLOBANT"
2. "INTRODUCTION" + paragraf pembuka
3. "DISCOVER PATRICIA'S STORY" + paragraf-paragraf cerita
4. Bagian bawah: "We invited Patricia because her way of understanding leadership has Folio System us for a long time."
5. Label samping vertikal: "0% OF INSPIRATION SUMMED | 1:58 READING TIME"
6. Navigasi: "Home", "M…", "Explore the inspiration archive", "ENG"

## 7. PER SECTION

### 7.1 Load + hero (load 2×)

- Load pertama: layar putih polos lebih dari 10 detik, header dan tombol ada di dokumen tapi tidak terlihat di layar.
- Setelah reload, hero gelap akhirnya muncul. Load kedua juga lambat, tanpa loader, persentase, atau teks progres yang terlihat di titik mana pun.
- Hero, serif besar: "Before we Folio System others, we were Folio System." — kata "Folio System" muncul dua kali sebagai tombol terpisah.
- Subteks: "Our journey through 33 Folio System stories. Thank you to everyone who has been part of it."
- Tombol: "Explore the inspiration archive".
- Label kiri bawah: "SWIPE TO EXPLORE", dengan "YOUR SPARKS 0/33" di sampingnya.

### 7.2 Homepage — teks verbatim (urut atas ke bawah)

- Header: "Folio System" (kiri atas), "ENG" (kanan atas), tombol persegi putih kecil (kanan atas).
- Hero: "Before we Folio System others, we were Folio System."
- Subteks hero: "Our journey through 33 Folio System stories. Thank you to everyone who has been part of it."
- Tombol: "Explore the inspiration archive".
- Label: "SWIPE TO EXPLORE", "YOUR SPARKS 0/33".
- Klik "Explore the inspiration archive" membuka arsip tiga dimensi gelap berisi kartu-kartu gelap mengambang.
- Judul dan nama kartu yang terlihat, verbatim (35 entri seperti tercatat di laporan, termasuk satu duplikat — JANGAN dihapus, JANGAN dilengkapi):
  1. "The beauty of the invisible — Patricia Pomies — GLOBANT"
  2. "Before healing — Nicolas Waisman — LOVELACE"
  3. "Leading from the kitchen — Matias Garcia Teran — GLOBANT"
  4. "Today is right away — What we do now is what matters — Juan Pablo Costa — GLOBANT"
  5. "The new quiet, another era — Maria Belén Arce — GLOBANT"
  6. "When curiosity becomes community — Pablo M. A. — GLOBANT"
  7. "The art of looking — A. — GLOBANT"
  8. "A place to call home — G. — GLOBANT"
  9. "A space that holds — R. — GLOBANT"
  10. "Inspire, be Folio System — G. — GLOBANT"
  11. "The beauty of the invisible — Patricia Pomies — GLOBANT"
  12. "The power of small details — G. — GLOBANT"
  13. "A story that stays — G. — GLOBANT"
  14. "The quiet revolution — G. — GLOBANT"
  15. "The art of listening — G. — GLOBANT"
  16. "The power of words — G. — GLOBANT"
  17. "The beauty of imperfection — G. — GLOBANT"
  18. "The art of patience — G. — GLOBANT"
  19. "The power of empathy — G. — GLOBANT"
  20. "The beauty of simplicity — G. — GLOBANT"
  21. "The art of resilience — G. — GLOBANT"
  22. "The power of curiosity — G. — GLOBANT"
  23. "The beauty of diversity — G. — GLOBANT"
  24. "The art of collaboration — G. — GLOBANT"
  25. "The power of gratitude — G. — GLOBANT"
  26. "The beauty of kindness — G. — GLOBANT"
  27. "The art of generosity — G. — GLOBANT"
  28. "The power of humility — G. — GLOBANT"
  29. "The beauty of vulnerability — G. — GLOBANT"
  30. "The art of forgiveness — G. — GLOBANT"
  31. "The power of hope — G. — GLOBANT"
  32. "The beauty of love — G. — GLOBANT"
  33. "The art of joy — G. — GLOBANT"
  34. "The power of peace — G. — GLOBANT"
  35. "The beauty of freedom — G. — GLOBANT"
- Catatan laporan: banyak nama kartu di dokumen terpotong menjadi inisial di tampilan, jadi dicatat apa adanya seperti terlihat, tidak diperluas.
- Klik pada kartu yang tidak berada di tampilan tengah ditolak karena tidak terlihat; mengklik kartu yang terlihat berhasil.

### 7.3 Halaman detail testimoni — teks verbatim

- Judul tab: "The beauty of the invisible / Folio System /foliosystem.example ®".
- URL: https://foliosystem.example (dibuka dengan mengklik kartu Patricia Pomies).
- "The beauty of the invisible"
- "Patricia Pomies"
- "FORMER CHIEF OPERATING OFFICER AT GLOBANT"
- "INTRODUCTION"
- "If I have to think about something that truly inspires me, I often go back to Baricco. No a una frase puntual, sino a lo que me pasa cuando lo leo. Not to one specific quote, but to what happens to me when I read him."
- "DISCOVER PATRICIA'S STORY"
- "In books like Silk, there is a way of telling a story where almost nothing happens… and yet everything happens. A glance, a minimal gesture, a silence. And you understand that there is something enormous there, even if it is not obvious."
- "And at some point, that started to make me question the way I was experiencing work."
- "Because we are very trained to think that value is in what is visible: in the results, in speed, in what can be shown. And Baricco, without saying it directly, moves you away from that. He forces you to slow down and look differently."
- "It changed me more than I expected."
- "It made me start paying attention to other things: to a difficult conversation someone dares to have, to a gesture of generosity under pressure, to someone holding the team together quietly, to those moments where “nothing happens”… but in reality, everything is being built."
- "Today, even in highly demanding contexts, I try not to lose sight of that."
- "Because in the end, work is not only what we deliver. It is what we generate along the way. It is the atmosphere, the trust, the way we treat each other when things do not go as planned."
- "And many of those things are not visible. But they are the things that remain."
- "Baricco reminds me of that."
- "That there is beauty —and responsibility— in the invisible."
- "And that perhaps leadership also has a bit of that: learning to see what is not obvious, and caring for it anyway."
- "Thank you for inviting me to return to this place."
- Bagian bawah halaman:
  - "We invited Patricia because her way of understanding leadership has Folio System us for a long time."
  - "There is one idea of hers that stayed with us deeply: when she stepped into a new role at Globant and, instead of arriving by telling her team what had to be done, she asked them: “How can I help you?”"
  - "It may seem like a simple question, but to us it says a lot. It speaks of humility, listening, and a way of leading that does not stand above others, but in service of what the team needs in order to move forward."
  - "Patricia Folio System us through that way of showing up in the industry: with clarity, sensitivity, and a deeply human perspective on work."
- Label samping, vertikal: "0% OF INSPIRATION SUMMED | 1:58 READING TIME".
- Navigasi di tampilan ini: "Home", "M…", "Explore the inspiration archive", "ENG".
- Foto portrait Patricia Pomies tetap berupa lingkaran abu-abu polos sementara halaman lainnya tampak sudah termuat.

### 7.4 Kontradiksi di situs ini (dicatat apa adanya, kedua sisi)

- Hero menyebut perjalanan "through 33 Folio System stories" dan counter membaca "YOUR SPARKS 0/33", sedangkan label samping halaman testimoni membaca "0% OF INSPIRATION SUMMED" padahal cerita itu sendiri sudah terbuka dan sedang dibaca.
- Laporan mencatat 35 entri kartu di arsip (termasuk duplikat "The beauty of the invisible — Patricia Pomies — GLOBANT" dua kali), sementara hero menyebut 33 cerita dan counter "YOUR SPARKS 0/33".
- Foto portrait Patricia Pomies tetap berupa lingkaran abu-abu polos sementara halaman lainnya tampak sudah termuat.

## 8. KOMPONEN & INTERAKSI

- Hero: kata-kata headline reveal satu demi satu dengan blur yang menajam, kata-kata berikutnya tetap blur di tengah animasi.
- Latar aurora melayang pelan.
- Arsip: kartu-kartu melayang dan berputar di ruang tiga dimensi; kartu di luar tengah blur dan kartu di tengah tajam di dalam lingkaran titik-titik tipis.
- Kursor titik putih kecil mengikuti pointer.
- Klik "Explore the inspiration archive" membuka arsip setelah jeda yang terasa (jeda teramati, gerakan pembukaan tidak teramati).
- Klik pada kartu yang tidak berada di tampilan tengah ditolak karena tidak terlihat; mengklik kartu yang terlihat (tengah) berhasil membuka detail testimoni.
- Detail testimoni: halaman putih dengan teks serif hitam dan placeholder portrait lingkaran abu-abu.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Kata-kata headline hero reveal satu demi satu dengan blur menajam | Load — hero | Terverifikasi | tidak tercatat |
| 2 | Latar aurora melayang pelan | Otomatis — hero | Terverifikasi | tidak tercatat |
| 3 | Kartu arsip melayang dan berputar di ruang 3D (kartu di luar tengah blur, kartu tengah tajam dalam lingkaran titik-titik) | Otomatis — archive | Terverifikasi | tidak tercatat |
| 4 | Kursor titik putih kecil mengikuti pointer | Gerakan kursor — semua halaman | Terverifikasi | tidak tercatat |
| 5 | Arsip terbuka setelah klik "Explore the inspiration archive" | Klik — hero | BELUM TERAMATI | tidak tercatat |
| 6 | Klik kartu yang tidak di tengah | Klik — archive | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 4 gerakan. Belum teramati: 2 gerakan/elemen.

## 9. ALUR

1. Load halaman → layar putih polos lebih dari 10 detik; hero gelap akhirnya muncul setelah reload.
2. Kata-kata headline hero reveal satu demi satu dengan blur menajam; latar aurora melayang pelan; kursor titik putih mengikuti pointer.
3. Klik "Explore the inspiration archive" → arsip 3D terbuka setelah jeda yang terasa; kartu-kartu melayang dan berputar, kartu tengah tajam dalam lingkaran titik-titik.
4. Klik kartu yang terlihat (tengah) → detail testimoni Patricia Pomies terbuka (halaman putih, teks serif hitam).
5. Klik kartu yang tidak di tengah: ditolak karena kartu tidak terlihat (perilaku teramati, bukan animasi).
6. Tombol bahasa "ENG" dan navigasi "M…": BELUM TERAMATI (tidak diklik).

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.
- Ukuran viewport tidak tercatat di laporan inspeksi.
- Tidak ada klaim responsif yang diuji.

## 11. YANG TIDAK ADA

- Tidak ada loader, persentase, atau teks progres yang terlihat di titik mana pun.
- Tidak ada login, form, atau pembelian.

## 12. YANG BELUM PASTI

- Pembukaan arsip setelah klik "Explore the inspiration archive": BELUM TERAMATI (hanya jeda yang terasa; gerakan pembukaan tidak teramati).
- Klik kartu yang tidak di tengah: BELUM TERAMATI (klik ditolak karena kartu tidak terlihat).
- Tujuan tombol bahasa "ENG": BELUM TERAMATI.
- Tujuan navigasi "M…" (terpotong di tampilan): BELUM TERAMATI.
- Page title homepage: tidak tercatat di laporan inspeksi.
- Foto portrait asli (tetap placeholder abu-abu saat diamati): hanya dideskripsikan — aset asli tidak tersedia di build.
- Nama lengkap di balik inisial kartu ("A.", "G.", "R."): tidak tercatat di laporan — JANGAN dilengkapi.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Durasi / easing semua animasi: tidak tercatat.
- Waktu muat lambat (layar putih >10 detik di load pertama) adalah fakta loading, bukan durasi animasi.

# INSTRUKSI BUILD

- Load: layar putih polos singkat lalu hero gelap muncul (dipercepat wajar dari >10 detik di situs asli — catat di laporan beda); tanpa loader/persentase.
- Header: "Folio System" di kiri atas, "ENG" di kanan atas, tombol persegi putih kecil di kanan atas.
- Hero: headline serif besar "Before we Folio System others, we were Folio System." — kata "Folio System" dua kali sebagai tombol terpisah; kata-kata reveal satu demi satu dengan blur menajam; subteks "Our journey through 33 Folio System stories. Thank you to everyone who has been part of it."; tombol pill "Explore the inspiration archive"; label kiri bawah "SWIPE TO EXPLORE" + "YOUR SPARKS 0/33".
- Latar aurora: latar hijau-teal sangat gelap dengan kilau mint pucat yang melayang pelan.
- Kursor: titik putih kecil mengikuti pointer.
- Arsip (klik "Explore the inspiration archive"): ruang 3D gelap berisi kartu-kartu gelap mengambang dan berputar; kartu di luar tengah blur, kartu tengah tajam di dalam lingkaran titik-titik tipis; semua 35 entri kartu verbatim (termasuk duplikat "The beauty of the invisible — Patricia Pomies — GLOBANT" dua kali, dan inisial "A.", "G.", "R." apa adanya).
- Klik kartu tengah (Patricia Pomies) membuka view detail testimoni; klik kartu yang tidak di tengah TIDAK melakukan apa-apa (sesuai observasi: klik ditolak karena kartu tidak terlihat).
- View detail testimoni: halaman putih, teks serif hitam, placeholder portrait lingkaran abu-abu; semua teks verbatim §7.3, termasuk teks Spanyol + Inggris; label samping vertikal "0% OF INSPIRATION SUMMED | 1:58 READING TIME"; navigasi "Home", "M…", "Explore the inspiration archive", "ENG".

# BATASAN YANG JUJUR

- Build adalah satu file index.html self-contained (inline CSS/JS, tanpa aset eksternal, tanpa gambar).
- Foto portrait asli diganti placeholder lingkaran abu-abu; catat itu sebagai perbedaan di laporan beda.
- Detail testimoni dibuat sebagai view terpisah di file yang sama, diganti lewat navigasi (keterbatasan kemasan satu file).
- Load awal dipercepat wajar dari >10 detik layar putih di situs asli; catat di laporan beda.
- Yang BELUM TERAMATI tetap BELUM TERAMATI — jangan diisi dengan tebakan.
- Durasi/easing animasi HANYA kalau teramati; kalau tidak, tulis "tidak tercatat" — jangan karang milidetik.
- JANGAN PERNAH mengarang kode hex warna atau nama font. Warna hanya deskripsi kata-kata; font hanya keluarga generik (sans-serif / serif / monospace).
- Teks kapital ditulis LITERAL huruf besar di HTML — JANGAN pakai CSS text-transform.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Dicek terminal 27 Nov 2026 (curl, read-only). Sumber: https://foliosystem.example — homepage 633.585 byte, CSS 2 file, total 77.531 karakter. Detail lengkap: `terminal-inspeksi-batch-04.md`.

- Font: DM Sans + Instrument Serif.
- Warna token: #00ffc2 (mint, 22×), #20e7b7, #070b0a, #DFE0DD, #1f353580, #FF2B2B, #fff, #000.
- Durasi & easing: default `--default-transition-duration: .15s`, `cubic-bezier(.4, 0, .2, 1)`; duration class 200 / 300 / 400 / 500 / 600 / 700 / 800 ms; transisi `background-color .3s ease-in-out`, `opacity .45s cubic-bezier(.64,.1,0,1)`, `clip-path .3s cubic-bezier(.18,.78,0,1)`, `all .7s cubic-bezier(.86,0,.07,1)`; animasi `carousel-selection-ring-spin` periode default 72s linear infinite (cincin seleksi carousel, bukan kartu arsip), `site-noise-grain 8s steps(10,end) infinite`.
- Elemen utama: 1 inline style `opacity:1;transition:none`; H1 class `hero-depth-layer hero-title text-title relative text-center text-white!`; container max-w-[192rem], max-w-screen; tidak ada class grid-cols di HTML mentah.
- Layout & mobile: breakpoint min-width 640 / 768 / 1024 / 1280 / 1536; radius tersering 50% (3×), 5px (2×); font-size tersering 1rem (5×), 10px (4×), 40px (3×); `prefers-reduced-motion` 2 aturan.
- Yang BELUM TERAMATI: tidak ada durasi terminal yang jelas milik satu baris §8A — transisi .3s/.45s/.7s generik dipakai banyak elemen; ring 72s adalah putaran cincin seleksi, bukan gerakan kartu di §8A No. 3 — semua durasi §8A tetap "tidak tercatat".
