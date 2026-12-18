# Laporan Beda — Camber Design Nine (gabungan No. 955)

Perbandingan antara situs asli (laporan inspeksi batch 151) dan build replika di `index.html`. Situs ini PARTIAL — grup cookie #35.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Logo "Camber Design Nine", nav "CAPABILITIES", "METHODOLOGY", "ABOUT Camber Design Nine", "TODAY'S CHANGEMAKER", garis tipis hitam di bawah header | Dibangun apa adanya | Tidak |
| 2 | Homepage | Hero | "Bold ambitions demand collaboration.", "But truly working in sync takes effort." | Dibangun apa adanya, statis (§11: animasi intro hero hanya nilai terminal, bukan baris §8A) | Tidak |
| 3 | Homepage | Kotak cookie kuning kanan-bawah | "THIS WEBSITE USES COOKIES", "We use cookies to ensure that we give you the best experience on our website. If you continue to use this site we will assume that you are happy with it. You can read more about the cookies we use in our Privacy Policy.", tautan "Privacy Policy", tombol "ACCEPT & CONTINUE ✓"; tidak ada di screenshot pertama, muncul di view berikutnya | TIDAK dibangun — teks §12 saja (aturan cookie §12 only) + §11 | Tidak — §8A r1 BELUM |
| 4 | Homepage | Scroll (isi di bawah hero) | Tertunda — observasi di-STOP di kotak cookie | Tidak dibangun + §11 | Tidak |
| 5 | Homepage | Hover | Tertunda — observasi di-STOP di kotak cookie | Tidak teramati, tidak dibangun + §11 | Tidak |
| 6 | — | Halaman kedua | Tidak dibuka — observasi di-STOP di kotak cookie | Tidak dibangun + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Kotak cookie kuning (§8A r1, BELUM): PARTIAL grup cookie #35 — teks §12 saja, TIDAK dibangun (aturan: banner/panel/dialog cookie TIDAK PERNAH dibangun).
- Kemunculan kotak cookie (§8A r1, BELUM): KANDIDAT terminal delay 3 detik + slide-in 0,65 detik (`setTimeout 3e3` ms, `transition: transform .65s`) vs observasi tanpa mid-transition tertangkap — §8A tetap BELUM, durasi tetap "tidak tercatat" + §11; kotak tidak dibangun sama sekali, jadi bukan stand-in.
- Scroll + hover + halaman kedua (§11): tertunda karena observasi di-STOP di kotak cookie — tidak teramati, tidak dibangun.
- Animasi intro hero (§11): `slide-up` 1,1 detik, `reveal-up` 1 detik, `grow` 0,65 detik, `hero-scale` 1,5 detik + delay 1,5 detik — nilai terminal-only, bukan baris §8A; hero dibangun STATIS sesuai screenshot.
- Tidak ada stand-in / simulasi berdurasi di build ini.
