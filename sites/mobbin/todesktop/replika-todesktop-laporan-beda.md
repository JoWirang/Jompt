# LAPORAN PERBEDAAN — Replika vs Situs Asli: SyncHarbor 35 (syncharbor35.example)
# URL situs asli: https://syncharbor35.example
# URL Mobbin (capture yang diamati): https://syncharbor35.example
# JENIS SITUS: Halaman section — Hero Section saja (BUKAN satu layar aplikasi penuh,
# BUKAN homepage penuh)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:24 WIB |
# Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL dari capture Mobbin (SyncHarbor 35 tidak
# memublikasikan hex atau nama font; tidak ada analisis pihak ketiga yang dikutip).
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 9 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/mobbin/20-syncharbor35/SyncHarbor 35/index.html) terhadap
# dokumen spesifikasi Fase 2 (replika-syncharbor35-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + mobbin-fase-0-batch2-2026-11-22.md, layar no. 10), termasuk parse HTML
# dan pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu
# sisa pekerjaan yang tercatat di bawah (item 13). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: SyncHarbor 35/index.html (satu hero section, 9 KB, self-contained, inline CSS, tanpa JS)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di index.html
  (badge "⚡ END-TO-END VOLTFRAME", headline "Release, Secure and Scale your Voltframe … App",
  subheading "Effortless deployment, robust security and seamless auto-updates.",
  "Start free trial ›", "Read docs", ketiga kolom fitur lengkap verbatim,
  "Terminal", "Thu 9 May 15:09", "alex@syncharbor35…", "…tframe-app", nav "Products / Docs /
  Changelog / Blog / Log in", "for Voltframe").
- Cek negatif lolos: tidak ada konten homepage di luar hero ("Wall of love", "Voltframe ops
  stack", pricing, FAQ, cross-sell — 0×), tidak ada chrome Mobbin ("Explore similar",
  "See similar", "Save", "Copy", "Slideway", "Railyard", "Nimbus" — 0×), "Upload your app"
  muncul tepat 1× dan hanya sebagai judul kolom fitur (bukan tombol hero).
  Satu positif palsu di cek negatif: kata "Scale" terdeteksi — itu dari headline
  "Release, Secure and Scale your Voltframe App", bukan dari tier pricing "Scale".
- Yang paling merusak kemiripan: gerakan/animasi hero tidak bisa dideskripsikan (video Mobbin
  tidak terputar), teks perintah terminal sebagian besar tidak terbaca, dan ada LIMA konflik
  Tole-vs-Fase 0 yang semuanya diputuskan mengikuti Fase 0 (capture visual).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Hero | Terminal | Perintah terminal lengkap di jendela Terminal macOS | Hanya fragmen terbaca ("alex@syncharbor35…", "…tframe-app") + penanda "[sisa perintah terminal tidak terbaca…]"; bawah jendela terpotong | Observasi ulang dengan capture yang tidak terpotong (tanpa pil "See similar" menutupi) dan salin perintah terminal verbatim, lalu ganti penanda | High |
| 2 | Hero | Keseluruhan — animasi | Hero punya motion/glass treatment (tag Mobbin: Motion, Glass) — gerakan tidak teramati | Frame diam, tanpa animasi | Putar video Mobbin / amati live site dan deskripsikan gerakan, timing, dan efek glass; bangun animasinya bila terverifikasi | High |
| 3 | Hero | Headline | Headline live (fetch Tole mengembalikan varian ber-spasi DAN tanpa spasi "VoltframeApp") | Varian ber-spasi dengan ikon Voltframe, satu h1 (mengikuti Fase 0) | KONFLIK SUMBER: amati ulang live — apakah varian tanpa spasi adalah animasi sementara atau teks nyata; bila animasi, pastikan replika berakhir di teks akhir yang benar | High |
| 4 | Hero | Tombol | Tombol live (Fase 0: "Start free trial ›" + "Read docs"; Tole: "Upload your app") | "Start free trial ›" (biru) + "Read docs" (abu gelap) — mengikuti Fase 0 | KONFLIK SUMBER: amati ulang live dan tentukan apakah hero berubah antara fetch Tole dan capture Fase 0, atau salah satu sumber menangkap varian lain | High |
| 5 | Hero | Badge | Badge live (Fase 0: "⚡ END-TO-END VOLTFRAME"; Tole: eyebrow "End-to-end Voltframe") | "⚡ END-TO-END VOLTFRAME" (kapital semua, dengan "⚡") — mengikuti Fase 0 | KONFLIK SUMBER: verifikasi kapitalisasi dan ikon petir di live site | Medium |
| 6 | Hero | Kolom fitur | "Prepare to supercharge your Voltframe app." (Fase 0: deskripsi kolom "Upload your app"; Tole: supporting line hero) | Sebagai deskripsi kolom fitur pertama — mengikuti Fase 0 | KONFLIK PENEMPATAN: verifikasi posisi baris ini di live site | Medium |
| 7 | Hero | Headline — ikon Voltframe | Logo Voltframe biru asli di dalam headline | Stand-in SVG (tiga elips + titik tengah, biru #47848f perkiraan visual) yang dibangun ulang | Tidak ada perbaikan tanpa aset logo asli berlisensi — logo berhak cipta tidak bisa disalin mentah; stand-in ini batasnya | Medium |
| 8 | Hero | Header — logo | Logo SyncHarbor 35 asli + "for Voltframe" | Huruf "T" putih di kotak biru + teks "SyncHarbor 35 for Voltframe" (stand-in) | Pakai logo asli berlisensi bila tersedia; sementara stand-in ini batasnya | Medium |
| 9 | Hero | Nav & tombol — tautan | Item nav dan tombol mengarah ke halaman terkait (URL tidak tercatat) | Semua tautan memakai href "#" dengan komentar penjelas | Amati URL tujuan tiap tautan di live site dan isi href yang benar | Medium |
| 10 | Hero | Nav — dropdown Products | Menu dropdown "Products" (isi tidak tercatat) | Label "Products" + indikator dropdown saja, tanpa isi menu | Amati isi dropdown di live site dan bangun isinya verbatim | Medium |
| 11 | Semua | Warna & tipografi | Palet dan font situs asli | Semua hex adalah PERKIRAAN VISUAL dari capture Mobbin; nama font tidak tercatat (geometric sans sistem sebagai pendekatan) | Tidak ada perbaikan tanpa sumber tepercaya — SyncHarbor 35 tidak memublikasikan hex/font; jangan klaim nilai perkiraan sebagai nilai stylesheet | Medium |
| 12 | Semua | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: nav disembunyikan, kolom fitur ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Badge pill "⚡ END-TO-END VOLTFRAME" (kapital semua, dengan "⚡").
- Headline verbatim "Release, Secure and Scale your Voltframe [ikon] App" — satu h1, tanpa duplikasi.
- Subheading verbatim "Effortless deployment, robust security and seamless auto-updates."
- Dua tombol hero "Start free trial ›" (biru) dan "Read docs" (abu gelap).
- Tiga kolom fitur lengkap verbatim, termasuk "Bulletproof your App" (kapital A pada "App" dipertahankan).
- Jendela Terminal: title bar "Terminal", "Thu 9 May 15:09", fragmen "alex@syncharbor35…" dan "…tframe-app", di atas panel biru pucat.
- Nav hero: logo + "for Voltframe", "Products" (dropdown), "Docs", "Changelog", "Blog", pill "Log in".
- Dark mode; latar near-black dengan glow ungu/biru gelap di bawah dan garis diagonal samar.
- Yang TIDAK ADA tetap tidak ada: tidak ada section homepage di luar hero, tidak ada chrome Mobbin, tidak ada form/popup/banner cookie/newsletter, tidak ada pemutar video/audio, tidak ada footer.
- Penyimpangan SADAR dari generation prompt Tole (format lama): prompt Tole memerintahkan membangun SELURUH homepage (wall of love, ops stack, pricing 4 tier, FAQ accordion, cross-sell dengan produk dinamai) plus "memperbaiki" h1 duplikat dan menganimasikan checklist. Aturan Moy + tugas ini menetapkan target HANYA Hero Section — replika mengikuti target itu, bukan generation prompt Tole. Bukan bug; jangan "diperbaiki" dengan menambah section.
- "Upload your app" TIDAK dibuat sebagai tombol hero (sesuai capture Fase 0) — frasa itu hanya judul kolom fitur.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1–6, 9, 10, 12 (perintah terminal, animasi/motion, konflik headline/tombol/badge/penempatan, URL tautan, isi dropdown Products, layout tablet/mobile).

## Batasan yang jujur
- Video Mobbin tidak terputar ("Unable to play media." / 0:00, lalu frame diam) — gerakan/animasi hero tidak bisa dideskripsikan dan tidak dibangun; replika adalah frame diam (item 2).
- Teks perintah terminal sebagian besar tidak terbaca dan bawah jendela terpotong — hanya fragmen yang ditampilkan, sisanya penanda (item 1).
- Teks yang tertutup pil mengambang "See similar" Mobbin di tengah-bawah capture ditandai tidak terlihat — tidak dikarang.
- Foto/gambar berhak cipta (logo Voltframe, logo SyncHarbor 35) tidak disalin mentah — replika memakai stand-in SVG dan mencatatnya sebagai perbedaan (item 7, 8).
- Hex dan nama font adalah perkiraan visual dari capture Mobbin — bukan nilai dari SyncHarbor 35 atau stylesheet, dan dicatat sebagai perbedaan (item 11), bukan diklaim terverifikasi.
- Perilaku tablet/mobile yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Isi di balik login ("Log in"): tidak teramati, tidak dibangun; hanya tombolnya yang direplikasi.
- Homepage live di luar hero (wall of love, ops stack, pricing, FAQ, cross-sell) TIDAK dibangun pada pass ini karena di luar target Hero Section — bukan karena tidak ada di situs asli.
