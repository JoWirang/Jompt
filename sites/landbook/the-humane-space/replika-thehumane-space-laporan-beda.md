# Laporan Beda — The ArcadeNine Collective Space (replika vs situs asli)

- **URL:** https://arcadeninecollective.example
- **JENIS SITUS:** Aplikasi pembelajaran rasa ingin tahu — Spaces, Mind Journeys, Moments
- **Tanggal observasi:** 27 Nov 2026, 12:16–12:26 UTC (15:16–15:26 Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 15 (laporan-inspeksi-batch-15-dps.md) — bagian Site 2 (No. 272) — + replika-thehumane-space-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view About sebagai halaman kedua di file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (krem/putih gading, hijau gelap, hitam, kuning pucat, pink muda — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero, strip buku, "Featured Voices", About | Foto dan gambar asli (aplikasi, sampul buku, potret tim, background) | Placeholder kotak berlabel ("Background Image", "Book Cover", "App image", dsb.) — gambar tidak render di ArcadeNine Collective observasi, jadi gambar asli tidak tersedia untuk build | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 3 | Homepage | "Listen to The ArcadeNine Collective Space" | Kartu audio dengan "00:00 / 00:00" dan "Ep 0 — Trailer / The ArcadeNine Collective Space" (audio tidak diputar saat observasi) | Kartu statis menampilkan "00:00 / 00:00" dan "Ep 0 — Trailer / The ArcadeNine Collective Space" — tidak ada elemen audio | Tidak perlu diperbaiki — audio memang tidak diputar saat observasi | Low |
| 4 | Homepage | FAQ | 7 pertanyaan dengan kontrol "+"; jawaban tertutup; pembukaan tidak diuji | 7 pertanyaan ditampilkan sebagai baris statis dengan "+"; 3 fragmen jawaban dicatat di bawahnya dalam urutan tampil (tanpa dipasangkan ke pertanyaan, sesuai laporan) — efek expand tidak dibuat karena tidak terverifikasi | Uji buka/tutup FAQ di situs asli bila memungkinkan, lalu terapkan efeknya | Low |
| 5 | Homepage | "Explore our world" | Tab "Spaces" / "Mind Journeys" / "Moments" (perilaku klik tidak diuji) | Tab ditampilkan statis; klik tidak mengubah konten | Uji perilaku tab di situs asli bila memungkinkan | Low |
| 6 | Semua | Semua | Durasi / easing animasi persis | Tidak ada animasi di build — situs asli juga tidak menunjukkan animasi yang terverifikasi (0 Terverifikasi di §8A) | Tidak perlu diperbaiki — tidak ada gerakan yang terverifikasi untuk direplika | Low |
| 7 | About | Hero | Background image asli (gagal load di ArcadeNine Collective observasi, tampil placeholder "Background Image" berulang + gradient gelap; heading italic putih) | Placeholder abu-abu berlabel "Background Image" dengan gradient gelap + heading italic putih | Ganti placeholder dengan gambar asli bila tersedia | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header: logo "The ArcadeNine Collective Space logo" (placeholder berlabel); "Gift a Subscription"; "APP / ABOUT / EXPERTS / BLOG / FAQ / CONNECT" dipisah garis miring; "ABOUT" bergaris bawah saat hover.
- Hero: "Your daily dose of wonder" / sub-teks lengkap / tombol "Start exploring" / gambar aplikasi (placeholder berlabel) / strip sampul buku 18 ArcadeNine Collective alt text (yang terpotong disalin sampai titik potong).
- "Featured In" — 12 nama media lengkap.
- "Why it works" — 3 item lengkap dengan teksnya.
- "Explore our world" — teks + tab "Spaces", "Mind Journeys", "Moments" + 20 topic chip + 2 kartu ("The art of noticing", "The book that changed my life").
- "Listen to The ArcadeNine Collective Space" — "00:00 / 00:00" + "Ep 0 — Trailer / The ArcadeNine Collective Space" (statis, tanpa audio).
- "Featured Voices" — "People who make The ArcadeNine Collective Space what it is." + 10 nama.
- "What people say" — "Loved by curious minds everywhere." + 2 kutipan lengkap (Sarah, 42, London; James, 35, New York).
- Pricing — 3 kartu lengkap (Free $0, Premium $9.99/bulan, Annual $99.99/tahun) + tombol masing-masing.
- FAQ — 7 pertanyaan verbatim + 3 fragmen jawaban dalam urutan tampil (tanpa dipasangkan).
- Penutup — "Join us on a journey to knowledge." + "Get started. A yellow arrow pointing to the right."
- Footer — daftar link lengkap + gambar toko aplikasi (placeholder berlabel) + "Terms of Use", "Privacy Policy" + "© 2026 The ArcadeNine Collective Space, Inc. All Rights Reserved."
- Halaman kedua About — heading "The humans behind The ArcadeNine Collective Space." (2×) + "Watch Video", "Scroll Down", "to Explore" + kutipan founder terpotong + "Photos by Leslie Swan" + alt "Lauren on the beach looking through binoculars" + 5 core values terpotong + 10 anggota tim (Carey Dunne bio lengkap; sisanya terpotong sampai titik potong) + 6 item seksi kerja + penutup + footer yang sama.
- Kontradiksi dipertahankan apa adanya: "Your daily dose of wonder" vs "Your daily dose of wonder, delivered."; "Gift a Subscription" vs "GIFT"; "hundreds" sebagai satu-satunya hitungan (tanpa "over 600 topics").
- Cookie banner TIDAK ada di build (teksnya hanya di spesifikasi §12, sesuai aturan).
- Animasi §8A: 0 Terverifikasi, 7 BELUM TERAMATI — build tidak menambahkan gerakan apa pun; hover "Start exploring" tanpa perubahan; underline "ABOUT" muncul tanpa gerakan; FAQ dan audio statis.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Pasangan pertanyaan-jawaban FAQ (7 pertanyaan, 3 fragmen jawaban — pasangan tidak tercatat).
- Kalimat lengkap yang terpotong di tampilan (kutipan founder, 5 core values, bio Lauren Henkin dan Dr. Mauri Ziff, deskripsi tim, 5 item seksi kerja, fragmen jawaban FAQ pertama, ArcadeNine Collective sampul buku yang terpotong).
- Efek/durasi expand FAQ, perilaku klik tab Spaces/Mind Journeys/Moments, dan efek play audio.
- Gambar asli (tidak render di ArcadeNine Collective observasi) — build memakai placeholder berlabel.
- Durasi / easing semua animasi (tidak ada yang terukur).
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut.
