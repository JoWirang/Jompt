# PROMPT FINAL REPLIKA — Halcyon Co 78

- URL: https://halcyonco78.example
- Jenis situs: pustaka SVG (217 doodle SVG hand-drawn gratis, kanvas interaktif satu layar)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

Bangun ulang website Halcyon Co 78 (https://halcyonco78.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Salin teks verbatim. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca, jangan perbaiki typo, jangan ubah angka atau harga. Jangan tambah section, halaman, tombol, form, popup, atau banner cookie yang tidak ada di spesifikasi di bawah. Jangan ubah model interaksi. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan catat di laporan perbedaan.

## §1. IDENTITAS

- Nama situs: Halcyon Co 78
- URL: https://halcyonco78.example
- Jenis situs: pustaka SVG — pustaka gratis 217 doodle SVG hand-drawn yang bisa diedit untuk desain, dijelajahi dengan drag kanvas hitam dan klik doodle
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "Halcyon Co 78 – Free, editable SVGs to spice up your designs"

## §2. PETA SITUS

Situs BANYAK HALAMAN: homepage (kanvas) + halaman detail doodle individual. Semua sub-path standar 404.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Pricing | /pricing | Diketik langsung — 404, tidak redirect; template 404 "SIGNAL LOST" |
| About | /about | Diketik langsung — 404 yang sama |
| Blog | /blog | Diketik langsung — 404 yang sama |
| Contact | /contact | Diketik langsung — 404 yang sama; tidak ada form; satu-satunya kontrol mirip form di situs ada di halaman detail doodle |
| Careers | /careers | Diketik langsung — 404 yang sama |
| Halcyon Co 78 (index) | /Halcyon Co 78 | Diketik langsung — 404 yang sama |
| Detail doodle | /Halcyon Co 78/heart-arrow-doodle | Klik doodle hati di kanvas (kiri bawah) — kartu detail kiri atas |

Catatan peta situs:

- Tidak ada sign-in di situs dan tidak ada yang dicoba.
- Link atribusi "mike" dan "lexingtonthemes" (tujuan tidak diketahui, eksternal) tidak dibuka.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #000000 | Latar kanvas homepage |
| Putih | #FFFFFF | Doodle outline, teks subtext |
| Abu-abu metalik | #9CA3AF | Doodle berisi metalik (bidang yang lebih padat saat zoom) |
| Putih | #FFFFFF | Latar kartu detail doodle, latar halaman 404 |

## §4. TIPOGRAFI

- Font display: sans-serif (teramati) untuk H1 yang tersembunyi secara visual.
- Font isi: sans-serif (teramati), berat regular; teks "drag to explore · click a doodle".
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Homepage satu layar penuh (100vh): kanvas doodle hitam full-screen tanpa header/nav/logo/menu.
- H1 ada di DOM tapi tersembunyi secara visual / tidak ter-render sebagai teks yang terlihat: "217 hand-drawn Halcyon Co 78 to make your designs less boring".
- Subtext terlihat di tengah bawah: "drag to explore · click a doodle".
- Tidak ada tombol hero. Tidak ada section kedua, pricing, fitur, testimoni, atau footer.
- Baris mirip footer di kanan bawah: "by mike at lexingtonthemes" ("mike" dan "lexingtonthemes" adalah link).
- Halaman detail doodle: kartu detail kiri atas di atas kanvas.
- Halaman 404: latar putih dengan "SIGNAL LOST", H1 "404", "THIS PAGE DRIFTED OFF INTO SPACE.", link "BACK TO THE Halcyon Co 78", baris footer "by mike at lexingtonthemes".

## §6. URUTAN SECTION PER HALAMAN

### Homepage (/)

1. Kanvas doodle hitam full-screen (bintang outline, hati, petir, wajah senyum, panah, spiral, pelangi, pesawat kertas, word-doodle "Lexington Themes", "Mobbin", "Kobe")
2. Subtext tengah bawah: "drag to explore · click a doodle"
3. Baris kanan bawah: "by mike at lexingtonthemes"

### Detail doodle (/Halcyon Co 78/heart-arrow-doodle)

1. Kartu detail kiri atas: "SVG", "×" (Close), preview besar hati-dengan-panah, "ACTIVE", "HEARTS", "HEART ARROW DOODLE", "Copy format: SVG", tombol "Copy"
2. Kanvas di belakang kartu (sama seperti homepage)

### Halaman 404 (/pricing, /about, /blog, /contact, /careers, /Halcyon Co 78)

1. "SIGNAL LOST"
2. H1 "404"
3. "THIS PAGE DRIFTED OFF INTO SPACE."
4. Tombol/link "BACK TO THE Halcyon Co 78"
5. Baris footer "by mike at lexingtonthemes"

## §7. PER SECTION

### Homepage — Kanvas

- Kanvas hitam full-screen berisi doodle outline putih: bintang, hati, petir, wajah senyum, panah, spiral, pelangi, pesawat kertas, plus word-doodle "Lexington Themes", "Mobbin", "Kobe".
- Wheel-scroll menggeser/memperbesar kanvas, menampilkan bidang doodle berisi metalik yang lebih padat (terverifikasi — scroll tidak pindah ke section lain).
- Drag menggeser kanvas melintasi bidang doodle (terverifikasi — drag memindahkan tampilan ke set doodle berbeda).
- Doodle sedikit melayang/bergerak antar tampilan.
- Hover di doodle menampilkan pill tooltip nama kecil, contoh "Ink Speckles", "Heart Arrow Doodle".
- H1 (di DOM, tersembunyi secara visual): "217 hand-drawn Halcyon Co 78 to make your designs less boring" — apakah H1 sengaja hanya untuk screen-reader tidak terverifikasi.

### Homepage — Subtext

- Tengah bawah: "drag to explore · click a doodle".

### Homepage — Baris atribusi

- Kanan bawah: "by mike at lexingtonthemes" ("mike" dan "lexingtonthemes" adalah link; tujuan tidak dibuka).

### Detail doodle — Kartu

- Kartu detail kiri atas: "SVG", "×" (Close), preview besar hati-dengan-panah, "ACTIVE", "HEARTS", "HEART ARROW DOODLE", "Copy format: SVG", tombol "Copy".
- Tidak ada H1 di halaman detail.
- Menutup ("×") kembali ke https://halcyonco78.example
- Tombol "Copy" dan opsi combobox "Copy format: SVG" TIDAK dipakai (tidak diuji).

### Halaman 404

- Judul halaman: "404 – Page Not Found | Halcyon Co 78".
- Teks persis: "SIGNAL LOST", H1 "404", "THIS PAGE DRIFTED OFF INTO SPACE.", tombol/link "BACK TO THE Halcyon Co 78", baris footer "by mike at lexingtonthemes".
- Padanan live terdekat untuk semua path 404: homepage (pustaka disajikan gratis: "Free, editable SVGs…", "217 hand-drawn Halcyon Co 78…"); tidak ada halaman pricing.

## §8. KOMPONEN & INTERAKSI

- Kanvas drag: drag menggeser tampilan melintasi bidang doodle (terverifikasi).
- Kanvas wheel: wheel-scroll menggeser/memperbesar kanvas (terverifikasi).
- Tooltip hover: pill nama kecil di atas doodle saat hover (contoh "Ink Speckles", "Heart Arrow Doodle").
- Kartu detail doodle: terbuka saat doodle diklik; ditutup "×" kembali ke homepage.
- Kontrol "Copy format: SVG" (combobox) + tombol "Copy": TIDAK dipakai — opsi dan hasilnya tidak terverifikasi.
- Link atribusi "mike" / "lexingtonthemes": tujuan tidak dibuka.
- Tidak ada cookie banner, tombol consent, atau pop-up di 8 load halaman mana pun.
- Tidak ada form kontak, newsletter, atau sign-up.
- Tidak ada loader, tidak ada video, tidak ada carousel, tidak ada marquee, tidak ada counter, tidak ada efek typing, tidak ada sequence fade.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Drag menggeser kanvas | Drag | Drag memindahkan tampilan ke set doodle berbeda di bidang kanvas | tidak tercatat | V |
| 2 | Wheel-scroll pan / zoom kanvas | Wheel-scroll | Scroll menggeser/memperbesar kanvas, menampilkan bidang doodle berisi metalik yang lebih padat; scroll tidak pindah ke section lain | tidak tercatat | V |
| 3 | Doodle melayang / bergerak | Otomatis antar tampilan | Doodle sedikit melayang/bergerak antar tampilan | tidak tercatat | V |
| 4 | Tooltip hover muncul | Hover di doodle | Pill tooltip nama kecil muncul di atas doodle (contoh "Ink Speckles", "Heart Arrow Doodle") | tidak tercatat | V |
| 5 | Kartu detail doodle terbuka | Klik doodle | Kartu detail kiri atas terbuka (contoh: doodle hati → /Halcyon Co 78/heart-arrow-doodle) | tidak tercatat | V |
| 6 | Tombol "×" menutup kartu detail | Klik "×" | Menutup kartu dan kembali ke https://halcyonco78.example | tidak tercatat | V |
| 7 | Tombol "Copy" | Klik "Copy" | Tombol tidak dipakai — hasil copy tidak terverifikasi | tidak tercatat | B |
| 8 | Combobox "Copy format: SVG" | Klik combobox | Opsi combobox tidak dipakai — tidak terverifikasi | tidak tercatat | B |
| 9 | Link "mike" / "lexingtonthemes" | Klik link | Tujuan tidak dibuka (eksternal, tidak diketahui) | tidak tercatat | B |
| 10 | Halaman doodle individual lain | Klik doodle lain | Hanya /Halcyon Co 78/heart-arrow-doodle yang dibuka; halaman doodle lain tidak dibuka | tidak tercatat | B |
| 11 | Inersia drag / zoom persis + timing drift | Drag / scroll | Perilaku inersia dan timing drift melayang yang persis tidak terverifikasi | tidak tercatat | B |
| 12 | Loader / preloader muncul | Page load | TIDAK ADA spinner, logo, atau teks progres; kanvas hitam langsung muncul di tiap load (homepage di-reload 2× + 5 load halaman lain) | tidak tercatat | X |
| 13 | Video diputar | Otomatis / klik | TIDAK ADA video atau video embedded di homepage, halaman detail, atau halaman 404 | tidak tercatat | X |
| 14 | Cookie banner / pop-up muncul | Page load | TIDAK ADA cookie banner, tombol consent, atau pop-up di 8 load halaman mana pun | tidak tercatat | X |
| 15 | Marquee bergerak | Otomatis saat halaman terlihat | TIDAK ADA marquee di situs ini | tidak tercatat | X |
| 16 | Carousel bergerak | Otomatis / klik | TIDAK ADA carousel di situs ini | tidak tercatat | X |
| 17 | Counter berdetak | Scroll masuk viewport | TIDAK ADA counter di situs ini | tidak tercatat | X |
| 18 | Efek typing / sequence fade | Page load | TIDAK ADA efek typing atau sequence fade di situs ini | tidak tercatat | X |

Documented: 6 movement(s). Not observed: 12 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://halcyonco78.example — dicek terminal 27 Nov 2026, homepage 76.132 byte, CSS 1 file, total 41.897 karakter (file eksternal 41.837 + 1 blok `<style>` inline).
- Font: Geist Variable + Geist Mono Variable + Bricolage Grotesque Variable (woff2-variations di `/_astro/`, mis. `geist-latin-wght-normal.BgDaEnEv.woff2`).
- Warna token: kanvas hitam (#000 — latar kanvas doodle); teks putih; tidak ada token warna khusus di CSS.
- Prompt box / elemen utama: tidak ada form/prompt box; link atribusi footer ("mike" / "lexingtonthemes") memakai `transition-colors` (default 150ms).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Transisi default | 150ms | ease | CSS (`--default-transition-duration:.15s`) |
  | Keyframe `enter` / `exit` | 150ms (default) | ease | CSS (`@keyframes enter/exit` — Tailwind; TIDAK dipakai elemen homepage mana pun) |
  | Link footer (`transition-colors`) | 150ms | ease (default) | class inline di HTML |
  | Kelas durasi lain di CSS | 100ms | — | CSS (duration-100, tidak dipakai di homepage) |
- Layout & mobile: H1 class `sr-only` (hanya screen-reader, tidak ter-render visual — sesuai observasi); breakpoint min-width 40/48/64/80/96rem (640/768/1024/1280/1536px); radius: tidak ada `border-radius` di CSS; `prefers-reduced-motion: reduce` ada (1 aturan).
- Yang BELUM TERAMATI: durasi drag/zoom kanvas, drift melayang doodle, dan tooltip hover (semuanya digerakkan JS — tidak ada transisi/animasi di CSS/HTML); durasi buka/tutup kartu detail doodle (tidak ada class animasi di homepage).

## §9. ALUR

### Membuka detail doodle

1. Drag/zoom kanvas sampai doodle hati terlihat (kiri bawah) → klik doodle → kartu detail /Halcyon Co 78/heart-arrow-doodle terbuka.
2. Klik "×" → kembali ke homepage.

### Membuka halaman 404

1. Ketik /pricing, /about, /blog, /contact, /careers, atau /Halcyon Co 78 → "SIGNAL LOST" / "404" / "THIS PAGE DRIFTED OFF INTO SPACE." + "BACK TO THE Halcyon Co 78".

## §10. RESPONSIF

- Observasi hanya desktop (1919×998). Layout mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada header/nav (tidak ada logo, menu, atau link nav yang terlihat).
- Tidak ada tombol hero.
- Tidak ada section kedua, pricing, fitur, testimoni, atau footer (selain baris "by mike at lexingtonthemes").
- Tidak ada harga, plan, atau mata uang di mana pun.
- Tidak ada loader / preloader.
- Tidak ada video.
- Tidak ada cookie banner / pop-up / form (kontak, newsletter, sign-up).
- Tidak ada carousel, marquee, counter, efek typing, atau sequence fade.
- H1 tidak terlihat secara visual (hanya di DOM).

## §12. YANG BELUM PASTI

- Tujuan link atribusi "mike" dan "lexingtonthemes" tidak diketahui (eksternal, tidak dibuka).
- Tombol "Copy" dan opsi combobox "Copy format: SVG" tidak dipakai.
- Halaman doodle individual lain selain /Halcyon Co 78/heart-arrow-doodle tidak dibuka.
- Perilaku inersia drag/zoom yang persis dan timing drift melayang tidak terverifikasi.
- Apakah H1 sengaja hanya untuk screen-reader tidak terverifikasi.
- Tampilan mobile/responsive tidak terverifikasi.
- Sitemap atau path URL lain di luar /, /pricing, /about, /blog, /contact, /careers, /Halcyon Co 78, dan /Halcyon Co 78/heart-arrow-doodle tidak terverifikasi.
- Nilai hex dan berat font persis tidak terverifikasi (perkiraan visual).
