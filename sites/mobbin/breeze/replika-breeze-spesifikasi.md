# Spesifikasi Replika 1:1 — GridRunner House (iOS Homepage, mood graph)

- **URL Mobbin:** https://gridrunnerhouse.example
- **JENIS:** Layar aplikasi iOS — homepage dengan grafik mood (satu layar)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-10-mobbin (laporan-inspeksi-batch-10.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: GridRunner House
- URL Mobbin: https://gridrunnerhouse.example
- Jenis: layar aplikasi iOS — homepage
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "GridRunner House iOS Homepage"
- Mobbin description: "Homepage with average mood graph."

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari aplikasi GridRunner House (misalnya layar setelah tombol "Open full stats >" diketuk, atau layar "Courses" / "Tests" / "Settings"): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar layar aplikasi: putih.
- Kartu "Daily Motivation": latar krem / kuning pucat, dengan grafis tanda kutip besar pucat di kanan dan strip berpola daun hijau sempit di tepi atas.
- Elemen pill biru di atas kartu "Daily Motivation": sebagian terlihat dan terpotong oleh tepi atas kartu — tidak ada teks yang terbaca.
- Kutipan: teks navy gelap.
- "Kara Goucher": teks abu-abu lebih kecil.
- Tombol "Share >": pill putih kecil.
- Heading "Daily Motivation": oranye / kuning hangat, bold.
- Heading "Average mood": biru, bold.
- Grafik mood: batang Selasa, Rabu, Kamis terisi biru sedang (Kamis tertinggi); batang Senin, Jumat, Sabtu, Minggu sangat pucat / kosong; garis horizontal hijau terang melintasi grafik; ikon wajah / mood bulat kecil di kiri grafik.
- Tombol "Open full stats >": pill biru membulat.
- Ikon dokumen / daftar di bar atas: di dalam lingkaran lilac pucat.
- Tab bar bawah: putih; label dan ikon sangat pucat / abu-abu muda; "Home" hijau (terpilih); item tengah lingkaran peach / oranye dengan tanda plus putih.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- "Home" (bar atas): bold, sans-serif.
- Kutipan: medium-weight, sans-serif.
- "Daily Motivation": oranye / kuning hangat, bold, sans-serif.
- "Average mood": biru, bold, sans-serif.
- Label tab bar: sangat kecil, ringan, sans-serif.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar.
- Bar atas: ikon dokumen / daftar kecil dalam lingkaran lilac pucat (kiri); "Home" terpusat (bold).
- Di bawah bar atas: kartu "Daily Motivation" (krem / kuning pucat) berisi heading dengan ikon bohlam, kutipan, nama "Kara Goucher", dan tombol "Share >"; di atas kartu ada elemen pill biru yang sebagian terlihat dan terpotong oleh tepi atas kartu.
- Di bawah kartu: section "Average mood" dengan heading biru dan ikon pie-chart kecil, baris ikon wajah / mood bulat kecil di kiri, tujuh batang vertikal dengan label hari "M" / "T" / "W" / "T" / "F" / "S" / "S", dan garis horizontal hijau terang melintasi grafik.
- Di bawah grafik: tombol pill biru "Open full stats >".
- Tab bar bawah putih dengan lima item: "Home" / "Courses" / [tengah — tanda plus dalam lingkaran, tanpa label] / "Tests" / "Settings".
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status)
2. Bar atas — ikon dokumen / daftar dalam lingkaran lilac pucat (kiri); "Home" (terpusat)
3. Kartu "Daily Motivation" — elemen pill biru terpotong di atas kartu (tanpa teks terbaca); heading "Daily Motivation" (ikon bohlam kecil di kiri); kutipan; "Kara Goucher"; tombol "Share >"
4. Section "Average mood" — heading "Average mood" (ikon pie-chart kecil di kiri); grafik batang 7 hari dengan label "M" / "T" / "W" / "T" / "F" / "S" / "S" dan garis hijau terang
5. Tombol — "Open full stats >"
6. Tab bar bawah — "Home" / "Courses" / [tengah — tanda plus dalam lingkaran, tanpa label] / "Tests" / "Settings"

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Bar atas
- Di bawah status bar.
- Kiri: ikon dokumen / daftar kecil di dalam lingkaran lilac pucat.
- Tengah: "Home" (bold, terpusat).
- Ikon tidak diklik saat observasi.

### 7.3 Kartu "Daily Motivation"
- Kartu berlatar krem / kuning pucat, dengan grafis tanda kutip besar pucat di sisi kanan dan strip berpola daun hijau sempit di sepanjang tepi atas.
- Di atas kartu, sebagian terlihat dan terpotong oleh tepi atas kartu: elemen berbentuk pill biru — TIDAK ADA teks yang terbaca di atasnya; catat sebagai BELUM TERAMATI dan jangan karang isinya.
- Heading dengan ikon bohlam kecil di kiri, verbatim: "Daily Motivation" (oranye / kuning hangat, bold).
- Kutipan, verbatim, teks navy gelap: "That's the thing about running: your greatest runs are rarely measured by racing success. They are moments in time when running allows you to see how wonderful your life is."
- Nama di kiri bawah kartu, abu-abu lebih kecil, verbatim: "Kara Goucher".
- Tombol pill putih kecil di kanan bawah kartu, verbatim: "Share >" — tidak diklik saat observasi.

### 7.4 Section "Average mood"
- Heading biru, bold, dengan ikon pie-chart kecil di kiri, verbatim: "Average mood".
- Di kiri grafik: baris ikon wajah / mood bulat kecil.
- Tujuh batang vertikal, kiri ke kanan: Senin, Selasa, Rabu, Kamis, Jumat, Sabtu, Minggu.
- Batang Senin, Jumat, Sabtu, Minggu sangat pucat / kosong; batang Selasa, Rabu, Kamis terisi biru sedang, dengan Kamis tertinggi.
- Garis horizontal hijau terang melintasi grafik.
- Label hari di bawah batang, kiri ke kanan, verbatim: "M" / "T" / "W" / "T" / "F" / "S" / "S".
- Nilai / tinggi persis tiap batang tidak diukur di laporan — replika memakai perkiraan visual (Kamis tertinggi, Selasa dan Rabu sedang, sisanya sangat rendah / kosong).

### 7.5 Tombol "Open full stats >"
- Di bawah grafik mood.
- Tombol pill biru membulat, verbatim: "Open full stats >".
- Tujuannya tidak terlihat — BELUM TERAMATI (tidak diklik).

### 7.6 Tab bar bawah
- Di paling bawah layar, putih.
- Lima item, kiri ke kanan: "Home" / "Courses" / [tengah — tanda plus dalam lingkaran] / "Tests" / "Settings".
- Label dan ikon sangat pucat / abu-abu muda dan kontras rendah di screenshot sumber — dikonfirmasi lewat pembesaran gambar saat load kedua, tapi tetap sulit dibaca pada ukuran normal.
- "Home" hijau dan tampak terpilih.
- Item tengah: lingkaran peach / oranye dengan tanda plus putih, tanpa label teks.
- Tidak ada home-indicator bar yang jelas tercatat di laporan untuk layar ini.

## 8. KOMPONEN & INTERAKSI

- Ikon dokumen / daftar di bar atas — tampak bisa diketuk; tidak diuji — BELUM TERAMATI.
- Tombol "Share >" — tampak bisa diketuk; tidak diuji — BELUM TERAMATI.
- Tombol "Open full stats >" — tampak bisa diketuk; layar setelahnya tidak dibuka — BELUM TERAMATI.
- Lima item tab bar bawah termasuk tombol plus tengah — tampak bisa diketuk; tidak diuji — BELUM TERAMATI.
- Tidak ada field input, toggle, atau checkbox yang terlihat.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada field yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Umpan balik ketuk ikon dokumen / daftar di bar atas | Ketuk — kiri bar atas | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk tombol "Share >" | Ketuk — kartu "Daily Motivation" | BELUM TERAMATI | tidak tercatat |
| 3 | Umpan balik ketuk tombol "Open full stats >" | Ketuk — di bawah grafik mood | BELUM TERAMATI | tidak tercatat |
| 4 | Umpan balik ketuk tombol plus tengah | Ketuk — tab bar bawah tengah | BELUM TERAMATI | tidak tercatat |
| 5 | Animasi muncul / fade-in kartu "Daily Motivation" dan grafik mood saat layar dimuat | Muat layar — area konten | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Layar homepage dibuka: bar atas "Home", kartu "Daily Motivation" dengan kutipan dan "Kara Goucher", section "Average mood" dengan grafik batang 7 hari, tombol "Open full stats >", tab bar bawah.
2. Ketuk "Share >": tujuannya BELUM TERAMATI (tidak diklik).
3. Ketuk "Open full stats >": layar statistik lengkap BELUM TERAMATI (tidak dibuka).
4. Ketuk tombol plus tengah: tujuannya BELUM TERAMATI (tidak diklik).
5. Ketuk tab "Courses" / "Tests" / "Settings": layar setelahnya BELUM TERAMATI (tidak dibuka).

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada teks yang terbaca pada elemen pill biru di atas kartu "Daily Motivation" (terpotong) — tidak dikarang.
- Tidak ada label teks pada item tengah tab bar (tanda plus dalam lingkaran) — jangan ditambah.
- Tidak ada nilai angka pada grafik mood (hanya tinggi batang relatif) — tidak dikarang.
- Tidak ada home-indicator bar yang jelas tercatat di laporan untuk layar ini.
- Tidak ada tombol, field, toggle, atau checkbox lain selain yang tercantum di §6.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).
- Tidak ada layar statistik lengkap atau layar "Courses" / "Tests" / "Settings" — tidak dibuka saat observasi.

## 12. YANG BELUM PASTI

- Isi / teks elemen pill biru di atas kartu "Daily Motivation": BELUM TERAMATI (terpotong).
- Tujuan ikon dokumen / daftar, tombol "Share >", tombol "Open full stats >", tombol plus tengah, dan item tab bar: BELUM TERAMATI.
- Tinggi / nilai persis tiap batang grafik mood: tidak diukur di laporan (hanya relatif: Kamis tertinggi, Selasa dan Rabu sedang, sisanya sangat rendah / kosong).
- Gerakan atau animasi masuk konten saat layar dimuat: BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.
