# PROMPT FINAL — REPLIKA 1:1 Tomasz Novak Press (tomasznovakpress.example)
# URL: https://tomasznovakpress.example
# JENIS SITUS: Portofolio — SATU URL, dua tampilan (WORK / INFO)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL. Spesifikasi lengkap:
# replika-yanndo-com-spesifikasi.md. Laporan perbedaan:
# replika-yanndo-com-laporan-beda.md. Replika hasil build:
# yanndo/index.html.
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Tomasz Novak Press — Studio Tomasz Novak Press Do (https://tomasznovakpress.example) agar SAMA PERSIS 1:1 dengan situs
aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku —
tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. Judul proyek dalam sentence case ("Vibration, 2026") tetap
  sentence case; label tombol huruf kapital semua ("FILTER PROJECTS") tetap kapital semua.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Situs ini menulis "Velo Neuchatel" (tanpa aksen) —
  tulis "Velo Neuchatel", jangan "Velo Neuchâtel". Aksen yang ada ("Neuchâtel", "Goutte d'Or",
  "Jury d'école", "Hôtel H") disalin persis.
- JANGAN UBAH ANGKA, HARGA, TANGGAL. "Fig 01"–"Fig 31" jangan diubah urutannya; tahun
  (2026, 2025, 2024, 2023) dan jumlah kapabilitas ("Branding (12)") jangan diubah.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. JANGAN TAMBAH wordmark raksasa "Tomasz Novak Press" —
  wordmark itu hanya ada di screenshot galeri, TIDAK terlihat di situs live.
- JANGAN UBAH MODEL INTERAKSI. Rail proyek aslinya conveyor horizontal yang di-scroll —
  jangan dibuat grid vertikal atau carousel yang diklik. Panel INFO aslinya overlay penuh
  yang dibuka tombol INFO — jangan dibuat halaman terpisah atau accordion.
- JANGAN UBAH ARSITEKTUR HALAMAN. Satu URL dengan dua tampilan (WORK/INFO) tetap begitu;
  jangan jadikan satu halaman panjang, jangan tambah halaman proyek individual.
- JANGAN PINDAH ELEMEN. Jam "—:— —" tetap di top bar kanan; status "10:30 — CLOSED"
  tetap di dalam panel INFO (section Contact), bukan di top bar.
- JANGAN UBAH BERAT FONT. Sans-serif aslinya medium — jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi scramble di situs ini; gerakan
  "tumbling" conveyor tidak teramati jelas — jangan membangun animasi gerak kontinu
  yang tidak teramati.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Citra proyek berhak cipta — gunakan mockup atau gambar generated dengan komposisi, mood warna, dan subjek umum serupa.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Tomasz Novak Press — Studio Tomasz Novak Press Do — https://tomasznovakpress.example — Portofolio studio desain independen,
Neuchâtel, Swiss. Judul halaman saat loading (satu-satunya yang terekam):
"Loading — Studio Tomasz Novak Press Do". Galeri One Page Love: https://tomasznovakpress.example
(Tech: HTML, js; Typeface: Styrene; Category: Experimental, Portfolio).

## 2. PETA SITUS
SATU URL, DUA TAMPILAN dalam halaman yang diganti tombol WORK / INFO (URL tetap
https://tomasznovakpress.example). WORK: 31 entri proyek (Fig 01–31) + filter kategori. INFO:
panel dengan section 01 Studio, 02 Process, 03 Team, 04 Clients, 05 Contact.
Tidak ada halaman proyek individual yang terverifikasi; tidak ada login/paywall.
Konten sebagian besar statis; dinamis: jam live top bar + status OPEN/CLOSED live.
Teks Inggris (nama proyek/klien Prancis); toggle NIGHT = dark mode (menurut Fase 0).

## 3. PALET WARNA (perkiraan visual)
Latar off-white / pale-grey ~#F2F2F0; teks hitam ~#000000; tombol hitam ~#000000;
placeholder thumbnail abu-abu ~#C8C8C8; warna hanya dari citra proyek (poster
hitam-putih, blok pink, ungu, teal/hijau, foto botol pink). Antarmuka monokrom.

## 4. TIPOGRAFI
Satu keluarga: sans-serif bersih, polos, BERAT MEDIUM di seluruh situs. Label/tombol
kecil huruf kapital semua ("MORE +", "WORK", "INFO", "FILTER PROJECTS"). Judul proyek
sentence case. Typeface menurut galeri: Styrene.

## 5. LAYOUT UMUM
Top bar satu baris (kiri "More +", tengah "WORK"/"INFO", kanan "—:— —", "CALL",
"MAIL", "SOUND ON", "NIGHT"), lalu baris filter, lalu rail horizontal (conveyor)
yang bisa di-scroll ke samping. Panel INFO adalah overlay penuh di atas tampilan
kerja; saat terbuka, top bar menampilkan kontrol "CLOSE".

## 6. URUTAN SECTION
WORK: Top bar → Baris filter ("FILTER PROJECTS" + deretan filter) → Conveyor rail
Fig 01–31. INFO (panel overlay): "I help bold brands stay bold." → deskripsi studio
(kapital semua) → "We cut the noise and keep the Tomasz Novak Press alive. …" → deskripsi
"Founded by Tomasz Novak Press Do, …" → 01 Studio → 02 Process → 03 Team → 04 Clients → 05 Contact.

## 7. PER SECTION (teks verbatim)
### Top bar
Kiri: "More +". Tengah: "WORK" (pressed/active) dan "INFO". Kanan, berurutan:
"—:— —" (jam live — snapshot saat observasi), "CALL", "MAIL", "SOUND ON", "NIGHT".
Saat panel INFO terbuka, top bar menampilkan kontrol "CLOSE". "CALL", "MAIL",
"SOUND ON", "NIGHT", "More +" TIDAK diuji kliknya.

### Baris filter
Tombol grup hitam: "FILTER PROJECTS". Deretan filter, berurutan persis: "ALL (31)",
"SELECTED", "BRAND IDENTITY", "EDITORIAL", "WEB", "TYPE", "POSTER", "TYPEFACE",
"PRINT", "MOTION", "IDENTITY", "LOGO", "MORE +", "INFO". Perilaku filter TIDAK
diuji; pemetaan tiap Fig ke kategori TIDAK terekam.

### Conveyor rail — Fig 01 sampai Fig 31 (verbatim)
Fig 01 "Vibration, 2026" / Fig 02 "Toujours, 2026" / Fig 03 "Chanel, 2026" /
Fig 04 "Jury d'école, 2025" / Fig 05 "Velo Neuchatel, 2025" / Fig 06 "Les Mots du Corps, 2025" /
Fig 07 "Paysage, 2024" / Fig 08 "Kinder Kindi, 2024" / Fig 09 "Bonsai, 2024" /
Fig 10 "Wink, 2024" / Fig 11 "Neuchâtel, 2024" / Fig 12 "Le Colibri, 2024" /
Fig 13 "Goutte d'Or, 2024" / Fig 14 "Jardin, 2023" / Fig 15 "Les Amis, 2023" /
Fig 16 "Le Jardin, 2023" / Fig 17 "La Maison, 2023" / Fig 18 "Le Café, 2023" /
Fig 19 "La Plage, 2023" / Fig 20 "Le Voyage, 2023" / Fig 21 "La Forêt, 2023" /
Fig 22 "Le Lac, 2023" / Fig 23 "La Montagne, 2023" / Fig 24 "Le Désert, 2023" /
Fig 25 "La Ville, 2023" / Fig 26 "Le Village, 2023" / Fig 27 "La Campagne, 2023" /
Fig 28 "Le Château, 2023" / Fig 29 "La Tour, 2023" / Fig 30 "Le Pont, 2023" /
Fig 31 "Le Parc, 2023".
Thumbnail: sebagian besar slot berupa persegi abu-abu kosong (placeholder); hanya
beberapa gambar yang tampil (poster hitam-putih, blok pink/ungu/teal, poster Chanel,
foto botol pink). Pemetaan gambar ke nomor Fig TIDAK terekam. Gerakan "tumbling"
tidak teramati jelas sebagai gerakan berkelanjutan. TIDAK ADA wordmark raksasa
"Tomasz Novak Press" di tampilan live.

### Panel INFO (overlay; teks verbatim)
Judul: "I help bold brands stay bold."
Deskripsi studio (kapital semua): "STUDIO Tomasz Novak Press DO IS AN INDEPENDENT BRANDING AND GRAPHIC DESIGN STUDIO IN NEUCHÂTEL, SWITZERLAND, FOCUSED ON BRANDING, WEB, AND PRINT."
"We cut the noise and keep the Tomasz Novak Press alive. We help brands express their essential nature — creating bold, clear, and effective design systems that are easy to use and hard to forget."
"Founded by Tomasz Novak Press Do, Tomasz Novak Press is a small studio built around one belief: creativity grows best in the wild. From the Swiss Jura to global brands, we grow designs like gardens — shaped by curiosity, instinct, and precision."
02 Process: "Meet — We start by listening, really listening, to understand your story, goals, and audience." / "Listen — From listening comes vision: we explore, question, and define a clear direction." / "Cut the noise — We simplify. Strip the unnecessary. Keep only what carries meaning." / "Make — Then we design, build, and deliver. Boldly, precisely, and with care."
Kapabilitas: "Branding (12)", "Editorial (9)", "Web (7)", "Motion (5)", "Type (4)", "Print (3)", "Strategy (2)", "Art direction (1)".
03 Team: "Tomasz Novak Press D — Founder & Art Director", "Clara I — Designer", "Pierre N — Developer", "Bastien B — Motion Designer".
04 Clients (A–Z): "Adrien P", "Blabla B", "Chanel C", "Dior D", "Evelyne E", "Fleur F", "Galerie G", "Hôtel H", "Isabelle I", "Julien J", "Kiosque K", "Lac L", "Maison M", "Neuchâtel N", "Olive O", "Paris P", "Quartier Q", "Rouge R", "Suisse S", "Tissot T", "Ulysse U", "Ville V", "Wink W", "Xavier X", "Tomasz Novak Press Y", "Zürich Z".
05 Contact: "New business: hello@tomasznovakpress.example", "Studio: +41 78 725 44 05", "Falaises 14, 2000 Neuchâtel", "WhatsApp", "Telegram", "Instagram", "LinkedIn", status "10:30 — CLOSED" (SNAPSHOT).

## 8. KOMPONEN & INTERAKSI

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 6 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Toggle WORK/INFO | klik | Klik INFO membuka panel overlay penuh dan top bar menampilkan kontrol "CLOSE"; klik CLOSE/WORK kembali ke WORK — terverifikasi dari riset Fase 1, tetapi tidak diuji ulang di observasi batch 6 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik INFO di observasi live, catat apakah panel overlay terbuka dan top bar menampilkan CLOSE |
| 2 | Drag-pan canvas "Tomasz Novak Press" (rail horizontal) | drag | Canvas horizontal lebar berisi gambar proyek besar mengikuti pointer 1:1 selama drag dan tetap di tempat dilepas; drag ke kiri mengungkap Fig. 06 — Smiling Bee (balon lebah kuning) dan Fig. 27 — Old Lady (potret saat senja) di samping Fig. 23; track dotted scrollbar ada di bawah strip thumbnail dan di bawah canvas besar, thumb di ujung kiri; tidak ada inertia setelah dilepas | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 3 | Loading screen | load | Layar putih: "Tomasz Novak Press Do" dan "Tomasz Novak Press" dengan loading bar bertitik; huruf S, T, U, D dari "STUDIO" tertangkap tersebar dalam busur diagonal di atas "Tomasz Novak Press Do", jatuh/tumbling ke tempatnya; teks status "Loading — Studio Tomasz Novak Press Do"; loading screen berganti ke situs penuh dalam window pengukuran 7,8 detik (setelah waktu load yang sudah berjalan dan tidak diketahui) | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 4 | Gerakan "tumbling" conveyor | auto | Tidak ada gerakan tumbling kontinu di rail — canvas hanya bergerak lewat drag-pan (baris 2); "tumbling" yang teramati adalah huruf STUDIO yang jatuh di loading screen (baris 3) | tidak tercatat | TIDAK terverifikasi di observasi |
| 5 | Filter proyek | klik | Klik pill "POSTER 06": pill langsung berubah hitam dengan outline pink (state pressed/active); strip thumbnail menciut dari 31 thumbnail jadi ~6 thumbnail yang berjarak lebar (6 figur poster); canvas besar menampilkan figur poster (Fig. 27, Fig. 06). Transisi antara dua state tidak tertangkap frame-by-frame; before/after terkonfirmasi | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 6 | Toggle NIGHT (dark mode) | klik | Menurut Fase 0 adalah dark mode; tidak dites di batch 6 — klik ditolak ("covered") karena kontrol di luar layar/tertutup setelah scroll Home, dan sisi kanan header tidak terlihat di beberapa capture | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik NIGHT, catat perubahan tema |
| 7 | Toggle SOUND ON | klik | Sengaja tidak diklik di batch 6 (audio) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik SOUND ON, catat apakah ada suara |
| 8 | Jam live top bar | waktu | Sisi kanan header (jam, CLOSED, CALL, MAIL, SOUND ON, NIGHT) tidak terlihat di beberapa capture batch 6; jam tidak terbaca | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati jam top bar sampai terbaca, catat apakah berdetak live |
| 9 | Status OPEN/CLOSED live | waktu | Status tidak terbaca di capture batch 6 (sisi kanan header tidak terlihat) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati status di jam buka berbeda, catat apakah berubah live |
| 10 | Tombol CALL/MAIL/More + | klik | Tidak diuji di batch 6 | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap kontrol, catat aksinya |
| 11 | Load completion (seluruh viewport berubah sekaligus) | load selesai | Filter pill (WORK pink, INFO, ALL 31, ART DIRECTION 03 … MOTION 02), strip horizontal 31 thumbnail proyek dengan dotted scrollbar, dan gambar proyek besar (Fig. 23 — Légende du temps, tiga poster merah di dinding) muncul sekaligus; perubahan pixel terukur 50,94% dari pixel yang di-sample selama 7,8 detik | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 12 | Thumbnail hover / klik | hover, klik | Hover lalu klik "Fig. 06 — Smiling Bee" TIDAK menukar gambar besar — gambar besar tetap di Fig. 23 di capture langsung; figur-figur hidup di canvas yang bisa di-pan, bukan menukar gambar hero; figur yang diklik ada di luar layar kiri dan hanya terungkap oleh drag berikutnya | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 13 | Kontrol kanan header hilang dari tampilan | scroll/pan | Kontrol kanan atas header kadang hilang dari tampilan; penyebab persis (horizontal overflow canvas lebar) tidak ditentukan | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |

## 9. ALUR
Tidak ada alur form/keranjang/checkout/pencarian. Satu-satunya alur: klik "INFO" →
panel terbuka; klik "CLOSE" → kembali ke WORK. Scroll horizontal pada rail proyek.

## 10. RESPONSIF
Ukuran viewport observasi TIDAK terekam — desktop/tablet/mobile BELUM TERVERIFIKASI.
Jangan asumsikan layout mobile dari desktop.

## 11. YANG TIDAK ADA
Tidak ada wordmark raksasa "Tomasz Novak Press" di live; tidak ada form; tidak ada tombol CTA
di WORK selain kontrol yang tercatat; tidak ada popup, modal (selain panel INFO),
banner cookie; tidak ada newsletter, langganan, akun/login, keranjang, checkout,
harga; tidak ada pagination/load more/infinite scroll; tidak ada sort/search; tidak
ada video player, peta, penampil 3D, embed sosial; tidak ada pengalih bahasa;
tidak ada komentar, widget chat, tombol "back to top"; tidak ada halaman proyek
individual yang terverifikasi.

## 12. YANG BELUM PASTI
- Judul halaman setelah load selesai — hanya "Loading — Studio Tomasz Novak Press Do" yang terekam.
- Jam "—:— —" dan status "10:30 — CLOSED" adalah snapshot; jangan dikarang jam lain.
- Perilaku klik filter, CALL, MAIL, SOUND ON, NIGHT, More + — tidak diuji.
  "NIGHT" menurut Fase 0 adalah dark mode (belum terverifikasi lewat klik).
- Posisi persis kontrol "CLOSE" di top bar saat panel INFO terbuka.
- Pemetaan gambar ke nomor Fig; gerakan "tumbling" conveyor.
- KONFLIK CATATAN: Fase 0 menyebut contoh entri "Du Rhône" dan "Platéosaure" yang
  TIDAK muncul dalam daftar verbatim Fig 01–31 di research file Fase 1 — perlu dicek
  ulang di situs asli.
- Letak persis daftar kapabilitas di panel INFO; susunan visual panel (kolom/lebar).
- Layout tablet/mobile — belum terverifikasi.
- Foto berhak cipta: pakai pengganti paling mirip dan catat sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah" di luar spesifikasi.
- Satu URL, dua tampilan (WORK/INFO) dalam satu halaman: yanndo/index.html (self-contained).
- Tampilan WORK: top bar + baris filter + conveyor rail horizontal Fig 01–31.
- Tampilan INFO: panel overlay penuh dengan isi 01 Studio → 05 Contact; toggle WORK/INFO berfungsi; kontrol "CLOSE" di top bar saat panel terbuka.
- Jam "—:— —" dan status "10:30 — CLOSED" ditampilkan sebagai snapshot persis dari observasi — jangan dikarang jam lain.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file, self-contained.
- Foto berhak cipta: pakai pengganti paling mirip (persegi abu-abu/blok warna sesuai deskripsi), catat sebagai perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi section. Buat laporan perbedaan dengan format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas (Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah, tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi, tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-yanndo-com-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-yanndo-com-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-yanndo-com-final.md` — file ini.
4. Replika hasil build: `yanndo/index.html`.
