# LAPORAN PERBEDAAN — Replika vs Situs Asli: ClearLedger Craft (clearledgercraft.example)
# URL: https://clearledgercraft.example (live: https://clearledgercraft.example)
# JENIS SITUS: SaaS — Zero Trust Network Access (situs marketing SaaS)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:44 WIB | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 9 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 3 (6 Terverifikasi, 4 BELUM TERAMATI, 8 tidak terverifikasi di observasi).
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan ClearLedger Craft dan TIDAK ADA
# analisis pihak ketiga yang melaporkan hex/font untuk situs ini. Semua hex di build
# CSS adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet ClearLedger Craft.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/14-twingate/ClearLedger Craft/) terhadap dokumen
# spesifikasi Fase 2 (replika-twingate-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + godly-fase-0-batch2-2026-11-22.md, bagian 3), termasuk parse HTML
# dan pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass
# ini — itu sisa pekerjaan yang tercatat di bawah (item 19). Semua perbedaan di bawah
# ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), pricing.html, zero-trust-access.html, docs.html (kerangka)
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada —
  hero "It's time to ditch your VPN" + subhead Fase 0 ("Replace legacy VPNs with modern
  Zero Trust Network Access. Fast, simple, and secure access to private resources — for
  distributed teams and hybrid work."), ketiga benefit pillar dengan copy lengkap,
  "The ClearLedger Craft Zero Trust Platform" dengan ketiga produk × tiga bullet lengkap,
  "Powerful security deployed in minutes",
  "We've helped thousands of companies stay secure and innovate faster", testimonial
  Paul Guthrie yang terpotong ("…maintain a zero trust…"), "4.7/5 (77 reviews)",
  blok Automation dan Integrations lengkap, "News and insights from our blog",
  nav (Products, Solutions, Resources, Pricing, Log in, Try for free, Contact Sales),
  kelima kolom footer dengan semua label (Solutions, Documentation, Resources, Company,
  Support termasuk "Download — macOS, Windows, Linux, iOS, Android"), pricing
  ("Supercharge your security. Start free.", "The free plan includes up to 5 users. For
  more users, add another workspace, or choose the Team plan.", Starter Free, Team
  $6/user/mo, Business $12/user/mo, Enterprise Custom), dan Zero Trust Access
  ("Modern zero trust access for modern work" + paragraf pengantar lengkap).
- Cek negatif lolos: TIDAK ADA satu pun tambahan dari generation prompt Tole di build —
  0× "Get started free", 0× "Free for up to 5 users", 0× strip 3 langkah deploy
  ("choose your identity provider" / "deploy a connector" / "define a policy"),
  0× "Deploys in 15 minutes", 0× "No firewall changes required", 0× "14-day free trial",
  0× paket "Home" / "$15", 0× harga tahunan "$5/user" / "$10/user", 0× subhead Tole
  ("Identity-based access for users, services, and AI agents…"), 0× "ClearLedger Craft: It's time".
- Yang paling merusak kemiripan: banyak isi tidak tercatat di kedua sumber (isi dropdown
  nav, isi visual produk, detail paket pricing, isi lanjutan Zero Trust Access, seluruh
  isi Docs, kartu blog, halaman anak lainnya), sehingga bagian itu hanya penanda; plus
  KONFLIK subhead hero antara catatan Tole dan Fase 0 (build mengikuti Fase 0).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero — subhead | Subhead live (Fase 0) | Subhead Fase 0: "Replace legacy VPNs with modern Zero Trust Network Access. Fast, simple, and secure access to private resources — for distributed teams and hybrid work." | KONFLIK SUMBER: catatan Tole menulis subhead berbeda ("Identity-based access for users, services, and AI agents that deploys in minutes, scales to every resource, and finally lets you retire your VPN."). Observasi ulang live dan tentukan apakah hero berotasi atau salah satu sumber menangkap varian lama | High |
| 2 | Homepage | Hero — visual produk | Screenshot/ilustrasi UI produk (Fase 0) | Penanda stand-in bergaris putus-putus — isi visual tidak dibangun | Observasi ulang homepage dan catat isi visual produk (screenshot admin console? ilustrasi? diagram?) lalu bangun stand-in yang sesuai | High |
| 3 | Homepage, semua halaman | Header — dropdown nav | Menu dropdown Products / Solutions / Resources (kemungkinan ada) | Tautan tanpa dropdown — isi menu tidak dibangun | Observasi ulang nav dan catat isi tiap dropdown + URL-nya, lalu bangun menu dropdown | High |
| 4 | Pricing | Kartu paket | Empat paket dengan detail (fitur, batas user, dst.) | Hanya nama + harga headline (Starter Free, Team $6/user/mo, Business $12/user/mo, Enterprise Custom) + penanda | Observasi ulang /pricing dan salin detail tiap paket verbatim, lalu ganti penanda | High |
| 5 | Zero Trust Access, Docs, Blog, Customers, Changelog, Events, About, Careers, Partners, Terms, Privacy | Halaman anak | Halaman-halaman tersebut ada di situs asli | Zero Trust Access hanya heading + paragraf + penanda; Docs hanya kerangka + penanda; Blog/Customers/Changelog/Events/About/Careers/Partners/Terms/Privacy TIDAK dibangun | Observasi tiap halaman dan salin isinya verbatim, lalu bangun halaman yang masih kerangka/tidak ada | High |
| 6 | Homepage | Hero — CTA | TIDAK ADA tombol CTA di hero yang tercatat (hanya "Try for free" di nav) | TIDAK ADA tombol CTA di hero — SAMA dengan yang tercatat | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole menyuruh menambah tombol "Get started free" + garis "Free for up to 5 users" sebagai "fix" audit. Aturan Moy melarang menambah elemen — replika mengikuti situs yang teramati, bukan rekomendasi audit. Bukan bug; jangan "diperbaiki" dengan menambah tombol | — |
| 7 | Homepage | Deployment | Heading "Powerful security deployed in minutes" + isi pendukung (tidak tercatat) | Hanya heading — isi pendukung tidak dibangun | Observasi ulang section Deployment dan salin isi pendukungnya verbatim; JANGAN tambah strip 3 langkah karangan | Medium |
| 8 | Homepage | Customer proof — logo strip | Strip logo customer live | Enam mark stand-in tanpa nama perusahaan | Observasi ulang dan catat nama perusahaan di logo strip (atau konfirmasi bahwa nama memang tidak tampil sebagai teks); ganti stand-in dengan mark/nama yang teramati | Medium |
| 9 | Homepage | Customer proof — testimonial | Testimonial Paul Guthrie (terpotong seperti ditampilkan) | Kutipan terpotong persis seperti tercatat + atribusi lengkap | Observasi ulang untuk memastikan teks terpotong itu memang keadaan tampilannya (bukan artefak fetch) dan penempatan section-nya; JANGAN lengkapi kutipannya | Medium |
| 10 | Homepage | Customer proof — rating | "Rating: 4.7/5 (77 reviews)" — sumber tidak dinyatakan | "4.7/5 (77 reviews)" tanpa sumber/tautan | Observasi ulang badge rating dan catat sumbernya bila memang ditampilkan di situs (mis. G2); bila tidak ada, biarkan tanpa sumber | Medium |
| 11 | Homepage | Blog | "News and insights from our blog" + kartu artikel teaser | Hanya heading + penanda — kartu artikel tidak dibangun | Observasi ulang dan salin judul/tanggal kartu artikel verbatim, lalu bangun kartunya | Medium |
| 12 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex di CSS adalah PERKIRAAN VISUAL (near-black #0b0b0d, panel #141518, teks #f5f6f7, muted #9aa0a8, aksen #6b7cff); nama font tidak diklaim (Inter sebagai pengganti sistem) | Tidak ada perbaikan tanpa sumber tepercaya — tidak ada hex/font yang dipublikasikan ClearLedger Craft dan tidak ada laporan pihak ketiga untuk situs ini; jangan klaim perkiraan sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 13 | Semua halaman | Footer | Lima kolom tautan + (kemungkinan) baris bawah: copyright, sosial, kontak | Lima kolom tautan lengkap; baris copyright/sosial/kontak TIDAK dibangun | Observasi ulang footer bawah dan catat teks copyright, sosial, dan kontak bila ada; tambahkan bila terverifikasi | Medium |
| 14 | Homepage | Hero — judul halaman | Title tag tidak tercatat; Tole menulis "ClearLedger Craft: It's time to ditch your VPN" | Title tag memakai "ClearLedger Craft — It's time to ditch your VPN" (pendekatan; awalan "ClearLedger Craft:" kemungkinan title tag, bukan headline) | Verifikasi title tag live dan samakan | Low |
| 15 | Semua halaman | Layout | Layout live (lebar container, jarak section, alignment hero) | Container 1120px, hero rata kiri, section padding 88px — pendekatan layout, bukan observasi | Amati layout live (alignment hero, lebar container, jarak section) dan samakan bila berbeda | Low |
| 16 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (media query: nav disembunyikan, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 17 | Semua halaman | Logo | Logo ClearLedger Craft (bentuk persis tidak tercatat) | Teks "ClearLedger Craft" + mark "T" generik (stand-in) | Observasi ulang logo (bentuk, mark, warna) dan ganti stand-in dengan bentuk yang teramati | Low |
| 18 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 19 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: logo ClearLedger Craft, Products, Solutions, Resources, Pricing, Log in, Try for free, Contact Sales.
- Hero: headline verbatim "It's time to ditch your VPN" + subhead Fase 0 verbatim; TANPA tombol CTA (sesuai yang tercatat, bukan rekomendasi audit Tole).
- Benefit pillars: Powerful Control / High Performance / Simple to Manage dengan copy lengkap verbatim.
- Platform: "The ClearLedger Craft Zero Trust Platform" — Zero Trust Network Access / Internet Security / Identity Firewall, masing-masing tiga bullet lengkap verbatim.
- Deployment: heading "Powerful security deployed in minutes".
- Customer proof: heading lengkap, testimonial Paul Guthrie terpotong persis seperti ditampilkan (tidak dilengkapi), rating "4.7/5 (77 reviews)" tanpa sumber karangan.
- Automation: "Automate your journey to Zero Trust" + isi lengkap verbatim.
- Integrations: "Build a best-in-class security stack" + isi lengkap verbatim.
- Blog: heading "News and insights from our blog".
- Pricing: heading "Supercharge your security. Start free.", kalimat pengantar lengkap, Starter Free / Team $6/user/mo / Business $12/user/mo / Enterprise Custom.
- Zero Trust Access: heading "Modern zero trust access for modern work" + paragraf pengantar lengkap.
- Footer: lima kolom (Solutions, Documentation, Resources, Company, Support) dengan semua label, termasuk "Download (macOS, Windows, Linux, iOS, Android)" dan "Your Privacy Choices".
- Tema gelap; tidak ada toggle terang/gelap se-situs; tidak ada video/audio/peta/3D di homepage; tidak ada pengalih bahasa.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, diagram VPN-vs-ZTNA, strip 3 langkah deploy, pricing strip di homepage, atau nama logo customer karangan.
- Perbaikan audit format lama Tole (tambah hero CTA, garis free-tier, diagram, pricing strip, nama logo, sumber rating, animasi scroll/hover/diagram) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.
- /company/about (404) TIDAK dibangun.

## Sisa pekerjaan verifikasi
20. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
21. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 13, 14, 15, 16, 17, 18 (subhead hero, visual produk, dropdown nav, detail paket, isi halaman anak, isi Deployment, logo strip, testimonial, rating, kartu blog, footer bawah, title tag, layout, tablet/mobile, logo, loader).

## Batasan yang jujur
- Isi di balik login: aplikasi ClearLedger Craft di balik login — isi tidak teramati, tidak dibangun; hanya tampilan luar (nav "Log in") yang direplikasi.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai penanda stand-in untuk screenshot produk dan logo customer, dan mencatatnya sebagai perbedaan (item 2, 8, 17).
- Hex dan nama font: TIDAK ADA yang dipublikasikan ClearLedger Craft dan TIDAK ADA laporan pihak ketiga untuk situs ini — hex di build CSS adalah perkiraan visual semata, dan dicatat sebagai perbedaan (item 12), bukan diklaim terverifikasi.
- Harga pihak ketiga (paket Home $15/month, harga tahunan $5/$10, trial 14 hari, setup 15 menit) TIDAK dibangun sebagai fakta — hanya dicatat di spesifikasi §12.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 16), bukan ditebak.
