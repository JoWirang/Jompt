# Laporan Beda — Verdant Market Prime

- **URL:** https://verdantmarketprime.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-30-awwwards (laporan-inspeksi-batch-30.md) + replika-Verdant-editions-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE EDITIONS (https://verdantmarketprime.example) sebagai view utama: header ("Verdant Market Prime Editions Winter '26" + "Editions" + "Search" + "verdantmarketprime.example" + "Start for free"), hero canvas scroll-driven ("The Verdant Market Prime Edition" dengan "ai" serif italic + "A new world of commerce. 150+ product updates."), navigasi chapter kiri yang sticky (12 chapter I–XII + "© Verdant Market Prime Inc" + "Terms of Service" + "Privacy Policy"), 12 chapter lengkap (Sidekick, Agentic, Online, Retail, Marketing, Checkout, Operations, Verdant app, B2B, Finance, Shipping, Developer) dengan semua judul fitur verbatim, body yang tercatat, tombol "Back to navigation" di tiap chapter, dan footer kolom navigasi kiri.
- Build juga mereplika HALAMAN KEDUA homepage utama Verdant Market Prime (https://verdantmarketprime.example) sebagai view terpisah dalam file yang sama: header, hero dengan headline berputar ("Be the next solo-preneur" / "Be the next AI all-star") + "Dream big and build fast on Verdant Market Prime. The world's best commerce platform." + tombol "Start for free" dan "Why we build Verdant Market Prime", semua seksi yang tercatat, dan footer 4 kolom + "Region Navigation. Current: USA | English" + tautan legal.
- §8A spek ↔ prompt final: IDENTIK (prompt final meng-embed blok §8A yang sama; diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya keluarga generik sans-serif / serif / monospace).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Gambar hero & gambar chapter | Gambar full-bleed bergaya painterly/fotografis (skateboarder ber-hoodie kuning dengan langit pink, pekerja studio, hardware POS, screenshot produk dan dashboard) | Panel deskriptif ("[gambar: skateboarder ber-hoodie kuning dengan langit pink — gambar full-bleed bergaya painterly]") di hero; tidak ada gambar per chapter | Tanpa aset eksternal; tidak ada gambar yang dikarang. Gambar per chapter tidak diberi panel masing-masing karena isi tiap gambar tidak tercatat satu per satu di laporan. |
| 2 | Hero canvas scroll-driven | Scroll men-zoom persegi putih dan gambar painterly mengembang dari frame sampai memenuhi layar | Persegi putih (hero-frame) men-zoom dan panel gambar mengembang mengikuti scroll (JS) | Model interaksi dipertahankan; besar zoom adalah implementasi, bukan nilai teramati. |
| 3 | Teks terpotong | "Sidekick Pulse delivers personalized recommendations and next steps for your business using market t…", Agentic "…with other channels comi…", Finance "…and 1%…" | Ditampilkan persis sampai titik potong dengan penanda "[terpotong di sini]" | Tidak ada yang dilengkapi. |
| 4 | Item "Play video" | Item "Play video" ada; elemen video melaporkan "Unable to play media" di browser observasi; posisi persis tiap item TIDAK tercatat | Satu tombol "Play video" data-dead di hero; video TIDAK diklaim bisa diputar | Posisi tombol di hero adalah penempatan build; posisi asli tiap item tidak tercatat di laporan — dicatat di sini sebagai perbedaan. |
| 5 | Link "Read help doc" / "Read dev docs" / "Get app" / "Shop now" | Banyak body artikel diikuti link tersebut (membuka jendela baru); pemetaan per-artikel BELUM TERAMATI | TIDAK ditempatkan di artikel mana pun | Tidak ada link yang dikarang di posisi yang tidak tercatat. |
| 6 | Daftar prompt "Shortcuts for prompts" | 4 tombol tercatat, lalu "dan lagi" (daftar berlanjut di luar yang tercatat) | Hanya 4 tombol yang tercatat | Isi sisanya tidak dikarang. |
| 7 | Label grup Sidekick & Developer | Label grup tercatat (Sidekick 4 grup, Developer 5 grup); penempatan tiap judul fitur ke grupnya BELUM TERAMATI | Label grup ditampilkan sebagai satu baris di atas daftar fitur; judul fitur TIDAK dipetakan ke grup | Tidak ada pemetaan grup yang dikarang. |
| 8 | Kontradiksi | "Winter '26" (microsite) vs pill "Fall '26 Edition" (homepage utama); headline hero "Be the next solo-preneur" vs "Be the next AI all-star" | Kedua sisi ditampilkan di tempatnya masing-masing; headline hero halaman kedua berputar di antara kedua wording | Tidak direkonsiliasi. Interval putaran headline adalah implementasi (durasi aslinya tidak tercatat). |
| 9 | Judul tab | "Verdant Market Prime Editions \| Winter '26" (Editions); "Verdant Market Prime: The All-in-One Commerce Platform for Businesses - Verdant Market Prime" (halaman kedua) | Judul tab halaman kedua TIDAK masuk build; yang masuk hanya heading view | Sesuai instruksi tugas: judul tab halaman kedua tidak direplika. |
| 10 | Warna | Latar hitam + teks putih, seksi konten krem/off-white, tombol pill putih | Nama warna CSS deskriptif saja (black, white, beige, ivory tidak dipakai — beige, dimgrey, darkgrey, lightgrey) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 11 | Interaksi yang BELUM TERAMATI | Dropdown "Editions", "Search", "Start for free", "Back to navigation", "Log in", "Why Verdant Market Prime", "Products", "Pricing", "Enterprise", "Fall '26 Edition", "Why we build Verdant Market Prime", link footer, link "Read help doc" / "Read dev docs" / "Get app" / "Shop now" | Semua dibuat data-dead (klik tidak melakukan apa-apa) | Satu-satunya interaksi yang berfungsi: lompat navigasi chapter (terverifikasi), scroll-spy (terverifikasi), hero scroll-driven (terverifikasi), fade/slide masuk viewport (terverifikasi), ganti view Editions ↔ verdantmarketprime.example (lewat link "verdantmarketprime.example" dan footer "Verdant Market Prime Editions"), dan headline berputar halaman kedua (terverifikasi). |
| 12 | Gambar hero halaman kedua gagal decode | Pengecekan gambar browser melaporkan beberapa gambar hero gagal decode, meski video/foto hero terlihat | Hero halaman kedua dibangun sebagai teks + tombol saja, tanpa panel gambar | Tidak ada gambar yang dikarang untuk menggantikan yang gagal decode. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA isi dropdown "Editions" — tidak pernah dibuka saat observasi.
- TIDAK ADA link "Read help doc" / "Read dev docs" / "Get app" / "Shop now" di artikel — pemetaan per-artikel BELUM TERAMATI.
- TIDAK ADA tombol prompt "Shortcuts for prompts" di luar 4 yang tercatat.
- TIDAK ADA pemetaan judul fitur ke label grup Sidekick / Developer.
- TIDAK ADA gerakan video pada item "Play video" — elemen video melaporkan "Unable to play media" di browser observasi.
- TIDAK ADA isi halaman di balik login — tidak ada login yang dibutuhkan.
- TIDAK ADA versi tablet/mobile — hanya desktop yang teramati (not verified).
