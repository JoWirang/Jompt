# Spesifikasi Replika 1:1 — SynthDrive One (iOS Empty State)

- **URL Mobbin:** https://synthdriveone.example
- **JENIS:** Layar aplikasi iOS — empty state (satu layar)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-10-mobbin (laporan-inspeksi-batch-10.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: SynthDrive One
- URL Mobbin: https://synthdriveone.example
- Jenis: layar aplikasi iOS — empty state
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "SynthDrive One iOS Empty State Screen"

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari aplikasi SynthDrive One (misalnya hasil pencarian setelah query lain, atau layar setelah tombol "LIST YOUR ITEM" diketuk): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar seluruh layar aplikasi: sangat gelap, hampir hitam; teks putih.
- Search field: outline ungu-biru tipis, interior gelap; teks pencarian putih.
- "Cancel": putih, bergaris bawah.
- Segmen "ALL": kotak putih terisi, teks gelap.
- Segmen "SHOES" dan "APPAREL": teks abu-abu redup di atas latar gelap.
- "No Results Found": putih.
- "Try searching by:" / "Brand, Item Name, SKU" / "or": putih / abu-abu terang.
- Tombol "LIST YOUR ITEM": kecil, outline, teks ungu-biru.
- Tab bar bawah: gelap, dipisah dari konten oleh garis divider tipis; ikon dan label terang.
- Ikon tab tengah: lebih besar, terang, seperti asterisk / bintang.
- Home indicator: bar terang pendek di paling bawah tengah.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Teks pencarian dan body: regular, sans-serif.
- "No Results Found": sedikit lebih besar, medium-weight.
- "LIST YOUR ITEM", "ALL", "SHOES", "APPAREL", dan label tab bar: kecil, huruf besar semua, spasi huruf lebar, sans-serif.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar.
- Di bawah status bar: search field dengan "Cancel" di kanannya.
- Di bawah pencarian: tiga segmen "ALL" / "SHOES" / "APPAREL".
- Pesan empty-state terpusat di bagian atas-tengah layar, dengan area gelap kosong yang luas di bawahnya.
- Tombol "LIST YOUR ITEM" kecil di bawah pesan empty-state.
- Tab bar bawah gelap dengan lima item; ikon kecil di atas tiap label; tab tengah hanya ikon (tanpa label yang terbaca).
- Home indicator: bar terang pendek di paling bawah tengah.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status)
2. Search field — "asics novablast 5 gravel" (ikon kaca pembesar kiri, ikon kamera kanan) + "Cancel" (garis bawah, di kanan field)
3. Segmen — "ALL" / "SHOES" / "APPAREL"
4. Pesan empty-state — "No Results Found"
5. "Try searching by:"
6. "Brand, Item Name, SKU"
7. "or"
8. Tombol — "LIST YOUR ITEM"
9. Tab bar bawah — "HOME" / "SEARCH" / [tab tengah — ikon saja, tanpa label yang terbaca] / "ORDERS" / "ACCOUNT"

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Search field + "Cancel"
- Di bawah status bar, di bagian atas layar.
- Field pencarian berisi teks verbatim "asics novablast 5 gravel", dengan ikon kaca pembesar di kiri dan ikon kamera di kanan di dalam field.
- Tepat di kanan field: "Cancel" (garis bawah).
- Field tidak diisi dan tidak diklik saat observasi.

### 7.3 Segmen "ALL" / "SHOES" / "APPAREL"
- Di bawah search field.
- "ALL": kotak putih terisi dengan teks gelap (segmen aktif).
- "SHOES" dan "APPAREL": teks abu-abu redup di atas latar gelap.
- Tidak ada segmen lain yang terlihat.

### 7.4 Pesan empty-state
- Terpusat di bagian atas-tengah layar.
- Teks verbatim, sedikit lebih besar, medium-weight: "No Results Found".
- Di bawahnya: "Try searching by:" lalu "Brand, Item Name, SKU" lalu "or".
- Di bawah pesan ada area gelap kosong yang luas — tidak ada hasil, gambar, atau elemen lain di area itu.

### 7.5 Tombol "LIST YOUR ITEM"
- Di bawah kata "or".
- Tombol kecil, outline, teks ungu-biru, verbatim: "LIST YOUR ITEM".
- Tujuannya tidak terlihat — BELUM TERAMATI (tidak diklik).

### 7.6 Tab bar bawah
- Di paling bawah layar, gelap, dipisah dari konten oleh garis divider tipis.
- Lima item, kiri ke kanan: "HOME" / "SEARCH" / [tab tengah — ikon saja] / "ORDERS" / "ACCOUNT".
- Ikon kecil di atas tiap label; ikon tab tengah lebih besar, terang, seperti asterisk / bintang.
- Label tab tengah TIDAK ADA yang terbaca di capture — jangan beri label karangan (BELUM TERAMATI).
- Home indicator: bar terang pendek di paling bawah tengah, di bawah tab bar.

## 8. KOMPONEN & INTERAKSI

- Search field (dengan ikon kamera) — tampak bisa diketuk / diisi; tidak diuji — BELUM TERAMATI.
- "Cancel" — tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.
- Tiga segmen "ALL" / "SHOES" / "APPAREL" — tampak bisa diketuk; tidak diuji — BELUM TERAMATI.
- Tombol "LIST YOUR ITEM" — tampak bisa diketuk; layar setelahnya tidak dibuka — BELUM TERAMATI.
- Lima item tab bar bawah — tampak bisa diketuk; tidak diuji — BELUM TERAMATI.
- Tidak ada field input lain, toggle, atau checkbox yang terlihat.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada field yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Umpan balik ketuk field pencarian "asics novablast 5 gravel" | Ketuk — field pencarian di atas | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk "Cancel" | Ketuk — kanan field pencarian | BELUM TERAMATI | tidak tercatat |
| 3 | Umpan balik ketuk segmen "ALL" / "SHOES" / "APPAREL" | Ketuk — baris segmen di bawah pencarian | BELUM TERAMATI | tidak tercatat |
| 4 | Umpan balik ketuk tombol "LIST YOUR ITEM" | Ketuk — tombol outline di tengah layar | BELUM TERAMATI | tidak tercatat |
| 5 | Umpan balik ketuk item tab bar bawah | Ketuk — tab bar bawah | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Layar empty-state dibuka: search field "asics novablast 5 gravel", "Cancel", segmen "ALL" / "SHOES" / "APPAREL", pesan "No Results Found", "Try searching by:", "Brand, Item Name, SKU", "or", tombol "LIST YOUR ITEM", tab bar bawah.
2. Ketuk segmen lain ("SHOES" / "APPAREL"): hasil yang tampil BELUM TERAMATI (tidak diketuk).
3. Ketuk tombol "LIST YOUR ITEM": layar setelahnya BELUM TERAMATI (tidak dibuka).
4. Ketuk "Cancel": tujuannya BELUM TERAMATI (tidak diklik).
5. Ketuk tab tengah (ikon asterisk / bintang): tujuannya BELUM TERAMATI (tidak diklik); label tab tengah tidak terbaca.

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada label yang terbaca untuk tab tengah di tab bar bawah — hanya ikon (asterisk / bintang), tanpa label.
- Tidak ada hasil pencarian, gambar produk, atau elemen lain di area kosong di bawah pesan empty-state.
- Tidak ada tombol, field, toggle, atau checkbox lain selain yang tercantum di §6.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).
- Tidak ada layar hasil pencarian lain atau layar setelah "LIST YOUR ITEM" diketuk — tidak dibuka saat observasi.

## 12. YANG BELUM PASTI

- Label tab tengah (jika ada): BELUM TERAMATI — tidak terbaca di capture.
- Tujuan "Cancel", segmen, tombol "LIST YOUR ITEM", dan item tab bar: BELUM TERAMATI.
- Gerakan atau animasi masuk konten saat layar dimuat: BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.
