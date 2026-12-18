# Laporan Beda — Axis Collective 92 (gabungan No. 774)

Perbandingan antara situs asli (laporan inspeksi batch 115) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Wordmark "Axis Collective 92", navigasi "Axis Collective 92 to Freedom", tombol pill "CONTACT" | Dibangun apa adanya | Tidak |
| 2 | Homepage | Hero | Gambar bulan pucat besar di tengah atas, headline "Axis Collective 92", subheading italic "guides creative entrepreneurs through seasons of change." | Gambar dibangun sebagai placeholder berlabel [GAMBAR bulan pucat besar]; headline + subheading dibangun apa adanya | Tidak |
| 3 | Homepage | Section putih | Heading "Axis Collective 92 guides creative entrepreneurs through seasons of change—our programs & coaching provi…" (terpotong di tepi screenshot) + tombol "EXPLORE" | Heading dibangun sampai bagian yang terlihat saja, tanpa melengkapi kalimatnya; tombol dibangun apa adanya | Tidak |
| 4 | Homepage | Kata berputar (§8A r1) | Kata italic berganti: "professional parents" → "business owners" teramati | Dibangun berputar dengan 7 kata urut (creatives, artists, professional parents, entrepreneurs, business owners, freelancers, artist leaders), siklus 2,5 detik/kata, transisi slide-in/slide-out 0,6 detik (fill terminal) | Tidak — fill diterapkan |
| 5 | Homepage | Hover nav (§8A r2) | Underline muncul saat hover "Axis Collective 92 to Freedom", hilang saat kursor menjauh | Underline hover dibangun; durasi tidak diklaim (§8A r2 BELUM) | Tidak — §8A r2 BELUM |
| 6 | Homepage | Tombol CONTACT (§8A r3) | Hover: solid coral teks putih menjadi outline teks coral latar transparan | Swap fill hover dibangun; durasi tidak diklaim (§8A r3 BELUM) | Tidak — §8A r3 BELUM |
| 7 | Homepage | Manifesto | "It’s time to give yourself permission to pause and dream." + teks + tombol "READ THE MANIFESTO" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Axis Collective 92 to Freedom | Heading, foto wanita dengan lengan terangkat, teks 6 bulan, Tier 1 $450 / Tier 2 $1,500 / Tier 3 $2,200, tombol "LEARN MORE" | Foto sebagai placeholder [GAMBAR …]; teks + harga tier + tombol dibangun apa adanya | Tidak |
| 9 | Homepage | How We Can Help | Tiga kartu gelap: Axis Collective 92 Program, Axis Collective 92 Analysis, Momentum | Dibangun apa adanya | Tidak |
| 10 | Homepage | Hear from Our Community | Tiga kartu testimoni berfoto + tombol "READ MORE SUCCESS STORIES" + tanda kutip besar pucat | Foto sebagai placeholder [GAMBAR foto testimoni]; kutipan + tombol dibangun apa adanya | Tidak |
| 11 | Homepage | Meet Your Guide | Foto Sarah + teks perkenalan | Foto sebagai placeholder [GAMBAR foto Sarah]; teks dibangun apa adanya | Tidak |
| 12 | Homepage | Footer newsletter | "Sign up for our Newsletter", kolom "Email Address", tombol "ADVICE PLEASE", "We respect your privacy." | Dibangun apa adanya (kolom email non-fungsional, tanpa pengiriman) | Tidak |
| 13 | /freedom | Halaman kedua | "Axis Collective 92 to Freedom", "Business clarity for a life in motion", daftar 3 kondisi, teks framework, "Axis Collective 92 to Freedom Covers & Creates Systems:", "JOIN US HERE" | Dibangun sebagai view terpisah di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Heading section putih terpotong di tepi screenshot ("…our programs & coaching provi…") — kelanjutan kalimat tidak terlihat, tidak dilengkapi; build berhenti di bagian yang terlihat.
- Isi di bawah "Axis Collective 92 to Freedom Covers & Creates Systems:" pada halaman /freedom — tidak ada teks lanjutan yang terlihat di screenshot, tidak dibangun.
- Hover underline nav (§8A r2, BELUM) dan swap fill tombol CONTACT (§8A r3, BELUM): efek hover-nya dibangun, durasinya tidak diklaim karena "tidak tercatat"; nilai terminal (.6s cubic-bezier untuk underline, ::before tanpa durasi terukur untuk CONTACT) hanya ada di section INSPEKSI TERMINAL prompt.
- Tidak ada cookie banner / pop-up / modal yang terlihat di situs ini — tidak ada yang tidak dibangun karena itu.
- Tampilan selain desktop — not verified, tidak dibangun.
- FILL yang diterapkan: §8A r1 — siklus kata 2,5 detik/kata + slide-in/slide-out 0,6 detik (cabang "slide"), menggantikan stand-in lama 5 detik/kata. Catatan: dua state teramati ("professional parents" → "business owners") tidak bersebelahan di daftar 7 kata (entrepreneurs ada di antaranya) — observasi kemungkinan melewatkan satu state.
