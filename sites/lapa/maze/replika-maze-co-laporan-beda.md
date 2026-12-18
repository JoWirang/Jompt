# Laporan Beda — BriefcaseOps Co

- **URL:** https://briefcaseopsco.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-24-lapa (laporan-inspeksi-batch-24.md) + replika-maze-co-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://briefcaseopsco.example) sebagai view utama + halaman Pricing (https://briefcaseopsco.example) sebagai view terpisah dalam satu file, dibuka lewat link "PRICING" di header.
- Semua teks di build disalin verbatim dari laporan: banner atas, header, hero ("BriefcaseOps Co at the pace of change" + subline + kolase kanan), strip logo "Trusted by", tab "RECRUIT / BriefcaseOps Co / DECIDE", "How it works", 11 tile fitur "A platform built for BriefcaseOps Co", "Why teams choose BriefcaseOps Co", kutipan pelanggan (Mihir Pathak, Adobe), "Trends" (4 laporan), "AI is making BriefcaseOps Co faster — not replacing the researcher.", "Security you can trust", CTA akhir, footer lengkap, banner cookie, dan seluruh halaman Pricing (2 kartu plan + tabel perbandingan 27 baris + "Insights in, studies out" terpotong + "From insights to outcomes").
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte; prompt final meng-embed file spesifikasi yang sama).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Area hero ter-render telat | Kosong beige pucat dulu, lalu hero muncul setelah sekitar lima detik | Area kosong tampil, lalu diganti hero penuh via JS setelah 1,5 detik (durasi tidak tercatat di spek — jeda di build hanya aproksimasi presentasi, bukan klaim durasi asli) | Perilaku telat dipertahankan. |
| 2 | Kolase hero kanan | Gambar tile piksel biru, kartu "Let's draft your first study", kartu video "Moderated interview", foto wawancara wanita, kartu chart hijau limau "Researching...." | Panel teks dengan deskripsi tiap elemen kolase | Tanpa aset eksternal; foto/video diganti deskripsi teks. |
| 3 | Logo "Trusted by" | Logo gambar tanpa teks yang bisa dibaca (hanya "meo" [Vimeo, terpotong], Warner Music Group, Lenovo, Michelin, Logitech, NHL, Fidelity, Adidas, Adobe yang tertangkap di screenshot) | Nama-nama yang tertangkap ditampilkan sebagai teks + penanda "meo" | Tanpa aset eksternal; tidak ada nama logo lain yang ditambahkan. |
| 4 | Seksi diagram hitam "Baseline" | Seksi diagram hitam yang bergerak masuk ke tampilan saat scroll | Panel hitam berlabel "Baseline" + deskripsi | Tanpa aset eksternal; isi diagram tidak dikarang. |
| 5 | Kutipan pelanggan | Muncul tiga kali dalam teks halaman sebagai loop carousel | Ditampilkan satu kali + penanda "Kutipan muncul tiga kali dalam teks halaman sebagai loop carousel" | Pengulangan loop tidak diduplikasi di tampilan. |
| 6 | Kalimat "Insights in, studies out" | Terpotong di "and other AI tools y" | Ditampilkan sampai "and other AI tools y" + penanda "(TERPOTONG di situ dalam ekstraksi — jangan dilengkapi)" | Tidak dilengkapi. |
| 7 | Kontradiksi tooltip "Seats" | Pricing hanya Free/Enterprise, tapi tooltip bilang "Additional seats can be purchased on Team and Organization plans" | Dicatat sebagai penanda di bawah tabel perbandingan | Kedua sisi dicatat; tidak ada kartu plan Team/Organization yang ditambahkan. |
| 8 | Harga | TIDAK ADA harga dolar di mana pun | Tidak ada harga di build | Tidak dikarang. |
| 9 | Warna | Latar beige/krem pucat, teks hitam, kartu putih, panel aksen biru terang dan hijau limau, tombol pil hitam, banner atas hitam | Nama warna CSS deskriptif saja (beige, white, black, dodgerblue, yellowgreen, gainsboro, whitesmoke, dimgrey) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA harga dolar — tidak dikarang.
- TIDAK ADA kartu plan Team atau Organization — tidak ditambahkan.
- TIDAK ADA kelanjutan kalimat "Insights in, studies out" — tidak dilengkapi.
- TIDAK ADA isi dropdown PLATFORM / SOLUTIONS / RESOURCES / CUSTOMERS (tidak dibuka saat observasi) — tidak ditambahkan.
- TIDAK ADA isi halaman-halaman footer (tidak dibuka saat observasi) — tidak ditambahkan.
- TIDAK ADA alur "Log in" — tidak ditambahkan.
- TIDAK ADA age gate — tidak ditambahkan.
