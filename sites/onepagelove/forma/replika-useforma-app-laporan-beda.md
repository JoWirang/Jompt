# Laporan Beda — Halcyon Co 32 (gabungan No. 924)

Perbandingan antara situs asli (laporan inspeksi batch 145) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Ticker promo marquee | Jendela teks bergeser ke kiri antar screenshot ("CYBER MONDAY • BLACK FRIDAY" → "IDAY • CYBER MONDAY • BLACK" → …) | Marquee JS/CSS ASLI 26 detik linear infinite ("BLACK FRIDAY • CYBER MONDAY • …") | Tidak — §8A r1 Terverifikasi, durasi terisi dari terminal (26 detik linear infinite) |
| 2 | Homepage | Baris testimoni | Kartu terpotong dua tepi, bukti satu capture saja | Dibangun apa adanya (statis/terpotong) + §11 (struktur marquee ada tapi tanpa animasi CSS — JS/drag-driven) | Tidak — §8A r2 BELUM |
| 3 | Homepage | Navigasi jadi pill | Baris polos di atas menjadi pill putih mengambang saat scroll | Baris atas di atas + pill saat scroll (JS ASLI) + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Kartu promo fixed | Muncul tertunda/tidak konsisten (tidak ada di atas saat reload, muncul setelah scroll) | Kartu promo dibangun hadir (state akhir) + §11 (entrance 0,7 detik + delay 0,6 detik menjelaskan kemunculan tertunda); nilai entrance DITOLAK sebagai fill §8A oleh parent | Tidak — §8A r4 BELUM |
| 5 | Homepage | Video demo (0:53) | Thumbnail saja, tidak pernah diputar | Dibangun thumbnail statis + §11 | Tidak — §8A r5 BELUM |
| 6 | Homepage | Hover "DOWNLOAD" / "Watch demo" | Tidak ada perubahan yang terlihat | Tanpa perubahan saat hover | Tidak — §8A r6 BELUM |
| 7 | Homepage | Loader | Tidak ada yang terlihat | Tidak dibangun | Tidak — §8A r7 BELUM |
| 8 | Homepage | Hero | Grafik dock Mac, "Notes, tasks and drawing on one canvas", "Halcyon Co 32 is a native Mac app that replaces sticky notes and task lists with a single spatial workspace.", "DOWNLOAD 1.3.2", "Watch demo (0:53)" / "0:53", "Free · macOS 14+ · No account required" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Kanvas | "Daily Tasks", "yo! this card supports markdown", "you can create to dos / unordered lists / or just write your thoughts", "Click & drag to create", "Click and drag to create a card", "Clear canvas" | Dibangun apa adanya | Tidak |
| 10 | Homepage | "The visual notes app for Mac" | "Canvas-based 01", "Marker tool 02", "Productivity Chart 03", "Cards with markdown 04" | Dibangun apa adanya | Tidak |
| 11 | Homepage | "The canvas is your oyster" | "Trip planning", "Home office setup", "Candle-making boards" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Fitur kecil | "Beautifully designed", "Snap to grid", "Shortcuts you'll use", "No card will get lost", "…and a million other small delights." | Dibangun apa adanya | Tidak |
| 13 | Homepage | Frequent questions | 01–10, pertanyaan terlihat, jawaban collapsed | Dibangun nomor 01–10 saja (teks pertanyaan tidak tercatat verbatim di laporan observasi — tidak dikarang) + §11 | Tidak |
| 14 | Homepage | Panel penutup | "One place to take notes, track tasks, keep up with projects and doodle on calls", "DOWNLOAD 1.3.2 • FREE • MACOS 14+" | Dibangun apa adanya | Tidak |
| 15 | Homepage | Footer | "Halcyon Co 32", "© 2026 MILO VERAN", "NEWS — Changelog / Blog", "FEEDBACK — Contact / Chatroom", "BORING — Privacy / Support" | Dibangun apa adanya | Tidak |
| 16 | Changelog | Halaman kedua | "Changelog", "Halcyon Co 32 launched on Nov 26, 2025…", "v1.3.2 NOV 12, 2026 Dark mode", "v1.3.1 NOV 10, 2026 7 new themes", "v1.3.0 NOV 9, 2026 Introducing Halcyon Co 32 Pro", "v1.2.0 OCT 14, 2026 … 6 fixes", "v1.1.0 SEP 9, 2026"; header baris datar, bukan pill | Dibangun sebagai view kedua di file yang sama (top view), header baris datar | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Kartu promo (§8A r4, BELUM): entrance banner 0,7 detik (delay 0,6 detik) + banner-fade 0,4 detik (delay 0,3 detik) adalah kandidat terminal — DITOLAK sebagai fill oleh parent karena itu animasi masuk, bukan mekanisme "fixed"; build memakai kartu hadir (state akhir) + §11.
- Baris testimonial (§8A r2, BELUM): struktur marquee ada di CSS tetapi tanpa animasi CSS — gerak JS/drag-driven, durasi tidak tercatat via terminal; build statis/terpotong + §11.
- Teks pertanyaan FAQ 01–10 tidak tercatat verbatim di laporan observasi — dibangun nomor saja, JANGAN mengarang pertanyaan (§12).
- Jawaban FAQ — collapsed di screenshot, tidak teramati; tidak dibangun.
- "v1.2.0 OCT 14, 2026 … 6 fixes" [terpotong] — ditampilkan terpotong, JANGAN dilengkapi.
- Tidak ada cookie banner, strip, modal, atau teks cookie di homepage situs ini.
