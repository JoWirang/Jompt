# LAPORAN PERBEDAAN — Replika vs Situs Asli: Vespera 940 (vespera940.example)
# URL: https://vespera940.example (redirect dari vespera940.example)
# JENIS SITUS: Company profile / landing page (ekstensi Chrome, SaaS email pengingat berbayar)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:27 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan untuk situs ini — tidak ada
# hex atau nama font yang diklaim di laporan ini. Entri galeri One Page Love TIDAK
# TERVERIFIKASI (fetch halaman detail galeri mengembalikan konten Carrd Templates
# yang tidak terkait).
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 6 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live Fase 2 batch 11 (4 gerakan Terverifikasi, 4 BELUM TERAMATI, 4 klaim lama TIDAK terverifikasi; identitas Chrome extension terkonfirmasi — bukan aplikasi kalender; headline live memakai copy Tole, bukan H1 Fase 0 — build perlu diperbaiki, lihat §12 spesifikasi).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/one-page-love/25-eventually/Vespera 940/) terhadap
# dokumen spesifikasi Fase 2 (replika-eventually-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + onepagelove-fase-0-batch-2026-11-22.md), termasuk parse HTML dan
# pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), privacy.html (/privacy), terms.html (/terms)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada —
  H1 "Your bookmarks, finally revisited.", subhead lengkap, kedua tombol install,
  keempat judul kartu fitur + isi kartu 1 lengkap, "Remind me Tomorrow", footer
  (Chrome Web Store · Contact · Privacy policy · Terms of service, "©2026 Vespera 940",
  "Crafted for people with overflowing bookmark folders"), H1 + tanggal + paragraf
  pertama Privacy dan Terms.
- Cek negatif lolos: teks Tole-only TIDAK muncul di build (0× "Bet you have hundreds
  of saved tweets", "5 bookmarks worth revisiting", "dusty pile", "Download Chrome
  Extension", "Download the extension", "$4.08", "balloon") — build mengikuti Fase 0.
- Yang paling merusak kemiripan: kedua sumber observasi BERTENTANGAN pada hero, struktur
  homepage, imagery, dan harga — dan sebagian besar isi halaman (teks kartu fitur 2–4,
  isi kartu simulasi bookmark, isi screenshot email, isi legal selain paragraf pertama)
  tidak tercatat di sumber mana pun, sehingga bagian itu hanya penanda/stand-in.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | H1 + subhead + tombol — KONFLIK SUMBER: Fase 0 mencatat "Your bookmarks, finally revisited." / "Vespera 940 backs up your X bookmarks and brings them back when you'll actually read them." / "Install Vespera 940 (free)" + "Install the Chrome extension"; Tole mencatat "Vespera 940 | Revisit your saved tweets" / "Bet you have hundreds of saved tweets…" / "Download Chrome Extension" | Mengikuti Fase 0 | Observasi ulang live dan tentukan copy hero mana yang benar saat ini; bila situs berubah, catat tanggal perubahannya | Critical |
| 2 | Homepage | Struktur | KONFLIK SUMBER: Fase 0 mencatat 4 kartu fitur + visual simulasi; Tole mencatat baris "5 bookmarks worth revisiting" + penjelasan panjang + CTA kedua, dan mengklaim "no feature grid" | Mengikuti Fase 0 (4 kartu fitur + visual simulasi); teks Tole-only tidak dibangun | Observasi ulang live, scroll atas–bawah, dan tentukan struktur mana yang benar; samakan urutan section | Critical |
| 3 | Homepage | Visual simulasi | KONFLIK SUMBER: Fase 0 mencatat kartu UI simulasi bookmark-X kecil (tombol "Remind me Tomorrow") + gambar screenshot email; Tole mencatat foto-foto kecil balon (bbaalloonn.jpg + tiga varian) + gambar "save", dan mengklaim "no screenshot, no sample email" | Kartu simulasi + stand-in screenshot email; foto balon TIDAK dibangun | Observasi ulang live dan tentukan imagery mana yang benar; bila foto balon ada, bangun ilustrasinya; bila screenshot email ada, salin isi email yang terlihat | High |
| 4 | Homepage | Kartu fitur 2–4 | Isi lengkap kartu "Sync that just works", "Never forget a link again", "Stay private" | Hanya kalimat pertama yang terpotong seperti tercatat + penanda "[text truncated as recorded]" | Observasi ulang homepage dan salin isi lengkap ketiga kartu verbatim, lalu ganti penanda | High |
| 5 | Homepage | Visual simulasi | Isi di dalam kartu simulasi bookmark-X (teks postingan, pengirim, tanggal) dan di dalam screenshot email | Stand-in generik dengan penanda "[…not recorded…]" | Observasi ulang dan salin isi yang terlihat di kartu simulasi dan screenshot email verbatim | High |
| 6 | Privacy, Terms | Isi legal | Isi lengkap kedua halaman legal | Hanya H1 + "Last updated: August 7, 2026" + paragraf pertama verbatim; selebihnya penanda | Observasi ulang /privacy dan /terms dan salin isi lengkapnya verbatim, lalu ganti penanda | High |
| 7 | Terms | Harga | Harga dinyatakan di Terms: $7/month atau $49/year (Stripe) — KONFLIK: metadata fetch Tole mencatat "$4.08 to $7" tanpa penjelasan di copy halaman | Harga dicatat sebagai fakta di Terms dengan penanda bahwa redaksi persis klausulnya tidak tercatat | Observasi ulang /terms dan salin klausul harga verbatim; tentukan apakah "$4.08 to $7" masih berlaku | High |
| 8 | Homepage | Hero — CTA | TIDAK ADA tombol "Download Chrome Extension" / "Download the extension" menurut Fase 0 (tombolnya "Install Vespera 940 (free)" + "Install the Chrome extension") | Tombol Fase 0 — SAMA dengan Fase 0 | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole memakai copy hero dan tombol versi fetch-nya. Aturan Moy: build mengikuti observasi live terbaru (Fase 0). Bukan bug; jangan "diperbaiki" dengan mengganti ke copy Tole tanpa observasi ulang | — |
| 9 | Homepage | Animasi | Perilaku animasi live tidak tercatat di Fase 0; Tole mencatat kalimat hero yang teranimasi (fragmen "5 bookmarks worth revisiting", kata "now" yang menggantung) | Teks keadaan akhir saja, tanpa animasi kata-per-kata, tanpa balon melayang, tanpa fade-in scroll | Amati animasi live (reload 2×, dari frame pertama); bila ada animasi kata-per-kata, replikasi dengan keadaan akhir yang bisa dibaca | Medium |
| 10 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Latar putih + teks near-black sebagai PERKIRAAN VISUAL; font = system sans stack (tidak ada nama font yang diklaim); berat headline semibold sebagai pendekatan | Tidak ada perbaikan tanpa sumber tepercaya — tidak ada hex/font yang dipublikasikan; jangan klaim nilai perkiraan sebagai nilai stylesheet | Medium |
| 11 | Semua halaman | Layout | Lebar container, padding, jarak section, radius sudut live | Container 680px terpusat, kartu radius 12px — pendekatan, bukan hasil observasi | Amati metrik layout live dan samakan | Medium |
| 12 | Semua halaman | Tautan keluar | URL persis listing Chrome Web Store; tujuan persis tautan footer "Contact"; lokasi persis "Sign-in with X" | Tautan install memakai href="#" (URL tidak tercatat, tidak dikarang); "Contact" diarahkan ke mailto:hello@vespera940.example (pendekatan, dicatat di spesifikasi); "Sign-in with X" tidak dibangun (lokasi tidak tercatat) | Observasi ulang dan catat URL listing Chrome Web Store, tujuan "Contact", dan lokasi "Sign-in with X"; ganti href="#" dengan URL asli | Medium |
| 13 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query 560px: kartu ditumpuk, H1 mengecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 14 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Tanpa nav atas (terkonfirmasi kedua sumber).
- Hero: H1 "Your bookmarks, finally revisited." + subhead verbatim + dua tombol install (versi Fase 0).
- Kartu fitur: keempat judul verbatim; isi kartu 1 lengkap verbatim ("Save posts from X in one click. Every day, get a few back in your inbox. No algorithms, no feeds, no doomscrolling.").
- Visual simulasi: kartu bookmark-X dengan tombol "Remind me Tomorrow" + screenshot email (sebagai stand-in).
- Footer satu baris inline: Chrome Web Store · Contact · Privacy policy · Terms of service, "©2026 Vespera 940", "Crafted for people with overflowing bookmark folders".
- Privacy: H1 "Privacy Policy", "Last updated: August 7, 2026", paragraf pertama verbatim.
- Terms: H1 "Terms of Service", "Last updated: August 7, 2026", paragraf pertama verbatim.
- Operator: Becomes Tech, LLC, 1111b South Governors Avenue, Dover, DE 19904, United States; hello@vespera940.example.
- Tema terang; tidak ada toggle gelap/terang; Inggris saja; tidak ada testimonial/quote di homepage; tidak ada video/audio/peta/3D.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, halaman login, tabel harga di homepage.
- Perbaikan audit format lama Tole (tambah mockup sample-email statis, tambah baris harga di dekat tombol download, animasi kata-per-kata + balon melayang + fade-in) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 1–7, 9, 11, 12, 13 (copy hero, struktur homepage, imagery, isi kartu fitur, isi visual simulasi, isi legal, klausul harga, animasi, metrik layout, URL tautan keluar, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login ("Sign-in with X"): isi tidak teramati, tidak dibangun; hanya dicatat sebagai gerbang akun.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in yang dibangun ulang dari teks terekam dan mencatatnya sebagai perbedaan (item 3, 5).
- Tidak ada hex atau nama font yang dipublikasikan untuk situs ini — warna di replika adalah perkiraan visual dan font adalah system stack, dicatat sebagai perbedaan (item 10), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 13), bukan ditebak.
- Entri galeri One Page Love tidak terverifikasi (fetch mengembalikan konten Carrd Templates yang tidak terkait) — tanggal galeri, kategori, typeface, dan style tetap tidak terverifikasi.
