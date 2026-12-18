# Laporan Beda — BeaconStack North (gabungan No. 1039)

Perbandingan antara situs asli (laporan inspeksi batch 168) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Banner atas Black Month | "BLACK MONTH", "58% off the yearly plan, on every renewal. Black Month ends Dec 31 · 32d 15h 43m.", "Get the deal" — menit 43→42→41 dalam satu load | Dibangun apa adanya; countdown inline berdetik tiap 1 detik menuju 2026-12-31T23:59:59-08:00 (§8A r1, Terverifikasi, fill terminal) | Tidak |
| 2 | Homepage | Header | "BeaconStack North", "How it works", "Pricing", "Examples", "Blog", "Log in", "Try it free" | Dibangun apa adanya; "Pricing" beralih ke view Pricing, link lain dead | Tidak |
| 3 | Homepage | Hero | "Trusted by teams, founders and freelancers since 2019", "Gmail doesn't send recurring emails. We do.", sub-teks, "Start 14-day free trial", "See how it works", "14-day free trial", "5-minute setup", "Cancel anytime" | Dibangun apa adanya | Tidak |
| 4 | Homepage | Mock-up compose | Jendela email dengan TO / SUBJECT / MESSAGE lengkap | Dibangun apa adanya sebagai panel teks; statis (§8A r2 BELUM) | Tidak — §8A r2 BELUM |
| 5 | Homepage | Baris logo layanan email | "Works with the email you already use. Nothing to migrate." + 12 nama layanan | Dibangun sebagai teks nama layanan saja, tanpa logo asli | Tidak — logo asli tidak direplika |
| 6 | Homepage | Featured use case | "FEATURED USE CASE", "This team saved $1500/mo with one recurring email", kisah DigitallyHappy | Dibangun apa adanya | Tidak |
| 7 | Homepage | Why / Steps / How / How about | "WHY?", "3 STEPS, 5 MINUTES", "HOW?", "HOW ABOUT?" + seluruh isi | Dibangun apa adanya, termasuk mock-up kalender | Tidak |
| 8 | Homepage | Testimoni | "WHO?", 5 testimoni (4 terpotong di tepi screenshot), "Add your review" | Dibangun apa adanya; fragmen terpotong dibiarkan terpotong | Tidak |
| 9 | Homepage | Panel penawaran Black Month | "BLACK MONTH · ENDS DEC 31", "58% off. Every year.", "$45/year", "instead of", "$108", countdown "32 DAYS / 15 HOURS / 41 MINUTES / 35 SECONDS" (detik 35→28→20→05→52 dalam satu load), "Start 14-day free trial", "See pricing details" | Dibangun apa adanya; countdown panel adalah jam JS nyata berdetik tiap 1 detik menuju 2026-12-31T23:59:59-08:00 (§8A r1, Terverifikasi, fill terminal) | Tidak |
| 10 | Homepage | Hover tombol trial / pricing | Tidak ada perubahan terlihat | Dibangun statis, tanpa perubahan (§8A r3/r4 BELUM) | Tidak — §8A r3/r4 BELUM |
| 11 | Homepage | Kemunculan section saat scroll | Konten muncul saat di-scroll | Dibangun statis; muncul mengikuti scroll tanpa durasi terjadwal (§8A r5 BELUM, scroll-driven) | Tidak — §8A r5 BELUM |
| 12 | Homepage | Footer | "BeaconStack North", tagline, "hello@beaconstacknorth.example", "Twitter", "Mastodon", "Discord", kolom ABOUT / RESOURCES / USE CASES, "Built & operated in 🇪🇺 by", "Cristian Tabacitu", "Cookie policy", "Privacy policy", "Terms & conditions" | Dibangun apa adanya | Tidak |
| 13 | Pricing | Halaman kedua | "58% off. Not just the first year, every year.", "$45/year", "instead of", "$108", "Save $63/year", "No credit card required.", "Cancel anytime", "Free 14-day trial", "STANDARD", "$3.75/month", "CUSTOM", "Let's talk" | Dibangun sebagai view terpisah di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Logo layanan email asli — dibangun sebagai teks nama layanan saja.
- Foto/avatar testimoni asli — tidak ada yang terlihat di screenshot, tidak dibangun.
- Pengiriman email sungguhan / trial — tidak dibangun; tombol hanya tampil.
- Countdown Black Month (§8A r1, Terverifikasi): tick 1 detik terukur dari inspeksi terminal (setInterval 1000 ms, target 2026-12-31T23:59:59-08:00); build memakai jam JS nyata dengan interval yang sama.
- Mock-up compose/kalender (§8A r2, BELUM): statis di screenshot — build statis, tanpa gerak.
- Hover tombol trial/pricing (§8A r3/r4, BELUM): tanpa perubahan tertangkap — build tanpa perubahan.
- Kemunculan section saat scroll (§8A r5, BELUM): scroll-driven — build tanpa durasi terjadwal.
- Tidak ada teks cookie/privacy yang terlihat di screenshot BeaconStack North mana pun.
- Tidak ada stand-in di build situs ini.
