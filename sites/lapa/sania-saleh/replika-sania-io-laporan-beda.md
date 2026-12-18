# Laporan Beda — Klara Holm 53 (gabungan No. 423)

Perbandingan antara situs asli (laporan inspeksi batch 45 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Top bar | "SS+CO" kiri; "WORK / INFO / CONTACT" tengah; "X" dan jam live "LDN 19:23" kanan | Sama, verbatim; jam live memakai jam London asli | Tidak |
| 2 | Homepage | Jam live | "LDN 19:23" → "LDN 19:24" → "LDN 19:25" teramati; tick per detik (interval JS 1000ms), tampilan berubah per menit, titik-dua berkedip tiap detik | Sama — jam diperbarui tiap 1 detik (1000ms, terukur dari `js/clock.js`), tampilan per menit, titik-dua berkedip tiap detik | Tidak |
| 3 | Homepage | Hero | Headline serif besar campuran italic/roman "Crafting purposeful ideas, interfaces and identities"; foto potret kecil kiri, foto kolase besar kanan (turtleneck oranye, grafik lingkaran bergaris hitam-putih); "—— Klara Holm 53 ——"; "let's work together / GET IN TOUCH →" | Sama, verbatim; foto berupa placeholder netral abu-abu; lingkaran bergaris hitam-putih berupa elemen dekoratif | Tidak — lihat "Yang tidak bisa direplika" |
| 4 | Homepage | Panel daftar | Panel hijau-mint pucat: "Projects", "Essays", "Talks", "Grants"; 3 proyek 2024 ("Sign up"/"Download"); 14 esai dengan tahun + judul + kata topik; 2 talks 2024; "View all"; panah "↗" di tiap baris | Sama, verbatim, sebagai teks yang dapat dibaca | Tidak — lihat "Yang tidak bisa direplika" |
| 5 | Homepage | Paragraf area daftar | "We are an organization focused on redefining the evolving landscape of work in the 21st century. Through research and collaboration, we explore trends like remote work, gig economies, and automation, aiming to help organizations and individuals thrive in a flexible, inclusive, and tech-driven environment." | Sama, verbatim, sebagai paragraf di atas daftar Projects | Tidak |
| 6 | Homepage | Esai terpotong | "2020 The role of freelancing in the new economy as a double-edged swor[d] Freelance" [terpotong] | Sama, ditampilkan dengan penanda [terpotong], kata terakhir tidak dilengkapi | Tidak |
| 7 | Homepage | Grants | Heading "Grants" terlihat; entri di bawahnya [terpotong] / tidak terbaca | Heading "Grants" saja, tanpa entri | Tidak — entri tidak dikarang |
| 8 | Homepage | Gambar persegi kecil | Bagian gambar-gambar persegi kecil dengan label; label tidak terbaca | Placeholder persegi tanpa label | Tidak — label tidak dikarang |
| 9 | Homepage | Blok gelap | Blok gelap "let's work together" | Sama, verbatim, dengan tautan "GET IN TOUCH →" | Tidak |
| 10 | Homepage | Footer | Footer ada, teksnya tidak dikutip dalam laporan | TIDAK dibangun | Tidak — teks footer tidak terverifikasi |
| 11 | Homepage | Scroll reveal | Foto + panel daftar fade/slide masuk saat masuk viewport; durasi tidak tercatat | Fade/slide memakai animasi 0,6 detik sebagai stand-in simulasi (nilai asli tidak tercatat) | Tidak — lihat "Yang tidak bisa direplika" |
| 12 | Homepage | Hover nav | Hover "WORK"/"INFO": tidak ada perubahan terlihat | Tidak ada perubahan hover yang dibangun | Tidak |
| 13 | Homepage | Klik WORK | Kembali ke atas halaman (jangkar sama-halaman, tanpa URL baru) | Tautan "WORK" mengarah ke jangkar `#work` di file yang sama | Tidak |
| 14 | Homepage | Cookie banner | Tidak ada banner cookie yang teramati | TIDAK dibangun | Tidak |
| 15 | Homepage | INFO / CONTACT | Halaman INFO dan CONTACT tidak dibuka | Tautan data-dead | Tidak — halaman tidak terverifikasi |

## Yang tidak bisa direplika (dan kenapa)

- Scroll reveal: tidak ada animasi scroll-reveal di CSS situs (satu-satunya transisi situs ini 300ms box-shadow/border-color pada kartu — bukan reveal). Build memakai animasi fade/slide 0,6 detik sebagai stand-in simulasi; §8A #2 tetap "tidak tercatat".
- Foto asli tidak bisa dipakai di file mandiri — build memakai placeholder netral abu-abu; teks daftar yang aslinya dirender DI DALAM gambar dibangun sebagai teks yang dapat dibaca (terkonfirmasi di terminal: ~30 file gambar proyek di HTML; teks "Projects"/"Essays"/judul esai tidak ada sebagai teks halaman).
- Warna hijau-mint panel tidak terukur sebagai hex dari CSS situs (tidak ada hex hijau-mint di file CSS) — build memakai nama warna deskriptif; nilai hex panel tidak dikarang.
- Entri "Grants" dan label gambar persegi kecil tidak terbaca di tangkapan layar — tidak dikarang, hanya dicatat §12.
- Teks footer tidak dikutip dalam laporan — footer tidak dibangun, tidak dikarang.
- Halaman INFO dan CONTACT tidak dibuka — tautannya data-dead di build.
- Tidak ada banner cookie di situs asli — tidak dibangun.
