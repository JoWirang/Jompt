# Laporan Beda — Kern & Measure Studio (gabungan No. 919)

Perbandingan antara situs asli (laporan inspeksi batch 144) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Kolase hero | Kolase scrapbook padat, item miring tumpang tindih, teks terpotong di tepi viewport (file-tree, terminal, pembayaran, keyboard, task, kalender, email) | Dibangun apa adanya; truncation dibiarkan (teks terpotong di tepi) | Tidak |
| 2 | Homepage | Navigasi pill | "Home Blog Glossary Tools" (Home dalam pill putih) | Dibangun apa adanya | Tidak |
| 3 | Homepage | Headline + CTA | "Kern & Measure Studio turns your idea into the MVP. Fast, affordable, and stress-free." + "Book a call" (tag "Sched") + "or see pricing" ("$3,999") | Dibangun apa adanya | Tidak |
| 4 | Homepage | Pill sticky (§8A r1) | Pill gelap "Book a call" muncul saat scroll dan tetap menempel di tengah atas | Dibangun sebagai pill sticky di atas (posisi saja, tanpa klaim animasi) | Tidak — §8A r1 BELUM |
| 5 | Homepage | Kotak dashed + "How?" | "Integrated with payment gateways, authentication systems, databases, and email marketing platforms." + 3 langkah | Dibangun apa adanya | Tidak |
| 6 | Homepage | Karya + testimoni | "Here's what we've built lately." + pill "Watch works"; "And what clients say." + 4 testimoni | Dibangun apa adanya | Tidak |
| 7 | Homepage | Pricing | Monthly "$3,999/m" + "Single project" "$9,999+" + daftar fitur | Dibangun apa adanya | Tidak |
| 8 | Homepage | FAQ | 12 pertanyaan dengan "+"; jawaban tidak terlihat | Pertanyaan saja dibangun, tanpa jawaban | Tidak |
| 9 | Homepage | Founder | "about_the_founder.txt" + "Ready to kick-start your product? Let's talk." | Dibangun apa adanya | Tidak |
| 10 | Homepage | Kolase berulang (§8A r2) | Item kolase yang sama muncul lagi di dekat footer, rotasi berbeda | Dibangun dua kali apa adanya | Tidak — §8A r2 BELUM |
| 11 | Homepage | Footer | "Kern & Measure Studio © 2026." / "Tools Blog Glossary" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Hover nav (§8A r3) | Hover "Tools" memberi latar pill abu-abu muda | Hover dibangun (latar pill abu-abu muda) | Tidak — §8A r3 BELUM |
| 13 | Blog | Halaman kedua | "Ref." + "Practical guides for building and growing apps" + 4 judul terpotong di tepi kanan, masing-masing berakhir ">" | Top view dibangun (judul terpotong dibiarkan terpotong) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Jawaban FAQ — tidak terlihat di screenshot (hanya pertanyaan + "+"); jawaban memang ada di kode (expand 300 ms ease-out) tetapi tidak dibangun.
- Isi artikel Blog di luar judul-judul yang terpotong — tidak terlihat, tidak dibangun.
- Hover "Book a call" / "see pricing" (§8A r4, BELUM): observer melihat tanpa perubahan; scale 1.05 / underline di kode adalah kandidat yang DITOLAK sebagai fill — tidak dibangun sebagai efek hover.
- Pill sticky "Book a call" (§8A r1, BELUM): 600 ms + delay 150 ms terukur di kode, DITOLAK sebagai fill — build menampilkan pill sticky (posisi saja).
- Kolase footer (§8A r2, BELUM): 600 ms ease-out di kode adalah kandidat yang DITOLAK sebagai fill — build menampilkan kolase kedua secara statis.
- Tidak ada cookie modal/strip/banner di situs asli — tidak ada banner yang dibangun.
- Screenshot-screenshot kolase dibangun sebagai placeholder berlabel (tanpa aset eksternal).
- Tidak ada stand-in di build situs ini.
