# Laporan Beda — SyncHarbor 15

- **URL:** https://syncharbor15.example
- **JENIS SITUS:** Developer-tools site untuk Basechain/Strata — landing developer tools (banyak halaman: homepage + halaman Docs)
- **Tanggal observasi:** Sabtu 28 Nov 2026 (live browser, load 2×, browser cloud Environment 1, desktop)
- **Hasil:** Build meniru homepage + halaman Docs sebagai view kedua, dalam satu file. Semua teks diambil verbatim Inggris dari laporan observasi.

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **Pop-up newsletter hijau pucat TIDAK di build** — pop-up menutupi sudut kanan bawah di setiap tampilan situs asli, tetapi hanya §12 (tidak pernah direplika). Teks pop-up yang tercatat — bot-check "I'm not a robot" / "bot-check" dan checkbox consent "I AGREE TO RECEIVE MARKETING COMMUNICATIONS FROM SyncHarbor 15, AND I CONSENT TO MY PERSONAL INFORMATION BEING PROCESSED IN ACCORDANCE WITH SyncHarbor 15'S PRIVACY POLICY." — hanya ada di §12 spesifikasi, tidak dirender di build.
2. **Pola ASCII-art hero diisi progresif per frame, tanpa konstanta durasi** — di situs asli pola terisi makin padat saat load dan saat scroll kembali ke atas (§8A baris 1 TERVERIFIKASI, durasi tidak tercatat; inspeksi terminal memastikan durasi ASCII-art TIDAK terukur dari CSS). Di build pola mulai jarang (kira-kira satu baris dari empat) lalu terisi baris demi baris lewat requestAnimationFrame sampai padat, dan pengisian berjalan lagi saat hero kembali terlihat setelah scroll. Tidak ada nilai durasi yang dipakai atau dikarang.
3. **Dropdown "Build" tampil saat hover tanpa transisi** — di situs asli menu ("SyncHarbor 15 Docs", "Guides") muncul tanpa transisi yang teramati (§8A baris 2 BELUM TERAMATI). Di build dropdown tampil saat hover lewat CSS, tanpa animasi. Nilai .2s (`.dropdown-link`) ada di CSS tetapi TIDAK dipakai, karena observasi browser tidak memverifikasi transisinya.
4. **Hover tanpa perubahan** — hover "Start building →" / item nav tidak menunjukkan perubahan warna atau underline di screenshot (§8A baris 3 BELUM TERAMATI). Di build tidak ada efek hover yang ditambahkan. Nilai .25s (tombol hero `.orange-rebrand-button.homepage-hero`) ada di CSS tetapi DILARANG dipakai dan TIDAK dipakai.
5. **Deskripsi kartu "Strata Blockchain API" dirender terpotong apa adanya** — "The foundation for every Strata app. Get onchain data, interact with smart contracts, and broadcast" — kelanjutan kalimat BELUM TERAMATI dan tidak dilengkapi.
6. **Link footer tree dirender sebagai satu daftar** — ke-14 link ("├── Strata Blockchain API" … "└── YouTube") dirender dalam urutan pencantuman laporan sebagai satu daftar; penetapan link mana masuk kolom mana (APIs / Tools / Build / Company / Resources / Social) TIDAK tercatat dalam laporan, jadi tidak dikelompokkan ke kolom. Keenam heading kolom tetap dirender.
7. **Kartu postingan: dua pertama besar, dua berikutnya kecil** — laporan hanya menyebut 2 kartu besar + 2 kartu kecil tanpa menetapkan mana; di build penetapannya mengikuti urutan pencantuman (Agustus 2026 dan Februari 2026 besar; dua Juni 2025 kecil). Kartu dirender tanpa gambar (beberapa gambar masih loading saat observasi).
8. **"Docs ↗" membuka view Docs di alamat bersih** — di situs asli link header pertama kali membuka https://syncharbor15.example yang rusak (halaman putih kosong, lalu "Page not found" setelah reload); hanya alamat bersih https://syncharbor15.example yang memuat benar. Di build "Docs ↗" membuka view Docs (alamat bersih). Cacat link rusak dicatat di §11/§12 spesifikasi, bukan direproduksi sebagai halaman rusak.
9. **Footer view Docs mengikuti homepage** — header dan footer halaman Docs tidak dideskripsikan terpisah dalam laporan selain header Docs di §7.7; di build view Docs memakai header Docs-nya sendiri seperti tercatat, dan footer homepage dipakai juga di view Docs untuk navigasi kembali.
10. **Judul dokumen memakai nama situs saja** — judul tab homepage dan halaman Docs TIDAK tercatat dalam laporan; di build judul dokumen "SyncHarbor 15" (homepage) dan "SyncHarbor 15 Docs" (view Docs).
11. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); di build hanya dipakai nama warna CSS generik (orangered, grey, gainsboro, whitesmoke, white, black, dimgrey) dan font generik sans-serif/monospace. Teks huruf kapital ditulis langsung kapital, bukan lewat CSS text-transform.
12. **Perilaku tablet/mobile** — tidak teramati; tidak diklaim di build.
13. **Tidak ada banner cookie, tidak ada login** — sesuai laporan; "Sign in" tidak digunakan dan data-dead di build.

## Tabel verifikasi (format Momoy v2)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Header | Logo "//sh15"; "APIs & Tools", "Build", "Resources", "Blog", "Docs ↗", tombol oranye "Sign in" | Sama | Tidak ada | Low |
| 2 | Homepage | Dropdown "Build" | Hover membuka menu "SyncHarbor 15 Docs" dan "Guides", tanpa transisi teramati | Menu tampil saat hover, tanpa animasi | Tidak ada — transisi BELUM TERAMATI | Low |
| 3 | Homepage | Hero | "BUILD ON BASECHAIN LAYERS.", subtext, tombol abu-abu "Start building →", pola ASCII-art oranye yang terisi makin padat saat load/scroll | Sama; pola mulai jarang lalu terisi progresif per frame sampai padat | Tidak ada — durasi tidak tercatat | Low |
| 4 | Homepage | Developer-tools | "DEVELOPER TOOLS FOR BASECHAIN LAYERS", "VIEW:" BENTO/TREE, "MODE:" FEATURED, kartu Eventhook + Strata Blockchain API (deskripsi kedua terpotong) | Sama; deskripsi kedua dirender terpotong apa adanya | Tidak ada — kelanjutan kalimat BELUM TERAMATI | Low |
| 5 | Homepage | Latest posts & videos | 4 postingan (11 Agu 2026, 6 Feb 2026, dua 10 Jun 2025); "View the Blog →"; 2 kartu besar + 2 kecil | Sama; dua pertama besar, dua berikutnya kecil mengikuti urutan pencantuman; tanpa gambar | Tidak ada — penetapan besar/kecil tidak tercatat pasti | Low |
| 6 | Homepage | Let's get building. | Heading besar saja, tanpa tombol/teks lain yang tercatat | Heading saja | Tidak ada | Low |
| 7 | Homepage | Footer newsletter | "STAY UP TO DATE WITH PRODUCT UPDATES, LEARNING RESOURCES, AND MORE.", "YOUR EMAIL", "[ SUBSCRIBE ]" | Sama; field kosong, data-dead | Tidak ada | Low |
| 8 | Homepage | Footer link tree | 6 heading kolom + 14 link tree; "Patent Pledge", "Terms of Service", "Privacy", "Status All systems normal"; copyright tidak terlihat | 6 heading + 14 link sebagai satu daftar dalam urutan pencantuman; baris bawah sama; tanpa copyright | Tidak ada — pengelompokan kolom tidak tercatat | Low |
| 9 | Homepage | Pop-up newsletter | Pop-up hijau pucat + bot-check + checkbox consent di sudut kanan bawah setiap tampilan | TIDAK di build (hanya §12) | Tidak ada — pop-up tidak pernah direplika | Low |
| 10 | Docs | Header + isi | "Tools", "APIs", "Resources", "Search ⌘ K", "EN", "Get API keys ↗"; "Welcome to SyncHarbor 15 Docs" + kartu + daftar TOOLS/APIS/RESOURCES | Sama | Tidak ada | Low |
| 11 | Docs | Link rusak | Link header "Docs ↗" pertama membuka /en/en (kosong lalu 404); alamat bersih /en memuat benar | "Docs ↗" membuka view Docs di alamat bersih | Tidak ada — cacat dicatat, bukan direproduksi | Low |
| 12 | Semua | Animasi | 1 Terverifikasi / 3 (ASCII-art fill T; dropdown BELUM; hover BELUM); semua durasi tidak tercatat | Fill ASCII progresif per frame tanpa konstanta durasi; dropdown tanpa transisi; tanpa efek hover | Tidak ada | Low |
| 13 | Semua | Warna / font | Abu-abu hangat pucat, hitam, oranye-merah terang; tanpa hex / nama font | Nama warna CSS generik + font generik | Tidak ada | Low |
