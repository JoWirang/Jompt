# LAPORAN PERBEDAAN — Replika vs Situs Asli: Studio Vesper Group (studiovespergroup.example)
# URL: https://studiovespergroup.example
# JENIS SITUS: Portofolio (situs personal Studio Vesper Group, Product Engineer)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:27 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet. Nama typeface
# "Neo Sans" dan teknologi (Next.js, Tailwind CSS, Three.js) adalah THIRD-PARTY REPORTED
# (dipublikasikan One Page Love), bukan dari situs itu sendiri.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 7 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 7 (6 Terverifikasi, 3 BELUM TERAMATI, 4 klaim lama tidak terverifikasi).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/one-page-love/24-aniket/Studio Vesper Group/index.html) terhadap
# dokumen spesifikasi Fase 2 (replika-aniket-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + onepagelove-fase-0-batch-2026-11-22.md §2), termasuk parse HTML dan
# pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 13). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: Studio Vesper Group/index.html (satu halaman, 9,5 KB, self-contained)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada
  di index.html — nama "Studio Vesper Group", peran "Product Engineer", tombol
  "See the personal side", bio lengkap "Desi boy at heart…", baris prinsip lengkap,
  keempat judul peran + baris meta "Perusahaan · tanggal" (Resello 2025–now,
  Bastionbank 2025–now, Payrail 2021–2025, Careline Co 2020–2021),
  keempat paragraf Experience lengkap verbatim (termasuk "5K+ signups, a 2K-member
  chat-app community, and $20K+ worth of tickets sold" dan "signup and login
  conversion rose 33% and 81%"), baris kontak "if you like writing emails:
  hello@studiovespergroup.example" dan "Follow me on X".
- Cek negatif lolos: tidak ada <h1>, tidak ada <nav>, tidak ada <footer>, tidak ada
  heading "Experience", tidak ada "Sign up"/"Get started"/newsletter — semua
  sesuai situs asli (satu halaman tanpa nav/footer, tanpa H1 hero).
- Yang paling merusak kemiripan: tampilan kolase alternatif ("personal side")
  hanya placeholder struktural — foto, suara, jumlah/posisi foto, dan animasinya
  tidak terobservasi; dan URL semua tautan eksternal tidak tercatat sehingga
  tautan memakai href="#".

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Tampilan kolase ("See the personal side") | Kolase fotografis interaktif: foto-foto tersebar dihubungkan garis pink tipis di atas grid halus, tiap foto punya suaranya sendiri (deskripsi galeri One Page Love) | Placeholder struktural: 6 bingkai abu-abu netral + garis pink + grid halus + penanda "[Collage view content not observed…]"; tanpa foto, tanpa suara, tanpa animasi | Observasi visual langsung live site (screenshot tiap foto, jumlah dan posisi foto, perilaku garis, perilaku suara, label tombol kembali); ganti placeholder dengan foto pengganti paling mirip dan bangun interaksi yang terverifikasi | High |
| 2 | Homepage | Intro, Experience, Kontak | Tautan eksternal ke Resello, Bastionbank, Payrail, Careline Co, dan profil X (URL asli) | Semua tautan memakai href="#" (URL tidak tercatat di kedua sumber); hanya mailto:hello@studiovespergroup.example yang berfungsi | Verifikasi live tiap URL tautan dan ganti href="#" dengan URL aslinya | High |
| 3 | Homepage | Intro — nama | Nama "Studio Vesper Group" (Fase 0, browser live) | "Studio Vesper Group" — SAMA (mengikuti Fase 0) | KONFLIK SUMBER: catatan Tole menulis hanya "Studio Vesper Group". Observasi ulang live dan pastikan nama lengkap vs nama pendek | Medium |
| 4 | Homepage | Experience — perusahaan ke-4 | "Careline Co" (Fase 0) | "Careline Co" — SAMA (mengikuti Fase 0) | KONFLIK SUMBER: catatan Tole menamai entri ini hanya "healthcare platform" (tanpa nama perusahaan). Observasi ulang live | Medium |
| 5 | Homepage | Experience — susunan entri | Susunan persis judul peran vs nama perusahaan vs tanggal tidak tercatat | Judul peran (h2) → baris meta "Perusahaan · tanggal" → paragraf | Verifikasi live susunan persisnya (apakah nama perusahaan tertaut di judul, di baris meta, atau di dalam paragraf); samakan bila berbeda | Medium |
| 6 | Homepage | Intro — baris prinsip | Baris prinsip verbatim; emphasis (italic) tidak dikonfirmasi Fase 0 | Klausa "Whatever feels right to the eye" dalam italic (mengikuti transkripsi Tole) | Verifikasi live apakah ada italic, dan apakah seluruh baris atau hanya klausa itu yang italic; samakan | Medium |
| 7 | Homepage | Intro — foto | Fase 0 menyebut situs "teks statis + foto" (posisi/isi tidak dirinci); text fetch Tole tidak menemukan gambar di tampilan default | Tidak ada foto di tampilan default | Verifikasi live apakah ada foto (mis. potret) di tampilan default dan di mana posisinya; tambahkan pengganti paling mirip bila ada | Medium |
| 8 | Homepage | Tombol "See the personal side" | Tombol ada; posisi persis dan label saat kembali tidak tercatat | Tombol di atas nama, di dalam kolom; label sama di kedua tampilan (toggle) | Verifikasi live posisi persis tombol dan labelnya saat di tampilan kolase; samakan | Medium |
| 9 | Homepage | Tampilan kolase — suara | Tiap foto "punya suaranya sendiri" (deskripsi galeri) | Tidak ada suara sama sekali | Amati perilaku suara di live site (klik → suara apa, ada mute atau tidak); bangun hanya yang terverifikasi; jangan autoplay | Medium |
| 10 | Homepage | Warna & tipografi | Palet dan font situs asli | Hex perkiraan visual (#ffffff, #111111, #666666, pink #f2a0b8); font Neo Sans third-party reported (dipublikasikan One Page Love), di-render via font stack sistem | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan/third-party memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 11 | Homepage | Layout | Lebar kolom, ukuran font, berat font, padding, jarak antar-section asli | Pendekatan dari deskripsi "narrow, minimal, flat" (max-width 620px, nama 30px/600, isi 16px/1.65) | Ukur live (lebar kolom, ukuran/berat font, jarak) dan samakan | Low |
| 12 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback dasar (kolom menyempit, ukuran menyesuaikan di ≤640px) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Satu halaman, tanpa nav, tanpa footer, tanpa baris copyright — sesuai Fase 0.
- Tanpa H1/subhead hero: nama "Studio Vesper Group" + peran "Product Engineer" apa adanya.
- Bio lengkap verbatim ("Desi boy at heart… where fake tickets can't be listed.").
- Baris prinsip lengkap verbatim ("I care about how a thing feels… is what ships.").
- Keempat entri Experience lengkap verbatim dengan angka yang tidak diubah:
  Resello "5K+ signups, a 2K-member chat-app community, and $20K+ worth of tickets sold";
  Payrail "signup and login conversion rose 33% and 81%".
- Rentang tanggal verbatim: 2025–now, 2025–now, 2021–2025, 2020–2021.
- Baris kontak verbatim: "if you like writing emails: hello@studiovespergroup.example" (mailto
  berfungsi) dan "Follow me on X".
- Tombol "See the personal side" ada dan berfungsi sebagai pengalih tampilan.
- Tema terang; tanpa toggle gelap/terang; tanpa video/audio/peta/3D/embed; tanpa
  pengalih bahasa; tanpa testimonial/quote; tanpa halaman anak.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, kolom pencarian, keranjang,
  checkout, popup, modal, banner cookie, newsletter, atau pemutar video/audio.
- Perbaikan audit format lama Tole (tambah footer berisi kontak, tambah mute toggle,
  tambah nama perusahaan ke heading peran, tambah toggle berlabel jelas) SENGAJA
  tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.
  Baris kontak di replika berasal dari observasi live Fase 0, bukan dari rekomendasi
  audit.
- Animasi "fade in on scroll" (résumé) dan "drift on hover / garis menggambar diri"
  (kolase) dari generation prompt Tole SENGAJA tidak dibangun — keduanya tidak
  terobservasi, melainkan karangan format lama.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser,
    scroll section demi section, plus klik tombol "See the personal side") belum
    dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12 (isi kolase,
    URL tautan, nama lengkap, nama perusahaan ke-4, susunan entri, emphasis baris
    prinsip, foto tampilan default, posisi/label tombol, suara kolase, ukuran
    layout, layout tablet/mobile).

## Batasan yang jujur
- Tampilan kolase alternatif tidak terobservasi visual — hanya deskripsi galeri satu
  kalimat (One Page Love). Replika memakai placeholder struktural dan mencatatnya
  sebagai perbedaan (item 1), bukan mengarang foto/suara.
- URL tautan eksternal tidak tercatat di kedua sumber — tautan memakai href="#"
  dan dicatat sebagai perbedaan (item 2), bukan ditebak.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai placeholder
  netral dan mencatatnya sebagai perbedaan (item 1, 7).
- Hex adalah perkiraan visual; nama font "Neo Sans" adalah third-party reported
  (dipublikasikan One Page Love) — bukan nilai dari situs atau stylesheet, dan
  dicatat sebagai perbedaan (item 10), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi
  dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Data yang ditampilkan adalah snapshot observasi 22 Nov 2026.
