# Laporan Beda — Broadsheet North

- **URL:** https://broadsheetnorth.example (redirect ke https://broadsheetnorth.example)
- **JENIS SITUS:** Company profile / landing page studio desain (satu halaman)
- **Tanggal observasi:** Kamis 26 Nov 2026
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat.
- **Nomor tugas:** #162 (pengganti Round — Round mati, Vercel 503 DEPLOYMENT_PAUSED).

## Perbedaan yang diketahui (bukan cacat — pilihan implementasi / batasan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero / Project | Tile berisi laptop dengan desain website di layarnya (gambar asli) | Placeholder berlabel "laptop — desain website" (tanpa gambar) | Tidak ada — gambar asli tidak dipakai ulang | Low |
| 2 | Homepage | Hero / Project | Foto bundar kecil seorang pria di samping tombol "Let's Talk" (foto berbeda di hero dan di Project) | Placeholder berlabel "foto bundar" (tanpa foto) | Tidak ada — foto asli tidak dipakai ulang | Low |
| 3 | Homepage | About | Gambar kecil mirip stiker bundar di sekeliling oval "Since 2022" | Placeholder berlabel "stiker" tanpa teks (tidak ada teks yang terbaca di konten halaman) | Tidak ada | Low |
| 4 | Homepage | Footer | Gambar garis hitam-putih besar seorang pria melambaikan tangan sambil memegang cangkir | Placeholder berlabel (tanpa gambar) | Tidak ada — gambar asli tidak dipakai ulang | Low |
| 5 | Homepage | Preloader / carousel / pill / strip / testimoni | Laju animasi asli (count-up 1–100, carousel hero/project, pill klien, strip footer, carousel testimoni) | Laju adalah pilihan implementasi (count-up ~2,5 detik; carousel/pill/strip/testimoni berputar dengan interval tetap) — durasi asli "tidak tercatat" | Tidak ada — durasi tidak tercatat di laporan | Low |
| 6 | Homepage | Testimonial | Set kartu berubah antar observasi karena carousel berputar; dua set tercatat (set Robert Ouze dkk. dan set Elizabeth NJ dkk.) | Kedua set dirender dan berputar otomatis bergantian (set A → set B) | Tidak ada | Low |
| 7 | Homepage | Footer | Teks "Copied To Clipboard" muncul di ujung konten halaman | TIDAK dirender di build — dicatat di spesifikasi §12 sebagai teks yang ada di konten halaman, bukan sebagai pesan aksi | Tidak ada — sesuai arahan tugas | Low |
| 8 | Homepage | Footer | Logo raksasa "Broadsheet North" terpotong di tepi bawah layar | Dirender terpotong di tepi bawah seperti aslinya | Tidak ada | Low |
| 9 | Homepage | Project | 84 gambar dengan alt "work" dan 84 link "View on Instagram" | 84 placeholder berlabel "work" + 84 link "View on Instagram" (data-dead) — tanpa nama proyek/klien/judul, sesuai laporan | Tidak ada | Low |
| 10 | Homepage | Nav | Link "Work" = anchor #work; setelah preloader di load itu halaman tetap di hero (anchor tidak berefek) | Anchor #work ke seksi Project (melompat saat diklik setelah load selesai) — perilaku anchor setelah preloader di load observasi dicatat di §12 | Tidak ada | Low |

## Yang TIDAK berbeda (dijaga persis)

- Semua teks verbatim, termasuk heading "Design so good, Your competitors will hate you." (bentuk normal berspasi; artefak ekstraksi "Designso good, Your competitors willhateyou." dicatat di §12, tidak direproduksi), "Let's craft your success." (artefak "Let'scraft" dicatat §12), dan tahun footer "2025 Waxy Web. All rights reserved." (tidak "diperbaiki" ke 2026).
- Kutipan testimoni yang terpotong ditulis sampai titik potongnya dan ditandai "(terpotong di capture)"; tidak dilengkapi.
- Kutipan "From start to finish, the team was professional, responsive, and incredibly talented. The final design was beyond what we envisioned" dirender di bawah kelima nama berbeda (Elizabeth NJ, Edowardo, Emily Park, Michael Jordan, Addrita Walujo) seperti tampil, dengan kontradiksi dicatat di spesifikasi §12.
- Urutan section, 11 nama pill klien dalam loop, 4 baris service beserta deskripsinya, link footer (Quick Link 5, Company 4, sosial 6 nama masing-masing 2×), email hello@broadsheetnorth.example, WhatsApp (+880)1337096796 — semua seperti di laporan.
- Animasi Terverifikasi diimplementasikan: count-up preloader, carousel hero/project bergerak sendiri, pill klien loop, strip footer berjalan, hover baris service mengembang jadi blok pink solid, carousel testimoni berputar otomatis.
- Tidak ada fade-in/blur saat scroll di build (tidak teramati di situs asli); tidak ada banner cookie, harga, atau video yang ditambahkan.
- Tidak ada kode hex warna, nilai rgba, atau nama font di file mana pun; teks kapital ditulis literal, tanpa CSS `text-transform: uppercase`.
