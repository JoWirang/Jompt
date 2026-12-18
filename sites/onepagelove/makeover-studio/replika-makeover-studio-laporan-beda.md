# Laporan Beda — Kern & Measure Plus (gabungan No. 910)

Perbandingan antara situs asli (laporan inspeksi batch 142) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Logo | Mark tiga daun/semanggi hitam kecil di tengah atas (tautan "Kern & Measure Plus") | Dibangun apa adanya | Tidak |
| 2 | Homepage | Heading | "A new version of / Kern & Measure Plus is on its way¹" | Dibangun apa adanya | Tidak |
| 3 | Homepage | Paragraf 1 | "We're preparing to release the next version of Kern & Measure Plus: a new site, a clearer way to work together, and a few things we've been building quietly in the background." | Dibangun apa adanya | Tidak |
| 4 | Homepage | Paragraf 2 | "Until then, the studio is open. If you're working on an interface, a brand, or a product and want experienced, hands-on design help, we'd love to hear what you're building²." | Dibangun apa adanya | Tidak |
| 5 | Homepage | Tombol | Pill hitam "Reach out on X" dengan mark X | Dibangun apa adanya | Tidak |
| 6 | Homepage | Footnote | "¹ Yes, Kern & Measure Plus is getting a Kern & Measure Plus." / "² DMs are open at x.example/kernmeasure." (abu-abu pucat, kecil) | Dibangun apa adanya; "x.example/kernmeasure" dipertahankan sebagai tautan (§11) | Tidak |
| 7 | Homepage | Hover | "Reach out on X" / logo: tidak ada perubahan yang jelas; tautan footnote bergaris bawah saat hover | Tanpa perubahan hover yang terlihat pada tombol/logo; tautan footnote bergaris bawah saat hover | Tidak — §8A r2 BELUM; kandidat tombol 0,2 detik / logo 0,24 detik dari terminal DITOLAK sebagai fill |
| 8 | Homepage | Scroll | Satu viewport, tidak bisa scroll | Dibangun sebagai satu viewport | Tidak — §8A r3 BELUM |
| 9 | Halaman kedua | X | "Access to x.com was denied / You don't have authorization to view this page. / HTTP ERROR 403" dengan tombol "Reload" | TIDAK dibangun — hanya didokumentasikan (§9) | Tidak — halaman tidak termuat |

## Yang tidak bisa direplika (dan kenapa)

- Halaman kedua X (HTTP 403, tidak termuat di browser) — hanya didokumentasikan (§9), TIDAK dibangun.
- Hover tombol opacity 0,2 detik / logo scale 0,24 detik (terminal, kandidat) — DITOLAK sebagai fill §8A r2 oleh parent karena perubahannya tidak tertangkap di screenshot (terlalu halus); build tidak memakai durasi itu; §8A r2 tetap BELUM, "tidak tercatat".
- Tautan footnote x.example/kernmeasure adalah copy homepage — dipertahankan sebagai tautan (§11).
- Tidak ada cookie banner, pop-up, atau chat widget di situs ini.
