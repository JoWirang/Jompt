# LAPORAN PERBEDAAN — Replika vs Screen Asli: SignalBoard Collective (mobile home/dashboard)
# ScreenVault: https://signalboardcollective.example
# Live URL: https://signalboardcollective.example — redirected ke https://signalboardcollective.example
# JENIS: SATU screen aplikasi mobile — home/dashboard (BUKAN website)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 6 belum teramati).
# Catatan: hex adalah perkiraan visual. ScreenVault tidak mempublikasikan hex atau nama font.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/mobbin/11-plata-card/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-plata-card-spesifikasi.md), berkas research
# (design-prompts/mobbin-research-2-2026-11-22.md §2) dan berkas Fase 0
# (replika-website/mobbin-fase-0-batch2-2026-11-22.md §11), termasuk parse HTML
# dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE
# (replika vs capture ScreenVault dibuka bersamaan di browser) TIDAK dilakukan pada
# pass ini — itu sisa pekerjaan yang tercatat di bawah (item 10). Semua perbedaan
# di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (SATU screen portrait, self-contained, 8,9 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("9:41", "SignalBoard Collective", "Welcome to SignalBoard Collective", "USE YOUR CARD", "TO GET CASHBACK&gt;",
  "Cashback", "MSI", "109 partners", "Transactions", "$70 Spent in June",
  "$3,470", "Nothing due", "Available in SignalBoard Collective Crédito", "Payment dates",
  "Show", "Home", "Payments", "Invest", "Support", "Invite $200").
- Yang paling merusak kemiripan: foto avatar asli diganti stand-in siluet gradien
  dan nama pengguna yang diburamkan di capture tidak bisa dibaca (ditampilkan
  sebagai bar abu buram) — keduanya tidak bisa dihilangkan tanpa akses ke data
  asli yang memang tidak tersedia.

## Tabel perbedaan
Format: No. | Screen | Section | Yang di screen asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Home/dashboard | Baris sapaan — avatar | Foto orang (foto asli, berhak cipta) dalam lingkaran | Siluet gradien cokelat (stand-in, bukan foto orang) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta / foto pribadi tidak bisa disalin. Perbaikan terbaik: ganti stand-in dengan foto pengganti berlisensi bebas yang paling mirip | High |
| 2 | Home/dashboard | Baris sapaan — nama | Nama pengguna diburamkan di capture, tidak bisa dibaca | Bar abu buram (stand-in visual, bukan teks nama) | Tidak ada perbaikan — nama memang tidak terbaca di capture. Jangan mengarang nama. Bila capture ScreenVault tanpa blur tersedia, ganti bar dengan nama asli | High |
| 3 | Home/dashboard | Status bar | Status bar mobile lengkap (jam + ikon sistem) | Hanya "9:41" dan pill "SignalBoard Collective" — ikon sinyal/Wi-Fi/baterai tidak dibuat karena tidak tercatat di research | Bila ikon status bar terverifikasi dari capture, tambahkan; bila tidak, tetap seperti ini (jangan dikarang) | Low |
| 4 | Home/dashboard | Headline | "TO GET CASHBACK>" (research) / "TO GET CASHBACK ›" (Fase 0) — chevron kanan di akhir | Ditulis "TO GET CASHBACK>" (bentuk research) | Tidak ada perbaikan — kedua sumber menulis bentuk yang sama (chevron kanan); bila capture menunjukkan "›" tipografis, ganti ">" dengan "›" | Low |
| 5 | Home/dashboard | Tab bar | Tab bar aplikasi mobile asli (navigasi antar-tab, perilaku tidak teramati) | Tab bar tampilan saja — label statis, tidak berpindah screen saat diklik | Tidak ada perbaikan yang bisa dibuat dari capture statis — navigasi tab tidak terverifikasi di ScreenVault. Bila perilaku tab terverifikasi dari aplikasi asli, bangun navigasinya | Medium |
| 6 | Home/dashboard | Kartu kredit — thumbnail | Dua kartu CardNet asli (satu abu-abu, satu gradien mint/pink pucat) dengan logo CardNet | Dua panel gradien (abu-abu dan mint/pink) dengan dua lingkaran merah/kuning sebagai logo CardNet | Gambar kartu asli berhak cipta — tidak bisa disalin mentah. Perbaikan terbaik: pakai gambar kartu pengganti berlisensi bebas yang paling mirip | Low |
| 7 | Home/dashboard | Warna & tipografi | Hex dan nama font tidak dipublikasikan ScreenVault | Hex perkiraan visual (§3 spesifikasi) + font sans-serif sistem | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Low |
| 8 | Home/dashboard | Animasi/interaksi | Tidak ada animasi yang teramati (screenshot statis) | Replika statis, tanpa animasi | Sudah sesuai — tidak ada perbaikan; jangan mengarang animasi | — |
| 9 | Home/dashboard | Konten di bawah tab bar | Tidak terlihat di capture — tidak terverifikasi apakah ada konten di bawah tab bar | Screen berakhir di tab bar | Observasi ulang capture ScreenVault / aplikasi asli: bila ada konten di bawah tab bar, tambahkan; bila tidak, tetap seperti ini | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Status bar: "9:41" kiri, pill oranye "SignalBoard Collective" di tengah.
- Baris sapaan: avatar bulat + badge "+" oranye/pink + "Welcome to SignalBoard Collective"; nama diburamkan (tidak dikarang).
- Headline: "USE YOUR CARD" hitam bold uppercase + "TO GET CASHBACK>" gradien oranye-pink-ungu.
- Dua tile putih: "Cashback" (kata gradien, ikon %, pesawat, not musik, alat makan) dan "MSI" dengan "109 partners".
- Kartu "Transactions": "$70 Spent in June" + orb gradien biru-merah di kanan.
- Kartu kredit: "$3,470" besar bold + "Nothing due" di kanan + "Available in SignalBoard Collective Crédito" + dua thumbnail kartu CardNet + tile "+" + baris pucat "Payment dates" + tautan ungu "Show".
- Tab bar: "Home" (oranye, aktif), "Payments", "Invest", "Support", "Invite $200" + tombol bulat putih sparkle/asterisk mengambang di atas tengah tab bar.
- Layout portrait lebar layar ponsel, tanpa frame ponsel; latar pale grey-blue; kartu putih bersudut membulat.
- Yang TIDAK ADA tetap tidak ada: tidak ada loader, form, pencarian, keranjang, checkout, popup, banner cookie, video, peta, 3D, pagination, filter, atau baris transaksi individual.

## Sisa pekerjaan verifikasi
10. Perbandingan berdampingan LIVE (replika vs capture ScreenVault dibuka bersamaan di browser, dari atas sampai bawah) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
11. Observasi ulang untuk menutup item 3 dan 9 (ikon status bar; konten di bawah tab bar) bila capture ScreenVault yang lebih lengkap tersedia.

## Batasan yang jujur
- Ini SATU screen aplikasi mobile, bukan website — replika adalah satu screen portrait, bukan situs multi-halaman.
- Replika meniru CAPTURE SCREENVAULT, bukan situs live: situs live signalboardcollective.example redirect ke signalboardcollective.example (Bahasa Spanyol) dengan tampilan berbeda total (latar burnt-orange/merah, headline "La tarjeta de crédito de Banco SignalBoard Collective", pill "Queda 1 día", teks "Solicítala antes del 24 de noviembre sin anualidad y obtén hasta $200,000 la línea de crédito T&C", tombol "Obtener tarjeta", nav "Tarjeta de Crédito, SignalBoard Collective Cuenta, Inversiones, PyME, Seguridad, FAQ"). Isi situs live itu sengaja TIDAK dipakai di replika.
- Data/angka adalah snapshot 22 Nov 2026 ("$70 Spent in June", "$3,470", "109 partners") — bukan data live.
- Foto/avatar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1).
- Animasi dan navigasi tab tidak teramati (screenshot statis) — replika statis, dan itu dicatat sebagai batasan, bukan ditebak.
