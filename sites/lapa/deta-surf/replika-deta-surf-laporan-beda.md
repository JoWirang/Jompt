# LAPORAN PERBEDAAN — Replika vs Situs Asli: Metrik Works (metrikworks.example)
# URL: https://metrikworks.example
# JENIS SITUS: SaaS / dashboard landing page (notebook / browser AI, "Metrik Works")
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:30 WIB
# Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL dari tema navy gelap (Fase 0), bukan
# nilai dari stylesheet. Tidak ada hex atau nama font yang dipublikasikan di sumber
# mana pun (ditegaskan catatan Tole).
# KONFLIK SUMBER: Tole vs Fase 0 berbeda pada tema (terang vs navy gelap) dan pada
# ada/tidaknya quote/testimonial di homepage. Build mengikuti FASE 0 (observasi
# browser live, paling baru) untuk kedua konflik itu — lihat item 1, 2, 3.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/lapa-ninja/03-deta-surf/deta-surf/) terhadap
# dokumen spesifikasi Fase 2 (replika-deta-surf-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + lapa-fase-0-batch1-2026-11-22.md), termasuk parse HTML dan
# pengecekan string verbatim otomatis (rendered text + atribut). Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK
# dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 17).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live 23 Nov (9 gerakan terverifikasi, 4 belum teramati, 0 TIDAK terverifikasi); konflik tema & testimonial terselesaikan live — build perlu perbaikan (tema terang, section testimonial, animasi typewriter).

## Ringkasan
- File replika: index.html (homepage), faq.html (FAQ), students.html (halaman
  "Page not found" sesuai perilaku live /students)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada
  di index.html (H1 "Elevate your thinking", subhead terpotong "...stream of thou…",
  "Metrik Works becomes Open Source", keempat feature statement dengan copy lengkap,
  "Wait — There's More" / "Find your curiosity.", "Join the open Beta for Metrik Works now.",
  "felix notebook", "handcrafted in the heart of Berlin", "Waitlist",
  "Download the app") dan di faq.html (H1 "Frequently Asked Questions" + kedua
  Q&A lengkap verbatim), dan "Page not found" di students.html.
- "Ask anything or navigate..." terkonfirmasi ada sebagai placeholder input hero
  (atribut, bukan text node — parser teks tidak menangkap atribut; dicek terpisah
  dengan grep: 2 kemunculan, label + placeholder).
- Cek negatif lolos: subhead lengkap "stream of thought" muncul 0× di rendered text
  (hanya 1× di dalam komentar HTML index.html yang mendokumentasikan konflik sumber);
  deskripsi galeri lama "Metrik Works puts you at the center of your digital life" 0×;
  press quote Fast Company/XDA 0×; heading testimonial "What people are saying
  about Metrik Works" 0×; "Join the Beta" (tombol header rekonstruksi Tole) 0×;
  "how it works" / "Read the docs" (rekomendasi audit Tole) 0×; kalimat 404
  karangan "does not exist" 0× (sudah dihapus sebelum selesai).
- Yang paling merusak kemiripan: dua konflik sumber yang belum diputuskan
  (tema terang vs navy gelap; quote/testimonial ada vs tidak ada) dan banyak detail
  yang tidak tercatat di kedua sumber (label nav, bentuk wordmark, posisi strip
  pengumuman, isi visual produk, isi halaman Message from the Team/Legal, alur
  Waitlist/Download app, layout tablet/mobile).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Tema keseluruhan | KONFLIK SUMBER: catatan Tole mendeskripsikan halaman TERANG, airy, minimal (light background, dark text); Fase 0 (browser live) menyatakan tema NAVY GELAP | Tema navy gelap (mengikuti Fase 0); semua hex perkiraan visual | Observasi ulang live dengan screenshot dan putuskan tema yang benar; bila ternyata terang, ganti seluruh palet + perkiraan hex | Critical |
| 2 | Homepage | Press quotes | KONFLIK SUMBER: catatan Tole (text fetch live) memverifikasi dua press quote di bawah hero — Fast Company ("The new Metrik Works browser shows why everyone's trying to connect AI to the web" + "...research you do around [your browser tabs], there's nothing else like it.") dan XDA Developers ("Its main selling point is AI (I know, I know, bear with me), but in a way that actually makes sense.") | Blok press quote TIDAK dibangun (mengikuti Fase 0: "Tidak ada testimonial/quote di homepage") | Observasi ulang live (scroll homepage penuh) dan putuskan; bila quote ada, bangun kedua kartu quote verbatim pada posisi yang benar | Critical |
| 3 | Homepage | Testimonials | KONFLIK SUMBER: catatan Tole mencatat heading "What people are saying about Metrik Works" sebelum beta CTA; Fase 0 menyatakan tidak ada testimonial/quote di homepage | Blok testimonial TIDAK dibangun (mengikuti Fase 0); isi testimonial juga tidak tercatat | Observasi ulang live; bila ada, salin isi tiap testimonial verbatim dan bangun; JANGAN karang nama/testimonial (generation prompt Tole menyuruh tiga kartu karangan — ditolak) | Critical |
| 4 | Homepage | Hero — subhead | KONFLIK SUMBER: text fetch Tole mencatat subhead lengkap "...directly into your stream of thought."; ekstraksi Fase 0 terpotong "...stream of thou…" | Subhead ditampilkan TERPOTONG "...stream of thou…" + penanda "[truncated as recorded — do not complete]" (mengikuti instruksi Fase 0) | Cek ulang live; bila kalimat lengkap terkonfirmasi, ganti penanda dengan kalimat lengkap verbatim | High |
| 5 | Homepage | Hero — visual produk | Visual produk besar (notebook-interface visual); isi persis screenshot TIDAK tercatat di kedua sumber | Mockup UI notebook (panel + garis skeleton, tanpa teks karangan) sebagai stand-in | Tidak ada perbaikan tanpa gambar asli — screenshot produk berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai screenshot asli berlisensi atau tangkapan layar observasi, dan catat tetap sebagai perbedaan | High |
| 6 | Homepage, FAQ | Header / navigasi | Header ada; label nav TIDAK terverifikasi di kedua sumber; CTA "Waitlist" dan "Download the app" terverifikasi ada | Header minimal: wordmark "Metrik Works", tautan Students + FAQ, CTA "Waitlist" + "Download the app" — penempatan adalah PENDEKATAN | Observasi ulang header dan catat label nav persis + posisi CTA; samakan | High |
| 7 | Homepage | Hero — H1 | KONFLIK TANDA BACA: Tole menulis "Elevate your thinking." (dengan titik) di tiga tempat; Fase 0 menulis "Elevate your thinking" (tanpa titik) | "Elevate your thinking" tanpa titik (mengikuti Fase 0) | Cek ulang live; samakan tanda baca bila berbeda | Medium |
| 8 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Semua hex adalah PERKIRAAN VISUAL (tema navy gelap Fase 0); font = system sans stack (tidak ada nama font yang dipublikasikan) | Tidak ada perbaikan tanpa sumber tepercaya — jangan klaim hex/font sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 9 | Homepage | Announcement | "Metrik Works becomes Open Source" tampil di halaman; posisi persis dan apakah itu tautan TIDAK tercatat | Strip teks biasa di bawah header, di atas hero (pendekatan) | Observasi ulang: posisi persis strip + apakah menaut ke repositori; samakan | Medium |
| 10 | Homepage | Beta CTA | Baris "Join the open Beta for Metrik Works now." + SATU aksi enrolment; bentuk persis aksi TIDAK tercatat | Baris + tombol "Waitlist" (pendekatan; CTA terverifikasi Fase 0) | Observasi ulang bentuk aksi enrolment (tombol? form email? tautan?); samakan | Medium |
| 11 | Homepage | "Wait — There's More" | Headline + "Find your curiosity."; isi lain section ini TIDAK tercatat | Hanya headline + baris itu | Observasi ulang section ini; bangun isi tambahan bila ada | Medium |
| 12 | FAQ | Halaman FAQ | H1 + Q&A; jumlah total Q&A TIDAK tercatat (hanya dua pertama terekam); model interaksi (accordion vs tampil semua) TIDAK tercatat | H1 + dua Q&A, semua jawaban tampil sekaligus | Observasi ulang /faq: salin semua Q&A verbatim + tentukan model interaksi (accordion/tampil semua); bangun sisanya | Medium |
| 13 | Semua halaman | Footer | "felix notebook", "handcrafted in the heart of Berlin", tautan X, Legal, FAQ, Message from the Team; URL persis (kecuali FAQ) TIDAK tercatat; penempatan "felix notebook" TIDAK tercatat | Footer tanpa heading kolom; "felix notebook" di atas baris Berlin (pendekatan); FAQ → faq.html; Legal/Message from the Team/X → "#" | Observasi ulang footer: URL tiap tautan + posisi "felix notebook"; bangun halaman Legal dan Message from the Team bila isinya tercatat | Medium |
| 14 | Students | /students | Tautan Students ADA di homepage, TAPI /students mengembalikan "Page not found" (dicek langsung, Fase 0); teks persis halaman itu TIDAK tercatat | Halaman minimal "Page not found" + tautan "Home" (tanpa isi karangan) | Observasi ulang isi persis halaman "Page not found" live; samakan bila ada teks tambahan | Low |
| 15 | Semua halaman | Alur Waitlist / Download app | CTA ada; langkah alur TIDAK teramati | Kedua CTA memakai href "#" (tidak mengarah ke alur sungguhan) | Amati alur (klik → apa?) tanpa mengirim form/menyelesaikan transaksi; bangun langkah yang teramati | Medium |
| 16 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: nav disembunyikan, kolom ditumpuk, prompt bar lebar penuh) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Hero: H1 "Elevate your thinking" (mengikuti Fase 0), subhead terpotong apa adanya
  ("...stream of thou…" + penanda, TIDAK dilengkapi), prompt bar
  "Ask anything or navigate..." sebagai input sungguhan berlabel (bukan gambar
  dekoratif), tanpa animasi mengetik.
- Announcement: "Metrik Works becomes Open Source".
- Feature statements: keempat blok dengan copy lengkap verbatim
  ("Generate personal notes from your media." + dua baris penjelasan;
  "Explore your interests from another level." / "Get the summary and the deep dive.";
  "Private and open." / "Metrik Works is designed to be both radically personal and open.";
  "All in one place." + paragraf lengkap).
- "Wait — There's More" / "Find your curiosity."; beta CTA
  "Join the open Beta for Metrik Works now."
- Footer: "felix notebook", "handcrafted in the heart of Berlin", tanpa heading kolom,
  tautan X, Legal, FAQ, Message from the Team.
- FAQ: H1 "Frequently Asked Questions" + kedua Q&A lengkap verbatim.
- Students: tautan ada; /students = "Page not found" (sesuai perilaku live).
- Tema navy gelap; Inggris saja; tanpa toggle gelap/terang; tanpa pengalih bahasa;
  tanpa video/audio/peta/3D.
- Yang TIDAK ADA tetap tidak ada: tidak ada tombol "Join the Beta" di header
  (rekonstruksi Tole), tidak ada "how it works" strip, tidak ada tautan
  "Read the docs", tidak ada kartu testimonial karangan, tidak ada animasi mengetik/
  fade/parallax, tidak ada tabel harga, form newsletter, popup, modal, banner
  cookie, kolom pencarian, keranjang, checkout, atau pemutar media.
- Deskripsi galeri lama "Metrik Works puts you at the center of your digital life..."
  SENGAJA tidak dibangun — itu bukan copy live saat ini.
- Penyimpangan sadar dari generation prompt Tole (format lama): prompt Tole
  merekomendasikan/menyuruh menambah "how it works" strip, tombol header
  "Join the Beta", tiga kartu testimonial karangan, animasi mengetik di prompt bar,
  fade/parallax, dan menautkan pengumuman ke repositori. Aturan Moy melarang
  menambah/mengubah — replika mengikuti situs live, bukan rekomendasi audit.
  Bukan bug; jangan "diperbaiki" dengan menambah elemen-elemen itu.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser,
    scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini.
    Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk memutus konflik item 1, 2, 3, 4, 7 (tema, press quote,
    testimonial, subhead lengkap, titik H1) dan menutup item 5, 6, 9, 10, 11, 12, 13,
    14, 15, 16 (visual produk, label nav, posisi pengumuman, aksi enrolment, isi
    "Wait — There's More", Q&A FAQ lengkap + model interaksi, footer + halaman
    Legal/Message from the Team, isi halaman "Page not found", alur Waitlist/Download,
    layout tablet/mobile).

## Batasan yang jujur
- Isi di balik alur Waitlist/Download app: produk Metrik Works di balik gerbang itu — isi
  tidak teramati, tidak dibangun; hanya tampilan luar (CTA) yang direplikasi.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah
  snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai mockup UI yang
  dibangun ulang dari teks terekam dan stand-in panel, dan mencatatnya sebagai
  perbedaan (item 5).
- Hex dan nama font TIDAK ADA yang dipublikasikan — semua hex adalah perkiraan
  visual dari tema navy gelap Fase 0, dan nama font tidak dikarang (system sans
  stack); dicatat sebagai perbedaan (item 8), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi
  dan dicatat sebagai perbedaan (item 16), bukan ditebak.
