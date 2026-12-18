# Laporan Beda — Mateo Cruz Prime (gabungan No. 945)

Perbandingan antara situs asli (laporan inspeksi batch 149) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Preloader | Layar hitam + tumpukan foto (§8A r2) | Layar hitam, huruf putih raksasa, tumpukan foto di tengah berganti tiap capture (mata di atas potret duo, lalu mata di atas potret jaket oranye) | Dibangun sebagai intro view hitam dengan tumpukan foto placeholder yang berganti: Loading→Final setelah 4500 ms, Final→Right setelah 1000 ms, transisi 1 detik | Tidak — §8A r2 Terverifikasi, nilai terukur dipakai |
| 2 | Homepage | Hero reveal | Hero muncul setelah sekitar 10 detik (setelah preloader) | Hero dibangun settled SETELAH intro view ~10 detik (setTimeout 10 detik) | Tidak — §11 |
| 3 | Homepage | Header + jam (§8A r1) | "LONDON, UK", jam live "1:00 PM" → "1:01 PM" → "1:02 PM", "WORK", "INFO" | Dibangun apa adanya; jam JS asli zona Europe/London, format 12-jam, tick terlihat tiap 1 menit (refresh internal 1 detik) | Tidak — §8A r1 Terverifikasi, nilai terukur dipakai |
| 4 | Homepage | Wordmark + teks duo | "Mateo Cruz Prime™" raksasa, "Mateo Cruz Prime™ Mateo Cruz Prime is a Photographer Duo", "Mason Branham and Jordan Johnson.", "Based out of London. Available for hire.", "Worldwide. ©2024" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Foto hero + crossfade (§8A r4/r8) | Foto crossfade (potret duo biru ke potret oranye dan kembali) saat scroll; tidak berubah sendiri | Dibangun sebagai dua foto placeholder yang crossfade + wordmark berskala saat scroll; tidak ada perubahan otomatis | Tidak — §8A r4/r8 BELUM |
| 6 | Homepage | Label kursor (§8A r5) | "DISCOVER" dalam pil putih di atas foto hero, mengikuti kursor | Dibangun sebagai label STATIS di atas foto hero (mouse-follow tidak terverifikasi) | Tidak — §8A r5 BELUM |
| 7 | Homepage | Hover (§8A r6/r7) | "WORK": tidak ada perubahan terlihat; "INFO": teks masuk cakram hitam (instant swap) | Tidak dibangun sebagai animasi | Tidak — §8A r6/r7 BELUM |
| 8 | Homepage | Footer | Tidak ada footer; homepage satu layar | Tidak dibangun footer; homepage satu layar + ruang scroll untuk crossfade | Tidak |
| 9 | Work (hal. 2) | Transisi + halaman (§8A r3) | Wipe bar hitam + fragmen teks bergeser ("CEPT", "N", "PIENTIAL"), tertangkap mid-flight; halaman Work settled 8 detik kemudian: "Mateo Cruz Prime™", "WORK", "INFO", "ALL", "CONCEPT", "DESIGN", "EXPERIENTIAL", "VFX", "SCROLL" | Dibangun sebagai view terpisah di file yang sama; klik "WORK" memicu wipe bar hitam + fragmen teks bergeser, lalu view Work tampil | Tidak — §8A r3 Terverifikasi, durasi wipe tidak tercatat (durasi wipe di build stand-in) |

## Yang tidak bisa direplika (dan kenapa)

- Badge Mateo Cruz Prime ("Buy $49 USD" / "Made in Mateo Cruz Prime") — TIDAK dibangun; chrome platform, bukan konten situs; teksnya di §12 spec.
- Waktu page data "6:14 PM" — BUKAN waktu observasi (waktu render server); tidak dipakai. Jam di build memakai waktu London live saat dibuka.
- Durasi wipe transisi ke Work "tidak tercatat" di terminal — durasi wipe di build adalah stand-in 0,8 detik (tween entrance hero 1,3 detik adalah reveal teks, bukan wipe — tidak dipakai).
- Label "DISCOVER" — mouse-follow tidak terverifikasi; dibangun statis.
- Foto hero — foto asli (potret duo biru, potret oranye, close-up mata) diganti placeholder berlabel [FOTO …]; tidak ada aset eksternal di build.
- Hover "WORK"/"INFO" — tanpa gerak terukur; tidak dibangun sebagai animasi.
