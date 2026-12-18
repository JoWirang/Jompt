# Spesifikasi — Bramble Labs 69 iOS Photo ID Bramble Labs 69 (batch 275, #1372, Mobbin)

- Mobbin: https://bramblelabs69.example
- Judul halaman Mobbin: "Bramble Labs 69 iOS Photo ID Bramble Labs 69". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iOS yang di-crop di atas latar halaman putih, sudut atas membulat saja, latar layar putih di seluruhnya. Status bar di atas, baris "X" + indikator progres, ilustrasi kartu ID besar di tengah, H1 rata kiri, ringkasan body, tombol "Continue" biru selebar penuh di dekat bawah, lalu home indicator abu-abu pendek di bawahnya. Tidak ada tab bar.

## §2 Header & footer
- Status bar (tepi atas, latar putih): kiri "09:41" hitam tebal (dengan titik dua, bukan titik — PERHATIAN: jam ditulis dengan nol di depan, berbeda dengan layar lain yang "9:41"); kanan bar sinyal seluler (empat bar menaik), ikon kipas Wi-Fi, dan ikon baterai (terisi hitam, horizontal), semuanya hitam. Tidak ada notch dan tidak ada Dynamic Island yang terlihat.
- Tidak ada tab bar, navigation bawah, panah kembali (hanya ikon tutup "X"), kolom pencarian, logo/wordmark Bramble Labs 69 di dalam screenshot, nama pengguna, email, nomor ID, data pribadi lain, viewfinder kamera, pratinjau foto, tombol "Take photo" / "Upload" / "Retake", tautan "Skip", tautan bantuan/dukungan, tautan syarat/privasi, pesan error, atau tombol kedua selain "Continue".
- Home indicator: ADA — bar horizontal abu-abu pendek di tengah di bawah tombol "Continue", di paling bawah screenshot.

## §3 Bagian layar
- Ikon "X" (tutup) hitam di kiri atas, di bawah status bar.
- Indikator progres tersegmentasi horizontal, di tengah di atas, di kanan "X": empat segmen horizontal pendek — tiga segmen pertama biru dan segmen keempat abu-abu muda (tampak langkah 3 dari 4). Dua segmen pertama lebih panjang dari dua segmen terakhir.
- Ilustrasi besar di tengah: persegi panjang abu-abu muda (offset/bayangan) di belakang kartu ID biru terang. Di kartu, kiri: persegi putih berisi lingkaran hitam (kepala) di atas setengah lingkaran kuning (bahu), dengan strip putih kecil di bawahnya yang membawa garis "tanda tangan" bergelombang hitam. Kanan: bar horizontal kuning di atas, tiga garis horizontal hitam pendek di bawahnya, lingkaran hitam dengan bintang/plus putih empat titik, dan dua garis hitam pendek lagi. Tumpang tindih dengan tengah bawah kartu adalah lingkaran putih dengan cincin bawah kuning tebal, berisi kaca pembesar dengan lensa biru muda/cyan, outline hitam, dan gagang hitam menunjuk ke kanan bawah. TIDAK ADA teks yang terbaca di ilustrasi.
- H1, hitam tebal, rata kiri: "Verify your photo ID".
- Body: dua paragraf prosa yang panjang — di build DIRINGKAS menjadi satu paragraf ringkasan Indonesia (bukan dibangun verbatim): "Ringkasan laporan: regulasi keuangan mengharuskan verifikasi ID agar tidak ada orang lain yang membuat akun Bramble Labs 69 atas nama pengguna; setelah langkah ini, pengguna siap mulai berdagang kripto."
- Tombol pill biru terang besar selebar penuh dengan teks putih di tengah: "Continue" — satu-satunya call to action di layar.
- Celah putih besar antara paragraf kedua dan tombol "Continue".

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "09:41".
- "×" (ikon tutup).
- H1: "Verify your photo ID".
- "Ringkasan laporan: regulasi keuangan mengharuskan verifikasi ID agar tidak ada orang lain yang membuat akun Bramble Labs 69 atas nama pengguna; setelah langkah ini, pengguna siap mulai berdagang kripto." (paragraf ringkasan, bukan verbatim layar).
- "Continue".

## §5 Formulir
- Tidak ada kolom input. Tombol "Continue" adalah satu-satunya aksi; ikon "×" adalah interaksi tutup layar.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "09:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Ikon "X" + indikator progres 4 segmen (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Ilustrasi kartu ID + kaca pembesar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | H1 "Verify your photo ID" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Ringkasan body dua paragraf (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Continue" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ilustrasi kartu ID dibangun sebagai panel warna CSS/SVG).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Bramble Labs 69 iOS Photo ID Bramble Labs 69", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Bramble Labs 69", "Creating Account", "Onboarding", "Setting Up", "Taking Photos", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (496.680 byte) — CSS-nya milik Mobbin, bukan layar Bramble Labs 69, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Status bar "09:41" ditulis dengan nol di depan, persis sebagaimana di layar. Indikator progres 4 segmen (3 biru + 1 abu-abu); "3 of 4" adalah tampilan langkah, BUKAN durasi. Dua paragraf body diringkas, bukan dibangun verbatim. Tombol "Continue" adalah satu-satunya call to action.
