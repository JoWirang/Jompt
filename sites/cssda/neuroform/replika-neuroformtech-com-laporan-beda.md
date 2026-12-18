# Laporan Beda — Synapse Forge (gabungan No. 611)

Perbandingan antara situs asli (laporan inspeksi batch 83) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Pointer parallax + live coordinate readout | Bentuk 3D/label mengambang bergeser mengikuti pointer; read-out "621 Y" / "X 234" update live | Parallax JS mengikuti pointer (tanpa durasi); read-out koordinat update live mengikuti pointer, nilai awal "621 Y" / "X 234" | Tidak — §8A Terverifikasi, "tidak tercatat"; r1 KANDIDAT terminal-only |
| 2 | Homepage | Hover ABOUT scramble | Label sempat menampilkan huruf acak "ABYHG" sebelum kembali ke "ABOUT" | Hover ABOUT menjalankan scramble JS yang berakhir kembali ke "ABOUT" | Tidak — §8A Terverifikasi, "tidak tercatat"; r2 KANDIDAT terminal-only |
| 3 | Homepage | Hover GET IN TOUCH | Hover diterapkan, tanpa perubahan warna terlihat | Hover state tanpa perubahan warna | Tidak — §8A BELUM |
| 4 | Homepage | Hover Model 1 | Hover mengembalikan "not_visible", tidak ada efek yang bisa dicatat | Tombol Model 1 tanpa efek hover | Tidak — §8A BELUM |
| 5 | About | Angka tiket berubah antar screenshot | Angka berubah antar screenshot ("57", "83", "182", … lalu set lain) | Build menampilkan satu set saja, set pertama: "57", "83", "182", "76", "58", "70", "82", "268" | Tidak — §8A BELUM; set pertama dinyatakan di §11 spec dan di sini |
| 6 | About | Scroll reveal bar krem miring | Satu bar krem miring sangat besar mengisi layar saat scroll melewati section hitam | Bar krem miring tampil saat section masuk view (tanpa durasi) | Tidak — §8A Terverifikasi, "tidak tercatat"; r6 KANDIDAT terminal-only |
| 7 | Homepage | Hero | "Synapse Forge®" / "ABOUT" / "INDEX" / "GET IN TOUCH"; "BUILT IN SOLITUDE" / "WORN IN THE NAME OF YOUR HEALTH"; "Choose a model", "Model 1/2/3" (Model 2 aktif), "View in 3D"; "EXTREME ALTITUDE", "ACTIVE ASSISTANCE", "LAYER ENGAGED", "ADAPTIVE OXYGEN SUPPORT", "ALTITUDE RANGE", "2 500 — 6 500"; "RESPIRATION SHELL" / "WEARABLE MEDICINE"; H1 "NEURO / LAYERED INTELLIGENCE / ●SYSTEM" | Dibangun apa adanya; bentuk 3D sebagai placeholder berlabel (tengkorak tembus cahaya + masker halftone); "Model 2" aktif | Tidak |
| 8 | About | Tiket | "ABOUT" di atas tiket krem; "OXYGEN" / "RESPIRATION LAYER"; paragraf "ENGINEERED TO ASSIST THE LUNGS …"; "2026" dan "ROLL THE TICKET" di tepi bawah | Dibangun apa adanya; "ROLL THE TICKET" sebagai teks tanpa aksi roll | Tidak — "ROLL THE TICKET" tidak diklik (§11) |
| 9 | About | Daftar bernomor 01–08 | Daftar kata bernomor 01 FILTRATION s.d. 08 STANDBY, verbatim (§7 spec); kata heading 07 tidak tercapture | Dibangun verbatim; baris 07 tanpa kata heading (tidak dikarang) | Tidak — §12 |
| 10 | About | Heading + gauge | "ASSISTED OXYGEN SATURATION" / "ADAPTIVE AIRFLOW REGULATION" / "DYNAMIC AIR INTAKE CONTROL"; gauge "19" merah; "EN 149", "001", "002", "003"; paragraf "THE Synapse Forge RESPIRATION INTERFACE ENHANCES …" | Dibangun apa adanya; gauge "19" statis | Tidak |
| 11 | About | Foto + baris | Foto bernuansa merah caption "0003.PNG", "0024.PNG", "0010.PNG"; baris "YOU MIGHT BE THE NEXT ONE" | Foto sebagai placeholder berlabel dengan caption verbatim | Tidak |
| 12 | About | Section hitam modul | "OPEN ◆ ◆ ◆ THE 3 HIDDEN MODULES", "REVEAL A SECRET ANIMATION", "OXYGEN DELIVERY FRAMEWORK", diagram tiga cabang, "HIDDEN MODULES" | Heading dan teks dibangun; isi modul tersembunyi dan animasi rahasia tidak dibangun | Tidak — §12 |
| 13 | Semua | Cookie banner | Tidak ada cookie banner di homepage maupun About | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Parallax + read-out koordinat (§8A baris 1, Terverifikasi, "tidak tercatat"): tidak ada durasi/easing CSS — digerakkan JS; build memakai JS pointer tanpa durasi yang diklaim.
- Scramble ABOUT (§8A baris 2, Terverifikasi, "tidak tercatat"): murni JS, tanpa durasi CSS; build memakai scramble JS yang berakhir ke "ABOUT".
- Angka tiket (§8A baris 5, BELUM): konten berubah antar load; build menampilkan set pertama saja ("57", "83", "182", "76", "58", "70", "82", "268"), dinyatakan di §11.
- Reveal bar krem miring (§8A baris 6, Terverifikasi, "tidak tercatat"): halaman About tidak diunduh di inspeksi terminal; build menampilkan bar saat masuk view tanpa durasi.
- "OPEN THE 3 HIDDEN MODULES" / "REVEAL A SECRET ANIMATION" tidak dibuka — isi modul dan animasi rahasia tidak dibangun (§12).
- Daftar "05 SENSING" terpotong, bagian bawah tiket terpotong, kata heading 07 tidak tercapture — tidak dilengkapi (§12).
- Bentuk 3D tengkorak/masker dan foto About adalah placeholder berlabel, bukan aset asli.
