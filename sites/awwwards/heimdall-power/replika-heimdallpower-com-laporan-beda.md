# Laporan Beda — Solstice Works Studio (gabungan No. 1005)

Perbandingan antara situs asli (laporan inspeksi batch 161) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Drag rotation Node | Dark circular opening bola berpindah dari tepi kanan ke tengah-kanan saat di-drag | Dibangun BISA DI-DRAG — bola berputar mengikuti drag pointer, smoothing transisi transform 1 detik cubic-bezier(.16,.64,.32,1) (terukur dari `.c-stack-node`) + §11 | Tidak — §8A r1 Terverifikasi, durasi terisi dari terminal |
| 2 | Homepage | Hover statistik | Angka berubah "60 +" → "40% +" dan pola titik berubah susunannya saat hover "Average capacity gains with DLR" | Dibangun SETTLED ("60 +") tanpa swap hover + §11 | Tidak — §8A r2 BELUM (demote parent: hover content swap) |
| 3 | Homepage | Foto hero | Frame identik 5 detik dan di kedua load — tidak ada gerak | Dibangun STATIS + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Strip "OVERCOME TODAY'S CHALLENGES..." | Tidak ada pergeseran posisi tertangkap antar screenshot | Dibangun STATIS (teks berulang selebar halaman) + §11 | Tidak — §8A r4 BELUM |
| 5 | Homepage | Banner cookie fixed bawah | Strip/panel bawah ~1/5 viewport di setiap screenshot; teks "This website uses cookies" + "Necessary", "Preferences", "Statistics", "Marketing", "Show details", "OK", "consent-widget vendor" | TIDAK dibangun — teks §12 saja + §11 | Tidak |
| 6 | Homepage | Chat widget popup | Menutupi kanan hero dan bola Solstice Works Studio Platform; teks "👋 Hey there, exploring smart grid solutions? ⚡ ..." | TIDAK dibangun — teks §12 saja + §11 | Tidak |
| 7 | Homepage | Pill navigasi saat scroll | Tautan utama hilang saat scroll, tersisa logo, Careers, Log In, Contact | Dibangun tetap terlihat penuh (sticky) + §11 | Tidak — §8A r7 BELUM |
| 8 | Homepage | Statistik | "State-of-the-art sensors", "60 +", "40% +", "Average capacity gains with DLR", "Average rate of Node deployment", "Time required to install or uninstall a Node by drone", "Node weight", "Global deployments", atribusi Daniel Rowe | Dibangun apa adanya; pasangan "40% +" dengan labelnya TIDAK dikarang (hanya label yang di-hover yang terikat ke "60 +") + §11 | Tidak |
| 9 | Homepage | Footer | "Solstice Works Studio", tautan nav, "Media Kit", "Careers ↗", "Log In ↗", "IN", "Get newsletter updates", "I agree to receive email updates from Solstice Works Studio.", "KNOWLEDGE", dua alamat kantor fiktif | Dibangun hanya bagian di atas banner cookie; baris bawah (copyright + tautan kebijakan) TIDAK dibangun karena tertutup banner dan tidak bisa dikutip + §11 | Tidak |
| 10 | /technology | Halaman kedua Technology | "A New Standard in Grid Intelligence", "The Node", deskripsi, FOTA, SPEC 1–5 ("WEIGHT: 3.5 KG" s.d. "CONNECTIVITY: SATELLITE, NB-IOT") | Dibangun sebagai view kedua di file yang sama (top view) | Tidak |
| 11 | /technology | Model 3D | Ketiga model pertama render sebagai kotak outline kosong selama beberapa detik sebelum bola muncul | Dibangun langsung sebagai bola (tanpa state kotak kosong) + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Drag rotation Node (§8A r1, Terverifikasi): 1 detik adalah smoothing transisi transform pointer-driven (`.c-stack-node` transition transform 1s cubic-bezier(.16,.64,.32,1)), BUKAN durasi animasi terjadwal — dibangun bisa di-drag dengan smoothing 1 detik yang sama + §11.
- Hover statistik (§8A r2, BELUM — demote parent): hover content swap, dua state statis tanpa gerak mid-transition — swap TIDAK dibangun; statistik dibangun settled + §11; §8A tetap "tidak tercatat". Terminal: tidak ada aturan hover statistik dengan durasi terikat di CSS.
- Strip marquee (§8A r4, BELUM): tidak terkonfirmasi bergerak — dibangun statis + §11.
- Navigasi pill (§8A r7, BELUM): tautan menghilang saat scroll — dibangun tetap terlihat penuh + §11; halaman kedua dicapai lewat tautan "Technology" di navigasi (di situs asli dicapai navigasi langsung /technology).
- Banner cookie (§12): teks §12 saja, TIDAK dibangun — aturan banner cookie; baris bawah footer yang tertutup banner TIDAK dilengkapi dan tidak dikarang (§11).
- Chat widget (§12): teks §12 saja, TIDAK dibangun.
- Model 3D halaman Technology: state kotak outline kosong saat load TIDAK dibangun — model dibangun langsung sebagai bola (§11).
- Atribusi testimoni Daniel Rowe teramati tanpa teks kutipan — dibangun hanya atribusinya, tanpa kutipan yang dikarang (§11).
