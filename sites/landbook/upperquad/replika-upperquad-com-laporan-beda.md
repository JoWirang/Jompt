# Laporan Beda — Margin Journal North (gabungan No. 752)

Perbandingan antara situs asli (laporan inspeksi batch 111) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Opening screen | Pucat sekali (off-white), teks hitam sangat besar "Building for what's next.", "Margin Journal North", simbol menu "=" | Dibangun apa adanya (frame pertama yang teramati) | Tidak — lihat No. 9 |
| 2 | Homepage | Hero | Full-bleed hitam dengan bentuk bintang biru pucat | Dibangun sebagai panel hitam dengan bintang + placeholder berlabel "[GAMBAR — hero hitam dengan bentuk bintang biru pucat]"; video loop asli tidak disertakan | Tidak — video adalah isi frame, bukan aset build |
| 3 | Homepage | Intro | "We work where legacy collides with the promise of a brighter tomorrow. Creativity orchestrated with insight, care and scale." | Dibangun apa adanya | Tidak |
| 4 | Homepage | New & noted | "New & noted" + "Afresh in Taschen" / "Gemini on Behance" / "The Current at the Webbys" / "Google Quantum AI at the Webbys" / "Afresh in Brand[New]" | Dibangun sebagai strip kartu; kartu fotografis diganti placeholder berlabel | Tidak |
| 5 | Homepage | Proyek | Gemini, Jigsaw, Afresh, This is Bears Ears, Hummingbird + deskripsi dan tautan "View … →" + kutipan Afresh (termasuk teks terpotong) + "Utah" / "Colorado" / "Arizona" / "New Mexico" | Dibangun apa adanya; foto proyek diganti placeholder berlabel; teks terpotong dikutip tanpa penanda "[terpotong]" di build | Tidak |
| 6 | Homepage | Manifesto | Panel hijau pucat dengan teks gelap; tidak ada teks yang dikutip di screenshot | Dibangun sebagai panel hijau pucat berlabel; teks panel tidak dikarang | Tidak — teks tidak tertangkap |
| 7 | Homepage | Layanan + klien | "Strategy" / "Brand Identity" / "Interactive" / "Technology" / "Our services →" + "In good company." + DeepMind / TensorFlow / The Information / ai71 / de Young / Legion of Honor | Dibangun apa adanya | Tidak |
| 8 | Homepage | Footer | "LET'S CONNECT" + "hello@marginjournalnorth.example" + "STAY IN TOUCH" + "Your email" + tautan + "Margin Journal North" sangat besar | Dibangun apa adanya | Tidak |
| 9 | Homepage | Swap opening + hero | Saat kembali ke atas, opening tampak hitam dengan teks putih dan gambar hero berubah dari bintang menjadi mangga | TIDAK dibangun (build memakai frame pertama: opening pucat + bintang); kontradiksi dicatat dua arah di §11 spec, tidak direkonsiliasi | Tidak — §8A r1 BELUM, "tidak tercatat"; hero adalah video loop (terminal-only) |
| 10 | Homepage | Hover menu "=" | Latar lingkaran abu-abu gelap muncul di sekitar simbol, tanpa gerak | Hover membangun latar lingkaran abu-abu; tanpa gerak | Tidak — §8A r2 BELUM, "tidak tercatat" |
| 11 | Homepage | Hover logo "Margin Journal North" | Tidak ada perubahan yang terlihat, dua kali | Tanpa perubahan saat hover | Tidak |
| 12 | About | Halaman /about | "A creative practice of professional evolutionaries" + "Margin Journal North Studio 6th Floor" + "Sta" | Dibangun sebagai view terpisah di file yang sama (tipis, sesuai yang tertangkap) | Tidak |
| 13 | Homepage | Menu terbuka | Tidak dibuka; isinya tidak teramati | Tidak dibangun (tombol "=" hanya hover) | Tidak — tidak teramati (§12) |
| 14 | Homepage | Cookie / pop-up | Tidak ada yang terlihat | Tidak ada yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Video loop hero (`uq-loop.mp4`) — video asli tidak disertakan; build memakai frame pertama yang teramati (opening pucat + gambar bintang) dengan label "[VIDEO — frame pertama video loop hero]".
- Keadaan kedua opening screen (hitam) dan gambar hero (mangga) — kontradiksi antar load, dicatat di §11, bukan direkonsiliasi; build memakai frame pertama.
- Isi menu yang terbuka dari tombol "=" — tidak dibuka saat observasi; tidak dibangun.
- Foto proyek dan kartu fotografis — diganti placeholder berlabel.
- §8A 0/2, semua BELUM, durasi "tidak tercatat" — tidak ada stand-in durasi pada situs ini.
