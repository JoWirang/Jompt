# LAPORAN PERBEDAAN — Replika vs Situs Asli: SignalOps Craft (signalopscraft.example)
# URL: https://signalopscraft.example
# JENIS SITUS: Company profile / landing page (landing SaaS — agentic infrastructure / cloud deployment)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:26 WIB | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (4 gerakan terdokumentasi, 7 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live batch 9 (23 Nov 2026) — 9 gerakan terverifikasi, 6 belum teramati; segitiga hero terverifikasi statis (klaim scale/fade lama tidak terkonfirmasi), menu Products + hero meredup terverifikasi, fade-in section fitur saat scroll terverifikasi, logo strip terverifikasi (OrbitX); durasi/easing dan parallax segitiga masih belum teramati.
# Catatan: semua hex dan nama font adalah THIRD-PARTY REPORTED (a style-guide site, a brand-guide blog brand
# guidelines, Nov 2026), bukan dari SignalOps Craft dan bukan dari observasi visual.
# Entri galeri Godly mengkurasi "SignalOps Craft"; spesifikasi dan build mengikuti
# LIVE SITE SAAT INI (22 Nov 2026, "Agentic Infrastructure"), bukan capture era Ship.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/02-SignalOps Craft-ship/SignalOps Craft/) terhadap
# dokumen spesifikasi Fase 2 (replika-SignalOps Craft-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + godly-fase-0-batch1-2026-11-22.md bagian 1. SignalOps Craft), termasuk parse HTML
# dan pengecekan string verbatim otomatis (rendered-text, 70 cek — semua lolos).
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 17).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 19,9 KB), pricing.html (11,2 KB), enterprise.html (9,8 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di index.html
  (H1 "Agentic Infrastructure", tombol "Deploy now" / "Talk to Sales", tiga label tab Fase 0,
  tiga baris pendukung Tole, kalimat perluasan "To ship apps and agents in Sandboxed VMs, with
  durable backends, powered by 400+ models", logo strip 6 nama, ketiga headline pillar + proof
  + 12 item fitur, quote Sonara + atribusi Jonas Limner, deskripsi situs lengkap termasuk "eve",
  keenam heading footer + semua tautan kolom, toggle System / Light / Dark).
  Di pricing.html: H1 + paragraf pertama + Hobby / Pro $20 / 14-day trial / Enterprise Custom.
  Di enterprise.html: H1 + paragraf pertama.
- Cek negatif lolos: varian Tole yang kalah konflik muncul 0× ("Zapline serves over 100 million
  monthly website visits", "Talk to sales"); teks karangan dari rekomendasi audit format lama
  muncul 0× ("Import a repo", "Push to deploy", "Every branch gets a preview URL", "Get a Demo");
  TIDAK ADA subhead hero yang dikarang.
- Yang paling merusak kemiripan: banyak isi tidak tercatat di kedua sumber (isi panel tab hero,
  isi /enterprise, detail plan /pricing, isi dropdown nav, posisi quote), sehingga bagian itu
  hanya penanda/pendekatan — dan tiga konflik sumber (Zapline "requests" vs "website visits",
  tab hero vs baris pendukung, nav kanan) diselesaikan mengikuti Fase 0 tanpa verifikasi live ulang.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, pillar | Product screen nyata (UI Notara, Zapline, Mintwell asli, gambar produk via CDN) | Panel stand-in HTML + penanda, dibangun dari teks terekam | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — screenshot produk berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai screenshot asli berlisensi atau tangkapan layar observasi, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Hero — tab demo | Demo produk bertab live dengan isi tiap panel (For coding agents / For AI apps / For AI teams) | Tab berfungsi mengganti panel; panel "For AI apps" memuat kalimat perluasan yang tercatat; panel "For coding agents" hanya snippet `SignalOps Craft deploy` stand-in; panel "For AI teams" hanya penanda | Observasi ulang hero dan salin isi tiap panel tab verbatim (teks + demo), lalu ganti stand-in/penanda | High |
| 3 | Homepage | Hero — tab vs baris pendukung | KONFLIK SUMBER: Fase 0 menyebut tab "For coding agents / For AI apps / For AI teams"; catatan Tole (analisis pihak ketiga) menyebut baris pendukung kanan "For coding agents / To ship apps and agents / Automated by agents" | Keduanya dibangun: label tab mengikuti Fase 0, ketiga baris Tole sebagai baris pendukung hero | Observasi ulang live dan tentukan apakah tab dan baris pendukung adalah dua elemen berbeda atau satu elemen yang dibaca berbeda oleh dua sumber; hapus duplikasi bila ternyata satu elemen | High |
| 4 | Homepage | Hero — logo strip | Strip logo customer live | Wordmark teks Metaverse Co, DashDrop, OpenMind Labs, OrbitX, The Climate Desk, Pollmarket (per analisis pihak ketiga dalam catatan Tole; tidak terverifikasi di text fetch, tidak disebutkan Fase 0) | Observasi ulang live: verifikasi daftar logo + label pengantar strip (bila ada) + apakah logo berupa gambar atau teks | High |
| 5 | /pricing | Plan | Halaman /pricing lengkap (fitur per plan, tabel perbandingan, FAQ, CTA per plan) | H1 + paragraf pertama (Fase 0) + tiga kartu plan dengan angka yang DILAPORKAN Tole Nov 2026 (Hobby free; Pro $20/month per deploying seat, $20 usage credit, 14-day trial; Enterprise custom) — tidak terverifikasi live; sisanya penanda | Observasi ulang /pricing dan salin seluruh isi verbatim (fitur, tabel, FAQ, CTA), lalu bangun; verifikasi angka plan live | High |
| 6 | /enterprise | Isi halaman | Halaman /enterprise lengkap | H1 + paragraf pertama saja (Fase 0); sisanya penanda | Observasi ulang /enterprise dan salin seluruh isi verbatim, lalu bangun | High |
| 7 | Homepage | Quote Sonara | Quote + atribusi Jonas Limner di posisi live tertentu | Quote + atribusi lengkap, ditempatkan setelah Pillar 3 sebelum closing (pendekatan — posisi tidak tercatat) | Verifikasi posisi persis quote di homepage live; pindahkan bila salah tempat | Medium |
| 8 | Homepage | Header — dropdown | Dropdown Products dan Resources dengan isi live | Dropdown berfungsi, diisi dari kolom footer bernama sama (pendekatan — isi dropdown tidak tercatat) | Observasi ulang menu dropdown dan salin isinya verbatim; samakan | Medium |
| 9 | Homepage | Header — label nav | Label nav live | Products, Resources, Enterprise, Pricing (per analisis pihak ketiga dalam catatan Tole; tidak terverifikasi di DOM fetch, tidak dienumerasi Fase 0); kanan mengikuti Fase 0 (Log in, Sign up, Talk to an Expert) | Verifikasi label nav live (termasuk apakah ada "Get a Demo" seperti disebut analisis pihak ketiga) | Medium |
| 10 | Homepage | Footer — tema | Toggle System / Light / Dark (Fase 0) | Toggle berfungsi; mode gelap membalik palet terang yang tercatat (latar #171717, teks #FAFAFA) — palet gelap TIDAK tercatat, merupakan pendekatan | Amati tema gelap live dan catat paletnya; samakan bila berbeda | Medium |
| 11 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#FAFAFA, #171717, #7c7c7c, #cdcdcd) dan nama font (Field Sans, Field Mono) + ukuran (64/50/39/31/24px, weight 400) dari ANALISIS PIHAK KETIGA (a style-guide site, a brand-guide blog), bukan dari SignalOps Craft/stylesheet; build memakai stack font sistem sebagai fallback | Tidak ada perbaikan tanpa sumber tepercaya — nilai third-party reported memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 12 | Homepage | Closing | Deskripsi situs live | "SignalOps Craft is the agentic infrastructure company. As the team behind Nodeframe, AI SDK and eve, SignalOps Craft is the platform where humans and AI agents build, deploy and run software together. SignalOps Craft is trusted by Metaverse Co, OpenMind Labs, Rampart, and millions of developers worldwide to ship what's next." — kata "eve" disalin verbatim dari catatan Tole (kemungkinan artefak transkripsi dari "Sketchpad") | Verifikasi kata persisnya di live site ("eve" vs "Sketchpad"); bila live menulis "Sketchpad", perbaiki mengikuti live | Medium |
| 13 | Homepage | Hero — animasi demo | Demo kode/terminal animasi (per Fase 0) | Panel terminal statis dengan keadaan akhir yang tercatat; animasi mengetik TIDAK dibangun | Amati animasi demo terminal di live site; replikasi bila terverifikasi | Low |
| 14 | Homepage | Hero — subhead | TIDAK ADA subhead hero terpisah (terkonfirmasi Fase 0) | TIDAK ADA subhead — SAMA dengan aslinya | Bukan bug; jangan tambah subhead | — |
| 15 | Homepage | "How it works" strip | TIDAK ADA strip "how it works" di situs asli | TIDAK ADA strip — SAMA dengan aslinya | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole merekomendasikan MENAMBAH strip tiga langkah ("Import a repo", "Push to deploy", "Every branch gets a preview URL") sebagai "fix" audit. Aturan Moy melarang menambah elemen — replika mengikuti situs live, bukan rekomendasi audit. Bukan bug; jangan "diperbaiki" dengan menambah strip | — |
| 16 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: nav disembunyikan, kolom ditumpuk, H1 39px) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: logo segitiga hitam + "SignalOps Craft", tautan Products (dropdown), Resources (dropdown), Enterprise, Pricing; kanan "Log in", "Sign up", "Talk to an Expert" (mengikuti Fase 0).
- Hero: H1 "Agentic Infrastructure" verbatim; tombol "Deploy now" (hitam penuh) dan "Talk to Sales" (outlined); segitiga hitam besar; tiga baris pendukung Tole; tab demo "For coding agents" / "For AI apps" / "For AI teams" (mengikuti Fase 0); TANPA subhead karangan.
- Logo strip: 6 nama customer (Metaverse Co, DashDrop, OpenMind Labs, OrbitX, The Climate Desk, Pollmarket).
- Pillar 1–3: headline + proof + 4 item fitur verbatim, termasuk "Zapline serves over 100 million monthly requests on SignalOps Craft." (mengikuti Fase 0, bukan "website visits" versi Tole).
- Quote Sonara: teks + atribusi Jonas Limner lengkap verbatim.
- Closing: deskripsi situs lengkap verbatim (termasuk "eve" apa adanya).
- Footer: enam kolom dengan heading Resources, Solutions, Products, Company, Legal, Explore More + seluruh tautan kolom verbatim + tautan "Log in" + toggle System / Light / Dark.
- /pricing: H1 + paragraf pertama verbatim; /enterprise: H1 + paragraf pertama verbatim.
- Tema terang default; tidak ada video/audio/peta/3D; tidak ada pengalih bahasa.
- Yang TIDAK ADA tetap tidak ada: tidak ada subhead hero, tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, pemutar video/audio, strip "how it works", atau login di landing publik.
- Perbaikan audit format lama Tole (tambah strip "how it works") SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 16 (isi panel tab, tab-vs-baris pendukung, logo strip, isi /pricing dan /enterprise, posisi quote, isi dropdown, label nav, palet gelap, kata "eve", animasi demo, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: aplikasi SignalOps Craft di balik login — isi tidak teramati, tidak dibangun; hanya tampilan luar (nav "Log in" / "Sign up", tautan "Log in" footer) yang direplikasi.
- Data live: statistik pelanggan ("millions of agent conversations daily", "over 100 million monthly requests", "over 20,000 companies") dan angka pricing adalah snapshot/laporan observasi 22 Nov 2026, bukan live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai panel stand-in yang dibangun dari teks terekam dan wordmark teks, dan mencatatnya sebagai perbedaan (item 1).
- Hex dan nama font adalah third-party reported (a style-guide site, a brand-guide blog, Nov 2026) — bukan nilai dari SignalOps Craft atau stylesheet, dan dicatat sebagai perbedaan (item 11), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 16), bukan ditebak.
