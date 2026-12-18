# Spesifikasi Replika 1:1 — Atelier Nord West — https://ateliernordwest.example

Gabungan No. 723 (DPS batch 105, Awwwards; DPS 300-Tambahan #23). Diobservasi live 29 Nov 2026, browser cloud, desktop, homepage dimuat 3× (load 1 dan 3 settle di slide yang sama, load 2 maju ke slide berikutnya dalam load yang sama), scroll atas-bawah, hover 2×, halaman kedua /projects. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login yang diklik. Tidak ada cookie banner, pop-up, atau modal terlihat.

## 1. Identitas

- Nama situs: Atelier Nord West
- URL: https://ateliernordwest.example
- Jenis: portofolio sinematografer — satu layar penuh video player.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner terlihat.

## 2. Struktur

- Satu layar penuh video player gelap, tanpa footer terpisah dan tanpa section homepage lain yang terungkap oleh scroll; scroll melanjutkan loop video.
- Kiri atas: "Atelier Nord West, NSC".
- Tengah atas: jam dan tempat — "20:58 PST" "(Port Ellery)".
- Kanan atas: link bergaris bawah "View Work", timecode, tombol menu hitam.
- Video memenuhi layar, dengan braket fokus putih di tengah, nomor slide dan judul proyek besar di kiri bawah, timeline kecil di tengah bawah, panah melingkar dan link di kanan bawah.
- Halaman kedua /projects (internal, dibangun sebagai view kedua).
- Urutan halaman: bar atas (nama — jam/tempat — View Work/timecode/menu) — video full-screen — slide number + judul proyek kiri bawah — timeline tengah bawah — panah dan link kanan bawah.

## 3. Warna

- Latar video gelap full-screen, teks putih, braket fokus putih di tengah, tombol menu hitam, link bergaris bawah.
- Warna dideskripsikan dengan kata-kata saja, described, no hex published; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Nama kiri atas huruf kapital kecil putih; jam dan timecode huruf mono kecil putih; judul proyek besar putih di kiri bawah; nomor slide kecil.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Video player full-screen satu layar, tanpa scroll ke section lain.
- Bar atas tiga kolom: nama kiri, jam tengah, tautan kanan.
- Judul proyek dan nomor slide di kiri bawah menimpa video; timeline kecil di tengah bawah; panah melingkar dan link di kanan bawah.

## 6. Komponen

- Bar atas: "Atelier Nord West, NSC" / "20:58 PST" "(Port Ellery)" / "View Work" / timecode "00:00:11" / tombol menu hitam.
- Video: slide "2 - 4" "Maker's Table", lalu "3 - 4" "Brightbean", "4 - 4" "Mamma Rossi", "1 - 4" "Punchlines" — judul proyek dan nomor slide berubah mengikuti video; timecode maju ("00:00:11" → "00:00:13" → "00:00:23" → "00:00:26" → "00:00:35" → "00:00:41" → "00:00:45" → "00:00:50"); jam maju "20:58 PST" → "20:59 PST" → "21:00 PST".
- Kanan bawah: panah melingkar, "Open", "Instagram".
- Angka "02" "03" terlihat di layar.
- Layar loading: "0%", "11%", "100%", "Port Ellery, NM", "Cinematographer", "2.39:1", "FPS: 24".
- Halaman kedua /projects: "Atelier Nord West, NSC" / "21:00 PST" "(Port Ellery)" / "View Work" / "00:00:58" / "Featured" / "Projects" / "Work" "(12)" / "View" / "1 | 2" / "Filters +" / dua still proyek (adegan pesta dan hidangan di piring); tidak ada judul proyek yang terlihat.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot (jam dan timecode adalah nilai saat itu, bukan copy statis):

- "Atelier Nord West, NSC" / "20:58 PST" / "(Port Ellery)" / "View Work" / "00:00:11" / "2 - 4" / "Maker's Table" / "02" / "03" / "Instagram"
- Layar loading: "0%" / "11%" / "100%" / "Port Ellery, NM" / "Cinematographer" / "2.39:1" / "FPS: 24"
- Keadaan video berikutnya: "00:00:13" / "3 - 4" / "Brightbean" / "00:00:23" / "4 - 4" / "Mamma Rossi" / "00:00:26" / "1 - 4" / "Punchlines" / "Open" / "00:00:35" / "00:00:41" / "00:00:45" / "00:00:50" / "20:59 PST" / "21:00 PST"
- Halaman kedua /projects: "Atelier Nord West, NSC" / "21:00 PST" / "(Port Ellery)" / "View Work" / "00:00:58" / "Featured" / "Projects" / "Work" / "(12)" / "View" / "1 | 2" / "Filters +"

## 8. Animasi

- Video/slideshow berjalan otomatis saat load: slide dan timecode maju — "Maker's Table" 2-4 di 00:00:11, "Brightbean" 3-4 di 00:00:13, "Mamma Rossi" 4-4 di 00:00:23, "Punchlines" 1-4 di 00:00:26.
- Layar loading: persentase naik dari 0% ke 11% ke 100%.
- Hover "View Work" 2× — tidak ada perubahan terlihat pada kedua kesempatan; video terus maju selama hover, itu video yang berjalan, bukan efek hover.
- Hover "Atelier Nord West, NSC" 2× — tidak ada perubahan terlihat pada kedua kesempatan.
- Scroll: video terus berjalan dan loop; tidak ada gerakan khusus scroll yang terverifikasi.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Putar otomatis saat load | Video/slideshow hero | Slide dan timecode maju: "Maker's Table" 2-4 00:00:11 → "Brightbean" 3-4 00:00:13 → "Mamma Rossi" 4-4 00:00:23 → "Punchlines" 1-4 00:00:26 | Terverifikasi | tidak tercatat | Tidak ada interval slideshow di CSS; video aset VidCDN diputar JS |
| 2 | Load halaman | Layar loading | Persentase naik 0% → 11% → 100% | BELUM | tidak tercatat | Counter digerakkan JS; progress bar tanpa transition |
| 3 | Hover "View Work" 2× | Link "View Work" | Tidak ada perubahan terlihat | BELUM | tidak tercatat | Video terus maju selama hover — itu video, bukan efek hover |
| 4 | Hover "Atelier Nord West, NSC" 2× | Nama "Atelier Nord West, NSC" | Tidak ada perubahan terlihat | BELUM | tidak tercatat | Tanpa perubahan pada kedua hover |
| 5 | Scroll | Video hero | Video terus berjalan dan loop; tidak ada gerakan khusus scroll yang terverifikasi | BELUM | tidak tercatat | Scroll tidak mengungkap section lain |

Terverifikasi: 1 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- Klik "View Work", https://ateliernordwest.example
- "Atelier Nord West, NSC" / "21:00 PST" / "(Port Ellery)" / "View Work" / "00:00:58" / "Featured" / "Projects" / "Work" / "(12)" / "View" / "1 | 2" / "Filters +".
- Di bawahnya dua still proyek, adegan pesta dan hidangan di piring; tidak ada judul proyek yang terlihat di screenshot.
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (klik "View Work" membuka view kedua; kembali ke homepage dari view kedua).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Slideshow (§8A baris 1, Terverifikasi): slide dan timecode maju, tertangkap 4 slide. Durasi TIDAK TERUKUR (tidak ada interval slideshow di CSS; video aset VidCDN diputar JS). STAND-IN build: slideshow 8 detik/slide (preseden 585) — nilai ini hanya stand-in, bukan nilai terukur, dan §8A tetap "tidak tercatat". Video asli diganti placeholder video berlabel + §11 (slide yang tertangkap: "Maker's Table", "Brightbean", "Mamma Rossi", "Punchlines").
- Jam live (§7): "20:58 PST" (Port Ellery) maju ke "20:59 PST" lalu "21:00 PST" selama observasi; timecode juga maju. Jam dan timecode adalah angka LIVE — build memakai jam JS asli zona PST (Etc/GMT+8) + §11 (preseden jam live 252/707/709). Timecode di build maju tiap detik dari 00:00:11.
- Loading % (§8A baris 2, BELUM): 0% → 11% → 100% — layar loading dibangun sebagai splash singkat dengan teks loading yang teramati ("Port Ellery, NM", "Cinematographer", "2.39:1", "FPS: 24") + §11; durasi tidak tercatat.
- Hover (§8A baris 3–4, BELUM): tidak ada perubahan — tanpa perubahan saat hover + §11.
- Scroll loop (§8A baris 5, BELUM): video terus berjalan dan loop — video placeholder di build terus berganti slide dan loop + §11; tidak ada section lain yang terungkap oleh scroll.
- Halaman kedua /projects (§9): dibangun sebagai view + §11; judul proyek tidak terlihat → §12.
- Tidak ada cookie banner, pop-up, atau modal yang terlihat di situs ini.

## 12. Yang TIDAK direplika / tidak teramati

- Video asli — aset video VidCDN — diganti placeholder video berlabel dengan 4 slide yang tertangkap ("Maker's Table", "Brightbean", "Mamma Rossi", "Punchlines") + §11.
- Judul proyek di halaman /projects — tidak terlihat di screenshot — tidak dibangun.
- Tidak ada banner cookie/privacy di situs ini.
