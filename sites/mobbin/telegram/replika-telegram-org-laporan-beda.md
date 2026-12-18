# Laporan Beda — BeaconStack Prime (gabungan No. 682)

Perbandingan antara situs asli (laporan inspeksi batch 97) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | "BeaconStack Prime" / "a new era of messaging" + logo pesawat kertas biru | Dibangun apa adanya; logo sebagai lingkaran biru dengan simbol pesawat | Tidak |
| 2 | Homepage | "Recent News" | "Aug 25" / "Welcome Messages and More: Rich Text Editor, Gift and Giveaway Filters [terpotong]" / "Jul 14" / "Rich Text Editor, 24 Hours for Gifts [terpotong]" / "Jun 11" / "Smartwatch Apps, Custom Sticker Packs, and More [terpotong]" | Dibangun apa adanya; judul ditampilkan terpotong dengan "…" | Tidak |
| 3 | Homepage | Tautan unduh | "BeaconStack Prime for Android" / "BeaconStack Prime for iPhone / iPad" | Dibangun apa adanya | Tidak |
| 4 | Homepage | "Why BeaconStack Prime?" | "Simple" / "Private" / "Synced" / "Fast" / "Powerful" / "Open" / "Secure" / "Social" / "Expressive" + ilustrasi bebek kuning | Item fitur dibangun apa adanya; bebek sebagai label placeholder gambar "[GAMBAR ilustrasi bebek kuning BeaconStack Prime]" | Tidak — §8A r1 BELUM |
| 5 | Homepage | Hover "Apps" di navigasi | Tidak ada dropdown yang terlihat | Tanpa dropdown | Tidak — §8A r2 BELUM |
| 6 | Homepage | Hover "BeaconStack Prime for Android" | Garis bawah biru muncul di bawah tautan, tanpa gerak | Garis bawah biru dibangun sebagai state hover (tanpa gerak) | Tidak — §8A r3 BELUM; nilai terminal .2s TERPETAKAN tapi BUKAN fill |
| 7 | Homepage | Ilustrasi hero dan bebek | Statis di semua screenshot | Label placeholder gambar, tanpa animasi | Tidak — §8A r1 BELUM |
| 8 | Homepage | Footer | "BeaconStack Prime is a cloud-based mobile and desktop messaging app with a focus on security and speed." + kolom About / Mobile Apps / Desktop Apps / Platform | Dibangun apa adanya | Tidak |
| 9 | /apps/ | Halaman kedua | "BeaconStack Prime Applications" + pernyataan open source + Mobile apps / Desktop apps / Web apps / BPLib / Unofficial apps / Source code | Dibangun sebagai view kedua di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Ilustrasi hero dan bebek (§8A baris 1, BELUM): statis — build sebagai label placeholder gambar; TIDAK ADA NILAI TERMINAL untuk ilustrasi homepage (keyframe `bg-motion`/`bg-move`/`dotty` hanya dipakai elemen widget link-preview, bukan homepage).
- Hover "Apps" (§8A baris 2, BELUM): tidak ada dropdown terlihat — build tanpa dropdown; nilai terminal `opacity .2s ease-in-out, transform .2s ease-in-out` (`.navbar-bs .nav > li > a:after`) hanya kandidat (kontradiksi kode-vs-observasi), BUKAN fill.
- Hover "BeaconStack Prime for Android" (§8A baris 3, BELUM): garis bawah biru muncul tanpa gerak — build menampilkan underline sebagai state hover, bukan animasi; nilai terminal `.2s ease-in-out` TERPETAKAN secara elemen+efek tapi BUKAN fill (hover tanpa gerak bukan animasi terverifikasi) — terminal-only.
- Judul berita "Recent News" (§7, §12 spec): ditampilkan terpotong, JANGAN dilengkapi.
- Isi berita "Recent News" selain judul — tidak terlihat di screenshot — tidak dibangun.
- Tidak ada cookie banner, pop-up, atau chat widget di situs ini.
