# LAPORAN PERBEDAAN — Replika vs Situs Asli: GridRunner Digital (gridrunnerdigital.example)
# URL: https://gridrunnerdigital.example
# JENIS SITUS: Company profile / landing page (satu halaman + 2 halaman legal)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live 23 Nov 2026 (batch 23): 6 gerakan terverifikasi, 10 belum teramati — 1 klaim (kartu hero auto-rotate saat diam) TIDAK terverifikasi; timer "47:59:22" belum teramati berdetak; klik back-to-top footer belum terkonfirmasi; label chapter live vs Fase 1 belum direkonsiliasi (lihat §12 spesifikasi).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/awwwards/14-gridrunner/gridrunner-com/) terhadap dokumen
# spesifikasi Fase 2 (replika-gridrunner-com-spesifikasi.md) dan berkas observasi
# (~/workspace/design-prompts/awwwards-research-3-2026-11-22.md, bagian GridRunner Digital),
# termasuk parse HTML dan pengecekan string verbatim otomatis (58 string kunci,
# semuanya terkonfirmasi ada di index.html). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass
# ini — itu sisa pekerjaan yang tercatat di bawah (item 13). Semua perbedaan di
# bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~21 KB), privacy.html, terms.html
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: 58/58 string kunci terkonfirmasi ada di index.html
  (tiga kartu quest lengkap, semua judul chapter, kelima "chance" Ch.03, teks
  voice feedback, teks totem Duck, atribusi guild, teks waitlist, footer).
  "Chapter 02" muncul 0 kali — benar, section quest-clock tidak berlabel chapter.
- Yang paling merusak kemiripan: isi halaman Privacy/Terms tidak terobservasi
  sama sekali (replika hanya berisi penanda belum terverifikasi), dan detail
  loader, perilaku header saat scroll, serta gambar totem tidak tercatat di
  research file sehingga replika memakai pendekatan yang dicatat sebagai asumsi.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Privacy | Seluruh halaman | Isi halaman /privacy (tidak terobservasi) | Hanya penanda "[Content not captured verbatim…]" — tanpa isi legal | Observasi ulang https://gridrunnerdigital.example salin isinya verbatim, lalu isi halaman | High |
| 2 | Terms | Seluruh halaman | Isi halaman /terms (tidak terobservasi) | Hanya penanda "[Content not captured verbatim…]" — tanpa isi legal | Observasi ulang https://gridrunnerdigital.example salin isinya verbatim, lalu isi halaman | High |
| 3 | Homepage | Loader | Preloader dengan persen loading (87% terlihat saat load); latar, bentuk, teks, dan posisi persen TIDAK tercatat | Layar gelap sederhana dengan persen besar tengah + "GridRunner Digital" — latar/bentuk/teks ini ASUMSI, bukan hasil observasi | Observasi ulang loader dengan reload (amati frame pertama): catat latar, teks, posisi persen, lalu samakan | High |
| 4 | Homepage | Totems — gambar | Gambar totem (Duck/The Knight terverifikasi; gambar totem lain tidak diverifikasi satu per satu) | Siluet emoji generik (duck, cat, bear, rat, frog, penguin) sebagai pengganti gambar totem | Observasi ulang gambar tiap totem; ganti stand-in dengan deskripsi/pengganti yang sesuai, dan catat tetap sebagai perbedaan | High |
| 5 | Homepage | Totems — judul/deskripsi | Hanya Duck ("DUCK / THE KNIGHT — …") yang teksnya terverifikasi | Totem Cat/Bear/Rat/Frog/Penguin menampilkan penanda "[Title and description not recorded in observation.]" saat diklik | Observasi ulang tiap totem; ganti penanda dengan judul/deskripsi asli. Jangan mengarang | Medium |
| 6 | Homepage | Hero — kartu quest lilac | Kartu quest berwarna putih, kuning, merah, dan lilac (punggung lilac bermotif bunga cokelat tercatat) | Hanya 3 kartu yang dibangun (putih/kuning/merah) — kartu lilac TIDAK dibangun karena judul/isi quest-nya tidak tercatat | Observasi ulang kartu lilac (judul + isi + "0:18"/"+12"-nya), lalu tambah kartunya | Medium |
| 7 | Homepage | Header | Logo + strapline + pil "Join Waitlist"; perilaku saat scroll TIDAK tercatat | Header fixed dengan latar gradien gelap — perilaku fixed ini ASUMSI, bukan hasil observasi | Amati header saat scroll di situs asli (fixed/menyusut/hilang), lalu samakan | Medium |
| 8 | Homepage | Quest-clock | Section jam 48 jam (apakah ada hitung mundur visual atau hanya teks TIDAK tercatat) | Hanya teks (kalimat kecil + judul + dua paragraf), tanpa visual jam/hitung mundur | Observasi ulang section ini; bila ada visual jam, bangun sesuai tampilannya | Medium |
| 9 | Homepage | Voice Feedback | Pil "Easy / Medium / Hard"; apakah bisa diklik dan apa yang terjadi TIDAK tercatat; konteks "You can make it longer, right?" TIDAK tercatat; ada/tidaknya pemutar voice note TIDAK tercatat | Pil bisa diklik (single-select visual) — perilaku klik ini ASUMSI; tidak ada pemutar voice note | Observasi ulang: uji klik pil, cari pemutar/rekam voice note, catat konteks baris "You can make it longer, right?", lalu samakan | Medium |
| 10 | Homepage | Waitlist (Ch.08) | Field email; placeholder, teks tombol submit, dan pesan setelah submit TIDAK tercatat; alur TIDAK diuji | Field email saja (tanpa tombol submit yang terlihat; submit di-Enter dicegat agar tidak mengirim dan tidak menampilkan pesan karangan) | Observasi ulang: catat placeholder + tombol submit + pesan sukses/error, lalu bangun alur itu | Medium |
| 11 | Homepage | Footer | Item footer tercatat ("Made by Studio Haven", Privacy, "Real Life Happens Offline", "hello@gridrunnerdigital.example", Terms, "Join Waitlist"); posisi persis tiap item dan target tautan "Join Waitlist" TIDAK tercatat; href mailto: TIDAK terverifikasi | Footer satu baris flex dengan item dalam urutan tercatat; "Join Waitlist" menaut ke #waitlist (ASUMSI); email memakai mailto: (ASUMSI, href tidak terverifikasi) | Observasi ulang posisi footer dan target tautan "Join Waitlist"; verifikasi href mailto:, lalu samakan | Low |
| 12 | Homepage | Responsif | Layout tablet/mobile BELUM TERVERIFIKASI | Fallback responsif dasar (strapline disembunyikan, kartu menumpuk, grid totem/stat mengecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Tipografi & warna | Serif kontras tinggi raksasa + sans-serif tebal/kecil; tidak ada nama font yang dipublikasikan; hex perkiraan visual | Font sistem (Georgia serif + Helvetica/Arial sans) sebagai pendekatan; hex perkiraan yang sama dari spesifikasi | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi. Hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: logo "GridRunner Digital" kiri, strapline tengah "One real-world quest a day. Four stats that go up when you do things out in the world.", pil "Join Waitlist" kanan (lilac/pink pucat). Tanpa menu.
- Hero: "RECLAIM YOUR LIFE" (serif kontras tinggi raksasa) di atas ladang kartu quest; ketiga kartu quest dengan teks verbatim lengkap + "0:18" dan "+12" di tiap kartu; kartu mengambang/miring mengikuti scroll (posisi/sudut berubah saat scroll, bukan statis, bukan carousel klik).
- Chapter 01: label "About Problem — Chapter 01", judul "EVERYONE'S OUT LIVING. YOU'RE WATCHING THEM DO IT ON A SCREEN.", body lengkap verbatim.
- Quest-clock: TANPA nomor chapter (bukan "Chapter 02"), kedua versi kalimat "Quest accepted. Clock's running." / "QUEST ACCEPTED. CLOCK'S RUNNING.", kedua paragraf 48-jam verbatim ("Forty-eight hours", "Not 24", "Two days").
- Chapter 03: label, judul "IT STARTS AS ONE QUEST. IT RARELY STAYS THAT WAY.", "No promises. Just what tends to happen when you show up.", kelima chance 01–05 verbatim lengkap dengan pola "A chance To …".
- Chapter 04: label, judul "TELL FUTURE SELF AND SEEKERS AFTER WHAT WAS THAT LIKE?", "Leave a voice for yourself and for others", pil "Easy / Medium / Hard", kedua paragraf voice verbatim, baris "You can make it longer, right?".
- Chapter 05: label, "(1) SIX TOTEMS. ONE'S YOURS.", "You pick one when you start. It levels up as you do, and it's the face you wear the whole way. Pick the one you're trying to become.", keenam nama totem (Duck, Cat, Bear, Rat, Frog, Penguin), "DUCK / THE KNIGHT — Took an oath nobody asked for. Honor in full armor, waddling in anyway."
- Chapter 06: label, judul "EVERY QUEST LANDS SOMEWHERE.", body verbatim (urutan "Strength, intellect, charisma, wisdom" dipertahankan), stat Charisma 0 / Strength 0 / Wisdom 0 / Intellect 0 (urutan tampilan dipertahankan, tidak diseragamkan dengan body), atribusi guild verbatim termasuk "The Keepers of Time".
- Chapter 07: label, "Join a guild. Or start one.", "PICK YOUR GUILDS. THEY DEFINE YOUR QUESTS", body verbatim lengkap.
- Chapter 08: label, "Stop meaning to. Start doing.", body verbatim, label "YOUR EMAIL" (lettering vertikal), "Early access · No card, no spam". Tidak ada harga.
- Footer: keenam item dalam urutan tercatat, Privacy → privacy.html, Terms → terms.html.
- Yang TIDAK ADA tetap tidak ada: tidak ada menu, harga, login, paywall, popup, banner cookie, newsletter terpisah, pagination, filter/sort/search, video/audio player, peta, embed sosial, pengalih bahasa, toggle gelap/terang, atau tombol "back to top".

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1, 2, 3, 5, 6, 8, 9, 10, 11 (isi legal, detail loader, totem, kartu lilac, visual jam, perilaku pil voice, alur waitlist, posisi footer) dan item 12 (layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada data live di situs ini — tidak berlaku.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in (pola CSS untuk punggung kartu, siluet generik untuk totem) dan mencatatnya sebagai perbedaan (item 4, 6).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Konflik sumber: ringkasan Fase 0 menulis urutan chapter "Hero → "Not another app" → Tiers → Quests → How it works → Waitlist/FAQ" dan desain "pink/terang" — keduanya tidak cocok dengan observasi live di research file; replika mengikuti research file dan konflik ini dicatat di spesifikasi section 12.
