# Spesifikasi Replika 1:1 — Monochrome Press — https://monochromepress.example

Gabungan No. 703 (DPS batch 101, Awwwards 300-Tambahan #3). Diobservasi live 29 Nov 2026, browser cloud, desktop, homepage dimuat 2× + recovery load di tab baru, scroll atas-bawah, hover 2×, halaman kedua #about. PARTIAL — konten tengah TIDAK PERNAH ter-render di screenshot browser (Env 1 mentok loading screen; Env 2 loading selesai tapi tengah halaman tetap putih kosong di semua posisi scroll; tab sempat tidak terbaca ber menit-menit karena halaman berat). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada yang diklik di strip cookie.

## 1. Identitas

- Nama situs: Monochrome Press (Monochrome Press SRL)
- URL: https://monochromepress.example
- Jenis: studio/agensi digital (single-page, Unity WebGL).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate. Strip cookie kecil kiri-bawah → §12, TIDAK dibangun.

## 2. Struktur

- Loading screen (setiap load): latar hitam, bentuk diamond/bintik putih bercahaya di tengah, teks kecil putih kapital, garis progres tipis dekat bawah.
- Homepage (setelah loading selesai): latar putih polos. Kiri atas logo kecil pucat tanpa teks terbaca. Kanan atas pill "MENU". Tepi kanan: badge vertikal merah "H." / "Pick of the Day" dan label vertikal hitam lebih bawah. Sisi kiri: tiga label kapital kecil (satu hitam, lainnya abu-abu; yang hitam berubah mengikuti section). Tengah halaman: putih kosong di semua posisi scroll. Tengah bawah: kotak hitam kecil dengan outline diamond putih, fixed saat scroll. Footer: dua tombol besar membulat gradasi hijau-turquoise pucat ("TALK TO AI" / "REACH US"), di bawah masing-masing kotak mint pucat berisi teks putih yang terlalu pucat untuk dibaca, lalu field email, checkbox kosong, teks kecil abu-abu, tombol panah turquoise, dan alamat email kecil di tengah paling bawah.
- Menu overlay (klik "MENU"): latar hitam penuh, kata-kata menu putih kapital besar, tombol membulat ungu-magenta, detail kontak + field email kiri bawah.
- Halaman kedua = anchor #about di halaman yang sama (URL jadi https://monochromepress.example lompat 12,993 px ke bawah) — dibangun sebagai view kedua.
- Urutan halaman: loading screen — homepage putih (label kiri INTRO/COMPANY/SERVICES/PORTFOLIO) — footer — view #about (label kiri INTRO/VISION/ESSENCE/PORTFOLIO).

## 3. Warna

- Loading screen hitam dengan diamond putih bercahaya dan garis progres pucat.
- Homepage putih; pill "MENU" abu-abu pucat dengan teks putih; badge tepi kanan merah terang dengan teks putih; label kiri hitam dan abu-abu; kotak diamond hitam dengan outline putih.
- Footer: tombol gradasi hijau-turquoise pucat dengan teks hitam kapital; kotak mint pucat dengan teks putih (tidak terbaca); tombol panah turquoise.
- Menu overlay hitam dengan teks putih dan tombol ungu-magenta membulat.
- described, no hex published — tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Teks loading kecil kapital putih.
- Label sisi kiri kapital kecil; kata menu overlay kapital besar putih; teks footer kapital hitam.
- described, no font published — tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Homepage satu kolom putih penuh, sangat tinggi (lompat anchor #about 12,993 px).
- Elemen fixed: pill "MENU" kanan atas, label kiri, badge merah tepi kanan, label vertikal tepi kanan, kotak diamond hitam tengah bawah, strip cookie kiri bawah.
- Footer di bawah: dua tombol besar berdampingan, kotak mint di bawah masing-masing, lalu baris field email.
- Menu overlay full-screen hitam dengan kata menu di kiri/tengah dan kontak kiri bawah.

## 6. Komponen

- Loading screen: bentuk diamond putih bercahaya di tengah, teks "PREPARING THE CONTENT. GOOD THINGS TAKE A FEW MILLISECONDS.", garis progres tipis dekat bawah dengan segmen putih pendek di ujung kiri.
- Homepage atas: logo kecil pucat (tanpa teks terbaca), pill "MENU", badge merah vertikal "H." / "Pick of the Day", label kiri "INTRO", "COMPANY", "SERVICES", "PORTFOLIO", label vertikal tepi kanan "PORTFOLIO".
- Tengah halaman: putih kosong — tidak ada heading, paragraf, gambar, statistik, atau nama klien yang terbaca di screenshot mana pun.
- Kotak hitam kecil dengan outline diamond putih di tengah bawah, fixed saat scroll.
- Footer: tombol "TALK TO AI" dan "REACH US", kotak mint pucat di bawah masing-masing (teks putih tidak terbaca), field email berlabel "YOUR EMAIL", checkbox persegi kosong, teks kecil abu-abu "privacy policy", tombol panah turquoise, alamat email "hello@monochromepress.example" di tengah paling bawah.
- Menu overlay: "Monochrome Press", "CLOSE", "ORIGIN", "ABOUT", "SERVICES", "USE CASES", "CONTACT", "COMPANY PROFILE", "KEEP IN TOUCH", "YOUR EMAIL", "I've read and I accept the privacy policy", "Monochrome Press SRL", "VIA DEI SALICI 7", "BORGO QUIETO - 00000 - (XX)", "hello@monochromepress.example", "P.IVA 00000000000", tombol membulat ungu-magenta tanpa teks terbaca.
- View #about: label kiri "INTRO", "VISION", "ESSENCE", "PORTFOLIO", badge merah "H." / "Pick of the Day", label vertikal tepi kanan, kotak diamond hitam tengah bawah, tengah lagi-lagi putih kosong.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Loading screen: "PREPARING THE CONTENT. GOOD THINGS TAKE A FEW MILLISECONDS."
- Homepage (atas dan saat scroll): "MENU", "H.", "Pick of the Day", "INTRO", "COMPANY", "SERVICES", "PORTFOLIO"
- Footer: "TALK TO AI", "REACH US", "YOUR EMAIL", "privacy policy", "hello@monochromepress.example"
- Menu overlay: "Monochrome Press", "CLOSE", "ORIGIN", "ABOUT", "SERVICES", "USE CASES", "CONTACT", "COMPANY PROFILE", "KEEP IN TOUCH", "YOUR EMAIL", "I've read and I accept the privacy policy", "Monochrome Press SRL", "VIA DEI SALICI 7", "BORGO QUIETO - 00000 - (XX)", "hello@monochromepress.example", "P.IVA 00000000000"
- View #about: "INTRO", "VISION", "ESSENCE", "PORTFOLIO", "MENU", "H.", "Pick of the Day"
- Dua kotak mint pucat di bawah "TALK TO AI" dan "REACH US" berisi teks putih yang tidak terbaca di screenshot, jadi tidak dikutip di sini.

## 8. Animasi

- Garis progres loading: segmen putih pendek di ujung kiri garis tipis (BELUM — loading indicator).
- Diamond loading: bentuk diamond putih bercahaya statis di tiap load (BELUM — tidak ada denyut/gerak yang tertangkap).
- Overlay menu: muncul menggantikan halaman putih dengan overlay hitam (BELUM — muncul antar screenshot tanpa slide/fade tertangkap).
- Hover pill "MENU": tidak ada perubahan yang terlihat (BELUM).
- Hover label "COMPANY" (kiri): teks dan latar membalik — teks putih di latar kotak hitam (BELUM — perubahan warna hover tanpa gerak).
- Elemen fixed/sticky saat scroll: pill "MENU", label kiri, label vertikal "PORTFOLIO", badge merah "H.", strip cookie, kotak diamond hitam bawah-tengah tetap di tempat saat halaman di-scroll (BELUM — sticky/fixed, bukan gerak terverifikasi).
- Klik "ABOUT" di menu: lompat instant ke anchor #about, 12,993 px ke bawah di halaman yang sama (BELUM — lompat instant, tanpa smooth-scroll tertangkap).
- Scroll homepage atas-bawah: tengah halaman tetap putih kosong di semua posisi, tanpa perubahan (BELUM — tidak ada gerak yang tertangkap).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load halaman | Garis progres tipis di loading screen | Segmen putih pendek di ujung kiri garis, dengan diamond bercahaya di atasnya | BELUM | tidak tercatat | Loading indicator; tidak ada gerak yang tertangkap dalam dua keadaan berbeda |
| 2 | Load halaman | Diamond putih bercahaya di tengah loading screen | Bentuk diamond/bintik putih bercahaya di atas latar hitam | BELUM | tidak tercatat | Hanya frame statis di tiap load; tidak ada denyut atau gerak yang tertangkap dalam dua keadaan berbeda |
| 3 | Klik "MENU" | Overlay menu hitam full-screen | Panel menu muncul, menggantikan halaman putih dengan overlay hitam | BELUM | tidak tercatat | Panel muncul antar screenshot tanpa slide atau fade yang tertangkap dalam dua keadaan berbeda |
| 4 | Hover | Pill "MENU" kanan atas | Tidak ada perubahan yang terlihat | BELUM | tidak tercatat | Tidak ada gerak dan tidak ada perubahan warna yang terlihat |
| 5 | Hover | Label "COMPANY" di sisi kiri | Teks dan latar membalik menjadi teks putih di latar kotak hitam | BELUM | tidak tercatat | Perubahan warna hover tanpa gerak |
| 6 | Scroll | Pill "MENU", label kiri, label vertikal "PORTFOLIO", badge merah "H.", strip cookie, kotak diamond hitam tengah bawah | Elemen-elemen ini tetap fixed di tempat saat halaman di-scroll | BELUM | tidak tercatat | Elemen sticky/fixed, bukan gerak terverifikasi |
| 7 | Klik "ABOUT" di menu | Posisi halaman | Lompat instant ke anchor #about, 12,993 px ke bawah di halaman yang sama | BELUM | tidak tercatat | Lompat anchor instant; tidak ada gerak smooth-scroll yang tertangkap dalam dua keadaan berbeda |
| 8 | Scroll homepage atas-bawah | Area konten tengah homepage | Tidak ada perubahan yang terlihat — tengah tetap putih kosong di semua posisi scroll | BELUM | tidak tercatat | Tidak ada gerak yang tertangkap dalam dua keadaan berbeda, dan tidak ada video atau elemen bergerak yang terlihat |

Terverifikasi: 0 animasi. BELUM: 8 animasi.

## 9. Halaman kedua

- #about — https://monochromepress.example — BUKAN halaman terpisah, melainkan lompat anchor di single-page yang sama (12,993 px ke bawah).
- Copy kunci yang terlihat: "INTRO", "VISION", "ESSENCE", "PORTFOLIO", "MENU", "H.", "Pick of the Day", plus strip cookie. Heading tengah dan body copy tidak terlihat di screenshot.
- Scroll satu halaman ke bawah di dalam section itu juga hanya menunjukkan tengah putih kosong yang sama, dengan label kiri "INTRO", "VISION", "ESSENCE".
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (klik "ABOUT" di menu membuka view kedua; kembali ke homepage dari view kedua).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- PARTIAL — konten tengah TIDAK PERNAH ter-render di screenshot browser: Env 1 mentok loading screen (tab tidak terbaca ber menit-menit setelah load, juga di fresh tab dan retry); Env 2 loading selesai tapi tengah halaman tetap putih kosong di semua posisi scroll. Ini temuan rendering visual, bukan klaim soal konten asli situs. Build menampilkan tengah halaman sebagai area putih kosong + catatan ini (§11), dengan frame yang teramati (pill MENU, label kiri, badge merah, kotak diamond, footer, overlay menu).
- Loading screen selesai di tiap load, jadi ini bukan loading screen yang macet — hanya konten tengahnya yang tidak pernah menjadi terbaca di browser.
- Tidak ada stand-in untuk situs ini (§8A 0/8, semua BELUM).
- Field email tidak diisi; tidak ada yang diklik di strip cookie.
- Teks putih di dua kotak mint pucat di bawah "TALK TO AI" / "REACH US" tidak terbaca di screenshot — dibangun sebagai kotak mint kosong tanpa teks, JANGAN diisi karangan.
- Tombol membulat ungu-magenta di menu overlay tidak ada teks terbaca — dibangun sebagai tombol kosong tanpa teks, JANGAN diisi karangan.
- Logo kiri atas tidak ada teks terbaca — dibangun sebagai mark kecil pucat tanpa teks.

## 12. Yang TIDAK direplika / tidak teramati

- Teks strip cookie — TIDAK dibangun (banner/panel cookie tidak pernah direplika di build). Teks yang terlihat di screenshot: "WE USE COOKIES TO IMPROVE YOUR EXPERIENCE AND COLLECT ANALYTICS DATA.", kontrol "ACCEPT ALL", "REJECT ALL", "MANAGE PREFERENCES", dan tautan "COOKIE POLICY" (dua terakhir teks sangat pudar).
- Konten tengah homepage dan view #about — tidak pernah ter-render/tidak terbaca di screenshot mana pun; dibangun sebagai area putih kosong + §11, BUKAN diisi karangan.
- Teks putih di dua kotak mint pucat di bawah "TALK TO AI" / "REACH US" — tidak terbaca, tidak dikutip, tidak dibangun.
- Heading tengah dan body copy view #about — tidak terlihat di screenshot, tidak dibangun.
- Teks logo kiri atas — tidak terbaca, tidak dibangun.
- Teks tombol ungu-magenta di menu overlay — tidak terbaca, tidak dibangun.
