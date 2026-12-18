# LAPORAN PERBEDAAN — Replika vs Situs Asli: Threadline Studio Designer (capture ScreenShelf)
# URL live: https://threadlinestudio.example
# ScreenShelf: https://threadlinestudio.example
# JENIS SITUS: SaaS / web app — editor visual website builder (Threadline Studio Designer),
# SATU LAYAR capture desktop (bukan homepage marketing threadlinestudio.example — lihat item 1)
# Tanggal observasi: Fase 1 (Scout): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:23 WIB |
# Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL dari capture Fase 0, bukan nilai dari
# stylesheet Threadline Studio. Tidak ada hex/nama font yang dipublikasikan Threadline Studio.
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 11 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-scout/screenshelf/03-threadline-studio/Threadline Studio/index.html) terhadap
# dokumen spesifikasi Fase 2 (replika-threadline-studio-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Scout + screenshelf-fase-0-batch1-2026-11-22.md, section 3), termasuk parse HTML
# dan pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass
# ini — itu sisa pekerjaan yang tercatat di bawah (item 13). Semua perbedaan di bawah
# ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: Threadline Studio/index.html (satu layar, 13 KB, self-contained, desktop 1440×900)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): 77/77 string kunci terkonfirmasi ada di
  index.html — seluruh top bar ("English", "Home", "1064 PX", "Designing", "Share",
  "Publish"), seluruh daftar Video Tutorials dengan durasi ("Intro to HTML & CSS (3:38)"
  sampai "Position (16:51)", "Responsive Design"), kanvas portfolio ("VERSUS",
  "PORTFOLIO", "ABOUT", "CONTACT", "We build beautiful web and mobile apps.",
  "GET A QUOTE", "Work"), pop-up video ("HTML and CSS for beginners - Threadline Stu…",
  "INTRO TO / HTML & CSS", "INTRO"), dan panel kanan ("None Selected", "Style",
  "Settings", "Interactions", "Style selector", "None", "Make a selection",
  "Select an element on the canvas to activate this panel").
- Cek negatif lolos: copy homepage marketing dari catatan Scout ("Build for what's next",
  "300,000+", "$4M+", "$200M") muncul 0×; chrome ScreenShelf ("See similar", "Save", "Copy")
  muncul 0× — build mengikuti capture Fase 0, bukan homepage Scout dan bukan chrome ScreenShelf.
- Yang paling merusak kemiripan: (1) kedua sumber mendeskripsikan LAYAR YANG BERBEDA
  (homepage marketing vs editor Designer) — build mengikuti Fase 0, jadi seluruh isi
  homepage Scout tidak ada di replika ini; (2) foto hero kanvas dan thumbnail "Work"
  adalah stand-in, bukan foto asli; (3) posisi persis label top bar dan pemakaian aksen
  teal tidak tercatat rinci, jadi penempatannya adalah pendekatan.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Layar editor | Seluruh layar — konflik sumber | Capture Fase 0: editor Designer dengan Video Tutorials + portfolio "VERSUS" di kanvas. Catatan Scout: homepage marketing threadlinestudio.example ("Build for what's next", audience showcase, customer proof, logo wall, "Introducing Source, by Threadline Studio", "300,000+ brands…") | Hanya editor Designer (mengikuti Fase 0). Seluruh isi homepage Scout TIDAK dibangun | Bukan bug pada pass ini — instruksi tugas menetapkan build mengikuti Fase 0. Bila homepage marketing juga harus direplikasi, itu pekerjaan terpisah dengan observasi sendiri atas homepage live; jangan mencampur kedua layar dalam satu file ini | — |
| 2 | Layar editor | Kanvas — hero | Foto interior gelap sungguhan dengan huruf "A" besar | Stand-in: gradien gelap + garis ruangan tipis + huruf "A" besar (serif) | Tidak ada perbaikan tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 3 | Layar editor | Kanvas — "Work" thumbnails | Thumbnail portfolio asli: ilustrasi, foto makanan, ilustrasi gurita/robot teal | Tiga stand-in SVG (ilustrasi generik, piring makanan generik, gurita/robot teal generik); judul/caption tiap thumbnail tidak dibangun karena tidak tercatat | Observasi ulang capture dan catat judul/caption + jumlah persis thumbnail; ganti stand-in dengan gambar yang paling mirip, catat tetap sebagai perbedaan | High |
| 4 | Layar editor | Top bar | Label "English", "Home", "1064 PX", "Designing", "Share", "Publish" dengan posisi persis di top bar | Semua label ada; penempatan kiri/tengah/kanan ("English"/"Home" kiri, "1064 PX"/"Designing" tengah, "Share"/"Publish" kanan) adalah pendekatan mengikuti konvensi top bar editor | Observasi ulang capture dan catat posisi kiri/tengah/kanan tiap label; samakan bila berbeda | Medium |
| 5 | Layar editor | Panel kiri — Video Tutorials | Daftar berlanjut di bawah "Responsive Design" di luar tampilan | Panel berakhir di "Responsive Design"; item di bawahnya tidak dibangun (tidak tercatat) | Observasi ulang dengan scroll panel kiri dan catat item di bawah "Responsive Design" verbatim, lalu tambahkan | Medium |
| 6 | Layar editor | Pop-up video | Pop-up video tutorial dengan isi video, kontrol pemutar, dan tombol tutup | Panel statis dengan teks tercatat saja ("HTML and CSS for beginners - Threadline Stu…", "INTRO TO / HTML & CSS", "INTRO"); tanpa kontrol pemutar/tombol tutup karena tidak tercatat | Amati pop-up di live editor: catat kontrol pemutar, tombol tutup, dan item tutorial mana yang memicunya; bangun bila terverifikasi | Medium |
| 7 | Layar editor | Panel kanan | Panel Style dalam keadaan "None Selected" | Sama — "None Selected", tab Style/Settings/Interactions, "Style selector: None", pesan dua baris | Tidak ada perbaikan — keadaan kosong sudah sama. Bila ada elemen terpilih di observasi ulang, catat isi panel terisi | — |
| 8 | Layar editor | Warna & tipografi | Palet dan font situs asli | Hex (charcoal #1e1e1e–#2b2b2b, aksen teal #2bb673, dst.) adalah PERKIRAAN VISUAL dari capture; nama font tidak dipublikasikan Threadline Studio, replika memakai sans-serif sistem | Tidak ada perbaikan tanpa sumber tepercaya — jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 9 | Layar editor | Aksen teal/hijau | Aksen teal/hijau dipakai di editor (elemen mana, tidak tercatat rinci) | Aksen dipakai pada tombol "Publish" dan tab aktif "Style" (pendekatan); pemakaian di elemen lain tidak direplikasi | Observasi ulang capture dan catat elemen mana saja yang beraksen teal/hijau; samakan | Low |
| 10 | Layar editor | Kanvas — "Work" | Thumbnail bawah sebagian tertutup pop-up video dan terpotong di bawah viewport | Sama — pop-up menutupi sebagian area "Work" dan thumbnail terpotong di tepi bawah kanvas (tinggi thumbnail + posisi pop-up mengikuti capture) | Verifikasi posisi/ukuran pop-up relatif terhadap thumbnail di capture; samakan bila berbeda | Low |
| 11 | Layar editor | Interaksi | Klik item tutorial / "Share" / "Publish" / elemen kanvas berperilaku seperti editor sungguhan | Semua elemen non-fungsional (statis) — perilaku klik TIDAK tercatat di kedua sumber | Amati perilaku tiap kontrol di live editor; replikasi interaksinya bila terverifikasi. Jangan menebak perilaku | Low |
| 12 | Layar editor | Responsif | Layout tablet/mobile editor | Replika desktop 1440×900 saja; tidak ada layout tablet/mobile (bukan hasil observasi) | Amati editor di viewport tablet/mobile bila memungkinkan; jangan asumsikan dari desktop | Medium |
| 13 | Layar editor | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Top bar: "English", "Home", "1064 PX", "Designing", "Share", "Publish" — semua verbatim.
- Panel kiri: heading "Video Tutorials" + seluruh grup dan item dengan durasi verbatim, dari "Intro to HTML & CSS (3:38)" sampai "Position (16:51)" dan grup "Responsive Design".
- Kanvas: nav "VERSUS", "PORTFOLIO", "ABOUT", "CONTACT"; headline "We build beautiful web and mobile apps."; tombol outline "GET A QUOTE"; heading "Work".
- Pop-up video: "HTML and CSS for beginners - Threadline Stu…" (truncation dipertahankan, tidak dilengkapi), "INTRO TO / HTML & CSS", "INTRO".
- Panel kanan: "None Selected", "Style", "Settings", "Interactions", "Style selector", "None", "Make a selection" / "Select an element on the canvas to activate this panel".
- Editor charcoal/hitam gelap dengan aksen teal/hijau; kanvas gelap dengan huruf "A" besar.
- Yang TIDAK ADA tetap tidak ada: tidak ada isi homepage marketing Scout, tidak ada form/pencarian/keranjang/checkout, tidak ada banner cookie/newsletter/popup lain, tidak ada footer, tidak ada chrome ScreenShelf (Save/Copy/"See similar").
- Penyimpangan SADAR dari generation prompt Scout (format lama): prompt Scout merekomendasikan MENAMBAH pricing strip, menduplikasi/mengubah konten homepage, dan "memperbaiki" masalah audit homepage. Aturan Lead melarang menambah/mengubah: replika TIDAK menerapkan rekomendasi itu dan TIDAK membangun homepage Scout pada pass ini. Bukan bug; jangan "diperbaiki" dengan menambahkannya.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs capture/situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 3, 4, 5, 6, 9, 11, 12 (thumbnail "Work", posisi top bar, lanjutan daftar tutorial, pop-up video, aksen teal, perilaku klik, layout tablet/mobile).
16. Keputusan terpisah: apakah homepage marketing threadlinestudio.example (isi catatan Scout) juga direplikasi sebagai pekerjaan tersendiri — di luar cakupan layar ini.

## Batasan yang jujur
- Isi di balik login: Threadline Studio Designer adalah aplikasi yang memerlukan akun — isi di balik login tidak dimasuki; hanya tampilan layar capture ScreenShelf yang direplikasi.
- Data snapshot: "1064 PX" dan semua durasi tutorial adalah snapshot saat observasi 22 Nov 2026, bukan nilai live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien/SVG, dan mencatatnya sebagai perbedaan (item 2, 3).
- Hex dan nama font adalah perkiraan visual / tidak dipublikasikan — bukan nilai stylesheet, dan dicatat sebagai perbedaan (item 8), bukan diklaim terverifikasi.
- Perilaku tablet/mobile yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
