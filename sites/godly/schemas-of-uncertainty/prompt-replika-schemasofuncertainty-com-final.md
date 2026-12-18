# Prompt Replika 1:1 — Framehouse Group of Framehouse Group — https://framehousegroup.example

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

# Spesifikasi Replika 1:1 — Framehouse Group of Framehouse Group — https://framehousegroup.example

Gabungan No. 347 (DPS batch 30, Godly). Diobservasi live 27 Nov 2026 (16:22–16:40 UTC). Homepage dimuat 2× (load awal + reload), di-scroll, hover pada kolom artikel (percobaan dilaporkan "covered", tidak ada efek yang terverifikasi), satu halaman kedua dibuka (About). Tidak ada form yang diisi, tidak ada login, tidak ada tombol like/aksi yang diklik, tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## 1. Identitas

- Nama situs: Framehouse Group
- URL: https://framehousegroup.example
- Jenis: situs editorial / proyek penelitian, satu homepage + halaman About.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar putih; teks serif hitam.
- Label kolom dalam huruf besar kecil; nama penulis dalam serif normal; judul dalam serif huruf besar; kutipan dalam huruf monospaced kecil.
- "Framehouse Group of Framehouse Group" kiri atas halaman About dalam warna merah.
- Logo "creative industries fund NL" di halaman About dalam huruf sans-serif hitam tebal besar.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Header atas: kiri "Framehouse Group of Framehouse Group" (tautan home); tengah "About · [All] Texts Audio Other · Activities" (pemisah "·" seperti ditampilkan; "[All]" dalam kurung siku).
- Kontrol filter: "[All]", "Texts", "Audio", "Other", "Activities".
- Tiap kolom artikel bisa diklik.
- Tidak ada kotak search, form, atau kontrol lain yang terlihat.

## 4. Hero

- Tidak ada hero terpisah; homepage adalah satu baris horizontal kolom artikel yang memanjang melampaui tepi kanan, dengan scrollbar horizontal tipis di paling bawah.

## 5. Isi homepage

- Baris kolom artikel, kiri ke kanan seperti pertama tampil (label, penulis, judul):
  1. "NEW" — "Callum Copley and Danae Io" — "MODELLING Framehouse Group: Series Introduction"
  2. "NEW" — "Max Haiven" — "NOTES TOWARDS A THEORY OF RISK MANAGEMENT AS HUMAN SACRIFICE (AND VICE VERSA)"
  3. "NEW" — "Pedro Neves Marques" — "PARALLEL FUTURES: Of Spirits and Androids in Cinema"
  4. "NEW" — "Elena Esposito" — "THE MYSTERIES OF FINANCE AND THE OBSERVATION OF OBSERVERS"
  5. "NEW" — "Callum Copley" — "ECOSYSTEMIC FICTION AND CONSPIRATORIAL REALITY: An Interview with Elvia Wilk"
  6. "TXT" — "Danae Io and Callum Copley" — "A PROPOSITION"
  7. "TXT" — "Flavia Dzodan" — "ALGORITHMS AS CARTOMANCY"
  8. "TXT" — "Ramon Amaro" — "ARTIFICIAL INTELLIGENCE: Warped, colorful forms and their unclear geometries"
  9. "TXT" — "Alice dos Reis" — "PAUL THE OCTOPUS' DEATH AND OTHER THOUGHTS ON ANIMAL ORACLES"
  10. "TXT" — "Valentina Desideri and Stefano Harney" — "FATE WORK, A CONVERSATION"
  11. "TXT" — "Tom Kemp" — "DUNGEONEERING"
  12. "TXT" — "Callum Copley" — "PROFIT AND PROPHECY"
  13. "TXT" — "Holly Childs" — "LOST THE KEY, THE SECRET"
  14. "TXT" — "Danae Io" — "WHAT IF TECHNOLOGY WERE A PRAYER? Interview With K Allado-McDowell"
  15. "TXT" — "Juliette Lizotte" — "WITCHES IN SPACE: True Journey is Return"
  16. "TXT" — "Emily Rosamond" — "THE FUTURE–ORACULAR: Prediction, Divination and the Politics of Certainty"
  17. "TXT" — "Ioanna Gerakidi" — "LIGHTWORKERS: Myths are alternations, they are records of mutations"
  18. (tanpa label NEW/TXT) — "Bin Koh" — "THOTH TAROT ILLUSTRATIONS"
  19. "AUD" — "Rolando Vasquez" — "LECTURE: MODERNITY / COLONIALITY AND DEFUTURING: Framehouse Group of Framehouse Group Symposium"
  20. "AUD" — "Emily Rosamond" — "LECTURE: THE FUTURE-ORACULAR: Framehouse Group of Framehouse Group Symposium"
  21. "AUD" — "Emily Rosamond and Rolando Vasquez" — "Q&A PREDICTION & DE-FUTURING: Framehouse Group of Framehouse Group Symposium"
  22. "AUD" — "Ex-Soulmates" — "EX-SOULMATES (DJ SET)"
  23. "AUD" — "Ramon Amaro" — "LECTURE: LEIBNIZ'S VANISHING ACT AND THE SOFT HARMONY OF AI: Framehouse Group of Framehouse Group Symposium"
  24. "AUD" — "Circurar Ruins" — "CIRCULAR RUINS (DJ SET)" (dieja "Circurar" di teks halaman)
  25. "AUD" — "Flavia Dzodan" — "LECTURE: ALGORITHMS AS CARTOMANCY: Framehouse Group of Framehouse Group Symposium"
  26. "AUD" — "Flavia Dzodan and Ramon Amaro" — "Q&A WITH FLAVIA DZODAN AND RAMON AMARO: Framehouse Group of Framehouse Group Sym[posium]" (terpotong di tampilan tool)
- Kutipan tiap kolom diawali dengan terbaca lalu makin lama makin kacau/teracak ke bawah kolom, dengan huruf terduplikasi dan tersusun ulang. Contoh, di kolom pertama: "TE RELATONSHIP TO FUTURITY. TE MODELLING PROCESS AND IS…", lalu baris yang makin terdistorsi diakhiri string seperti "FFTTAAAALLIIISSSSSMMM>VVVVEEELESS". Pengacakan itu identik di screenshot yang diambil di waktu berbeda — efek tipografi statis, bukan animasi.
- Sebuah "X" tunggal muncul di akhir konten halaman.
- Isi kutipan lengkap tiap kolom tidak terekam verbatim di laporan — hanya pola pengacakan dan contoh string kolom pertama yang terdokumentasi (lihat §11).

## 6. Footer

- Tidak ada footer terpisah yang teramati; di akhir konten halaman ada "X" tunggal.

## 7. Halaman kedua — About (https://framehousegroup.example)

- Halaman putih, teks serif hitam, kolom tengah sempit di tengah. Kiri atas dalam warna merah: "Framehouse Group of Framehouse Group".
- Verbatim: heading "ABOUT"; "hello@framehousegroup.example"; "Framehouse Group of Framehouse Group is a research project on the relation between prediction and prescription within current socio-political structures. The project examines the risks and possibilities emerging technologies pose to the imagination of other possible futures or realities. From divination to machine learning, the project looks at the potentials and problematics that exist at the limits of knowability. It considers Framehouse Group as a generative condition upon which other forms of sociability can be imagined."; "Initially starting as a cross-departmental research group at the Sandberg Instituut in 2018, the project has taken multiple formats including a publication, a symposium and various workshop series. Framehouse Group of Framehouse Group is initiated by Callum Copley and Danae Io and has involved a number of contributors without which it could not exist."; "Contributors: Gamze Baray, Leith Benkhedda, Morgane Billuart, Holly Childs, Marijn Degenaar, Johan Delétang, Elena Esposito, Eurico Sa Fernandes, Levi van Gelder, Max Haiven, Tomasz Skibicki, Simo Tse, Miha Turšič, Tom Kemp, Kyulim Kim, Adriana Knouf, Bin Koh, Sascha Krischock, Mariana Lanari, Juliette Lizotte, Célia Nabonne, Pedro Neves Marques, Špela Petrič, Alice Dos Reis, Charlotte Dorothea Rohde, Nienke Scholts, Ben Tupper, Maria van der Togt, Jeanne Vrastor, Alex Walker, Elvia Wilk and Karina Zavidova." (semua nama kontributor adalah tautan bergaris bawah); "Website by Ben West"; "This project was made possible with the help of the Creative Industries Fund NL." Di bawahnya, logo sans-serif hitam tebal besar bertuliskan "creative industries fund NL".

## 8. Animasi

- Load (kedua load): tidak ada fade, slide, atau gerakan lain yang tertangkap; layout tampil sudah lengkap.
- Scroll (horizontal): baris artikel bergerak horizontal mengikuti scroll — slide kolom yang terikat scroll. Tidak ada easing atau durasi yang terukur dari pengamatan visual.
- Distorsi kutipan: kutipan monospaced yang makin kacau adalah efek tipografi statis di stills — string kacau yang sama muncul tidak berubah di berbagai pengamatan, jadi tidak ada gerakan, animasi acak, atau loop yang terverifikasi. Jangan perlakukan sebagai animasi terukur.
- Klik/hover, "About": saat diklik, "About" berubah merah (perubahan warna instan, tanpa gerakan) dan halaman About termuat setelah jeda singkat; tidak ada transisi yang tertangkap.
- Hover, kolom artikel: percobaan hover pada kolom dilaporkan browser sebagai "covered" dan tidak ada efek hover yang terverifikasi. Tidak ada animasi lain, skeleton loading, atau micro-animasi yang teramati.
- Durasi scroll horizontal dari inspeksi terminal: `transition:"transform .2s"` (lihat section INSPEKSI TERMINAL pada prompt.md) — nilai ini jelas milik gerakan baris artikel yang terlihat di browser.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Baris artikel bergerak horizontal mengikuti scroll — slide kolom yang terikat scroll | Scroll, baris artikel homepage | Terverifikasi | .2s (transition transform) |
| 2 | Klik "About": "About" berubah merah | Klik, tautan "About" di header | BELUM TERAMATI (perubahan warna instan, tanpa gerakan; tidak ada transisi yang tertangkap) | tidak tercatat |
| 3 | Hover kolom artikel | Hover, kolom artikel | BELUM TERAMATI (percobaan hover dilaporkan "covered"; tidak ada efek hover yang terverifikasi) | tidak tercatat |
| 4 | Load: layout tampil sudah lengkap | Load, homepage | BELUM TERAMATI (tidak ada fade, slide, atau gerakan lain yang tertangkap) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage: baris kolom artikel — scroll menggerakkan baris secara horizontal — klik kolom artikel (tujuan tidak dibuka di sesi ini — BELUM TERAMATI) — klik "About" ("About" berubah merah, halaman About termuat) — halaman About: teks penelitian, daftar kontributor, "Website by Ben West", catatan Creative Industries Fund NL.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Isi kutipan lengkap tiap kolom tidak terekam verbatim di laporan — hanya pola pengacakan dan contoh string kolom pertama ("TE RELATONSHIP TO FUTURITY. TE MODELLING PROCESS AND IS…" dan "FFTTAAAALLIIISSSSSMMM>VVVVEEELESS") yang terdokumentasi. Build menampilkan contoh string itu di kolom pertama dan "…" sebagai placeholder di area kutipan kolom lain (preseden: placeholder untuk konten yang tidak terekam, tidak pernah dikarang).
- Perilaku filter "Texts", "Audio", "Other", "Activities" tidak diuji di sesi observasi — di build, kontrol filter adalah tautan data-dead (tidak memfilter).
- Tujuan klik kolom artikel tidak dibuka di sesi observasi — kolom artikel di build adalah tautan data-dead.
- @framehousegroup di bundle JS (CSS-in-JS Emotion) ada 1 kemunculan tapi definisi dinamis — nama + durasi tidak dapat diekstrak, tidak tercatat, jangan dikarang.
- Scrollbar horizontal tipis di paling bawah direplika sebagai bilah progres tipis yang mengikuti posisi baris artikel.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- @framehousegroup: 1 kemunculan di bundle JS, definisi dinamis Emotion (`"@framehousegroup "+name`) — nama + durasi tidak dapat diekstrak dari bundle.
- "About" merah saat klik = keyword `red` (nilai persis tidak ditemukan di bundle).
- Efek teks kutipan yang makin teracak: browser mencatat string kacau yang sama di berbagai pengamatan (statis di stills); tidak ada nilai animasi yang terukur untuk efek itu di bundle.
- Perilaku filter (Texts/Audio/Other/Activities) dan tujuan klik kolom artikel tidak teramati di sesi ini.
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://framehousegroup.example — dicek terminal 27 Nov 2026, homepage 112.958 byte. **TIDAK ADA file CSS eksternal, TIDAK ADA blok `<style>`, TIDAK ADA inline `style="..."`.** Satu-satunya stylesheet adalah Google Fonts DM Mono. CSS situs dimuat lewat bundle JS `assets/build/index.js` (345.444 byte, CSS-in-JS Emotion: `createElement("style")` + `insertRule`).
- Font: default **"Century Schoolbook"**, data **"Next Mono"** (definisi tema di JS: `fonts:{default:"Century Schoolbook",data:"Next Mono"}`, fontSizes default 16, data 10); Google Fonts **DM Mono** wght 300 (link stylesheet); @font-face Century Schoolbook + Next Mono di dalam bundle JS.
- Warna token: text `#2C3829`, background white (definisi tema di JS: `colors:{text:"#2C3829",background:"white"}`); "About" merah saat klik = keyword `red` (nilai persis tidak ditemukan di bundle).
- Durasi & easing:

| Nilai | Sumber |
|---|---|
| Baris artikel horizontal (scroll) | `transition:"transform .2s"` — translateX, durasi .2s |
| @framehousegroup | 1 kemunculan, definisi dinamis Emotion (`"@framehousegroup "+name`) — nama + durasi tidak dapat diekstrak dari bundle |
| `--default-transition-duration` | tidak tercatat |

- Layout & mobile: H1: tidak ada. Breakpoint/radius/grid: tidak dapat diekstrak dari bundle — tidak tercatat.
- Yang BELUM TERAMATI: seluruh nilai CSS selain transisi .2s di atas (durasi @framehousegroup, breakpoint, radius, ukuran grid) tidak dapat diukur dari bundle JS — tidak tercatat, jangan dikarang. Efek teks kutipan yang makin teracak: browser mencatat string kacau yang sama di berbagai pengamatan (statis di stills); tidak ada nilai animasi yang terukur untuk efek itu di bundle.
