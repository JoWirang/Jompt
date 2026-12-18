# Laporan Perbedaan — SyncHarbor Collective

- **URL:** https://syncharborcollective.example
- **JENIS SITUS:** Company profile / landing page (SaaS DevTools AI — homepage panjang + halaman Pricing)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, viewport 1919 × 998)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.

## Tabel perbedaan

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Gambar dashboard/screenshot produk besar di bawah tombol | Panel placeholder deskriptif berlabel "Dashboard product image — placeholder for the original product screenshot" | Tidak bisa diperbaiki — aset gambar asli tidak tersedia untuk dipakai ulang | Low |
| 2 | Homepage | Strip logo "TRUSTED BY" | Logo hanya gambar (BioCatch, Plaxidity X, Foretellix, Trax, Windward, Novisign, Sofwave) | Nama logo ditampilkan sebagai label teks ber-border (nama diambil dari label gambar di teks halaman) | Tidak bisa diperbaiki — logo asli berupa gambar; nama sudah sesuai label gambar halaman | Low |
| 3 | Homepage | Header | Logo "SyncHarbor Collective" dengan mark chevron/panah (gambar) | Teks "SyncHarbor Collective" + karakter chevron "›" berwarna ungu | Tidak bisa diperbaiki — mark logo asli berupa gambar | Low |
| 4 | Homepage | Hero | Logo header dan gambar dashboard masih loading (kosong) di screenshot pertama, ter-load di reload | Logo dan gambar dashboard tampil langsung (tanpa keadaan kosong) | Tidak perlu diperbaiki — keadaan kosong adalah kondisi loading sesaat, bukan tampilan akhir | Low |
| 5 | Homepage | "The Factory, From Intake to Review" | Seksi bertab; tab tidak diklik, panel mana yang tampil default di layar BELUM TERAMATI | Keenam panel ditampilkan semua (isinya terlihat di teks halaman); label tab data-dead | Tidak bisa diperbaiki tanpa observasi ulang — panel default tidak teramati | Medium |
| 6 | Homepage | FAQ | 10 pertanyaan, jawaban tertutup (accordion, tidak dibuka) | 10 pertanyaan ditampilkan sebagai daftar tertutup; klik tidak membuka apa pun (jawaban tidak dikarang) | Tidak perlu diperbaiki — sesuai observasi | Low |
| 7 | Homepage | Header | Header tetap di atas saat scroll; perubahan lain (menyusut / berubah warna) BELUM TERAMATI | Header sticky sederhana, tanpa perubahan ukuran/warna saat scroll | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 8 | Pricing | Footer | Footer tidak dicatat ulang di laporan observasi | Footer disalin sama dengan footer homepage | Verifikasi ulang di situs asli bila perlu — diasumsikan sama | Low |
| 9 | Homepage + Pricing | Banner cookie | Kotak hitam kiri bawah: "COOKIES" / "Optional analytics help us improve the site." / tombol "REJECT" dan "ACCEPT" (ACCEPT ungu) | Banner yang sama, tampil di kedua view; tombol REJECT/ACCEPT data-dead (tidak diklik, sesuai observasi) | Tidak perlu diperbaiki | Low |
| 10 | Homepage + Pricing | Tombol & link | Efek klik LOGIN, BOOK A DEMO, ● BOOK A DEMO, ● VIEW PLANS, ● Book A Demo, "Triage & Intake →", dropdown PRODUCT, link footer: BELUM TERAMATI | Semua dibuat data-dead (klik tidak melakukan apa pun) | Tidak bisa diperbaiki tanpa observasi ulang | Low |
| 11 | Homepage + Pricing | Navigasi antar-view | Klik nav "PRICING" membuka halaman Pricing (teramati) | Nav "PRICING" (header + footer) mengganti view ke Pricing; klik logo kembali ke homepage | Tidak perlu diperbaiki | Low |
| 12 | Homepage | Pita metrik | "94% Review Acceptance", "12× More Tickets Closed", "60% Faster Delivery", "30% PR Merge Success Rate" — tanpa periode/sampel | Angka yang sama, dicatat apa adanya | Tidak perlu diperbaiki | Low |
| 13 | Semua | Warna & tipografi | Warna dideskripsikan dengan kata-kata saja; nama font tidak dipublikasikan | Warna memakai nama warna CSS generik (black, white, lightgrey, dimgrey, blueviolet); font generik sans-serif | Tidak perlu diperbaiki — tidak ada hex atau nama font yang dikarang | Low |
| 14 | Semua | Responsif | Observasi hanya di satu ukuran desktop (1919 × 998) | Build dibuat untuk lebar desktop; perilaku tablet/mobile tidak ditiru | Tidak bisa diperbaiki tanpa observasi ulang | Low |

## Yang tidak direplika (sesuai laporan observasi)

- Jawaban FAQ (tertutup, tidak dibuka) — hanya 10 pertanyaan yang direplika.
- Isi dropdown "PRODUCT" (tidak dibuka) — hanya label "PRODUCT" di nav.
- Harga — tidak ada harga / angka dolar di situs asli, jadi tidak ada harga di replika.
- Halaman di balik login — tombol "LOGIN" tidak dipakai saat observasi.
- Halaman lain yang disebut di nav/footer (SECURITY, DOCS, BLOG, Terms Of Use, Privacy Policy, dll.) — hanya namanya yang tercatat, isinya BELUM TERAMATI.

## Batasan yang jujur

- Foto/gambar berhak cipta (logo "TRUSTED BY", gambar dashboard hero, mark logo) tidak bisa disalin mentah — diganti panel placeholder deskriptif.
- Perilaku mobile/tablet tidak teramati — ditulis "belum terverifikasi", bukan ditebak.
- Durasi animasi tidak teramati — semua ditulis "tidak tercatat".
- Kontradiksi angka dicatat kedua sisinya, tidak direkonsiliasi: "90%+ first-pass acceptance" vs "94% Review Acceptance" vs "30% PR Merge Success Rate"; "60% faster PR delivery" vs "60% Faster Delivery" (cocok); "12x more tickets closed" vs "12× More Tickets Closed" (cocok).
