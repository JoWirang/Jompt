# LAPORAN PERBEDAAN — Replika vs Situs Asli: Sora Takahashi One (soratakahashione.example)
# URL: https://soratakahashione.example
# JENIS SITUS: Portofolio (freelance creative director & designer)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:26 WIB
# Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL dari screenshot Fase 0, bukan nilai
# dari stylesheet. Tidak ada hex atau nama font yang dipublikasikan situs ini.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file
# replika (~/workspace/replika-website-tole/lapa-ninja/14-manuel-tocanne/
# manuel-tocanne/) terhadap dokumen spesifikasi Fase 2
# (replika-manuel-tocanne-spesifikasi.md) dan kedua berkas sumber (prompt.md Tole +
# lapa-fase-0-batch2-2026-11-22.md bagian 4), termasuk parse HTML dan pengecekan
# string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass
# ini — itu sisa pekerjaan yang tercatat di bawah (item 13). Semua perbedaan di
# bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live batch 33 (8 gerakan terdokumentasi, 8 belum teramati); konflik live (025) vs (021) dicatat di §12 spesifikasi/prompt.

## Ringkasan
- File replika: index.html (homepage — daftar Works), about.html, works-chauvelle.html
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada
  di build (H1 hero lengkap, ke-15 nama proyek Works termasuk "Mckay's" apa
  adanya, H1 About lengkap, paragraf pertama About, H1 Chauvelle lengkap dengan
  "240 years", subhead Chauvelle, Role, Credits, Awards, label footer Sitemap /
  Socials / Contacts beserta isinya).
- Cek negatif lolos: tidak ada teks karangan (deskripsi Goodkin / Daydream 1830
  dari galeri Lapa muncul 0× di build; tidak ada tombol CTA di hero; tidak ada
  scroll cue, blok kontak dengan alamat e-mail, atau teaser Daydream 1830 yang
  direkomendasikan audit format lama Tole).
- Yang paling merusak kemiripan: (1) semua gambar/video proyek diganti stand-in
  gradien/SVG — isi visual preview hover dan visual halaman Chauvelle tidak
  terverifikasi (media lambat ter-render di screenshot Fase 0); (2) header/navigasi
  dan tampilan "Index" tidak tercatat rinci di kedua sumber, jadi keduanya
  pendekatan; (3) ke-14 halaman proyek selain Chauvelle tidak dibangun karena
  isinya tidak tercatat.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Daftar Works — preview hover | Tiap baris proyek menampilkan preview gambar/video saat hover | Panel preview gradien/SVG netral (stand-in) dengan nama proyek | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — gambar/video proyek berhak cipta tidak bisa disalin mentah, dan isi visual preview tidak terverifikasi (media lambat ter-render di screenshot Fase 0). Perbaikan terbaik: observasi ulang live, catat isi tiap preview, lalu pakai tangkapan observasi berlisensi | High |
| 2 | Chauvelle | Visual proyek | Gambar/video/film proyek (termasuk 360˚ views menurut subhead) | Satu blok stand-in gradien/SVG | Observasi ulang /works/chauvelle, catat jumlah, urutan, dan isi tiap visual, lalu ganti stand-in dengan visual yang sesuai (atau tangkapan observasi) | High |
| 3 | Semua halaman | Header / navigasi | Header live (logo, label menu, perilaku scroll) | Header pendekatan: nama situs dari title tag + tautan Works/Index/About dari footer Sitemap | Observasi ulang header live: teks logo, label menu persis + urutannya, fixed atau tidak; samakan | High |
| 4 | Homepage | Tampilan "Index" | Tampilan Index live (isi + layout persis tidak tercatat) | Daftar ringkas 15 nama proyek yang sama (pendekatan) | Observasi ulang tampilan Index live dan samakan layout/isi persisnya | Medium |
| 5 | Semua halaman kecuali Chauvelle | Halaman proyek (14) | Halaman proyek Hollet, La Roche-Paloma, Louvain Voss, Patrin Philippon, Vertexa, La Postale, Mckay's, Nomen, Soundly, Aesel, Air Valmont, Saint Lorien, Appleby, Lorevia | TIDAK dibangun; tautan mengarah ke "#" | Observasi tiap halaman proyek, catat slug URL + isi verbatim, lalu bangun ke-14 halaman | High |
| 6 | Semua halaman | Footer — Socials & Contacts | Tautan sosial (Instagram, LinkedIn, Pinterest, Bluesky) dan E-mail dengan URL/alamat live | Label sama, tautan mengarah ke "#" (URL/alamat tidak tercatat) | Observasi ulang footer, catat URL sosial dan alamat e-mail persis, lalu perbaiki href | Medium |
| 7 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex perkiraan visual (#ffffff, #111111, #8a8a8a, #e5e5e5, #f4f4f4); font stack sistem generik (tidak ada nama font yang dipublikasikan) | Tidak ada perbaikan tanpa sumber tepercaya — jangan klaim hex/font sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 8 | Homepage | Hero | H1 dengan letter-spacing lebar yang teramati | letter-spacing .06em (desktop), .03em (mobile) — nilai pendekatan | Verifikasi lebar tracking persis di live site (dan perilaku di mobile); samakan | Low |
| 9 | Semua halaman | Layout (lebar, padding, jarak section) | Nilai live | max-width 1240px, padding sisi 32px, jarak section lega — pendekatan (tidak tercatat) | Ukur nilai live dan samakan bila berbeda | Low |
| 10 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (media query: preview disembunyikan, kolom ditumpuk, tracking hero dikurangi) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 11 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 12 | Homepage | Hero — CTA / scroll cue | TIDAK ADA tombol CTA atau scroll cue di hero (tidak teramati) | TIDAK ADA tombol CTA atau scroll cue — SAMA dengan aslinya | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole merekomendasikan MENAMBAH scroll cue dan grid selected-work dengan caption sebagai "fix" audit, plus blok teaser Daydream 1830 dan blok kontak. Aturan Moy melarang menambah elemen — replika mengikuti situs live, bukan rekomendasi audit. Bukan bug; jangan "diperbaiki" dengan menambah elemen | — |
| 13 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Hero homepage: H1 verbatim lengkap "Freelance creative director and designer, working with leading brands across brand image, films, campaigns and digital experiences." — TANPA tombol CTA, TANPA subhead tambahan.
- Daftar Works: ke-15 nama proyek verbatim dalam urutan tercatat Fase 0, termasuk ejaan "Mckay's" yang tidak "diperbaiki".
- Halaman About: H1 verbatim lengkap + paragraf pertama verbatim "Hi, I'm Sora Takahashi One, a freelance creative director and designer based in Valmont, working worldwide."
- Halaman Chauvelle: H1 verbatim lengkap (termasuk "240 years" dan "N°12"), subhead verbatim ("360˚ views … symphonic ballad by Chopin"), Role "Creative direction / Global concept / Film lead / Design", Credits "Maison Clos (Film), Chut on écoute (Sound + VO), 60FRAMES (Development), Goodkin (Agency)", Awards "Web Craft Award / Design Honors / Grand Luxury Award".
- Footer: tiga kolom "Sitemap" (Works, Index, About), "Socials" (Instagram, LinkedIn, Pinterest, Bluesky), "Contacts" (E-mail).
- Arsitektur multi-page dipertahankan: homepage + About + halaman proyek terpisah (bukan satu halaman panjang).
- Tema terang (putih/abu); Inggris saja; tanpa toggle gelap/terang; tanpa login/paywall.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, pemutar video/audio, testimonial/quote, baris copyright, alamat e-mail, atau URL sosial yang dikarang.
- Perbaikan audit format lama Tole (tambah scroll cue, grid dengan caption, teaser Daydream 1830, blok kontak, "Available for freelance") SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 8, 10, 11 (isi preview hover, visual Chauvelle, header, tampilan Index, ke-14 halaman proyek, URL sosial + e-mail, tracking hero, layout tablet/mobile, loader).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada — situs ini tanpa login/paywall.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar/video proyek berhak cipta tidak disalin mentah — replika memakai stand-in gradien/SVG, dan mencatatnya sebagai perbedaan (item 1 dan 2).
- Hex adalah perkiraan visual dari screenshot Fase 0, bukan nilai stylesheet; tidak ada nama font yang dipublikasikan — dicatat sebagai perbedaan (item 7), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 10), bukan ditebak.
- Deskripsi galeri Lapa tentang Goodkin / Daydream 1830 adalah deskripsi galeri, bukan teks live yang terverifikasi — sengaja tidak dimasukkan ke build.
