# Laporan Beda — Klara Holm Group (gabungan No. 616)

Perbandingan antara situs asli (laporan inspeksi batch 84) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — loading screen | Loading screen hijau gelap, bola + lubang, "LOADING THE COURSE" dan "54%" | Hero tampil langsung (homepage dalam keadaan sudah dimuat); tanpa layar loading | Tidak — §8A BELUM, "tidak tercatat" |
| 2 | Homepage | Scroll hero — course/putting | Animasi course/putting scroll-driven di hero | Lapangan golf + bola tampil; bola bisa di-drag lalu kembali saat dilepas (simulasi drag, tanpa durasi) | Tidak — §8A BELUM, "tidak tercatat" |
| 3 | Homepage | Scroll — pinned + menu "YOU ARE AT" | Section pinned/sticky; menu berubah FIRST TEE → 19TH HOLE | Section memakai sticky; label menu berubah FIRST TEE → 19TH HOLE mengikuti progres scroll (JS, tanpa durasi) | Tidak — §8A Terverifikasi, "tidak tercatat" (durasi menu-in .62s terminal-only, hanya untuk buka menu) |
| 4 | Homepage | Hover — ASK THE CADDIE / tombol menu | Tidak ada perubahan warna terlihat setelah hover; tombol tetap hijau gelap dengan teks pucat | Hover state tanpa perubahan warna; tombol tetap hijau gelap dengan teks pucat | Tidak — §8A BELUM |
| 5 | MyHome | Second page — panel case study | Panel full-screen di atas homepage | View kedua full-screen (klik "READ THE CASE" di kartu HOLE 1); tanpa slide/fade | Tidak — §8A BELUM, tanpa slide/fade teramati |
| 6 | Homepage | Counter | "1,001 STROKES PLAYED ON THIS HOLE" — angka statis | Angka statis "1,001 STROKES PLAYED ON THIS HOLE" | Tidak — §8A BELUM |
| 7 | Homepage | Hero | "It's your shot." besar krem pucat; "PAR 4." / "STROKE 1." / "THE FIRST TEE" / "WIND 9 SW" / "PULL BACK. LET GO." / "THE CLEVER IDEA 163 YDS CARRY" / "THE RIGHT SHOT 148 YDS, DRY" / "PLAYED BEFORE YOU LAST 36 SHOTS" / "LEAD PRODUCT DESIGNER, HOMESTEAD'S ASHFORD, S.T." / "SKIP THE HOLE. GO TO THE WORK." / "Scroll to the work" / "START YOUR ROUND" / "Sound on" | Dibangun apa adanya; "Sound on" hanya teks, tanpa audio | Tidak |
| 8 | Homepage | Intro | "PRODUCT DESIGN IS COURSE MANAGEMENT." / "PLAY THE RIGHT SHOT, NOT THE CLEVER ONE." / "I turn complicated products into a clear next step." / "YEARS 24" / "CASE STUDIES 9" / "YOUR ROUND –" (terpotong) | Dibangun apa adanya, termasuk "YOUR ROUND –" yang terpotong | Tidak |
| 9 | Homepage | The Front Nine | 9 kartu: HOLE 1–9 dengan teks verbatim (§7) | Dibangun apa adanya; foto kecil kartu sebagai placeholder berlabel | Tidak — foto placeholder (§11) |
| 10 | Homepage | Penutup | "HAVE A QUESTION IN MIND?" / "ASK THE CADDIE" / "BACK TO FIRST TEE" + tautan "GITHUB" / "LINKEDIN" / "RSS" / "THE 19TH HOLE" / "THE PUTTER" / "THE FULL COURSE" / "THE CADDIE" / "THE CLUBHOUSE"; foto lapangan golf saat senja | Dibangun apa adanya; foto senja sebagai placeholder berlabel | Tidak |
| 11 | MyHome | Panel case study | "MYHOME" / "HOLE 1" / "· PAR 4 · HOMESTEAD'S" / "ASK FIRST. SHOP SECOND." / "ON THE TEE" / "1 THE PROBLEM 205 YDS" / "2 WHAT I DID 76 YDS" / "3 THE DECISION 26 YDS" / "4 OUTCOME 82 YDS · THE CLEVER LINE" / "ROLE" / "LEAD PRODUCT DESIGNER" / "TEAM" / "2 DESIGNERS, 3 PMS, 8 ENGINEERS" / "WHEN" / "APRIL 2025 – ONGOING" / "THE PROBLEM" / "Most customers don't know w…" / "READ THE FULL STORY" / "ASK THE CADDIE ABOUT IT" / "THE DECISION" / "Ask before you answer. Start with what the customer is trying to do, and let the products follow." / "WHAT CHANGED" / "A customer can explain what they're trying to do, and Homestead's helps them figure out what they need." / "WHAT SHIPPED" / "MyHome, Homestead's AI home improvement assistant, on the product pages and in the store." / "NOBODY SHOULD HAVE TO LEARN HOW TO TALK TO AN AI BEFORE IT HELPS THEM." / "PLAY ON TO HOLE 2: HOMECARE+" | Dibangun sebagai view kedua; area film still/video sebagai placeholder berlabel | Tidak |
| 12 | Semua | Cookie card | Card kecil kiri bawah: "YOUR CADDIE" / "Allow optional analytics? Decline and you still play, unseen by others." / "ALLOW" / "DECLINE" / "COOKIE SETTINGS" | Tidak ada di build | Tidak — teks cookie hanya §12 |
| 13 | Semua | 404 /work/myhome/ | "OUT OF BOUNDS" (alamat tebakan, bukan halaman) | Tidak dibangun | Tidak — bukan halaman (§12) |

## Yang tidak bisa direplika (dan kenapa)

- Loading screen (§8A baris 1, BELUM, "tidak tercatat"): hanya tampil sepersekian detik di load pertama; build menampilkan homepage dalam keadaan sudah dimuat.
- Animasi course/putting hero (§8A baris 2, BELUM, "tidak tercatat"): tidak tertangkap dua state; build memakai lapangan statis + bola yang bisa di-drag (simulasi, §11).
- Pinned + menu "YOU ARE AT" (§8A baris 3, Terverifikasi, "tidak tercatat"): pinned via sticky tanpa durasi; perubahan label digerakkan JS — durasi menu-in .62s dari terminal hanya untuk pembukaan menu, bukan perubahan label, jadi tetap terminal-only dan tidak masuk §8A.
- Hover ASK THE CADDIE / menu (§8A baris 4, BELUM): tidak ada perubahan terlihat — build tanpa perubahan hover.
- Panel MyHome (§8A baris 5, BELUM): dialog tanpa slide/fade teramati — build membuka panel langsung tanpa animasi.
- Counter (§8A baris 6, BELUM): angka statis, tidak teramati berubah — build statis.
- Foto kecil kartu Front Nine, foto lapangan golf saat senja, dan area film still/video MyHome — build memakai placeholder berlabel (§11).
- Section bawah yang heading-nya tidak terbaca — tidak dibangun (§12).
- Cookie card hanya §12, tidak dibangun. Halaman 404 /work/myhome/ diabaikan.
