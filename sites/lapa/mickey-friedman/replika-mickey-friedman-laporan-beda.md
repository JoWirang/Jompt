# LAPORAN PERBEDAAN — Replika vs Situs Asli: Lina Bergstrom Collective (linabergstromcollective.example)
# URL: https://linabergstromcollective.example (juga https://linabergstromcollective.example)
# JENIS SITUS: Portfolio (portofolio personal — design engineer / designer)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (fetch gagal, HTTP 429) |
# Fase 0: 22 Nov 2026, 21:20–21:34 WIB (browser) — DOMAIN TIDAK RESOLVE |
# Tanggal verifikasi: 22 Nov 2026
# Catatan: situs ini TIDAK BISA DIAMATI SAMA SEKALI. Domain tidak resolve
# (DNS_PROBE_FINISHED_NXDOMAIN, dua kali, di kedua alamat). Seluruh spesifikasi
# berasal dari catatan Fase 1 Tole + halaman galeri Lapa Ninja; satu-satunya copy
# situs yang terverifikasi adalah paragraf intro yang dikutip galeri.
# Semua hex dan nama font adalah STAND-IN NETRAL pilihan pembangun ulang, BUKAN
# nilai situs asli (tidak ada yang pernah dipublikasikan).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file
# replika (~/workspace/replika-website-tole/lapa-ninja/27-mickey-friedman/mickey-friedman/index.html)
# terhadap dokumen spesifikasi Fase 2 (replika-mickey-friedman-spesifikasi.md) dan
# kedua berkas sumber (prompt.md Tole + lapa-fase-0-batch3-2026-11-22.md), termasuk
# parse HTML dan pengecekan string verbatim otomatis (rendered-text).
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di
# browser) TIDAK dilakukan pada pass ini — TIDAK MUNGKIN dilakukan: domain situs
# asli tidak resolve. Itu sisa pekerjaan yang tercatat di bawah (item 1).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov 2026: observasi ulang di Chrome Jo (inspeksi animasi Fase 2 batch C, 08:44–08:47 WIB) — kedua domain tetap gagal dimuat (DNS_PROBE_FINISHED_NXDOMAIN); §8A diperbarui (0 gerakan Terverifikasi, 5 belum teramati: 3 TIDAK terverifikasi + 2 BELUM TERAMATI); §12 mencatat kegagalan DNS 23 Nov; build tidak diubah.

## Ringkasan
- File replika: index.html (homepage, 5,6 KB) — satu halaman, satu-satunya halaman yang dibangun.
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): paragraf intro lengkap terkonfirmasi
  ada di index.html ("I like to work where technology meets art, hand-crafting
  digital experiences that are delightful, useful, and bloom into a life of their
  own. These days, I'm focused on building Flair, a design tool for AI product
  photography that has served over two million users and 10k customers."),
  beserta "over two million", "10k customers", "Lina Bergstrom Collective", "Flair".
- Cek negatif lolos: tidak ada "Tesla", "Adobe", "Antonio Cao", "San Francisco",
  "2022", "Selected Work", email, atau tautan sosial yang dikarang (0×) — latar
  belakang laporan publik TIDAK ditampilkan sebagai teks situs; satu-satunya
  "Contact" adalah di dalam penanda "[Contact details not recorded …]", dan
  satu-satunya "@" adalah "@linabergstromcollective" di CSS.
- Yang paling merusak kemiripan: situs asli TIDAK PERNAH TERAMATI — domain tidak
  resolve — sehingga hampir seluruh replika (navigasi, urutan section, footer,
  kontak, warna, font, layout, interaksi) adalah stand-in/penanda, bukan hasil
  observasi. Replika ini adalah kerangka jujur di sekitar satu paragraf yang
  terverifikasi, bukan replika 1:1 yang terkonfirmasi.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Semua halaman | Seluruh situs | Situs live di https://linabergstromcollective.example | TIDAK BISA DIBUKA — domain tidak resolve (DNS_PROBE_FINISHED_NXDOMAIN, Fase 0, dicoba dua kali, di kedua alamat); fetch Tole juga gagal (HTTP 429) | Coba lagi nanti dari network/browser lain; bila domain kembali resolve, lakukan observasi live penuh (Fase 0 + Fase 1) dan tulis ulang spesifikasi dari hasil observasi, lalu bangun ulang | Critical |
| 2 | Homepage | Seluruh halaman | Layout, warna, font, dan isi situs asli | Hanya satu paragraf intro yang terverifikasi; sisanya stand-in netral + penanda | Observasi live penuh setelah domain kembali bisa dibuka; ganti semua stand-in/penanda dengan hasil observasi | Critical |
| 3 | Homepage | Header / navigasi | Menu dan rute situs asli | Hanya wordmark teks "Lina Bergstrom Collective" + penanda "[Navigation labels not verified — live site unreachable]" — label menu TIDAK dibangun | Observasi live: salin label menu + rute persis, lalu bangun nav-nya | Critical |
| 4 | Homepage | Urutan section | Urutan section live | Urutan mengikuti rekomendasi rebuild Tole (hero → Flair → visual → footer), BUKAN urutan live | Observasi live dan samakan urutan section | Critical |
| 5 | Homepage | Hero | Teks intro (terverifikasi via galeri) + visual/heading lain yang mungkin ada | Hanya paragraf intro verbatim; tidak ada heading, sub-teks, tombol, atau visual hero yang terverifikasi | Observasi live: catat semua elemen hero (heading, sub-teks, tombol, gambar) dan tambahkan yang ada | High |
| 6 | Homepage | Now — Flair | Section tentang Flair (bentuk dan judul tidak diketahui) | Section "Flair" yang hanya memakai kata-kata intro; judul dan susunan adalah pendekatan rebuild | Observasi live: catat judul section, copy, dan visual Flair yang sebenarnya | High |
| 7 | Homepage | Visual | "Engaging visuals" — product imagery, photography, project stills (per Lapa) | Blok stand-in netral (gradien hangat + label) — isi gambar asli TIDAK tercatat | Observasi live: deskripsikan tiap visual; pakai pengganti paling mirip dan catat tetap sebagai perbedaan | High |
| 8 | Homepage | Footer / kontak | Kontak situs asli (email, sosial, copyright — tidak diketahui) | Hanya penanda "[Contact details not recorded — no email or social link was published on the gallery page]"; TIDAK ADA email/tautan sosial yang dibangun | Observasi live: salin detail kontak persis, lalu bangun footer-nya | High |
| 9 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#faf8f3, #1c1a17, #6f6a62, #e3ded4, #9a5b33) dan system sans stack adalah STAND-IN pilihan pembangun ulang — tidak ada nilai yang pernah dipublikasikan | Tidak ada perbaikan tanpa sumber tepercaya — jangan klaim stand-in sebagai nilai asli. Bila palet/font teridentifikasi dari observasi live, ganti | High |
| 10 | Homepage | Selected Work / About | TIDAK DIKETAHUI apakah ada section work/about di situs asli | TIDAK DIBANGUN — sengaja tidak ada | PENYIMPANGAN SADAR dari generation prompt format lama Tole: prompt itu menyuruh menambah section "Selected Work" (judul proyek placeholder), section "About (short)", dan blok kontak berisi email + social links, plus animasi fade/slide-in. Aturan Moy melarang menambah/mengarang — replika mengikuti HANYA yang tercatat. Bukan bug; jangan "diperbaiki" dengan menambah section tersebut. Bila observasi live nanti membuktikan section itu ada, bangun dari copy live | — |
| 11 | Homepage | Latar belakang (Tesla/Adobe/Flair 2022) | BUKAN copy situs — laporan publik | TIDAK ditampilkan di replika (hanya dicatat di spesifikasi §7.3/§12 sebagai konteks) | Sudah benar — jangan tambahkan ke replika sebagai teks situs. Bila observasi live menunjukkan situs sendiri menulis latar belakang ini, salin verbatim dari situs | — |
| 12 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: kolom menumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua halaman | Loader | Tidak diketahui apakah ada | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 14 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini — TIDAK MUNGKIN (domain tidak resolve) | Lakukan setelah domain kembali bisa dibuka | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Hero: paragraf intro lengkap verbatim, persis seperti dikutip halaman galeri Lapa Ninja (termasuk "hand-crafting", "bloom into a life of their own", "over two million users", "10k customers").
- Proof Flair: angka "over two million users" dan "10k customers" ditampilkan apa adanya dari intro, tanpa klaim tambahan.
- Yang TIDAK ADA tetap tidak ada: tidak ada judul proyek/nama klien yang dikarang, tidak ada biografi dengan employer/tanggal sebagai teks situs, tidak ada email/tautan sosial yang dikarang, tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, atau pemutar video/audio.
- Perbaikan audit format lama Tole (tambah section Selected Work/About/kontak, animasi fade/slide-in) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/karang.

## Sisa pekerjaan verifikasi
15. Coba buka domain lagi nanti (network/browser lain) — bila resolve, lakukan observasi live penuh dan tulis ulang spesifikasi + bangun ulang (item 1–9, 12–14).
16. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan dan tidak mungkin dilakukan pada pass ini.

## Batasan yang jujur
- Domain tidak resolve: https://linabergstromcollective.example dan https://linabergstromcollective.example gagal DNS (DNS_PROBE_FINISHED_NXDOMAIN, Fase 0, 22 Nov 2026, dicoba dua kali). Alamat mungkin kedaluwarsa, tidak terdaftar, atau salah. Tidak ada alamat resmi alternatif yang terverifikasi — jangan tebak alamat lain.
- Isi di balik login/paywall: tidak diketahui apakah ada; tidak ada yang teramati.
- Data live: tidak ada live data yang teramati; angka Flair adalah snapshot dari copy galeri 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai blok stand-in netral dan mencatatnya sebagai perbedaan (item 7). File reference.webp di folder handoff Tole adalah preview generasi AI format lama, BUKAN screenshot live — bukan bukti visual situs asli.
- Hex dan nama font adalah stand-in netral pilihan pembangun ulang — bukan nilai situs asli, dan dicatat sebagai perbedaan (item 9), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
