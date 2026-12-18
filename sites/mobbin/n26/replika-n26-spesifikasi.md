# Spesifikasi Replika 1:1 — OrbitQuest House (iOS Acknowledgement & Success)

- **URL Mobbin:** https://orbitquesthouse.example
- **JENIS:** Layar aplikasi iOS — acknowledgement & success (satu layar, tinggi — halaman digulir untuk membaca bottom navigation)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-09-mobbin (laporan-inspeksi-batch-09.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: OrbitQuest House
- URL Mobbin: https://orbitquesthouse.example
- Jenis: layar aplikasi iOS — acknowledgement & success (dana investasi "Mindful")
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "OrbitQuest House iOS Acknowledgement & Success Screen"
- Mobbin tags: Acknowledgement & Success, Toast, Selecting & Choosing, Setting Up.

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari aplikasi OrbitQuest House (misalnya layar setelah "Choose this fund" diketuk, atau tab bottom navigation lain): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar seluruh layar: putih.
- Toast banner: kartu putih dengan bayangan lembut.
- Ilustrasi hero: lanskap hijau bergaya — bukit / ladang hijau gelap bergulung di bawah langit hijau pucat.
- Judul "Mindful": hitam, bold.
- Subjudul "Ready-made fund": abu-abu.
- Paragraf: abu-abu / gelap, kecil.
- Kartu estimasi: border tipis abu-abu muda, sudut membulat.
- Pill "2.1%": hijau mint pucat.
- Kolom angka: "Unfavorable" emas / cokelat muda; "Average" teal gelap (bold, lebih besar); "Favorable" teal.
- Bar tersegmentasi di bawah angka: emas, teal gelap, dan teal (urutan sama kiri-ke-kanan).
- Disclaimer: abu-abu kecil.
- Tombol "Choose this fund": teal / hijau gelap, teks putih.
- Bottom navigation: bar putih; tab aktif "Investments" teal; label lain hitam / abu-abu.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Toast: "Congrats, you're all set!" bold hitam; baris kedua lebih kecil, gelap.
- Judul "Mindful": bold hitam, besar.
- Subjudul "Ready-made fund": kecil, abu-abu.
- Paragraf: kecil, abu-abu / gelap.
- Header kartu "Estimated returns": bold hitam; "2.1%" di dalam pill hijau mint pucat.
- Angka kolom: "Average" / "€11,100.00" teal gelap, bold dan lebih besar dari dua kolom lain.
- Disclaimer: kecil, abu-abu.
- Teks tombol "Choose this fund": putih, terpusat.
- Label bottom navigation: kecil; tab aktif teal.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Frame lebih tinggi dari rasio ponsel biasa karena layar ini tinggi (halaman digulir untuk membaca bottom navigation) — build memakai frame lebih tinggi.
- Status bar di paling atas layar.
- Toast banner putih menimpa bagian atas gambar hero.
- Ilustrasi hero hijau di bawah toast.
- Judul "Mindful", subjudul, dan paragraf rata kiri, margin kiri sejajar dengan kartu di bawahnya.
- Kartu "Estimated returns" dengan tiga kolom angka dan bar tersegmentasi di bawahnya.
- Disclaimer kecil di bawah kartu.
- Tombol "Choose this fund" full-width sangat membulat.
- Bottom navigation putih 5 item di paling bawah.
- Tidak ada home-indicator bar yang jelas terlihat di capture ini.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status)
2. Toast banner — "Congrats, you're all set!" / "Your portfolio is ready. Invest in hundreds of stocks and ETFs from as little as €1."
3. Ilustrasi hero — lanskap hijau (bukit hijau gelap di bawah langit hijau pucat)
4. Judul — "Mindful"
5. Subjudul — "Ready-made fund"
6. Paragraf — "This could be a good choice if you're not looking to take a lot of risk, and happy with less potential returns. It's great for those looking to invest towards a mid-term goal, such as saving up for an important purchase."
7. Kartu "Estimated returns" — "2.1%" / "If you invest 10.000€ now, in 5 years your returns would be up to:" / kolom "Unfavorable" €9,810.00 / "Average" €11,100.00 / "Favorable" €12,740.00 / bar tersegmentasi
8. Disclaimer — "These returns are before fees, based on moderate market conditions over a 5 year period and aren't a reliable indicator of future performance. You can calculate the net returns by deducting the OrbitQuest House platform" (TERPOTONG di titik itu)
9. Tombol — "Choose this fund"
10. Bottom navigation — "Home" / "Finances" / "Investments" (aktif) / "Benefits" / "Cards"

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "9:41".
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai.
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Toast banner
- Kartu putih membulat dengan bayangan lembut, menimpa bagian atas gambar hero.
- Baris 1 verbatim, bold hitam: "Congrats, you're all set!"
- Baris 2 verbatim, lebih kecil, gelap: "Your portfolio is ready. Invest in hundreds of stocks and ETFs from as little as €1."
- Toast adalah banner statis di screenshot ini; apakah toast ini hilang sendiri (auto-dismiss) tidak bisa diamati — BELUM TERAMATI.

### 7.3 Ilustrasi hero
- Di bawah toast: lanskap hijau bergaya — bukit / ladang hijau gelap bergulung di bawah langit hijau pucat.
- Ilustrasi adalah gambar, bukan teks — replika memakai blok placeholder berwarna deskriptif (lihat laporan beda).

### 7.4 Judul "Mindful"
- Di bawah ilustrasi hero, rata kiri.
- Teks verbatim, bold hitam, besar: "Mindful".

### 7.5 Subjudul "Ready-made fund"
- Di bawah judul, rata kiri.
- Teks verbatim, kecil, abu-abu: "Ready-made fund".

### 7.6 Paragraf
- Di bawah subjudul, rata kiri.
- Teks verbatim, kecil, abu-abu / gelap: "This could be a good choice if you're not looking to take a lot of risk, and happy with less potential returns. It's great for those looking to invest towards a mid-term goal, such as saving up for an important purchase."

### 7.7 Kartu "Estimated returns"
- Kartu dengan border tipis abu-abu muda dan sudut membulat.
- Header kartu: kiri teks bold hitam verbatim "Estimated returns"; kanan "2.1%" di dalam pill hijau mint pucat.
- Di bawah header, teks kecil abu-abu verbatim: "If you invest 10.000€ now, in 5 years your returns would be up to:"
- Tiga kolom berdampingan, verbatim:
  - "Unfavorable" / "€9,810.00" (emas / cokelat muda)
  - "Average" / "€11,100.00" (teal gelap, bold dan lebih besar)
  - "Favorable" / "€12,740.00" (teal)
- Di bawah tiga angka: satu bar tersegmentasi horizontal berwarna emas, teal gelap, dan teal, dalam urutan kiri-ke-kanan yang sama seperti kolom.

### 7.8 Disclaimer (TERPOTONG)
- Di bawah kartu, teks kecil abu-abu, verbatim sampai titik potong: "These returns are before fees, based on moderate market conditions over a 5 year period and aren't a reliable indicator of future performance. You can calculate the net returns by deducting the OrbitQuest House platform"
- Kalimat ini TERPOTONG di titik itu dalam capture, tersembunyi di balik tombol di bawahnya; lanjutannya TIDAK terlihat — jangan dilengkapi.

### 7.9 Tombol "Choose this fund"
- Di bawah disclaimer, full-width sangat membulat dengan margin kiri/kanan.
- Latar teal / hijau gelap, teks putih terpusat, verbatim: "Choose this fund".
- Layar setelah tombol ini diketuk tidak dibuka — BELUM TERAMATI.

### 7.10 Bottom navigation
- Bar putih di paling bawah, lima item berdampingan, masing-masing ikon kecil di atas label:
  - "Home" — ikon list / tumpukan
  - "Finances" — ikon grafik batang
  - "Investments" — ikon grafik, teal (tab aktif)
  - "Benefits" — ikon kartu bertumpuk
  - "Cards" — ikon kartu
- Label yang tidak aktif hitam / abu-abu.
- Tidak ada home-indicator bar yang jelas terlihat di capture ini.

## 8. KOMPONEN & INTERAKSI

- Tombol "Choose this fund" — tampak bisa diketuk; layar setelahnya tidak dibuka — BELUM TERAMATI.
- Lima tab bottom navigation ("Home", "Finances", "Investments", "Benefits", "Cards") — tampak bisa diketuk; tab lain tidak dibuka — BELUM TERAMATI.
- Toast banner — banner statis di screenshot; apakah auto-dismiss tidak bisa diamati — BELUM TERAMATI.
- Tidak ada field input, toggle, atau checkbox yang terlihat.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Toast "Congrats, you're all set!" muncul / hilang sendiri (auto-dismiss) | Muat layar — toast di atas hero | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk tombol "Choose this fund" | Ketuk — tombol teal di bawah disclaimer | BELUM TERAMATI | tidak tercatat |
| 3 | Perpindahan tab bottom navigation | Ketuk — tab bar bawah | BELUM TERAMATI | tidak tercatat |
| 4 | Animasi masuk kartu "Estimated returns" / bar tersegmentasi saat layar dimuat | Muat layar — kartu estimasi | BELUM TERAMATI | tidak tercatat |
| 5 | Animasi muncul / fade-in judul "Mindful" dan paragraf saat layar dimuat | Muat layar — area konten | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Layar acknowledgement dibuka: toast "Congrats, you're all set!", ilustrasi hero hijau, judul "Mindful", subjudul "Ready-made fund", paragraf, kartu "Estimated returns" (2.1%, tiga kolom angka, bar tersegmentasi), disclaimer (terpotong), tombol "Choose this fund", bottom navigation (tab "Investments" aktif).
2. Ketuk tombol "Choose this fund": layar setelahnya BELUM TERAMATI (tidak dibuka).
3. Ketuk tab bottom navigation lain: isinya BELUM TERAMATI (tidak dibuka).
4. Perilaku toast (apakah hilang sendiri): BELUM TERAMATI.

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait, tinggi). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada home-indicator bar yang jelas terlihat di capture ini.
- Tidak ada field input, toggle, atau checkbox yang terlihat.
- Tidak ada kelanjutan kalimat disclaimer — terpotong di "…deducting the OrbitQuest House platform", tersembunyi di balik tombol.
- Tidak ada layar setelah "Choose this fund" diketuk atau isi tab bottom navigation lain — tidak dibuka saat observasi.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).

## 12. YANG BELUM PASTI

- Kelanjutan kalimat disclaimer setelah "…deducting the OrbitQuest House platform": BELUM TERAMATI (terpotong di capture).
- Apakah toast "Congrats, you're all set!" hilang sendiri (auto-dismiss): BELUM TERAMATI.
- Layar setelah tombol "Choose this fund" diketuk: BELUM TERAMATI.
- Isi tab bottom navigation lain ("Home", "Finances", "Benefits", "Cards"): BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.
- Bentuk persis ilustrasi hero hijau: hanya dideskripsikan (bukit hijau gelap di bawah langit hijau pucat) — replika memakai blok placeholder.
