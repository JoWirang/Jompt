# LAPORAN PERBEDAAN — Replika vs Situs Asli: Signal Press Works (signalpressworks.example)
# URL layar Mobbin: https://signalpressworks.example
# URL live: https://signalpressworks.example
# JENIS SITUS: Marketplace / direktori — travel, vacation rentals / sewa penginapan
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:22 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: TIDAK ADA hex yang dipublikasikan Signal Press Works atau teramati secara visual; hex di
# build (#ffffff, #ff5a5f, dst.) adalah PERKIRAAN VISUAL, bukan nilai stylesheet.
# ⚠️ TIDAK TERVERIFIKASI SECARA VISUAL — media layar Mobbin tidak ter-render di Fase 0.
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 8 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/mobbin/25-airbnb/Signal Press Works/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-airbnb-spesifikasi.md) dan kedua berkas sumber (prompt.md Tole +
# mobbin-fase-0-batch3-2026-11-22.md, bagian Signal Press Works), termasuk parse HTML dan pengecekan
# string verbatim otomatis (rendered text). Perbandingan berdampingan LIVE (replika vs situs
# asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang
# tercatat di bawah (item 13). Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap
# spesifikasi, bukan tebakan. Karena TIDAK ADA observasi visual sama sekali, laporan ini
# TIDAK BISA mengonfirmasi kemiripan visual apa pun terhadap situs asli — hanya kesetiaan
# terhadap catatan tertulis Tole.

## Ringkasan
- File replika: Signal Press Works/index.html (satu layar desktop 1440×900, self-contained, 18 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray) — terverifikasi otomatis.
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di index.html
  (judul "Vacation rentals, cabins, beach houses, & more", heading "Stay in Gatlinburg",
  "Available in Indianapolis next weekend", ketiga "See all", ke-24 kartu dengan tipe+lokasi,
  harga "$X for 2 nights", dan rating "X out of 5 average rating" — termasuk "$2,305",
  "$1,550", "$1,264", "$1,114", "$1,062" dan rating "5.0 out of 5 average rating").
- Cek negatif lolos: 0× harga per malam (tidak ditambah); 0× search bar / field destination-dates-guests
  (tidak dibangun); 0× tautan nav karangan; 0× baris panduan first-timer; 0× kontrol panah baris;
  0× animasi hover lift / zoom / pop-in / scroll-reveal; badge "Guest favorite" muncul 23× —
  persis seperti tercatat (7 dari 8 kartu Nashville + 8 Gatlinburg + 8 Indianapolis; kartu
  Nashville ke-5 "$612" SENGAJA tanpa badge, sesuai catatan Tole).
- Yang paling merusak kemiripan: SELURUH isi visual tidak terverifikasi — Fase 0 tidak melihat
  apa pun dari layar Mobbin, dan catatan Tole sendiri berasal dari text fetch (bukan rendered
  browser), sehingga header, search bar, footer, foto, warna, font, dan layar profil tidak
  tercatat dan tidak dibangun.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Semua | Semua | Layar Signal Press Works yang sebenarnya (teks, layout, warna, gambar) | TIDAK ADA satu pun elemen visual yang terverifikasi terhadap situs asli — seluruh isi berasal dari catatan tertulis Tole yang juga tidak terverifikasi visual | Observasi ulang visual: buka layar Mobbin yang bisa diputar dan/atau live site di rendered browser, lalu verifikasi tiap section terhadap catatan Tole dan perbaiki yang menyimpang | Critical |
| 2 | Homepage | Foto listing (24 kartu) | Foto rumah asli yang hangat dan terang, satu foto berbeda per listing | Stand-in gradien netral yang sama untuk semua kartu + label "[Listing photo — not captured; stand-in]" | Tidak ada perbaikan tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai foto berlisensi / tangkapan observasi, dan catat tetap sebagai perbedaan | High |
| 3 | Homepage | Header / navigasi | Header dengan logo, tautan nav, dan (kemungkinan) CTA — bentuk pastinya tidak diketahui | Penanda "[Header / navigation — not recorded]" — tidak ada header yang dibangun | Observasi rendered browser; salin logo, tautan nav, dan CTA verbatim beserta posisinya, lalu bangun | High |
| 4 | Homepage | Search bar | Search bar (destination, dates, guests) — label pastinya tidak diketahui | TIDAK dibangun — hanya penanda di blok header | Observasi rendered browser; salin label dan perilaku search bar verbatim, lalu bangun | High |
| 5 | Homepage | User / Group Profile screen (layar yang di-capture Mobbin) | Layar profil pengguna/grup (stays, review, identitas) — label pastinya tidak diketahui | Penanda "[Profile screen content not recorded]" — tidak ada field profil yang dibangun | Buka capture Mobbin yang bisa diputar atau layar profil live; salin semua label/field verbatim, lalu bangun layarnya | High |
| 6 | Homepage | Footer | Footer dengan teks/tautan/kontak/copyright — isinya tidak diketahui | Penanda "[Footer — not recorded]" — tidak ada footer yang dibangun | Observasi rendered browser; salin semua teks dan tautan footer verbatim, lalu bangun | High |
| 7 | Homepage | Listing row 1 — Nashville | Heading baris (bila ada) di atas kartu Nashville | Penanda "[Row heading not recorded — Nashville row, per Tole's audit]" — bukan heading | Observasi live; salin heading baris verbatim bila ada, lalu ganti penanda | Medium |
| 8 | Homepage | Warna & tipografi | Palet dan font situs asli | Hex (#ffffff, #ff5a5f, abu hangat) adalah PERKIRAAN VISUAL untuk keperluan render; font memakai system sans stack (saran Tole "Inter or similar" adalah substitusi, bukan nama font situs) | Tidak ada perbaikan tanpa sumber tepercaya — jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 9 | Homepage | Listing row 1 — Nashville, kartu ke-5 | Kartu "$612 for 2 nights" TANPA badge (menurut catatan Tole) | TANPA badge — SAMA dengan catatan Tole | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole menyuruh membatasi badge "Guest favorite" hanya untuk top-rated. Aturan Moy melarang mengubah data teramati — replika mempertahankan badge persis seperti tercatat. Bukan bug; jangan "diperbaiki" dengan menghapus/menambah badge | — |
| 10 | Homepage | Kartu listing | Harga HANYA total 2 malam ("$X for 2 nights") pada kartu tercatat | HANYA total 2 malam — SAMA dengan catatan Tole | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole menyuruh menambah harga per malam di samping total. Aturan Moy melarang menambah teks — replika tidak menambah harga per malam. Bukan bug; jangan "diperbaiki" dengan menambah harga per malam | — |
| 11 | Homepage | Search bar, baris listing, kartu | (Tidak tercatat — lihat item 3, 4) | TIDAK ADA search bar, kontrol panah baris, hover lift/zoom foto, pop-in badge, atau scroll-reveal — SAMA dengan ketiadaan bukti observasi | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole menyuruh membangun search bar sederhana + animasi/interaksi tersebut. Semuanya tidak terobservasi di audit Tole — aturan Moy melarang menambah elemen/interaksi. Bukan bug; tambahkan HANYA bila observasi rendered browser memverifikasinya | — |
| 12 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: kartu mengecil di viewport sempit) — layout ini ASUMSI build, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan — terhadap catatan tertulis Tole)
- Judul halaman: "Vacation rentals, cabins, beach houses, & more" (verbatim).
- Baris listing: 3 baris × 8 kartu = 24 kartu, masing-masing dengan tipe properti + lokasi,
  harga "$X for 2 nights", dan rating "X out of 5 average rating" verbatim — termasuk harga
  "$2,305", "$1,550", "$1,264", "$1,114", "$1,062" dan rating "5.0 out of 5 average rating".
- Badge "Guest favorite": 23 kartu (7 Nashville + 8 Gatlinburg + 8 Indianapolis); kartu
  Nashville "$612" tanpa badge, persis seperti tercatat.
- Heading baris: "Stay in Gatlinburg" dan "Available in Indianapolis next weekend" (verbatim);
  ketiga baris punya tautan "See all".
- Pola kartu tunggal yang konsisten: foto besar bersudut membulat, badge, tipe+lokasi, harga,
  rating; satu format harga dan satu format rating di semua baris.
- Baris listing memakai native horizontal scroll (sesuai "horizontal scrolling listing rows"
  di audit Tole) — tanpa kontrol panah tambahan.
- Yang TIDAK ADA tetap tidak ada: tidak ada search bar, nav karangan, footer karangan, harga
  per malam, baris panduan first-timer, kontrol panah, hover lift/zoom, pop-in badge,
  scroll-reveal, form, keranjang, checkout, popup, modal, banner cookie, atau field profil
  karangan (avatar/nama/ringkasan review).
- Perbaikan audit format lama Tole (tambah harga per malam, batasi badge, tambah search bar
  + animasi, tambah baris panduan) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa
  adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll
    section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang visual untuk menutup item 1–7 (seluruh layar: header, search bar, foto,
    heading Nashville, profile screen, footer, warna, font) — ini prasyarat sebelum item
    lainnya bisa ditutup.
16. Observasi ulang untuk menutup item 12 (layout tablet/mobile) dan memastikan apakah situs
    punya loader (tidak disebutkan di kedua sumber).

## Batasan yang jujur
- TIDAK ADA observasi visual: media layar Mobbin tidak ter-render di Fase 0 ("Unable to play
  media.", reload sama saja) — ini item Critical pertama laporan ini. Catatan Tole sendiri
  berasal dari text fetch live homepage + halaman detail Mobbin, BUKAN rendered browser, jadi
  header, search bar, footer, hover states, animasi, dan layar profil tidak terobservasi di
  sumber mana pun.
- KONFLIK SUMBER: layar yang di-capture Mobbin adalah "User / Group Profile" screen, tetapi
  isi listing di catatan Tole berasal dari text fetch LIVE HOMEPAGE — konten listing
  menggambarkan homepage live, BUKAN layar profil Mobbin. Layar profil itu sendiri tidak
  punya satu pun label yang terbaca. Build mengikuti konten listing Tole (satu-satunya konten
  yang tercatat) + penanda profile screen.
- Data live: harga dan rating adalah snapshot observasi 22 Nov 2026 [Tole] — harga live bisa
  berubah; nilai ini snapshot, bukan live. Tanggal check-in/check-out di balik tiap tautan
  listing tidak tercatat.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien netral dan
  mencatatnya sebagai perbedaan (item 2).
- Hex dan nama font: tidak ada nilai yang dipublikasikan atau teramati — hex di build adalah
  perkiraan visual dan dicatat sebagai perbedaan (item 8), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat
  sebagai perbedaan (item 12), bukan ditebak.
- Skor audit Tole (Visual 9, Konsistensi 9, UX 7, Tipografi 8, Layout 8, Aksesibilitas 7,
  Profesionalisme 9) adalah penilaian subjektif Tole dari text fetch — bukan fakta situs dan
  tidak dipakai sebagai dasar build.
