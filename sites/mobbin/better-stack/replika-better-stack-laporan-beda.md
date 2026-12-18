# LAPORAN PERBEDAAN — Replika vs Situs Asli: OrbitConsole Collective (orbitconsolecollective.example)
# URL layar Mobbin: https://orbitconsolecollective.example
# URL live: https://orbitconsolecollective.example
# JENIS SITUS: Company profile / landing page (SaaS product/home page — observability / uptime monitoring)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:22 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL dari capture Fase 0, bukan nilai stylesheet.
# Tidak ada hex atau nama font yang dipublikasikan OrbitConsole Collective.
# Target replika pada pass ini: SATU layar desktop 1440×900 (capture Mobbin), mengikuti FASE 0.
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 8 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/mobbin/22-better-stack/better-stack/index.html)
# terhadap dokumen spesifikasi Fase 2 (replika-better-stack-spesifikasi.md) dan kedua
# berkas sumber (prompt.md Tole + mobbin-fase-0-batch3-2026-11-22.md), termasuk parse
# HTML dan pengecekan string verbatim otomatis (rendered-text). Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan
# pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 14). Semua perbedaan
# di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: better-stack/index.html (satu layar 1440×900, 8,6 KB, self-contained)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di
  index.html (headline "Peace of mind for your digital operations", sub-copy lengkap,
  eyebrow "UPTIME MONITORING AND INCIDENT MANAGEMENT FOR MODERN TEAMS",
  "Get started for free", "or book a demo", "No credit card required",
  "TRUSTED BY 200,000+ TEAMS", kedelapan nama logo, nav "Docs, Pricing, Status,
  Log in, Get started", panel "Monitoring" dengan ketujuh item, "Response time
  00:00:06.42", "Avg Response 00:00:05.58").
- Cek negatif lolos: TIDAK ADA satu pun konten versi Tole di build ("$56,774", "$687",
  "30x cheaper", "Replaces", "alered", "The AI SRE", "Happy customers",
  "+1 (628) 900-3830", "hello@orbitconsolecollective.example" — semuanya 0×).
- Yang paling merusak kemiripan: (1) KONFLIK SUMBER — catatan Tole menggambarkan
  homepage yang sama sekali berbeda dari capture Fase 0, sehingga tidak dapat
  dipastikan layar mana yang benar-benar tampil di live site saat ini; (2) screenshot
  dashboard produk asli diganti panel HTML stand-in; (3) bagian bawah dashboard
  terpotong di capture, jadi isi di bawah garis potong tidak diketahui.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Layar 1440×900 | Dashboard | Screenshot produk asli OrbitConsole Collective (gambar produk beresolusi tinggi, peta + grafik garis nyata) | Panel dashboard dibangun ulang sebagai HTML + grafik garis SVG stand-in (grid titik + dua garis) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — screenshot produk berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai screenshot asli berlisensi atau tangkapan layar observasi, dan catat tetap sebagai perbedaan | High |
| 2 | Layar 1440×900 | Seluruh layar | Satu dari dua versi halaman yang teramati (lihat item 3) | Build mengikuti FASE 0 (capture Mobbin) | KONFLIK SUMBER: observasi ulang https://orbitconsolecollective.example dan tentukan halaman mana yang tampil saat ini — layar produk Fase 0 ("Peace of mind…", dashboard, "TRUSTED BY 200,000+ TEAMS") atau homepage challenger versi Tole ("The AI SRE observability OrbitConsole Collective", $56,774 vs $687, marquee "Replaces", tweet, footer +1 (628) 900-3830). Bila live site ternyata versi Tole, replika ini salah sasaran dan harus dibangun ulang dari versi itu | Critical |
| 3 | Layar 1440×900 | Dashboard (bawah) | Isi di bawah garis potong capture (kemungkinan kelanjutan dashboard, section lanjutan, footer) | Panel dashboard dibiarkan terpotong di tepi bawah viewport 900px — isi di bawahnya tidak dibangun | Observasi ulang layar dengan scroll penuh / capture lebih tinggi dan salin isi di bawah garis potong verbatim, lalu bangun | High |
| 4 | Layar 1440×900 | Trust strip | Logo merek asli (SVG/wordmark resmi Shopify, Notion, Vercel, Datadog, Zapier, ClickUp, Stripe, monday.com) | Nama merek sebagai teks polos (wordmark teks), tanpa mark/logo resmi | Pakai file logo resmi berlisensi atau tangkapan observasi; sampai saat itu, wordmark teks adalah pengganti yang dicatat | Medium |
| 5 | Layar 1440×900 | Dashboard | Peta + grafik garis dengan isi persis (wilayah peta, label sumbu, rentang waktu, warna garis) | Grafik garis SVG generik (dua garis + grid titik); peta hanya disiratkan grid titik | Observasi ulang screenshot dashboard dan catat isi peta/grafik (wilayah, label, rentang, warna) lalu samakan | Medium |
| 6 | Layar 1440×900 | Header | Gaya tombol "Get started" di nav (oranye / outline / putih) | Tombol outline tipis (pendekatan — gaya tidak tercatat) | Observasi ulang nav dan samakan gaya tombol | Medium |
| 7 | Layar 1440×900 | Hero | Alignment hero persis (rata tengah vs rata kiri) | Rata tengah (pendekatan — alignment tidak dinyatakan verbatim di catatan Fase 0) | Verifikasi alignment dari capture dan samakan bila berbeda | Medium |
| 8 | Layar 1440×900 | Dashboard | Item "Monitoring" yang aktif/terpilih di sidebar (bila ada) | Semua tujuh item tampil tanpa penanda aktif | Observasi ulang sidebar dan tambahkan penanda aktif bila ada | Low |
| 9 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#0A1410, #F97316, dst.) adalah PERKIRAAN VISUAL dari capture; font serif/sans generik (Georgia / system sans) sebagai pengganti — nama font tidak dipublikasikan OrbitConsole Collective | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan visual memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 10 | Layar 1440×900 | Header | Bentuk mark logo "OrbitConsole Collective" (ikon di samping teks) | Logo hanya teks "OrbitConsole Collective" | Observasi ulang mark logo dan bangun ulang sebagai SVG bila bentuknya tercatat | Low |
| 11 | Layar 1440×900 | Header / CTA | URL tujuan tautan (Docs, Pricing, Status, Log in, Get started, "Get started for free", "or book a demo") | Semua tautan href="#" (URL tidak tercatat di sumber) | Catat URL tiap tautan dari observasi dan pasang href yang benar | Low |
| 12 | Semua halaman | Responsif | Layout tablet/mobile live | Replika hanya untuk viewport 1440×900; tidak ada layout tablet/mobile | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; jangan ditebak dari desktop | Medium |
| 13 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 14 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: logo "OrbitConsole Collective", tautan "Docs, Pricing, Status", "Log in", "Get started" (urutan dan teks persis).
- Hero: eyebrow "UPTIME MONITORING AND INCIDENT MANAGEMENT FOR MODERN TEAMS", headline serif "Peace of mind for your digital operations", sub-copy lengkap verbatim, tombol oranye "Get started for free", "or book a demo", "No credit card required".
- Trust strip: label "TRUSTED BY 200,000+ TEAMS" + kedelapan nama (Shopify, Notion, Vercel, Datadog, Zapier, ClickUp, Stripe, monday.com) dalam urutan tercatat; angka "200,000+" tidak diubah.
- Dashboard: judul "Monitoring", ketujuh item (Website Monitoring, API Monitoring, Uptime Monitoring, Heartbeat Monitoring, Incident Management, On-Call & Alerts, Status Pages), "Response time 00:00:06.42", "Avg Response 00:00:05.58" — semua verbatim, angka tidak diubah.
- Potongan bawah dashboard sama seperti capture (panel memanjang melewati tepi bawah viewport).
- Tema gelap; tidak ada toggle terang/gelap; tidak ada video/audio/peta interaktif/3D; tidak ada pengalih bahasa.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, footer, penanda harga, marquee "Replaces", atau kartu tweet di layar ini.
- Perbaikan audit format lama Tole (tambah product strip, tambah free-trial CTA, "perbaiki" tweet ber-typo "alered", render nama "Replaces" sebagai teks) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah. Konten versi Tole seluruhnya TIDAK dibangun karena konflik dengan Fase 0 (item 2).

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 2, 3, 5, 6, 7, 8, 10, 11, 12, 13 (versi halaman mana yang live, isi di bawah garis potong, isi peta/grafik, gaya tombol nav, alignment hero, item aktif sidebar, mark logo, URL tautan, layout tablet/mobile, loader).
17. Bila observasi ulang membuktikan live site adalah versi Tole (homepage challenger harga), replika ini harus dibangun ulang dari spesifikasi versi Tole — keputusan ini menunggu observasi ulang, bukan asumsi.

## Batasan yang jujur
- KONFLIK SUMBER belum terselesaikan: dua sumber (text fetch Tole vs capture Mobbin Fase 0, keduanya 22 Nov 2026) menggambarkan dua halaman OrbitConsole Collective yang sama sekali berbeda. Build mengikuti Fase 0 atas instruksi tugas; kebenaran live site saat ini belum terverifikasi.
- Isi di balik login/paywall: aplikasi OrbitConsole Collective di balik login — isi tidak teramati, tidak dibangun; hanya tampilan luar (nav "Log in" / "Get started") yang direplikasi.
- Data live: angka "Response time 00:00:06.42" / "Avg Response 00:00:05.58" adalah isi screenshot produk (snapshot observasi 22 Nov 2026), bukan data live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai panel dashboard yang dibangun ulang dari teks terekam dan wordmark teks, dan mencatatnya sebagai perbedaan (item 1 dan 4).
- Hex dan nama font adalah perkiraan visual / pengganti generik — bukan nilai dari OrbitConsole Collective atau stylesheet, dan dicatat sebagai perbedaan (item 9), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- File reference.webp di folder handoff Tole adalah mockup hasil generate AI format lama, BUKAN screenshot live — tidak dipakai sebagai sumber pada pass ini.
