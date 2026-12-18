# LAPORAN PERBEDAAN — Replika vs Situs Asli: BeaconStack West (beaconstackwest.example)
# URL halaman section galeri: beaconstackwest.example
# (BUKAN URL layar BeaconStack West — tidak ada URL layar BeaconStack West yang spesifik di galeri)
# URL live site (menurut catatan agen): beaconstackwest.example
# JENIS SITUS: Company profile / landing page (AI / conversational agent builder)
# Tanggal observasi: Fase 1 (agen): 22 Nov 2026 (text fetch) | Fase 0: 22 Nov 2026,
# 21:20–21:22 WIB (browser, halaman section galeri) | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex dan nama font adalah THIRD-PARTY REPORTED (analisis desain
# independen atas beaconstackwest.example), bukan dari BeaconStack West dan bukan dari observasi visual.
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 8 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-agen/galeri/29-beaconstack-west/BeaconStack West/index.html) terhadap
# dokumen spesifikasi Fase 2 (replika-beaconstack-west-spesifikasi.md) dan kedua berkas sumber
# (prompt.md agen + galeri-fase-0-batch3-2026-11-22.md, bagian 9), termasuk parse HTML
# dan pengecekan string verbatim otomatis (rendered text). Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass
# ini — itu sisa pekerjaan yang tercatat di bawah (item 2). Semua perbedaan di bawah
# ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, satu halaman panjang desktop 1440×900, ~16 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di
  index.html — headline "AI agents, built like software.", sub-copy lengkap,
  "Set up BeaconStack West by following beaconstackwest.example",
  "Or talk to sales", ke-12 turn chat demo Maya/Daniel/Priya, "The platform" +
  "Customer support chat and voice agents that deliver operational outcomes.",
  "Explore the platform", "Build — Atlas Ask in plain language…",
  "Why did refunds escalate more this week?",
  "Read 382 transcripts Edited playbook +6 −2 Created a test",
  "Mostly partial refunds. I drafted a playbook change and a test for it.",
  "Run test", heading "How Roamly is reimagining CX with BeaconStack West" + ketiga kutipan
  lengkap dengan atribusi (Evan/Roamly, Andrew Frederson/Sandvale, Rachel Whitmore/
  Allharbor), "Atlas" + "Your BeaconStack West co-captain to build and improve AI agents.",
  "Meet Atlas", copy Atlas lengkap, "Build a returns agent for our store.",
  "On it. Should refunds over $200 need a person to approve?",
  "Yes, anything over $200.",
  "Worked for 12s Done. New playbook created and 8 simulations passing, ready for a first test. Run",
  "Build — Build with Atlas in the app, from your coding agent over MCP, or in the CLI.",
  "Frustration Frustration rising in returns 4.7× this week 42 conversations this week, up from 9 — Dismiss Approve",
  "Autopilot · Triage — Atlas reviews conversations and brings you the fixes to approve.",
  "Routines — Work Atlas runs on a schedule, like a weekly review of last week's conversations.",
  "Mon Tue Wed Thu Fri Sat Sun Review conversations Fill knowledge gaps Wrap Grow the test suite",
  keenam item security & compliance termasuk "99.95% agent uptime and 300,000 messages per minute",
  dan "Build your first agent today."
- Cek negatif lolos: TIDAK ada stats band (0× band angka terpisah); TIDAK ada catatan
  "Free to start; Enterprise for private cloud hosting." (0×); TIDAK ada label
  "demo example" / "resolved outcome" pada kartu frustrasi (0×); TIDAK ada animasi
  mengetik/pulse/fade-in/glow di build; TIDAK ada footer karangan (hanya penanda).
- Yang paling merusak kemiripan: TIDAK ADA satu pun fakta visual yang terverifikasi —
  seluruh isi berasal dari text fetch agen; nav, footer, hero imagery, dan layout
  persis tidak tercatat di sumber mana pun.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Semua section | Layar BeaconStack West live (teks, layout, warna, gambar) | Seluruh isi visual berasal dari text fetch agen (22 Nov 2026) — TIDAK ADA yang terverifikasi secara visual; Fase 0 hanya melihat preview video "Unable to play media." di halaman section galeri | Observasi visual ulang di live site (browser render + screenshot, desktop 1440×900): verifikasi tiap teks, posisi, warna, dan gambar; perbaiki spesifikasi dan build dari hasil itu | Critical |
| 2 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |
| 3 | Homepage | Stats band | TIDAK ADA stats band di situs asli — angka tersebar (99.95% uptime, 300,000 messages/minute, 382 transcripts, 4.7×) | TIDAK ADA stats band — SAMA dengan aslinya | PENYIMPANGAN SADAR dari generation prompt agen (format lama): prompt agen merekomendasikan MENAMBAH stats band sebagai "fix" audit. Aturan agen melarang menambah section — replika mengikuti situs live, bukan rekomendasi audit. Bukan bug; jangan "diperbaiki" dengan menambah band | — |
| 4 | Homepage | Header / nav | Nav live (label tidak tercatat di sumber mana pun) | Nav minimal: wordmark "BeaconStack West" + "Talk to sales" + pill "Get started" (keduanya per daftar komponen pihak ketiga, bukan terverifikasi); logo adalah pendekatan dari nama brand | Observasi ulang header live dan catat label nav, bentuk logo, dan isi announcement bar verbatim; ganti nav replika | High |
| 5 | Homepage | Footer | Footer live (label/tautan tidak tercatat) | Hanya penanda "[Footer — link lists not recorded in either source]" — footer tidak dibangun | Observasi ulang footer dan salin label/tautan/copyright verbatim, lalu bangun | High |
| 6 | Homepage | Hero, Atlas, Platform | Glass panels di atas soft imagery, hero imagery, Atlas interface mockups (per tag galeri "Glass" dan deskripsi pihak ketiga) | Stand-in CSS (kartu putih + hairline border, tanpa gambar); tidak ada foto/gambar asli | Amati imagery live; pakai pengganti paling mirip berlisensi atau tangkapan observasi; catat tetap sebagai perbedaan (gambar berhak cipta tidak bisa disalin mentah) | High |
| 7 | Homepage | Hero — aksi | "Set up BeaconStack West by following beaconstackwest.example" / "Or talk to sales" (verbatim dari catatan agen) | Sama, verbatim; "Set up BeaconStack West" adalah tautan ke /agents/setup | Verifikasi visual di live site: apakah frasa itu dua tautan terpisah, satu tombol + satu tautan, atau teks + tautan; samakan bentuknya | Medium |
| 8 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#397dff, #f55c15, #f5f5f4, #1a1e23, #1f2429, #515a63) dan nama font (SerifDisplay Headline 300, HumanistSans) dari ANALISIS PIHAK KETIGA, bukan dari BeaconStack West/stylesheet; font di replika diganti serif/sans sistem (serif sistem + sans sistem) | Tidak ada perbaikan tanpa sumber tepercaya — nilai third-party reported memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 9 | Homepage | Hero chat demo, Atlas panel | Chat demo dan panel Atlas JS-driven (per catatan agen); perilaku animasi tidak teramati | Semua turn dan panel ditampilkan sebagai HTML statis (keadaan akhir yang bisa dibaca); TIDAK ada animasi mengetik, animasi status, pulse, atau fade-in | Amati perilaku live di browser render (apakah chat mengetik, status beranimasi, dsb.); replikasi interaksinya bila terverifikasi | Medium |
| 10 | Homepage | Build / Routines | Strip rutinitas mingguan (Mon–Sun + 4 tugas) | Hari dan tugas ditampilkan berurutan; pemetaan tugas ke hari TIDAK dibuat (tidak tercatat); tidak ada sorotan hari ini | Observasi ulang strip rutinitas; catat pemetaan tugas-hari bila ada; samakan | Medium |
| 11 | Homepage | Urutan section | Urutan section live | Urutan mengikuti SATU sumber (catatan agen) — tidak ada sumber kedua yang bisa mengonfirmasi urutan relatif | Verifikasi urutan section di live site; samakan bila berbeda | Medium |
| 12 | Homepage | Frustration card | Kartu alert "Frustration rising in returns 4.7× this week…" dengan aksi Dismiss / Approve | Sama, verbatim; tombol statis (perilaku aksi tidak teramati); TIDAK dilabeli contoh demo, TIDAK ada resolved outcome | PENYIMPANGAN SADAR dari generation prompt agen: prompt agen merekomendasikan melabeli kartu sebagai contoh demo + menambah hasil penyelesaian. Aturan agen melarang menambah — replika mengikuti situs. Bukan bug; jangan "diperbaiki" | — |
| 13 | Homepage | Closing CTA | "Build your first agent today." | Sama, verbatim; TIDAK ada catatan harga/plan di bawahnya | PENYIMPANGAN SADAR dari generation prompt agen: prompt agen merekomendasikan menambah "Free to start; Enterprise for private cloud hosting." Aturan agen melarang menambah — tidak dibangun. Bukan bug | — |
| 14 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: kolom ditumpuk di bawah 900px) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 15 | Homepage | Header | Announcement bar biru (dilaporkan pihak ketiga; isinya tidak tercatat) | TIDAK dibangun — isi tidak tercatat, tidak dikarang | Observasi ulang header; bila ada, catat isi verbatim dan bangun | Low |
| 16 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 17 | Homepage | Platform panel | Panel contoh "Why did refunds escalate more this week?" (tanda "+6 −2", "Created a test", "Run test") | Sama, verbatim, sebagai panel statis | Verifikasi visual: layout panel, posisi chip, dan apakah "Run test" tombol atau tautan | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Hero: headline "AI agents, built like software." + sub-copy lengkap + kedua aksi, verbatim dari catatan agen.
- Chat demo: ke-12 turn Maya/Daniel/Priya, verbatim, urutan sama.
- Platform: "The platform", headline, "Explore the platform", blok Build, panel contoh lengkap termasuk "Read 382 transcripts Edited playbook +6 −2 Created a test" dan "Run test".
- Customer proof: heading "How Roamly is reimagining CX with BeaconStack West" + ketiga kutipan lengkap dengan nama, peran, dan perusahaan.
- Atlas: label, headline, "Meet Atlas", copy, dan panel Q&A lengkap termasuk "Worked for 12s Done. New playbook created and 8 simulations passing, ready for a first test. Run".
- Build/Autopilot/Routines: ketiga blok + strip Mon–Sun + empat tugas, verbatim.
- Security & compliance: keenam item, verbatim, termasuk "99.95% agent uptime and 300,000 messages per minute" di tempatnya (bukan di stats band).
- Closing: "Build your first agent today." — tanpa tambahan apa pun.
- Yang TIDAK ADA tetap tidak ada: tidak ada stats band, tidak ada catatan pricing, tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, pemutar video/audio, atau pengalih bahasa.
- Perbaikan audit format lama agen (tambah stats band, tambah catatan "Free to start…", labeli kartu frustrasi sebagai demo + hasil, animasi mengetik/pulse/fade-in/glow) SENGAJA tidak diterapkan — aturan agen: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi visual ulang untuk menutup item 1, 4, 5, 6, 7, 9, 10, 11, 15, 16, 17 (seluruh layar, nav, footer, imagery, perilaku demo, urutan section, announcement bar, loader).

## Batasan yang jujur
- TIDAK TERVERIFIKASI SECARA VISUAL: Fase 0 tidak melihat layar BeaconStack West sama sekali (preview galeri "Unable to play media."); seluruh isi visual replika ini berasal dari text fetch agen, 22 Nov 2026. Replika ini adalah rekonstruksi dari catatan tertulis, bukan dari pengamatan visual — akurasinya tidak bisa dinyatakan sebelum observasi visual ulang.
- Isi di balik login/setup (/agents/setup dan aplikasi BeaconStack West): isi tidak teramati, tidak dibangun; hanya tautan "Set up BeaconStack West" yang direplikasi.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in CSS dan mockup UI yang dibangun ulang dari teks terekam, dan mencatatnya sebagai perbedaan (item 6).
- Hex dan nama font adalah third-party reported — bukan nilai dari BeaconStack West atau stylesheet, dan dicatat sebagai perbedaan (item 8), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 14), bukan ditebak.
- Tag galeri "Stats Section" tidak bisa dikonfirmasi dari fetch agen — tidak ada stats band terpisah yang ter-fetch; angka-angka tersebar di halaman. Kemungkinan tag itu merujuk pada angka-angka tersebar tersebut, bukan pada satu section stats.
