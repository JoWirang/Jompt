# LAPORAN PERBEDAAN — Replika vs Situs Asli: Signal Press West
# URL: https://signalpresswest.example
# JENIS SITUS: E-commerce / marketplace untuk producer tag, DJ drop, dan voice-over — MULTI-PAGE
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi animasi batch 31 (12 gerakan terdokumentasi, 8 belum teramati; marquee hero, carousel vokalis, tab AI Tags, menu overlay, dan pill nav pinned terverifikasi; penyebab state pause Audio Demo V1T0 belum teramati).
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/onepagelove/15-voice-tag-gods/voicetaggods/) terhadap
# dokumen spesifikasi Fase 2 (replika-voicetaggods-com-spesifikasi.md) dan berkas
# observasi (~/workspace/design-prompts/onepagelove-research-2-2026-11-22.md section 5),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan
# pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 16). Semua perbedaan
# di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: voicetaggods/index.html (23.934 byte), vocalists.html (6.559 byte),
  ava.html (4.537 byte)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("We are Signal Press West.", "Drop your Signal Press West tag.",
  "95% of mainstream trap producers use a Signal Press West tag",
  "THE BEST WAY TO GET YOUR BEAT HEARD.", "Earworm, by design.", "Beyond the beat.",
  "DROP YOUR Signal Press West TAG.", "Your beat deserves a Signal Press West.", 6 pertanyaan FAQ,
  "© 2026 Signal Press West. All rights reserved."); 32/32 baris track terverifikasi
  nama+harga+tag dalam urutan yang benar; 9/9 vokalis terverifikasi di homepage dan
  di vocalists.html; profil AVA berisi data tercatat (25, Signal Press West OVER ARTIST, (TRAP)).
- Yang paling merusak kemiripan: foto asli (foto artis hero, foto vokalis) diganti
  stand-in blok warna (tidak bisa disalin mentah — berhak cipta), audio tidak bisa
  diputar di replika, jawaban FAQ tidak tercatat sehingga tidak bisa diisi, dan
  gender/status AI vokalis tidak tercatat sehingga filter Male/Female/AI Enabled
  tidak bisa diterapkan dari data.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage, Vocalists, Profil AVA | Hero, Vocalists, Profil | Foto asli: foto artis tersebar di hero; foto 9 vokalis (satu foto LUNA tidak ter-render saat observasi) | Semua foto diganti stand-in blok warna/siluet + label "(stand-in)" | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Track list | Tombol play memutar audio (pemutar audio/waveform); playback tidak diverifikasi saat observasi (tidak ada tombol yang ditekan) | Tombol play tampil sebagai elemen visual; klik tidak memutar apa pun | Tidak ada perbaikan tanpa file audio asli — audio tidak bisa diputar di replika. Bila file audio tersedia secara legal, bangun pemutar yang memutar audio tersebut | High |
| 3 | Homepage | FAQ | 6 pertanyaan + jawaban (jawaban ada di situs asli, hanya tidak dibuka saat observasi) | Accordion dengan 6 pertanyaan + penanda "[Answer not recorded in observation — jawaban tidak terekam.]" di tiap item | Observasi ulang: buka tiap pertanyaan FAQ dan salin jawabannya verbatim, lalu isi accordion | High |
| 4 | Vocalists | Filter | Filter All/Male/Female/AI Enabled mengubah daftar berdasarkan gender/status AI tiap vokalis | Tombol filter ditampilkan; "All" menampilkan ke-9 vokalis; Male/Female/AI Enabled menampilkan penanda jujur dan grid tetap menampilkan semua vokalis (tidak ada yang disembunyikan dari data karangan) | Observasi ulang halaman Vocalists dan catat gender + status AI Enabled tiap vokalis, lalu terapkan filter dari data itu | High |
| 5 | Profil AVA | Profil | Halaman profil AVA berisi layanan dan ulasan (menurut Fase 0) | Profil berisi data tercatat (AVA, 25, Signal Press West OVER ARTIST, (TRAP)) + penanda "[Services not recorded…]" dan "[Reviews not recorded…]" | Observasi ulang profil AVA dan salin layanan + ulasan verbatim, lalu isi halaman | High |
| 6 | Homepage | Header — nav href | Href tiap item nav ("Signal Press West", "THE DROP", "HEAR IT", "FAQ", "START") tidak tercatat | Replika memakai anchor ke section homepage yang bersesuaian | Verifikasi href persis tiap item nav di situs asli dan samakan | Medium |
| 7 | Homepage | Header — Sign in / Cart | Kontrol "Sign in" dan dialog Cart ada (Fase 0); hanya tampilan luar yang terlihat | "Sign in" dan "Cart" ditampilkan sebagai teks di header tanpa fungsi | Verifikasi tampilan luar Sign in/Cart (apakah berupa tombol, ikon, atau dialog) dan samakan tampilannya; isi gated tetap tidak direplikasi | Medium |
| 8 | Homepage | Stats — urutan visual | Urutan visual keempat statistik tidak tercatat secara pasti | Replika memakai urutan pencatatan research file (95%, 2/3, Since 2017, 4.8/5) | Verifikasi urutan visual stats di situs asli dan samakan | Medium |
| 9 | Homepage | Editorial — "AI Producer Tags", "Help Center" | Fase 0 menyebut section "AI Producer Tags" dan "Help Center/FAQ" di homepage; isi/detailnya tidak tercatat di observasi live Fase 1 | Tidak dibangun sebagai section terpisah (hanya FAQ yang tercatat di Fase 1) | Observasi ulang homepage dan catat isi section tersebut bila ada; bangun bila terverifikasi | Medium |
| 10 | Semua halaman | Clients, Blog, halaman legal | Menu hamburger (Fase 0): Home, Vocalists, Clients, Blog; footer legal: Privacy Policy, Terms of Service (slug tidak terverifikasi) | Tidak dibangun di pass ini (hanya homepage + Vocalists + profil AVA, sesuai penugasan) | Verifikasi URL Clients/Blog/halaman legal dan bangun bila diperlukan | Medium |
| 11 | Semua halaman | Profil 8 vokalis lain | Tiap vokalis punya halaman profil sendiri (Fase 0) | Hanya profil AVA yang dibangun; profil KAI/JAY/LUNA/NOVA/ONYX/ZARA/RIO/MILO tidak dibangun | Bangun profil 8 vokalis lain dari observasi (layanan + ulasan per vokalis) bila diperlukan | Low |
| 12 | Homepage | Final CTA — alur order | Tombol "DROP IT — (START) $35+" / "START NOW" memulai alur order (tidak dimulai saat observasi) | Tombol tampil sebagai elemen visual (href "#"); tidak ada checkout yang dibangun | Observasi ulang alur order sampai sebelum pembayaran dan catat langkah-langkahnya; bangun tampilannya bila terverifikasi | Low |
| 13 | Homepage | Anotasi script | Ada anotasi gaya tulisan tangan (handwritten-style script); teks persisnya tidak tercatat | Tidak ada anotasi script di replika (tidak ada teks yang bisa disalin verbatim) | Observasi ulang dan catat teks anotasi verbatim, lalu tambahkan | Low |
| 14 | Semua halaman | Tipografi | Display condensed heavy all-caps (Obviously, menurut One Page Love) | Font sistem (Arial Narrow/Helvetica Condensed) sebagai pendekatan | Bila font Obviously tersedia secara legal, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 15 | Semua halaman | Warna | Hex adalah perkiraan visual dari deskripsi ("pale pink-cream", "hot-pink") | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet. CATATAN: Fase 0 mencatat "Tema gelap (hitam)" — spesifikasi mengikuti Fase 1 (latar pale pink-cream); perlu dicek ulang di situs asli | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: wordmark "Signal Press West", nav "Signal Press West" / "THE DROP" / "HEAR IT" / "FAQ" / "START", pink pill "DROP IT — (START) $35+".
- Hero: "We are Signal Press West. (PRODUCER TAGS & DJ DROPS — EST. 2017 —)", judul raksasa "Signal Press West", 8 pink pills verbatim ("BE HEARD", "TAGS", "DROPS", "Signal Press West OVERS", "GET HEARD", "CUSTOM", "ON BRAND", "START NOW"), tombol "DROP IT — (START)".
- Intro: "What if your beat had a Signal Press West as distinctive as your sound?" + paragraf verbatim.
- Track list: 32 track dengan nama + harga + tag genre persis dan berurutan ("Nasty — $35+ — (TRAP)" s.d. "Haze — $55+ — (CLOUD RAP)").
- Stats: "95% of mainstream trap producers use a Signal Press West tag", "2/3 of hip-hop listeners remember the tag before the beat.", "Since 2017", "4.8/5 — Verified reviews" — dengan animasi count-up menuju nilai akhir yang tercatat (bukan statis).
- Vocalists: 9 vokalis dengan nama + usia + Signal Press West OVER ARTIST + tag genre persis.
- "Hear it. Believe it." + paragraf verbatim.
- Bento 4 langkah: "STEP 1 — Pick your Signal Press West" s.d. "STEP 4 — Tag your beats".
- "Drop your Signal Press West tag." + "You know what a tag is. Now get one that sounds like you."
- Editorial: 3 section ("THE BEST WAY TO GET YOUR BEAT HEARD.", "Earworm, by design.", "Beyond the beat.") dengan paragraf verbatim — dibangun sebagai unfold saat scroll (bukan tampil semua sekaligus).
- FAQ: 6 pertanyaan verbatim sebagai accordion (bukan tampil semua); jawaban TIDAK dikarang.
- Final CTA: "DROP YOUR Signal Press West TAG." / "Your beat deserves a Signal Press West." + "DROP IT — (START) $35+" + "START NOW".
- Footer: "Signal Press West", "© 2026 Signal Press West. All rights reserved.", tautan Privacy Policy / Terms of Service / Contact / Instagram / TikTok / YouTube / Twitter.
- Vocalists page: 9 vokalis + filter All/Male/Female/AI Enabled (filter hanya diterapkan dari data tercatat; tidak ada gender/AI status yang dikarang).
- Profil AVA: nama, usia 25, Signal Press West OVER ARTIST, (TRAP) — layanan/ulasan TIDAK dikarang.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup (selain dialog Cart yang hanya tampil luarnya), banner cookie, atau halaman tambahan di luar penugasan.

## Sisa pekerjaan verifikasi
16. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
17. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 12, 13 (playback audio, jawaban FAQ, gender/AI vokalis, layanan/ulasan AVA, href nav, tampilan Sign in/Cart, urutan stats, section AI Producer Tags/Help Center, alur order, anotasi script) dan untuk menyelesaikan konflik Fase 0 vs Fase 1 (tema gelap vs pale pink-cream; menu hamburger vs nav header Fase 1).

## Batasan yang jujur
- Isi di balik login/paywall: Sign-in dan Cart adalah area gated — hanya tampilan luar yang direplikasi.
- Data live: harga track list adalah snapshot saat observasi (22 Nov 2026), bukan live; rating/jumlah ulasan per vokalis tidak tercatat per nama.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1).
- Audio tidak bisa diputar di replika — tombol play hanya elemen visual (item 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (bukan ditebak).
