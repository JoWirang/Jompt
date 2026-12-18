# LAPORAN PERBEDAAN — Replika vs Asli: VergeCloud Works (Web Application Homepage)
# URL ScreenVault: https://vergecloudworks.example
# URL live: https://vergecloudworks.example
# JENIS SITUS: SaaS / web app — SATU SCREEN aplikasi (homepage aplikasi, empty state)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 6 belum teramati).
# Catatan: hex adalah perkiraan visual. ScreenVault tidak mempublikasikan hex atau nama font.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/mobbin/16-jasper/index.html) terhadap dokumen spesifikasi
# Fase 2 (replika-jasper-spesifikasi.md), research Fase 1
# (~/workspace/design-prompts/mobbin-research-2-2026-11-22.md §8) dan berkas Fase 0
# (~/workspace/replika-website/mobbin-fase-0-batch2-2026-11-22.md §16), termasuk parse
# HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE
# (replika vs capture ScreenVault dibuka bersamaan di browser) TIDAK dilakukan pada pass
# ini — itu sisa pekerjaan yang tercatat di bawah (item 9). Semua perbedaan di bawah
# ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (satu screen, satu file self-contained)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Welcome Alex, what do you want to work on?", "Ask VergeCloud Works anything…",
  "AlexSmith", "Free trial ends in 4 days", "Onboarding Checklist 0/4",
  "Explore VergeCloud Works Community", "Contact Support", "Browser Extension",
  "Create a Project", "Discover Apps", "Create an App", "VergeCloud Works IQ", "New").
- Yang paling merusak kemiripan: tidak ada — screen ini sederhana (sidebar + empty
  state) dan semua teks yang teramati ada di replika. Perbedaan yang tersisa adalah
  detail visual yang tidak terverifikasi (hex/nama font, lebar sidebar persis,
  bentuk ikon) dan perilaku interaksi yang tidak bisa diamati dari screenshot statis.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli (capture ScreenVault) | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Screen | Sidebar bawah | Item "Browser Extension" SEBAGIAN TERPOTONG di bawah capture | Di replika item ini juga sebagian terpotong di tepi bawah viewport (margin negatif + overflow hidden); seberapa besar potongannya adalah perkiraan, bukan ukuran persis dari capture | Ukur tinggi pemotongan dari capture asli bila tersedia, lalu samakan | Low |
| 2 | Screen | Tipografi | Heading serif + sans-serif kecil; TIDAK ADA nama font yang dipublikasikan ScreenVault | Font sistem (Gorgia serif untuk heading; system sans-serif untuk sisanya) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 3 | Screen | Warna | Hex adalah perkiraan visual dari screenshot | Replika memakai hex perkiraan yang sama dari spesifikasi (sidebar ~#F7F7F8, bar aktif ~#E8E8EA, biru pucat ~#DCE9FB, teal ~#0D9488, kuning ~#FACC15) | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 4 | Screen | Layout | Lebar sidebar persis dalam piksel tidak tercatat di research | Sidebar 260 px (perkiraan proporsional dengan capture) | Ukur lebar sidebar dari capture bila tersedia resolusi aslinya, lalu samakan | Low |
| 5 | Screen | Sidebar — navigasi | Tidak ada ikon yang terverifikasi di depan tiap item nav (tidak ada di catatan) | Replika tidak menambahkan ikon di depan item nav | Sudah sesuai — jangan tambah ikon tanpa verifikasi | — |
| 6 | Screen | Kotak input + tombol aksi | Perilaku klik/ketik/kirim tidak terverifikasi (screenshot statis); tombol submit panah naik dan tiga pill aksi adalah tombol nyata di aplikasi | Di replika tombol submit dan pill aksi tidak melakukan apa-apa (klik tidak mengubah halaman); input hanya menerima ketikan tanpa pengiriman | Verifikasi perilaku asli (ke mana submit mengarah) dari aplikasi live — membutuhkan login, tidak dilakukan di pass ini; jangan mengarang tujuan navigasi | Medium |
| 7 | Screen | Sidebar — workspace | Chevron collapse di baris "AlexSmith"; arah dan perilakunya tidak diverifikasi persisnya | Chevron tampil sebagai "⌄" (chevron bawah) dan tidak melakukan apa-apa saat diklik | Verifikasi arah/perilaku chevron dari aplikasi live (butuh login); jangan ditebak | Low |
| 8 | Screen | Area utama | Tidak ada yang terlihat di bawah tiga tombol pill aksi — isi di bawahnya TIDAK TERVERIFIKASI | Replika tidak menampilkan apa pun di bawah tiga tombol | Sudah sesuai — jangan tambah konten di bawahnya tanpa verifikasi | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Sidebar: avatar kotak hitam "A" + "AlexSmith" + chevron; nav "Home" (aktif, abu-abu muda), "Projects" (badge "New" biru pucat), "Apps", "VergeCloud Works IQ".
- Bawah sidebar: pill "Free trial ends in 4 days" (ikon jam), bar biru pucat "Onboarding Checklist 0/4" + chevron, "Explore VergeCloud Works Community", "Contact Support", "Browser Extension".
- Area utama: ruang putih kosong yang besar, heading serif "Welcome Alex, what do you want to work on?" rata tengah, kotak input bulat besar dengan placeholder "Ask VergeCloud Works anything…", ikon "+" dan attach di kiri bawah kotak, tombol submit panah naik di kanan bawah.
- Tiga tombol pill dengan chevron: "Create a Project" (ikon teal), "Discover Apps" (ikon kuning), "Create an App" (ikon hitam).
- Semua teks verbatim — tidak ada yang diparafrase, tidak ada typo yang "diperbaiki", tidak ada angka yang diubah ("0/4", "4 days" sesuai snapshot 22 Nov 2026).
- Yang TIDAK ADA tetap tidak ada: tidak ada header atas, footer, gambar/foto, popup, banner cookie, newsletter, login, keranjang, pagination, video, peta, pengalih bahasa, atau toggle gelap/terang.
- Replika meniru CAPTURE SCREENVAULT, bukan situs live vergecloudworks.example (homepage marketing yang berbeda) — sesuai spesifikasi.

## Sisa pekerjaan verifikasi
9. Perbandingan berdampingan LIVE (replika vs capture ScreenVault dibuka bersamaan di browser, dibandingkan piksel-per-piksel) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
10. Observasi ulang untuk menutup item 1, 4, 6, 7 (pemotongan "Browser Extension", lebar sidebar persis, perilaku submit/tombol aksi, arah chevron) — item 6 dan 7 membutuhkan login ke aplikasi VergeCloud Works, yang tidak dilakukan.

## Batasan yang jujur
- Isi di balik login: aplikasi VergeCloud Works berada di balik login — hanya screen yang tertangkap di ScreenVault yang bisa ditiru; perilaku sesudah klik (submit prompt, buka Projects/Apps/VergeCloud Works IQ, checklist onboarding) tidak bisa diverifikasi tanpa login.
- Data live: "Free trial ends in 4 days" dan "Onboarding Checklist 0/4" adalah snapshot 22 Nov 2026 — di replika dipakai nilai snapshot ini, bukan nilai live.
- Foto/gambar berhak cipta: tidak ada foto di screen ini — tidak berlaku. Avatar "A" adalah kotak hitam generik.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan tidak dibangun — replika hanya layout desktop landscape sesuai capture.
- Perbandingan berdampingan live tidak dilakukan pada pass ini (item 9).
