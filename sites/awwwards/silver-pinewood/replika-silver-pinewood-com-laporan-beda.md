# Laporan Beda — VergeCloud (gabungan No. 1008)

Perbandingan antara situs asli (laporan inspeksi batch 162 + koreksi parent pasca-terminal) dan build replika di `index.html`. Situs FULL, §8A 1/5.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | "SILVER", "VergeCloud", "VergeCloud", "CONTACT US", "MENU", "QUIET", "LUXURY" | Dibangun apa adanya; "CONTACT US" dan "MENU" tanpa aksi | Tidak |
| 2 | Homepage | Intro hero (§8A r1) | Judul terpotong + foto gelap, lalu judul penuh + foto terang — dua state satu load | Dibangun dengan fade stand-in 0,8 detik (STAND-IN, bukan terukur — lihat bawah) | Tidak — §8A r1 Terverifikasi, durasi "tidak tercatat" |
| 3 | Homepage | About | "PREMIUM RESIDENTIAL COMPLEX NEAR THE ICONIC SILVER VergeCloud ON THE RIVERBANK — IS YOUR OPPORTUNITY TO MAKE A LEGENDARY ADDRESS PART OF YOUR STORY." | Dibangun apa adanya | Tidak |
| 4 | Homepage | Resort | Dua paragraf tentang Silver VergeCloud (pohon pinus, air teluk, distrik summer-residence Moskow) | Dibangun apa adanya | Tidak |
| 5 | Homepage | Natural Movement (§8A r2) | Observasi: "video golf" (frame berubah antar screenshot 3 detik). Terminal: 0 elemen video, 0 file .mp4/.webm — hanya 2 foto + parallax scroll-driven | Dibangun sebagai FOTO + parallax scroll-driven, BUKAN video, tanpa durasi | Tidak — DEMOTE parent pasca-terminal, §8A r2 BELUM |
| 6 | Homepage | Location images | "RIVER EMBANKMENT", "SILVER VergeCloud.", "CYCLE PATHS", "GOLF CLUB" | Dibangun sebagai label + placeholder foto | Tidak |
| 7 | Homepage | Infrastructure | "YACHT CLUB AND BEACH CLUB", "SKI SLOPES", "COZY CAFES", "GOLF CLUB", "EQUESTRIAN CENTER" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Map | "VergeCloud", "SEREBRYANY BOR", "LENINGRADSKY AVENUE", "THE THIRD RING", "ZVENIGORODSKOYE HIGHWAY", "SADOVOYE", "INFRASTRUCTURE" | Dibangun sebagai daftar label + placeholder peta | Tidak |
| 9 | Homepage | Beauty | "BEAUTY OF IDLE DAYS" + paragraf (rain garden, amphitheater, stretching, hoops) | Dibangun apa adanya | Tidak |
| 10 | Homepage | Territory | Heading terpotong di kedua tepi, tidak dikutip penuh | Placeholder berlabel, heading tidak dikarang | Tidak |
| 11 | Homepage | Courtyard | Dua paragraf; tengah paragraf kedua tertutup strip cookie di satu screenshot | Dibangun persis dua potongan yang tertangkap, tanpa menyambung kalimat | Tidak |
| 12 | Homepage | Tasteful Life | "TASTEFUL", "LIFE" + paragraf restoran + coffee shop | Dibangun apa adanya | Tidak |
| 13 | Homepage | Fitness | Paragraf fitness center (pool + spa) | Dibangun apa adanya | Tidak |
| 14 | Homepage | Team | Paragraf tim + 6 peran (ST. MICHAEL / DEVELOPER, MERCURY CONSTRUCTION / GENERAL CONTRACTOR, GAFA ARCHITECTS / LANDSCAPE DESIGNERS, APEX PROJECT BUREAU / PROJECT ARCHITECTS, PURE HOME COMFORT / FACILITY MANAGEMENT COMPANY) | Dibangun apa adanya | Tidak |
| 15 | Homepage | Footer | "REQUEST A CALL", "SALES OFFICE: PARSHINA ST., 10, OPEN DAILY: 9:00 AM — 9:00 PM", "WEBSITE BY VIDE INFRA" | Dibangun apa adanya; baris copyright tidak dibangun (tidak terbaca) | Tidak |
| 16 | Homepage | Transisi section (§8A r3) | Section berganti saat scroll, alamat berubah (/about, /location, /infrastructure, /territory, /engineering, /team) | Satu halaman panjang berurutan; perubahan alamat tidak direplika | Tidak — §8A r3 BELUM |
| 17 | Homepage | Hover scroll-to-top (§8A r4) | Tidak ada perubahan terlihat | Tombol kembali ke atas (chrome build) | Tidak — §8A r4 BELUM |
| 18 | Homepage | Hover "CONTACT US" / nama tim (§8A r5) | Dilaporkan tertutup, tidak ada perubahan terlihat | Tanpa efek hover | Tidak — §8A r5 BELUM |
| 19 | — | Strip cookie | "THIS SITE COLLECTS COOKIES", "ACCEPT" (kecil, tengah-bawah, non-covering) | TIDAK dibangun (teks §12 saja) | Tidak — aturan keras: banner cookie tidak pernah di build |
| 20 | — | Heading Architecture / Lobby | Tidak terbaca di screenshot | Tidak dibangun, tidak dikarang | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Natural Movement (§8A baris 2, DEMOTE ke BELUM): observasi "video golf" tidak punya padanan terminal — 0 elemen video dan 0 file .mp4/.webm di HTML/JS; section hanya 2 foto + parallax scroll-driven. Build memakai foto + parallax scroll-driven, BUKAN video, tanpa durasi. Selisih observasi-vs-terminal dicatat di §11 spec dan prompt.
- Intro hero (§8A baris 1, Terverifikasi): STAND-IN fade 0,8 detik dipakai di build — nilai ini BUKAN terukur (terminal: foto hero mulai opacity 0 lalu reveal + zoom scale 1.05→1, tanpa durasi terikat elemen). §8A tetap "tidak tercatat"; stand-in dinyatakan di §11 spec, §11 prompt, dan di sini.
- Heading Territory: terpotong di kedua tepi — tidak dikutip penuh, tidak dikarang.
- Heading Architecture dan Lobby: tidak terbaca — tidak dibangun, tidak dikarang.
- Tengah kalimat kedua Courtyard tertutup strip cookie — build menampilkan dua potongan persis seperti tertangkap, tanpa menyambung.
- Paragraf Natural Movement terpotong di tepi layar ("OFFERING NEW JOGGI") — ditampilkan persis, tanpa melengkapi.
- Baris copyright footer tidak terbaca — tidak dibangun, tidak dikarang.
- Foto (hero, location, map, section): build memakai placeholder berlabel, bukan gambar karangan.
- Perubahan alamat per section tidak direplika; build satu halaman panjang.
- Strip cookie: TIDAK dibangun sesuai aturan keras; teksnya hanya di §12.
- Tidak ada stand-in berdurasi lain di build; durasi §8A baris 2–5 "tidak tercatat".
