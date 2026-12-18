# Laporan Perbedaan — OrbitDesk 79 (OrbitDesk 79)

- **URL:** https://orbitdesk79.example (tanpa redirect)
- **JENIS SITUS:** Esai panjang satu halaman dengan animasi scroll (banyak halaman: homepage esai + halaman Privacy Policy di orbitdesk79.example)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, browser cloud Environment 1)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.

## Ringkasan perbedaan

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Esai | Hero | Langit biru pucat dengan awan putih dan pesawat kecil; judul "OrbitDesk 79" / "OrbitDesk 79" dua baris besar dengan bentuk bergelombang bergaris bawah; hero fade-in dari tampilan putih hampir kosong | Langit gradien biru pucat (nama warna generik) + awan berupa bentuk bulat putih (placeholder) + pesawat kecil (placeholder berlabel); judul dua baris besar; fade-in saat load | Tidak ada — bentuk persis awan/pesawat/bentuk bergelombang tidak tercatat titik per titik | Low |
| 2 | Esai | Seluruh esai | Kata-kata muncul kata demi kata blur abu-abu pucat → hitam tajam saat dicapai; baris sudah dibaca tetap hitam, baris di bawah tetap blur | Kata-kata dipecah per kata (span) dan berubah blur abu-abu → hitam tajam via IntersectionObserver; ambang reveal = pilihan implementasi | Tidak ada — ambang dan laju reveal asli "tidak tercatat" | Low |
| 3 | Esai | Latar | Latar berubah mengikuti scroll: langit → krem → pasir → lanskap gunung bertitik; awan melayang | Latar berubah bertahap mengikuti posisi scroll (tahapan langit/krem/pasir/gunung); awan melayang perlahan | Tidak ada — titik transisi persis tidak tercatat | Low |
| 4 | Esai | Tepi kiri | Label tetap "ELEVATION" + angka kaki turun selangkah demi selangkah (30,000 → 28,600 → 24,500 → 23,200 → 12,200 → 6,800 → 0 FT) | Label tetap "ELEVATION" + angka turun berdasarkan posisi scroll pada 7 ambang (pilihan implementasi) | Tidak ada — ambang scroll persis tidak tercatat | Low |
| 5 | Esai | Masa depan kerja | Bar beranimasi 0% → CHANGING 45% / HUMAN 31% / ALREADY 17% / WEIRD 7% saat seksi memasuki tampilan | Bar beranimasi 0% → nilai akhir saat seksi memasuki tampilan (IntersectionObserver); laju count-up = pilihan implementasi | Tidak ada — durasi count-up asli "tidak tercatat" | Low |
| 6 | Esai | Design thinking | Dua kertas GROUP 1 / GROUP 2 dengan gambar tangan; tombol "Crumple..." dan "Pick up..." — diklik 2× tanpa perubahan terlihat di screenshot | Dua kertas sebagai placeholder berlabel (gambar kulkas tangan / gambar Group 2 tidak dirender); keempat tombol data-dead | Tidak ada — efek klik tidak teramati; bukan klaim tombol tidak berfungsi | Medium |
| 7 | Esai | MAYA | Slider "Move between too familiar and too radical" di posisi 50, tidak digerakkan | Slider dirender di posisi 50, data-dead (tidak digerakkan) | Tidak ada — efek gerak slider BELUM TERAMATI | Low |
| 8 | Esai | Ilustrasi | Koper berparasut menumpahkan koin emas ("WASTING DOLLARS"), tempat sampah terbakar ("WORKING HARDER"), chart tiga garis, dua kertas, pesawat kecil, awan, lanskap gunung | Semua diganti placeholder berlabel (bukan gambar) | Tidak ada — gambar asli tidak bisa dipakai ulang | Low |
| 9 | Esai | Paragraf terpotong | Sebagian besar paragraf esai berlanjut di layar; capture teks terpotong di tengah kalimat | Hanya pembuka verbatim sampai titik terpotong, ditandai "(terpotong di capture)"; lanjutan tidak dikarang | Tidak ada — lanjutan kalimat tidak tercatat verbatim | Medium |
| 10 | Esai | Kalimat birokrasi | "We're stripping away bureaucracy. Replacing edemawith agency. We're getting back to basics. W" — kata pertama kalimat kedua terpotong di capture; di layar kata-kata berspasi normal | Ditulis persis seperti laporan + catatan §12; kata yang hilang tidak ditebak | Tidak ada | Low |
| 11 | Esai | Kontak | Form EMAIL / MESSAGE / "SEND IT"; panel kontak krem kiri + ungu kanan; tombol "SUBSCRIBE" kuning | Form kosong dengan placeholder verbatim; tombol data-dead; panel dua warna generik | Tidak ada | Low |
| 12 | Privacy Policy | Banner cookie | Banner cookie menumpuk sisi kanan konten; tombol "Preferences" / "Reject" / "Accept" tidak diklik | Banner cookie dirender dengan teks verbatim + tiga tombol data-dead | Tidak ada | Low |
| 13 | Privacy Policy | Desain | Desain berbeda dari esai (oranye/krem/kuning pucat); footer "Brand Design & Development by Studio Lumen" | View kedua dengan warna generik oranye/krem/kuning pucat; kredit footer verbatim | Tidak ada — nilai warna persis tidak tercatat | Low |

## Catatan

- Gabungan kata di ekstraksi ("OrbitDesk79", "edemawith", kata-kata esai yang bergabung) adalah ARTEFAK EKSTRAKSI dari animasi kata per kata — di layar kata-kata berspasi normal; build memakai spasi normal.
- Angka 0% di bar masa depan kerja adalah STATE AWAL animasi count-up, bukan kontradiksi — nilai akhir 45/31/17/7, jumlah 100.
- Adegan meja diceritakan 2× dengan kata berbeda ("shared document" past tense vs "shared doc" present tense) — keduanya dirender di tempatnya masing-masing.
- Halaman kedua berdesain berbeda dari esai (situs utama OrbitDesk 79 oranye/krem vs esai langit/awan); kredit footer berbeda di dua halaman ("DESIGN BY THE HALFTONE" vs "Brand Design & Development by Studio Lumen").
- Tombol kertas Group 1 diklik 2× tanpa perubahan terlihat — BUKAN klaim tombol tidak berfungsi; efek klik tidak teramati dalam 2 percobaan itu.
- Call to action bawah Privacy Policy terpotong di capture ("If we're not") — lanjutannya tidak tercatat.
- Perilaku tablet/mobile BELUM TERAMATI.
