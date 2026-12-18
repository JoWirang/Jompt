# Spesifikasi Replika 1:1 — PixelDrift Craft (iOS Checkout)

- **URL Mobbin:** https://pixeldriftcraft.example
- **JENIS:** Layar aplikasi iOS — checkout (satu layar)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-09-mobbin (laporan-inspeksi-batch-09.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: PixelDrift Craft
- URL Mobbin: https://pixeldriftcraft.example
- Jenis: layar aplikasi iOS — checkout
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "PixelDrift Craft iOS Checkout Screen"
- Mobbin tags: Checkout, Top Navigation Bar, Booking & Reserving, Editing & Updating, Searching & Finding, Selecting & Choosing.

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari alur checkout (misalnya layar setelah "Book Ride" diketuk, atau layar edit pickup): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Peta atas: abu-abu muda / putih gading, dengan jalan putih dan label jalan abu-abu samar.
- Lingkaran blur di tengah peta: abu-abu lembut.
- Pill "Pickup" di atas peta: putih (pill mengambang).
- Lembar bawah: putih, dengan sudut atas membulat.
- Kartu di lembar bawah: putih dengan border tipis abu-abu muda.
- Garis penghubung antar baris kartu: garis putus-putus vertikal tipis.
- Teks: hitam (teks utama) dan abu-abu (teks sekunder, label peta).
- Tombol "Book Ride · $6.21": gradien cokelat muda / emas-beige, teks gelap.
- Home indicator: hitam tipis.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Judul top bar "Dropoff": bold hitam, terpusat.
- Label peta: kecil, abu-abu samar.
- Teks "A ride can arrive in 11 min": bold hitam.
- Teks "Prepare to meet at the pickup spot": lebih kecil, abu-abu.
- Baris kartu: "Pickup" dan "1225 Harbor St" (bold); "Bayport" abu-abu di bawah alamat; jam "8:18 pm" dan "8:25 pm" di kanan.
- Teks tombol "Book Ride · $6.21": gelap, terpusat.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar.
- Top bar satu baris di bawah status bar: chevron kembali kiri, judul "Dropoff" terpusat.
- Peta menempati kira-kira 55% atas layar; pill "Pickup" mengambang di atas peta.
- Lembar bawah putih dengan sudut atas membulat, menimpa bagian bawah peta.
- Blok teks dua baris di atas kartu, lalu kartu dua baris, lalu tombol "Book Ride · $6.21" full-width sangat membulat di bawah kartu.
- Home indicator hitam tipis di paling bawah tengah.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status)
2. Top bar — chevron kembali "<" + "Dropoff"
3. Peta — label jalan "17th St", "Marigold St", "18th St", "19th St", "PORTERA HILL", "DOCKSIDE", "PIER 17" + lingkaran blur abu-abu di tengah + pill mengambang "Pickup"
4. Blok teks — "A ride can arrive in 11 min" / "Prepare to meet at the pickup spot"
5. Kartu — baris 1 "Pickup" / "8:18 pm"; baris 2 "1225 Harbor St" / "Bayport" / "8:25 pm"
6. Tombol — "Book Ride · $6.21"
7. Home indicator

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Top bar
- Satu baris di bawah status bar.
- Kiri: chevron kembali "<".
- Tengah (satu baris yang sama): judul "Dropoff" dalam teks hitam bold, terpusat.
- Tidak ada ikon lain di top bar.

### 7.3 Peta
- Menempati kira-kira 55% atas layar.
- Latar: abu-abu muda / putih gading, dengan jalan putih dan label jalan abu-abu samar.
- Label jalan verbatim yang terlihat (samar, abu-abu muda): "17th St", "Marigold St", "18th St", "19th St", "PORTERA HILL", "DOCKSIDE", "PIER 17".
- Lingkaran abu-abu blur lembut di tengah peta, di bawah pill "Pickup" — lokasi persisnya tertutup di gambar sumber, tidak terlihat.
- Peta adalah gambar, bukan peta interaktif — replika memakai blok placeholder berwarna deskriptif (lihat laporan beda).

### 7.4 Pill "Pickup"
- Pill putih mengambang di atas peta.
- Teks verbatim: "Pickup", dengan ikon pensil / edit kecil di kiri teks.
- Pill ini tampak bisa diedit (ikon pensil); layar editnya tidak dibuka — BELUM TERAMATI.

### 7.5 Blok teks di atas kartu
- Di lembar bawah putih, di atas kartu.
- Baris 1 verbatim, bold hitam: "A ride can arrive in 11 min".
- Baris 2 verbatim, lebih kecil, abu-abu: "Prepare to meet at the pickup spot".

### 7.6 Kartu
- Kartu putih sudut membulat dengan border tipis abu-abu muda, di bawah blok teks.
- Dua baris di dalam kartu, dihubungkan garis putus-putus vertikal tipis di antara ikon pin:
  - Baris 1: ikon pin outline di kiri, teks "Pickup" di kiri, jam "8:18 pm" di kanan.
  - Baris 2: ikon pin solid di kiri, teks bold "1225 Harbor St" di kiri, teks abu-abu "Bayport" di bawah alamat, jam "8:25 pm" di kanan.

### 7.7 Tombol "Book Ride · $6.21"
- Di bawah kartu, full-width dengan margin kiri/kanan, sangat membulat.
- Latar gradien cokelat muda / emas-beige, teks gelap terpusat, verbatim: "Book Ride · $6.21".
- Layar setelah tombol ini diketuk tidak dibuka — BELUM TERAMATI.

### 7.8 Home indicator
- Bar hitam tipis di paling bawah tengah, di bawah tombol.

## 8. KOMPONEN & INTERAKSI

- Chevron kembali, kiri atas — tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.
- Pill "Pickup" (dengan ikon pensil) — tampak bisa diedit; layar editnya tidak dibuka — BELUM TERAMATI.
- Tombol "Book Ride · $6.21" — tampak bisa diketuk; layar setelahnya tidak dibuka — BELUM TERAMATI.
- Peta: tidak ada interaksi peta yang diuji (tidak ada geser / zoom yang diamati).
- Tidak ada field input, toggle, atau checkbox yang terlihat.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada field yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Umpan balik ketuk tombol "Book Ride · $6.21" | Ketuk — tombol di bawah kartu | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk pill "Pickup" (edit) | Ketuk — pill di atas peta | BELUM TERAMATI | tidak tercatat |
| 3 | Umpan balik ketuk chevron kembali | Ketuk — top bar kiri | BELUM TERAMATI | tidak tercatat |
| 4 | Gerakan peta (geser / zoom / animasi lokasi) | Muat layar / interaksi — area peta | BELUM TERAMATI | tidak tercatat |
| 5 | Animasi masuk lembar bawah (slide-up) saat layar dimuat | Muat layar — lembar putih bawah | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Checkout dibuka: peta atas dengan pill "Pickup", blok teks "A ride can arrive in 11 min" / "Prepare to meet at the pickup spot", kartu dua baris (Pickup 8:18 pm; 1225 Harbor St, Bayport, 8:25 pm), tombol "Book Ride · $6.21".
2. Ketuk pill "Pickup" (edit): layar edit BELUM TERAMATI (tidak dibuka).
3. Ketuk tombol "Book Ride · $6.21": layar setelahnya BELUM TERAMATI (tidak dibuka).
4. Ketuk chevron kembali: tujuannya BELUM TERAMATI (tidak diklik).

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada field input, toggle, atau checkbox yang terlihat.
- Tidak ada detail lokasi persis di tengah peta — lokasi tertutup lingkaran blur abu-abu di gambar sumber.
- Tidak ada layar edit pickup atau layar setelah "Book Ride" diketuk — tidak dibuka saat observasi.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).

## 12. YANG BELUM PASTI

- Tujuan chevron kembali dan pill "Pickup" (edit): BELUM TERAMATI.
- Layar setelah tombol "Book Ride · $6.21" diketuk: BELUM TERAMATI.
- Lokasi persis di tengah peta (tertutup blur): BELUM TERAMATI.
- Gerakan peta atau animasi masuk lembar bawah saat layar dimuat: BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.
- Posisi persis label jalan di peta: hanya dideskripsikan (samar, abu-abu muda) — replika memakai posisi perkiraan.
