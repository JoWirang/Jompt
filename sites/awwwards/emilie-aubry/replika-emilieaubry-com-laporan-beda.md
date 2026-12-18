# Laporan Beda — Iris Lindholm Lab (gabungan No. 731)

Perbandingan antara situs asli (laporan inspeksi batch 107) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Video hero | Video full-screen auto-advancing, 3 adegan teramati: pria di kursi kuning di rooftop → wanita di kamar mandi bercermin → jungle | 3 placeholder video berlabel, berganti tiap 4 detik dalam siklus 12 detik (stand-in §11) | Tidak — §8A r1 Terverifikasi, durasi tidak tercatat |
| 2 | Homepage | Layar "LOADING" % | "LOADING" + persentase naik saat load | TIDAK dibangun (preseden 606/608/616) | Tidak — §8A r2 BELUM |
| 3 | Homepage | Hover "WORK" / "CONTACT" | Tidak ada perubahan terlihat di screenshot | Tanpa efek hover yang mencolok | Tidak — §8A r3 BELUM |
| 4 | Homepage | Header | Pill navigasi pucat "WORK", "ABOUT", "Iris Lindholm Lab · Emi", "PLAY" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Daftar proyek bawah | "01 Calvin Klein — Jeremy Allen White / Directed by Mat+Kat", "02 The Girl Next Door — Nadia Lee Cohen / Directed by Daniel Sachon", "03 Nowness — Makai / Directed by Loris Russier", "04 Spotify — Today's Top Hits / Directed by Warren Fu" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Layout | Satu layar penuh, tidak scroll | Dibangun setinggi viewport tanpa scroll | Tidak |
| 7 | /about | BIO | "BIO", "Emi is a French, queer film editor.", "She moved to Paris where she was an Editor at Division before moving to the US. She is a partner & e[terpotong]" | Dibangun sebagai view kedua; kalimat bio ditampilkan terpotong | Tidak |
| 8 | /about | CLIENTS | 29 nama: Apple, Meta, Samsung, Nike, Google, Coca-Cola, Disney, Calvin Klein, McDonald's, Puma, Adidas, KFC, Spotify, Chanel, American Express, YSL, Pinterest, Remy Martin, Dolce & Gabbana, Uber, Smartwater, Lyft, Rihanna, Cardi B, Megan Thee Stallion, Selena Gomez, Drake, Post Malone | Dibangun apa adanya | Tidak |
| 9 | /about | AWARDS | 12 nama: CANNES, D&AD, MTV, CLIO, SHARKS, WEBBYS, TELLYS, CICLOPE, AICP, EMMYS, THE ONE SHOW, UKMVA | Dibangun apa adanya | Tidak |
| 10 | /about | Footer | "hello@irislindholmlab.example", "hello@irislindholmlab.example", "IG: @irislindholmlab", "© 2026 Iris Lindholm Lab · EMI" | Dibangun apa adanya | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Video hero (§8A baris 1, Terverifikasi): durasi siklus tidak terukur — interval autoplay Splide ada di bundle JS eksternal, di luar cakupan inspeksi terminal. Stand-in §11: siklus **12 detik** (3 adegan teramati, tiap 4 detik). Markup Splide asli punya 4 slide; adegan ke-4 tidak teramati di screenshot dan tidak dibangun.
- Layar "LOADING" % (§8A baris 2, BELUM): TIDAK dibangun (preseden 606/608/616). Mekanisme terpetakan terminal: `#preloader` fixed 100svh, counter `setInterval(..., 30)` naik 1–5 acak, durasi total tidak tercatat.
- Hover "WORK" / "CONTACT" (§8A baris 3, BELUM): tidak ada perubahan terlihat — dibangun tanpa efek mencolok. Terminal-only: `.pill-btn` transition background-color 0,3 detik, hover `hsla(0,0%,100%,.3)`.
- Video/gambar asli hero — tidak ada aset; dibangun sebagai placeholder video berlabel.
- "She is a partner & e[terpotong]" — ditampilkan terpotong, JANGAN dilengkapi.
- Tidak ada modal cookie di situs ini.
