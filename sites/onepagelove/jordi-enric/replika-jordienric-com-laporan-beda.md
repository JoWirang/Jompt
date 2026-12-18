# Laporan Beda — SyncHarbor 81 (gabungan No. 899)

Perbandingan antara situs asli (laporan inspeksi batch 140) dan build replika di `index.html`. Situs FULL, §8A 0/1.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Heading + intro | "SyncHarbor 81" / "Frontend Software Engineer at Supabase based in Mallorca. You can find me on Twitter and GitHub." (link Supabase, Twitter, GitHub bergaris bawah) | Dibangun apa adanya, link intro bergaris bawah permanen | Tidak |
| 2 | Homepage | Pill filter | "Thoughts", "Notes", "Bookmarks" | Dibangun statis tanpa aksi klik | Tidak — perilaku filter tidak teramati |
| 3 | Homepage | Daftar postingan | 20 item berurutan, dipisah garis tipis; 3 item memakai subtitle abu ("Ship Postgres Migrations to Supabase Prod Without Pain", "Built a tool: PixelToSVG", "testing video embeds and uploads!") | Dibangun apa adanya, 20 item + 3 subtitle verbatim | Tidak |
| 4 | Homepage | Tanda tangan | Tulisan tangan "SyncHarbor 81" (gambar /signature.svg, lebar 100px) | Dirender sebagai teks "SyncHarbor 81" bergaya tulisan tangan | Tidak — aproksimasi media, dicatat di §11 |
| 5 | Homepage | Gambar potret | Elemen gambar potret tidak pernah muncul di screenshot mana pun | TIDAK dibangun, TIDAK dikarang | Tidak |
| 6 | Homepage | Hover underline | Garis bawah muncul saat hover pada link daftar dan pill; instant swap | Garis bawah muncul seketika saat hover, tanpa transition | Tidak — §8A r1 BELUM |
| 7 | Homepage | Warna/latar | Latar putih, teks hitam, subtitle abu redup, pill abu sangat pucat | Warna bernama umum (white, black, dimgray, whitesmoke) sebagai aproksimasi; dicatat di §11 | Tidak — aproksimasi warna bernama, bukan hex |
| 8 | Halaman kedua | "2 years at Supabase" | Dibuka di tempat, URL sama: "December 14, 2025", heading "2 years at Supabase", kartu besar (gambar masih loading/putih), "Lessons learned", 4 bullet (keempat terpotong di tepi bawah) | Dibangun sebagai view atas dalam file yang sama; kartu besar sebagai placeholder berlabel; bullet keempat ditampilkan persis sampai bagian yang tertangkap | Tidak |
| 9 | — | Cookie/privasi | Tidak ada teks cookie/privasi terlihat | Tidak dibangun apa-apa | Tidak |
| 10 | — | Footer/navigasi | Tidak ada | Tidak dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gambar potret (§11): elemennya tidak pernah muncul di screenshot mana pun — tidak dibangun, tidak dikarang.
- Kartu besar halaman kedua: gambar masih loading/putih saat tangkapan pertama — build memakai placeholder berlabel, bukan gambar karangan.
- Bullet keempat halaman kedua terpotong di tepi bawah layar saat observasi — build menampilkan persis teks yang tertangkap ("Negative feedback is easy to fixate on. It often points to real pain, so it"), tanpa melanjutkan kalimatnya.
- Tanda tangan: aslinya gambar SVG — build merender sebagai teks bergaya tulisan tangan (aproksimasi media).
- Pill filter: perilaku klik/filter tidak teramati — pill dibangun statis.
- Underline hover (§8A baris 1, BELUM): instant swap — build tanpa transition. Nilai terminal transition-all .15s pada pill tidak direplika karena tidak berlaku untuk garis bawah (properti diskrit) dan tidak ada perubahan warna/latar yang teramati.
- Tidak ada stand-in berdurasi di build; durasi §8A "tidak tercatat".
- Kandidat terminal fade-in pill saat load (delay 0.1 detik, durasi tidak dinyatakan) — terminal-only, bukan baris §8A, tidak dibangun.
