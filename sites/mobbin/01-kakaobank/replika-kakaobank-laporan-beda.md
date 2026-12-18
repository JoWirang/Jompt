# LAPORAN PERBEDAAN — Replika vs Screen Asli: SynthDrive Two (iOS)
# URL ScreenShelf: https://synthdrivetwo.example
# Situs live (korporat, bukan aplikasi): https://synthdrivetwo.example
# JENIS: SATU SCREEN aplikasi iOS — account overview / banking home (BUKAN website)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 6 belum teramati).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/mobbin/01-kakaobank/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-kakaobank-spesifikasi.md) dan berkas observasi
# (design-prompts/mobbin-research-2026-11-22.md §1 dan
# replika-website/mobbin-fase-0-batch1-2026-11-22.md §01), termasuk parse HTML dan
# pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs
# screen asli dibuka bersamaan) TIDAK dilakukan pada pass ini — itu sisa pekerjaan
# yang tercatat di bawah (item 10). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (satu screen portrait, self-contained)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("153,295원", "내 계좌", "카드", "이체", "세이프박스", "100,000원", "저금통", "NEW",
  "달러박스", "$ 2달러 +7원 (0.25%)", "MMF박스", "10,000원", "9:41").
- Yang paling merusak kemiripan: gambar detail ScreenShelf untuk screen ini TIDAK TERMUAT
  saat observasi (placeholder abu-abu), sehingga warna kartu, radius, bayangan,
  padding, teks banner promo, nama pengguna, isi kartu terpotong, dan isi tab bar
  tidak bisa diverifikasi penuh — replika memakai perkiraan visual dan placeholder
  bertanda, bukan karangan.

## Tabel perbedaan
Format: No. | Screen | Section | Yang di screen asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Account Overview | Banner promo | Ilustrasi kucing kartun milik SynthDrive Two + teks Korea tentang manfaat daur ulang | Kucing diganti ilustrasi SVG stand-in (siluet kuning sederhana); teks banner diganti placeholder bertanda "[Teks banner promo … tidak terekam verbatim]" | Observasi ulang halaman ScreenShelf sampai gambar detail termuat, salin teks banner verbatim, lalu ganti stand-in/placeholder dengan teks asli. Gambar kucing tetap stand-in (berhak cipta) | High |
| 2 | Account Overview | Kartu berikutnya + tab bar bawah | Satu kartu lagi di bawah MMF박스 + tab bar bawah (ada menurut tag ScreenShelf) | Hanya tepi atas kartu kosong tanpa teks; TIDAK ADA tab bar | Observasi ulang halaman ScreenShelf dengan scroll sampai bawah capture; catat judul/isi/warna kartu berikutnya dan label/ikon tab bar, lalu bangun keduanya. Jangan mengarang sebelum terverifikasi | High |
| 3 | Account Overview | Baris atas | Nama pengguna asli, sebagian disamarkan | Nama ditampilkan sebagai "•••" (tanda samaran, bukan nama) | Benar sesuai spesifikasi — nama tidak boleh dikarang. Bila nama tersamar itu terbaca dari capture, tampilkan bentuk tersamar yang persis (mis. huruf awal + •••); bila tidak, biarkan "•••" | Low |
| 4 | Account Overview | Kartu akun mint | "세이프박스 100,000원" dan "저금통 NEW" berada "di bawahnya" (tombol 카드/이체) | Ditempatkan sebagai baris di DALAM kartu mint, di bawah tombol | Verifikasi ulang dari gambar detail: apakah kedua baris itu di dalam kartu mint atau baris terpisah di bawah kartu; pindahkan bila ternyata terpisah | Medium |
| 5 | Account Overview | Kartu akun mint | Warna mint persis, radius sudut persis, bayangan kartu, padding persis | Mint ~#C8F0DC, radius 20 px, tanpa bayangan tegas, padding 16–20 px — semuanya PERKIRAAN VISUAL dari thumbnail | Verifikasi dari gambar detail yang termuat; samakan hex/radius/bayangan/padding dengan yang teramati | Medium |
| 6 | Account Overview | Kartu 달러박스 / MMF박스 | Warna oranye/biru persis, radius, bayangan | Oranye ~#FFE3B3, biru ~#D3E6FF, radius 20 px — PERKIRAAN VISUAL dari thumbnail | Verifikasi dari gambar detail yang termuat; samakan hex/radius/bayangan dengan yang teramati | Medium |
| 7 | Account Overview | Tombol 카드 / 이체 | "이체" hitam (tercatat di deskripsi ScreenShelf); gaya tombol "카드" tidak tercatat | "이체" hitam + teks putih; "카드" putih + teks gelap (pendekatan) | Verifikasi gaya tombol "카드" dari gambar detail (warna latar, border, radius); samakan bila berbeda | Low |
| 8 | Account Overview | Tipografi | Sans Korea; tidak ada nama font yang dipublikasikan | Font sistem (-apple-system, system sans, system sans, system-ui) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 9 | Account Overview | Bel notifikasi | Ikon bel + titik merah (jumlah notifikasi tidak terekam) | Ikon bel SVG + titik merah, tanpa angka | Sudah sesuai — jangan tambah angka notifikasi yang tidak terekam. Bila jumlahnya terverifikasi, tampilkan angka itu | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Arsitektur: SATU screen portrait aplikasi iOS, bukan website multi-halaman — sesuai spesifikasi.
- Status bar iPhone: "9:41".
- Baris atas: chip "내 계좌" verbatim di samping nama (disamarkan), bel dengan titik merah.
- Kartu akun mint: saldo "153,295원" verbatim (snapshot 22 Nov 2026), tombol "카드" dan "이체" verbatim, "세이프박스 100,000원" verbatim, "저금통 NEW" verbatim.
- Kartu oranye: "달러박스" + "$ 2달러 +7원 (0.25%)" verbatim — spasi setelah "$" dan format "+7원 (0.25%)" tidak diubah.
- Kartu biru: "MMF박스" + "10,000원" verbatim.
- Semua kartu tampil sekaligus dalam daftar bertumpuk vertikal — bukan accordion, bukan carousel.
- Teks Korea tidak diterjemahkan di mana pun.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, harga jual, keranjang, checkout, pagination, filter/sort/search, video, peta, pengalih bahasa, navigasi situs korporat (소개, 서비스, ESG…), atau footer situs korporat ("(주)신스드라이브, CEO 홍길동, 0000-0000") — semua itu bukan bagian dari screen ini.

## Sisa pekerjaan verifikasi
10. Perbandingan berdampingan LIVE (replika vs screen asli di ScreenShelf dibuka bersamaan, scroll dari atas sampai bawah) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final — terutama setelah gambar detail ScreenShelf berhasil termuat.
11. Observasi ulang untuk menutup item 1, 2, 4, 5, 6, 7 (teks banner, kartu terpotong + tab bar, penempatan baris 세이프박스/저금통, warna/radius/bayangan kartu, gaya tombol 카드).

## Batasan yang jujur
- Gambar detail ScreenShelf untuk screen ini tidak termuat saat observasi (placeholder abu-abu dengan spinner, tetap kosong setelah 6–8 detik) — ini batas utama pass ini; warna, radius, bayangan, padding, teks banner, dan penempatan baris adalah perkiraan/placeholder bertanda, bukan hasil baca gambar detail.
- Angka-angka adalah SNAPSHOT 22 Nov 2026 (saldo 153,295원; 세이프박스 100,000원; 달러박스 $ 2달러 +7원 (0.25%); MMF박스 10,000원) — bukan data live.
- Isi di balik login (detail akun, riwayat transaksi, tujuan tombol 카드/이체) tidak bisa direplikasi dari observasi ini — ScreenShelf tanpa sign-in tidak menyediakan flow multi-screen.
- Ilustrasi kucing kartun berhak cipta tidak disalin mentah — replika memakai stand-in SVG dan mencatatnya sebagai perbedaan (item 1).
- Situs korporat synthdrivetwo.example BUKAN aplikasi — isinya sengaja tidak dicampur ke dalam replika screen ini.
