# Laporan Beda — Meridian Studio 41 (gabungan No. 1095)

Perbandingan antara situs asli (laporan inspeksi batch 179) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Gerbang enter | Scroll TIDAK berfungsi sebelum "CLICK TO ENTER" diklik; tombol lingkaran muncul di tengah setelah scroll sebelum enter (i63) | Dibangun sebagai intro + tombol enter lingkaran; scroll halaman dikunci sampai enter diklik | Tidak |
| 2 | Homepage | Video intro | Ruang 3D lebar tanpa heading (i61) → zoom + heading muncul (i62) dalam satu load; setelah klik enter kamera zoom ke televisi (i64) lalu section About (i65) (§8A r2, Terverifikasi) | Dibangun sebagai area video loop 10,03 detik per putaran + transisi enter 6,0 detik + heading slide-out 1,5 detik Power4.easeIn (fill terminal) | Tidak |
| 3 | Homepage | Preloader | Muncul di tiap load, persentase naik (84% di i59, 70% di i77) (§8A r1, BELUM — preloader dikecualikan) | TIDAK dibangun | Tidak — §8A r1 BELUM |
| 4 | Homepage | Hero | "Meridian Studio 41.", "MENU", "WHITEPAPER ↗", "TOKENIZING ENTERTAINMENT", "JOIN Meridian Studio 41 IN BUILDING THE FUTURE OF THE $3 TRILLION ENTERTAINMENT INDUSTRY THROUGH INVESTING IN TOKENISED ENTERTAINMENT IPS.", "JOIN OUR COMMUNITY:", "SKIP INTRO →" | Dibangun apa adanya | Tidak |
| 5 | Homepage | About | "/ABOUT", "Meridian Studio 41 →TURNS BLOCKBUSTER 🍿 ENTERTAINMENT IP →INTO INVESTABLE ON-CHAIN ASSETS.", "JOIN OUR COMMUNITY:", "SCROLL DOWN ↓" | Dibangun apa adanya | Tidak |
| 6 | Homepage | What We Offer 01–04 | "WHAT WE OFFER", 01 "$3TN", 02 "RWA", 03 "TIPO", 04 "DEFI" + teks masing-masing; Game Boy berputar progresif mengikuti scroll, api oranye di layar di 03, koin emas di atasnya di 04 (§8A r3, BELUM — scroll-position-determined, demote parent) | Dibangun apa adanya; Game Boy berputar mengikuti scroll, api oranye muncul di 03, koin emas di 04; §8A r3 tetap BELUM, tanpa angka durasi | Tidak — §8A r3 BELUM |
| 7 | Homepage | Blockbuster IPs | "READY PLAYER ONE", "A STEVEN SPIELBERG FILM", "MOVIE", "← DRAG →", "MARVEL", "MARVEL LEG…" (terpotong di tepi kanan) (§8A r6, BELUM — tidak pernah di-drag) | Dibangun sebagai baris kartu yang bisa di-scroll horizontal; §8A r6 tetap BELUM | Tidak — §8A r6 BELUM |
| 8 | Homepage | Hover | "WHITEPAPER ↗" dan "SCROLL DOWN ↓" tidak menunjukkan perubahan (§8A r4, BELUM); hover "MENU" ditolak karena tertutup | Dibangun statis, tanpa perubahan hover (§8A r4 BELUM) | Tidak — §8A r4 BELUM |
| 9 | Homepage | Pill komunitas | "JOIN OUR COMMUNITY:" tetap di bawah saat scroll (§8A r5, BELUM — sticky) | Dibangun sebagai pill yang tetap di bawah saat scroll (§8A r5 BELUM) | Tidak — §8A r5 BELUM |
| 10 | Homepage | Footer | "JOIN OUR COMMUNITY", "COPYRIGHT © Meridian Studio 41 2024", "HOME", "IPS", "INVESTORS", "WHITEPAPER", "LEGAL NOTICE | MEDIA KIT" | Dibangun apa adanya; "IPS" beralih ke view Our IPs | Tidak |
| 11 | Our IPs | Halaman kedua | Tampilan pertama: kartu placeholder gelap + teks garbled/mirip biner (i76); setelah reload final: "OUR IPS (07)", "SOME HAVE LAUNCHED ALREADY, OTHERS WILL SOON. WE WILL RELEASE OUR IPS GRADUALLY, BUT WE DO NOT WANT TO KEEP THEM ALL FROM YOU. SO, LET US LIFT A CORNER OF THE VEIL.", "JOIN OUR COMMUNITY:" (i78) | Dibangun sebagai view terpisah di file yang sama, kartu state settle (kartu gelap berlabel); teks garbled tampilan pertama dicatat di §11 | Tidak — dicatat §11 |

## Yang tidak bisa direplika (dan kenapa)

- Video intro (§8A r2, Terverifikasi): video loop intro 10,03 detik/putaran (1920×1080 h264 30 fps), video transisi enter 6,0 detik, heading slide-out 1,5 detik Power4.easeIn — terukur dari inspeksi terminal (ffprobe + kode custom); build memakai nilai yang sama.
- Game Boy (§8A r3, BELUM): rotasi hidup di dalam Spline scene, tidak ada sudut/durasi rotasi di kode — build memakai rotasi mengikuti scroll tanpa angka durasi; §8A r3 tetap BELUM.
- Preloader (§8A r1, BELUM): dikecualikan aturan — TIDAK dibangun.
- Hover (§8A r4, BELUM), pill sticky (§8A r5, BELUM), carousel drag (§8A r6, BELUM): tanpa gerak terukur yang tertangkap — build statis.
- Halaman IPs: judul masing-masing kartu IP tidak tertangkap verbatim di screenshot mana pun — dibangun sebagai kartu gelap berlabel (state settle), teks garbled tampilan pertama dicatat di §11.
- Video, scene 3D/Spline, dan gambar asli — dibangun sebagai area video, Game Boy placeholder, dan placeholder kartu berlabel, bukan aset asli.
- Tidak ada banner cookie yang terlihat di screenshot Meridian Studio 41 mana pun; banner cookie TIDAK PERNAH dibangun.
- Tidak ada stand-in di build situs ini.
