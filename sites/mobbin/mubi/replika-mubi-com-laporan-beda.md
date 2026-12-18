# Laporan Beda — Sightline One (gabungan No. 688)

Perbandingan antara situs asli (laporan inspeksi batch 98) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Sightline One" / "NOW SHOWING" / ikon search / "LOG IN" / "Menu", header putih, wordmark hitam dengan kotak bertitik | Dibangun apa adanya; header sticky (tetap di atas saat scroll, sesuai observasi); "LOG IN" dan "Menu" tombol mati | Tidak |
| 2 | Homepage | Hero | "WATCH GREAT CINEMA" di atas foto gelap; dua kartu penawaran "Get 30 days free." / "SAR 38.99 / MONTH" / "After 30 days, SAR 38.99 per month, cancel anytime" / "REDEEM OFFER" dan "7 DAYS FREE" / "SAR 38.99 / MONTH" / "After 7 days, SAR 38.99 per month, cancel anytime" / "START 7 DAYS FREE" | Dibangun apa adanya; foto hero diganti label placeholder [GAMBAR ...]; tombol penawaran mati | Tidak |
| 3 | Homepage | Perangkat | "ANY FILM. ANY SCREEN. ANY TIME. ANY WHERE." dengan outline televisi, laptop, tablet, dan ponsel | Teks dibangun apa adanya; outline perangkat diganti label teks [GAMBAR ...] | Tidak — gambar placeholder berlabel |
| 4 | Homepage | Seksi putih | "Sightline One" / "EVERYWHERE'S BEST CINEMA." / "CURATED BY FILM LOVERS. BY HAND." / "FROM THE GREATEST EVER DIRECTORS, TO THE GREATEST NEW DIRECTORS. FROM VOICES & VISIONARIES ALL OVER THE GLOBE." | Dibangun apa adanya | Tidak |
| 5 | Homepage | NOW SHOWING | "The greatest directors, the best new films, hand-picked, every day." + 7 kartu film beserta sutradara | Dibangun apa adanya; poster film diganti label placeholder [GAMBAR ...] | Tidak |
| 6 | Homepage | Afterimage | "AFTERIMAGE MAGAZINE" / "SMOKE AND MIRRORS" + paragraf yang terpotong di tepi screenshot ("uncovering screen", "a panel of dyn", "ethereal po") + "SEE THE NEW ISSUE" | Dibangun apa adanya; gambar majalah pink dan hijau diganti label placeholder [GAMBAR ...]; kalimat-kalimat yang terpotong dibiarkan terpotong di kata yang sama, TIDAK dilengkapi; "SEE THE NEW ISSUE" membuka view halaman kedua | Tidak — terpotong di screenshot, JANGAN dilengkapi |
| 7 | Homepage | Watch and Discover | "WATCH AND DISCOVER THE BEST CINEMA ON Sightline One." + subteks + "EXPLORE FILMS" / "JOIN US" | Dibangun apa adanya; tombol mati | Tidak |
| 8 | Homepage | What People Say | "WHAT PEOPLE SAY" + kutipan THE LANTERN | Dibangun apa adanya | Tidak |
| 9 | Homepage | Footer atas | "Download the Sightline One app to stream the best cinema on the go" / "Scan to get the app" (QR code) / "Visit our FAQ" / "Terms of Service" | Dibangun apa adanya; QR code diganti label placeholder [GAMBAR ...]; link mati | Tidak |
| 10 | Homepage | Strip cookie | Strip kecil bawah: "We value your privacy" + "Customise" / "Reject All" / "Accept All" | TIDAK dibangun (teks hanya di §12 spec) | Tidak — banner cookie TIDAK PERNAH dibangun |
| 11 | Homepage | Link footer bawah | Tertutup strip cookie, tidak dikutip | TIDAK dibangun | Tidak — tidak teramati |
| 12 | Halaman kedua | Afterimage Magazine hero | "AFTERIMAGE" / "Get two issues of AFTERIMAGE magazine." / "Shipping included, wherever you are." / "Just $40 for two issues annually." / "SUBSCRIBE NOW" | Dibangun apa adanya sebagai view terpisah di file yang sama; foto majalah terbuka diganti label placeholder [GAMBAR ...]; tombol mati | Tidak |
| 13 | Halaman kedua | Isi di bawah hero | Tidak di-scroll, tidak teramati | TIDAK dibangun | Tidak — tidak teramati |
| 14 | §8A r1–r5 | Hero statis, seksi muncul instan, hover tanpa perubahan, header sticky | Semua BELUM, "tidak tercatat" | Tidak ada animasi di build (tampil statis; header sticky) | Tidak — §8A BELUM |

## Yang tidak bisa direplika (dan kenapa)

- Strip cookie (§12 spec): TIDAK PERNAH dibangun — teks hanya di §12. Strip itu menutupi link footer bawah, jadi link footer bawah tidak dikutip dan tidak dibangun.
- Foto hero, poster film, gambar majalah, dan QR code: diganti label placeholder [GAMBAR ...] berlabel (tanpa aset eksternal).
- Bagian halaman kedua /afterimage/magazine di bawah hero: tidak di-scroll saat observasi, tidak teramati, tidak dibangun.
- Redirect /en/us → /en/sa: build dibangun apa adanya dalam versi /en/sa (harga SAR 38.99/bulan).
- Terminal DIBLOKIR (HTTP 405 cloud WAF CAPTCHA) — tidak ada nilai terminal apa pun; §8A tetap 0/5, semua "tidak tercatat".
- TIDAK ADA stand-in pada situs ini.
