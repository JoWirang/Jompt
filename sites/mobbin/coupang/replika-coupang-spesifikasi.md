# Spesifikasi Replika 1:1 — OrbitQuest Systems (iOS Welcome & Get Started)

- **URL Mobbin:** https://orbitquestsystems.example
- **JENIS:** Layar aplikasi iOS — Welcome / home feed untuk pengunjung yang belum login, berbahasa Korea
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-08-mobbin (laporan-inspeksi-batch-08.md)
- **Bahasa:** Bahasa Korea. Semua teks di spesifikasi ini TETAP bahasa Korea — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: OrbitQuest Systems
- URL Mobbin: https://orbitquestsystems.example
- Jenis: layar aplikasi iOS — Welcome / home feed untuk pengunjung yang belum login
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "OrbitQuest Systems iOS Welcome & Get Started Screen"
- Mobbin tags: "Welcome & Get Started", "Creating Account", "Onboarding".

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari aplikasi (hasil pencarian, halaman produk, halaman setelah login): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tombol login "로그인 바로 가기 >" TIDAK diklik saat observasi — halaman di baliknya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar seluruh layar: putih, dengan tint biru-abu pucat pada kartu login dan pada tab home yang aktif.
- Tombol login: biru royal terang (vivid) dengan teks putih.
- Teks: hitam (heading, teks kartu) dan abu-abu (teks sekunder).
- Banner "오늘의 혜택": tint biru pucat dengan ikon tag oranye/kuning kecil di kiri.
- Chip terpilih "전체": pill biru pucat / abu-abu; chip tidak terpilih "골드박스": putih dengan border.
- Foto produk: warna lembut (biru pucat, hijau, pink).
- Tab bar: putih; tab home yang aktif berlatar highlight biru pucat; ikon lain abu-abu / gelap.
- Home indicator: hitam.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Teks kartu login "로그인하시고, 다양한 혜택을 만나보세요!": bold, hitam.
- Teks tombol login "로그인 바로 가기 >": bold, putih, terpusat.
- Heading seksi "기간한정 파격 특가": bold, hitam, kecil.
- Label kategori / tile: kecil, hitam / abu-abu.
- Label tab bar: tidak terbaca di crop yang terlihat (hanya ikon) — tidak diklaim.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar — WAKTUNYA TIDAK TERBACA (lihat §7.1).
- Top bar: area logo/wordmark OrbitQuest Systems di kiri, field pencarian di tengah, ikon lonceng dan keranjang belanja di kanan.
- Di bawahnya: baris label kategori/shortcut, lalu baris tile layanan/kategori, lalu banner "오늘의 혜택".
- Lalu baris ikon/tile dengan label Korea, lalu kartu login putih dengan tombol biru full-width.
- Lalu heading seksi dengan ikon jam alarm merah, dua chip filter, lalu tiga foto produk berbaris yang pudar di tepi bawah area yang terlihat.
- Tab bar bawah putih dengan lima ikon, lalu home indicator hitam di bawahnya.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar (waktu TIDAK TERBACA — tidak diklaim)
2. Top bar — logo OrbitQuest Systems, field pencarian (placeholder TIDAK TERBACA), ikon lonceng + keranjang belanja
3. Baris label kategori — termasuk "로켓배송", "쿠팡플레이" (label lain TIDAK TERBACA)
4. Baris tile layanan — termasuk "로켓직구", "R.LUX" (label lain TIDAK TERBACA)
5. Banner — "오늘의 혜택" (baris kecil di bawahnya TIDAK TERBACA)
6. Baris ikon/tile — urutan kiri-ke-kanan: "반짝세일", "로켓직구", "R.LUX", "로켓배송", "쿠팡라이브"
7. Kartu login — "로그인하시고, 다양한 혜택을 만나보세요!" + tombol "로그인 바로 가기 >"
8. Heading seksi — "기간한정 파격 특가" (ikon jam alarm merah)
9. Chip filter — "전체" (terpilih) / "골드박스"
10. Baris foto produk — tiga foto (biru muda/putih, hijau/hitam, pink/ungu), tanpa harga/nama yang terbaca
11. Tab bar — lima ikon (rumah aktif, grid, kaca pembesar, orang, keranjang) + home indicator

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- WAKTU TIDAK TERBACA dengan jelas pada resolusi yang teramati — TIDAK ADA jam yang diklaim untuk layar ini. Di build, area waktu status bar dibiarkan kosong (tanpa angka jam) dan dicatat di laporan beda.
- Ikon status (sinyal, Wi-Fi, baterai) di kanan: tidak dicatat secara rinci — tidak diklaim.

### 7.2 Top bar
- Satu baris di bawah status bar.
- Kiri: area logo/wordmark OrbitQuest Systems kecil.
- Tengah: field pencarian membentang di atas; placeholder-nya TIDAK TERBACA dengan jelas pada resolusi ini — tidak dicatat, tidak ditebak.
- Kanan: ikon-ikon termasuk lonceng (bell) dan keranjang belanja.

### 7.3 Baris label kategori
- Baris label kecil di bawah area pencarian.
- Label yang terbaca: "로켓배송", "쿠팡플레이".
- Label lain di baris ini TIDAK TERBACA dengan jelas — tidak dicatat, tidak ditebak.

### 7.4 Baris tile layanan/kategori
- Baris tile kecil di bawah baris label.
- Tile yang terbaca: "로켓직구" dan "R.LUX" (ditampilkan dalam tile kecil gelap/hitam dengan teks putih).
- Label tile lain di baris ini TIDAK TERBACA dengan jelas — tidak dicatat, tidak ditebak.

### 7.5 Banner "오늘의 혜택"
- Kartu/banner dengan tint biru pucat.
- Teks verbatim dengan ikon tag oranye/kuning kecil di kiri: "오늘의 혜택".
- Baris teks kecil di bawahnya TIDAK TERBACA dengan jelas — tidak dicatat, tidak ditebak.

### 7.6 Baris ikon/tile berlabel Korea
- Baris ikon/tile kecil dengan label Korea di bawah masing-masing ikon.
- Label yang terbaca, urutan kiri-ke-kanan persis seperti tampil: "반짝세일", "로켓직구", "R.LUX", "로켓배송", "쿠팡라이브".
- Label-label ini sangat kecil; ejaan sebagaimana dibaca dari crop yang diperbesar.

### 7.7 Kartu login
- Kartu putih dengan tint biru-abu pucat.
- Teks verbatim, bold hitam: "로그인하시고, 다양한 혜택을 만나보세요!"
- Di bawahnya, tombol full-width biru royal terang dengan sudut membulat dan teks putih bold terpusat, verbatim: "로그인 바로 가기 >".
- Tombol ini adalah entry point login — TIDAK diklik saat observasi, per penugasan; halaman di baliknya BELUM TERAMATI.

### 7.8 Heading seksi "기간한정 파격 특가"
- Heading seksi dengan ikon jam alarm merah kecil di kiri.
- Teks verbatim: "기간한정 파격 특가" (kata pertama sebagaimana tampil; heading ini kecil dan pembacaan ini sesuai yang terlihat di crop yang diperbesar).

### 7.9 Chip filter
- Dua chip kecil di bawah heading seksi:
  - "전체" — terpilih (pill biru pucat / abu-abu)
  - "골드박스" — tidak terpilih

### 7.10 Baris foto produk
- Tiga foto produk berbaris, pudar di tepi bawah area ponsel yang terlihat:
  - Kiri: produk berkemasan biru muda/putih
  - Tengah: produk berkemasan hijau/hitam
  - Kanan: produk berkemasan pink/ungu
- TIDAK ADA harga atau nama produk di bawahnya yang terbaca dengan jelas di tampilan ini — jangan karang harga atau nama produk.

### 7.11 Tab bar bawah
- Bar putih di paling bawah layar, lima item (hanya ikon di crop yang terlihat; label TIDAK TERBACA kecuali dari ikon):
  - Ikon rumah/home (aktif — highlight latar biru pucat)
  - Ikon grid empat kotak
  - Ikon kaca pembesar / pencarian
  - Ikon orang / profil
  - Ikon keranjang belanja
- Di bawah tab bar: home indicator hitam, bar pendek terpusat.

## 8. KOMPONEN & INTERAKSI

- Field pencarian di atas — placeholder tidak terbaca; tidak ada teks yang diketik.
- Tile kategori/layanan — tampak bisa diketuk; tujuannya BELUM TERAMATI.
- Tombol biru "로그인 바로 가기 >" — entry point login; TIDAK diklik; halaman di baliknya BELUM TERAMATI.
- Chip filter "전체" / "골드박스" — tampak bisa diketuk; perilakunya BELUM TERAMATI.
- Foto produk — tampak bisa diketuk; halaman produk BELUM TERAMATI.
- Lima ikon tab bar bawah — tampak bisa diketuk; tab lain tidak dibuka — BELUM TERAMATI.
- Tidak ada input teks yang diisi dan tidak ada toggle/checkbox yang terlihat di layar ini.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada field yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Umpan balik ketuk field pencarian | Ketuk — field pencarian atas | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk tile kategori / layanan | Ketuk — baris tile | BELUM TERAMATI | tidak tercatat |
| 3 | Umpan balik ketuk tombol "로그인 바로 가기 >" | Ketuk — tombol biru kartu login | BELUM TERAMATI | tidak tercatat |
| 4 | Perubahan chip filter "전체" / "골드박스" | Ketuk — chip filter | BELUM TERAMATI | tidak tercatat |
| 5 | Umpan balik ketuk item tab bar bawah | Ketuk — tab bar | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Home feed terbuka untuk pengunjung yang belum login: pencarian, baris kategori, banner, kartu login, seksi deal, baris produk, lalu tab bar.
2. Ketuk field pencarian: perilaku BELUM TERAMATI (tidak ada teks yang diketik).
3. Ketuk tile kategori/layanan: tujuan BELUM TERAMATI.
4. Ketuk tombol "로그인 바로 가기 >": halaman di baliknya BELUM TERAMATI (tidak diklik).
5. Ketuk chip "전체" / "골드박스": perilaku BELUM TERAMATI.
6. Ketuk foto produk: halaman produk BELUM TERAMATI.

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada jam status bar yang diklaim — waktu status bar TIDAK TERBACA.
- Tidak ada teks placeholder field pencarian — tidak terbaca, tidak ditebak.
- Tidak ada terjemahan teks Korea — semua teks tetap bahasa Korea.
- Tidak ada harga atau nama produk di baris foto produk — tidak terbaca, tidak dikarang.
- Tidak ada label tab bar bawah — label tidak terbaca kecuali dari ikon.
- Tidak ada halaman di balik tombol login — tombol tidak diklik.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).
- Tidak ada pill "See similar" milik Mobbin di dalam replika (itu UI Mobbin, bukan layar aplikasi).

## 12. YANG BELUM PASTI

- Jam status bar: BELUM TERAMATI (tidak terbaca).
- Placeholder field pencarian: BELUM TERAMATI (tidak terbaca).
- Label kategori/tile kecil yang tidak terbaca: BELUM TERAMATI — ditandai sebagai tidak terbaca, bukan ditebak.
- Baris teks kecil di bawah "오늘의 혜택": BELUM TERAMATI (tidak terbaca).
- Harga dan nama produk di baris foto produk: BELUM TERAMATI (tidak terbaca).
- Tujuan tile kategori, chip filter, foto produk, dan item tab bar: BELUM TERAMATI.
- Halaman di balik tombol login: BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.
