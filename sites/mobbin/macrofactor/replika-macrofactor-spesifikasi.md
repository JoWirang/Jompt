# Spesifikasi Replika 1:1 — VectorView (iOS Weekly Dashboard)

- **URL Mobbin:** https://vectorview.example
- **JENIS:** Layar aplikasi iOS — weekly dashboard (satu layar; bottom navigation terlihat penuh)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-07-mobbin (laporan-inspeksi-batch-07.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: VectorView
- URL Mobbin: https://vectorview.example
- Jenis: layar aplikasi iOS — weekly dashboard
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "VectorView iOS Weekly Dashboard"
- Mobbin description: "Dashboard displaying nutrition & targets, insights & analytics with weekly tracking."
- Mobbin tags: "Home", "Logging In".

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari bottom navigation ("Food Log", "Strategy", "More") dan halaman detail kartu insight: tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar seluruh layar: putih / abu-abu sangat pucat, dengan kartu putih untuk grafik nutrisi.
- Header: judul hitam bold; tanggal abu-abu kecil; titik hijau kecil di kanan atas area header.
- Kartu "Nutrition & Targets": putih dengan sudut membulat lembut dan bayangan sangat tipis.
- Bar grafik: berkode warna per baris — baris 1 biru, baris 2 oranye / merah, baris 3 kuning, baris 4 hijau; bar "WEEK" tiap baris lebih tinggi / lebih gelap dari bar harian.
- Total mingguan: teks gelap bold; "of ..." teks abu-abu lebih kecil di bawahnya.
- Segmented control "Consumed" / "Remaining": track abu-abu muda; segmen terpilih ("Consumed") pill hitam dengan teks putih; segmen tidak terpilih teks gelap di atas putih.
- Pagination dots: satu titik gelap dan dua titik abu-abu pucat.
- Kartu insight: latar pucat; kartu "Expenditure" dengan grafik garis oranye tipis; kartu "Weight Trend" dengan grafik garis ungu / biru tipis.
- Search field: pill abu-abu muda, placeholder abu-abu.
- Bottom navigation: bar putih; item aktif ("Dashboard") gelap; tombol "+" tengah lingkaran hitam besar; item lain gelap / abu-abu.
- Home indicator: bar gelap di tengah di bawah navigasi.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Judul "Dashboard": bold besar, hitam, rata kiri.
- Tanggal "SUNDAY, 25 AUGUST": kecil, abu-abu, huruf besar semua, berjarak huruf.
- Heading section "Nutrition & Targets" dan "Insights & Analytics": bold.
- Total mingguan ("6690", "403 P", dst.): bold, teks gelap; "of ..." lebih kecil, abu-abu.
- Label hari ("M", "T", "W", "T", "F", "S", "S", "WEEK"): kecil, abu-abu.
- Segmented control: teks kecil; segmen terpilih teks putih di atas hitam.
- Judul kartu insight: bold, teks gelap; rentang tanggal "19 Aug – Now" kecil, abu-abu.
- Placeholder search: abu-abu.
- Label bottom navigation: kecil, di bawah ikon; label aktif gelap.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar.
- Header: judul "Dashboard" rata kiri, tanggal kecil di bawahnya, titik hijau kecil di kanan atas area header.
- Kartu "Nutrition & Targets": kartu putih sudut membulat dengan 4 baris grafik batang vertikal kecil (satu bar per hari + bar ringkasan "WEEK"), total mingguan rata kanan tiap baris, label hari di bawah bar, segmented control kecil rata tengah di bawah grafik, pagination dots di bawah kartu.
- Section "Insights & Analytics": dua kartu berdampingan di atas latar pucat.
- Search field pill abu-abu muda lebar penuh di bawah kartu insight.
- Bottom navigation: bar putih dengan 5 item; tombol "+" hitam besar di tengah terangkat di atas bar.
- Home indicator gelap di tengah di bawah navigasi.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status)
2. Header — "Dashboard" / "SUNDAY, 25 AUGUST" + titik hijau kecil kanan atas
3. Kartu "Nutrition & Targets" — 4 baris grafik batang + total mingguan + label hari + segmented control "Consumed" / "Remaining" + pagination dots (1 gelap + 2 abu-abu pucat)
4. Heading — "Insights & Analytics"
5. Dua kartu insight — "Expenditure" / "19 Aug – Now" + "Weight Trend" / "19 Aug – Now"
6. Search field — "Search for a food" (ikon kaca pembesar kiri, ikon barcode / scan kanan)
7. Bottom navigation — "Dashboard" (aktif) / "Food Log" / tombol "+" / "Strategy" / "More"
8. Home indicator

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Header
- Judul verbatim, besar bold hitam, rata kiri: "Dashboard".
- Tanggal verbatim di bawah judul, kecil abu-abu, huruf besar semua, berjarak huruf: "SUNDAY, 25 AUGUST".
- Titik hijau kecil terlihat di kanan atas area header.

### 7.3 Kartu "Nutrition & Targets"
- Kartu putih dengan sudut membulat lembut dan bayangan sangat tipis.
- Heading section verbatim, bold: "Nutrition & Targets".
- Di dalam kartu, empat baris horizontal bar vertikal kecil (satu bar per hari ditambah bar ringkasan "WEEK").
- Bar berkode warna per baris: baris 1 bar biru, baris 2 bar oranye / merah, baris 3 bar kuning, baris 4 bar hijau; bar "WEEK" tiap baris lebih tinggi / lebih gelap dari bar harian.
- Total mingguan verbatim, rata kanan, satu per baris, teks gelap bold dengan "of ..." abu-abu lebih kecil di bawahnya:
  - "6690" (dengan ikon mirip api kecil) / "of 8784"
  - "403 P" / "of 539"
  - "274 F" / "of 288"
  - "684 C" / "of 988"
- Label hari verbatim di bawah bar, kiri ke kanan: "M" "T" "W" "T" "F" "S" "S" "WEEK".
- Tinggi tiap bar harian TIDAK tercatat nilainya di laporan — tinggi bar di build adalah perkiraan visual (lihat laporan beda).
- Segmented control kecil rata tengah di bawah grafik, di atas track abu-abu muda: "Consumed" / "Remaining" — "Consumed" adalah segmen terpilih (pill hitam terisi dengan teks putih); "Remaining" tidak terpilih (teks gelap di atas putih).
- Pagination dots di bawah kartu, rata tengah: satu titik gelap dan dua titik abu-abu pucat (tiga titik total).

### 7.4 Heading "Insights & Analytics"
- Heading section verbatim, bold: "Insights & Analytics".

### 7.5 Dua kartu insight
- Dua kartu berdampingan di atas latar pucat.
- Kartu 1 (kiri): judul verbatim bold gelap "Expenditure", rentang tanggal verbatim kecil abu-abu di bawahnya "19 Aug – Now", grafik garis oranye tipis yang trennya sedikit turun lalu datar.
- Kartu 2 (kanan): judul verbatim bold gelap "Weight Trend", rentang tanggal verbatim kecil abu-abu di bawahnya "19 Aug – Now", grafik garis ungu / biru tipis yang trennya turun.
- Bentuk persis garis grafik TIDAK tercatat nilainya di laporan — garis di build adalah perkiraan visual dari arah tren yang dideskripsikan (lihat laporan beda).

### 7.6 Search field
- Pill abu-abu muda membulat, lebar penuh, dengan ikon kaca pembesar di kiri, teks placeholder abu-abu, dan ikon barcode / scan kecil di kanan.
- Placeholder verbatim: "Search for a food".

### 7.7 Bottom navigation
- Bar putih. Dari kiri ke kanan:
  - "Dashboard" (ikon grid empat kotak, aktif / gelap)
  - "Food Log" (ikon mirip apel kecil)
  - Tombol "+" lingkaran hitam besar di tengah (terangkat di atas bar, tanpa label)
  - "Strategy" (ikon titik-titik terhubung / jaringan kecil)
  - "More" (ikon tiga titik dalam lingkaran)
- Bottom navigation TERLIHAT penuh di screenshot ini.
- Home indicator gelap di tengah di bawah navigasi.

## 8. KOMPONEN & INTERAKSI

- Segmented control "Consumed" / "Remaining" — tampak bisa diketuk; perubahan grafik saat "Remaining" dipilih tidak diuji — BELUM TERAMATI.
- Dua kartu insight ("Expenditure", "Weight Trend") — tampak bisa diketuk; halaman detailnya tidak dibuka — BELUM TERAMATI.
- Search field ("Search for a food") dengan ikon scan — tampak bisa diketuk / diketik; perilakunya tidak diuji — BELUM TERAMATI.
- Tombol "+" tengah — tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.
- Item bottom navigation ("Dashboard", "Food Log", "Strategy", "More") — tampak bisa diketuk; halaman tujuannya tidak dibuka — BELUM TERAMATI.
- Tidak ada toggle, checkbox, atau form terisi yang terlihat.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada field yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Perubahan grafik saat segmen "Remaining" dipilih | Ketuk — segmented control "Consumed" / "Remaining" | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk kartu insight | Ketuk — kartu "Expenditure" / "Weight Trend" | BELUM TERAMATI | tidak tercatat |
| 3 | Umpan balik ketuk search field | Ketuk — search pill "Search for a food" | BELUM TERAMATI | tidak tercatat |
| 4 | Umpan balik ketuk tombol "+" tengah | Ketuk — tombol "+" hitam di bottom navigation | BELUM TERAMATI | tidak tercatat |
| 5 | Pergantian halaman via bottom navigation | Ketuk — item bottom navigation | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Dashboard terbuka dengan segmen "Consumed" terpilih dan total mingguan "6690" / "of 8784" dst.
2. Ketuk segmen "Remaining": perubahan grafik BELUM TERAMATI (tidak diuji).
3. Ketuk kartu "Expenditure" atau "Weight Trend": halaman detail BELUM TERAMATI (tidak dibuka).
4. Ketuk search field "Search for a food": perilakunya BELUM TERAMATI (tidak diuji).
5. Ketuk tombol "+" tengah atau item bottom navigation lain: tujuannya BELUM TERAMATI (tidak dibuka).

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada toggle, checkbox, atau form terisi di layar ini.
- Tidak ada nilai harian tiap bar grafik yang tercatat (hanya total mingguan yang verbatim).
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).

## 12. YANG BELUM PASTI

- Tinggi tiap bar harian di grafik nutrisi: TIDAK tercatat nilainya di laporan — tinggi bar di build adalah perkiraan visual.
- Bentuk persis garis grafik "Expenditure" dan "Weight Trend": TIDAK tercatat nilainya — garis di build adalah perkiraan dari arah tren yang dideskripsikan.
- Perilaku segmented control "Consumed" / "Remaining": BELUM TERAMATI.
- Halaman detail kartu insight dan halaman tujuan bottom navigation lain: BELUM TERAMATI.
- Tujuan tombol "+" tengah: BELUM TERAMATI.
- Arti titik hijau kecil di kanan atas area header: tidak dijelaskan di laporan — BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.
