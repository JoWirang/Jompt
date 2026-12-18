# Spesifikasi Replika 1:1 — GridRunner Systems (iOS Welcome & Get Started)

- **URL Mobbin:** https://gridrunnersystems.example
- **JENIS:** Layar aplikasi iOS — onboarding / welcome & get-started (satu layar, halaman 1 dari carousel), untuk GridRunner Systems Card
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-06-mobbin (laporan-inspeksi-batch-06.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: GridRunner Systems
- URL Mobbin: https://gridrunnersystems.example
- Jenis: layar aplikasi iOS — welcome / get-started onboarding screen (page 1 of a carousel), untuk GridRunner Systems Card
- Tanggal observasi: 26 Nov 2026
- Mobbin title: "GridRunner Systems iOS Welcome & Get Started Screen"
- Mobbin tags / alt text: Welcome & Get Started, Button, Tab Bar, Illustration. Alt text: "Button, Tab Bar, Illustration & Page Control UI".

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman Mobbin di sekelilingnya.
- Halaman Mobbin sebagai sumber: header Mobbin, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome Mobbin).
- Layar lain dari carousel onboarding (halaman 2–4): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman Mobbin tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar seluruh layar: abu-abu sangat muda / off-white.
- Teks heading dan body: hitam; subtext abu-abu sedang.
- Tombol utama: hijau terang dengan teks putih.
- Kartu atas pada ilustrasi: hitam, dengan chip kecil dan tanda tangan coretan putih.
- Kartu bawah pada ilustrasi: lime-kuning / hijau terang, dengan gambar garis hitam kecil.
- Garis doodle latar ilustrasi: hitam tipis.
- Ikon tab bar: abu-abu (semua).
- Page control: titik pertama hitam solid, tiga titik lainnya abu-abu muda.
- Home indicator: hitam.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih dan membulat.
- "GridRunner Systems Card" dan "Meet The GridRunner Systems Card": bold dan lebih besar.
- Subtext: lebih kecil, regular, abu-abu.
- Teks kecil di kartu hitam ("$reesehills"): kecil.
- Tab bar: hanya ikon, tidak ada label teks.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame).
- Status bar di paling atas layar.
- Header satu baris: judul kiri, ikon profil kanan.
- Ilustrasi besar menempati sekitar sepertiga tengah layar.
- Heading dan subtext terpusat di bawah ilustrasi.
- Page control (4 titik) terpusat di bawah subtext.
- Satu tombol pill lebar penuh dekat bawah layar.
- Tab bar di paling bawah layar, dengan home indicator di bawahnya.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("2:22" + ikon status)
2. Header — "GridRunner Systems Card" + ikon profil
3. Ilustrasi — dua kartu debit tumpang tindih + doodle
4. Heading — "Meet The GridRunner Systems Card"
5. Subtext — "The customizable, no hidden fee, instant discounts debit card"
6. Page control — 4 titik (titik pertama hitam solid)
7. Tombol CTA — "Get Free GridRunner Systems Card"
8. Tab bar — 5 ikon tanpa label
9. Home indicator

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar.
- Kiri: "2:22".
- Kanan: titik sinyal samar, ikon Wi-Fi, ikon baterai.
- Waktu "2:22" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Header
- Satu baris di bawah status bar.
- Kiri: "GridRunner Systems Card" dalam teks hitam besar dan bold.
- Kanan (satu baris yang sama): ikon profil / akun berbentuk lingkaran dengan gambar orang di dalamnya, outline gelap.
- Ikon profil tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.

### 7.3 Ilustrasi
- Menempati bagian tengah-atas layar, kira-kira sepertiga tengah.
- Latar: garis doodle hitam tipis yang digambar tangan (mata, garis bergelombang, spiral, bentuk abstrak).
- Dua kartu debit tumpang tindih, sedikit miring:
  - Kartu atas: hitam, dengan chip kecil di kirinya dan tanda tangan coretan putih yang ditulis tangan di seluruh kartu; teks kecil di kanan atas kartu berbunyi "$reesehills" — karakter pertama terlihat seperti tanda dolar tetapi bisa juga dibaca sebagai "S", replika seperti tampil dan periksa glyph-nya dengan saksama.
  - Kartu bawah: lime-kuning / hijau terang, dihias gambar garis hitam kecil: api, dua mata, berlian, petir, koin dengan tanda dolar, dan bentuk kecil seperti mahkota.
- Ilustrasi adalah gambar; di build diganti blok placeholder berwarna deskriptif (lihat laporan beda).

### 7.4 Heading dan subtext
- Terpusat, di bawah ilustrasi.
- Heading verbatim, bold hitam: "Meet The GridRunner Systems Card".
- Subtext verbatim, lebih kecil, regular, abu-abu, dua baris, terpusat: "The customizable, no hidden fee, instant discounts debit card" (tidak ada titik di akhir, sebagaimana tampil).

### 7.5 Page control
- Terpusat, di bawah subtext.
- Empat titik kecil: titik pertama hitam solid, tiga titik lainnya abu-abu muda.
- Menunjukkan halaman 1 dari 4 (carousel onboarding yang bisa di-swipe); swipe tidak dilakukan saat observasi.

### 7.6 Tombol CTA
- Satu tombol pill lebar penuh, dekat bawah layar.
- Teks verbatim, putih di atas hijau terang: "Get Free GridRunner Systems Card".
- Tujuan tombol tidak terlihat — BELUM TERAMATI.

### 7.7 Tab bar dan home indicator
- Paling bawah layar: tab bar dengan lima ikon abu-abu yang berjarak merata di seluruh lebar layar, tanpa label.
- Ikon dari kiri ke kanan: ikon bank / rumah (bangunan kecil dengan kolom); ikon kartu (persegi panjang dengan kotak kecil); tanda dolar "$"; ikon "B" bergaya Bitcoin; ikon jam / riwayat.
- Tidak ada state terpilih yang jelas bisa dibedakan di capture (semuanya tampak abu-abu).
- Di bawah tab bar: bar home indicator hitam pendek yang terpusat.
- Frame ponsel lebih tinggi dari viewport pertama, sehingga tab bar dan home indicator baru terlihat penuh setelah halaman Mobbin di-scroll sedikit ke bawah.

## 8. KOMPONEN & INTERAKSI

- Ikon profil, kanan atas — tampak bisa diketuk; tujuannya tidak terlihat — BELUM TERAMATI.
- Page control (4 titik) — menunjukkan carousel onboarding yang bisa di-swipe (4 halaman); swipe tidak dilakukan — BELUM TERAMATI.
- Tombol "Get Free GridRunner Systems Card" — call to action utama, pill hijau terang, teks putih; tujuan tidak terlihat — BELUM TERAMATI.
- Lima ikon tab bar — tampak bisa diketuk; tanpa label dan tanpa state terpilih yang jelas — BELUM TERAMATI.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Carousel onboarding bergeser (page control 4 titik) | Swipe — page control | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk tombol "Get Free GridRunner Systems Card" | Ketuk — tombol CTA | BELUM TERAMATI | tidak tercatat |
| 3 | Perubahan state terpilih ikon tab bar | Ketuk — tab bar | BELUM TERAMATI | tidak tercatat |
| 4 | Transisi ketuk ikon profil | Ketuk — ikon profil | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 4 gerakan/elemen.

## 9. ALUR

1. Layar onboarding halaman 1 dari 4 terbuka ("Meet The GridRunner Systems Card", titik pertama page control hitam solid).
2. Swipe ke halaman 2–4: BELUM TERAMATI (swipe tidak dilakukan; isi halaman 2–4 tidak diketahui).
3. Ketuk "Get Free GridRunner Systems Card": tujuan BELUM TERAMATI (tidak diklik).
4. Ketuk ikon tab bar / ikon profil: tujuan BELUM TERAMATI (tidak diklik).

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- Chrome halaman Mobbin di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada teks lain di layar aplikasi selain yang tercantum di §7 (tab bar hanya ikon, tanpa label).
- Tidak ada state terpilih tab bar yang jelas.
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer Mobbin di dalam replika (itu chrome Mobbin, bukan layar aplikasi).
- Tidak ada halaman 2–4 carousel di build (isinya belum teramati).

## 12. YANG BELUM PASTI

- Glyph pertama teks "$reesehills" di kartu hitam: tanda dolar atau huruf "S" — BELUM TERAMATI (replika seperti tampil).
- State terpilih ikon tab bar: BELUM TERAMATI (semua tampak abu-abu).
- Tujuan ikon profil, ikon tab bar, dan tombol "Get Free GridRunner Systems Card": BELUM TERAMATI.
- Perilaku swipe carousel dan isi halaman 2–4: BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.
