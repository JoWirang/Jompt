# LAPORAN PERBEDAAN — Replika vs Situs Asli: SignalOps Studio (signalopsstudio.example)
# URL: https://signalopsstudio.example
# JENIS SITUS: Lainnya — platform komunitas musik/audio-artist (artist, rilisan,
# "artifacts") dengan aplikasi di balik login; homepage pengalaman scroll
# eksperimental. Pilihan jenis terdekat: community / SaaS landing page.
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 — LIVE NOT VERIFIED (fetch live
# site ditolak 429 rate-limit; audit Tole dari galeri One Page Love + case study
# desainer). Fase 0: 22 Nov 2026, 21:20–21:27 WIB (browser live).
# Tanggal verifikasi: 22 Nov 2026
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan untuk situs ini —
# tidak ada hex yang diklaim; nilai #ffffff / #111111 di replika adalah
# PERKIRAAN VISUAL dari screenshot Fase 0, bukan nilai stylesheet.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 9 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari inspeksi animasi pilot 22 Nov 2026 — 8 gerakan Terverifikasi (drift, morph pola, hover, klik MOTE002 → stream, tutup stream), 7 TIDAK terverifikasi, 3 BELUM TERAMATI; pemicu scroll Fase 0 untuk tombol artifact/paragraf intro dibantah pilot (konflik §12).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file
# replika (~/workspace/replika-website-tole/one-page-love/29-hedroom/SignalOps Studio/)
# terhadap dokumen spesifikasi Fase 2 (replika-hedroom-spesifikasi.md) dan kedua
# berkas sumber (prompt.md Tole + onepagelove-fase-0-batch-2026-11-22.md bagian 7),
# termasuk parse HTML dan pengecekan string verbatim otomatis (rendered-text).
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di
# browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di
# bawah (item 15). Semua perbedaan di bawah ini adalah hasil pemeriksaan
# terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 6,8 KB), login.html (/login?mode=login, 6,4 KB)
- Parse HTML: kedua file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada —
  "SignalOps Studio", "Login", "Join", "Scroll to Explore", kedelapan kalimat paragraf intro
  lengkap (termasuk "What you'll find inside is never finished, and never closed."),
  ke-14 label tombol artifact (MOTE002, MOTE106, MOTE087, "1", "Padded", "Apollo",
  "Snap", "Attraction", "2", "WOOD", "Futura", "Only You", "September", "Is it True?"),
  dan di halaman login: "Welcome to SignalOps Studio", "Login", "Join", "Email", "Password",
  "Forgot password ?", "Send Magic Link", "Submit →".
- Cek negatif lolos: TIDAK ADA <h1> di homepage (0×), TIDAK ADA <footer> di kedua
  halaman, TIDAK ADA "Listening Room", "Artifact Studio", "conveyor", atau
  "Think with Your Eyes" di build — sesuai situs live Fase 0, bukan generation
  prompt Tole (format lama).
- Yang paling merusak kemiripan: scene kanvas 3D homepage TIDAK TERLIHAT ter-render
  di browser Fase 0, jadi replika tidak membangun scene visual itu sama sekali —
  homepage live kemungkinan jauh lebih kaya visual daripada replika ini; dan
  posisi/gaya visual persis tombol artifact serta paragraf intro tidak tercatat,
  jadi penempatannya di replika adalah pendekatan.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Area kanvas / hero | Pengalaman scroll melalui lingkungan 3D putih (menurut galeri: pixelated sculptures, low-poly objects, soft neon light forms) | Area putih kosong dengan prompt "Scroll to Explore" + penanda — scene TIDAK dibangun | CRITICAL. Observasi ulang live di browser dengan WebGL: amati apakah scene memang gagal render di lingkungan Fase 0 atau memang tampil putih/sparse; bila scene ter-render, catat isinya section demi section dan bangun pengganti visual yang paling mirip | Critical |
| 2 | Homepage | Section konsep | Menurut case study desainer: conveyor artifact, Listening Room, Artifact Studio — TAPI tidak satu pun teramati live di homepage (Fase 0) | TIDAK DIBANGUN — mengikuti Fase 0 (live) | KONFLIK SUMBER. Observasi ulang live dan tentukan: apakah section konsep itu memang tidak ada di homepage live, atau hanya tidak terlihat di screenshot Fase 0. Bila ternyata ada, bangun sesuai observasi live; bila tidak ada, biarkan tidak dibangun | High |
| 3 | Homepage | Tombol artifact | 14 tombol/label (MOTE002, dst.) — posisi, ukuran, dan gaya visual persis di dalam area kanvas | 14 chip dalam satu deretan membungkus di bawah area kanvas — penempatan pendekatan | Observasi ulang live dan catat posisi persis tiap tombol (grid? tersebar di kanvas? ukuran?); samakan layout bila berbeda | High |
| 4 | Homepage | Paragraf intro | Paragraf lengkap (verbatim, terkonfirmasi) — alignment, ukuran, dan posisi persis tidak tercatat | Paragraf lengkap verbatim, rata kiri, max-width 720px, di bawah tombol artifact | Observasi ulang live dan catat alignment/ukuran/posisi persis paragraf; samakan bila berbeda | Medium |
| 5 | Homepage | Header | "SignalOps Studio", "Login", "Join" | Sama — SAMA dengan aslinya | Perilaku header saat scroll (fixed? menyusut? hilang?) tidak tercatat — amati ulang dan samakan bila berbeda | Low |
| 6 | Homepage | Warna & tipografi | Latar putih, teks gelap; TIDAK ADA hex/font yang dipublikasikan | #ffffff / #111111 / #666666 / #e5e5e5 sebagai PERKIRAAN VISUAL; sans-serif sistem, berat normal/500 (pendekatan replika) | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 7 | Homepage | Footer | TIDAK ADA footer (Fase 0) | TIDAK ADA footer — SAMA dengan aslinya | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole memerintahkan footer dengan credit line "SignalOps Studio — conceived, designed and built in-house under Think with Your Eyes." Aturan Moy melarang menambah elemen — replika mengikuti situs live, bukan rekomendasi audit. Bukan bug; jangan "diperbaiki" dengan menambah footer | — |
| 8 | Homepage | Animasi & interaksi | Kanvas digerakkan scroll; perilaku klik tombol artifact tidak tercatat | Tanpa animasi kanvas/3D; tombol artifact tidak mengarah ke mana pun | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): conveyor bergerak terus + berhenti saat hover, artifact berdenyut/bereaksi terhadap musik, patung berputar pelan, fade-in saat scroll, mute control, path prefers-reduced-motion, stacking 390 px — TIDAK SATU PUN terverifikasi live. Jangan dibangun dari rekomendasi audit; amati perilaku live dulu, baru bangun yang terverifikasi | — |
| 9 | Login | Gambar | 3 gambar di halaman login gagal dimuat di browser Fase 0 (posisi dan isi tidak tercatat) | Penanda "[3 images failed to load in Fase 0 observation]" — TIDAK ADA placeholder gambar yang dibangun | Observasi ulang halaman login dan catat posisi + isi ketiga gambar; bangun pengganti yang paling mirip bila teridentifikasi | Medium |
| 10 | Login | Tab Join | Tab "Join" ada; apakah form tab Join berbeda dari tab Login TIDAK tercatat | Kedua tab menampilkan field Email + Password yang sama; hanya status aktif yang berganti | Observasi ulang tab Join (klik tab, catat field-nya); samakan bila form Join berbeda | Medium |
| 11 | Login | Form | Field Email + Password, "Forgot password ?", "Send Magic Link", "Submit →" | Sama — form statis, tanpa logika login, tanpa pengiriman | Placeholder field, label wajib/opsional, pesan error tidak tercatat — amati ulang dan tambahkan hanya bila terverifikasi ada | Low |
| 12 | Login | Tujuan "Join" (header) | Tujuan "Join" tidak tercatat langsung di Fase 0 | "Join" mengarah ke login.html?mode=join (halaman login dengan tab Join aktif) | Inferensi dari keberadaan tab Login/Join di halaman login — verifikasi live apakah "Join" memang membuka halaman yang sama dengan tab Join | Low |
| 13 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (tombol membungkus, padding menyempit) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 14 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 15 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: "SignalOps Studio", "Login", "Join" — hanya tiga elemen itu, di kedua halaman.
- Hero homepage: TIDAK ADA H1 — hanya "Scroll to Explore" dengan panah (sesuai situs asli, bukan rekomendasi audit Tole).
- Tombol artifact: ke-14 label lengkap dan berurutan seperti tercatat di Fase 0 (MOTE002, MOTE106, MOTE087, "1", "Padded", "Apollo", "Snap", "Attraction", "2", "WOOD", "Futura", "Only You", "September", "Is it True?").
- Paragraf intro: lengkap, verbatim, delapan kalimat.
- Halaman login: heading "Welcome to SignalOps Studio", tab Login/Join, field Email dan Password, "Forgot password ?", "Send Magic Link", "Submit →"; form statis tanpa logika login.
- Tema terang; tidak ada toggle gelap/terang; tidak ada pengalih bahasa; tidak ada testimonial/quote.
- Yang TIDAK ADA tetap tidak ada: tidak ada footer, tidak ada sitemap, tidak ada audio player, tidak ada form/pencarian/keranjang/checkout/popup/modal/banner cookie/newsletter di homepage publik, tidak ada halaman publik lain.
- Perbaikan audit format lama Tole (tambah section conveyor/Listening Room/Studio, tambah footer credit, tambah animasi + mute control + reduced-motion, stacking 390 px) SENGAJA tidak diterapkan — aturan Moy: tiru situs live apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
16. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
17. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 9, 10, 11, 13, 14 (scene kanvas, section konsep, posisi tombol artifact, posisi paragraf intro, perilaku header, gambar login, form tab Join, placeholder/pesan error, layout tablet/mobile, loader).

## Batasan yang jujur
- Scene kanvas homepage TIDAK TERLIHAT ter-render di browser Fase 0 — replika tidak mengarang scene itu; ini perbedaan terbesar (item 1, Critical).
- Isi di balik login: aplikasi/komunitas SignalOps Studio (termasuk Listening Room dan Artifact Studio sebagai fitur produk) di balik login — isi tidak teramati, tidak dibangun; hanya tampilan luar halaman login yang direplikasi.
- Catatan Fase 1 Tole untuk situs ini secara eksplisit LIVE NOT VERIFIED (fetch 429) — semua klaim Tole yang bukan dari Fase 0 diperlakukan sebagai tidak terverifikasi; kutipan case study dicatat di spesifikasi sebagai copy desainer yang dipublikasikan, BUKAN copy live site.
- Data live: daftar artifact (MOTE002, dst.) adalah snapshot observasi 22 Nov 2026; kemungkinan berubah.
- Foto/gambar berhak cipta (scene 3D, patung pixelated, objek low-poly, 3 gambar login) tidak disalin mentah — replika tidak membangun scene itu sama sekali dan mencatatnya sebagai perbedaan (item 1 dan 9).
- Hex dan nama font: TIDAK ADA yang dipublikasikan — nilai di replika adalah perkiraan visual, dicatat sebagai perbedaan (item 6), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 13), bukan ditebak.
