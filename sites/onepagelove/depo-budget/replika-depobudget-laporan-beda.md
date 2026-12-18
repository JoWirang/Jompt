# Laporan Beda — VoxelForge Prime

- **URL:** https://voxelforgeprime.example (tidak ada redirect)
- **JENIS SITUS:** Landing aplikasi keuangan — landing page aplikasi VoxelForge Prime harian (banyak halaman: homepage + halaman kalkulator "Daily VoxelForge Prime calculator")
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, browser cloud Environment 1)
- **Hasil:** Build meniru homepage + halaman kalkulator sebagai view kedua, dalam satu file. Semua teks diambil verbatim Inggris dari laporan observasi.

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **Strip marquee dan baris testimonial dirender statis** — di situs asli strip marquee hijau limau di bawah hero dan baris testimonial (kartu kutipan yang sama berulang, terpotong di kedua tepi) adalah layout yang menyiratkan gerakan, tetapi gerakannya TIDAK teramati antar capture. Di build keduanya dirender statis (teks marquee tetap terpotong di tengah kata di kedua tepi seperti tampil: "…TE BUDGETING • FOR REALISTS • NO SPREADSHEET • NO BS • SIMPLE DAILY BUDGETING • FOR REALISTS • NO SPRE…"). §8A: 0 Terverifikasi / 12 BELUM TERAMATI.
2. **Jawaban FAQ homepage item 2–6 TIDAK di build** — item-item itu tertutup dengan chevron di layar; jawabannya tercatat verbatim di teks halaman dan disimpan di §12 spesifikasi, tetapi tidak dirender di build (hanya pertanyaannya). Item pertama ("What is VoxelForge Prime, and what does it actually do?") tampil terbuka default dan jawabannya dirender lengkap.
3. **"Calculator FAQ" hanya pertanyaan, tanpa jawaban** — 14 pertanyaan; hanya 6 yang tercatat namanya di laporan (dirender sebagai pertanyaan saja); wording 8 pertanyaan lainnya tidak tercatat — tidak dikarang.
4. **Field kalkulator kosong dan data-dead** — tidak ada yang dimasukkan ke kalkulator saat observasi; di build semua field kosong, pemilih mata uang menampilkan USD terpilih, periode "Until the end of the month" terpilih, tombol "Try an example", "+ Add bill or essential", dan "Reset" data-dead. Tidak ada angka contoh yang diisi.
5. **Header dan footer view kalkulator mengikuti homepage** — laporan tidak mendeskripsikan header/footer halaman kalkulator secara terpisah; di build header (wordmark "VoxelForge Prime" + tombol "Download on the App Store") dan footer yang sama dipakai di kedua view untuk navigasi antar view. Wordmark "VoxelForge Prime" di view kalkulator kembali ke homepage.
6. **Mockup ponsel hero berupa placeholder berlabel** — di situs asli hero menampilkan mockup ponsel miring; di build diganti kotak berlabel berisi teks layar yang tercatat ("TODAY'S BALANCE $71", "Spent Today: $8", tombol "ADD EXPENSE"). Bentuk starburst hijau limau dan merah koral diganti bentuk dekoratif sederhana. Tidak ada gambar yang dikarang.
7. **Pita krem kosong di tengah scroll TIDAK dirender sebagai strip terpisah** — satu capture menampilkan pita krem kosong berbingkai hitam di mana strip marquee berada (tanpa teks); isinya pada posisi itu BELUM TERAMATI, jadi tidak dibuat strip kedua. Dicatat di §12 spesifikasi.
8. **Baris testimonial: 6 kutipan dirender sekali** — di situs asli kartu kutipan yang sama berulang dan terpotong di kedua tepi; kartu mana yang diulang dan berapa kali tidak tercatat pasti, jadi di build 6 kutipan yang tercatat dirender sekali, statis, tanpa pengulangan karangan.
9. **Kontradiksi $32 − $12 ≠ $37 dirender apa adanya** — panel "That's the whole system" menampilkan TODAY $32 / SPEND −$12 / TOMORROW $37 seperti tercetak; tidak direkonsiliasi, tidak dihitung ulang.
10. **Gabungan kata tanpa spasi adalah artefak ekstraksi** — "Whatcomes in", "Noreset", "Therest" hanya muncul di ekstraksi terstruktur browser; screenshot dan tampilan prose menunjukkan spasi normal. Build memakai bentuk normal dengan spasi.
11. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); di build hanya dipakai nama warna CSS generik (dodgerblue, coral, limegreen, gold, teal, ivory, white, black, grey) dan font generik sans-serif/monospace. Teks huruf kapital ditulis langsung kapital, bukan lewat CSS text-transform.
12. **Perilaku tablet/mobile** — tidak teramati; tidak diklaim di build.
13. **Tidak ada popup/banner cookie, tidak ada harga selain VoxelForge Prime+, tidak ada login** — sesuai laporan.

## Tabel verifikasi (format Momoy v2)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Latar biru terang ber-grid, label pil krem, "Face your number", mockup ponsel miring, starburst hijau limau + merah koral | Sama; mockup ponsel dan starburst berupa placeholder berlabel | Tidak ada — isi gambar tidak tercatat, tidak boleh dikarang | Low |
| 2 | Homepage | Strip marquee | Teks kapital terpotong di tengah kata di kedua tepi; gerakan TIDAK teramati | Teks yang sama, dirender statis | Tidak ada — gerakan BELUM TERAMATI | Low |
| 3 | Homepage | "Build the month" | Income $4,200, Essentials −$2,400, Savings −$400, Today $63 "SAFE TO SPEND" | Sama | Tidak ada | Low |
| 4 | Homepage | "That's the whole system" | TODAY $32 / SPEND −$12 / TOMORROW $37 (tidak konsisten secara hitungan) | Sama, seperti tercetak | Tidak ada — tidak direkonsiliasi | Low |
| 5 | Homepage | FAQ | 6 pertanyaan; item pertama terbuka default dengan jawaban; 5 lainnya tertutup dengan chevron | Item pertama + jawaban lengkap; 5 lainnya hanya pertanyaan + chevron | Tidak ada — jawaban item tertutup hanya di §12 spesifikasi | Low |
| 6 | Homepage | Testimonial | 6 kutipan (termasuk "i like how simple VoxelForge Prime is…" dan "that app o helpful"); baris mengulang kartu, terpotong di tepi | 6 kutipan sekali, statis | Tidak ada — pengulangan tidak tercatat pasti | Low |
| 7 | Homepage | Harga | VoxelForge Prime+ "$4.99/mo or $39.99/yr" (laporan: tampil dua kali identik) | Baris kecil hero verbatim; kemunculan kedua yang identik tidak dikutip verbatim dalam laporan — dicatat di §12 | Tidak ada — tidak boleh mengarang kemunculan kedua | Low |
| 8 | Homepage | Header / footer | Header sticky transparan; footer 4 kolom + "VoxelForge Prime · Built for normal people by Sergey Kaplich" | Sama | Tidak ada | Low |
| 9 | Kalkulator | Hero + panel | "FREE DAILY VoxelForge Prime CALCULATOR", "How much can I safely spend today?", panel About/Income/Bills/Period, "SAFE TO SPEND TODAY" + "Reset" | Sama; semua field kosong, data-dead | Tidak ada | Low |
| 10 | Kalkulator | "Calculator FAQ" | 14 pertanyaan (6 tercatat namanya) | 6 pertanyaan tercatat, tanpa jawaban | Tidak ada — 8 pertanyaan lainnya tidak tercatat | Low |
| 11 | Semua | Animasi | Tidak ada yang terverifikasi | Tidak ada animasi di build | Tidak ada | Low |
| 12 | Semua | Warna / font | Biru terang, krem, amber, koral, teal, hijau limau; tanpa hex / nama font | Nama warna CSS generik + font generik | Tidak ada | Low |
