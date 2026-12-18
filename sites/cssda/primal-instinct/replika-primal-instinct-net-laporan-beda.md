# Laporan Beda — Nori Pantry Craft (gabungan No. 605)

Perbandingan antara situs asli (laporan inspeksi batch 81) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Loader "LOADING" | Layar hitam "LOADING" polos; di Env 1 tidak pernah lepas (>30 detik), di Env 2 render setelah ~30 detik | Hero tampil dalam keadaan sudah dimuat (tanpa loader yang menggantung) | Tidak — §8A BELUM, "tidak tercatat" (durasi loading persis tidak diukur) |
| 2 | Homepage | Scroll cakram | Cakram batu zoom membesar saat scroll ke bawah, mengisi viewport, figur ikut membesar; scroll balik/Home TIDAK mengembalikan framing awal | Zoom cakram hanya membesar mengikuti scroll maksimum (JS, tidak pernah mengecil kembali) | Tidak — §8A Terverifikasi, "tidak tercatat" (KANDIDAT terminal-only) |
| 3 | Homepage | Kartu fitur berotasi | Berotasi otomatis EVENT/MERCH/NEW RELEASE; interval tidak tercatat | Rotasi otomatis dengan interval STAND-IN 5 detik (dinyatakan di §11 spec + prompt + laporan ini); §8A tetap "tidak tercatat" | Tidak — stand-in dinyatakan (§11) |
| 4 | Homepage | Hover "RELEASES" | Tanpa perubahan | Tanpa efek hover | Tidak — §8A BELUM, hover state tanpa perubahan |
| 5 | Homepage | Hover tombol play | Tanpa perubahan; waktu tetap "0:00 / 4:55"; audio tidak diputar | Player statis "0:00 / 4:55" tanpa audio; tanpa efek hover | Tidak — §8A BELUM, player statis |
| 6 | Releases | Baris terpilih | Baris terpilih invert (background hitam, teks putih) + artwork berganti; swap tanpa gerak teramati; artwork yang teramati: foto udara tabrakan mobil di zebra cross untuk baris atas ("/PI15"), kotak hitam dengan monogram abstrak putih besar untuk baris bawah ("/PI01") | Klik baris meng-invert baris itu (tanpa gerak); artwork berganti hanya untuk dua baris yang teramati — "/PI15" foto tabrakan, "/PI01" kotak hitam monogram — baris tengah invert tanpa ganti artwork karena artwork-nya tidak teramati | Tidak — §8A BELUM, swap tanpa gerak |
| 7 | Homepage | Hero | Hero hitam layar penuh; cakram batu ukir abu-abu gelap/hitam dengan figur manusia di tengah; H1 "WHEN PRIMITIVISM MEETS INNOVATION."; "LEGALS"; player "0:00 / 4:55" | Dibangun apa adanya; cakram sebagai placeholder lingkaran berlabel | Tidak |
| 8 | Homepage | Bar atas | Mark logo kecil; kotak outline putus-putus "RELEASES", "MERCH", "EVENTS", "ABOUT"; tengah "Nori Pantry Craft"; kanan "ACCOUNT" dan "CART [0]" dalam oval putus-putus | Dibangun apa adanya | Tidak |
| 9 | Homepage | Marquee | "A1. SUGARCOAT • GLASKIN • A1. SUGARCOAT • GLASKIN • A1. SUGARCO." terpotong apa adanya | Ditampilkan apa adanya sebagai teks statis, tidak dilengkapi | Tidak |
| 10 | Homepage | Kartu fitur | "EVENT" / "VS X PI | BERLIN 32HR WKNDR"; "MERCH" / "Nori Pantry Craft LTD TEE"; "NEW RELEASE" / "GLASKIN - UNDULATION"; tiap kartu "VIEW MORE" + titik pagination | Dibangun apa adanya; gambar kartu sebagai placeholder berlabel | Tidak |
| 11 | Releases | Layout | Split screen krem/beige kiri (dua pertiga) dan hitam kanan (sepertiga) dengan cakram batu besar berlanjut ke strip hitam | Dibangun apa adanya sebagai view kedua | Tidak |
| 12 | Releases | Daftar 15 rilisan | "UNDULATION • GLASKIN" "/PI15" sampai "MINIMUM ONE POST A WEEK • FUNK ASSAULT" "/PI01", terbaru dulu; heading kolom "/NAME", "/ARTIST", "/ID"; "LIST VIEW" (terpilih) dan "CIRCULAR VIEW" | Dibangun apa adanya; baris atas "/PI15" terpilih awal (invert) | Tidak |
| 13 | Releases | Artwork | Foto udara tabrakan mobil di zebra cross untuk baris atas; kotak hitam dengan monogram abstrak putih besar untuk baris bawah | Placeholder berlabel sesuai deskripsi; berganti dengan baris fokus | Tidak |
| 14 | Semua | Heading halaman Releases | TIDAK terlihat di screenshot desktop | Tidak dibangun | Tidak — tidak teramati (§12) |
| 15 | Semua | "CIRCULAR VIEW" | Tidak dibuka saat observasi | Tampil sebagai pil outline, tidak aktif | Tidak — tidak dibuka (§12) |

## Yang tidak bisa direplika (dan kenapa)

- Loader "LOADING" (§8A baris 1, BELUM, "tidak tercatat"): durasi loading persis tidak diukur; Env 1 tidak pernah lepas, Env 2 render setelah ~30 detik — build menampilkan hero dalam keadaan sudah dimuat.
- Scroll cakram zoom (§8A baris 2, Terverifikasi, "tidak tercatat"): kata disc/stone/zoom/sticky 0 kemunculan di CSS/HTML; zoom digerakkan JS/Lenis; infinite-rotate 120s linear infinite adalah rotasi karakter loader, bukan cakram — build memakai zoom JS mengikuti scroll maksimum, tidak pernah mengecil kembali (sesuai non-reversal yang teramati).
- Kartu fitur berotasi (§8A baris 3, Terverifikasi, "tidak tercatat"): autoplay/setInterval/interval 0 kemunculan di homepage; interval rotasi otomatis tidak tercatat — build memakai interval STAND-IN 5 detik, dinyatakan di §11 spec + prompt + laporan ini; §8A tetap "tidak tercatat".
- Hover "RELEASES" dan hover tombol play (§8A baris 4–5, BELUM): tanpa perubahan — build tanpa efek hover; player statis tanpa audio.
- Baris terpilih invert + artwork (§8A baris 6, BELUM): swap tanpa gerak teramati — build invert + ganti artwork tanpa gerak; artwork hanya berganti untuk dua baris yang teramati ("/PI15" foto tabrakan, "/PI01" kotak hitam monogram); artwork baris tengah tidak teramati.
- Judul kartu EVENT: screenshot "VS X PI | BERLIN 32HR WKNDR" vs HTML "KOMPASS KLUB SHOWCASE" — build memakai yang terlihat di screenshot (§11).
- Heading halaman Releases, caption di dalam foto artwork, dan teks kecil di dalam poster event tidak terbaca — tidak dibangun.
- "CIRCULAR VIEW" tidak dibuka — tidak dibangun sebagai view.
- Halaman Merch, Events, About, Account, Cart tidak dibuka — tidak dibangun.
- Section kedua di bawah hero tidak tercapai — tidak dibangun.
- Audio tidak diputar — tidak dibangun (tanpa elemen audio).
