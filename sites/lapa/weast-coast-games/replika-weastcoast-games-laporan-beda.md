# Laporan Beda — Kanso Objects 18

- **URL:** https://kansoobjects18.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-23-lapa (laporan-inspeksi-batch-23.md) + replika-weastcoast-games-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://kansoobjects18.example) dengan halaman koleksi "Games & More" (https://kansoobjects18.example) sebagai view terpisah dalam satu file (navigasi "Shop" berpindah ke view koleksi; footer identik di kedua view).
- Semua teks di build disalin verbatim dari laporan: header ("Kanso Objects 18 Studio" + "Shop" / "About Us" / "Stores" + ikon dadu + cart "0"), hero (label "PRAISE" + "DRIFTERS" + "Card Combos and Chaos" + "PLAY. COLLECT. TRADE." / "STACKABLE SET COLLECTION" / "THE CUTEST CHAOS" / kartu "BERRY BOSS"), "SHOP ALL PRODUCTS" (6 kartu: "DRIFTERS" / "BERRY BOSS" / "SERPENTS OF SPITE" / "PARCHED MIRAGE" / "CARDS PACK" / "GAMES PARTY PACK"), "WHAT THE PEOPLE ARE SAYING" (2 kutipan lengkap), footer ("Kanso Objects 18" raksasa + "STAY UPDATED" + "Sign up" + link "Contact" / "Stores" / "FAQ" / "Return & Refund Policies" / "Terms & Privacy Policies" + "© 2026 Kanso Objects 18 Studio"), halaman koleksi (9 item: enam di atas + "IVORY TIDE TO TIDE TEE" / "NAVY NOVEL-TEE" / "PICK A PLAYER START COIN", masing-masing tombol "+" melingkar), popup "Stay Updated" ("Stay Updated" / "Sign up and be the first to learn about future releases." / field email / "X").
- §8A spek ↔ prompt final: IDENTIK (diverifikasi byte-per-byte; prompt final meng-embed file spesifikasi yang sama).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Foto-foto (kotak merah Drifters di atas kain merah, dua gambar hero kecil, foto tiap kartu produk, strip foto lebar penuh) | Foto nyata (kotak merah Drifters dan kartu-kartu di atas kain merah; gambar hero kecil; foto produk; strip foto) | Panel berwarna dengan deskripsi foto sebagai teks | Tanpa aset eksternal; deskripsi ditulis sebagai teks di panel. |
| 2 | Heading ber-outline ("DRIFTERS", "Kanso Objects 18") | Huruf display besar ber-outline (garis luar, isi transparan/gelap) | Huruf transparan dengan garis luar warna krem (text-stroke) | Aproksimasi CSS dari efek outline asli. |
| 3 | Ikon dadu hitam melingkar di header | Ikon dadu hitam melingkar | Lingkaran hitam ber-border dengan karakter dadu "⚄" | Representasi ikon; bukan gambar dadu asli. |
| 4 | Ikon jabat tangan di footer | Ikon jabat tangan | Teks "[ ikon jabat tangan ]" | Tanpa aset eksternal; ikon diganti label teks. |
| 5 | Harga produk | TIDAK ADA harga yang terlihat di mana pun (homepage maupun halaman koleksi) | Tidak ada harga di build | Sesuai observasi; tidak ada harga yang dikarang. |
| 6 | Cart drawer ("CART", "YOUR CART IS EMPTY!", "Go get some games!") | Ada di data halaman, tidak dibuka — tampilannya BELUM TERAMATI | Tidak ada drawer di build; cart hanya menampilkan "0" | Isi drawer tidak direplika karena tidak teramati. |
| 7 | Tombol panah melingkar hero | Tombol melingkar ber-outline hitam dengan panah (tidak diklik) | Ditampilkan sebagai tombol panah, data-dead | Efek klik BELUM TERAMATI. |
| 8 | Tombol "+" melingkar tiap item koleksi | Tombol "+" melingkar (tidak diklik) | Ditampilkan sebagai tombol "+", data-dead | Efek klik BELUM TERAMATI. |
| 9 | Popup "Stay Updated" | Popup kecil kiri bawah di setiap tampilan; dibiarkan terbuka, tidak ditutup, tidak diisi; muncul lagi setelah reload | Tampil di kiri bawah di kedua view; tombol "X" menutup popup; field email kosong dan tidak diisi | Tombol "X" adalah kontrol yang ada di popup; di observasi X tidak diklik, di build X berfungsi menutup. |
| 10 | Warna | Latar nyaris hitam, teks krem/putih pucat, aksen foto merah terang dan biru/hijau gelap | Nama warna CSS deskriptif saja (black, beige, white, darkred, darkgreen, darkblue, dimgrey, lightgrey) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 11 | Animasi | Tidak ada gerakan yang jelas teramati; hero dan gambar produk statis | Tidak ada animasi berjalan di build selain pindah view dan tutup popup | Sesuai observasi. |

## 3. YANG TIDAK DIBUAT (sesuai spek)

- Tidak ada harga di mana pun (tidak terverifikasi / tidak ditampilkan di situs asli).
- Tidak ada banner cookie (tidak ada di situs asli).
- Tidak ada cart drawer (tidak teramati).
- Tidak ada halaman "About Us" / "Stores" (tidak dibuka saat observasi).
