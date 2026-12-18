# Laporan Beda — RelayFlow Works (gabungan No. 539)

Perbandingan antara situs asli (laporan inspeksi batch 68) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Logo "RelayFlow Works", "About" / "Features" / "Process", pill hijau "DOWNLOAD NOW" | Sama, verbatim; tautan berupa anchor internal (#about-sect, #features-sect, #process-sect) | Tidak |
| 2 | Homepage | Hero | Foto langit biru layar penuh, "Better matches." / "Better outcomes.", subheadline, pill "DOWNLOAD NOW" | Headline + subheadline + tombol sama; foto diganti placeholder berlabel [GAMBAR] | Tidak — foto asli tidak tersedia |
| 3 | Homepage | Tailored for you | "Tailored / for / you." (you. digarisbawahi kuning), teks, kolase 4 foto, chevron "⌄⌄" | Sama; kolase berupa 4 placeholder [Foto] | Tidak — foto asli tidak tersedia |
| 4 | Homepage | Seksi fitur pinned | 5 slide berganti satu per satu saat scroll, seksi tetap pinned; rail samping maju 02 → 03 → 04 → DONE; kadang satu slide terlewat dalam sekali scroll penuh | Seksi pinned (sticky 100vh) dengan swap slide + mockup ponsel + rail yang maju mengikuti posisi scroll | Tidak — swap bersifat scroll-driven, tanpa durasi; perilaku "slide terlewat" adalah artefak scroll, bukan gerakan yang dibangun |
| 5 | Homepage | Mockup ponsel | Foto wanita/latar kuning + bar "SWIPE" + LIKE/DISLIKE + "Michael Lippers"; chip terapi; hati merah; video call | Sama sebagai placeholder/konten statis (bar SWIPE, pill LIKE/DISLIKE, chip dengan centang, hati, video call) | Tidak — foto asli tidak tersedia |
| 6 | Homepage | Proses | "How does / the process work?", 3 kartu (Therapists' Database, Tailored to you, Connect When You're Ready) | Sama, verbatim; teks terpotong diakhiri "…" | Tidak — kelanjutan tidak teramati (§12) |
| 7 | Homepage | PLAY VIDEO | Thumbnail wanita berbicara + tombol play di tengah; tidak diputar | Thumbnail hitam + tombol play statis + label "Video placeholder — a woman speaking (thumbnail only)"; tidak memutar apa pun | Tidak — isi video tidak teramati |
| 8 | Homepage | Confidential/Personal | "CONFIDENTIAL" / "PERSONAL" + 3 kalimat | Sama, verbatim | Tidak |
| 9 | Homepage | Verifikasi | "Thoroughly Verified Therapists…", 3 butir verifikasi, segel "VERIFIED BY" | Sama, verbatim; segel berupa lingkaran hijau "VERIFIED BY" | Tidak |
| 10 | Homepage | Download | Badge Google Play dan App Store (eksternal, tidak dibuka) | Label teks statis "Google Play" / "App Store", bukan tautan aktif | Tidak — toko eksternal tidak dibuka |
| 11 | Homepage | Footer | Panel hitam membulat, tautan, hello@relayflowworks.example, pill DOWNLOAD NOW, PRIVACY POLICY, TERMS, "© RelayFlow Works, 2023" | Sama, verbatim | Tidak |
| 12 | Homepage | First paint | Load pertama putih kosong ~5 detik baru hero muncul | Tidak dibangun; halaman langsung tampil | Tidak — baris §8A nomor 1 berstatus BELUM TERAMATI (loading) |
| 13 | Homepage | Hover DOWNLOAD NOW | Pill berubah hijau terang menjadi navy gelap/hitam (observasi browser); CSS mencatat .button:hover latar medium-sea-green | Tanpa efek hover (pill tetap hijau terang) | Tidak — baris §8A nomor 3 berstatus BELUM TERAMATI; warna hover bertentangan dua arah (§11) |
| 14 | Semua | Scroll reveal | Heading dan foto muncul saat di-scroll ke pandangan | Fade-in stand-in 0,6 detik via IntersectionObserver | Tidak — durasi asli "tidak tercatat", nilai stand-in diungkap di §11 |
| 15 | Semua | Animasi §8A | 2/4 Terverifikasi; semua durasi "tidak tercatat" | Hanya seksi pinned scroll-driven dan reveal yang diimplementasikan; first paint dan hover tidak dibangun | Tidak |
| 16 | Semua | Teks terpotong | Beberapa kalimat terpotong di tepi viewport ([truncated]) | Dibangun sampai kata lengkap terakhir yang terlihat, diakhiri "…" sebagai penanda pemotongan | Tidak — kelanjutan tidak teramati (§12) |
| 17 | Semua | Cookie / pop-up / chat | Tidak ada cookie modal, pop-up, atau chat widget yang teramati | Tidak ada di build | Tidak |
