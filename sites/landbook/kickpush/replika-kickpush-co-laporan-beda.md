# Laporan Beda — Klara Holm Collective (gabungan No. 763)

Perbandingan antara situs asli (laporan inspeksi batch 113) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Latar + header | Latar merah terang solid, teks putih; wordmark "Klara Holm Collective" kiri atas, navigasi "Work" / "Story" / "Contact" kanan atas | Dibangun apa adanya | Tidak |
| 2 | Homepage | Hero | "It's not what you say. It's what you do." + "We've been delivering digital products for a decade." + "We've helped clients in 12 countries, and we're only just getting started." | Dibangun apa adanya; headline fade-in 1 detik ease-out saat load (keyframes opacity 0→1 + scale .975→1) | Tidak |
| 3 | Homepage | Kolase kartu proyek | Kartu-kartu kecil miring putih / pink pucat / kuning pucat / biru pucat, saling tumpang tindih, teks hitam kecil + "See all projects →" | Dibangun apa adanya sebagai kartu miring statis | Tidak |
| 4 | Homepage | Manifesto / penutup | "We never go missing." + "We get back to everyone right away." | Dibangun apa adanya; fade-in 1 detik ease-out saat masuk view (IntersectionObserver, pemicu inView) | Tidak |
| 5 | Homepage | Blok hitam | Blok hitam dengan heading putih, teks putih, tombol putih: "See for yourself." + "hello@klaraholmcollective.example" + "Copy to clipboard" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Footer | Daftar "About the studio", "Our work" (Scribe / Nimble / Spike / Breeze / Moxie / Vibe), "We are hiring" (8 peran), "We always deliver on time." | Dibangun apa adanya | Tidak |
| 7 | Homepage | Fade hero (r1) | Fade pucat pink-putih → putih solid saat load | Dibangun dengan nilai fill 1 detik, ease-out (keyframes opacity 0→1 + scale .975→1) | Tidak — §8A Terverifikasi, fill diterapkan |
| 8 | Homepage | Fade closing (r2) | Fade pucat → putih solid saat scroll ke dalam view | Dibangun dengan nilai fill 1 detik, ease-out, pemicu masuk view | Tidak — §8A Terverifikasi, fill diterapkan |
| 9 | Homepage | Hover pill Work/Story (r3) | Latar pill membulat merah lebih gelap muncul di belakang tautan yang di-hover | Pill hover dibangun sebagai ganti latar saat hover, tanpa durasi — sesuai §8A BELUM, "tidak tercatat" | Tidak — §8A BELUM |
| 10 | /about | View Story | "We once thrived in the Big Smoke." + "2015–2016" + "Growing pains: The first year of Klara Holm Collective."; tautan "Story" menampilkan pill merah gelap | Dibangun sebagai view terpisah; tautan "Story" aktif dengan pill merah gelap | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Tidak ada banner cookie / pop-up / announcement bar yang terlihat — tidak ada yang dibangun.
- Hover pill r3: nilai terminal (transition .2s ease-in-out + delay .1s) tetap terminal-only karena baris BELUM; build memakai ganti latar hover tanpa durasi yang diklaim.
- §8A 2/3 Terverifikasi; fill diterapkan: r1 dan r2 = 1 detik, ease-out (mengganti stand-in lama 0,6 detik). Tidak ada stand-in yang tersisa.
