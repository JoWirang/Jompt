# Laporan Beda — Camber Design Craft (gabungan No. 938)

Perbandingan antara situs asli (laporan inspeksi batch 148) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Jam kanan-atas | Detik berdetak dalam satu load (15:51:24 → 15:51:31 dst) | JS asli: jam HH:MM:SS berdetak tiap 1 detik (setInterval 1000 ms) | Tidak — §8A r1 Terverifikasi, durasi terisi dari terminal |
| 2 | Homepage | Loading "50" | Besar "50" tertangkap setengah terisi biru dan setengah abu | Mask reveal 1 detik cubic-bezier(.25,.46,.45,.94), lapisan biru delay 0,35 detik | Tidak — §8A r2 Terverifikasi, durasi terisi dari terminal |
| 3 | Homepage | Strip bawah | "Communication. Brand. Contents." — posisi tidak bergeser antara dua capture sekitar 6 detik di viewport yang sama | Dibangun statis, tanpa gerak | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover "Camber Design Craft" / "What We Do" | Tidak ada perubahan warna atau gerak yang terlihat | Tanpa perubahan saat hover | Tidak — §8A r4 BELUM |
| 5 | Homepage | Showreel | Area video abu-abu di bawah intro, tidak diputar, tidak ada perubahan frame | Dibangun sebagai area abu-abu berlabel (tidak diputar) | Tidak — §8A r5 BELUM |
| 6 | Homepage | Scroll / konten bawah | Homepage di bawah header putih kosong di screenshot, tanpa gerak/reveal | Tidak dibangun (halaman putih kosong) | Tidak — §8A r6 BELUM; PARTIAL |
| 7 | Homepage | Header | "Camber Design Craft", "Top", "What We Do", "Works", "Identity", "Company", "News", "Contact", "Camber Design Craft 50th", "URAMACHI", "港町, 北都", jam live, karakter balon pink | Dibangun apa adanya; karakter balon sebagai placeholder | Tidak |
| 8 | Homepage | Intro | "こんにちは、港町カンバーです。", "50thサイトできました。" | Dibangun apa adanya | Tidak |
| 9 | /whatwedo/ | Halaman kedua | "私たちができること", "What We Do.", "愛されるブランドを カルチャー視点でつくる。", "広告やコンテンツを中心に、戦略から実装まで。私たちは、ブランドと人のあいだに、長くつづく関係をデザインします。", "Brand." dengan gambar, "Strategy", "Brand Building", "Contents", "Media / Promotion", "Global", "50th", jam yang sama di kanan atas | Dibangun sebagai view kedua di file yang sama (top view; halaman ini yang terbuka lewat tombol End, bukan footer) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- PARTIAL: homepage di bawah header dirender PUTIH KOSONG di browser — tidak dibangun. Teks Works(58)/Identity/footer hanya ada di page data — tidak dikutip, tidak dibangun (§11, §12).
- Jam sempat terbaca "00:00:00" di screenshot load 1 — dicatat di §11; build menampilkan waktu lokal saat ini.
- "Privacy Policy" dan "Information Security Policy" (hanya di page data halaman kedua di bawah fold, tidak tertangkap screenshot) — tidak dibangun (§12).
- Dua gambar dilaporkan pending di load pertama — build memakai placeholder berlabel.
- Tidak ada cookie banner, pop-up, atau chat widget di situs ini.
