# Laporan Beda — Solstice Works 75 (gabungan No. 671)

Perbandingan antara situs asli (laporan inspeksi batch 95) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Counter pill "… hours saved with Solstice Works 75" | Counter live JS, nilai naik antar screenshot 687,265,679 → 687,266,004 → 687,266,524 → 687,266,790; digit tertangkap bergulir | JS nyata: mulai dari 687,266,790, +13 setiap 1 detik, animasi gulir digit 1 detik | Tidak — §8A r1 Terverifikasi, durasi terisi dari terminal (update 1000 ms, +13/detik, 1s) |
| 2 | Homepage | Word-highlight scroll "5 to 6 hours…" | Kata menyala putih satu demi satu saat scroll, sisanya abu-abu redup | Kata menyala putih satu demi satu mengikuti scroll, transisi 0,2 detik per kata | Tidak — §8A r2 Terverifikasi, durasi terisi dari terminal (.2s per kata; caveat pustaka scroll di §11) |
| 3 | Homepage | Blok statistik | Nilai berganti saat scroll: "1h 23m saved daily" → "1 month saved each year" → "6 years of life reclaimed" | Ketiga nilai dibangun sebagai tampilan bergilir dengan interval STAND-IN 5 detik per stat (dinyatakan di §11 spec + prompt + laporan ini); §8A tetap "tidak tercatat" | Tidak — stand-in dinyatakan (§11) |
| 4 | Homepage | Navigasi atas | Tetap menempel di atas layar dengan latar kabur saat scroll | Navigasi dibangun menempel di atas; latar kabur tidak dibangun sebagai animasi | Tidak — §8A r4 BELUM |
| 5 | Homepage | Pill counter | Tetap menempel di bawah tengah layar saat scroll | Pill dibangun menempel di bawah layar | Tidak — §8A r5 BELUM |
| 6 | Homepage | Video hero "WHO WINS THE AI ERA?" | Poster video tampil; pemutaran tidak terlihat bergerak dalam screenshot | Dibangun sebagai placeholder video + §11 | Tidak — §8A r6 BELUM |
| 7 | Homepage | Baris kartu Gems | Baris kartu horizontal; gerak marquee tidak terlihat dalam screenshot | Kartu gem dibangun statis berjejer, tanpa gerak marquee | Tidak — §8A r7 BELUM |
| 8 | Homepage | Hover "Try for free" | Tidak ada perubahan yang terlihat di screenshot | Tanpa perubahan saat hover | Tidak — §8A r8 BELUM |
| 9 | Homepage | Hover "Pricing" | Tidak ada perubahan yang terlihat di screenshot | Tanpa perubahan saat hover | Tidak — §8A r9 BELUM |
| 10 | Homepage | Hero | "Attention on autopilot." / "Solstice Works 75 protects your focus automatically, so you can make technology work for you, not against you." / "Download on the App Shelf" / "Get it on Play Market" / "Download for Desktop" / "4.8" / "200K+ RATINGS" / "Watch our new launch video" | Dibangun apa adanya | Tidak |
| 11 | Homepage | Solstice Works 75 Score | "Solstice Works 75 Score" / "Your day in one score." / "Take control of your day by blocking" [terpotong] | Dibangun apa adanya, teks ditampilkan terpotong | Tidak |
| 12 | Homepage | Focus Timer | "Focus Timer" / "Tap into focus" / "30:00" / "30m" / "Start" / "Block Apps" / "No" / "For You" | Dibangun apa adanya | Tidak |
| 13 | Homepage | Gems | "Gems" / "Find a gem that speaks to you." / "Unwavering" / "Committed" / "Devoted" / "Soulful" / "Diligent" / "Balanced" / "Spring" / "Summer" / "Easter" / "Ramadan" | Dibangun apa adanya | Tidak |
| 14 | Homepage | Pernyataan willpower | "Everyone's tried willpower. Solstice Works 75 is built for life beyond it." | Dibangun apa adanya | Tidak |
| 15 | Homepage | "94% of Solstice Works 75 users reported improved focus" | Terlihat di homepage | Dibangun apa adanya | Tidak |
| 16 | Homepage | Testimoni | "This app has changed my life for the better." — Viola; "I feel like I've got my life back." — Kian; "Solstice Works 75 is one of the most useful apps I have downloaded in a long time." — Hale | Dibangun apa adanya | Tidak |
| 17 | Homepage | "Solstice Works 75 in the press" | Judul terlihat [terpotong di atas satu viewport]; headline kartu press tidak terbaca penuh | Judul dibangun terpotong apa adanya; headline press TIDAK dibangun (§12) | Tidak |
| 18 | Homepage | "Stay in the Loop" | "Stay in the Loop" / "Join our community and never miss an update from the Solstice Works 75 team." / "Join Community Forum" | Dibangun apa adanya | Tidak |
| 19 | Homepage | StreamTube / CTA akhir | "Check out our StreamTube channel to learn more about Solstice Works 75" / "StreamTube →" / "Improve your focus, find your flow." / "Try Solstice Works 75 for free" | Dibangun apa adanya | Tidak |
| 20 | Homepage | Footer | 5 kolom tautan + "© 2026 Solstice Works 75 OS Corporation. All rights reserved." / "English" / "French (Standard)" | Dibangun apa adanya | Tidak |
| 21 | /pricing/ | Halaman kedua | "Make Focus Easier." / Free "$0/month" / Pro "$8.33/month" ("$99.99 billed annually") / Teams "Contact for pricing" + fitur + FAQ (pertanyaan saja) + "Are you a student?" | Dibangun sebagai view kedua di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Stats cycle (§8A baris 3, Terverifikasi, "tidak tercatat"): TIDAK ADA NILAI TERMINAL — tiga stat bertumpuk di HTML (`position:absolute`, yearly/life `opacity:0`), swap digerakkan scroll pustaka scroll/interaksi site builder tanpa transition/setInterval — build memakai interval STAND-IN 5 detik per stat, dinyatakan di §11 spec + prompt + laporan ini; §8A tetap "tidak tercatat". Preseden: 605.
- Video di dalam stat daily: src-nya path lokal `file:///Users/user/Downloads/Solstice Works 75%20Impact%20Animation.webm` (tidak akan termuat di web) — tidak dibangun sebagai video berfungsi; stat daily dibangun sebagai teks + placeholder saja.
- Video hero "WHO WINS THE AI ERA?" (§8A baris 6, BELUM): pemutaran tidak teramati — build sebagai placeholder video + §11.
- Testimoni lain (13 pengulas lain, nama disamarkan): kutipan [terpotong / tidak terbaca penuh di screenshot] — tidak dibangun.
- Headline kartu press: [terpotong / tidak terbaca penuh di screenshot] — tidak dibangun.
- Nilai awal counter di situs asli dihitung dari 15 Jun 2026, bukan angka tetap — build memakai nilai teramati terakhir 687,266,790 sebagai titik awal (§11).
- Tidak ada cookie banner, pop-up, atau chat widget di situs ini.
