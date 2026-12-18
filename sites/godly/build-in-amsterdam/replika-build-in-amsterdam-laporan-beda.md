# LAPORAN PERBEDAAN — Replika vs Situs Asli: Alba Botanicals Co (albabotanicalsco.example)
# URL: https://albabotanicalsco.example
# JENIS SITUS: Portfolio / company profile (agensi e-commerce, Certified Shopify Plus Partner)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:44 WIB | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 9 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live Fase 2 batch 2 (load wipe, hero slideshow scroll-driven 1 case/step, menu panel bawah, handover ke /cases terverifikasi; Play showreel belum teramati).
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan situs ini atau Godly.
# Semua hex di replika adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Entri galeri Godly tidak bisa dibuka 22 Nov 2026 (fetch timeout; Godly redirect ke
# Recent / recent.design); replika mengikuti LIVE SITE SAAT INI (22 Nov 2026).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/20-build-in-amsterdam/build-in-amsterdam/)
# terhadap dokumen spesifikasi Fase 2 (replika-build-in-amsterdam-spesifikasi.md) dan kedua
# berkas sumber (prompt.md Tole + godly-fase-0-batch2-2026-11-22.md), termasuk parse HTML
# dan pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu
# sisa pekerjaan yang tercatat di bawah (item 17). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 18 KB), cases.html (Work /cases, 17 KB),
  expertise.html (kerangka, 7 KB), about.html (kerangka, 7 KB)
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di
  index.html — hero "WE BUILD BRANDS & DIGITAL FLAGSHIP STORES", subhead "We shape the
  future of commerce by delivering cohesive & captivating omnichannel experiences that
  connect to convert.", kedua kalimat statement ("By combining strategy, design and
  technology, we build digital flagship stores that go beyond logic & redefine
  conversion." / "We believe buying decisions are driven by emotion."), "Play showreel",
  "Our work", ke-34 pasangan judul+deskripsi case (urutan cocok dengan daftar Tole,
  tanpa yang hilang), panel overlay EXPERTISE "10+ YEARS OF BUILDING E-COM SOLUTIONS",
  ABOUT "We build brands & digital flagship stores that are driven by emotion & built
  on logic.", CONTACT "Get in touch" + "hello@albabotanicalsco.example" + "+31 (0)20 223 58 99"
  + "Herengracht 280, 1016 BX Alba Botanicals Co" + "Instagram, Facebook, Twitter, LinkedIn",
  JOIN US "We are always on the lookout for new team members", tombol "Deny".
- Halaman /cases: 34 kartu dengan 4 pertama mengikuti urutan Fase 0 (Dr. Martens,
  Suitsupply, Vitra, Polaroid); judul halaman "Work | Alba Botanicals Co" terkonfirmasi.
- Cek negatif lolos: TIDAK ADA filter chips, services line, featured Suitsupply di homepage,
  section Studio, fakta "140 international awards", ethos "We build. We lead. We care.",
  atau tautan /work di replika — semua rekomendasi/tambahan format lama Tole SENGAJA tidak
  diterapkan (aturan Moy). Tidak ada halaman /work yang dibangun (404 di situs asli).
- Yang paling merusak kemiripan: foto case asli tidak bisa disalin (semua gambar adalah
  stand-in gradien); isi halaman Expertise/About/Contact/Join Us/Knowledge/Legal Notices
  tidak tercatat sehingga Expertise/About hanya kerangka; konflik hero dan menu antar
  sumber belum terselesaikan oleh observasi ulang.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage, /cases | Hero, grid case | Foto fashion/produk asli berhak cipta (34 gambar case + area gambar hero) | Stand-in gradien abu netral berlabel "[image stand-in]" | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: gunakan mockup atau gambar generated dengan komposisi dan pencahayaan serupa
| 2 | Homepage | Hero vs Statement | Hero live (Fase 0): "WE BUILD BRANDS & DIGITAL FLAGSHIP STORES" + subhead; dua kalimat Tole mungkin bagian dari hero atau section lain — posisi TIDAK terverifikasi | Hero mengikuti Fase 0; dua kalimat Tole ditempatkan sebagai section Statement terpisah setelah hero | KONFLIK SUMBER: observasi ulang live dan tentukan di mana sebenarnya kedua kalimat "By combining strategy…" / "We believe buying decisions…" tampil (hero? section di bawah hero?); pindahkan bila salah tempat | High |
| 3 | Semua halaman | Menu overlay | Overlay fullscreen (8 tautan + panel) — perilaku buka/tutup dan animasi persis tidak tercatat | Overlay bisa dibuka/ditutup dengan tombol Menu/Close; animasi sederhana | Amati perilaku buka/tutup overlay live (animasi, tombol tutup, apakah panel selalu tampil); samakan bila berbeda | Medium |
| 4 | Expertise, About | Halaman anak | Halaman Expertise dan About ada di situs asli | Hanya kerangka: teks panel menu + penanda "[…content not recorded…]" | Observasi tiap halaman dan salin isinya verbatim, lalu ganti kerangka | High |
| 5 | Contact, Join Us, Knowledge, Legal Notices, halaman case | Halaman anak | Halaman-halaman tersebut ada di situs asli (label menu terverifikasi; isi case Suitsupply tercatat) | TIDAK dibangun; tautan menu memakai href "#" | Observasi tiap halaman dan salin isinya verbatim, lalu bangun (mulai dari Suitsupply — isinya sudah tercatat di spesifikasi §7.6) | High |
| 6 | Homepage | Hero — "Play showreel" | Tombol video "Play showreel" (video apa yang diputar tidak teramati — tidak terputar saat Fase 0) | Tombol non-fungsional (penanda) | Amati video showreel yang diputar live; bila bisa direplikasi, bangun pemutarnya dengan video pengganti dan catat sebagai perbedaan | Medium |
| 7 | Semua halaman | Banner cookie | Banner persetujuan cookie (teks persis tidak tercatat; persetujuan ditolak/Deny saat Fase 0) | Banner dengan penanda teks + tombol "Deny" yang berfungsi menutup banner | Observasi ulang dan salin teks banner verbatim, lalu ganti penanda | Medium |
| 8 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex perkiraan visual (putih #ffffff, near-black #111111, muted #666666, garis #e5e5e5) dan system sans stack — TIDAK ADA nama font yang diklaim | Tidak ada perbaikan tanpa sumber tepercaya — tidak ada hex/nama font yang dipublikasikan situs ini; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 9 | Homepage | /cases — urutan case | Urutan 4 pertama /cases (Fase 0): Dr. Martens, Suitsupply, Vitra, Polaroid; daftar homepage (Tole): Suitsupply dulu | Homepage mengikuti urutan Tole; /cases mengikuti urutan Fase 0 untuk 4 pertama, sisa 30 mengikuti urutan Tole | KONFLIK SUMBER: observasi ulang live dan tentukan apakah urutan /cases memang berbeda dari homepage, dan apakah /cases menampilkan seluruh 34 case | Medium |
| 10 | Homepage | /cases — judul case | Fase 0 mencatat 4 pertama /cases dalam HURUF KAPITAL ("DR. MARTENS · …") | Judul kartu memakai title case per daftar verbatim Tole ("Dr. Martens") | Verifikasi kapitalisasi judul case di live site (apakah /cases memakai huruf kapital semua sedangkan homepage tidak); samakan bila berbeda | Low |
| 11 | Semua halaman | Footer | TIDAK ADA footer konvensional yang tercatat (kontak hanya di panel menu overlay) | TIDAK ADA footer — SAMA dengan yang tercatat | Bila observasi ulang menemukan footer konvensional, bangun sesuai observasi; bila tidak ada, biarkan seperti ini | Low |
| 12 | Semua halaman | Header | Wordmark + tombol Menu (bentuk logo persis tidak tercatat) | Wordmark teks "Alba Botanicals Co" + tombol "Menu" | Verifikasi bentuk logo (wordmark teks vs mark grafis) dan label tombol menu persis di live site | Low |
| 13 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (grid 1 kolom, panel 1–2 kolom di layar kecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile (ada petunjuk asset "Cases grid mobile"), lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 14 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 15 | Homepage | Kartu case | Kartu case mengarah ke halaman case individual | Kartu memakai href "#" (halaman case belum dibangun pada pass ini) | Bangun halaman case (mulai Suitsupply) dan arahkan kartu ke halaman masing-masing | Medium |
| 16 | Semua halaman | Header saat scroll | Perilaku header saat scroll tidak tercatat | Header sticky sederhana (asumsi) | Amati perilaku header saat scroll live; samakan bila berbeda | Low |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Arsitektur multi-page: homepage + Work (/cases) + Expertise + About; TIDAK ADA /work (404 di situs asli, tidak dibangun).
- Hero: heading dan subhead verbatim mengikuti Fase 0 (observasi browser live).
- Statement: kedua kalimat Tole verbatim (posisi ditandai sebagai belum pasti — item 2).
- Our work: heading "Our work" + ke-34 case dengan judul dan deskripsi verbatim, termasuk "Vitra" yang muncul dua kali dengan deskripsi berbeda (tidak digabung/diperbaiki) dan "Three brands, one shopping experience." dengan titik akhirnya.
- Menu overlay: 8 tautan (Home, Work, Expertise, About, Contact, Join Us, Knowledge, Legal Notices) + panel EXPERTISE / ABOUT / CONTACT (Get in touch, WRITE US, CALL US, VISIT US, FOLLOW US) / JOIN US / LEGAL NOTICES / FOLLOW US dengan teks verbatim.
- Banner cookie dengan tombol "Deny" (persetujuan ditolak saat observasi).
- Tema terang; tidak ada toggle gelap/terang; tidak ada pengalih bahasa; tidak ada video yang terputar, audio, peta, atau 3D.
- Yang TIDAK ADA tetap tidak ada: tidak ada services line, filter chips, featured case di homepage, section Studio/tim, testimoni, form, kolom pencarian, keranjang, checkout, popup, newsletter, footer konvensional karangan, atau halaman /work.
- Perbaikan audit format lama Tole (tambah services line, filter chips, featured Suitsupply, section Studio, single-page) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 9, 10, 12, 13, 14, 16 (posisi statement, perilaku overlay, isi Expertise/About/Contact/Join Us/Knowledge/Legal Notices/halaman case, video showreel, teks cookie banner, urutan/kapitalisasi case, bentuk logo, layout tablet/mobile, loader, perilaku header saat scroll).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada login/paywall yang teramati di situs ini.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien berlabel, dan mencatatnya sebagai perbedaan (item 1).
- Hex adalah perkiraan visual dan nama font tidak diklaim — situs ini tidak mempublikasikan keduanya; dicatat sebagai perbedaan (item 8), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 13), bukan ditebak.
- Fakta perusahaan dari artikel/profil pihak ketiga (pendiri, penghargaan 140+, akuisisi Front Row) TIDAK dibangun ke halaman mana pun — hanya dicatat di spesifikasi §12 — karena bukan teks homepage.
