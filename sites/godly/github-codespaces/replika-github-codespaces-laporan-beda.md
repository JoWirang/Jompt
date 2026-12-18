# LAPORAN PERBEDAAN — Replika vs Situs Asli: BriefcaseOps Prime (briefcaseopsprime.example)
# URL: https://briefcaseopsprime.example
# JENIS SITUS: SaaS / landing page (halaman produk platform developer — bagian dari briefcaseopsprime.example)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:26 WIB | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 6 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari inspeksi animasi batch 12 — accordion fitur + FAQ terverifikasi (satu-terbuka-sekaligus), hero praktis statis (0,3%), kedipan kursor hijau / fade mock / reveal value-prop tidak terverifikasi, dropdown Products belum teramati.
# Catatan: TIDAK ADA hex yang dipublikasikan untuk halaman ini — semua hex di replika
# adalah PERKIRAAN VISUAL. Nama font "Mona Sans" adalah THIRD-PARTY REPORTED
# (analisis pihak ketiga atas live page, Nov 2026), bukan dari GitHub.
# Live fetch Tole 22 Nov 2026 hanya mengembalikan section FAQ — hero, feature section,
# pricing dan footer di replika berasal dari mirror + analisis pihak ketiga dan ditandai
# sebagai demikian di spesifikasi.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/04-github-codespaces/github-codespaces/)
# terhadap dokumen spesifikasi Fase 2 (replika-github-codespaces-spesifikasi.md) dan
# kedua berkas sumber (prompt.md Tole + godly-fase-0-batch1-2026-11-22.md §3),
# termasuk parse HTML dan pengecekan string verbatim otomatis (rendered-text).
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 17).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 20 KB), pricing.html (9,6 KB), copilot.html (6,4 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): 0 gagal dari 55 string kunci —
  subhead hero Fase 0, lead line mirror, CTA "Get started for free", kelima value-prop
  lengkap, kedua quote (termasuk atribusi Clint Chester), kedua kalimat security note,
  ketujuh Q&A FAQ lengkap termasuk typo asli "run on a various" dan kalimat patah
  "In beta, can you also use your JetBrains IDE or JupyterLab.", seluruh label nav
  dan footer, H1 + paragraf pertama /pricing dan /features/copilot, serta semua angka
  harga third-party reported di pricing.html.
- Cek negatif lolos: "LinkedIn Learning" dan "Feb. 2023" muncul 0× di index.html
  (item FAQ itu tidak dibangun karena teks verbatimnya tidak tercatat); tidak ada
  free-quota strip / pricing note tambahan di homepage (penyimpangan sadar dari
  generation prompt Tole — lihat item 12); tidak ada teks karangan di luar penanda.
- Yang paling merusak kemiripan: teks headline dan eyebrow hero TIDAK tercatat di
  kedua sumber (hanya penanda di replika), dan sebagian besar isi homepage di atas
  FAQ berasal dari mirror/analisis pihak ketiga, bukan dari live fetch — sehingga
  urutan section dan peran teks hero (lead vs subhead) belum terverifikasi live.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero — headline | Headline besar putih centred (teks verbatim tidak tercatat) | Penanda "[Hero headline — not recorded in the live fetch; not published verbatim in the mirror/analysis]" | Observasi ulang homepage di browser dan salin teks headline verbatim, lalu ganti penanda | Critical |
| 2 | Homepage | Hero — eyebrow | Eyebrow monospace + green block cursor (teks eyebrow tidak tercatat) | Penanda "[eyebrow text not recorded in the live fetch or mirror/analysis]" + block cursor berkedip | Observasi ulang dan salin teks eyebrow verbatim, lalu ganti penanda | High |
| 3 | Homepage | Hero — lead vs subhead | Satu atau dua baris teks hero di bawah headline | DUA baris ditampilkan: lead line mirror ("BriefcaseOps Prime gets you up and coding faster…") + subhead Fase 0 ("The full developer experience, without the local setup…") | KONFLIK SUMBER: verifikasi live apakah keduanya elemen berbeda atau elemen yang sama yang dideskripsikan berbeda; hapus/satukan bila ternyata satu elemen | High |
| 4 | Homepage | Pita dotted + product mock | Dark editor-and-preview mock nyata (VS Code di browser: repository, terminal, preview) dengan isi file/kode sungguhan | Mock struktural HTML + bilah abstrak (tanpa teks kode — isi file/kode/terminal tidak tercatat) | Observasi ulang mock dan catat isi file/kode/terminal yang terlihat; ganti bilah abstrak dengan mockup dari teks terekam. Screenshot editor berhak cipta tidak bisa disalin mentah — tetap catat sebagai perbedaan bila memakai stand-in | High |
| 5 | Homepage | Value props, quote 2, security | Baris value-prop, quote kedua, security note live | Teks mirror/analisis (TIDAK terverifikasi di live fetch — live fetch hanya mengembalikan FAQ) | Verifikasi tiap kalimat di live site (teks + urutan + posisi quote); perbaiki bila berbeda | High |
| 6 | Homepage | Urutan section | Urutan section live | Urutan dari generation prompt Tole (mirror/analisis): hero → band → value props → quote → security → FAQ → footer | Verifikasi urutan relatif value-prop/quote/security/FAQ di live site; samakan bila berbeda | Medium |
| 7 | /pricing | Halaman anak | Halaman /pricing lengkap (kolom plan, nama plan, CTA, FAQ pricing) | H1 + paragraf pertama terverifikasi + tabel fakta harga third-party reported; sisanya penanda "[Other pricing page content not recorded]" | Observasi /pricing dan salin isi lengkap verbatim, lalu bangun halaman penuh | High |
| 8 | /features/copilot | Halaman anak | Halaman /features/copilot lengkap | H1 + paragraf pertama terverifikasi; sisanya penanda "[Other Copilot page content not recorded]" | Observasi /features/copilot dan salin isi lengkap verbatim, lalu bangun halaman penuh | High |
| 9 | Homepage | FAQ — LinkedIn Learning | Satu item FAQ "How do I access BriefcaseOps Prime with LinkedIn Learning?" ada menurut audit Tole (jawaban menyebut gratis "through Feb. 2023") | TIDAK dibangun — teks verbatim pertanyaan/jawaban tidak tercatat di kedua sumber | Observasi ulang FAQ dan salin Q&A LinkedIn Learning verbatim (termasuk tanggalnya apa adanya), lalu tambahkan sebagai item FAQ | Medium |
| 10 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#0d1117, #2da44f, dst.) adalah PERKIRAAN VISUAL — tidak ada hex yang dipublikasikan untuk halaman ini; "Mona Sans" adalah third-party reported | Tidak ada perbaikan tanpa sumber tepercaya — perkiraan visual memang batasnya; jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 11 | Semua halaman | Header | Header GitHub standar (logo mark + nav; isi dropdown bila ada) | Wordmark teks "GitHub" + lingkaran "G" (stand-in — mark octocat tidak direproduksi) + nav datar tanpa dropdown (isi dropdown tidak tercatat) | Observasi header: isi dropdown Platform/Solutions/Resources bila ada; ganti stand-in logo dengan mark yang benar bila tersedia berlisensi | Medium |
| 12 | Homepage | Free-quota strip & pricing note | TIDAK ADA strip/note terpisah di homepage yang teramati (kuota ada di jawaban FAQ Q3/Q4; harga ada di /pricing) | TIDAK ADA strip/note — SAMA dengan yang teramati | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole merekomendasikan MENAMBAH free-quota strip dan pricing note sebagai "fix" audit. Aturan Moy melarang menambah elemen — replika mengikuti situs yang teramati, bukan rekomendasi audit. Bukan bug; jangan "diperbaiki" dengan menambah strip | — |
| 13 | Homepage | FAQ — perilaku accordion | FAQ accordion (pertanyaan tebal, jawaban teks biasa) | Accordion JS: klik buka/tutup, banyak item bisa terbuka sekaligus | Perilaku buka/tutup persis (satu terbuka sekaligus vs banyak) TIDAK tercatat — amati live; samakan bila hanya satu yang boleh terbuka | Low |
| 14 | Semua halaman | Footer | Empat kolom + pemilih bahasa "English" (+ baris bawah/copyright bila ada) | Empat kolom lengkap + pemilih "English"; TANPA baris copyright (tidak tercatat) | Observasi ulang footer: catat baris copyright/bawah bila ada, tambahkan; catat ikon sosial bila ada | Low |
| 15 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (media query: nav disembunyikan, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 16 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: logo GitHub, enam tautan (Platform, Solutions, Resources, Open Source, Enterprise, Pricing), "Sign in", tombol "Sign up"; Pricing → pricing.html.
- Hero: subhead verbatim Fase 0, lead line mirror, tombol hijau "Get started for free"; hero gelap, body terang; tanpa toggle gelap/terang.
- Pita dotted pastel + dark editor mock (stand-in struktural — lihat item 4).
- Value props: kelima baris lengkap verbatim (mirror).
- Quote: Clint Chester lengkap + atribusi "Clint Chester, Developer Lead, Synergy" (terverifikasi Fase 0); quote kedua lengkap verbatim (mirror).
- Security note: kedua kalimat lengkap verbatim (mirror).
- FAQ: ketujuh Q&A lengkap verbatim dari live fetch, termasuk typo asli "run on a various" dan kalimat patah "In beta, can you also use your JetBrains IDE or JupyterLab." — TIDAK "diperbaiki".
- Footer: empat kolom (PRODUCTS 11 tautan, DEVELOPERS 9, SUPPORT 6, COMPANY 6) + pemilih bahasa "English".
- /pricing: H1 "Simple pricing for flexible teams" + "Only pay for what you use."; fakta harga third-party reported lengkap (120 core-hours/60 jam/15 GB gratis; Pro 180 core-hours + 20 GB; $0.18–$2.88/jam; $0.07/GB-bulan; 2–32 core).
- /features/copilot: H1 "Meet the world's most widely adopted AI coding agent." + paragraf pertama lengkap.
- Yang TIDAK ADA tetap tidak ada: tidak ada tombol CTA kedua di hero, tidak ada video/audio/peta/3D, tidak ada pengalih bahasa di header, tidak ada form/kolom pencarian/keranjang/checkout, tidak ada popup/modal/banner cookie/newsletter/pemutar media, tidak ada halaman login yang dibangun.
- Perbaikan audit format lama Tole (tambah free-quota strip/pricing note, "perbarui" jawaban LinkedIn Learning) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 14, 15, 16 (headline/eyebrow hero, konflik lead-vs-subhead, isi mock, verifikasi teks mirror, urutan section, isi /pricing dan /features/copilot, FAQ LinkedIn Learning, dropdown header, perilaku accordion, baris bawah footer, layout tablet/mobile, loader).

## Batasan yang jujur
- Isi di balik login/paywall: "Sign in" / "Sign up" dan alur mulai BriefcaseOps Prime — isi tidak teramati, tidak dibangun; hanya tampilan luar (nav) yang direplikasi.
- Data live: tidak ada live data yang teramati; nilai harga/kuota adalah snapshot observasi 22 Nov 2026 (fakta pricing third-party reported Nov 2026).
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai mockup editor yang dibangun ulang sebagai HTML + bilah abstrak, dan mencatatnya sebagai perbedaan (item 4).
- Hex adalah perkiraan visual dan nama font "Mona Sans" adalah third-party reported — bukan nilai dari GitHub atau stylesheet, dan dicatat sebagai perbedaan (item 10), bukan diklaim terverifikasi.
- Live fetch Tole hanya mengembalikan FAQ — semua konten homepage di atas FAQ berasal dari mirror/analisis pihak ketiga dan dicatat sebagai perbedaan (item 5), bukan diklaim terverifikasi live.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 15), bukan ditebak.
