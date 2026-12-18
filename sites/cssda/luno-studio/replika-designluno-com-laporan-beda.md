# Laporan Beda — Margin Journal One (gabungan No. 584)

Perbandingan antara situs asli (laporan inspeksi batch 77) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Loading screen pixel-grid + counter "68%" | Kotak hitam/pink pucat/krem beriak gelombang + persentase naik ("68%") | Tidak dibangun — tidak ada loading screen di build; persentase "68%" tidak dibangun | Tidak — §8A baris 1 BELUM (loading screen/counter); counter live tidak dibangun, hanya angka settled |
| 2 | Homepage | Kucing hero Luna | Mata membuka-menutup + gelembung "zzz..." muncul-hilang | Placeholder berlabel "[Gambar] Kucing Luna (halftone cat), mata membuka-menutup, gelembung "zzz..."" yang statis | Tidak — §8A baris 2 Terverifikasi, tidak tercatat; tidak ada keyframe mata/zzz di CSS |
| 3 | Homepage | Hover link nav atas | Huruf scramble jadi simbol | Scramble huruf jadi simbol saat di-hover (JS), kembali saat mouse pergi; tanpa durasi | Tidak — sesuai §8A baris 3 |
| 4 | Homepage | Heading "our services" | Geser ke samping dengan bintang pink | Heading memakai reveal generik + bintang pink "✦"; tanpa durasi yang diklaim di §8A | Tidak — §8A baris 4 Terverifikasi, tidak tercatat |
| 5 | Homepage | Daftar Advantages | Item abu-abu menyala satu per satu saat dicapai | Item menyala satu per satu saat dicapai (IntersectionObserver, tanpa durasi) | Tidak — sesuai §8A baris 5 |
| 6 | Homepage | Kartu case/review/langkah proses | Fade/slide in saat scroll | Reveal 0.8 detik, cubic-bezier(.2,.7,.2,1), translateY 40px | Tidak — sesuai §8A baris 6 |
| 7 | Homepage | Jam footer | Jam analog + digital "10:03" ticking, "28 nov · ho chi minh" | Jam JS nyata — waktu Ho Chi Minh (Asia/Ho_Chi_Minh), analog + digital "HH:MM" + tanggal live "28 nov · ho chi minh", tick per detik | Tidak — sesuai §8A baris 7 |
| 8 | Homepage | H1 | "brands and websites that look as good as your product actually is" (terbelah atas/bawah kartu pink; "Luna, head of the studio" di tengah gambar kucing) | Dibangun sebagai satu blok H1 di atas kartu + "Luna, head of the studio" sebagai teks di atas placeholder kucing | Tidak — pembelahan H1 di atas/bawah kartu tidak direplika sebagai dua blok (lihat §11) |
| 9 | Homepage | Layanan brand identity | "from $600 · 3–4 weeks" + 6 sub-langkah | Dibangun apa adanya, termasuk 6 sub-langkah | Tidak |
| 10 | Homepage | Reviews | Kutipan Anton G. (Founder at Førm) + Sveta (CEO at SET) verbatim | Dibangun apa adanya | Tidak |
| 11 | Homepage | Process | Hanya "01 send us a brief" + "05 launch" terlihat | Hanya langkah 01 dan 05 dibangun | Tidak — langkah 02–04 tidak terlihat (§12) |
| 12 | Homepage | FAQ | 6 pertanyaan; hanya jawaban Q1 terlihat | Q1 dibangun dengan jawaban; Q2–Q6 hanya judul, tanpa jawaban | Tidak — jawaban 02–06 tidak terlihat (§12) |
| 13 | Homepage | Form kontak | "luna, founder's cat", "tell us what you're building and when you'd like to launch", "we reply within 24 hours", "not sure where to start? get a free 15-minute video review of your site or brand", "send request" | Dibangun statis; tidak diisi | Tidak |
| 14 | Homepage | Panel cookie | Panel kecil gelap kanan bawah: "we use cookies to make the site work and, with your consent, to understand how it is used, you can change your choice anytime cookie policy" — "accept all", "reject", "customize" | Tidak dibangun; teks hanya di §12 | Tidak — cookie banner tidak pernah dibangun |
| 15 | /cases/ | Halaman kedua | H1 "our case studies" ("case" pink italic); grid "SET", "Midas", "Beeyawn", "ORTA" + kartu lain di bawah fold; "#cases" highlight pink di nav | Dibangun sebagai view kedua (klik "see all cases" / "#cases"); 4 kartu; "#cases" aktif pink saat view cases | Tidak — kartu di bawah fold tidak terlihat isinya (§12) |
| 16 | Semua | Footer | "hello@marginjournalone.example", "instagram, telegram, whatsapp, behance", "privacy policy, cookie policy, cookie settings" | Dibangun apa adanya | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Loading screen pixel-grid (§8A baris 1, BELUM): riak grid digambar canvas JS dan counter persen tidak ada di CSS — hanya exit fade preloader 0.35s ease yang terpetakan di terminal, dan itu terminal-only (tidak diisi ke §8A); build tidak memakai loading screen sama sekali.
- Kucing hero Luna (§8A baris 2, Terverifikasi, tidak tercatat): tidak ada keyframe mata/zzz di CSS (`blink` 1s steps(2) adalah caret teks, `hcav` 2.4s adalah dot "available", bukan mata kucing); build memakai placeholder statis berlabel.
- Heading "our services" (§8A baris 4, Terverifikasi, tidak tercatat): kandidat reveal generik 0.8s adalah gerakan vertikal, bukan geser samping; build memakai reveal generik tanpa mengklaim durasi di §8A.
- Advantages (§8A baris 5, Terverifikasi, tidak tercatat): transisi kartu terminal adalah kandidat generik, bukan highlight Advantages yang terbukti; build menyala instan per item saat dicapai, tanpa durasi.
- H1 terbelah atas/bawah kartu hero: di build H1 tetap satu blok teks di atas kartu; frasa tidak diulang di bawah kartu.
- Harga layanan lain selain "from $600 · 3–4 weeks", strip angka, dan heading kontak: tidak tertangkap di screenshot — tidak dibangun (§12).
- FAQ jawaban 02–06 dan langkah proses 02–04: tidak terlihat — tidak dibangun (§12).
- Pertanyaan FAQ 06 terpotong ("06 we're in a different tim[es]...") — dikutip apa adanya, tidak dilengkapi.
- Panel cookie: teks hanya di §12, tidak dibangun.
- Tidak ada video yang main; tidak ada form yang diisi.
