# Laporan Beda — Alder Systems 78 (gabungan No. 762)

Perbandingan antara situs asli (laporan inspeksi batch 113) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header pill | Pill putih membulat mengambang di atas hero: "Alder Systems 78" — "by IRON MOUNTAIN" — "How it works" / "Locations" / "Help center" / "Client portal" / tombol hijau teal gelap "Get a free quote" | Dibangun apa adanya; pill dibuat sticky di atas | Tidak |
| 2 | Homepage | Hero | Foto gelap seseorang membawa kotak di rumah terang, teks putih di kiri: "Trusted with the world's history... and now yours." + "Backed by Iron Mountain, protecting what matters most since 1951." + input "ZIP" + "Get started" + "Alder Systems 78 is rated 4.0/5 from 1,300 reviews on Trustpilot"; video hero autoplay/loop/muted | Dibangun apa adanya; foto + video diganti placeholder berlabel "[VIDEO — hero Alder Systems 78: orang membawa kotak di rumah terang]" (video tidak dibangun, durasi file tidak terukur) | Tidak |
| 3 | Homepage | Cara kerja | "White-glove care, handled end to end" + 4 kartu ("Picked up from your door" / "Photographed and cataloged" / "Protected in a secure facility" / "Delivered back on request") + "Safe, monitored and protected" | Dibangun apa adanya | Tidak |
| 4 | Homepage | Perbandingan | "Alder Systems 78 vs. traditional storage solutions" + tabel 6 fitur (Alder Systems 78 vs Traditional self-storage) + "Get a free quote" | Dibangun apa adanya sebagai tabel dengan centang/silang | Tidak |
| 5 | Homepage | Kepercayaan / testimoni | "240,000 Iron Mountain customers" + "Trustpilot 4.0/5" + 3 kutipan (Brian Laird, Sharon W., Santrice) + "Trusted by people and brands who can't afford to get it wrong" + "Instant Dream Home" / "Netflix" + "Watch Instant Dream Home trailer on YouTube" | Dibangun apa adanya; foto/trailer diganti placeholder berlabel | Tidak |
| 6 | Homepage | FAQ | "Frequently asked questions" + 5 pertanyaan | Dibangun apa adanya (pertanyaan saja; jawaban "How much storage do I need?" dikutip sampai bagian yang terlihat) | Tidak |
| 7 | Homepage | Lokasi | "Find Alder Systems 78 in your area" + daftar negara bagian/kota sampai "MASSACHUSETTS" / "Boston" | Dibangun apa adanya sampai "Boston" | Tidak |
| 8 | Homepage | Penutup + footer | "Your things deserve the Alder Systems 78 by Iron Mountain standard" + input "ZIP" + "Get a free quote"; footer + "©2026Clutter, Inc. All rights reserved. DOT Number #2719785" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Nav pill sticky | Header tetap terlihat di atas saat scroll | Pill dibuat sticky — sesuai §8A BELUM (sticky dicatat, bukan animasi berdurasi) | Tidak — §8A BELUM |
| 10 | Homepage | Hover "How it works" | Latar pill abu-abu muda muncul di belakang teks | Tanpa perubahan saat hover — sesuai §8A BELUM, "tidak tercatat" | Tidak — §8A BELUM |
| 11 | Homepage | Hover "Get a free quote" | Tidak ada perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 12 | Homepage | Carousel | Carousel keamanan + carousel testimoni, titik-titik di samping; tidak ada gerak tertangkap | Statis, tanpa auto-advance — sesuai §8A BELUM, "tidak tercatat" | Tidak — §8A BELUM |
| 13 | #storage | Halaman kedua | Anchor di homepage yang sama, scroll ke "White-glove care, handled end to end" — BUKAN halaman terpisah | Tautan "How it works" meng-scroll ke seksi cara kerja; tidak ada view terpisah | Tidak — §11 |

## Yang tidak bisa direplika (dan kenapa)

- Video hero — autoplay/loop/muted ada di JS, tetapi durasi file video tidak terukur; video tidak dibangun, diganti placeholder berlabel.
- Carousel — nilai terminal spesifik (auto-advance 5000ms, progress bar 4000ms, fade 500ms) tetap terminal-only karena baris r4 BELUM; carousel dibangun statis.
- Tidak ada banner cookie / pop-up / announcement bar yang terlihat — tidak ada yang dibangun.
- §8A 0/4, semua BELUM, durasi "tidak tercatat" — tidak ada stand-in durasi pada situs ini.
