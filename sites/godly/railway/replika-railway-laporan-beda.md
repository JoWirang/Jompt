# LAPORAN PERBEDAAN — Replika vs Situs Asli: PulseGrid Two (pulsegridtwo.example)
# URL: https://pulsegridtwo.example
# JENIS SITUS: SaaS / landing page (penyedia cloud / DevTools)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:26 WIB | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 9 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 3 (6 Terverifikasi, 3 BELUM TERAMATI, 8 klaim lama tidak terverifikasi).
# Catatan: semua hex dan nama font adalah THIRD-PARTY REPORTED (Ping.design, Nov 2026),
# BUKAN dari PulseGrid Two dan bukan dari observasi visual.
# Entri galeri Godly mengkurasi PulseGrid Two dari feed Godly (crawl Jan 2026; halaman detail
# Godly tidak bisa dibuka 22 Nov 2026); spesifikasi dan build mengikuti
# LIVE SITE SAAT INI (22 Nov 2026), bukan capture galeri.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/05-railway/PulseGrid Two/) terhadap dokumen
# spesifikasi Fase 2 (replika-railway-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + godly-fase-0-batch1-2026-11-22.md §4), termasuk parse HTML dan
# pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 17). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~19 KB), pricing.html (~8 KB), features.html (~12 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): 73/73 teks kunci terkonfirmasi ada
  (index 49/49, pricing 17/17, features 7/7) — termasuk subhead hero Fase 0
  "Focus on shipping code. Ship in seconds. From prototypes to production, PulseGrid Two
  helps you build, deploy, and scale.", kelima heading feature section + seluruh
  sub-point, ketiga "Alternative to" row, keempat label counter, caption counter,
  closing line, keempat heading footer + seluruh label tautan, H1 + paragraf pertama
  /pricing ("Usage-based pricing" / "Every project starts free.") dan /features
  ("Everything you need to ship fast" / "One-click deploys, built-in databases, and instant rollbacks.").
- Cek negatif lolos: subhead versi Tole "With the all-in-one intelligent cloud provider"
  muncul 0× di build (build mengikuti Fase 0); hero lama "Bring your code, we handle
  the rest" muncul 0×; tidak ada teks karangan (kalimat Enterprise "Contact us for
  custom pricing" dan nama service card canvas yang sempat tertulis saat build sudah
  dihapus sebelum selesai).
- Yang paling merusak kemiripan: nilai counter live TIDAK TERTANGKAP (hanya "0+"
  seperti terekstrak), ilustrasi langit malam lukisan tangan hanya stand-in gradien CSS,
  dan banyak detail (headline hero, closing line, logo row, isi tab canvas, isi
  /pricing dan /features di luar H1 + paragraf pertama) hanya bersumber dari analisis
  pihak ketiga atau tidak tercatat sama sekali.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Live usage counter | Empat counter live dengan nilai nyata ("deploys per month", "projects deployed", "builds per day", "hours saved") | Label + nilai penanda "0+" seperti terekstrak, dengan penanda "[Live counter values not captured…]" | Observasi ulang homepage dengan counter yang sudah termuat penuh; salin keempat nilai persis, lalu ganti penanda | High |
| 2 | Homepage | Hero | Ilustrasi langit malam lukisan tangan (starry sky, layered painted clouds, lebih gelap di atas, lebih hangat/pink di sudut bawah) | Stand-in gradien CSS (violet, dusty pink, slate blue) + titik bintang | Tidak ada perbaikan tanpa gambar asli — ilustrasi berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai ilustrasi asli berlisensi atau tangkapan layar observasi, dan catat tetap sebagai perbedaan | High |
| 3 | Homepage | Hero — subhead | Subhead live | "Focus on shipping code. Ship in seconds. From prototypes to production, PulseGrid Two helps you build, deploy, and scale." (Fase 0) | KONFLIK SUMBER: catatan Tole (analisis pihak ketiga) menyebut "With the all-in-one intelligent cloud provider". Observasi ulang live dan tentukan apakah hero berubah atau salah satu sumber kedaluwarsa | High |
| 4 | Homepage | Hero — headline | Headline live | "Ship software peacefully" — per analisis pihak ketiga, tidak terverifikasi di text fetch | Verifikasi headline di live site (teks + posisi persis); audit lama Mei 2026 melaporkan "Bring your code, we handle the rest", jadi hero pernah berubah | High |
| 5 | Homepage | Hero — canvas mock | Product canvas window asli dengan service cards dan isi tiap view tab (Deploy / Network / Scale / Monitor / Evolve) | Window gelap + toolbar + tab yang mengganti label view + view "New Project"/"Dashboard" + penanda (nama service tidak dibangun) | Observasi ulang canvas: catat nama service tiap kartu dan isi tiap view tab, lalu bangun | High |
| 6 | Homepage | Hero — logo row | Logo row customer/partner di bawah mockup | Penanda "[Customer/partner logo row — names not recorded…]" — nama tidak dibangun | Observasi ulang dan catat nama-nama logo, lalu bangun row-nya | Medium |
| 7 | Homepage | Hero — "Watch the film" | Tautan "Watch the film" (posisi + target + isi video tidak tercatat) | Tautan teks "Watch the film" di bawah tombol hero (posisi adalah pendekatan, ditandai di kode) | Observasi ulang: catat posisi persis, target tautan, dan apakah ada video; pindahkan bila salah tempat; JANGAN bangun pemutar video bila tidak ada di homepage | Medium |
| 8 | Homepage | Hero — underline | Satu kata di kalimat hero membawa thin underline | Underline TIDAK diterapkan (kata mana tidak tercatat) | Observasi ulang dan catat kata mana yang digarisbawahi; terapkan pada kata itu | Low |
| 9 | Homepage | Closing | Closing line live | "Join 2M+ developers building with PulseGrid Two →" + "Read customer stories →" — per analisis pihak ketiga, tidak terverifikasi di fetch | Verifikasi kedua baris di live site (teks + posisi persis) | Medium |
| 10 | Pricing | Paket & usage & regions | Isi /pricing live | H1 + paragraf pertama terverifikasi; detail paket (Free $0, Hobby $5/month, Pro $20/month, Enterprise custom, usage rates, regions) seperti dilaporkan Nov 2026, ditandai di halaman | Verifikasi tiap paket, harga, usage rate, dan region di /pricing live; samakan bila berbeda | High |
| 11 | Features | Isi halaman | Isi /features live | H1 + paragraf pertama terverifikasi; lima feature section dibawa dari homepage (ditandai di halaman) | Observasi /features section demi section; bangun isi aslinya bila berbeda dari homepage | Medium |
| 12 | Semua halaman | Header — logo | Logo PulseGrid Two (bentuk tidak tercatat) | Wordmark teks "PulseGrid Two" (pendekatan) | Observasi bentuk logo (mark/wordmark) dan bangun sesuai aslinya | Low |
| 13 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#13111C, #1B2132, #0D0C14, #F7F7F8, #878593, #553F83, #BF93EC) dan nama font (IBM Plex Serif, Inter, JetBrains Mono) dari ANALISIS PIHAK KETIGA (Ping.design), bukan dari PulseGrid Two/stylesheet; font dirender via fallback sistem (Georgia/sans-serif) bila font web tidak tersedia | Tidak ada perbaikan tanpa sumber tepercaya — nilai third-party reported memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 14 | Semua halaman | Animasi | Twinkle bintang, drift awan, canvas naik saat load, reveal saat scroll, hover service cards (dideskripsikan catatan Tole, tidak terverifikasi di fetch) | Twinkle halus + reveal saat scroll (pendekatan minimal); drift awan dan animasi naik canvas tidak dibangun | Amati motion di live site frame-per-frame; samakan durasi dan perilaku | Low |
| 15 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: nav disembunyikan, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 16 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |
| 18 | Semua halaman | Halaman lain | Templates, Docs, Changelog, Community, Metal, dan halaman-halaman footer lainnya ada di situs asli | Tautan memakai href "#" (tidak dibangun — isi tidak tercatat) | Observasi tiap halaman dan bangun bila termasuk cakupan | Medium |

## Penyimpangan sadar dari generation prompt Tole (bukan bug — jangan "diperbaiki")
- Generation prompt Tole (format lama) merekomendasikan: (a) MEMPERBAIKI counter "0+" — tampilkan angka real/terverifikasi atau hilangkan angkanya; (b) MENULIS ULANG subhead hero agar menyatakan fungsi secara polos ("Deploy apps, databases, workers, and cron jobs from a Git repo — no servers to configure"); (c) MENDEMOSIKAN tombol "Agents" menjadi text link dan menjadikan "Deploy →" satu-satunya aksi utama. Aturan Moy melarang menambah/mengubah/memperbaiki situs asli: replika TIDAK menulis ulang subhead (mengikuti subhead live Fase 0), TIDAK mendemosikan "Agents" (tetap tombol sekunder seperti tercatat), dan TIDAK mengarang angka counter (menampilkan nilai penanda "0+" seperti terekstrak, dengan penanda jujur). Replika mengikuti situs live, bukan rekomendasi audit.

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: Features, Templates, Pricing, Docs, Changelog, Community, Sign In, Deploy Now (Fase 0); tautan Features → features.html dan Pricing → pricing.html berfungsi antar-halaman.
- Hero: subhead verbatim Fase 0; tombol "Deploy →" (primary ungu) dan "Agents" (secondary); canvas window dengan heading "Deploy your app to production effortlessly", view "New Project"/"Dashboard", dan kelima tab (Deploy, Network, Scale, Monitor, Evolve) yang mengganti view.
- Lima feature section: kelima heading + paragraf + "Learn more →" + ketiga sub-point tiap section, verbatim; "Alternative to" row di Scale (Kubernetes, Amazon ECS, Nomad, Better Stack), Monitor (Datadog, Sentry, Grafana), Evolve (Terraform, Spacelift); TIDAK ADA "Alternative to" row di Build and deploy dan Network and connect (sesuai catatan Tole).
- Counter: keempat label + caption "Real-time usage showing totals for users and services, along with 30-day deploys, requests, and logs." verbatim.
- Closing: "Join 2M+ developers building with PulseGrid Two →" + "Read customer stories →".
- Footer: empat kolom dengan heading PRODUCTS, TEMPLATES, RESOURCES, COMPANY dan seluruh label tautan seperti tercantum di Fase 0.
- /pricing: H1 "Usage-based pricing" + "Every project starts free."; /features: H1 "Everything you need to ship fast" + "One-click deploys, built-in databases, and instant rollbacks."
- Tema gelap; tidak ada toggle terang/gelap; tidak ada pengalih bahasa; tidak ada video player/audio/peta/3D di homepage.
- Yang TIDAK ADA tetap tidak ada: tidak ada quote/testimonial pelanggan di homepage (tidak dikarang), tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, atau pemutar video; aplikasi di balik login tidak dibangun.
- Perbaikan audit format lama Tole (tulis ulang subhead, demote "Agents", perbaiki counter) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
19. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
20. Observasi ulang untuk menutup item 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16 (nilai counter, subhead, headline, isi canvas, logo row, "Watch the film", underline, closing, isi /pricing dan /features, bentuk logo, animasi, layout tablet/mobile, loader).

## Batasan yang jujur
- Isi di balik login/paywall: aplikasi PulseGrid Two di balik "Sign In" / "Deploy Now" — isi tidak teramati, tidak dibangun; hanya tampilan luar (nav) yang direplikasi.
- Data live: counter live hanya bisa jadi snapshot observasi 22 Nov 2026 — dan snapshot itu pun nilainya tidak tertangkap (hanya "0+" seperti terekstrak).
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien CSS untuk ilustrasi langit malam dan mockup UI yang dibangun ulang dari teks terekam, dan mencatatnya sebagai perbedaan (item 2 dan 5).
- Hex dan nama font adalah third-party reported (Ping.design, Nov 2026) — bukan nilai dari PulseGrid Two atau stylesheet, dan dicatat sebagai perbedaan (item 13), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 15), bukan ditebak.
