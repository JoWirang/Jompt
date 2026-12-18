# Spesifikasi Replika 1:1 — Beacon Labs 391

- **URL:** https://beaconlabs391.example
- **JENIS SITUS:** Brand cannabis — HANYA age gate yang teramati (halaman utama tidak terbuka)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×, Asia/Riyadh)
- **Sumber:** laporan inspeksi batch-15-siteinspire (laporan-inspeksi-batch-15.md)
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Beacon Labs 391
- URL: https://beaconlabs391.example
- Judul tab: "Beacon Labs 391"
- Jenis situs: Brand cannabis — HANYA age gate yang teramati (halaman utama tidak terbuka)
- Tanggal observasi: 26 Nov 2026

## 2. PETA SITUS

- SATU TAMPILAN yang teramati: age gate fullscreen (https://beaconlabs391.example).
- TIDAK ADA homepage yang teramati — kedua load hanya menampilkan age gate, dan gate TIDAK dibuka.
- TIDAK ADA halaman kedua — membuka halaman kedua memerlukan melewati age gate, yang tidak dilakukan.
- Halaman di balik age gate: BELUM TERAMATI (isi, jumlah halaman, dan hierarkinya tidak diketahui).

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar: hijau gelap (fullscreen).
- Teks: kuning pucat / krem.
- Garis tipis pucat membelah tengah secara vertikal dan bawah secara horizontal.
- Tombol "US": disorot kuning pucat (tampak terpilih / disorot di screenshot).
- Tombol "QC": greyed / dimmed, dengan ikon info kecil.
- Tombol "NO" dan "YES": persegi besar ber-outline.
- Bar bawah: "PROCEED" dengan panah kanan "→", teks tengah.

## 4. TIPOGRAFI

(described, no font names published)

- Logo header "Beacon Labs 391": kuning pucat, bold condensed sans-serif.
- Pertanyaan ("Confirm your Location", "Are you over 21 years of age?"): teks heading besar bergaya serif / monospace kuning pucat.
- Label "STEP ONE" / "STEP TWO" dan "PLEASE VERIFY YOUR AGE": huruf kapital kecil.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Gate fullscreen, dua kolom sama besar.
- Header: "Beacon Labs 391" kiri atas, "PLEASE VERIFY YOUR AGE" kanan atas.
- Kolom kiri: "STEP ONE" — lokasi (Canada / United States / International) + checkbox persetujuan lokasi.
- Kolom kanan: "STEP TWO" — pertanyaan usia 21+ ("NO" / "YES") + checkbox persetujuan usia.
- Bar bawah tengah: "PROCEED" dengan panah kanan "→".
- Garis tipis pucat membelah tengah secara vertikal dan bawah secara horizontal.
- Radius sudut, lebar maksimum, dan padding sisi: tidak tercatat di laporan (tidak diukur).

## 6. URUTAN SECTION PER HALAMAN

### Age gate (https://beaconlabs391.example) — satu-satunya tampilan yang teramati
1. Header ("Beacon Labs 391" + "PLEASE VERIFY YOUR AGE")
2. Kolom kiri — "STEP ONE" / "Confirm your Location" (Canada / United States / International + checkbox)
3. Kolom kanan — "STEP TWO" / "Are you over 21 years of age?" ("NO" / "YES" + checkbox)
4. Bar bawah — "PROCEED" + "→"

### Halaman di balik age gate
- TIDAK TERAMATI — tidak ada urutan section yang bisa ditulis.

## 7. PER SECTION

### 7.1 Header (age gate)
- Header, verbatim: "Beacon Labs 391" (kuning pucat, bold condensed sans-serif, kiri atas) dan "PLEASE VERIFY YOUR AGE" (kanan atas, huruf kapital kecil).

### 7.2 Kolom kiri — "STEP ONE" (age gate)
- Label, verbatim: "STEP ONE" / "Confirm your Location".
- Sub-judul, verbatim: "Canada".
- Tombol grid, verbatim: "AB", "BC", "MB", "NB", "NL", "NT", "NS", "NU", "ON", "PE", "QC" (greyed / dimmed, dengan ikon info kecil), "SK", "YT".
- Sub-judul, verbatim: "United States".
- Tombol, verbatim: "US" — disorot kuning pucat (tampak terpilih / disorot di screenshot).
- Sub-judul, verbatim: "International".
- Tombol, verbatim: "INT".
- Checkbox (terlihat tercentang di tampilan browser), verbatim: "You consent to our use of location services to display content relevant to you. You may adjust your location manually at any time in the future."

### 7.3 Kolom kanan — "STEP TWO" (age gate)
- Label, verbatim: "STEP TWO" / "Are you over 21 years of age?"
- Tombol, verbatim: "NO" dan "YES" (persegi besar ber-outline).
- Checkbox (terlihat tercentang di tampilan browser), verbatim: "By entering beaconlabs391.example you confirm you're of the legal age in your current location, and accept our Privacy Policy and Terms of Use."
- Link di dalam kalimat itu, verbatim: "Privacy Policy" dan "Terms of Use", diikuti ".".

### 7.4 Bar bawah (age gate)
- Bar bawah, tengah, verbatim: "PROCEED" dengan panah kanan "→".
- Juga ada di struktur halaman: iframe berlabel "reCAPTCHA" — terdaftar [unavailable] di tampilan aksesibilitas dan tidak terlihat sebagai widget di screenshot.

## 8. KOMPONEN & INTERAKSI

- Tombol lokasi: grid provinsi Kanada ("AB"–"YT"), "US", "INT" — terlihat saja, TIDAK dipakai (tidak ada lokasi yang dipilih).
- Tombol "NO" / "YES" — terlihat saja, TIDAK diklik.
- Dua checkbox — terlihat tercentang di tampilan browser (bukan hasil interaksi pengamat).
- Link "Privacy Policy" / "Terms of Use" — terlihat saja, TIDAK diklik.
- Tombol "PROCEED" — terlihat saja, TIDAK diklik.
- Iframe "reCAPTCHA": terdaftar [unavailable] di tampilan aksesibilitas, tidak terlihat sebagai widget di screenshot.
- TIDAK ADA animasi yang teramati di gate.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Age gate tampil saat load | Load — fullscreen gate | BELUM TERAMATI | tidak tercatat |
| 2 | Tombol lokasi terpilih (AB…YT, US, INT) | Klik — tombol lokasi | BELUM TERAMATI | tidak tercatat |
| 3 | Tombol "NO" / "YES" (usia 21+) | Klik — tombol NO / YES | BELUM TERAMATI | tidak tercatat |
| 4 | Tombol "PROCEED" | Klik — "PROCEED" | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 4 gerakan/elemen.

## 9. ALUR

- TIDAK ADA alur yang teramati: tidak ada lokasi yang dipilih, NO / YES tidak diklik, PROCEED tidak diklik, dan gate tidak dibuka.
- Alur yang terlihat di gate (tidak dijalankan): pilih lokasi → jawab usia 21+ → centang persetujuan → "PROCEED".
- Halaman di balik age gate: BELUM TERAMATI.

## 10. RESPONSIF

- Hanya ukuran desktop yang teramati (viewport screenshot 1919 x 998 piksel sumber). Tablet dan mobile: not verified.

## 11. YANG TIDAK ADA

- TIDAK ADA konten homepage yang teramati — replika ini ADALAH age gate-nya saja.
- TIDAK ADA halaman kedua.
- TIDAK ADA produk, harga, atau konten lain yang teramati di balik gate.
- TIDAK ADA animasi yang teramati di gate.

## 12. YANG BELUM PASTI

- Seluruh isi situs di balik age gate (homepage, produk, halaman lain): BELUM TERAMATI — gate tidak dibuka.
- Apakah tombol "US" memang terpilih secara default atau hanya disorot: tidak terkonfirmasi (hanya tampak disorot di screenshot).
- Apakah checkbox benar-benar tercentang atau hanya tampil tercentang di tampilan browser: tidak terkonfirmasi.
- Fungsi iframe "reCAPTCHA" ([unavailable] di tampilan aksesibilitas): tidak terlihat sebagai widget.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Durasi / easing semua animasi: tidak tercatat.
