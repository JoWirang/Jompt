# LAPORAN PERBEDAAN — Replika vs Situs Asli: Sora Takahashi Plus (soratakahashiplus.example)
# URL: https://soratakahashiplus.example
# JENIS SITUS: Situs personal / portfolio + blog (digital garden), multi-page
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:34 WIB
# Tanggal verifikasi: 22 Nov 2026
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan di kedua sumber.
# Semua hex di replika adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/lapa-ninja/24-henry-desroches/henry-desroches/)
# terhadap dokumen spesifikasi Fase 2 (replika-henry-desroches-spesifikasi.md) dan kedua
# berkas sumber (prompt.md Tole + lapa-fase-0-batch3-2026-11-22.md), termasuk parse HTML
# dan pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 17). Semua perbedaan di bawah ini adalah
# hasil pemeriksaan terhadap spesifikasi, bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 35 (23 Nov 2026): 5 gerakan terverifikasi, 8 belum teramati; footer live menampilkan kode template "`© ${new Date().getCurrentYear()}`" bukannya tahun (cacat teramati live, dicatat di §12).

## Ringkasan
- File replika: index.html (Home), writing.html (Writing), about.html (About) — self-contained, inline CSS+JS (tanpa JS yang dibutuhkan; marquee memakai CSS animation).
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): 27/28 string kunci terkonfirmasi ada.
  Satu "gagal" semu: "WRITING" di writing.html — teks sumber di HTML adalah "Writing"
  dan di-render huruf kapital semua lewat CSS `text-transform:uppercase`, jadi tampilan
  akhirnya "WRITING" persis seperti aslinya. Terkonfirmasi ada: banner trans-rights lengkap,
  "Sora Takahashi Plus FROM ONLINE", subhead "(THE PERSONAL SITE & PORTFOLIO OF Sora Takahashi Plus FROM ONLINE)",
  "No track playing right now…", keempat judul FEATURED, "hello@soratakahashiplus.example",
  "© 2026 made with … in Denver, Colorado", TOC Writing (01)–(03), "Dark Forestry — notes
  on a new season for technologists", ketiga judul blogroll, kalimat pembuka About, dan
  kedelapan heading section About.
- Cek negatif lolos: konten versi Tole yang bertentangan ("True Terrors", gargoyle,
  "Reach out and touch faith", "I made a Plex server", "Stripe") muncul 0× di build —
  build mengikuti Fase 0, bukan Tole.
- Yang paling merusak kemiripan: KONFLIK SUMBER — catatan Tole dan Fase 0 menggambarkan
  dua versi situs yang berbeda (gelap/gothic satu halaman vs terang multi-page) dari live
  site yang sama pada tanggal yang sama. Build mengikuti Fase 0; bila ternyata versi Tole
  yang tampil saat ini, sebagian besar homepage harus dibangun ulang. Selain itu: banyak
  isi tidak tercatat (isi surat About, isi artikel Writing, deskripsi/gambar kartu FEATURED,
  URL Notes/Micro/Case Studies/Now/RSS/Links), sehingga bagian itu hanya penanda.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Semua halaman | Seluruh situs — versi situs | TIDAK PASTI versi mana yang live saat ini: Fase 0 (browser, 22 Nov 21:20–21:34 WIB) mengamati situs terang multi-page; Tole (text fetch, 22 Nov) mencatat situs gelap/gothic satu halaman ("True Terrors of the New Dark Web", gargoyle, Selected works 8, Articles 6, tanpa nav) | Build mengikuti Fase 0 (terang, multi-page); konten Tole TIDAK dibangun | Observasi ulang live site dan tentukan versi mana yang tampil; bila versi Tole yang benar, bangun ulang homepage mengikuti §7.10 spesifikasi (hero gargoyle, editor's letter, verse, Selected works, Articles) | Critical |
| 2 | Home | Hero | Hero raksasa "Sora Takahashi Plus FROM ONLINE" (ukuran, berat, dan spasi persis tidak tercatat) | Hero raksasa dengan font-size clamp(56px, 11vw, 148px), weight 800 — pendekatan, bukan observasi | Ukur tipografi hero dari live site (ukuran, weight, line-height, tracking) dan samakan | High |
| 3 | Home | FEATURED | Empat kartu case-study dengan deskripsi, gambar, tanggal, dan tautan (tidak tercatat) | Kartu hitam judul-saja + penanda; tanpa gambar/deskripsi/tanggal/tautan | Observasi ulang tiap kartu FEATURED dan salin deskripsi/gambar/tanggal/tautan verbatim, lalu bangun kartunya | High |
| 4 | Home | FEATURED — interaksi | Carousel case-study (model interaksi tidak tercatat: panah/drag/auto?) | Keempat kartu ditampilkan sekaligus dalam grid 2 kolom — BUKAN carousel | Amati model interaksi carousel di live site; bila carousel, bangun perilakunya | High |
| 5 | Home | Marquee | Marquee animasi kartu proyek unggulan (isi kartu marquee tidak tercatat terpisah) | Marquee CSS dengan keempat judul FEATURED diulang 2× | Verifikasi isi kartu marquee di live site (apakah sama dengan kartu FEATURED atau berbeda); samakan bila berbeda | Medium |
| 6 | Home | Now Playing | Widget live Spotify "Now Playing" (posisi/tampilan persis tidak tercatat) | Kotak statis "Now Playing / No track playing right now… / Spotify — snapshot 22 Nov 2026" | Verifikasi posisi dan tampilan widget di live site; samakan. Nilai tetap snapshot — jangan karang lagu | Medium |
| 7 | About | Surat + 8 section | Surat lengkap + isi section "What I do", "The short version", "What I'm not", "The slightly longer version", "Now", "The long version", "TL;DR", "Colophon" (isi lengkap tidak tercatat) | Heading + fragmen verbatim yang tercatat + penanda untuk isi yang tidak tercatat | Observasi ulang halaman About dan salin seluruh isi surat dan tiap section verbatim, lalu ganti penanda | High |
| 8 | Writing | Blogroll + artikel | Daftar blogroll lengkap + isi tiap artikel, tanggal, author, tautan (tidak tercatat) | Tiga judul blogroll + "Dark Forestry" + penanda; tanpa isi artikel | Observasi ulang halaman Writing dan salin blogroll lengkap + isi artikel verbatim, lalu bangun | High |
| 9 | Semua halaman | Nav/menu | Notes, Micro, Case Studies, Now, RSS, Links, dan tautan ELSEWHERE (URL tidak tercatat) | Tautan memakai href "#" dengan komentar penjelas; halaman tidak dibangun | Catat URL tiap tautan dari live site dan bangun halaman Notes/Micro/Case Studies/Now/RSS/Links | High |
| 10 | Semua halaman | Footer | Footer 4 kolom (apakah deskripsi GARDEN/META tampil di footer atau hanya di catatan Fase 0 — tidak terverifikasi; URL tautan tidak tercatat) | Deskripsi GARDEN/META ditampilkan di bawah tiap tautan footer | Verifikasi apakah deskripsi itu tampil di footer live; hapus bila tidak tampil. Catat URL tautan footer | Medium |
| 11 | Semua halaman | Header | Wordmark/logo header (tidak tercatat apakah ada) | Teks "Sora Takahashi Plus From Online" sebagai wordmark | Verifikasi apakah header live punya wordmark/logo dan bentuknya; samakan atau hapus | Medium |
| 12 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#FAF9F6, #111111, dst.) adalah PERKIRAAN VISUAL; nama font tidak dipakai (system sans stack) — tidak ada hex/nama font yang dipublikasikan di kedua sumber | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 13 | Semua halaman | Banner | Banner trans-rights (warna latar/teks tidak tercatat; apakah tampil di halaman anak tidak terverifikasi) | Banner hitam/teks off-white di semua halaman (pendekatan) | Verifikasi warna banner dan apakah banner tampil di Writing/About; samakan | Low |
| 14 | Semua halaman | Footer — copyright | "© [current year] made with [emoji] in Denver, Colorado" (glyph emoji persis tidak tercatat) | "© 2026 made with ❤️ in Denver, Colorado" | Verifikasi glyph emoji persis di live site; ganti bila berbeda | Low |
| 15 | Writing | Load | Body ter-render kosong sesaat sebelum konten muncul (load lambat, Fase 0) | Konten langsung tampil; keadaan kosong transien tidak direplikasi | Keadaan transien saat load bukan konten — tidak ada perbaikan konten; bila replikasi perilaku load diminta, putuskan eksplisit | Low |
| 16 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (media query: kartu ditumpuk 1 kolom, footer 2 kolom, nav wrap) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Banner atas verbatim di semua halaman: "TRANS WOMEN ARE WOMEN. TRANS RIGHTS ARE HUMAN RIGHTS. FIX YOUR HEART OR DIE."
- Header/nav: Articles (/writing), Notes, Micro, Case Studies.
- Hero Home: "Sora Takahashi Plus FROM ONLINE" + subhead "(THE PERSONAL SITE & PORTFOLIO OF Sora Takahashi Plus FROM ONLINE)"; tanpa tombol CTA di hero (sesuai Fase 0).
- Widget "Now Playing": "No track playing right now…" — snapshot 22 Nov 2026, tanpa lagu karangan.
- Marquee animasi kartu proyek unggulan (dianimasikan CSS, bukan dibekukan; menghormati prefers-reduced-motion).
- Section FEATURED: heading + keempat judul verbatim ("DIALED IN", "A THEME SWITCHER THAT'S ALREADY IN DARK MODE", "MY NEW SITE, MY WAY", "LUMAFIELD") pada kartu hitam.
- Writing: heading "WRITING", TOC (01)–(03) verbatim, "Dark Forestry — notes on a new season for technologists", blogroll "We Need To Rewild The Internet" / "The Empire of AI" / "I Deleted My Second Brain".
- About: heading = baris banner trans-rights; kalimat pembuka surat verbatim; kedelapan heading section ("What I do", "The short version", "What I'm not", "The slightly longer version", "Now", "The long version", "TL;DR", "Colophon"); fragmen "Front-end Sora Takahashi Plus & designer" dan "an ex-New Yorker… I was born in the wrong decade".
- Footer: empat kolom GARDEN / META / ELSEWHERE / CONTACT dengan label verbatim + hello@soratakahashiplus.example + "© 2026 made with … in Denver, Colorado".
- Tema terang; tidak ada toggle gelap/terang; tidak ada video/audio player/peta/3D (selain widget Spotify).
- Yang TIDAK ADA tetap tidak ada: tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, testimonial.
- Perbaikan audit format lama Tole (tambah tautan email di bawah availability, "perbaiki" markup edit, animasi scroll-reveal/float gargoyle) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah. Konten Tole yang bertentangan (gargoyle, "True Terrors", Selected works, Articles 6, availability) SENGAJA tidak dibangun — build mengikuti Fase 0.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 1–16 — terutama item 1 (versi situs mana yang live), item 3–4 (kartu FEATURED + carousel), item 7 (isi About), item 8 (isi Writing), item 9 (halaman Notes/Micro/Case Studies/Now/RSS/Links), item 16 (layout tablet/mobile).

## Batasan yang jujur
- KONFLIK SUMBER (item 1) adalah batasan terbesar pass ini: dua observasi 22 Nov 2026 menggambarkan dua versi situs yang berbeda. Replika mengikuti Fase 0 (browser live, paling baru); konten Tole disimpan lengkap di spesifikasi §7.10.
- Isi di balik halaman yang tidak dibangun (Notes, Micro, Case Studies, Now, RSS, Links) tidak teramati dan tidak dibangun.
- Data live: widget "Now Playing" hanya snapshot 22 Nov 2026 ("No track playing right now…"), bukan live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai kartu hitam judul-saja tanpa gambar, dan mencatatnya sebagai perbedaan (item 3).
- Hex adalah perkiraan visual dan nama font tidak dipublikasikan di kedua sumber (item 12).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 16), bukan ditebak.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada.
