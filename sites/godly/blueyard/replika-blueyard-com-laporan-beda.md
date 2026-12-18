# Laporan Beda — Driftless Co (gabungan No. 389)

Perbandingan antara situs asli (laporan inspeksi batch 38 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Loader | Kubus hitam berputar/miring 3D + persentase "000%" → 100%, ~40–50 detik (muat awal) dan ~45 detik (reload) | TIDAK di build — konten tampil langsung tanpa layar loading | Tidak — loader adalah indikator loading, hanya §12 |
| 2 | Homepage | Hero | "Will it be Utopia, or Oblivion?", subjudul [terpotong], "Read the manifesto", "Selected Portfolio Highlights", "Selected Track Record Highlights", "N-of-1 visions for an era of Black Swans.", "View our full portfolio" | Sama, verbatim | Tidak |
| 3 | Homepage | Bola hero | Bola persik/oranye membesar + naik/mengisi layar saat scroll; latar krem → merah muda → ungu → biru mengikuti bagian 01/05 | Bola lingkaran membesar/naik mengikuti scroll (scroll-linked, tanpa durasi); latar berubah mengikuti bagian | Tidak |
| 4 | Homepage | Partikel kilau | Bintik putih/oranye berkelip di permukaan + sekeliling bola; susunan sedikit berbeda antar screenshot | Bintik-bintik STATIS di bola; kilau berdurasi tidak direplika karena durasinya tidak tercatat | Tidak — tidak ada durasi yang diklaim |
| 5 | Homepage | Bagian 01/05 | Introduction, Computing, Engineering, Biology, Crypto — scroll dikendalikan per-bagian | Bagian-bagian halaman panjang biasa dengan label "01/05" s.d. "05/05"; scroll-jacking tidak direplika | Tidak — perpindahan terkunci bukan animasi berdurasi |
| 6 | Homepage | Portofolio | Sorotan hero (13 kartu) + Computing (25) + Engineering (12) + Biology (15) + Crypto (29), masing-masing "Visit site" | Sama, verbatim; nama + deskripsi yang tercatat; tautan data-dead | Tidak |
| 7 | Homepage | Team | "Who We Are", "We are a small and equal partnership based in the US and Europe, founded in 2016, managing $500M in [terpotong]", 12 INVESTMENT TEAM + 8 OPERATIONS, "BACK TO TOP" | Sama, verbatim | Tidak |
| 8 | Homepage | Ticker berita | "LIVE", "Castelion raises $1bn Series C at a $13bn valuation" (berulang); posisi tidak berubah jelas antar screenshot | Teks STATIS di kanan bawah; bukan marquee berjalan | Tidak — sesuai pengamatan; marquee 20,4s dari CSS hanya tercatat di terminal (§12) |
| 9 | Homepage | Hover Site navigation | Di-hover 2×: tidak ada perubahan visual, menu tidak terbuka | Tombol tampil tanpa menu; tidak ada efek hover | Tidak |
| 10 | Homepage | Judul + kartu muncul | Judul bagian dan kartu portofolio muncul saat bagian aktif; tidak ada fade/slide bertahap terukur | Konten tampil langsung saat bagian masuk layar | Tidak |
| 11 | Manifesto | Teks lengkap | Teks manifesto lengkap verbatim (§10 spec), dimuat langsung tanpa loader | Sama, verbatim, sebagai bagian Manifesto di build | Tidak |
| 12 | Semua | Pop-up / cookie | Tidak ada pop-up, tidak ada banner cookie | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Loader (kubus + persentase, ~40–50 detik): indikator loading, hanya §12 — build menampilkan konten langsung.
- Bola hero 3D asli dan partikel kilau berkelip: bola diganti lingkaran stand-in yang membesar mengikuti scroll; kilau dibangun statis karena durasi berkelip tidak tercatat (tidak ada keyframes partikel di CSS; kemungkinan canvas/JS).
- Scroll per-bagian yang dikunci (scroll-jacking): tidak direplika — menekan End di build langsung ke bawah halaman.
- Teks yang terpotong di layar ditandai "[terpotong]" persis seperti laporan; tidak dikarang lanjutannya.
- KONTRADIKSI RINGAN (tidak direkonsiliasi): CSS terminal mencatat ticker marquee 20,4s (`--speed: 20.400000000000002s`, default 40s), tetapi observasi menyebut posisi ticker "tidak berubah jelas". Build mengikuti pengamatan (statis); nilai 20,4s hanya tercatat di §8A #5 sebagai terminal-only.
- Titik LIVE berdenyut `pulse` 1,5s dari CSS terminal tidak ada baris §8A-nya; denyut tidak dibangun sebagai animasi di build.
- Token warna latar bagian (krem → merah muda → ungu → biru) TIDAK ditemukan di CSS yang diunduh — warna latar di build memakai nama warna deskriptif (krem pucat, merah muda, ungu, biru), bukan kode hex.
