# Laporan Beda — SynthDrive One (iOS Empty State)

- **URL Mobbin:** https://synthdriveone.example
- **JENIS:** Layar aplikasi iOS — empty state (satu layar)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-10-mobbin (laporan-inspeksi-batch-10.md)

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Layar aplikasi | Ukuran frame & elemen | Tidak diukur di laporan | Frame memakai ukuran perkiraan (lebar 390, rasio 390/844, sudut membulat) | Ukur dari capture | Low |
| 2 | Layar aplikasi | Durasi transisi | Tidak tercatat | Build memakai nilai placeholder | Verifikasi durasi saat observasi lanjutan | Low |
| 3 | Layar aplikasi | Ikon-ikon | Ikon kaca pembesar, kamera, dan ikon tab bar (gambar) | Glyph teks / SVG placeholder berwarna deskriptif (⌕, ikon kamera SVG, ⌂, ▣, ☺, ✳) | Ganti dengan gambar asli bila tersedia | Low |
| 4 | Layar aplikasi | Label tab tengah | Tidak ada label yang terbaca di capture | Tidak ada label — hanya ikon asterisk / bintang | Observasi ulang bila label muncul | Low |
| 5 | Layar aplikasi | Layar setelah "LIST YOUR ITEM" diketuk | Tidak dibuka | Tidak dibangun — isinya belum teramati | Observasi layar setelahnya lalu bangun | Medium |

## Yang sudah sama

- Status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai (putih di atas latar gelap).
- Search field berisi teks verbatim "asics novablast 5 gravel" dengan ikon kaca pembesar di kiri dan ikon kamera di kanan, outline ungu-biru tipis, interior gelap.
- "Cancel" (garis bawah) tepat di kanan search field.
- Segmen "ALL" (kotak putih terisi, teks gelap) / "SHOES" / "APPAREL" (teks abu-abu redup).
- Pesan empty-state terpusat: "No Results Found", "Try searching by:", "Brand, Item Name, SKU", "or".
- Tombol kecil outline berteks ungu-biru "LIST YOUR ITEM".
- Area gelap kosong yang luas di bawah pesan empty-state — dibiarkan kosong.
- Tab bar bawah gelap dengan lima item "HOME" / "SEARCH" / [tab tengah — ikon saja] / "ORDERS" / "ACCOUNT"; ikon tab tengah lebih besar, terang, seperti asterisk / bintang, tanpa label.
- Home indicator bar terang pendek di paling bawah tengah.
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja tidak direplika.

## Yang BELUM TERAMATI

- Semua animasi (§8A: 0 terverifikasi, 5 belum teramati) — umpan balik ketuk field pencarian, "Cancel", segmen, tombol "LIST YOUR ITEM", dan item tab bar bawah; semua durasi "tidak tercatat".
- Label tab tengah (jika ada) — tidak terbaca di capture.
- Tujuan "Cancel", segmen, tombol "LIST YOUR ITEM", dan item tab bar.
- Layar setelah tombol "LIST YOUR ITEM" diketuk.
- Ukuran persis frame ponsel dan tiap elemen.
