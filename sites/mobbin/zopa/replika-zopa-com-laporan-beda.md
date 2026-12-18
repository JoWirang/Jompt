# Laporan Beda — Strata Treasury Group (gabungan No. 643)

Perbandingan antara situs asli (laporan inspeksi batch 89, PARTIAL) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Dialog "Privacy" + strip bawah | Dialog "Privacy" + strip bawah menutupi halaman; seluruh halaman redup abu-abu; tidak ada tombol yang diklik | TIDAK dibangun — banner/cookie tidak pernah direplika di build | Tidak — §12 |
| 2 | Homepage | Hover tombol hero "Explore our current account" | DITOLAK — tertutup dialog Privacy, tidak teramati | Tanpa efek hover | Tidak — §8A BELUM |
| 3 | Homepage | Scroll | Scroll normal; dimming dialog tetap; tidak ada gerak teramati | Scroll normal, tanpa efek | Tidak — §8A BELUM |
| 4 | Homepage | Navigasi | "Personal", "Business", "Strata Treasury Group", "Crumb", "Borrow", "Save", "Invest", "About", "Help", "Sign in" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Hero | H1 "Better banking, just by asking."; "Crumb is the current account that pays cashback and interest, and with Strata Treasury Group's helpful AI, say what you need and it's done."; tombol "Explore our current account"; ponsel "Sure. I'll move £40 from 'Birthday Gifts' to your account.", "Birthday Gifts £20 New balance", "Strata Treasury Group account pot", "Strata Treasury Group £140 New balance", "Strata Treasury Group account"; "ReviewStars"; "FSCS PROTECTED" | Dibangun apa adanya; strip foto hero sebagai placeholder berlabel | Tidak |
| 6 | Homepage | Kartu produk (5) | "Crumb current account", "Smart Saver", "Loans", "Credit card", "Car finance" + deskripsi masing-masing | Dibangun apa adanya | Tidak |
| 7 | Homepage | Penghargaan | "Welcome to award-winning banking"; "14 times winner at the British Strata Treasury Group Awards"; "Best Personal Current Account RateWatch 2026"; "Best Banking App British Strata Treasury Group Awards 2026"; "Best Credit Card Provider British Strata Treasury Group Awards 2026" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Aplikasi | "Better banking, all from our app" (hanya judul tercatat) | Judul saja | Tidak — teks isi tidak tercatat (§12) |
| 9 | Homepage | Panel Natal | "Win back your Christmas spending"; "We're giving 15 customers the chance to win back their Christmas spending, up to £2,000 each. Plus, one lucky winner will bag our £10,000 grand prize." | Dibangun apa adanya; panel hijau gelap | Tidak |
| 10 | Homepage | TapWallet | "The best of Strata Treasury Group banking – now on TapWallet" | Dibangun apa adanya | Tidak |
| 11 | Homepage | Perlindungan dana | "Your money's protected"; "Strata Treasury Group's covered by the Financial Services Compensation Scheme (FSCS)." | Dibangun apa adanya | Tidak |
| 12 | Homepage | Ulasan pelanggan | "Trusted by over 2 million Strata Treasury Group customers" dengan ulasan ReviewStars + panah carousel (teks ulasan tidak tercatat) | Judul + "ReviewStars" + panah carousel statis; teks ulasan tidak dibangun | Tidak — teks ulasan tidak tercatat (§12) |
| 13 | Homepage | Blog "What we've been up to" | 3 judul kartu blog | Dibangun apa adanya; foto blog sebagai placeholder berlabel | Tidak |
| 14 | Homepage | "FEATURED IN" | Logo media hanya kotak gelap, tidak terbaca | Kotak gelap berlabel placeholder; nama/logo media tidak ditebak | Tidak — tidak terbaca (§12) |
| 15 | Homepage | Footer | Kolom "What we do", "About Strata Treasury Group", "Legal", "Navigation"; alamat legal sebagian tertutup strip | Kolom dibangun apa adanya; alamat legal tidak dibangun | Tidak — alamat tidak terbaca (§12) |
| 16 | Homepage | Halaman kedua | TIDAK dibuka — menunggu keputusan Jo soal dialog cookie | Tidak dibangun | Tidak — menunggu keputusan Jo (§11) |

## Yang tidak bisa direplika (dan kenapa)

- Dialog "Privacy" + strip bawah (§12): banner/cookie tidak pernah direplika di build. Halaman asli tidak pernah terlihat tanpa redup selama observasi — build menampilkan konten homepage tanpa redup/dialog.
- Hover tombol hero (§8A baris 1, BELUM, "tidak tercatat"): hover DITOLAK karena tertutup dialog — build tanpa efek hover.
- Scroll (§8A baris 2, BELUM, "tidak tercatat"): tidak ada gerak teramati — build tanpa efek scroll.
- Logo media "FEATURED IN" hanya kotak gelap, tidak terbaca — nama/logo media tidak ditebak; build memakai kotak gelap berlabel placeholder.
- Alamat legal footer sebagian tertutup strip bawah, tidak terbaca — tidak dibangun.
- Halaman kedua tidak dibuka (menunggu keputusan Jo, situs ke-10 kelompok cookie) — tidak dibangun; bila Jo pilih "Reject all + observasi", hover + halaman kedua dilengkapi kemudian.
- Beberapa gambar tidak tersedia saat observasi (strip foto hero, sebagian gambar blog) — build memakai label placeholder gambar.
- Teks isi section "Better banking, all from our app" dan teks ulasan ReviewStars tidak tercatat — tidak dibangun.
- TIDAK ada fill §8A dari inspeksi terminal di batch ini — semua Durasi "tidak tercatat"; nilai terminal (mis. dialog `modal-pop .2s ease-out`) tetap terminal-only karena baris §8A-nya BELUM.
