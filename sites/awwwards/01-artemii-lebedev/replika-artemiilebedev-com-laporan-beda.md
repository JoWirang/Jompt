# LAPORAN PERBEDAAN — Replika vs Situs Asli: Arjun Mehta East
# URL: https://arjunmehtaeast.example
# JENIS SITUS: Portfolio (art director & designer)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (5 gerakan terdokumentasi, 2 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 14 (10 gerakan terverifikasi, 3 belum teramati, 0 tidak terverifikasi).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/awwwards/01-artemii-lebedev/artemiilebedev-com/)
# terhadap dokumen spesifikasi Fase 2
# (replika-artemiilebedev-com-spesifikasi.md), research file Fase 1
# (~/workspace/design-prompts/awwwards-research-2026-11-22.md §1) dan file Fase 0
# (~/workspace/replika-website/awwwards-fase-0-batch1-2026-11-22.md §01), termasuk
# parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 13). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), work.html, contact.html
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  (teks hasil parse, bukan source mentah): "Arjun Mehta East",
  "ART DIRECTOR & DESIGNER", "WORK / ALTER-EGO / JOURNAL / INFORMATION / ARCHIVE /
  CONTACT", "EXPAND", "7 ONGOING PROJECTS", "COMMISSIONS",
  "hello@arjunmehtaeast.example", "clarity beats volume. MAKE MEANING, NOT NOISE.",
  "Northmere, Valmarin & Port Ellery", "SELECTED WORK", kedelapan baris proyek
  (MULLION AI / SOFTWARE / 2026, TALLYARD / BUSINESS / 2026, A BRIGHTER JUNO /
  HEALTHCARE / 2026, CADENCE BREATHWORK / WELLNESS / 2026, PLOOM PUTTY / MUSIC /
  2025, BASALT STUDIO / TATTOO / 2024, HUNGRY LYNX / FOOD & DRINK / 2025,
  ORO INSTRUMENTS / MUSIC INSTRUMENTS / 2025), "PRESS ESC FOR EFFECTS",
  "Instagram / Behance / X / LinkedIn", "CLICK AND HOLD".
- Tidak ada kebocoran lintas galeri di build: "BIUDPVTKUKF9", "MESSENGER", "ORBIA",
  "NOVA FUTURE CROWD", "DRIBBBLE", "TELEGRAM", "CEST" muncul 0 kali di index.html.
- Yang paling merusak kemiripan: foto asli diganti stand-in SVG/gradien (tidak bisa
  disalin mentah — berhak cipta), isi halaman Work dan Contact tidak terekam
  (marker), dan ada konflik menu/tema/daftar work antara research Fase 1 dan
  Fase 0 yang belum bisa diputuskan tanpa observasi ulang live.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Latar fullscreen | Foto asli: potret moody desainer berjaket denim dan beanie di bawah lampu; latar hover: adegan film-set (siluet kru dan camera dolly) | Kedua foto diganti stand-in SVG (siluet + gradien teal gelap; adegan film-set digambar ulang sederhana) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Work (/work) | Seluruh halaman | Isi halaman Work yang sebenarnya (tidak terekam di observasi) | Hanya marker "[Content not recorded in observation — see specification section 12]" di atas chrome yang sama | Observasi ulang halaman /work dan bangun isinya verbatim; ganti marker dengan isi asli | High |
| 3 | Contact (/contact) | Seluruh halaman | Isi halaman Contact yang sebenarnya (tidak terekam di observasi) | Hanya marker "[Content not recorded in observation — see specification section 12]" di atas chrome yang sama | Observasi ulang halaman /contact dan bangun isinya verbatim; ganti marker dengan isi asli | High |
| 4 | Homepage | Peta situs / menu | KONFLIK: research Fase 1 mencatat kartu nav WORK / ALTER-EGO / JOURNAL / INFORMATION / ARCHIVE / CONTACT; Fase 0 mencatat menu atas Home / Work / Services / Pricing / Q&A / Contact | Replika mengikuti research Fase 1 (kartu nav); halaman Services / Pricing / Q&A tidak dibangun | Observasi ulang live: buka homepage dan catat SEMUA menu yang ada (kartu + menu atas, bila keduanya ada); bangun menu yang benar dan halaman yang kurang | High |
| 5 | Homepage | Tema | KONFLIK: Fase 0 mencatat tema terang (latar putih); research Fase 1 mencatat latar foto/video gelap/moody | Replika mengikuti research Fase 1 (latar gelap) | Observasi ulang live dan putuskan tema yang benar; bila ternyata terang, bangun ulang latar | High |
| 6 | Homepage | Index SELECTED WORK | KONFLIK lintas galeri: research Awwwards mencatat 8 proyek (MULLION AI / SOFTWARE / 2026, dst.); observasi CSSDA mencatat daftar berbeda (MULLION AI / "Product, Interface" / (2025), MESSENGER, ORBIA, ON, NOVA FUTURE CROWD, X5, VELD + 1 baris tanpa nama) | Replika memakai daftar Awwwards | Observasi ulang live: catat daftar index yang tampil di homepage DAN di halaman Work; putuskan daftar mana milik halaman mana; jangan gabung | High |
| 7 | Homepage | Statement tengah-atas | KONFLIK lintas galeri: Awwwards mencatat "clarity beats volume. MAKE MEANING, NOT NOISE." (statis); CSSDA mencatat headline scramble/glitch yang berakhir pada "MAKE MEANING, NOT NOISE." (pembacaan alternatif "feeling over noise") | Replika memakai statement statis Awwwards persis seperti dikutip | Amati headline live beberapa detik: apakah statis atau scramble, dan apakah awalan "clarity beats volume." tampil; samakan perilaku dan teksnya | Medium |
| 8 | Homepage | Hover baris work | Research Awwwards: hover mengganti latar fullscreen. Observasi CSSDA (lintas galeri): baris yang di-hover juga tampil terbalik (latar putih, teks hitam) | Replika hanya mengganti latar; baris tidak dibalik | Verifikasi live apakah baris ikut terbalik saat hover; bila ya, tambahkan inversi baris | Medium |
| 9 | Homepage | Jam live | "Live clock" (format dan label zona tidak terekam di research Awwwards; CSSDA mencatat "CEST 08:59:46") | Jam live zona Etc/GMT-1 TANPA label zona | Verifikasi format/label jam live; bila ada label zona, tambahkan | Medium |
| 10 | Homepage | Kontrol CLICK AND HOLD | "Click-and-hold switches view mode" (bentuk kontrol dan tampilan mode alternatif tidak terekam; CSSDA mencatat tombol tiga titik) | Teks "CLICK AND HOLD" itu sendiri sebagai area tahan; mode alternatif = grid | Verifikasi bentuk kontrol dan tampilan mode alternatif yang sebenarnya; samakan | Medium |
| 11 | Homepage | Kartu nav — EXPAND | Kartu "expandable"; fungsi persis "EXPAND" tidak terekam | EXPAND melipat/membuka daftar menu (pendekatan) | Verifikasi perilaku EXPAND yang sebenarnya; samakan | Medium |
| 12 | Homepage | Nav — halaman belum dibangun | Item nav ALTER-EGO, JOURNAL, INFORMATION, ARCHIVE mengarah ke halaman yang ada di situs asli | Item-item itu tampil sebagai teks tanpa tautan (halaman tidak dibangun pada pass ini) | Bangun keempat halaman (atau verifikasi dulu URL/isinya) lalu jadikan tautan; jangan biarkan sebagai teks mati | Medium |
| 13 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati (Awwwards menyorot "Mobile Scroll Experience" tetapi layoutnya tidak terekam) | Replika punya fallback responsif dasar (media query ≤900px) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 14 | Semua halaman | Tipografi | Monospace/typewriter-style uppercase kecil, regular; tidak ada nama font yang dipublikasikan | Font sistem (Courier New / ui-monospace / Menlo / Consolas) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 15 | Semua halaman | Warna | Hex adalah perkiraan visual dari deskripsi observasi | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 16 | Homepage | Sosial | Href/tautan sosial tidak terekam | Sosial tampil sebagai teks biasa, TANPA tautan | Benar sesuai spesifikasi (href tidak diverifikasi = jangan dibuat). Bila href terverifikasi, tambahkan tautan | Low |
| 17 | Homepage | Email kartu nav | "hello@arjunmehtaeast.example" (href mailto: tidak terverifikasi) | Email tampil sebagai teks biasa, TANPA tautan mailto: | Benar sesuai spesifikasi. Bila href mailto: terverifikasi, tambahkan tautan | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Arsitektur: satu viewport tetap, tanpa scroll, tanpa footer — replika tidak menambah footer/scroll.
- Kartu nav putih kiri-atas: "Arjun Mehta East", "ART DIRECTOR & DESIGNER", menu WORK / ALTER-EGO / JOURNAL / INFORMATION / ARCHIVE / CONTACT, "EXPAND", "7 ONGOING PROJECTS", "COMMISSIONS", "hello@arjunmehtaeast.example" — semua verbatim, berurutan.
- Statement tengah-atas: "clarity beats volume. MAKE MEANING, NOT NOISE." — casing persis seperti dikutip (bagian pertama huruf kecil).
- Lokasi + jam live kanan-atas: "Northmere, Valmarin & Port Ellery" + jam live Etc/GMT-1 yang berdetak tiap detik.
- Index SELECTED WORK tengah: label + kedelapan baris dengan nama, kategori, dan tahun verbatim; semua baris tampil sekaligus (bukan accordion/carousel).
- Hover baris work mengganti latar fullscreen (Channel Surfing) — stand-in adegan film-set tampil saat hover.
- ESC mengganti efek (siklus latar); klik-dan-tahan mengganti mode tampilan; kartu nav bisa di-expand/collapse.
- Bottom bar: "PRESS ESC FOR EFFECTS" + "Instagram / Behance / X / LinkedIn" (kiri), "CLICK AND HOLD" (kanan-bawah).
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, harga di homepage, large display headline, pagination, filter/search, pengalih bahasa, toggle gelap/terang, atau tombol "back to top". Tidak ada teks karangan di halaman Work/Contact — hanya marker.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 (isi Work/Contact, menu ganda, tema, daftar work, headline, hover, jam, kontrol hold, EXPAND, halaman nav lain).
20. Halaman Services / Pricing / Q&A (Fase 0) belum dibangun — isi belum terekam. Harga di Pricing adalah snapshot 22 Nov 2026 bila direplikasi; tidak ada harga yang terekam di sumber Awwwards.

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: jam (Valmarin) adalah live di situs asli; di replika dibangun sebagai jam live juga (zona Etc/GMT-1) — bukan snapshot statis.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 13), bukan ditebak.
- Perbandingan berdampingan live tidak dilakukan pada pass ini (item 18).
