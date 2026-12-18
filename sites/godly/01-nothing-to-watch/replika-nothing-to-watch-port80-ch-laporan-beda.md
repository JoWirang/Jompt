# LAPORAN PERBEDAAN — Replika vs Situs Asli: NightRun Craft
# URL: https://nightruncraft.example
# JENIS SITUS: Lain-lain — satu halaman seni/interaktif/eksperimen
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 18 (23 Nov 2026) — 8 gerakan terverifikasi, 6 belum teramati; konflik baru: entry screen + Continue tidak tampil di sesi itu, panel "Keyboard Shortcuts" via "Toggle view mode", dan elipsis headline 2 → 3 titik dengan pemicu belum terpecahkan.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/godly/01-nothing-to-watch/nothing-to-watch-port80-ch/index.html)
# terhadap dokumen spesifikasi Fase 2 (replika-nothing-to-watch-port80-ch-spesifikasi.md)
# dan berkas sumbernya (godly-research-2026-11-22.md bagian 1 dan
# godly-fase-0-batch1-2026-11-22.md bagian 01), termasuk parse HTML dan pengecekan
# string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs asli dibuka
# bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat
# di bawah (item 10). Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap
# spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (satu halaman, self-contained, 11.161 byte)
- Parse HTML: bersih (tidak ada tag tak tertutup, tidak ada mismatch).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("There's NightRun Craft", "A Fistful of Dollars (1964)",
  "In his own way he is perhaps, the most dangerous man who ever lived!",
  "Western", "78%", "Tab — Switch layout", "A / D — Next / Previous",
  "Potato", "Mid-range", "High-end", "Continue", "Keyboard Shortcuts").
- Yang paling merusak kemiripan: pengalaman inti (spinning 3D sphere dari tile poster
  film) TIDAK ter-render di sesi observasi live — sphere tetap hitam/kosong walau sudah
  ditunggu ~10 detik dan diklik — sehingga replika membangun sphere dari deskripsi
  preview Godly/Recent saja. Seluruh isi sphere di replika adalah representasi,
  bukan tiruan dari render live yang terverifikasi.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Pengalaman inti — sphere | Spinning 3D sphere dari tile poster film (menurut preview Godly); live TIDAK ter-render di sesi observasi — tetap hitam/kosong walau sudah ditunggu ~10 detik dan diklik | Sphere CSS 3D dari 26 tile gradien generik yang berputar (otomatis, 36 detik per putaran), tanpa judul poster di tile | Observasi ulang live sampai sphere ter-render; catat jumlah tile, poster apa saja, kecepatan/arah putaran, lalu samakan | Critical |
| 2 | Homepage | Pengalaman inti — poster tengah | Poster tengah "A Fistful of Dollars (1964)" dengan tagline, tag "Western", cincin rating 78% (menurut preview Godly; tidak ter-render live) | Kartu poster stand-in: siluet/gradien (bukan foto poster film asli), judul/tagline/tag/ring 78% sama verbatim | Tidak ada perbaikan yang menghilangkan perbedaan ini tanpa gambar poster asli — poster film berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai gambar pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 3 | Homepage | Pengalaman inti — poster lain di sphere | Poster-poster lain di sphere (judul tidak tercatat di observasi) | Tile sphere generik tanpa judul — sengaja tanpa judul karangan | Observasi ulang; catat tiap poster yang tampil di sphere, lalu isi tile dengan judul/gambar yang sesuai | High |
| 4 | Homepage | Interaksi — Tab | "Tab — Switch layout" (layout apa saja yang diganti tidak tercatat) | Tab mengganti sphere 3D menjadi tampilan grid datar — layout grid ini ASUMSI, bukan hasil observasi | Amati situs asli: layout apa saja yang ada dan seperti apa tampilannya; samakan | High |
| 5 | Homepage | Interaksi — A / D | "A / D — Next / Previous" (pindah poster berikutnya/sebelumnya; poster apa saja tidak tercatat) | A / D memutar sphere 24 derajat per tekan; poster tengah tetap "A Fistful of Dollars (1964)" karena hanya itu poster yang terdokumentasi | Observasi ulang: catat urutan poster dan apa yang berubah saat A/D ditekan; samakan | High |
| 6 | Homepage | Interaksi — picker | Picker Potato / Mid-range / High-end; "High-end" terpilih; efek pemilihan tidak tercatat | Picker hanya mengubah state terpilih (grey pill berpindah); tidak mengubah apa pun di pengalaman | Observasi ulang: catat apa yang berubah saat Potato/Mid-range dipilih (kualitas/resolusi sphere?); samakan | Medium |
| 7 | Homepage | Tombol ikon kanan-atas | Tiga tombol ikon bundar kecil: info, sound, help; fungsi kliknya tidak tercatat | Ketiga tombol tampil; tombol sound hanya mengubah state visual (aria-pressed/warna), info dan help tidak beraksi | Observasi ulang: klik tiap ikon dan catat apa yang terjadi (panel info? mute? bantuan?); samakan — jangan tambah popup yang tidak ada | Medium |
| 8 | Homepage | Entry — animasi intro | Kutipan intro ("There's NightRun Craft") mengetik/beranimasi masuk setelah Continue (durasi dan ritme tidak tercatat) | Animasi ketik 55 ms per karakter, lalu kursor berkedip tetap tampil | Verifikasi durasi/ritme animasi asli; samakan; kursor berkedip setelah selesai adalah asumsi — hapus bila aslinya tidak ada | Low |
| 9 | Homepage | Responsif | Layout tablet/mobile belum terverifikasi | Replika memakai clamp() agar headline mengecil di layar sempit — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi | Medium |
| 10 | Semua | Warna & tipografi | Hex adalah perkiraan visual; tidak ada nama font yang dipublikasikan | Replika memakai hex perkiraan dari spesifikasi (~#000000, ~#FFFFFF, grey pill ~#3D3D3D) dan font sistem sans (Helvetica/Arial) bold italic | Tidak ada perbaikan — hex perkiraan memang batasnya; bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Arsitektur: SATU halaman, tanpa nav/header/footer konvensional, tanpa halaman lain.
- Entry screen: latar full-screen hitam pekat; headline besar bold italic sans rata tengah "There's NightRun Craft"; picker "Potato" / "Mid-range" / "High-end" dengan "High-end" terpilih (grey pill); tombol pill putih fully-rounded "Continue"; tiga tombol ikon bundar kecil kanan-atas (info, sound, help); petunjuk "Keyboard Shortcuts" dan ikon keyboard/mouse kanan-bawah.
- Setelah Continue: kutipan intro "There's NightRun Craft" mengetik/beranimasi masuk dan berakhir menjadi teks yang bisa dibaca (bukan teks yang dibekukan di tengah animasi); keyboard hints kanan-bawah "Tab — Switch layout" dan "A / D — Next / Previous".
- Poster tengah: judul "A Fistful of Dollars (1964)", tagline "In his own way he is perhaps, the most dangerous man who ever lived!", tag "Western", cincin rating melingkar 78% — semua verbatim.
- Yang TIDAK ADA tetap tidak ada: tidak ada menu, footer, logo, form, harga, feed, video, audio, peta, embed, pengalih bahasa, toggle terang/gelap, login/paywall, popup, banner cookie, newsletter, pagination.

## Sisa pekerjaan verifikasi
11. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, dari entry screen sampai pengalaman inti) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final — terutama karena pengalaman inti tidak ter-render di sesi observasi.
12. Observasi ulang live untuk menutup item 1, 3, 4, 5, 6, 7 (render sphere, poster di sphere, layout Tab, perilaku A/D, efek picker, fungsi ikon info/sound/help) dan item 9 (layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada konten dinamis yang tercatat di situs ini; angka NightRun Craft (354.4K impressions, 10.4K outbound) adalah angka galeri kurasi dan TIDAK dimasukkan ke replika sebagai isi situs.
- Foto/gambar berhak cipta (poster film) tidak disalin mentah — replika memakai stand-in siluet/gradien dan mencatatnya sebagai perbedaan (item 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 9), bukan ditebak.
- Kontradiksi sumber dicatat apa adanya: catatan Fase 0 menulis konten "tanpa … 3D, atau embed", sementara preview Godly/Recent mendeskripsikan spinning 3D sphere sebagai pengalaman inti — kemungkinan karena sphere tidak ter-render live di sesi observasi. Spesifikasi tidak menyelesaikan kontradiksi ini.
