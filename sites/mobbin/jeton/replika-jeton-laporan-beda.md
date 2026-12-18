# LAPORAN PERBEDAAN — Replika vs Situs Asli: Meridian Pay (meridianpay.example)
# URL layar Meridian Pay: TIDAK ADA — tidak ada URL layar Meridian Pay yang spesifik.
# URL halaman section Mobbin (sumber Fase 0): https://meridianpay.example
# URL live yang dicatat Tole: https://meridianpay.example
# JENIS SITUS: Company profile / landing page (fintech / e-wallet & payments — Meridian Pay Bank)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch) | Fase 0: 22 Nov 2026, 21:20–21:22 WIB
# Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex dan nama font adalah THIRD-PARTY REPORTED, bukan dari Meridian Pay
# dan bukan dari observasi visual. TIDAK TERVERIFIKASI SECARA VISUAL: tidak ada satu
# pun elemen layar Meridian Pay yang teramati secara visual di pass ini.
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 7 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/mobbin/28-jeton/Meridian Pay/index.html) terhadap
# dokumen spesifikasi Fase 2 (replika-jeton-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + mobbin-fase-0-batch3-2026-11-22.md, bagian Meridian Pay), termasuk parse
# HTML dan pengecekan string verbatim otomatis (rendered text). Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK
# dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 14).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: Meridian Pay/index.html (satu halaman desktop 1440×900, self-contained, 15 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di index.html
  ("Unify your finances", "Meridian Pay Bank — Your Digital Financial Partner" sebagai title,
  "All currencies", "One App", "Move your money across Europe",
  "Send money anywhere in the EU, effortlessly.", "Add or send in a few taps",
  "Easily add or send money from your account.", "50+ payment methods across Europe",
  "Meridian Pay is seamlessly connected with more than 25 countries, and 50 payment methods.",
  "Fast and safe transactions", "Fast and safe transactions at your fingertips.",
  "Simple, fast & safe", "All your finances, in one app.", "Join 1M+ happy users today.",
  "Meridian Pay Card", "Contactless payments? Sure. Spending limits? Check. Card freezing? Also check.",
  "Exchange", "Convert fiat cash easily.", "8,58", "Hear it from our clients",
  keempat testimonial lengkap dengan atribusi "VK Vamsi K.", "LA Leonie A.",
  "KR Karl R.", "DP Dennis P.", dan label snippet Deposit, Send, Pay, Send, Exchange —
  termasuk "Send" dua kali seperti tercatat).
- Cek negatif lolos: TIDAK ADA proof line di bawah trust strip (0× teks karangan proof);
  TIDAK ADA fees-at-a-glance strip; TIDAK ADA pasangan mata uang / timestamp pada "8,58"
  (angka tampil telanjang seperti teramati); TIDAK ADA label nav/tautan footer/tombol
  download yang dikarang (hanya penanda "[…not recorded…]"); TIDAK ADA tab switching,
  converter live, atau animasi coin yang berfungsi.
- Yang paling merusak kemiripan: TIDAK ADA satu pun elemen layar Meridian Pay yang terverifikasi
  secara visual — seluruh isi replika bersandar pada text fetch Tole; ditambah nav, tombol
  download, dan footer tidak tercatat sama sekali sehingga hanya berupa penanda.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | SEMUA section | Layar Meridian Pay yang sebenarnya (teks, layout, warna, gambar) | Seluruh isi replika berasal dari text fetch Tole — TIDAK ADA satu pun elemen yang terverifikasi secara visual | Observasi ulang live site (https://meridianpay.example) di browser, scroll atas–bawah, screenshot tiap section, lalu bandingkan dan koreksi spesifikasi + build | Critical |
| 2 | Homepage | Header / nav | Navigasi atas dengan label tautan + CTA download | Hanya wordmark "Meridian Pay" + penanda "[Navigation labels & download CTA not recorded…]" | Observasi ulang header live dan salin label nav + label CTA verbatim, lalu bangun | High |
| 3 | Homepage | Hero | App-snippet imagery (Sanity CDN) + 3D coin loops | Cakram oranye CSS (stand-in) + kartu snippet dengan blok pastel kosong | Observasi visual hero; ganti stand-in dengan visual yang sesuai observasi (atau foto berlisensi), catat tetap sebagai perbedaan bila gambar berhak cipta | High |
| 4 | Homepage | Footer | Daftar tautan footer, baris copyright, tombol download | Hanya wordmark + penanda "[Footer link lists… not recorded…]" | Observasi ulang footer live dan salin semua tautan + baris copyright verbatim, lalu bangun | High |
| 5 | Homepage | One app / Hero / Footer | Tombol download / app-store (area download diimplikasikan listing Mobbin Downloads) | Penanda saja — tidak ada tombol yang dibangun | Observasi ulang dan salin label tombol verbatim (App Store / Google Play / lainnya), lalu bangun | High |
| 6 | Homepage | Exchange | Converter exchange dengan angka "8,58" + konteksnya (pasangan mata uang, arah konversi) | Angka "8,58" telanjang + penanda "[Currency pair not captured…]" | Observasi ulang section Exchange live dan catat pasangan mata uang + konteks persis; tampilkan sesuai observasi | High |
| 7 | Homepage | Meridian Pay Card | Visual kartu Meridian Pay (bentuk/warna) | Kartu gelap stand-in (ink #360802 third-party reported) + checklist verbatim | Observasi visual kartu live; samakan bentuk/warna, catat tetap sebagai perbedaan bila memakai stand-in | Medium |
| 8 | Homepage | Testimonials | Kartu testimonial + foto testimonial besar (Sanity CDN w=3400) | Empat kartu teks verbatim + avatar inisial; TIDAK ADA foto | Observasi visual section testimonial; tentukan isi/posisi foto, ganti dengan stand-in yang sesuai bila berhak cipta | Medium |
| 9 | Homepage | Hero / semua section | Capability tabs (Deposit / Send / Pay / Exchange) yang bisa diganti; 3D coin loops berputar; scroll reveal | Kartu snippet STATIS; coin STATIS; tidak ada animasi | Amati perilaku tab, coin loop, dan scroll reveal di live site (rendered browser); replikasi interaksinya hanya bila terverifikasi | Medium |
| 10 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#f73b20, #f84d35, #360802, #ffffff) dan nama font (Sequel Sans) dari ANALISIS PIHAK KETIGA, bukan dari Meridian Pay/stylesheet; font replika Inter (pengganti) | Tidak ada perbaikan tanpa sumber tepercaya — nilai third-party reported memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 11 | Homepage | Urutan section | Urutan section live | Urutan mengikuti urutan tercantum di catatan Tole (satu sumber) | Verifikasi urutan section di live site; samakan bila berbeda | Medium |
| 12 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: kolom ditumpuk, headline mengecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Loader | Tidak disebutkan di catatan Tole | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 14 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Penyimpangan SADAR dari generation prompt Tole (bukan bug — jangan "diperbaiki")
- Generation prompt Tole merekomendasikan MENAMBAH proof line (security/settlement) di bawah
  trust strip sebagai "fix" audit. Aturan Moy melarang menambah elemen — replika TIDAK
  menambahkan proof line. Yang di situs asli (menurut catatan Tole): hanya "Fast and safe
  transactions" + "Fast and safe transactions at your fingertips." + "Simple, fast & safe".
- Generation prompt Tole merekomendasikan converter exchange dengan pasangan mata uang, rate
  berlabel, dan timestamp ("do NOT render a bare number like 8,58"). Aturan Moy: salin apa
  adanya — replika menampilkan "8,58" telanjang persis seperti teramati, tanpa pasangan/timestamp.
- Generation prompt Tole merekomendasikan MENAMBAH fees-at-a-glance strip. Aturan Moy melarang
  menambah section — replika TIDAK menambahkan fees strip (tidak ada fees di homepage menurut
  catatan Tole).
- Generation prompt Tole merekomendasikan tab switching, converter yang meng-update rate,
  testimonial hover drift, dan 3D coin loops berputar. Perilaku-perilaku itu TIDAK TERAMATI
  di rendered browser — replika menampilkannya statis.
- Generation prompt Tole merekomendasikan server-rendered nav, app-store buttons, dan footer
  sebagai "fix" — label-label itu TIDAK TERCATAT, jadi replika menampilkannya sebagai penanda,
  bukan dikarang.

## Yang SUDAH SAMA (tidak ada perbedaan, sejauh catatan Tole)
- Hero: headline "Unify your finances" + label snippet Deposit, Send, Pay, Send, Exchange
  (termasuk "Send" dua kali seperti tercatat).
- Promise strip: "All currencies" / "One App" / "Move your money across Europe" /
  "Send money anywhere in the EU, effortlessly."
- Add/send, Reach, Trust, One app, Meridian Pay Card, Exchange, Testimonials: semua teks verbatim
  lengkap, termasuk keempat testimonial dengan atribusi inisial + nama.
- Angka "8,58" tampil telanjang persis seperti teramati (tanpa pasangan/timestamp yang dikarang).
- Title tag: "Meridian Pay Bank — Your Digital Financial Partner".
- Yang TIDAK ADA tetap tidak ada: tidak ada fees strip, tidak ada proof line, tidak ada form,
  kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, atau
  pemutar video/audio yang dikarang.
- Konteks galeri Fase 0: Meridian Pay terdaftar 3× di section Downloads Mobbin dengan tag
  "Downloads, Finance, 3D, Scroll Effects, Glass" (+ "Stats Section" pada yang ketiga) —
  konsisten dengan catatan Tole.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll
    section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang live site untuk menutup item 1–13 (verifikasi visual seluruh isi; label nav;
    tombol download; footer; konteks "8,58"; visual kartu; foto testimonial; interaksi tab/coin;
    urutan section; layout tablet/mobile; loader).

## Batasan yang jujur
- TIDAK TERVERIFIKASI SECARA VISUAL: tidak ada satu pun elemen layar Meridian Pay yang teramati secara
  visual di pass ini — Fase 0 hanya melihat halaman section Downloads Mobbin (preview Meridian Pay
  tidak ter-render: video "Unable to play media." + placeholder abu). Seluruh isi visual
  bersandar pada text fetch Tole 22 Nov 2026.
- Isi di balik login/paywall (jika ada): tidak teramati, tidak dibangun.
- Data live: angka "8,58" adalah snapshot fetch 22 Nov 2026, bukan live.
- Foto/gambar berhak cipta (imagery Sanity CDN, foto testimonial, 3D coin loops) tidak disalin
  mentah — replika memakai stand-in CSS dan mencatatnya sebagai perbedaan (item 3, 7, 8).
- Hex dan nama font adalah third-party reported — bukan nilai dari Meridian Pay atau stylesheet, dan
  dicatat sebagai perbedaan (item 10), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat
  sebagai perbedaan (item 12), bukan ditebak.
