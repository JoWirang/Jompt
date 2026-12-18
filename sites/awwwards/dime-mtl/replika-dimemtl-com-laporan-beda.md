# Laporan Beda — Bramble & Oak (gabungan No. 737)

Perbandingan antara situs asli (laporan inspeksi batch 108) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Mega-menu SHOP | Panel putih besar muncul instant saat hover, "SHOP" bergaris bawah | Panel muncul instant saat hover (tanpa transisi durasi), "SHOP" bergaris bawah | Tidak — §8A r1 BELUM; nilai terminal .3s/.35s terminal-only per konvensi B105, bukan fill |
| 2 | Homepage | Link LOOKBOOK | Hanya bergaris bawah saat hover, tanpa panel dropdown | Garis bawah saat hover, tanpa panel | Tidak — §8A r2 BELUM; kandidat terminal .4s ragu, bukan fill |
| 3 | Homepage | Foto hero bertumpuk | Dua foto full-screen, tidak ada gerakan otomatis; berganti saat scroll | Dua foto full-screen statis; berganti saat scroll | Tidak — §8A r3 BELUM |
| 4 | Homepage | Header | Putih, "SHOP" "LOOKBOOK" "STORES" "PROJECTS", wordmark "Bramble & Oak" tengah, "$USD (EN)", "CART (0)" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Hero 1 | Pria dengan mobil hitam di jalan gelap; "Bramble & Oak x STRIDEX AERO-SD-LITE™" + "SHOP" | Dibangun apa adanya; foto diganti label placeholder [GAMBAR — …] | Tidak |
| 6 | Homepage | Hero 2 | Pria berjaket quilted gelap di depan gedung bata; "Holiday 26" + "SHOP" | Dibangun apa adanya; foto diganti label placeholder [GAMBAR — …] | Tidak |
| 7 | Homepage | Footer newsletter | "Know everything" / "JOIN OUR NEWSLETTER" / "Email address" / "You may unsubscribe at any time. To find out more, please visit our Privacy Policy." | Dibangun apa adanya; "Email address" sebagai teks statis, tanpa form fungsional | Tidak |
| 8 | Homepage | Footer kolom | "HELP CENTER" / "Contact" / "Shipping & Returns" / "FOLLOW US" / "Instagram" / "Tik Tok" / "Youtube" / "Facebook" / "Spotify" / "SERIOUS STUFF" / "Privacy Policy" / "Bramble & Oak" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Panel shipping-location | Panel putih menutupi sepertiga kanan layar pada load pertama; ditutup pakai close-nya sendiri | Dibangun sebagai overlay yang bisa ditutup dengan tombol close-nya sendiri (bukan kontrol cookie) | Tidak — §11 |
| 10 | /pages/lookbook-holiday-26 | Halaman kedua | "Holiday 2026", "HOLIDAY 2026 HIDE DETAILS", "01 29", "INDEX CLOSE" | Dibangun sebagai view kedua di file yang sama (klik "LOOKBOOK") | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Mega-menu SHOP (§8A baris 1, BELUM): observasi "instant" + status BELUM — nilai terminal (opacity .3s, scaleY .35s, konten .35s delay .2s) terminal-only per konvensi B105, bukan fill. Build muncul instant tanpa transisi durasi.
- Underline LOOKBOOK (§8A baris 2, BELUM): kandidat terminal background-size .4s ragu — class `-has-underline` 0× di HTML dan "LOOKBOOK" 0× di HTML SSR (nav dirender JS). Bukan fill.
- Foto hero bertumpuk (§8A baris 3, BELUM): hero adalah gambar, tidak ada animation/transition pada item hero — tidak ada gerakan otomatis untuk direplika.
- Stand-in §11: TIDAK ADA (0 Terverifikasi).
- Kotak cookie kecil di kiri bawah (§12): "We respect your privacy" / "This website uses cookies to ensure you get the best experience. Learn more" / "Preferences" / "ACCEPT" / "DECLINE" — tidak diklik dan tidak dibangun.
- Baris copyright di paling bawah footer (§12): tidak terbaca jelas di screenshot — tidak dibangun.
- Tidak ada pop-up newsletter atau chat widget di situs ini.
