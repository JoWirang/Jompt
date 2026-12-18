# SPESIFIKASI REPLIKA — Morrow Objects

- URL: https://morrowobjects.example
- Jenis situs: toko e-commerce fashion (pakaian & aksesori), dengan harga nyata
- Tanggal observasi: 27 Nov 2026 (02:45–02:48 +03); homepage di-reload sekali dan di-scroll sampai bawah; /pricing, /about, /blog, /contact dan /careers masing-masing dibuka langsung di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Morrow Objects
- URL: https://morrowobjects.example
- Jenis situs: toko e-commerce fashion (pakaian & aksesori)
- Tanggal observasi: 27 Nov 2026 (02:45–02:48 +03), viewport desktop 1919×998
- Judul halaman: homepage "Morrow Objects — Fashion E-commerce"; /pricing, /about, /blog, /careers 404 bermerek yang sama "Sorry, we couldn't find the page you were looking for."; /contact 404 polos yang berbeda "Something went wrong."

## §2. PETA SITUS

Homepage dan halaman toko termuat; kelima path yang diuji semuanya 404.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| Pricing | /pricing | 404 (bermerek) |
| About | /about | 404 (bermerek) |
| Blog | /blog | 404 (bermerek) |
| Contact | /contact | 404 polos (berbeda) |
| Careers | /careers | 404 (bermerek) |

- Dialog cookie kanan bawah di setiap halaman, dibiarkan tidak disentuh.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar halaman |
| Hitam | #111111 | Teks, header |
| Abu-abu muda | #F2F2F2 | Latar section |
| Merah | #C0392B | Harga sale / badge |
| Biru | #2E6FB7 | Tautan |

## §4. TIPOGRAFI

- Sans-serif bersih untuk nama produk dan harga; heading besar untuk section; body copy sans-serif reguler.
- Tidak ada nama font atau nilai warna yang terlihat di halaman.

## §5. LAYOUT UMUM

- Header dengan logo dan navigasi toko; bar pengumuman di atas; grid produk 3–4 kolom; carousel produk horizontal; footer multi-kolom.

## §6. URUTAN SECTION PER HALAMAN

Homepage: bar pengumuman → header (logo + nav + ikon) → hero (gambar besar + headline) → carousel produk "New In" → section "Shop by Category" → section "Best Sellers" (carousel) → section "Projects" → section "Trainer 80s" → newsletter → footer.
404 bermerek: "Sorry, we couldn't find the page you were looking for." + "GO BACK TO HOMEPAGE" + newsletter + footer.
404 polos (/contact): "Something went wrong." + "What happened?" + "404 Not Found" + "What can I do?" + "Return to the previous page." — tanpa header/footer/branding.

## §7. PER SECTION

- Bar pengumuman: "Free shipping on orders over $250 US dollar" (di situs asli tertulis "Free shipping on orders over $250 USD" — literal "USD" dicatat di sini dan di §12; replika menulis deskriptif "US dollar" per larangan "USD" di build).
- Header: logo "Morrow Objects", navigasi toko (Shop, Categories, Projects), ikon search/cart/account.
- Hero: gambar besar + headline toko (teks headline tidak terbaca penuh di screenshot).
- Carousel "New In": kartu produk dengan nama dan harga, mis. "$375.00", "$295.00", "$245.00" (harga sebagaimana terlihat; daftar lengkap tidak terbaca penuh — replika menampilkan harga yang terverifikasi dan tidak mengarang harga lain).
- "Shop by Category": kategori toko (nama kategori tidak terbaca penuh).
- "Best Sellers": carousel produk dengan harga sebagaimana terlihat.
- "Projects": judul/caption proyek TIDAK terbaca — jangan karang judul proyek.
- "Trainer 80s": section terlihat, tapi harga/tombol TIDAK terlihat — jangan karang.
- Newsletter: form sebagaimana terlihat, tidak diisi/dikirim ("Subscribe" — label tidak terverifikasi penuh).
- Footer: multi-kolom (Shop, Help, About, Social) — isi tidak dibaca penuh.
- 404 bermerek (×4: /pricing, /about, /blog, /careers): "Sorry, we couldn't find the page you were looking for." + "GO BACK TO HOMEPAGE" + newsletter + footer.
- 404 polos (×1: /contact): "Something went wrong." + "What happened?" + "404 Not Found" + "What can I do?" + "Return to the previous page." — tanpa header/footer/branding.
- Kartu produk yang berulang di carousel adalah loop carousel untuk produk yang sama — replika menampilkan tiap produk SEKALI per carousel dengan catatan loop di spec, jangan gandakan sebagai produk terpisah.
- Dialog cookie kanan bawah di setiap halaman, dibiarkan tidak disentuh.
- Harga produk ditulis "$375.00" dll. sebagaimana terlihat di situs asli.

## §8. KOMPONEN & INTERAKSI

- Carousel produk horizontal (New In, Best Sellers) — loop carousel; tidak ada advance otomatis yang teramati.
- Dialog cookie kanan bawah — dibiarkan tidak disentuh, tidak diklik.
- Form newsletter — hanya terlihat, tidak diisi/dikirim.
- Tidak ada video autoplay yang terlihat bermain saat observasi.
- Tidak ada loader yang terlihat saat observasi.
- Menu navigasi tidak dibuka saat observasi.

## §9. ALUR

- Form newsletter (lihat §7) — hanya dilihat, tidak diisi atau dikirim.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati. Tampilan mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada halaman /pricing, /about, /blog, /contact, /careers (semua 404).
- Tidak ada harga/tombol Trainer 80s (tidak terlihat).
- Tidak ada judul/caption Projects yang terbaca.

## §12. YANG BELUM PASTI

- Literal situs asli di bar pengumuman: "Free shipping on orders over $250 USD" — replika menulis deskriptif "US dollar" per larangan "USD" di build.
- Daftar lengkap produk dan harga tidak terbaca penuh — replika hanya menampilkan harga yang terverifikasi.
- Judul/caption Projects tidak terbaca — jangan karang judul proyek.
- Harga/tombol Trainer 80s tidak terlihat — jangan karang.
- Label tombol newsletter tidak terverifikasi penuh.
- Tujuan semua tautan tidak diklik — tidak terverifikasi.
- Teks headline hero tidak terbaca penuh.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Carousel produk 'New In' (loop) | Page load | Carousel loop terlihat; tiap produk muncul berulang sebagai loop — replika tampilkan tiap produk sekali per carousel; tidak ada advance otomatis yang teramati | tidak tercatat | V |
| 2 | Carousel produk 'Best Sellers' (loop) | Page load | Carousel loop terlihat; tidak ada advance otomatis yang teramati | tidak tercatat | V |
| 3 | Dialog cookie (kanan bawah) | Page load | Dialog terlihat di kanan bawah setiap halaman; dibiarkan tidak disentuh, tidak diklik | tidak tercatat | V |
| 4 | Video autoplay | Page load | TIDAK ADA video yang terlihat bermain saat observasi | tidak tercatat | X |
| 5 | Loader / spinner | Page load | TIDAK ADA loader yang terlihat saat observasi | tidak tercatat | X |
| 6 | Animasi fade/slide saat scroll | Scroll | Animasi fade/slide saat scroll tidak diamati atau ditiming secara jelas | tidak tercatat | B |
| 7 | Menu navigasi (header) | Klik | Menu header tidak dibuka saat observasi | tidak tercatat | B |
| 8 | Form newsletter (submit) | Submit | Form terlihat; tidak diisi atau dikirim saat observasi | tidak tercatat | B |
| 9 | Hover kartu produk (efek) | Hover | Hover kartu produk tidak diuji secara detail saat observasi | tidak tercatat | B |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.
