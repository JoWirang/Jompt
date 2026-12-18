# LAPORAN PERBEDAAN — Replika vs Screen Asli: ArcadeNine Press (iOS paywall)
# URL ScreenShelf: https://arcadeninepress.example
# JENIS: SATU SCREEN aplikasi iOS — penawaran langganan ArcadeNine Press / paywall, overlay layar penuh (BUKAN website)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 6 belum teramati).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/mobbin/05-stoic/index.html) terhadap dokumen spesifikasi
# Fase 2 (replika-stoic-spesifikasi.md) dan berkas observasi
# (~/workspace/design-prompts/mobbin-research-2026-11-22.md §5 dan
# ~/workspace/replika-website/mobbin-fase-0-batch1-2026-11-22.md §05), termasuk parse
# HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE
# (replika vs aplikasi asli dibuka bersamaan) TIDAK dilakukan pada pass ini — dan
# TIDAK BISA dilakukan: situs/aplikasi live ArcadeNine Press tidak dapat diverifikasi
# (arcadeninepress-app.example DNS error; arcadeninepress.example halaman domain-for-sale a domain registrar). Itu sisa
# pekerjaan yang tercatat di bawah (item 9). Semua perbedaan di bawah ini adalah
# hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (satu screen portrait, 10 KB, self-contained)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Be more productive with ArcadeNine Press", "ArcadeNine Press + AI", "36% off",
  "$99.99 annually ($8.33/month)", "Personalized Reflections",
  "Get custom prompts based on your focuses by Seneca, Marcus Aurelius, and more",
  "Reflective Analysis", "Use AI to analyze your entries, uncover patterns and
  get follow-up prompts", "Smart Notifications", "Yearly + AI", "Cancel anytime").
- Pengecekan karangan otomatis: "free trial", "Continue", "Subscribe", "Try free",
  "Get ArcadeNine Press" — semuanya TIDAK ADA di index.html (benar: tidak ada yang dikarang).
- Yang paling merusak kemiripan: label tombol CTA tidak teramati (terpotong di
  capture) sehingga tombol dirender tanpa label; deskripsi "Smart Notifications"
  terpotong; dan tidak ada perbandingan live yang mungkin dilakukan karena
  aplikasi live tidak bisa diverifikasi.

## Tabel perbedaan
Format: No. | Screen | Section | Yang di screen asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | ArcadeNine Press paywall | CTA | Tombol gradien ungu di bawah blok harga, dengan label yang TIDAK teramati (terpotong di bawah area yang terlihat di capture ScreenShelf) | Tombol gradien ungu dirender TANPA label (kosong) + tombol sparkle putih di tepi atasnya | Observasi ulang capture ScreenShelf dengan scroll/zoom penuh (atau sumber lain yang menampilkan screen ini utuh) dan catat label CTA verbatim; isi label ke tombol. Jangan mengarang label | High |
| 2 | ArcadeNine Press paywall | Daftar fitur — Smart Notifications | Deskripsi "Get personalized notifications based on your…" — TERPOTONG di capture; kelanjutannya tidak terbaca | Deskripsi dirender persis sampai "…": "Get personalized notifications based on your…" | Observasi ulang capture dan catat kelanjutan deskripsinya verbatim; ganti "…" dengan teks lengkap | High |
| 3 | ArcadeNine Press paywall | Bawah screen (di bawah CTA) | TIDAK TERAMATI — area di bawah CTA terpotong; tidak diketahui apakah ada teks kecil, tautan legal, atau tombol lain | Tidak ada apa pun di bawah CTA | Observasi ulang capture utuh; bila ada elemen di bawah CTA, tambahkan verbatim; bila tidak ada, hapus item ini | High |
| 4 | ArcadeNine Press paywall | Bar atas — kontrol tersegmentasi | "ArcadeNine Press + AI" terpilih (pill gradien ungu, teks putih); perilaku saat "ArcadeNine Press" diklik TIDAK teramati (apakah harga berubah) | Klik mengganti pilihan visual saja; harga TIDAK berubah | Verifikasi perilaku asli (harga paket "ArcadeNine Press" tanpa AI) dari sumber yang menampilkan screen ini; bila harga berubah, samakan perilakunya | Medium |
| 5 | ArcadeNine Press paywall | Latar — bentuk abstrak | Bentuk abstrak besar abu samar di belakang headline (bentuk persisnya tidak tercatat detail) | Bentuk blob CSS (radial-gradient abu + border-radius organik) sebagai pendekatan dekoratif | Bila bentuk aslinya teridentifikasi lebih detail dari capture, samakan kontur/posisinya | Medium |
| 6 | ArcadeNine Press paywall | Subtext | Research: "with 36% off on ArcadeNine Press's ArcadeNine Press features." — Fase 0: "36% off on ArcadeNine Press's ArcadeNine Press features." (tanpa "with") | Mengikuti research: "with 36% off on ArcadeNine Press's ArcadeNine Press features." (frasa "36% off" ungu) | Verifikasi ulang di capture ScreenShelf: apakah kata "with" ada di awal subtext; samakan dengan yang teramati | Medium |
| 7 | ArcadeNine Press paywall | Ikon fitur | Ikon pena / bohlam / bel-awan — hanya jenisnya yang tercatat; detail bentuk ikon tidak terverifikasi | Ikon garis SVG sederhana (pena, bohlam, bel) yang paling mirip | Bila detail ikon teridentifikasi dari capture (mis. ikon ketiga bel atau awan), ganti dengan bentuk yang tepat | Low |
| 8 | ArcadeNine Press paywall | Warna & tipografi | Hex adalah perkiraan visual dari capture ScreenShelf; tidak ada nama font yang dipublikasikan | Replika memakai hex perkiraan yang sama dari spesifikasi; font sistem (-apple-system / system sans / system sans) sebagai pendekatan | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet. Bila nama font teridentifikasi dari sumber tepercaya, ganti | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Arsitektur: SATU screen portrait aplikasi iOS (bukan website, bukan multi-halaman), tanpa frame ponsel.
- Bar atas: kontrol tersegmentasi pill "ArcadeNine Press | ArcadeNine Press + AI" dengan "ArcadeNine Press + AI" terpilih (gradien ungu, teks putih) + tombol tutup X.
- Headline: "Be more productive with ArcadeNine Press" — bold, besar, rata kiri, hitam.
- Subtext: "with 36% off on ArcadeNine Press's ArcadeNine Press features." — frasa "36% off" berwarna ungu, sisanya abu.
- Daftar fitur: satu kartu putih, tiga baris sekaligus (bukan accordion/carousel), divider tipis antar baris, masing-masing dengan badge pill ungu "AI".
- Fitur 1: "Personalized Reflections" — "Get custom prompts based on your focuses by Seneca, Marcus Aurelius, and more".
- Fitur 2: "Reflective Analysis" — "Use AI to analyze your entries, uncover patterns and get follow-up prompts".
- Fitur 3: "Smart Notifications" — "Get personalized notifications based on your…" (terpotong, sesuai capture).
- Blok harga: "Yearly + AI" / "$99.99 annually ($8.33/month)" / "Cancel anytime" — snapshot 22 Nov 2026.
- CTA: tombol gradien ungu dengan tombol lingkaran putih kecil (sparkle) yang tumpang tindih di tepi atasnya.
- Yang TIDAK ADA tetap tidak ada: tidak ada status bar iPhone, logo, tab bar, form, pencarian, newsletter, "free trial" sebagai teks screen, popup, banner cookie, footer, tautan legal, video/audio/peta/3D, pagination, atau tombol "back to top".

## Sisa pekerjaan verifikasi
9. Perbandingan berdampingan LIVE (replika vs aplikasi asli) belum dilakukan pada pass ini — dan tidak bisa dilakukan selama situs/aplikasi live ArcadeNine Press tidak dapat diverifikasi. Lakukan bila sumber live tersedia.
10. Observasi ulang capture ScreenShelf untuk menutup item 1, 2, 3, 4, 6 (label CTA, kelanjutan deskripsi Smart Notifications, isi di bawah CTA, perilaku klik "ArcadeNine Press", kata "with" di subtext).

## Batasan yang jujur
- Isi di balik paywall (isi ArcadeNine Press aplikasi): tidak teramati, tidak ditiru — screen ini sendiri adalah paywall.
- Data live: harga "$99.99 annually ($8.33/month)" adalah SNAPSHOT 22 Nov 2026, bukan harga live.
- Foto/gambar berhak cipta: tidak ada foto di screen ini; bentuk abstrak latar dibuat sebagai gradien/bentuk CSS (item 5).
- Perilaku di ukuran layar ponsel lain tidak terverifikasi — ditulis "unverified" di spesifikasi, bukan ditebak.
- Tidak ada observasi live (animasi/interaksi) — semua fakta bersumber dari capture + deskripsi ScreenShelf.
