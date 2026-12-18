# LAPORAN PERBEDAAN — Replika vs Situs Asli: Halftone Studio Press (halftonestudiopress.example)
# URL: https://halftonestudiopress.example
# JENIS SITUS: Company profile / landing page (studio desain AI-native)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:30 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan di sumber mana pun — warna dan
# tipografi di build adalah nilai netral implementasi, bukan nilai observasi.
# Entri galeri Lapa Ninja mengkurasi situs ini pada Maret 2025; spesifikasi dan build mengikuti
# LIVE SITE SAAT INI (22 Nov 2026), bukan capture galeri 2025.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/lapa-ninja/07-off-menu/off-menu/) terhadap dokumen
# spesifikasi Fase 2 (replika-off-menu-spesifikasi.md) dan kedua berkas sumber (prompt.md
# Tole + lapa-fase-0-batch1-2026-11-22.md), termasuk parse HTML dan pengecekan string
# verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE (replika vs situs asli
# dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang
# tercatat di bawah (item 17). Semua perbedaan di bawah ini adalah hasil pemeriksaan
# terhadap spesifikasi, bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 7 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 8 (5 Terverifikasi, 2 BELUM TERAMATI, 6 klaim lama tidak terverifikasi).

## Ringkasan
- File replika: index.html (homepage), work/resonant.html (case study Resonant), blog.html (Writing)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada —
  hero H1 "AI-native studio building brands and web experiences for high-growth startups",
  sapaan Remi "Hey — I'm Remi, Halftone Studio Press's AI assistant. Anything catch your eye?" (di
  ketiga halaman), heading + paragraf Approach, keenam stat (16+, 22, 3.1M+, $940m+, 7+,
  100%) beserta labelnya, "Trusted by world's most exciting brands", heading + copy tools,
  ketiga kartu tool (Control Tower + "Learn More", Remi + "Coming Soon", Resonant +
  "Coming Soon"), heading + sub-copy pricing, kedua paket (ON DEMAND $15,000 /m, SPRINT
  $25,000) beserta deskripsi, fitur, dan example projects, heading FAQ "The fine print.
  (There isn't much.)" + ketujuh jawaban verbatim, "Let's build something.", "Book a Call",
  grup RESOURCES (Writing, Twitter / X, LinkedIn, Terms of Service), intro Resonant yang
  terpotong "…from pilot to produc…", detail Resonant (March 2026 – Present, Own Product,
  withresonant.com), Scope 01–06, H1 blog "After hours", filter All / Engineering /
  Research / Announcements, ketiga artikel beserta tanggalnya, "Video — Unable to play media".
- Cek negatif lolos: intro Resonant TIDAK dilengkapi ("produc…" muncul tepat 1×, di
  resonant.html); halaman indeks /work TIDAK dibangun (tidak ada work/index.html, sesuai
  404 terkonfirmasi); tidak ada "Let's work together" (0× — hanya ada di generation prompt
  lama Tole); tidak ada copy era galeri Maret 2025 (0×); tidak ada baris "Not sure? Start
  with a call" (0× — rekomendasi audit, bukan situs asli); tidak ada JS count-up.
  Dua temuan awal cek negatif adalah false positive yang dikonfirmasi: frasa "from pilot
  to production." hanya muncul di copy kartu tool Resonant yang memang verbatim begitu,
  dan substring "count" hanya muncul di dalam kata "account for" (Control Tower) dan
  "still count as active requests" (jawaban FAQ) — keduanya teks verbatim tercatat.
- Yang paling merusak kemiripan: banyak isi tidak tercatat di kedua sumber — pertanyaan
  FAQ, isi section Services, sisa isi case study Resonant, kategori artikel blog, dan
  seluruh nilai warna/font (tidak ada hex/nama font yang dipublikasikan) — sehingga
  bagian itu hanya penanda atau nilai netral implementasi.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, Work index, semua section visual | Gambar proyek asli (foto/thumbnail proyek, gambar melayang di sekitar hero) | Stand-in netral (blok abu polos) — gambar asli berhak cipta tidak bisa disalin mentah | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — pakai tangkapan layar observasi berlisensi bila tersedia, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Services | Ada section Services (anchor nav terkonfirmasi) | Penanda "[Services section content not recorded…]" — isi tidak dibangun | Observasi ulang homepage dan salin isi + posisi section Services verbatim, lalu ganti penanda | High |
| 3 | Homepage | FAQ | Tujuh pertanyaan + jawaban (accordion) | Ketujuh jawaban verbatim ada; pertanyaan berupa penanda "[Question text not recorded…]" | Observasi ulang dan salin ketujuh pertanyaan verbatim, lalu ganti penanda | High |
| 4 | Homepage, Resonant, Blog | Warna & tipografi | Palet dan font situs asli | Nilai CSS netral implementasi (latar #ffffff, teks #111111, sistem sans) — TIDAK ADA hex/nama font yang dipublikasikan di sumber mana pun | Tidak ada perbaikan tanpa sumber tepercaya — jangan klaim nilai netral sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | High |
| 5 | Resonant | Case study | Isi lengkap case study (gambar, paragraf lanjutan, hasil) | Hanya H1 + intro terpotong + meta + Scope 01–06; sisanya penanda | Observasi ulang /work/resonant dan salin sisa isinya verbatim, lalu ganti penanda | High |
| 6 | Blog | Writing | Daftar artikel lengkap + halaman artikel + posisi elemen video | Tiga artikel terbaru + penanda video "Video — Unable to play media" (posisi penanda) | Observasi ulang /blog: catat posisi persis elemen video, daftar artikel lengkap, dan isi halaman artikel; samakan | Medium |
| 7 | Blog | Filter | Filter All / Engineering / Research / Announcements mengubah daftar | Klik filter hanya mengubah keadaan aktif tombol; daftar tidak berubah (kategori tiap artikel tidak tercatat) | Observasi ulang dan catat kategori tiap artikel; baru bangun perilaku filter yang sesungguhnya | Medium |
| 8 | Homepage | Urutan section | Urutan section live | Urutan mengikuti catatan Tole; penanda Services disisipkan setelah Work index (posisi pendekatan) | Verifikasi urutan relatif section Services vs Approach/Stats/Pricing di live site; pindahkan penanda bila salah tempat | Medium |
| 9 | Homepage | Stats, Closing | Tampilan section stats dan closing (terang atau gelap/inverted?) | Dibangun terang di semua section | Verifikasi di live site apakah stats band / closing CTA gelap (inverted) atau terang; samakan bila berbeda. Catatan: "dark inverted sections" di generation prompt lama Tole adalah saran desain, bukan observasi — jangan jadikan bukti | Medium |
| 10 | Homepage | Pricing | Format tampilan "Example projects" (chip/tag atau teks biasa) | Ditampilkan sebagai baris teks "Example projects: Utility, Superintelligent" / "Hanover Park, Flex" | Verifikasi format tampilan persisnya di live site; samakan bila berbeda | Low |
| 11 | Semua halaman | Header | Perilaku header saat scroll; struktur persis grup RESOURCES (dropdown atau daftar terpisah) | Header statis; RESOURCES dibangun sebagai dropdown | Amati perilaku header saat scroll dan struktur RESOURCES di live site; samakan bila berbeda | Low |
| 12 | Semua halaman | Widget Remi | Widget chat asisten AI Remi (keadaan default: panel terbuka vs bubble tertutup — tidak tercatat) | Bubble "Remi" yang diklik membuka panel berisi sapaan; bukan chatbot fungsional, tanpa input | Amati keadaan default widget di live site; samakan. Jangan fungsikan sebagai chatbot sungguhan | Low |
| 13 | Semua halaman | Footer | Tautan bawah + grup RESOURCES; URL tujuan tiap tautan (selain Writing → /blog) | Tautan tampil; URL yang tidak tercatat memakai href="#" dengan komentar penjelas | Observasi ulang footer dan catat URL tujuan tiap tautan; samakan href | Low |
| 14 | Homepage | Closing CTA | "Let's build something." + tombol (label tombol di closing tidak terverifikasi terpisah) | Heading "Let's build something." + tombol "Book a Call" (label dari Fase 0) | Verifikasi label + tujuan tombol di closing CTA live site; samakan bila berbeda | Low |
| 15 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (media query: nav disembunyikan, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 16 | Semua halaman | Loader | Homepage butuh beberapa detik untuk ter-render (putih kosong di awal); tidak ada UI loader yang teramati | Tidak ada loader yang dibangun (sesuai observasi: hanya putih kosong) | Amati ulang dari frame pertama (reload 2×) apakah ada UI loader; bila ada, bangun sesuai observasi | Low |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Penyimpangan sadar dari generation prompt lama Tole (BUKAN bug — jangan "diperbaiki")
- Arsitektur: generation prompt Tole menyebut situs ini satu halaman ("one single-page site"). Fase 0 (browser live) membuktikan multi-page (homepage + /work/<slug> + /blog). Build mengikuti FASE 0: tiga halaman.
- Nav/CTA: generation prompt Tole menyebut nav (Work, Approach, Pricing, Contact) + tombol "Let's build something". Fase 0 mengamati anchor Work, Services, Pricing, Approach + grup RESOURCES + CTA "Book a Call". Build mengikuti FASE 0.
- Tombol "Let's work together" di kartu pricing, section stats/closing gelap (inverted), count-up stats, hover lift kartu work index, fade-and-rise reveal saat scroll, header mendapat background/shadow setelah scroll, deskripsi satu baris di bawah nama proyek, baris "Not sure? Start with a call" di bawah pricing — semuanya HANYA ada di generation prompt/rekomendasi audit lama Tole, tidak terobservasi di situs live. Aturan Moy melarang menambah/mengubah: replika SENGAJA tidak membangunnya.

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: wordmark "Halftone Studio Press", anchor Work/Services/Pricing/Approach, grup RESOURCES (Writing, Twitter / X, LinkedIn, Terms of Service), CTA "Book a Call".
- Hero: H1 verbatim, tanpa subhead terpisah, tanpa tombol CTA di hero.
- Work index: sembilan nama proyek dalam urutan tercatat (Resonant, Control Tower, Ditto, Hanover Park, Superintelligent, Tenacity, Utility, Flex, ClosetNow); Resonant menaut ke /work/resonant.
- Approach: heading + paragraf verbatim.
- Stats: keenam angka + label verbatim, sebagai teks statis (tanpa count-up yang tidak teramati).
- Trust line: "Trusted by world's most exciting brands" (tanpa logo karangan).
- Tools: heading + copy + ketiga kartu verbatim, termasuk "Learn More" (Control Tower) dan badge "Coming Soon" (Remi, Resonant).
- Pricing: heading + sub-copy + kedua paket verbatim (ON DEMAND $15,000 /m, SPRINT $25,000) beserta fitur dan example projects; TANPA tombol "Let's work together" (sesuai situs asli, bukan generation prompt lama).
- FAQ: heading + ketujuh jawaban verbatim, sebagai accordion.
- Closing: "Let's build something." + "Book a Call".
- Footer: tautan Work, Services, Approach, Writing, Get in touch + grup RESOURCES; tanpa kolom terpisah, tanpa baris copyright karangan.
- Resonant: H1, intro TERPOTONG persis seperti tercatat ("…from pilot to produc…", tidak dilengkapi), Timeframe "March 2026 – Present", Role "Own Product", Website "withresonant.com", Scope 01–06.
- Blog: H1 "After hours", filter All / Engineering / Research / Announcements, ketiga artikel terbaru beserta tanggalnya, elemen "Video — Unable to play media".
- Widget Remi: sapaan verbatim di ketiga halaman, tampilan saja (bukan chatbot sungguhan).
- Tema terang; Inggris saja; tanpa toggle gelap/terang; tanpa pengalih bahasa.
- Yang TIDAK ADA tetap tidak ada: tidak ada halaman indeks /work (404 terkonfirmasi), tidak ada testimonial/quote di homepage, tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, atau login/paywall.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16 (isi Services, pertanyaan FAQ, sisa case study Resonant, blog + posisi video + kategori artikel, urutan section, tampilan stats/closing, format example projects, perilaku header, keadaan default Remi, URL footer, tombol closing, layout tablet/mobile, loader).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada yang teramati — situs ini tidak punya login/paywall terlihat.
- Data live: tidak ada live data yang teramati; angka stats adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in netral dan mencatatnya sebagai perbedaan (item 1).
- Hex dan nama font: TIDAK ADA yang dipublikasikan di sumber mana pun — nilai CSS netral di build adalah pilihan implementasi, bukan nilai observasi, dan dicatat sebagai perbedaan (item 4), bukan diklaim terverifikasi.
- Konten Approach/Stats/Tools/Pricing/FAQ adalah "verified via search" dari halaman situs sendiri (Tole), bukan dari direct live fetch homepage — direct fetch hanya mengembalikan hero + daftar klien. Urutan relatif section-section ini belum dikonfirmasi lewat observasi browser penuh.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 15), bukan ditebak.
