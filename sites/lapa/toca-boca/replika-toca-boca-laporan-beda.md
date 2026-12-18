# LAPORAN PERBEDAAN — Replika vs Situs Asli: ArcadeNine House (arcadeninehouse.example)
# URL: https://arcadeninehouse.example
# JENIS SITUS: Company profile / landing page (studio digital play anak-anak)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:26 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex dan nama font adalah PERKIRAAN VISUAL — tidak ada hex atau nama font
# yang diterbitkan galeri (Lapa Ninja) maupun situs live, dan tidak ada nilai dari stylesheet.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/lapa-ninja/11-toca-boca/toca-boca/) terhadap
# dokumen spesifikasi Fase 2 (replika-toca-boca-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + lapa-fase-0-batch2-2026-11-22.md), termasuk parse HTML dan pengecekan
# string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 6 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 12 — 6 gerakan Terverifikasi (stiker inline headline, modal age-gate, carousel aplikasi), 4 BELUM TERAMATI, 5 klaim Tole TIDAK terverifikasi; konflik baru di §12 (headline hero, modal age-gate, nav).

## Ringkasan
- File replika: index.html (homepage, 13 KB), apps.html (7,5 KB), about.html (6,4 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di file yang benar
  (H1 hero "Calling all creators, makers & rule breakers" + subhead lengkap di index.html;
  "ArcadeNine House World" dan "ArcadeNine House Jr" dengan deskripsi terpotong di apps.html;
  H1 About "Play is in our DNA.", paragraf pertama lengkap, dan quote Emil Ovemar di about.html;
  alamat "ArcadeNine House Campus, Skeppsbron 26, 111 30, Stockholm, Sweden" di ketiga file;
  keempat kartu Highlights bertanggal, copy KPop Demon Hunters lengkap, typo verbatim
  "Check our our new Web Shop now and get 10%", "Innovation", dan "Become a" di index.html).
- Cek negatif lolos: nav karangan Tole ("Games", "Parents") muncul 0×; copy misi galeri
  ("60 million", "every. single. month.") muncul 0× di build — keduanya sengaja tidak dipakai
  (lihat item 4 dan 5). Kata "News" dan "Web Shop" yang muncul di build hanya berasal dari
  teks verbatim yang sah ("News, collaborations and new releases", "ArcadeNine House's Web Shop is LIVE!").
- Yang paling merusak kemiripan: media hero (video/animasi) tidak ter-render saat observasi sehingga
  visual hero tidak teramati sama sekali; sebagian besar isi halaman Apps/About dan detail visual
  (gambar, warna, font) tidak tercatat di kedua sumber, sehingga bagian itu hanya penanda/stand-in.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero — media | Video/animasi hero (isi tidak teramati — tidak ter-render di screenshot Fase 0) | Placeholder netral bergradien dengan penanda "[Hero media: video/animation — did not render…]" | Observasi ulang homepage di browser, tangkap isi/durasi/perilaku media hero, lalu ganti placeholder dengan visual yang sesuai | High |
| 2 | Homepage | Highlights, Feature, Values | Gambar/karakter/ilustrasi asli (game art, foto karakter, artwork KPop Demon Hunters, gambar values dua karakter) | Stand-in gradien/SVG dengan penanda — gambar berhak cipta tidak disalin mentah | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli berlisensi. Perbaikan terbaik: pakai gambar asli berlisensi atau tangkapan layar observasi, dan catat tetap sebagai perbedaan | High |
| 3 | Homepage | Values — "What we value" | Daftar nilai lengkap (jumlah dan isinya tidak tercatat — hanya "Innovation" yang terbaca di fetch) | Satu kartu nilai "Innovation" + penanda bahwa nilai lain tidak tercatat | Observasi ulang section Values dan salin semua nilai + deskripsinya verbatim, lalu tambah kartu yang hilang | High |
| 4 | Homepage | Hero | H1 "Calling all creators, makers & rule breakers" + subhead "The power of play is in all of us. ArcadeNine House is a play studio that makes digital toys and games for kids." (Fase 0, browser live) | SAMA — build mengikuti Fase 0 | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole membangun hero dari copy misi galeri Lapa Ninja ("ArcadeNine House was founded in 2011… over 60 million kids play our games every month (that’s right, every. single. month.)") dengan headline "ArcadeNine House". Copy itu berasal dari deskripsi galeri, BUKAN hero live site. Aturan Moy: build mengikuti observasi live (Fase 0), bukan copy galeri. Bukan bug; jangan "diperbaiki" dengan mengganti hero ke copy galeri | — |
| 5 | Semua halaman | Header / nav | Nav: Shop, Apps, About, Accounts, Careers, Contact (Fase 0, browser live) | SAMA — build mengikuti Fase 0 | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole menyarankan nav "Games / News / Web Shop / Parents" — label itu tidak terverifikasi live dan berasal dari asumsi audit. Aturan Moy: tiru label nav yang teramati, jangan tambah/ubah. Bukan bug; jangan "diperbaiki" dengan mengganti nav | — |
| 6 | Homepage | Web Shop offer | Teks live "Check our our new Web Shop now and get 10%" (duplikasi kata "our our") | SAMA — typo dipertahankan verbatim, dengan komentar kode yang menandainya | PENYIMPANGAN SADAR dari rekomendasi audit format lama Tole yang menyarankan memperbaiki typo. Aturan Moy: jangan perbaiki typo asli. Bukan bug; jangan "diperbaiki" | — |
| 7 | Homepage | Creator program | Heading + nama program (nama program tidak ada di fetched text — heading ter-fetch hanya "Become a") | Heading "Become a" + penanda bahwa nama program tidak tercatat + copy program lengkap | Observasi ulang section creator program dan salin nama program verbatim, lalu ganti penanda | Medium |
| 8 | Apps | Daftar aplikasi | Daftar aplikasi lengkap di /apps (hanya ArcadeNine House World dan ArcadeNine House Jr yang tercatat, deskripsinya terpotong "…") | Dua kartu aplikasi dengan deskripsi terpotong persis seperti tercatat + penanda bahwa aplikasi lain tidak tercatat | Observasi ulang /apps dan salin daftar aplikasi lengkap + deskripsi penuh verbatim, lalu tambah kartu yang hilang dan lengkapi deskripsi | Medium |
| 9 | About | Konten halaman | Konten About lengkap (hanya H1, paragraf pertama, dan quote Emil Ovemar yang tercatat; posisi quote tidak tercatat) | H1 + paragraf pertama + quote + penanda bahwa konten lain tidak tercatat | Observasi ulang /about dan salin semua section/konten verbatim beserta urutannya, lalu bangun yang hilang | Medium |
| 10 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (putih, pink, merah #ff4d4d, kuning #ffcf3f, biru #4db2ff, hijau #7ed957) adalah PERKIRAAN VISUAL; nama font tidak dipakai (tidak ada yang diterbitkan) — headline memakai tumpukan font sistem rounded generik | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan visual memang batasnya; jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 11 | Semua halaman | Footer | Kolom "Follow us", "Contact", "ArcadeNine House Campus" + tautan footer + badge App Store / Google Play | Tiga kolom + baris tautan footer + badge teks App Store / Google Play; pengelompokan tautan footer ke kolom dan penempatan badge TIDAK tercatat sehingga memakai urutan tercantum Fase 0 | Observasi ulang footer dan catat kolom mana tiap tautan + posisi badge; samakan pengelompokan | Medium |
| 12 | Homepage | Urutan section | Urutan section live | Urutan gabungan (sintesis Fase 0 + Tole): hero → highlights → feature → shop offer → values → ArcadeNine House World → creator program → footer | Verifikasi urutan relatif tiap section di live site (satu scroll penuh); samakan bila berbeda | Medium |
| 13 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: nav disembunyikan, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 14 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: wordmark "ArcadeNine House", enam tautan (Shop, Apps, About, Accounts, Careers, Contact); navigasi homepage ↔ Apps ↔ About berfungsi.
- Hero: H1 dan subhead verbatim (Fase 0); TANPA tombol CTA karangan (tidak ada tombol yang tercatat).
- Highlights: heading "Highlights" + sub-heading "News, collaborations and new releases" + keempat kartu bertanggal dengan teks lengkap verbatim, termasuk emoji "❄️" / "⛷️" dan "™".
- Feature KPop Demon Hunters: judul, sub-heading, dan copy lengkap verbatim ("Try on 15 outfits, demon skin, 6 hairstyles and 16 facial features – phew! … 7 free gifts!").
- Web Shop offer: typo "Check our our" dipertahankan verbatim + tautan "Visit our Webshop".
- Values: heading "What we value" + satu nilai "Innovation" (tidak ada nilai karangan).
- ArcadeNine House World: "Build a world, create characters and tell stories!" / "One app, tons of fun".
- Creator program: heading "Become a" + copy lengkap verbatim.
- Apps: heading sama seperti H1 homepage; "ArcadeNine House World — A world for endless fun and creativity…" dan "ArcadeNine House Jr — Hair Salon, Vet, Kitchen… Your little ones will love this toy box…" terpotong persis seperti tercatat.
- About: H1 "Play is in our DNA.", paragraf pertama lengkap verbatim, quote Emil Ovemar lengkap dengan atribusi "co-founder and former CEO".
- Footer: kolom "Follow us" (Instagram, TikTok, YouTube, Facebook, Discord), "Contact" (Support + alamat Stockholm), "ArcadeNine House Campus" (alamat yang sama), tautan footer, dan badge App Store / Google Play.
- Tema terang (putih/pink); Inggris saja; tanpa toggle gelap/terang; tanpa pemilih bahasa.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, peta, audio, atau 3D; exit notice "You are about to leave arcadeninehouse.example" TIDAK dibangun (artefak fetch, bukan section halaman — lihat spesifikasi §8/§12).
- Perbaikan audit format lama Tole (nav karangan, hero dari copy galeri, animasi bounce/wiggle/shimmer/pulse, "perbaiki" typo "Check our our") SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 1, 3, 7, 8, 9, 11, 12, 13 (media hero, daftar values, nama program creator, daftar aplikasi lengkap, konten About lengkap, footer, urutan section, layout tablet/mobile).
17. Area akun ArcadeNine House ID / Support tidak dimasuki — isi di baliknya tidak teramati dan tidak dibangun; bila diperlukan, observasi dari luar saja dan catat keterbatasannya.

## Batasan yang jujur
- Media hero video/animasi tidak ter-render saat observasi — isi visual hero tidak teramati dan diganti placeholder netral yang ditandai (item 1).
- Isi di balik login/area akun (Accounts / ArcadeNine House ID) dan Support/Help Center tidak dimasuki — isi tidak teramati, tidak dibangun; hanya tautan nav/footer yang direplikasi.
- Data live: tidak ada live data yang teramati; tanggal/angka yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien/SVG, dan mencatatnya sebagai perbedaan (item 2).
- Hex dan nama font adalah perkiraan visual / tidak diterbitkan — bukan nilai dari ArcadeNine House atau stylesheet, dan dicatat sebagai perbedaan (item 10), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 13), bukan ditebak.
