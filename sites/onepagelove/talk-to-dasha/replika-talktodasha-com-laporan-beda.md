# Laporan Beda — Mateo Cruz North (gabungan No. 920)

Perbandingan antara situs asli (laporan inspeksi batch 144) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Navigasi | "MATEO CRUZ NORTH" / "AVAILABLE FOR PROJECTS IN JUNE" + titik hijau / "EXPERIENCES" / "WRITINGS" / "CONTACT"; pill di load 1, teks biasa setelahnya | Dibangun sebagai teks biasa (state belakangan) | Tidak — §8A r6 BELUM |
| 2 | Homepage | Headline | "Hi, I'm Mateo Cruz North, / a serial design role switcher" + tombol oval "PICK YOUR Mateo Cruz North" | Dibangun apa adanya | Tidak |
| 3 | Homepage | Empat portrait (§8A r3) | Load 1: Founder/Explorer/Teacher/Co-Chef (nameplate); set berikutnya: Builder/Explorer/Mentor/Co-Chef (label script berwarna) | SATU set dibangun: Builder/Explorer/Mentor/Co-Chef (set final reload); kedua set dicatat di §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover reveal (§8A r2) | Pill kuning "CHECK MY WORK" (Explorer) / pill biru gelap "CURRENT POSITION" (Co-Chef) + oval berwarna di bawah kaki | Pill dibangun sebagai kursor kustom yang morph saat hover kartu (JS asli, 0,32 detik); oval TIDAK dibangun (tidak ada padanan kode) | Tidak — §8A r2 BELUM |
| 5 | Homepage | Kursor (§8A r5) | Lingkaran hitam solid di posisi pointer di sebagian screenshot; panah normal di screenshot lain | Kursor kustom JS asli: lingkaran hitam 18px, cursor:none, follow langsung, morph jadi pill CTA saat hover kartu | Tidak — §8A r5 BELUM |
| 6 | Homepage | Heading pengalaman (§8A r1) | "12+ years of design, / translated from LinkedIn into English"; baris pertama pucat/blur di satu posisi scroll, hitam tajam di posisi lain | Dibangun apa adanya (hitam tajam, tanpa animasi scroll) | Tidak — §8A r1 BELUM |
| 7 | Homepage | Job | Lumen Health (2025–2026) + Faraway Inc. (2022–2025) + tombol "EXPLORE MORE +" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Footer + strip foto | Kolom EXPERIMENTS / PROJECTS / ELSEWHERE / CONTACT + strip foto kaki/sepatu lebar penuh | Dibangun apa adanya; strip foto sebagai placeholder berlabel | Tidak |
| 9 | Writing | Halaman kedua (§8A r4) | Latar abu-abu terang, heading "Turns out, / I also write sometimes", area kosong besar, footer sama; daftar artikel tidak pernah muncul | Top view dibangun (heading + footer saja; daftar artikel tidak dibangun) | Tidak — §8A r4 BELUM |

## Yang tidak bisa direplika (dan kenapa)

- Oval berwarna di bawah kaki figur saat hover (§8A r2): TIDAK ADA padanan kode di CSS/JS — tidak dibangun; hanya pill yang dibangun (sebagai kursor morph).
- Daftar artikel halaman Writing (§8A r4, BELUM): tidak pernah muncul di screenshot — tidak dibangun.
- Dua job dari page data (Ovula + founder independen) — tidak pernah terlihat — TIDAK dibangun/dikutip di mana pun.
- Set peran load 1 (Founder/Explorer/Teacher/Co-Chef) — tidak dibangun; hanya set final (Builder/Explorer/Mentor/Co-Chef) yang dibangun; kedua set dicatat di §11 spec.
- Heading pengalaman blur scroll-driven (§8A r1, BELUM): 0,8 detik terukur di kode, DITOLAK sebagai fill — build menampilkan heading hitam tajam tanpa animasi.
- Foto portrait asli — dibangun sebagai placeholder berlabel (tanpa aset eksternal).
- Tidak ada cookie modal/strip/banner di situs asli — tidak ada banner yang dibangun.
- Tidak ada stand-in di build situs ini (kursor morph 0,32 detik dan glue stiker 0,9 detik adalah nilai terukur dari kode situs, dicatat di §11/terminal, bukan stand-in).
