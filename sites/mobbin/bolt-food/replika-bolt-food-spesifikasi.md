# Spesifikasi Replika 1:1 — PulsePlay Press (iOS Order Status)

- **URL Mobbin:** https://pulseplaypress.example
- **JENIS:** Layar aplikasi iOS — order status (satu layar, tinggi — lebih dari satu viewport)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-09-mobbin (laporan-inspeksi-batch-09.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: PulsePlay Press
- URL Mobbin: https://pulseplaypress.example
- Jenis: layar aplikasi iOS — order status (status pesanan dengan detail pesanan, subtotal, dan tracker progres pengiriman)
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "PulsePlay Press iOS Order Status"
- Mobbin subtitle: "Order status screen with order details, subtotal, and delivery progress tracker."
- Mobbin tags: Canceling Order & Refunding, Purchasing & Ordering.

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari aplikasi PulsePlay Press (misalnya layar setelah "Cancel order" diketuk, atau layar detail pesanan): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Header atas: abu-abu sedang (band).
- Kartu-kartu: putih, sudut membulat.
- Teks: hitam (teks utama) dan abu-abu (teks sekunder).
- Timeline: langkah aktif lingkaran hijau dengan titik hijau; langkah berikut titik abu-abu pucat dengan teks abu-abu; garis penghubung vertikal tipis.
- Teks "Cancel order": hitam / gelap, dengan ikon "×" dalam lingkaran di kiri.
- Divider antar bagian: garis abu-abu muda tipis.
- Home indicator: hitam tipis.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Nama restoran di header "Kooker Balti Jaam": gelap, terpusat.
- Label "Estimated time of delivery": kecil, abu-abu, terpusat.
- Waktu "2:30 PM – 2:45 PM": sangat besar, bold hitam; "PM" huruf lebih kecil menaik setelah tiap jam.
- Teks timeline: langkah aktif gelap (dua baris); langkah berikut abu-abu.
- Nomor pesanan "Order #DJM5I": bold hitam.
- Item pesanan dan harga: hitam; add-on dan catatan lebih kecil, abu-abu, menjorok.
- "Subtotal" dan "8,10 €": hitam.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Frame lebih tinggi dari rasio ponsel biasa karena layar ini tinggi (lebih dari satu viewport) — build memakai frame lebih tinggi.
- Status bar di paling atas, di atas band header abu-abu sedang.
- Header satu baris: panah kembali kiri, nama restoran terpusat.
- Kartu putih pertama di bawah header (sudut atas membulat): estimasi waktu, timeline vertikal di kiri, "Cancel order" di bawah kartu.
- Kartu putih kedua di bawahnya: nomor pesanan, item, add-on / catatan, divider, lalu baris subtotal.
- Home indicator hitam tipis tepat di bawah baris subtotal, di bawah frame ponsel.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status, di atas header abu-abu sedang)
2. Header — panah kembali "←" + "Kooker Balti Jaam"
3. Kartu 1 — chevron / handle bawah kecil di tengah atas kartu
4. Kartu 1 — "Estimated time of delivery" / "2:30 PM – 2:45 PM"
5. Kartu 1 — timeline: "Kooker Balti Jaam is confirming your order" (aktif) → "Preparing your order" → "The courier is on their way to Kooker Balti Jaam" → "The courier is on their way to you"
6. Kartu 1 — "Cancel order"
7. Kartu 2 — "Order #DJM5I" / "1 × Mini Pancakes (25 pcs.)" / "8,10 €" / "Icing Sugar (0,10 €)" / "Lots of icing sugar, please!" / divider / "Subtotal" / "8,10 €"
8. Home indicator

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar, di atas band header abu-abu sedang.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Header
- Band abu-abu sedang di bawah status bar.
- Kiri: panah kembali "←".
- Tengah (satu baris yang sama): nama restoran "Kooker Balti Jaam" dalam teks gelap, terpusat.

### 7.3 Chevron / handle kartu
- Chevron bawah kecil di tengah atas kartu putih pertama, di bawah header.

### 7.4 Estimasi waktu pengiriman
- Di kartu putih pertama, terpusat.
- Label verbatim, kecil, abu-abu: "Estimated time of delivery".
- Waktu verbatim, sangat besar, bold hitam: "2:30 PM – 2:45 PM" — "PM" dalam huruf lebih kecil menaik setelah tiap jam.

### 7.5 Timeline
- Di kartu putih pertama, vertikal di kiri, dihubungkan garis vertikal tipis.
- Langkah pertama (aktif): lingkaran hijau dengan titik hijau, teks gelap dua baris verbatim: "Kooker Balti Jaam is confirming your order".
- Langkah berikut (titik abu-abu pucat, teks abu-abu, belum selesai), verbatim:
  - "Preparing your order"
  - "The courier is on their way to Kooker Balti Jaam"
  - "The courier is on their way to you"

### 7.6 "Cancel order"
- Di bawah kartu putih pertama, rata kiri.
- Teks verbatim: "Cancel order", dengan ikon "×" dalam lingkaran di kiri teks.
- Layar setelah "Cancel order" diketuk tidak dibuka — BELUM TERAMATI.

### 7.7 Kartu pesanan (kartu kedua)
- Kartu putih kedua di bawah kartu pertama.
- Nomor pesanan verbatim, bold hitam: "Order #DJM5I".
- Baris item: kiri "1 × Mini Pancakes (25 pcs.)", kanan "8,10 €".
- Di bawah item, menjorok, lebih kecil, abu-abu: "Icing Sugar (0,10 €)".
- Di bawah add-on itu, menjorok, lebih kecil, abu-abu: "Lots of icing sugar, please!".
- Garis divider tipis, lalu baris terakhir: kiri "Subtotal", kanan "8,10 €".
- TIDAK ADA baris delivery-fee atau total yang terlihat di capture — konten berakhir di baris "Subtotal / 8,10 €"; jangan tambah baris.

### 7.8 Home indicator
- Bar hitam tipis tepat di bawah baris subtotal, di bawah frame ponsel.

## 8. KOMPONEN & INTERAKSI

- Panah kembali "←", kiri atas — tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.
- "Cancel order" — tampak bisa diketuk; layar setelahnya (konfirmasi pembatalan / refund) tidak dibuka — BELUM TERAMATI.
- Chevron / handle di atas kartu pertama — fungsinya tidak terlihat — BELUM TERAMATI.
- Tidak ada field input, toggle, atau checkbox yang terlihat.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada field yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Perubahan langkah timeline (aktif → selesai → langkah berikut) | Perubahan status pesanan — timeline di kartu 1 | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk "Cancel order" | Ketuk — baris di bawah kartu 1 | BELUM TERAMATI | tidak tercatat |
| 3 | Umpan balik ketuk panah kembali | Ketuk — header kiri | BELUM TERAMATI | tidak tercatat |
| 4 | Animasi hitung mundur / perubahan estimasi waktu "2:30 PM – 2:45 PM" | Waktu berjalan — estimasi di kartu 1 | BELUM TERAMATI | tidak tercatat |
| 5 | Gerakan kartu / sheet saat layar dimuat atau digeser | Muat / geser layar — kartu putih | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Status pesanan dibuka: header "Kooker Balti Jaam", estimasi "2:30 PM – 2:45 PM", timeline dengan langkah aktif "Kooker Balti Jaam is confirming your order", "Cancel order", kartu pesanan "Order #DJM5I" sampai baris "Subtotal / 8,10 €".
2. Ketuk "Cancel order": layar setelahnya BELUM TERAMATI (tidak dibuka).
3. Ketuk panah kembali: tujuannya BELUM TERAMATI (tidak diklik).
4. Scroll ke bawah melewati baris subtotal: tidak ada konten tambahan yang terlihat di capture — konten berakhir di situ.

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait, tinggi). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada baris delivery-fee atau total — konten berakhir di baris "Subtotal / 8,10 €".
- Tidak ada field input, toggle, atau checkbox yang terlihat.
- Tidak ada layar setelah "Cancel order" diketuk — tidak dibuka saat observasi.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).

## 12. YANG BELUM PASTI

- Layar setelah "Cancel order" diketuk (konfirmasi pembatalan / refund): BELUM TERAMATI.
- Tujuan panah kembali dan fungsi chevron / handle di atas kartu pertama: BELUM TERAMATI.
- Perubahan langkah timeline dan estimasi waktu seiring waktu berjalan: BELUM TERAMATI.
- Apa yang ada di bawah baris subtotal (jika ada): tidak terlihat di capture — konten berakhir di situ.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.
