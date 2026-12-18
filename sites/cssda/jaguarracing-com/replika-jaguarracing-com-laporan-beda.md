# Laporan Beda — Alder Systems Co (gabungan No. 963)

Perbandingan antara situs asli (laporan inspeksi batch 153) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Intro | Film intro | Frame berganti: depan mobil, close-up kabel biru menyala, top-down, side view — video jalan | Dibangun sebagai hero dengan frame berganti; STAND-IN: frame berganti tiap 4 detik + §11 | Tidak — §8A r1 Terverifikasi, durasi tetap tidak tercatat |
| 2 | Intro | Tombol "ENTER WEBSITE" | Klik pertama: tombol tetap "LOADING" 15 detik, film tetap jalan; situs utama baru tampil setelah reload + klik kedua + tunggu 30 detik | Klik → state "LOADING"; STAND-IN: LOADING 3 detik lalu situs utama tampil + §11 | Tidak — §8A r2 BELUM (loading indicator) |
| 3 | Intro | Teks intro | "Alder Systems Co", "tcs", "RACING", "SEASON 13", paragraf pengantar, "READ MORE" | Dibangun verbatim | Tidak |
| 4 | Homepage | Hero utama | "RACING TO INNOVATE", "PERFORMANCE, REIMAGINED.", "The home of Alder Systems Co. Competing, innovating and winning at the forefront of electric motorsport.", "DISCOVER THE I-TYPE 08", "CONTACT", "MENU" | Dibangun verbatim; "DISCOVER THE I-TYPE 08" = anchor ke section #car | Tidak |
| 5 | Homepage | Mobil I-Type 08 | "DRAG TO TURN", "I-Type 08", "Alder Systems Co's most advanced race car", "Bespoke Alder Systems Co design", "Performance on the limit", "A rolling innovation laboratory" | Dibangun verbatim; "DRAG TO TURN" statis (tidak di-drag) + §11 | Tidak — §8A r5 BELUM |
| 6 | Homepage | Statistik I-Type 08 | "0-60 MPH" "1.8", "TOP SPEED" "200 MPH", "PEAK POWER" "600", "MAX REGEN" "700"; angka flicker antar screenshot (200→199, 600→597, 700→696, lalu kembali) | Dibangun settled dan statis (200/600/700); nilai flicker 199/597/696 dicatat di §11, TIDAK disimulasikan sebagai count-up | Tidak — §8A r3 Terverifikasi, durasi tetap tidak tercatat |
| 7 | Homepage | Kalender balap | "NEXT EVENT", "BUY TICKETS", "RACING CALENDAR", "ROUND 1", "MEXICO CITY", "COUNTRY", "Mexico", "CIRCUIT", "Autódromo HermanosRodríguez", "DATE", "16 Jan", "LENGTH", "2.63 KM", round 2–21 | Dibangun verbatim, termasuk typo "Autódromo HermanosRodríguez" (tanpa spasi) | Tidak |
| 8 | Homepage | Tim | "OUR TEAM", "Behind every race victory, strategy call and championship fight is a team of exceptional people. Mee" [terpotong], "STOFFEL VANDOORNE", "05", "DRIVER", "VIEW PROFILE", "ANTÓNIO FÉLIX DA COSTA", "13", "DRIVER", "IAN JAM..." [terpotong], "TEAM PRINCIPAL" | Dibangun verbatim; teks terpotong ditampilkan terpotong, JANGAN dilengkapi | Tidak |
| 9 | Homepage | Partner | "PUSHING BOUNDARIES TOGETHER.", "OUR PARTNERS", "TCS", "Dow", "Castrol", "Chase Sapphire Reserve", "elysia", "Alpinestars", "Schaeffler" | Dibangun verbatim sebagai deret nama | Tidak |
| 10 | Homepage | Footer | "NAVIGATION", "HOME", "Alder Systems Co I-TYPE 08", "OUR TEAM", "OUR PARTNERS", "PRESS", "Alder Systems Co", "SOCIAL", "GET IN TOUCH", "hello@aldersystemsco.example", "PRIVACY POLICY", "COOKIE POLICY", "COOKIE PREFERENCES" | Dibangun verbatim; "Alder Systems Co I-TYPE 08" = anchor ke #car, BUKAN view | Tidak — §8A r4 BELUM (hover colour swap instan) |
| 11 | Homepage | Titik kursor biru | Titik biru kecil di kursor | Dibangun sebagai dot yang mengikuti pointer | Tidak |
| 12 | Reload akhir | Layar loading "90%" | Reload menampilkan layar loading "Alder Systems Co", "tcs", "racing" dan "90%", lalu kembali ke section #car | TIDAK dibangun sebagai state terpisah + §11 (intro sudah mencakup state LOADING) | Tidak — §8A r6 BELUM (loading indicator) |

## Yang tidak bisa direplika (dan kenapa)

- Film intro (§8A r1, Terverifikasi): durasi pergantian frame tidak tercatat (terminal diblokir challenge Cloudflare, tidak ada nilai CSS situs); frame berganti di build memakai STAND-IN 4 detik + §11 di spec, prompt, dan laporan ini.
- Spinner "LOADING" (§8A r2, BELUM): loading indicator; di situs asli klik pertama macet 15 detik dan situs utama baru tampil setelah reload + klik kedua + 30 detik — tidak direplika apa adanya; build memakai STAND-IN LOADING 3 detik + §11 di spec, prompt, dan laporan ini.
- Statistik I-Type 08 (§8A r3, Terverifikasi): count-up tertangkap di nilai berbeda (199/597/696) tapi durasinya tidak tercatat (terminal diblokir); angka dibangun settled statis (200/600/700), nilai flicker hanya dicatat di §11, bukan disimulasikan.
- Hover footer (§8A r4, BELUM): colour swap instan tanpa gerak; tautan footer dibangun tanpa efek gerak.
- "DRAG TO TURN" (§8A r5, BELUM): tidak di-drag di observasi, tidak ada gerak terverifikasi; mobil dibangun statis + §11.
- Progress "90%" (§8A r6, BELUM): loading indicator; nilai "90%" dicatat di §11, bukan sebagai durasi animasi; layar loading reload akhir tidak dibangun sebagai state terpisah.
- Terminal diblokir (challenge Cloudflare "One moment, please...", curl 200 tapi 0 CSS situs): spinner 1 detik + reload 5 detik milik halaman challenge, BUKAN situs — tidak dipakai sebagai nilai animasi situs di mana pun.
- Halaman kedua (§9): tidak ada — klik footer "Alder Systems Co I-TYPE 08" hanya anchor #car ke section mobil; dibangun sebagai anchor, BUKAN view.
- Teks terpotong (§12): "Mee" dan "IAN JAM..." ditampilkan terpotong, JANGAN dilengkapi.
- Typo verbatim: "Autódromo HermanosRodríguez" (tanpa spasi) — tidak diperbaiki.
- Tidak ada cookie banner, strip, atau modal di situs ini; tidak ada dialog cookie yang dibangun.
