# Laporan Beda — VantageGrid House (replika vs situs asli)

- **URL asli:** https://vantagegridhouse.example
- **Halaman kedua:** Projects (https://vantagegridhouse.example)
- **Tanggal observasi:** 27 Nov 2026, Env 1

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

- Splash dipercepat: logo kuda oval lalu hero muncul dalam sekitar 1,5 detik di replika (asli: layar putih dengan logo kuda lalu hero muncul; waktu tidak diukur persis).
- Logo kuda memakai placeholder berlabel "[logo kuda]" (teks dalam oval bergaris) — bukan gambar logo asli; tidak ada aset gambar eksternal.
- Video dan gambar proyek asli diganti placeholder poster berlabel (mis. "[poster: DOM ESTERRA SUMMER]"); semua video asli melaporkan "Unable to play media." sehingga tidak ada gerakan video di replika — sesuai status BELUM TERAMATI.
- Preview gambar saat hover memakai placeholder berlabel (mis. "[preview: AURELLE ADDICT — gambar pink motion-blur]"); hanya Aurelle Addict yang warna preview-nya tercatat ("gambar pink motion-blur"), preview judul lain memakai placeholder netral tanpa warna yang dikarang.
- Efek parallax scroll disederhanakan: kolom grid bergerak dengan kecepatan berbeda lewat transformasi CSS berdasarkan posisi scroll; hero memakai posisi sticky. Laju dan offset persis kolom asli tidak tercatat.
- Titik hitam penanda halaman aktif: di replika, titik muncul di bawah "PROJECTS" saat view Projects aktif; di view homepage tidak ada titik (item nav yang ditandai di homepage tidak tercatat di laporan — tidak dikarang).
- Item nav "TALENTS", "SERVICES", "INSIGHTS", "CONTACT" tidak difungsikan di replika (halaman-halaman itu tidak diobservasi; hanya "PROJECTS" yang membuka view kedua).
- Tombol "X" pada kartu pop-up "Our recent book" tidak difungsikan di replika (asli: kartu tidak ditutup saat observasi).

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim: "TALENTS", "PROJECTS", "SERVICES", "INSIGHTS", "CONTACT"; "Our recent book" / "A Comparative Analysis of Carbon Impact in Production" / "X"; "CRAFTING CULTURE"; "An AI Production House for luxury brands, where craft meets technology to reimagine how stories are told."; "SCROLL TO EXPLORE"; 22 judul proyek homepage; 22 judul + baris kategori di halaman Projects ("Luxury AI Production Projects | VantageGrid House Production House").
- Tidak ada footer di build (tidak ada teks footer di data homepage).
- Hover judul proyek: judul berubah dari abu pucat menjadi hitam solid dan preview muncul/membesar di kanan.
- Kontradiksi dipertahankan: homepage "MAISON VERRE GRASSE II" vs Projects "MAISON VERRE GRASSE SOCIAL QUEST II"; "GLIMMER TECH IA FASHION" memakai "IA" sementara situs menyebut dirinya "AI Production House"; daftar Projects tidak menambah judul baru, hanya baris kategori.
- §8A: 3 Terverifikasi (splash, scroll parallax, hover judul), 1 BELUM TERAMATI (gerakan video).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Gerakan video homepage (semua video "Unable to play media."; poster ditampilkan sebagai ganti).
- Judul tab homepage (tidak tercatat di laporan).
- Warna preview gambar hover untuk judul selain Aurelle Addict.
- Durasi / easing semua animasi: tidak tercatat.
