# Laporan Beda — Stackline (No. 238)

Perbandingan antara spesifikasi (`replika-hashgraphvc-com-spesifikasi.md`) dan build (`index.html`). Semua teks di build berasal dari laporan inspeksi; tidak ada konten yang dikarang.

## Perbedaan yang disengaja (didokumentasikan)

1. **Loader dan entry dipercepat.** Situs asli memuat adegan cukup lama (pada load pertama tombol entry baru berfungsi setelah menunggu sekitar 15 detik). Di build, garis progres terisi dalam sekitar 2,2 detik lalu tombol entry muncul; klik sebelum loading selesai tidak berbuat apa-apa, sesuai perilaku asli. Durasi asli tidak tercatat, jadi percepatan ini hanya penyesuaian build.
2. **Adegan laut 3D disederhanakan.** Situs asli memakai kanvas 3D layar penuh (laut, monolit retak bercahaya, gua, shard, kolom cahaya). Build memakai bentuk CSS (batu gelap dengan retakan menyala, kolom cahaya, shard) yang digerakkan scroll dengan perilaku yang sama: batu naik dan membesar, heading hero fade out, latar berubah ke gua biru gelap, shard melayang, garis progres vertikal di tepi kanan terisi. Tidak ada aset 3D eksternal.
3. **Kedua tombol entry masuk tanpa suara.** "ENTER WITH AUDIO" dan "ENTER WITHOUT AUDIO" sama-sama masuk ke adegan laut; tidak ada audio yang diputar di build, sesuai observasi (suara tidak pernah dinyalakan; masuk lewat "ENTER WITHOUT AUDIO").
4. **Heading Manifesto scramble lalu bersih.** Di screenshot asli, huruf-huruf "CAPITAL WITH" sebagian tampil sebagai glyph scramble. Di build, heading "Capital with conviction" tampil scramble saat scroll masuk lalu kembali ke teks bersih — teks akhir di DOM sama persis dengan teks markup asli.
5. **Tautan "EXPLORE OUR PORTFOLIO" non-fungsional.** Halaman perusahaan (Cardrail) hanya ada di markup dan tidak terlihat di screenshot, jadi tautan ini tidak membuka halaman apa pun di build (ditandai data-dead).
6. **Tombol tepi next/previous company non-fungsional.** Sesuai observasi (klik ditolak karena tertutup kanvas, tombol panah tanpa perubahan), kedua tombol tampil di tepi layar dengan label aslinya tetapi tidak berbuat apa-apa.

## Yang TIDAK direplika (sesuai §12 spesifikasi)

- Heading "//02 INVESTORS" — "Early access permanent advantage": hanya di markup, tidak terlihat di screenshot; tidak ada di build.
- Seluruh teks halaman Cardrail (judul halaman, "CARDRAIL.EXAMPLE", "STABLECOIN CARD INFRASTRUCTURE", "VISIT WEBSITE", "PREVIOUS COMPANY" / "NEXT COMPANY", deskripsi terpotong): hanya di markup, tidak terlihat di screenshot; tidak tampil sebagai konten visual di build.
- Suara: tidak ada audio di build.

## Yang dipertahankan verbatim

- Semua teks loader dan gerbang entry: "Stackline", "LOADING", "THIS EXPERIENCE INCLUDES SOUND.", "FOR THE INTENDED ATMOSPHERE, ENABLE AUDIO.", "ENTER WITH AUDIO", "ENTER WITHOUT AUDIO".
- Hero: "THE NEXT WAVE OF VENTURE CAPITAL" (spasi normal, versi screenshot), "SCROLL DOWN TO DISCOVER MORE".
- Paragraf Manifesto lengkap, "//01" / "MANIFESTO", "//02" / "INVESTORS", "EXPLORE OUR PORTFOLIO".
- Kontradiksi dicatat di spesifikasi §11 (kontrol suara "SOUND ON" markup vs "SOUND OFF" screenshot; "waveof" markup vs spasi normal screenshot); di build kontrol tampil "SOUND OFF" sesuai screenshot.
- §8A identik antara spesifikasi dan prompt final (5 Terverifikasi / 1 BELUM TERAMATI; semua durasi "tidak tercatat").
