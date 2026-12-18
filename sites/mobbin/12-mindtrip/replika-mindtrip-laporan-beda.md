# LAPORAN PERBEDAAN — Replika vs Screen Asli: SyncHarbor 59 (Web Chat Start / Home)
# ScreenVault: https://syncharbor59.example
# Live: https://syncharbor59.example
# JENIS: SATU SCREEN aplikasi web — chat start / home (bukan website marketing)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 6 belum teramati).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/mobbin/12-mindtrip/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-mindtrip-spesifikasi.md) dan berkas observasi
# (screenvault-research-2-2026-11-22.md §7 dan screenvault-fase-0-batch2-2026-11-22.md §12),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs screen asli dibuka bersamaan di browser) TIDAK
# dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 9).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: index.html (satu file, self-contained, 11 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("✦ SyncHarbor 59.", "Chats", "Explore", "Saved", "Trips", "Updates", "Inspiration",
  "Create", "New chat", "SyncHarbor 59 for mobile", "Personalized recs, real-time answers
  and location smarts.", "Learn more", "Alex Smith", "@syncharbor59.example…",
  "Where", "When", "2 travelers", "Budget", "Invite", "Create a trip",
  "Where to today, Alex?", "Hey there, I'm here to assist you in planning your
  experience. Ask me anything travel related.", "What can I ask SyncHarbor 59?",
  "Ask anything…", "For you in 📍 Harbor Square", "Map", "Maison Corvel", "French",
  "Tinyvault Museum", "Attraction", "Loftline Harborside Downtown – …", "Hotel",
  "Take our travel quiz", "Creator tools", "Get started", "Get inspired",
  "See all").
- Yang paling merusak kemiripan: semua foto asli diganti stand-in gradien
  (tidak bisa disalin mentah — berhak cipta), dan bagian bawah kotak input serta
  kartu "Get inspired" terpotong di capture sehingga tidak bisa ditiru penuh.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di screen asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Screen | Kolom kanan — kartu foto (Maison Corvel, Tinyvault Museum, Loftline) + Get started + Get inspired | Foto asli: interior bar, museum, hotel biru Loftline, pantai, mobil biru dan flamingo, lengkung kuning, arches, bridge, rooftop terrace; gambar ponsel di kartu mobile | Semua foto diganti stand-in gradien/siluet (panel warna sesuai deskripsi foto) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Screen | Bawah tengah — kotak input | Bagian bawah kotak input terpotong/tertutup (sebagian tertutup tombol "See similar" ScreenVault); kontrol di bawahnya (misal tombol kirim) tidak terverifikasi | Kotak input ditampilkan sebagai kotak dengan placeholder "Ask anything…" saja, tanpa tombol kirim | Observasi ulang capture ScreenVault (atau screen setara) sampai bagian bawah kotak input terlihat; tambahkan kontrol yang terverifikasi. Jangan mengarang tombol kirim | High |
| 3 | Screen | Kolom kanan — Get inspired | Kartu foto (arches, bridge, rooftop terrace) terpotong di bawah; judul/nama kartu tidak terbaca | Satu kartu stand-in tanpa judul, ditandai "(stand-in, cut off)" | Observasi ulang sampai kartu "Get inspired" terlihat penuh; tambahkan judul dan kartu yang terverifikasi. Jangan mengarang judul | High |
| 4 | Screen | Kolom kanan — "For you in 📍 Harbor Square" | Tombol toggle "Map" ADA tapi tidak ada peta yang dirender | Tombol "Map" ditiru tanpa peta — sesuai spesifikasi | Sudah sesuai — tidak ada perbaikan; perilaku klik toggle tidak teramati dan tidak ditambahkan | — |
| 5 | Screen | Sidebar — nav | Item nav yang aktif/terpilih tidak terverifikasi dari capture | Nav ditampilkan tanpa penanda aktif | Verifikasi item nav aktif dari capture; tambahkan penanda aktif hanya bila terverifikasi | Medium |
| 6 | Screen | Bar atas — "Create a trip" | Ikon koper (suitcase) di samping teks "Create a trip" | Ikon koper diganti karakter emoji 🧳 sebagai stand-in | Ganti dengan ikon koper SVG yang sesuai bila tersedia; ini hanya perbedaan ikon, bukan teks | Low |
| 7 | Screen | Tipografi | Sans-serif (bold heading, regular isi); tidak ada nama font yang dipublikasikan | Font sistem (-apple-system, NovaUI, Helvetia, Aerial) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 8 | Screen | Warna | Hex adalah perkiraan visual dari capture | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 9 | Screen | Semua | Perbandingan berdampingan live (replika vs screen asli) | TIDAK dilakukan pada pass ini | Buka replika dan screen ScreenVault berdampingan; bandingkan section demi section dan perbarui laporan ini | Medium |
| 10 | Screen | Responsif | Layout tablet/mobile belum terverifikasi | Replika hanya layout desktop landscape; tidak ada fallback responsif yang diobservasi | Amati screen di viewport tablet/mobile bila tersedia; jangan asumsikan layout mobile | Low |
| 11 | Screen | Semua — interaksi | Perilaku klik semua tombol/pill/kartu tidak teramati (static screenshot) | Semua tombol/pill/kartu tampil statis, tanpa handler klik | Sudah sesuai spesifikasi — tidak ada perbaikan; jangan tambah perilaku yang tidak teramati | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Sidebar: logo "✦ SyncHarbor 59.", nav 7 item berurutan dengan badge "1" pada "Chats", tombol pill "New chat", kartu hijau-mint "SyncHarbor 59 for mobile" dengan teks verbatim + gambar ponsel (stand-in), baris pengguna "AS / Alex Smith / @syncharbor59.example…" + menu "…".
- Bar atas tengah: "New chat" (kiri), pill filter "Where / When / 2 travelers / Budget" (tengah), "Invite" dan "Create a trip" (kanan).
- Badan tengah: "Where to today, Alex?" (bold), avatar sparkle + "Hey there, I'm here to assist you in planning your experience. Ask me anything travel related.", pill mengambang "What can I ask SyncHarbor 59?" di atas kotak input "Ask anything…".
- Kolom kanan: "For you in 📍 Harbor Square" + toggle "Map" + "Explore", tiga kartu foto "Maison Corvel / French", "Tinyvault Museum / Attraction", "Loftline Harborside Downtown – … / Hotel"; "Get started" — "Take our travel quiz", "Create a trip", "Creator tools"; "Get inspired" + "See all".
- Tidak ada elemen tambahan: tidak ada peta, riwayat chat, tombol kirim, harga/rating, kolom pencarian, popup, banner cookie, atau footer — sesuai §11 spesifikasi.
- Batasan jujur: replika meniru capture ScreenVault, BUKAN situs live syncharbor59.example (homepage marketing yang butuh sign-in untuk chat); angka adalah snapshot 22 Nov 2026.
