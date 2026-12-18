# Laporan Beda — Beacon Labs 26 (gabungan No. 690)

Perbandingan antara situs asli (laporan inspeksi batch 98) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Menit live (§8A r1) | Vélez 106' → 107' → 108' dalam tiga keadaan; pola sama Cincinnati 79' → 80', Instituto 18' → 19'; ±1 menit per tick | JS asli berdetak tiap 60 detik mulai dari nilai terakhir teramati: Vélez 108', Cincinnati 80', Instituto 19' | Tidak — §8A r1 Terverifikasi, "±1 menit per tick"; TIDAK ADA NILAI CSS (terminal-only: tidak ada) |
| 2 | Homepage | Hover baris pertandingan (§8A r2) | Baris "Everton 3:00 PM Liverpool" berubah abu-abu muda saat hover, tanpa gerak | Hover baris berubah abu-abu muda, tanpa gerak | Tidak — §8A r2 BELUM |
| 3 | Homepage | Hover "About" (§8A r3) | Tidak ada perubahan terlihat; menu tidak terbuka saat hover | Hover "About" tanpa perubahan; menu hanya terbuka saat klik | Tidak — §8A r3 BELUM |
| 4 | Homepage | Menu About (§8A r4) | Menu ("Company", "Careers", "Advertise with us") muncul dalam satu langkah saat diklik | Menu muncul instan saat klik; "Company" membuka view kedua | Tidak — §8A r4 BELUM |
| 5 | Homepage | Skeleton loading (§8A r5) | Load 1 hanya bar placeholder abu-abu; Load 2/3 terisi | Build keadaan terisi (bukan skeleton) + §11 | Tidak — §8A r5 BELUM |
| 6 | Homepage | Header (§8A r6) | Tetap menempel di atas layar saat scroll | Header dibangun menempel di atas | Tidak — §8A r6 BELUM |
| 7 | Homepage | Iklan Samsung | Iklan Samsung berbahasa Arab di atas dan di samping, call to action "اكتشف الآن"; pada Load 3 iklan atas tidak muncul | Slot iklan dibangun sebagai placeholder berlabel "[SLOT IKLAN]", bukan kreatif iklan + §11 | Tidak — placeholder sesuai instruksi parent |
| 8 | Homepage | Daftar pertandingan "Today" | Fixture live Sabtu 29 Nov 2026, jam sesuai zona waktu browser +03; daftar panjang berlanjut melalui banyak negara/liga sampai Wales | Fixture yang dikutip di §7 spec dibangun apa adanya + §11 (data live); liga/negara antara Argentina dan Wales serta setelah Wales tidak dibangun karena tidak tertangkap terbaca (§12) | Tidak |
| 9 | Homepage | Top leagues | 10 liga + "All leagues" | Dibangun apa adanya | Tidak |
| 10 | Homepage | News | 5 headline + sumber + waktu + "See more" | Dibangun apa adanya | Tidak |
| 11 | Homepage | Footer | "Beacon Labs 26 is the essential football app." + tautan + "© Copyright2026FotMob" + legal + "Follow us" | Dibangun apa adanya | Tidak |
| 12 | /aboutUs/company | Hero | Hero blank putih, hanya tombol panah bawah melingkar abu-abu, tanpa heading terbaca | Hero dibangun blank putih dengan tombol panah; isi terisi setelah scroll + §11 | Tidak |
| 13 | /aboutUs/company | Teks perkenalan | "Since the beginning, we've been all about football. …" + "The team behind the app are [terpotong]" + "Our team consists of people from around the world, …" + "Recognized by the biggest in the game." | Dibangun apa adanya; "The team behind the app are…" ditampilkan terpotong, TIDAK dilengkapi | Tidak |
| 14 | /aboutUs/company | Angka statistik | TIDAK terlihat di screenshot (ruang kosong) | Tidak dibangun | Tidak — §12 |
| 15 | /aboutUs/company | Penutup | "The world's biggest football app" / "Football fans all over the world rely on Beacon Labs 26. Download the app and join us!" / "Download the app" / "Do you want to get in touch with Beacon Labs 26? Please, write to us at hello@beaconlabs26.example" | Dibangun apa adanya sebagai view kedua | Tidak |
| 16 | Homepage | Selector tabel liga | Tidak tertangkap terbaca di screenshot | Tidak dibangun; tidak ada angka tabel yang dikutip | Tidak — §12 |

## Yang tidak bisa direplika (dan kenapa)

- Menit live (§8A baris 1, Terverifikasi, "±1 menit per tick"): TIDAK ADA NILAI CSS — tick menit digerakkan data/JS situs, bukan CSS (tidak ada `60000` / `setInterval` di HTML homepage). Build memakai JS asli yang berdetak tiap 60 detik mulai dari nilai terakhir teramati (Vélez 108', Cincinnati 80', Instituto 19') + §11.
- Hover baris pertandingan (§8A baris 2, BELUM): kandidat terminal `.15s` ease (default Tailwind, `.hover\:bg-cardHover:hover` memakai warna cardHover) TIDAK diisi ke §8A — aturan hover itu sendiri tidak membawa durasi dan pemakaian `transition-*` pada baris tidak bisa dikonfirmasi dari HTML SSR. Build memakai perubahan warna hover tanpa durasi yang diklaim.
- Menu About (§8A baris 4, BELUM): kandidat terminal animasi `enter` `.15s` ease TIDAK diisi ke §8A — observasi menangkap menu muncul dalam satu langkah tanpa fade/slide (preseden G19 B91: dropdown instant = BELUM). Build membuka menu secara instan saat klik.
- Skeleton loading (§8A baris 5, BELUM): kandidat terminal `1.5s` (`react-loading-skeleton` / `react-placeholder-pulse`) TIDAK diisi ke §8A — 1.5s adalah siklus denyut/shimmer bar placeholder, bukan durasi swap bar→konten. Build langsung keadaan terisi.
- Sticky header (§8A baris 6, BELUM): terminal-only — class `.sticky` ada di CSS tapi tidak ada di HTML homepage; sticky dikecualikan dari Terverifikasi. Build menempelkan header tanpa durasi yang diklaim.
- Iklan Samsung: kreatif iklan tidak dibangun; hanya slot placeholder berlabel.
- Angka statistik halaman /aboutUs/company — tidak terlihat di screenshot — tidak dibangun.
- Selector tabel liga — tidak tertangkap terbaca — tidak dibangun.
- Pertandingan di liga/negara antara Argentina dan Wales serta setelah Wales — tidak tertangkap terbaca — tidak dibangun.
- Tidak ada banner cookie/privacy di situs ini.
