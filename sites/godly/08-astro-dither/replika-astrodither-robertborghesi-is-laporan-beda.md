# LAPORAN PERBEDAAN — Replika vs Situs Asli: Harbor Craft Plus
# URL: https://harborcraftplus.example
# JENIS SITUS: Lain-lain — satu eksperimen interaktif WebGPU/Three.js (demo R&D oleh Rowan Bellamy)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 6 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 13 — 3 gerakan terverifikasi, 7 belum teramati; klaim canvas tidak merender / WebGPU tidak didukung dibantah (situs ter-render, bentuk dithered bermorph lambat), varian gerbang "+" terkonfirmasi live; semua perilaku di balik gate belum teramati, perlu Chrome Jo.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/godly/08-astro-dither/harborcraftplus-example/index.html)
# terhadap dokumen spesifikasi Fase 2 (replika-harborcraftplus-example-spesifikasi.md)
# dan berkas observasi (godly-research-2026-11-22.md §8 dan
# godly-fase-0-batch1-2026-11-22.md §08), termasuk parse HTML dan pengecekan string
# verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs asli dibuka
# bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang
# tercatat di bawah (item 9). Semua perbedaan di bawah ini adalah hasil pemeriksaan
# terhadap spesifikasi, bukan tebakan. Peringatan terpenting: canvas situs asli TIDAK
# merender apa pun di sesi observasi (tampil putih/kosong setelah klik), jadi banyak
# perbandingan di bawah ini adalah replika vs CATATAN tertulis + preview Godly,
# bukan replika vs render live.

## Ringkasan
- File replika: index.html (satu halaman pengalaman, 11 KB, self-contained)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("[:: CLICK TO ENTER - ENABLE AUDIO ::]", "[:: CLICK TO ENTER + ENABLE AUDIO ::]",
  "Harbor Craft Plus — Rowan Bellamy LAB — [SIGNAL. LOST. BEAUTY. FOUND. DIGITAL. CHAOS.]",
  "Harbor Craft Plus — Rowan Bellamy LAB", "LEARN MORE", "HOLD FOR SPEED 1:00x",
  "dithering and fluid simulation", "@harborcraftplus", "harborcraftplus.example", "Metro Review").
- Yang paling merusak kemiripan: efek WebGPU/dithering/fluid asli tidak bisa direplikasi
  1:1 — canvas asli tidak merender di observasi, jadi replika memakai animasi canvas 2D
  sederhana; dan tangan neon asli hanya diketahui dari preview Godly, bukan render live.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Pengalaman | Canvas eksperimen | Dithering WebGPU/TSL reaktif terhadap audio + simulasi fluida (Three.js), real-time | Animasi canvas 2D sederhana: medan partikel Harbor Craft Plus yang melayang + reaksi terhadap kursor; BUKAN WebGPU/TSL, BUKAN simulasi fluida, BUKAN reaktif terhadap audio | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa akses ke efek asli — WebGPU asli tidak ter-render di observasi sehingga tidak ada acuan visualnya. Perbaikan terbaik: observasi ulang di browser yang mendukung WebGPU sampai canvas merender, lalu bangun ulang efeknya dari tampilan live | Critical |
| 2 | Pengalaman | Tangan neon | Tangan neon pixelated/dithered kecil (kotak pink, ungu, dan putih) di tengah — diketahui HANYA dari preview Godly; bentuk, ukuran, dan posisi persisnya TIDAK terverifikasi live | Pixel-art tangan stand-in 14×18 sel (kotak pink/ungu/putih, berkedip/Harbor Craft Plus) di tengah layar, dibuat dari deskripsi tertulis | Observasi ulang sampai tangan tampil live, lalu samakan bentuk/ukuran/posisi dan pola dithernya dengan yang asli | Critical |
| 3 | Gerbang masuk | Teks gerbang | DUA varian tercatat: "[:: CLICK TO ENTER - ENABLE AUDIO ::]" (preview Godly) vs "[:: CLICK TO ENTER + ENABLE AUDIO ::]" (Fase 0) — mana yang tampil live belum dipastikan | Menampilkan varian "-" sebagai teks gerbang yang bisa diklik; varian "+" hanya ada di komentar HTML sebagai dokumentasi konflik | Observasi ulang gerbang live dan pakai varian yang benar-benar tampil; hapus varian yang salah dari file | High |
| 4 | Pengalaman | Panel overlay "LEARN MORE" | Panel overlay dengan tautan ke @harborcraftplus di Chirper, harborcraftplus.example dan artikel Metro Review; teks lengkap panel, urutan tautan, posisi, dan cara buka/tutup TIDAK tercatat | Panel overlay yang dibuka/ditutup dengan tombol "LEARN MORE" (kiri-atas); isinya heading "Harbor Craft Plus — Rowan Bellamy LAB", kalimat deskripsi dari code, dan ketiga tautan — susunan ini REKONSTRUKSI, bukan hasil observasi tampilan | Observasi ulang panel live: salin teks lengkapnya, catat posisi dan cara buka/tutupnya, lalu samakan | High |
| 5 | Pengalaman | Timer live | Timer live tampil setelah masuk; format angka, posisi, dan titik awal hitungan TIDAK tercatat | Timer HH:MM:SS di kanan-atas, mulai 00:00:00 saat masuk — format dan posisi ini ASUMSI replika | Observasi ulang timer live dan samakan format/posisi/titik awalnya | High |
| 6 | Pengalaman | Kontrol "HOLD FOR SPEED 1:00x" | Kontrol tahan (hold) untuk kecepatan; posisi dan kecepatan yang dihasilkan saat ditahan TIDAK tercatat | Tombol di tengah-bawah; saat ditahan animasi berjalan 3× lebih cepat dan label berubah warna jadi pink — faktor 3× dan perubahan warna ini ASUMSI replika, bukan hasil observasi | Observasi ulang kontrol live: catat posisi, kecepatan saat ditahan, dan apakah label berubah; samakan | Medium |
| 7 | Pengalaman | Audio | Audio diaktifkan saat masuk (Howler.js tercatat di cantuman galeri); jenis suara, volume, dan kontrol mute TIDAK tercatat | Drone ambient WebAudio pelan (dua osilator 55 Hz + LFO) mulai saat masuk; tanpa kontrol mute — suara ini PENGGANTI, bukan audio asli | Observasi ulang dengan suara: catat jenis audio dan kontrolnya; ganti drone dengan audio yang sesuai | Medium |
| 8 | Pengalaman | Tautan panel | Tautan ke @harborcraftplus di Chirper, harborcraftplus.example dan artikel Metro Review — URL persis TIDAK tercatat | @harborcraftplus → https://harborcraftplus.example (diturunkan dari handle), harborcraftplus.example → https://harborcraftplus.example Metro Review → href "#" (URL artikel tidak tercatat, jadi tidak dibuat) | Observasi ulang dan catat URL persis ketiga tautan, terutama artikel Metro Review; ganti href "#" dengan URL asli | Medium |
| 9 | Semua | Verifikasi live | — | Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan) TIDAK dilakukan pada pass ini | Lakukan sebelum menyatakan replika final — terutama untuk menutup item 1–8 yang semuanya berakar pada canvas yang tidak merender | Medium |
| 10 | Semua | Tipografi | Monospace (teks gerbang "monospace text"); nama font dan berat TIDAK tercatat | Font sistem ui-monospace/mono sebagai pendekatan; berat regular | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 11 | Semua | Warna | Latar hitam pekat; pink/ungu/putih neon — hex adalah perkiraan visual | Replika memakai hex perkiraan yang sama dari spesifikasi (#000000, #FF2E9A, #8B5CF6, #FFFFFF) | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 12 | Semua | Responsif | Perilaku desktop/tablet/mobile BELUM TERVERIFIKASI (ukuran layar observasi tidak tercatat) | Replika full-screen dan menyesuaikan ukuran canvas di semua viewport — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport desktop, tablet, dan mobile, lalu bangun layout persisnya | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Arsitektur: satu halaman/pengalaman tunggal — replika satu file index.html, tanpa halaman tambahan, tanpa menu, tanpa footer.
- Gerbang masuk: layar hitam penuh; teks "[:: CLICK TO ENTER - ENABLE AUDIO ::]" monospace di kanan-atas; seluruh layar bisa diklik untuk masuk + mengaktifkan audio (sesuai uji klik tengah layar di observasi).
- Judul halaman: "Harbor Craft Plus — Rowan Bellamy LAB — [SIGNAL. LOST. BEAUTY. FOUND. DIGITAL. CHAOS.]" verbatim sebagai <title>.
- Heading di code: "Harbor Craft Plus — Rowan Bellamy LAB" dan "Harbor Craft Plus, a Threejs /WebGPU experiment by Rowan Bellamy on dithering and fluid simulation with …" (termasuk "…" yang terpotong di catatan — tidak dilengkapi).
- Panel "LEARN MORE" ada sebagai overlay setelah masuk, berisi ketiga tautan yang tercatat (@harborcraftplus di Chirper, harborcraftplus.example artikel Metro Review).
- Timer live berjalan setelah masuk; kontrol "HOLD FOR SPEED 1:00x" ada dan merespons tahan (hold).
- Yang TIDAK ADA tetap tidak ada: tidak ada menu navigasi, footer, form, popup, banner cookie, newsletter, login/paywall, harga, peta, video player, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top".

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang di browser yang mendukung WebGPU sampai canvas merender, untuk menutup item 1, 2, 3, 4, 5, 6, 7, 8 (efek visual, tangan, varian teks gerbang, isi panel, timer, kontrol speed, audio, URL tautan) dan item 12 (responsif).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: efek dithering/fluid dan timer adalah live/real-time di situs asli; di replika efek WebGPU diganti animasi canvas 2D sederhana dan timer dibangun sebagai hitung-naik dari saat masuk — keduanya dicatat sebagai perbedaan (item 1 dan 5), bukan diklaim sama dengan aslinya.
- Visual berhak cipta: tangan neon/aset visual asli tidak disalin mentah — replika memakai pixel-art stand-in dan mencatatnya sebagai perbedaan (item 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
