# LAPORAN PERBEDAAN — Replika vs Situs Asli: Anchor Reserve Craft (anchorreservecraft.example) — halaman "Trade"
# URL: https://anchorreservecraft.example
# Mobbin: https://anchorreservecraft.example
# JENIS SITUS: SaaS / web app — bursa crypto (crypto exchange), halaman "Trade"
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:23 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL dari capture, bukan nilai stylesheet Anchor Reserve Craft.
# Semua harga/angka adalah SNAPSHOT dari capture saat dilihat (22 Nov 2026), bukan nilai live.
# INI BURSA CRYPTO Anchor Reserve Craft (anchorreservecraft.example), BUKAN AI Anchor Reserve Craft Google.
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 10 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/mobbin/10-gemini/Anchor Reserve Craft/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-gemini-spesifikasi.md) dan kedua berkas sumber (prompt.md Tole
# + mobbin-fase-0-batch1-2026-11-22.md, section 10), termasuk parse HTML dan pengecekan
# string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs asli dibuka
# bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat
# di bawah (item 13). Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap
# spesifikasi, bukan tebakan.

## Ringkasan
- File replika: Anchor Reserve Craft/index.html (satu layar, 12 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di index.html
  (nav "Exchange", "Primary", "Home", "Trade", "Stake", "Portfolio",
  "Join Derivatives Leaderboard", "$ SGD", "Transfer"; "Trade"; "Search for assets";
  kesembilan chip filter; header kolom "Asset", "Price", "24hr Change", "% Change";
  ketujuh baris aset dengan harga dan perubahan 24 jam persis; "Make a trade", "Buy",
  "Sell", "Convert", "Frequency", "Once", "Amount", "$ 0", "SGD", "$50", "$100",
  "$500", "$1000", "BTC", "Bitcoin", "SGD balance", "$10.00 SGD", "Instant",
  "Review order").
- Cek negatif lolos: tidak ada konten homepage Tole (0× "Smarter predictions", 0× "Powered by Grok",
  0× "Monitoring Live", 0× "Get paid out", 0× "Certified. Regulated. Licensed.");
  tidak ada fee strip (0× "1.49%"); tidak ada "% Change" Chainlink yang dikarang
  (sel ditandai "—" sebagai belum terverifikasi).
- Yang paling merusak kemiripan: "% Change" Chainlink tidak terverifikasi (tertutup tombol
  Mobbin), baris aset di bawah Chainlink terpotong di capture, dan logo/wordmark top bar
  tidak tercatat — plus konflik sumber Tole-vs-Fase 0 (homepage vs layar Trade).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Trade | Tabel aset — Chainlink | Nilai "% Change" Chainlink ada di layar asli | Sel "% Change" ditampilkan "—" (abu-abu) dengan penanda belum terverifikasi | Observasi ulang capture/layar asli tanpa tertutup tombol "See similar" Mobbin; isi nilai verbatim bila terlihat | High |
| 2 | Trade | Tabel aset — baris bawah | Baris aset berlanjut di bawah Chainlink | Hanya 7 baris yang terlihat; tidak ada baris di bawah Chainlink | Observasi ulang capture dengan scroll; salin baris tambahan verbatim dan tambahkan | High |
| 3 | Trade | Top bar | Ada logo/wordmark Anchor Reserve Craft (bentuk tidak tercatat) | Top bar dimulai dari "Exchange"; tidak ada wordmark | Observasi ulang top bar dan catat bentuk/teks/posisi wordmark; tambahkan sesuai observasi | Medium |
| 4 | Trade | Tabel aset — ikon koin | Ikon koin asli tiap aset (logo merek berwarna) | Lingkaran berwarna + simbol huruf sebagai stand-in (SVG/CSS) | Ikon koin adalah logo merek berhak cipta — tidak bisa disalin mentah. Perbaikan terbaik: pakai logo resmi berlisensi atau tangkapan layar observasi, dan catat tetap sebagai perbedaan | Medium |
| 5 | Trade | Top bar — penanda aktif | "Trade" terpilih (gaya penanda persis tidak tercatat) | Teks putih tebal + garis bawah putih (pendekatan) | Observasi ulang dan samakan gaya penanda aktif (garis bawah? latar? warna?) | Medium |
| 6 | Trade | Panel — tab Buy | Tab "Buy" terpilih (gaya penanda persis tidak tercatat) | Teks gelap tebal + garis bawah gelap (pendekatan) | Observasi ulang dan samakan gaya penanda tab aktif | Low |
| 7 | Trade | Pencarian | "Search for assets" (bentuk persis — placeholder input atau label — tidak tercatat pasti) | Dibangun sebagai input pencarian dengan placeholder "Search for assets" | Observasi ulang dan konfirmasi apakah ini placeholder input; samakan bila berbeda | Low |
| 8 | Trade | Tabel aset — bintang watchlist | XRP berbintang terisi; status bintang baris lain tidak tercatat | Bintang terisi hanya di baris XRP; baris lain tanpa bintang | Observasi ulang dan catat status bintang tiap baris; tambahkan bila ada | Low |
| 9 | Trade | Semua | Harga/angka live yang berubah | Nilai snapshot 22 Nov 2026 (harga live akan berbeda) | Sudah sesuai aturan Moy — data live hanya bisa jadi snapshot. Bukan bug; jangan "diperbaiki" dengan harga live | — |
| 10 | Trade | Semua | Warna & tipografi situs asli | Hex perkiraan visual (#000000, #16a34a, #dc2626, dst.); nama font tidak dikarang | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan visual memang batasnya; jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Low |
| 11 | Trade | Semua | Layout tablet/mobile live | Replika punya fallback responsif dasar (kolom menumpuk di bawah 1000 px) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 12 | Trade | Semua | Interaksi: klik chip filter, sort kolom, bintang, tombol jumlah cepat, tab Sell/Convert, "Instant >" | Ditampilkan statis; chip/tab tidak mengubah isi (perilaku tidak teramati) | Amati tiap interaksi di live site; replikasi perilakunya bila terverifikasi | Medium |
| 13 | Trade | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Top bar hitam: "Exchange", "Primary", "Home", "Trade" (terpilih), "Stake", "Portfolio", "Join Derivatives Leaderboard", "$ SGD", "Transfer", ikon bel, avatar.
- Judul "Trade" + pencarian "Search for assets".
- Kesembilan chip filter dengan "All" terpilih (hitam).
- Header kolom "Asset", "Price", "24hr Change", "% Change".
- Ketujuh baris aset verbatim dengan format angka persis ("$141,772.32", "+$3,141.04", "+2.27%", "$322.740", "$4.18877", "-$0.01773", "-0.42%", "$1.349", "+$0.000", "+0.03%", "$0.44567", "$32.81888", "+$1.13480"); kenaikan hijau, penurunan merah; bintang terisi di baris XRP.
- Panel "Make a trade": "Buy" (terpilih) / "Sell" / "Convert", "Frequency" — "Once", "Amount" — "$ 0 / SGD", "$50", "$100", "$500", "$1000", "BTC / Bitcoin", "SGD balance / $10.00 SGD", "Instant >", "Review order" (abu, nonaktif/disabled).
- Halaman putih, top bar hitam; tidak ada footer di capture.
- Yang TIDAK ADA tetap tidak ada: tidak ada konten homepage Tole (prediksi/Grok/fee/sertifikasi), tidak ada fee strip, tidak ada CTA "Download the app", tidak ada grafik/chart, tidak ada loader, tidak ada popup/modal/banner cookie/newsletter, tidak ada chrome Mobbin (Save/Copy, "See similar", rail layar serupa).
- Penyimpangan SADAR dari generation prompt Tole (format lama): prompt Tole merekomendasikan MENAMBAH fee strip, jalur hero dua arah, dan teks risiko prediksi, serta membangun homepage prediksi. Aturan Moy melarang menambah elemen dan build mengikuti layar yang di-capture (Fase 0) — replika mengikuti layar Trade, bukan rekomendasi audit/homepage Tole. Bukan bug; jangan "diperbaiki" dengan menambah konten homepage.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1, 2, 3, 5, 6, 7, 8, 11, 12 ("% Change" Chainlink, baris bawah tabel, wordmark top bar, gaya penanda aktif, bentuk pencarian, bintang tiap baris, layout tablet/mobile, perilaku interaksi).

## Batasan yang jujur
- Isi di balik login: halaman Trade adalah halaman aplikasi bursa — isi di balik login tidak dimasuki; hanya tampilan layar yang ter-capture yang direplikasi.
- Data live: harga, perubahan 24 jam, dan saldo hanya bisa jadi snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta (ikon/logo koin) tidak disalin mentah — replika memakai lingkaran berwarna + simbol sebagai stand-in, dan mencatatnya sebagai perbedaan (item 4).
- Hex adalah perkiraan visual dari capture, bukan nilai stylesheet Anchor Reserve Craft; tidak ada nama font yang terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
- KONFLIK SUMBER: catatan Tole mendeskripsikan homepage anchorreservecraft.example, Fase 0 mendeskripsikan layar Trade — halaman berbeda dari situs yang sama. Pass ini mereplikasi layar Trade saja; homepage Tole memerlukan observasi terpisah.
