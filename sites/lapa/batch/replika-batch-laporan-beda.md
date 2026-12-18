# LAPORAN PERBEDAAN — Replika vs Situs Asli: SignalOps 50 (signalops50.example)
# URL: https://signalops50.example
# JENIS SITUS: SaaS / landing page (rotoscoping otomatis untuk film & TV)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:26 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Tidak ada hex atau nama font yang dipublikasikan galeri Lapa Ninja atau live site.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/lapa-ninja/12-batch/SignalOps 50/) terhadap dokumen
# spesifikasi Fase 2 (replika-batch-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + lapa-fase-0-batch2-2026-11-22.md bagian 2. SignalOps 50), termasuk parse
# HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 19). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live 23 Nov 2026 (cloud browser Environment 2) — 8 gerakan Terverifikasi, 5 TIDAK terverifikasi, 4 BELUM TERAMATI; semua iframe Vimeo mati (11 ID video, lihat §8A baris 9); satu-satunya gerakan kontinu yang teramati adalah pan lambat canvas ComfyUI.

## Ringkasan
- File replika: index.html (homepage, 13 KB), faq.html, blog.html
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di build
  (H1 "The rotocscope is dead" — ejaan persis, subhead lengkap, kelima testimonial
  dengan nama + peran, "hello@signalops50.example", "SignalOps 50 DOES THE ROTO", "MATTES ARE JUST
  THE START", "SignalOps 50 Roto V3.2", "Your Facility. Your Footage. Your Models.",
  "Be Part of the Future of Post"; FAQ "WHAT MAKES SignalOps 50 DIFFERENT?" + jawaban
  sebagian seperti tercatat; Blog "All Articles" + artikel pertama ComfyUI).
- Cek negatif lolos: label placeholder "PLACEHOLDER VIDEO" / "PLACEHOLDER IMAGE"
  muncul 0×; hero karangan Tole "SignalOps 50 Portal. Automated End to End…" muncul 0×;
  ejaan "diperbaiki" "rotoscope is dead" muncul 0× (yang ada hanya "rotocscope").
- Yang paling merusak kemiripan: KONFLIK SUMBER soal hero dan tema (Tole vs Fase 0)
  — build mengikuti Fase 0, tetapi konfliknya belum terselesaikan oleh observasi
  ulang; dan banyak isi tidak tercatat (harga Pricing, isi ComfyUI/Manager,
  artikel blog lain, FAQ lain, footer copyright), sehingga bagian itu hanya penanda.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | H1 live (sumber konflik — lihat item 2) | H1 "The rotocscope is dead" + subhead lengkap, mengikuti Fase 0 | KONFLIK SUMBER: catatan Tole (text fetch) mencatat hero "SignalOps 50 Portal. Automated End to End. Roto Full Movies. Roto Single Shots. Depth and Upscale. Any Prompt." + contoh job API di hero. Fase 0 (browser) mencatat H1 "The rotocscope is dead" + subhead. Observasi ulang live dan tentukan hero mana yang benar (atau apakah hero berubah / text fetch menangkap elemen berbeda) | High |
| 2 | Homepage | Tema | Tema live (sumber konflik) | Tema TERANG (latar putih, tipe gelap), mengikuti Fase 0 | KONFLIK SUMBER: catatan Tole mendeskripsikan tema GELAP sinematik ("near-black background with white display type"). Fase 0 mencatat tema terang, tanpa toggle. Observasi ulang live dan tentukan tema yang benar; bila ternyata gelap, ubah seluruh palet build | High |
| 3 | Homepage | Hero, semua media | Stills film before/after nyata + 10 video Vimeo (autoplay, loop, muted, background) | Slot media pengganti (gradien/SVG + label "[Before — film still, stand-in]" dst.) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa media asli — stills film dan video Vimeo berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai media asli berlisensi atau tangkapan layar observasi, dan catat tetap sebagai perbedaan | High |
| 4 | Homepage | Pricing | Section "Pricing" ada | Hanya heading "Pricing" + penanda — tidak ada harga | Observasi ulang section Pricing dan salin harga/model harga verbatim; jangan karang harga | High |
| 5 | Homepage | ComfyUI, Manager | Section "ComfyUI" dan "Manager" ada | Hanya heading + penanda (ComfyUI: + tautan ke artikel blog ComfyUI) | Observasi ulang kedua section dan salin isinya verbatim | High |
| 6 | Blog | Daftar artikel | Daftar artikel lengkap (judul, tanggal, author, ringkasan) | Hanya artikel pertama "SignalOps 50 FOR COMFYUI: AUTOMATED ROTOSCOPING IN YOUR OWN WORKFLOW" + penanda | Observasi ulang /blog dan salin semua artikel (judul, tanggal, author, ringkasan, isi) verbatim | High |
| 7 | FAQ | Daftar pertanyaan | Daftar pertanyaan lengkap + jawaban lengkap | Hanya Q pertama "WHAT MAKES SignalOps 50 DIFFERENT?" dengan jawaban SEBAGIAN seperti tercatat ("… You get consistent IDs across every shot.") + penanda | Observasi ulang /faq dan salin semua Q&A verbatim, termasuk jawaban lengkap Q pertama | High |
| 8 | Homepage | Hero — tombol | Label tombol hero tidak tercatat | TIDAK ADA tombol di hero (hanya teks + gambar) | Observasi ulang hero dan catat apakah ada tombol (label + posisi); tambahkan hanya bila terverifikasi | Medium |
| 9 | Homepage | Header / nav | Label nav persis + urutan | Nav memakai nama section Fase 0 (Pricing, ComfyUI, Manager, API, Blog, FAQ) sebagai anchor — pendekatan, bukan observasi | Observasi ulang header dan catat label nav persis + urutan + perilaku saat scroll; samakan bila berbeda | Medium |
| 10 | Homepage | Testimonials | Lima testimonial (isi tercatat) | Lima testimonial verbatim lengkap dengan nama + peran | Posisi testimonial di halaman TIDAK tercatat — penempatan di replika (setelah roadmap, sebelum Pricing) adalah pendekatan. Verifikasi posisi persis di live site; pindahkan bila salah tempat | Medium |
| 11 | Homepage | Urutan section | Urutan section live | Urutan gabungan (sintesis Tole + Fase 0): section Fase 0-only (Pricing, ComfyUI, Manager, API, Blog, FAQ) ditempatkan setelah roadmap | Verifikasi urutan relatif section Fase 0-only vs blok konten Tole di live site; samakan bila berbeda | Medium |
| 12 | Homepage | Multi-channel mattes | Grid pasangan video/gambar "Multi-channel" | Dua slot pengganti berlabel "Multi-channel" | Verifikasi jumlah slot grid dan isi tiap slot di live site; label "PLACEHOLDER VIDEO"/"PLACEHOLDER IMAGE" yang muncul di text fetch kemungkinan artefak CMS — verifikasi apakah slot itu berisi media nyata | Medium |
| 13 | Homepage | Before/after | Perbandingan before/after (interaksi slider TIDAK terverifikasi) | Dua panel berdampingan (Before / After) tanpa slider yang berfungsi | Amati interaksi perbandingan di live site (slider drag? statis?); bila slider terverifikasi, bangun perilakunya | Medium |
| 14 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex perkiraan visual (#ffffff, #111111, #555555) dan font generik (Arial / Arial Narrow); aksen badge "Live"/"Coming soon" tidak teridentifikasi warnanya | Tidak ada perbaikan tanpa sumber tepercaya — hex memang perkiraan visual; jangan klaim sebagai nilai stylesheet. Bila warna aksen teridentifikasi, ganti | Medium |
| 15 | Homepage | API | Section "API" + contoh job | Contoh job API verbatim (POST /jobs, max_credits 12) | Observasi ulang section API dan salin endpoint/contoh kode lain bila ada | Medium |
| 16 | Semua halaman | Footer | Satu baris tautan + newsletter "SignalOps 50 NEWS AND PRODUCT UPDATES — Join the list" | Satu baris tautan (urutan Fase 0) + newsletter (teks ajakan saja) | Field/form newsletter persisnya tidak tercatat — observasi ulang dan bangun field-nya bila ada; baris copyright tidak tercatat — catat bila ada | Low |
| 17 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: kolom ditumpuk, display mengecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 18 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 19 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |
| 20 | Homepage | Manifesto | Label "Old Process" muncul dua kali (per catatan Tole) | Dua gambar diberi caption "Old Process" | Verifikasi arti/posisi label "Old Process" di live site (apakah itu label perbandingan before/after atau teks lain); samakan bila berbeda | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Hero: H1 "The rotocscope is dead" (ejaan persis, TIDAK "diperbaiki") + subhead lengkap verbatim, mengikuti Fase 0.
- Announcement V3.2: judul + kedua paragraf verbatim.
- Manifesto: "SignalOps 50 DOES THE ROTO / ARTISTS DO THE ART" + label "Old Process".
- Two ways to work: kedua kolom verbatim.
- Scale: "LESS WAITING / MORE CREATING" + copy verbatim.
- Trust line: "Works Anywhere, Secured Everywhere…" lengkap verbatim.
- Enterprise: "Your Facility. Your Footage. Your Models." + copy + "Contact us".
- Quality: "Unparalleled quality" + copy lengkap verbatim.
- Roadmap: "MATTES ARE JUST THE START" + lima item Live/Coming soon + "AND MORE".
- Testimonials: kelima testimonial verbatim dengan nama + peran.
- Closing CTA: "Be Part of the Future of Post" + copy + tombol "Download SignalOps 50 Portal".
- API: contoh job (POST /jobs, max_credits 12) verbatim.
- Blog: H1 "All Articles" + artikel pertama verbatim.
- FAQ: H1 "FAQ" + Q pertama verbatim + jawaban sebagian seperti tercatat.
- Footer: satu baris tautan (API, COMFYUI, MANAGER, BLOG, FAQ, hello@signalops50.example, @signalops50.FILM, Terms of Service, Privacy Policy, EULA) + newsletter "SignalOps 50 NEWS AND PRODUCT UPDATES — Join the list".
- Tema terang, Inggris saja, tanpa toggle gelap/terang; tidak ada pengalih bahasa.
- Yang TIDAK ADA tetap tidak ada: tidak ada harga karangan, tidak ada form/popup/banner cookie, tidak ada label placeholder sebagai konten terlihat, tidak ada animasi karangan dari generation prompt lama Tole (reveal kata per kata, draggable slider, kontrol pause video, fade-in roadmap).
- Penyimpangan sadar dari generation prompt Tole (format lama): prompt Tole mendeskripsikan tema gelap, hero "SignalOps 50 Portal. Automated End to End…", nav karangan (Products / Enterprise / Download), dan merekomendasikan animasi (reveal, slider, pause control). Aturan Moy melarang menambah/mengubah: replika mengikuti Fase 0 (tema terang, H1 "The rotocscope is dead") dan TIDAK membangun animasi rekomendasi audit. Bukan bug; jangan "diperbaiki" dengan mengikuti prompt lama.

## Sisa pekerjaan verifikasi
21. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
22. Observasi ulang untuk menutup item 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 20 (hero, tema, Pricing, ComfyUI, Manager, Blog, FAQ, tombol hero, nav, posisi testimonial, urutan section, grid matte, slider before/after, API, footer, layout tablet/mobile, loader, label "Old Process").

## Batasan yang jujur
- Isi di balik login/paywall: aplikasi signalops50.example di balik "Start for free" — isi tidak teramati, tidak dibangun; hanya tautan luarnya yang direplikasi.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar/video berhak cipta tidak disalin mentah — replika memakai pengganti gradien/SVG yang dibangun dari deskripsi, dan mencatatnya sebagai perbedaan (item 3).
- Hex adalah perkiraan visual, bukan nilai stylesheet; nama font tidak dipublikasikan — jangan klaim sebagai nilai terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 17), bukan ditebak.
- Label placeholder "PLACEHOLDER VIDEO" / "PLACEHOLDER IMAGE" dari text fetch TIDAK direproduksi sebagai konten terlihat (kemungkinan artefak CMS).
