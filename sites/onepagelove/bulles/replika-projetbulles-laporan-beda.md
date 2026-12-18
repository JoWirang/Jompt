# Laporan Beda — Sightline East (Projet Sightline East)

- **URL:** https://sightlineeast.example (tidak ada redirect)
- **JENIS SITUS:** Pengalaman web 3D/canvas interaktif (proyek musik/komunitas untuk siswa autis — banyak halaman: homepage + halaman form "Crée ta bulle" /creer-ma-bulle/)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, browser cloud Environment 1)
- **Hasil:** Build meniru homepage + halaman /creer-ma-bulle/ sebagai view kedua, dalam satu file. Semua teks diambil verbatim Prancis dari laporan re-observasi (URL benar). Ini observasi ULANG — observasi batch 17 salah mengecek Sightline East.paris dan file status-mati lama sudah dihapus.

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **Scene 3D/canvas tidak direplika 1:1** — di situs asli hero adalah scene 3D/canvas (wordmark "Sightline East" dirender di scene, bukan teks DOM; kamera zoom ke pulau melayang). Di build scene diganti CSS/JS sederhana: langit gradien + bubble melayang (div bulat tembus pandang) + pulau sebagai placeholder berlabel + bubble berisi gambar sebagai placeholder berlabel. Wordmark "Sightline East" dirender sebagai teks. Ini keterbatasan build yang jujur, bukan karangan.
2. **Kecepatan/interval animasi adalah pilihan implementasi** — di situs asli bubble melayang perlahan, teks melingkar berputar, 9 baris intro muncul satu demi satu, dan scroll menggerakkan kamera mendekat ke pulau. Di build efek yang sama diimplementasikan di CSS/JS (bubble melayang dengan durasi berbeda-beda, teks melingkar berputar, intro muncul satu demi satu dengan jeda antar baris, bubble pulau membesar saat masuk viewport). Durasi asli "tidak tercatat", jadi kecepatan bukan nilai yang teramati.
3. **Layar loading "Chargement de l’expérience"** — di situs asli tampil di load 1 (elemen bertahan lama) dan hilang di load 2. Di build layar loading tampil singkat lalu memudar (pilihan implementasi, dicatat di sini); bukan klaim durasi asli.
4. **Keterbatasan load 2 dicatat jujur** — di browser observasi, klik "Découvrir les Sightline East" di load 2 ditolak 2× (tertutup sesuatu) dan intro tidak restart di load 2. Di build intro tetap bisa diputar via tombol "Découvrir les Sightline East" (pilihan implementasi); keterbatasan observasi ini tidak disembunyikan.
5. **Bubble berisi gambar berupa placeholder berlabel** — di situs asli bubble berisi gambar (sketsa anjing, wajah-wajah gaya anime, sketsa kapal/pemandangan, matahari tersenyum, bubble "2763", karakter oranye, wajah anime berambut biru, gambar pink, dua wajah). Isi gambar tidak bisa direproduksi sebagai gambar; di build tiap bubble diganti kotak berlabel. Bubble "2763" dirender seperti tampil tanpa diberi arti — tidak ada label di situs asli yang menyebut 2763 menghitung apa.
6. **Pulau dan pohon/semak berupa placeholder berlabel** — pohon pink/ungu dengan batang berpilin, puncak hijau dan jamur, serta pohon/semak berdaun ungu di tengah bawah hero, diganti placeholder berlabel di build.
7. **Logo bunga berupa placeholder berlabel** — logo bunga lima kelopak putih ("Logo gif") diganti placeholder berlabel di build.
8. **Tombol yang efek kliknya BELUM TERAMATI dibuat data-dead** — "English", "i", speaker, "Passer l'introduction ▶", dua tombol panah bundar, tombol "Suivant", dan tiga tombol cookie. Klik "Compris !" menutup modal (interaksi teramati). Link "Je veux créer ma bulle" dan tombol "← Retour aux Sightline East" berpindah antar view (navigasi teramati).
9. **Form langkah 1 data-dead** — field kosong, tidak ada yang diisi saat observasi; langkah berikutnya TIDAK teramati dan tidak dirender. Banner cookie di halaman form menutupi sebagian field "Nom" setelah scroll di situs asli — di build banner dirender, field tetap ada di bawahnya; posisi tumpang tindih persis tidak direproduksi.
10. **Catatan aksesibilitas** — "Ce site internet n'est pas optimisé pour les lecteurs d'écran et les outils d'assistance." tampil di setiap halaman di situs asli; posisi persisnya tidak tercatat, jadi di build dirender sebagai baris kecil di bawah konten tiap view. Dicatat di sini sebagai ketidakpastian posisi.
11. **Kontradiksi dicatat kedua sisi** — "Découvrir les Sightline East" (hero) vs "Fais défiler les Sightline East" (modal); judul "élèves autistes" vs form untuk anak/guru mana pun. Build menampilkan keduanya apa adanya, tidak direkonsiliasi.
12. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); di build hanya dipakai nama warna CSS generik (lightblue, lavender, pink, peachpuff, ivory, beige, indigo, white) dan font generik sans-serif. Teks huruf kapital ditulis langsung kapital, bukan lewat CSS text-transform.
13. **Perilaku tablet/mobile** — tidak teramati; tidak diklaim di build.
14. **Tidak ada harga, tidak ada login, tidak ada footer yang tercatat** — sesuai laporan.

## Tabel verifikasi (format Momoy v2)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Scene 3D/canvas; wordmark "Sightline East" dirender di scene, bukan teks DOM | Langit gradien CSS + wordmark sebagai teks | Tidak ada — scene 3D tidak bisa direplika 1:1 dengan CSS/JS sederhana | Low |
| 2 | Homepage | Hero | Bubble melayang perlahan; teks melingkar "Je veux créer ma bulle" berputar | Sama, via CSS (durasi = pilihan implementasi) | Tidak ada — durasi asli "tidak tercatat" | Low |
| 3 | Homepage | Intro | Klik "Découvrir les Sightline East" → judul/tagline fade + zoom ke pulau; 9 baris intro satu demi satu | Sama, via JS (jeda antar baris = pilihan implementasi) | Tidak ada | Low |
| 4 | Homepage | Intro | Di load 2 klik "Découvrir les Sightline East" ditolak 2×, intro tidak restart | Intro tetap bisa diputar via tombol | Tidak ada — keterbatasan observasi, dicatat jujur | Low |
| 5 | Homepage | Modal | "Fais défiler les Sightline East" + "Compris !" (klik menutup modal) | Sama; klik "Compris !" menutup modal | Tidak ada | Low |
| 6 | Homepage | Scene pulau | Bubble berisi 9 gambar; bubble "2763" tanpa penjelasan; 2 tombol panah bundar | Bubble berupa placeholder berlabel; tombol panah data-dead | Tidak ada — isi gambar tidak tercatat sebagai gambar; efek klik tombol panah BELUM TERAMATI | Low |
| 7 | Homepage | Banner cookie | "Nous utilisons des témoins (cookies) sur ce site" + 3 tombol, tidak diklik | Sama, tombol data-dead | Tidak ada | Low |
| 8 | /creer-ma-bulle/ | Form langkah 1 | Field kosong; langkah berikutnya tidak teramati; banner cookie menutupi sebagian "Nom" setelah scroll | Sama, form data-dead; langkah berikutnya tidak dirender | Tidak ada | Low |
| 9 | Semua | Warna / font | Gradien biru→ungu→pink→peach; krem; ungu gelap; tanpa hex / nama font | Nama warna CSS generik + sans-serif generik | Tidak ada | Low |
