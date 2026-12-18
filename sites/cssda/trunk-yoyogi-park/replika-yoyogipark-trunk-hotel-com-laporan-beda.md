# Laporan Beda — Briar Bistro(HOTEL) Briar Bistro PARK (gabungan No. 1175)

Perbandingan antara situs asli (laporan inspeksi batch 195) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Splash | Splash "Enter" | "Briar Bistro" / "Briar Bistro (HOTEL)" / "Briar Bistro PARK" / "Enter" / "© Briar Bistro co.,ltd. All Rights Reserved." | Dibangun sebagai view pertama; klik "Enter" menampilkan halaman About + §11 | Tidak — splash adalah cara masuk situs, bukan loader |
| 2 | About | Jam live (§8A r1) | Detik maju 10:58:05 → 11:00:33 dalam satu load | Dibangun sebagai jam JS live format D.MMM.YYYY / HH:mm:ss + teks cuaca apa adanya ("30.Nov.2026", "Clear", "5.7 - 13.6 °C") + §11 | Tidak — §8A r1 Terverifikasi (setInterval 1 ms; tampilan berubah tiap detik); jam build diperbarui tiap detik |
| 3 | About | Label lingkaran kursor (§8A r2) | Lingkaran duduk di atas "Stay" lalu "Restaurant"; tampil juga sebagai "Detail" di atas kartu artikel | Dibangun sebagai lingkaran 8×8 px yang mengikuti kursor (follow 0,8 detik) dan membesar 70×70 px dalam 0,2 detik saat hover tautan + §11 | Tidak — §8A r2 Terverifikasi |
| 4 | Splash | Hover ring "Enter" (§8A r3) | Cincin luar besar muncul di sekitar tombol saat hover | Tidak dibangun sebagai animasi khusus + §11 | Tidak — §8A r3 BELUM; terminal: tidak ada elemen outer ring terpisah |
| 5 | About | Hero split + tagline curve (§8A r4) | Hero terbelah dua panel; tagline melengkung mengikuti busur saat scroll | Dibangun statis (state akhir) + §11 | Tidak — §8A r4 BELUM; scroll-driven |
| 6 | About | Judul transisi halaman (§8A r5) | Layar judul "About" raksasa muncul, lalu konten halaman | Tidak dibangun + §11 | Tidak — §8A r5 BELUM; durasi tidak terisolasi di kode |
| 7 | About | Hero | "Briar Bistro (HOTEL) Briar Bistro PARK" / "Urban Recharge" / "About" (vertikal di kedua tepi) / "BOOK NOW" | Dibangun verbatim + §11 | Tidak |
| 8 | About | Tagline | "Finding both solace and stimulus in the heart of the city, forging a path to enduring vitality." / "この場所について" / "都市の真ん中にいて、安らぎと刺激の両方を見つけ、揺るぎない活力へと続く道を切り開く。" | Dibangun verbatim + §11 | Tidak |
| 9 | About | Kartu melingkar | "Stay" / "Restaurant" / "Rooftop Pool & Lounge" | Dibangun sebagai tiga kartu melingkar + §11 | Tidak |
| 10 | About | Artikel 01–04 | "01." "Architecture" / "02." "Interior" / "03." "Art" / "04." "Product" | Dibangun verbatim + §11 | Tidak — paragraf body Jepang di bawah artikel tidak terbaca, tidak dibangun |
| 11 | About | Neighbourhood | "Neighborhood" / "About Tomigaya" / "Home / About Briar Bistro(HOTEL) Briar Bistro PARK" | Dibangun verbatim + §11 | Tidak |
| 12 | About | Footer | Alamat, telepon, email, "Our Hotels", tautan navigasi dan legal, "Operated by Briar Bistro co., ltd." / "© Briar Bistro co.,ltd. All Rights Reserved." | Dibangun verbatim + §11 | Tidak |
| 13 | About | Bar bawah | "Tomigaya, Tokyo 30.Nov.2026 / 10:58:05 / Clear / 5.7 - 13.6 °C" / "JA / EN" | Dibangun dengan jam live + teks cuaca apa adanya + §11 | Tidak |
| 14 | Stay | Atas halaman | Foto full-bleed gedung beton + "BOOK NOW" + "Stay" vertikal + bar bawah | Dibangun atasnya saja sebagai section /stay di file yang sama + §11 | Tidak — konten kamar di bawah fold tidak terlihat |
| 15 | Stay | Pil "Enable Environment Sound" | Muncul di tengah bawah setelah reload akhir, tidak diklik | TIDAK dibangun; teks hanya di §12 + §11 | Tidak — pil hanya teks §12, tanpa audio |
| 16 | About/Stay | Kotak cookie Jepang | Kotak kecil kiri-bawah, tidak diklik | TIDAK dibangun; teks hanya di §12 + §11 | Tidak — cookie tidak dibangun |

## Yang tidak bisa direplika (dan kenapa)

- Jam live (r1, Terverifikasi): setInterval 1 ms di kode situs; tampilan berubah tiap detik — jam build diperbarui tiap detik (interval 1 detik) karena yang teramati adalah perubahan per detik; teks cuaca adalah snapshot observasi ("30.Nov.2026", "Clear", "5.7 - 13.6 °C"), bukan live + §11.
- Label lingkaran kursor (r2, Terverifikasi): follow GSAP 0,8 detik; hover membesar 70×70 px (90×90 px bila icon/target) dalam 0,2 detik; dasar 8×8 px — dibangun dengan nilai tersebut; teks "Stay"/"Restaurant"/"Detail" adalah teks tautan itu sendiri di balik lingkaran tembus pandang + §11.
- Hover ring "Enter" (r3, BELUM): tidak ada elemen outer ring terpisah di kode — tidak dibangun sebagai animasi khusus + §11.
- Hero split + tagline curve (r4, BELUM): scroll-driven — dibangun statis + §11.
- Judul transisi halaman (r5, BELUM): durasi tidak terisolasi di kode — tidak dibangun + §11.
- Pil "Enable Environment Sound": teks §12 saja; TIDAK ada audio di build + §11.
- Kotak cookie Jepang kiri-bawah: teks §12 saja; TIDAK dibangun + §11.
- Paragraf body Jepang di bawah artikel "01."–"04.": tidak terbaca — tidak dibangun + §11.
- Konten kamar /stay di bawah fold: tidak terlihat — tidak dibangun + §11.
- Foto asli (hero, kartu, artikel, gedung) tidak tersedia sebagai aset — dibangun sebagai placeholder [GAMBAR] berlabel + §11.
