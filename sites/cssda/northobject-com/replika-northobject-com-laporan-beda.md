# Laporan Beda — Solstice Works Lab (gabungan No. 953)

Perbandingan antara situs asli (laporan inspeksi batch 151) dan build replika di `index.html`. PARTIAL (render — bukan cookie): homepage krem kosong di load 1, load 2, dan sepanjang scroll penuh; hero baru ter-render di final reload.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | Ilustrasi + "ノースのぜんぶ" + tombol bundar gelap "Scroll down" — baru ter-render di final reload | Dibangun apa adanya (ilustrasi sebagai placeholder [GAMBAR], teks "ノースのぜんぶ", tombol "Scroll down") | Tidak |
| 2 | Homepage | Hero muncul | Muncul hanya di final reload setelah beberapa view kosong; tanpa mid-transition tertangkap | Dibangun dalam keadaan ter-render + §11 | Tidak — §8A r1 BELUM |
| 3 | Homepage | Horizontal scroll section | Tanpa gerak menyamping terlihat di screenshot | TIDAK dibangun sebagai gerak — tidak ada section bawah hero yang dibangun (§11) | Tidak — §8A r2 BELUM |
| 4 | Homepage | Hover "Scroll down" dan kontrol navigasi | Percobaan dilaporkan "covered", tanpa perubahan visual tertangkap | Dibangun tanpa efek hover terlihat + §11 | Tidak — §8A r3 BELUM |
| 5 | Homepage | Section di bawah hero | TIDAK pernah ter-render di screenshot selama sesi | TIDAK dibangun + §11 | Tidak |
| 6 | Homepage | "News" | Anchor (#news), BUKAN halaman terpisah; screenshot-nya juga krem kosong | Dibangun sebagai section kosong (krem polos), BUKAN view + §11 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Hero muncul (§8A r1, BELUM): muncul hanya di final reload, tanpa mid-transition — dibangun dalam keadaan ter-render (§11). Terminal-only: `.brandFv_mask` memakai `cloudsMask` 2 detik (mask wipe) — kandidat, BUKAN terpetakan; ikatan tidak pasti karena pemunculan hero didominasi loader scroll-driven 500vh; durasi §8A tetap "tidak tercatat".
- Horizontal scroll (§8A r2, BELUM): tanpa gerak terlihat; terminal-only scroll-driven tanpa durasi tetap — tidak ada section bawah hero yang dibangun (§11).
- Hover (§8A r3, BELUM): percobaan dilaporkan "covered", tanpa perubahan visual — dibangun tanpa efek hover (§11).
- Section di bawah hero (§11): tidak pernah ter-render di screenshot — TIDAK dibangun.
- "News" (§11): anchor #news, bukan halaman terpisah — dibangun sebagai section kosong (krem polos, sesuai screenshot #news yang juga krem kosong), BUKAN view.
- Tidak ada cookie banner yang terlihat; tidak ada tautan privacy yang terlihat di screenshot.
