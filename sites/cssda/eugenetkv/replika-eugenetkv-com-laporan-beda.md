# Laporan Beda — soratakahashigroup.example (gabungan No. 602)

Perbandingan antara situs asli (laporan inspeksi batch 81) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — counter + nama berputar | Counter "000 / 100" → "003 / 100" → "087 / 100" + nama berputar (EAVLM, TONIMOOD, IMMERSETECH, huruf acak); load lambat | Homepage tampil langsung (sudah dimuat); tanpa animasi loader | Tidak — §8A BELUM, "tidak tercatat" |
| 2 | Homepage | Scroll — tumpukan kartu + nama raksasa | Tumpukan Lumera → ImmerseTech → Tonimood → GRFA → Velma lalu loop; kartu meluncur vertikal, nama raksasa meluncur horizontal | Kartu disusun vertikal, kartu aktif mengikuti scroll (JS scroll-linked); kata latar raksasa berganti + bergeser horizontal mengikuti scroll | Tidak — §8A Terverifikasi, "tidak tercatat" (r2 KANDIDAT terminal-only) |
| 3 | Homepage | Scramble huruf saat loading | Huruf acak/scramble di layar loading | Tidak dibangun | Tidak — §8A BELUM |
| 4 | Homepage | Hover nama proyek | Baris putih + tebal, pil "PLAY" mengikuti kursor, proyek ke tengah setelah sejenak, kata latar menajam/miring dengan pinggiran merah/biru | Baris putih + tebal instan; pil "PLAY" mengikuti kursor (opacity 0,3 detik cubic-bezier(.25,1,.5,1)); kartu yang di-hover dibawa ke tengah saat hover (tanpa jeda terukur); kata latar menajam/miring instan dengan pinggiran merah/biru | Tidak — §8A Terverifikasi; pil + panel sesuai fill, baris/kata "tidak tercatat" |
| 5 | Homepage | Hover CONTACTS | Highlight kotak putih saja | Kotak "CONTACTS" highlight saat hover (tanpa durasi) | Tidak — §8A BELUM |
| 6 | Homepage | Hover kartu | Label "OPEN PROJECT" mengikuti kursor | Label "OPEN PROJECT" mengikuti kursor (opacity 0,3 detik cubic-bezier(.25,1,.5,1)) | Tidak — §8A Terverifikasi, sesuai fill |
| 7 | Homepage | Jam hidup | "05:50:37 EET" berdetak per detik | Jam JS nyata, tick per detik (HH:MM:SS EET) | Tidak — §8A Terverifikasi |
| 8 | Contact | Entrance fade | Hitam beberapa detik lalu konten (fade hitam → konten) | View kedua tampil langsung (hitam → konten tanpa durasi) | Tidak — §8A Terverifikasi, "tidak tercatat" (tidak terpetakan dari homepage) |
| 9 | Homepage | Header | "Sora Takahashi Group" / "VISUAL AND INTERACTION DESIGNER" / "AVAILABLE WORLDWIDE" / "LIGHTS ON" / "SOUND OFF" / "CONTACTS" / "APPROACH" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Daftar proyek | MENTALIS / MENTAL HEALTH, LUMERA / WELLNESS, AI, IMMERSETECH / SOFTWARE, TONIMOOD / LINGERIE, MAKSYM KATARZHUK / MARKETING, GRFA / INVESTMENT, VELMA / PHOTOGRAPHY, WEGOLD / MINING + "SELECTED WORK." | Dibangun apa adanya | Tidak |
| 11 | Homepage | Kartu | Lumera ("002 / 008", "JULY ©2026", "60k+", "82%"), ImmerseTech, Tonimood ("₴12,900.00", "004 / 008"), GRFA ("006 / 008"), Velma parsial | Dibangun apa adanya; kartu MENTALIS, MAKSYM KATARZHUK, WEGOLD hanya baris daftar (§12) | Tidak |
| 12 | Homepage | Anomali teks investasi | Teks investasi di bawah ImmerseTech vs teks kartu GRFA yang mirip — dua-duanya | Dua-duanya dibangun: paragraf ImmerseTech saat kartu ImmerseTech aktif + teks kartu GRFA di kartu GRFA | Tidak — anomali dicatat §11, jangan direkonsiliasi |
| 13 | Contact | Form kalimat | "Hi Sora Takahashi Group,", "I'm your name from company.", "I'd like to talk about a new website, 1/5", "ideally as soon as possible. 1/4", "You can reach me at", "your email.", "↳ Send" abu-abu tampak disabled, "☐ SUBMITTING IMPLIES AGREEMENT WITH THE PRIVACY POLICY", "LINKEDIN", "DRIBBBLE", "INSTAGRAM" | Dibangun sebagai view kedua (klik "CONTACTS"); form sebagai teks statis, tidak bisa dikirim; "DRIBBBLE" tiga B verbatim | Tidak — form tidak diisi |
| 14 | Homepage | Kata latar raksasa | Kata raksasa blur terpotong ("LUME…", "…RSET", "IMMER…", "/ TON…", "GRFA / WEGOLD") | Kata latar utuh per proyek aktif (LUMERA, IMMERSETECH, TONIMOOD, GRFA, VELMA); fragmen terpotong tidak dibangun sebagai fragmen | Tidak — §11/§12 |
| 15 | Semua | Cookie / login | Tidak ada cookie banner/modal; tidak ada login | Tidak dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Loader counter + nama berputar (§8A baris 1, BELUM, "tidak tercatat"): build menampilkan homepage dalam keadaan sudah dimuat.
- Scroll tumpukan kartu + nama raksasa (§8A baris 2, Terverifikasi, "tidak tercatat"): tidak ada animation-timeline; kartu + nama digerakkan JS/WebGL; nilai terdekat (.rf .5s–.9s, .word opacity .9s) bukan durasi scroll — build memakai JS scroll-linked.
- Scramble huruf (§8A baris 3, BELUM): tidak dibangun.
- Hover nama proyek (§8A baris 4, Terverifikasi sebagian): pil .tag opacity 0,3 detik cubic-bezier(.25,1,.5,1) + panel .pinfo 0,8 detik cubic-bezier(.65,0,.35,1) + opacity 0,45 detik delay 0,3 detik terpetakan; baris putih/tebal + kata menajam/miring tetap "tidak tercatat" (tanpa durasi di build); proyek ke tengah dibangun saat hover tanpa jeda terukur.
- Hover CONTACTS (§8A baris 5, BELUM): highlight saja.
- Jam hidup (§8A baris 7, Terverifikasi, "tidak tercatat"): elemen #clock ada; interval 1 detik tidak ada di CSS — build memakai JS nyata tick per detik.
- Entrance /contact (§8A baris 8, Terverifikasi, "tidak tercatat"): /contact halaman terpisah, tidak terpetakan dari homepage — build sebagai view kedua tanpa durasi.
- Kartu MENTALIS, MAKSYM KATARZHUK, WEGOLD tidak teramati isinya — hanya baris daftar.
- Kata latar raksasa terpotong — fragmen tidak dibangun sebagai fragmen.
