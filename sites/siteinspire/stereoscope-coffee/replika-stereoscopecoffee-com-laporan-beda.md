# Laporan Beda — Haven Supply Collective (replika vs situs asli)

- **URL:** https://havensupplycollective.example
- **JENIS SITUS:** Specialty coffee roaster — toko kopi
- **Tanggal observasi:** 29 Nov 2026 ~14:32 Makkah
- **Sumber:** laporan inspeksi DPS batch-137-dps-siteinspire (laporan-inspeksi-batch-137-dps.md) + replika-stereoscopecoffee-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; satu halaman, "Coffee shop" sebagai view dalam file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Kantong kopi 3D asli (model GLTF, Three.js + OrbitControls) | Kantong 3D tiruan: panel berputar dengan 4 wajah teks, mouse-follow + autoRotate JS asli (dampingFactor .05, autoRotateSpeed 1, resume 1000 ms setelah mouseup/mouseleave, rotasi awal acak 0–2π) | Ganti panel tiruan dengan model 3D asli bila tersedia | Medium |
| 2 | Homepage | Hero | Bar audio putih di bawah hero | Bar audio tidak dibangun (tidak ada audio di build) | Tidak ada perbaikan — audio tidak dimainkan di observasi | Low |
| 3 | Homepage | Load | Loader putih "Haven Supply Collective" tampil saat load | Loader TIDAK dibangun; homepage langsung tampil | Tidak ada perbaikan — loader dikecualikan | Low |
| 4 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS umum (gainsboro, white, black, dimgray, lightgray — aproksimasi); font memakai keluarga generik sans-serif | Nilai hex/font terukur hanya ada di section INSPEKSI TERMINAL pada prompt final; sampai saat itu biarkan deskriptif | Medium |
| 5 | Homepage | Filosofi | Paragraf "Haven Supply Collective was founded in 2013 by a small team of seas" terpotong di tampilan | Dikutip persis sampai bagian yang terpotong, tidak dilengkapi | Lengkapi kalimat dari situs asli bila terbaca | Low |
| 6 | Homepage | New release | "LEARN MORE ABOUT OUR NEW COFFE" terpotong di tampilan | Dikutip persis seperti terlihat, tidak dilengkapi | Lengkapi teks dari situs asli bila terbaca | Low |
| 7 | Homepage | Reseller/lokasi | "We work with Oslo-based design studio OlssønBa" terpotong di tampilan | Dikutip persis sampai bagian yang terpotong, tidak dilengkapi | Lengkapi teks dari situs asli bila terbaca | Low |
| 8 | Homepage | Footer | Jam LA/Seoul situs memakai zona offset tetap | Jam JS asli (tick 1 detik, offset LA −8 / Seoul +9 tetap, format HH:MM:SS 24-jam) — nilai jam berjalan dari waktu perangkat, bukan nilai observasi 03:31:12 / 20:31:12 | Tidak ada perbaikan — jam hidup memang berubah | Low |
| 9 | Coffee shop | Foto | Foto tangan memegang kotak bertuliskan "In pursuit of depth and simplicity" | Placeholder berlabel "[GAMBAR] Tangan memegang kotak ..." — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Low |
| 10 | Homepage | Header | "SIGN IN" mengarah ke login | "SIGN IN" hanya tampil sebagai teks, bukan aksi yang dibangun | Tidak ada perbaikan — login bukan aksi yang dibangun | Low |
| 11 | Homepage | Cookie | Panel cookie kecil kanan bawah dengan teks + tombol "Only necessary" / "Allow all" | Panel cookie TIDAK direplika di build; teksnya hanya di §12 spesifikasi | Tidak ada perbaikan — banner cookie tidak pernah dibangun | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header "SHOP", "CONNECT", "WHOLESALE", "Haven Supply Collective", "SIGN IN", "BAG (0)" persis; dropdown SHOP "COFFEE", "MERCHANDISE", "ORDER ONLINE" persis; hover "COFFEE" berubah hitam.
- Kantong menampilkan wajah-wajah verbatim: "55 HOLIDAY Blend", "Region North Pole", "Process Magic", "Joy & Cheer", "Varietal Holly Jolly", "WE ARE A COMMUNITY THAT BELIEVES COFFEE IS NOT A COMMODITY BUT A LIVING ORGANISM.", "STEREO SCOPE", "CONTAINS 10 oz" persis.
- Section filosofi lengkap: "SPECIALTY COFFEE ROASTER", "Haven Supply Collective", "I am, we are, you.", "Haven Supply Collective Plant", "PURSUIT OF DEPTH AND SIMPLICITY IN COFFEE, IN CULTURE, IN LIFE.", "At the heart of Haven Supply Collective's philosophy, the concept of the Five Elements is a cycle of living systems.", "ABOUT US", "THE FIVE ELEMENTS", "Coffee as Life: The Flower, the Seed, and the Spirit", "LEARN MORE" persis.
- New release "HOLIDAY BLEND FROM $29.59", "ETHIOPIA - WURI FROM $32.20" persis; harga subscription "$30.00" di halaman Coffee shop persis.
- Newsletter "Enter your email address", "I agree to the privacy policy and consent to receiving marketing emails.", "Subscribe", "BECOME A RESELLER", "Learn more", "SEE OUR LOCATIONS", "Learn more" persis.
- Footer lengkap: "TO THE TOP", "NEWSLETTER", jam LA/Seoul + "(0/5)" / "(1/2)", "VISIT OUR STORE (1/7)", toko Seoul "Galleria Department Store West B1", "Apgujeong-dong, Gangnam-gu", "Seoul, Korea", "Mon-Thu: 10:30am-8pm", "Fri-Sun: 10:30am-8:30pm", "CLOSED", "TERMS AND CONDITIONS", "WHOLESALE", "SHOP", "COOKIE SETTINGS", "hello@havensupplycollective.example", "INSTAGRAM", "FACEBOOK", "YELP" persis.
- Halaman kedua Coffee shop (internal) lengkap sebagai view: "COFFEE (11)", "MERCHANDISE (10)", "ORDER ONLINE", "VIEW ALL PRODUCTS (21)", "COFFEE SUBSCRIPTION FROM $30.00", "HOLIDAY BLEND FROM $29.59", "ETHIOPIA - WURI FROM $32.20" persis.
- Animasi §8A: 2/3 Terverifikasi (r1 kantong, r2 jam); r2 terisi tick 1 detik dari terminal; r1 durasi tetap "tidak tercatat" — diterapkan; tidak ada stand-in durasi.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Sisa tiga kalimat yang terpotong di tampilan — tidak dilengkapi.
- Isi di balik "CONNECT", "WHOLESALE", "MERCHANDISE", "ORDER ONLINE", "LEARN MORE", "BECOME A RESELLER", "SEE OUR LOCATIONS" — tidak diklik, tidak dibangun sebagai halaman.
- Isi bar audio (tidak dimainkan) — tidak dibangun.
- Tujuan tautan footer "TERMS AND CONDITIONS", "INSTAGRAM", "FACEBOOK", "YELP" — tidak diklik, tidak dibangun sebagai halaman.
- Tampilan selain desktop: not verified.
