# PROMPT FINAL — Hearth & Mill North

Buat replika 1:1 situs Hearth & Mill North (https://hearthmillnorth.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Video hero hitam saat first load, lalu kolase foto setelah reload | Load | Area video hero hitam di screenshot homepage pertama; setelah reload dan scroll kembali ke atas, menampilkan kolase (tas Le City biru, kursi biru, motif kupu-kupu merah, seseorang) | Tidak ditiming | Terverifikasi |
| 2 | Gambar tile dan produk putih/kosong saat scroll awal, lalu sebagian termuat | Load | Gambar category tile, New Arrivals, dan gift tile berupa kotak putih/pucat kosong saat scroll awal (4 lalu 2 lalu 6 pending); gambar "DISCOVER THE HOUSE" dan "SELECTED FOR YOU" di /contact dan /careers termuat kemudian | Tidak ditiming | Terverifikasi |
| 3 | Reload mempertahankan posisi scroll di dekat bawah halaman | Load | Reload mempertahankan posisi scroll di dekat bawah (area "GIFTS FOR HER" / footer), bukan kembali ke atas | Tidak ditiming | Terverifikasi |
| 4 | Gambar "SELECTED FOR YOU" kosong di /pricing dan /blog, termuat di /contact dan /careers | Load | Gambar produk "SELECTED FOR YOU" masih kosong di atas halaman /pricing dan /blog, tetapi sudah termuat di screenshot /contact dan /careers | Tidak ditiming | Terverifikasi |
| 5 | Gambar musik /about kosong/hitam saat first view | Load | Gambar not musik putih di area hitam besar /about masih kosong/hitam saat first view | Tidak ditiming | Terverifikasi |
| 6 | Menu header ("LE CITY HOUSE", "GIFTS", "NEW ARRIVALS", "BAGS", "WOMEN", "MEN", "DISCOVER") | Klik | Menu header tidak diklik — isinya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Tombol "SHOP NOW" / "DISCOVER MORE" | Klik | Tombol hero dan video kedua tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Kontrol "Next slide" carousel "NEW ARRIVALS" | Klik | Kontrol carousel tidak diklik — slide berikutnya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Tombol cookie "COOKIES SETTINGS" / "OK" dan tombol tutup announcement bar | Klik | Tombol cookie dan tombol tutup announcement tidak diklik — perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Loader / spinner dengan teks | Load | Tidak ada teks loader atau spinner yang terlihat di kunjungan ini | Tidak ada | TIDAK ada |
| 11 | Pop-up selain dialog cookie | Load | Tidak ada pop-up lain selain dialog cookie yang terlihat | Tidak ada | TIDAK ada |
| 12 | Statistik | Load | Tidak ada statistik, persentase, hitungan, atau klaim numerik lain yang terlihat di halaman mana pun | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 4 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://hearthmillnorth.example — dicek terminal 27 Nov 2026.
- BELUM TERAMATI — terminal diblokir (403 Access Denied, Akamai), nilai CSS tidak bisa diambil. Homepage 370 byte (halaman error "Access Denied"), percobaan ke-2 (1 retry yang diizinkan) juga 403. Tanpa bypass. Semua 12 baris §8A tetap apa adanya.
- Font: tidak tercatat
- Warna token: tidak tercatat
- Prompt box / elemen utama: tidak tercatat
- Durasi & easing: tidak tercatat
- Layout & mobile: tidak tercatat
- Yang BELUM TERAMATI: seluruh situs — homepage diblokir 403, tidak ada file CSS yang bisa diambil.
