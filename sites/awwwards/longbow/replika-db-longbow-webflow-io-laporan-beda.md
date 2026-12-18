# Laporan Beda — Ridgeline Nine (replika vs situs asli)

- **URL:** https://ridgelinenine.example
- **JENIS SITUS:** Otomotif (sports cars) — situs site builder
- **Tanggal observasi:** 27 Nov 2026, Env 1 08:28–08:55 +03
- **Sumber:** laporan inspeksi DPS batch 10 (laporan-inspeksi-batch-10-dps.md) — bagian No. 246 — + replika-db-longbow-webflow-io-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Speedster sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero dan section | Foto asli (mobil di lembah berhutan, foto udara mobil di jalan pedesaan, thumbnail mobil di panel hover) | Blok placeholder berwarna deskriptif dengan label isi foto — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hijau teal gelap, mint pucat, hitam, putih — bukan kode hex terukur); font memakai keluarga generik sans-serif / serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Loader | Hero baru muncul setelah tunggu sekitar 8 detik (waktu tunggu, bukan durasi animasi yang terukur) | Loader dipercepat wajar di build (sekitar 3 detik) agar bisa dipakai | Tidak perlu diperbaiki — percepatan disengaja dan dicatat di sini | Low |
| 4 | Homepage | Section ter-pin | Section ter-pin sementara teks dan gambar berubah/cross-fade; kata model membesar memenuhi layar | Section ter-pin memakai posisi menempel (sticky) + cross-fade berbasis scroll di satu file; perilaku sama, implementasi disederhanakan | Tidak perlu diperbaiki — perilaku dipertahankan | Low |
| 5 | Homepage, Speedster | Semua | Homepage + Speedster sebagai halaman terpisah (URL berbeda: / dan /speedster#reserve) | Satu file index.html; Speedster sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 6 | Speedster | Disclaimer | Disclaimer diulang empat kali di halaman | Disclaimer ditampilkan empat kali di view Speedster, sama seperti situs asli | Tidak perlu diperbaiki | Low |
| 7 | Semua | Semua | Durasi / easing animasi persis (loader, kata "Ridgeline Nine", cross-fade, parallax) | Nilai interval/transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "THE WORLD'S FIRST FEATHERWEIGHT ELECTRIC SPORTS CAR"; "Ridgeline Nine"; "Speedster" / "Roadster" dengan "1 OF 150" dan "Reserve Your Speedster +" / "Reserve Your Roadster +"; "FEATHERWEIGHT, ELECTRIC. UNLIKE ANYTHING BEFORE."; paragraf manifesto lengkap; "Celeritas Levitas"; "British Hand-Built Sports Cars"; "Featherweight electric sports cars hand-built in Britain. Ridgeline Nine cars are defined by their lightness, balancing agility with timeless beauty."; "Reserve your Speedster +"; "0–60 MPH / 3.5 SECONDS"; "WEIGHT / 895 KG"; "RANGE / UP TO 275 MILES (WLTP)"; "01 Speedster" / "02 Roadster"; "CRAFTSMANSHIP", "PERFORMANCE", "DESIGN" dengan paragraf berawal yang teramati (terpotong sampai titik potong, sesuai laporan); "Adding Lightness"; "THE PURSUIT OF LIGHTNESS" dan 5 prinsip; "01 Martin Tapley" — "Co-Founder / Chief Executive ...", "02 Jana Keller" — "Co-Founder / ...", "03 Dorian Daley" — "Co-Founder / ...", "04 Declan ..."; "OUR TEAM"; "OUR VISION" (terpotong sampai titik potong); footer "Ridgeline Nine", ".CONTACTS", "L71-75 Fletcher Street, Orchard Market, Ashcombe, AS2 0RN, United Kingdom", "hello@ridgelinenine.example", "hello@ridgelinenine.example", "Ridgeline Nine Motorcar Company Limited – Company number 00000147", "© COPYRIGHT 2025. POWERED BY CANVASLY", "CLIMATE STATEMENT", "TERMS & CONDITIONS", "PRIVACY POLICY", "MADE IN DIGITAL STEWARDS".
- Halaman Speedster: "Reserve now by selecting your model", "RESERVE NOW", script "by", spesifikasi "0–62 MPH / 3.5 SECONDS*", "WEIGHT / 895 KG*", "RANGE / 275 WLTP*", "LIMITED / 1 OF 150*", "PRICE / 84,995 £*", disclaimer diulang empat kali, tiga tingkatan reservasi (".01 Speedster Limited Edition", ".02 Autograph Edition Reservation", ".03 Reservation") dengan harga £125,000 / £5,000 / £1,000.
- Kontradiksi dipertahankan apa adanya: "Celeritas Levitas" vs "Celeritas levitatis"; "VEHICLED"; "L71-75 Fletcher Street"; "0–60 MPH" vs "0–62 MPH"; "© COPYRIGHT 2025" sementara observasi 2026; "LIMITED TO 150 LIMITED SPEEDSTERS".
- Animasi §8A: loader gradien fade/menampilkan hero; kata "Ridgeline Nine" menggeser/mengembang dengan overlay abu-abu terangkat; section ter-pin dengan cross-fade dan kata model membesar; hover kartu "Speedster" mengembang + panel kaca muncul; parallax gambar vs teks; intro hero terulang identik saat reload — diterapkan; hover kartu "Roadster" — ditandai belum teramati, tidak dibuat sebagai animasi.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Efek hover pada kartu model "Roadster".
- Tujuan tautan header "MODELS +".
- Tujuan tautan footer ("CLIMATE STATEMENT", "TERMS & CONDITIONS", "PRIVACY POLICY").
- Isi lengkap paragraf "CRAFTSMANSHIP", "PERFORMANCE", "DESIGN", dan "OUR VISION" (terpotong di laporan).
- Peran tim lengkap (terpotong di tepi layar).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
