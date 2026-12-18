# Laporan Beda — Loom Works (gabungan No. 720)

Perbandingan antara situs asli (laporan inspeksi batch 104) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Garis menggambar (§8A r1, Terverifikasi) | Garis hitam tipis menggambar / memanjang; tertangkap dalam bentuk dan panjang berbeda: busur besar, lalu loop turun ke "result" | Garis SVG menggambar selama 2 detik (nilai TERUKUR terminal, GSAP drawSVG line1 + line2 paralel) | Tidak — §8A terisi 2 detik dari terminal; stand-in lama "5 detik" TIDAK dipakai |
| 2 | Homepage | Hover kata (§8A r2, BELUM) | Hover "ideas" dan "concept" 2×: tidak ada perubahan terlihat | Kata tanpa perubahan saat hover | Tidak — §8A BELUM |
| 3 | Homepage | Notice cookie/consent (§8A r3, BELUM) | Tampil statis di bawah tengah; tidak diklik | TIDAK dibangun (notice cookie tidak pernah di build); teks hanya di §12 spec | Tidak — aturan keras |
| 4 | Homepage | Empat kata | "ideas" (kiri bawah) / "concept" (kanan atas) / "design" (kanan bawah-tengah) / "result" (kiri bawah-tengah) | Dibangun apa adanya di posisi yang sama | Tidak |
| 5 | Homepage | Efek suara | Situs menyebut "fun sound effects" | TIDAK dibangun; tidak ada elemen audio di build | Tidak — aturan tanpa audio |
| 6 | Homepage | Halaman kedua / menu | Tidak ada halaman kedua yang terlihat; tautan menu hanya ada di page data | Tidak dibangun — tidak ada nav atau halaman kedua | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Notice cookie/consent — tidak diklik dan tidak dibangun (banner cookie/privacy tidak pernah di build); teksnya hanya dicatat di §12 spec.
- Efek suara — disebut situs ("fun sound effects") tapi tidak dibangun; build tanpa audio.
- Tautan menu dari page data — tidak terlihat di screenshot, jadi tidak dipakai dan tidak dibangun.
- §8A 1/3; r1 Terverifikasi dengan durasi TERUKUR 2 detik dari terminal (bukan stand-in). Tidak ada stand-in durasi pada situs ini.
