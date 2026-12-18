# Laporan Beda — Beacon Labs 691 (gabungan No. 665) — PARTIAL grup cookie

Perbandingan antara situs asli (laporan inspeksi batch 93) dan build replika di `index.html`. Situs ini PARTIAL: hanya bagian homepage yang tertangkap sebelum skip per aturan dialog cookie — scroll, hover, reload, dan halaman kedua tidak diuji, menunggu keputusan Jo.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Beacon Labs 691" "Clubs" "Books" "Library" — "Blog" — ikon orang, ikon keranjang belanja (kanan atas) | Dibangun apa adanya | Tidak |
| 2 | Homepage | Hero | "The modern app for every reader" / "Join a community of good people to discuss great stories on Beacon Labs 691." / "Get the app" / ilustrasi oranye orang membaca di ponsel, latar hijau gelap | Dibangun apa adanya; ilustrasi sebagai placeholder berlabel | Tidak — ilustrasi asli tidak bisa dipakai |
| 3 | Homepage | Sampul buku (baris atas) | "SAME AS IT EVER WAS" "CLAIRE LOMBARDO" / "BRIDE" "ALI HAZELWOOD" / "THE HOUSEMAID" "FREIDA McFADDEN" / "WANDERING STARS" "TOMMY ORANGE" / "HELLO BEAUTIFUL" "ANN NAPOLITANO" / "TOMORROW, AND TOMORROW, AND TOMORROW" "GABRIELLE ZEVIN" / "Divine Rivals" "Rebecca Ross" / "PAGEBOY" "ELLIOT PAGE" / "MAAME" "JESSICA GEORGE" / "a good girl's guide to murder" / "POWERLESS" "LAUREN ROBERTS" / sampul paling kiri terpotong "OF … LES" | Dibangun apa adanya sebagai kotak sampul berlabel (judul + penulis verbatim); sampul paling kiri ditampilkan terpotong sebagai "OF … LES" | Tidak — sampul asli tidak bisa dipakai; terpotong ditampilkan terpotong (§11) |
| 4 | Homepage | Spinner loading (§8A r1, BELUM) | Halaman putih kosong + spinner kipas pelangi kecil di tengah, lalu homepage termuat | Tidak dibangun sebagai elemen halaman | Tidak — §8A BELUM (loading, bukan animasi; §12) |
| 5 | Homepage | Dialog cookie (§8A r2, BELUM) | Dialog hitam lebar penuh di bawah sudah ada saat homepage muncul; tanpa gerak teramati; tombol "Save Preferences" / "Accept All" / "Reject Non-Essential" + "×" tidak diklik | Tidak dibangun | Tidak — §8A BELUM; dialog cookie tidak pernah dibangun (§12) |
| 6 | Homepage | Scroll / hover / reload / halaman kedua (§8A r3, BELUM) | Tidak diuji — situs di-skip per aturan dialog cookie yang menutupi halaman | Tidak dibangun | Tidak — §8A BELUM; menunggu keputusan Jo (§11) |

## Yang tidak bisa direplika (dan kenapa)

- PARTIAL grup cookie (§11): dialog hitam lebar penuh menutupi baris bawah sampul buku — baris bawah sampul TIDAK dibangun (tidak teramati).
- Scroll / hover / reload / halaman kedua (§8A baris 3, BELUM, "tidak tercatat"): tidak diuji — tidak dibangun, menunggu keputusan Jo.
- Spinner loading (§8A baris 1, BELUM, "tidak tercatat"): loading, bukan animasi — §12 saja, tidak dibangun. TIDAK ADA nilai terminal untuk spinner: `loader`/`spinner` 0× di CSS.
- Dialog cookie (§8A baris 2, BELUM, "tidak tercatat"): muncul tanpa gerak teramati — §12 saja, tidak dibangun; tidak ada tombolnya yang diklik.
- TIDAK ADA fill terminal (§11): semua baris §8A tetap "tidak tercatat"; nilai terminal (`.fade` → `fadeIn .6s`, class 0× di HTML statis; transisi `.2s` terminal-only) hanya kandidat/terminal-only.
- Klaim "transisi .2s (modal)" TIDAK TERBUKTI — `dialog`/`modal` 0× di CSS; tidak diklaim di file mana pun.
- TIDAK ADA stand-in (§11): tidak ada nilai stand-in yang dipakai di build.
- Ilustrasi oranye hero dan sampul buku tidak bisa dipakai — build memakai placeholder/kotak berlabel.
- Footer, harga, halaman kedua, pop-up, chat widget tidak teramati — tidak dibangun (§12).
