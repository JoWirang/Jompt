# Laporan Beda — OrbitDesk 84

- **URL:** https://orbitdesk84.example (tidak ada redirect)
- **JENIS SITUS:** Studio software independen kecil — satu kolom teks polos bergaya typewriter/monospace (banyak halaman: homepage + indeks Notes /notes)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, browser cloud Environment 1)
- **Hasil:** Build meniru homepage + halaman /notes sebagai view kedua, dalam satu file. Semua teks diambil verbatim Inggris dari laporan observasi.

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **Kecepatan ketik typewriter adalah pilihan implementasi** — di situs asli baris "A small, independent software studio." muncul huruf demi huruf dengan kursor blok hitam solid di ujung dan dimulai lagi saat reload. Di build efek yang sama diimplementasikan di JS (interval 60 ms per huruf); durasi asli "tidak tercatat", jadi kecepatan ketik bukan nilai yang teramati.
2. **Thumbnail Boardwalk berupa placeholder berlabel** — di situs asli jendela preview Boardwalk berisi gambar thumbnail berwarna; isi tiap thumbnail tidak tercatat satu per satu, dan saat scrolling browser melaporkan 22 gambar preview masih pending. Di build thumbnail diganti kotak berlabel "[thumbnail]" + catatan "[preview thumbnails — not recorded individually]". Tidak ada gambar yang dikarang.
3. **Tombol "Boardwalk — Coming soon" data-dead** — di situs asli ini tombol, bukan link, tanpa URL tujuan; efek klik BELUM TERAMATI. Di build kliknya dicegah.
4. **Link judul notes, "Still OrbitDesk 84.", dan submit waitlist data-dead** — tujuan/efek klik BELUM TERAMATI di laporan; di build klik/submit dicegah. Link "Still OrbitDesk 84." mengarah ke "/" di situs asli (homepage sendiri) — dicatat di spesifikasi, tidak dinavigasikan di build karena efeknya tidak teramati.
5. **Tidak ada heading "Notebook" di view /notes** — halaman /notes di situs asli tidak menampilkan heading "Notebook" di viewport (hanya judul tab "Notebook — OrbitDesk 84"); di build view kedua juga tidak diberi heading "Notebook". Judul dokumen berubah lewat JS saat berpindah view (sesuai judul tab yang tercatat).
6. **Kontradiksi 10 vs 13 entri dirender kedua sisi** — homepage menampilkan 10 notes bertanggal tetapi link menulis "All 13 entries →"; indeks /notes mendaftar 13 entri. Build menampilkan keduanya apa adanya, tidak direkonsiliasi.
7. **Hanya 4 entri berupa link di /notes** — di situs asli hanya "Living with it.", "A good default is worth a dozen settings.", "Software can be finished.", dan "I’ve spent an unreasonable amount of time looking at type." yang berupa link di /notes; 9 entri lainnya teks polos. Di build dibedakan dengan cara yang sama (4 link, 9 teks polos).
8. **Bentuk outline tanpa spasi adalah artefak ekstraksi** — "Asmall,independentsoftwarestudio." hanya muncul di outline browser; di layar baris itu tampil normal dengan spasi. Build memakai bentuk normal "A small, independent software studio.".
9. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); di build hanya dipakai nama warna CSS generik (white, black, lightgrey, grey) dan font generik monospace. Teks huruf kapital ditulis langsung kapital, bukan lewat CSS text-transform.
10. **Perilaku tablet/mobile** — tidak teramati; tidak diklaim di build.
11. **Tidak ada popup/banner cookie, tidak ada harga, tidak ada login** — sesuai laporan.

## Tabel verifikasi (format Momoy v2)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Heading | "A small, independent software studio." mengetik sendiri huruf demi huruf, kursor blok hitam, restart saat reload | Sama, via JS (interval 60 ms per huruf) | Tidak ada — kecepatan ketik adalah pilihan implementasi, durasi asli "tidak tercatat" | Low |
| 2 | Homepage | Preview Boardwalk | Jendela bergaya browser file + 11 jumlah kategori + thumbnail berwarna (22 gambar dilaporkan pending saat scroll) | Jendela + 11 kategori sama; thumbnail berupa placeholder berlabel | Tidak ada — isi thumbnail tidak tercatat, tidak boleh dikarang | Low |
| 3 | Homepage | Waitlist | "Join the waitlist:" + field "Email address" + tombol "Join the waitlist:" (tidak diisi) | Sama, form + tombol data-dead | Tidak ada — efek submit BELUM TERAMATI | Low |
| 4 | Homepage | Daftar notes | 10 notes bertanggal + "All 13 entries →" | Sama, 10 entri + link ke view /notes | Tidak ada | Low |
| 5 | Homepage | Kontradiksi 10 vs 13 | Homepage 10 notes, link "All 13 entries →", indeks 13 entri | Kedua sisi dirender apa adanya | Tidak ada — tidak direkonsiliasi | Low |
| 6 | /notes | Daftar | 13 entri berurutan; hanya 4 berupa link; tanpa heading "Notebook" di viewport | Sama, 13 entri, 4 link, tanpa heading "Notebook" | Tidak ada | Low |
| 7 | Semua | Animasi | Hanya typewriter yang terverifikasi | Hanya typewriter | Tidak ada | Low |
| 8 | Semua | Warna / font | Putih polos, teks hitam, typewriter/monospace; tanpa hex / nama font | Nama warna CSS generik + monospace generik | Tidak ada | Low |
