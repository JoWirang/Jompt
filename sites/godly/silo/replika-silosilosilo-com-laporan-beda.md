# Laporan Beda — Harbor Craft East (harborcrafteast.example)

Perbandingan replika (`index.html`) terhadap spesifikasi observasi. Nomor gabungan 330, DPS batch 26.

## Yang sama dengan situs asli

- Hero layar penuh dengan logo mark "S" putih di tengah atas (area video asli).
- Configurator tiga kolom lengkap verbatim: ALUMINUM 6061-T6 (LID $9, 15 MM $19, 30 MM $29, 60 MM $39, 90 MM $49, STACK $100), INSERTS (30mm Aluminum Insert 30 MM $19, 60mm Aluminum Insert 60 MM $19), BRASS C360 (LID $29, 15 MM $59, 30 MM $89, 60 MM $119, 90 MM $149, STACK $299), TITANIUM WAITLIST (LID 15 MM 30 MM 60 MM 90 MM STACK $1,000 WAITLIST), INSERTS (15mm Titanium Insert 15 MM $19).
- Teks petunjuk verbatim: "CLICK A PIECE TO ADD IT", "CLICK THE STACK TO ADD IT".
- Bar bawah sticky abu-abu gelap: "$0 CHECKOUT CLICK A PIECE TO ADD IT" — inert, tidak bernavigasi, total tetap "$0", sesuai pengamatan (klik CHECKOUT pada $0 tidak bernavigasi).

## Yang berbeda / disederhanakan

| No. | Perbedaan | Alasan |
|---|---|---|
| 1 | Hero video direplika sebagai placeholder diam (blok gradasi abu-abu netral dengan logo mark "S") | Video asli tidak tersedia sebagai aset; build tidak memakai aset eksternal. Gerakan video (tangan merakit stack) tidak direplika |
| 2 | Klik potongan configurator hanya menandai potongan sebagai terpilih (outline hitam); tidak ada total yang dihitung dan tidak ada navigasi | Perilaku tambah-ke-cart tidak dijalankan saat observasi, jadi tidak ada perilaku total/checkout yang terverifikasi untuk direplika; keadaan terpilih adalah keadaan visual build yang didokumentasikan, bukan klaim perilaku situs |
| 3 | Tidak ada footer, menu navigasi, atau halaman kedua | Tidak ada yang teramati di situs; homepage adalah seluruh situs seperti teramati |

## Yang sengaja tidak di-build

- Video hero (placeholder diam sebagai gantinya).
- Perilaku checkout / tambah ke cart (tidak terverifikasi; bar checkout tetap inert pada $0).
- Tidak ada cookie banner, pop-up, atau login yang direplika (tidak ada yang terlihat saat observasi).
- Tidak ada audio.

## Animasi (§8A: 1 Terverifikasi / 2 BELUM TERAMATI)

- No. 1 (video hero diputar dan loop) Terverifikasi dengan durasi "tidak tercatat" — direplika sebagai placeholder diam karena tidak ada aset video; durasi loop tidak diklaim. Nama file poster "20SEC" adalah petunjuk panjang video, BUKAN nilai terukur, dan tidak dipakai sebagai durasi di mana pun.
- No. 2 (reveal section saat scroll) dan No. 3 (hover "LID $9") BELUM TERAMATI — tidak dianimasikan di build (section tampil statis; hover potongan hanya mengubah latar, tanpa gerakan).
- Nilai terminal yang tidak dipakai untuk baris §8A manapun: hover tombol 0.45s cubic-bezier(.215,.61,.355,1) dan nilai library lainnya (spinner 0.8s, preloader 1s) — semuanya hanya ada di section INSPEKSI TERMINAL prompt (gerakan hover potongan tidak teramati di browser).
