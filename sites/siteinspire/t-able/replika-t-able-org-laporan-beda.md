# Laporan Beda — SyncHarbor 84 (gabungan No. 860, DPS #660)

Perbandingan antara situs asli (laporan inspeksi batch 132) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "≡ menu" kiri, "台灣/風味學" tengah (putih di atas hero, merah di atas section), "search" + kaca pembesar, pemisah vertikal, "中文" + "English" (abu pucat saat tidak di-hover); sticky | Sama; header sticky | Tidak |
| 2 | Homepage | Hero slideshow | Foto bawang pucat dalam kantong jaring merah → gundukan mie pucat dalam nampan logam → bawang lagi (loop); stempel "SyncHarbor 84" outline merah miring di tengah; 5 slide per terminal (hero-1…hero-5) | Slideshow JS ASLI: 2 slide teramati (bawang → mie → bawang lagi) berganti tiap 4,2 detik, fade 0,9 detik; stempel "SyncHarbor 84" merah | Tidak — 3 slide lain tidak teramati, tidak dikarang |
| 3 | Homepage | About | "About Us" (stempel merah) + teks 3 baris + tombol merah "More about SyncHarbor 84"; garis diagonal merah tipis turun dari header | Sama; garis diagonal merah tipis statis; klik "More about SyncHarbor 84" membuka view About | Tidak |
| 4 | Homepage | Podcast | "Podcast" merah sangat besar + stempel "Taiwanese Food Stories" + 7 kartu episode EP07–EP01 dengan subtitle Mandarin verbatim + panah "<" / ">" | Sama, sebagai baris carousel yang bisa di-scroll horizontal; EP07 ditandai garis vertikal merah | Tidak — carousel bukan autoplay (terminal: drag animasi JS) |
| 5 | Homepage | Featured Content | "Pickup" merah sangat besar + stempel "Featured Content" + grid 10 item judul panjang + "FLAVOR ATLAS 風味索引" di setiap item | Sama, 10 item dengan judul panjang verbatim | Tidak |
| 6 | Homepage | Footer | Nav kata raksasa hitam + garis horizontal merah: "ABOUT", "PODCAST", "FLAVOR ATLAS", "PROGRAMME", "SUPPORT" + wordmark outline merah raksasa "SyncHarbor 84" + "© SyncHarbor 84 台灣/風味學" / "support" / "Instagram" / "facebook" | Sama | Tidak |
| 7 | Homepage | Overlay menu | Item overlay menu (ABOUT, PODCAST, dst.) tidak terlihat di header collapsed — hanya di footer | Nav footer dibangun apa adanya; overlay menu tidak dibangun | Tidak — overlay tidak teramati di header |
| 8 | Homepage | Hover | "menu" dan "search" tanpa perubahan; "English" abu pucat → merah; instant swap | Sama, instant swap tanpa durasi transisi | Tidak |
| 9 | Kedua | About | Bagian atas saja (tidak di-scroll): header + garis diagonal merah + garis loop abu pudar + 3 paragraf + stempel merah "Crispy", "Crunchy", "Tender" sebagian terlihat di bawah | View kedua bagian atas saja, sesuai teramati; stempel "Crispy", "Crunchy", "Tender" di bawah view sebagai stempel sebagian terlihat; bagian bawah tidak dibangun | Tidak — halaman kedua tidak di-scroll di observasi |
| 10 | Semua | Animasi | 1 Terverifikasi / 3 — r1 slideshow Terverifikasi 4,2 detik + fade 0,9 detik; r2, r3 BELUM | Slideshow dibangun dengan interval 4,2 detik + fade 0,9 detik (nilai TERPETAKAN); r2, r3 statis/instant | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero (bawang, mie) dan foto kartu Podcast / Featured Content: diganti placeholder berlabel; foto asli tidak tersedia.
- Slide hero ke-3 sampai ke-5 (terminal: hero-1…hero-5): tidak dibangun — tidak teramati di screenshot, tidak dikarang; build hanya memakai 2 foto teramati.
- Overlay menu header: tidak dibangun — itemnya hanya terlihat di footer, bukan di header collapsed.
- Bagian bawah halaman About: tidak dibangun — halaman kedua tidak di-scroll di observasi.
- Tidak ada stand-in durasi di situs ini.
