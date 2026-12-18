# Laporan Beda — Beacon Labs Systems® (replika vs situs asli)

- **URL:** https://beaconlabssystems.example
- **JENIS SITUS:** Situs layanan jual lukisan — "Beacon Labs Systems®", dengan entry gate audio full-screen
- **Tanggal observasi:** 27 Nov 2026, 15:16–15:31 +03 (Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 12 (laporan-inspeksi-batch-12-dps.md) — bagian No. 258 — + replika-pieterkoopt-nl-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; HANYA layar gate — tidak ada homepage, tidak ada halaman kedua)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Homepage | Homepage lengkap di balik gate (header, hero, paragraf intro, langkah, FAQ, footer) | TIDAK ADA homepage di build — hanya layar gate yang teramati secara visual | Tidak perlu diperbaiki — homepage tidak pernah tercapai secara visual saat observasi; jangan karang homepage | Low |
| 2 | Gate | Tanda tangan intro | Tanda tangan tulisan tangan putih asli "Pieter Koopt" menggambar sendiri | Jalur SVG coretan placeholder yang menganimasikan stroke-dashoffset, lalu teks "Pieter Koopt" muncul — bentuk tanda tangan persis TIDAK direplika | Rekam bentuk tanda tangan asli bila tersedia | Low |
| 3 | Gate | Tanda tangan intro | Durasi gambar tanda tangan tidak tercatat | Animasi stroke memakai durasi placeholder di CSS (bukan durasi terukur) | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Gate | Ikon gelombang suara | Ikon gelombang suara kecil berdenyut halus | Bar vertikal CSS yang berdenyut via keyframes (durasi placeholder) | Ukur durasi/interval denyut persis bila memungkinkan | Low |
| 5 | Gate | Tombol "WITHOUT AUDIO" | Diklik 3×: halaman tidak berpindah, gate tetap | Tombol inert — klik tidak memindahkan halaman (sama seperti yang teramati) | Tidak perlu diperbaiki | Low |
| 6 | Gate | Tombol "WITH AUDIO" | Tidak diklik saat observasi; suara tidak pernah diaktifkan | Tombol statis/inert; tidak ada audio di build | Tidak perlu diperbaiki — suara tidak pernah diaktifkan | Low |
| 7 | Gate | Banner persetujuan | Banner Usercentrics / Cookiebot menutupi bagian bawah layar gate | TIDAK direplika di build — banner persetujuan hanya di spesifikasi §12 (konvensi: banner cookie/persetujuan tidak pernah direplika sebagai form; banner yang sama di Radian batch 12 juga tidak direplika) | Tidak perlu diperbaiki — sudah sesuai konvensi | Low |
| 8 | Semua | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, krem, putih — bukan kode hex terukur); font memakai keluarga generik sans-serif / serif / monospace | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 9 | Semua | Semua gambar | Foto/gambar situs asli | TANPA gambar sama sekali — build hanya teks, blok berwarna, dan SVG coretan | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Layar intro hitam: tanda tangan putih menggambar sendiri huruf demi huruf ("Pie…" lalu "Pieter Koopt" lengkap), berulang identik saat reload.
- Gate audio: ikon gelombang suara + "For the best experience, we recommend turning on your sound." + tombol "WITHOUT AUDIO" (outlined) + "WITH AUDIO" (filled, pucat).
- Banner persetujuan: teramati menutupi bagian bawah layar gate, tanpa kontrol X; TIDAK diterima/ditolak/disimpan/ditutup saat observasi; teks lengkap + toggle + tombol HANYA di spesifikasi §12, TIDAK direplika di build (konvensi banner cookie/persetujuan).
- Perilaku: klik "WITHOUT AUDIO" tidak memindahkan halaman; scroll tidak menggerakkan apa pun (gate fixed).
- Tidak ada audio di build (tidak ada tag audio, tidak ada autoplay).
- Animasi §8A: tanda tangan menggambar sendiri + ikon berdenyut diterapkan; hover "WITHOUT AUDIO", scroll, homepage tercapai — ditandai BELUM TERAMATI, tidak dibuat sebagai animasi.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- SELURUH copy homepage (header, hero, paragraf intro, heading langkah, FAQ, footer) — hanya dari page data, posisi di layar tidak terverifikasi.
- Body teks di bawah "STEP 01"–"STEP 04" — tidak terbaca secara visual.
- Tujuan tombol "WITHOUT AUDIO" / "WITH AUDIO" dan tautan navigasi.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut (tidak diukur).
