# LAPORAN PERBEDAAN — Replika vs Situs Asli: Traceline 67 (traceline67.example)
# URL: https://traceline67.example
# JENIS SITUS: Company profile / landing page (startup AI — grafik vektor presisi, pra-launch/waitlist)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (LIVE NOT VERIFIED — fetch 429) | Fase 0: 22 Nov 2026, 21:20–21:27 WIB (browser, live) | Tanggal verifikasi: 22 Nov 2026
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan untuk situs ini. Semua hex di
# replika adalah PERKIRAAN VISUAL, bukan nilai stylesheet.
# Sumber: ~/workspace/handoff-tole-98-sites/one-page-love/30-traceline-67/prompt.md (Tole) dan
# ~/workspace/replika-website-tole/onepagelove-fase-0-batch-2026-11-22.md bagian 8 (Fase 0).
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 6 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live Fase 2 batch 11 (4 gerakan terverifikasi — rotator hero, accordion Capabilities, tab Solutions, sticky header; 6 belum teramati; identitas produk AI terkonfirmasi, bukan studio desain).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/one-page-love/30-traceline-67/Traceline 67/) terhadap dokumen
# spesifikasi Fase 2 (replika-f13-spesifikasi.md) dan kedua berkas sumber (prompt.md Tole +
# Fase 0), termasuk parse HTML dan pengecekan string verbatim otomatis (rendered-text).
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 14).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: Traceline 67/index.html (homepage), Traceline 67/blog.html, Traceline 67/announcing-traceline-67.html
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada — H1 "Precise graphics. On prompt.",
  subhead lengkap, ketiga prompt contoh ("A weather card…", "A vintage poster…", "A vintage infographic…"),
  "Precise. Editable. Yours." + ketiga judul kemampuan beserta awal kalimatnya, baris footer
  "Traceline 67 is coming soon. Join the waitlist to be the first to try it.", "Join waitlist", "Contact us",
  "Cookie settings", "Imprint", H1 Blog + subhead + ringkasan "Announcing Traceline 67" ($5M), H1 artikel +
  "#announcements" + kedua kalimat paragraf pertama ("Today, Traceline 67 is coming out of stealth." /
  "We've raised $5 million to build AI models for precise graphics generation.").
- Cek negatif lolos: "Request early access" 0×, "Founded by Gregory" 0×, "Halden" 0×, "How it works" 0×
  (build mengikuti Fase 0, bukan generation prompt format lama Tole).
- Yang paling merusak kemiripan: banyak isi tidak tercatat di kedua sumber (teks lengkap prompt hero,
  kelanjutan ketiga item kemampuan, isi section kontak, isi lanjutan artikel, URL footer, logo persis,
  perilaku header saat scroll), sehingga bagian itu hanya penanda — dan catatan Tole sendiri
  LIVE NOT VERIFIED (fetch 429), sehingga semua klaim yang hanya berasal dari Tole/galeri/berita
  tidak bisa dikonfirmasi live.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero — demo | Grafik contoh asli (weather card dengan peta, vintage poster, vintage infographic — gambar berhak cipta) | Stand-in SVG/CSS yang digambar ulang (peta mini abstrak, poster, infografik) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — gambar berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai tangkapan layar observasi berlisensi | High |
| 2 | Homepage | Hero — prompt contoh | Teks lengkap ketiga prompt contoh | Hanya awalnya yang tercatat ("A weather card…", "A vintage poster…", "A vintage infographic…") — ditampilkan apa adanya dengan "…" | Observasi ulang hero dan salin teks lengkap ketiga prompt verbatim, lalu ganti | High |
| 3 | Homepage | Kemampuan | Teks lengkap ketiga item ("Editable by design", "Made for real work", "Precise, not approximate") | Hanya judul + awal kalimat (terpotong dengan "…" seperti di sumber) | Observasi ulang dan salin kelanjutan tiap kalimat verbatim, lalu lengkapi | High |
| 4 | Homepage | Contact / waitlist (#contact) | Section kontak live (isi selain form tidak tercatat) + form waitlist (field/placeholder/pesan tidak tercatat) | Form email + tombol "Join waitlist" + penanda "[Contact details not recorded…]" | Observasi ulang section kontak: salin isi, field, placeholder, dan perilaku form verbatim; ganti penanda | High |
| 5 | Homepage | Hero — prompt berputar | Prompt berganti (interval/efek transisi tidak tercatat) | Berganti tiap 4,5 detik dengan fade + dot navigasi (dot adalah tambahan UI kecil — lihat item 12) | Amati interval dan efek transisi live; samakan bila berbeda | Medium |
| 6 | Artikel | /blog/announcing-traceline-67 | Isi artikel lengkap | Hanya paragraf pertama (2 kalimat) + penanda "[The rest of this article was not recorded…]" | Observasi ulang artikel dan salin seluruh isinya verbatim, lalu ganti penanda | High |
| 7 | Semua halaman | Footer | Tautan footer live (URL tidak tercatat) | Careers/Privacy/Terms/Imprint/Cookie settings/sosial memakai href="#" (Contact → /#contact) | Observasi ulang footer dan catat URL tiap tautan; samakan href; bangun halaman legal bila diperlukan | Medium |
| 8 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#ffffff, #111111, #ffd500, dst.) adalah PERKIRAAN VISUAL; font memakai stack sans sistem generik (tidak ada nama font yang dipublikasikan) | Tidak ada perbaikan tanpa sumber tepercaya — jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 9 | Homepage | Urutan section | Urutan section live | Urutan sintesis (hero → kemampuan → kontak → footer); posisi relatif panel demo vs kemampuan dan penempatan form tidak terverifikasi penuh | Verifikasi urutan section live; pindahkan bila berbeda | Medium |
| 10 | Semua halaman | Header | Logo Traceline 67 persis + perilaku saat scroll | Logo berupa teks "Traceline 67"; header statis (perilaku scroll tidak tercatat, tidak diasumsikan fixed) | Observasi ulang bentuk logo dan perilaku header saat scroll; samakan | Low |
| 11 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (kolom menumpuk ≤760 px) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 12 | Homepage | Hero — prompt berputar | Tidak tercatat adanya dot navigasi | Tiga dot kecil di bawah teks prompt (untuk memilih contoh) — tambahan UI kecil yang tidak terverifikasi live | Amati apakah ada kontrol pemilihan contoh di live site; bila tidak ada, hapus dot dan biarkan rotasi otomatis saja | Low |
| 13 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 14 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Penyimpangan sadar dari generation prompt Tole (BUKAN bug — jangan "diperbaiki")
- Generation prompt format lama Tole memerintahkan situs SATU HALAMAN. Fase 0 (live) menyatakan multi-page (homepage + Blog + artikel). Replika mengikuti Fase 0: tiga halaman.
- Generation prompt Tole memerintahkan tombol "Request early access" + satu field email. Live site memakai "Join waitlist". Replika memakai "Join waitlist" (0× "Request early access" — terverifikasi).
- Generation prompt Tole memerintahkan footer credit "Traceline 67 — Halden. Founded by Jonas Brell and Ivo Sanderling." Baris itu tidak teramati di Fase 0; pendiri/Halden/pendanaan hanya berasal dari liputan berita. Replika TIDAK membangun credit itu (0× "Halden", 0× "Founded by Gregory" — terverifikasi).
- Generation prompt Tole memerintahkan section "How it works" tiga langkah dengan copy dari berita, plus animasi grid menggambar diri dan demo beranimasi prompt→output saat scroll. Itu rekonstruksi konsep, bukan copy live. Replika TIDAK membangun section itu (0× "How it works" — terverifikasi); materi berita hanya dicatat di spesifikasi, bukan sebagai copy halaman.
- Aturan Moy menang atas generation prompt Tole: tiru situs live apa adanya, jangan tambah/ubah.

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: logo Traceline 67, "Blog" (01), "Contact us" (02, anchor /#contact), "Join waitlist".
- Hero: H1 verbatim, subhead lengkap verbatim, 3 prompt contoh berputar (hanya itu, tanpa contoh karangan).
- Kemampuan: "Precise. Editable. Yours." + ketiga judul dan awal kalimat verbatim (terpotong seperti di sumber, tidak dilengkapi karangan).
- Footer: baris "Traceline 67 is coming soon. Join the waitlist to be the first to try it." + satu baris tautan (Contact, Careers, Privacy, Terms, Imprint, Cookie settings, X / LinkedIn / Instagram) tanpa kolom.
- Blog: H1 "Blog", subhead verbatim, satu artikel "Announcing Traceline 67" dengan ringkasan $5M verbatim.
- Artikel: H1 "Announcing Traceline 67", #announcements, paragraf pertama 2 kalimat verbatim; "$5M" (ringkasan Blog) vs "$5 million" (isi artikel) dipertahankan berbeda sesuai sumbernya.
- Tema terang; Inggris saja; tanpa toggle gelap/terang; tanpa login/paywall.
- Yang TIDAK ADA tetap tidak ada: tidak ada testimonial/quote, video, audio, peta (sebagai komponen), 3D, pricing, popup, modal, banner cookie, newsletter, kolom pencarian, keranjang, checkout.
- Form waitlist tidak mengirim apa pun (submit dicegah di JS) — sesuai observasi (tidak dikirim).

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 9, 10, 11, 13 (teks lengkap prompt hero, kelanjutan kemampuan, isi kontak + form, interval rotasi, isi lanjutan artikel, URL footer, urutan section, logo + perilaku header, layout tablet/mobile, loader).
17. Konfirmasi live atas klaim berita/galeri yang belum terverifikasi (pendiri, pendanaan $5M pre-seed, Ledgerline Ventures / Ninefold Capital, keluar dari stealth Sep 2026, kategori use-case demo) — perlu fetch live yang berhasil (fetch Tole kena 429).

## Batasan yang jujur
- Catatan Fase 1 Tole adalah LIVE NOT VERIFIED (fetch ditolak 429) — seluruh klaim yang hanya berasal dari Tole/galeri/berita diperlakukan sebagai tidak terverifikasi live.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in SVG/CSS dan mencatatnya sebagai perbedaan (item 1).
- Hex adalah perkiraan visual dan nama font tidak dipublikasikan — dicatat sebagai perbedaan (item 8), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
- Isi di balik login/paywall: tidak ada (tanpa login/paywall).
