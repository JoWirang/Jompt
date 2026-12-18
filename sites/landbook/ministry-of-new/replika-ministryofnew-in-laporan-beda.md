# Laporan Beda — Commonplace Press (gabungan No. 757)

Perbandingan antara situs asli (laporan inspeksi batch 112) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Halaman putih, logo turquoise-biru terang, teks gelap | Dibangun apa adanya; logo diganti teks "Commonplace Press" | Tidak |
| 2 | Homepage | Hero | Foto besar ruang kerja terang, judul besar gelap di kiri "More than just a pretty space." + paragraf "A design-led coworking space based in Fort Mumbai for independent professionals and small teams. We" (terpotong) + "Become a member" + "Apply now" | Dibangun apa adanya; foto diganti placeholder berlabel "[GAMBAR — foto ruang kerja terang]"; paragraf dibangun apa adanya sesuai teks yang tertangkap | Tidak |
| 3 | Homepage | Konten atas | "Join our community" / "2/10" / "Joining with a team?" / "Get a room" / "2/5" / "Meet your neighbours" / "We make it work for you!" | Dibangun apa adanya dalam urutan sebagaimana tercatat di laporan observasi | Tidak |
| 4 | Homepage | Pita turquoise-biru | Pita lebar turquoise-biru sempat terlihat di bawah hero saat modal muncul | Dibangun sebagai pita berwarna di bawah hero | Tidak |
| 5 | Homepage | Modal promo | Modal fullscreen "Your new Office is calling!" menutupi halaman setelah scroll | TIDAK dibangun; teks hanya di §12 spec | Tidak — aturan keras |
| 6 | Homepage | Hover | Tidak dites (modal muncul sebelum hover sempat dites) | Tanpa perubahan saat hover | Tidak — tertunda |
| 7 | Homepage | Animasi (§8A) | 0/1 Terverifikasi; baris modal BELUM, durasi "tidak tercatat" | Statis, tanpa durasi animasi; modal tidak ada di aset terminal, tidak ada nilai terukur | Tidak — §8A BELUM |
| 8 | Homepage | Bagian di bawah pita | Tidak teramati (modal menutupi halaman) | Tidak dibangun | Tidak — tertunda |
| 9 | Halaman kedua | — | Tidak dibuka (observasi berhenti di modal) | Tidak ada view kedua | Tidak — tertunda |

## Yang tidak bisa direplika (dan kenapa)

- Modal promo fullscreen — tidak dibangun (bukan cookie, tapi tetap modal yang menutupi halaman; teksnya hanya dicatat di §12 spec). Modal juga tidak ditemukan di aset terminal (kemungkinan disajikan dinamis), jadi tidak ada nilai terukur.
- Hover dan halaman kedua — tidak teramati karena observasi berhenti di modal (PARTIAL, bukan grup cookie); tertunda.
- Bagian halaman di bawah pita turquoise-biru — tidak teramati; tidak dibangun.
- §8A 0/1, BELUM, durasi "tidak tercatat" — tidak ada stand-in durasi pada situs ini.
