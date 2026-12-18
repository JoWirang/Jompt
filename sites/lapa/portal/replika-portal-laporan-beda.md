# LAPORAN PERBEDAAN — Replika vs Situs Asli: Tessa Mercer Group (tessamercergroup.example)
# URL: https://tessamercergroup.example (REDIRECT ke https://tessamercergroup.example)
# JENIS SITUS: Portofolio — personal portfolio creative producer (Anton Rozenblum)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:26 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai stylesheet. Tidak ada hex atau
# nama font yang dipublikasikan atau dilaporkan pihak ketiga untuk situs ini.
# Spesifikasi ini mengikuti LIVE SITE SAAT INI (22 Nov 2026), BUKAN situs agensi era galeri
# Lapa Ninja (Maret 2025).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/lapa-ninja/16-portal/Tessa Mercer Group/index.html) terhadap
# dokumen spesifikasi Fase 2 (replika-portal-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + lapa-fase-0-batch2-2026-11-22.md §6), termasuk parse HTML dan
# pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live batch 34 (9 gerakan terverifikasi, 6 belum teramati); preloader "[ ] 90%", header pinned, reveal section, blur nama hero, hover service kuning + panah, dan panah carousel "→" (01/10 → 02/10) terverifikasi; tessamercergroup.example tetap redirect ke tessamercergroup.example tanpa branding Tessa Mercer Group.

## Ringkasan
- File replika: Tessa Mercer Group/index.html (satu halaman, 13,8 KB, self-contained, inline CSS+JS)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di
  index.html (H1 "ANTON ROZENBLUM", subhead lengkap, paragraf About EN, kelima item
  Services, ke-10 nama Work, "80+ CLIENTS", "TELEGRAM @tessamercergroup",
  "hello@tessamercergroup.example", "PLAY SHOWREEL", "START A PROJECT", footer
  "© Anton Rozenblum, 2026 · creative producer").
- Cek negatif lolos: kalimat galeri era agensi "We're Tessa Mercer Group, a CG agency…" muncul 0×
  di build (replika mengikuti live site, bukan situs agensi lama).
- Yang paling merusak kemiripan: celah bahasa — wording EN untuk isi Why work direct,
  pengantar Services, paragraf About 2–3, dan keenam langkah Project Roadmap TIDAK
  tercatat di Fase 0, sehingga bagian itu di build memakai teks Rusia verbatim dari
  Tole di bawah judul section EN; plus video (showreel + proyek) dan foto portrait
  hanya stand-in, dan header/nav tidak tercatat rinci.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Why work direct, About (paragraf 2–3), Services (pengantar), Project Roadmap | Dalam mode EN, section-section ini berbahasa Inggris | Isi ditampilkan dalam bahasa Rusia verbatim dari fetch Tole (judul section tetap EN) — campuran bahasa | Observasi ulang versi EN live (tessamercergroup.example) dan salin wording EN verbatim untuk isi Why, pengantar Services, paragraf About 2–3, dan keenam langkah Roadmap; ganti teks Rusia itu | High |
| 2 | Homepage | Hero, Work | Video showreel asli + video tiap proyek (memutar) | "PLAY SHOWREEL" statis + penanda; tiap kartu Work memakai stand-in gradien; tidak ada video yang memutar | Verifikasi perilaku klik "PLAY SHOWREEL" dan pemutaran video proyek di live site; bila ada sumber video berlisensi, pakai; bila tidak, tetap stand-in dan catat | High |
| 3 | Homepage | Hero | Blok foto portrait Anton (isi/framing tidak tercatat rinci) | Stand-in gradien dengan label "Portrait photo — stand-in" | Amati foto portrait (framing, pose, latar) dan ganti stand-in dengan deskripsi/placeholder yang lebih dekat; foto berhak cipta tidak bisa disalin mentah | High |
| 4 | Homepage | Work | Carousel 10 proyek; counter "01 / 09" menurut Tole vs 10 proyek menurut Fase 0 | 10 kartu + counter "01 / 10" (mengikuti Fase 0); scroll horizontal native, counter diperbarui saat scroll | KONFLIK SUMBER: observasi ulang live — hitung jumlah karya dan baca counter persisnya; samakan bila berbeda | High |
| 5 | Homepage | Header | Header live (komposisi, label nav, perilaku scroll tidak tercatat) | Header pendekatan: brand "ANTON ROZENBLUM", nav About/Services/Work/Clients/Contacts (dari nama section), toggle "RU / EN" (EN aktif, statis), "START A PROJECT" | Observasi ulang header: label nav persis, posisi elemen, perilaku saat scroll; samakan | Medium |
| 6 | Homepage | Work | Kontrol carousel persis (panah? drag? dot? autoplay?) | Scroll horizontal native tanpa tombol kontrol tambahan | Amati kontrol carousel di live site; bangun perilakunya bila terverifikasi; jangan tambah tombol yang tidak ada | Medium |
| 7 | Homepage | Clients | Logo/nama klien individual (tidak ada di text layer Tole, tidak tercatat Fase 0) | Hanya "80+ CLIENTS" + 6 ubin stand-in tanpa nama | Observasi ulang section Clients dan catat nama/logo klien yang tampil; ganti ubin kosong bila terverifikasi | Medium |
| 8 | Homepage | Semua | Palet dan font situs asli | Hex (#0b0b0b, #f2f2f2, #ffd400, dst.) adalah PERKIRAAN VISUAL; font adalah tumpukan sans-serif sistem generik (pilihan rekonstruksi, bukan nama terpublikasi) | Tidak ada perbaikan tanpa sumber tepercaya — jangan klaim sebagai nilai stylesheet; bila hex/font teridentifikasi, ganti | Medium |
| 9 | Homepage | Services | Item layanan (versi EN Fase 0 + panah "→" versi RU Tole) | 5 baris dengan panah "→" | Verifikasi apakah versi EN juga memakai panah "→" di tiap baris; hapus panah bila ternyata tidak ada di versi EN | Low |
| 10 | Homepage | Semua | Aksen kuning — elemen mana saja yang memakainya | Aksen kuning dipakai pada panah Services, nomor Roadmap, dan hover | Observasi ulang pemakaian aksen kuning di live site; samakan penempatannya | Low |
| 11 | Homepage | Hero | Perilaku klik "PLAY SHOWREEL" (tidak terverifikasi — video tidak terputar di Fase 0) | Tombol statis tanpa aksi | Amati perilaku klik di live site (modal? halaman video? inline play?); bangun bila terverifikasi | Medium |
| 12 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (nav disembunyikan, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 14 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |
| 15 | Homepage | — | Situs agensi CG era galeri Lapa Ninja (Maret 2025) | TIDAK DIBANGUN — replika mengikuti live site personal produser saat ini | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole membangun ulang situs agensi era galeri (hero showreel agensi, grid Selected Work generik, tiga service VFX/animation/motion design, copy rekonstruksi). Aturan Moy melarang membangun dari galeri ketika live site sudah berubah — replika mengikuti situs live, bukan rekomendasi audit lama. Bukan bug; jangan "diperbaiki" dengan membangun situs agensi | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Arsitektur: SATU halaman (redirect tessamercergroup.example → tessamercergroup.example dicatat; URL kanonis replika tetap tessamercergroup.example sesuai penugasan).
- Hero: H1 "ANTON ROZENBLUM" + subhead EN lengkap verbatim + tombol "PLAY SHOWREEL".
- About: paragraf 1 EN verbatim; paragraf 2–3 Rusia verbatim dari Tole (bukan terjemahan karangan).
- Services: kelima item EN verbatim, urutan sama, dengan panah "→" per observasi Tole.
- Why work direct: judul + isi Rusia verbatim dari Tole (wording EN belum tercatat — item 1).
- Work: ke-10 nama proyek verbatim (Showreel, VTB Privilege, Levi's, Perekrestok Select, [M] Kitchen, Magnit Delivery, Post Script, Sber Prime, Liga Stavok, Sber Skazka).
- Clients: "80+ CLIENTS".
- Project Roadmap: 6 langkah bernomor [01]–[06] dengan judul + deskripsi Rusia verbatim dari Tole.
- Contacts: "TELEGRAM @tessamercergroup", "EMAIL hello@tessamercergroup.example"; "START A PROJECT" meng-scroll ke Contacts (href="#contacts", terverifikasi).
- Footer: satu baris "© Anton Rozenblum, 2026 · creative producer" + kontak.
- Tema gelap (near-black, tipe putih, aksen kuning); toggle bahasa RU / EN dengan EN aktif (label statis, tanpa konten RU karangan); tanpa toggle gelap/terang; tanpa login/paywall.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, testimoni, kolom footer, atau halaman anak.
- Kalimat galeri era agensi TIDAK muncul di build (cek negatif lolos).

## Sisa pekerjaan verifikasi
16. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
17. Observasi ulang versi EN untuk menutup item 1, 4, 5, 6, 7, 9, 10, 11 (wording EN Why/Services/About/Roadmap, jumlah Work + counter, header, kontrol carousel, nama klien, panah Services, aksen kuning, perilaku PLAY SHOWREEL), plus item 12–13 (layout tablet/mobile, loader).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada — situs ini tanpa login/paywall.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/video berhak cipta tidak disalin mentah — replika memakai stand-in gradien/SVG, dicatat sebagai perbedaan (item 2, 3).
- Hex adalah perkiraan visual; tidak ada nama font yang dipublikasikan dan tidak ada nilai third-party reported untuk situs ini (item 8).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- KONFLIK BAHASA dan KONFLIK JUMLAH WORK (Tole vs Fase 0) dicatat di spesifikasi §12 dan di sini (item 1, 4); build mengikuti Fase 0 untuk struktur/jumlah dan memakai teks Rusia verbatim Tole hanya di mana wording EN tidak tercatat.
