# Laporan Beda — Northstack Systems (gabungan No. 681)

Perbandingan antara situs asli (laporan inspeksi batch 97) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Tombol hero download | Load 1 "Download for Windows", Load 2 "Download for Linux", cek lanjutan "Download for Linux" | Dibangun "Download for Linux" (keadaan menetap, 2 dari 3) + §11; "Download for Windows" hanya dicatat di §11 spec | Tidak — kedua cara dicatat, build pakai keadaan menetap |
| 2 | Homepage | Marquee "TALK PLAY CHAT HANG OUT" | Kata-kata tampak statis di semua screenshot | Strip kata dibangun statis, tanpa gerak | Tidak — §8A r1 BELUM |
| 3 | Homepage | Hover "Nitro" di navigasi | Tidak ada dropdown atau perubahan yang terlihat | Tanpa dropdown dan tanpa perubahan hover | Tidak — §8A r2 BELUM |
| 4 | Homepage | Hover tombol hero "Download for Linux" | Tidak ada perubahan warna yang terlihat | Tanpa perubahan hover pada tombol | Tidak — §8A r3 BELUM |
| 5 | Homepage | Ilustrasi hero / karakter | Statis di semua screenshot | Label placeholder gambar "[GAMBAR ilustrasi karakter Northstack Systems, layar komputer dan telepon menampilkan Northstack Systems]", tanpa animasi | Tidak — §8A r4 BELUM |
| 6 | Homepage | Hero | "GROUP CHAT THAT'S ALL FUN & GAMES" / "Northstack Systems is great for playing games and chilling with friends, or even building a worldwide community. Customize your own space to talk, play, and hang out." / "Open Northstack Systems in your browser" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Section-section | "MAKE YOUR GROUP CHATS MORE FUN" / "STREAM LIKE YOU'RE IN THE SAME ROOM" / "HOP IN WHEN YOU'RE FREE, NO NEED TO CALL" | Dibangun apa adanya, ilustrasi sebagai label placeholder gambar | Tidak |
| 8 | Homepage | "SEE WHO'S AROUND TO CHILL" | "Online — 4" (Olive, Proud Dog Dad, Listening to Spotify, Rod, Wumpus, Playing Fortnite) / "Offline — 3" (Rose, moongirl, kirbs) | Dibangun apa adanya sebagai kartu anggota | Tidak |
| 9 | Homepage | "ALWAYS HAVE SOMETHING TO DO TOGETHER" | "Watch videos, play built-in games, listen to music, or just scroll together and spam memes. Seamless [terpotong]" | Dibangun apa adanya; "Seamless …" ditampilkan terpotong | Tidak |
| 10 | Homepage | "YOU CAN'T SCROLL ANYMORE. BETTER GO CHAT." | "YOU CAN'T SCROLL ANYMORE. BETTER GO CHAT." / "Download for Linux" | Dibangun apa adanya | Tidak |
| 11 | Homepage | Footer | Kolom Product / Company / Resources / Policies + "Language" / "English" / "Social" + wordmark raksasa "Northstack Systems [terpotong]" | Dibangun apa adanya; wordmark ditampilkan terpotong di tepi bawah (overflow dipotong) | Tidak |
| 12 | /nitro/ | Banner Black Friday | "BLACK FRIDAY OFFER: GET 10,000 ORBS WITH NITRO" / "Join Nitro by 11/30, and we'll drop 10,000 Orbs in your account. That's enough for 2 Shop items! Terms apply." / "Claim Offer" | Dibangun apa adanya sebagai view kedua | Tidak |
| 13 | /nitro/ | Hero + kartu | "UNLOCK A WORLD OF PERKS WITH NITRO" / "NITRO BASIC" / "NITRO" / "Get Nitro Basic" / "Get Nitro [terpotong]" | Dibangun apa adanya; "Get Nitro …" ditampilkan terpotong | Tidak |
| 14 | /nitro/ | Fitur | "Custom emoji anywhere" / "50 MB uploads" / "Custom app icons" / "Everything in Basic, plus" / "Custom profiles" / "1 GB uploads" / "HD video streaming" / "Color app themes and more!" / "*Available in select regions. Terms and eligibility rules apply." / "GET 10,000 ORBS WITH NITRO" | Dibangun apa adanya | Tidak |
| 15 | /nitro/ | Harga | TIDAK ADA harga yang terlihat di screenshot Nitro | TIDAK ADA harga yang dibangun; jangan kutip harga | Tidak — harga tidak terlihat |

## Yang tidak bisa direplika (dan kenapa)

- Tombol hero (§11 spec): Load 1 "Download for Windows" vs Load 2 + cek lanjutan "Download for Linux" — kedua cara dicatat dan tidak direkonsiliasi; build memakai "Download for Linux" (keadaan menetap, 2 dari 3).
- Marquee (§8A baris 1, BELUM): statis di semua screenshot — build statis, tanpa gerak; TIDAK ADA FILL terminal (selector `.line_text-animation` tanpa properti `animation`/`transition`; gerak via Webflow IX2 JS).
- Hover "Nitro" (§8A baris 2, BELUM): tidak ada perubahan terlihat — build tanpa dropdown/perubahan; nilai terminal `background-color .4s` (`.nav_link`) hanya kandidat, BUKAN fill.
- Hover tombol hero (§8A baris 3, BELUM): tidak ada perubahan terlihat — build tanpa perubahan hover; nilai terminal `color 0.3s ease` + `opacity 0.3s ease` (`.hero_button-r`) hanya kandidat, BUKAN fill.
- Ilustrasi hero (§8A baris 4, BELUM): statis — build sebagai label placeholder gambar; nilai terminal `.featured_image { transition: transform 0.3s ease }` adalah terminal-only (tidak terbukti elemen itu ilustrasi hero).
- Harga Nitro (§9, §12 spec): tidak ada harga yang terlihat di screenshot — tidak dibangun; jangan kutip harga.
- Isi layar komputer dan telepon di ilustrasi hero — gambar di dalam ilustrasi tidak terbaca sebagai teks — dibangun sebagai label placeholder gambar.
- Tidak ada cookie banner, pop-up, atau chat widget di situs ini.
