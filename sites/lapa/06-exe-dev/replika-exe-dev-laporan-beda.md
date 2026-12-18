# LAPORAN PERBEDAAN — Replika vs Situs Asli: ClearLedger Studio
# URL: https://clearledgerstudio.example
# JENIS SITUS: SaaS/dashboard landing page (cloud development environment / VM)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (6 gerakan terdokumentasi, 3 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live 23 Nov 2026 (10 gerakan terdokumentasi, 3 belum teramati, 0 TIDAK terverifikasi) — diagram tampak seperti dashboard live tetapi animasi one-shot yang dipicu scroll/klik, diam statis saat rest; count-up "It's Just a Computer", reset/replay "Play again", dan swap tab SECRETS terverifikasi live.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/lapa/06-exe-dev/exe-dev/) terhadap dokumen spesifikasi
# Fase 2 (replika-exe-dev-spesifikasi.md) dan berkas observasi
# (design-prompts/lapa-research-2026-11-22.md §6 dan
# replika-website/lapa-fase-0-batch1-2026-11-22.md §6), termasuk parse HTML dan
# pengecekan string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah
# hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), pricing.html, docs.html
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di build
  ("A Private Computer for Your Agents.", "ssh clearledgerstudio.example", "It's Just a Computer",
  "0 OF 50 VMS · $15 / MO", "Friends Don't Make Agents Use BigCloud.", "Pricing",
  "$37.50/mo for first 3 months", "It's Just a Browser", "0 OF 1 MESSAGES · FREE",
  "It's Yours. Truly.", "6 CPU", "512 GB of disk", "16 GB of RAM", "BYOK",
  "The Only Computer That Stays Yours", "It's Yours. Truly. $15 / MONTH",
  ketujuh pertanyaan FAQ, "Try free with ChatAssist", "Start Building").
- Yang paling merusak kemiripan: sebagian besar teks isi section TIDAK terekam
  verbatim di sumber observasi (Lapa research + Fase 0, bukan observasi Fase 1
  penuh seperti pilot ZIRKA), sehingga replika memakai penanda "[…not captured…]"
  di tempat-tempat itu; dan ilustrasi gelombang diganti stand-in SVG.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero — ilustrasi gelombang | Ilustrasi gelombang laut grayscale bergaya ukiran (engraved) di bawah panel hero | Stand-in SVG: garis gelombang bergelombang abu di atas latar off-white | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — ilustrasi berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan ilustrasi pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Hero — subhead monospace | Subhead monospace di bawah headline (teks persis tidak tercatat di sumber observasi) | Penanda "[Subhead — not captured verbatim in observation; see spec §12.]" | Observasi ulang hero dan salin subhead verbatim, lalu ganti penanda | High |
| 3 | Homepage | "It's Just an API", "It's Just a Desktop", "BYOK", tabel perbandingan, "The Only Computer That Stays Yours", "It's Yours. Truly. $15 / MONTH" | Section-section ini punya isi (teks, gambar, komponen) di situs asli | Hanya judul section + penanda "[…not captured…]" | Observasi ulang tiap section (Fase 1 penuh) dan salin teks/komponen verbatim, lalu isi section | High |
| 4 | Homepage | FAQ accordion | Ketujuh pertanyaan + jawaban lengkap | Pertanyaan lengkap; jawaban diganti penanda "[Answer — not captured verbatim…]" | Observasi ulang FAQ dan salin ketujuh jawaban verbatim | High |
| 5 | Homepage | Demo "It's Just a Computer" — isi tab | Tab SHARING / SECRETS / DISK punya isi (SHARING berisi radio Private/Public; isi SECRETS dan DISK tidak tercatat) | Tab SHARING berisi radio Private/Public + daftar VM; tab SECRETS dan DISK berisi penanda "[Tab content — not captured…]" | Observasi ulang isi tab SECRETS dan DISK dan animasi demo "Play again"; isi sesuai observasi | High |
| 6 | Pricing | Kartu Personal / Work / Enterprise — fitur | Kartu-kartu punya daftar fitur berbullet ✳ (isi tidak tercatat di sumber observasi) | Satu butir penanda "[Feature — not captured…]" per kartu | Observasi ulang halaman Pricing dan salin tiap fitur verbatim | High |
| 7 | Docs | Seluruh halaman | Halaman Docs berisi dokumentasi (struktur bab, blok kode, dst.) | Kerangka chrome situs saja + penanda "[Docs content — not captured…]" | Observasi ulang halaman Docs dan bangun isinya sesuai struktur yang teramati | High |
| 8 | Semua halaman | Header — logo | Logo di header (bentuk/teks tidak tercatat di sumber observasi) | Tidak ada logo di header replika (hanya "clearledgerstudio.example" sebagai teks di sidebar) | Observasi ulang logo header dan bangun sesuai bentuk aslinya | Medium |
| 9 | Homepage | Header — perilaku scroll | Perilaku header saat scroll tidak tercatat | Header statis (tidak fixed) di replika | Amati header saat scroll di situs asli, lalu samakan | Medium |
| 10 | Semua halaman | Sidebar — item aktif | Penanda item aktif di sidebar tidak tercatat | Item halaman aktif diberi bold di replika (asumsi) | Verifikasi penanda aktif yang sebenarnya di situs asli; hapus asumsi bila salah | Medium |
| 11 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: sidebar disembunyikan di bawah 900px) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 12 | Semua halaman | Tipografi | Serif display display serif + monospace (nama font tercatat di Lapa) | Font sistem (serif + ui-monospace) sebagai pendekatan | Bila display serif tersedia/berlisensi untuk dipakai, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 13 | Semua halaman | Warna | Hex adalah perkiraan visual dari screenshot | Replika memakai hex perkiraan yang sama dari spesifikasi | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Sidebar kiri slim fixed: Home, Pricing, Blog, Deploy, About, Source, Terms, Privacy.
- Header: Product, Pricing, Blog, Docs, Uses, Log in, tombol "Start Building".
- Hero: panel teal-blue ~#2F6B7A dengan tepi binding notebook bertitik (titik putih + garis vertikal), headline serif krem raksasa "A Private Computer for Your Agents.", tombol hitam "Try free with ChatAssist", tombol copy "ssh clearledgerstudio.example" (berfungsi menyalin).
- Demo VM-pool: "Play again", "+ New VM" (menambah VM, counter "0 OF 50 VMS · $15 / MO" bertambah sampai 50), tab SHARING/SECRETS/DISK (berpindah), radio Private/Public.
- Demo browser: "Play again", "0 OF 1 MESSAGES · FREE".
- "It's Yours. Truly.": tabel lima baris "Run your own agents / 6 CPU / 512 GB of disk / 16 GB of RAM / $15 / MO".
- "BYOK": judul + "bring your own key".
- "The Only Computer That Stays Yours" dan "It's Yours. Truly. $15 / MONTH": judul verbatim.
- FAQ: ketujuh pertanyaan verbatim, model accordion (klik membuka/menutup).
- Pricing: panel hero olive/khaki dengan serif krem raksasa "Pricing" + binding notebook yang sama; Personal $15/mo + "7-day free trial" + segmented 2/4/8/16 vCPUs = $15/$35/$75/$155 (berfungsi); Work $75 dicoret → $37.50/mo for first 3 months + toggle Hourly/Monthly (berfungsi) + slider pool-resource 2–512 (berfungsi) + "+$0.105/hour/pool"; Enterprise Custom + "VPC on BigCloud/SkyCompute, dedicated support".
- Footer: "Friends Don't Make Agents Use BigCloud." + About / Security / Terms of Use / Privacy Policy.
- Yang TIDAK ADA tetap tidak ada: tidak ada video, audio, peta, 3D, embed sosial, toggle gelap/terang, multi-bahasa, form, popup, banner cookie, newsletter, keranjang, atau checkout.

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang Fase 1 penuh untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 11 (subhead hero, isi section, jawaban FAQ, isi tab demo, fitur pricing, isi Docs, logo header, perilaku scroll header, penanda aktif sidebar, layout tablet/mobile). Sumber observasi pass ini (Lapa research + Fase 0) memang tidak merekam teks-teks itu — bukan kelalaian build.

## Batasan yang jujur
- Isi di balik login (/auth): aplikasi gated — hanya tampilan luarnya yang bisa ditiru; tidak dibangun di pass ini.
- Data live: harga yang tercatat adalah snapshot saat observasi (22 Nov 2026), bukan live.
- Foto/ilustrasi berhak cipta tidak disalin mentah — replika memakai stand-in SVG dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
- Halaman Blog, Uses, About, Security, Terms, Privacy tidak dibangun di pass ini (isinya tidak tercatat di sumber observasi); hanya ditautkan dari navigasi/footer ke URL live-nya yang terverifikasi di Fase 0.
