# Laporan Beda — Ledgerly Group (gabungan No. 490)

Perbandingan antara situs asli (laporan inspeksi batch 58) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Headline | "The network for smarter financial products" (laporan browser); H1 SSR "Turn data into revolutionary financial products" — kontradiksi dua arah | Headline browser "The network for smarter financial products"; H1 SSR dicatat di spesifikasi §11/§12 | Tidak — headline browser menang |
| 2 | Homepage | Scroll reveal | Kartu produk dan fitur terungkap saat masuk tampilan | Reveal via IntersectionObserver, durasi stand-in 0.5s ease (diungkap di spesifikasi §11 dan di sini); §8A tetap "tidak tercatat" | Tidak — tidak ada satu durasi per elemen yang terukur |
| 3 | Homepage | Hover nav (Products, Pricing) | Tidak ada dropdown atau perubahan warna yang teramati | Tidak ada perubahan | Tidak |
| 4 | Homepage | Cookie bar | Strip bawah teal gelap: "Ledgerly Group uses cookies & third-party tools…" + "Manage", "Ok", "X"; terlihat di semua screenshot homepage | Tidak ada di build | Tidak — cookie bar tidak pernah direplika |
| 5 | Homepage | Seksi statistik + "See what's possible" | Tidak teramati di screenshot | Tidak dibangun | Tidak — tidak teramati |
| 6 | Homepage | Globe jaringan / panel API | Panel biru gelap dengan globe jaringan; panel navy "ledgerlygroup.example" + "POST /accounts/balance/get" + tab Auth/Balance/Identity/Transactions/Investments | Panel navy dengan teks yang sama; globe diganti placeholder berlabel | Tidak — gambar asli tidak tersedia |
| 7 | Homepage | Kartu Venmo | "for late night 🌮🌮🌮" dan "2m ago" | Sama | Tidak |
| 8 | Homepage | Form signup | "Take Ledgerly Group for a spin", field Work email / First name / Last name / Password / Company name / Country "United States", tombol "Create account"; tidak pernah diisi | Form statis yang sama | Tidak |
| 9 | Homepage | Load kedua | Kembali ke tengah bagian produk (kartu Fraud protection, Instant onboarding, Personal financial management, WonderWallet, "(•••) ••• 5040", LOW/HIGH/MEDIUM RISK, transaksi Magic Rides -$182, Sprout Market -$322, Argyle Co. +$1,200) | Kartu-kartu itu dibangun di bagian produk homepage | Tidak |
| 10 | Pricing | Kartu pricing | "Pay as You Go" $0, "Growth", "Custom" + baris fitur | Sama | Tidak |
| 11 | Pricing | Load pricing | Tidak ada gerakan timed yang teramati | Kartu statis | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Globe jaringan dan gambar-gambar lain: diganti placeholder berlabel; tidak ada gambar asli di build.
- Cookie bar OneTrust: tidak pernah direplika di build.
- Seksi statistik dan seksi stories "See what's possible": tidak teramati di screenshot, tidak dibangun.
- Durasi scroll reveal: keluarga keyframes Uh5oKa/GeEAHW di terminal tidak memberi satu durasi per elemen; build memakai durasi stand-in 0.5s ease yang diungkap di spesifikasi §11 dan di laporan ini; §8A tetap "tidak tercatat".
- H1 SSR "Turn data into revolutionary financial products": hanya dicatat di spesifikasi §11/§12; build memakai headline browser.
