# Laporan Beda — Tomasz Novak Plus (replika vs situs asli)

- **URL:** https://tomasznovakplus.example
- **JENIS SITUS:** Situs personal / portofolio desainer (proyek, sosial media, bio)
- **Tanggal observasi:** 29 Nov 2026 ~14:26 Makkah
- **Sumber:** laporan inspeksi batch-140-dps-onepagelove (laporan-inspeksi-batch-140-dps.md) + replika-ormanclark-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage saja — halaman kedua EKSTERNAL tidak dibangun)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (white, black, dimgray, lightgrey, gold, yellow — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Avatar | Foto avatar asli (hitam-putih) + lingkaran kuning menutupi wajah | Blok placeholder bundar berlabel "[GAMBAR] Avatar bundar hitam-putih Tomasz Novak Plus, lingkaran kuning menutupi wajah" | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 3 | Homepage | Heading | Baris pembuka heading (mengandung {name} dan ":wave:") terpotong di tepi atas di tiap tangkapan | Heading dibangun verbatim dari bagian yang terlihat + tag literal "&lt;h1&gt;" di awal, ":wave:" di kepala heading, "&lt;/h1&gt;" di akhir; kata pembuka persis sebelum ":wave:" tidak dikarang | Tidak ada — baris pembuka tidak pernah tertangkap; posisi ":wave:" dicatat di §11 spec | — |
| 4 | Homepage | Ikon proyek | Ikon bundar warna-warni asli (lemon ungu/kuning, biru, hitam dengan kotak warna, gradien pink/ungu) | Lingkaran warna bernama (gold, dodgerblue, black, mediumorchid) sebagai aproksimasi | Ganti dengan ikon asli bila tersedia | Low |
| 5 | Homepage | Hover baris | Highlight abu muda membulat; spring Framer 0,3 detik (terminal-only) | Highlight abu muda membulat sebagai perubahan instan tanpa durasi transisi | Tidak ada — r1 BELUM, observasi instant swap | — |
| 6 | Homepage | Reveal saat load | Konten muncul dari opacity 0.001 + translateY 40px, spring 0,4 detik (temuan terminal tambahan, bukan §8A) | Konten tampil langsung tanpa reveal | Tidak ada — bukan baris §8A; tidak teramati sebagai mid-transition di observasi | — |
| 7 | Halaman kedua | tomasznovakplus.example | Situs eksternal terpisah (banner kuning penutupan 31 Mar 2027, hero ungu "Sell digital products globally, now on Stripe") | Tidak dibangun sebagai view; hanya didokumentasikan di §9; tautan proyek menaut ke situs eksternal masing-masing | Tidak ada — halaman kedua EKSTERNAL, sesuai aturan | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk heading dengan token {location} / {ability} / {creative quirk} dan tag literal "&lt;h1&gt;"/"&lt;/h1&gt;", seluruh daftar "Projects:" (tomasznovakplus.example, Dunked.com, PremiumPixels.com, Iconic.app), "Social Media:" (Twitter @tomasznovakplus · 75k, Dribbble @tomasznovakplus · 38k), seluruh "Bio:" empat paragraf, "Here's to those making it on their own terms.", "@tomasznovakplus".
- Layout kolom kiri sempit di latar putih, tanpa navigasi header atau footer.
- Hover baris memberi highlight abu muda membulat (instan, sesuai observasi).
- §8A 0/1 sesuai keputusan parent: r1 BELUM, durasi "tidak tercatat".

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Durasi §8A r1: tidak tercatat. (Nilai terminal spring Framer duration .3, ease [.44,0,.56,1], damping 60, stiffness 500 hanya di section INSPEKSI TERMINAL — tidak mengisi §8A.)
- Kata pembuka persis heading sebelum ":wave:" (terpotong di tepi atas di semua tangkapan).
- Tablet dan mobile: not verified.
