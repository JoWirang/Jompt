# Laporan Beda — Civic Academy Group (gabungan No. 578)

Perbandingan antara situs asli (laporan inspeksi batch 76) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Scroll — black hole membesar lalu lewat ke nebula | Black hole membesar sampai penuhi layar lalu view lewat ke nebula (WebGL scroll) | Visual statis: lingkaran hitam + cincin oranye + titik bintang, berlabel "[Gambar] Black hole dengan cincin oranye di angkasa berbintang" | Tidak — §8A Terverifikasi, "tidak tercatat"; gerakan scroll-linked WebGL tanpa durasi CSS |
| 2 | Homepage | Scroll — starfield streak + view maju menembus angkasa | Bintang streak dan view maju menembus angkasa (canvas scroll-driven) | Titik bintang statis + placeholder berlabel "[Gambar] Nebula / visual 3D angkasa" | Tidak — §8A Terverifikasi, "tidak tercatat"; streak dari canvas fx.js tanpa durasi CSS |
| 3 | Homepage | Mouse move — cincin oranye ikuti kursor + cahaya membengkok | Cincin oranye ikuti kursor, cahaya membengkok | Cincin 38px + dot 10px mengikuti pointer (JS); transisi opacity/background/border-color 0,3 detik, ease | Tidak — sesuai §8A; posisi cincin ikut kursor langsung (bukan tween 0,3 detik); "cahaya membengkok" efek WebGL, tidak dibangun terpisah |
| 4 | Homepage | Hover "OUR COMPANIES" | Link jadi underline + cincin oranye muncul di kartu perusahaan | Hover state: link jadi underline saat di-hover; tanpa durasi | Tidak — §8A BELUM (hover state), tanpa durasi; glow kartu 0,7 detik hanya kandidat, tidak dipakai |
| 5 | Homepage | Countdown dialog vote | "02 DAYS 04 HOURS 06 MIN 18 SEC" lalu "16 SEC"; deadline "Monday 30 November, 7:35 am (CET)"; dismiss "Later" | Countdown live JS nyata dari deadline 2026-11-30T07:35:00+01:00, tick 1 detik; dialog 0,35 detik; bisa ditutup "Later" | Tidak — sesuai §8A |
| 6 | Homepage | H1 + label perusahaan | "The moment everything aligns." / "DUTCH HOLDING COMPANY · SINCE 2026" / "Dutch holding company of civicacademy.example (technology & AI) and Hexuvium (property management)." | Dibangun apa adanya | Tidak |
| 7 | Homepage | Section "RENDERED LIVE" / "Civic Academy" | "RENDERED LIVE" / "Civic Academy" / "At the centre, one force: build, automate, last." / "EXPERIENCE ORIGINS →" / "EXPLORE THE UNIVERSE →" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Section "Our companies" | "Our companies" / "TWO BODIES · ONE CENTRE" / "MOVE YOUR CURSOR: GRAVITY BENDS THE LIGHT. CLICK A COMPANY." / dua kartu perusahaan | Dibangun apa adanya; "civicacademy.example" menaut ke https://civicacademy.example (halaman kedua eksternal, dokumentasi §9) | Tidak |
| 9 | Homepage | Kalimat terpotong | "[terpotong] B.V. aligns capital, governance and independent teams, in technology and property management." | Dibangun apa adanya dengan penanda [terpotong]; tidak dilengkapi | Tidak — teks terpotong tidak dilengkapi (§12) |
| 10 | Homepage | Footer | "Civic Academy Group B.V. Dutch holding company, Havenstad." / "The universe is too big for small ambitions." / "© 2026 Civic Academy Group B.V." / "KvK 00000000" / "Canal Row 420, 0000 XX, Havenstad" / "hello@civicacademy.example" / "Built entirely in 3D by civicacademy.example · The site is interactive — move your cursor, scroll, drag. It is meant to be explored." / "No cookies are used on this website." | Dibangun apa adanya | Tidak |
| 11 | Halaman kedua | Civic Academy (eksternal) | "UNPLUGGED FRIDAY", "-30%", "ENDS IN 2D 20H", "ORION" / "ON DUTY", panel privasi "Your privacy, simply" | Tidak dibangun — dokumentasi saja (§9/§12) | Tidak — halaman kedua eksternal, dokumentasi saja |
| 12 | Semua | Cookie modal / pop-up / chat widget | Tidak ada cookie modal di homepage | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Visual 3D black hole / nebula / starfield: Terverifikasi tapi durasi "tidak tercatat" — gerakan digerakkan scroll via WebGL Three.js / canvas fx.js tanpa durasi CSS; nilai ambient 24s/16s/90s adalah loop ambient, bukan durasi gerakan scroll, jadi tidak dipakai; build memakai visual statis berlabel.
- "Cahaya membengkok" (§8A baris 3): efek WebGL tanpa durasi CSS; build hanya membangun cincin kursor yang terpetakan (0,3 detik, ease).
- Hover "OUR COMPANIES" (§8A baris 4, BELUM): hanya hover state tanpa durasi; glow kartu 0,7 detik hanya kandidat (terikat hover kartu, bukan hover link nav/footer), jadi tidak dipakai.
- Section tengah Group / showcase / contact: tidak teramati di screenshot; tidak dikutip dan tidak dibangun (§12).
- Halaman kedua Civic Academy: eksternal — dokumentasi saja, tidak dibangun; promo "-30%" / "ENDS IN 2D 20H" dan panel privasi kecil hanya dokumentasi, tidak dibangun.
- Kalimat "[terpotong] B.V. aligns capital, governance and independent teams, in technology and property management.": terpotong di view; dikutip apa adanya, tidak dilengkapi.
- "PROPERTY MANAGEMENT · IRELAND · 100 %": dikutip verbatim; arti "100 %" tidak dijelaskan di observasi.
- Tautan top bar "COMPANIES" / "THE GROUP" / "CONTACT" di build menjadi anchor ke section perusahaan, section "RENDERED LIVE" / "Civic Academy", dan footer — target anchor adalah kemudahan build.
- Tidak ada video yang main; tidak ada form yang diisi.
