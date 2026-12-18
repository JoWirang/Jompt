# LAPORAN PERBEDAAN — Replika vs Situs Asli: Stackline Plus
# URL: https://stacklineplus.example
# JENIS SITUS: Company profile / landing page (satu halaman + Privacy Policy)
# Tanggal observasi: 22 Nov 2026 (research 15:08–15:18 WIB; Fase 0 19:31–19:34 WIB)
# Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (7 gerakan terdokumentasi, 4 belum teramati).
# Revisi 23 Nov 2026: §8A diperbarui dari observasi live batch 25 (9 gerakan terverifikasi, 7 belum teramati/tidak terverifikasi); konflik: menu PRODUCTS tidak terbuka, video Vidtube tidak autoplay.
# Catatan: hex yang dipublikasikan Pagefolio adalah verbatim; hex lain perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/pagefolio/04-stacklineplusai/stacklineplus/index.html) terhadap
# dokumen spesifikasi Fase 2 (replika-stacklineplus-spesifikasi.md) dan berkas sumber
# (pagefolio-research-2026-11-22.md §4 + pagefolio-fase-0-batch1-2026-11-22.md §04),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK
# dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 14).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 24.047 byte / ~23,5 KB). Privacy Policy TIDAK dibangun (isinya tidak tercatat — lihat item 1).
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: 50/50 string kunci terkonfirmasi ada di index.html, termasuk headline hero lengkap, semua nama section, semua nama tab, semua nama logo "Backed by leaders from", "See your measures running on your data", "© 2026 Stackline Plus Inc", dan kesepuluh hex palet Pagefolio.
- Tidak ada teks harga, tidak ada kata "pricing", tidak ada "Lorem" di build.
- Yang paling merusak kemiripan: sebagian besar ISI body situs tidak tercatat dalam observasi (teks pain point, deskripsi langkah, isi 5 item Safety, isi tab Use Cases/Customer Stories, teks About Us/Team, isi Privacy Policy), sehingga replika memakai penanda eksplisit "[…not recorded…]" di tempat-tempat itu — bukan karangan, tapi tetap bukan replika penuh. Isi Privacy Policy adalah celah terbesar kedua: halamannya tidak dibangun sama sekali.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Privacy Policy | Seluruh halaman | Halaman /privacy-policy (terverifikasi dari footer) dengan isi | TIDAK DIBANGUN — tidak ada file privacy-policy.html; tautan footer mengarah ke /privacy-policy dan akan mati di replika | Observasi ulang /privacy-policy, salin isinya verbatim, bangun sebagai halaman terpisah dengan header/footer yang sama | High |
| 2 | Homepage | The Problem | Tiga pain point dengan judul + teks isi | Kartu hanya berisi mockup stand-in (call lists, waveform, diagnosis PDF) + penanda "[Pain-point text not recorded…]" | Observasi ulang section Problem, salin judul + teks tiap kartu verbatim, ganti penanda | High |
| 3 | Homepage | The Solution | 4 langkah Monitor / Measure / Analyze / Act beserta deskripsi tiap langkah | Hanya nama langkah; deskripsi berupa penanda "[Step description not recorded…]" | Observasi ulang, salin deskripsi tiap langkah verbatim | High |
| 4 | Homepage | Safety, Security, Integrations | 5 item dengan nama + isi | 5 slot kosong dengan penanda "[Item text not recorded…]" | Observasi ulang, salin nama + isi kelima item verbatim | High |
| 5 | Homepage | Use Cases | Tab Quality & Risk / Performance Improvement / Revenue Cycle dengan isi Call Audit / Pharmacy Audit / Clinical Guidelines | Tab dan judul konten ada; isi berupa penanda; pemetaan tab → konten memakai urutan penyebutan (BELUM TERVERIFIKASI) | Observasi ulang: klik tiap tab, catat konten mana yang tampil + salin isinya verbatim | High |
| 6 | Homepage | Customer Stories | Tab Telehealth / Billing & Claims / Prior Auth, masing-masing Challenge/Solution/Results dengan isi | Struktur tab + Challenge/Solution/Results ada; semua isi berupa penanda | Observasi ulang tiap tab, salin isi Challenge/Solution/Results verbatim | High |
| 7 | Homepage | About Us / Team | Teks About Us, anggota tim, logo "Experience from" (nama perusahaan) | Penanda "[About Us text not recorded…]" dan satu slot "[Logo — company name not recorded]" | Observasi ulang, salin teks About Us, nama/jabatan tim, dan nama perusahaan logo "Experience from" | High |
| 8 | Homepage | Header — PRODUCTS | Dropdown PRODUCTS (isi tidak teramati karena tidak mau terbuka saat Fase 0) | Tombol PRODUCTS tanpa submenu; klik tidak melakukan apa pun (disengaja, sesuai observasi) | Cek ulang di situs asli sampai dropdown terbuka; bangun submenu sesuai isi aslinya | Medium |
| 9 | Homepage | Video "Message from our CEO" | Iframe video tersemat ("Stackline Plus, Improving Quality of care with AI") | Panel stand-in gradien crimson dengan tombol play dan judul video; bukan video asli | Tidak ada perbaikan tanpa video asli — video berhak cipta/tersemat tidak bisa disalin mentah. Perbaikan terbaik: sematkan iframe asli bila diizinkan, atau ganti dengan thumbnail pengganti paling mirip | Medium |
| 10 | Homepage | Hero | Headline "Stackline Plus: Redefining Healthcare Quality with AI" + sub-teks/visual/tombol hero (tidak tercatat) | Hanya headline (scroll-linked colour reveal) + tombol Schedule Demo / Try Stackline Plus (penempatan CTA di hero BELUM TERVERIFIKASI) | Observasi ulang hero: catat sub-teks, visual, dan tombol yang sebenarnya ada; sesuaikan penempatan CTA | Medium |
| 11 | Homepage | Newsletter subscribe | Ada newsletter subscribe (label, placeholder, teks tombol tidak tercatat) | Blok subscribe dengan input placeholder "Email address" dan tombol "Subscribe" — teks ini LABEL FUNGSIONAL, bukan verbatim | Observasi ulang, ganti label/placeholder/teks tombol dengan yang asli | Medium |
| 12 | Homepage | Footer | "© 2026 Stackline Plus Inc" + tautan "Privacy policy" (+ isi footer lain yang tidak tercatat) | Hanya copyright + "Privacy policy" + "Contact Us" (penempatan "Contact Us" di footer BELUM TERVERIFIKASI) | Observasi ulang footer lengkap; tambah/hapus tautan sesuai aslinya | Medium |
| 13 | Homepage | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: kartu jadi satu kolom, nav disembunyikan <900 px) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 14 | Semua halaman | Tipografi & warna | Sans Serif (Pagefolio); berat font tidak tercatat; hex orange-red "HOME" aktif tidak terverifikasi dari stylesheet | Font sistem sans (regular/medium netral); "HOME" aktif memakai #E46A5C (perkiraan dari palet); hex magenta/ungu palet (#B93ACF, #C26BEB, #AB1A94) sengaja TIDAK dipakai karena penempatannya tidak tercatat | Bila nama font / hex persis teridentifikasi dari sumber tepercaya, samakan; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 15 | Homepage | Header — anchor PLATFORM | PLATFORM → /#platform (section target tidak tercatat) | Anchor dipasang pada section "The Solution" sebagai pemetaan kerja | Verifikasi section mana yang ditarget /#platform di situs asli; pindahkan id bila salah | Low |
| 16 | Homepage | Urutan section | Urutan section mengikuti urutan penyebutan di research (strip logo vs video vs About Us belum diverifikasi satu per satu) | Urutan: Problem → Solution → Safety → Use Cases → Customer Stories → About Us/Team → Backed by → Video → CTA → Newsletter → Footer | Verifikasi urutan persis dari screenshot/scroll situs asli; susun ulang bila berbeda | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Arsitektur: satu halaman + Privacy Policy (tautan /privacy-policy ada di footer; halamannya sendiri belum dibangun — item 1).
- Header: sticky putih, logo "Stackline Plus", menu HOME / PLATFORM / PRODUCTS berurutan, "HOME" orange-red sebagai item aktif, tombol "Schedule Demo" pill crimson dengan panah.
- Hero: headline verbatim "Stackline Plus: Redefining Healthcare Quality with AI" dengan scroll-linked colour reveal (mulai abu-abu pucat, menggelap saat scroll).
- The Problem: latar gradien peach/coral, tiga kartu putih rounded besar yang staggered/overlapping diagonal, slide dan fade in saat scroll, masing-masing berisi mockup UI produk (call lists, waveform, diagnosis PDF).
- The Solution: 4 langkah "Monitor" / "Measure" / "Analyze" / "Act" berurutan.
- Safety, Security, Integrations: judul + 5 item (isi belum terisi — item 4).
- Use Cases: tab "Quality & Risk" / "Performance Improvement" / "Revenue Cycle", klik tab mengganti konten (Call Audit / Pharmacy Audit / Clinical Guidelines) — model interaksi tab dipertahankan, bukan accordion.
- Customer Stories: tab "Telehealth" / "Billing & Claims" / "Prior Auth", tiap konten berisi "Challenge" / "Solution" / "Results".
- About Us dan Team dengan label "Experience from".
- Strip logo "Backed by leaders from": Vaultline, Bayridge Capital, Moraine, Tidewater Security, Asterion Hospitals — tiap logo diduplikasi, marquee looping.
- Video "Message from our CEO" dengan judul iframe "Stackline Plus, Improving Quality of care with AI" (sebagai stand-in — item 9).
- CTA akhir: "See your measures running on your data" dengan Schedule Demo.
- Newsletter subscribe ada (item 11).
- Footer: "© 2026 Stackline Plus Inc" dan tautan "Privacy policy".
- Yang TIDAK ADA tetap tidak ada: tidak ada halaman pricing, tidak ada harga, tidak ada form kontak, keranjang/checkout, akun/login, popup, banner cookie, pengalih bahasa, toggle gelap/terang, jam live, pencarian, audio, peta, 3D, pagination, atau "load more".
- Tidak ada teks karangan: semua isi yang tidak tercatat ditandai eksplisit "[…not recorded…]" (27 penanda di index.html), bukan diisi kalimat buatan.

## Sisa pekerjaan verifikasi
17. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
18. Observasi ulang untuk menutup item 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 15, 16 (isi Privacy Policy, semua body copy, dropdown PRODUCTS, hero, newsletter, footer lengkap, layout tablet/mobile, target anchor /#platform, urutan section).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada harga/stok/feed live di situs ini; satu-satunya elemen dinamis yang tercatat adalah animasi scroll-linked dan marquee, keduanya dibangun sebagai perilaku live di replika.
- Foto/mockup/logo/video berhak cipta tidak disalin mentah — replika memakai stand-in (wordmark teks untuk logo, panel CSS untuk mockup dan video) dan mencatatnya sebagai perbedaan (item 9).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 13), bukan ditebak.
- Loader/preloader: tidak ada yang tercatat di observasi — tidak dibangun; ini bukan konfirmasi bahwa situs asli tidak punya loader.
