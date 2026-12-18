# Spesifikasi Replika 1:1 — PixelDrift West (iOS Browse & Discover)

- **URL Mobbin:** https://pixeldriftwest.example
- **JENIS:** Layar aplikasi iOS — browse & discover, halaman "Deals" (satu layar; bottom navigation terlihat penuh)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-07-mobbin (laporan-inspeksi-batch-07.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: PixelDrift West
- URL Mobbin: https://pixeldriftwest.example
- Jenis: layar aplikasi iOS — browse & discover, halaman "Deals"
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "PixelDrift West iOS Browse & Discover Screen"
- Mobbin tags: "Browse & Discover", "Avatar", "Button". Alt text: "PixelDrift West iOS Browse & Discover Screen containing Avatar & Button UI elements".

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari bottom navigation ("Home", "Move", "Pay", "Profile") dan halaman detail deal: tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar seluruh layar: putih.
- Ikon lonceng dan ikon jam / sejarah di baris atas: outline gelap tipis di atas putih.
- Judul "Deals": hijau sangat gelap, bold, besar.
- Filter chips: chip terpilih ("Food and drinks") berlatar hijau gelap dengan teks putih; chip tidak terpilih ("Featured", "Gas") berlatar putih dengan border tipis abu-abu muda dan teks gelap.
- Baris deal: latar putih, dipisah garis divider abu-abu sangat muda.
- Logo merchant: Jimmy John's — lingkaran hitam dengan tanda "JJ" merah; Five Guys — lingkaran merah solid dengan teks putih "FIVE GUYS".
- Nama merchant: teks gelap bold; persentase cash back: teks gelap regular; jarak: teks abu-abu lebih kecil.
- Tombol "Activate": abu-abu muda pucat, membulat.
- Bottom navigation: bar putih; item aktif ("Deals") hijau gelap; item lain gelap / abu-abu.
- Home indicator: bar gelap di tengah di bawah navigasi.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Judul "Deals": bold besar, hijau sangat gelap.
- Filter chips: teks kecil di dalam pill.
- Nama merchant: bold, teks gelap.
- Persentase cash back: regular, teks gelap.
- Jarak: lebih kecil, abu-abu.
- Tombol "Activate": teks kecil.
- Label bottom navigation: kecil, di bawah ikon; label aktif ("Deals") hijau gelap.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar.
- Baris atas di bawah status bar: ikon lonceng di kiri jauh, ikon jam / sejarah lingkaran di kanan jauh.
- Judul "Deals" besar rata kiri di bawah baris atas.
- Baris filter chips pill horizontal di bawah judul.
- Daftar deal vertikal: 5 baris bertumpuk, dipisah garis divider abu-abu sangat muda.
- Bottom navigation: bar putih dengan 5 item (ikon di atas label), di bagian bawah layar.
- Home indicator gelap di tengah di bawah navigasi.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status)
2. Baris atas — ikon lonceng (kiri) + ikon jam / sejarah (kanan)
3. Judul — "Deals"
4. Filter chips — "Featured" / "Food and drinks" (terpilih) / "Gas"
5. Baris deal 1 — "Jimmy John's" / "16% cash back" / "0.17 miles" / "Activate"
6. Baris deal 2 — "Jimmy John's" / "16% cash back" / "0.25 miles" / "Activate"
7. Baris deal 3 — "Jimmy John's" / "16% cash back" / "0.50 miles" / "Activate"
8. Baris deal 4 — "Five Guys" / "21% cash back" / "0.50 miles" / "Activate"
9. Baris deal 5 — "Jimmy John's" / "20% cash back" / "0.57 miles" / "Activate" (sebagian tertutup tombol Mobbin di load pertama, terbaca di load kedua)
10. Bottom navigation — "Home" / "Move" / "Pay" / "Deals" (aktif) / "Profile"
11. Home indicator

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Baris atas
- Di bawah status bar: ikon lonceng (notifikasi) kecil di kiri jauh dan ikon jam / sejarah lingkaran kecil di kanan jauh, keduanya outline gelap tipis di atas putih.

### 7.3 Judul "Deals"
- Judul verbatim, besar bold hijau sangat gelap, rata kiri: "Deals".

### 7.4 Filter chips
- Tiga chip berbentuk pill dalam satu baris horizontal di bawah judul.
- Chip terpilih: "Food and drinks" — latar hijau gelap terisi, teks putih.
- Chip tidak terpilih: "Featured" dan "Gas" — latar putih, border tipis abu-abu muda, teks gelap.

### 7.5 Daftar deal
- Tumpukan vertikal baris-baris, dipisah garis divider abu-abu sangat muda.
- Tiap baris: logo merchant lingkaran di kiri, lalu nama merchant bold gelap, persentase cash back regular gelap, dan jarak abu-abu lebih kecil di bawahnya; tombol "Activate" kecil abu-abu muda pucat membulat di kanan tiap baris.
- Logo merchant:
  - Jimmy John's — lingkaran hitam dengan tanda "JJ" merah.
  - Five Guys — lingkaran merah solid dengan teks putih "FIVE GUYS".
- Baris verbatim:
  - Baris 1: "Jimmy John's" / "16% cash back" / "0.17 miles" / tombol "Activate"
  - Baris 2: "Jimmy John's" / "16% cash back" / "0.25 miles" / tombol "Activate"
  - Baris 3: "Jimmy John's" / "16% cash back" / "0.50 miles" / tombol "Activate"
  - Baris 4: "Five Guys" / "21% cash back" / "0.50 miles" / tombol "Activate"
  - Baris 5: "Jimmy John's" / "20% cash back" / "0.57 miles" / tombol "Activate"
- Catatan baris 5: baris kelima duduk tepat di atas bottom navigation dan sebagian tertutup tombol "See similar" Mobbin yang melayang di tampilan browser; teks "0.57 miles" sebagian tertutup di load pertama tapi terbaca di load kedua. Tidak ada baris lain yang terlihat di bawahnya.

### 7.6 Bottom navigation
- Bar putih dengan lima item, ikon di atas label, dari kiri ke kanan:
  - "Home" (ikon rumah)
  - "Move" (ikon dua panah / transfer)
  - "Pay" (item tengah, ikon dua orang — terlihat jelas di load kedua; di load pertama tombol "See similar" Mobbin menutupi label ini)
  - "Deals" (ikon bintang, hijau gelap / aktif)
  - "Profile" (ikon orang di dalam lingkaran)
- Item "Deals" adalah item aktif, sesuai layar ini.
- Home indicator gelap di tengah di bawah navigasi.

## 8. KOMPONEN & INTERAKSI

- Ikon lonceng (notifikasi), kiri atas — tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.
- Ikon jam / sejarah, kanan atas — tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.
- Tiga filter chips ("Featured", "Food and drinks", "Gas") — tampak bisa diketuk; perubahan daftar saat chip lain dipilih tidak diuji — BELUM TERAMATI.
- Lima tombol "Activate" — tampak bisa diketuk; perilakunya tidak diuji — BELUM TERAMATI.
- Lima item bottom navigation — tampak bisa diketuk; halaman tujuannya tidak dibuka — BELUM TERAMATI.
- Tidak ada search field, toggle, checkbox, atau form yang terlihat.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada field yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Perubahan chip terpilih (filter) | Ketuk — baris filter chips | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk tombol "Activate" | Ketuk — tombol "Activate" di baris deal | BELUM TERAMATI | tidak tercatat |
| 3 | Pergantian halaman via bottom navigation | Ketuk — item bottom navigation | BELUM TERAMATI | tidak tercatat |
| 4 | Umpan balik ketuk ikon lonceng | Ketuk — ikon lonceng kiri atas | BELUM TERAMATI | tidak tercatat |
| 5 | Umpan balik ketuk ikon jam / sejarah | Ketuk — ikon jam kanan atas | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Halaman "Deals" terbuka dengan chip "Food and drinks" terpilih dan 5 baris deal.
2. Ketuk chip lain ("Featured" atau "Gas"): perubahan daftar BELUM TERAMATI (tidak diuji).
3. Ketuk tombol "Activate" pada satu baris deal: perilakunya BELUM TERAMATI (tidak diuji).
4. Ketuk item bottom navigation lain ("Home", "Move", "Pay", "Profile"): halaman tujuannya BELUM TERAMATI (tidak dibuka).
5. Scroll daftar deal ke bawah: baris di bawah baris 5 BELUM TERAMATI — tidak ada baris lain yang terlihat di bawahnya.

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada search field, toggle, checkbox, atau form di layar ini.
- Tidak ada baris deal di bawah baris 5 yang terlihat.
- Tidak ada tombol "See similar" Mobbin di dalam replika (itu UI Mobbin, bukan layar aplikasi) — tombol itu sempat menutupi label "Pay" di load pertama dan sebagian baris 5.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).

## 12. YANG BELUM PASTI

- Tujuan ikon lonceng dan ikon jam / sejarah: BELUM TERAMATI.
- Perubahan daftar saat chip filter lain dipilih: BELUM TERAMATI.
- Perilaku tombol "Activate": BELUM TERAMATI.
- Halaman tujuan item bottom navigation lain: BELUM TERAMATI.
- Baris deal di bawah baris 5 (jika ada): BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.
