# Laporan Beda — clearway60.example (gabungan No. 917)

Perbandingan antara situs asli (laporan inspeksi batch 144) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "P.S" di kiri, "1st edition" abu-abu dan pill outline "Sold out" di kanan | Dibangun apa adanya | Tidak |
| 2 | Homepage | Foto gelang + caption | Foto 15 manik titanium di tali hitam; "Figure: 15 titanium beads on a rope", "Carbon footprint: ~6kg of CO2", "60 grams total" | Foto dibangun sebagai placeholder berlabel; caption dibangun apa adanya | Tidak |
| 3 | Homepage | Headline + pengantar | "Let your mind wander, / your fingers wonder" + paragraf pengantar | Dibangun apa adanya | Tidak |
| 4 | Homepage | Tombol waitlist | "Sold out — Join waitlist", "Limited edition • $100 • One size" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Panel keunggulan | "Satisfyingly heavy at 4g per bead", "threaded on a 2mm rope for hand manipulation", "Tumbled finish – made to last, not to shine" + foto tangan memegang satu manik | Dibangun apa adanya; foto sebagai placeholder berlabel | Tidak |
| 6 | Homepage | Esai | 5 paragraf, salah satunya terpotong "Manipulating [terpotong di tepi]" | Dibangun apa adanya; paragraf terpotong dibiarkan terpotong di tepi | Tidak |
| 7 | Homepage | Spesifikasi Beads / Rope | Daftar spesifikasi lengkap (lihat §7 spec) | Dibangun apa adanya | Tidak |
| 8 | Homepage | Grid foto | Tangan memegang manik, manik di meja beside cangkir dan laptop, flat lay amplop "P.S", manik dan tali cadangan | Placeholder berlabel | Tidak |
| 9 | Homepage | Second edition | Field email menampilkan "hello@clearway60.example", tombol "Subscribe", "Update only • Next: September 2026" | Dibangun apa adanya, field berisi nilai itu | Tidak |
| 10 | Homepage | FAQ (§8A r1) | 9 pertanyaan dengan "+"; klik "Do I need this?" menampilkan jawaban instant | 9 pertanyaan dibangun; jawaban "Do I need this?" dibangun sebagai panel click-reveal instant (sesuai observasi; kode slideToggle 600 ms dicatat di §11, bukan di §8A) | Tidak — §8A r1 BELUM |
| 11 | Homepage | Hover Subscribe (§8A r2) | Hitam→abu gelap, tidak pasti | Tidak dibangun sebagai perubahan hover | Tidak — §8A r2 BELUM |
| 12 | Homepage | Footer | "Questions about your order, shipping or something else? contact us", titik manik, "© 2024 clearway60.example", "this site contains no cookies or tracking because we don't care" | Dibangun apa adanya (baris cookie adalah copy situs, dibangun sebagai teks footer) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Jawaban FAQ selain "Do I need this?" — tidak dibuka, tidak terlihat, tidak dibangun.
- FAQ "instant" menurut observer ternyata `slideToggle(600)` di kode — build memakai click-reveal instant sesuai observasi; nilai 600 ms dicatat di §11 spec dan section INSPEKSI TERMINAL prompt, §8A r1 tetap BELUM.
- Tombol Subscribe tampak hitam di screenshot pertama dan abu gelap di screenshot hover — perubahan tidak jelas terikat pada satu hover; tidak ada padanan hover berdurasi di kode — tidak dibangun.
- Tidak ada cookie modal/strip/banner di situs asli — tidak ada banner yang dibangun; baris footer soal cookie adalah copy situs dan dibangun sebagai teks footer.
- Foto-foto dibangun sebagai placeholder berlabel (tanpa aset eksternal).
- Tidak ada stand-in di build situs ini.
