# Laporan Beda — RelayFlow 15 (gabungan No. 904)

Perbandingan antara situs asli (laporan inspeksi batch 141) dan build replika di `index.html`. Situs FULL, §8A 0/2.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Avatar | Avatar kartun melingkar, anak laki-laki berbaju oranye | Placeholder [GAMBAR] + deskripsi | Tidak — aproksimasi media, dicatat di §11 |
| 2 | Homepage | Nama + /about | "RelayFlow 15" + teks perkenalan + pill [Health] [Crypto] [AI] + kalimat hobi | Dibangun apa adanya | Tidak |
| 3 | Homepage | /socials | Pill "Twitter", "GitHub", "LinkedIn" berikon | Dibangun apa adanya | Tidak |
| 4 | Homepage | /projects | Kartu gradient oranye "Copilot for Canvas UGC" + "✳ viral.app"; kartu gelap "Kwizz AI, Scio Labs & 4 more" + "Earlier projects" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Hover kartu/pill | Border glow terang muncul saat hover | Highlight border terang muncul saat hover (swap instan, tanpa transition) | Tidak — §8A r1 BELUM; nilai terminal 0,3 detik DITOLAK sebagai fill |
| 6 | Homepage | Dock bawah | Pill gelap mengambang, tetap di tengah bawah saat scroll | Dibangun fixed di tengah bawah | Tidak — §8A r2 BELUM |
| 7 | Homepage | Footer | "Imprint   Privacy Policy" | Dibangun apa adanya; "Privacy Policy" membuka view; "Imprint" tidak dibuka | Tidak — dicatat di §11 |
| 8 | Privacy Policy | Layout + isi | Tiga kolom; "Privacy Policy" + "How relayflow15.example processes personal data."; Controller, Hosting, Analytics verbatim; sidebar "On this page" 7 item; dock juga hadir | Dibangun sebagai view; teks verbatim; dock hadir | Tidak |
| 9 | — | Cookie/privasi | Tidak ada banner/modal; halaman menyatakan "No cookies are set and nothing is stored on your device." | Copy halaman dibangun apa adanya; tidak ada banner | Tidak |
| 10 | — | Durasi | Semua Durasi §8A "tidak tercatat" | Tidak ada animasi berdurasi di build | Tidak — tanpa stand-in berdurasi |

## Yang tidak bisa direplika (dan kenapa)

- Avatar kartun: dibangun sebagai placeholder [GAMBAR] + deskripsi (satu file, tanpa aset eksternal); avatar dilaporkan gagal load/decode di observasi meskipun terlihat.
- Hover glow (§8A baris 1, BELUM): kode memakai transition 0,3 detik — nilai DITOLAK sebagai fill; build memakai swap instan tanpa transition.
- Dock (§8A baris 2, BELUM): fixed, bukan animasi berdurasi — dibangun fixed.
- "Imprint" di footer tidak dibuka di observasi — tidak dibangun.
- Tidak ada stand-in berdurasi di build — semua Durasi §8A "tidak tercatat".
- Nilai terminal lain (ikon dock scale 0,3 detik, tombol tema putar 45° 0,5 detik, pulse 2 detik, nprogress spinner 0,4 detik) — terminal-only, bukan baris §8A; tidak dibangun.
