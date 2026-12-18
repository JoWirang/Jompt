# Laporan Beda — Sable & Co Collective (gabungan No. 1057)

Perbandingan antara situs asli (laporan inspeksi batch 172) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Slideshow hero (§8A r1) | Klik hero image mengganti slide (slide potret buram ke slide "RTH" / "ready to hang"); rotasi otomatis tidak terverifikasi | Dibangun sebagai slideshow yang berganti slide saat gambar diklik, tanpa klaim rotasi otomatis + §11 | Tidak — §8A r1 BELUM (demote parent: content swap yang dipicu klik) |
| 2 | Homepage | Hover "FOLLOW ON INSTAGRAM" (§8A r2) | Tidak ada perubahan terlihat | Dibangun tanpa efek hover | Tidak — §8A r2 BELUM |
| 3 | Homepage | Hover "hello@sablecocollective.example" (§8A r3) | Tidak ada perubahan terlihat | Dibangun tanpa efek hover | Tidak — §8A r3 BELUM |
| 4 | Homepage | Scroll konten (§8A r4) | Halaman pada dasarnya satu layar; scroll tidak mengungkapkan bagian bawah terpisah | Dibangun satu layar, tanpa animasi scroll | Tidak — §8A r4 BELUM |
| 5 | Homepage | Pengecekan browser load pertama (§11) | "Checking your browser before accessing sablecocollective.example" / "Please wait for up to 5 seconds..." dengan cincin berputar; lolos sendiri tanpa klik/reload | TIDAK dibangun; hanya dicatat di §11 | Tidak — layar pengecekan browser, bukan konten situs |
| 6 | Homepage | Menu navigasi | Tidak ada menu navigasi; tidak ada halaman kedua internal | Tidak dibangun menu navigasi; tidak ada view internal kedua | Tidak — sesuai observasi |
| 7 | Homepage | Formulir waitlist (§11) | "(JOIN THE WAITLIST)" / "Get first access to typefaces and updates on latest projects." / "E-mail Address" / "SIGN UP"; tidak diisi | Ditampilkan statis; tombol tidak mengirim apa pun + §11 | Tidak — form tidak diisi |
| 8 | Instagram (external) | Halaman kedua (§9) | Profil Instagram "Sable & Co Collective.b.ito" (external, tab baru); "5,648 followers" / "1,660 following" + highlight | TIDAK dibangun sebagai view internal; hanya didokumentasikan di §9 spec/prompt; "FOLLOW ON INSTAGRAM" di build adalah tautan keluar ke profil tersebut | Tidak — halaman kedua external |
| 9 | Homepage | Warna dan tipografi | Halaman krem pucat; huruf kapital besar gelap; foto besar buram warna-warni di tengah | Dibangun dengan named colors saja (tanpa kode hex) dan generic sans-serif; nilai hex/font terukur hanya di section INSPEKSI TERMINAL prompt.md | Tidak — aturan build |

## Yang tidak bisa direplika (dan kenapa)

- Rotasi otomatis slideshow (§8A r1): tidak terverifikasi — build hanya berganti slide saat diklik (perilaku teramati); nilai zoom cover 50 detik dari terminal tetap terminal-only dan tidak masuk §8A.
- Layar pengecekan browser load pertama (§11): bukan konten situs — tidak dibangun.
- Halaman kedua Instagram (§9): external — tidak dibangun sebagai view internal.
- Formulir waitlist (§11): tidak diisi — dibangun statis, tidak mengirim.
- Tidak ada teks cookie: tidak ada banner/strip/panel cookie yang terlihat — tidak ada yang dibangun.
