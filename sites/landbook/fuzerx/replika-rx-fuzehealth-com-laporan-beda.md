# Laporan Beda — KinetixOps Collective (gabungan No. 771)

Perbandingan antara situs asli (laporan inspeksi batch 115) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Header hijau gelap, logo putih, navigasi putih, tombol pill hijau terang "Get in touch" | Dibangun apa adanya | Tidak |
| 2 | Homepage | Hero | "The Future of Pharmacy" / "Built for Life Sciences, Payers and Providers" + tangan memegang botol obat cokelat berlabel putih di atas salib besar abu-abu pucat | Dibangun apa adanya; foto diganti placeholder berlabel "[GAMBAR — tangan memegang botol obat cokelat berlabel putih di atas bentuk salib besar]" | Tidak |
| 3 | Homepage | Kemampuan | "Pharmacy Capabilities Built for Better Patient Experiences" + 4 item (Digital First, Payment Flexibility, Home Delivery, Order Updates) | Dibangun apa adanya | Tidak |
| 4 | Homepage | Platform | "A Streamlined Experience at Every Step" + 3 kartu gelap (Dispensing, Virtual Pharmacy, Patient Services) | Dibangun apa adanya; teks yang terpotong di screenshot dibangun sebatas bagian yang terlihat, tanpa penanda "[terpotong]" | Tidak |
| 5 | Homepage | Hub | "Hub" + "PROGRAMS" / "Access+" / "Access Fertility" | Dibangun apa adanya; paragraf terpotong dibangun sebatas bagian yang terlihat | Tidak |
| 6 | Homepage | Fertility | "Fertility" + gambar ponsel | Dibangun apa adanya; gambar diganti placeholder "[GAMBAR — ponsel]" | Tidak |
| 7 | Homepage | Inovasi | "Industry-Leading Innovation" + "Explore Our APIs" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Therapeutic areas | "Deep Expertise Across Therapeutic Areas" + Women's Health / Endocrinology / Immunology + 3 foto | Dibangun apa adanya; foto diganti placeholder "[GAMBAR]" | Tidak |
| 9 | Homepage | Statistik | "25M+" / "6M+" / "41%+" / "81" / "90%" / "75%+" | Dibangun sebagai teks STATIS, bukan count-up — sesuai aslinya | Tidak |
| 10 | Homepage | Packaging + fulfilment | "Custom Packaging" + "Pharmacy Fulfillment Made Easy" (50 State Shipping, Broad Insurance Support) | Dibangun apa adanya | Tidak |
| 11 | Homepage | Mengapa memilih | "Why Healthcare Innovators Choose Us" + 6 item + "Contact sales" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Footer | Kolom tautan + segel akreditasi "ACCREDITED / Mail Service Pharmacy / Expires 04/01/2029" + alamat Hayward + teks legal | Dibangun apa adanya | Tidak |
| 13 | Homepage | Strip cookie + dimming | Strip putih bawah + overlay dimming abu-abu di seluruh halaman; tombol "Cookie Preferences (Do Not Sell Or Share My Personal Information)" / "Reject Optional Cookies" / "Accept Optional Cookies" | TIDAK dibangun (banner cookie tidak pernah di build); teks hanya di §12 spec | Tidak — aturan keras |
| 14 | Homepage | Hover | Tidak dites (hover "Dispensing" ditolak karena tertutup overlay cookie) | Tanpa perubahan saat hover | Tidak — tertunda, menunggu keputusan Jo |
| 15 | Halaman kedua | — | Tidak dikunjungi (cookie memblokir) | Tidak ada view kedua | Tidak — tertunda, menunggu keputusan Jo |
| 16 | Homepage | Animasi §8A | r1 hero/konten BELUM, r2 dimming cookie BELUM — durasi "tidak tercatat" | Statis, tanpa animasi | Tidak — §8A 0/2, tidak ada stand-in |

## Yang tidak bisa direplika (dan kenapa)

- Strip cookie + overlay dimming — tidak diklik dan tidak dibangun (banner cookie tidak pernah di build); teksnya hanya dicatat di §12 spec. Dimming berasal dari OneTrust SDK eksternal; tidak ada durasi terukur (terminal-only).
- Hover dan halaman kedua — tidak teramati karena observasi PARTIAL (grup cookie #26); tertunda menunggu keputusan Jo.
- Foto (hero, fertility, therapeutic areas, packaging) — diganti placeholder berlabel "[GAMBAR …]".
- §8A 0/2, semua BELUM, durasi "tidak tercatat" — tidak ada stand-in durasi pada situs ini.
