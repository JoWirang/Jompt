# Spesifikasi Replika 1:1 — GridRunner One (iOS Checkout)

- **URL Mobbin:** https://gridrunnerone.example
- **JENIS:** Layar aplikasi iOS — checkout, langkah 1 "Contact details" (satu layar; capture berakhir di baris checkbox SMS)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-06-mobbin (laporan-inspeksi-batch-06.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: GridRunner One
- URL Mobbin: https://gridrunnerone.example
- Jenis: layar aplikasi iOS — checkout, langkah 1 "Contact details"
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "GridRunner One iOS Checkout Screen"
- Mobbin tags: Checkout, Progress, Accordion, Text Field, Booking & Reserving. Alt text: "Accordion & Text Field UI elements".

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Langkah checkout lain (langkah 2 "Activity", langkah 3 "Payment"): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Isi accordion "Price breakdown (USD)" saat dibuka: tidak terlihat di capture (accordion tertutup) — BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar seluruh layar: putih, kecuali dua band hijau mint pucat (lihat di bawah).
- Band "Price breakdown (USD)" di bawah header: hijau mint pucat, full-width.
- Kotak info di bawah field email: hijau mint pucat yang sama, sudut membulat.
- Field email: fill abu-abu muda (terlihat terkunci / disabled), berbeda dari field putih lainnya.
- Field First name, Last name, dan Phone number: putih, dengan border tipis abu-abu muda membulat.
- Teks: hitam; label langkah yang tidak aktif dan teks langkah 2–3: abu-abu.
- Step indicator: langkah 1 lingkaran hitam solid dengan angka putih; langkah 2–3 lingkaran outline abu-abu dengan angka abu-abu; garis/chevron pemisah abu-abu.
- Checkbox SMS: kotak outline (terlihat belum tercentang, sejauh yang bisa dilihat).
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Heading "Contact details": bold dan besar.
- Label field ("First name", "Last name", "Email", "Phone number"): kecil, regular, hitam.
- Nilai field: hitam, regular.
- Paragraf penjelasan di bawah heading: lebih kecil, regular, hitam, dua baris.
- Label langkah (step indicator): kecil; langkah saat ini ("Contact") bold hitam, langkah lain abu-abu regular.
- Teks "$25.66" di band price breakdown: bold.
- Teks kotak info email: kecil, hitam.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar.
- Header satu baris: chevron kembali kiri, judul terpusat.
- Band "Price breakdown (USD)" full-width tepat di bawah header.
- Step indicator tiga langkah rata kiri di bawah band.
- Heading besar rata kiri, lalu paragraf penjelasan rata kiri.
- Form vertikal: label di atas tiap field, field lebar penuh bertumpuk.
- Baris telepon terbagi dua: country selector (sekitar sepertiga lebar) dan field telepon (sekitar dua pertiga).
- Baris checkbox SMS di tepi bawah — TERPOTONG di tengah baris oleh tepi bawah capture.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status)
2. Header — chevron kembali + "Checkout | GridRunner One"
3. Band accordion — "Price breakdown (USD)" + "$25.66" (tertutup)
4. Step indicator — "1 Contact" — "2 Activity" — "3 Payment"
5. Heading — "Contact details"
6. Paragraf penjelasan — "We'll use this information to send you confirmation and updates about your booking"
7. Field — "First name" ("Alex")
8. Field — "Last name" ("Smith")
9. Field — "Email" ("hello@gridrunnerone.example", fill abu-abu)
10. Kotak info — "Your booking confirmation will be sent to hello@gridrunnerone.example"
11. Baris telepon — "Phone number": "(+1) United" + "(650) 213-7390"
12. Baris checkbox SMS — "Get SMS/RCS messages from GridRunner One with special offers" (TERPOTONG di tepi bawah)

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Header
- Satu baris di bawah status bar.
- Kiri: chevron kembali "<".
- Tengah (satu baris yang sama): judul "Checkout | GridRunner One" dalam teks hitam bold, terpusat.
- Tidak ada ikon lain di header (tidak ada ikon hati / favorit).

### 7.3 Band accordion "Price breakdown (USD)"
- Tepat di bawah header, full-width, latar hijau mint pucat.
- Kiri: ikon receipt / tag kecil, lalu teks "Price breakdown (USD)" dengan chevron bawah.
- Kanan (satu baris yang sama): "$25.66" dalam teks bold.
- Ini accordion yang TERTUTUP; isi rinciannya tidak terlihat — BELUM TERAMATI.

### 7.4 Step indicator
- Rata kiri, di bawah band accordion.
- Tiga langkah berurutan, dipisah chevron kecil ">" abu-abu:
  - Langkah 1: lingkaran hitam solid dengan angka putih "1" dan kata "Contact" bold hitam (langkah saat ini).
  - Langkah 2: lingkaran outline abu-abu dengan angka abu-abu "2" dan kata abu-abu "Activity".
  - Langkah 3: lingkaran outline abu-abu dengan angka abu-abu "3" dan kata abu-abu "Payment".

### 7.5 Heading dan paragraf penjelasan
- Rata kiri, di bawah step indicator.
- Heading verbatim, bold hitam, besar: "Contact details".
- Paragraf verbatim, lebih kecil, regular, hitam, rata kiri, dua baris: "We'll use this information to send you confirmation and updates about your booking" (tidak ada titik di akhir, sebagaimana tampil).

### 7.6 Field "First name"
- Label verbatim di atas field: "First name".
- Field putih dengan border tipis abu-abu muda membulat.
- Nilai verbatim di dalam field: "Alex".

### 7.7 Field "Last name"
- Label verbatim di atas field: "Last name".
- Field putih dengan border tipis abu-abu muda membulat (gaya sama seperti field First name).
- Nilai verbatim di dalam field: "Smith".

### 7.8 Field "Email"
- Label verbatim di atas field: "Email", dengan ikon info "i" kecil dalam lingkaran setelah label.
- Field ber-fill abu-abu muda (terlihat terkunci / disabled), berbeda dari field nama yang putih.
- Nilai verbatim di dalam field: "hello@gridrunnerone.example".

### 7.9 Kotak info email
- Tepat di bawah field email: kotak sudut membulat berlatar hijau mint pucat.
- Dua baris teks verbatim, kecil, hitam:
  - "Your booking confirmation will be sent to"
  - "hello@gridrunnerone.example"

### 7.10 Baris telepon
- Label verbatim di atas baris: "Phone number", dengan ikon info "i" kecil dalam lingkaran setelah label.
- Satu baris yang terbagi dua field berdampingan:
  - Kiri (lebih sempit, sekitar sepertiga lebar): country selector "(+1) United" dengan chevron bawah.
  - Kanan (lebih lebar, sekitar dua pertiga): field telepon berisi "(650) 213-7390".

### 7.11 Baris checkbox SMS (TERPOTONG)
- Di tepi paling bawah capture: kotak checkbox outline di kiri dan baris teks di sampingnya.
- Teks verbatim (hanya setengah atas yang terlihat): "Get SMS/RCS messages from GridRunner One with special offers".
- Checkbox tampak belum tercentang, sejauh yang bisa dilihat.
- Baris ini TERPOTONG di tengah kalimat oleh tepi bawah gambar ponsel — hanya setengah atas checkbox dan teks yang terlihat.
- TIDAK ADA tombol (misalnya tombol continue) di bawah baris ini yang terlihat di capture — replika BERAKHIR di baris ini; jangan tambah tombol atau teks tambahan.

## 8. KOMPONEN & INTERAKSI

- Chevron kembali, kiri atas — tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.
- Accordion "Price breakdown (USD)" — tertutup; isi rincian saat dibuka tidak terlihat — BELUM TERAMATI.
- Step indicator (Contact / Activity / Payment) — langkah 1 saat ini; langkah 2–3 tidak dibuka — BELUM TERAMATI.
- Empat input: First name, Last name, Email (fill abu-abu, terlihat terkunci), dan Phone number dengan dropdown kode negara "(+1) United".
- Ikon info "i" setelah "Email" dan "Phone number" — tampak bisa diketuk; isinya tidak terlihat — BELUM TERAMATI.
- Checkbox opt-in SMS/RCS di bawah — tampak belum tercentang, sejauh yang bisa dilihat; terpotong di tepi bawah.
- Tidak ada tombol submit / continue yang terlihat di capture ini.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada field yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Accordion "Price breakdown (USD)" membuka / menutup | Ketuk — band hijau mint di bawah header | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk chevron kembali | Ketuk — header kiri | BELUM TERAMATI | tidak tercatat |
| 3 | Perubahan step indicator (Contact → Activity → Payment) | Pindah langkah — step indicator | BELUM TERAMATI | tidak tercatat |
| 4 | Umpan balik ketuk ikon info "i" (Email / Phone number) | Ketuk — ikon info | BELUM TERAMATI | tidak tercatat |
| 5 | Perubahan state checkbox SMS | Ketuk — checkbox tepi bawah | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Checkout terbuka pada langkah 1 "Contact" (step indicator: langkah 1 hitam solid, langkah 2–3 abu-abu).
2. Pengguna mengisi First name, Last name, Email, dan Phone number — nilai demo sudah terisi di capture ("Alex", "Smith", "hello@gridrunnerone.example", "(650) 213-7390").
3. Ketuk accordion "Price breakdown (USD)": isi rincian BELUM TERAMATI (tidak dibuka).
4. Ketuk langkah 2 "Activity" / langkah 3 "Payment": BELUM TERAMATI (tidak dibuka).
5. Scroll ke bawah melewati baris checkbox SMS: BELUM TERAMATI — capture berakhir di baris itu; tidak ada tombol di bawahnya yang terlihat.

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada tombol submit / continue yang terlihat di capture ini (capture berakhir di baris checkbox SMS).
- Tidak ada band info produk, judul tur, tanggal, jumlah peserta, atau teks "Full details" — tidak ada di laporan inspeksi.
- Tidak ada teks "Use this number for text messages (SMS/RCS)." — tidak ada di laporan inspeksi.
- Tidak ada ikon hati / favorit di header.
- Tidak ada isi rincian accordion "Price breakdown (USD)" (accordion tertutup).
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).

## 12. YANG BELUM PASTI

- Isi rincian accordion "Price breakdown (USD)" saat dibuka: BELUM TERAMATI.
- Tujuan chevron kembali, ikon info "i", dan country selector "(+1) United": BELUM TERAMATI.
- Isi langkah 2 "Activity" dan langkah 3 "Payment": BELUM TERAMATI.
- Apa yang ada di bawah baris checkbox SMS (termasuk ada tidaknya tombol continue): BELUM TERAMATI — capture terpotong di situ.
- State checkbox SMS (tercentang atau tidak): hanya tampak belum tercentang sejauh yang bisa dilihat — BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.
- Posisi persis potongan baris checkbox di tepi bawah frame: diperkirakan dari capture (lihat laporan beda).
