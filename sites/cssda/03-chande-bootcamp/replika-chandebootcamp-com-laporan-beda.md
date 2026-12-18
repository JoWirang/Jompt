# LAPORAN PERBEDAAN — Replika vs Situs Asli: Margin Works One
# URL: https://marginworksone.example
# JENIS SITUS: Company profile / landing page (acara/Margin Works One komunitas desain di Vietnam)
# Tanggal observasi: 22 Nov Margin Works One | Tanggal verifikasi: 22 Nov Margin Works One
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov Margin Works One: §8A animasi detail ditambahkan (4 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov Margin Works One: §8A direvisi dari observasi live batch 18 — preloader, kolase hero auto-advance + progressbar 'Ảnh tiếp theo' (siklus ~20 detik, PERKIRAAN), header sticky tersegmentasi, overlay Menu + scramble, carousel Agenda hari ke-3; 8 gerakan terverifikasi, 7 belum teramati/tidak terverifikasi; konflik teks hero/intro dan model mosaic dicatat di §12 spesifikasi/prompt.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/cssda/03-margin-works-one/marginworksone-example/) terhadap
# dokumen spesifikasi Fase 2 (replika-marginworksone-example-spesifikasi.md), berkas research
# (~/workspace/design-prompts/cssda-research-2026-11-22.md §3) dan berkas Fase 0
# (~/workspace/replika-website/cssda-fase-0-batch1-2026-11-22.md §03), termasuk parse HTML
# dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs
# asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang
# tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah hasil pemeriksaan
# terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~17 KB), gallery.html (~5,5 KB), about.html (~5,5 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci yang terekam terkonfirmasi ada di index.html
  ("Margin Works One BY. MOVA (©26)", "26 — 28 DEC Margin Works One / Margin Works One VILLA / Margin Works One",
  "SCROLL MORE", "A three-day gathering for the Vietnam design community",
  "A return to nature. A return to each other.", "06 YEARS", "12 events, 3 days, and one shared rhythm",
  "DESIGNERS" / "DESIGN ENGINEERS" / "CREATIVE DEVELOPERS" / "FILMMAKERS" / "MUSICIANS" / "3D ARTISTS",
  "TOTE BAG" / "T-SHIRT" / "STICKER PACK", "01 Kai Hollow" / "02 Hiro Pane" / "03 Tamsin Dao" / "04 Hana Ngo",
  "(RISE OF AI)" / "(BY AI)", "Watch our Recap", "BECOME A PARTNER",
  "REGISTER FOR Margin Works One", "3D Hummingbird", "Made by Lantern Lab", "Design by Kira",
  "01 GALLERY", "02 ABOUT", "hello@marginworksone.example").
- Yang paling merusak kemiripan: sebagian besar isi halaman TIDAK terekam verbatim di research
  maupun Fase 0 (isi Gallery/About, teks manifesto lengkap, 12 nama acara, isi testimoni,
  nama peserta, teks pendamping "06 YEARS", tautan sosial, isi site index) — replika
  menampilkan marker, bukan teks karangan, jadi halaman-halaman itu secara jujur belum
  menyerupai aslinya. Perbedaan terbesar kedua: foto asli diganti stand-in siluet/gradien
  dan efek pixel-mosaic WebGL asli hanya didekati dengan CSS/JS sederhana.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Gallery (/gallery) | Seluruh halaman | Halaman galeri lengkap (judul, item, caption) | Hanya header + footer + marker "[Gallery page content was not recorded…]" | Observasi ulang halaman /gallery dan salin judul, item, caption verbatim, lalu bangun isinya | Critical |
| 2 | About (/about) | Seluruh halaman | Halaman about lengkap (judul, teks) | Hanya header + footer + marker "[About page content was not recorded…]" | Observasi ulang halaman /about dan salin teks verbatim, lalu bangun isinya | Critical |
| 3 | Homepage | Hero — foto potret | Foto asli 4 potret (Kai Hollow, Hiro Pane, Tamsin Dao, Hana Ngo) di dalam pixel-mosaic WebGL | Siluet/gradien generik di bawah grid kotak CSS | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 4 | Homepage | Hero — pixel-mosaic | Efek pixelasi/WebGL scroll-driven: kotak hijau/hitam/cream larut dan membentuk ulang foto saat scroll | Pendekatan CSS/JS sederhana: grid 12×10 kotak per potret yang memudar/mengecil mengikuti scroll | Verifikasi perilaku persis efek asli (arah larut, ukuran kotak, timing) dari situs live; bila perlu bangun ulang dengan canvas/WebGL yang mendekati | High |
| 5 | Homepage | Manifesto | Teks manifesto lengkap dengan frasa "(RISE OF AI)" dan "(BY AI)" yang di-highlight | Hanya kedua frasa itu + marker; teks lainnya kosong | Observasi ulang section manifesto dan salin teks lengkap verbatim beserta urutan kedua frasa | High |
| 6 | Homepage | Agenda | 12 acara dengan nama dan isi | Hanya angka "12" + kalimat "12 events, 3 days, and one shared rhythm" + marker | Observasi ulang agenda dan salin ke-12 nama acara beserta isinya verbatim | High |
| 7 | Homepage | Testimonial carousel | Carousel testimoni dengan kutipan + nama | Hanya marker; tidak ada slide/kutipan | Observasi ulang carousel dan salin kutipan + nama verbatim; verifikasi kontrol carousel (panah/dot) | High |
| 8 | Homepage | Daftar nama peserta | Daftar panjang nama peserta yang bergulir | Hanya satu bar strip statis berisi marker | Observasi ulang dan salin nama-nama peserta; bangun sebagai scrolling list seperti aslinya | High |
| 9 | Homepage | "06 YEARS" | "06 YEARS" + teks pendamping section | Hanya "06 YEARS" + marker | Observasi ulang section ini dan salin teks pendamping verbatim | Medium |
| 10 | Homepage | Moments gallery | Galeri momen (judul, item, caption) | 3 sel gradien generik + marker | Observasi ulang dan salin judul, jumlah item, dan caption verbatim | Medium |
| 11 | Homepage | Souvenirs | TOTE BAG / T-SHIRT / STICKER PACK (+ harga/deskripsi/gambar bila ada) | Hanya ketiga nama; harga/deskripsi/gambar tidak ada | Observasi ulang dan catat harga/deskripsi/gambar bila ada di situs asli | Medium |
| 12 | Homepage | Footer — sosial & site index | Tautan sosial (nama + URL) dan site index lengkap | Hanya "Contact — hello@marginworksone.example" (mailto); sisanya marker | Observasi ulang footer dan salin semua tautan sosial + item site index verbatim beserta href-nya | Medium |
| 13 | Homepage | Intro — "Watch our Recap" | Tombol video "Watch our Recap" di penempatan aslinya, dengan destinasi video | Tombol ada di section intro — penempatan ini BELUM TERVERIFIKASI; destinasi video tidak terekam (href "#") | Verifikasi penempatan persis tombol dan destinasi videonya di situs asli; pindahkan bila salah | Medium |
| 14 | Homepage | Header — perilaku scroll; loader | Perilaku header saat scroll (fixed/menyusut/hilang) dan ada/tidaknya loader | Header sticky (asumsi) dan TIDAK ADA loader | Amati situs asli saat scroll dan saat load (reload 2x); samakan perilaku header; tambah loader bila memang ada | Medium |
| 15 | Homepage | Hero — progress dots | Indikator "SCROLL MORE" dengan progress dots (jumlah tidak terekam) | 4 dots (asumsi, sesuai jumlah potret) | Verifikasi jumlah dot yang sebenarnya dan perilakunya saat scroll | Low |
| 16 | Semua halaman | Tipografi | Grotesque uppercase condensed SANGAT TEBAL (teramati) + grotesque kecil; tidak ada nama font yang dipublikasikan | Font sistem (Arial Narrow/Impact + grotesque/Arial) sebagai pendekatan, weight 900 | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 17 | Semua halaman | Warna | Hex adalah perkiraan visual dari screenshot | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 18 | Homepage | Section "Margin Works One" | Deskripsi section (kalimat tentang three-day retreat…) | Kalimat "A three-day retreat for those who see design as a craft." ditampilkan dengan catatan status verbatim tidak pasti | Verifikasi kalimat persisnya di situs asli; perbaiki bila berbeda | Low |
| 19 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query ≤760 px) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: bar empat segmen — blok logo cream "Margin Works One", jam live "HANOI, VN — HH:MM:SS — GMT+7" (berdetak tiap detik, zona GMT+7), blok hijau gelap "01 GALLERY" → /gallery, blok hijau cerah "02 ABOUT" → /about, tombol menu lime empat titik.
- Hero: grid asimetris (mosaic kiri + panel cream kanan), teks raksasa "Margin Works One BY. MOVA (©26)" verbatim termasuk "(©26)", panel gelap "26 — 28 DEC Margin Works One / Margin Works One VILLA / Margin Works One" verbatim, indikator "SCROLL MORE".
- Potret hero: keempat nama + nomor verbatim ("01 Kai Hollow", "02 Hiro Pane", "03 Tamsin Dao", "04 Hana Ngo").
- Intro: kedua baris verbatim ("A three-day gathering for the Vietnam design community" / "A return to nature. A return to each other.") + tombol "Watch our Recap".
- "06 YEARS" tampil verbatim.
- Roles: keenam item verbatim lengkap, berurutan.
- Agenda: kalimat "12 events, 3 days, and one shared rhythm" verbatim.
- Souvenirs: ketiga nama verbatim ("TOTE BAG" / "T-SHIRT" / "STICKER PACK").
- Manifesto: kedua frasa yang di-highlight verbatim ("(RISE OF AI)", "(BY AI)").
- Footer: CTA "BECOME A PARTNER" / "REGISTER FOR Margin Works One" verbatim; Contact adalah mailto hello@marginworksone.example (bukan halaman kontak); credits "3D Hummingbird", "Made by Lantern Lab", "Design by Kira" verbatim.
- Arsitektur multi-page dipertahankan: Home + Gallery + About sebagai halaman terpisah dengan navigasi antar-halaman yang berfungsi; tidak ada halaman kontak yang dikarang.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login/paywall, keranjang, pengalih bahasa, toggle gelap/terang, peta, audio, atau halaman kontak.

## Sisa pekerjaan verifikasi
20. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
21. Observasi ulang untuk menutup item 1, 2, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 19 (isi Gallery/About, manifesto, agenda, testimoni, nama peserta, "06 YEARS", moments, souvenirs, footer, penempatan tombol recap, header/loader, dots, responsif).
22. KONFLIK TANGGAL yang perlu dicek ulang di situs asli: Fase 0 mencatat acara 02–04 Okt Margin Works One, Hanoi, sementara panel gelap hero menampilkan "26 — 28 DEC Margin Works One / Margin Works One VILLA". Kedua nilai dicatat apa adanya di spesifikasi; jangan selesaikan konflik ini dengan mengarang.

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: jam Hanoi adalah live di situs asli; di replika dibangun sebagai jam live juga (zona GMT+7) — bukan snapshot statis.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in (siluet/gradien) dan mencatatnya sebagai perbedaan (item 3).
- Efek pixel-mosaic WebGL asli hanya didekati dengan CSS/JS sederhana — dicatat sebagai pendekatan, bukan WebGL asli (item 4).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 19), bukan ditebak.
- Sebagian besar isi halaman tidak terekam di research/Fase 0 — replika memakai marker yang jujur, bukan teks karangan (item 1, 2, 5–12).
