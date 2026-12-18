# LAPORAN PERBEDAAN — Replika vs Screen Asli: Velora 718 (ScreenShelf 03)
# URL screen (ScreenShelf): https://velora718.example
# URL situs live: https://velora718.example
# JENIS SITUS: SATU SCREEN WEB — Velora 718 marketplace NFT/token
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 7 belum teramati).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/mobbin/03-opensea/index.html) terhadap dokumen spesifikasi
# Fase 2 (replika-opensea-spesifikasi.md) dan berkas observasi
# (screenshelf-research-2026-11-22.md §8 dan screenshelf-fase-0-batch1-2026-11-22.md §03),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs screen asli dibuka bersamaan di browser) TIDAK
# dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 12).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: index.html (satu screen, desktop landscape, ±15 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Lil Puffins", "FLOOR PRICE $4,678.02", "PixelRogues", "Sleepy Lemur Sailing Club",
  "Featured Collections", "Search Velora 718", "$0.00", "deaf7a", "Plump Puffins",
  "$41.5K", "−1.4%", "$125.4K", "+0.6%", "$4,678.02", "−5%", "$34.1K", "+0.1%",
  "Kazeki", "$6,033.39", "+5.9%", "ITEMS 21,911", "TOTAL VOLUME $362.8M",
  "LISTED 2.8%", "This week’s curated collections", "Wabi-Sabi Syntax",
  "Ilan Doret", "Feed", "DeltaGravy", "Ferraro & Wildfield Realm…",
  "Memberships", "Photography", "Top/Trending", "1d").
- Yang paling merusak kemiripan: (1) gambar asli diganti stand-in gradien/siluet
  (tidak bisa disalin mentah — berhak cipta); (2) konflik antara screen yang
  ditangkap dan snapshot situs live — build mengikuti screen yang ditangkap,
  sehingga bila yang dibuka adalah situs live saat ini, hero/chip/trending akan
  terlihat berbeda; (3) identitas ikon di navigasi samping kiri tidak tercatat
  sehingga rail memakai ikon generik.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Screen | Hero, trending, Featured Collections | Gambar asli: foto/gambar koleksi "Lil Puffins", avatar tiap koleksi trending, gambar kartu Featured Collections | Semua gambar diganti stand-in gradien/siluet (siluet penguin CSS di hero, lingkaran gradien untuk avatar, panel gradien untuk kartu) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — gambar berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan gambar pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Screen | Semua | Screen yang ditangkap (Fase 0) vs snapshot situs live (research §8) BERBEDA: hero "Lil Puffins" vs "Sections by Gray Lune"; chip Gaming/Art/PFPs/Memberships/Music/Photography vs Memes/Trading Cards/Art/PFPs/Photography/Gaming; bar atas "Search Velora 718"/"$0.00"/"deaf7a" vs nav Home/Explore/Feed/Activity/More; trending 5 koleksi vs "Trending Tokens" + kolom "Discover" | Replika mengikuti SCREEN YANG DITANGKAP (Fase 0) — benar sesuai tugas, tapi akan tampak berbeda bila dibandingkan dengan situs live saat observasi research | Observasi ulang situs asli untuk memastikan varian mana yang tampil dalam keadaan apa (kemungkinan keadaan login/wallet terhubung vs logout, atau snapshot waktu berbeda); bila varian live yang benar, bangun varian itu sebagai screen terpisah — jangan mencampur keduanya dalam satu file | High |
| 3 | Screen | Navigasi samping kiri | Rail ikon (identitas dan urutan tiap ikon tidak tercatat di observasi) | Rail berisi ikon generik (home, compass, list, heart, more, settings) sebagai stand-in, dengan tooltip judul | Observasi ulang screen ScreenShelf dan catat identitas + urutan tiap ikon serta mana yang aktif; ganti ikon generik dengan ikon yang benar | High |
| 4 | Screen | Hero carousel | Carousel — slide lain selain "Lil Puffins", kontrol prev/next, dan dot indikator tidak tercatat | Hero dibangun sebagai kartu statis satu slide (slide "Lil Puffins" yang tercatat); tidak ada kontrol carousel | Observasi ulang screen dan catat slide lain + kontrol carousel; bila ada, bangun carousel dengan slide-slide itu | Medium |
| 5 | Screen | Daftar trending | Judul/heading di atas daftar dan baris ke-6 dst (jika ada) tidak tercatat | Daftar 5 baris tanpa heading, sesuai catatan Fase 0 | Observasi ulang screen; bila ada heading dan baris tambahan, tambahkan verbatim | Medium |
| 6 | Screen | Chip kategori + kontrol | Perilaku klik tiap chip (hasil filter), isi dropdown "1d", perilaku pencarian "Search Velora 718", isi menu bel/akun "deaf7a" tidak tercatat | Klik chip hanya memindahkan selected state; kontrol Top/Trending dan "1d" tampil statis; field pencarian readonly | Observasi ulang interaksi tiap kontrol di situs asli dan bangun perilaku yang teramati; jangan mengarang isi dropdown/hasil filter | Medium |
| 7 | Screen | Featured Collections | Judul kartu pertama tercatat terpotong: "Ferraro & Wildfield Realm…" | Judul tampil terpotong persis seperti tercatat ("Ferraro & Wildfield Realm…") | Observasi ulang dan catat judul lengkapnya, lalu ganti teks terpotong dengan judul lengkap verbatim | Medium |
| 8 | Screen | Bawah screen | Bagian di bawah Featured Collections tidak dapat dipastikan — capture ScreenShelf bisa terpotong di bawah viewport | Replika berakhir di Featured Collections; tidak ada konten tambahan | Observasi ulang screen penuh (scroll halaman ScreenShelf) dan catat bila ada section di bawah Featured Collections | Medium |
| 9 | Screen | Tipografi | Bold white sans headings, small-caps grey labels, tabular numbers; tidak ada nama font yang dipublikasikan | Font sistem (system sans/system sans/Arial) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 10 | Screen | Warna | Hex adalah perkiraan visual dari tampilan (tidak ada hex yang dipublikasikan) | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 11 | Screen | Chip "All" terpilih, hover | Keadaan fill persis chip terpilih dan styling hover tiap elemen tidak tercatat rinci | Chip terpilih tampil putih terisi (asumsi visual yang wajar); hover memberi latar gelap | Verifikasi tampilan chip terpilih dan hover di screen asli; samakan bila berbeda | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Bar atas: bar "Search Velora 718", "$0.00", bel, pengguna "deaf7a" — semua verbatim.
- Chip kategori: All (terpilih), Gaming, Art, PFPs, Memberships, Music, Photography — urutan dan ejaan sama; kontrol Top/Trending dan "1d" ada.
- Hero: "Lil Puffins", "By TheBurrowCompany", strip statistik "FLOOR PRICE $4,678.02, ITEMS 21,911, TOTAL VOLUME $362.8M, LISTED 2.8%" — semua verbatim, angka tidak diubah.
- Daftar trending: 5 baris dengan nama, harga, dan persentase verbatim — Plump Puffins $41.5K (−1.4%), PixelRogues $125.4K (+0.6%), Lil Puffins $4,678.02 (−5%), Sleepy Lemur Sailing Club $34.1K (+0.1%), Kazeki $6,033.39 (+5.9%); hijau untuk naik, merah untuk turun.
- Featured Collections: judul "Featured Collections", sub-judul "This week’s curated collections", tiga kartu — "Ferraro & Wildfield Realm…", "Wabi-Sabi Syntax by Ilan Doret", "Feed by DeltaGravy".
- UI gelap (dark) di seluruh screen; layout desktop landscape satu screen.
- Yang TIDAK ADA tetap tidak ada: tidak ada top banner "Velora 718 Mobile is live…", tidak ada menu teks Home/Explore/Feed/Activity/More, tidak ada section "Trending Tokens", tidak ada kolom "Discover", tidak ada footer, tidak ada form/popup/banner cookie/newsletter/keranjang/checkout, tidak ada video/audio/peta/3D, tidak ada tombol CTA di hero, tidak ada pagination/load more/infinite scroll.

## Sisa pekerjaan verifikasi
12. Perbandingan berdampingan LIVE (replika vs screen asli di ScreenShelf dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
13. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8 (varian screen vs live, identitas ikon sidebar, slide carousel lain, heading/baris trending, perilaku kontrol, judul lengkap kartu pertama, konten di bawah Featured Collections).

## Batasan yang jujur
- Isi di balik login/paywall: tidak dapat diverifikasi dari catatan ini — pengguna "deaf7a" dan "$0.00" menunjukkan keadaan akun, tapi isinya tidak tercatat.
- Data live: semua harga floor dan persentase adalah snapshot 22 Nov 2026 — di situs live nilainya berubah; replika memakai nilai snapshot dan mencatat tanggalnya.
- Gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1).
- Gambar detail ScreenShelf untuk Velora 718 tidak termuat saat observasi (grey placeholder dengan loading spinner) — detail visual halus tidak terverifikasi piksel-per-piksel.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan, bukan ditebak.
