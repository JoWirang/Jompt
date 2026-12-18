# LAPORAN PERBEDAAN — Replika vs Situs Asli: VergeCloud Studio (game)
# URL: https://vergecloudstudio.example
# JENIS SITUS: Lain-lain — game web yang bisa dimainkan (SATU halaman)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 6 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi pilot animasi 22 Nov — 12 baris (8 Terverifikasi: crowd walk, speech bubble, koin, money counter ~$105M/detik, timer ELAPSED + bar merah, modal tutorial 5 langkah, state "Noticed"; 4 BELUM TERAMATI: hover START/TUTORIAL, Space menu, fee −/+, distraction 1–9); semua durasi/easing tetap "tidak tercatat" (DevTools tidak bisa dibuka di pilot); konflik dicatat di §12 spesifikasi/prompt — klaim lama "START/TUTORIAL tidak pernah ditekan, tidak ada animasi crowd terverifikasi" sudah tidak berlaku untuk animasi.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/awwwards/17-dont-look-up/dontlookup-app/index.html)
# terhadap dokumen spesifikasi Fase 2 (replika-dontlookup-app-spesifikasi.md) dan
# berkas observasi (awwwards-research-3-2026-11-22.md bagian 7 + Fase 0 bagian 7),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK
# dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 10).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: dontlookup-app/index.html (satu halaman, self-contained, ~12 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup). Sintaks JS: bersih (node --check).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("THEY ARE ORGANISING", "$0", "—", "TARGET $1 TRILLION", "0:00", "ELAPSED",
  "A DISTRACTION", "5%", "FEE", "working it out…", "Inspect the crowd",
  "Pause and read the tutorial", "AT YOUR FEET", "0", "looking up",
  "recruiting others", "YELLOW MEANS THEY HAVE NOTICED — DROP IT ON THEM",
  "SPACE MENU · 1–9 PICK · ESC CANCEL · ↑↓ FEE",
  "Made with FGD fonts, download here", "vergecloudstudio.example",
  "You are very rich, very tall, and standing on quite a lot of people.",
  "VergeCloud Studio", "START", "TUTORIAL", "LOADING ..", "Count me", "No thanks",
  "Google Analytics").
- Yang paling merusak kemiripan: logika game penuh TIDAK direplikasi 1:1 dari
  observasi tertulis — START dan TUTORIAL tidak pernah ditekan saat observasi,
  jadi gameplay, animasi crowd, dan perilaku fee tidak terverifikasi; visual
  scene game tidak pernah terlihat (tidak ada screenshot untuk tab ini), jadi
  canvas replika dibiarkan kosong (off-white) sebagai stand-in yang jujur.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Scene game (canvas) | Game berbasis canvas dengan karakter animasi: crowd, figur pemain yang sangat tinggi berdiri di atas orang-orang, state kuning "noticed" (per deskripsi Awwwards + Fase 0) | Canvas kosong (off-white, tanpa gambar apa pun) — scene TIDAK digambar karena tidak pernah terlihat secara visual di sesi observasi | Observasi ulang situs live dengan screenshot yang berhasil: tangkap tampilan crowd, figur pemain, dan state kuning; baru bangun scene dari tangkapan itu. Jangan mengarang figur/crowd dari deskripsi saja | Critical |
| 2 | Homepage | Logika game | Game yang bisa dimainkan: distraction dipilih (1–9), fee memengaruhi game, wealth bertambah dari $0 menuju TARGET $1 TRILLION, "THEY ARE ORGANISING" / "AT YOUR FEET" berubah saat dimainkan, ada kondisi menang/kalah dan state level/skor | START hanya memulai timer elapsed (0:00 menghitung naik); $ counter tetap $0; "AT YOUR FEET" tetap 0; tidak ada mekanisme earning, menang/kalah, atau level/skor — karena tidak satu pun terobservasi | Observasi ulang dengan MEMAINKAN game: tekan START, catat bagaimana $ bertambah, apa yang dilakukan tiap distraction, bagaimana fee bekerja, dan kondisi menang/kalah; baru bangun logikanya | Critical |
| 3 | Homepage | Tutorial | Tutorial berisi isi tertentu (Awwwards menyebut "3 tutorial (UI Components)") | Tombol TUTORIAL dan "Pause and read the tutorial" ada (verbatim) tetapi tidak membuka apa pun — isi tutorial TIDAK dibuka saat observasi, jadi tidak ada konten yang dikarang | Buka tutorial di situs live, salin isinya verbatim, lalu bangun tampilannya | High |
| 4 | Homepage | Inspect the crowd | "Inspect the crowd" menampilkan sesuatu (isi/tampilan tidak tercatat) | Tombol ada (verbatim) tetapi tidak melakukan apa pun — tampilannya tidak terobservasi | Tekan "Inspect the crowd" di situs live, catat tampilannya, lalu bangun | High |
| 5 | Homepage | Fee −/+ | Tombol "−" (Lower the fee) dan "+" (Raise the fee) mengubah fee dengan langkah dan efek tertentu | Tombol mengubah tampilan fee ±1% — langkah 1% ini ASUMSI/PENDEKATAN, bukan nilai terobservasi; efek fee ke game tidak dibangun | Tekan tombol fee di situs live, catat langkah perubahannya (dan apakah ada batas) serta efeknya ke game; ganti pendekatan dengan nilai asli | High |
| 6 | Homepage | Gambar judul | Gambar judul "VergeCloud Studio" (gambar, bukan teks — isinya tidak terlihat) | Judul dirender sebagai teks besar "VergeCloud Studio" (tebal, condensed, uppercase) — gambar asli tidak bisa disalin mentah dan tidak terlihat di observasi | Tangkap gambar judul asli dari situs live; bila berhak cipta, pakai pengganti paling mirip dan catat tetap sebagai perbedaan | Medium |
| 7 | Homepage | Cookie/analytics | Kotak opt-in cookie/analytics kiri-bawah ("Count me / No thanks", Google Analytics) — teks lengkap kotak tidak tercatat | Kotak kiri-bawah berisi label "Google Analytics" + tombol "Count me" / "No thanks" (verbatim); tanpa kalimat penjelasan, karena kalimatnya tidak tercatat | Observasi ulang dan salin teks lengkap kotak cookie verbatim, lalu lengkapi | Medium |
| 8 | Homepage | Tipografi | HUD dan judul dalam typeface tebal, condensed, uppercase; situs menyatakan "Made with FGD fonts" — tidak ada nama font spesifik yang terverifikasi | Font sistem (Arial Narrow / Franklin Gothic Medium / Arial, bold) sebagai pendekatan | Bila nama font FGD spesifik teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 9 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query ≤700px: padding mengecil, tombol fee mengecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 10 | Homepage | Warna | Palet Awwwards #F4F3EF / #14140F; tidak ada warna lain yang terverifikasi visual, termasuk hex kuning state "noticed" | Replika memakai #F4F3EF / #14140F saja; state kuning tidak divisualkan (hanya teks instruksinya) | Verifikasi warna scene dan hex kuning dari screenshot live; jangan klaim hex perkiraan sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Arsitektur: SATU halaman, tanpa menu, tanpa navigasi footer, tanpa halaman lain — sesuai Fase 0.
- Baris status atas: "THEY ARE ORGANISING" / "$0" / "—" / "TARGET $1 TRILLION" / "0:00" / "ELAPSED" — semua verbatim, urutan sesuai DOM.
- Panel distraction/fee: "A DISTRACTION" / "5%" / "FEE", tombol "−" dan "+", status "working it out…" — verbatim.
- Tombol "Inspect the crowd" dan "Pause and read the tutorial" — verbatim, ada.
- "AT YOUR FEET" / "0" / "looking up" / "recruiting others" — verbatim.
- Instruksi "YELLOW MEANS THEY HAVE NOTICED — DROP IT ON THEM" — verbatim.
- Baris kontrol "SPACE MENU · 1–9 PICK · ESC CANCEL · ↑↓ FEE" — verbatim, termasuk "·" dan "↑↓".
- Kredit "Made with FGD fonts, download here" — verbatim, "here" menaut ke vergecloudstudio.example.
- Tagline "You are very rich, very tall, and standing on quite a lot of people." — verbatim.
- Tombol "START" dan "TUTORIAL" + indikator "LOADING .." — verbatim.
- Kotak opt-in kiri-bawah dengan "Count me" / "No thanks" + "Google Analytics" — ada.
- Palet #F4F3EF / #14140F dipakai sebagai latar/teks.
- Yang TIDAK ADA tetap tidak ada: tidak ada menu, footer, form, harga, login/paywall, video, audio, peta, embed 3D, newsletter, atau halaman legal.
- Tidak ada teks yang diparafrase, tidak ada angka yang diubah ("$0", "$1 TRILLION", "5%", "0:00", "0" semua sesuai catatan observasi).

## Sisa pekerjaan verifikasi
11. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
12. Observasi ulang dengan MEMAINKAN game (tekan START dan TUTORIAL, tekan "Inspect the crowd", ubah fee, mainkan sampai $ berubah) untuk menutup item 1–5, plus tangkapan screenshot scene game yang berhasil.
13. Observasi ulang teks lengkap kotak cookie (item 7) dan layout tablet/mobile (item 9).

## Batasan yang jujur
- Logika game penuh tidak direplikasi 1:1 dari observasi tertulis: START dan TUTORIAL TIDAK pernah ditekan saat observasi, jadi gameplay, animasi crowd, dan perilaku fee TIDAK terverifikasi — jangan mengarang aturan mainnya. Replika ini meniru layar judul + state game awal sebaik mungkin dari catatan tertulis; state game yang tidak terobservasi ditandai sebagai pendekatan (fee ±1%, timer berjalan setelah START) dan dicatat di sini.
- Visual scene game tidak terverifikasi: crowd, figur pemain, dan state kuning "noticed" TIDAK terlihat di sesi observasi (auto view tidak mengembalikan screenshot/gambar untuk tab ini). Canvas replika dibiarkan kosong secara sengaja, bukan diisi karangan.
- Data live: timer elapsed dan wealth counter adalah dinamis di situs asli; di replika, timer berjalan setelah START (nilai awal "0:00" sesuai observasi) dan $ counter tetap "$0" karena tidak ada mekanisme earning yang terobservasi.
- Gambar berhak cipta: gambar judul "VergeCloud Studio" tidak disalin mentah — replika memakai teks judul sebagai pengganti dan mencatatnya sebagai perbedaan (item 6).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 9), bukan ditebak.
