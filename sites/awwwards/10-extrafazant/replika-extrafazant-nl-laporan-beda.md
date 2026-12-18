# LAPORAN PERBEDAAN — Replika vs Situs Asli: Aperture Journal
# URL: https://aperturejournal.example
# JENIS SITUS: Company profile / landing page (multi-page: homepage + Over + Werk + Wat We Doen + Contact + FAQ)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (5 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live batch 14 — 17 gerakan (7 terverifikasi, 10 belum teramati: 6 BELUM TERAMATI + 4 TIDAK terverifikasi); loader/hero pinned/ticker/team scroll tidak terkonfirmasi live, live justru menunjukkan tidak ada preloader.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/awwwards/10-Aperture Journal/Aperture Journal-nl/) terhadap dokumen
# spesifikasi Fase 2 (replika-extrafazant-nl-spesifikasi.md) dan berkas observasi
# (awwwards-research-2-2026-11-22.md bagian "5. Aperture Journal" dan
# awwwards-fase-0-batch1-2026-11-22.md bagian "09. Aperture Journal"), termasuk parse HTML
# dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~19 KB), werk.html, contact.html, over.html, wat-we-doen.html
- Parse HTML: kelima file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: 62 string kunci terkonfirmasi ada di index.html
  ("HELLO WORLD", "Social content, video's & animatie", "BRENGT JE MERK",
  "IN BEWEGING", "Ontdek meer", "Geen loggggg bureauproces", "Gevat, voordat je…",
  "MEER OVER ONS", "Niet te missen, wel te delen. Hier een greep uit wat we maken.",
  "Recent Werk", "P. VAN DER WEL", "OBIDA", "HENDRIK FC", "BEKIJK ONS WERK",
  "Onze diensten", "Wat we Doen", "ANIMATIE", "2D, 3D en motion graphics die blijven hangen",
  "VIDEO", "Jouw verhaal, op beeld", "SOCIAL", "Social content die je laat stoppen met scrollen",
  "ABCDEF-Team", "Bas", "Joris", "Femke", "Sem", "Noor", "Luuk",
  "Ontdek meer over ons", "Ook iets in Beweging brengen?",
  "Zeg waar je mee zit. Wij maken het zichtbaar.", "NAVIGATIE", "CONTACT", "SOCIALS",
  "Kanaalkade 15, 0000 AA Valmarin", "hello@aperturejournal.example", "(000) 203 21 18",
  "Instagram", "Vimeo", "LinkedIn", "©2026 Aperture Journal", "Privacyverklaring",
  "Algemene voorwaarden", "© Design by Daan", "Zone 1 | Notitie", "Accepteer",
  marquee "zen", "Stadsarchief Noord", "Hartaid", "OBIDA", "Source", "Fontaine", "REUZ", "Jansma").
  "loggggg" muncul 1 kali, tidak pernah "diperbaiki" menjadi "log".
- Yang paling merusak kemiripan: (1) isi halaman Werk, Contact, Over, dan Wat We Doen
  tidak tercatat dalam observasi, jadi halaman-halaman itu hanya kerangka dengan penanda;
  (2) video hero dan video kartu layanan diganti stand-in (poster gradien) karena video
  melaporkan "Unable to play media" saat observasi dan tidak bisa disalin mentah;
  (3) loader situs asli tidak terdeskripsi sama sekali, jadi replika TIDAK membangun loader.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Werk, Contact, Over, Wat We Doen | Seluruh halaman | Halaman-halaman ini ada dengan isi lengkap (tidak tercatat dalam observasi) | Hanya kerangka: header + footer + penanda "[Isi halaman … belum tercatat dalam observasi…]"; Werk memuat tiga nama proyek dari homepage, Contact memuat detail kontak dari footer, Wat We Doen memuat tiga layanan dari homepage | Observasi ulang tiap halaman (/over, /werk, /wat-we-doen, /contact) dan salin isi verbatim + layout, lalu ganti penanda dengan isi asli | High |
| 2 | Homepage | Seluruh halaman — warna aksen | Aksen biru cerah yang vivid (wordmark script, nav, marquee, dot CONTACT, latar kartu work); hex TIDAK dipublikasikan dan tidak tercatat | Warna bernama CSS "blue" dipakai sebagai stand-in untuk semua elemen aksen biru | Identifikasi hex biru yang sebenarnya dari sumber tepercaya (stylesheet/inspector), lalu ganti stand-in; sampai saat itu jangan klaim hex tertentu | High |
| 3 | Homepage | Hero, kartu layanan | Video hero/canvas dan tiga video kartu layanan (video asli yang bergerak) | Poster stand-in berupa bidang gradien (hero: tanpa visual video sama sekali — hanya teks di bidang #f4f4f4; kartu layanan: blok gradien warna) | Video asli berhak cipta/tidak bisa disalin mentah — perbedaan ini tidak bisa dihilangkan tanpa video asli; perbaikan terbaik: ganti stand-in dengan video pengganti berlisensi bebas yang paling mirip, dan catat tetap sebagai perbedaan | High |
| 4 | Homepage | Recent Werk — stiker | Capture Awwwards menunjukkan karya seni stiker playful, mis. burung pink "AJ RUN CLUB" | Satu stiker SVG burung pink tanpa teks pada kartu OBIDA (stand-in dekoratif); teks "AJ RUN CLUB" TIDAK dimasukkan karena hanya terlihat di capture Awwwards, bukan di teks live | Verifikasi live kartu mana yang membawa stiker apa (dan apakah teks "AJ RUN CLUB" tampil di situs live); sesuaikan stiker per kartu | Medium |
| 5 | Homepage | Loader | Awwwards menyorot "Loader" sebagai elemen unggulan, tetapi tampilan loader TIDAK dideskripsikan dalam observasi (tidak ada warna, teks, atau animasi yang tercatat) | Replika TIDAK membangun loader sama sekali | Observasi ulang: reload halaman 2x, catat loader dari frame pertama (latar, teks, animasi, durasi), lalu bangun sesuai catatan | Medium |
| 6 | Homepage | Hero — interaksi variable-font | Huruf hero merakit dan berubah berat/bentuk saat load DAN gerakan mouse (variable-font interaction, disorot Awwwards); "IN BEWEGING" masih merakit di first paint | Replika: huruf merakit berurutan saat load (stagger 45 ms per huruf) dan menebal saat mouse mendekat (radius 90 px); bobot akhir kembali ke keadaan normal yang bisa dibaca | Verifikasi live ritme perakitan dan respons mouse yang persis (apakah bobot berubah per huruf atau per kata; apakah ada perubahan bentuk selain berat); samakan bila berbeda | Medium |
| 7 | Homepage | Hero — visual video/canvas | Hero dipimpin video/canvas (sangat sedikit teks yang bisa diekstrak); isi visual video TIDAK dideskripsikan | Hero replika hanya bidang #f4f4f4 dengan teks — tanpa visual video/canvas apa pun | Observasi ulang isi visual hero (apa yang bergerak di balik/di sekitar headline) dan bangun stand-in yang paling mirip; catat sebagai perbedaan | Medium |
| 8 | Semua halaman | Tipografi | Grotesque condensed berat + serif high-contrast ringan + script longgar + sans kecil; tidak ada nama font yang dipublikasikan | Font sistem sebagai pendekatan (Arial Narrow/Helvetica + Georgia + Brush Script MT/cursive) | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 9 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati (Awwwards DEV mencatat Responsive Design 7.60/10, tetapi layout per ukuran tidak dideskripsikan) | Replika punya fallback responsif dasar (media query ≤900 px: grid 1 kolom, tim 3 kolom, footer 1 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 10 | Homepage | Footer — href | Tautan FAQ, Privacyverklaring, Algemene voorwaarden, Instagram, Vimeo, LinkedIn ada di footer | Semua tautan itu memakai href "#" (tautan mati) karena URL tidak tercatat | Verifikasi URL tiap tautan dari situs asli dan isi href yang benar | Low |
| 11 | Semua halaman | Footer — kontak | Email hello@aperturejournal.example dan telepon (000) 203 21 18 tampil di footer | Email memakai mailto: (asumsi standar, href tidak terverifikasi); telepon tampil sebagai teks biasa TANPA tautan tel: | Verifikasi href mailto:/tel: dari situs asli; bila berbeda, samakan | Low |
| 12 | Homepage | Wat we Doen — tautan "Ontdek meer" kedua | Tautan "Ontdek meer" kedua mengikuti kartu layanan; tujuannya TIDAK tercatat | Replika menautkannya ke wat-we-doen.html (dugaan dari konteks layanan) | Verifikasi tujuan tautan ini di situs asli dan samakan | Low |
| 13 | Homepage | Team — foto | Enam foto portrait asli (Bas, Joris, Femke, Sem, Noor, Luuk) | Siluet SVG generik (lingkaran kepala + bahu) di atas bidang gradien abu, dengan nama di bawah tiap foto | gunakan mockup atau gambar generated sebagai pengganti foto
| 14 | — | Verifikasi | Perbandingan berdampingan LIVE belum dilakukan | — | Buka replika dan situs asli berdampingan, scroll section demi section, halaman demi halaman; perbarui laporan ini | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Ticker: "HELLO WORLD" berulang di paling atas, warna aksen biru.
- Header: logo script biru "Aperture Journal" kiri, navigasi pil putih OVER / WERK / WAT WE DOEN tengah, CONTACT + dot biru kanan; persistent saat scroll.
- Hero: bidang #f4f4f4; serif kecil "Social content, video's & animatie"; headline dua baris "BRENGT JE MERK" (grotesque condensed berat) / "IN BEWEGING" (serif ringan); "Ontdek meer ↓" dengan squiggle biru digambar tangan; hero dipin (sticky) sementara section berikutnya meluncur di atasnya; tautan "Ontdek meer" melompat ke intro (#wie-wij-zijn); tidak ada tombol CTA lain di hero.
- Marquee klien: satu baris wordmark biru (zen, Stadsarchief Noord, Hartaid, OBIDA, Source, Fontaine, REUZ, Jansma, Hendrik FC), deret diulang 3x, loop terus-menerus.
- Intro: label "Wie wij zijn", heading "De creatives van Aperture Journal", paragraf verbatim termasuk "loggggg" yang TIDAK diperbaiki dan elipsis "voordat je…", tautan "MEER OVER ONS".
- Recent Werk: label "Niet te missen, wel te delen. Hier een greep uit wat we maken.", heading "Recent Werk", tiga kartu (P. VAN DER WEL, OBIDA, HENDRIK FC) di atas latar biru, tombol "BEKIJK ONS WERK".
- Wat we Doen: label "Onze diensten", heading "Wat we Doen", tiga kartu layanan dengan teks verbatim lengkap (ANIMATIE / VIDEO / SOCIAL), tautan "Ontdek meer" kedua.
- Team: label "De creatives van Aperture Journal", heading "ABCDEF-Team", enam nama (Bas, Joris, Femke, Sem, Noor, Luuk), tombol "Ontdek meer over ons".
- Closing CTA: heading "Ook iets in Beweging brengen?" + "Zeg waar je mee zit. Wij maken het zichtbaar.", tanpa tombol/tautan/form.
- Footer: tiga kolom NAVIGATIE (Over, Werk, Wat we doen, Contact, FAQ) / CONTACT (Kanaalkade 15, 0000 AA Valmarin, hello@aperturejournal.example, (000) 203 21 18) / SOCIALS (Instagram, Vimeo, LinkedIn); baris penutup "©2026 Aperture Journal", Privacyverklaring, Algemene voorwaarden, "© Design by Daan".
- Banner cookie: kanan bawah, "Zone 1 | Notitie" + tombol "Accepteer"; klik "Accepteer" menutup banner.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup/modal (selain banner cookie yang memang ada), newsletter, login, keranjang, harga jual, pagination, filter/sort/search, peta, 3D, embed sosial, pengalih bahasa, toggle gelap/terang, komentar, widget chat, tombol "back to top".
- Warna yang dipublikasikan dipakai verbatim: latar #f4f4f4, teks #101010.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 1, 2, 4, 5, 6, 7, 10, 12 (isi halaman Werk/Contact/Over/Wat We Doen, hex biru, stiker kartu, loader, ritme variable-font, visual video hero, href footer, tujuan "Ontdek meer" kedua).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada harga live/stok/feed di situs ini — tidak berlaku.
- Foto/video berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 3, 13).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 9), bukan ditebak.
- Loader tidak dibangun karena tidak terdeskripsi — dicatat sebagai perbedaan (item 5), bukan dikarang.
