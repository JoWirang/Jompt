# LAPORAN PERBEDAAN — Replika vs Situs Asli: Elena Vance Press
# URL: https://elenavancepress.example
# JENIS SITUS: Community / social (juga direktori/marketplace untuk web dev & desainer kreatif)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live 23 Nov 2026 (10 gerakan terverifikasi, 7 belum/tidak terverifikasi — nav fade-in, marquee bawah, grid galeri miring & teks ungu fade-in saat scroll; klaim lama "tidak ada animasi scroll" dibantah; cover video galeri tidak main di browser ini, "Unable to play media." ×3; cover galeri hitam awal adalah loading lambat, bukan kegagalan).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/lapa/12-okay-dev/elenavancepress-co/) terhadap dokumen spesifikasi
# Fase 2 (replika-elenavancepress-co-spesifikasi.md) dan berkas observasi
# (design-prompts/lapa-research-2-2026-11-22.md §2 "Elena Vance Press" + replika-website/
# lapa-fase-0-batch2-2026-11-22.md §2 "Elena Vance Press"), termasuk parse HTML dan
# pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 15). Semua perbedaan di bawah ini adalah
# hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 15 KB), pricing.html (5 KB), directory.html (4 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("YOUR NEXT DEV FRIEND IS ONE POST AWAY.", "10,000+ members", "5,000+ companies",
  "2,000+ jobs", "500+ articles", "Choose the plan that's right for you.",
  "$9/monthly", "$249 one-time", "$18/month", "© 2026 Elena Vance Press®. All rights
  reserved.", "hello@elenavancepress.example", kedua kutipan testimonial Sena dan Jonah,
  keenam pertanyaan FAQ, keempat kartu "WHAT'S NEW?").
- Yang paling merusak kemiripan: isi halaman Directory tidak tercatat sama sekali
  di observasi (listing dibangun sebagai shell berpenanda), jawaban FAQ tidak
  dibuka, kutipan testimonial tab 3–5 tidak tercatat, dan kedua video section
  tidak terverifikasi playback-nya.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Directory | Listing | Direktori live berisi anggota, perusahaan, karya (isi tidak tercatat di observasi) | Halaman hanya berisi judul "Directory", stats terverifikasi, dan penanda "[Directory listing not captured verbatim…]" — tidak ada satu pun listing | Observasi ulang halaman Directory dan salin isi listing (nama, karya, filter, sort, pagination) verbatim, lalu bangun listingnya. Jangan mengarang nama anggota | High |
| 2 | Homepage | FAQ | 6 pertanyaan accordion dengan jawaban (jawaban tidak dibuka saat observasi) | 6 pertanyaan tampil sebagai accordion; tiap jawaban berupa penanda "[Answer not captured…]" | Observasi ulang: buka keenam jawaban FAQ dan salin verbatim, lalu isi panel jawaban | High |
| 3 | Homepage | WHAT PEOPLE SAY | Testimonial tabs (5 tab) dengan 5 kutipan | Tab 1–2 berisi kutipan Sena dan Jonah verbatim; tab 3–5 berisi penanda "[Testimonial not captured verbatim…]" | Observasi ulang: klik tab 3, 4, 5 dan salin kutipan + nama + peran verbatim, lalu isi tabnya | High |
| 4 | Homepage | MAKE IT YOURS / SEE WHAT'S HAPPENING | Video ADA di page data tiap section (playback tidak terverifikasi) | Area video placeholder berlabel, tanpa video | Verifikasi video dari struktur halaman (sumber, durasi, poster); bila video asli bisa dipakai, pasang videonya; bila tidak, ganti placeholder dengan pengganti paling mirip dan catat tetap sebagai perbedaan | High |
| 5 | Homepage | Hero | Gambar latar hero (masih pending saat capture — isi/framing tidak terverifikasi) | Latar lime + grid samar CSS saja, tanpa gambar hero | Observasi ulang hero setelah gambar termuat penuh; catat isi/framing gambar dan tambahkan pengganti paling mirip | Medium |
| 6 | Homepage | FROM THE COMMUNITY | Kartu foto/teks (foto Milo — isi detail foto tidak tercatat) | Placeholder gradien berlabel "[Photo placeholder…]" | Observasi ulang foto kartu dan ganti placeholder dengan pengganti paling mirip | Medium |
| 7 | Homepage | WHAT'S NEW? | 4 kartu (gambar, tanggal, author tiap kartu tidak tercatat) | 4 kartu teks saja, tanpa gambar/tanggal/author | Observasi ulang keempat kartu dan lengkapi gambar/tanggal/author bila teramati | Medium |
| 8 | Semua halaman | Header — nav links | Nav links TIDAK terlihat di hero saat capture (hanya logo pill); posisi/urutan nav di header tidak teramati | Header hanya berisi logo pill (sesuai yang teramati); navigasi antar halaman hanya lewat footer | Observasi ulang header (apakah nav muncul di luar hero / saat scroll); bila nav teramati, tambahkan persis seperti aslinya | Medium |
| 9 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: kartu menumpuk, footer 2 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 10 | Semua halaman | Warna | Hex adalah perkiraan visual dari screenshot; Gallery mencantumkan Green, Purple, Black | Replika memakai lime ~#C9F24B, kuning logo ~#FFD400, hitam — semua perkiraan | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet. Pemakaian ungu (Purple) di situs live perlu dicek ulang | Low |
| 11 | Semua halaman | Tipografi | Typeface menurut Gallery: heavy display sans, geometric sans, mono sans; display heavy teramati | Font sistem (Arial/Helvetica) weight 800 sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 12 | Semua halaman | Footer — tautan sekunder/legal | Fase 0 mencantumkan sekunder (About, FAQs, Brand, Contact, Login, Sign up, Newsletter) dan legal (Terms, Privacy, Cookies, Refunds, Affiliates) — tidak terverifikasi di research file | Footer hanya memakai kolom yang teramati di research file (Navigate / Socials / Contact / Legal: Privacy Policy, Terms of Service) | Observasi ulang footer lengkap dan tambahkan tautan yang terverifikasi; jangan tambah yang belum terverifikasi | Low |
| 13 | Semua halaman | Header — perilaku scroll & hover | Perilaku header saat scroll dan styling hover tautan tidak tercatat | Header statis; tidak ada styling hover khusus | Amati perilaku scroll dan hover di situs asli, lalu samakan | Low |
| 14 | Semua halaman | Layout | Lebar container, padding sisi, jarak antar-section persis tidak tercatat | Pendekatan container 1180 px + padding 24 px (asumsi) | Ukur dari capture situs asli bila tersedia; samakan bila berbeda | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: pill putih membulat berisi logo kuning-hitam "Elena Vance Press®", tanpa nav links yang terlihat — sesuai capture.
- Hero: headline "Elena Vance Press®" + "YOUR NEXT DEV FRIEND IS ONE POST AWAY." + subcopy verbatim + tombol hitam "Join Elena Vance Press →" dan putih "Browse the gallery ↗".
- Stats: "10,000+ members", "5,000+ companies", "2,000+ jobs", "500+ articles" + "View directory →" + "Post a job →".
- "WHAT'S NEW?": keempat kartu dengan teks verbatim lengkap.
- "FROM THE COMMUNITY": kutipan Milo verbatim + "Read more →".
- "MAKE IT YOURS": teks verbatim + tombol "Create your profile →".
- "SEE WHAT'S HAPPENING": teks verbatim + tombol "Browse the gallery →".
- "TALK TO US": teks verbatim + tombol "Get in touch →", tanpa form tambahan.
- "PRICING": "Choose the plan that's right for you." + Free "$0", PRO "$9/monthly", Lifetime "$249 one-time" dengan isi tiap paket verbatim + "Looking for a plan for your team or studio? Business plans start at $18/month." + tombol "Contact us" — harga tidak diubah.
- "WHAT PEOPLE SAY": testimonial tabs (5 tab, bisa diklik — model interaksi dipertahankan sebagai tabs, bukan carousel); kutipan Sena dan Jonah verbatim.
- "FAQ": keenam pertanyaan verbatim sebagai accordion collapsed (bukan tampil semua).
- Footer: 4 kolom (Navigate / Socials / Contact / Legal) + "© 2026 Elena Vance Press®. All rights reserved."
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, pengalih bahasa, toggle gelap/terang, atau tombol "back to top" yang ditambahkan.
- Halaman di balik login/paywall (Login / Sign up, membership PRO/Business): isinya tidak dibangun — hanya tombol/tautan menuju ke sana, sesuai batasan.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 8, 12 (isi Directory, jawaban FAQ, testimonial tab 3–5, video, gambar hero, foto kartu, nav header, footer lengkap).

## Batasan yang jujur
- Isi di balik login/paywall (Login / Sign up, membership PRO dan Business berbayar) tidak bisa direplikasi penuh — hanya tampilan luarnya (tombol/tautan) yang ada di replika.
- Data live (feed anggota, galeri, direktori) hanya bisa jadi snapshot saat observasi 22 Nov 2026, bukan live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai placeholder berlabel/gradien dan mencatatnya sebagai perbedaan (item 5, 6, 7).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 9), bukan ditebak.
- Halaman Social, Gallery, Articles, Jobs tidak tercatat isinya di research file dan tidak dibangun di pass ini — hanya Homepage, Pricing, dan Directory.
