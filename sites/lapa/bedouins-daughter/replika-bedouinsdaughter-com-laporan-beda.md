# Laporan Beda — Cedar & Linen Plus

- **URL:** https://cedarlinenplus.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-22-lapa (laporan-inspeksi-batch-22.md) + replika-bedouinsdaughter-com-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://cedarlinenplus.example) dengan halaman About (https://cedarlinenplus.example) sebagai view terpisah dalam satu file (navigasi "about" berpindah ke view About; footer identik di kedua view).
- Semua teks di build disalin verbatim dari laporan: bar promo ("BLACK FRIDAY — 30% OFF SITEWIDE"), header ("shop" + chevron / "about" / ikon akun / shopping-bag "Open shopping bag — Total items in bag: 0"), hero (caption "Around here, they caII them the "Summer Duo."" + wordmark "Cedar & Linen Plus"), seksi hitam ("multilayered beauty for those who live between worlds"), "THE LIP BALM COLLECTION" (4 produk: "THE LIP BALM 'HAWAA'" / "'BEDOUIN'" / "'ROSEWATER'" / "'CARAMEL'", masing-masing "£26.00" dicoret + "£18.20" + "SAVE 30%") + "SHOP ALL", "LIVING BETWEEN WORLDS" + "LEARN MORE", "THE COOLDOWN DUO", seksi hitam ("behold every layer of her, she is the Cedar & Linen Plus"), footer (wordmark raksasa + "support", "privacy", "terms", "instagram", "tiktok" + "site by Cedar & Linen Plus"), halaman About (label "multilayered lifestyle" / ""what will you do?"" + "She lives between cities, seasons, and silhouettes. Equally alive in the bright lights and quiet afterglow." + ""who will you be?"" + "she is ever-changing never defined perpetually in motion" + "the world of bd" + "A universe for those who live in the in-between. A Cedar & Linen Plus belongs to every version of herself." + "“i will be, all of me.”"), popup diskon ("get 10% off your first order" / "join the list — unlock 10% off your first order, plus first access to drops, restocks & stories from the world of bd." / "Email" / "JOIN THE LIST" / "by signing up, you agree to our terms and privacy policy." / "NO THANKS" / "X" "Close dialog").
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte; prompt final meng-embed file spesifikasi yang sama).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik + keluarga generik monospace untuk teks typewriter).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Video hero | Video full-screen autoplay; frame berubah antar load/scroll (crochet-top/dinding batu → close-up aplikasi lip balm → pirang/plaid merah); tanpa kontrol play; tanpa suara terdengar | Panel yang frame deskripsinya berganti otomatis antar tiga deskripsi frame (teks + warna latar berubah), dengan caption "Around here, they caII them the "Summer Duo."" + wordmark raksasa | Tanpa aset eksternal; video tidak bisa direplika — frame berganti sebagai teks deskriptif, bukan video yang benar-benar jalan. |
| 2 | Foto-foto (hero About, tube + bejana, "LIVING BETWEEN WORLDS", "THE COOLDOWN DUO", foto footer, foto popup) | Foto nyata (wajah close-up, tube perak + bejana perak berukir, wanita profil mesh hitam, dua wanita pipi ke pipi, close-up leher/bahu + rambut dikepang + ornamen spike emas, foto wanita di popup) | Panel berwarna dengan deskripsi foto sebagai teks | Tanpa aset eksternal; deskripsi ditulis sebagai teks di panel. |
| 3 | Caption hero "caII" | Huruf typewriter situs merender "ll" tampak seperti "II" — dikutip persis "caII" seperti tampil | Ditampilkan persis "caII" dalam huruf monospace generik | Keanehan rendering dipertahankan; bukan typo yang diperbaiki. |
| 4 | Jumlah shopping-bag | "Total items in bag: 0" — jumlah TIDAK terlihat sebagai angka di screenshot, ditampilkan sebagai kurung kosong | Ditampilkan "Open shopping bag — Total items in bag: 0" dengan kurung kosong | Angka tidak dikarang. |
| 5 | Header tidak sticky | Header ikut scroll bersama halaman; tidak terlihat di screenshot tengah halaman setelah scroll | Header berada di atas halaman dan ikut scroll (position static, bukan sticky) | Sesuai observasi. |
| 6 | Popup diskon | Muncul pada load kedua setelah scroll, full-screen; field email TIDAK diisi; ditutup dengan tombol "X" ("Close dialog"); tidak muncul lagi setelahnya | Muncul pada load kedua setelah scroll; field email kosong dan tidak diisi; tombol "X" menutup popup; setelah ditutup tidak muncul lagi | Perilaku "muncul pada load kedua setelah scroll" direpresentasikan dengan sessionStorage + pemicu scroll. |
| 7 | Tombol "+" produk | Tombol "+" bulat kecil di kanan bawah tiap kartu (tidak diklik) | Ditampilkan sebagai tombol "+", data-dead | Efek klik tidak dikarang — BELUM TERAMATI. |
| 8 | Dropdown "shop" | Tampil dengan chevron; tidak diklik | Ditampilkan dengan chevron, data-dead | Isi dropdown BELUM TERAMATI. |
| 9 | Link footer "site by Cedar & Linen Plus" | Kata "Cedar & Linen Plus" adalah link bergaris bawah ke https://cedarlinenplus.example | Ditampilkan sebagai link dengan teks "Cedar & Linen Plus" dan URL yang sama, data-dead (tidak navigasi keluar) | Isi di balik link BELUM TERAMATI. |
| 10 | Warna | Latar hitam sebagian besar seksi, wordmark kuning pucat, teks aksen typewriter kuning pucat, teks kecil putih, tone kulit hangat dan merah-oranye di fotografi, tube perak, latar produk pink/merah/biru/kuning pucat | Nama warna CSS deskriptif saja (black, white, palegoldenrod, gold, pink, hotpink, lightpink, royalblue, steelblue, darkred, crimson, orangered, darkorange, silver, dimgrey, darkslategray, khaki) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA cookie banner — tidak ditambahkan.
- TIDAK ADA age gate — tidak ditambahkan.
- TIDAK ADA blok footer konvensional — tidak ditambahkan (tidak ada baris copyright, alamat email, atau nomor telepon).
- TIDAK ADA ikon search atau bahasa di header — tidak ditambahkan.
- TIDAK ADA seksi teks terpisah, testimoni, statistik, atau FAQ di homepage — tidak ditambahkan.
- TIDAK ADA kontrol play/pause di video hero — tidak ditambahkan.
- TIDAK ADA form yang diisi (field email popup kosong) — tidak ditambahkan.
- TIDAK ADA transaksi / pembelian.

## 4. YANG BELUM TERAMATI (tetap belum teramati di build)

- Isi di balik link yang tidak dibuka ("SHOP ALL", "LEARN MORE", "support", "privacy", "terms", "instagram", "tiktok", "site by Cedar & Linen Plus", tombol ikon akun, tombol shopping-bag, dropdown "shop") — tetap data-dead di build.
- Efek klik tombol "+" tiap kartu produk.
- Isi di balik field email / tombol "JOIN THE LIST" / link "NO THANKS" di popup diskon (field tidak diisi).
- Durasi video hero dan durasi transisi scroll: tidak tercatat (jeda pergantian frame di build adalah pilihan representasi, bukan klaim durasi asli).
- Suara video hero — tidak terdengar di observasi; build tanpa suara.
- Animasi masuk teks section saat scroll selain transisi hero — tidak teramati di observasi, tidak ditambahkan.

## 5. KESIMPULAN

- Build mereplika homepage + halaman About dari laporan, dengan teks verbatim dan struktur yang sama.
- Perbedaan utama adalah representasi tanpa aset: video hero dan semua foto diganti panel/teks deskriptif; frame video berganti sebagai teks, bukan video yang benar-benar jalan.
- Tidak ada teks, angka, harga, atau elemen yang dikarang di luar laporan.
