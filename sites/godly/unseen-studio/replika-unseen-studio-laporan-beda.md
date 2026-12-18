# LAPORAN PERBEDAAN — Replika vs Situs Asli: Axis Collective 18 (axiscollective18.example)
# URL: https://axiscollective18.example
# JENIS SITUS: Portfolio (studio brand, digital & motion)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:44 WIB | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (6 gerakan terdokumentasi, 7 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live batch 9 (23 Nov 2026): intro letter-flip ~26 detik + entry gate mata googly terverifikasi; grid proyek "Our Work" muncul (klaim Fase 0 "tidak ter-render" dibantah); custom cursor terverifikasi; Click & Hold tidak terverifikasi (live: klik "Enter"); hero/nav live berbeda dari Fase 0 (lihat §12 spec).
# Catatan: TIDAK ADA nilai hex atau nama font yang dipublikasikan situs ini atau Godly.
# Semua hex di replika adalah PERKIRAAN VISUAL, ditandai sebagai perkiraan.
# Spesifikasi dan build mengikuti LIVE SITE SAAT INI (22 Nov 2026), bukan capture
# Godly (crawl Jan 2026) dan bukan konten terindeks lama.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/17-unseen-studio/unseen-studio/) terhadap
# dokumen spesifikasi Fase 2 (replika-unseen-studio-spesifikasi.md) dan kedua berkas
# sumber (prompt.md Tole + godly-fase-0-batch2-2026-11-22.md), termasuk parse HTML
# dan pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass
# ini — itu sisa pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah
# ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 9,7 KB), projects.html (5,3 KB), contact.html (5,6 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada —
  hero "We are Axis Collective 18, a brand, digital and motion studio." dan "We are Axis Collective 18, a brand,
  digital and motion studio. Scroll to play our 2025 Showreel.", "( Loading )",
  "Click & Hold", "Axis Collective 18 WORLD ©2026", "Let's Talk", "Toggle Sound", menu
  "01 Index / 02 Projects / 03 Contact / 04 World", sosial Instagram / LinkedIn / X /
  Vimeo, "Projects", "Contact Us – Axis Collective 18® | Axis Collective 18",
  "Send us an email hello@axiscollective18.example", "5th Floor, 2 Quay Row, HB1 0ZZ",
  "3 Linden Square, KM1 0ZZ", "0100 555 0100".
- Cek negatif lolos: TIDAK ADA teks karangan/instruksi format lama Tole di replika —
  0× "hello@axiscollective18.example", 0× "(+44) 0117 922 6892", 0× "35a Colston Avenue",
  0× "90 Paul Street", 0× "Solaro", 0× "TRIO Staging", 0× "HubLane",
  0× "refreshingly unexpected", 0× "world-class creative production agency",
  0× tombol "Skip", 0× services line, 0× toggle tema.
- Yang paling merusak kemiripan: daftar proyek TIDAK ter-render di DOM saat observasi,
  sehingga homepage dan halaman Projects hanya berisi penanda jujur; halaman World dan
  "Our 2025 Wrapped" tidak dibangun (isi tidak tercatat); dan ada konflik Tole-vs-Fase 0
  pada hero, kontak, dan alamat (build mengikuti Fase 0).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage, Projects | Daftar proyek | Daftar proyek ada di situs (proyek terindeks: Solaro, TRIO Staging, HubLane) — tetapi TIDAK ter-render di DOM saat load dan scrolling tidak mengungkapkannya (Fase 0) | Hanya penanda "[Project list did not render in the DOM during observation — no project titles are shown here.]" — TIDAK ADA daftar proyek | Observasi ulang live dengan interaksi (klik/scroll) untuk memastikan bagaimana daftar proyek muncul; salin judul + gambar proyek verbatim, lalu bangun daftarnya | Critical |
| 2 | Homepage | Hero — showreel | "Scroll to play our 2025 Showreel." — showreel (video) disebut di hero | Area stand-in dengan teks tersebut; BUKAN pemutar video yang berfungsi, tanpa thumbnail/aset video | Verifikasi aset showreel (video/thumbnail/tombol play) di live site; bangun pemutar/area sesuai observasi | High |
| 3 | World, "Our 2025 Wrapped" | Halaman anak | /world/ dan "Our 2025 Wrapped" ada di situs asli | TIDAK dibangun; tautan "04 World" di menu memakai href="#" | Observasi tiap halaman dan salin isinya verbatim, lalu bangun | High |
| 4 | Homepage | Hero | KONFLIK SUMBER: Fase 0 (browser live): "We are Axis Collective 18, a brand, digital and motion studio." + "…Scroll to play our 2025 Showreel." Tole (text fetch): "A brand, digital and motion studio creating refreshingly unexpected ideas and striking visuals that help bold brands cut through the noise." | Build mengikuti Fase 0 | Observasi ulang live dan tentukan apakah kalimat Tole ada di elemen lain (meta/halaman lain) atau sudah kedaluwarsa | High |
| 5 | Contact | Kontak & alamat | KONFLIK SUMBER: Fase 0 (browser live): hello@axiscollective18.example, Harbourton 6th Floor 1 Temple Way BS2 0BY, Kingsmere 1 Vincent Square SW1P 2PN, 0100 555 0100. Tole (listing/profil): hello@axiscollective18.example, (+44) 0117 922 6892, Harbourton 35a Colston Avenue BS1 4TT, Kingsmere 90 Paul Street EC2A. | Build mengikuti Fase 0 | Observasi ulang live dan tentukan apakah data Tole sudah kedaluwarsa | High |
| 6 | Homepage | Intro / loader | Intro fullscreen hitam, huruf "Axis Collective 18" berputar, "Let's Talk" (Fase 0); "( Loading ) Click & Hold" dari DOM (Tole) — urutan persis kedua elemen TIDAK terverifikasi | Intro hitam dengan "( Loading )", huruf A X I S beranimasi masuk berputar, "Click & Hold" + hold-bar, "Let's Talk"; masuk dengan tekan-dan-tahan ~900 ms | Observasi ulang intro (reload 2×, dari frame pertama) dan samakan urutan/posisi elemen | Medium |
| 7 | Semua halaman | Header / pemicu menu | Navigasi hanya lewat overlay menu; label dan posisi pemicu menu TIDAK tercatat | Tombol berlabel "Menu" di kanan atas (pendekatan, ditandai di spec §12) | Observasi ulang dan catat label/posisi pemicu menu yang sebenarnya; ganti tombol bila berbeda | Medium |
| 8 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex hanya PERKIRAAN VISUAL (hitam #000000/#0a0a0a, pink pucat #f6e6e6, teks #f5f5f5/#1a1a1a); font = tumpukan sans sistem, tanpa nama font yang diklaim | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 9 | Homepage | "World" experience | Situs dibangun di sekitar "world" virtual yang imersif (a CMS showcase: "calming virtual world"); custom cursor (Godly filter animation/custom-cursor) | Tidak ada "world" experience 3D/interaktif dan tidak ada custom cursor — hanya intro + hero + stand-in showreel | Amati "world" experience dan perilaku kursor di live site; replikasi interaksinya bila terverifikasi | Medium |
| 10 | Semua halaman | Toggle Sound | Kontrol "Toggle Sound" ada; isi audio TIDAK terverifikasi | Tombol hanya mengubah state aria-pressed; TIDAK memutar audio apa pun | Verifikasi apakah ada audio (dan file/ perilakunya) di live site; bangun sesuai observasi | Medium |
| 11 | Projects | Latar halaman | Warna latar halaman Projects TIDAK tercatat | Memakai gelap yang sama dengan homepage sebagai pendekatan (ditandai di spec §12) | Observasi ulang halaman Projects dan samakan latarnya | Low |
| 12 | Homepage | Latar pasca-intro | Latar homepage pasca-intro TIDAK tercatat eksplisit; hitam adalah kelanjutan intro yang teramati | Hitam/near-black #0a0a0a | Verifikasi latar homepage pasca-intro di live site | Low |
| 13 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: padding mengecil, brand ringkas) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 14 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Intro/loader: fullscreen hitam, "( Loading )", huruf "Axis Collective 18" berputar, "Click & Hold", "Let's Talk"; model interaksi ASLI (click & hold) dipertahankan — TANPA tombol "Skip" (situs asli tidak punya).
- Hero: kedua kalimat verbatim Fase 0, tanpa tombol CTA tambahan.
- Overlay menu: "01 Index", "02 Projects", "03 Contact", "04 World" — urutan dan penomoran persis.
- Bottom bar: "Axis Collective 18 WORLD ©2026", "Let's Talk", sosial Instagram, LinkedIn, X, Vimeo — TANPA footer kolom konvensional (sesuai situs asli).
- Contact: judul halaman "Contact Us – Axis Collective 18® | Axis Collective 18", heading "Let's Talk", "Send us an email hello@axiscollective18.example", kedua alamat Fase 0, telepon "0100 555 0100", latar pink pucat.
- Projects: heading "Projects" TANPA paragraf intro (sesuai DOM live).
- Wordmark huruf-dieja "A X I S" + "Axis Collective 18®" dengan nama aksesibel tunggal.
- TIDAK ADA toggle tema manual (tema berputar dengan intro — sesuai observasi).
- Yang TIDAK ADA tetap tidak ada: tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, pengalih bahasa, atau halaman login.
- Penyimpangan SADAR dari generation prompt Tole (format lama): situs Tole adalah satu halaman + tombol Skip + services line + grid proyek (Solaro/TRIO Staging/HubLane) + section Studio + alamat/kontak lama. Aturan Moy melarang menambah/mengubah: replika tetap MULTI-PAGE, tanpa Skip, tanpa services line, tanpa grid proyek, tanpa section Studio, dan mengikuti kontak Fase 0. Bukan bug; jangan "diperbaiki" dengan menambah elemen-elemen itu.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 9, 10, 13 (daftar proyek, showreel, halaman World/"Our 2025 Wrapped", konflik hero dan kontak, urutan intro, pemicu menu, "world" experience, audio, layout tablet/mobile).

## Batasan yang jujur
- Daftar proyek tidak ter-render di DOM saat observasi — replika jujur soal ini dengan penanda, bukan karangan.
- Isi di balik halaman World dan "Our 2025 Wrapped" tidak tercatat — tidak dibangun.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai area stand-in (blok gelap) tanpa gambar proyek, dan mencatatnya sebagai perbedaan (item 1, 2, 9).
- Hex dan nama font: tidak ada yang dipublikasikan — semua hex adalah perkiraan visual dan tidak ada nama font yang diklaim (item 8).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 13), bukan ditebak.
