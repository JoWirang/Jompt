# Laporan Beda — BeaconStack East (gabungan No. 475)

Perbandingan antara situs asli (laporan inspeksi batch 55) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Eyebrow "The 7-in-1 app" | Terlihat sekali (setelah scroll ke atas); TIDAK terlihat pada load kedua — kontradiksi dua arah | Ditampilkan seperti pada load pertama | Tidak — kontradiksi dicatat dua arah di spesifikasi |
| 2 | Homepage | Hero | "WhatsApp for construction" sangat besar dan tebal; ilustrasi telepon kuning, monitor biru, balon chat, lencana AI ungu, helm putih | Judul sama; ilustrasi diganti placeholder berlabel | Tidak — gambar asli tidak tersedia |
| 3 | Homepage | Strip logo | Logo klien berulang dalam pita horizontal, diduga marquee; gerakan tidak terverifikasi | Baris nama klien statis (tidak dianimasikan) | Tidak — gerakan tidak terverifikasi |
| 4 | Homepage | Dialog consent (Axeptio) | "Hi there! We respect your privacy" + "I want to choose" / "OK!"; muncul setelah scrolling | Tidak ada di build | Tidak — dialog consent tidak pernah direplika |
| 5 | Homepage | Pop-up "More of a visual learner?" | Muncul setelah scrolling | Tidak ada di build | Tidak — pop-up tidak direplika |
| 6 | Homepage | Tombol "Manage your preferences about cookies" / "Continue without consent" | Terlihat (kuning, kiri bawah / melayang) | Tidak ada di build | Tidak — bagian dari consent, tidak direplika |
| 7 | Homepage | Gambar pending | 54 gambar masih pending pada load pertama; strip logo sempat tampil sebagai pita kuning kosong; area biru pucat di atas footer sempat kosong | Placeholder berlabel langsung | Tidak — tampilan load bukan animasi yang didokumentasikan |
| 8 | Homepage | Hover ("Pricing", "Free trial") | Tidak ada perubahan yang terlihat | Tidak ada perubahan | Tidak |
| 9 | Pricing | Judul halaman | Berbahasa Prancis: "Un tarif adapté à votre taille - BeaconStack East" (isi berbahasa Inggris) | Judul halaman build "Pricing"; judul Prancis dicatat di spesifikasi §11/§12 | Tidak — judul Prancis hanya dicatat, bukan dibangun sebagai judul |
| 10 | Pricing | Paket | Solo $0, Pro $25, Enterprise "Let's talk about it!" + FAQ | Sama | Tidak |
| 11 | Semua | Redirect | beaconstackeast.example → beaconstackeast.example | Build memakai konten URL final | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Ilustrasi hero dan gambar-gambar lain: diganti placeholder berlabel; tidak ada gambar asli di build.
- Gerakan marquee strip logo: tidak terverifikasi antar tangkapan layar dan tidak ada keyframes marquee di CSS; strip dibangun statis.
- Dialog consent Axeptio, tombol "Manage your preferences about cookies", tombol "Continue without consent", dan pop-up "More of a visual learner?": tidak pernah direplika di build.
- Judul halaman Pricing berbahasa Prancis: hanya dicatat di spesifikasi, tidak dibangun sebagai judul halaman.
