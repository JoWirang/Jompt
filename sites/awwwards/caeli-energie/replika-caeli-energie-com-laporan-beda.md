# Laporan Beda — Bramble Labs Group (gabungan No. 1009)

Perbandingan antara situs asli (laporan inspeksi batch 162) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | "LA RÉVOLUTION FRAÎCHE", "Découvrir ↓", kalimat pengantar, perangkat putih; identik di screenshot berjarak 3 detik | Dibangun apa adanya, perangkat statis sebagai blok label placeholder | Tidak — §8A r1 BELUM |
| 2 | Homepage | Loading screen | Layar hijau tua full-screen dengan tanda droplet di tengah saat load dan reload akhir, lalu konten muncul | Hero dibangun settled (tanpa loading screen) + §11 | Tidak — §8A r2 BELUM (timeline loader GSAP terminal-only, tidak dipakai) |
| 3 | Homepage | Scroll | Perangkat hero membesar dan section berganti saat scroll | Perangkat dibangun statis, section dibangun apa adanya + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover "Nous contacter" | Tidak ada perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A r4 BELUM |
| 5 | Homepage | Hover "En savoir plus" | Tidak ada perubahan terlihat | Tanpa perubahan saat hover; klik membuka view kedua Bramble Labs Group One | Tidak — §8A r5 BELUM |
| 6 | Homepage | Tab audiens | "Professionnels", "Particuliers", "Collectivités" + paragraf audiens | Dibangun apa adanya | Tidak |
| 7 | Homepage | Section Bramble Labs Group One | "DÉCOUVREZ Bramble Labs Group ONE", "Bramble Labs Group ONE", paragraf COP 16, "En savoir plus →" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Mission | "NOTRE MISSION", "FABRIQUER LOCALEMENT", "DES SOLUTIONS DE RAFRAÎCHISSEMENT DURABLES", paragraf misi, "Révolution Bramble Labs Group →" | Dibangun apa adanya; kalimat setelah paragraf misi yang tertutup panel cookie tidak dikutip | Tidak |
| 9 | Homepage | Footer | "LA RÉVOLUTION FRAÎCHE", "Bramble Labs Group One", "Révolution Bramble Labs Group", "Simuler mon projet", "Contact", "Blog", "Recrutement", "FAQ", "Espace pro", "Contactez-nous" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Alamat tanpa www | MATI — ERR_CONNECTION_RESET di browser, curl 000 | Build memakai alamat www; alamat tanpa www dicatat §11 | Tidak — alamat, bukan elemen halaman |
| 11 | Bramble Labs Group One | Halaman kedua | "Bramble Labs Group" / "ONE", "Un design simple et élégant pour une durabilité maximale.", "Explorez ↓", "DITES NON À LA CLIM' RAFRAÎCHIR SANS RÉCHAUFFER.", paragraf "Pour la première fois…" | Dibangun sebagai view kedua di file yang sama (top view) | Tidak |
| 12 | Homepage | Panel cookie | Panel kiri-bawah non-covering: teks cookie, "Accepter", "Préférences"; tidak pernah diklik | Tidak dibangun di build (§12) | Tidak — cookie banner tidak pernah direplika |

## Yang tidak bisa direplika (dan kenapa)

- Loading screen hijau tua dengan tanda droplet (§8A r2, BELUM): muncul di setiap load dan reload akhir — build memakai hero settled + §11; timeline loader GSAP (delay .4 + .6 + .4) ada di terminal tapi terminal-only, tidak dipakai sebagai durasi.
- Perangkat hero membesar saat scroll (§8A r3, BELUM): scroll reveal, bukan gerak otonom — build memakai perangkat statis + §11; tidak ada angka stand-in.
- Kalimat setelah paragraf misi tertutup panel cookie — tidak dikutip, jangan dilengkapi (§12).
- Panel cookie kiri-bawah — tidak pernah direplika di build (§12).
- Perangkat Bramble Labs Group One — tidak ada aset gambar eksternal di build; perangkat diganti blok warna polos dengan label placeholder.
- Alamat tanpa www mati (ERR_CONNECTION_RESET) — build memakai alamat www.
