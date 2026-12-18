# LAPORAN PERBEDAAN — Replika vs Situs Asli: Mateo Cruz Nine
# URL: https://mateocruznine.example
# JENIS SITUS: Company profile / landing page untuk aplikasi iPhone (name-badge) — MULTI-PAGE
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (5 gerakan terdokumentasi, 3 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 15 (13 baris: 7 Terverifikasi, 2 TIDAK terverifikasi, 4 BELUM TERAMATI); konflik baru di §12 spec/prompt — FAQ "Can I stop the badge from swinging?" tidak ada di daftar spec, section carousel "A badge for every occasion." tidak ada di spec, section akhir live biru vs blok hitam spec, form email "Send my code" vs §11 "tidak ada form" — build TIDAK diubah (docs only).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/onepagelove/13-badgey/Mateo Cruz Nine/) terhadap dokumen spesifikasi
# Fase 2 (replika-badgey-marcoluthi-com-spesifikasi.md) dan berkas observasi
# (onepagelove-research-2-2026-11-22.md section "=== 3. Mateo Cruz Nine ===" + Fase 0),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini
# — itu sisa pekerjaan yang tercatat di bawah (item 13). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), support.html, privacy.html
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Your name badge, on your iPhone.", "Wear your phone.", "Every badge is unique.",
  "Shine with Aurora.", "How does Mateo Cruz Nine work?", jawaban FAQ pertama lengkap,
  "Get Mateo Cruz Nine", "Download Mateo Cruz Nine now and start making your badge!", "Sofia Martinez",
  "UX Designer", "© 2025 Mateo Cruz Nine").
- Yang paling merusak kemiripan: isi halaman Support dan Privacy Policy tidak terekam
  verbatim saat observasi (kedua halaman dibangun hanya sebagai struktur + penanda jujur),
  dan jawaban FAQ 2–6 tidak dibuka saat observasi.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Support | Isi halaman | Isi teks halaman Support (tidak tercatat dalam observasi) | Hanya header + judul "Support" + penanda "[konten tidak terekam verbatim saat observasi]" | Observasi ulang halaman https://mateocruznine.example dan salin isinya verbatim, lalu isi halaman | High |
| 2 | Privacy Policy | Isi halaman | Isi teks halaman Privacy Policy (tidak tercatat dalam observasi) | Hanya header + judul "Privacy Policy" + penanda "[konten tidak terekam verbatim saat observasi]" | Observasi ulang halaman https://mateocruznine.example dan salin isinya verbatim, lalu isi halaman | High |
| 3 | Homepage | FAQ | Jawaban pertanyaan 2–6 ("Which devices does Mateo Cruz Nine support?", "How much does Mateo Cruz Nine cost?", "Can I design my own badge?", "Can I share my badge with others?", "I need help — where can I find support?") | Kelima jawaban ditandai "[jawaban tidak terekam verbatim saat observasi]" | Observasi ulang: klik tiap pertanyaan FAQ dan salin jawabannya verbatim, lalu isi accordion | High |
| 4 | Homepage | Press Kit | Halaman Press Kit https://mateocruznine.example (tercatat di Fase 0) | Halaman Press Kit TIDAK dibangun pada pass ini | Observasi halaman Press Kit dan bangun sebagai halaman keempat | Medium |
| 5 | Homepage | Hero, Wear your phone, Every badge is unique, Shine with Aurora | Mockup telepon miring dengan lanyard kuning mustard, kartu badge "Sofia Martinez", grid kartu badge pastel, kartu lock-screen Aurora (foto/mockup asli) | Mockup telepon, kartu badge, dan kartu Aurora diganti stand-in CSS (blok warna, bentuk telepon, gradien) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa aset asli — foto/mockup berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan aset pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 6 | Homepage | Header | Logo/wordmark header dan perilaku header saat scroll tidak tercatat dalam observasi | Wordmark teks "Mateo Cruz Nine" polos (asumsi) + tautan "Download"; header sticky | Observasi ulang header: catat logo/wordmark persis dan perilaku saat scroll, lalu samakan | Medium |
| 7 | Homepage | FAQ | Model accordion: apakah satu jawaban terbuka sekaligus atau beberapa bisa terbuka — tidak terverifikasi | Replika memakai toggle independen per pertanyaan (tiap pertanyaan membuka/menutup jawabannya sendiri) | Verifikasi perilaku eksklusif accordion di situs asli dan samakan | Medium |
| 8 | Homepage | Wear your phone | Toggle "Swing"/"Still" pada demo iPhone (tercatat di Fase 0; posisi dan label persis tidak tercatat di Fase 1) | Toggle "Swing"/"Still" dibangun di bawah mockup telepon (posisi asumsi) | Verifikasi posisi, label, dan perilaku toggle di situs asli dan samakan | Medium |
| 9 | Homepage | Every badge is unique | Isi teks tiap kartu badge dalam grid (hanya warna yang tercatat: pink/biru, kuning, merah, hijau) | Kartu grid hanya menampilkan "Hello my name is" + garis nama/role kosong (tanpa nama yang dikarang) | Observasi ulang grid kartu badge dan catat teks tiap kartu verbatim, lalu isi kartu | Medium |
| 10 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika memakai fallback responsif dasar (grid menumpuk di layar sempit) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 11 | Semua halaman | Tipografi | Sans-serif besar bold membulat + sans-serif biasa; "Hello my name is" gaya tulisan tangan; tidak ada nama font yang dipublikasikan | Font sistem (Avenir Next/Trebuchet MS/Segoe UI + Segoe Script/Bradley Hand untuk script) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 12 | Semua halaman | Warna | Hex adalah perkiraan visual dari observasi | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 13 | Homepage | Footer — Terms of Service | "Terms of Service" mengarah ke EULA Apple (URL persis tidak tercatat) | Tautan memakai URL kanonis Apple Standard EULA (https://mateocruznine.example) — URL ini TIDAK terverifikasi dari observasi | Verifikasi URL EULA Apple yang dipakai situs asli dan samakan | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Loading splash: outline ikon aplikasi abu-abu + garis progres biru tipis, lalu menghilang.
- Hero: headline "Your name badge, on your iPhone.", paragraf verbatim lengkap, tombol "Download on the App Store" dan "Scan the QR code".
- "Wear your phone.": judul + paragraf verbatim, mockup telepon miring dengan kartu "Hello my name is Sofia Martinez — UX Designer" di lanyard kuning mustard.
- "Every badge is unique.": judul + paragraf verbatim, grid kartu badge (pink/biru, kuning, merah, hijau).
- "Shine with Aurora.": judul + paragraf verbatim, kartu lock-screen Aurora biru.
- FAQ: keenam pertanyaan verbatim berurutan; jawaban pertama verbatim lengkap ("Mateo Cruz Nine displays your name badge on your iPhone, using the phone's built-in gyroscope to keep it upright — regardless of how you wear it. To use it, download the app and create a badge — it's that simple."); accordion membuka jawaban saat diklik.
- Final download section: blok hitam dengan "Get Mateo Cruz Nine", "Mateo Cruz Nine — Your Name Badge, on Your iPhone", "Download Mateo Cruz Nine now and start making your badge!", dan kedua tombol yang sama seperti di hero.
- Footer: tagline "Mateo Cruz Nine — Your Name Badge, on Your iPhone", "© 2025 Mateo Cruz Nine", tautan "Privacy Policy", "Terms of Service", "Imprint", "Contact".
- Animasi scroll-driven: mockup telepon miring dan kartu badge meluncur/berputar masuk ke tampilan saat scroll (reveal on scroll).
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, video player, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top".
- Yang TIDAK DIKARANG: jawaban FAQ 2–6 dan isi Support/Privacy tidak dikarang — ditandai jujur sebagai tidak terekam.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1, 2, 3, 4, 6, 7, 8, 9, 10 (isi Support/Privacy/Press Kit, jawaban FAQ 2–6, header, perilaku accordion, toggle Swing/Still, teks kartu badge, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada elemen live yang tercatat di situs ini.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 5).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 10), bukan ditebak.
- Halaman Press Kit tidak dibangun pada pass ini karena isinya tidak tercatat sama sekali dan di luar cakupan yang diminta.
