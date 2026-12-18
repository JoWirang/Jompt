# Laporan Beda — Papertrail Craft de Papertrail Craft (gabungan No. 489)

Perbandingan antara situs asli (laporan inspeksi batch 58) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Headline | "DREAM BABY DREAM" huruf hitam sangat besar + "Papertrail Craft DE Papertrail Craft Ltd" bertumpuk di kanan | Sama (teks); garis tipis melingkar di bawah headline tidak digambar | Tidak — garis hias bukan teks |
| 2 | Homepage | Tile kolase | Mula-mula blok warna solid (hijau gelap, cokelat taupe, hijau-abu pucat), lalu foto termuat (ruang makan kursi kayu, langit-langit berkubah putih berusuk + seluncuran spiral, interior malachite hijau zamrud, ruangan berpanel kayu) | Tile warna solid lalu fade-in ke placeholder berlabel, 0.2s cubic-bezier(.215,.61,.355,1) | Tidak — foto asli tidak tersedia |
| 3 | Homepage | Tile taupe besar | Masih belum teramati termuat pada load pertama | Placeholder berlabel | Tidak — foto tidak teramati |
| 4 | Homepage | "FUTURE" | Sebagian terlihat, terpotong di tepi kiri | Tidak ada di build | Tidak — teks terpotong hanya dicatat di spesifikasi §12 |
| 5 | Homepage | Footer | Tidak pernah teramati | Tidak dibangun | Tidak — tidak teramati |
| 6 | Profile | Teks praktik + alamat + kontak | "Papertrail Craft Ltd IS A MULTIDISCIPLINARY PRACTICE…" + "54 W 21ST ST…" + "CONTACT: hello@papertrailcraft.example +1 212 965 8755" + "INSTAGRAM NEWSLETTER" | Sama | Tidak |
| 7 | Profile | Daftar press / CLIENTS | "WIRED", "WSJ. MAGAZINE", "WWD", "CLIENTS:" + 28 nama sampai "RELATED GROUP" terpotong di bawah; sisa tidak teramati | Nama-nama yang teramati saja, statis (tidak auto-scroll) | Tidak — sisa daftar tidak teramati; auto-scroll tidak terverifikasi |
| 8 | Profile | Auto-scroll daftar | Tampak berada di tengah daftar berulang / auto-scroll — hanya "tampak", tidak teramati jelas | Daftar statis | Tidak — gerakan tidak terverifikasi |
| 9 | Homepage | Hover (SELECTEDWORK, PROFILE) | Tidak ada perubahan yang terlihat | Tidak ada perubahan | Tidak |
| 10 | Semua | "DREAM BABY DREAM" di HTML SSR | Tidak ada di HTML mentah (JS-rendered) | Headline dibangun dari laporan browser | Tidak — drafting mengacu laporan browser |

## Yang tidak bisa direplika (dan kenapa)

- Foto-foto kolase: diganti placeholder berlabel; tidak ada foto asli di build.
- "FUTURE" terpotong di tepi kiri: hanya dicatat di spesifikasi §12, tidak dibangun sebagai teks terpotong.
- Footer homepage: tidak pernah teramati, tidak dibangun.
- Sisa daftar CLIENTS/PRESS Profile: tidak teramati, tidak dibangun.
- Auto-scroll daftar Profile: tidak terverifikasi di browser dan tidak terkonfirmasi dari terminal; daftar dibangun statis.
- Animasi intro slider `introAnim` 1.6s: milik `.project-slider`, bukan kolase homepage; tidak dipakai di build.
