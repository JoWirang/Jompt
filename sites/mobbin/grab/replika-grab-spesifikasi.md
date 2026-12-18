# Spesifikasi Replika 1:1 — PulsePlay West (iOS Homepage)

- **URL Mobbin:** https://pulseplaywest.example (browser menormalisasi alamat ke https://pulseplaywest.example — parameter query hilang dari address bar saat load; layar yang sama ditampilkan — URL daftar dipakai sebagai URL utama)
- **JENIS:** Layar aplikasi iOS — Homepage
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-08-mobbin (laporan-inspeksi-batch-08.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: PulsePlay West
- URL Mobbin: https://pulseplaywest.example
- Jenis: layar aplikasi iOS — Homepage
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "PulsePlay West iOS PulsePlay West Homepage"
- Mobbin subtitle: "Homepage with a search bar and icons for various services like shopping and transport."
- Mobbin tags: "Wallet & Balance", "Home", "Card", "Tab Bar", "Status Dot", "Search Bar", "Carousel", "Banner", "Booking & Reserving", "Creating Account", "Onboarding", "Reviewing & Rating", "Scheduling", "Searching & Finding".

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Halaman layanan di balik shortcut grid (Transport, Hotel, Express, Mart, Food, Restaurants, More): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Halaman di balik link "Apply now" dan kartu promo UOB: tidak dibuka saat observasi — BELUM TERAMATI.
- Tab lain (Activity, Finance, Messages, Account): tidak dibuka saat observasi — BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Area header: hijau pucat / gradien hijau pucat ke putih; sisa layar putih.
- Field pencarian: putih dengan border / bayangan tipis dan sudut membulat, di atas header hijau pucat.
- Ikon layanan: kecil, berwarna, flat (hijau, oranye-merah, ungu gelap).
- Heading: hitam bold; teks sekunder: abu-abu, lebih kecil.
- Gambar promo UOB: foto full-width (langit dan laut biru, orang di atas pelampung unicorn pelangi terang); logo "UOB" merah (batang vertikal) + teks "UOB" biru gelap di kanan atas gambar.
- Tab bar: putih dengan ikon dan label abu-abu; hanya "Home" yang hijau (aktif).
- Tab "Finance": titik status merah kecil di kanan atas ikonnya.
- Home indicator: hitam.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Sapaan "Good evening": regular, hitam.
- Nama "Ming Ling": bold, lebih besar, hitam.
- Placeholder pencarian "Search for services, food, or places": abu-abu.
- Label shortcut layanan: kecil, hitam.
- Heading "For you": bold, hitam.
- Sub "Check out what's happening for you": abu-abu, kecil.
- Teks promo "Enjoy over 44,000 miles when you sign up": bold, hitam.
- Teks sponsor "Sponsored by UOB PRVI Miles Card": abu-abu, lebih kecil.
- Label tab bar: kecil; "Home" hijau (aktif), lainnya abu-abu.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar — WAKTUNYA TIDAK TERBACA (lihat §7.1).
- Header hijau pucat: sapaan "Good evening" lalu nama "Ming Ling", lalu field pencarian putih full-width.
- Grid shortcut layanan dua baris di bawah field pencarian (empat sel per baris).
- Divider tipis, lalu heading "For you" dengan chevron ">" di kanan dan sub abu-abu di bawahnya.
- Baris tiga item ringkasan ("Balance" / "Ride to" / "Use Points"), lalu baris link "Apply now".
- Kartu promo UOB: gambar full-width dengan logo "UOB" di kanan atas, lalu teks bold dan teks sponsor di bawah gambar.
- Tab bar bawah putih dengan lima item, lalu home indicator hitam di bawahnya.
- CATATAN URUTAN: posisi vertikal baris Balance terhadap kartu "For you" TIDAK bisa dipastikan dari dua crop yang teramati — urutan di build mengikuti urutan yang tercatat di laporan (sapaan/pencarian, grid, heading "For you", lalu baris Balance, "Apply now", gambar UOB dan caption-nya, lalu tab bar) dan dicatat sebagai teramati, bukan diasumsikan (lihat §7.8 dan laporan beda).
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar (waktu TIDAK TERBACA — tidak diklaim)
2. Header hijau pucat — sapaan "Good evening" + nama "Ming Ling"
3. Field pencarian — "Search for services, food, or places"
4. Grid layanan baris 1 — "Transport", "Hotel", "Express", "Mart"
5. Grid layanan baris 2 — "Food", "Restaurants", "More", + sel keempat (label TIDAK TERBACA)
6. Divider tipis
7. Heading — "For you" + chevron ">" + sub "Check out what's happening for you"
8. Baris ringkasan — "Balance" / "S$ 0.00", "Ride to" / "Home", "Use Points" / "4,291" (posisi vertikal terhadap kartu "For you" tidak bisa dipastikan — lihat §7.8)
9. Link — "Apply now" + panah "→"
10. Kartu promo UOB — gambar + logo "UOB" + "Enjoy over 44,000 miles when you sign up" + "Sponsored by UOB PRVI Miles Card"
11. Tab bar — "Home" (aktif, hijau) / "Activity" / "Finance" (titik merah) / "Messages" / "Account" + home indicator

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Status bar dan bagian paling atas gambar ponsel ini TIDAK TERBACA dengan jelas — TIDAK ADA jam yang diklaim untuk layar ini. Di build, area waktu status bar dibiarkan kosong (tanpa angka jam) dan dicatat di laporan beda.
- Ikon status (sinyal, Wi-Fi, baterai) di kanan: tidak dicatat secara rinci — tidak diklaim.

### 7.2 Header — sapaan dan nama
- Area header hijau pucat di atas.
- Teks sapaan verbatim: "Good evening" (dengan ikon kecil mirip matahari/bulan di kanannya — ikon kecil dan bentuk persisnya tidak dideskripsikan lebih jauh dari itu).
- Di bawahnya, baris lebih besar dan bold, verbatim: "Ming Ling" (nama pengguna sebagaimana tampil).

### 7.3 Field pencarian
- Field putih full-width dengan sudut membulat, di atas header hijau pucat, dengan border / bayangan tipis.
- Ikon kaca pembesar di kiri dalam field.
- Placeholder verbatim, teks abu-abu: "Search for services, food, or places".
- Tidak ada teks yang diketik di field ini saat observasi.

### 7.4 Grid layanan baris 1
- Empat shortcut, masing-masing ikon kecil berwarna di atas label pendek, kiri ke kanan:
  - "Transport" (ikon mobil hijau)
  - "Hotel" (ikon gedung ungu gelap)
  - "Express" (ikon paket oranye/merah)
  - "Mart" (ikon tas belanja hijau)

### 7.5 Grid layanan baris 2
- Empat sel, kiri ke kanan:
  - "Food" (ikon mangkuk / makanan oranye-merah)
  - "Restaurants" (ikon garpu/piring hijau)
  - "More" (ikon tiga titik / grid abu-abu — label berbunyi "More")
  - Sel keempat: labelnya TIDAK TERBACA dengan jelas (sel menampilkan ikon kecil; tidak ada label yang diklaim). Di build, sel keempat ditampilkan sebagai ikon placeholder tanpa label dan dicatat di laporan beda.

### 7.6 Divider dan heading "For you"
- Divider horizontal tipis di bawah grid layanan.
- Heading verbatim, bold hitam: "For you" dengan chevron ">" hitam kecil di tepi kanannya.
- Di bawahnya, baris pendek abu-abu, verbatim: "Check out what's happening for you" (teks abu-abu kecil; kata-kata persis sebagaimana dibaca dari crop yang diperbesar).

### 7.7 Kartu promo UOB
- Kartu promo di bawah heading "For you": gambar orang di atas pelampung unicorn pelangi di laut (langit dan laut biru), dengan teks script kecil di dalam gambar yang TIDAK TERBACA dengan jelas dan tidak ditranskrip.
- Logo "UOB" kecil di kanan atas gambar (batang vertikal merah + "UOB" biru gelap).
- Di bawah gambar, teks bold hitam, verbatim: "Enjoy over 44,000 miles when you sign up".
- Di bawahnya, teks abu-abu lebih kecil, verbatim: "Sponsored by UOB PRVI Miles Card".

### 7.8 Baris ringkasan dan link "Apply now"
- Baris di atas tab bar bawah, tiga item ringkasan kecil:
  - "Balance" / "S$ 0.00" (dengan ikon dompet hijau kecil di kanannya)
  - "Ride to" / "Home" (dengan ikon mobil hijau kecil di kanannya)
  - "Use Points" / "4,291" (dengan ikon mobil/poin hijau kecil di kirinya)
- Ketiga item ini berada dalam satu baris tepat di atas baris "Apply now".
- Baris link kecil, verbatim: "Apply now" dengan panah kecil menunjuk kanan "→" (tanda berupa ">" / panah kecil).
- CATATAN URUTAN: dalam gambar ponsel yang terlihat, baris "Balance / Ride to / Use Points" dan baris "Apply now" muncul di bagian bawah layar, di atas kartu promo UOB dalam tampilan yang di-scroll — urutan vertikal yang teramati adalah: sapaan dan pencarian di atas, grid layanan, heading "For you", lalu (setelah scroll halaman Mobbin) baris Balance/Ride-to/Points, "Apply now", gambar UOB dan caption-nya, lalu tab bar bawah. Posisi vertikal persis baris Balance terhadap kartu "For you" TIDAK bisa dipastikan dari dua crop yang teramati, dan dinyatakan sebagaimana teramati, bukan diasumsikan.

### 7.9 Tab bar bawah
- Bar putih di paling bawah layar, lima item dengan ikon di atas label:
  - "Home" — ikon mirip kompas hijau, AKTIF (ikon dan label hijau)
  - "Activity" — ikon struk/daftar, abu-abu
  - "Finance" — ikon lingkaran dengan tanda dolar dan titik status merah kecil di kanan atasnya, abu-abu
  - "Messages" — ikon gelembung percakapan, abu-abu
  - "Account" — ikon orang dalam lingkaran, abu-abu
- Di bawah tab bar: home indicator hitam, bar pendek terpusat.

## 8. KOMPONEN & INTERAKSI

- Field pencarian (placeholder saja — tidak ada yang diketik).
- Shortcut grid layanan — tampak bisa diketuk; halaman layanan BELUM TERAMATI.
- Heading "For you" / chevron — tampak bisa diketuk; tujuannya BELUM TERAMATI.
- Link "Apply now" — tampak bisa diketuk; halaman di baliknya BELUM TERAMATI.
- Kartu promo UOB — tampak bisa diketuk; halaman di baliknya BELUM TERAMATI.
- Item ringkasan Balance / Ride to / Use Points — tampak bisa diketuk; tujuannya BELUM TERAMATI.
- Lima item tab bar bawah — tampak bisa diketuk; tab lain tidak dibuka — BELUM TERAMATI.
- Tidak ada input teks yang diisi, dan tidak ada toggle/checkbox yang terlihat di layar ini.
- Tidak ada interaksi yang diuji saat observasi (tidak ada yang diketik atau diklik).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Umpan balik ketuk field pencarian | Ketuk — field pencarian | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk shortcut layanan (grid) | Ketuk — grid layanan | BELUM TERAMATI | tidak tercatat |
| 3 | Umpan balik ketuk heading "For you" / chevron | Ketuk — heading "For you" | BELUM TERAMATI | tidak tercatat |
| 4 | Umpan balik ketuk link "Apply now" | Ketuk — link "Apply now" | BELUM TERAMATI | tidak tercatat |
| 5 | Umpan balik ketuk item tab bar bawah | Ketuk — tab bar | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Homepage terbuka: sapaan "Good evening" / "Ming Ling", field pencarian, grid layanan, heading "For you", baris ringkasan, link "Apply now", kartu promo UOB, lalu tab bar.
2. Ketuk field pencarian: perilaku BELUM TERAMATI (tidak ada yang diketik).
3. Ketuk shortcut layanan: halaman layanan BELUM TERAMATI.
4. Ketuk heading "For you" / chevron: tujuan BELUM TERAMATI.
5. Ketuk link "Apply now" atau kartu promo UOB: halaman di baliknya BELUM TERAMATI.
6. Ketuk item tab bar: tab lain BELUM TERAMATI.
7. Gerakan carousel (tag Mobbin "Carousel" mengacu pada pola layar, bukan gerakan yang teramati di sini): BELUM TERAMATI — tidak ada gerakan carousel atau durasi yang teramati di screenshot statis.

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada jam status bar yang diklaim — status bar TIDAK TERBACA.
- Tidak ada label pada sel keempat baris 2 grid layanan — label tidak terbaca, tidak dikarang.
- Tidak ada transkrip teks script kecil di dalam gambar banner UOB — tidak terbaca, tidak ditranskrip.
- Tidak ada halaman layanan, halaman "Apply now", atau halaman promo UOB — tidak dibuka.
- Tidak ada gerakan carousel yang teramati (tag "Carousel" di Mobbin mengacu pada pola layar, bukan gerakan yang teramati).
- Tidak ada input teks yang diisi, dan tidak ada toggle/checkbox di layar ini.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).
- Tidak ada pill "See similar" milik Mobbin di dalam replika (itu UI Mobbin, bukan layar aplikasi).

## 12. YANG BELUM PASTI

- Jam status bar: BELUM TERAMATI (tidak terbaca).
- Label sel keempat baris 2 grid layanan: BELUM TERAMATI (tidak terbaca).
- Teks script kecil di dalam gambar banner UOB: BELUM TERAMATI (tidak terbaca).
- Posisi vertikal persis baris Balance terhadap kartu "For you": BELUM TERAMATI — tidak bisa dipastikan dari dua crop; dinyatakan sebagaimana teramati.
- Tujuan shortcut layanan, heading "For you", link "Apply now", kartu promo UOB, item ringkasan, dan item tab bar: BELUM TERAMATI.
- Gerakan carousel dan semua durasi / easing animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.
