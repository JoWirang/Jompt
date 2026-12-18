# Laporan Beda — Metrik 57 (gabungan No. 518)

Perbandingan antara situs asli (laporan inspeksi batch 64) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Scroll reveal bagian fitur + jendela aplikasi | Bagian masuk ke pandangan saat scroll; tidak ada gerakan, durasi, atau easing yang bisa diukur dari screenshot diam | Semua bagian tampil statis, tanpa animasi reveal | Tidak — gerakan tidak terukur; durasi asli "tidak tercatat"; nilai terminal `fadeIn .3s` / `slide-up .5s` tidak dipakai karena pemakaiannya tidak terverifikasi |
| 2 | Homepage | Toggle Mac / iPhone | Demo disajikan sebagai aplikasi live di browser; toggle tidak diganti selama observasi, efek pergantian tidak terverifikasi | Toggle statis pada tampilan Mac; tampilan iPhone tidak dibangun | Tidak — tampilan iPhone tidak teramati; transisi terminal .15s tidak dipakai (TERMINAL-ONLY) |
| 3 | Homepage | Hover tombol hero "Try Metrik 57" / "See it in action" | Tidak ada perubahan warna, ukuran, atau teks yang terlihat di screenshot | Hover tidak mengubah apa pun | Tidak — gerakan tidak teramati; transisi terminal `.hero-cta` box-shadow .4s tidak dipakai (TERMINAL-ONLY) |
| 4 | Homepage | Load banner Black Friday + hero | Tidak ada gerakan yang teramati di screenshot diam | Banner dan hero tampil statis | Tidak — gerakan tidak teramati; rotasi cincin CTA 4s dari terminal tidak dipakai (TERMINAL-ONLY, milik cincin CTA, bukan banner/hero) |
| 5 | Homepage | Banner Black Friday | "BLACK FRIDAY" (pill), "50% off Metrik 57 Pro until Monday", "Get the deal →" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Jendela demo aplikasi | Tampilan Mac: sidebar + panel utama "Good afternoon, Alex", action items, recent notes | Tiruan statis tampilan Mac dengan teks yang sama | Tidak — bukan aplikasi interaktif |
| 7 | Homepage | Bagian fitur | "EVERY MEETING, EFFORTLESSLY", "HOW IT WORKS" 3 langkah, "Privacy first", "Premium AI" 4 model, "Smart templates", "Ask your meetings", "15 connectors", "Automated recaps" | Semua dibangun sebagai teks statis | Tidak |
| 8 | Homepage | Pita statistik | "TRUSTED BY TEAMS IN 150+ COUNTRIES", "1M+ Notes generated privately", "150+ Countries · 45+ U.S. states", "4 Premium AI models included", "0 Bots in your call. Ever." | Dibangun apa adanya | Tidak |
| 9 | Homepage | Teaser harga | "From $15/mo. Every device. Every AI model." | Dibangun apa adanya | Tidak |
| 10 | Homepage | Footer | "Your private meeting companion. Built for people who live in meetings and still want to think for th" [terpotong] | Dikutip apa adanya dalam keadaan terpotong, tanpa dilengkapi | Tidak — teks terpotong tidak dilengkapi |
| 11 | Homepage | Tombol "Get Metrik 57 Pro" di area header | Tidak terlihat jelas di screenshot hero | Tidak dibangun | Tidak — tidak terverifikasi |
| 12 | /pricing | Kartu Metrik 57 Pro | "$ 15.00 /month", "$240.00 Billed annually · $180.00/year on the web" | Dibangun apa adanya, kedua angka tahunan dikutip | Tidak — kontradiksi dua angka dicatat dua arah di §7, tidak direkonsiliasi |
| 13 | /pricing | Kartu Metrik 57 Teams | "$ 20.00 /seat/month", "From 5 seats · add or remove seats anytime" | Dibangun apa adanya | Tidak |
| 14 | /pricing | Tabel perbandingan + FAQ | "How Metrik 57 Pro compares", "Frequently asked questions" — di bawah fold, isi tidak teramati | Tidak dibangun; hanya judul di §12 | Tidak — isi tidak teramati |
| 15 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gerakan scroll-reveal, pergantian toggle, dan hover CTA: tidak ada yang terverifikasi (§8A 0/4); build sepenuhnya statis. Nilai terminal (.15s toggle, .4s box-shadow hover CTA, 4s cincin CTA) hanya tercatat di section INSPEKSI TERMINAL pada prompt final, tidak dipakai di build.
- Tampilan iPhone dari toggle demo: tidak teramati (toggle tidak diganti); build hanya tampilan Mac statis.
- Tabel perbandingan dan FAQ halaman Pricing: di bawah fold, isi tidak teramati; hanya judulnya di §12.
- Item daftar lanjutan kartu Pro dan Teams: di bawah fold; tidak dikutip.
- Tombol "Get Metrik 57 Pro" di area header: tidak terlihat jelas di screenshot; tidak dibangun.
- Ikon logo Metrik 57 dan mark model AI: diganti teks/placeholder dekoratif, bukan aset asli.
- Teks footer yang terpotong ("think for th"): dikutip apa adanya, tidak dilengkapi.
