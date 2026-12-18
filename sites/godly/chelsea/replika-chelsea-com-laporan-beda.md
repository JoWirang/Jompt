# Laporan Beda — Folio System Lab (gabungan No. 787)

Perbandingan antara situs asli (laporan inspeksi batch 118) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Intro (§8A r1) | Layar beige hangat, logo raksasa bertumpuk "CH / EL / SEA." hitam, lalu memberi jalan ke hero video hitam | Dibangun apa adanya; logo menyusut 1,5 detik (delay 1 detik, desktop) + appear 0,3 detik (fill terminal), lalu intro memudar | Tidak — fill diterapkan |
| 2 | Homepage | Header | "CH" "EL" "SEA." "Roster" "Longform" "Latest" "Team" | Dibangun apa adanya (di intro dan di header sticky) | Tidak |
| 3 | Homepage | Hero video (§8A r2) | Frame film berubah; beberapa frame hitam; mula-mula hanya frame hitam, gambar muncul setelah menunggu; label telepon "NEWFOUNDLAND & LABRADOR" "QUÉBEC" "ONTARIO" "NOVA SCOTIA" "PRINCE EDWARD ISLAND" | Dibangun sebagai placeholder berlabel [VIDEO HERO] dengan siklus frame stand-in 4 detik/frame (§11): frame 1 label telepon, frame 2 frame hitam, frame 3 frame film berikutnya | Tidak — stand-in §11 dipakai |
| 4 | Homepage | Lingkaran biru (§8A r3) | Lingkaran biru solid mengikuti kursor | Dibangun dengan JS mouse-follow asli; durasi tidak diklaim (§8A r3 "tidak tercatat") | Tidak |
| 5 | Homepage | Roster | "US" "INT'L" + 14 nama: "Glenn F. Clements." "Anna & Ewan." "Alex Gibney." "David Gordon Green." "Dumas Haddad." "Nadia Hallgren." "Lalou & Joaquin." "Nadav Kander." "Johan Kramer." "Josh Locy." "Stacy Peralta." "Simon Ratigan." "Caroline Suh." "Marie Tomanova." | Dibangun apa adanya | Tidak |
| 6 | Homepage | Hover roster (§8A r4) | Nama biru menjadi putih saat hover ("Lalou & Joaquin." terlihat putih saat di-hover) | Hover biru → putih dibangun; durasi tidak diklaim | Tidak — §8A r4 BELUM |
| 7 | Homepage | Hover nav (§8A r5) | Underline muncul saat hover link nav | Underline hover dibangun; durasi tidak diklaim | Tidak — §8A r5 BELUM |
| 8 | Homepage | Award Highlights (§8A r6) | "NFL & NoMore.org" "Listen" "Grey" "Nadav Kander" — "Apple Music" "Where's Usher?" "Trailer" "David Gordon Green" — "Christie's" "The Last daVinci" "Droga5" "Nadav Kander" — "Little Caesars" (terpotong di tepi kanan; strip melampaui viewport) | Dibangun apa adanya sebagai strip horizontal dengan scroll; kartu keempat dibangun sampai bagian yang terlihat | Tidak — §8A r6 BELUM |
| 9 | Homepage | Footer | Logo biru "CH EL SEA.", "East" "Representation Co.", "Mid" "Get Reehl" "Get Davis", "West" "Get Reehl" "Get Davis", "UK" "Lisa Mehling", "Office" "1945 N Curson Ave." "Los Angeles, CA 90046 / 323-935-8030", "Terms & Conditions" "© 2026" "Privacy Policy" "All Rights Reserved", "SPECIAL OFFER, INC" | Dibangun apa adanya | Tidak |
| 10 | /roster | Halaman kedua | Area atas hitam di screenshot (daftar roster tidak terlihat di sana); scroll ke bawah menampilkan strip "Award Highlights" dan footer yang sama | Dibangun sebagai view terpisah di file yang sama: band hitam kosong di atas, lalu daftar roster + strip Award Highlights + footer | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Kalimat intro di bawah hero — tidak terlihat di screenshot mana pun (band hitam kosong); tidak dikutip dan tidak dibangun.
- Atas halaman /roster — hitam di screenshot, daftar roster tidak terlihat di sana; build menampilkan band hitam kosong sesuai yang terlihat.
- Kartu "Award Highlights" keempat ("Little Caesars") terpotong di tepi kanan — dibangun sampai bagian yang terlihat; tidak ada kartu kelima yang terlihat, tidak dibangun.
- Hover nama roster (§8A r4, BELUM), hover nav underline (§8A r5, BELUM), strip award (§8A r6, BELUM): efeknya dibangun, durasinya tidak diklaim karena "tidak tercatat"; nilai terminal hanya ada di section INSPEKSI TERMINAL prompt.
- FILL yang diterapkan: §8A r1 — logo intro menyusut 1,5 detik (delay 1 detik, desktop) + appear 0,3 detik.
- FILL DITOLAK: §8A r2/r3 — tanpa durasi (r2: 0 tag video di HTML; r3: tidak ada kode mouse-follow di file homepage); §8A r2/r3 tetap "tidak tercatat".
- Stand-in yang dipakai: §8A r2 video hero utama — siklus frame 4 detik/frame (pilihan drafting, tertulis di §11 spec dan prompt).
- Situs ini adalah creative production company, BUKAN klub sepak bola — tidak ada konten sepak bola yang dibangun.
- Video hero dan gambar proyek dibangun sebagai placeholder berlabel (tanpa aset eksternal).
- Tampilan selain desktop — not verified, tidak dibangun.
