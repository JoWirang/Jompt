# Laporan Beda — Margin Journal Prime

- **URL:** https://marginjournalprime.example (tidak ada redirect)
- **JENIS SITUS:** Direktori / landing produk digital — 100 gambar profil gratis untuk desain (banyak halaman: homepage Margin Journal Prime + halaman Margin Journal Prime)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, browser cloud Environment 1)
- **Hasil:** Build meniru homepage Margin Journal Prime (heading + toggle + grid placeholder + link Margin Journal Prime + newsletter + footer bestsellers) dan halaman Margin Journal Prime sebagai view kedua, dalam satu file. Semua teks yang terlihat di laporan diambil verbatim Inggris, termasuk bentuk aneh "3D Superscene 5 From $28" dan "From$149/quarter" tanpa spasi.

## Perbedaan yang diketahui (disengaja / keterbatasan build)

1. **Grid avatar hanya sebagian yang dirender** — halaman menjanjikan 100 gambar, tetapi hanya sebagian yang terekspos sebagai link (15 link avatar terdaftar di panel tab dalam tampilan yang diambil); avatar TIDAK punya nama/caption. Di build hanya sebagian grid yang dirender sebagai placeholder berlabel (15 slot, tanpa nama, tanpa gambar); tidak ada avatar karangan. Build menampilkan catatan jujur: "The live page promises 100 profile pictures. Only part of the grid was exposed as links during observation, and the avatars have no visible names or captions; the grid below reproduces the observed portion as labelled placeholders."
2. **Heading utama Margin Journal Prime terpotong** — teks "4,100+ packs for Figma, Framer, Webflow and code by 580+ independent designers. One plan opens all o…" terpotong di tampilan outline di "all o…". Di build ditulis sampai titik potong itu, tidak dilengkapi.
3. **Bentuk aneh dipertahankan** — "3D Superscene 5 From $28" (angka "5" menyimpang), "3D Icons From$149/quarter" dan "Pro Access From$149/quarter" (tanpa spasi setelah "From") ditulis persis seperti tampil, tidak diperbaiki.
4. **Interaksi data-dead** — toggle "Circle" / "Square", tombol "Download All", klik avatar, newsletter (field email + "Get freebies"), link footer bestsellers, tombol sembunyikan banner Black Friday, toggle tema Margin Journal Prime, dan tombol tutup "×" banner cookie — efek klik semuanya BELUM TERAMATI; di build dibuat data-dead.
5. **Link "Explore the collection →" berpindah view** — klik link ini menuju halaman Margin Journal Prime; di build berpindah ke view Margin Journal Prime (judul dokumen berubah sesuai judul tab yang tercatat).
6. **Banner cookie Margin Journal Prime dirender apa adanya** — kotak gelap kiri bawah dengan teks verbatim "By continuing, you agree to our use of cookies. Cookie Policy" dan tombol tutup "×" (data-dead). Banner ini HANYA ada di halaman Margin Journal Prime; di Margin Journal Prime sendiri tidak ada banner cookie.
7. **Kontradiksi dipertahankan kedua sisi** — halaman Margin Journal Prime menulis "3,900+ packs" di teks Black Friday vs "4,100+ packs" di heading utama. Keduanya dirender apa adanya, tidak direkonsiliasi.
8. **Gambar diganti placeholder berlabel** — avatar ilustrasi dan gambar hero Margin Journal Prime (lanskap seperti bulan hitam-putih) tidak dipakai sebagai gambar; di build diganti placeholder deskriptif berlabel.
9. **Tidak ada warna hex / nama font** — warna dideskripsikan dengan kata-kata saja ("described, no hex published"); di build hanya dipakai nama warna CSS generik (white, black, lightgrey, grey, darkgrey, crimson). Teks huruf kapital ditulis langsung kapital, bukan lewat CSS text-transform.
10. **Judul tab tampilan kedua** — judul tab homepage "Margin Journal Prime - 100 Free Profile Pictures for Design"; judul tab halaman Margin Journal Prime "Margin Journal Prime: UI Kits, Templates and Fonts Made by Real Designers". Di build judul dokumen berubah lewat JS saat berpindah view (sesuai judul tab yang tercatat).
11. **Tidak ada animasi** — tidak ada animasi yang terverifikasi di situs ini; build statis. §8A 0 Terverifikasi.
12. **Perilaku tablet/mobile** — tidak teramati; tidak diklaim di build.
13. **Tidak ada header/nav di Margin Journal Prime** — sesuai laporan; build tidak menambahkan header/nav.
14. **Tidak ada harga di Margin Journal Prime sendiri** — harga muncul hanya di halaman Margin Journal Prime yang ditautkan.

## Tabel verifikasi (format Momoy v2)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Grid avatar | 100 gambar dijanjikan, sebagian terekspos | Sebagian grid sebagai placeholder berlabel + catatan jujur | Tidak ada — avatar tanpa nama, tidak boleh dikarang | Low |
| 2 | Margin Journal Prime | Heading utama | Terpotong di "One plan opens all o…" | Ditulis sampai titik potong | Tidak ada — tidak boleh dilengkapi | Low |
| 3 | Homepage | Footer bestsellers | "3D Superscene 5", "From$149/quarter" | Ditulis persis seperti tampil | Tidak ada — bentuk aneh dipertahankan | Low |
| 4 | Semua | Interaksi | Toggle, Download All, newsletter, banner — efek tidak teramati | Semua data-dead | Tidak ada — efek BELUM TERAMATI | Low |
| 5 | Margin Journal Prime | Kontradiksi pack | "3,900+ packs" vs "4,100+ packs" | Keduanya dirender | Tidak ada — tidak direkonsiliasi | Low |
| 6 | Semua | Animasi | Tidak ada yang terverifikasi | Tidak ada animasi | Tidak ada | Low |
