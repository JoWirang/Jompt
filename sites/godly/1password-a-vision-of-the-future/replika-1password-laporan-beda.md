# LAPORAN PERBEDAAN — Replika vs Situs Asli: Driftless House (driftlesshouse.example)
# URL: https://driftlesshouse.example
# JENIS SITUS: SaaS / company profile landing page (manajemen password / akses — Unified Access)
# Tanggal observasi: Fase 1 (the researcher): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:26 WIB | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (4 gerakan terdokumentasi, 8 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 6 (7 Terverifikasi, 8 BELUM TERAMATI, 1 klaim lama tidak terverifikasi).
# Catatan: semua hex dan nama font adalah THIRD-PARTY REPORTED (Emblematic, Nov 2026 —
# pengukuran live-DOM), bukan dari Driftless House dan bukan dari observasi visual. Warna header
# terang (putih) adalah PERKIRAAN VISUAL.
# Entri galeri the gallery mengkurasi halaman kampanye lama "A Vision of the Future"; spesifikasi
# dan build mengikuti LIVE SITE SAAT INI (22 Nov 2026), bukan halaman kampanye lama.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/gallery/10-driftlesshouse-a-vision-of-the-future/Driftless House/)
# terhadap dokumen spesifikasi Fase 2 (replika-driftlesshouse-spesifikasi.md) dan kedua berkas
# sumber (prompt.md the researcher + gallery-fase-0-batch1-2026-11-22.md bagian 9), termasuk parse HTML
# dan pengecekan string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE
# (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 17). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 15 KB), enterprise.html (/pricing/enterprise, 10 KB), platform.html (/platform, 8 KB)
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada —
  announcement bar, eyebrow "Driftless House® Unified Access", headline "One secure platform for
  humans, AI agents, and machines", subhead Fase 0 lengkap ("The only way to manage all your
  passwords, passkeys, and secrets. Now with the world’s first access management platform,
  purpose-built to secure every app, every identity, every device—wherever work happens."),
  "Pause animation", "Trusted by 200,000 businesses and millions of families", Credential Broker
  (heading + copy + "Explore Credential Broker"), kutipan Analystra lengkap, "Bring modern access
  under control" + copy, quote Ivan Brentley TERPOTONG apa adanya ("…access management acr…"),
  keenam label nav + "Sign in", kesepuluh heading footer + 58 tautan footer, "English",
  H1 + paragraf pertama /pricing/enterprise dan /platform, dan semua harga di enterprise.html.
- Cek negatif lolos: 0× "View plans", "Talk to sales", "Take control of access today",
  "Get started", "Play animation", dan rebuild copy lain dari generation prompt format lama the researcher;
  quote Ivan Brentley TIDAK dilengkapi; tidak ada baris copyright yang dikarang.
- Yang paling merusak kemiripan: konten animasi hero yang tepat tidak terverifikasi
  frame-per-frame (panel stand-in menggantikan screenshot produk asli); subhead hero dan nav
  BERKONFLIK antara catatan the researcher dan Fase 0; banyak isi halaman anak tidak tercatat.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Visual hero ANIMASI dengan screenshot dashboard produk asli (gambar berhak cipta, resolusi tinggi) | Gradien animasi pelan + panel stand-in dari baris netral + penanda "[Product dashboard screenshot — stand-in…]" | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa gambar asli — screenshot produk berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai screenshot asli berlisensi atau tangkapan layar observasi, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Hero — subhead | Subhead live | Subhead Fase 0 (panjang, "The only way to manage all your passwords…") | KONFLIK SUMBER: catatan the researcher merekam subhead berbeda ("Unified Access is built to discover, secure, and audit."). Observasi ulang live dan tentukan subhead + H1 yang benar (Fase 0 tidak merekam H1) | High |
| 3 | Homepage | Header / nav | Label nav live | Products, Solutions, Resources, Developers, Pricing, Enterprise + "Sign in" (Fase 0) | KONFLIK SUMBER: catatan the researcher (indeks UI pihak ketiga) melaporkan "Business / Personal / Developers / Partners / Resources" + "Sign in". Observasi ulang live; isi dropdown tiap item juga belum tercatat | High |
| 4 | Homepage | Hero — animasi | Animasi hero live (konten frame-per-frame) + kontrol "Pause animation" | Kontrol "Pause animation" direplikasi (menghentikan gradien); konten animasi berupa gradien bergeser + panel stand-in | Amati animasi hero frame-per-frame di live site (apa yang bergerak, urutannya, durasinya) dan replikasi kontennya; verifikasi label tombol saat paused | High |
| 5 | Homepage | Credential Broker, Product variants, halaman anak lain | Screenshot panel produk asli; isi blok Product Variants; halaman produk/kapabilitas lain | Panel stand-in + penanda; blok variants hanya penanda; halaman lain tidak dibangun | Observasi tiap halaman/section dan salin isinya verbatim (teks di dalam screenshot, isi variants), lalu bangun | High |
| 6 | Homepage | Hero — CTA | (Tidak ada CTA hero yang terverifikasi di kedua sumber) | TIDAK ADA tombol CTA di hero — SAMA dengan yang terverifikasi | PENYIMPANGAN SADAR dari generation prompt the researcher (format lama): prompt the researcher merekomendasikan MENAMBAH dua CTA paralel ("View plans" / "Talk to sales") sebagai "fix" audit. Aturan Moy melarang menambah elemen — replika mengikuti situs live, bukan rekomendasi audit. Bukan bug; jangan "diperbaiki" dengan menambah tombol | — |
| 7 | Homepage | Header — CTA | (Tidak ada tombol "Get started" yang terverifikasi) | TIDAK ADA tombol "Get started" di header — hanya "Sign in" | Sama seperti item 6: tombol biru "Get started" disebut generation prompt lama the researcher tapi tidak tertangkap di fetch dan tidak teramati di Fase 0. Jangan ditambah tanpa verifikasi live | — |
| 8 | Homepage | Trusted-by band | Strip logo customer live | Baris "Trusted by 200,000 businesses and millions of families" + penanda (daftar logo tidak dibangun) | Observasi ulang dan catat daftar logo (Canvasly, Taskana, Chatter, Dealforce dilaporkan pihak ketiga — belum terverifikasi) + posisi band; bangun stripnya | Medium |
| 9 | Homepage | Quote — Ivan Brentley | Quote lengkap (teks penuh) | Fragmen TERPOTONG ("…access management acr…") + penanda terpotong | Observasi ulang dan salin teks quote lengkap verbatim, lalu ganti fragmen | Medium |
| 10 | Homepage | Announcement bar | Bar pengumuman live (keberadaan tidak terkonfirmasi di Fase 0) | Bar dibangun dari laporan pihak ketiga ("Driftless House for Agents: Give AI Agents access, not your passwords. Learn more") | Verifikasi keberadaan + teks bar di live site; hapus bila ternyata tidak ada | Medium |
| 11 | /pricing/enterprise | Isi halaman | Isi lengkap halaman /pricing/enterprise | H1 + paragraf pertama + ringkasan harga (dari laporan halaman pricing); sisanya penanda | Observasi halaman /pricing/enterprise lengkap dan salin isinya verbatim; verifikasi apakah ringkasan harga memang tampil di halaman ini | Medium |
| 12 | /platform | Isi halaman | Isi lengkap halaman /platform | H1 + paragraf pertama + penanda | Observasi halaman /platform lengkap dan salin isinya verbatim | Medium |
| 13 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#1d1d21, #145fe4, #0364d3, dst.) dan nama font (a light grotesque, a mono face) dari ANALISIS PIHAK KETIGA (Emblematic), bukan dari Driftless House/stylesheet; putih header adalah PERKIRAAN VISUAL | Tidak ada perbaikan tanpa sumber tepercaya — nilai third-party reported memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 14 | Semua halaman | Footer | Sepuluh kolom + baris bawah (copyright) live | Sepuluh kolom + 58 tautan + "English"; baris copyright TIDAK dibangun (tidak tercatat) | Observasi ulang footer dan catat baris copyright/bawah bila ada; samakan | Low |
| 15 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: nav disembunyikan, kolom ditumpuk, headline mengecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 16 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Announcement bar: teks dilaporkan pihak ketiga (dengan catatan belum terkonfirmasi di Fase 0).
- Header: TERANG (mengikuti Fase 0, bukan "navigation bar, dark" dari generation prompt lama); logo Driftless House; enam tautan nav Fase 0; "Sign in"; tanpa tombol "Get started" yang tidak terverifikasi.
- Hero: eyebrow "Driftless House® Unified Access", headline verbatim, subhead Fase 0 verbatim lengkap, kontrol "Pause animation" yang berfungsi (aria-pressed; label tetap "Pause animation" karena label paused tidak tercatat).
- Trusted-by: baris "Trusted by 200,000 businesses and millions of families".
- Credential Broker: heading + copy + "Explore Credential Broker".
- Authority band: kutipan Analystra lengkap verbatim.
- Positioning: "Bring modern access under control" + copy lengkap verbatim.
- Quote: fragmen Ivan Brentley TERPOTONG apa adanya + atribusi lengkap — tidak dilengkapi.
- Footer: kesepuluh heading kolom + 58 tautan (termasuk "Help Center"/"Community" yang muncul dua kali, seperti tercatat) + pemilih "English".
- /pricing/enterprise: H1 + paragraf pertama verbatim; ringkasan harga lengkap (Individual $3.99/mo, Families $5.99/mo, Teams $24.95/mo, Business $8.99/user/mo, Enterprise custom; trial 14 hari, tanpa kartu kredit; promo first-year hanya pembelian langsung).
- /platform: H1 + paragraf pertama verbatim.
- Tema: header terang + hero gelap; tidak ada toggle gelap/terang; tidak ada video/audio/peta/3D; tidak ada pengalih bahasa selain "English" di footer.
- Yang TIDAK ADA tetap tidak ada: tidak ada CTA hero, pricing anchor hero, closing CTA "Take control of access today.", kartu sibling capability, tiga poin "Discover / Secure / Audit", form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, pemutar video/audio, login di landing publik.
- Perbaikan audit format lama the researcher (tambah hero CTA, tambah pricing anchor, tambah closing CTA, "perbaiki" heading/nested-interactive) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 2, 3, 4, 5, 8, 9, 10, 11, 12, 14, 15, 16 (subhead/H1 hero, nav + dropdown, animasi hero, isi screenshot/variants, logo trusted-by, quote lengkap, announcement bar, isi /pricing/enterprise dan /platform, baris copyright, layout tablet/mobile, loader).

## Batasan yang jujur
- Isi di balik login/paywall: "Sign in" — isi tidak teramati, tidak dibangun; hanya tampilan luar (tautan "Sign in") yang direplikasi.
- Data live: harga adalah snapshot observasi/search 22 Nov 2026 (termasuk promo first-year), bukan live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai panel stand-in dari gradien + baris netral, dan mencatatnya sebagai perbedaan (item 1 dan 5).
- Hex dan nama font adalah third-party reported (Emblematic, Nov 2026 — pengukuran live-DOM), bukan nilai dari Driftless House atau stylesheet, dan dicatat sebagai perbedaan (item 13), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 15), bukan ditebak.
- Halaman kampanye lama "A Vision of the Future" yang dikurasi the gallery tidak bisa diambil di mana pun pada 22 Nov 2026 — replika mengikuti live site saat ini (Unified Access), bukan halaman kampanye lama.
