# Laporan Beda — Draftline

- **URL:** https://draftline.example (tidak ada redirect)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-26-awwwards (laporan-inspeksi-batch-26.md) + replika-storytelling-draftline-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika keadaan yang TERLIHAT di homepage Draftline sebagai view utama (layar lavender pucat + burung piksel gelap kecil di tengah + loader layar penuh yang menutupi segalanya dan tidak pernah hilang) + situs agency (draftline.example) sebagai view terpisah dalam satu file, dibuka lewat tombol penanda replika (lihat baris 4 di bawah).
- Semua teks struktur-halaman Draftline (heading "The powerof digital" / "Draftline", paragraf, 4 blok nasihat, 8 studi kasus, baris "We learn the product…" dan penutup) dicatat di spek §12 saja dan TIDAK masuk build sebagai konten tampil — sesuai laporan dan preseden another site (age gate) batch 15.
- Semua teks halaman kedua (draftline.example) di build disalin verbatim dari laporan: loader (wordmark "Draftline"), hero ("WHERE YOUR STORY MEETS CREATIVE TECHNOLOGY" + teks kecil kanan bawah + "SCROLL"), nav atas, heading, layanan (10 item), klien (20 nama), "DIGITAL MADE HUMAN", "WE TURN COMPLEX PRODUCTS…", insights (5 item + tanggal), kontak (field + opsi "PROJECT BUDGET (USD)" + "SEND" + "THANK YOU"), footer.
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte; prompt final meng-embed file spesifikasi yang sama).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya serif/sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Homepage Draftline | Layar lavender pucat + burung piksel gelap kecil di tengah; loader layar penuh menutupi segalanya, tidak pernah hilang | View utama: bidang lavender layar penuh + burung piksel (dibuat dari kotak-kotak CSS) di tengah yang berubah bentuk halus via animasi; overlay loader menutupi seluruh halaman | Keadaan yang terlihat direplika apa adanya. |
| 2 | Burung piksel | Bentuk burung piksel gelap kecil, berubah sedikit antar screenshot (mengepak/berubah bentuk) | Burung piksel dari kotak-kotak CSS gelap; animasi keyframe mengubah bentuknya halus (aproksimasi visual, bukan klaim bentuk piksel persis) | Bentuk piksel persis tidak tertangkap — dicatat sebagai aproksimasi. |
| 3 | Klik tertutup loader | Klik pada burung / "Click to start" / "Agency" mengembalikan "covered", tidak melakukan apa-apa | Klik apa pun di view utama tidak melakukan apa-apa (overlay menutupi segalanya) | Perilaku dipertahankan. |
| 4 | Halaman kedua agency | Link "Agency" tidak bisa diklik (tertutup loader); alamatnya dibaca dari link dan dibuka di tab baru (https://draftline.example) | View terpisah "draftline.example" dalam satu file; dibuka lewat tombol kecil penanda replika di bawah overlay ("Lihat halaman kedua: draftline.example — dibuka langsung saat observasi karena link Agency tertutup loader") | Tombol penanda ini adalah alat navigasi replika, BUKAN elemen situs asli — ditandai jelas sebagai penanda. Tanpa tombol ini view kedua tidak bisa dicapai, sama seperti di aslinya. |
| 5 | Teks struktur-halaman | Semua heading/body/studi kasus hanya ada di struktur halaman, TIDAK terlihat di layar | TIDAK ada di view utama; seluruhnya dicatat di spek §12 saja | Tidak disajikan sebagai konten tampil. |
| 6 | Daftar link berubah | 157 ref di load pertama, 43 ref kemudian | Dicatat di spek §8 dan §12; tidak diwujudkan di build | State halaman berubah-ubah — tidak dikarang. |
| 7 | Loader agency | Loader pucat ~10 detik menampilkan wordmark "Draftline", lalu hero muncul | Loader pucat tampil lalu hero muncul via JS (jeda di build hanya aproksimasi presentasi, bukan klaim durasi asli) | Perilaku dipertahankan. |
| 8 | Form kontak agency | Field "Your name", "Your email", "Your project is about", "PROJECT BUDGET (USD)" (50K–100K / 100K–300K / 300K+), tombol "SEND", "THANK YOU" — form tidak diisi | Field ditampilkan; tombol "SEND" data-dead (tidak mengirim apa-apa) | Form tidak diisi, sesuai observasi. |
| 9 | "PROJECT BUDGET (USD)" | Opsi 50K–100K / 100K–300K / 300K+ adalah rentang budget, bukan harga | Dicatat sebagai rentang budget, bukan harga | Tidak disajikan sebagai harga. |
| 10 | "♥‿♥" dan "☕" | Nama klien "♥‿♥" dan footer "We are based in Los Angeles but often come to San Francisco ☕" — verbatim dari halaman | Ditampilkan verbatim (simbol teks dari halaman asli) | Bukan ikon yang dikarang; teks verbatim. |
| 11 | Warna | Draftline: lavender pucat datar + burung gelap kecil. Agency: bidang biru-abu pucat, huruf hitam, blok 3D putih | Nama warna CSS deskriptif saja (lavender, thistle, darkslategrey, black, white, lightsteelblue, slategrey, dimgrey, lightgrey, gainsboro, lightyellow) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 12 | Harga | Tidak ada harga di homepage Draftline maupun di situs agency | Tidak ada harga di build | Tidak dikarang. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA konten tampil dari teks struktur-halaman Draftline (heading, paragraf, blok nasihat, studi kasus) — hanya di spek §12.
- TIDAK ADA alur "Click to start" memasuki pengalaman — tidak bisa dilalui karena loader menutupi segalanya.
- TIDAK ADA pengiriman form kontak agency — tombol "SEND" data-dead.
- TIDAK ADA banner cookie — tidak ditambahkan (tidak ada yang terlihat).
- TIDAK ADA harga — tidak dikarang.
