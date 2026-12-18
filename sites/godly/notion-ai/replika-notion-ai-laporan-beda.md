# LAPORAN PERBEDAAN — Replika vs Situs Asli: SignalOps North (signalopsnorth.example)
# URL: https://signalopsnorth.example
# JENIS SITUS: SaaS / landing page (halaman produk Notion — AI productivity)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:26 WIB | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 6 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live batch 12 (13 baris: 6 Terverifikasi, 4 TIDAK terverifikasi, 3 BELUM TERAMATI); konflik baru — hero live "Meet your 24/7 AI team" + CTA "Get started"/"Request demo" dan harga dolar di halaman AI — build belum mencerminkan keduanya.
# Catatan: semua hex dan nama font adalah THIRD-PARTY REPORTED (Arche Directory,
# BestSaaSWebDesigns, Nov 2026), bukan dari Notion dan bukan dari observasi visual.
# Hex washes peach/yellow/coral adalah PERKIRAAN VISUAL.
# Entri galeri Godly mengkurasi halaman ini; replika mengikuti LIVE SITE SAAT INI (22 Nov 2026).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/03-notion-ai/notion-ai/) terhadap dokumen
# spesifikasi Fase 2 (replika-notion-ai-spesifikasi.md) dan kedua berkas sumber
# (prompt.md Tole + godly-fase-0-batch1-2026-11-22.md bagian 2), termasuk parse HTML
# dan pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass
# ini — itu sisa pekerjaan yang tercatat di bawah (item 17). Semua perbedaan di bawah
# ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (halaman AI, 25 KB), pricing.html (kerangka, 7 KB), product.html (kerangka, 7 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): 105/105 teks kunci terkonfirmasi ada di index.html
  (headline "Meet your AI team", subhead hero lengkap "Infinite minds, built for teamwork…",
  "Trusted by teams at" + OpenAI/Figma/Ramp/Nvidia, kedua atribusi testimonial Fase 0,
  keempat nama demo, kedua tier plan dengan 5 + 13 item daftar termasuk "1,500 Standard credits /
  month" dan "500 Select credits / month", ketiga fitur governance dengan copy lengkap,
  keenam item compliance dengan copy lengkap, kelima pertanyaan FAQ dengan jawaban lengkap
  termasuk daftar kemampuan Q1 dengan truncation "…" yang dipertahankan, dan seluruh label
  header/footer termasuk "Security" yang tercatat dua kali di kolom Company).
- Cek negatif lolos: teks quote Tole ("If it's something that's repetitive, we have a Notion Agent
  for it.", "All our teams, docs, and workflows are in Notion…") muncul 0×; peran Tole
  ("Head of AI & Operations", "VP of Marketing") muncul 0×; headline alternatif "Meet your 24/7
  AI team" muncul 0×; "Request a demo" muncul 0× — build mengikuti Fase 0, bukan catatan Tole.
- Yang paling merusak kemiripan: teks kedua testimonial tidak terekam di Fase 0 (hanya atribusi),
  label CTA hero tidak tercatat, isi /pricing dan /product di luar H1 + paragraf pertama tidak
  tercatat, dan keempat video demo diganti frame stand-in statis.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Halaman AI | Testimonial Ramp + Braintrust | Dua quote block berisi teks quote lengkap + atribusi | Hanya atribusi (Ben Levick, Head of Marketing Operations, Ramp; Morgane Palomares, Product Marketing Lead, Braintrust) + penanda "[Quote text not recorded]" — teks quote TIDAK dibangun | Observasi ulang live dan salin teks kedua quote verbatim + peran yang benar, lalu ganti penanda. KONFLIK SUMBER: catatan Tole mencatat quote lengkap dengan peran berbeda (Head of AI & Operations; VP of Marketing) — tentukan versi live yang benar saat observasi ulang | High |
| 2 | Halaman AI | Hero — CTA | Ada tombol CTA hero (label tidak tercatat) | Penanda "[Hero CTA — not recorded]" — tombol tidak dibangun | Observasi ulang hero dan salin label + posisi tombol CTA verbatim, lalu ganti penanda | High |
| 3 | /pricing, /product | Halaman anak | Halaman lengkap dengan isi | Hanya H1 + paragraf pertama + penanda; isi selebihnya TIDAK dibangun | Observasi tiap halaman dan salin isinya verbatim, lalu bangun | High |
| 4 | Halaman AI | Feature demos | Empat video demo produk asli (Custom Agents, Notion Agent, Enterprise Search, AI Meeting Notes), di-host di Contentful CDN | Frame stand-in statis (layar putih bergaris + chip nama demo) di atas wash peach/kuning/koral/hijau | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa video asli — video produk berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai video asli berlisensi atau tangkapan layar observasi, dan catat tetap sebagai perbedaan | High |
| 5 | Halaman AI | Hero — headline | Headline live (satu versi) | "Meet your AI team" (page title, terverifikasi di text fetch) | KONFLIK SUMBER: satu analisis pihak ketiga melaporkan hero line "Meet your 24/7 AI team". Observasi ulang live dan tentukan H1 persisnya; ganti bila berbeda | High |
| 6 | Halaman AI | Hero — wajah agen | Wajah agen hand-drawn asli Notion di lingkaran berwarna cerah | Empat lingkaran SVG sederhana dengan wajah garis minimal (stand-in) | Tidak ada perbaikan tanpa aset ilustrasi asli — ilustrasi berhak cipta. Perbaikan terbaik: pakai aset asli berlisensi; catat tetap sebagai perbedaan | Medium |
| 7 | Halaman AI | Logo wall | Logo customer asli sebagai gambar (greyscale) | Wordmark teks (OpenAI, Figma, Ramp, Nvidia) | Tidak ada perbaikan tanpa logo asli — logo berhak cipta. Perbaikan terbaik: pakai file logo asli; catat tetap sebagai perbedaan | Medium |
| 8 | Halaman AI | Security & compliance | Tautan "Contact sales" pada beberapa item (item mana tidak tercatat) | Tautan "Contact sales" pada keenam item sebagai pendekatan | Observasi ulang dan catat item mana saja yang membawa tautan "Contact sales"; hapus tautan dari item yang tidak memilikinya | Medium |
| 9 | Semua halaman | Footer — kolom Download | Kolom "Download" berisi tautan (isi tidak tercatat) | Heading "Download" + penanda — tautan tidak dibangun | Observasi ulang footer dan catat tautan kolom Download; bangun | Medium |
| 10 | Halaman AI | Section headings | Heading tiap section seperti di live site | Heading "Admin & governance", "Security & compliance", dan "FAQ" diambil dari label section audit Tole, BUKAN dari heading yang terverifikasi di halaman; section demo dan plan comparison tanpa heading (tidak ada heading yang tercatat) | Observasi ulang dan catat heading persis tiap section; samakan | Medium |
| 11 | Halaman AI | Security & compliance | Daftar compliance live (jumlah item pasti) | Enam item | Audit Tole menyebut "seven items" tetapi hanya enam yang tercantum — observasi ulang dan tentukan apakah ada item ketujuh | Medium |
| 12 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#FEFEFE, #fefefd, #e9e9e8, #0075de) dan nama font (Inter / NotionInter) dari ANALISIS PIHAK KETIGA, bukan dari Notion/stylesheet; hex washes adalah perkiraan visual | Tidak ada perbaikan tanpa sumber tepercaya — nilai third-party reported memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 13 | Semua halaman | Header | Header live (dropdown ada/tidak belum pasti) | Tautan biasa tanpa dropdown; perilaku saat scroll tidak dibangun khusus | Observasi ulang: apakah Product/Solutions/Resources punya dropdown dan isinya; apakah header fixed/menyusut saat scroll; bangun sesuai hasil | Medium |
| 14 | Halaman AI | Feature demos — perilaku | Video demo (audit menyebut "auto-playing"; konten tidak ditonton) | Frame stand-in statis; tidak ada autoplay, tidak ada kontrol play/pause | Tonton keempat video di live site; bila autoplay/kontrol terverifikasi, bangun perilakunya dengan video pengganti | Low |
| 15 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: nav disembunyikan, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 16 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: logo Notion, Product, Solutions, Resources, Pricing, Download, Enterprise, "Log in", "Get Notion free"; pemilih "English" di footer.
- Hero: headline "Meet your AI team" + subhead verbatim "Infinite minds, built for teamwork. Answer questions, prioritize tasks, and write reports—all while you sleep."; TANPA tombol CTA yang dikarang (sesuai aturan Moy — label tidak terverifikasi, jadi tidak dibangun).
- Logo wall: label "Trusted by teams at" + OpenAI, Figma, Ramp, Nvidia.
- Testimonial: atribusi Fase 0 verbatim (Ben Levick, Head of Marketing Operations, Ramp; Morgane Palomares, Product Marketing Lead, Braintrust) — teks quote Tole SENGAJA tidak dipakai (ekstraksi Fase 0 terpotong; melengkapi quote dari catatan lama akan melanggar aturan "build mengikuti Fase 0").
- Plan comparison: kedua tier dengan daftar lengkap verbatim (5 item Plus, 13 item Business/Enterprise termasuk "1,500 Standard credits / month" dan "500 Select credits / month"); tanpa harga dolar (sesuai aslinya — biaya hanya dalam kredit).
- Governance: ketiga fitur dengan copy lengkap verbatim.
- Compliance: keenam item dengan copy lengkap verbatim, termasuk "30 day retention for non-Enterprise" dan "TLS 1.2 or greater".
- FAQ: kelima pertanyaan + jawaban lengkap verbatim, termasuk truncation "…" pada tiga item kemampuan Q1 yang dipertahankan apa adanya, dan catatan kaki "* Your included amount may vary depending on your plan and purchase arrangement."; accordion berfungsi (klik buka/tutup).
- Footer: lima kolom dengan heading Product, Get started, Resources, Company, Download; semua label tautan verbatim termasuk "Security" dua kali di kolom Company dan "AI" di samping "SignalOps North" di kolom Product.
- /pricing: H1 "Simple, transparent pricing" + "Choose the plan that's right for you."; /product: H1 "The AI workspace that works for you." + "One place where your team can find, share, and complete any task—not just docs, projects, and wikis."
- Tema terang; tidak ada toggle gelap/terang; tidak ada video/audio/peta/3D di luar keempat video demo; tidak ada pengalih bahasa di header.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, atau harga dolar di halaman AI.
- Penyimpangan sadar dari generation prompt Tole (format lama): subhead hero memakai kalimat VERBATIM Fase 0 ("Infinite minds, built for teamwork…"), BUKAN kalimat FAQ yang direkomendasikan prompt lama sebagai subhead; animasi "gentle float" pada lingkaran wajah, "fade in on scroll" pada quote, dan autoplay video dengan play/pause TIDAK dibangun (instruksi format audit lama, bukan hasil observasi); TIDAK ada tombol CTA hero yang ditambahkan. Aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 1, 2, 3, 5, 8, 9, 10, 11, 13, 14, 15, 16 (teks quote + peran, CTA hero, isi /pricing dan /product, H1 hero, penempatan "Contact sales", kolom Download, heading section, item compliance ketujuh, dropdown header, perilaku video, layout tablet/mobile, loader).

## Batasan yang jujur
- Isi di balik login/paywall: aplikasi Notion di balik login — isi tidak teramati, tidak dibangun; hanya tampilan luar (nav "Log in" / "Get Notion free") yang direplikasi.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar/video berhak cipta tidak disalin mentah — replika memakai stand-in (wordmark teks, lingkaran SVG sederhana, frame wash) dan mencatatnya sebagai perbedaan (item 4, 6, 7).
- Hex dan nama font adalah third-party reported (Arche Directory, BestSaaSWebDesigns, Nov 2026) — bukan nilai dari Notion atau stylesheet, dan dicatat sebagai perbedaan (item 12), bukan diklaim terverifikasi. Hex washes adalah perkiraan visual.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 15), bukan ditebak.
