# LAPORAN PERBEDAAN — Replika vs Situs Asli: NightRun Lab (nightrunlab.example)
# URL: https://nightrunlab.example
# JENIS SITUS: Company profile / landing page (aplikasi Mac/iPhone/iPad: personal knowledge base & bookmark manager)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:27 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan untuk situs ini — replika
# memakai deskripsi warna/tipografi saja dan TIDAK mengklaim hex apa pun.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 8 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 5 (4 Terverifikasi, 4 BELUM TERAMATI, 5 klaim lama tidak terverifikasi).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/one-page-love/23-resurf/NightRun Lab/) terhadap
# dokumen spesifikasi Fase 2 (replika-resurf-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + onepagelove-fase-0-batch-2026-11-22.md bagian 1. NightRun Lab), termasuk
# parse HTML dan pengecekan string verbatim otomatis (rendered-text). Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan
# pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 17). Semua perbedaan
# di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), pricing.html (/license), about.html (/about), roadmap.html (/roadmap)
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada —
  hero "A Personal Context Library that remembers.", subhead lengkap, badge
  "#1 Product of the Day on Product Hunt", "Download for Mac", "Buy a license · $39",
  kesembilan nama tab tour (Library, Image details, Reader, Notes, Inbox, Search, Spaces,
  PDFs, Assistant), kelima kartu capture, ketujuh kartu search (termasuk "Opt-in. Use your
  own key from OpenAI, Anthropic, Gemini or OpenRouter, or run models locally with Ollama."),
  AI section lengkap, closing CTA + note "7-day free trial · macOS 14.3+ (Apple Silicon &
  Intel) · Free on iPhone & iPad", footer 4 kolom + tagline + "© 2026 NightRun Lab",
  pricing "Pay once. Keep NightRun Lab." + "$39" + "$59", about "The idea behind NightRun Lab" +
  sub + awal paragraf pertama, roadmap "What's next" + In progress (Smart Spaces) +
  Planned (4 item) + To do (Firefox extension).
- Cek negatif lolos: headline Tole "Save, organize, and search your notes, bookmarks, and
  files." muncul 0×, heading testimonial "Loved by people who use it" 0×, kutipan
  "my brain before NightRun Lab" / "47 tabs" 0×, "Read more from people using NightRun Lab" 0× —
  build mengikuti Fase 0, bukan catatan Tole, di titik konflik.
- Yang paling merusak kemiripan: konflik sumber Tole-vs-Fase 0 di hero dan testimonial
  (build mengikuti Fase 0, tapi kebenaran live masih perlu observasi ulang), isi tiap tab
  product tour tidak tercatat, dan preview aplikasi + video demo hanya stand-in.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | H1 live (per Fase 0) "A Personal Context Library that remembers." — TAPI catatan Tole mencatat headline berbeda "Save, organize, and search your notes, bookmarks, and files." | H1 mengikuti Fase 0 | KONFLIK SUMBER: observasi ulang homepage live dan tentukan headline mana yang benar saat ini (kemungkinan situs berubah antara kedua observasi, atau Tole mencatat title/meta sebagai headline) | High |
| 2 | Homepage | Testimonial | Fase 0: tidak ada testimonial/quote terlihat di homepage. Tole: section "Loved by people who use it" dengan 3 kutipan lengkap (Venkat, shivam, Toms Stals) + "Read more from people using NightRun Lab" | TIDAK ADA section testimonial — mengikuti Fase 0 | KONFLIK SUMBER: observasi ulang homepage live (scroll sampai bawah); bila testimonial memang ada, bangun section-nya verbatim dari teks Tole yang sudah tercatat; bila tidak ada, konflik tertutup | High |
| 3 | Homepage | Product tour | Tour interaktif 9 tab (Library, Image details, Reader, Notes, Inbox, Search, Spaces, PDFs, Assistant) + video demo 11 detik, masing-masing tab menampilkan panel/preview aplikasi nyata | 9 tab berfungsi (klik mengganti panel); panel berisi stand-in berlabel nama tab; video diganti placeholder statis | Amati isi tiap tab di live site dan salin judul/konten panel verbatim; ganti placeholder video dengan video demo asli atau rekaman observasi; catat tetap sebagai perbedaan bila video tidak bisa dipakai ulang | High |
| 4 | Homepage | Hero, tour | Screenshot aplikasi Mac nyata (visual bookmark library, search) sebagai preview besar | Mockup UI dibangun ulang sebagai HTML + stand-in dari teks terekam | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — screenshot produk berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai screenshot asli berlisensi atau tangkapan layar observasi, dan catat tetap sebagai perbedaan | High |
| 5 | Homepage | Urutan section | Urutan section live | Urutan gabungan (sintesis Tole + Fase 0): hero → tour → capture grid → search grid → AI → closing CTA | Verifikasi urutan relatif product tour vs kedua feature grid di live site; pindahkan bila berbeda | Medium |
| 6 | Pricing (/license) | Opsi lisensi | H1 "Pay once. Keep NightRun Lab.", sub "Try it free for a week. One payment to keep it. No subscription.", free trial, lisensi $39, $59 untuk lisensi + dua kursi tambahan untuk satu komputer tambahan | H1/sub/harga sama; susunan tiga kartu + teks tombol adalah PENDEKATAN (susunan kartu dan teks tombol tidak tercatat) | Observasi ulang /license dan catat susunan kartu + teks tombol verbatim; samakan | Medium |
| 7 | Story (/about) | Isi halaman | H1 "The idea behind NightRun Lab", sub "Why I'm building a thinking tool that doesn't make you think about it.", paragraf pertama dimulai "I always wanted an app where I could quickly capture my thoughts, ideas, and inspiration, along with visuals I like, and store everything in one place…" | H1/sub/awal paragraf sama; kelanjutan halaman hanya penanda "[The rest of this page was not recorded…]" | Observasi ulang /about dan salin kelanjutan paragraf verbatim; ganti penanda | Medium |
| 8 | Roadmap (/roadmap) | Item roadmap | H1 "What's next", sub, In progress (Smart Spaces), Planned (4 item), To do (Firefox extension) | Semua nama section + item sama; deskripsi tiap item dan urutan di dalam section tidak dibangun (tidak tercatat) | Observasi ulang /roadmap; tambahkan deskripsi/penanda status tiap item bila ada di live site | Medium |
| 9 | Semua halaman | Resources dropdown | Dropdown "Resources" di nav | Dropdown berfungsi dengan isi yang DISIMPULKAN dari footer (Guides, FAQ, Blog, Updates, Roadmap) — ditandai sebagai kesimpulan di komentar kode | Buka dropdown Resources di live site dan catat isinya; samakan bila berbeda | Medium |
| 10 | Semua halaman | Footer | Empat kolom + tagline + "© 2026 NightRun Lab"; Terms/Privacy tercatat tanpa penempatan kolom | Empat kolom + tagline + copyright sama; Terms/Privacy diletakkan di baris bawah footer (penempatan ini pendekatan) | Verifikasi penempatan Terms/Privacy di live site; pindahkan bila salah tempat | Low |
| 11 | Semua halaman | Warna & tipografi | Palet terang editorial, headline tenang, kartu softly shaded | Deskripsi warna tanpa hex; font sistem generik (tanpa nama font yang diklaim) | Tidak ada perbaikan tanpa sumber tepercaya — TIDAK ADA hex atau nama font yang dipublikasikan untuk situs ini; jangan klaim hex/font. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Low |
| 12 | Homepage | Capture/search grids, AI | Grid 5 + 7 kartu dan AI section (hanya catatan Tole; tidak disebut di Fase 0) | Dibangun verbatim dari catatan Tole | Verifikasi keberadaan dan posisi kedua grid + AI section di live site; bila tidak ada, hapus dari replika | Medium |
| 13 | Homepage | Animasi | Perilaku animasi live tidak teramati di Fase 0 | Hanya hover ringan pada kartu; tidak ada animasi scroll/parallax yang diklaim sama dengan aslinya | Amati animasi live (scroll reveal, hover, parallax preview); replikasi bila terverifikasi | Low |
| 14 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: nav disembunyikan, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 15 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 16 | Semua halaman | Halaman anak lain | Updates, halaman perbandingan (vs mymind/Raindrop.io/Anybox/Eagle, mymind alternatives, All comparisons), Guides, FAQ, Blog, Support, Feedback, Press kit, Affiliates, Terms, Privacy ada di situs asli | TIDAK dibangun; tautan memakai href "#" | Observasi tiap halaman dan bangun yang masih kurang | Medium |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: logo NightRun Lab, Story, Roadmap, Updates, Pricing, Resources (dropdown), "Get NightRun Lab".
- Hero: badge "#1 Product of the Day on Product Hunt", H1 + subhead verbatim (Fase 0), CTA "Download for Mac" + "Buy a license · $39".
- Product tour: 9 tab dengan nama dan urutan persis; klik tab mengganti panel.
- Capture grid: 5 kartu verbatim; search grid: 7 kartu verbatim termasuk badge "Opt-in".
- AI section: heading, sub-copy, kedua blok, dan baris format verbatim.
- Closing CTA: heading + tombol + note trial verbatim.
- Footer: 4 kolom (Product/Compare/Learn/Company) dengan semua label, tagline verbatim, "© 2026 NightRun Lab".
- Pricing: H1, sub, $39, $59. About: H1, sub, awal paragraf pertama. Roadmap: H1, sub, ketiga section + keenam item.
- Tema terang; tanpa toggle gelap/terang; tanpa pengalih bahasa; tanpa video (selain demo 11 detik di tour), audio, peta, atau 3D.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, halaman login; "Manage license" tidak dibangun sebagai halaman akun.
- Perbaikan audit format lama Tole (tambah baris harga di homepage, tambah sticky header minimal, beri label grid "Capture"/"Search & AI") SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 1, 2, 3, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16 (headline hero, testimonial, isi tab tour + video, urutan section, susunan harga, kelanjutan /about, deskripsi roadmap, isi dropdown Resources, penempatan Terms/Privacy, keberadaan grid, animasi, layout tablet/mobile, loader, halaman anak lain).

## Batasan yang jujur
- Isi di balik "Manage license": tidak dibuka/dimasuki — isi tidak teramati, tidak dibangun; hanya tautan footernya yang direplikasi.
- Data live: harga $39/$59 adalah snapshot observasi 22 Nov 2026.
- Foto/gambar/video berhak cipta tidak disalin mentah — replika memakai mockup UI yang dibangun ulang dari teks terekam dan stand-in, dan mencatatnya sebagai perbedaan (item 3 dan 4).
- TIDAK ADA hex atau nama font yang dipublikasikan untuk situs ini — replika memakai deskripsi warna dan font sistem generik, dan mencatatnya sebagai perbedaan (item 11), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 14), bukan ditebak.
