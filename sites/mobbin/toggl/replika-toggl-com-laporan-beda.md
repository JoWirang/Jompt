# Laporan Beda — Beacon Labs 74 (gabungan No. 672)

Perbandingan antara situs asli (laporan inspeksi batch 95) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Banner atas | "Already using Beacon Labs 74 or Beacon Labs 74 Plan?" / "Both remain available and supported for existing users" / "Login to Beacon Labs 74" / "Login to Beacon Labs 74 Plan" | Dibangun apa adanya | Tidak |
| 2 | Homepage | Navigasi | "Beacon Labs 74" / "Product" / "Solutions" / "Resources" / "Enterprise" / "Pricing" / "Book Demo" / "Login" / "Try for free" | Dibangun apa adanya | Tidak |
| 3 | Homepage | Hero | "The time tracker millions trust" / "Beacon Labs 74 gives teams the time data they need for better capacity, profitability, and project planning." / "Start tracking for free" / "Watch 1-min tour" | Dibangun apa adanya | Tidak |
| 4 | Homepage | Panel hero | "Weekly project report" dan "Team activity" terlihat sebagian, tertutup dialog cookie | Judul panel dibangun apa adanya; isi panel placeholder [GAMBAR] (tidak dilengkapi) | Tidak — terpotong di screenshot, JANGAN dilengkapi |
| 5 | Homepage | Dialog cookie | Dialog ConsentKit bawah menutupi kira-kira seperempat bawah homepage: "Beacon Labs 74 uses cookies" + "Allow all" / "Allow selection" / "Deny" | TIDAK dibangun (teks hanya di §12 spec) | Tidak — banner cookie TIDAK PERNAH dibangun |
| 6 | Homepage | Bagian di bawah dialog | Tidak teramati (situs di-skip setelah dialog muncul) | TIDAK dibangun | Tidak — PENDING menunggu keputusan owner |
| 7 | — | Scroll / hover / reload | Tidak dilakukan | TIDAK dibangun | Tidak — PENDING menunggu keputusan owner |
| 8 | — | Halaman kedua | Tidak teramati | TIDAK dibangun | Tidak — PENDING menunggu keputusan owner |
| 9 | §8A r1 | Dialog cookie muncul | BELUM, "tidak tercatat" | Tidak dibangun; tidak ada animasi di build | Tidak — §8A BELUM |

## Yang tidak bisa direplika (dan kenapa)

- Dialog cookie (§8A baris 1, BELUM, "tidak tercatat"): TIDAK PERNAH dibangun — teks hanya di §12 spec. Terminal: dialog hanya script ConsentKit `uc.js`, tanpa markup/aturan transisi di HTML/CSS statis.
- Seluruh bagian homepage di bawah dialog, scroll, hover, reload, dan halaman kedua: tidak teramati karena situs di-skip — PENDING menunggu keputusan owner (Beacon Labs 74 gabung grup cookie sebagai situs ke-14).
- Nilai terminal (problem-marquee 30s, tickBounce 24s, nav 250ms + scaleIn/scaleOut 200ms, trik autofill 9999s, c-hero_levitate 4s yang definisi keyframes-nya tidak ditemukan) semuanya terminal-only — TIDAK dipakai sebagai fill §8A; §8A tetap "tidak tercatat".
- TIDAK ADA stand-in pada situs ini.
