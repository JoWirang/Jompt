# Spesifikasi Replika 1:1 — Cinder Press (cinderpress.example)

- **URL:** https://cinderpress.example
- **JENIS SITUS:** Diorama 3D interaktif / portofolio Cinder Press
- **Tanggal observasi:** 27 Nov 2026, 07:49–08:22 +03 (live browser Env 1, load 2×)
- **Sumber:** laporan inspeksi DPS batch-04-dps-awwwards (laporan-inspeksi-batch-04-dps.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Cinder Press
- URL: https://cinderpress.example
- Jenis situs: Diorama 3D interaktif / portofolio Cinder Press
- Tanggal observasi: 27 Nov 2026
- Page title: "Mira Tan's Cinder Press World" (sama untuk intro dan ruangan).

## 2. PETA SITUS

- Satu halaman (satu URL), dua tampilan: intro dan ruangan diorama.
- Tampilan intro: https://cinderpress.example (judul, "~ Swipe/Scroll to navigate ~", "See full list of credits here!!", tombol "Enter!" setelah scroll pertama).
- Tampilan ruangan: URL sama — dibuka dengan klik "Enter!"; ruangan Cinder Press melingkar dengan empat dinding musim, slider zoom di tengah bawah, tombol "Info" di kanan atas.
- Overlay "Info": URL sama — klik "Info" mengubah tombol menjadi "Close" dan menambah border putih titik-titik tipis di sekeliling viewport, tetapi tidak ada panel credits yang terlihat di layar (lihat §12).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Intro: empat kuadran kertas robek — merah terakota redup kiri atas dan kanan bawah, hijau sage kanan atas, biru dusty kiri bawah — dengan strip horizontal putih robek dan huruf putih gaya tulisan tangan membulat.
- Ruangan: merah jenuh (musim gugur), biru pucat (musim dingin), hijau daun (musim semi/panas), dan krem, dengan bayangan lembut.
- Teks: putih di atas latar warna; tanda biru "Cinder Press" di dalam ruangan.

## 4. TIPOGRAFI

(described, no hex published — tidak ada nama font yang dipublikasikan)

- Judul intro "Mira Tan's Cinder Press World": huruf putih gaya tulisan tangan membulat, dengan apostrof keriting (’).
- Teks di ruangan: putih, gaya tulisan tangan; tanda biru "Cinder Press".
- Teks kapital ditulis literal huruf besar di HTML — JANGAN pakai CSS text-transform.

## 5. LAYOUT UMUM

- Intro full-screen: empat kuadran kertas robek; judul "Mira Tan's Cinder Press World" putih di tengah; "~ Swipe/Scroll to navigate ~" di bawah judul; "See full list of credits here!!" di tengah bawah; kepala kartun gadis kecil berambut cokelat mengintip di tepi kanan.
- Setelah scroll pertama: tombol "Enter!" muncul.
- Ruangan: diorama melingkar dengan empat dinding musim; slider zoom di tengah bawah membaca "− ─── +"; tombol "Info" di kanan atas.
- Dinding musim gugur (merah): bulan purnama, lampion, kelinci, labu, beruang, dan kereta berisi mooncake.
- Dinding musim dingin (biru): kabin, rusa, manusia salju, pohon pinus, serpihan salju, es, dan pemutar rekaman.
- Dinding musim semi/panas (hijau): keyboard piano di lantai dan kolam hijau.
- Dinding keempat: tidak dideskripsikan di laporan — lihat §12.

## 6. URUTAN SECTION PER HALAMAN

### Intro (https://cinderpress.example)

1. Judul "Mira Tan's Cinder Press World".
2. "~ Swipe/Scroll to navigate ~".
3. "See full list of credits here!!" (tengah bawah).
4. Kepala gadis kartun mengintip di tepi kanan.
5. Tombol "Enter!" (muncul setelah scroll pertama).

### Ruangan diorama (URL sama)

1. Dinding musim gugur merah: "Feel free to reach out anytime! 拜拜 ~".
2. Tanda biru: "Cinder Press".
3. Dinding musim dingin biru (kabin, rusa, manusia salju, pinus, salju, es, pemutar rekaman).
4. Dinding musim semi/panas hijau (keyboard piano di lantai, kolam hijau).
5. Slider zoom "− ─── +" di tengah bawah; tombol "Info" di kanan atas.

## 7. PER SECTION

### 7.1 Loading (load 2×)

- Kedua load instan dan identik, tanpa loader, preloader, atau waktu tunggu di kedua load.

### 7.2 Intro — teks verbatim

- "Mira Tan's Cinder Press World" (putih, tengah, dengan apostrof keriting).
- "~ Swipe/Scroll to navigate ~".
- "See full list of credits here!!" (tengah bawah).
- Kepala kartun gadis kecil berambut cokelat mengintip di tepi kanan.
- Setelah scroll pertama, tombol muncul: "Enter!".
- Scroll di intro tidak memajukan slider (tetap di 1) sebelum "Enter!" diklik.

### 7.3 Ruangan diorama — teks verbatim

- "Feel free to reach out anytime! 拜拜 ~" (di dinding musim gugur merah).
- "Cinder Press" (tanda biru).
- Slider zoom di tengah bawah membaca "− ─── +".
- "Info" (tombol kanan atas).
- Dinding: merah musim gugur dengan bulan purnama, lampion, kelinci, labu, beruang, dan kereta berisi mooncake; biru musim dingin dengan kabin, rusa, manusia salju, pohon pinus, serpihan salju, es, dan pemutar rekaman; hijau musim semi/panas dengan keyboard piano di lantai dan kolam hijau.

### 7.4 Overlay "Info" — teks verbatim

- Klik "Info" mengubah tombol menjadi "Close" dan menambah border putih titik-titik tipis di sekeliling viewport.
- Tidak ada panel credits yang terlihat di layar dalam sesi ini, meski teks credits ada di dokumen halaman (lihat §12 — teks credits HANYA di dokumen, tidak masuk build).
- Klik "Close" kembali ke tampilan ruangan.
- Tautan "See full list of credits here!!" mengarah ke teks credits yang sama.

### 7.5 Kontradiksi di situs ini (dicatat apa adanya, kedua sisi)

- Teks credits menyebut "Name and details are anonymoized for privacy" (dengan ejaan itu), tetapi judul situs dan heading menyebut pembuatnya secara terang sebagai "Mira Tan".
- Intro memerintahkan "~ Swipe/Scroll to navigate ~", tetapi scroll di intro tidak menavigasi ke mana pun sampai "Enter!" diklik.
- Tombol "Info" menjanjikan informasi credits, tetapi teks credits-nya tidak terlihat di layar saat dibuka.

## 8. KOMPONEN & INTERAKSI

- Intro: kepala gadis mengintip di tepi kanan; scroll pertama memunculkan tombol "Enter!".
- "Enter!": klik melakukan zoom kamera masuk ke diorama.
- Ruangan: drag memutar/menggeser ruangan untuk menampilkan dinding musim dingin; slider zoom di bawah mengatur zoom.
- "Info": klik mengubah tombol menjadi "Close" + border titik-titik putih di sekeliling viewport; tidak ada panel credits yang terlihat.
- Scroll di intro tidak menavigasi apa pun sebelum "Enter!" diklik (slider tetap di 1).

### 8A. Tabel per-animasi

| No. | Animasi | Pemicu | Status | Durasi |
| --- | --- | --- | --- | --- |
| 1 | Kepala gadis mengintip di tepi kanan | Load — intro | Terverifikasi | tidak tercatat |
| 2 | Tombol "Enter!" muncul setelah scroll pertama | Scroll — intro | Terverifikasi | tidak tercatat |
| 3 | "Enter!" zoom kamera masuk ke diorama | Klik "Enter!" | Terverifikasi | tidak tercatat |
| 4 | Drag memutar/menggeser ruangan (dinding winter terungkap) | Drag — ruangan | Terverifikasi | tidak tercatat |
| 5 | Slider zoom di bawah | Drag/klik — ruangan | Terverifikasi | tidak tercatat |
| 6 | Efek hover pada elemen ruangan | Hover — ruangan | BELUM TERAMATI | tidak tercatat |
| 7 | Panel credits saat klik "Info" (tombol jadi "Close" + border titik-titik, panel tidak terlihat) | Klik "Info" | BELUM TERAMATI | tidak tercatat |
| 8 | Scroll intro menavigasi (scroll tidak menavigasi sebelum "Enter!") | Scroll — intro | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 5 gerakan. Belum teramati: 3 gerakan/elemen.

## 9. ALUR

1. Load instan: intro empat kuadran kertas robek dengan judul dan kepala gadis mengintip.
2. Scroll pertama: tombol "Enter!" muncul.
3. Klik "Enter!": kamera zoom masuk ke ruangan diorama melingkar.
4. Di ruangan: drag memutar/menggeser dinding musim; slider zoom mengatur zoom; tombol "Info" di kanan atas.
5. Klik "Info": tombol jadi "Close" + border titik-titik putih; klik "Close" kembali ke ruangan.

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati. Tablet dan mobile: not verified.
- Ukuran viewport tidak tercatat di laporan inspeksi.

## 11. YANG TIDAK ADA

- Tidak ada loader/preloader.
- Tidak ada panel credits yang terlihat di layar (meski teksnya ada di dokumen).
- Tidak ada halaman kedua (satu URL, dua tampilan).
- Tidak ada login, captcha, atau layar blokir.

## 12. YANG BELUM PASTI

- Teks credits HANYA ada di dokumen halaman, tidak terlihat di layar meski "Info" diklik — teks ini masuk §12 saja, JANGAN masuk build. Isi teks credits (dari dokumen, verbatim): "Credits:", "This website was built for a", "Craftdrops article", "and", "YouTube Tutorial", "!! Name and details are anonymoized for privacy. See full list of credits, code and Blender files on", "GitHub", "! Feel free to reach out if you got any questions or just wanna say hi!" — kata "anonymoized" adalah typo di situs asli dan dikutip persis.
- Dinding musim keempat ruangan: tidak dideskripsikan di laporan — jangan dikarang; di build tampil sebagai dinding krem netral tanpa isi terperinci.
- Slider intro yang disebut "tetap di 1" saat scroll: bentuk dan posisinya tidak dideskripsikan di laporan — jangan dikarang.
- Efek hover pada elemen ruangan: BELUM TERAMATI.
- Durasi persis tiap animasi: tidak tercatat (laporan menulis "not recorded").
