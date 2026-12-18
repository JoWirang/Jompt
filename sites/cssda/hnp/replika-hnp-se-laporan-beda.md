# Laporan Beda — Bramble Labs Works (gabungan No. 638)

Perbandingan antara situs asli (laporan inspeksi batch 88) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero video berputar | Video latar berputar; footage berubah antar view (aerial pabrik, forklift, pekerja berjanggut memakai pelindung telinga) | Placeholder video dengan caption footage yang berganti tiap 5 detik (aerial pabrik → forklift → pekerja) | Tidak — §8A Terverifikasi; pergantian 5 detik adalah stand-in, dinyatakan di §11 (durasi tidak tercatat) |
| 2 | Homepage | Hover "KONTAKTA OSS" | Tidak ada perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 3 | Homepage | Hover "ENGLISH" | Tidak ada perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 4 | Homepage | Header saat scroll | Menjadi bar biru gelap solid setelah di-scroll | Header menjadi bar biru gelap solid saat scroll (tanpa transisi) | Tidak — §8A BELUM (perubahan style, gerak tidak teramati) |
| 5 | Homepage | Heading fitur | Terpotong di tepi atas screenshot ("varje detalj", "och logistik", "snabba leveranser", "som standard") | Keempat fragmen dibangun apa adanya sebagai heading kolom fitur | Tidak — ditampilkan terpotong seperti teramati |
| 6 | Homepage | Produk | "Spaltade band" dan "Formatplåt" dengan deskripsi dan "LÄS MER" | Dibangun apa adanya; "LÄS MER" Spaltade band membuka view kedua | Tidak |
| 7 | Homepage | Section people | Heading sebagian tertutup cookie box; body text tidak dikutip | Placeholder gambar dengan catatan heading tidak dikutip | Tidak — teks tertutup §12, tidak dilengkapi |
| 8 | Homepage | Berita | "NYHETER", "12 NOVEMBER 2026", "Fantastiska dagar på E" / "Subcontractor 2026!", "ALLA NYHETER" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Form kontak | Label "NAMN", "TELEFON", "E-POST", "MEDDELAI", tombol "SKICKA", teks persetujuan | Dibangun statis; form tidak di-submit | Tidak — form tidak diisi (§11) |
| 10 | Homepage | Footer | Deskripsi perusahaan, kolom "Länkar", telepon, email, alamat Osby | Dibangun apa adanya | Tidak |
| 11 | /spaltade-band/ | Halaman kedua | Eyebrow "Bramble Labs Works", H1 "Spaltade band", teks kundanpassat, video still las dan pekerja, tombol panah bawah | Dibangun sebagai view kedua; video still sebagai placeholder, tombol panah bawah statis | Tidak |
| 12 | Homepage | Cookie box | Box tengah-bawah "VI ANVÄNDER COOKIES" + "ACCEPTERA ALLA" / "ACCEPTERA NÖDVÄNDIGA" | Tidak dibangun | Tidak — banner cookie tidak pernah di build (§12) |

## Yang tidak bisa direplika (dan kenapa)

- Hero video (§8A baris 1, Terverifikasi, "tidak tercatat"): video asli tidak bisa dipakai — build memakai placeholder dengan caption footage yang berganti. Pergantian tiap 5 detik adalah stand-in yang dinyatakan di §11, bukan nilai terukur.
- Nilai fadeIn teks overlay hero (1s / 1,2s / 1,5s / 1,7s, inspeksi terminal) milik teks overlay, bukan video — tidak dipetakan ke §8A baris 1 dan tidak dipakai sebagai durasi video.
- Teks tertutup cookie box (heading people section, fragmen berita "Fantastiska dagar på E" / "hemsida" / "kundnytta", label "MEDDELAI", teks consent terpotong, footer "Ta del av vår berättelse – 40" + "utveckling.") — tidak dilengkapi, hanya dicatat di §12.
- Isi section people tidak dikutip di observasi — tidak dibangun selain placeholder gambar.
