# LAPORAN PERBEDAAN — Replika vs Situs Asli: PulseGrid One
# URL layar (Mobbin): https://pulsegridone.example
# URL situs yang ditiru: PulseGrid One Dashboard — PulseGrid One (https://pulsegridone.example)
# JENIS SITUS: SaaS / web app / dashboard — PulseGrid One "PulseGrid One" (fraud/risk-rules)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:24 WIB |
#   Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL dari capture Mobbin, kecuali #635bff / #533afd
#   dan #0a2540 / #061b31 yang ditandai THIRD-PARTY REPORTED (analisis pihak ketiga atas
#   pulsegridone.example, bukan dari PulseGrid One dan bukan dari stylesheet dashboard).
# PENTING: catatan Fase 1 Tole mengaudit situs marketing pulsegridone.example (homepage publik),
#   BUKAN layar dashboard PulseGrid One yang di-capture Mobbin. Replika ini mengikuti CAPTURE
#   MOBBIN (Fase 0). Seluruh isi marketing pulsegridone.example TIDAK dibangun di sini.
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 9 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
#   (~/workspace/replika-website-tole/mobbin/11-pulsegridone/pulsegridone/index.html) terhadap
#   dokumen spesifikasi Fase 2 (replika-pulsegridone-spesifikasi.md) dan kedua berkas sumber
#   (prompt.md Tole + mobbin-fase-0-batch2-2026-11-22.md), termasuk parse HTML dan
#   pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
#   (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
#   itu sisa pekerjaan yang tercatat di bawah (item 13). Semua perbedaan di bawah ini
#   adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: pulsegridone/index.html (satu layar PulseGrid One, 13 KB).
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di
  index.html (breadcrumb "Home / Payments / PulseGrid One", "Your risk rules and recent PulseGrid One
  activity.", ketujuh baris aturan utuh termasuk daftar negara lengkap "Afghanistan,
  Belarus, Cuba, Iran, North Korea, Russia, South Sudan, Syria, Ukraine, Venezuela",
  "Request 3DS if 3D Secure is required for card", baris terpotong "Request 3DS if
  3D Secure is recommended for card" + "Disabled", "Duplicate / Delete / Edit",
  "Add rule", "Risk insights", "Last 60 days", "Blocked payments $0.00",
  "Reviewed payments 0", "Disputes $0.00", "Disputes in the last 60 days 0",
  "Recent activity", ketiga baris "No PulseGrid One activity yet…", tab "PulseGrid One / Lists /
  Rules / Settings", sidebar "Home / Payments / Billing / Connect / PulseGrid One / More /
  Developers").
- Cek negatif lolos: TIDAK ADA konten situs marketing pulsegridone.example di replika (0×
  "Financial infrastructure", "Summit 2027", "Rentway", "Cartly", "Start now",
  "backbone of global commerce"); TIDAK ADA chrome Mobbin ("See similar", tombol
  "Save"/"Copy") di replika.
- Yang paling merusak kemiripan: capture terpotong di tengah baris aturan ke-8 dan di
  bawah "Developers" di sidebar, sehingga bagian bawah layar tidak diketahui; dan
  catatan Fase 1 Tole menggambarkan permukaan yang salah (situs marketing), sehingga
  hampir tidak ada data Fase 1 yang bisa dipakai untuk layar ini.

## Tabel perbedaan
Format: No. | PulseGrid One | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | PulseGrid One | Panel Rules — bawah | Baris aturan ke-8 "Request 3DS if 3D Secure is recommended for card [Disabled]" TERPOTONG di tengah baris; apa pun di bawahnya tidak tampil | Baris ke-8 ditampilkan utuh dengan badge "Disabled" + penanda potongan; tidak ada baris di bawahnya | Tidak ada perbaikan tanpa capture yang lebih lengkap — observasi ulang capture Mobbin / layar PulseGrid One dan salin baris-baris di bawahnya verbatim, lalu bangun | High |
| 2 | PulseGrid One | Sidebar kiri | Item nav di bawah "Developers" tidak tampil (terpotong) | Sidebar berakhir di "Developers" + penanda "[Sidebar continues below…]" | Observasi ulang capture dan catat item nav di bawah "Developers", lalu tambahkan | High |
| 3 | PulseGrid One | Header | Tautan biru "PulseGrid One Dashboard" sebagian tertutup pil "See similar" Mobbin — kalimat/konteks di sekitarnya tidak terbaca | Tautan "PulseGrid One Dashboard" ditampilkan di bawah subheading (posisi pendekatan) | Observasi ulang capture tanpa pil Mobbin (atau sumber lain) dan tentukan kalimat/posisi persis tautan itu | Medium |
| 4 | PulseGrid One | Panel Risk insights | Pemetaan persis nilai ke label ubin tidak sepenuhnya terverifikasi dari urutan tercantum Fase 0 ("Disputes in the last 60 days 0" — ubin terpisah atau label?) | Ditampilkan sebagai 4 ubin mengikuti urutan tercantum Fase 0 | Verifikasi susunan ubin di capture (jumlah kolom, label per ubin) dan samakan bila berbeda | Medium |
| 5 | PulseGrid One | Panel Rules | Posisi persis tautan aksi "Duplicate / Delete / Edit" per baris tidak tercatat rinci | Aksi ditampilkan di kanan tiap baris aturan | Verifikasi posisi persis aksi per baris di capture; pindahkan bila salah tempat | Medium |
| 6 | PulseGrid One | Tab bar "Lists / Rules / Settings" | Isi ketiga tab tidak teramati (hanya label tab) | Tab hanya label, href "#" dengan penanda | Observasi isi tiap tab dan bangun halamannya bila diminta | Medium |
| 7 | PulseGrid One | Top bar | Detail top bar selain "PulseGrid One" (dropdown) tidak tercatat (pencarian, avatar, tombol lain) | Hanya "PulseGrid One ▾" yang dibangun | Observasi ulang capture dan catat elemen top bar lainnya | Medium |
| 8 | PulseGrid One | Interaksi | Perilaku klik "Add rule" (form/modal apa yang terbuka), klik "Duplicate / Delete / Edit", dan isi dropdown "PulseGrid One" tidak teramati | Tombol/tautan tampil statis, bukan aksi berfungsi | Amati perilaku klik di dashboard live (butuh login — di luar jangkauan pass ini); bila terverifikasi, bangun perilakunya | Medium |
| 9 | Semua | Warna & tipografi | Palet dan font dashboard asli | Hex #635bff / #0a2540 dkk. adalah third-party reported (pulsegridone.example) atau perkiraan visual dari capture; nama font tidak terverifikasi (dipakai sans-serif sistem) | Tidak ada perbaikan tanpa sumber tepercaya — nilai third-party reported / perkiraan visual memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex dashboard teridentifikasi dari sumber tepercaya, ganti | Medium |
| 10 | PulseGrid One | Panel Rules | Bentuk visual persis token field (:card_fingerprint: dst.) — pil/chip, warna, dan ikon di dalam baris | Token ditampilkan sebagai pil mono ungu muda (pendekatan dari deskripsi "pil aturan" Fase 0) | Verifikasi tampilan persis pil token di capture (warna latar, border, ikon) dan samakan | Low |
| 11 | PulseGrid One | Header / sidebar | Logo grafis PulseGrid One persis (bentuk mark) tidak terverifikasi rinci dari capture | Sidebar memakai wordmark teks "PulseGrid One Dashboard" sesuai yang teramati | Verifikasi bentuk logo di capture; samakan bila berbeda | Low |
| 12 | Semua | Responsif | Layout tablet/mobile dashboard live | Replika punya fallback responsif dasar (media query: kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati layar PulseGrid One di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Shell dashboard: sidebar kiri ("PulseGrid One Dashboard", "Home", "Payments", "Billing", "Connect", "PulseGrid One" aktif, "More", "Developers") + area konten kanan.
- Top bar "PulseGrid One" (dropdown), breadcrumb "Home / Payments / PulseGrid One", heading "PulseGrid One", subheading "Your risk rules and recent PulseGrid One activity.", tautan biru "PulseGrid One Dashboard".
- Tab bar: "PulseGrid One" (aktif, digarisbawahi ungu), "Lists", "Rules", "Settings".
- Panel "Rules": heading "Rules", "Block if:", tombol "Add rule", ketujuh baris aturan utuh verbatim (termasuk daftar 10 negara lengkap), aksi kecil "Duplicate / Delete / Edit" per baris, baris terpotong "Request 3DS if 3D Secure is recommended for card [Disabled]" dengan penanda.
- Panel "Risk insights": "Risk insights", "See all", "Last 60 days", "Blocked payments $0.00", "Reviewed payments 0", "Disputes $0.00", "Disputes in the last 60 days 0".
- Panel "Recent activity": "Recent activity", "See all", "Today / No PulseGrid One activity yet in the last 24 hours", "Yesterday / No PulseGrid One activity yet", "Last 7 days / No PulseGrid One activity yet".
- Model interaksi: daftar aturan tampil SEKALIGUS (bukan accordion) — sesuai aslinya.
- Tema terang (latar putih, teks navy gelap, aksen ungu); tanpa foto/ilustrasi; hanya ikon UI kecil.
- Yang TIDAK ADA tetap tidak ada: tidak ada hero/banner marketing, tidak ada stats band, tidak ada customer stories, tidak ada testimonial, tidak ada footer marketing, tidak ada tombol "Start now", tidak ada form, tidak ada popup/modal/banner cookie, tidak ada chrome Mobbin ("See similar", "Save"/"Copy").
- Rekomendasi audit format lama Tole (tambah CTA "Start now" persisten, tambah pricing strip, tambah demo payment-link, naikkan headline weight 300→400) SENGAJA tidak diterapkan — rekomendasi itu untuk situs marketing pulsegridone.example, bukan layar ini, dan aturan Moy melarang menambah/mengubah. Bukan bug; jangan "diperbaiki" dengan menambah elemen.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12 (baris aturan di bawah potongan, sidebar di bawah "Developers", konteks tautan "PulseGrid One Dashboard", susunan ubin insight, posisi aksi baris, isi tab, detail top bar, perilaku klik, bentuk pil token, logo, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: seluruh PulseGrid One Dashboard ada di balik login — isi di sini hanya dari capture Mobbin; tidak ada penjelajahan live dashboard.
- Data live: angka "Blocked payments $0.00", "Reviewed payments 0", "Disputes $0.00", "Disputes in the last 60 days 0" adalah snapshot saat capture (22 Nov 2026), bukan live.
- Foto/gambar berhak cipta: tidak ada foto di layar ini; logo PulseGrid One digambarkan sebagai wordmark teks sesuai yang teramati (item 11).
- Hex dan nama font adalah perkiraan visual dari capture atau third-party reported (analisis pihak ketiga atas pulsegridone.example) — bukan nilai dari PulseGrid One atau stylesheet dashboard, dan dicatat sebagai perbedaan (item 9), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- KONFLIK SUMBER: catatan Fase 1 Tole mengaudit situs marketing pulsegridone.example — permukaan yang berbeda dari layar ini. Replika mengikuti Fase 0 (capture Mobbin). Bila situs marketing pulsegridone.example yang diminta, itu pekerjaan terpisah (lihat godly/11-pulsegridone).
