# Laporan Beda — Fieldnotes 84 (Raw Fieldnotes 84)

- **URL:** https://fieldnotes84.example (tidak ada redirect)
- **JENIS SITUS:** Blog / media / artikel panjang (Landing informasional)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, browser cloud Environment 1)
- **Hasil:** Build meniru artikel 12 seksi + halaman kedua DCA (Saronic) dalam satu file (dua view). Semua teks yang terlihat di laporan diambil verbatim Inggris.

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **Loading hero** — screenshot pertama hanya menunjukkan bidang oranye tanpa teks; setelah ~5 detik heading, byline dan grid terlihat. Di build hero langsung ditampilkan dalam keadaan settled (heading + persegi outline + byline); dua state dicatat di spesifikasi §12. Gerakan fade/slide-in tidak teramati langsung, jadi tidak diklaim.
2. **Pill hitam fixed** — di situs asli pill "Fieldnotes 84" tetap fixed di atas saat scroll dan di satu posisi menutupi sebagian body teks (kata "supply" di paragraf Auger sebagian tersembunyi). Di build pill juga fixed; paragraf Auger ditampilkan penuh (tidak ada pemotongan buatan) — dicatat di spesifikasi §12.
3. **Empat video** — di struktur halaman ada satu video setelah masing-masing seksi 07, 08, 09, 10; browser melaporkan "Unable to play media." [disabled], tidak ada gambar/kontrol terlihat, area tampak bidang warna solid. Di build keempat area dirender sebagai panel warna solid berlabel ("[video area — solid colour field, no video content observed playing]"); tidak ada video yang dirender.
4. **Pemetaan bidang warna per seksi** — laporan mencatat bidang biru-langit terang, hitam, dan putih dipakai di seksi berikutnya, tapi pemetaan per seksi tidak dicatat kecuali seksi 05 (biru-langit terang dengan garis bertitik kuning dan ungu). Di build seksi dirender putih kecuali hero oranye dan baris display seksi 05 biru-langit terang (dengan catatan garis bertitik sebagai teks deskriptif).
5. **Mark "RM"** — huruf tumpang tindih; di satu screenshot tepi kiri terpotong sehingga tampak "RN". Di build mark ditulis "RM"; pembacaan "RN" dicatat di spesifikasi §12.
6. **Teks mock-up ponsel DCA** — sebagian tersembunyi di belakang banner cookie ("Autonomous Surface [v]essels enhance [awa]reness, extend reach, [i]mprove survivability." — tanda kurung siku menandai huruf yang tersembunyi). Di build teks yang sama dirender dengan tanda kurung siku, dan banner cookie diposisikan menutupi sebagian mock-up seperti di observasi. Foto kapal bertanda "SARONIC" / "SAR…" (terpotong) diganti panel placeholder berlabel.
7. **Banner cookie DCA** — kotak putih kiri bawah dengan checkbox "Strictly necessary" (tercentang), "Performance", "Targeting", "Functionality", tombol "Accept all" / "Decline all", link "Show details", "Powered by CookieScript". Di build banner dirender statis (tombol data-dead, tidak ada yang diterima/ditolak), menutupi sebagian mock-up ponsel. Tidak ada banner cookie di homepage artikel.
8. **Navigasi antar-view** — link "View the 2023 Saronic project" (seksi 08) membuka view DCA; "← Back to Raw Fieldnotes 84" kembali ke artikel. Link "View at Anduril.com", "View at Seasats.com", "The Sixth Domain Doctrine", "we'd love to chat", "LINKEDIN", "X", "Raw Fieldnotes 84", tombol kecil tanpa nama, dan semua link/header/footer DCA dibuat data-dead (efek klik BELUM TERAMATI).
9. **Judul tab halaman kedua** — "Saronic: designing maritime superiority by Raw Fieldnotes 84 | Creative Work | DCA" tidak masuk build (sesuai aturan).
10. **"They' re"** — di screenshot letter spacing lebar membuat "They're" tampak "They' re"; di build ditulis "They're" normal.
11. **"View atSeasats.com"** — bentuk tanpa spasi HANYA artefak ekstraksi; di build ditulis "View at Seasats.com" dengan spasi normal.
12. **"© 2026"** — ditampilkan dengan spasi normal; bentuk ekstraksi "©2026" dicatat di spesifikasi §7.16.
13. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); tidak ada kode hex yang diinventarisasi. Teks huruf kapital ditulis langsung kapital, bukan lewat CSS text-transform.
14. **Perilaku tablet/mobile** — tidak teramati; tidak diklaim di build.
15. **Tidak ada harga, tidak ada login** — sesuai laporan.
