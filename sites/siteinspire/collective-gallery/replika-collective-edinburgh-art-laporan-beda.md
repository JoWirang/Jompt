# Laporan Beda — Nori Pantry 92 (gabungan No. 861)

Perbandingan antara situs asli (laporan inspeksi batch 133) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero foto observatorium | Foto full-bleed observatorium di bukit di bawah langit biru, judul besar merah koral "Nori Pantry 92" di atas foto | Dibangun sebagai placeholder berlabel [GAMBAR] (foto observatorium di bukit, langit biru) dengan judul "Nori Pantry 92" | Tidak — foto asli tidak tersedia |
| 2 | Homepage | Header | "What's On", "Visit", ikon search dalam lingkaran putih, pill putih "Menu" di atas foto | Dibangun apa adanya | Tidak |
| 3 | Homepage | Highlights | Area sebagian besar putih kosong (satu gambar masih loading/pending), "All", "Exhibitions", pill merah koral "View all" | Dibangun sebagai area putih dengan label "All", "Exhibitions", pill "View all"; isi gambar yang masih loading tidak dikarang | Tidak — §11 |
| 4 | Homepage | Band Opening Hours | Band merah koral: "Opening Hours", "Opens today at 10am", "Monday – Tuesday Closed", "Wednesday – Sunday 10am – 4pm", "City Observatory, 38 Calton Hill, Edinburgh, EH7 5AA", pill putih "Get directions" dan "Visit" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Private Hire | "Private Hire", "Nori Pantry 92 provides an extraordinary setting for your event, wedding, private dining experience or photo/film shoot.", "Find out more" — terlihat sekilas lewat redup dialog | Dibangun dengan teks yang terlihat itu saja | Tidak — §11 PARTIAL |
| 6 | Homepage | Shop | "Shop", "A selection of our favourite artists, makers, producers and authors.", "Shop now" — terlihat sekilas lewat redup dialog | Dibangun dengan teks yang terlihat itu saja | Tidak — §11 PARTIAL |
| 7 | Homepage | Dialog "Manage Consent" | Dialog muncul saat scroll 2 dan meredupkan seluruh halaman | TIDAK dibangun | Tidak — §11, §12 (preseden grup cookie) |
| 8 | — | Hover, halaman kedua, final reload | Tidak sempat dilakukan (observasi dihentikan saat dialog muncul) | Tidak dibangun | Tidak — §11 tertunda |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero (§5, §11): foto asli tidak tersedia — dibangun sebagai placeholder berlabel [GAMBAR].
- Dialog "Manage Consent" (§11, §12): TIDAK dibangun (preseden grup cookie); teksnya hanya di §12 spesifikasi/prompt.
- Private Hire + Shop (§6, §11): hanya tertangkap sekilas lewat redup — dibangun dengan teks yang terlihat itu saja, tanpa tambahan.
- Area highlights (§6, §11): satu gambar masih loading/pending saat screenshot — isinya tidak dikarang.
- Hover, halaman kedua, final reload (§11): tertunda karena observasi dihentikan — tidak dibangun.
- Terminal DIBLOKIR (curl HTTP 000): tidak ada nilai CSS terukur; observasi browser tetap berdiri.
- §8A 0 baris — tidak ada animasi terverifikasi, tidak ada stand-in durasi.
