# LAPORAN PERBEDAAN — Replika vs Situs Asli: Stackline Lab (stacklinelab.example)
# URL: https://stacklinelab.example
# JENIS SITUS: SaaS / landing page (email API untuk developer)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch, 09:57 UTC) | Fase 0: 22 Nov 2026, 21:20–21:26 WIB (browser) | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 10 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live Fase 2 batch 1 (kubus hero statis 5 detik, tab swap instan, widget test email + live feed terverifikasi; 4 video disabled di cloud browser).
# Catatan: semua hex dan nama font adalah THIRD-PARTY REPORTED (Emblematic, Fudge,
# Open Design, Nov 2026), bukan dari Stackline Lab dan bukan dari observasi visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/godly/06-resend/Stackline Lab/) terhadap dokumen spesifikasi
# Fase 2 (replika-resend-spesifikasi.md) dan kedua berkas sumber (prompt.md Tole +
# godly-fase-0-batch1-2026-11-22.md bagian 5), termasuk parse HTML dan pengecekan
# string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 17). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 19 KB), pricing.html (6,9 KB), about.html (5,3 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada —
  index.html: 90+ cek (H1 "Email for developers", subhead Fase 0, "Explore Enterprise",
  social proof line, semua judul + copy section 4–15, mockup editor "hello@stacklinelab.example" /
  "Weekly Newsletter", kesembilan item deliverability termasuk deskripsi "Faster time to
  inbox", "Email reimagined. Available today.", alamat footer, 10 tab bahasa kode,
  kelima heading kolom footer + semua labelnya); pricing.html: 18/18 cek (H1 "Pricing",
  paragraf pertama Fase 0, keempat paket dengan harga dan kuota); about.html: 2/2 cek
  (H1 "Our mission" + paragraf pertama).
- Cek negatif lolos: testimonial Guillermo Rauch muncul 0× (build mengikuti Fase 0);
  subhead versi Tole ("The best way to reach humans…") muncul 0× (build mengikuti Fase 0);
  kalimat pembuka pricing versi Tole ("Start for free and scale as you grow") muncul 0×;
  "© 2026 Stackline Lab" (karangan generation prompt lama) muncul 0×; tidak ada tombol CTA
  karangan di hero atau closing.
- Yang paling merusak kemiripan: tiga konflik sumber langsung (subhead hero, testimonial,
  paragraf pertama /pricing) — ketiganya diputuskan mengikuti Fase 0, tapi tetap butuh
  observasi ulang live untuk memastikan; plus isi contoh kode bertab, field widget
  "Send a test email", dan isi video tidak tercatat di kedua sumber, sehingga bagian itu
  hanya penanda.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero — subhead | Subhead live (satu dari dua versi) | "The best API to reach humans instead of spam folders. Build, test, and deliver transactional and marketing emails at scale." (mengikuti Fase 0) | KONFLIK SUMBER: catatan Tole mencatat "The best way to reach humans instead of spam folders. Deliver transactional and marketing emails at scale." Observasi ulang live dan tentukan versi yang benar; ganti bila Fase 0 salah baca | High |
| 2 | Homepage | Testimonial | Satu testimonial (menurut Tole) ATAU tidak ada quote terlihat (menurut Fase 0) | TIDAK ADA testimonial — build mengikuti Fase 0 | KONFLIK SUMBER: Tole mencatat quote Guillermo Rauch, CEO at Vercel ("Stackline Lab is transforming email for developers. Simple interface, easy integrations, handy templates. What else could we ask for.") + tautan "Send with Next.js". Observasi ulang homepage (termasuk bawah fold) dan putuskan: bila quote ada, tambahkan verbatim; bila tidak ada, konflik tertutup | High |
| 3 | Homepage | Hero — code tabs | Contoh kode bertab — 13 bahasa (Node.js, Python, Serverless, Ruby, PHP, CLI, Go, Rust, Java, Elixir, .NET, REST, SMTP) dengan isi kode tiap bahasa; klik mengganti contoh kode secara instan + ada sub-tab (Flask/FastAPI) (terverifikasi live 23 Nov 2026; klaim lama "sepuluh tab" salah) | Tab-tabnya ada dan bisa diklik (label aktif berubah), tapi panel kode hanya penanda — isi contoh kode TIDAK dibangun | Observasi tiap tab dan salin contoh kode verbatim per bahasa, lalu isi panel kode; jangan karang contoh kode | High |
| 4 | Homepage | Hero — "Send a test email" widget | Widget "Send a test email" (test mode, hello@stacklinelab.example): klik menambahkan entri "HTTP 200" baru di atas daftar respons; live feed menambah entri seiring waktu (terverifikasi live 23 Nov 2026) | Tampilan widget dengan field email disabled + tombol "Send" disabled + penanda; tidak mengirim apa pun | Bangun widget sesuai perilaku live (klik → entri HTTP 200 baru di atas daftar; feed live) — tetap tanpa pengiriman sungguhan | High |
| 5 | Homepage | Hero — video | 4 elemen video, semuanya "Unable to play media." [disabled] pada observasi live 23 Nov 2026 dan Fase 0 — tidak ada yang main; isi tidak teramati | Penanda "[Video — unable to play media. Contents not recorded.]" | Sudah diamati live 23 Nov 2026: tidak main di cloud browser; perlu pass Chrome Jo untuk memastikan apakah video bisa diputar di sana; jangan karang isi video | Medium |
| 6 | /pricing | Paragraf pertama | Paragraf pertama live (satu dari dua versi) | "Start sending emails for free. Upgrade when you need more." (mengikuti Fase 0) | KONFLIK SUMBER: catatan Tole mencatat "Start for free and scale as you grow." Observasi ulang /pricing dan tentukan versi yang benar | High |
| 7 | /pricing | Paket | Empat paket (Free/Pro/Scale/Enterprise) dengan harga dan kuota seperti tercatat | Keempat paket dibangun dengan harga + kuota yang tercatat; CTA tiap paket, fitur lengkap, FAQ, toggle bulanan/tahunan TIDAK dibangun | Observasi /pricing lengkap dan tambahkan detail paket yang terverifikasi; jangan karang fitur | Medium |
| 8 | /about | Isi halaman | H1 "Our mission" + paragraf pertama + isi selanjutnya | H1 + paragraf pertama + penanda; isi selanjutnya TIDAK dibangun | Observasi /about lengkap dan bangun isi yang terverifikasi verbatim | Medium |
| 9 | Homepage | Hero — CTA | Hanya "Explore Enterprise" yang terekam di fetched text Tole | Hanya "Explore Enterprise" — SAMA dengan yang terekam | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole merekomendasikan MENAMBAH tombol "Get started" di hero sebagai "fix" audit, plus anchor free-tier di bawah CTA. Aturan Moy melarang menambah elemen — replika mengikuti situs yang terekam, bukan rekomendasi audit. Bukan bug; jangan "diperbaiki" dengan menambah tombol. Bila observasi ulang membuktikan ada tombol "Get started" di hero live, tambahkan saat itu | — |
| 10 | Homepage | Closing CTA | "Email reimagined. Available today." (copy tombol tidak tercatat) | Kalimat penutup saja; TIDAK ADA tombol | Observasi ulang closing CTA dan catat copy tombol bila ada; tambahkan hanya bila terverifikasi | Medium |
| 11 | Homepage | Deliverability | Sembilan item (audit Tole menyebut "eight" tapi mendaftarkan sembilan); deskripsi satu kalimat hanya tercatat untuk "Faster time to inbox" | Sembilan item dibangun; deskripsi hanya untuk "Faster time to inbox"; delapan item lain hanya lead-in + penanda | Observasi ulang section deliverability dan salin deskripsi tiap item verbatim; perbaiki hitungan delapan vs sembilan sesuai live | Medium |
| 12 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#000000, #f0f0f0, #a1a4a5, #22ff99, dst.) dan nama font (Domaine Display, ABC Favorit, Inter, Commit Mono) dari ANALISIS PIHAK KETIGA, bukan dari Stackline Lab/stylesheet; font di replika memakai fallback sistem (Georgia serif, system sans, ui-monospace) | Tidak ada perbaikan tanpa sumber tepercaya — nilai third-party reported memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 13 | Semua halaman | Header | Nav: Features, Resources, Docs, Pricing, Changelog, Enterprise, Sign In, Get Started | Sama; dropdown (ada/tidak + isi) TIDAK dibangun karena tidak tercatat | Observasi nav dan catat apakah ada dropdown serta isinya; bangun bila ada | Low |
| 14 | Semua halaman | Footer | Lima kolom + alamat; URL tiap tautan + baris copyright tidak tercatat | Lima kolom + alamat dibangun; tautan non-Pricing/About memakai href "#" (kecuali About/Pricing yang dibangun); baris copyright TIDAK dibangun | Observasi footer dan catat URL tiap tautan + baris copyright; samakan | Low |
| 15 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: nav disembunyikan, kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 16 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: wordmark Stackline Lab, enam tautan (Features, Resources, Docs, Pricing, Changelog, Enterprise), "Sign In", tombol "Get Started".
- Hero: H1 "Email for developers", subhead versi Fase 0, tombol "Explore Enterprise" saja, social proof line "Companies of all sizes trust Stackline Lab to deliver their most important emails."
- Code tabs: ketiga belas tab bahasa (Node.js, Python, Serverless, Ruby, PHP, CLI, Go, Rust, Java, Elixir, .NET, REST, SMTP) dengan perilaku klik mengganti contoh kode secara instan + sub-tab (terverifikasi live 23 Nov 2026).
- Section 4–15: semua judul + copy verbatim (Integrate, First-class developer experience, Test mode, Modular webhooks, Write using a delightful editor, Go beyond editing, Contact management, Broadcast analytics, Develop emails using React, Reach humans not spam folders, Everything in your control, Beyond expectations).
- Email mockup putih: label "Styles, Test, Send" + field "From hello@stacklinelab.example", "To Newsletter", "Subject Weekly Newsletter".
- Deliverability: kesembilan lead-in + deskripsi lengkap "Faster time to inbox".
- Closing: "Email reimagined. Available today."
- Footer: lima kolom dengan heading (Features, Resources, Company, Help, Community) + semua label + alamat "2261 Market Street #5039, San Francisco, CA 94114".
- /pricing: H1 "Pricing", paragraf pertama versi Fase 0, keempat paket (Free $0/mo — 3,000 emails/mo, 100 emails a day, 3 domains, 3 inboxes; Pro $20/mo — 50,000 emails/mo, extra $0.90/1,000; Scale $90/mo — 100,000 emails/mo; Enterprise custom — "Performance at any scale").
- /about: H1 "Our mission" + paragraf pertama "To be the interface between developers and their customers' inboxes."
- Tema gelap; tidak ada toggle terang/gelap; tidak ada pengalih bahasa.
- Yang TIDAK ADA tetap tidak ada: tidak ada tombol CTA karangan di hero/closing, tidak ada anchor free-tier di homepage, tidak ada testimonial karangan, tidak ada logo strip karangan, tidak ada form/pencarian/keranjang/checkout/popup/modal/banner cookie/newsletter, tidak ada halaman di balik login.
- Perbaikan audit format lama Tole (tambah hero CTA "Get started", tambah anchor free-tier, "perbaiki" kontras muted, tambah aria-label deskriptif pada "Learn more") SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 13, 14, 15, 16 (subhead hero, testimonial, isi kode, widget test email, video, paragraf pricing, detail paket, isi /about, tombol closing, deskripsi deliverability, dropdown nav, URL footer + copyright, layout tablet/mobile, loader).

## Batasan yang jujur
- Isi di balik login/paywall: area Sign In / Get Started di-gate — isi tidak teramati, tidak dibangun; hanya tampilan luar (nav) yang direplikasi.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai wordmark teks dan mockup yang dibangun ulang dari teks terekam, dan mencatatnya sebagai perbedaan (item 12).
- Hex dan nama font adalah third-party reported (Emblematic, Fudge, Open Design) — bukan nilai dari Stackline Lab atau stylesheet, dan dicatat sebagai perbedaan (item 12), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 15), bukan ditebak.
- Widget "Send a test email" di replika tidak mengirim apa pun; contoh kode tidak dikarang; isi video tidak dikarang.
