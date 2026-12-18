# Spesifikasi Replika 1:1 — EchoShift 10 (iOS Select / Account Setup)

- **URL Mobbin:** https://echoshift10.example
- **JENIS:** Layar aplikasi iOS — Account setup, pilih status pekerjaan (single-choice list)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-08-mobbin (laporan-inspeksi-batch-08.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: EchoShift 10
- URL Mobbin: https://echoshift10.example
- Jenis: layar aplikasi iOS — Account setup, pilih status pekerjaan (single-choice list)
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "EchoShift 10 iOS Select Screen"
- Mobbin tags: "Select", "Account Setup", "Enabling & Disabling", "Starting & Completing".

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Langkah account setup lain (langkah 1, 3, 4, 5): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar seluruh layar: putih.
- Heading: hitam, bold, besar.
- Subtext: abu-abu, lebih kecil.
- Enam baris pilihan: abu-abu muda pucat, sudut membulat lembut, label hitam, lingkaran radio outline abu-abu muda di kanan.
- Progress bar: segmen terisi hitam di atas track abu-abu sangat muda.
- Catatan keamanan: teks abu-abu kecil dengan ikon gembok abu-abu kecil.
- Tombol "Continue": hijau terang / vivid, teks putih bold.
- Teks "2 of 5": hitam / gelap, kecil.
- Tombol tutup "×": hitam.
- Home indicator: hitam.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Heading "What is your" / "employment status?": bold, hitam, besar, dua baris.
- Subtext: abu-abu, lebih kecil, dua baris.
- Label baris pilihan ("Full-Time", "Part-Time", "Self-Employed", "Student", "Unemployed", "Retired"): hitam, regular.
- Catatan keamanan: abu-abu, kecil.
- Teks tombol "Continue": putih, bold.
- Teks "2 of 5": kecil.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar.
- Baris atas di bawah status bar: tombol tutup "×" hitam kecil di kiri, teks "2 of 5" kecil di kanan.
- Progress bar tipis tepat di bawah baris atas.
- Heading besar rata kiri dengan jarak atas yang lapang, lalu subtext abu-abu di bawahnya.
- Enam baris pilihan vertikal dengan tinggi sama, margin samping lebar, celah kecil di antaranya.
- Catatan keamanan kecil dengan ikon gembok di atas tombol.
- Tombol "Continue" pill full-width dengan margin samping di dekat bawah, lalu home indicator hitam di bawahnya.
- TIDAK ADA tab bar bawah di layar ini.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status)
2. Baris atas — tombol tutup "×" (kiri) + "2 of 5" (kanan)
3. Progress bar — segmen hitam sekitar dua per lima lebar di atas track abu-abu sangat muda
4. Heading — "What is your" / "employment status?"
5. Subtext — "We ask this to help us understand your" / "financial situation."
6. Daftar pilihan — "Full-Time", "Part-Time", "Self-Employed", "Student", "Unemployed", "Retired" (tidak ada yang terpilih)
7. Catatan keamanan — "We use bank-level security and 256-bit encryption to help keep your information safe." (ikon gembok)
8. Tombol — "Continue" (hijau terang) + home indicator

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Baris atas — tutup dan langkah
- Satu baris di bawah status bar.
- Kiri: tombol tutup "×" hitam kecil.
- Kanan: teks kecil "2 of 5" (indikator langkah).

### 7.3 Progress bar
- Bar tipis tepat di bawah baris atas.
- Segmen terisi hitam pendek di kiri (sekitar dua per lima lebar) di atas track abu-abu sangat muda.

### 7.4 Heading
- Rata kiri, di bawah progress bar, dengan jarak atas yang lapang.
- Heading verbatim, bold hitam, besar, dua baris:
  - "What is your"
  - "employment status?"

### 7.5 Subtext
- Rata kiri, tepat di bawah heading.
- Subtext verbatim, abu-abu, lebih kecil, dua baris:
  - "We ask this to help us understand your"
  - "financial situation."

### 7.6 Daftar pilihan status pekerjaan
- Enam baris persegi panjang membulat abu-abu muda pucat, tinggi sama, margin samping lebar, bertumpuk dengan celah kecil.
- Setiap baris: label hitam di kiri dan lingkaran radio outline (kosong) di kanan.
- TIDAK ADA baris yang terpilih (semua lingkaran kosong).
- Urutan dari atas:
  1. "Full-Time" (baris atas, di tampilan awal sebagian tertutup header Mobbin tapi terbaca setelah scroll)
  2. "Part-Time"
  3. "Self-Employed"
  4. "Student"
  5. "Unemployed"
  6. "Retired"

### 7.7 Catatan keamanan
- Teks abu-abu kecil dengan ikon gembok kecil di kiri, dua baris, verbatim:
  - "We use bank-level security and 256-bit encryption to help keep your information safe."
- Terletak di atas tombol "Continue".

### 7.8 Tombol "Continue"
- Tombol pill full-width dengan margin samping, bentuk pill tinggi, hijau terang / vivid, teks putih bold terpusat, verbatim: "Continue".
- Di tampilan awal, pill "See similar" milik Mobbin menutupi bagian tengah tombol; setelah scroll halaman Mobbin, tombol terlihat jelas sebagai "Continue" pada tombol hijau terang. Pill "See similar" adalah UI Mobbin — TIDAK direplika.
- Di bawah tombol: home indicator hitam, bar pendek terpusat.
- TIDAK ADA tab bar bawah di layar ini.

## 8. KOMPONEN & INTERAKSI

- Tombol tutup "×" kiri atas — tampak bisa diketuk; tujuannya BELUM TERAMATI.
- Enam baris radio (single-select) — tampak bisa diketuk untuk memilih satu status; tidak ada yang dipilih saat observasi (tidak ada yang diketuk, tidak ada form yang diisi).
- Tombol "Continue" — tampak bisa diketuk; langkah berikutnya BELUM TERAMATI.
- Progress bar — menunjukkan langkah 2 dari 5; perubahan saat pindah langkah BELUM TERAMATI.
- Catatan keamanan dengan ikon gembok — teks statis; bukan kontrol interaktif.
- Tidak ada field teks, toggle, atau checkbox yang terlihat di layar ini.
- Tidak ada interaksi yang diuji saat observasi (tidak ada yang dipilih atau diketuk, tidak ada form yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Pemilihan baris status pekerjaan (radio terisi) | Ketuk — baris pilihan | BELUM TERAMATI | tidak tercatat |
| 2 | Perubahan pilihan single-select antar baris | Ketuk — baris pilihan lain | BELUM TERAMATI | tidak tercatat |
| 3 | Umpan balik ketuk tombol tutup "×" | Ketuk — "×" kiri atas | BELUM TERAMATI | tidak tercatat |
| 4 | Umpan balik ketuk tombol "Continue" | Ketuk — tombol hijau bawah | BELUM TERAMATI | tidak tercatat |
| 5 | Perubahan progress bar saat pindah langkah | Pindah langkah — progress bar atas | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Langkah account setup 2 dari 5 terbuka: heading "What is your / employment status?" dengan enam pilihan yang belum ada yang terpilih.
2. Pengguna memilih satu status pekerjaan (tidak ada yang dipilih saat observasi).
3. Ketuk tombol "Continue": langkah berikutnya BELUM TERAMATI.
4. Ketuk "×" kiri atas: tujuan BELUM TERAMATI.
5. Progress bar menunjukkan langkah 2 dari 5; langkah 1, 3, 4, 5 tidak dibuka — BELUM TERAMATI.

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada baris pilihan yang terpilih — semua lingkaran radio kosong.
- Tidak ada tab bar bawah di layar ini.
- Tidak ada field teks, toggle, atau checkbox di layar ini.
- Tidak ada langkah account setup lain (langkah 1, 3, 4, 5) — tidak dibuka.
- Tidak ada pill "See similar" milik Mobbin di dalam replika (itu UI Mobbin, bukan layar aplikasi).
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).

## 12. YANG BELUM PASTI

- Perilaku saat memilih baris status pekerjaan (radio terisi, state terpilih): BELUM TERAMATI — tidak ada yang dipilih saat observasi.
- Tujuan tombol tutup "×": BELUM TERAMATI.
- Langkah berikutnya setelah "Continue" dan isi langkah 1, 3, 4, 5: BELUM TERAMATI.
- Perubahan progress bar saat pindah langkah: BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.
