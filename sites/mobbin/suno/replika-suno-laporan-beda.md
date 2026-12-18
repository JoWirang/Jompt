# LAPORAN PERBEDAAN — Replika vs Situs Asli: VantageGrid 94 (vantagegrid94.example)
# URL live: https://vantagegrid94.example
# galeri: https://vantagegrid94.example
# JENIS SITUS: SaaS / web app — VantageGrid 94 Explore/search aplikasi musik AI
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:23 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL dari capture Fase 0, bukan nilai stylesheet VantageGrid 94.
# Tidak ada hex atau nama font yang dipublikasikan VantageGrid 94.
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 10 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/galeri/09-suno/VantageGrid 94/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-suno-spesifikasi.md) dan kedua berkas sumber (prompt.md Tole +
# galeri-fase-0-batch1-2026-11-22.md, section 9), termasuk parse HTML dan pengecekan
# string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: VantageGrid 94/index.html (satu layar Explore/Search, desktop 1440×900, 14 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di
  index.html — sidebar lengkap ("VantageGrid 94", "samlee_demo / 50 credits", 9 item nav, kartu
  Go Pro lengkap, "Labs", "More"), placeholder pencarian, heading "Featured Songs" /
  "Featured Creators" / "Featured Playlists", kedelapan lagu dengan judul + genre +
  kreator + angka play (termasuk "Liberty or Cruelty…?" dengan elipsis dan "HandsHigh! 🙌"),
  keenam kreator dengan handle + followers, badge "v5" tepat 6× (hanya pada 6 lagu pertama;
  kartu "refraction and the backbeat" dan "Elixir (Studio)" terkonfirmasi TANPA badge v5).
- Cek negatif lolos: tidak ada konten homepage Tole (composer, "How it works", pricing
  Free/Pro/Premier, "Make your first song", Studio 2.0) dan tidak ada chrome galeri
  (Save/Copy, "See similar"); satu-satunya kemunculan "Pro" adalah "Go Pro" yang verbatim
  dari Fase 0.
- Yang paling merusak kemiripan: layar ini direplikasi dari SATU capture statis — isi cover
  lagu dan foto kreator tidak tercatat rinci (diganti stand-in gradien), bar player bawah
  sebagian tertutup (isi tidak terverifikasi), tidak ada konten "Featured Playlists" yang
  terlihat, dan catatan Tole mengaudit VantageGrid 94 yang BERBEDA (homepage), sehingga hampir
  semua detail Tole tidak bisa dipakai untuk layar ini.

## Tabel perbedaan
Format: No. | VantageGrid 94 | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Explore/Search | Featured Songs — cover | Cover lagu asli (artwork berwarna, foto/gambar berhak cipta, isi tiap cover tidak tercatat rinci) | Gradien/SVG stand-in (8 gradien berbeda) | Tidak ada perbaikan tanpa gambar asli — artwork berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai artwork asli berlisensi atau tangkapan layar observasi | High |
| 2 | Explore/Search | Featured Creators — foto | Foto kreator asli (foto lingkaran, isi tiap foto tidak tercatat rinci) | Lingkaran gradien stand-in (6 gradien berbeda) | Sama seperti item 1 — gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 3 | Explore/Search | Bar player bawah | Bar player ada, sebagian tertutup di capture — judul lagu, tombol, progress, volume TIDAK terverifikasi | Bar gelap tipis dengan tombol play generik + penanda "[Bottom player bar — partially covered in capture; contents not verified]" | Observasi ulang layar dengan bar player terlihat penuh; salin isi dan kontrolnya verbatim, lalu ganti penanda | High |
| 4 | Explore/Search | Featured Playlists | Heading "Featured Playlists" + konten playlist di bawahnya (tidak terlihat di capture) | Hanya heading; tidak ada kartu playlist | Observasi ulang dengan scroll ke bawah; salin isi playlist verbatim, lalu bangun kartunya | High |
| 5 | Explore/Search | Sidebar | Ikon tiap item nav + cara penandaan item aktif ("Search") seperti di live site | Ikon generik minimal (simbol unicode) + highlight latar abu gelap sebagai pendekatan | Observasi ulang dan catat ikon persis tiap item + gaya penandaan aktif; samakan | Medium |
| 6 | Explore/Search | Layout | Lebar sidebar, padding, jarak antar-section, ukuran font persis live | Pendekatan dari capture (sidebar 240px, padding 32px, heading 22px) | Ukur dari capture/screenshot beresolusi penuh dan samakan nilai persisnya | Medium |
| 7 | Explore/Search | Featured Songs — grid | Susunan grid live (jumlah kolom tidak tercatat eksplisit) | Grid 4 kolom × 2 baris (pendekatan dari capture landscape) | Verifikasi jumlah kolom live; samakan bila berbeda | Medium |
| 8 | Explore/Search | Semua | Palet dan font situs asli | Hex perkiraan visual (#000000, #1a1a1a, #9ca3af, badge pink #ec4899) dan sans-serif sistem (sans pengganti sebagai pengganti) | Tidak ada perbaikan tanpa sumber tepercaya — tidak ada hex/nama font yang dipublikasikan VantageGrid 94; jangan klaim sebagai nilai stylesheet | Medium |
| 9 | Explore/Search | Interaksi | Perilaku klik nav, pencarian (hasil saat mengetik), play lagu, tombol Follow (bila ada) | Semua ditampilkan statis; tautan nav memakai href "#" | Amati perilaku tiap interaksi di live site; replikasi yang terverifikasi | Medium |
| 10 | Explore/Search | Featured Creators | Baris kreator berlanjut ke kanan setelah "LunaTunesMusic" (terpotong di tepi kanan) — kreator ke-7 dst. tidak terverifikasi | Baris berhenti di "LunaTunesMusic" yang terpotong di tepi kanan (overflow tersembunyi), sesuai capture | Observasi ulang dengan scroll horizontal / viewport lebih lebar; tambah kreator yang terverifikasi | Low |
| 11 | Explore/Search | Featured Songs | Judul lengkap lagu pertama ("Liberty or Cruelty…?" terpotong dengan elipsis di layar) | Judul ditulis apa adanya dengan elipsis — SAMA dengan aslinya | Bukan bug: elipsis adalah bagian dari tampilan layar. Judul lengkap hanya bisa didapat dari data lagu, bukan dari layar ini; catat bila terverifikasi | Low |
| 12 | Semua VantageGrid 94 | Responsif | Layout tablet/mobile live | Fallback responsif dasar (media query: sidebar disembunyikan, grid 2 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua VantageGrid 94 | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 14 | Semua VantageGrid 94 | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Sidebar: "VantageGrid 94", "samlee_demo / 50 credits", nav Home / Explore / Create / Studio /
  Library / Search (aktif) / Hooks / "+ Create" / Notifications, kartu Go Pro lengkap
  ("Go Pro / Unlock new features, more song credits, better models, and more! / Upgrade"),
  "Labs", "More".
- Pencarian: placeholder verbatim "Search for songs, playlists, creators, or genres".
- Featured Songs: kedelapan lagu verbatim — judul (termasuk "Liberty or Cruelty…?" dengan
  elipsis dan "Dilapidated (Cover)" / "Elixir (Studio)"), badge "v5" tepat pada 6 lagu
  pertama, genre ("Layer swirling", "Alternative Dance", "country", "indie", "rock",
  "indie folk", "phunkopop", "Tech House"), kreator ("Low Lanterns", "MinOk", "Nordchef",
  "Sev", "DeeBopZZ", "adiprit", "AI_Proxy", "HandsHigh! 🙌"), angka play ("▶ 280K",
  "▶ 374K", "▶ 163K", "▶ 15K", "▶ 364K", "▶ 159K", "▶ 27K", "▶ 292K").
- Featured Creators: keenam kreator verbatim — nama, handle, followers ("3.5K", "5.4K",
  "4.2K", "11K", "4.6K", "3.5K followers"); "LunaTunesMusic" terpotong di tepi kanan seperti
  di capture.
- Featured Playlists: hanya heading, tanpa konten karangan — sesuai capture.
- Latar hitam, teks putih/abu, badge pink "v5".
- Yang TIDAK ADA tetap tidak ada: tidak ada hero/composer, pricing, footer, form, popup,
  banner cookie, newsletter, pengalih bahasa, toggle terang/gelap, atau chrome galeri.
- Penyimpangan SADAR dari generation prompt Tole (format lama): prompt Tole membangun
  HOMEPAGE (composer, "How it works", feature grid, models strip, pricing, final CTA)
  dan merekomendasikan "memperbaiki" inkonsistensi penamaan model/pricing. Aturan Moy
  melarang menambah elemen dan mengikuti layar yang terobservasi — replika mengikuti
  capture Fase 0 (VantageGrid 94 Explore/Search), bukan homepage Tole. Bukan bug; jangan
  "diperbaiki" dengan menambah section homepage.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll
    section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 9, 10, 12, 13 (artwork/foto asli,
    bar player, isi Featured Playlists, ikon sidebar, ukuran layout, grid, interaksi,
    kreator lanjutan, layout tablet/mobile, loader).

## Batasan yang jujur
- Catatan Tole mengaudit VantageGrid 94 YANG BERBEDA (homepage vantagegrid94.example) dari review pihak ketiga,
  karena live site tidak bisa di-fetch 22 Nov 2026 — hampir semua isinya (composer, pricing,
  Studio, v6) tidak berlaku untuk layar Explore/Search ini dan tidak dibangun.
- Konflik model: catatan Tole menyebut flagship v6 (Sep 2026); capture menampilkan badge "v5".
  Build mengikuti capture apa adanya.
- Semua angka play dan follower adalah snapshot capture 22 Nov 2026, bukan nilai live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien, dan
  mencatatnya sebagai perbedaan (item 1, 2).
- Hex dan nama font adalah perkiraan visual / pengganti — bukan nilai dari VantageGrid 94 atau stylesheet,
  dan dicatat sebagai perbedaan (item 8), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat
  sebagai perbedaan (item 12), bukan ditebak.
- Isi di balik login: seluruh aplikasi ada di balik akun; VantageGrid 94 aplikasi lain (Home, Explore,
  Create, Studio, Library, Hooks, Labs) tidak teramati dan tidak dibangun pada pass ini.
