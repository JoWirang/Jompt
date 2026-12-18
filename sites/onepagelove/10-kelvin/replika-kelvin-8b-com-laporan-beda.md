# LAPORAN PERBEDAAN — Replika vs Situs Asli: BriefcaseOps 30
# URL: https://briefcaseops30.example
# JENIS SITUS: Lain-lain — landing page acara/festival musik (satu halaman)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 16 (8 Terverifikasi, 4 BELUM TERAMATI, 2 klaim lama tidak terverifikasi); lineup live versi ketiga + nama pass berbeda dicatat di §12.
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/onepagelove/10-kelvin/briefcaseops30/index.html)
# terhadap dokumen spesifikasi Fase 2 (replika-briefcaseops30-spesifikasi.md) dan
# berkas observasi (onepagelove-research-2026-11-22.md bagian 10 BriefcaseOps 30;
# onepagelove-fase-0-batch1-2026-11-22.md bagian 10 BriefcaseOps 30), termasuk parse HTML
# dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass
# ini — itu sisa pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di
# bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, satu halaman — itu seluruh situs)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Three nights of music, filmed through thermal cameras and projected back into a former power station.",
  "23–25 JULY 2027", "CENTRALE NOORD", "See you in the heat.", "Candle Light — 1900K",
  "ANNA KOVÁČ", "SOLARIS (DE)", "Night 01 INFRARED", "Night 03 ULTRAVIOLET",
  "Every set is filmed in heat. The room becomes the screen.", "© 2027 BriefcaseOps 30 Festival Foundation",
  "One email a month. No noise.", "Example Quay 14, Rotterdam", "Turbine Hall, built 1931").
- Yang paling merusak kemiripan: KONFLIK research-vs-Fase-0 yang belum terselesaikan
  (lineup, harga, dan struktur Archive sama sekali berbeda antar kedua catatan — lihat
  item 1), dan isi yang tidak terekam verbatim di catatan (FAQ, kutipan, timestamp
  archive, daftar "Also in the hall") sehingga di replika ditandai placeholder, bukan
  teks asli. Foto thermal asli diganti stand-in gradien CSS.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Lineup, Nights, Passes, Archive | KONFLIK CATATAN: research mencatat lineup ANNA KOVÁČ / SOLARIS (DE) / IKARUS / NOVA REI / MONO TWIN / FIELD TRIP, timetable Night 01 INFRARED / Night 02 VISIBLE / Night 03 ULTRAVIOLET, dan harga Candle Light €54 / Tungsten €68 / Daylight €149; Fase 0 mencatat lineup Thermal Static / Mara Voss / Glasshouse Choir / Sable & the Low Suns / Fever Choir / Analog Bloom, Night One/Two/Three tanpa timetable, dan pass €129 / €49 / VIP €249 dengan satu tier sold out + "Notify me" | Replika mengikuti research (Fase 1) sebagai otoritatif; versi Fase 0 tidak dipakai sama sekali | Observasi ulang live situs asli dan tentukan versi mana yang benar (atau apakah situs berubah antar pass); bila versi Fase 0 yang benar, ganti lineup, timetable, dan harga di spesifikasi + build | Critical |
| 2 | Homepage | Hero, Lineup, dark section, Archive | Foto asli: potret thermal tengah (latar kuning, wajah biru/hijau), foto tangan raksasa, tujuh foto crowd thermal, foto kartu artis | Semua foto diganti stand-in gradien thermal CSS (bukan foto) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto thermal pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 3 | Homepage | FAQ | FAQ accordion dengan 6 pertanyaan + jawaban (teks asli) | 6 item accordion dengan placeholder "[Question N — not captured verbatim; see §12]" dan "[Answer not captured verbatim]" | Observasi ulang FAQ dan salin keenam pertanyaan + jawaban verbatim, lalu ganti placeholder | High |
| 4 | Homepage | Quotes | Tiga kutipan dengan teks + pengutip | Tiga blockquote placeholder "[Quote N — text not captured verbatim…]" | Observasi ulang dan salin ketiga kutipan + pengutip verbatim, lalu ganti placeholder | High |
| 5 | Homepage | Archive | Tujuh foto crowd thermal dengan timestamp (teks timestamp asli) | Tujuh stand-in gradien dengan label "[timestamp not captured]" | Observasi ulang dan catat ketujuh timestamp verbatim, lalu isi label | High |
| 6 | Homepage | Line-up | Daftar "Also in the hall" dengan nama-nama tambahan | Satu baris placeholder "[Also in the hall — names not captured verbatim…]" | Observasi ulang dan salin isi daftar verbatim | Medium |
| 7 | Homepage | Passes | Opsi gratis "Daylight" juga tercantum (label harga persis tidak tercatat) | Kartu keempat "Daylight — Free option" dengan "[price label not captured verbatim]" | Observasi ulang: catat label persis opsi gratis ("€0" / "Free" / kata lain) | Medium |
| 8 | Homepage | Footer | Tautan "Privacy", "Terms", "Instagram", "X", "YouTube" (URL tujuan tidak tercatat; Fase 0 menyatakan "Tidak ada tautan footer yang terlihat") | Tautan memakai href="#" (placeholder) | Observasi ulang footer: verifikasi apakah tautan itu ada dan catat URL tujuannya | Medium |
| 9 | Homepage | Header, Hero | Href/anchor persis nav (Lineup/Nights/Archive/Visit/PASSES) dan tombol "GET PASSES" tidak tercatat; perilaku header saat scroll tidak tercatat | Nav memakai anchor #lineup / #nights / #archive / #visit / #passes; "GET PASSES" menaut ke #passes; header sticky | Verifikasi anchor dan perilaku header di situs asli; samakan bila berbeda | Medium |
| 10 | Homepage | Seluruh halaman | Scroll effects GSAP: section, huruf gradien raksasa, gambar thermal reveal/transform saat scroll (arah/jarak/durasi tidak tercatat) | Reveal berbasis IntersectionObserver (fade + translateY 28px) — perilaku generik, bukan GSAP asli | Amati efek scroll persis tiap elemen di situs asli (arah, jarak, durasi) dan samakan | Medium |
| 11 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 12 | Homepage | Tipografi | a high-contrast display serif (serif display) + a wide grotesque sans (body/label); berat font tidak tercatat | Font sistem (Georgia serif + system sans) sebagai pendekatan — nama font a high-contrast display serif/a wide grotesque sans tidak dimuat sebagai webfont agar file self-contained | Bila font berlisensi bebas tersedia, muat a high-contrast display serif + a wide grotesque sans; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 13 | Homepage | Warna | Hex adalah perkiraan visual dari catatan; research menegaskan tidak ada hex yang terlihat di situs | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: "BriefcaseOps 30 / SOUND IN HEAT · 2027" kiri; nav "Lineup", "Nights", "Archive", "Visit", pill hitam "PASSES" kanan.
- Hero: panel info "Three nights of music, filmed through thermal cameras and projected back into a former power station." + tombol hitam "GET PASSES" + tautan "See the lineup"; huruf raksasa "BriefcaseOps 30" gradien biru → cyan → hijau → kuning → oranye → magenta/pink; potret thermal dengan label hitam "LIVE IN HEAT"; tiket hitam "23–25 JULY 2027 · THREE NIGHTS / CENTRALE NOORD · ROTTERDAM".
- Metrik: "3 nights / 41 acts / 6 cameras / 40m wall".
- Line-up: enam kartu artis ANNA KOVÁČ, SOLARIS (DE), IKARUS, NOVA REI, MONO TWIN, FIELD TRIP.
- Section gelap: "Every set is filmed in heat. The room becomes the screen." + foto tangan raksasa (stand-in).
- Nights: "Night 01 INFRARED" (Thu 23 July, ANNA KOVÁČ 19:40, IKARUS 21:30, SOLARIS (DE) 23:20), "Night 02 VISIBLE" (Fri 24 July, NOVA REI 19:40, FIELD TRIP 21:10, MONO TWIN 22:50), "Night 03 ULTRAVIOLET" (Sat 25 July, MONO TWIN 19:15, NOVA REI 20:50, IKARUS 22:10, SOLARIS (DE) 23:45).
- Archive: tujuh foto crowd thermal (stand-in).
- Passes: "Candle Light — 1900K — Friday €54", "Tungsten — 3200K — Saturday €68", "Daylight — 5600K — Weekend €149".
- FAQ: accordion 6 pertanyaan (model interaksi accordion dipertahankan; isi placeholder, lihat item 3).
- Visit: "Turbine Hall, built 1931", "CENTRALE NOORD", "Example Quay 14, Rotterdam", "Tram" / "Night bus" / "Bike" / "Car".
- Newsletter: "Join the list", field email + tombol "JOIN", "One email a month. No noise."; input berfungsi.
- Footer: "See you in the heat.", "© 2027 BriefcaseOps 30 Festival Foundation", "Privacy", "Terms", "Instagram", "X", "YouTube", "Back to top".
- Yang TIDAK ADA tetap tidak ada: tidak ada loader, marquee, parallax, custom cursor, popup, banner cookie, login, keranjang, video player, pengalih bahasa, atau toggle gelap/terang.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1 (konflik research-vs-Fase-0 — penentu utama), 3, 4, 5, 6, 7, 8, 9, 10, 11 (FAQ, kutipan, timestamp archive, "Also in the hall", label gratis, tautan footer, anchor, efek scroll, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada yang tercatat — harga/tanggal adalah snapshot 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien thermal CSS dan mencatatnya sebagai perbedaan (item 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
- Isi yang tidak terekam verbatim di catatan (FAQ, kutipan, timestamp, "Also in the hall", label gratis) ditandai placeholder eksplisit di replika, bukan dikarang.
