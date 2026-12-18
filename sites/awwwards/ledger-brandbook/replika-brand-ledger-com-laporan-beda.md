# Laporan Beda — Kestrel Works Craft (gabungan No. 1017)

Perbandingan antara situs asli (laporan inspeksi batch 164) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Entry | Gerak kamera intro (Slate) | Tampilan berubah dari wide jauh ke dekat, berpusat pada device Kestrel Works Craft SLATE raksasa | Dibangun placeholder video dengan gerak zoom wide → dekat, durasi STAND-IN 6 detik + §11 | Tidak — §8A r1 Terverifikasi, durasi "tidak tercatat"; stand-in dinyatakan di §11 |
| 2 | Entry | "This website uses sound" | Situs menyatakan memakai suara | Dibangun teks saja, TANPA audio + §11 | Tidak |
| 3 | Entry | Entry gate | "BRAND BOOK", "Kestrel Works Craft", "ENTER", "GUIDELINES", "ENTER CITY" | Dibangun apa adanya; "GUIDELINES" dan "ENTER CITY" data-dead + §11 | Tidak |
| 4 | Loading | Layar loading setelah ENTER | Tidak ada teks terbaca (hanya corner marks hitam kecil) | Dibangun layar hitam singkat dengan corner marks + §11 | Tidak — §8A r4 BELUM |
| 5 | Wallet chooser | Tiga kartu dompet | "Kestrel Works Craft MICRO RANGE", "Kestrel Works Craft SLATE" + "THE NEXT-GEN Kestrel Works Craft DESIGN FEATURING A SECURE E-PAPER TOUCHSCREEN.", "Kestrel Works Craft STACK", masing-masing "SELECT" | Dibangun apa adanya | Tidak |
| 6 | Wallet chooser | Layar device di gambar | "Aurum" "Etheria" "Solaris" "XQ" "Security Key" "Add app" | Dibangun apa adanya | Tidak |
| 7 | Wallet chooser | Scroll | Halaman satu viewport tidak bergerak | Dibangun satu viewport + §11 | Tidak — §8A r5 BELUM |
| 8 | Kestrel Works Craft SLATE | Adegan pasca-intro | Dua screenshot lanjutan identik — adegan statis | Dibangun adegan statis setelah zoom intro + §11 | Tidak — §8A r2 BELUM |
| 9 | Kestrel Works Craft SLATE | Panel + nav + label bawah | "WELCOME", "[MISSION]", "Find the hidden easter eggs as you explore through the Kestrel Works Craft world.", "MINI MAP", "HUD DESIGN", "[04] Kestrel Works Craft HQ", "[02] NANO SQUARE", "FIND THE MISSING ITEMS", "Kestrel Works Craft SLATE", "INVENTORY", nav "ABOUT Kestrel Works Craft" "GUIDELINES" "HUD DESIGN" "PRESS KIT" "ALL ASSETS" | Dibangun apa adanya; nav data-dead + §11 | Tidak |
| 10 | Kestrel Works Craft SLATE | Hover "SELECT" | Tidak ada perubahan terlihat | Dibangun tanpa efek hover + §11 | Tidak — §8A r3 BELUM |
| 11 | Kestrel Works Craft SLATE | Tampilan jam kecil di layar device | Angkanya tidak terbaca | Angka TIDAK dibangun, hanya placeholder jam kecil berlabel + §11 | Tidak |
| 12 | Semua | Footer | Tidak ada teks footer yang terlihat di screenshot mana pun | Tidak dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gerak kamera intro (§8A r1, Terverifikasi): gerak kamera adalah isi video intro autoplay di situs asli; durasi video TIDAK terukur dari kode (file video tidak di-download, sesuai aturan). Build memakai placeholder video dengan gerak zoom wide → dekat berdurasi STAND-IN 6 detik — nilai stand-in ini tertulis di §11 spec, §11 prompt, dan laporan-beda ini; §8A tetap "tidak tercatat" dan stand-in JANGAN disajikan sebagai terukur.
- Audio (§11): situs menyatakan "This website uses sound" — build TANPA audio (aturan program); tidak ada elemen audio di build.
- Layar loading setelah ENTER (§8A r4, BELUM): tidak ada teks terbaca — dibangun layar hitam singkat dengan corner marks; durasi loading tidak tercatat.
- Adegan pasca-intro (§8A r2, BELUM): statis — dibangun statis setelah zoom intro; nilai terminal (transisi CSS .1s–.6s, spin .8s, scramble GSAP .5s) tetap terminal-only.
- Hover tombol (§8A r3, BELUM): tidak ada perubahan terlihat — dibangun tanpa efek hover; nilai terminal transisi CSS tetap terminal-only, §8A tetap "tidak tercatat".
- Scroll wallet chooser (§8A r5, BELUM): halaman satu viewport tidak bergerak — dibangun satu viewport.
- Angka jam kecil di layar device Slate (§11): tidak terbaca — TIDAK dibangun angkanya (§11).
- Tidak ada cookie banner, strip, atau modal di halaman mana pun.
