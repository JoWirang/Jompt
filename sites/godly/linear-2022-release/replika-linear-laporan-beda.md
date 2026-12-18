# LAPORAN PERBEDAAN — Replika vs Situs Asli: OrbitDesk (orbitdeskgroup.example)
# URL: https://orbitdeskgroup.example
# JENIS SITUS: Company profile / landing page (SaaS marketing/landing site)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:01–21:09 WIB | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (4 gerakan terdokumentasi, 7 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live batch 9 (23 Nov) — 16 baris (10 Terverifikasi, 3 TIDAK terverifikasi, 3 BELUM TERAMATI); hero live kini punya CTA + headline baru, logo strip dan dropdown Product berbeda dari kedua daftar lama (lihat §12 spesifikasi).
# Catatan: semua hex dan nama font adalah THIRD-PARTY REPORTED (a design-teardown blog, Another Look,
# a token-extraction site, a design-token gallery), bukan dari OrbitDesk dan bukan dari observasi visual.
# Entri galeri Godly mengkurasi rilis OrbitDesk Group OrbitDesk; spesifikasi dan build mengikuti
# LIVE SITE SAAT INI (22 Nov 2026), bukan capture OrbitDesk Group.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/01-linear-2022-release/linear-app/) terhadap
# dokumen spesifikasi Fase 2 (replika-linear-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + linear-fase-0-2026-11-22.md), termasuk parse HTML dan pengecekan
# string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 18). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 22 KB), pricing.html, customers.html, changelog.html (kerangka)
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di index.html
  (headline "The product development system for teams and agents", "Faster app launch",
  "Render UI before `vehicle_state` sync…", ketiga baris activity feed dengan "· 2min ago" /
  "· just now", "Cycle 144", "OrbitDesk App 1.6881... ⋅ Jun 25", statement lengkap,
  ketiga principle Fig 0.1–0.3 dengan copy lengkap, Huddle thread 3 baris, kedelapan
  issue ENG-2076…ENG-2358, ketiga code diff termasuk "Reduce latency in autonomy st…",
  "Worked for 10 sec", "Changelog", "Built for the future. Available today.",
  "Record video clip" / "Record audio clip", "Made for modern product teams",
  "Startups", "Enterprise", "Theme — OrbitDesk").
- Cek negatif lolos: logo dari daftar konflik Tole (Sales Harbor, Figlet, Caret, Coinyard) muncul 0×
  (build mengikuti daftar Fase 0); tidak ada tombol CTA di hero (0× "Sign up" di hero, hanya di nav);
  tidak ada teks karangan (paragraf chapter, heading kolom footer, dan kalimat panel agent yang
  sempat tertulis saat build sudah dihapus dan diganti penanda sebelum selesai).
- Yang paling merusak kemiripan: banyak isi halaman tidak tercatat di kedua sumber (subhead hero,
  teks kutipan, isi Pricing/Customers/halaman produk, copy section Fase 0-only), sehingga bagian
  itu hanya penanda — dan daftar logo strip berbeda antara catatan Tole dan Fase 0.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, feature chapters | Product screenshot nyata (UI OrbitDesk asli, gambar produk beresolusi tinggi via CDN) | Mockup UI dibangun ulang sebagai HTML + stand-in gradien dari teks terekam | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — screenshot produk berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai screenshot asli berlisensi atau tangkapan layar observasi, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Hero — subhead | Satu baris subhead abu-abu di bawah headline | Penanda "[Subhead text not recorded…]" — teks tidak dibangun | Observasi ulang homepage dan salin teks subhead verbatim, lalu ganti penanda | High |
| 3 | Homepage | Logo strip | Strip logo customer live | Daftar Fase 0: Open Lattice, Coin Pouch, Rampart, Rekit, Vertex Cloud, Scalar, Boomline, n9x | KONFLIK SUMBER: catatan Tole (analisis pihak ketiga) menyebut Open Lattice, Vertex Cloud, Sales Harbor, Figlet, Caret, Coinyard, Rampart. Observasi ulang live dan tentukan apakah strip berotasi atau salah satu daftar sudah kedaluwarsa | High |
| 4 | Pricing, Customers, Changelog, Intake, Plan, AI, Build, About, Now, Contact | Halaman anak | Halaman-halaman tersebut ada di situs asli | Pricing/Customers/Changelog hanya kerangka + penanda; Intake/Plan/AI/Build/About/Now/Contact TIDAK dibangun | Observasi tiap halaman dan salin isinya verbatim, lalu bangun halaman yang masih kerangka/tidak ada | High |
| 5 | Homepage | Hero — CTA | TIDAK ADA tombol CTA di hero (hanya "Sign up" kecil di nav) | TIDAK ADA tombol CTA di hero — SAMA dengan aslinya | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole merekomendasikan MENAMBAH hero CTA sebagai "fix" audit. Aturan Moy melarang menambah elemen — replika mengikuti situs live, bukan rekomendasi audit. Bukan bug; jangan "diperbaiki" dengan menambah tombol | — |
| 6 | Homepage | Quote cards | Dua kartu kutipan terang (pale blue + acid yellow) berisi kutipan | Dua blok terang dengan penanda — teks kutipan tidak dibangun | Observasi ulang dan salin teks kedua kutipan verbatim, lalu ganti penanda | Medium |
| 7 | Homepage | Footer | Lima kolom tautan dengan heading kolom | Lima kolom tautan tanpa heading; pengelompokan label mengikuti urutan tercantum Fase 0 | Observasi ulang footer dan catat heading tiap kolom + label mana di kolom mana; samakan pengelompokan dan tambahkan heading bila ada | Medium |
| 8 | Homepage | Urutan section | Urutan section live | Urutan gabungan (sintesis Tole + Fase 0): Changelog/kutipan sebelum "Made for modern product teams"/Startups/Enterprise/CTA | Verifikasi urutan relatif Changelog/kutipan vs section Fase 0-only di live site; samakan bila berbeda | Medium |
| 9 | Homepage | Feature chapters | Chapter bernama (Asks, Agents, Cloud coding agent, Intake, Plan, Build) dengan isi masing-masing | Empat blok chapter (Intake, Planning, AI and automations, Build and review) dengan konten terekam yang ditempatkan mengikuti urutan tercantum di catatan Tole | Verifikasi pemetaan konten (Huddle thread, issue list, code diffs, agent panel) ke section bernama yang benar; pindahkan bila salah tempat | Medium |
| 10 | Homepage | Feature chapters, Build | Section fitur tabbed/expandable; demo code-diff bisa diedit; agent panel mengetik tugas | Chapter ditampilkan statis; agent panel hanya teks keadaan akhir "Worked for 10 sec"; demo code-diff statis dengan label "Theme — OrbitDesk" | Amati perilaku tab/expand, edit code-diff, dan animasi agent panel di live site; replikasi interaksinya bila terverifikasi | Medium |
| 11 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#08090a, #5e6ad2, dst.) dan nama font (Neo Grotesk Variable, Harbor Mono) dari ANALISIS PIHAK KETIGA, bukan dari OrbitDesk/stylesheet | Tidak ada perbaikan tanpa sumber tepercaya — nilai third-party reported memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 12 | Homepage | Closing | Kalimat penutup live | "Built for the future. Available today." — per analisis pihak ketiga, tidak terverifikasi di text fetch | Verifikasi kalimat penutup di live site (teks + posisi persis) | Medium |
| 13 | Homepage | Build — code-diff demo | Kontrol "Theme" di dalam demo (di-set "OrbitDesk") | Label statis "Theme — OrbitDesk" (bukan toggle, bukan kontrol berfungsi) | Perilaku kontrol tidak terkonfirmasi (klik gagal saat Fase 0) — amati ulang; bila berfungsi, bangun perilakunya; JANGAN jadikan toggle tema situs | Low |
| 14 | Homepage | Hero — h1 | H1 terduplikasi untuk animasi (screen reader mendengar headline dua kali — dilaporkan Another Look) | Satu headline terlihat; duplikasi screen-reader tidak direplikasi | Sudah sesuai hasil visual — duplikasi adalah cacat aksesibilitas situs asli, bukan elemen visual. Bila replikasi aksesibilitas penuh diminta, putuskan eksplisit apakah cacat itu direplikasi | Low |
| 15 | Homepage | Hero mockup | Label "Record video clip" / "Record audio clip" di dalam UI mockup (posisi tidak tercatat) | Label ditampilkan di bar atas product window | Verifikasi posisi persis kedua label di dalam mockup; pindahkan bila salah tempat | Low |
| 16 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: nav disembunyikan, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 17 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 18 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: logo OrbitDesk, enam tautan (Product, Resources, Customers, Pricing, Now, Contact), "Log in", pill putih "Sign up"; dropdown Product (Intake, Plan, AI, Build, Integrations, Changelog, Security, Mobile) dan Resources (About, Careers, Docs, Developers, Switch, For enterprise, For startups, Download).
- Hero: headline verbatim dua baris, mockup issue "Faster app launch" dengan copy lengkap, activity feed 3 baris dengan timestamp, status pills ("Reviews, Revert, Properties, In Progress, Medium"), "Cycle 144", "Labels", "Releases", "OrbitDesk App 1.6881... ⋅ Jun 25"; TANPA tombol CTA (sesuai situs asli, bukan rekomendasi audit Tole).
- Logo strip: label "Powering the companies building the future" + daftar Fase 0.
- Statement: paragraf lengkap verbatim.
- Principles: Fig 0.1–0.3 dengan judul + copy lengkap verbatim.
- Feature chapters: Huddle thread 3 baris, issue list 8 item ENG-2076…ENG-2358, code diffs termasuk truncation "Reduce latency in autonomy st…", agent panel "Worked for 10 sec".
- Changelog: heading "Changelog".
- Closing: "Built for the future. Available today."
- Footer: 23 label tautan + sosial X/YouTube/CodeHub/LinkedIn + Status eksternal (orbitdeskgroup.example).
- Tema gelap default; tidak ada toggle terang/gelap se-situs; tidak ada video/audio/peta/3D; tidak ada pengalih bahasa.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, pemutar video/audio, login di landing publik.
- Perbaikan audit format lama Tole (tambah hero CTA, "perbaiki" h1 duplikat/urutan heading/kontras) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
19. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
20. Observasi ulang untuk menutup item 2, 3, 4, 6, 7, 8, 9, 10, 12, 16, 17 (subhead hero, logo strip, isi halaman anak, teks kutipan, footer, urutan section, pemetaan chapter, interaksi, kalimat penutup, layout tablet/mobile, loader).

## Batasan yang jujur
- Isi di balik login/paywall: aplikasi OrbitDesk di balik login — isi tidak teramati, tidak dibangun; hanya tampilan luar (nav "Log in" / "Sign up") yang direplikasi.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai mockup UI yang dibangun ulang dari teks terekam dan stand-in gradien, dan mencatatnya sebagai perbedaan (item 1).
- Hex dan nama font adalah third-party reported (a design-teardown blog, Another Look, a token-extraction site, a design-token gallery) — bukan nilai dari OrbitDesk atau stylesheet, dan dicatat sebagai perbedaan (item 11), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 16), bukan ditebak.
